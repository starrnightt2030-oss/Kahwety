(()=>{var hf=0,qc=1,uf=2;var ha=1,qo=2,or=3,ki=0,en=1,Ve=2,rs=0,lr=1,as=2,Yc=3,Zc=4,ff=5;var os=100,df=101,pf=102,mf=103,gf=104,_f=200,xf=201,yf=202,vf=203,Jc=204,$c=205,Mf=206,bf=207,Sf=208,wf=209,Tf=210,Af=211,Ef=212,Rf=213,Cf=214,po=0,Os=1,mo=2,Bs=3,go=4,_o=5,xo=6,yo=7,Yo=0,Pf=1,If=2,ui=0,Kc=1,jc=2,Qc=3,ua=4,th=5,eh=6,nh=7,Dc="attached",Lf="detached",ih=300,Ai=301,Gi=302,fa=303,da=304,xn=1e3,ei=1001,vo=1002,Oe=1003,Zo=1004;var sh=1005;var pn=1006,Df=1007;var ls=1008;var Mn=1009,rh=1010,ah=1011,cr=1012,Jo=1013,En=1014,cn=1015,Rn=1016,$o=1017,Ko=1018,cs=1020,oh=35902,lh=35899,ch=1021,hh=1022,Un=1023,si=1026,fi=1027,jo=1028,Qo=1029,Vi=1030,tl=1031;var el=1033,pa=33776,ma=33777,ga=33778,_a=33779,nl=35840,il=35841,sl=35842,rl=35843,al=36196,ol=37492,ll=37496,cl=37488,hl=37489,xa=37490,ul=37491,fl=37808,dl=37809,pl=37810,ml=37811,gl=37812,_l=37813,xl=37814,yl=37815,vl=37816,Ml=37817,bl=37818,Sl=37819,wl=37820,Tl=37821,Al=36492,El=36494,Rl=36495,Cl=36283,Pl=36284,ya=36285,Il=36286;var Ur=2300,Mo=2301,ho=2302,Nc=2303,Uc=2400,Fc=2401,Oc=2402;var Nf=3200;var va=0,Uf=1,Ei="",Ge="srgb",Fr="srgb-linear",Or="linear",Se="srgb";var uo=7680,uh=7681;var fh=517;var Ff=519,Of=512,Bf=513,zf=514,dh=515,kf=516,Gf=517,ph=518,mh=519,gh=35044;var _h="300 es",Pn=2e3,zs=2001;function cp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var hp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hp.Float16Array=Float16Array);function up(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vf(){let i=ks("canvas");return i.style.display="block",i}var xu={},Gs=null;function Br(...i){let t="THREE."+i.shift();Gs?Gs("log",t,...i):console.log(t,...i)}function Hf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=Hf(i);let t="THREE."+i.shift();if(Gs)Gs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=Hf(i);let t="THREE."+i.shift();if(Gs)Gs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ni(...i){let t=i.join(" ");t in xu||(xu[t]=!0,qt(...i))}function Wf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Xf={[po]:po,[mo]:xo,[go]:go,[Bs]:_o,[Os]:Os,[xo]:mo,[yo]:yo,[_o]:Bs},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ic=Math.PI/180,bo=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function fp(i,t){return(i%t+t)%t}function sc(i,t,e){return(1-e)*i+e*t}function Ll(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Yf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},In=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],m=r[a+2],x=r[a+3];if(f!==x||l!==d||c!==u||h!==m){let g=l*d+c*u+h*m+f*x;g<0&&(d=-d,u=-u,m=-m,x=-x,g=-g);let _=1-o;if(g<.9995){let y=Math.acos(g),w=Math.sin(y);_=Math.sin(_*y)/w,o=Math.sin(o*y)/w,l=l*_+d*o,c=c*_+u*o,h=h*_+m*o,f=f*_+x*o}else{l=l*_+d*o,c=c*_+u*o,h=h*_+m*o,f=f*_+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-o*u,t[e+2]=c*m+h*u+o*d-l*f,t[e+3]=h*m-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rc=new U,yu=new In,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],x=s[0],g=s[3],_=s[6],y=s[1],w=s[4],M=s[7],R=s[2],A=s[5],p=s[8];return r[0]=a*x+o*y+l*R,r[3]=a*g+o*w+l*A,r[6]=a*_+o*M+l*p,r[1]=c*x+h*y+f*R,r[4]=c*g+h*w+f*A,r[7]=c*_+h*M+f*p,r[2]=d*x+u*y+m*R,r[5]=d*g+u*w+m*A,r[8]=d*_+u*M+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,m=e*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ac=new ne,vu=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){let i={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fr]:{primaries:t,whitePoint:n,transfer:Or,toXYZ:vu,fromXYZ:Mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:vu,fromXYZ:Mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}var ge=dp();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,So=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_s===void 0&&(_s=ks("canvas")),_s.width=t.width,_s.height=t.height;let s=_s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pp=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oc(s[a].image)):r.push(oc(s[a]))}else r=oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?So.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var mp=0,lc=new U,on=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ei,s=ei,r=pn,a=ls,o=Un,l=Mn,c=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Ri(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xn:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xn:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=ih;on.DEFAULT_ANISOTROPY=1;var ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],x=l[2],g=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(u+1)/2,R=(_+1)/2,A=(h+d)/4,p=(f+x)/4,v=(m+g)/4;return w>M&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=p/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=v/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=p/r,s=v/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wo=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends wo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zr=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var te=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,x,g)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,x,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=d,_[3]=u,_[7]=m,_[11]=x,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),r=1/xs.setFromMatrixColumn(t,1).length(),a=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,m=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,m=c*h,x=c*f;e[0]=d+x*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,m=c*h,x=c*f;e[0]=d-x*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,m=o*h,x=o*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*f,e[8]=m*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-x*f}else if(t.order==="XZY"){let d=a*l,u=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=a*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gp,t,_p)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ii.crossVectors(n,bn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ii.crossVectors(n,bn)),Ii.normalize(),La.crossVectors(bn,Ii),s[0]=Ii.x,s[4]=La.x,s[8]=bn.x,s[1]=Ii.y,s[5]=La.y,s[9]=bn.y,s[2]=Ii.z,s[6]=La.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],x=n[6],g=n[10],_=n[14],y=n[3],w=n[7],M=n[11],R=n[15],A=s[0],p=s[4],v=s[8],L=s[12],E=s[1],F=s[5],V=s[9],O=s[13],W=s[2],q=s[6],$=s[10],b=s[14],z=s[3],D=s[7],I=s[11],G=s[15];return r[0]=a*A+o*E+l*W+c*z,r[4]=a*p+o*F+l*q+c*D,r[8]=a*v+o*V+l*$+c*I,r[12]=a*L+o*O+l*b+c*G,r[1]=h*A+f*E+d*W+u*z,r[5]=h*p+f*F+d*q+u*D,r[9]=h*v+f*V+d*$+u*I,r[13]=h*L+f*O+d*b+u*G,r[2]=m*A+x*E+g*W+_*z,r[6]=m*p+x*F+g*q+_*D,r[10]=m*v+x*V+g*$+_*I,r[14]=m*L+x*O+g*b+_*G,r[3]=y*A+w*E+M*W+R*z,r[7]=y*p+w*F+M*q+R*D,r[11]=y*v+w*V+M*$+R*I,r[15]=y*L+w*O+M*b+R*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],x=t[7],g=t[11],_=t[15],y=l*u-c*d,w=o*u-c*f,M=o*d-l*f,R=a*u-c*h,A=a*d-l*h,p=a*f-o*h;return e*(x*y-g*w+_*M)-n*(m*y-g*R+_*A)+s*(m*w-x*R+_*p)-r*(m*M-x*A+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],x=t[13],g=t[14],_=t[15],y=e*o-n*a,w=e*l-s*a,M=e*c-r*a,R=n*l-s*o,A=n*c-r*o,p=s*c-r*l,v=h*x-f*m,L=h*g-d*m,E=h*_-u*m,F=f*g-d*x,V=f*_-u*x,O=d*_-u*g,W=y*O-w*V+M*F+R*E-A*L+p*v;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/W;return t[0]=(o*O-l*V+c*F)*q,t[1]=(s*V-n*O-r*F)*q,t[2]=(x*p-g*A+_*R)*q,t[3]=(d*A-f*p-u*R)*q,t[4]=(l*E-a*O-c*L)*q,t[5]=(e*O-s*E+r*L)*q,t[6]=(g*M-m*p-_*w)*q,t[7]=(h*p-d*M+u*w)*q,t[8]=(a*V-o*E+c*v)*q,t[9]=(n*E-e*V-r*v)*q,t[10]=(m*A-x*M+_*y)*q,t[11]=(f*M-h*A-u*y)*q,t[12]=(o*L-a*F-l*v)*q,t[13]=(e*F-n*L+s*v)*q,t[14]=(x*w-m*R-g*y)*q,t[15]=(h*R-f*w+d*y)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,m=r*f,x=a*h,g=a*f,_=o*f,y=l*c,w=l*h,M=l*f,R=n.x,A=n.y,p=n.z;return s[0]=(1-(x+_))*R,s[1]=(u+M)*R,s[2]=(m-w)*R,s[3]=0,s[4]=(u-M)*A,s[5]=(1-(d+_))*A,s[6]=(g+y)*A,s[7]=0,s[8]=(m+w)*p,s[9]=(g-y)*p,s[10]=(1-(d+x))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),l=xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,h=1/o,f=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=f,Hn.elements[9]*=f,Hn.elements[10]*=f,e.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Pn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Pn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===zs)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Pn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Pn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===zs)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xs=new U,Hn=new te,gp=new U(0,0,0),_p=new U(1,1,1),Ii=new U,La=new U,bn=new U,bu=new te,Su=new In,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Su.setFromEuler(this),this.setFromQuaternion(Su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xp=0,wu=new U,ys=new In,xi=new te,Da=new U,Mr=new U,yp=new U,vp=new In,Tu=new U(1,0,0),Au=new U(0,1,0),Eu=new U(0,0,1),Ru={type:"added"},Mp={type:"removed"},vs={type:"childadded",child:null},cc={type:"childremoved",child:null},hc=!0,uc=!0,Qe=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new mn,n=new In,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new ne}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=hc,this.matrixWorldAutoUpdate=uc,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Tu,t)}rotateY(t){return this.rotateOnAxis(Au,t)}rotateZ(t){return this.rotateOnAxis(Eu,t)}translateOnAxis(t,e){return wu.copy(t).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tu,t)}translateY(t){return this.translateOnAxis(Au,t)}translateZ(t){return this.translateOnAxis(Eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Da.copy(t):Da.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Mr,Da,this.up):xi.lookAt(Da,Mr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(xi),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ru),vs.child=t,this.dispatchEvent(vs),vs.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mp),cc.child=t,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ru),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc=t}};Qe.DEFAULT_UP=new U(0,1,0);var ke=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},bp={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),_=this._getHandJoint(c,x);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Zi={h:0,s:0,l:0};function fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=fp(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=fc(a,r,t+1/3),this.g=fc(a,r,t),this.b=fc(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=Zf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ge.workingToColorSpace(an.copy(this),t),Math.round(ce(an.r*255,0,255))*65536+Math.round(ce(an.g*255,0,255))*256+Math.round(ce(an.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Ge){ge.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Zi),Wn.s===0&&(Wn.h=Zi.h),Zi.s===0&&(Zi.h=Wn.h);let n=sc(Wn.h,Zi.h,e),s=sc(Wn.s,Zi.s,e),r=sc(Wn.l,Zi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Zt;Zt.NAMES=Zf;var Qi=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zn=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xn=new U,yi=new U,dc=new U,vi=new U,Ms=new U,bs=new U,Cu=new U,pc=new U,mc=new U,gc=new U,_c=new ye,xc=new ye,yc=new ye,Xs=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),yi.subVectors(n,e),dc.subVectors(t,e);let a=Xn.dot(Xn),o=Xn.dot(yi),l=Xn.dot(dc),c=yi.dot(yi),h=yi.dot(dc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return _c.setScalar(0),xc.setScalar(0),yc.setScalar(0),_c.fromBufferAttribute(t,e),xc.fromBufferAttribute(t,n),yc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_c,r.x),a.addScaledVector(xc,r.y),a.addScaledVector(yc,r.z),a}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),yi.subVectors(t,e),Xn.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Xn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ms.subVectors(s,n),bs.subVectors(r,n),pc.subVectors(t,n);let l=Ms.dot(pc),c=bs.dot(pc);if(l<=0&&c<=0)return e.copy(n);mc.subVectors(t,s);let h=Ms.dot(mc),f=bs.dot(mc);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ms,a);gc.subVectors(t,r);let u=Ms.dot(gc),m=bs.dot(gc);if(m>=0&&u<=m)return e.copy(r);let x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(bs,o);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return Cu.subVectors(r,s),o=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(Cu,o);let _=1/(g+x+d);return a=x*_,o=d*_,e.copy(n).addScaledVector(Ms,a).addScaledVector(bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Na.copy(n.boundingBox)),Na.applyMatrix4(t.matrixWorld),this.union(Na)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(br),Ua.subVectors(this.max,br),Ss.subVectors(t.a,br),ws.subVectors(t.b,br),Ts.subVectors(t.c,br),!vc(Sp,Ss,ws,Ts,Ua)))return!1;Li.subVectors(ws,Ss),Di.subVectors(Ts,ws),Ji.subVectors(Ss,Ts);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Ji.z,Ji.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Ji.z,0,-Ji.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Ji.y,Ji.x,0];return vc(e,Ss,ws,Ts,Ua)?(Fa.crossVectors(Li,Di),e=[Fa.x,Fa.y,Fa.z],vc(e,Ss,ws,Ts,Ua)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mi=[new U,new U,new U,new U,new U,new U,new U,new U],qn=new U,Na=new Jn,Ss=new U,ws=new U,Ts=new U,Li=new U,Di=new U,Ji=new U,br=new U,Ua=new U,Fa=new U,$i=new U,Sp=[1,0,0,0,1,0,0,0,1];function vc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$i.fromArray(i,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),h=n.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xe=new U,Oa=new ct,wp=0,Fe=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=t!==void 0?Dl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oa.fromBufferAttribute(this,e),Oa.applyMatrix3(t),this.setXY(e,Oa.x,Oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yf(t,this.array)}};var qs=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ys=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Tp=new Jn,Sr=new U,Mc=new U,Ln=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(Mc)),this.expandByPoint(Sr.copy(t.center).sub(Mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ap=0,Cn=new te,bc=new Qe,As=new U,Sn=new Jn,wr=new Jn,Qn=new U,Ba=new U,za=new U,Le=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cp(t)?Ys:qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ba.addVectors(this.boundingBox.min,Sn.min),za.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ba),this.boundingBox.expandByPoint(za)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ba.addVectors(Sn.min,wr.min),za.addVectors(Sn.max,wr.max),Sn.expandByPoint(Ba),Sn.expandByPoint(za)):(Sn.expandByPoint(wr.min),Sn.expandByPoint(wr.max))}Sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qn.fromBufferAttribute(o,c),l&&(As.fromBufferAttribute(t,c),Qn.add(As)),s=Math.max(s,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new U,l[L]=new U;let h=new U,f=new U,d=new U,u=new ct,m=new ct,x=new ct,g=new U,_=new U;function y(L,E,F){c[L]=c[E]=c[F]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,F),u.fromBufferAttribute(r,L),m.fromBufferAttribute(r,E),x.fromBufferAttribute(r,F),f.sub(h),d.sub(h),m.sub(u),x.sub(u);let V=1/(m.x*x.y-x.x*m.y);isFinite(V)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(V),_.copy(d).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(V),o[L].add(g),o[E].add(g),o[F].add(g),l[L].add(_),l[E].add(_),l[F].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,E=w.length;L<E;++L){let F=w[L],V=F.start,O=F.count;for(let W=V,q=Math.min(t.count,V+O);W<q;W+=3)y(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let M=new U,R=new U,A=new U,p=new U;function v(L){A.fromBufferAttribute(s,L),p.copy(A);let E=o[L];M.copy(E),M.sub(A.multiplyScalar(A.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),R.crossVectors(p,E);let V=R.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,V)}for(let L=0,E=n.count;L<E;++L)c[L]&&v(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qn.fromBufferAttribute(t,e),Qn.normalize(),t.setXYZ(e,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let _=0;_<h;_++)d[m++]=c[u++]}return new Fe(d,h,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},kr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gh,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Pu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var dn=new U,Zs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Dl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yf(t,this.data.array)}},Sc=new U,Ep=new U,Rp=new ne,Yn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sc.subVectors(n,e).cross(Ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Sc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rp.getNormalMatrix(t),s=this.coplanarPoint(Sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cp=0,ai=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=lr,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=$c,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},oi=class extends ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Es,Tr=new U,Rs=new U,Cs=new U,Ps=new ct,Ar=new ct,Jf=new te,ka=new U,Er=new U,Ga=new U,Iu=new ct,wc=new ct,Lu=new ct,wi=class extends Qe{constructor(t=new oi){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new Le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new kr(e,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new Zs(n,3,0,!1)),Es.setAttribute("uv",new Zs(n,2,3,!1))}this.geometry=Es,this.material=t,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),Jf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Va(ka.set(-.5,-.5,0),Cs,a,Rs,s,r),Va(Er.set(.5,-.5,0),Cs,a,Rs,s,r),Va(Ga.set(.5,.5,0),Cs,a,Rs,s,r),Iu.set(0,0),wc.set(1,0),Lu.set(1,1);let o=t.ray.intersectTriangle(ka,Er,Ga,!1,Tr);if(o===null&&(Va(Er.set(-.5,.5,0),Cs,a,Rs,s,r),wc.set(0,1),o=t.ray.intersectTriangle(ka,Ga,Er,!1,Tr),o===null))return;let l=t.ray.origin.distanceTo(Tr);l<t.near||l>t.far||e.push({distance:l,point:Tr.clone(),uv:Xs.getInterpolation(Tr,ka,Er,Ga,Iu,wc,Lu,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Va(i,t,e,n,s,r){Ps.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ar.x=r*Ps.x-s*Ps.y,Ar.y=s*Ps.x+r*Ps.y):Ar.copy(Ps),i.copy(t),i.x+=Ar.x,i.y+=Ar.y,i.applyMatrix4(Jf)}var bi=new U,Tc=new U,Ha=new U,Wa=new U,Js=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tc.copy(t).add(e).multiplyScalar(.5),Ha.copy(e).sub(t).normalize(),Wa.copy(this.origin).sub(Tc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ha),o=Wa.dot(this.direction),l=-Wa.dot(Ha),c=Wa.lengthSq(),h=Math.abs(1-a*a),f,d,u,m;if(h>0)if(f=a*l-o,d=a*o-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let x=1/h;f*=x,d*=x,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Tc).addScaledVector(Ha,d),u}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,m=e.x-a.x,x=e.y-a.y,g=e.z-a.z,_=n.x-a.x,y=n.y-a.y,w=n.z-a.z,M=Math.abs(l),R=Math.abs(c),A=Math.abs(h),p,v,L,E,F,V,O,W,q,$,b,z;if(M>=R&&M>=A?(L=l,V=f,q=m,z=_,l>=0?(p=c,v=h,E=d,F=u,O=x,W=g,$=y,b=w):(p=h,v=c,E=u,F=d,O=g,W=x,$=w,b=y)):R>=A?(L=c,V=d,q=x,z=y,c>=0?(p=h,v=l,E=u,F=f,O=g,W=m,$=w,b=_):(p=l,v=h,E=f,F=u,O=m,W=g,$=_,b=w)):(L=h,V=u,q=g,z=w,h>=0?(p=l,v=c,E=f,F=d,O=m,W=x,$=_,b=y):(p=c,v=l,E=d,F=f,O=x,W=m,$=y,b=_)),L===0)return null;let D=p/L,I=v/L,G=1/L,H=E-D*V,Q=F-I*V,X=O-D*q,st=W-I*q,yt=$-D*z,Lt=b-I*z,_t=yt*st-Lt*X,lt=H*Lt-Q*yt,Ut=X*Q-st*H;if(s){if(_t<0||lt<0||Ut<0)return null}else if((_t<0||lt<0||Ut<0)&&(_t>0||lt>0||Ut>0))return null;let kt=_t+lt+Ut;if(kt===0)return null;let Vt=G*(_t*V+lt*q+Ut*z);return(kt>0?Vt<0:Vt>0)?null:this.at(Vt/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Du=new te,Ki=new Js,Xa=new Ln,Nu=new U,qa=new U,Ya=new U,Za=new U,Uu=new U,Fu=new U,Ou=new U,Ja=new ct,$a=new ct,Ka=new ct,Ac=new ye,ja=new ye,Bu=new U,Qa=new U,Jt=class extends Qe{constructor(t=new Le,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ja.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Ac.fromBufferAttribute(a[c],e),o?ja.addScaledVector(Ac,f):ja.addScaledVector(Ac.sub(n),f))}n.add(ja)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(Xa.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Xa,Nu)===null||Ki.origin.distanceToSquared(Nu)>(t.far-t.near)**2))&&(Du.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(Du),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],_=a[g.materialIndex],y=Math.max(g.start,u.start),w=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let M=y,R=w;M<R;M+=3){let A=o.getX(M),p=o.getX(M+1),v=o.getX(M+2);s=to(this,_,t,n,c,h,f,A,p,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=m,_=x;g<_;g+=3){let y=o.getX(g),w=o.getX(g+1),M=o.getX(g+2);s=to(this,a,t,n,c,h,f,y,w,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],_=a[g.materialIndex],y=Math.max(g.start,u.start),w=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let M=y,R=w;M<R;M+=3){let A=M,p=M+1,v=M+2;s=to(this,_,t,n,c,h,f,A,p,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=m,_=x;g<_;g+=3){let y=g,w=g+1,M=g+2;s=to(this,a,t,n,c,h,f,y,w,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Pp(i,t,e,n,s,r,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ki,o),l===null)return null;Qa.copy(o),Qa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Qa);return c<e.near||c>e.far?null:{distance:c,point:Qa.clone(),object:i}}function to(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,qa),i.getVertexAttribute("position",l,Ya),i.getVertexAttribute("position",c,Za);let h=Pp(i,t,e,n,qa,Ya,Za,Bu);if(h){let f=new U;Xs.getBarycoord(Bu,qa,Ya,Za,f),s&&(i.getVertexAttribute("uv",o,Ja),i.getVertexAttribute("uv",l,$a),i.getVertexAttribute("uv",c,Ka),h.uv=new ct().addScaledVector(Ja,f.x).addScaledVector($a,f.y).addScaledVector(Ka,f.z)),r&&(i.getVertexAttribute("uv1",o,Ja),i.getVertexAttribute("uv1",l,$a),i.getVertexAttribute("uv1",c,Ka),h.uv1=new ct().addScaledVector(Ja,f.x).addScaledVector($a,f.y).addScaledVector(Ka,f.z)),a&&(i.getVertexAttribute("normal",o,Uu),i.getVertexAttribute("normal",l,Fu),i.getVertexAttribute("normal",c,Ou),h.normal=new U().addScaledVector(Uu,f.x).addScaledVector(Fu,f.y).addScaledVector(Ou,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Xs.getNormal(qa,Ya,Za,d.normal),h.face=d,h.barycoord=f}return h}var Rr=new ye,zu=new ye,ku=new ye,Gu=new ye,Cr=new ye,eo=new U,Ec=new Ln,Vu=new te,Rc=new Js,$s=class extends Jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dc,this.bindMatrix=new te,this.bindMatrixInverse=new te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,eo),this.boundingBox.expandByPoint(eo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ln),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,eo),this.boundingSphere.expandByPoint(eo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ec.copy(this.boundingSphere),Ec.applyMatrix4(s),t.ray.intersectsSphere(Ec)!==!1&&(Vu.copy(s).invert(),Rc.copy(t.ray).applyMatrix4(Vu),!(this.boundingBox!==null&&Rc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Rc)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Cr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Cr),n.x=Cr.x,n.y=Cr.y,n.z=Cr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ye,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Dc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lf?this.bindMatrixInverse.copy(this.bindMatrix).invert():qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;zu.fromBufferAttribute(s.attributes.skinIndex,t),ku.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Rr.copy(e),e.set(0,0,0,0)):(Rr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Rr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=ku.getComponent(r);if(a!==0){let o=zu.getComponent(r);Gu.copy(Rr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Gu,a)}}return e.isVector4&&(e.w=Rr.w),e.applyMatrix4(this.bindMatrixInverse)}},Ks=class extends Qe{constructor(){super(),this.isBone=!0,this.type="Bone"}},js=class extends on{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Oe,h=Oe,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hu=new te,Ip=new te,Gr=class i{constructor(t=[],e=[]){this.uuid=Ri(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new te)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new te;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Ip;Hu.multiplyMatrices(o,e[r]),Hu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new js(e,t,t,Un,cn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(qt("Skeleton: No bone found with UUID:",r),a=new Ks),this.bones.push(a),this.boneInverses.push(new te().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Qs=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new te,Wu=new te,no=[],Xu=new Jn,Lp=new te,Pr=new Jt,Ir=new Ln,ts=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),Xu.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(Xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),Ir.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),t.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),Wu.multiplyMatrices(n,Is),Pr.matrixWorld=Wu,Pr.raycast(t,no);for(let a=0,o=no.length;a<o;a++){let l=no[a];l.instanceId=r,l.object=this,e.push(l)}no.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(s*this.count),s,this.count,jo,cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ji=new Ln,Dp=new ct(.5,.5),io=new U,Ui=class{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],x=r[9],g=r[10],_=r[11],y=r[12],w=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,u-h,_-m,R-y).normalize(),s[1].setComponents(c+a,u+h,_+m,R+y).normalize(),s[2].setComponents(c+o,u+f,_+x,R+w).normalize(),s[3].setComponents(c-o,u-f,_-x,R-w).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,u-d,_-g,R-M).normalize();else if(s[4].setComponents(c-l,u-d,_-g,R-M).normalize(),e===Pn)s[5].setComponents(c+l,u+d,_+g,R+M).normalize();else if(e===zs)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){ji.center.set(0,0,0);let e=Dp.distanceTo(t.center);return ji.radius=.7071067811865476+e,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(io.x=s.normal.x>0?t.max.x:t.min.x,io.y=s.normal.y>0?t.max.y:t.min.y,io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qu=new te,Ao=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(qu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ui),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Vr=class extends on{constructor(t=[],e=Ai,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},es=class extends on{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $n=class extends on{constructor(t,e,n=En,s,r,a,o=Oe,l=Oe,c,h=si,f=1){if(h!==si&&h!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Hr=class extends $n{constructor(t,e=En,n=Ai,s,r,a=Oe,o=Oe,l,c=si){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wr=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ze=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(f,2));function m(x,g,_,y,w,M,R,A,p,v,L){let E=M/p,F=R/v,V=M/2,O=R/2,W=A/2,q=p+1,$=v+1,b=0,z=0,D=new U;for(let I=0;I<$;I++){let G=I*F-O;for(let H=0;H<q;H++){let Q=H*E-V;D[x]=Q*y,D[g]=G*w,D[_]=W,c.push(D.x,D.y,D.z),D[x]=0,D[g]=0,D[_]=A>0?1:-1,h.push(D.x,D.y,D.z),f.push(H/p),f.push(1-I/v),b+=1}}for(let I=0;I<v;I++)for(let G=0;G<p;G++){let H=d+G+q*I,Q=d+G+q*(I+1),X=d+(G+1)+q*(I+1),st=d+(G+1)+q*I;l.push(H,Q,st),l.push(Q,X,st),z+=6}o.addGroup(u,z,L),u+=z,d+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xr=class i extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yn=class i extends Le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,x=[],g=n/2,_=0;y(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(u,2));function y(){let M=new U,R=new U,A=0,p=(e-t)/n;for(let v=0;v<=r;v++){let L=[],E=v/r,F=E*(e-t)+t;for(let V=0;V<=s;V++){let O=V/s,W=O*l+o,q=Math.sin(W),$=Math.cos(W);R.x=F*q,R.y=-E*n+g,R.z=F*$,f.push(R.x,R.y,R.z),M.set(q,p,$).normalize(),d.push(M.x,M.y,M.z),u.push(O,1-E),L.push(m++)}x.push(L)}for(let v=0;v<s;v++)for(let L=0;L<r;L++){let E=x[L][v],F=x[L+1][v],V=x[L+1][v+1],O=x[L][v+1];(t>0||L!==0)&&(h.push(E,F,O),A+=3),(e>0||L!==r-1)&&(h.push(F,V,O),A+=3)}c.addGroup(_,A,0),_+=A}function w(M){let R=m,A=new ct,p=new U,v=0,L=M===!0?t:e,E=M===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,g*E,0),d.push(0,E,0),u.push(.5,.5),m++;let F=m;for(let V=0;V<=s;V++){let W=V/s*l+o,q=Math.cos(W),$=Math.sin(W);p.x=L*$,p.y=g*E,p.z=L*q,f.push(p.x,p.y,p.z),d.push(0,E,0),A.x=q*.5+.5,A.y=$*.5*E+.5,u.push(A.x,A.y),m++}for(let V=0;V<s;V++){let O=R+V,W=F+V;M===!0?h.push(W,W+1,O):h.push(W+1,W,O),v+=3}c.addGroup(_,v,M===!0?1:2),_+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pe=class i extends yn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qr=class i extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let w=new U,M=new U,R=new U;for(let A=0;A<e.length;A+=3)u(e[A+0],w),u(e[A+1],M),u(e[A+2],R),l(w,M,R,y)}function l(y,w,M,R){let A=R+1,p=[];for(let v=0;v<=A;v++){p[v]=[];let L=y.clone().lerp(M,v/A),E=w.clone().lerp(M,v/A),F=A-v;for(let V=0;V<=F;V++)V===0&&v===A?p[v][V]=L:p[v][V]=L.clone().lerp(E,V/F)}for(let v=0;v<A;v++)for(let L=0;L<2*(A-v)-1;L++){let E=Math.floor(L/2);L%2===0?(d(p[v][E+1]),d(p[v+1][E]),d(p[v][E])):(d(p[v][E+1]),d(p[v+1][E+1]),d(p[v+1][E]))}}function c(y){let w=new U;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(y),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let y=new U;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let M=g(y)/2/Math.PI+.5,R=_(y)/Math.PI+.5;a.push(M,1-R)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){let w=a[y+0],M=a[y+2],R=a[y+4],A=Math.max(w,M,R),p=Math.min(w,M,R);A>.9&&p<.1&&(w<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function u(y,w){let M=y*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function m(){let y=new U,w=new U,M=new U,R=new U,A=new ct,p=new ct,v=new ct;for(let L=0,E=0;L<r.length;L+=9,E+=6){y.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),A.set(a[E+0],a[E+1]),p.set(a[E+2],a[E+3]),v.set(a[E+4],a[E+5]),R.copy(y).add(w).add(M).divideScalar(3);let F=g(R);x(A,E+0,y,F),x(p,E+2,w,F),x(v,E+4,M,F)}}function x(y,w,M,R){R<0&&y.x===1&&(a[w]=y.x-1),M.x===0&&M.z===0&&(a[w]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function _(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ct:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new te;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ce(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ce(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},tr=class extends wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Eo=class extends tr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Yu=new U,Zu=new U,Cc=new xh,Pc=new xh,Ic=new xh,Dn=class extends wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Zu.subVectors(s[0],s[1]).add(s[0]),c=Zu);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Yu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Cc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,x,g),Pc.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,x,g),Ic.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Pc.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Ic.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Cc.calc(l),Pc.calc(l),Ic.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ju(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Np(i,t){let e=1-i;return e*e*t}function Up(i,t){return 2*(1-i)*i*t}function Fp(i,t){return i*i*t}function Dr(i,t,e,n){return Np(i,t)+Up(i,e)+Fp(i,n)}function Op(i,t){let e=1-i;return e*e*e*t}function Bp(i,t){let e=1-i;return 3*e*e*i*t}function zp(i,t){return 3*(1-i)*i*i*t}function kp(i,t){return i*i*i*t}function Nr(i,t,e,n,s){return Op(i,t)+Bp(i,e)+zp(i,n)+kp(i,s)}var Yr=class extends wn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ro=class extends wn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y),Nr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zr=class extends wn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends wn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends wn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends wn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y),Dr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ns=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Ju(o,l.x,c.x,h.x,f.x),Ju(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},Po=Object.freeze({__proto__:null,ArcCurve:Eo,CatmullRomCurve3:Dn,CubicBezierCurve:Yr,CubicBezierCurve3:Ro,EllipseCurve:tr,LineCurve:Zr,LineCurve3:Co,QuadraticBezierCurve:Jr,QuadraticBezierCurve3:$r,SplineCurve:ns}),Io=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Po[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Po[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Kr=class extends Io{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Zr(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Jr(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Yr(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ns(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new tr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},li=class extends Kr{constructor(t){super(t),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Kr().fromJSON(s))}return this}};function Gp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=$f(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=qp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let d=e;d<s;d+=e){let u=i[d],m=i[d+1];u<o&&(o=u),m<l&&(l=m),u>h&&(h=u),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return jr(r,a,e,o,l,c,0),a}function $f(i,t,e,n,s){let r;if(s===im(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=$u(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=$u(a/n|0,i[a],i[a+1],r);return r&&er(r,r.next)&&(ta(r),r=r.next),r}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(er(e,e.next)||Ue(e.prev,e,e.next)===0)){if(ta(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function jr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Kp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Hp(i,n,s,r):Vp(i)){t.push(l.i,i.i,c.i),ta(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Wp(is(i),t),jr(i,t,e,n,s,r,2)):a===2&&Xp(i,t,e,n,s,r):jr(is(i),t,e,n,s,r,1);break}}}function Vp(i){let t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&Lr(s,o,r,l,a,c,m.x,m.y)&&Ue(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Hp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ue(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),m=Math.min(h,f,d),x=Math.max(o,l,c),g=Math.max(h,f,d),_=Bc(u,m,t,e,n),y=Bc(x,g,t,e,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=_&&M&&M.z<=y;){if(w.x>=u&&w.x<=x&&w.y>=m&&w.y<=g&&w!==s&&w!==a&&Lr(o,h,l,f,c,d,w.x,w.y)&&Ue(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=u&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Lr(o,h,l,f,c,d,M.x,M.y)&&Ue(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=_;){if(w.x>=u&&w.x<=x&&w.y>=m&&w.y<=g&&w!==s&&w!==a&&Lr(o,h,l,f,c,d,w.x,w.y)&&Ue(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=y;){if(M.x>=u&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Lr(o,h,l,f,c,d,M.x,M.y)&&Ue(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Wp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!er(n,s)&&jf(n,e,e.next,s)&&Qr(n,s)&&Qr(s,n)&&(t.push(n.i,e.i,s.i),ta(e),ta(e.next),e=i=s),e=e.next}while(e!==i);return is(e)}function Xp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tm(a,o)){let l=Qf(a,o);a=is(a,a.next),l=is(l,l.next),jr(a,t,e,n,s,r,0),jr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function qp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=$f(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Qp(c))}s.sort(Yp);for(let r=0;r<s.length;r++)e=Zp(s[r],e);return e}function Yp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zp(i,t){let e=Jp(i,t);if(!e)return t;let n=Qf(e,i);return is(n,n.next),is(e,e.next)}function Jp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(er(i,e))return e;do{if(er(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Kf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Qr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&$p(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function $p(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function Kp(i,t,e,n){let s=i;do s.z===0&&(s.z=Bc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jp(s)}function jp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Qp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Kf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Lr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Kf(i,t,e,n,s,r,a,o)}function tm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!em(i,t)&&(Qr(i,t)&&Qr(t,i)&&nm(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||er(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function er(i,t){return i.x===t.x&&i.y===t.y}function jf(i,t,e,n){let s=ro(Ue(i,t,e)),r=ro(Ue(i,t,n)),a=ro(Ue(e,n,i)),o=ro(Ue(e,n,t));return!!(s!==r&&a!==o||s===0&&so(i,e,t)||r===0&&so(i,n,t)||a===0&&so(e,i,n)||o===0&&so(e,t,n))}function so(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ro(i){return i>0?1:i<0?-1:0}function em(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&jf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qr(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function nm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qf(i,t){let e=zc(i.i,i.x,i.y),n=zc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $u(i,t,e,n){let s=zc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function im(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var kc=class{static triangulate(t,e,n=2){return Gp(t,e,n)}},ii=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ku(t),ju(n,t);let a=t.length;e.forEach(Ku);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ju(n,e[l]);let o=kc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ku(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ju(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var nr=class i extends Le{constructor(t=new li([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:sm,w,M=!1,R,A,p,v;if(_){w=_.getSpacedPoints(h),M=!0,d=!1;let tt=_.isCatmullRomCurve3?_.closed:!1;R=_.computeFrenetFrames(h,tt),A=new U,p=new U,v=new U}d||(g=0,u=0,m=0,x=0);let L=o.extractPoints(c),E=L.shape,F=L.holes;!ii.isClockWise(E)&&(E=E.reverse());for(let tt=0,mt=F.length;tt<mt;tt++){let dt=F[tt];ii.isClockWise(dt)&&(F[tt]=dt.reverse())}function O(tt){let dt=10000000000000001e-36,At=tt[0];for(let ot=1;ot<=tt.length;ot++){let Ht=ot%tt.length,Dt=tt[Ht],se=Dt.x-At.x,pe=Dt.y-At.y,Me=se*se+pe*pe,k=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(At.x),Math.abs(At.y)),He=dt*k*k;if(Me<=He){tt.splice(Ht,1),ot--;continue}At=Dt}}O(E),F.forEach(O);let W=F.length,q=E;for(let tt=0;tt<W;tt++){let mt=F[tt];E=E.concat(mt)}function $(tt,mt,dt){return mt||Xt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(mt,dt)}let b=E.length;function z(tt,mt,dt){let At,ot,Ht,Dt=tt.x-mt.x,se=tt.y-mt.y,pe=dt.x-tt.x,Me=dt.y-tt.y,k=Dt*Dt+se*se,He=Dt*Me-se*pe;if(Math.abs(He)>Number.EPSILON){let ue=Math.sqrt(k),Re=Math.sqrt(pe*pe+Me*Me),vt=mt.x-se/ue,Be=mt.y+Dt/ue,Yt=dt.x-Me/Re,Qt=dt.y+pe/Re,C=((Yt-vt)*Me-(Qt-Be)*pe)/(Dt*Me-se*pe);At=vt+Dt*C-tt.x,ot=Be+se*C-tt.y;let S=At*At+ot*ot;if(S<=2)return new ct(At,ot);Ht=Math.sqrt(S/2)}else{let ue=!1;Dt>Number.EPSILON?pe>Number.EPSILON&&(ue=!0):Dt<-Number.EPSILON?pe<-Number.EPSILON&&(ue=!0):Math.sign(se)===Math.sign(Me)&&(ue=!0),ue?(At=-se,ot=Dt,Ht=Math.sqrt(k)):(At=Dt,ot=se,Ht=Math.sqrt(k/2))}return new ct(At/Ht,ot/Ht)}let D=[];for(let tt=0,mt=q.length,dt=mt-1,At=tt+1;tt<mt;tt++,dt++,At++)dt===mt&&(dt=0),At===mt&&(At=0),D[tt]=z(q[tt],q[dt],q[At]);let I=[],G,H=D.concat();for(let tt=0,mt=W;tt<mt;tt++){let dt=F[tt];G=[];for(let At=0,ot=dt.length,Ht=ot-1,Dt=At+1;At<ot;At++,Ht++,Dt++)Ht===ot&&(Ht=0),Dt===ot&&(Dt=0),G[At]=z(dt[At],dt[Ht],dt[Dt]);I.push(G),H=H.concat(G)}let Q;if(g===0)Q=ii.triangulateShape(q,F);else{let tt=[],mt=[];for(let dt=0;dt<g;dt++){let At=dt/g,ot=u*Math.cos(At*Math.PI/2),Ht=m*Math.sin(At*Math.PI/2)+x;for(let Dt=0,se=q.length;Dt<se;Dt++){let pe=$(q[Dt],D[Dt],Ht);lt(pe.x,pe.y,-ot),At===0&&tt.push(pe)}for(let Dt=0,se=W;Dt<se;Dt++){let pe=F[Dt];G=I[Dt];let Me=[];for(let k=0,He=pe.length;k<He;k++){let ue=$(pe[k],G[k],Ht);lt(ue.x,ue.y,-ot),At===0&&Me.push(ue)}At===0&&mt.push(Me)}}Q=ii.triangulateShape(tt,mt)}let X=Q.length,st=m+x;for(let tt=0;tt<b;tt++){let mt=d?$(E[tt],H[tt],st):E[tt];M?(p.copy(R.normals[0]).multiplyScalar(mt.x),A.copy(R.binormals[0]).multiplyScalar(mt.y),v.copy(w[0]).add(p).add(A),lt(v.x,v.y,v.z)):lt(mt.x,mt.y,0)}for(let tt=1;tt<=h;tt++)for(let mt=0;mt<b;mt++){let dt=d?$(E[mt],H[mt],st):E[mt];M?(p.copy(R.normals[tt]).multiplyScalar(dt.x),A.copy(R.binormals[tt]).multiplyScalar(dt.y),v.copy(w[tt]).add(p).add(A),lt(v.x,v.y,v.z)):lt(dt.x,dt.y,f/h*tt)}for(let tt=g-1;tt>=0;tt--){let mt=tt/g,dt=u*Math.cos(mt*Math.PI/2),At=m*Math.sin(mt*Math.PI/2)+x;for(let ot=0,Ht=q.length;ot<Ht;ot++){let Dt=$(q[ot],D[ot],At);lt(Dt.x,Dt.y,f+dt)}for(let ot=0,Ht=F.length;ot<Ht;ot++){let Dt=F[ot];G=I[ot];for(let se=0,pe=Dt.length;se<pe;se++){let Me=$(Dt[se],G[se],At);M?lt(Me.x,Me.y+w[h-1].y,w[h-1].x+dt):lt(Me.x,Me.y,f+dt)}}}yt(),Lt();function yt(){let tt=s.length/3;if(d){let mt=0,dt=b*mt;for(let At=0;At<X;At++){let ot=Q[At];Ut(ot[2]+dt,ot[1]+dt,ot[0]+dt)}mt=h+g*2,dt=b*mt;for(let At=0;At<X;At++){let ot=Q[At];Ut(ot[0]+dt,ot[1]+dt,ot[2]+dt)}}else{for(let mt=0;mt<X;mt++){let dt=Q[mt];Ut(dt[2],dt[1],dt[0])}for(let mt=0;mt<X;mt++){let dt=Q[mt];Ut(dt[0]+b*h,dt[1]+b*h,dt[2]+b*h)}}n.addGroup(tt,s.length/3-tt,0)}function Lt(){let tt=s.length/3,mt=0;_t(q,mt),mt+=q.length;for(let dt=0,At=F.length;dt<At;dt++){let ot=F[dt];_t(ot,mt),mt+=ot.length}n.addGroup(tt,s.length/3-tt,1)}function _t(tt,mt){let dt=tt.length;for(;--dt>=0;){let At=dt,ot=dt-1;ot<0&&(ot=tt.length-1);for(let Ht=0,Dt=h+g*2;Ht<Dt;Ht++){let se=b*Ht,pe=b*(Ht+1),Me=mt+At+se,k=mt+ot+se,He=mt+ot+pe,ue=mt+At+pe;kt(Me,k,He,ue)}}}function lt(tt,mt,dt){l.push(tt),l.push(mt),l.push(dt)}function Ut(tt,mt,dt){Vt(tt),Vt(mt),Vt(dt);let At=s.length/3,ot=y.generateTopUV(n,s,At-3,At-2,At-1);ie(ot[0]),ie(ot[1]),ie(ot[2])}function kt(tt,mt,dt,At){Vt(tt),Vt(mt),Vt(At),Vt(mt),Vt(dt),Vt(At);let ot=s.length/3,Ht=y.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);ie(Ht[0]),ie(Ht[1]),ie(Ht[3]),ie(Ht[1]),ie(Ht[2]),ie(Ht[3])}function Vt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function ie(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return rm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Po[s.type]().fromJSON(s)),new i(n,t.options)}},sm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],u=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],_=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-f),new ct(d,1-m),new ct(x,1-_)]:[new ct(o,1-l),new ct(h,1-f),new ct(u,1-m),new ct(g,1-_)]}};function rm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ir=class i extends qr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ea=class i extends Le{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new U,d=new ct,u=new U,m=new U,x=new U,g=0,_=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,_=t[y+1].y-t[y].y,u.x=_*1,u.y=-g,u.z=_*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,_=t[y+1].y-t[y].y,u.x=_*1,u.y=-g,u.z=_*0,m.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(m)}for(let y=0;y<=e;y++){let w=n+y*h*s,M=Math.sin(w),R=Math.cos(w);for(let A=0;A<=t.length-1;A++){f.x=t[A].x*M,f.y=t[A].y,f.z=t[A].x*R,a.push(f.x,f.y,f.z),d.x=y/e,d.y=A/(t.length-1),o.push(d.x,d.y);let p=l[3*A+0]*M,v=l[3*A+1],L=l[3*A+0]*R;c.push(p,v,L)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let M=w+y*t.length,R=M,A=M+t.length,p=M+t.length+1,v=M+1;r.push(R,A,v),r.push(p,v,A)}this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("uv",new ee(o,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},na=class i extends qr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},he=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],m=[],x=[],g=[];for(let _=0;_<h;_++){let y=_*d-a;for(let w=0;w<c;w++){let M=w*f-r;m.push(M,-y,0),x.push(0,0,1),g.push(w/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<o;y++){let w=y+c*_,M=y+c*(_+1),R=y+1+c*(_+1),A=y+1+c*_;u.push(w,M,A),u.push(M,R,A)}this.setIndex(u),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ia=class i extends Le{constructor(t=new li([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(a,2));function c(h){let f=s.length/3,d=h.extractPoints(e),u=d.shape,m=d.holes;ii.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,_=m.length;g<_;g++){let y=m[g];ii.isClockWise(y)===!0&&(m[g]=y.reverse())}let x=ii.triangulateShape(u,m);for(let g=0,_=m.length;g<_;g++){let y=m[g];u=u.concat(y)}for(let g=0,_=u.length;g<_;g++){let y=u[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,_=x.length;g<_;g++){let y=x[g],w=y[0]+f,M=y[1]+f,R=y[2]+f;n.push(w,M,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return am(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function am(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var vn=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new U,d=new U,u=[],m=[],x=[],g=[];for(let _=0;_<=n;_++){let y=[],w=_/n,M=a+w*o,R=t*Math.cos(M),A=Math.sqrt(t*t-R*R),p=0;_===0&&a===0?p=.5/e:_===n&&l===Math.PI&&(p=-.5/e);for(let v=0;v<=e;v++){let L=v/e,E=s+L*r;f.x=-A*Math.cos(E),f.y=R,f.z=A*Math.sin(E),m.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(L+p,1-w),y.push(c++)}h.push(y)}for(let _=0;_<n;_++)for(let y=0;y<e;y++){let w=h[_][y+1],M=h[_][y],R=h[_+1][y],A=h[_+1][y+1];(_!==0||a>0)&&u.push(w,M,A),(_!==n-1||l<Math.PI)&&u.push(M,R,A)}this.setIndex(u),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Te=class i extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new U,u=new U,m=new U;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let _=0;_<=s;_++){let y=_/s*r;u.x=(t+e*Math.cos(g))*Math.cos(y),u.y=(t+e*Math.cos(g))*Math.sin(y),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),m.subVectors(u,d).normalize(),h.push(m.x,m.y,m.z),f.push(_/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let _=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,w=(s+1)*(x-1)+g,M=(s+1)*x+g;l.push(_,y,M),l.push(y,w,M)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ci=class i extends Le{constructor(t=new $r(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new ct,h=new U,f=[],d=[],u=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(u,2));function x(){for(let w=0;w<e;w++)g(w);g(r===!1?e:0),y(),_()}function g(w){h=t.getPointAt(w/e,h);let M=a.normals[w],R=a.binormals[w];for(let A=0;A<=s;A++){let p=A/s*Math.PI*2,v=Math.sin(p),L=-Math.cos(p);l.x=L*M.x+v*R.x,l.y=L*M.y+v*R.y,l.z=L*M.z+v*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function _(){for(let w=1;w<=e;w++)for(let M=1;M<=s;M++){let R=(s+1)*(w-1)+(M-1),A=(s+1)*w+(M-1),p=(s+1)*w+M,v=(s+1)*(w-1)+M;m.push(R,A,v),m.push(A,p,v)}}function y(){for(let w=0;w<=e;w++)for(let M=0;M<=s;M++)c.x=w/e,c.y=M/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Po[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qu(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=hs(i[e]);for(let s in n)t[s]=n[s]}return t}function Qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function om(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var td={clone:hs,merge:hn},lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Lo=class extends Tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nn=class extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=va,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var sa=class extends ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=va,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Yo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Do=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},No=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ls(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ao(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uo=class extends Fi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:r=t,o=2*e-n;break;case Oc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fc:a=t,l=2*n-e;break;case Oc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,_=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,w=(-1-u)*g+(1.5+u)*x+.5*m,M=u*g-u*x;for(let R=0;R!==o;++R)r[R]=_*a[h+R]+y*a[c+R]+w*a[l+R]+M*a[f+R];return r}},Fo=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Oo=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bo=class extends Fi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),x=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*m;return r}let d=o*2,u=t-1;for(let m=0;m!==o;++m){let x=a[c+m],g=a[l+m],_=u*d+m*2,y=f[_],w=f[_+1],M=t*d+m*2,R=h[M],A=h[M+1],p=um(n,e,y,R,s);r[m]=ed(p,x,w,A,g)}return r}};function ed(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function hm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function um(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ed(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=hm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ls(e,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ls(t.times,Array),values:Ls(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ao(t.settings)&&(n.settings={inTangents:Ls(t.settings.inTangents,Array),outTangents:Ls(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case Mo:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break;case Nc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ao(this.settings)&&(tf(this.settings.inTangents,t),tf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ao(this.settings)&&(ef(this.settings.inTangents,t),ef(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&up(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[d+m]||x!==e[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ao(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ef(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Mo;var Oi=class extends An{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Ur;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="color";var ko=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};ko.prototype.ValueTypeName="number";var Go=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)In.slerpFlat(r,0,a,c-o,a,c,l);return r}},ra=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends An{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Ur;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Vo.prototype.ValueTypeName="vector";var fo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(nf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!nf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function nf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ho=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nd=new Ho,sr=class{constructor(t){this.manager=t!==void 0?t:nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ds=new WeakMap,Wo=class extends sr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=fo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Ds.get(a);f===void 0&&(f=[],Ds.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=ks("img");function l(){h(),e&&e(this);let f=Ds.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}Ds.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),fo.remove(`image:${t}`);let d=Ds.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];m.onError&&m.onError(f)}Ds.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),fo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var aa=class extends sr{constructor(t){super(t)}load(t,e,n,s){let r=new on,a=new Wo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},rr=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},zi=class extends rr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Lc=new te,sf=new U,rf=new U,oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(sf),rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Lc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oo=new U,lo=new In,ti=new U,la=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oo,lo,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(oo,lo,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,lo,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ni=new U,af=new ct,of=new ct,je=class extends la{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,af,of),e.subVectors(of,af)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Gc=class extends oa{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0}},Ti=class extends rr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ss=class extends la{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vc=class extends oa{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hi=class extends rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ns=-90,Us=1,ar=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(Ns,Us,t,e);s.layers=this.layers,this.add(s);let r=new je(Ns,Us,t,e);r.layers=this.layers,this.add(r);let a=new je(Ns,Us,t,e);a.layers=this.layers,this.add(a);let o=new je(Ns,Us,t,e);o.layers=this.layers,this.add(o);let l=new je(Ns,Us,t,e);l.layers=this.layers,this.add(l);let c=new je(Ns,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Xo=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vh="\\[\\]\\.:\\/",fm=new RegExp("["+vh+"]","g"),Mh="[^"+vh+"]",dm="[^"+vh.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",Mh),mm=/(WCOD+)?/.source.replace("WCOD",dm),gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),_m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),xm=new RegExp("^"+pm+mm+gm+_m+"$"),ym=["material","materials","bones","map"],co=["__proto__","constructor","prototype"],Hc=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fm,"")}static parseTrackName(t){let e=xm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ym.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(co.includes(n)||co.includes(e.objectIndex)||co.includes(s)||co.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Hc;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nx=new Float32Array(1);var lf=new te,ca=class{constructor(t,e,n=0,s=1/0){this.ray=new Js(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lf),this}intersectObject(t,e=!0,n=[]){return Wc(t,this,n,e),n.sort(cf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Wc(t[s],this,n,e);return n.sort(cf),n}};function cf(i,t){return i.distance-t.distance}function Wc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Wc(r[a],t,e,!0)}}var Xc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function bh(i,t,e,n){let s=vm(n);switch(e){case ch:return i*t;case jo:return i*t/s.components*s.byteLength;case Qo:return i*t/s.components*s.byteLength;case Vi:return i*t*2/s.components*s.byteLength;case tl:return i*t*2/s.components*s.byteLength;case hh:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case el:return i*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:case rl:return Math.max(i,16)*Math.max(t,8)/4;case nl:case sl:return Math.max(i,8)*Math.max(t,8)/2;case al:case ol:case cl:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ll:case xa:case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Al:case El:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cl:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ya:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vm(i){switch(i){case Mn:case rh:return{byteLength:1,components:1};case cr:case ah:case Rn:return{byteLength:2,components:1};case $o:case Ko:return{byteLength:2,components:4};case En:case Jo:case cn:return{byteLength:4,components:1};case oh:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Am(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let m=1;m<d.length;m++){let x=d[u],g=d[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++u,d[u]=g)}d.length=u+1;for(let m=0,x=d.length;m<x;m++){let g=d[m];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rm=`#ifdef USE_ALPHAHASH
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
#endif`,Cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dm=`#ifdef USE_AOMAP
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
#endif`,Nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Um=`#ifdef USE_BATCHING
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
#endif`,Fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,km=`#ifdef USE_IRIDESCENCE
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
#endif`,Gm=`#ifdef USE_BUMPMAP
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$m=`#define PI 3.141592653589793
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
} // validated`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n0="gl_FragColor = linearToOutputTexel( gl_FragColor );",i0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d0=`#ifdef USE_GRADIENTMAP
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
}`,p0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,x0=`#ifdef USE_ANISOTROPY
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
#endif`,y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S0=`PhysicalMaterial material;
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
#endif`,w0=`uniform sampler2D dfgLUT;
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
}`,T0=`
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,C0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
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
#endif`,G0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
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
#endif`,$0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ug=`float getShadowMask() {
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
}`,fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform float backgroundBlurriness;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`#include <common>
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
}`,Dg=`#if DEPTH_PACKING == 3200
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
}`,Ng=`#define DISTANCE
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
}`,Ug=`#define DISTANCE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`uniform float scale;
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Vg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define MATCAP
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
}`,qg=`#define NORMAL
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
}`,Yg=`#define NORMAL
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
}`,Zg=`#define PHONG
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
}`,Jg=`#define PHONG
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
}`,$g=`#define STANDARD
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
}`,Kg=`#define STANDARD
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
}`,jg=`#define TOON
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
}`,Qg=`#define TOON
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
}`,t1=`uniform float size;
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
}`,e1=`uniform vec3 diffuse;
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
}`,n1=`#include <common>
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
}`,i1=`uniform vec3 color;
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
}`,s1=`uniform float rotation;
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
}`,r1=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Em,alphahash_pars_fragment:Rm,alphamap_fragment:Cm,alphamap_pars_fragment:Pm,alphatest_fragment:Im,alphatest_pars_fragment:Lm,aomap_fragment:Dm,aomap_pars_fragment:Nm,batching_pars_vertex:Um,batching_vertex:Fm,begin_vertex:Om,beginnormal_vertex:Bm,bsdfs:zm,iridescence_fragment:km,bumpmap_pars_fragment:Gm,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Wm,clipping_planes_vertex:Xm,color_fragment:qm,color_pars_fragment:Ym,color_pars_vertex:Zm,color_vertex:Jm,common:$m,defaultnormal_vertex:Km,displacementmap_pars_vertex:jm,displacementmap_vertex:Qm,emissivemap_fragment:t0,emissivemap_pars_fragment:e0,colorspace_fragment:n0,colorspace_pars_fragment:i0,envmap_fragment:s0,envmap_common_pars_fragment:r0,envmap_pars_fragment:a0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:x0,envmap_vertex:l0,fog_vertex:c0,fog_pars_vertex:h0,fog_fragment:u0,fog_pars_fragment:f0,gradientmap_pars_fragment:d0,lightmap_pars_fragment:p0,lights_lambert_fragment:m0,lights_lambert_pars_fragment:g0,lights_pars_begin:_0,lights_toon_fragment:y0,lights_toon_pars_fragment:v0,lights_phong_fragment:M0,lights_phong_pars_fragment:b0,lights_physical_fragment:S0,lights_physical_pars_fragment:w0,lights_fragment_begin:T0,lights_fragment_maps:A0,lights_fragment_end:E0,lightprobes_pars_fragment:R0,logdepthbuf_fragment:C0,logdepthbuf_pars_fragment:P0,logdepthbuf_pars_vertex:I0,logdepthbuf_vertex:L0,map_fragment:D0,map_pars_fragment:N0,map_particle_fragment:U0,map_particle_pars_fragment:F0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:B0,morphinstance_vertex:z0,morphcolor_vertex:k0,morphnormal_vertex:G0,morphtarget_pars_vertex:V0,morphtarget_vertex:H0,normal_fragment_begin:W0,normal_fragment_maps:X0,normal_pars_fragment:q0,normal_pars_vertex:Y0,normal_vertex:Z0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:Q0,opaque_fragment:tg,packing:eg,premultiplied_alpha_fragment:ng,project_vertex:ig,dithering_fragment:sg,dithering_pars_fragment:rg,roughnessmap_fragment:ag,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:lg,shadowmap_pars_vertex:cg,shadowmap_vertex:hg,shadowmask_pars_fragment:ug,skinbase_vertex:fg,skinning_pars_vertex:dg,skinning_vertex:pg,skinnormal_vertex:mg,specularmap_fragment:gg,specularmap_pars_fragment:_g,tonemapping_fragment:xg,tonemapping_pars_fragment:yg,transmission_fragment:vg,transmission_pars_fragment:Mg,uv_pars_fragment:bg,uv_pars_vertex:Sg,uv_vertex:wg,worldpos_vertex:Tg,background_vert:Ag,background_frag:Eg,backgroundCube_vert:Rg,backgroundCube_frag:Cg,cube_vert:Pg,cube_frag:Ig,depth_vert:Lg,depth_frag:Dg,distance_vert:Ng,distance_frag:Ug,equirect_vert:Fg,equirect_frag:Og,linedashed_vert:Bg,linedashed_frag:zg,meshbasic_vert:kg,meshbasic_frag:Gg,meshlambert_vert:Vg,meshlambert_frag:Hg,meshmatcap_vert:Wg,meshmatcap_frag:Xg,meshnormal_vert:qg,meshnormal_frag:Yg,meshphong_vert:Zg,meshphong_frag:Jg,meshphysical_vert:$g,meshphysical_frag:Kg,meshtoon_vert:jg,meshtoon_frag:Qg,points_vert:t1,points_frag:e1,shadow_vert:n1,shadow_frag:i1,sprite_vert:s1,sprite_frag:r1},Sa=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:rs});r.uniforms.tEquirect.value=e;let a=new Jt(s,r),o=e.minFilter;return e.minFilter===ls&&(e.minFilter=pn),new ar(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ar(1,10,null),this._boxMesh=new Jt(new Ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ai||t.mapping===Gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=id(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ol(i,t,e){return new Sa(i,{minFilter:ls,generateMipmaps:t,type:Rn,colorSpace:Fr,depthBuffer:e})}function fr(i,t,e){return new Tn({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:en,blending:rs,depthTest:!1,depthWrite:!1})}function id(i){return fr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sd(i){return fr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var a1=256,rd=256,o1=512,Th=class{constructor(t){this._cubeMapGenerator=new Fl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ll(6/r),16),a1),o=Math.min(2*a,rd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ol(a,!1,!1),n.texture.minFilter=pn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=l1());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ai||t.mapping===Gi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ll(s),rd),o1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ol(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function l1(){return fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},pi={basic:{uniforms:hn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:hn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:hn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:hn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:hn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:hn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:hn([Pt.points,Pt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:hn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:hn([Pt.common,Pt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:hn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:hn([Pt.sprite,Pt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:hn([Pt.common,Pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:hn([Pt.lights,Pt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};pi.physical={uniforms:hn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Nl={r:0,b:0,g:0},c1=new te,Td=new ne;Td.set(-1,0,0,0,1,0,0,0,1);function h1(i,t,e,n,s,r){let a=new Zt(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,m=null;function x(R){let A=R.isScene===!0?R.background:null;if(A&&A.isTexture){let p=A.mapping;(p===Ai||p===Gi||p===fa||p===da)&&R.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(R):A=t.get(A)}return A}function g(R){let A=R.background,p=u.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},u.set(R,p));let v=R.backgroundBlurriness;if(p.texture!==A||p.version!==A.pmremVersion||p.blurriness!==v){let L=A.image;if(!(L&&(A.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;m===null&&(m=new Th(i)),p.renderTarget=m.fromTexture(A,v,p.renderTarget),p.texture!==A&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),A.addEventListener("dispose",p.onTextureDispose),p.texture=A),p.version=A.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function _(R){let A=!1,p=x(R);p===null?w(a,o):p&&p.isColor&&(w(p,1),A=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,A){let p=x(A);p&&p.isCubeTexture?(c===void 0&&(c=new Jt(new Ze(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:hs(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,L,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(c1.makeRotationFromEuler(A.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Td),c.material.toneMapped=ge.getTransfer(p.colorSpace)!==Se,(h!==p||f!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,f=p.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Jt(new he(2,2),new Tn({name:"BackgroundMaterial",uniforms:hs(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ge.getTransfer(p.colorSpace)!==Se,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||f!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,f=p.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function w(R,A){R.getRGB(Nl,yh(i)),e.buffers.color.setClear(Nl.r,Nl.g,Nl.b,A,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(R,A=1){a.set(R),o=A,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,w(a,o)},render:_,addToRenderList:y,dispose:M}}function u1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(F,V,O,W,q){let $=!1,b=f(F,W,O,V);r!==b&&(r=b,c(r.object)),$=u(F,W,O,q),$&&m(F,W,O,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(F,V,O,W),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function f(F,V,O,W){let q=W.wireframe===!0,$=n[V.id];$===void 0&&($={},n[V.id]=$);let b=F.isInstancedMesh===!0?F.id:0,z=$[b];z===void 0&&(z={},$[b]=z);let D=z[O.id];D===void 0&&(D={},z[O.id]=D);let I=D[q];return I===void 0&&(I=d(l()),D[q]=I),I}function d(F){let V=[],O=[],W=[];for(let q=0;q<e;q++)V[q]=0,O[q]=0,W[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:O,attributeDivisors:W,object:F,attributes:{},index:null}}function u(F,V,O,W){let q=r.attributes,$=V.attributes,b=0,z=O.getAttributes();for(let D in z)if(z[D].location>=0){let G=q[D],H=$[D];if(H===void 0&&(D==="instanceMatrix"&&F.instanceMatrix&&(H=F.instanceMatrix),D==="instanceColor"&&F.instanceColor&&(H=F.instanceColor)),G===void 0||G.attribute!==H||H&&G.data!==H.data)return!0;b++}return r.attributesNum!==b||r.index!==W}function m(F,V,O,W){let q={},$=V.attributes,b=0,z=O.getAttributes();for(let D in z)if(z[D].location>=0){let G=$[D];G===void 0&&(D==="instanceMatrix"&&F.instanceMatrix&&(G=F.instanceMatrix),D==="instanceColor"&&F.instanceColor&&(G=F.instanceColor));let H={};H.attribute=G,G&&G.data&&(H.data=G.data),q[D]=H,b++}r.attributes=q,r.attributesNum=b,r.index=W}function x(){let F=r.newAttributes;for(let V=0,O=F.length;V<O;V++)F[V]=0}function g(F){_(F,0)}function _(F,V){let O=r.newAttributes,W=r.enabledAttributes,q=r.attributeDivisors;O[F]=1,W[F]===0&&(i.enableVertexAttribArray(F),W[F]=1),q[F]!==V&&(i.vertexAttribDivisor(F,V),q[F]=V)}function y(){let F=r.newAttributes,V=r.enabledAttributes;for(let O=0,W=V.length;O<W;O++)V[O]!==F[O]&&(i.disableVertexAttribArray(O),V[O]=0)}function w(F,V,O,W,q,$,b){b===!0?i.vertexAttribIPointer(F,V,O,q,$):i.vertexAttribPointer(F,V,O,W,q,$)}function M(F,V,O,W){x();let q=W.attributes,$=O.getAttributes(),b=V.defaultAttributeValues;for(let z in $){let D=$[z];if(D.location>=0){let I=q[z];if(I===void 0&&(z==="instanceMatrix"&&F.instanceMatrix&&(I=F.instanceMatrix),z==="instanceColor"&&F.instanceColor&&(I=F.instanceColor)),I!==void 0){let G=I.normalized,H=I.itemSize,Q=t.get(I);if(Q===void 0)continue;let X=Q.buffer,st=Q.type,yt=Q.bytesPerElement,Lt=st===i.INT||st===i.UNSIGNED_INT||I.gpuType===Jo;if(I.isInterleavedBufferAttribute){let _t=I.data,lt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Ut=I.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let kt=0;kt<D.locationSize;kt++)_(D.location+kt,_t.meshPerAttribute);F.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let kt=0;kt<D.locationSize;kt++)g(D.location+kt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let kt=0;kt<D.locationSize;kt++)w(D.location+kt,H/D.locationSize,st,G,lt*yt,(Ut+H/D.locationSize*kt)*yt,Lt)}else{if(I.isInstancedBufferAttribute){for(let _t=0;_t<D.locationSize;_t++)_(D.location+_t,I.meshPerAttribute);F.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let _t=0;_t<D.locationSize;_t++)g(D.location+_t);i.bindBuffer(i.ARRAY_BUFFER,X);for(let _t=0;_t<D.locationSize;_t++)w(D.location+_t,H/D.locationSize,st,G,H*yt,H/D.locationSize*_t*yt,Lt)}}else if(b!==void 0){let G=b[z];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(D.location,G);break;case 3:i.vertexAttrib3fv(D.location,G);break;case 4:i.vertexAttrib4fv(D.location,G);break;default:i.vertexAttrib1fv(D.location,G)}}}}y()}function R(){L();for(let F in n){let V=n[F];for(let O in V){let W=V[O];for(let q in W){let $=W[q];for(let b in $)h($[b].object),delete $[b];delete W[q]}}delete n[F]}}function A(F){if(n[F.id]===void 0)return;let V=n[F.id];for(let O in V){let W=V[O];for(let q in W){let $=W[q];for(let b in $)h($[b].object),delete $[b];delete W[q]}}delete n[F.id]}function p(F){for(let V in n){let O=n[V];for(let W in O){let q=O[W];if(q[F.id]===void 0)continue;let $=q[F.id];for(let b in $)h($[b].object),delete $[b];delete q[F.id]}}}function v(F){for(let V in n){let O=n[V],W=F.isInstancedMesh===!0?F.id:0,q=O[W];if(q!==void 0){for(let $ in q){let b=q[$];for(let z in b)h(b[z].object),delete b[z];delete q[$]}delete O[W],Object.keys(O).length===0&&delete n[V]}}}function L(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function f1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Un&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let v=p===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Mn&&p!==cn&&!v&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:R,samples:A}}function p1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Yn,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,_=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,w=y*4,M=_.clippingState||null;l.value=M,M=h(m,d,w,u);for(let R=0;R!==w;++R)M[R]=e[R];_.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let _=u+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<_)&&(g=new Float32Array(_));for(let w=0,M=u;w!==x;++w,M+=4)a.copy(f[w]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var ad=256,m1=3,g1=20,Ad=256,Ed=16,_1=3,x1=new U,y1=new Zt,ur=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=x1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(y1));let g=new ar(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ad,Ll(t))}_fromTexture(t,e){t.mapping===Ai||t.mapping===Gi?this._setSize(t.image.length===0?ad:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ol(t,!1,!1),n=Math.log2(t)-m1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ol(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v1(),this._integrationMaterial=M1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ed);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-_1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ad*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=b1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function v1(){return fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ad}u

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
	`)}function M1(){return fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ed}},`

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
	`)}function b1(){return fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g1}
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
	`)}function S1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===fa||u===da)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Sa(m.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===fa||u===da,x=u===Ai||u===Gi;if(m||x){let g=e.get(d),_=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new ur(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return m&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new ur(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,u){return u===fa?d.mapping=Ai:u===da&&(d.mapping=Gi),d}function l(d){let u=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&u++;return u===m}function c(d){let u=d.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function w1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function T1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function f(m){let x=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let y=x!==null?x.count:g.count-1,w=g.count>=65535?Ys:qs,M=new w(Math.ceil(y/3)*6,1),R=M.array;if(x!==null){let p=x.array;_=x.version;for(let v=0,L=0;v<y;v+=3){let E=p[v+0],F=p[v+1],V=p[v+2];R[L++]=E,R[L++]=F,R[L++]=F,R[L++]=V,R[L++]=V,R[L++]=E}}else{_=g.version;for(let p=0,v=0;p<y;p+=3){let L=p+0,E=p+1,F=p+2;R[v++]=L,R[v++]=E,R[v++]=E,R[v++]=F,R[v++]=F,R[v++]=L}}M.version=_;let A=r.get(m);A&&t.remove(A),r.set(m,M)}function d(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function A1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let x=0;for(let g=0;g<u;g++)x+=d[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function E1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function R1(i,t,e){let n=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let L=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;u===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let M=o.attributes.position.count*w,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*R*4*f),p=new zr(A,M,R,f);p.type=cn,p.needsUpdate=!0;let v=w*4;for(let E=0;E<f;E++){let F=g[E],V=_[E],O=y[E],W=M*R*4*E;for(let q=0;q<F.count;q++){let $=q*v;u===!0&&(s.fromBufferAttribute(F,q),A[W+$+0]=s.x,A[W+$+1]=s.y,A[W+$+2]=s.z,A[W+$+3]=0),m===!0&&(s.fromBufferAttribute(V,q),A[W+$+4]=s.x,A[W+$+5]=s.y,A[W+$+6]=s.z,A[W+$+7]=0),x===!0&&(s.fromBufferAttribute(O,q),A[W+$+8]=s.x,A[W+$+9]=s.y,A[W+$+10]=s.z,A[W+$+11]=O.itemSize===4?s.w:1)}}d={count:f,texture:p,size:new ct(M,R)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function C1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var P1={[Kc]:"LINEAR_TONE_MAPPING",[jc]:"REINHARD_TONE_MAPPING",[Qc]:"CINEON_TONE_MAPPING",[ua]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function I1(i,t,e,n,s,r){let a=new ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Le;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));let f=new Lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Jt(h,f),u=new ss(-1,1,1,-1,0,1),m=null,x=null,g=!1,_,y=null,w=[],M=!1,R=performance.now();this.setSize=function(A,p){a.setSize(A,p),o!==null&&o.setSize(A,p),l!==null&&l.setSize(A,p);for(let v=0;v<w.length;v++){let L=w[v];L.setSize&&L.setSize(A,p)}},this.setEffects=function(A){w=A,M=w.length>0&&w[0].isRenderPass===!0;let p=a.width,v=a.height;w.length>0&&o===null&&(o=new ln(p,v,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(p,v,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(E=>E.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new $n(p,v),r===!0&&(c.format=fi,c.type=cs)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let E=0;E<w.length;E++){let F=w[E];F.setSize&&F.setSize(p,v),L&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(A,p){if(g||A.toneMapping===ui&&w.length===0)return!1;if(y=p,p!==null){let v=p.width,L=p.height;(a.width!==v||a.height!==L)&&this.setSize(v,L)}return M===!1&&A.setRenderTarget(a),_=A.toneMapping,A.toneMapping=ui,!0},this.hasRenderPass=function(){return M},this.end=function(A){A.toneMapping=_,g=!0;let p=performance.now(),v=(p-R)/1e3;R=p;let L=a,E=o;for(let F=0;F<w.length;F++){let V=w[F];V.enabled!==!1&&(V.render(A,E,L,v),V.needsSwap!==!1&&(L=E,E=E===o?l:o))}if(m!==A.outputColorSpace||x!==A.toneMapping){m=A.outputColorSpace,x=A.toneMapping,f.defines={},ge.getTransfer(m)===Se&&(f.defines.SRGB_TRANSFER="");let F=P1[x];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,A.setRenderTarget(y),A.render(d,u),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Rd=new on,Cd=new $n(1,1),Pd=new Hr(1),Id=new zr,Ld=new To,Dd=new Vr,od=[],ld=[],cd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);function dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=od[s];if(r===void 0&&(r=new Float32Array(s),od[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zl(i,t){let e=ld[t];e===void 0&&(e=new Int32Array(t),ld[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function L1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function F1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;ud.set(n),i.uniformMatrix2fv(this.addr,!1,ud),$e(e,n)}}function O1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;hd.set(n),i.uniformMatrix3fv(this.addr,!1,hd),$e(e,n)}}function B1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;cd.set(n),i.uniformMatrix4fv(this.addr,!1,cd),$e(e,n)}}function z1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function H1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function kl(i){return i.version===0&&(i.compareFunction=mh,i.needsUpdate=!0),i}function Y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kl(Cd):r=Rd,e.setTexture2D(t||r,s)}function Z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ld,s)}function J1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kl(Pd):r=Dd,e.setTextureCube(t||r,s)}function $1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Id,s)}function K1(i){switch(i){case 5126:return L1;case 35664:return D1;case 35665:return N1;case 35666:return U1;case 35674:return F1;case 35675:return O1;case 35676:return B1;case 5124:case 35670:return z1;case 35667:case 35671:return k1;case 35668:case 35672:return G1;case 35669:case 35673:return V1;case 5125:return H1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return $1}}function j1(i,t){i.uniform1fv(this.addr,t)}function Q1(i,t){let e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function t_(i,t){let e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function e_(i,t){let e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function n_(i,t){let e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function i_(i,t){let e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function s_(i,t){let e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function r_(i,t){i.uniform1iv(this.addr,t)}function a_(i,t){i.uniform2iv(this.addr,t)}function o_(i,t){i.uniform3iv(this.addr,t)}function l_(i,t){i.uniform4iv(this.addr,t)}function c_(i,t){i.uniform1uiv(this.addr,t)}function h_(i,t){i.uniform2uiv(this.addr,t)}function u_(i,t){i.uniform3uiv(this.addr,t)}function f_(i,t){i.uniform4uiv(this.addr,t)}function d_(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=kl(Cd):a=Rd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function p_(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ld,r[a])}function m_(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=kl(Pd):a=Dd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function g_(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Id,r[a])}function __(i){switch(i){case 5126:return j1;case 35664:return Q1;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}var Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=K1(e.type)}},Eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=__(e.type)}},Rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function fd(i,t){i.seq.push(t),i.map[t.id]=t}function x_(i,t,e){let n=i.name,s=n.length;for(Sh.lastIndex=0;;){let r=Sh.exec(n),a=Sh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fd(e,c===void 0?new Ah(o,i,t):new Eh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Rh(o),fd(e,f)),e=f}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);x_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function dd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var y_=37297,v_=0;function M_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var pd=new ne;function b_(i){ge._getMatrix(pd,ge.workingColorSpace,i);let t=`mat3( ${pd.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Or:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function md(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+M_(i.getShaderSource(t),o)}else return r}function S_(i,t){let e=b_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var w_={[Kc]:"Linear",[jc]:"Reinhard",[Qc]:"Cineon",[ua]:"ACESFilmic",[eh]:"AgX",[nh]:"Neutral",[th]:"Custom"};function T_(i,t){let e=w_[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ul=new U;function A_(){ge.getLuminanceCoefficients(Ul);let i=Ul.x.toFixed(4),t=Ul.y.toFixed(4),e=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function R_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ba(i){return i!==""}function gd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _d(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(i){return i.replace(P_,I_)}function I_(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ch(e)}var L_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(i){return i.replace(L_,D_)}function D_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var N_={[ha]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function U_(i){return N_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var F_={[Gi]:"ENVMAP_MODE_REFRACTION"};function O_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":F_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var B_={[Yo]:"ENVMAP_BLENDING_MULTIPLY",[Pf]:"ENVMAP_BLENDING_MIX",[If]:"ENVMAP_BLENDING_ADD"};function z_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":B_[i.combine]||"ENVMAP_BLENDING_NONE"}function k_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=U_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=O_(e),f=z_(e),d=E_(e),u=R_(r),m=s.createProgram(),x,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ba).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ba).join(`
`),g.length>0&&(g+=`
`)):(x=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),g=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?le.tonemapping_pars_fragment:"",e.toneMapping!==ui?T_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,S_("linearToOutputTexel",e.outputColorSpace),A_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ba).join(`
`)),a=Ch(a),a=gd(a,e),a=_d(a,e),o=Ch(o),o=gd(o,e),o=_d(o,e),a=xd(a),o=xd(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=_+x+a,w=_+g+o,M=dd(s,s.VERTEX_SHADER,y),R=dd(s,s.FRAGMENT_SHADER,w);s.attachShader(m,M),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(E){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",V=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(R)||"",W=F.trim(),q=V.trim(),$=O.trim(),b=!0,z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(b=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,R);else{let D=md(s,M,"vertex"),I=md(s,R,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+W+`
`+D+`
`+I)}else W!==""?qt("WebGLProgram: Program Info Log:",W):(q===""||$==="")&&(z=!1);z&&(E.diagnostics={runnable:b,programLog:W,vertexShader:{log:q,prefix:x},fragmentShader:{log:$,prefix:g}})}s.deleteShader(M),s.deleteShader(R),p=new hr(s,m),v=C_(s,m)}let p;this.getUniforms=function(){return p===void 0&&A(this),p};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,y_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=v_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}var G_=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ih(t),e.set(t,n)),n}},Ih=class{constructor(t){this.id=G_++,this.code=t,this.usedTimes=0}};function V_(i){return i===Vi||i===xa||i===ya}function H_(i,t,e,n,s,r){let a=new Hs,o=new Ph,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,v,L,E,F,V){let O=E.fog,W=F.geometry,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,$=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,b=t.get(p.envMap||q,$),z=d[p.type],D=n.precision;p.precision!==null&&(D=n.getMaxPrecision(p.precision),D!==p.precision&&qt("WebGLProgram.getParameters:",p.precision,"not supported, using",D,"instead."));let I=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,G=I!==void 0?I.length:0,H=0;W.morphAttributes.position!==void 0&&(H=1),W.morphAttributes.normal!==void 0&&(H=2),W.morphAttributes.color!==void 0&&(H=3);let Q,X,st,yt;if(z){let Ct=pi[z];Q=Ct.vertexShader,X=Ct.fragmentShader}else{Q=p.vertexShader,X=p.fragmentShader;let Ct=o.getVertexShaderStage(p),oe=o.getFragmentShaderStage(p);o.update(p,Ct,oe),st=Ct.id,yt=oe.id}let Lt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),lt=F.isInstancedMesh===!0,Ut=F.isBatchedMesh===!0,kt=!!p.map,Vt=!!p.matcap,ie=!!b,tt=ie&&b.isPMREMTexture===!0,mt=!!p.aoMap,dt=!!p.lightMap,At=!!p.bumpMap&&p.wireframe===!1,ot=!!p.normalMap,Ht=!!p.displacementMap,Dt=!!p.emissiveMap,se=!!p.metalnessMap,pe=!!p.roughnessMap,Me=p.anisotropy>0,k=p.clearcoat>0,He=p.diffuseRoughness>0,ue=p.dispersion>0,Re=p.retroreflectivity>0,vt=p.iridescence>0,Be=p.sheen>0,Yt=p.transmission>0,Qt=Me&&!!p.anisotropyMap,C=k&&!!p.clearcoatMap,S=k&&!!p.clearcoatNormalMap,Z=k&&!!p.clearcoatRoughnessMap,ht=He&&!!p.diffuseRoughnessMap,rt=vt&&!!p.iridescenceMap,Mt=vt&&!!p.iridescenceThicknessMap,St=Be&&!!p.sheenColorMap,nt=Be&&!!p.sheenRoughnessMap,it=!!p.specularMap,bt=!!p.specularColorMap,Nt=!!p.specularIntensityMap,N=Yt&&!!p.transmissionMap,et=Yt&&!!p.thicknessMap,ut=!!p.gradientMap,xt=!!p.alphaMap,Et=p.alphaTest>0,Rt=!!p.alphaHash,$t=!!p.extensions,ft=ui;p.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(ft=i.toneMapping);let re=tt?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Gt={shaderID:z,shaderType:p.type,shaderName:p.name,vertexShader:Q,fragmentShader:X,defines:p.defines,customVertexShaderID:st,customFragmentShaderID:yt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:D,batching:Ut,batchingColor:Ut&&F._colorsTexture!==null,instancing:lt,instancingColor:lt&&F.instanceColor!==null,instancingMorph:lt&&F.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:kt,matcap:Vt,envMap:ie,envMapMode:ie&&b.mapping,envMapPMREM:tt,envMapMaxLod:tt?re.length-1:null,envMapSize:tt?re[0].width:null,aoMap:mt,lightMap:dt,bumpMap:At,normalMap:ot,displacementMap:Ht,emissiveMap:Dt,normalMapObjectSpace:ot&&p.normalMapType===Uf,normalMapTangentSpace:ot&&p.normalMapType===va,packedNormalMap:ot&&p.normalMapType===va&&V_(p.normalMap.format),metalnessMap:se,roughnessMap:pe,anisotropy:Me,anisotropyMap:Qt,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:Z,diffuseRoughness:He,diffuseRoughnessMap:ht,dispersion:ue,retroreflection:Re,iridescence:vt,iridescenceMap:rt,iridescenceThicknessMap:Mt,sheen:Be,sheenColorMap:St,sheenRoughnessMap:nt,specularMap:it,specularColorMap:bt,specularIntensityMap:Nt,transmission:Yt,transmissionMap:N,thicknessMap:et,gradientMap:ut,opaque:p.transparent===!1&&p.blending===lr&&p.alphaToCoverage===!1,alphaMap:xt,alphaTest:Et,alphaHash:Rt,combine:p.combine,mapUv:kt&&u(p.map.channel),aoMapUv:mt&&u(p.aoMap.channel),lightMapUv:dt&&u(p.lightMap.channel),bumpMapUv:At&&u(p.bumpMap.channel),normalMapUv:ot&&u(p.normalMap.channel),displacementMapUv:Ht&&u(p.displacementMap.channel),emissiveMapUv:Dt&&u(p.emissiveMap.channel),metalnessMapUv:se&&u(p.metalnessMap.channel),roughnessMapUv:pe&&u(p.roughnessMap.channel),anisotropyMapUv:Qt&&u(p.anisotropyMap.channel),clearcoatMapUv:C&&u(p.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&u(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&u(p.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&u(p.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&u(p.iridescenceThicknessMap.channel),sheenColorMapUv:St&&u(p.sheenColorMap.channel),sheenRoughnessMapUv:nt&&u(p.sheenRoughnessMap.channel),specularMapUv:it&&u(p.specularMap.channel),specularColorMapUv:bt&&u(p.specularColorMap.channel),specularIntensityMapUv:Nt&&u(p.specularIntensityMap.channel),transmissionMapUv:N&&u(p.transmissionMap.channel),thicknessMapUv:et&&u(p.thicknessMap.channel),alphaMapUv:xt&&u(p.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ot||Me),vertexNormals:!!W.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!W.attributes.uv&&(kt||xt),fog:!!O,useFog:p.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||W.attributes.normal===void 0&&ot===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_t,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:H,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:kt&&p.map.isVideoTexture===!0&&ge.getTransfer(p.map.colorSpace)===Se,decodeVideoTextureEmissive:Dt&&p.emissiveMap.isVideoTexture===!0&&ge.getTransfer(p.emissiveMap.colorSpace)===Se,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ve,flipSided:p.side===en,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:$t&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&p.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function x(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let L in p.defines)v.push(L),v.push(p.defines[L]);return p.isRawShaderMaterial===!1&&(g(v,p),_(v,p)),v.push(p.customProgramCacheKey),v.join()}function g(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function _(p,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let v=d[p.type],L;if(v){let E=pi[v];L=td.clone(E.uniforms)}else L=p.uniforms;return L}function w(p,v){let L=h.get(v);return L!==void 0?++L.usedTimes:(L=new k_(i,v,p,s),c.push(L),h.set(v,L)),L}function M(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function R(p){o.remove(p)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:A}}function W_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function X_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Md(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,m,x,g,_){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:u,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:_},i[t]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=m,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=g,y.group=_),t++,y}function l(d,u,m,x,g,_,y){y.reversedDepth===!0&&(g=-g);let w=o(d,u,m,x,g,_);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):e.push(w)}function c(d,u,m,x,g,_){let y=o(d,u,m,x,g,_);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,u){e.length>1&&e.sort(d||X_),n.length>1&&n.sort(u||vd),s.length>1&&s.sort(u||vd)}function f(){for(let d=t,u=i.length;d<u;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function q_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Md,i.set(n,[a])):s>=r.length?(a=new Md,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Y_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Zt};break;case"SpotLight":e={position:new U,direction:new U,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Z_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var J_=0;function $_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function K_(i){let t=new Y_,e=Z_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new te,a=new te;function o(c){let h=0,f=0,d=0,u=0,m=0,x=0,g=0,_=0,y=0,w=0,M=0,R=0,A=0,p=0,v=0,L=0;c.sort($_);for(let F=0,V=c.length;F<V;F++){let O=c[F],W=O.color,q=O.intensity,$=O.distance,b=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Vi?b=O.shadow.map.texture:b=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=W.r*q,f+=W.g*q,d+=W.b*q;else if(O.isSunLight){let z=t.get(O);if(z.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let D=O.shadow,I=e.get(O);I.shadowIntensity=D.intensity,I.shadowBias=D.bias,I.shadowNormalBias=D.normalBias,I.shadowRadius=D.radius,I.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[m]=I,n.sunShadowMap[m]=b;let G=D.getViewportCount();for(let H=0;H<G;H++)n.sunShadowMatrix[x+H]=D.getMatrix(H),n.sunShadowCascade[x+H]=D._cascadeData[H];x+=G,m++}n.sun[u]=z,u++}else if(O.isDirectionalLight){let z=t.get(O);if(z.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let D=O.shadow,I=e.get(O);I.shadowIntensity=D.intensity,I.shadowBias=D.bias,I.shadowNormalBias=D.normalBias,I.shadowRadius=D.radius,I.shadowMapSize=D.mapSize,n.directionalShadow[g]=I,n.directionalShadowMap[g]=b,n.directionalShadowMatrix[g]=O.shadow.matrix,R++}n.directional[g]=z,g++}else if(O.isSpotLight){let z=t.get(O);z.position.setFromMatrixPosition(O.matrixWorld),z.color.copy(W).multiplyScalar(q),z.distance=$,z.coneCos=Math.cos(O.angle),z.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),z.decay=O.decay,n.spot[y]=z;let D=O.shadow;if(O.map&&(n.spotLightMap[v]=O.map,v++,D.updateMatrices(O),O.castShadow&&L++),n.spotLightMatrix[y]=D.matrix,O.castShadow){let I=e.get(O);I.shadowIntensity=D.intensity,I.shadowBias=D.bias,I.shadowNormalBias=D.normalBias,I.shadowRadius=D.radius,I.shadowMapSize=D.mapSize,n.spotShadow[y]=I,n.spotShadowMap[y]=b,p++}y++}else if(O.isRectAreaLight){let z=t.get(O);z.color.copy(W).multiplyScalar(q),z.halfWidth.set(O.width*.5,0,0),z.halfHeight.set(0,O.height*.5,0),n.rectArea[w]=z,w++}else if(O.isPointLight){let z=t.get(O);if(z.color.copy(O.color).multiplyScalar(O.intensity),z.distance=O.distance,z.decay=O.decay,O.castShadow){let D=O.shadow,I=e.get(O);I.shadowIntensity=D.intensity,I.shadowBias=D.bias,I.shadowNormalBias=D.normalBias,I.shadowRadius=D.radius,I.shadowMapSize=D.mapSize,I.shadowCameraNear=D.camera.near,I.shadowCameraFar=D.camera.far,n.pointShadow[_]=I,n.pointShadowMap[_]=b,n.pointShadowMatrix[_]=O.shadow.matrix,A++}n.point[_]=z,_++}else if(O.isHemisphereLight){let z=t.get(O);z.skyColor.copy(O.color).multiplyScalar(q),z.groundColor.copy(O.groundColor).multiplyScalar(q),n.hemi[M]=z,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let E=n.hash;(E.sunLength!==u||E.directionalLength!==g||E.pointLength!==_||E.spotLength!==y||E.rectAreaLength!==w||E.hemiLength!==M||E.numSunShadows!==m||E.numDirectionalShadows!==R||E.numPointShadows!==A||E.numSpotShadows!==p||E.numSpotMaps!==v)&&(n.sun.length=u,n.directional.length=g,n.spot.length=y,n.rectArea.length=w,n.point.length=_,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+v-L,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=L,E.sunLength=u,E.directionalLength=g,E.pointLength=_,E.spotLength=y,E.rectAreaLength=w,E.hemiLength=M,E.numSunShadows=m,E.numDirectionalShadows=R,E.numPointShadows=A,E.numSpotShadows=p,E.numSpotMaps=v,n.version=J_++)}function l(c,h){let f=0,d=0,u=0,m=0,x=0,g=0,_=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let M=c[y];if(M.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(_),f++}else if(M.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(_),d++}else if(M.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(_),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(_),m++}else if(M.isRectAreaLight){let R=n.rectArea[x];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(_),a.identity(),r.copy(M.matrixWorld),r.premultiply(_),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let R=n.point[u];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(_),u++}else if(M.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:n}}function bd(i){let t=new K_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function j_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new bd(i),t.set(s,[o])):r>=a.length?(o=new bd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tx=`uniform sampler2D shadow_pass;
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
}`,ex=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],nx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Sd=new te,Ma=new U,wh=new U;function ix(i,t,e){let n=new Ui,s=new ct,r=new ct,a=new ye,o=new Do,l=new No,c={},h=e.maxTextureSize,f={[ki]:en,[en]:ki,[Ve]:Ve},d=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Q_,fragmentShader:tx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new Le;m.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Jt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let _=this.type;this.render=function(A,p,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===qo&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);let L=i.getRenderTarget(),E=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),V=i.state;V.setBlending(rs),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=_!==this.type;O&&p.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(q=>q.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,q=A.length;W<q;W++){let $=A[W],b=$.shadow;if(b===void 0){qt("WebGLShadowMap:",$,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;s.copy(b.mapSize);let z=b.getFrameExtents();s.multiply(z),r.copy(b.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,b.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,b.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(b.camera._reversedDepth=D,b.map===null||O===!0){if(b.map!==null&&(b.map.depthTexture!==null&&(b.map.depthTexture.dispose(),b.map.depthTexture=null),b.map.dispose()),this.type===or){if($.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}b.map=new ln(s.x,s.y,{format:Vi,type:Rn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),b.map.texture.name=$.name+".shadowMap",b.map.depthTexture=new $n(s.x,s.y,cn),b.map.depthTexture.name=$.name+".shadowMapDepth",b.map.depthTexture.format=si,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=Oe,b.map.depthTexture.magFilter=Oe}else $.isPointLight?(b.map=new Sa(s.x),b.map.depthTexture=new Hr(s.x,En)):(b.map=new ln(s.x,s.y),b.map.depthTexture=new $n(s.x,s.y,En)),b.map.depthTexture.name=$.name+".shadowMap",b.map.depthTexture.format=si,this.type===ha?(b.map.depthTexture.compareFunction=D?ph:dh,b.map.depthTexture.minFilter=pn,b.map.depthTexture.magFilter=pn):(b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=Oe,b.map.depthTexture.magFilter=Oe);b.camera.updateProjectionMatrix()}b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==s.x||b.map.height!==s.y)&&b.map.setSize(s.x,s.y);let I=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();$.isPointLight!==!0&&b.updateMatrices($,v);let G=(b.camera.layers.mask&4294967294)!==0?b.camera.layers:v.layers;for(let H=0;H<I;H++){let Q=b.getCamera(H);if($.isPointLight){let X=b.camera,st=b.matrix,yt=$.distance||X.far;yt!==X.far&&(X.far=yt,X.updateProjectionMatrix()),Ma.setFromMatrixPosition($.matrixWorld),X.position.copy(Ma),wh.copy(X.position),wh.add(ex[H]),X.up.copy(nx[H]),X.lookAt(wh),X.updateMatrixWorld(),st.makeTranslation(-Ma.x,-Ma.y,-Ma.z),Sd.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),b._frustum.setFromProjectionMatrix(Sd,X.coordinateSystem,X.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)i.setRenderTarget(b.map,H),i.clear();else{H===0&&(i.setRenderTarget(b.map),i.clear());let X=b.getViewport(H);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),V.viewport(a)}n=b.getFrustum(H),M(p,v,Q,$,G,this.type)}b.isPointLightShadow!==!0&&this.type===or&&y(b,v),b.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(L,E,F)};function y(A,p){let v=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null?A.mapPass=new ln(s.x,s.y,{format:Vi,type:Rn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(p,null,v,d,x,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(p,null,v,u,x,null)}function w(A,p,v,L){let E=null,F=v.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)E=F;else if(E=v.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let V=E.uuid,O=p.uuid,W=c[V];W===void 0&&(W={},c[V]=W);let q=W[O];q===void 0&&(q=E.clone(),W[O]=q,p.addEventListener("dispose",R)),E=q}if(E.visible=p.visible,E.wireframe=p.wireframe,L===or?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:f[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,v.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let V=i.properties.get(E);V.light=v}return E}function M(A,p,v,L,E,F){if(A.visible===!1)return;if(A.layers.test(E)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&F===or)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,A.matrixWorld);let W=t.update(A),q=A.material;if(Array.isArray(q)){let $=W.groups;for(let b=0,z=$.length;b<z;b++){let D=$[b],I=q[D.materialIndex];if(I&&I.visible){let G=w(A,I,L,F);A.onBeforeShadow(i,A,p,v,W,G,D),i.renderBufferDirect(v,null,W,G,A,D),A.onAfterShadow(i,A,p,v,W,G,D)}}}else if(q.visible){let $=w(A,q,L,F);A.onBeforeShadow(i,A,p,v,W,$,null),i.renderBufferDirect(v,null,W,$,A,null),A.onAfterShadow(i,A,p,v,W,$,null)}}let O=A.children;for(let W=0,q=O.length;W<q;W++)M(O[W],p,v,L,E,F)}function R(A){A.target.removeEventListener("dispose",R);for(let v in c){let L=c[v],E=A.target.uuid;E in L&&(L[E].dispose(),delete L[E])}}}function sx(i,t){function e(){let N=!1,et=new ye,ut=null,xt=new ye(0,0,0,0);return{setMask:function(Et){ut!==Et&&!N&&(i.colorMask(Et,Et,Et,Et),ut=Et)},setLocked:function(Et){N=Et},setClear:function(Et,Rt,$t,ft,re){re===!0&&(Et*=ft,Rt*=ft,$t*=ft),et.set(Et,Rt,$t,ft),xt.equals(et)===!1&&(i.clearColor(Et,Rt,$t,ft),xt.copy(et))},reset:function(){N=!1,ut=null,xt.set(-1,0,0,0)}}}function n(){let N=!1,et=!1,ut=null,xt=null,Et=null;return{setReversed:function(Rt){if(et!==Rt){let $t=t.get("EXT_clip_control");Rt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),et=Rt;let ft=Et;Et=null,this.setClear(ft)}},getReversed:function(){return et},setTest:function(Rt){Rt?_t(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(Rt){ut!==Rt&&!N&&(i.depthMask(Rt),ut=Rt)},setFunc:function(Rt){if(et&&(Rt=Xf[Rt]),xt!==Rt){switch(Rt){case po:i.depthFunc(i.NEVER);break;case Os:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case _o:i.depthFunc(i.GEQUAL);break;case xo:i.depthFunc(i.GREATER);break;case yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Rt}},setLocked:function(Rt){N=Rt},setClear:function(Rt){Et!==Rt&&(Et=Rt,et&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){N=!1,ut=null,xt=null,Et=null,et=!1}}}function s(){let N=!1,et=null,ut=null,xt=null,Et=null,Rt=null,$t=null,ft=null,re=null;return{setTest:function(Gt){N||(Gt?_t(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(Gt){et!==Gt&&!N&&(i.stencilMask(Gt),et=Gt)},setFunc:function(Gt,Ct,oe){(ut!==Gt||xt!==Ct||Et!==oe)&&(i.stencilFunc(Gt,Ct,oe),ut=Gt,xt=Ct,Et=oe)},setOp:function(Gt,Ct,oe){(Rt!==Gt||$t!==Ct||ft!==oe)&&(i.stencilOp(Gt,Ct,oe),Rt=Gt,$t=Ct,ft=oe)},setLocked:function(Gt){N=Gt},setClear:function(Gt){re!==Gt&&(i.clearStencil(Gt),re=Gt)},reset:function(){N=!1,et=null,ut=null,xt=null,Et=null,Rt=null,$t=null,ft=null,re=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,m=[],x=null,g=!1,_=null,y=null,w=null,M=null,R=null,A=null,p=null,v=new Zt(0,0,0),L=0,E=!1,F=null,V=null,O=null,W=null,q=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),b=!1,z=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(D)[1]),b=z>=1):D.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),b=z>=2);let I=null,G={},H=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),X=new ye().fromArray(H),st=new ye().fromArray(Q);function yt(N,et,ut,xt){let Et=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(N,Rt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<ut;$t++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(et+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Rt}let Lt={};Lt[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(Bs),ot(!1),Ht(qc),_t(i.CULL_FACE),dt(rs);function _t(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function lt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ut(N,et){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===et&&d[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),d[i.DRAW_FRAMEBUFFER]=et,d[i.READ_FRAMEBUFFER]=et,!0):d[N]===et?!1:(i.bindFramebuffer(N,et),d[N]=et,!0)}function kt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function Vt(N,et){let ut=m,xt=!1;if(N){ut=u.get(et),ut===void 0&&(ut=[],u.set(et,ut));let Et=N.textures;if(ut.length!==Et.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,$t=Et.length;Rt<$t;Rt++)ut[Rt]=i.COLOR_ATTACHMENT0+Rt;ut.length=Et.length,xt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ut)}function ie(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let tt={[os]:i.FUNC_ADD,[df]:i.FUNC_SUBTRACT,[pf]:i.FUNC_REVERSE_SUBTRACT};tt[mf]=i.MIN,tt[gf]=i.MAX;let mt={[_f]:i.ZERO,[xf]:i.ONE,[yf]:i.SRC_COLOR,[Jc]:i.SRC_ALPHA,[Tf]:i.SRC_ALPHA_SATURATE,[Sf]:i.DST_COLOR,[Mf]:i.DST_ALPHA,[vf]:i.ONE_MINUS_SRC_COLOR,[$c]:i.ONE_MINUS_SRC_ALPHA,[wf]:i.ONE_MINUS_DST_COLOR,[bf]:i.ONE_MINUS_DST_ALPHA,[Af]:i.CONSTANT_COLOR,[Ef]:i.ONE_MINUS_CONSTANT_COLOR,[Rf]:i.CONSTANT_ALPHA,[Cf]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(N,et,ut,xt,Et,Rt,$t,ft,re,Gt){if(N===rs){g===!0&&(lt(i.BLEND),g=!1);return}if(g===!1&&(_t(i.BLEND),g=!0),N!==ff){if(N!==_||Gt!==E){if((y!==os||R!==os)&&(i.blendEquation(i.FUNC_ADD),y=os,R=os),Gt)switch(N){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",N);break}else switch(N){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yc:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",N);break}w=null,M=null,A=null,p=null,v.set(0,0,0),L=0,_=N,E=Gt}return}Et=Et||et,Rt=Rt||ut,$t=$t||xt,(et!==y||Et!==R)&&(i.blendEquationSeparate(tt[et],tt[Et]),y=et,R=Et),(ut!==w||xt!==M||Rt!==A||$t!==p)&&(i.blendFuncSeparate(mt[ut],mt[xt],mt[Rt],mt[$t]),w=ut,M=xt,A=Rt,p=$t),(ft.equals(v)===!1||re!==L)&&(i.blendColor(ft.r,ft.g,ft.b,re),v.copy(ft),L=re),_=N,E=!1}function At(N,et){N.side===Ve?lt(i.CULL_FACE):_t(i.CULL_FACE);let ut=N.side===en;et&&(ut=!ut),ot(ut),N.blending===lr&&N.transparent===!1?dt(rs):dt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let xt=N.stencilWrite;o.setTest(xt),xt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),se(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(N){F!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),F=N)}function Ht(N){N!==hf?(_t(i.CULL_FACE),N!==V&&(N===qc?i.cullFace(i.BACK):N===uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),V=N}function Dt(N){N!==O&&(b&&i.lineWidth(N),O=N)}function se(N,et,ut){N?(_t(i.POLYGON_OFFSET_FILL),(W!==et||q!==ut)&&(W=et,q=ut,a.getReversed()&&(et=-et,ut=-ut),i.polygonOffset(et,ut))):lt(i.POLYGON_OFFSET_FILL)}function pe(N){N?_t(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function Me(N){N===void 0&&(N=i.TEXTURE0+$-1),I!==N&&(i.activeTexture(N),I=N)}function k(N,et,ut){ut===void 0&&(I===null?ut=i.TEXTURE0+$-1:ut=I);let xt=G[ut];xt===void 0&&(xt={type:void 0,texture:void 0},G[ut]=xt),(xt.type!==N||xt.texture!==et)&&(I!==ut&&(i.activeTexture(ut),I=ut),i.bindTexture(N,et||Lt[N]),xt.type=N,xt.texture=et)}function He(){let N=G[I];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function Re(){try{i.compressedTexImage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function vt(){try{i.texSubImage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function Be(){try{i.texSubImage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function C(){try{i.texStorage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function S(){try{i.texStorage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function Z(){try{i.texImage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function ht(){try{i.texImage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function rt(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function Mt(N,et){f[N]!==et&&(i.pixelStorei(N,et),f[N]=et)}function St(N){X.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),X.copy(N))}function nt(N){st.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),st.copy(N))}function it(N,et){let ut=c.get(et);ut===void 0&&(ut=new WeakMap,c.set(et,ut));let xt=ut.get(N);xt===void 0&&(xt=i.getUniformBlockIndex(et,N.name),i.uniformBlockBinding(et,xt,xt),ut.set(N,xt))}function bt(N,et,ut){let Et=c.get(et).get(N);l[Et]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,ut),l[Et]=ut)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},I=null,G={},d={},l={},u=new WeakMap,m=[],x=null,g=!1,_=null,y=null,w=null,M=null,R=null,A=null,p=null,v=new Zt(0,0,0),L=0,E=!1,F=null,V=null,O=null,W=null,q=null,X.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:lt,bindFramebuffer:Ut,getBoundFramebuffer:kt,drawBuffers:Vt,useProgram:ie,setBlending:dt,setMaterial:At,setFlipSided:ot,setCullFace:Ht,setLineWidth:Dt,setPolygonOffset:se,setScissorTest:pe,activeTexture:Me,bindTexture:k,unbindTexture:He,compressedTexImage2D:ue,compressedTexImage3D:Re,texImage2D:Z,texImage3D:ht,pixelStorei:Mt,getParameter:rt,updateUBOMapping:it,uniformBlockBinding:bt,texStorage2D:C,texStorage3D:S,texSubImage2D:vt,texSubImage3D:Be,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Qt,scissor:St,viewport:nt,reset:Nt}}function rx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,f=new Set,d,u=new WeakMap,m=new Set,x=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,S){return g?new OffscreenCanvas(C,S):ks("canvas")}function y(C,S,Z){let ht=1,rt=Qt(C);if((rt.width>Z||rt.height>Z)&&(ht=Z/Math.max(rt.width,rt.height)),ht<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Mt=Math.floor(ht*rt.width),St=Math.floor(ht*rt.height);d===void 0&&(d=_(Mt,St));let nt=S?_(Mt,St):d;return nt.width=Mt,nt.height=St,nt.getContext("2d").drawImage(C,0,0,Mt,St),qt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Mt+"x"+St+")."),nt}else return"data"in C&&qt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function w(C){return C.type===cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(C,S,Z,ht,rt,Mt=!1){if(C!==null){if(i[C]!==void 0)return i[C];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let St;ht&&(St=t.get("EXT_texture_norm16"),St||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=S;if(S===i.RED&&(Z===i.FLOAT&&(nt=i.R32F),Z===i.HALF_FLOAT&&(nt=i.R16F),Z===i.UNSIGNED_BYTE&&(nt=i.R8),Z===i.UNSIGNED_SHORT&&St&&(nt=St.R16_EXT),Z===i.SHORT&&St&&(nt=St.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.R8UI),Z===i.UNSIGNED_SHORT&&(nt=i.R16UI),Z===i.UNSIGNED_INT&&(nt=i.R32UI),Z===i.BYTE&&(nt=i.R8I),Z===i.SHORT&&(nt=i.R16I),Z===i.INT&&(nt=i.R32I)),S===i.RG&&(Z===i.FLOAT&&(nt=i.RG32F),Z===i.HALF_FLOAT&&(nt=i.RG16F),Z===i.UNSIGNED_BYTE&&(nt=i.RG8),Z===i.UNSIGNED_SHORT&&St&&(nt=St.RG16_EXT),Z===i.SHORT&&St&&(nt=St.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RG8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RG16UI),Z===i.UNSIGNED_INT&&(nt=i.RG32UI),Z===i.BYTE&&(nt=i.RG8I),Z===i.SHORT&&(nt=i.RG16I),Z===i.INT&&(nt=i.RG32I)),S===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),Z===i.UNSIGNED_INT&&(nt=i.RGB32UI),Z===i.BYTE&&(nt=i.RGB8I),Z===i.SHORT&&(nt=i.RGB16I),Z===i.INT&&(nt=i.RGB32I)),S===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),Z===i.UNSIGNED_INT&&(nt=i.RGBA32UI),Z===i.BYTE&&(nt=i.RGBA8I),Z===i.SHORT&&(nt=i.RGBA16I),Z===i.INT&&(nt=i.RGBA32I)),S===i.RGB&&(Z===i.UNSIGNED_SHORT&&St&&(nt=St.RGB16_EXT),Z===i.SHORT&&St&&(nt=St.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),S===i.RGBA){let it=Mt?Or:ge.getTransfer(rt);Z===i.FLOAT&&(nt=i.RGBA32F),Z===i.HALF_FLOAT&&(nt=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(nt=it===Se?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&St&&(nt=St.RGBA16_EXT),Z===i.SHORT&&St&&(nt=St.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function p(C,S){let Z;return C?S===null||S===En||S===cs?Z=i.DEPTH24_STENCIL8:S===cn?Z=i.DEPTH32F_STENCIL8:S===cr&&(Z=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===En||S===cs?Z=i.DEPTH_COMPONENT24:S===cn?Z=i.DEPTH_COMPONENT32F:S===cr&&(Z=i.DEPTH_COMPONENT16),Z}function v(C,S){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==Oe&&C.minFilter!==pn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function L(C){let S=new WeakRef(C);n.get(C).__ref=S,m.add(S),x.register(C,S,S)}function E(C){let S=n.get(C).__ref;S!==void 0&&(m.delete(S),x.unregister(S))}function F(C){O(C.target)}function V(C){W(C.target)}function O(C){C.removeEventListener("dispose",F),E(C),$(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function W(C){C.removeEventListener("dispose",V),E(C),z(C)}function q(){for(let C of m){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?W(S):O(S))}m.clear(),f.clear()}function $(C){let S=n.get(C);if(S.__webglInit===void 0)return;let Z=C.source,ht=u.get(Z);if(ht){let rt=ht[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&b(C),Object.keys(ht).length===0&&u.delete(Z)}n.remove(C)}function b(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let Z=C.source,ht=u.get(Z);delete ht[S.__cacheKey],a.memory.textures--}function z(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Z=C.depthTexture;if(Z&&Z.renderTarget===C&&O(Z),C.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(S.__webglFramebuffer[rt]))for(let Mt=0;Mt<S.__webglFramebuffer[rt].length;Mt++)i.deleteFramebuffer(S.__webglFramebuffer[rt][Mt]);else i.deleteFramebuffer(S.__webglFramebuffer[rt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[rt])}else{if(Array.isArray(S.__webglFramebuffer))for(let rt=0;rt<S.__webglFramebuffer.length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[rt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let rt=0;rt<S.__webglColorRenderbuffer.length;rt++)S.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[rt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ht=C.textures;for(let rt=0,Mt=ht.length;rt<Mt;rt++){let St=n.get(ht[rt]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(ht[rt])}n.remove(C)}let D=0;function I(){D=0}function G(){return D}function H(C){D=C}function Q(){let C=D;return C>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function X(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function st(C,S){let Z=n.get(C);if(C.isVideoTexture&&Be(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Z.__version!==C.version){let ht=C.image;if(ht===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(Z,C,S);return}}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+S)}function yt(C,S){let Z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){dt(Z,C,S);return}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+S)}function Lt(C,S){let Z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){dt(Z,C,S);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+S)}function _t(C,S){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){At(Z,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+S)}let lt={[xn]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[vo]:i.MIRRORED_REPEAT},Ut={[Oe]:i.NEAREST,[Zo]:i.NEAREST_MIPMAP_NEAREST,[sh]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Df]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},kt={[Of]:i.NEVER,[mh]:i.ALWAYS,[Bf]:i.LESS,[dh]:i.LEQUAL,[zf]:i.EQUAL,[ph]:i.GEQUAL,[kf]:i.GREATER,[Gf]:i.NOTEQUAL};function Vt(C,S){let Z=S.magFilter,ht=S.minFilter;if(S.type===cn&&S.format!==si&&S.format!==fi&&t.has("OES_texture_float_linear")===!1&&((Z!==Oe||ht!==Oe&&ht!==Zo)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Oe,ht=ht!==Oe&&ht!==pn&&S.mipmaps.length>0?Zo:Oe),i.texParameteri(C,i.TEXTURE_WRAP_S,lt[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,lt[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,lt[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ut[Z]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ut[ht]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,kt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Oe||S.minFilter!==sh&&S.minFilter!==ls||S.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ie(C,S){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",F),L(S));let ht=S.source,rt=u.get(ht);rt===void 0&&(rt={},u.set(ht,rt));let Mt=X(S);if(Mt!==C.__cacheKey){rt[Mt]===void 0&&(rt[Mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),rt[Mt].usedTimes++;let St=rt[C.__cacheKey];St!==void 0&&(rt[C.__cacheKey].usedTimes--,St.usedTimes===0&&b(S)),C.__cacheKey=Mt,C.__webglTexture=rt[Mt].texture}return Z}function tt(C,S,Z){return Math.floor(Math.floor(C/Z)/S)}function mt(C,S,Z,ht){let Mt=C.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Z,ht,S.data);else{Mt.sort((Nt,N)=>Nt.start-N.start);let St=0;for(let Nt=1;Nt<Mt.length;Nt++){let N=Mt[St],et=Mt[Nt],ut=N.start+N.count,xt=tt(et.start,S.width,4),Et=tt(N.start,S.width,4);et.start<=ut+1&&xt===Et&&tt(et.start+et.count-1,S.width,4)===xt?N.count=Math.max(N.count,et.start+et.count-N.start):(++St,Mt[St]=et)}Mt.length=St+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Nt=0,N=Mt.length;Nt<N;Nt++){let et=Mt[Nt],ut=Math.floor(et.start/4),xt=Math.ceil(et.count/4),Et=ut%S.width,Rt=Math.floor(ut/S.width),$t=xt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,Et,Rt,$t,ft,Z,ht,S.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function dt(C,S,Z){let ht=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ht=i.TEXTURE_3D);let rt=ie(C,S),Mt=S.source;e.bindTexture(ht,C.__webglTexture,i.TEXTURE0+Z);let St=n.get(Mt);if(Mt.version!==St.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ft=ge.getPrimaries(ge.workingColorSpace),re=S.colorSpace===Ei?null:ge.getPrimaries(S.colorSpace),Gt=S.colorSpace===Ei||ft===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let it=y(S.image,!1,s.maxTextureSize);it=Yt(S,it);let bt=r.convert(S.format,S.colorSpace),Nt=r.convert(S.type),N=A(S.internalFormat,bt,Nt,S.normalized,S.colorSpace,S.isVideoTexture);Vt(ht,S);let et,ut=S.mipmaps,xt=S.isVideoTexture!==!0,Et=St.__version===void 0||rt===!0,Rt=Mt.dataReady,$t=v(S,it);if(S.isDepthTexture)N=p(S.format===fi,S.type),Et&&(xt?e.texStorage2D(i.TEXTURE_2D,1,N,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,N,it.width,it.height,0,bt,Nt,null));else if(S.isDataTexture)if(ut.length>0){xt&&Et&&e.texStorage2D(i.TEXTURE_2D,$t,N,ut[0].width,ut[0].height);for(let ft=0,re=ut.length;ft<re;ft++)et=ut[ft],xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,et.width,et.height,bt,Nt,et.data):e.texImage2D(i.TEXTURE_2D,ft,N,et.width,et.height,0,bt,Nt,et.data);S.generateMipmaps=!1}else xt?(Et&&e.texStorage2D(i.TEXTURE_2D,$t,N,it.width,it.height),Rt&&mt(S,it,bt,Nt)):e.texImage2D(i.TEXTURE_2D,0,N,it.width,it.height,0,bt,Nt,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){xt&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,N,ut[0].width,ut[0].height,it.depth);for(let ft=0,re=ut.length;ft<re;ft++)if(et=ut[ft],S.format!==Un)if(bt!==null)if(xt){if(Rt)if(S.layerUpdates.size>0){let Gt=bh(et.width,et.height,S.format,S.type);for(let Ct of S.layerUpdates){let oe=et.data.subarray(Ct*Gt/et.data.BYTES_PER_ELEMENT,(Ct+1)*Gt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Ct,et.width,et.height,1,bt,oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,it.depth,bt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,N,et.width,et.height,it.depth,0,et.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,it.depth,bt,Nt,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,N,et.width,et.height,it.depth,0,bt,Nt,et.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{xt&&Et&&e.texStorage2D(i.TEXTURE_2D,$t,N,ut[0].width,ut[0].height);for(let ft=0,re=ut.length;ft<re;ft++)et=ut[ft],S.format!==Un?bt!==null?xt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,et.width,et.height,bt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,N,et.width,et.height,0,et.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,et.width,et.height,bt,Nt,et.data):e.texImage2D(i.TEXTURE_2D,ft,N,et.width,et.height,0,bt,Nt,et.data)}else if(S.isDataArrayTexture)if(xt){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,N,it.width,it.height,it.depth),Rt)if(S.layerUpdates.size>0){let ft=bh(it.width,it.height,S.format,S.type);for(let re of S.layerUpdates){let Gt=it.data.subarray(re*ft/it.data.BYTES_PER_ELEMENT,(re+1)*ft/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,it.width,it.height,1,bt,Nt,Gt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,bt,Nt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,it.width,it.height,it.depth,0,bt,Nt,it.data);else if(S.isData3DTexture)xt?(Et&&e.texStorage3D(i.TEXTURE_3D,$t,N,it.width,it.height,it.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,bt,Nt,it.data)):e.texImage3D(i.TEXTURE_3D,0,N,it.width,it.height,it.depth,0,bt,Nt,it.data);else if(S.isFramebufferTexture){if(Et)if(xt)e.texStorage2D(i.TEXTURE_2D,$t,N,it.width,it.height);else{let ft=it.width,re=it.height;for(let Gt=0;Gt<$t;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,N,ft,re,0,bt,Nt,null),ft>>=1,re>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ft){ft.appendChild(it),f.add(S),ft.onpaint=oe=>{let We=oe.changedElements;for(let Gn of f)We.includes(Gn.image)&&(Gn.needsUpdate=!0)},ft.requestPaint();return}let re;try{re=ft.getElementImageDefaultSize(it)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;ft.requestPaint();return}let Gt=Math.ceil(re.width),Ct=Math.ceil(re.height);if(Gt===0||Ct===0)return;(Et||C.__width!==Gt||C.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Gt,C.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,it,{width:Gt,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(xt&&Et){let ft=Qt(ut[0]);e.texStorage2D(i.TEXTURE_2D,$t,N,ft.width,ft.height)}for(let ft=0,re=ut.length;ft<re;ft++)et=ut[ft],xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,bt,Nt,et):e.texImage2D(i.TEXTURE_2D,ft,N,bt,Nt,et);S.generateMipmaps=!1}else if(xt){if(Et){let ft=Qt(it);e.texStorage2D(i.TEXTURE_2D,$t,N,ft.width,ft.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Nt,it)}else e.texImage2D(i.TEXTURE_2D,0,N,bt,Nt,it);w(S)&&S.mipmapsAutoUpdate===!0&&M(ht),St.__version=Mt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function At(C,S,Z){if(S.image.length!==6)return;let ht=ie(C,S),rt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Z);let Mt=n.get(rt);if(rt.version!==Mt.__version||ht===!0){e.activeTexture(i.TEXTURE0+Z);let St=ge.getPrimaries(ge.workingColorSpace),nt=S.colorSpace===Ei?null:ge.getPrimaries(S.colorSpace),it=S.colorSpace===Ei||St===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let bt=S.isCompressedTexture||S.image[0].isCompressedTexture,Nt=S.image[0]&&S.image[0].isDataTexture,N=[];for(let Ct=0;Ct<6;Ct++)!bt&&!Nt?N[Ct]=y(S.image[Ct],!0,s.maxCubemapSize):N[Ct]=Nt?S.image[Ct].image:S.image[Ct],N[Ct]=Yt(S,N[Ct]);let et=N[0],ut=r.convert(S.format,S.colorSpace),xt=r.convert(S.type),Et=A(S.internalFormat,ut,xt,S.normalized,S.colorSpace),Rt=S.isVideoTexture!==!0,$t=Mt.__version===void 0||ht===!0,ft=rt.dataReady,re=v(S,et);Vt(i.TEXTURE_CUBE_MAP,S);let Gt;if(S.isDepthTexture){if(Et=p(S.format===fi,S.type),$t)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,et.width,et.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Et,et.width,et.height,0,ut,xt,null)}else if(bt){Rt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,re,Et,et.width,et.height);for(let Ct=0;Ct<6;Ct++){Gt=N[Ct].mipmaps;for(let oe=0;oe<Gt.length;oe++){let We=Gt[oe];S.format!==Un?ut!==null?Rt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe,0,0,We.width,We.height,ut,We.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe,Et,We.width,We.height,0,We.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe,0,0,We.width,We.height,ut,xt,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe,Et,We.width,We.height,0,ut,xt,We.data)}}}else{if(Gt=S.mipmaps,Rt&&$t){Gt.length>0&&re++;let Ct=Qt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,re,Et,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Nt){Rt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,N[Ct].width,N[Ct].height,ut,xt,N[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Et,N[Ct].width,N[Ct].height,0,ut,xt,N[Ct].data);for(let oe=0;oe<Gt.length;oe++){let Gn=Gt[oe].image[Ct].image;Rt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe+1,0,0,Gn.width,Gn.height,ut,xt,Gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe+1,Et,Gn.width,Gn.height,0,ut,xt,Gn.data)}}else{Rt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ut,xt,N[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Et,ut,xt,N[Ct]);for(let oe=0;oe<Gt.length;oe++){let We=Gt[oe];Rt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe+1,0,0,ut,xt,We.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe+1,Et,ut,xt,We.image[Ct])}}}w(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Mt.__version=rt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ot(C,S,Z,ht,rt,Mt){let St=r.convert(Z.format,Z.colorSpace),nt=r.convert(Z.type),it=A(Z.internalFormat,St,nt,Z.normalized,Z.colorSpace),bt=n.get(S),Nt=n.get(Z);if(Nt.__renderTarget=S,!bt.__hasExternalTextures){let N=Math.max(1,S.width>>Mt),et=Math.max(1,S.height>>Mt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,Mt,it,N,et,S.depth,0,St,nt,null):e.texImage2D(rt,Mt,it,N,et,0,St,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),vt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,rt,Nt.__webglTexture,0,Re(S)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,rt,Nt.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(C,S,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let ht=S.depthTexture,rt=ht&&ht.isDepthTexture?ht.type:null,Mt=p(S.stencilBuffer,rt),St=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(S),Mt,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(S),Mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,C)}else{let ht=S.textures;for(let rt=0;rt<ht.length;rt++){let Mt=ht[rt],St=r.convert(Mt.format,Mt.colorSpace),nt=r.convert(Mt.type),it=A(Mt.internalFormat,St,nt,Mt.normalized,Mt.colorSpace);vt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(S),it,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(S),it,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,it,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(C,S,Z){let ht=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(S.depthTexture);rt.__renderTarget=S;let Mt=ht?S.depthTexture.image[0]:S.depthTexture.image;(!rt.__webglTexture||Mt.width!==S.width||Mt.height!==S.height)&&(Mt.width=S.width,Mt.height=S.height,S.depthTexture.needsUpdate=!0),ht?_t(S.depthTexture,0):st(S.depthTexture,0);let St=rt.__webglTexture,nt=Re(S),it=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,bt=S.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===si)vt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,it,St,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,bt,it,St,0);else if(S.depthTexture.format===fi)vt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,it,St,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,bt,it,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(C){let S=n.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let ht=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ht){let rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ht.removeEventListener("dispose",rt)};ht.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=ht}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(Z)for(let ht=0;ht<6;ht++)Dt(S.__webglFramebuffer[ht],C,ht);else C.texture.mipmaps.length>0?Dt(S.__webglFramebuffer[0],C,0):Dt(S.__webglFramebuffer,C,0);else if(Z){S.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ht]),S.__webglDepthbuffer[ht]===void 0)S.__webglDepthbuffer[ht]=i.createRenderbuffer(),Ht(S.__webglDepthbuffer[ht],C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=S.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Mt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ht(S.__webglDepthbuffer,C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(C,S,Z){let ht=n.get(C);S!==void 0&&ot(ht.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&se(C)}function Me(C){let S=C.texture,Z=n.get(C),ht=n.get(S);C.addEventListener("dispose",V),L(C);let rt=C.textures,Mt=C.isWebGLCubeRenderTarget===!0,St=rt.length>1;if(St||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=S.version,a.memory.textures++),Mt){Z.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(S.mipmaps.length>0){Z.__webglFramebuffer[nt]=[];for(let it=0;it<S.mipmaps.length;it++)Z.__webglFramebuffer[nt][it]=i.createFramebuffer()}else Z.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let nt=0;nt<S.mipmaps.length;nt++)Z.__webglFramebuffer[nt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(St)for(let nt=0,it=rt.length;nt<it;nt++){let bt=n.get(rt[nt]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&vt(C)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let nt=0;nt<rt.length;nt++){let it=rt[nt];Z.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[nt]);let bt=r.convert(it.format,it.colorSpace),Nt=r.convert(it.type),N=A(it.internalFormat,bt,Nt,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),et=Re(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,N,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(Z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,S);for(let nt=0;nt<6;nt++)if(S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)ot(Z.__webglFramebuffer[nt][it],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else ot(Z.__webglFramebuffer[nt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);w(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(St){for(let nt=0,it=rt.length;nt<it;nt++){let bt=rt[nt],Nt=n.get(bt),N=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Nt.__webglTexture),Vt(N,bt),ot(Z.__webglFramebuffer,C,bt,i.COLOR_ATTACHMENT0+nt,N,0),w(bt)&&M(N)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,ht.__webglTexture),Vt(nt,S),S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)ot(Z.__webglFramebuffer[it],C,S,i.COLOR_ATTACHMENT0,nt,it);else ot(Z.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,nt,0);w(S)?M(nt):S.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&se(C)}function k(C){let S=C.textures;for(let Z=0,ht=S.length;Z<ht;Z++){let rt=S[Z];if(w(rt)&&rt.mipmapsAutoUpdate===!0){let Mt=R(C),St=n.get(rt).__webglTexture;e.bindTexture(Mt,St),M(Mt),e.unbindTexture()}}}let He=[];function ue(C){if(C.samples>0){if(vt(C)===!1){let S=C.textures,Z=C.width,ht=C.height,rt=i.COLOR_BUFFER_BIT,Mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(C),nt=S.length>1;if(nt)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let Nt=n.get(S[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,Z,ht,0,0,Z,ht,rt,i.NEAREST),l===!0&&(He.length=0,He.push(i.COLOR_ATTACHMENT0+bt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&He.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let Nt=n.get(S[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Re(C){return Math.min(s.maxSamples,C.samples)}function vt(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Be(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Yt(C,S){let Z=C.colorSpace,ht=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Z!==Fr&&Z!==Ei&&(ge.getTransfer(Z)===Se?(ht!==Un||rt!==Mn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",Z)),S}function Qt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=I,this.getTextureUnits=G,this.setTextureUnits=H,this.setTexture2D=st,this.setTexture2DArray=yt,this.setTexture3D=Lt,this.setTextureCube=_t,this.rebindTextures=pe,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=vt,this.dispose=q}function ax(i,t){function e(n,s=Ei){let r,a=ge.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===$o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return i.BYTE;if(n===ah)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===Jo)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===hh)return i.RGB;if(n===Un)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===jo)return i.RED;if(n===Qo)return i.RED_INTEGER;if(n===Vi)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===_a)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===ol||n===ll||n===cl||n===hl||n===xa||n===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===al||n===ol)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ll)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cl)return r.COMPRESSED_R11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xa)return r.COMPRESSED_RG11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fl||n===dl||n===pl||n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml||n===bl||n===Sl||n===wl||n===Tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===El||n===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Al)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Pl||n===ya||n===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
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

}`,Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Tn({vertexShader:ox,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new he(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,x=typeof XRWebGLBinding<"u",g=new Lh,_={},y=e.getContextAttributes(),w=null,M=null,R=[],A=[],p=new ct,v=null,L=null,E=new je;E.viewport=new ye;let F=new je;F.viewport=new ye;let V=[E,F],O=new Xo,W=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let st=R[X];return st===void 0&&(st=new Ws,R[X]=st),st.getTargetRaySpace()},this.getControllerGrip=function(X){let st=R[X];return st===void 0&&(st=new Ws,R[X]=st),st.getGripSpace()},this.getHand=function(X){let st=R[X];return st===void 0&&(st=new Ws,R[X]=st),st.getHandSpace()};function $(X){let st=A.indexOf(X.inputSource);if(st===-1)return;let yt=R[st];yt!==void 0&&(yt.update(X.inputSource,X.frame,c||a),yt.dispatchEvent({type:X.type,data:X.inputSource}))}function b(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",b),s.removeEventListener("inputsourceschange",z);for(let X=0;X<R.length;X++){let st=A[X];st!==null&&(A[X]=null,R[X].disconnect(st))}W=null,q=null,g.reset();for(let X in _)delete _[X];if(t.setRenderTarget(w),u=null,d=null,f=null,s=null,M=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(p.width,p.height,!1),L!==null){let X=L.camera;X.fov=L.fov,X.zoom=L.zoom,X.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",b),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(p),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Lt=null,_t=null;y.depth&&(_t=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=y.stencil?fi:si,Lt=y.stencil?cs:En);let lt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ln(d.textureWidth,d.textureHeight,{format:Un,type:Mn,depthTexture:new $n(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let yt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new ln(u.framebufferWidth,u.framebufferHeight,{format:Un,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(X){for(let st=0;st<X.removed.length;st++){let yt=X.removed[st],Lt=A.indexOf(yt);Lt>=0&&(A[Lt]=null,R[Lt].disconnect(yt))}for(let st=0;st<X.added.length;st++){let yt=X.added[st],Lt=A.indexOf(yt);if(Lt===-1){for(let lt=0;lt<R.length;lt++)if(lt>=A.length){A.push(yt),Lt=lt;break}else if(A[lt]===null){A[lt]=yt,Lt=lt;break}if(Lt===-1)break}let _t=R[Lt];_t&&_t.connect(yt)}}function D(X,st){st===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(st.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let st=X.near,yt=X.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),O.near=F.near=E.near=st,O.far=F.far=E.far=yt,(W!==O.near||q!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),W=O.near,q=O.far),O.layers.mask=X.layers.mask|6,E.layers.mask=O.layers.mask&-5,F.layers.mask=O.layers.mask&-3;let Lt=X.parent,_t=O.cameras;D(O,Lt);for(let lt=0;lt<_t.length;lt++)D(_t[lt],Lt);O.projectionMatrix.copy(E.projectionMatrix),O.projectionMatrixInverse.copy(E.projectionMatrixInverse),L===null&&X.isPerspectiveCamera&&(L={camera:X,fov:X.fov,zoom:X.zoom}),I(X,O,Lt)};function I(X,st,yt){yt===null?X.matrix.copy(st.matrixWorld):(X.matrix.copy(yt.matrixWorld),X.matrix.invert(),X.matrix.multiply(st.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(st.projectionMatrix),X.projectionMatrixInverse.copy(st.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=bo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(X){return _[X]};let G=null;function H(X,st){if(h=st.getViewerPose(c||a),m=st,h!==null){let yt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let Lt=!1;yt.length!==O.cameras.length&&(O.cameras.length=0,Lt=!0);for(let kt=0;kt<yt.length;kt++){let Vt=yt[kt],ie=null;if(u!==null)ie=u.getViewport(Vt);else{let mt=f.getViewSubImage(d,Vt);ie=mt.viewport,kt===0&&(t.setRenderTargetTextures(M,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(M))}let tt=V[kt];tt===void 0&&(tt=new je,tt.layers.enable(kt),tt.viewport=new ye,V[kt]=tt),tt.matrix.fromArray(Vt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Vt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ie.x,ie.y,ie.width,ie.height),kt===0&&(O.matrix.copy(tt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Lt===!0&&O.cameras.push(tt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let kt=f.getDepthInformation(yt[0]);kt&&kt.isValid&&kt.texture&&g.init(kt,s.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let kt=0;kt<yt.length;kt++){let Vt=yt[kt].camera;if(Vt){let ie=_[Vt];ie||(ie=new Wr,_[Vt]=ie);let tt=f.getCameraImage(Vt);ie.sourceTexture=tt}}}}for(let yt=0;yt<R.length;yt++){let Lt=A[yt],_t=R[yt];Lt!==null&&_t!==void 0&&_t.update(Lt,st,c||a)}G&&G(X,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}let Q=new wd;Q.setAnimationLoop(H),this.setAnimationLoop=function(X){G=X},this.dispose=function(){}}},cx=new te,Nd=new ne;Nd.set(-1,0,0,0,1,0,0,0,1);function hx(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,yh(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,y,w,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),f(g,_)):_.isMeshPhongMaterial?(r(g,_),h(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),d(g,_),_.isMeshPhysicalMaterial&&u(g,_,M)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),x(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,y,w):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===en&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===en&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let y=t.get(_),w=y.envMap,M=y.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Nd),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,y,w){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*y,g.scale.value=w*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function f(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function d(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function u(g,_,y){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===en&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function x(g,_){let y=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ux(i,t,e,n){let s={},r={};function a(y,w){let M=w.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,w){let M=s[y.id];M===void 0&&(m(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",g));let R=w.program;n.updateUBOMapping(y,R);let A=t.render.frame;r[y.id]!==A&&(c(y),r[y.id]=A)}function l(y){let w=i.createBuffer(),M=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],M=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,p=M.length;A<p;A++){let v=M[A];if(Array.isArray(v))for(let L=0,E=v.length;L<E;L++)h(v[L],A,L,R);else h(v,A,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,M,R){if(d(y,w,M,R)===!0){let A=y.__offset,p=y.value;if(Array.isArray(p)){let v=0;for(let L=0;L<p.length;L++){let E=p[L],F=x(E,!0);f(E,y.__data,v),v+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,y.__data)}}function f(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function d(y,w,M,R){let A=y.value,p=w+"_"+M;if(Array.isArray(A)){R[p]===void 0&&(R[p]=[]);let v=R[p],L=!1;for(let E=0;E<A.length;E++)u(A[E],v,E)===!0&&(L=!0);return L}return u(A,R,p)}function u(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{let R=w[M];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function m(y){let w=y.uniforms,M=0,R=16;for(let p=0,v=w.length;p<v;p++){let L=Array.isArray(w[p])?w[p]:[w[p]];for(let E=0,F=L.length;E<F;E++){let V=L[E],O=Array.isArray(V.value)?V.value:[V.value],W=Array.isArray(w[p])||Array.isArray(V.value),q=M;for(let b=0,z=O.length;b<z;b++){let D=O[b],I=x(D,W),G=M%R,H=G%I.boundary,Q=G+H;M+=H,Q!==0&&R-Q<I.storage&&(M+=R-Q),b===0&&(q=M),M+=I.storage}let $=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new $((M-q)/Float32Array.BYTES_PER_ELEMENT),V.__offset=q}}let A=M%R;return A>0&&(M+=R-A),y.__size=M,y.__cache={},this}function x(y,w){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let w=y.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function _(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:_}}var fx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function dx(){return di===null&&(di=new js(fx,16,16,Vi,Rn),di.name="DFG_LUT",di.minFilter=pn,di.magFilter=pn,di.wrapS=ei,di.wrapT=ei,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Bl=class{constructor(t={}){let{canvas:e=Vf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Mn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=u,g=new Set([el,tl,Qo]),_=new Set([Mn,En,cr,cs,$o,Ko]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,A=null,p=[],v=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,F=!1,V=null,O=null,W=null,q=null;this._outputColorSpace=Ge;let $=0,b=0,z=null,D=-1,I=null,G=new ye,H=new ye,Q=null,X=new Zt(0),st=0,yt=e.width,Lt=e.height,_t=1,lt=null,Ut=null,kt=new ye(0,0,yt,Lt),Vt=new ye(0,0,yt,Lt),ie=!1,tt=new Ui,mt=new Ao,dt=!1,At=!1,ot=new te,Ht=new U,Dt=new ye,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function Me(){return z===null?_t:1}let k=n;function He(T,B){return e.getContext(T,B)}let ue,Re,vt,Be,Yt,Qt,C,S,Z,ht,rt,Mt,St,nt,it,bt,Nt,N,et,ut,xt,Et,Rt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),k===null){let B="webgl2";if(k=He(B,T),k===null)throw He(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(T){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Xt("WebGLRenderer: "+T.message),T}function $t(){ue=new w1(k),ue.init(),xt=new ax(k,ue),Re=new d1(k,ue,t,xt),vt=new sx(k,ue),Re.reversedDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),O=k.createFramebuffer(),W=k.createFramebuffer(),q=k.createFramebuffer(),Be=new E1(k),Yt=new W_,Qt=new rx(k,ue,vt,Yt,Re,xt,Be),C=new S1(E),S=new Am(k),Et=new u1(k,S),Z=new T1(k,S,Be,Et),ht=new C1(k,Z,S,Et,Be),N=new R1(k,Re,Qt),it=new p1(Yt),rt=new H_(E,C,ue,Re,Et,it),Mt=new hx(E,Yt),St=new q_,nt=new j_(ue),Nt=new h1(E,C,vt,ht,m,l),bt=new ix(E,ht,Re),Rt=new ux(k,Be,Re,vt),et=new f1(k,ue,Be),ut=new A1(k,ue,Be),Be.programs=rt.programs,E.capabilities=Re,E.extensions=ue,E.properties=Yt,E.renderLists=St,E.shadowMap=bt,E.state=vt,E.info=Be}x!==Mn&&(L=new I1(x,e.width,e.height,o,s,r));let ft=new Dh(E,k);this.xr=ft,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=ue.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ue.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(T){T===void 0||T===_t||(_t=T,this.setSize(yt,Lt,!1))},this.getSize=function(T){return T.set(yt,Lt)},this.setSize=function(T,B,j=!0){if(ft.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=T,Lt=B,e.width=Math.floor(T*_t),e.height=Math.floor(B*_t),j===!0&&(e.style.width=T+"px",e.style.height=B+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(yt*_t,Lt*_t).floor()},this.setDrawingBufferSize=function(T,B,j){yt=T,Lt=B,_t=j,e.width=Math.floor(T*j),e.height=Math.floor(B*j),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(x===Mn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(G)},this.getViewport=function(T){return T.copy(kt)},this.setViewport=function(T,B,j,J){T.isVector4?kt.set(T.x,T.y,T.z,T.w):kt.set(T,B,j,J),vt.viewport(G.copy(kt).multiplyScalar(Me()).round())},this.getScissor=function(T){return T.copy(Vt)},this.setScissor=function(T,B,j,J){T.isVector4?Vt.set(T.x,T.y,T.z,T.w):Vt.set(T,B,j,J),vt.scissor(H.copy(Vt).multiplyScalar(Me()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(T){vt.setScissorTest(ie=T)},this.setOpaqueSort=function(T){lt=T},this.setTransparentSort=function(T){Ut=T},this.getClearColor=function(T){return T.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,j=!0){let J=0;if(T){let K=!1;if(z!==null){let wt=z.texture.format;K=g.has(wt)}if(K){let wt=z.texture.type,Ft=_.has(wt),Tt=Nt.getClearColor(),It=Nt.getClearAlpha(),Wt=Tt.r,Kt=Tt.g,me=Tt.b;Ft?(y[0]=Wt,y[1]=Kt,y[2]=me,y[3]=It,k.clearBufferuiv(k.COLOR,0,y)):(w[0]=Wt,w[1]=Kt,w[2]=me,w[3]=It,k.clearBufferiv(k.COLOR,0,w))}else J|=k.COLOR_BUFFER_BIT}B&&(J|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(J|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&k.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),V=T},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),L!==null&&L.dispose(),Nt.dispose(),St.dispose(),nt.dispose(),Qt.dispose(),Yt.dispose(),C.dispose(),ht.dispose(),Z.dispose(),Et.dispose(),Rt.dispose(),rt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",lu),ft.removeEventListener("sessionend",cu),Xi.stop()};function re(T){T.preventDefault(),Br("WebGLRenderer: Context Lost."),F=!0}function Gt(){Br("WebGLRenderer: Context Restored."),F=!1;let T=Be.autoReset,B=bt.enabled,j=bt.autoUpdate,J=bt.needsUpdate,K=bt.type;$t(),Be.autoReset=T,bt.enabled=B,bt.autoUpdate=j,bt.needsUpdate=J,bt.type=K}function Ct(T){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function oe(T){let B=T.target;B.removeEventListener("dispose",oe),We(B)}function We(T){Gn(T),Yt.remove(T)}function Gn(T){let B=Yt.get(T).programs;B!==void 0&&(B.forEach(function(j){rt.releaseProgram(j)}),(T.isShaderMaterial||T.isNodeMaterial)&&rt.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,j,J,K,wt){B===null&&(B=se);let Ft=K.isMesh&&K.matrixWorld.determinantAffine()<0,Tt=ap(T,B,j,J,K);vt.setMaterial(J,Ft);let It=j.index,Wt=1;if(J.wireframe===!0){if(It=Z.getWireframeAttribute(j),It===void 0)return;Wt=2}let Kt=j.drawRange,me=j.attributes.position,zt=Kt.start*Wt,fe=(Kt.start+Kt.count)*Wt;wt!==null&&(zt=Math.max(zt,wt.start*Wt),fe=Math.min(fe,(wt.start+wt.count)*Wt)),It!==null?(zt=Math.max(zt,0),fe=Math.min(fe,It.count)):me!=null&&(zt=Math.max(zt,0),fe=Math.min(fe,me.count));let ze=fe-zt;if(ze<0||ze===1/0)return;Et.setup(K,J,Tt,j,It);let Ie,Ce=et;if(It!==null&&(Ie=S.get(It),Ce=ut,Ce.setIndex(Ie)),K.isMesh)J.wireframe===!0?(vt.setLineWidth(J.wireframeLinewidth*Me()),Ce.setMode(k.LINES)):Ce.setMode(k.TRIANGLES);else if(K.isLine){let nn=J.linewidth;nn===void 0&&(nn=1),vt.setLineWidth(nn*Me()),K.isLineSegments?Ce.setMode(k.LINES):K.isLineLoop?Ce.setMode(k.LINE_LOOP):Ce.setMode(k.LINE_STRIP)}else K.isPoints?Ce.setMode(k.POINTS):K.isSprite&&Ce.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Ce.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let nn=K._multiDrawStarts,Ot=K._multiDrawCounts,fn=K._multiDrawCount,be=It?S.get(It).bytesPerElement:1,qi=Yt.get(J).currentProgram.getUniforms();for(let sn=0;sn<fn;sn++)qi.setValue(k,"_gl_DrawID",sn),Ce.render(nn[sn]/be,Ot[sn])}else if(K.isInstancedMesh)Ce.renderInstances(zt,ze,K.count);else if(j.isInstancedBufferGeometry){let nn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ot=Math.min(j.instanceCount,nn);Ce.renderInstances(zt,ze,Ot)}else Ce.render(zt,ze)};function ou(T,B,j,J){V!==null&&T.isNodeMaterial&&V.setObject(J,T),dt===!0&&it.setState(T,j,!1),T.transparent===!0&&T.side===Ve&&T.forceSinglePass===!1?(T.side=en,T.needsUpdate=!0,vr(T,B,J),T.side=ki,T.needsUpdate=!0,vr(T,B,J),T.side=Ve):vr(T,B,J)}this.compile=function(T,B,j=null){j===null&&(j=T),V!==null&&V.renderStart(T,B,j),A=nt.get(j),A.init(B),v.push(A),j.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),T!==j&&T.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),A.setupLights(),V!==null&&V.updateLights(A.state.lightsArray),At=this.localClippingEnabled,dt=it.init(this.clippingPlanes,At),dt===!0&&it.setGlobalState(this.clippingPlanes,B),V!==null&&bt.render(A.state.shadowsArray,j,B);let J=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let wt=K.material;if(wt)if(Array.isArray(wt))for(let Ft=0;Ft<wt.length;Ft++){let Tt=wt[Ft];ou(Tt,j,B,K),J.add(Tt)}else ou(wt,j,B,K),J.add(wt)}),A=v.pop(),V!==null&&V.renderEnd(),J},this.compileAsync=function(T,B,j=null){let J=this.compile(T,B,j);return new Promise(K=>{function wt(){if(J.forEach(function(Ft){let It=Yt.get(Ft).currentProgram;(It===void 0||It.isReady())&&J.delete(Ft)}),J.size===0){K(T);return}setTimeout(wt,10)}ue.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let ec=null;function sp(T){ec&&ec(T)}function lu(){Xi.stop()}function cu(){Xi.start()}let Xi=new wd;Xi.setAnimationLoop(sp),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(T){ec=T,ft.setAnimationLoop(T),T===null?Xi.stop():Xi.start()},ft.addEventListener("sessionstart",lu),ft.addEventListener("sessionend",cu),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;V!==null&&V.renderStart(T,B);let j=ft.enabled===!0&&ft.isPresenting===!0,J=L!==null&&(z===null||j)&&L.begin(E,z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(B),B=ft.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,B,z),A=nt.get(T,v.length),A.init(B),A.state.textureUnits=Qt.getTextureUnits(),v.push(A),ot.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?mt.setFromArrayCamera(B):tt.setFromProjectionMatrix(ot,Pn,B.reversedDepth),At=this.localClippingEnabled,dt=it.init(this.clippingPlanes,At),R=St.get(T,p.length),R.init(),p.push(R),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Ft=E.xr.getDepthSensingMesh();Ft!==null&&nc(Ft,B,-1/0,E.sortObjects)}nc(T,B,0,E.sortObjects),R.finish(),V!==null&&V.updateLights(A.state.lightsArray),E.sortObjects===!0&&R.sort(lt,Ut),pe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,pe&&Nt.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),dt===!0&&it.beginShadows();let K=A.state.shadowsArray;if(bt.render(K,T,B),dt===!0&&it.endShadows(),(J&&L.hasRenderPass())===!1){let Ft=R.opaque,Tt=R.transmissive;if(A.setupLights(),B.isArrayCamera){let It=B.cameras;if(Tt.length>0)for(let Wt=0,Kt=It.length;Wt<Kt;Wt++){let me=It[Wt];uu(Ft,Tt,T,me)}pe&&Nt.render(T);for(let Wt=0,Kt=It.length;Wt<Kt;Wt++){let me=It[Wt];hu(R,T,me,me.viewport)}}else Tt.length>0&&uu(Ft,Tt,T,B),pe&&Nt.render(T),hu(R,T,B)}z!==null&&b===0&&(Qt.updateMultisampleRenderTarget(z),Qt.updateRenderTargetMipmap(z)),J&&L.end(E),T.isScene===!0&&T.onAfterRender(E,T,B),Et.resetDefaultState(),D=-1,I=null,v.pop(),v.length>0?(A=v[v.length-1],Qt.setTextureUnits(A.state.textureUnits),dt===!0&&it.setGlobalState(E.clippingPlanes,A.state.camera)):A=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,V!==null&&V.renderEnd()};function nc(T,B,j,J){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let Ft=B.isArrayCamera?mt:tt;if(!T.frustumCulled||T.intersectsFrustum(Ft)){J&&Dt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ot);let Tt=ht.update(T),It=T.material;It.visible&&R.push(T,Tt,It,j,Dt.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let Ft=B.isArrayCamera?mt:tt;if(!T.frustumCulled||T.intersectsFrustum(Ft)){let Tt=ht.update(T),It=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Dt.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Dt.copy(Tt.boundingSphere.center)),Dt.applyMatrix4(T.matrixWorld).applyMatrix4(ot)),Array.isArray(It)){let Wt=Tt.groups;for(let Kt=0,me=Wt.length;Kt<me;Kt++){let zt=Wt[Kt],fe=It[zt.materialIndex];fe&&fe.visible&&R.push(T,Tt,fe,j,Dt.z,zt,B)}}else It.visible&&R.push(T,Tt,It,j,Dt.z,null,B)}}}let wt=T.children;for(let Ft=0,Tt=wt.length;Ft<Tt;Ft++)nc(wt[Ft],B,j,J)}function hu(T,B,j,J){let{opaque:K,transmissive:wt,transparent:Ft}=T;A.setupLightsView(j),dt===!0&&it.setGlobalState(E.clippingPlanes,j),J&&vt.viewport(G.copy(J)),K.length>0&&Pa(K,B,j),wt.length>0&&Pa(wt,B,j),Ft.length>0&&Pa(Ft,B,j),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function uu(T,B,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[J.id]===void 0){let zt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[J.id]=new ln(1,1,{generateMipmaps:!0,type:zt?Rn:Mn,minFilter:ls,samples:Math.max(4,Re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let wt=A.state.transmissionRenderTarget[J.id],Ft=J.viewport||G;wt.setSize(Ft.z*E.transmissionResolutionScale,Ft.w*E.transmissionResolutionScale);let Tt=E.getRenderTarget(),It=E.getActiveCubeFace(),Wt=E.getActiveMipmapLevel();E.setRenderTarget(wt),E.getClearColor(X),st=E.getClearAlpha(),st<1&&E.setClearColor(16777215,.5),E.clear(),pe&&Nt.render(j);let Kt=E.toneMapping;E.toneMapping=ui;let me=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),A.setupLightsView(J),dt===!0&&it.setGlobalState(E.clippingPlanes,J),Pa(T,j,J),Qt.updateMultisampleRenderTarget(wt),Qt.updateRenderTargetMipmap(wt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let fe=0,ze=B.length;fe<ze;fe++){let Ie=B[fe],{object:Ce,geometry:nn,material:Ot,group:fn}=Ie;if(Ot.side===Ve&&Ce.layers.test(J.layers)){let be=Ot.side;Ot.side=en,Ot.needsUpdate=!0,fu(Ce,j,J,nn,Ot,fn),Ot.side=be,Ot.needsUpdate=!0,zt=!0}}zt===!0&&(Qt.updateMultisampleRenderTarget(wt),Qt.updateRenderTargetMipmap(wt))}E.setRenderTarget(Tt,It,Wt),E.setClearColor(X,st),me!==void 0&&(J.viewport=me),E.toneMapping=Kt}function Pa(T,B,j){let J=B.isScene===!0?B.overrideMaterial:null;for(let K=0,wt=T.length;K<wt;K++){let Ft=T[K],{object:Tt,geometry:It,group:Wt}=Ft,Kt=Ft.material;Kt.allowOverride===!0&&J!==null&&(Kt=J),Tt.layers.test(j.layers)&&fu(Tt,B,j,It,Kt,Wt)}}function fu(T,B,j,J,K,wt){V!==null&&K.isNodeMaterial&&V.setObject(T,K),T.onBeforeRender(E,B,j,J,K,wt),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(E,B,j,J,T,wt),K.transparent===!0&&K.side===Ve&&K.forceSinglePass===!1?(K.side=en,K.needsUpdate=!0,E.renderBufferDirect(j,B,J,K,T,wt),K.side=ki,K.needsUpdate=!0,E.renderBufferDirect(j,B,J,K,T,wt),K.side=Ve):E.renderBufferDirect(j,B,J,K,T,wt),T.onAfterRender(E,B,j,J,K,wt)}function du(T){let B=0;for(let j of T)j.texture!==null&&B++;return B}function vr(T,B,j){B.isScene!==!0&&(B=se);let J=Yt.get(T),K=A.state.lights,wt=A.state.shadowsArray,Ft=K.state.version,Tt=rt.getParameters(T,K.state,wt,B,j,A.state.lightProbeGridArray),It=rt.getProgramCacheKey(Tt),Wt=J.programs;J.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,J.fog=B.fog;let Kt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;J.envMap=C.get(T.envMap||J.environment,Kt),J.envMapRotation=J.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Wt===void 0&&(T.addEventListener("dispose",oe),Wt=new Map,J.programs=Wt,J.programVariants=new Map);let me=Wt.get(It);if(me!==void 0){if(J.currentProgram===me&&J.lightsStateVersion===Ft)return mu(T,Tt),me}else Tt.uniforms=rt.getUniforms(T),V!==null&&T.isNodeMaterial&&V.build(T,j,Tt),T.onBeforeCompile(Tt,E),me=rt.acquireProgram(Tt,It),Wt.set(It,me),J.uniforms=Tt.uniforms;let zt=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(zt.clippingPlanes=it.uniform),mu(T,Tt),J.needsLights=lp(T),J.lightsStateVersion=Ft,J.needsLights&&(zt.ambientLightColor.value=K.state.ambient,zt.sunLights.value=K.state.sun,zt.sunLightShadows.value=K.state.sunShadow,zt.directionalLights.value=K.state.directional,zt.directionalLightShadows.value=K.state.directionalShadow,zt.spotLights.value=K.state.spot,zt.spotLightShadows.value=K.state.spotShadow,zt.rectAreaLights.value=K.state.rectArea,zt.ltc_1.value=K.state.rectAreaLTC1,zt.ltc_2.value=K.state.rectAreaLTC2,zt.pointLights.value=K.state.point,zt.pointLightShadows.value=K.state.pointShadow,zt.hemisphereLights.value=K.state.hemi,zt.sunShadowMatrix.value=K.state.sunShadowMatrix,zt.sunShadowCascade.value=K.state.sunShadowCascade,zt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,zt.spotLightMatrix.value=K.state.spotLightMatrix,zt.spotLightMap.value=K.state.spotLightMap,zt.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=du(A.state.lightProbeGridArray),J.currentProgram=me,J.uniformsList=null,me}function rp(T,B,j,J,K){let wt=Yt.get(T),Ft=wt.currentProgram.id+","+J+","+K,Tt=wt.programVariants.get(Ft);return Tt===void 0?(Tt=vr(T,B,j),wt.programVariants.set(Ft,Tt)):(wt.currentProgram=Tt,wt.uniformsList=null,wt.outputColorSpace=J,wt.toneMapping=K),Tt}function pu(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=hr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function mu(T,B){let j=Yt.get(T);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function ap(T,B,j,J,K){B.isScene!==!0&&(B=se),Qt.resetTextureUnits();let wt=B.fog,Ft=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?B.environment:null,Tt=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ge.workingColorSpace,It=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Wt=C.get(J.envMap||Ft,It),Kt=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,me=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),zt=!!j.morphAttributes.position,fe=!!j.morphAttributes.normal,ze=!!j.morphAttributes.color,Ie=ui;J.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ie=E.toneMapping);let Ce=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,nn=Ce!==void 0?Ce.length:0,Ot=Yt.get(J),fn=A.state.lights;if(dt===!0&&(At===!0||T!==I)){let De=T===I&&J.id===D;it.setState(J,T,De)}let be=!1,qi=!1;J.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==fn.state.version||K.isBatchedMesh&&Ot.batching===!1||!K.isBatchedMesh&&Ot.batching===!0||K.isBatchedMesh&&Ot.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ot.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ot.instancing===!1||!K.isInstancedMesh&&Ot.instancing===!0||K.isSkinnedMesh&&Ot.skinning===!1||!K.isSkinnedMesh&&Ot.skinning===!0||K.isInstancedMesh&&Ot.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ot.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ot.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ot.instancingMorph===!1&&K.morphTexture!==null||Ot.envMap!==Wt||J.fog===!0&&Ot.fog!==wt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==it.numPlanes||Ot.numIntersection!==it.numIntersection)||Ot.vertexAlphas!==Kt||Ot.vertexTangents!==me||Ot.morphTargets!==zt||Ot.morphNormals!==fe||Ot.morphColors!==ze||Ot.morphTargetsCount!==nn||Ot.numLightProbeGrids!==du(A.state.lightProbeGridArray)?be=!0:(Ot.outputColorSpace!==Tt||Ot.toneMapping!==Ie)&&(qi=!0):(be=!0,Ot.__version=J.version);let sn=Ot.currentProgram;(be===!0||qi===!0)&&(sn=qi===!0?rp(J,B,K,Tt,Ie):vr(J,B,K),V&&J.isNodeMaterial&&V.onUpdateProgram(J,sn,Ot));let Ia=!1,Pi=!1,Yi=!1,xe=sn.getUniforms(),Ke=Ot.uniforms;if(vt.useProgram(sn.program)&&(Ia=!0,Pi=!0,Yi=!0),J.id!==D&&(D=J.id,Pi=!0),Ia||I!==T){vt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xe.setValue(k,"projectionMatrix",T.projectionMatrix),xe.setValue(k,"viewMatrix",T.matrixWorldInverse);let Ye=xe.map.cameraPosition;Ye!==void 0&&Ye.setValue(k,Ht.setFromMatrixPosition(T.matrixWorld)),Re.logarithmicDepthBuffer&&xe.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&xe.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),I!==T&&(I=T,Pi=!0,Yi=!0)}if(Ot.needsLights&&(fn.state.sunShadowMap.length>0&&xe.setValue(k,"sunShadowMap",fn.state.sunShadowMap,Qt),fn.state.directionalShadowMap.length>0&&xe.setValue(k,"directionalShadowMap",fn.state.directionalShadowMap,Qt),fn.state.spotShadowMap.length>0&&xe.setValue(k,"spotShadowMap",fn.state.spotShadowMap,Qt),fn.state.pointShadowMap.length>0&&xe.setValue(k,"pointShadowMap",fn.state.pointShadowMap,Qt)),K.isSkinnedMesh){xe.setOptional(k,K,"bindMatrix"),xe.setOptional(k,K,"bindMatrixInverse");let De=K.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),xe.setValue(k,"boneTexture",De.boneTexture,Qt))}K.isBatchedMesh&&(xe.setOptional(k,K,"batchingTexture"),xe.setValue(k,"batchingTexture",K._matricesTexture,Qt),xe.setOptional(k,K,"batchingIdTexture"),xe.setValue(k,"batchingIdTexture",K._indirectTexture,Qt),xe.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&xe.setValue(k,"batchingColorTexture",K._colorsTexture,Qt));let Vn=j.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&N.update(K,j,sn),(Pi||Ot.receiveShadow!==K.receiveShadow)&&(Ot.receiveShadow=K.receiveShadow,xe.setValue(k,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&B.environment!==null&&(Ke.envMapIntensity.value=B.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=dx()),Pi){if(xe.setValue(k,"toneMappingExposure",E.toneMappingExposure),Ot.needsLights&&op(Ke,Yi),wt&&J.fog===!0&&Mt.refreshFogUniforms(Ke,wt),Mt.refreshMaterialUniforms(Ke,J,_t,Lt,A.state.transmissionRenderTarget[T.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let De=M,Ye=0;for(let jn of A.state.lightProbeGridArray)jn.texture!==null&&(De.textures[Ye]=jn.texture,De.min[Ye]=jn.boundingBox.min,De.max[Ye]=jn.boundingBox.max,De.resolution[Ye]=jn.resolution,De.intensity[Ye]=jn.intensity,Ye++);for(let jn in De)De[jn].length=Ye;Ke.probesSH.value=De.textures,Ke.probesMin.value=De.min,Ke.probesMax.value=De.max,Ke.probesResolution.value=De.resolution,Ke.probesIntensity.value=De.intensity}hr.upload(k,pu(Ot),Ke,Qt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(hr.upload(k,pu(Ot),Ke,Qt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&xe.setValue(k,"center",K.center),xe.setValue(k,"modelViewMatrix",K.modelViewMatrix),xe.setValue(k,"normalMatrix",K.normalMatrix),xe.setValue(k,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let De=J.uniformsGroups;for(let Ye=0,jn=De.length;Ye<jn;Ye++){let _u=De[Ye];Rt.update(_u,sn),Rt.bind(_u,sn)}}return sn}function op(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function lp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(T,B,j){let J=Yt.get(T);J.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Yt.get(T.texture).__webglTexture=B,Yt.get(T.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:j,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let j=Yt.get(T);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,j=0){z=T,$=B,b=j;let J=null,K=!1,wt=!1;if(T){let Tt=Yt.get(T);if(Tt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(k.FRAMEBUFFER,Tt.__webglFramebuffer),G.copy(T.viewport),H.copy(T.scissor),Q=T.scissorTest,vt.viewport(G),vt.scissor(H),vt.setScissorTest(Q),D=-1;return}else if(Tt.__webglFramebuffer===void 0)Qt.setupRenderTarget(T);else if(Tt.__hasExternalTextures)Qt.rebindTextures(T,Yt.get(T.texture).__webglTexture,Yt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Kt=T.depthTexture;if(Tt.__boundDepthTexture!==Kt){if(Kt!==null&&Yt.has(Kt)&&(T.width!==Kt.image.width||T.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(T)}}let It=T.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(wt=!0);let Wt=Yt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[B])?J=Wt[B][j]:J=Wt[B],K=!0):T.samples>0&&Qt.useMultisampledRTT(T)===!1?J=Yt.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?J=Wt[j]:J=Wt,G.copy(T.viewport),H.copy(T.scissor),Q=T.scissorTest}else G.copy(kt).multiplyScalar(_t).round(),H.copy(Vt).multiplyScalar(_t).round(),Q=ie;if(j!==0&&(J=O),vt.bindFramebuffer(k.FRAMEBUFFER,J)&&vt.drawBuffers(T,J),vt.viewport(G),vt.scissor(H),vt.setScissorTest(Q),K){let Tt=Yt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,Tt.__webglTexture,j)}else if(wt){let Tt=B;for(let It=0;It<T.textures.length;It++){let Wt=Yt.get(T.textures[It]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+It,Wt.__webglTexture,j,Tt)}}else if(T!==null&&j!==0){let Tt=Yt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Tt.__webglTexture,j)}D=-1};function gu(T){let B=Yt.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=Re.textureFormatReadable(T.format),B.__typeReadable=Re.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,j,J,K,wt,Ft,Tt=0){if(!(T&&T.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft]),Array.isArray(It)&&(It=It[0]),It){let Wt=vt.getBoundFramebuffer(k.READ_FRAMEBUFFER);vt.bindFramebuffer(k.READ_FRAMEBUFFER,It);try{let Kt=T.textures[Tt],me=Kt.format,zt=Kt.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Tt);let fe=gu(Kt);if(fe.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-J&&j>=0&&j<=T.height-K&&k.readPixels(B,j,J,K,xt.convert(me),xt.convert(zt),wt)}finally{vt.bindFramebuffer(k.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(T,B,j,J,K,wt,Ft,Tt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft]),Array.isArray(It)&&(It=It[0]),It)if(B>=0&&B<=T.width-J&&j>=0&&j<=T.height-K){let Wt=vt.getBoundFramebuffer(k.READ_FRAMEBUFFER);vt.bindFramebuffer(k.READ_FRAMEBUFFER,It);let Kt=T.textures[Tt],me=Kt.format,zt=Kt.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Tt);let fe=gu(Kt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ze),k.bufferData(k.PIXEL_PACK_BUFFER,wt.byteLength,k.STREAM_READ),k.readPixels(B,j,J,K,xt.convert(me),xt.convert(zt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(k.READ_FRAMEBUFFER,Wt);let Ie=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Wf(k,Ie,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ze),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,wt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ze),k.deleteSync(Ie),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,j=0){let J=Math.pow(2,-j),K=Math.floor(T.image.width*J),wt=Math.floor(T.image.height*J),Ft=B!==null?B.x:0,Tt=B!==null?B.y:0;Qt.setTexture2D(T,0),vt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,Ft,Tt,K,wt),vt.unbindTexture()},this.copyTextureToTexture=function(T,B,j=null,J=null,K=0,wt=0){let Ft,Tt,It,Wt,Kt,me,zt,fe,ze,Ie=T.isCompressedTexture?T.mipmaps[wt]:T.image;if(j!==null)Ft=j.max.x-j.min.x,Tt=j.max.y-j.min.y,It=j.isBox3?j.max.z-j.min.z:1,Wt=j.min.x,Kt=j.min.y,me=j.isBox3?j.min.z:0;else{let xe=Math.pow(2,-K);Ft=Math.floor(T.width*xe),Tt=Math.floor(T.height*xe),T.isDataArrayTexture?It=Ie.depth:T.isData3DTexture?It=Math.floor(Ie.depth*xe):It=1,Wt=0,Kt=0,me=0}J!==null?(zt=J.x,fe=J.y,ze=J.z):(zt=0,fe=0,ze=0);let Ce=xt.convert(B.format),nn=xt.convert(B.type),Ot;B.isData3DTexture?(Qt.setTexture3D(B,0),Ot=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Qt.setTexture2DArray(B,0),Ot=k.TEXTURE_2D_ARRAY):(Qt.setTexture2D(B,0),Ot=k.TEXTURE_2D),vt.activeTexture(k.TEXTURE0),vt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),vt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),vt.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let fn=vt.getParameter(k.UNPACK_ROW_LENGTH),be=vt.getParameter(k.UNPACK_IMAGE_HEIGHT),qi=vt.getParameter(k.UNPACK_SKIP_PIXELS),sn=vt.getParameter(k.UNPACK_SKIP_ROWS),Ia=vt.getParameter(k.UNPACK_SKIP_IMAGES);vt.pixelStorei(k.UNPACK_ROW_LENGTH,Ie.width),vt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ie.height),vt.pixelStorei(k.UNPACK_SKIP_PIXELS,Wt),vt.pixelStorei(k.UNPACK_SKIP_ROWS,Kt),vt.pixelStorei(k.UNPACK_SKIP_IMAGES,me);let Pi=T.isDataArrayTexture||T.isData3DTexture,Yi=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let xe=Yt.get(T),Ke=Yt.get(B),Vn=Yt.get(xe.__renderTarget),De=Yt.get(Ke.__renderTarget);vt.bindFramebuffer(k.READ_FRAMEBUFFER,Vn.__webglFramebuffer),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ye=0;Ye<It;Ye++)Pi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Yt.get(T).__webglTexture,K,me+Ye),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Yt.get(B).__webglTexture,wt,ze+Ye)),k.blitFramebuffer(Wt,Kt,Wt+Ft,Kt+Tt,zt,fe,zt+Ft,fe+Tt,k.DEPTH_BUFFER_BIT,k.NEAREST);vt.bindFramebuffer(k.READ_FRAMEBUFFER,null),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||Yt.has(T)){let xe=Yt.get(T),Ke=Yt.get(B);vt.bindFramebuffer(k.READ_FRAMEBUFFER,W),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,q);for(let Vn=0;Vn<It;Vn++)Pi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,xe.__webglTexture,K,me+Vn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xe.__webglTexture,K),Yi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ke.__webglTexture,wt,ze+Vn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ke.__webglTexture,wt),K!==0?k.blitFramebuffer(Wt,Kt,Wt+Ft,Kt+Tt,zt,fe,zt+Ft,fe+Tt,k.COLOR_BUFFER_BIT,k.NEAREST):Yi?k.copyTexSubImage3D(Ot,wt,zt,fe,ze+Vn,Wt,Kt,Ft,Tt):k.copyTexSubImage2D(Ot,wt,zt,fe,Wt,Kt,Ft,Tt);vt.bindFramebuffer(k.READ_FRAMEBUFFER,null),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Yi?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Ot,wt,zt,fe,ze,Ft,Tt,It,Ce,nn,Ie.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Ot,wt,zt,fe,ze,Ie.width,Ie.height,It,Ce,Ie.data):k.texSubImage3D(Ot,wt,zt,fe,ze,Ft,Tt,It,Ce,nn,Ie):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,wt,zt,fe,Ft,Tt,Ce,nn,Ie.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,wt,zt,fe,Ie.width,Ie.height,Ce,Ie.data):k.texSubImage2D(k.TEXTURE_2D,wt,zt,fe,Ft,Tt,Ce,nn,Ie);vt.pixelStorei(k.UNPACK_ROW_LENGTH,fn),vt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,be),vt.pixelStorei(k.UNPACK_SKIP_PIXELS,qi),vt.pixelStorei(k.UNPACK_SKIP_ROWS,sn),vt.pixelStorei(k.UNPACK_SKIP_IMAGES,Ia),wt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Ot),vt.unbindTexture()},this.initRenderTarget=function(T){Yt.get(T).__webglFramebuffer===void 0&&Qt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Qt.setTextureCube(T,0):T.isData3DTexture?Qt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Qt.setTexture2DArray(T,0):Qt.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){$=0,b=0,z=null,vt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var Gl=class extends Zn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ze;t.deleteAttribute("uv");let e=new Nn({side:en}),n=new Nn,s=new Ti(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ts(t,n,6),o=new Qe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Jt(t,pr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Jt(t,pr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Jt(t,pr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new Jt(t,pr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new Jt(t,pr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new Jt(t,pr(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function pr(i){return new sa({color:0,emissive:16777215,emissiveIntensity:i})}var un="#c98a5a",gn="#d99a6c",Fn="#a9683f",wa="#eab58c",fs="#b87748",Ta={waiter:{sk:un,hair:"curly",hc:"#2e1510",stub:1,fit:"vest",vest:"#c1301f",top:"#fff3dc",pants:"#2b2f4a",bw:.27,h:1.06},boss:{sk:gn,fw:1.03,jw:1.05,fem:1,hij:"#f0752e",hij2:"#ffb35c",fit:"gown",top:"#1f8a80",trim:"#f3bf4a",apron:"#fbeccb",bw:.33},coal:{sk:Fn,old:1,ns:1.15,long:.05,hat:"imma",hatc:"#f6ecd6",beard:"#f1ece4",eye:"happy",fit:"gala",top:"#4a7298",trim:"#24344a",bw:.31},regular:{sk:gn,fw:1.05,jw:1.12,ns:1.15,fem:1,hij:"#7d4aa6",hij2:"#e9d9f3",gl:"#b9791f",fit:"gown",top:"#5a3474",trim:"#d9b45a",bw:.33},miser:{sk:gn,thin:1,wisp:1,old:1,ns:1.35,jw:.92,hair:"sides",hc:"#d8d2ca",gl:"#6b4a2a",must:"thin",mc:"#e0dad2",fit:"suit",top:"#8a7648",tie:"#8a2432",pants:"#5b4038",bw:.25,sad:1},hurry:{sk:wa,fem:1,hair:"bob",hc:"#5a2416",fit:"suit",top:"#e0a51f",pants:"#2f3a5c",shoe:"#a8302a",bw:.26},dither:{sk:un,hair:"short",hc:"#3a1d12",gl:"#2a1a26",fit:"tee",top:"#2fa89f",stripe:"#fff1d6",short:1,pants:"#5b6a8a",shoe:"#f0f0ea",bw:.27},n1:{sk:Fn,fw:1.05,jw:1.12,ns:1.2,hair:"short",hc:"#1f1210",must:"thick",mc:"#1f1210",fit:"shirt",top:"#5f9650",bw:.33,pants:"#4a4038"},n3:{sk:un,hat:"wool",hatc:"#b8342c",fit:"gala",top:"#9fb0bd",trim:"#4a5a66",must:"thick",mc:"#9a9088",bw:.3},n5:{sk:gn,hair:"slick",hc:"#6a3a1a",beard:"#6a3a1a",fit:"shirt",top:"#3f66b4",bw:.3,pants:"#3a4048"},n6:{sk:Fn,ns:.85,jw:.95,hair:"short",hc:"#1a1010",fit:"tee",top:"#e04a30",stripe:"#f6e9d0",short:1,bw:.27,pants:"#33415a",shoe:"#f0f0ea"},guest:{sk:wa,fem:1,hair:"updo",hc:"#8a2a18",fit:"gown",top:"#cc2a5a",trim:"#f3bf4a",bw:.29,ear:"#f5c04a",flower:1},seller:{sk:fs,hat:"cap",hatc:"#2f86ba",hair:"sides",hc:"#3a1d12",stub:1,fit:"shirt",top:"#ee8f2c",trim:"#fff1d6",pants:"#4a5a3a",bw:.31},dj:{sk:un,hair:"curly",hc:"#1f1210",gl:"dark",must:"thin",mc:"#1f1210",fit:"track",top:"#17a8a6",pants:"#5a2a9a",shoe:"#ffffff",bw:.3,band:"#ff4f93"},n2:{sk:gn,fem:1,hij:"#2f9c96",hij2:"#c8efe6",fit:"gown",top:"#b4482f",trim:"#f3bf4a",bw:.3},n4:{sk:fs,fem:1,hair:"curly",hc:"#3a1a14",fit:"tee",top:"#f5a83c",pants:"#7a2c50",short:1,bw:.25,ear:"#fff1d6"},groom:{sk:un,hair:"slick",hc:"#1f1210",stub:1,fit:"suit",top:"#262a44",tie:"#d42c3c",pants:"#1c1f30",shoe:"#15121a",bw:.31,rose:1},bride:{sk:wa,fem:1,hair:"updo",hc:"#4a2014",fit:"gown",wide:1,top:"#fffdf8",trim:"#e6c25a",bw:.26,ear:"#f7e6b0",veil:1},amthal:{sk:Fn,fw:1.05,jw:1.12,ns:1.1,fem:1,hij:"#33283c",hij2:"#f0a32e",fit:"gown",top:"#d83d70",trim:"#f3bf4a",bw:.35,ear:"#f5c04a"},beg:{sk:fs,old:1,hat:"wool",hatc:"#7a6a55",beard:"#cfc8c0",fit:"gala",top:"#94836a",trim:"#5b4a38",bw:.28,sad:1},hawi:{sk:Fn,hat:"fez",hatc:"#b0202a",must:"thick",mc:"#1f1210",fit:"suit",top:"#702c94",tie:"#f3bf4a",pants:"#2a1a3a",bw:.3,hair:"low",hc:"#1f1210"},drum:{sk:fs,hat:"imma",hatc:"#f7ecd0",must:"thick",mc:"#2a1512",fit:"gala",top:"#f3e6cc",trim:"#a8302a",bw:.32},miz:{sk:Fn,hat:"imma",hatc:"#f7ecd0",must:"thin",mc:"#2a1512",fit:"gala",top:"#3f8a62",trim:"#f3bf4a",bw:.3},kid:{sk:un,ns:.7,jw:.95,hair:"short",hc:"#2e1510",fit:"tee",top:"#e04a30",short:1,pants:"#2f6f9c",bw:.27,h:.68},x1:{sk:gn,fem:1,hij:"#e58aa8",hij2:"#fff1d6",fit:"gown",top:"#6452a0",trim:"#f3e2b0",bw:.28},x2:{sk:Fn,jw:1.12,long:.02,hair:"sides",hc:"#2a1a14",beard:"#2a1a14",fit:"shirt",top:"#d2aa4c",trim:"#5b2f1c",pants:"#3a3a48",bw:.34},x3:{sk:wa,fem:1,hair:"bob",hc:"#1f1210",fit:"tee",top:"#e85c80",short:1,pants:"#3f5a8a",bw:.25,ear:"#ffd34d",shoe:"#ffffff"},x4:{sk:gn,fem:1,hij:"#f4efe6",hij2:"#d8c8a8",gl:"#6b4a2a",fit:"gown",top:"#435a70",trim:"#c9b48a",bw:.33},x5:{sk:un,hat:"cap",hatc:"#c9302f",hair:"sides",hc:"#2a1512",fit:"tee",top:"#38477a",short:1,pants:"#8a7a5a",shoe:"#f0f0ea",bw:.28},x6:{sk:gn,hair:"slick",hc:"#2a1a14",must:"thick",mc:"#2a1a14",fit:"suit",top:"#46708e",tie:"#c9a24a",pants:"#2f4458",bw:.3},x7:{sk:wa,fem:1,hair:"curly",hc:"#8a3a1c",fit:"shirt",top:"#3fae94",trim:"#fff1d6",pants:"#4a3a5a",bw:.26,ear:"#f5c04a",gl:"#2a1a26"},x8:{sk:Fn,hair:"short",hc:"#14100e",fit:"tee",top:"#f5c93f",stripe:"#2f2f3a",short:1,pants:"#3a4a6a",shoe:"#ffffff",bw:.27},star:{sk:gn,hair:"slick",hc:"#1a1210",gl:"dark",must:"thin",mc:"#1a1210",fit:"suit",top:"#f7f1e2",tie:"#c22f22",pants:"#f1e9d6",shoe:"#2a1a12",bw:.3,rose:1,h:1.05},sup:{sk:un,hat:"cap",hatc:"#6b3416",hair:"sides",hc:"#2a1512",must:"thin",mc:"#2a1512",fit:"shirt",top:"#d2933c",trim:"#fff1d6",pants:"#4a3a2a",bw:.3},gam:{sk:gn,fem:1,hij:"#c9427a",hij2:"#ffe9b0",gl:"#8a5a2a",fit:"gown",top:"#2f7480",trim:"#f3bf4a",bw:.33},ara:{sk:Fn,hat:"wool",hatc:"#2f86ba",must:"thick",mc:"#4a3a30",fit:"shirt",top:"#e04a30",trim:"#ffe36a",pants:"#3a3a5a",bw:.3},gas:{sk:un,hat:"cap",hatc:"#e06a2a",hair:"sides",hc:"#2a1512",must:"thick",mc:"#2a1512",fit:"shirt",top:"#4378b4",trim:"#fff1d6",pants:"#2f3a5c",bw:.31},roba:{sk:Fn,hat:"wool",hatc:"#5a6a7a",must:"thin",mc:"#8a8078",stub:1,fit:"shirt",top:"#86754f",pants:"#4a4038",bw:.3},karo:{sk:fs,hat:"imma",hatc:"#f3ecd8",must:"thick",mc:"#2a1512",fit:"gala",top:"#3f9a62",trim:"#f3e2b0",bw:.32},veg:{sk:un,hat:"wool",hatc:"#a8302a",must:"thick",mc:"#4a3a30",fit:"gala",top:"#d4954e",trim:"#5b2f1c",bw:.32},erk:{sk:Fn,hat:"fez",hatc:"#b0202a",hair:"low",hc:"#1f1210",must:"thick",mc:"#1f1210",fit:"gala",top:"#fbf4e4",trim:"#c9302f",bw:.3},fol:{sk:gn,fem:1,hij:"#f7f3ea",hij2:"#f0a0b8",fit:"gown",top:"#4fa85c",trim:"#fff1d6",bw:.3},candy:{sk:un,hat:"cap",hatc:"#f27fb0",hair:"sides",hc:"#2a1512",fit:"tee",top:"#fff1f6",stripe:"#f27fb0",short:1,pants:"#5b6a8a",bw:.29},oil:{sk:Fn,hat:"wool",hatc:"#5b7a4a",beard:"#4a3a30",fit:"gala",top:"#6f8296",trim:"#2f3a4a",bw:.32},lift:{sk:fs,hat:"imma",hatc:"#f7ecd0",beard:"#e8e2da",fit:"gala",top:"#b85680",trim:"#fff1d6",bw:.3},samir:{sk:un,hair:"fade",hc:"#241410",must:"thin",mc:"#241410",fit:"vest",vest:"#1f7a66",top:"#fff3dc",pants:"#3a2c28",bw:.3},dahab:{sk:fs,hat:"wool",hatc:"#2f3a5c",stub:1,hair:"low",hc:"#2a1512",fit:"shirt",top:"#8a3a2c",trim:"#f3bf4a",pants:"#3a3a48",bw:.32},awatef:{sk:gn,fem:1,hij:"#2f6f9c",hij2:"#ffe9b0",gl:"#2a1a26",fit:"suit",top:"#a8436a",tie:"#fff1d6",pants:"#2f2a3c",bw:.28},hay:{sk:gn,fw:1.05,jw:1.1,ns:1.2,hair:"sides",hc:"#3a2a22",gl:"#4a2e1c",must:"thick",mc:"#2a1a14",fit:"shirt",top:"#a9c8dc",trim:"#ffffff",pants:"#5b4a3a",bw:.33},seha:{sk:gn,fem:1,hij:"#2f8f8a",hij2:"#d8f0ea",gl:"#2a3a4a",fit:"suit",top:"#fbfaf5",tie:"#8fd0c4",pants:"#3a5a6a",shoe:"#ffffff",bw:.28},kahr:{sk:un,hat:"cap",hatc:"#f0b41e",hair:"sides",hc:"#2a1512",must:"thin",mc:"#2a1512",fit:"vest",vest:"#f08a1e",top:"#3f6a94",pants:"#2f3a5c",bw:.3},dabet:{sk:un,jw:1.08,hat:"cap",hatc:"#1f2a44",hair:"sides",hc:"#1a1210",must:"thick",mc:"#1a1210",gl:"dark",fit:"suit",top:"#24365c",tie:"#11151f",pants:"#1c2742",shoe:"#11110f",bw:.32,h:1.05},awad:{sk:gn,fw:1.05,jw:1.1,ns:1.2,old:1,hat:"wool",hatc:"#f3ead6",gl:"#8a5a2a",beard:"#e8e2da",fit:"gala",top:"#7a5236",trim:"#f3d9a0",bw:.34},nub:{sk:"#7d4a2e",hat:"imma",hatc:"#ffffff",must:"thin",mc:"#1a1210",fit:"gala",top:"#fdfbf4",trim:"#2f9c96",bw:.29,h:1.04},nub2:{sk:"#8a5434",hat:"imma",hatc:"#ffffff",stub:1,fit:"gala",top:"#fdfbf4",trim:"#e0562e",bw:.28,h:1.02},shaby:{sk:un,hair:"slick",hc:"#1a1210",gl:"dark",must:"thin",mc:"#1a1210",fit:"suit",top:"#8f2c9c",tie:"#f3bf4a",pants:"#2a1a3a",shoe:"#ffffff",bw:.31,rose:1},gor:{sk:"#26221f",hair:"low",hc:"#0d0b0b",fit:"tee",top:"#141212",pants:"#141212",shoe:"#1c1918",bw:.36,h:1.36},bol:{sk:un,hat:"cap",hatc:"#f2b22c",hair:"low",hc:"#2a1512",fit:"tee",top:"#e0562e",stripe:"#ffe36a",short:1,pants:"#33415a",shoe:"#ffffff",bw:.27}};var Fd=()=>{},Od=(i,t,e)=>new U(i,t,e),px=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),Vl=["root","spine","head","pup","lid","brow","jaw","aL","fL","aR","fR","tL","sL","tR","sR"],Fh=new Nn({vertexColors:!0,roughness:.78,metalness:0});Fh.keep=1;var Oh={value:0};Fh.onBeforeCompile=i=>{i.uniforms.uDet=Oh,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float gl;varying float vGl;varying vec3 vOp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGl=gl;vOp=position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vGl;varying vec3 vOp;uniform float uDet;
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 p=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(p),h3(p+vec3(1,0,0)),f.x),mix(h3(p+vec3(0,1,0)),h3(p+vec3(1,1,0)),f.x),f.y),mix(mix(h3(p+vec3(0,0,1)),h3(p+vec3(1,0,1)),f.x),mix(h3(p+vec3(0,1,1)),h3(p+vec3(1,1,1)),f.x),f.y),f.z);}
float hgt(vec3 p,float sk){return sk>.5?(n3(p*520.)*.5+n3(p*240.)*.7+n3(p*60.)*.5)*.00034:(sin(p.y*1500.)*sin((p.x+p.z)*1500.)*.12+n3(p*42.)*1.6+n3(p*vec3(95.,30.,95.))*.9)*.0019;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(uDet>.01&&(vGl<.12||(vGl>.27&&vGl<.33))){float sk=vGl>.2?1.:0.;vec3 dx=dFdx(vOp),dy=dFdy(vOp);float a=hgt(vOp,sk),bx=hgt(vOp+dx,sk)-a,by=hgt(vOp+dy,sk)-a;vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec3 r1=cross(py,normal),r2=cross(normal,px);float dt=dot(px,r1);normal=normalize(abs(dt)*normal-uDet*sign(dt)*(bx*r1+by*r2));}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.14,smoothstep(.35,1.,vGl));float skn=smoothstep(.2,.28,vGl)*(1.-smoothstep(.32,.4,vGl));roughnessFactor=mix(roughnessFactor,.56,skn);").replace("#include <opaque_fragment>",`float fz=pow(1.-saturate(dot(normalize(vViewPosition),normal)),2.6);outgoingLight+=diffuseColor.rgb*fz*mix(vec3(.34,.3,.28),vec3(.62,.3,.2),skn);
#include <opaque_fragment>`)};var Uh=null,Ud={},Bd=async()=>{if(Uh)return;let i=atob(PEOPLE.z),t=new Uint8Array(i.length);for(let e=0;e<i.length;e++)t[e]=i.charCodeAt(e);PEOPLE.z="",Uh=new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer())};function mx(i){let t=PEOPLE.m[i],e=t.n,n=t.a,s=Uh,r=(w,M)=>s.slice(n+e*w,n+e*w+e*M),a=new Le,o=new Float32Array(e*3),l=new Int16Array(r(0,6).buffer);for(let w=0;w<e*3;w++)o[w]=l[w]/12e3;a.setAttribute("position",new Fe(o,3)),a.setAttribute("normal",new Fe(new Int8Array(r(6,3).buffer),3,!0)),a.setAttribute("color",new Fe(r(9,3),3,!0));let c=a.attributes.color,h=new Float32Array(e*3),f=new Zt;for(let w=0;w<e;w++)f.setRGB(c.array[w*3]/255,c.array[w*3+1]/255,c.array[w*3+2]/255,Ge),h[w*3]=f.r,h[w*3+1]=f.g,h[w*3+2]=f.b;a.setAttribute("color",new Fe(h,3)),a.setAttribute("gl",new Fe(r(12,1),1,!0));let d=r(13,3),u=r(16,2),m=new Uint8Array(e*4),x=new Float32Array(e*4);for(let w=0;w<e;w++){let M=u[w*2]/255,R=u[w*2+1]/255;for(let A=0;A<3;A++)m[w*4+A]=d[w*3+A];x[w*4]=1-M-R,x[w*4+1]=M,x[w*4+2]=R}a.setAttribute("skinIndex",new Fe(m,4)),a.setAttribute("skinWeight",new Fe(x,4));let g=n+e*18,_=new Uint32Array(t.i),y=0;for(let w=0;w<t.i;w++)y+=s[g+w]|s[g+t.i+w]<<8|s[g+t.i*2+w]<<16|s[g+t.i*3+w]<<24,_[w]=y;return a.setIndex(new Fe(e<65536?new Uint16Array(_):_,1)),a.boundingSphere=new Ln(Od(0,1,0),3),{geo:a,J:t.J,sx:t.sx,o:Ta[i],tris:t.i/3}}var zd={value:new U(5,-11,3.8).normalize()},kd=i=>zd.value.set(...i).normalize(),Bh=new qe({color:"#2a1206",transparent:!0,opacity:.3,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:fh,stencilZPass:uh,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});Bh.keep=1;Bh.onBeforeCompile=i=>{i.uniforms.uSun=zd,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uSun;`).replace("#include <project_vertex>","vec4 wp=modelMatrix*vec4(transformed,1.);wp.xyz+=uSun*(max(wp.y,.012)-.012)/-uSun.y;wp.y=.012;vec4 mvPosition=viewMatrix*wp;gl_Position=projectionMatrix*mvPosition;")};var Aa={ready:{aL:[-1,0,.2],fL:[-1.7,0,-.2],aR:[-.8,0,-.25],fR:[-1.9,0,.2],spine:[.08,.35,0],tL:[-.25],sL:[.3],tR:[.2],sR:[.3]},punch:{aL:[-.8,0,.2],fL:[-1.8,0,-.2],aR:[-1.55,.1,-.05],fR:[-.05],spine:[.22,-.45,0],tL:[-.45],sL:[.35],tR:[.35],sR:[.15]},slip:{aL:[-.8,0,.2],fL:[-1.8],aR:[-2.7,0,-.2],fR:[-.5],spine:[-.12,-.2,0],tL:[-.4],sL:[.3],tR:[.3],sR:[.2]},block:{aL:[-1.5,0,.1],fL:[-1.9,0,-.55],aR:[-1.5,0,-.1],fR:[-1.9,0,.55],spine:[.18,0,0],head:[.15]},hurt:{aL:[-.5,0,1.3],fL:[-.6],aR:[-.4,0,-1.2],fR:[-.7],spine:[-.4,.3,.1],head:[-.35,.4,.2],tL:[-.4],sL:[.5],tR:[.1],sR:[.2]}};for(let i in Aa)for(let t in Aa[i])for(;Aa[i][t].length<3;)Aa[i][t].push(0);var Nh={spine:"root",head:"spine",pup:"head",lid:"head",brow:"head",jaw:"head",aL:"spine",aR:"spine",fL:"aL",fR:"aR",tL:"root",tR:"root",sL:"tL",sR:"tR"},Ci=class extends ke{constructor(t){super(),PEOPLE.m[t]||(t="n1");let e=Ud[t]=Ud[t]||mx(t),n=this.b={};this.k=t,this.tris=e.tris;let s=e.J,r=.62;Vl.forEach(o=>{n[o]=new Ks,n[o].rotation.order="YXZ"}),Vl.forEach(o=>{if(!Nh[o])return;n[Nh[o]].add(n[o]);let l=s[o],c=s[Nh[o]];o==="fL"||o==="fR"?n[o].position.set(0,-.27,0):n[o].position.set(l[0]-c[0],l[1]-c[1],l[2]-c[2])}),n.aL.rotation.z=r,n.aR.rotation.z=-r,n.root.updateMatrixWorld(!0);let a=new Gr(Vl.map(o=>n[o]));this.m=new $s(e.geo,Fh),this.m.add(n.root),this.m.bind(a,new te),this.m.castShadow=!0,this.sh=new $s(e.geo,Bh),this.sh.bind(a,new te),this.sh.renderOrder=-1,this.sh.frustumCulled=this.m.frustumCulled=!1,this.add(this.m,this.sh),this.scale.setScalar((e.o.h||1)*1.1),this.pose="stand",this.ph=Math.random()*6,this.sp=0,this.t=Math.random()*9,this.look=null,this.blink=2+Math.random()*3,this.talk=0,this.R={},Vl.forEach(o=>this.R[o]=[0,0,0]),this.y=0,this.J=s,this.browY=n.brow.position.y,this.jawY=n.jaw.position.y,this.jawZ=n.jaw.position.z,this.op=0}carry(t,e,n=0,s=0,r=0){return(this.fol=this.fol||[]).push([t,e,s,n,r]),this.add(t),t}kill(){this.m.skeleton.dispose()}hold(t,e,n){let s=this.J,r=Math.abs(s.aL[0]),a=t[1]==="L"?1:-1,o=t[0]==="a"?[a*r,s.aL[1],0]:t[0]==="f"?[a*r,s.aL[1]-.27,0]:s[t];return e.position.set(n[0]-o[0],n[1]-o[1],n[2]-o[2]),this.b[t].add(e),e}step(t){let e=this.b,n={},s=this.t+=t,r=Math.sin,a=this.pose==="sit",o=(u,m=0,x=0,g=0)=>n[u]=[m,x,g],l=0,c=9,h=r(s*1.7)*.02;o("spine",h),o("head",-h+r(s*.6)*.03,r(s*.43)*.12,r(s*.5)*.03),o("aL",.05,0,.14+h),o("aR",.05,0,-.14-h),o("fL",-.22),o("fR",-.22),o("tL"),o("tR"),o("sL"),o("sR");let f=Math.min(1,this.sp/1.2);if(f>.02&&!a){this.ph+=t*this.sp*3.5;let u=this.ph,m=r(u),x=Math.cos(u),g=.62*f;c=22,o("tL",-m*g),o("tR",m*g),o("sL",Math.max(0,x)*1*f),o("sR",Math.max(0,-x)*1*f),o("aL",m*g*.85,0,.12),o("aR",-m*g*.85,0,-.12),o("fL",-.35-Math.max(0,-m)*.5*f),o("fR",-.35-Math.max(0,m)*.5*f),o("spine",.07*f,m*.09,0),o("head",-.05,-m*.06,r(u*2)*.02),l=Math.abs(x)*.03*f-.03*f,this.b.root.rotation.z=x*.025*f}else this.b.root.rotation.z*=.9;if(a)if(l=-.345,o("tL",-1.44,.14),o("tR",-1.44,-.14),o("sL",1.42),o("sR",1.42),o("spine",.04+h),this.act==="wait")o("aL",-.75,0,.22),o("fL",-.85),o("aR",-.75,0,-.22),o("fR",-.85+r(s*6)*.06);else if(this.act==="call")o("aR",-2.7,0,-.25),o("fR",-.35+r(s*9)*.28),o("aL",-.7,0,.2),o("fL",-.9);else if(this.act==="drink"){let u=px(.3,.7,r(s*.9)*.5+.5);o("aR",-.6-u*.55,0,-.15),o("fR",-.9-u*1.15,.35*u),o("head",-.12*u),o("aL",-.6,0,.25),o("fL",-.9)}else o("aL",-.55,0,.15),o("fL",-.8),o("aR",-.6+r(s*2.1)*.2,0,-.3),o("fR",-1.1+r(s*3.3)*.3);if(this.tray&&(o("aR",-.55,0,-.5),o("fR",-2.05,0,.1)),this.act==="fan"&&(o("aR",-.9,.3,-.2),o("fR",-.8+r(s*11)*.4),o("spine",.3)),this.act==="wave"&&(o("aL",-.2,0,2.3),o("fL",-.3,0,r(s*7)*.35+.3),o("aR",.15,0,-.6),o("fR",-1.3,0,.9)),this.act==="dance"){let u=r(s*5.2),m=Math.cos(s*5.2),x=r(s*2.6);o("aL",-.2,0,2.2+u*.35),o("fL",-.5,0,.5+u*.3),o("aR",-.2,0,-2.2+u*.35),o("fR",-.5,0,-.5+u*.3),o("spine",.04,x*.3,u*.1),o("head",-.05,x*.2,-u*.12),o("tL",-Math.max(0,u)*.5,0,.06),o("sL",Math.max(0,u)*.8),o("tR",-Math.max(0,-u)*.5,0,-.06),o("sR",Math.max(0,-u)*.8),l=Math.abs(m)*.05-.03,c=16}if(this.act==="sing"){let u=r(s*3.4);o("aR",-1.05,.25,-.1),o("fR",-1.5,.3,.25),o("aL",-.3,0,1.2+u*.5),o("fL",-.5,0,.3),o("spine",-.03,u*.16,u*.06),o("head",-.14,u*.14,u*.08),l=Math.abs(r(s*3.4))*.02}if(this.act==="drum"){let u=r(s*10.4);o("aL",-.75,0,.3),o("fL",-1+u*.3,0,-.5),o("aR",-.75,0,-.3),o("fR",-1-u*.3,0,.5),o("spine",.03,0,r(s*5.2)*.07),l=Math.abs(r(s*5.2))*.04,c=24}if(this.act==="pipe"&&(o("aL",-1,-.25,.15),o("fL",-1.25,0,-.35),o("aR",-1.1,.25,-.15),o("fR",-1.25,0,.35),o("head",-.12,r(s*2.6)*.2),l=Math.abs(r(s*5.2))*.035),this.act==="box"){let u=r(s*5.2);o("aR",-.7,0,-1.15),o("fR",-2.2,0,.55),o("aL",-.4,0,.9+u*.5),o("fL",-.9+u*.4),o("spine",.04,u*.2,u*.08),o("tL",-Math.max(0,u)*.4),o("sL",Math.max(0,u)*.7),o("tR",-Math.max(0,-u)*.4),o("sR",Math.max(0,-u)*.7),l=Math.abs(u)*.05-.02,c=16}if(this.act==="clap"||a&&this.clap){let u=Math.abs(r(s*7));o("aL",-1,-.1,.18),o("fL",-.95,0,-.35-u*.4),o("aR",-1,.1,-.18),o("fR",-.95,0,.35+u*.4),o("spine",0,r(s*3.5)*.08,r(s*3.5)*.05),c=22}if(this.act==="talk"&&(o("aR",-.7+r(s*2.3)*.25,0,-.35),o("fR",-1.2+r(s*3.7)*.4),o("aL",.1,0,.5),o("fL",-1.1,0,-.6),o("head",r(s*2.9)*.05,r(s*1.3)*.16,0)),this.act==="cards"&&(o("aL",-.55,0,.1),o("fL",-1.25,0,-.5),o("aR",-.55,0,-.1),o("fR",-1.25,0,.5)),this.act==="point"&&(o("aL",.12,0,.55),o("fL",-1.25,0,-.85),o("aR",-.5,0,-.5),o("fR",-2.05,0,.15)),this.act==="give"&&(o("aL",-1.15,0,.05),o("fL",-.35),o("spine",.2)),this.act==="show"&&(o("aL",-.4,0,1),o("fL",-1,0,.5),o("aR",-.35,0,-.35),o("fR",-1.5)),this.fig){let u=Aa[this.fig];c=40;for(let m in u)n[m]=u[m].slice();this.fig==="ready"&&(n.spine[1]+=r(s*4)*.05)}if(this.act==="hip"&&(o("aL",.15,0,.62),o("fL",-1.35,0,-.9),o("aR",-.35,0,-.2),o("fR",-1.9+r(s*3)*.12)),n.head[0]-=a?.3:.12,this.look){let u=this.worldToLocal(Od(this.look.x,1.5,this.look.z)),m=Math.max(-1,Math.min(1,Math.atan2(u.x,u.z)));n.head[1]+=m*.75,e.pup.position.x+=(m*.009-e.pup.position.x)*.2}let d=1-Math.exp(-t*c);for(let u in n){let m=this.R[u];for(let x=0;x<3;x++)m[x]+=(n[u][x]-m[x])*d;e[u].rotation.set(m[0],m[1],m[2])}if(this.y+=(l-this.y)*(1-Math.exp(-t*(f>.02?25:7))),e.root.position.y=this.y,this.fol){e.root.updateMatrixWorld(!0);for(let[u,m,x,g,_]of this.fol)u.position.set(0,-.29,0).applyMatrix4(e[m].matrixWorld),this.worldToLocal(u.position),u.position.x+=x,u.position.y+=g,u.position.z+=_}this.blink-=t,this.blink<-.13&&(this.blink=1.5+Math.random()*4),e.lid.rotation.x+=((this.blink<0?1.15:Ta[this.k].sad?-.22:-.5)-e.lid.rotation.x)*Math.min(1,t*30),e.brow.position.y=this.browY+(this.act==="call"?.008:r(s*.8)*.002)+(this.br||0),this.talk-=t,this.op+=((this.talk>0?.45+Math.abs(r(s*13))*.75:0)-this.op)*Math.min(1,t*25),e.jaw.position.y=this.jawY-this.op*.0165,e.jaw.position.z=this.jawZ-this.op*.004}};function Wd(i,t,e,n){let s=t.dec||{},r=t.up||{},a=new ae,o=t.dz||0;if(t.season&&yx(a,t.season,e,o,t.open),s.rug){let l=Ae(256,512,(h,f,d)=>{h.fillStyle="#a8302a",h.fillRect(0,0,f,d),["#f3cf7a","#1f4a6b","#f6e6c8"].forEach((m,x)=>{h.strokeStyle=m,h.lineWidth=9,h.strokeRect(12+x*15,12+x*15,f-24-x*30,d-24-x*30)});let u=(m,x,g,_)=>{h.fillStyle=_,h.beginPath(),h.moveTo(f/2,m-x),h.lineTo(f/2+g,m),h.lineTo(f/2,m+x),h.lineTo(f/2-g,m),h.fill()};for(let m=0;m<5;m++)u(96+m*80,34,52,m%2?"#f3cf7a":"#2f7a86"),u(96+m*80,14,22,"#a8302a")}),c=new Jt(new he(1.7,5.4),Bt("#fff",.95,0,{map:l}));c.rotation.x=-Math.PI/2,c.position.set(0,.012,-2.4),c.receiveShadow=!0,i.add(c)}if(s.lamp)for(let l of[-1,1])a.add(P.iron,_e([[.001,0],[.2,0],[.16,.12],[.06,.2],[.045,2.4],[.08,2.45],[.001,2.5]],14),[l*2.4,0,-8.3]).add(P.bulb,gt(.17,14),[l*2.4,2.66,-8.3]).add(P.iron,new Pe(.2,.13,10),[l*2.4,2.88,-8.3]),e(l*2.4,2.66,-8.2,1.9);if(s.lights){let l=["#ff4a5a","#ffd34d","#3fd0c4","#8a6aff","#5ae06a"].map(c=>new qe({color:c}));[-3.6,-.8].forEach((c,h)=>{let f=[];for(let d=0;d<=18;d++){let u=d/18,m=-4.55+u*9.1,x=3.35-Math.sin(u*Math.PI)*.75;f.push([m,x,c]),d&&d<18&&d%2&&(a.add(l[(d+h)%5],gt(.06,8),[m,x-.07,c]),e(m,x-.07,c,.42,.4))}a.add(P.iron,Ee(f,.009,40,4))})}if(s.sign)for(let l=0;l<22;l++){let c=l/21*3.5-1.75;for(let h of[2.93,3.69])a.add(P.bulb,gt(.035,6),[c,h,-6.22]),l%3===0&&e(c,h,-6.2,.4,.5)}if(s.gram&&a.add(P.wood,Y(.5,.06,.6),[-4.3,1.4,-.2]).add(P.dark,Y(.42,.2,.42,.03),[-4.3,1.53,-.2]).add(P.iron,at(.17,.17,.02),[-4.3,1.645,-.2]).add(P.brass,_e([[.03,0],[.04,.2],[.1,.36],[.3,.5],[.31,.5]],20),[-4.3,1.68,-.32],[-.55,0,-.45]),s.fount){let l=7.55+o,c=Bt(n,.25);a.add(c,new yn(.62,.7,.34,8),[0,.17,l]).add(P.cream,new Te(.64,.05,8,24).rotateX(Math.PI/2),[0,.36,l]).add(Bt("#6fd0e6",.06),at(.58,.58,.02),[0,.33,l]).add(P.cream,_e([[.09,.3],[.06,.6],[.3,.74],[.31,.78],[.05,.76]],18),[0,0,l]).add(P.glass,_e([[.02,.78],[.03,1.1],[.14,1.18],[.24,.8]],16),[0,0,l])}if(r.till&&a.add(P.brass,Y(.4,.26,.36,.04),[-2.35,1.24,6.75+o]).add(P.dark,Y(.36,.2,.06),[-2.35,1.46,6.65+o]).add(P.cream,Y(.3,.1,.02),[-2.35,1.47,6.69+o]),r.ceil)for(let l of r.ceil>1?[-1,1]:[1]){let c=l*3.9,h=-5.6;a.add(P.steel,at(.03,.04,1.4,8),[c,.7,h]).add(P.iron,at(.22,.26,.06),[c,.03,h]).add(P.steel,new Te(.3,.018,6,26),[c,1.62,h+.1]).add(P.steel,new Te(.18,.012,6,20),[c,1.62,h+.13]);for(let f=0;f<3;f++)a.add(P.green,Y(.1,.24,.02),[c+Math.sin(f*2.1)*.13,1.62+Math.cos(f*2.1)*.13,h+.1],[0,0,-f*2.1])}if(r.lantern)for(let[l,c]of[[-4.45,-1.9],[4.45,-1.9],[4.45,1.2]])a.add(P.brass,new Pe(.12,.12,6),[l,2.75,c]).add(P.brass,at(.1,.07,.04,6),[l,2.4,c]).add(P.bulb,at(.085,.07,.24,6),[l,2.56,c]),e(l,2.55,c,1);(t.photos||[]).slice(-3).forEach((l,c)=>{let h=3.4-c*.9;a.add(P.brass,Y(.06,.7,.62),[4.55,2.35,h]),new aa().load(l,f=>{f.colorSpace=Ge;let d=new Jt(new he(.54,.62),Bt("#f3e2be",.5,0)),u=new Jt(new he(.5,.58),new qe({map:f,transparent:!0}));d.position.set(4.51,2.35,h),u.position.set(4.505,2.35,h),d.rotation.y=u.rotation.y=-Math.PI/2,i.add(d,u)},void 0,()=>{})}),i.add(a.done())}var mi=["#e0402e","#f3c04a","#2f9f8a","#2f7fc4","#c9427a","#ff8f2e"],zh=new Map,_n=(i,t=.6,e)=>{let n=i+t+JSON.stringify(e||0);if(!zh.has(n)){let s=Bt(i,t,0,e);s.keep=1,zh.set(n,s)}return zh.get(n)};function Gd(i,t,e,n,s=1,r="#e0402e"){let a=_n(r,.25,{emissive:r,emissiveIntensity:.3}),o=l=>[t,e+l*s,n];i.add(P.brass,new Pe(.2*s,.2*s,6),o(.42)).add(P.brass,gt(.045*s,8),o(.55)).add(a,new yn(.19*s,.13*s,.38*s,6),o(.13)).add(P.brass,new yn(.14*s,.19*s,.07*s,6),o(-.09));for(let l=0;l<6;l++){let c=l*1.047+.52;i.add(P.brass,at(.012*s,.012*s,.4*s,5),[t+Math.sin(c)*.165*s,e+.13*s,n+Math.cos(c)*.165*s])}i.add(P.brass,new Te(.05*s,.012*s,6,12),o(.62))}function gx(i,t,e,n,s=1,r="#ff7ab0"){let a=(o,l,c,h,f,d)=>{o.scale(s,s,s),i.add(l,o,[t+c*s,e+h*s,n+f*s],d)};a(_e([[.001,0],[.36,0],[.34,.1],[.14,.5],[.12,.62],[.001,.62]],24),_n(r),0,0,0);for(let o=0;o<3;o++)a(new Te(.33-o*.075,.03,6,26).rotateX(1.571),_n(["#fff3d8","#f3c04a","#fff3d8"][o]),0,.08+o*.14,0);a(gt(.13,16),_n("#ffd9b8"),0,.76,0),a(gt(.135,14),_n("#5a2414"),0,.8,-.03);for(let o=0;o<3;o++)for(let l=0;l<9;l++){let c=l/8*3.14;a(gt(.055,7).scale(1,1,.3),_n(mi[(l+o)%6]),Math.cos(c)*(.26+o*.1),.72+Math.sin(c)*(.26+o*.1),-.08-o*.02)}for(let o of[-1,1])a(gt(.018,6),_n("#22120c"),o*.045,.78,.12)}function Vd(i,t,e,n,s=1){i.add(P.wood,at(.08*s,.1*s,.3*s,8),[t,e+.15*s,n]);for(let r=0;r<4;r++)i.add(_n(r%2?"#2f7a44":"#3a9050",.8),new Pe((.56-r*.11)*s,.52*s,14),[t,e+(.5+r*.3)*s,n]);for(let r=0;r<26;r++){let a=r*2.4,o=r/26,l=(.5-o*.42)*s;i.add(_n(mi[r%6],.3,{emissive:mi[r%6],emissiveIntensity:.35}),gt(.055*s,8),[t+Math.cos(a)*l,e+(.36+o*1.2)*s,n+Math.sin(a)*l])}i.add(P.brass,new na(.12*s),[t,e+1.75*s,n])}function Hd(i,t,e,n,s=1){i.add(P.straw,_e([[.001,0],[.2,0],[.28,.14],[.26,.15],[.001,.06]].map(r=>r.map(a=>a*s)),20),[t,e,n]);for(let r=0;r<8;r++)i.add(_n(mi[r%6],.35),gt(.085*s,12).scale(1,1.3,1),[t+Math.cos(r*2.4)*.05*Math.sqrt(r)*s*1.4,e+(.17+(r<3?.06:0))*s,n+Math.sin(r*2.4)*.05*Math.sqrt(r)*s*1.4])}var _x=(i,t,e,n,s,r)=>i.add(_n(r,.18),gt(.2*s,16).scale(1,1.2,1),[t,e,n]).add(P.cream,at(.006,.006,.7*s,4),[t,e-.55*s,n]);function xx(i,t,e=3.35,n=.55){let s=[];for(let a=0;a<=26;a++){let o=a/26,l=-4.55+o*9.1,c=e-Math.sin(o*Math.PI)*n;s.push([l,c,t]),a&&a<26&&i.add(_n(mi[a%6],.8,{side:2}),new Pe(.13,.28,3).scale(1,1,.12),[l,c-.15,t],[Math.PI,0,0])}i.add(P.cream,Ee(s,.008,40,4))}function yx(i,t,e,n,s){if(t!=="winter"&&[-4.4,-1.6,1.4].forEach(a=>xx(i,a)),t==="ramadan"){[[-3,-4.4],[0,-4.4],[3,-4.4],[-1.6,-1.6],[1.6,-1.6],[-3.2,1.4],[3.2,1.4]].forEach(([a,o],l)=>{Gd(i,a,1.95,o,1.55,mi[l%5]),e(a,2.1,o+.1,.9,.22)});for(let a of[-1,1])Gd(i,a*1.75,.1,-7.2,1.7,mi[a>0?0:3])}t==="eid"&&[[-4.2,-5],[4.2,-3],[-4.2,1.6],[4.2,3],[-1.9,-6.3],[1.9,-6.3]].forEach(([a,o],l)=>{for(let c=0;c<6;c++)_x(i,a+Math.cos(c*1.05)*.2,2.1+c%3*.3,o+Math.sin(c*1.05)*.2,1.05,mi[(c+l)%6])}),t==="mawlid"&&([[-4.05,-2.5,1.35],[4.05,-2.5,1.35],[-4.05,2.4,1.35],[4.05,2.4,1.35],[-1.9,-7.3,1.5],[1.9,-7.3,1.5]].forEach(([a,o,l],c)=>gx(i,a,0,o,l,["#ff7ab0","#f3c04a","#6fc4e0"][c%3])),[-3,0].forEach(a=>{for(let o=1;o<14;o++){let l=-4.55+o*.65,c=3.4-Math.sin(o/14*3.14)*.7;i.add(P.bulb,gt(.05,8),[l,c,a]),e(l,c,a,.5,.5)}})),t==="sham"&&([[-4.2,-2.4],[4.2,-2.4],[-4.2,1.8],[4.2,1.8]].forEach(([a,o],l)=>{i.add(P.pot,_e([[.001,0],[.2,0],[.27,.34],[.24,.36],[.001,.3]],18),[a,0,o]);for(let c=0;c<14;c++){let h=c*2.4,f=.06*Math.sqrt(c)*1.5;i.add(P.leaf,at(.012,.012,.4,4),[a+Math.cos(h)*f,.5,o+Math.sin(h)*f]).add(_n(mi[(l+c)%6]),gt(.08,9),[a+Math.cos(h)*f,.74+c%3*.06,o+Math.sin(h)*f]).add(_n("#ffe27a"),gt(.034,6),[a+Math.cos(h)*f,.81+c%3*.06,o+Math.sin(h)*f+.02])}}),Hd(i,-2.3,1.1,4.5+n,1.2),Hd(i,3.75,.57,7.1+n,1.3)),t==="winter"&&(Vd(i,-4,0,-4.4,1.25),Vd(i,4,0,-2.2,1.15),[-4.4,-1.2,1.6].forEach(a=>{for(let o=1;o<18;o++){let l=-4.55+o*.505,c=3.35-Math.abs(Math.sin(o/18*6.28))*.4,h=mi[o%6];i.add(_n(h,.3,{emissive:h,emissiveIntensity:1}),gt(.06,8),[l,c,a]),o%2&&e(l,c,a,.45,.4)}}))}var kh=new Map,pt=(i,t=.85,e)=>{let n=i+t+(e?JSON.stringify(e):"");if(!kh.has(n)){let s=Bt(i,t,0,e);s.keep=1,kh.set(n,s)}return kh.get(n)},ve=(i,t,e,n,s=1,r=0)=>{let a=new te().compose(new U(t,e,n),new In().setFromEuler(new mn(0,r,0)),new U(s,s,s)),o=(l,c,h=[0,0,0],f)=>(c=c.index?c.toNonIndexed():c,f&&c.applyMatrix4(new te().makeRotationFromEuler(new mn(...f))),c.translate(...h),c.applyMatrix4(a),i.add(l,c),o);return o},Gh=(i,t)=>new nr(new li(i.map(e=>new ct(...e))),{depth:t,bevelEnabled:!1}).translate(0,0,-t/2),ds=(i,t,e)=>{let n=new li;return n.moveTo(-i/2,0),n.lineTo(-i/2,t-i/2),n.absarc(0,t-i/2,i/2,Math.PI,0,!0),n.lineTo(i/2,0),new nr(n,{depth:e,bevelEnabled:!1,curveSegments:10}).translate(0,0,-e/2)},Vh=(i,t,e,n=1)=>{let s=new ir(1,3),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),l=r.getY(a),c=r.getZ(a),h=1+.16*Math.sin(o*5+n)*Math.cos(c*6+n*2)+.1*Math.sin(l*9+o*4+n);r.setXYZ(a,o*i*h,Math.max(-.05,l*t*h),c*e*h)}return s.computeVertexNormals(),s},gr={fort(i,t,e,n,s){let r=ve(i,t,0,e,n,s),a=pt("#ead7ae"),o=pt("#c9b080"),l=pt("#5b4630");r(o,Vh(3.3,.35,1.7,2),[0,-.05,0]),r(a,Y(4.4,.9,1.9,.04),[0,.55,0]);for(let c=0;c<12;c++)r(a,Y(.2,.2,.16,.03),[-2.1+c*.38,1.08,.88]);r(a,Y(2.1,1.7,1.5,.04),[0,1.35,-.1]);for(let c=0;c<7;c++)r(a,Y(.18,.2,.14,.03),[-.94+c*.31,2.3,.6]);for(let c of[-1,1]){r(a,at(.42,.46,2.05,22),[c*1.05,1.2,.55]),r(o,at(.47,.43,.14,22),[c*1.05,2.2,.55]);for(let h=0;h<8;h++)r(a,Y(.13,.17,.1,.02),[c*1.05+Math.cos(h*.785)*.4,2.35,.55+Math.sin(h*.785)*.4]);r(a,at(.34,.4,1.2,18),[c*2.15,.75,.75]),r(o,at(.4,.35,.1,18),[c*2.15,1.36,.75])}r(a,at(.4,.46,.6,20),[0,2.4,-.2]),r(a,gt(.4,20),[0,2.7,-.2]),r(l,ds(.42,.8,.1),[0,.5,.93]);for(let c of[-1,1])for(let h=0;h<2;h++)r(l,ds(.14,.3,.06),[c*.42,1.25+h*.5,.66]);r(P.iron,at(.015,.015,.8,6),[0,3.4,-.2]),r(pt("#d8402e"),Y(.42,.24,.02,.005),[.22,3.62,-.2])},light(i,t,e,n,s,r="#d8402e"){let a=ve(i,t,0,e,n,s),o=pt(r,.55),l=pt("#fbf7ee",.6);a(pt("#b9a888"),Vh(1.1,.4,1,5),[0,-.05,0]);for(let c=0;c<6;c++)a(c%2?o:l,at(.4-c*.035,.435-c*.035,.5,26),[0,.55+c*.5,0]);a(P.iron,at(.36,.3,.1,24),[0,3.35,0]),a(P.bulb,at(.17,.17,.36,16),[0,3.57,0]),a(o,new Pe(.29,.32,20),[0,3.92,0]);for(let c=0;c<10;c++)a(P.iron,at(.012,.012,.24,5),[Math.cos(c*.628)*.33,3.5,Math.sin(c*.628)*.33])},mosque(i,t,e,n,s,r="#4aa08a"){let a=ve(i,t,0,e,n,s),o=pt("#efdcb2"),l=pt("#c98f58"),c=pt(r,.4),h=pt("#5b3a22");a(o,Y(3.2,1.5,2,.04),[0,.75,0]);for(let f=0;f<4;f++)a(l,Y(3.22,.1,2.02,.01),[0,.3+f*.36,0]);for(let f=0;f<9;f++)a(o,new Pe(.12,.26,4),[-1.4+f*.35,1.62,.95]);a(o,at(.82,.9,.5,26),[0,1.72,0]),a(c,_e([[.001,1.3],[.28,1.08],[.66,.72],[.84,.36],[.8,.06],[.78,0]],30),[0,1.95,0]),a(P.brass,gt(.07,10),[0,3.3,0]),a(P.brass,new Te(.1,.025,6,18,4.6),[0,3.5,0],[0,0,-.7]);for(let f of[-1,1]){a(c,gt(.34,18),[f*1.1,1.62,.45]);for(let d=0;d<2;d++)a(h,ds(.3,.75,.06),[f*(.75+d*.5),.28,1])}a(h,ds(.6,1.1,.08),[0,0,1]),a(P.brass,ds(.72,1.2,.04),[0,0,.99])},minaret(i,t,e,n,s){let r=ve(i,t,0,e,n,s),a=pt("#efdcb2"),o=pt("#c98f58");r(a,Y(.62,1.5,.62,.03),[0,.75,0]),r(o,Y(.76,.1,.76,.02),[0,1.52,0]),r(a,at(.25,.29,1.2,8),[0,2.15,0]);for(let l=0;l<3;l++)r(o,at(.292,.3,.07,8),[0,1.8+l*.36,0]);r(o,at(.42,.3,.14,16),[0,2.78,0]),r(a,at(.17,.2,.8,14),[0,3.2,0]),r(o,at(.29,.2,.1,16),[0,3.62,0]);for(let l=0;l<6;l++)r(a,at(.025,.025,.36,6),[Math.cos(l*1.047)*.15,3.84,Math.sin(l*1.047)*.15]);r(a,_e([[.001,.5],[.06,.4],[.17,.2],[.17,.06],[.12,0]],16),[0,4,0]),r(P.brass,new Te(.07,.018,6,14,4.6),[0,4.62,0],[0,0,-.7])},pyr(i,t,e,n,s=.5){let r=ve(i,t,0,e,n,s),a=[pt("#eab95e",.95),pt("#d09a45",.95)],o=13;for(let l=0;l<o;l++){let c=4.4*(1-l/o);r(a[l%2],new Ze(c,.245,c),[0,.12+l*.24,0])}r(pt("#f6e6c0",.8),new Pe(.34,.5,4),[0,3.3,0],[0,.785,0])},step(i,t,e,n,s=.4){let r=ve(i,t,0,e,n,s),a=[pt("#e2b56c",.95),pt("#d3a459",.95)];for(let o=0;o<5;o++){let l=4.2-o*.72;r(a[o%2],new yn(l*.65,l*.707,.62,4),[0,.31+o*.62,0],[0,.785,0]);for(let c=0;c<2;c++)r(pt("#b98a48",.95),new Ze(l*.96,.03,l*.96),[0,.2+o*.62+c*.2,0])}},sphinx(i,t,e,n,s){let r=ve(i,t,0,e,n,s),a=pt("#dfb46c",.95),o=pt("#b98a48",.95);r(o,Y(1.1,.16,3,.04),[0,.08,-.2]),r(a,Y(.8,.62,2.1,.2),[0,.5,-.5]),r(a,Y(.86,.75,.7,.25),[0,.55,-1.4]);for(let l of[-1,1])r(a,Y(.24,.24,1.4,.1),[l*.28,.28,.9]);r(a,Y(.62,.7,.55,.2),[0,.95,.3]),r(a,gt(.3,16),[0,1.45,.42]),r(o,Gh([[-.46,0],[-.3,.72],[.3,.72],[.46,0]],.3),[0,1,.22]);for(let l of[-1,1])r(pt("#5b4022"),gt(.035,6),[l*.1,1.5,.7])},palm(i,t,e,n=1,s=0){let r=ve(i,t,0,e,n,s),a=2.5;r(pt("#8a5a34"),Ee([[0,0,0],[.1,a*.5,0],[.02,a,0]],.1,12,8));for(let o=0;o<7;o++)r(pt("#6e4526"),new Te(.105,.02,5,12).rotateX(1.57),[.02+.08*Math.sin(o/7*3.1),.2+o*.34,0]);for(let o=0;o<11;o++){let l=new he(1.35,.34,7,2).translate(.68,0,0),c=l.attributes.position,h=o%2?.55:.2;for(let f=0;f<c.count;f++){let d=c.getX(f)/1.35,u=c.getY(f);c.setXYZ(f,d*1.35*(1-d*.12),h*d*1.6-d*d*(1.15+h*.5)-Math.abs(u)*.55,u*Math.sin(Math.min(1,d*.85+.15)*Math.PI)*1.05)}l.computeVertexNormals(),r(o%2?P.leaf:P.leaf2,l,[.02,a,0],[0,o*.571+t,0])}for(let o=0;o<6;o++)r(pt("#a8431e",.5),gt(.075,7),[.02+Math.cos(o)*.14,a-.16-o%2*.1,Math.sin(o)*.14])},tree(i,t,e,n=1,s=0,r="#ff962a"){let a=ve(i,t,0,e,n,s);if(a(pt("#7a4a26"),at(.09,.14,.9,9),[0,.45,0]),[[0,1.35,0,.62],[.42,1.1,.1,.42],[-.4,1.12,.12,.44],[.05,1.1,.42,.42],[0,1.2,-.38,.46]].forEach(([o,l,c,h],f)=>{let d=new ir(h,3),u=d.attributes.position;for(let m=0;m<u.count;m++){let x=1+.09*Math.sin(u.getX(m)*14+f)*Math.cos(u.getY(m)*13)*Math.sin(u.getZ(m)*12+1);u.setXYZ(m,u.getX(m)*x,u.getY(m)*x,u.getZ(m)*x)}d.computeVertexNormals(),a(f%2?pt("#5cae48"):pt("#3f8f3c"),d,[o,l,c])}),r)for(let o=0;o<15;o++){let l=o*2.4,c=.25+o%5*.2;a(pt(r,.45),gt(.075,8),[Math.cos(l)*.66*Math.cos(c*.6),.92+c*.75,Math.sin(l)*.6*Math.cos(c*.6)+.04])}},pig(i,t,e,n=1,s=0){let r=ve(i,t,0,e,n,s),a=pt("#dcae78");r(a,_e([[.78,0],[.74,.6],[.62,1.4],[.42,2.2],[.16,2.75],[.001,2.85]],26));for(let o=0;o<6;o++){let l=.75+o*.33,c=.76-o*.085;for(let h=0;h<10;h++){let f=h*.628+o%2*.31;r(pt("#5b3820"),gt(.06,7),[Math.cos(f)*c,l,Math.sin(f)*c]),h%2&&r(pt("#8a5a34"),at(.014,.014,.24,5),[Math.cos(f)*(c+.08),l-.07,Math.sin(f)*(c+.08)],[0,-f,1.57])}}r(pt("#fbf7ee"),gt(.07,8),[.3,2.72,.1]),r(pt("#fbf7ee"),gt(.07,8),[-.2,2.9,.12])},house(i,t,e,n=1,s=0,r="#e2b888",a=2){let o=ve(i,t,0,e,n,s),l=.95*a;o(pt(r),Y(1.5,l,1.2,.04),[0,l/2,0]),o(pt("#8a5a34"),Y(1.62,.1,1.32,.02),[0,l+.03,0]);for(let c=0;c<a;c++)for(let h of[-1,1])o(pt("#5b3420"),Y(.36,.5,.1,.02),[h*.4,.5+c*.92,.6]),o(pt("#8f5a30"),Y(.44,.1,.2,.02),[h*.4,.22+c*.92,.64]),o(pt("#ffd58a",.6,{emissive:"#ffb450",emissiveIntensity:.55}),Y(.24,.36,.04,.01),[h*.4,.52+c*.92,.65]);o(pt("#a8643c"),Y(.5,.3,.4,.03),[.35,l+.2,-.2])},mash(i,t,e,n=1,s=0,r="#d8ae74"){gr.house(i,t,e,n,s,r,3);let a=ve(i,t,0,e,n,s);a(pt("#7a4322"),Y(.86,.95,.42,.03),[0,1.9,.72]);for(let o=0;o<5;o++)a(pt("#b8743c"),Y(.05,.8,.03),[-.32+o*.16,1.9,.945]);for(let o=0;o<4;o++)a(pt("#b8743c"),Y(.76,.04,.03),[0,1.6+o*.2,.945]);a(pt("#5b3018"),Y(1,.1,.54,.02),[0,2.42,.74])},nub(i,t,e,n=1,s=0,r="#2f86ba",a="#ffd15a"){let o=ve(i,t,0,e,n,s),l=pt(r,.7),c=pt(a,.7),h=pt("#fff6e0",.7);o(l,Y(1.7,1.3,1.3,.05),[0,.65,0]),o(l,new vn(.62,24,12,0,6.3,0,1.57),[-.35,1.28,0]),o(c,Y(1.74,.12,1.34,.02),[0,1.26,0]),o(h,ds(.5,.95,.06),[0,0,.66]),o(pt("#8a3a20"),ds(.36,.82,.06),[0,0,.68]);for(let f of[-1,1])o(h,Y(.3,.3,.05,.02),[f*.58,.75,.66]),o(c,new Pe(.12,.2,3),[f*.58,1.03,.68]);for(let f=0;f<7;f++)o(f%2?c:h,new Pe(.1,.16,3),[-.72+f*.24,.12,.67])},pylon(i,t,e,n=1,s=0){let r=ve(i,t,0,e,n,s),a=pt("#e0b676",.95),o=pt("#b98648",.95),l=pt("#8a5a30",.95);for(let c of[-1,1]){r(a,new yn(.98,1.2,2.9,4).rotateY(.785).scale(1,1,.42),[c*1.25,1.45,0]),r(a,Y(1.62,.16,.76,.03),[c*1.25,2.96,0]),r(o,Y(1.5,.07,.7,.02),[c*1.25,2.82,0]);for(let h=0;h<3;h++)for(let f=0;f<3;f++)r(o,Y(.2,.46,.05,.02),[c*1.25-.4+f*.4,.72+h*.66,.42-h*.035]);r(l,Y(.1,1.9,.06),[c*.72,1.3,.45]),r(pt("#2f86ba"),Gh([[0,0],[.34,.12],[0,.26]],.02),[c*.72,3.2,.3]),r(P.wood,at(.03,.04,3.5,7),[c*.72,1.75,.3])}r(a,Y(1,.5,.5,.03),[0,1.85,0]),r(o,Y(1.05,.1,.56,.02),[0,2.12,0]),r(P.brass,at(.11,.11,.04,16),[0,1.86,.27],[1.57,0,0]),r(pt("#4a2f1c"),Y(.72,1.6,.3),[0,.8,-.05])},obel(i,t,e,n=1,s=0){let r=ve(i,t,0,e,n,s),a=pt("#d99a6c",.7);r(pt("#b98648"),Y(.6,.24,.6,.03),[0,.12,0]),r(a,new yn(.15,.25,3,4).rotateY(.785),[0,1.7,0]),r(P.brass,new Pe(.155,.3,4).rotateY(.785),[0,3.34,0]);for(let o=0;o<8;o++)r(pt("#a86a40"),Y(.12,.14,.02),[0,.6+o*.3,.178-o*.0085])},cols(i,t,e,n=1,s=0){let r=ve(i,t,0,e,n,s),a=pt("#e6c084",.95);for(let o=0;o<4;o++)r(a,_e([[.24,0],[.2,.1],[.19,1.3],[.2,1.6],[.34,1.95],[.3,2.05],[.001,2.05]],18),[o*.72-1.08,0,0]);r(a,Y(3,.3,.56,.03),[0,2.2,0])},mount(i,t,e,n=1,s=0,r=["#c07a50","#a9623e","#d8976a"]){let a=(o,l,c,h,f,d,u)=>{let m=new Pe(1,1,40,14),x=m.attributes.position;for(let g=0;g<x.count;g++){let _=x.getX(g),y=x.getY(g)+.5,w=x.getZ(g),M=Math.atan2(w,_),R=1+.26*Math.sin(M*5+h)*(1-y*.5)+.14*Math.sin(M*11+h*3+y*6);x.setXYZ(g,_*R*o,(y+.06*Math.sin(M*7+y*12+h)*(1-y))*l,w*R*c)}m.computeVertexNormals(),ve(i,t,0,e,n,s)(pt(r[u],.95),m,[f,0,d])};a(3,3,1.8,1,0,0,0),a(2.3,2.2,1.6,4,2.4,.5,1),a(2.1,2.4,1.6,7,-2.4,.3,2)},dune(i,t,e,n=1,s=0,r="#ecc27c"){let a=new vn(1,40,20),o=a.attributes.position;for(let l=0;l<o.count;l++){let c=o.getX(l),h=Math.max(0,o.getY(l));o.setXYZ(l,c*3.4,h*h*1.25*(1+c*.35),o.getZ(l)*1.5+h*.6)}a.computeVertexNormals(),ve(i,t,-.04,e,n,s)(pt(r,.98),a)},wheel(i,t,e,n=1,s=0){let r=ve(i,t,0,e,n,s),a=pt("#6b3f20"),o=pt("#4a2a14");r(pt("#b99a78"),Y(.5,1.5,.5,.05),[-.4,.7,-.42]),r(pt("#b99a78"),Y(.5,1.5,.5,.05),[.4,.7,-.42]);for(let l of[1.4,.95])r(a,new Te(l,.07,8,40),[0,1.5,0]);for(let l=0;l<12;l++){let c=l*.5236;r(o,Y(.06,1.42,.08),[Math.cos(c)*.71,1.5+Math.sin(c)*.71,0],[0,0,c-1.57]),r(pt("#c8783c"),Y(.24,.26,.34,.03),[Math.cos(c)*1.45,1.5+Math.sin(c)*1.45,.05],[0,0,c])}r(o,at(.14,.14,.9,14),[0,1.5,-.1],[1.57,0,0]),r(pt("#8a6a4a"),Y(2.6,.3,.8,.05),[0,.1,.1])},bridge(i,t,e,n=1,s=0,r=6,a="#f0e2c4"){let o=ve(i,t,0,e,n,s),l=pt(a),c=pt("#b98a5a");o(l,Y(r*1.5+.3,.26,.9,.03),[0,1.42,0]);for(let h=0;h<=r;h++)o(l,Y(.32,1.4,.8,.04),[(h-r/2)*1.5,.68,0]);for(let h=0;h<r;h++){let f=new Te(.6,.13,6,18,Math.PI).scale(1,.75,5);o(l,f,[(h-r/2+.5)*1.5,.88,0])}for(let h=0;h<r*5;h++)o(l,Y(.05,.24,.05),[(h/5-r/2+.1)*1.5,1.66,.42]);o(l,Y(r*1.5+.3,.06,.1),[0,1.8,.42]);for(let h of[-1,1])o(l,Y(.55,1.2,.8,.04),[h*r*.5,2.1,0]),o(c,new Pe(.5,.5,4),[h*r*.5,2.95,0],[0,.785,0]);for(let h=0;h<r;h++)o(P.iron,at(.025,.03,.7,6),[(h-r/2+.5)*1.5,1.9,-.38]),o(P.bulb,gt(.08,8),[(h-r/2+.5)*1.5,2.3,-.38])},umb(i,t,e,n=1,s=0,r="#e0562e"){let a=ve(i,t,0,e,n,s),o=pt(r,.7),l=pt("#fff8ea",.7);a(P.wood,at(.025,.025,1.3,7),[0,.65,0],[0,0,.08]);for(let c=0;c<8;c++)a(c%2?o:l,new Pe(.72,.34,4,1,!0,c*.785,.785),[-.05,1.32,0]);a(P.brass,gt(.04,7),[-.05,1.5,0]),a(l,Y(.42,.05,1,.02),[.55,.2,.1],[-.12,0,0]),a(o,Y(.42,.05,.4,.02),[.55,.32,-.52],[-.75,0,0])},ship(i,t,e,n=1,s=0){let r=ve(i,t,0,e,n,s);r(pt("#1f3a5c",.5),Gh([[-3.4,.75],[-3.1,0],[3,0],[3.7,.95],[3,.8]],1.1)),r(pt("#b8342c",.5),Y(6.2,.14,1.12,.03),[-.05,.07,0]);let a=["#e8902e","#2f8ac0","#3f9a52","#d8402e","#f3c04a","#8a5ab0"];for(let o=0;o<9;o++)for(let l=0;l<1+o*5%3;l++)r(pt(a[(o+l*2)%6],.6),Y(.48,.4,.92,.02),[-1.5+o*.5,1.02+l*.41,0]);r(pt("#fbf7ee",.5),Y(.8,1.3,1,.05),[-2.4,1.4,0]),r(pt("#22304e",.2),Y(.82,.2,.9),[-2.38,1.85,.06]),r(pt("#d8402e"),at(.16,.2,.6,12),[-2.6,2.3,0])},crane(i,t,e,n=1,s=0){let r=ve(i,t,0,e,n,s),a=pt("#f0a02e",.5);for(let o of[-1,1])for(let l of[-1,1])r(a,Y(.12,2.6,.12),[o*.6,1.3,l*.4]);r(a,Y(1.5,.18,1),[0,2.6,0]),r(a,Y(4,.16,.2),[.9,3,0]),r(a,Y(.14,.7,.14),[0,3.1,0]),r(P.iron,at(.01,.01,1.2,4),[2.2,2.4,0]),r(pt("#2f8ac0"),Y(.5,.36,.5,.02),[2.2,1.7,0])},tent(i,t,e,n=1,s=0){let r=ve(i,t,0,e,n,s),a=pt("#b8342c"),o=pt("#fff1d6");for(let l=0;l<6;l++)r(l%2?a:o,Y(.42,1.1,.08),[-1.05+l*.42,.55,-.5]);for(let l=0;l<8;l++)r(l%2?a:o,new Pe(1.75,.9,4,1,!0,l*.785,.785),[0,1.52,0]);r(P.brass,gt(.08,8),[0,2.02,0]);for(let l of[-1,1])r(P.wood,at(.04,.04,1.2,6),[l*1.15,.6,.55])},camel(i,t,e,n=1,s=0){let r=ve(i,t,0,e,n,s),a=pt("#c99254");r(a,gt(.5,16).scale(1.4,.72,.7),[0,1.2,0]),r(a,gt(.3,14).scale(1,1.1,.8),[-.05,1.62,0]);for(let[o,l]of[[-.45,.16],[-.45,-.16],[.42,.16],[.42,-.16]])r(a,Ee([[o,1.05,l],[o+.03,.55,l],[o-.02,0,l]],.07,8,7));r(a,Ee([[.55,1.2,0],[.95,1.2,0],[1.05,1.75,0],[1.15,2.05,0]],.12,12,8)),r(a,gt(.17,12).scale(1.6,.9,.9),[1.32,2.08,0]),r(pt("#c22f3a"),Y(.7,.1,.82,.04),[-.05,1.66,0]),r(pt("#f3c04a"),Y(.3,.45,.06),[-.05,1.4,.37])},reeds(i,t,e,n=1,s=0){let r=ve(i,t,0,e,n,s);for(let a=0;a<16;a++){let o=Math.cos(a*2.4)*.06*a,l=Math.sin(a*2.4)*.04*a,c=.7+a%4*.18;r(a%2?P.leaf:P.leaf2,at(.012,.03,c,5),[o,c/2,l],[0,0,(a%3-1)*.1]),a%3===0&&r(pt("#7a4a26"),at(.035,.035,.2,7),[o,c,l])}},cliff(i,t,e,n=1,s=0,r="#f0e0ba"){let a=ve(i,t,0,e,n,s);[[0,0,1.6,1.5,1],[1.7,.2,1.1,1,4],[-1.6,.1,1.2,1.15,7]].forEach(([o,l,c,h,f])=>{for(let d=0;d<4;d++)a(d%2?pt("#dcc592",.95):pt(r,.95),Vh(c*(1-d*.07),.34,c*.7*(1-d*.05),f+d),[o,h/4*d,l])})},tower(i,t,e,n=1,s=0){let r=ve(i,t,0,e,n,s),a=pt("#e9d6b0");for(let o=0;o<9;o++)for(let l of[-1,1])for(let c=0;c<6;c++){let h=c*1.047+o*.5236;r(a,Ee([[Math.cos(h)*.3,.4*o,Math.sin(h)*.3],[Math.cos(h+l*.5236)*.3,.4*o+.4,Math.sin(h+l*.5236)*.3]],.028,2,5))}r(a,at(.17,.2,3.7,14),[0,1.85,0]),r(a,at(.5,.3,.34,22),[0,3.76,0]),r(pt("#3a6a80",.2),at(.44,.47,.16,22),[0,4,0]),r(a,at(.2,.4,.2,18),[0,4.16,0]),r(P.iron,at(.02,.04,.9,6),[0,4.7,0])},pots(i,t,e,n=1,s=0){let r=ve(i,t,0,e,n,s);for(let a=0;a<9;a++)r(pt(["#c8743c","#b8602e","#d98a50"][a%3]),_e([[.001,0],[.14,.02],[.24,.2],[.22,.38],[.1,.5],[.13,.6]],16),[a%5*.45-.9,a>4?.5:0,a>4?0:a%2*.2])},boat(i,t,e,n=1,s=0,r="#2f7fb4"){let a=ve(i,t,0,e,n,s);Wh(a,r),a(P.wood,Y(.3,.06,.56),[-.3,.36,0]),a(P.wood,Y(.3,.06,.56),[.3,.36,0]),a(pt("#f0b43c"),at(.16,.16,.05,12),[.02,.3,0])}},Wh=(i,t)=>{let e=new vn(1,28,12,0,6.3,1.57,1.57),n=e.attributes.position;for(let a=0;a<n.count;a++){let o=n.getX(a),l=Math.abs(o);n.setXYZ(a,o*1.25,n.getY(a)*.38+l*l*l*.3+.4,n.getZ(a)*.42*(1-l*l*.25))}e.computeVertexNormals();let s=pt(t,.5,{side:2});i(s,e);let r=[];for(let a=0;a<40;a++){let o=a/40*6.283,l=Math.cos(o),c=Math.abs(l);r.push(new U(l*1.25,c*c*c*.3+.4,Math.sin(o)*.42*(1-c*c*.25)))}i(pt("#fff3d8",.6),new ci(new Dn(r,!0),60,.035,6,!0)),i(pt("#8a5228"),at(.95,.95,.02,22).scale(1.05,1,.34),[0,.24,0])};function Xh(i=1,t="#8a4a24",e="#fffaf0"){let n=new ae,s=ve(n,0,0,0,i);Wh(s,t),s(P.wood,at(.03,.045,1.5,7),[.25,1,0]),s(P.wood,at(.022,.03,3,6),[.12,1.9,0],[0,0,-.42]);let r=new he(1,1,8,10),a=r.attributes.position;for(let l=0;l<a.count;l++){let c=a.getX(l)+.5,h=a.getY(l)+.5;a.setXYZ(l,-.46+h*1.22-c*(1-h)*1.15,.52+h*2.72+c*(1-h)*.1,Math.sin(c*3.14)*Math.sin(h*3.14)*.24)}return r.computeVertexNormals(),s(pt(e,.8,{side:2}),r),n.done()}function qh(i="#e0562e",t=1){let e=new ae;return gr.boat(e,0,0,t,0,i),e.done()}function vx(i=["#e0562e","#f3c04a","#2f86ba"]){let t=new ae;for(let e=0;e<12;e++){let n=new vn(.8,4,18,e*.5236,.5236),s=n.attributes.position;for(let r=0;r<s.count;r++){let a=s.getY(r);if(a<0){let o=1-a*a*.55;s.setXYZ(r,s.getX(r)*o,a*1.25,s.getZ(r)*o)}}n.computeVertexNormals(),t.add(pt(i[e%3],.6,{side:2}),n,[0,1.5,0])}t.add(P.straw,Y(.3,.24,.3,.04),[0,.1,0]);for(let e of[-1,1])for(let n of[-1,1])t.add(P.iron,at(.008,.008,.4,4),[e*.13,.4,n*.13]);return t.done()}var Mx=(...i)=>i.map((t,e)=>["skiff",-5+e*4.2,-19.5-e%2*3,1.1,e%2?.3:-.25,t]),On=(...i)=>i.map(([t,e,n])=>["sail",t,e,n||1.1]),mr=i=>["#e0562e","#2f86ba","#f0b43c","#c9427a"].map((t,e)=>["umb",[-7.2,-4.3,3.6,6.9][e],i||-15.6,1,0,t]),gi=[{g:"city",it:[["mosque",.4,-21,1.35,0],["minaret",-3.1,-20.2,1.15],["minaret",3.7,-20.6,1.15],["mash",-6.2,-18.6,1.15,.18,"#d8ae74"],["mash",6.7,-18.4,1.15,-.18,"#e3bf8c"],["mash",-9,-19.5,1.2,.2,"#c99a68"],["tower",9.2,-21,1.15]],shop:1},{g:"sea",ts:["#1f86b8","#59c3d2"],wall:1,it:[["fort",-3.6,-23.4,1.45,.16],["bridge",5.6,-22.2,.95,-.1,5],...mr()],mv:[...On([1.4,-20.4,1.15]),...Mx("#e0562e","#2f7fb4","#f0b43c").slice(0,3)]},{g:"sand",it:[["pyr",-4.4,-23.2,1.25,.55],["pyr",1.6,-26,1.2,.62],["pyr",6.2,-25,.85,.5],["sphinx",2.5,-17.8,1.15,-.25],["palm",-8.2,-17,1.1],["palm",7.6,-16.6,1.15]],mv:[["camel",-4.5,-16.4,.9,.1],["camel",-6.7,-16.8,.85,.1]]},{g:"farm",it:[["tree",-7.2,-16.4,1.35],["tree",-4.4,-16.9,1.25],["tree",-1.6,-16.4,1.35],["tree",1.3,-16.9,1.25],["tree",4.2,-16.4,1.35],["tree",7.1,-16.9,1.3],["tree",-5.9,-19.6,1.35],["tree",-2.8,-19.9,1.35],["tree",.2,-19.6,1.3],["tree",3.2,-19.9,1.35],["tree",6.2,-19.6,1.35],["house",8.6,-21.5,1.2,-.3,"#e6c79a"]]},{g:"farm",it:[["pig",-5.2,-18.4,1.2],["pig",-2.9,-19.7,1.35],["pig",5.5,-18.6,1.25],["pig",3.5,-20.6,1.1],["house",.5,-19.4,1.1,0,"#e2b888"],["tree",-7.8,-16.6,1.2,0,""],["palm",7.9,-17,1.2],["tree",1.9,-16.3,.95,0,""]]},{g:"city",it:[["mosque",0,-19.6,1.6,0,"#5a9a6c"],["minaret",-3.7,-19.2,1.2],["minaret",3.7,-19.2,1.2],["tent",-6.4,-16.7,1.15,.1],["tent",6.4,-16.7,1.15,-.1],["house",-9,-19.8,1.2,.2,"#e2b888",3],["house",9,-19.8,1.2,-.2,"#d9a066",3]]},{g:"sea",ts:["#3f8f9c","#8cc8b8"],it:[["house",-7,-17.2,1.1,.3,"#e6d2a6"],["reeds",-4.2,-16.2,1.3],["reeds",4.8,-16,1.4],["reeds",7.4,-17.4,1.5],["palm",8.4,-16.4,1.2],["minaret",-8.8,-19.6,1.1]],mv:[...On([-2.6,-19.6,1.2],[3.2,-22,1.2],[6.8,-24.5,1.15]),["skiff",.8,-17.8,1,.2,"#3f9a52"]]},{g:"nile",wall:1,it:[["bridge",4.5,-24,1.15,-.05,6,"#e8dcc4"],["house",-8,-27,1.4,.1,"#e9c794",3],["house",-5.4,-27.4,1.4,.05,"#d9a066",3],["house",-2.8,-27.2,1.4,0,"#efd9b0",3],["palm",-6.4,-16.2,1.15],["palm",6.6,-16.2,1.15]],mv:On([-2.6,-20,1.25],[1.8,-18.6,1.05])},{g:"farm",it:[["wheel",-3.4,-18.4,1.3,.15],["tree",-6.9,-16.8,1.3,0,""],["tree",3.4,-16.6,1.2,0,""],["palm",5.8,-17.6,1.25],["palm",7.6,-16.6,1.15],["house",2.2,-20.4,1.2,-.1,"#e2b888"],["pig",6,-21,1.15]],canal:1},{g:"nile",it:[["fort",3.8,-23.6,1.35,-.18],["palm",-7.4,-16.4,1.25],["palm",-5.6,-17,1.1],["palm",7.7,-16.6,1.2],["mash",-7.6,-22,1.2,.2,"#c98a5a"],["reeds",5.6,-16,1.2]],mv:On([-3,-20.2,1.25],[-.2,-18.4,1])},{g:"sea",ts:["#2f8fb8","#7accd0"],wall:1,it:[["light",-5.6,-20.6,1.15],["ship",4.6,-25.5,1.05,.1],...mr()],mv:On([-1.4,-19.8,1.2],[2.4,-18.2,1])},{g:"sea",ts:["#1f7fb0","#4fb8cc"],wall:1,it:[["light",-5.8,-19.4,1.2,0,"#2f8a5a"],["ship",2.2,-22.4,1.35,0],["crane",7.4,-19.2,1.2,-.4]],mv:[["skiff",-1.8,-17.8,1,.2,"#f0b43c"],["skiff",3.6,-17.6,1,-.2,"#e0562e"]]},{g:"sea",ts:["#2f97a8","#84d0c0"],it:[["tree",-7.2,-16.2,1.25,0,"#f6a63c"],["tree",7,-16.4,1.3,0,"#f6a63c"],["palm",-5,-16.6,1.15],["ship",3.8,-26,1.1,0],...mr(-16).slice(1,3)],mv:On([-2.6,-20.6,1.2],[1.6,-18.8,1.05])},{g:"sea",ts:["#1a7aa8","#4fb2c4"],wall:1,it:[["mount",-4.6,-29,1.35,0],["mount",5.5,-30,1.2,.3],["ship",2,-21.6,1.3,0]],mv:[["skiff",-4.4,-18,1.1,.2,"#e0562e"],["skiff",5.6,-17.8,1,-.2,"#3f9a52"]]},{g:"sea",ts:["#1f93b8","#74d2d4"],it:[["palm",-7.6,-16,1.3],["palm",-5.8,-17,1.15],["palm",-3.9,-15.9,1.05],["palm",4.2,-16,1.15],["palm",6,-17,1.3],["palm",7.9,-16,1.2],["tent",.4,-16.4,.95]],mv:[["camel",2.6,-15.6,.8,0],...On([-1.8,-20.8,1.15],[4,-22.6,1.15])]},{g:"sea",ts:["#0f8fc0","#5fe0dc"],it:[["mount",-5.4,-26,1.3,.1,["#b8603c","#9c4a2e","#d08058"]],["mount",4.8,-28,1.35,.4,["#c06a44","#a2502f","#d88a60"]],...mr(),["palm",-8.4,-16.6,1.1]],mv:[...On([1,-20.4,1.1]),["skiff",-3.2,-18.4,1,.1,"#fbf7ee"],["skiff",4.6,-18.2,1,-.2,"#f0b43c"]]},{g:"farm",canal:1,it:[["wheel",-4.6,-18.2,1.25,.1],["wheel",-.8,-18.6,1.35,0],["wheel",3.2,-18.2,1.25,-.1],["palm",-7.6,-16.8,1.25],["palm",6.2,-17,1.25],["palm",7.9,-16.4,1.1]]},{g:"sand",it:[["step",-2.4,-21.6,1.35,.45],["palm",-7.4,-16.6,1.2],["palm",4.2,-16.8,1.2],["palm",5.9,-17.8,1.3],["house",7.6,-20,1.2,-.3,"#dcb078"],["dune",4.4,-24,1.4]],mv:[["camel",1.6,-16.4,.9,.1]]},{g:"nile",wall:1,it:[["palm",-6.8,-16.2,1.2],["palm",6.8,-16.2,1.2],["minaret",-4.4,-26,1.5],["mosque",-7.4,-26.6,1.3,0],["mount",5,-30,1.1,0,["#e2c594","#d2b07a","#eed6a8"]],["cols",6.2,-24.4,1.1]],mv:On([-2,-20.2,1.3],[2.6,-19,1.15])},{g:"nile",wall:1,it:[["bridge",0,-21.6,1.35,0,9,"#d8c09a"],["palm",-7,-16.2,1.2],["palm",7,-16.2,1.2]],mv:On([-3.4,-18.4,1.05],[3.6,-18.2,1.05])},{g:"sand",it:[["pylon",0,-20.4,1.35],["palm",-6.8,-16.8,1.25],["palm",6.8,-16.8,1.25],["cols",-6.4,-20.6,1.1,.1],["cols",6.4,-20.6,1.1,-.1],["mount",-7,-30,1.1,0,["#e2c594","#d2b07a","#eed6a8"]]]},{g:"sand",it:[["cols",-1.1,-19.8,1.5],["cols",2.9,-19.8,1.5],["pots",-5.4,-16.4,1.5,.1],["pots",5.8,-16.4,1.5,-.1],["palm",-7.6,-18,1.3],["palm",7.8,-18.2,1.3],["mount",0,-30,1.3,0]]},{g:"sand",it:[["pylon",-.6,-20.8,1.4],["obel",-4.2,-18.4,1.15],["obel",3,-18.4,1.15],["sphinx",-2.4,-16.8,.85,0],["sphinx",1.2,-16.8,.85,0],["palm",-7.4,-17.4,1.25],["palm",7.4,-17.4,1.25],["cols",6,-21.4,1.2]],mv:[["balloon",5.6,-22,1.05,3],["balloon",-7,-25,.9,3.4]]},{g:"nile",it:[["nub",-7,-17.4,1.2,.25,"#2f86ba","#ffd15a"],["nub",-4.6,-18.2,1.15,.1,"#f0b43c","#2f86ba"],["nub",7,-17.4,1.2,-.25,"#e0672e","#fff1c0"],["nub",5,-26.5,1.3,0,"#8a5ab0","#ffd15a"],["cliff",-1,-26,1.2,0,"#b8886a"],["dune",0,-29,2.2],["palm",5,-16.4,1.1]],mv:On([-1.2,-20.4,1.25],[2.6,-18.9,1.1])},{g:"sea",ts:["#0f86c4","#4fd8e0"],it:[["mount",-5,-30,1.3,0],...mr(),["palm",-8.4,-16.8,1.15],["palm",8.4,-16.8,1.15]],mv:[["yacht",-2.4,-20.6,1.2,.1],["yacht",3.6,-22.6,1.2,-.15],["skiff",.8,-18,1,.1,"#f0b43c"]]},{g:"sand",it:[["dune",-4.6,-22,1.5],["dune",4.8,-23.4,1.6,.3],["dune",0,-27,2],["palm",-2.4,-17.2,1.3],["palm",-.6,-16.6,1.15],["palm",1.4,-17.3,1.35],["palm",-7.6,-16.6,1.15],["house",5.6,-17.6,1.05,-.2,"#cf9c62"],["house",7.6,-18.2,1.05,-.3,"#dcae74"]],pool:1,mv:[["camel",3.4,-16.2,.85,3.1]]},{g:"sea",ts:["#12a0c4","#8af0e2"],it:[["cliff",-5.4,-19.4,1.5,.2],["cliff",6.4,-21.4,1.4,-.2],...mr().slice(1,3),["umb",.2,-15.8,1,0,"#e58aa8"]],mv:[...On([1,-21,1.15]),["skiff",-1.6,-18.2,1,.2,"#2f7fb4"]]}],bx={sand:["#f3d9a2","#e3bf80","#fff0c8"],farm:["#7fb84e","#63a03c","#a8d468"],city:["#d8bd92","#c4a678","#e9d6b2"],sea:["#f0d9a6","#e2c488","#fbecc8"],nile:["#8fb85a","#76a046","#b0cc78"]},Sx=(i,t)=>Ae(512,512,e=>{let n=bx[i];e.fillStyle=n[0],e.fillRect(0,0,512,512);for(let s=0;s<260;s++)e.globalAlpha=.12+jt()*.25,e.fillStyle=n[1+s%2],e.beginPath(),e.ellipse(jt()*512,jt()*512,8+jt()*40,4+jt()*14,jt()*.4,0,7),e.fill();if(e.globalAlpha=1,t)for(let s=0;s<16;s++){e.fillStyle="rgba(80,60,24,.28)",e.fillRect(0,s*32+22,512,7);for(let r=0;r<32;r++)e.fillStyle=r%2?"#4f9434":"#8ccc58",e.beginPath(),e.arc(r*16+8,s*32+10,6+jt()*3,0,7),e.fill()}}),Hl=(i,t)=>Ae(1024,1024,(e,n,s)=>{let r=e.createLinearGradient(0,0,0,s);r.addColorStop(0,t?"#1a3468":i[0]),r.addColorStop(.72,t?"#24508a":i[0]),r.addColorStop(1,t?"#3a78a8":i[1]),e.fillStyle=r,e.fillRect(0,0,n,s);for(let a=0;a<520;a++){let o=jt()*s,l=.5+o/s*1.3,c=jt()*n;e.strokeStyle=a%3?`rgba(235,252,255,${.1+jt()*.28})`:`rgba(8,60,100,${.1+jt()*.16})`,e.lineWidth=1.4*l+jt()*2,e.beginPath(),e.moveTo(c,o),e.quadraticCurveTo(c+14*l,o-6*l,c+28*l,o),e.quadraticCurveTo(c+42*l,o+5*l,c+54*l,o),e.stroke()}}),wx=([i,t,e,n=1,s=0,r],a)=>{let o,l=new ae;if(i==="sail")o=Xh(n,["#8a4a24","#2f7fb4","#b8342c"][a%3]);else if(i==="skiff")o=qh(r,n);else if(i==="balloon")o=vx(a%2?["#2f86ba","#fff3d8","#c9427a"]:void 0),o.scale.setScalar(n),o.y=s,s=0;else if(i==="yacht"){let c=ve(l,0,0,0,n),h=pt("#fdfbf6",.3);Wh(c,"#fdfbf6"),c(h,Y(1.2,.3,.5,.1),[-.1,.55,0]),c(pt("#22304e",.15),Y(1,.13,.52,.05),[-.05,.58,0]),c(h,Y(.7,.2,.42,.08),[-.2,.8,0]),o=l.done()}else gr[i](l,0,0,n,0),o=l.done();return o.position.set(t,o.y||0,e),o.rotation.y=s,{g:o,k:i,x:t,z:e,i:a,r:s}},Tx={fort:2.6,mosque:2.2,pyr:3,step:2.8,bridge:4,pylon:2.8,cols:1.8,house:1.1,mash:1.1,nub:1.2,pig:1,tent:1.6,wheel:1.4,cliff:2.8,sphinx:1.3,tree:.9,palm:.7,umb:.8,pots:1.3,mount:0,dune:0,ship:0},Hh,Yh=(i,t)=>{Hh=Hh||Ae(64,64,r=>{let a=r.createRadialGradient(32,32,2,32,32,32);a.addColorStop(0,"rgba(70,36,10,.62)"),a.addColorStop(.55,"rgba(70,36,10,.34)"),a.addColorStop(1,"rgba(70,36,10,0)"),r.fillStyle=a,r.fillRect(0,0,64,64)});let e=new ae,n=new qe({map:Hh,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});n.keep=1;let s=0;t.forEach(([r,a,o])=>{o&&++s&&e.add(n,new he(o*2.7,o*1.7).rotateX(-1.5708),[r+o*.22,.012,a+o*.18])}),s&&i.add(e.done({cast:!1}))};function Wl(i,t,e,n=1){let s=gi[e.g]||gi[0],r=new ae,a=e.night,o=s.g==="sea"||s.g==="nile",l=(u,m,x,g)=>{let _=new Jt(u,m);return _.rotation.x=-Math.PI/2,_.position.set(0,x,g),_.receiveShadow=!0,i.add(_),_},c=-14.2,h=s.g==="nile"?-16.8:s.wall?-15.9:-17,f=Sx(s.g,s.g==="farm");if(f.wrapS=f.wrapT=xn,f.repeat.set(10,o?2:8),l(new he(70,o?5.5:46),Bt("#fff",.97,0,{map:f}),-.03,o?c-2.7:c-23),o){let u=s.ts||["#3a86a0","#7ab8b0"],m=Hl(u,a);m.wrapS=xn,m.repeat.set(3,1),l(new he(90,50),Bt("#fff",.28,0,{map:m}),-.012,h-25);let x=[];for(let g=0;g<=40;g++)x.push(new U(-20+g,0,h+Math.sin(g*1.3)*.16));for(let[g,_]of[[0,.95],[-.5,.5]]){let y=new Jt(new ci(new Dn(x),160,.13,5),Bt("#ffffff",.7,0,{transparent:!0,opacity:_}));y.scale.y=.25,y.position.z=g,i.add(y)}}if(s.canal){let u=Hl(["#3a86a0","#7ab8b0"],a);u.wrapS=xn,u.repeat.set(6,.3),l(new he(70,1.7),Bt("#fff",.25,0,{map:u}),0,-18.4)}if(s.pool){let u=l(new Xr(1.7,40),Bt(a?"#24508a":"#3fb0bc",.15),0,-15.8);u.scale.set(1.9,.6,1),u.position.x=-.6}if(s.wall){let u=pt("#fbf3e0",.75),m=ve(r,0,0,-14.35);m(u,Y(40,.12,.34,.03),[0,.1,0]),m(u,Y(40,.1,.3,.03),[0,.72,0]);for(let x=0;x<80;x++)m(u,_e([[.05,0],[.085,.1],[.05,.26],[.085,.42],[.05,.5]],8),[-19.9+x*.5,.16,0]);for(let x=0;x<9;x++){m(u,Y(.36,.95,.4,.04),[-16+x*4,.48,0]),m(P.iron,at(.035,.06,1.6,8),[-16+x*4,1.7,0]);for(let g of[-1,1])m(P.iron,Ee([[0,2.4,0],[g*.2,2.55,0],[g*.34,2.4,0]],.02,8,5),[-16+x*4,0,0]),m(P.bulb,gt(.11,10),[-16+x*4+g*.34,2.3,0])}}for(let[u,m,x,g=1,_=0,...y]of s.it)gr[u](r,m,x,g*n,_,...y);i.add(r.done()),Yh(i,s.it.filter(u=>!(o&&u[2]<h-.5)).map(u=>[u[1],u[2],(Tx[u[0]]||1)*(u[3]||1)*n]));let d=(s.mv||[]).map(wx);return d.forEach(u=>{u.g.scale.multiplyScalar(n),t.add(u.g)}),d}var Ea=(i,t)=>{for(let e of i){let n=e.g,s=t*.5+e.i*2.1;e.k==="camel"?(n.position.y=Math.abs(Math.sin(t*1.6+e.i))*.02,n.position.x=e.x+Math.sin(t*.12+e.i)*.5):e.k==="balloon"?(n.position.y=3+Math.sin(s)*.35+e.i*.5,n.position.x=e.x+Math.sin(s*.3)*.8):(n.position.x=e.x+Math.sin(t*.1+e.i*1.7)*1.3,n.position.y=Math.sin(s*2)*.04,n.rotation.z=Math.sin(s*1.7)*.035)}};function Xl(i,t,e=-44,n=10){let s=t.night,r=gi[t.g]||gi[0],a=Ae(1024,512,(l,c,h)=>{let f=l.createLinearGradient(0,0,0,h);if((s?[[0,"#0b1036"],[.6,"#3a2560"],[1,"#c8644a"]]:[[0,"#3f9fdc"],[.55,"#9ad6ee"],[1,"#fff0cc"]]).forEach(([u,m])=>f.addColorStop(u,m)),l.fillStyle=f,l.fillRect(0,0,c,h),s)for(let u=0;u<160;u++)l.fillStyle=`rgba(255,246,214,${jt()})`,l.fillRect(jt()*c,jt()*h*.7,2,2);let d=l.createRadialGradient(c*.74,130,6,c*.74,130,s?90:170);if(d.addColorStop(0,s?"rgba(255,246,214,1)":"rgba(255,252,226,1)"),d.addColorStop(s?.3:.2,s?"rgba(255,240,200,.95)":"rgba(255,244,190,.9)"),d.addColorStop(s?.34:.4,"rgba(255,240,190,.22)"),d.addColorStop(1,"rgba(255,240,190,0)"),l.fillStyle=d,l.fillRect(0,0,c,h),!s)for(let u=0;u<9;u++){let m=jt()*c,x=60+jt()*240,g=.5+jt()*.8;for(let _=0;_<7;_++)l.fillStyle=_<3?"rgba(214,234,244,.55)":"rgba(255,255,255,.75)",l.beginPath(),l.ellipse(m+_%4*30*g-45*g,x-(_>2?7*g:0),34*g,15*g,0,0,7),l.fill()}if(r.g!=="sea"){l.fillStyle=s?"#33244f":r.g==="sand"?"#e0b878":"#8fb890",l.beginPath(),l.moveTo(0,h);for(let u=0;u<=30;u++)l.lineTo(u*c/30,h-34-Math.sin(u*1.7)*9-Math.sin(u*.6)*12);l.lineTo(c,h),l.fill()}}),o=new Jt(new he(76,30),new qe({map:a,fog:!1,toneMapped:!1}));o.position.set(0,n,e),i.add(o)}function Zh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Le;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Xd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][d]);let m=Xd(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Xd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?cn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Fe(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let m=0;m<e;m++){let x=h.getComponent(d,m);o.setComponent(d+f,m,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Ax=new Float64Array(1),IM=new Int32Array(Ax.buffer);var Ra=new U;function Bn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ra.copy(t),Ra[n]=0,Ra.normalize();let c=.5*a/(a+o),h=1-Ra.angleTo(i)/l;return Math.sign(Ra[e])===1?h*c:o/(a+o)+c+c*(1-h)}var ql=class i extends Ze{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,x=new U,g=.5/a;for(let _=0,y=0;_<f.length;_+=3,y+=2)switch(l.fromArray(f,_),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[_+0]=h.x*Math.sign(l.x)+c.x*r,f[_+1]=h.y*Math.sign(l.y)+c.y*r,f[_+2]=h.z*Math.sign(l.z)+c.z*r,d[_+0]=c.x,d[_+1]=c.y,d[_+2]=c.z,Math.floor(_/m)){case 0:x.set(1,0,0),u[y+0]=Bn(x,c,"z","y",r,n),u[y+1]=1-Bn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),u[y+0]=1-Bn(x,c,"z","y",r,n),u[y+1]=1-Bn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),u[y+0]=1-Bn(x,c,"x","z",r,t),u[y+1]=Bn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),u[y+0]=1-Bn(x,c,"x","z",r,t),u[y+1]=1-Bn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),u[y+0]=1-Bn(x,c,"x","y",r,t),u[y+1]=1-Bn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),u[y+0]=Bn(x,c,"x","y",r,t),u[y+1]=1-Bn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Ae=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new es(n);return s.colorSpace=Ge,s.anisotropy=8,s},Yl=(i,t,e)=>(i.wrapS=i.wrapT=xn,i.repeat.set(t,e),i),Jh=3,jt=()=>(Jh=Jh*16807%2147483647)/2147483647,P={},Bt=(i,t=.7,e=0,n={})=>new Nn({color:i,roughness:t,metalness:e,...n}),ae=class{constructor(){this.m=new Map}add(t,e,n=[0,0,0],s){e=e.index?e.toNonIndexed():e,s&&e.applyMatrix4(new te().makeRotationFromEuler(new mn(...s))),e.translate(...n);for(let r of Object.keys(e.attributes))["position","normal","uv"].includes(r)||e.deleteAttribute(r);return this.m.has(t)||this.m.set(t,[]),this.m.get(t).push(e),this}done(t={}){let e=new ke;for(let[n,s]of this.m){let r=new Jt(Zh(s),n);r.castShadow=t.cast??!n.transparent,r.receiveShadow=!0,e.add(r)}return e}inst(t){let e=new ke;for(let[n,s]of this.m){let r=new ts(Zh(s),n,t.length);t.forEach((a,o)=>r.setMatrixAt(o,new te().makeRotationY(a[2]||0).setPosition(a[0],0,a[1]))),r.castShadow=!n.transparent,r.receiveShadow=!0,r.frustumCulled=!1,e.add(r)}return e}},Y=(i,t,e,n=.02)=>new ql(i,t,e,2,Math.min(n,i/2.1,t/2.1,e/2.1)),at=(i,t,e,n=20)=>new yn(i,t,e,n),gt=(i,t=16)=>new vn(i,t,t*.75|0),_e=(i,t=28)=>new ea(new ns(i.map(e=>new ct(...e))).getPoints(i.length*6),t),Ee=(i,t,e=30,n=8)=>new ci(new Dn(i.map(s=>new U(...s))),e,t,n),Ex=[[0,-1,0],[-1,0,Math.PI/2],[1,0,-Math.PI/2],[0,1,Math.PI]],qd=1,Zl=[{w:"#1f6b57",a:["#1f7a66","#fff0d2"],p:["#c08a4c","#dcb274"],f:["#b98e5e","#a8774a"],m:["rgba(128,44,22,.62)","rgba(40,92,82,.7)"],b:["#17324a","#e0672e","#f3cf7a"],t:"#1f6b57",wood:"#8a4a24"},{w:"#1f6fa8",a:["#2478b4","#ffffff"],p:["#b9cfd6","#e6eee9"],f:["#cfc9b4","#a9b7b6"],m:["rgba(26,96,150,.7)","rgba(214,120,48,.8)"],b:["#14507e","#ffffff","#6cc4d8"],t:"#1f6fa8",wood:"#a06a3c"},{w:"#9a5a34",a:["#b5452c","#f6dca4"],p:["#c99a5e","#e8c58c"],f:["#d0a56c","#b98650"],m:["rgba(120,50,20,.6)","rgba(30,90,110,.7)"],b:["#6b2f1c","#f0b43c","#2f8a94"],t:"#b5452c",wood:"#7a4322"},{w:"#3f7a34",a:["#4a9a3c","#fff4c8"],p:["#b8a45c","#dfd08c"],f:["#bb9a62","#9d8a52"],m:["rgba(56,100,40,.7)","rgba(200,80,40,.75)"],b:["#24502a","#f3cf5a","#e07a3a"],t:"#3f7a34",wood:"#8a5228"}];function $h(i){let t=Zl[i.st||0];P.wood=Bt(t.wood,.5,0,{map:Ae(256,256,(e,n,s)=>{e.fillStyle="#f0e2d0",e.fillRect(0,0,n,s);for(let r=0;r<90;r++){e.strokeStyle=`rgba(70,28,8,${.08+jt()*.22})`,e.lineWidth=.6+jt()*2.4;let a=jt()*s;e.beginPath(),e.moveTo(0,a),e.bezierCurveTo(n*.3,a+jt()*14-7,n*.7,a+jt()*14-7,n,a),e.stroke()}})}),P.dark=Bt("#4a2413",.5,0,{map:P.wood.map}),P.green=Bt(t.w,.45),P.brass=Bt("#f0b03c",.22,1),P.copper=Bt("#e07a3c",.24,1),P.steel=Bt("#cfd6da",.24,1),P.iron=Bt("#2a2422",.5,.5),P.red=Bt("#c22f22",.45),P.cream=Bt("#f6e6c8",.7),P.marble=Bt("#fff",.16,0,{map:Ae(512,256,(e,n,s)=>{e.fillStyle="#f3eee6",e.fillRect(0,0,n,s);for(let r=0;r<26;r++){e.strokeStyle=`rgba(120,110,112,${.08+jt()*.2})`,e.lineWidth=.5+jt()*2.5,e.beginPath();let a=jt()*n,o=jt()*s;e.moveTo(a,o);for(let l=0;l<7;l++)e.lineTo(a+=jt()*70-20,o+=jt()*50-25);e.stroke()}})}),P.glass=Bt("#bfe6ea",.05,0,{transparent:!0,opacity:.28,depthWrite:!1}),P.leaf=Bt("#3f9a3c",.55,0,{side:Ve}),P.leaf2=Bt("#6cbf4a",.55,0,{side:Ve}),P.pot=Bt("#c8602e",.7),P.bulb=new qe({color:"#fff0b8"}),P.fire=new qe({color:"#ff7a2a"}),P.straw=Bt(i.up&&i.up.cush?"#d8402e":"#e3b45e",.8,0,{map:Yl(Ae(64,64,e=>{e.fillStyle="#fff",e.fillRect(0,0,64,64);for(let n=0;n<4;n++)for(let s=0;s<4;s++)e.fillStyle=(n+s)%2?"#d9b98a":"#f6e3c0",e.fillRect(n*16,s*16,15,15)}),2,2)}),P.tea=Bt("#a8380e",.1,0,{transparent:!0,opacity:.9})}function Yd(i,t,e){Jh=3;let n=e.tables,s=e.dz||0,r=Zl[e.st||0],a=e.night,o=e.dec||{},l=(b,z)=>`${z}px ${t}`;$h(e);let c=Yl(Ae(512,512,(b,z)=>{let D=z/2;for(let I=0;I<2;I++)for(let G=0;G<2;G++){let H=I*D,Q=G*D,X=(I+G)%2;b.fillStyle=X?r.f[0]:r.f[1],b.fillRect(H,Q,D,D);for(let st=0;st<420;st++)b.fillStyle=`rgba(${X?"120,72,36":"255,236,200"},${jt()*.22})`,b.fillRect(H+jt()*D,Q+jt()*D,1+jt()*4,1+jt()*4);if(!X){b.save(),b.translate(H+D/2,Q+D/2),b.fillStyle=r.m[0];for(let st=0;st<8;st++)b.rotate(Math.PI/4),b.beginPath(),b.moveTo(0,-14),b.lineTo(17,-58),b.lineTo(0,-88),b.lineTo(-17,-58),b.fill();b.fillStyle=r.m[1],b.beginPath(),b.arc(0,0,17,0,7),b.fill(),b.restore()}b.strokeStyle="rgba(80,46,26,.6)",b.lineWidth=5,b.strokeRect(H,Q,D,D)}}),5.5,10.9),h=(b,z,D,I,G=1)=>{let H=new Jt(b,z);return H.position.set(...D),I&&H.rotation.set(...I),H.receiveShadow=!0,H.castShadow=!!G,i.add(H),H};h(new he(9.2,18.2),Bt("#fff",.5,0,{map:c}),[0,0,2.5],[-Math.PI/2,0,0],0);let f=Yl(Ae(128,128,b=>{b.fillStyle=r.b[0],b.fillRect(0,0,128,128),b.translate(64,64);for(let z=0;z<8;z++)b.rotate(Math.PI/4),b.fillStyle=z%2?r.b[1]:r.b[2],b.beginPath(),b.moveTo(0,0),b.lineTo(15,-28),b.lineTo(0,-58),b.lineTo(-15,-28),b.fill();b.fillStyle=r.b[0],b.beginPath(),b.arc(0,0,9,0,7),b.fill()}),1,32);for(let b of[-1,1])h(new he(.56,18.2),Bt("#fff",.4,0,{map:f}),[b*4.3,.006,2.5],[-Math.PI/2,0,0],0);let d=new ae,u=Bt("#fff",.9,0,{map:Ae(512,256,(b,z,D)=>{let I=b.createLinearGradient(0,0,0,D);I.addColorStop(0,r.p[0]),I.addColorStop(1,r.p[1]),b.fillStyle=I,b.fillRect(0,0,z,D);for(let G=0;G<60;G++)b.fillStyle=`rgba(${jt()>.5?"150,92,44":"255,240,205"},${jt()*.1})`,b.beginPath(),b.ellipse(jt()*z,jt()*D,10+jt()*50,6+jt()*26,jt()*3,0,7),b.fill()})});if(!e.open)for(let b of[-1,1]){d.add(u,new Ze(.2,3.4,18.2),[b*4.7,1.7,2.5]),d.add(P.green,new Ze(.24,1.1,18.2),[b*4.69,.55,2.5]),d.add(P.brass,new Ze(.26,.05,18.2),[b*4.68,1.12,2.5]);for(let z=0;z<14;z++)d.add(P.dark,new Ze(.26,1.02,.04),[b*4.685,.54,-6+z*1.3])}if(e.open)i.add(d.done());else{for(let D of[-1,1]){d.add(P.green,Y(2.7,.95,.22),[D*3.35,.48,-6.6]),d.add(P.wood,Y(2.8,.09,.34),[D*3.35,.98,-6.58]),d.add(u,new Ze(2.7,.75,.2),[D*3.35,3.05,-6.6]),d.add(P.dark,Y(2.75,.1,.28),[D*3.35,2.68,-6.6]);for(let I=0;I<4;I++)d.add(P.dark,Y(.08,1.7,.14),[D*(2.05+I*.87),1.85,-6.6]);d.add(P.dark,Y(2.7,.06,.12),[D*3.35,1.95,-6.6]),d.add(P.wood,Y(.2,3.4,.34),[D*1.98,1.7,-6.6]),d.add(P.brass,gt(.06),[D*1.86,1.2,-6.42])}d.add(P.wood,Y(4.2,.32,.34),[0,3.26,-6.6]),i.add(d.done());for(let D of[-1,1])h(new he(2.6,1.65),P.glass,[D*3.35,1.85,-6.62],null,0);let b=Ae(256,64,D=>{for(let I=0;I<8;I++)D.fillStyle=r.a[I%2],D.fillRect(I*32,0,32,64)});for(let D of[-1,1])h(new he(2.8,.95),Bt("#fff",.85,0,{map:b,side:Ve}),[D*3.3,2.72,-6.15],[-.95,0,0]),h(new he(2.8,.2),Bt("#fff",.85,0,{map:b,side:Ve}),[D*3.3,2.36,-5.76]);let z=Ae(1024,192,(D,I,G)=>{D.fillStyle="#7a1c14",D.fillRect(0,0,I,G),D.strokeStyle="#f3c04a",D.lineWidth=12,D.strokeRect(12,12,I-24,G-24),D.fillStyle="#ffd86a",D.font=l("",120),D.textAlign="center",D.textBaseline="middle",D.shadowColor="#2a0804",D.shadowOffsetY=6,D.fillText("\u062D\u0643\u0627\u0648\u064A \u0627\u0644\u0642\u0647\u0627\u0648\u064A",I/2,G/2+6)});h(Y(3.7,.74,.1),P.dark,[0,3.3,-6.36],[-.12,0,0]),h(new he(3.6,.66),Bt("#fff",.5,0,{map:z,emissive:"#fff",emissiveMap:z,emissiveIntensity:a?.8:.35}),[0,3.3,-6.3],[-.12,0,0],0)}let m=new ae,x=Bt("#5a5058",.9),g=Bt("#fff",.85,0,{map:Yl(Ae(128,128,b=>{b.fillStyle="#b79c80",b.fillRect(0,0,128,128),b.strokeStyle="#7d6752",b.lineWidth=4;for(let z=0;z<4;z++){b.beginPath(),b.moveTo(0,z*32),b.lineTo(128,z*32),b.stroke();for(let D=0;D<3;D++)b.beginPath(),b.moveTo(D*48+z%2*24,z*32),b.lineTo(D*48+z%2*24,z*32+32),b.stroke()}}),24,2)});h(new he(48,2.2),g,[0,0,-7.75],[-Math.PI/2,0,0],0),h(new he(48,4),x,[0,-.08,-10.8],[-Math.PI/2,0,0],0),h(new he(48,1.6),g,[0,.02,-13.4],[-Math.PI/2,0,0],0),m.add(P.cream,Y(48,.14,.16),[0,-.02,-8.85]).add(P.cream,Y(48,.14,.16),[0,-.02,-12.65]),(gi[e.g]||gi[0]).shop&&!e.open&&(e.shops||["\u0639\u0635\u064A\u0631 \u0627\u0644\u0628\u0631\u0643\u0629","\u0641\u0648\u0644 \u0648\u0637\u0639\u0645\u064A\u0629","\u0627\u0644\u0645\u0643\u0648\u062C\u064A"]).map((b,z)=>[b,["#d9852f","#b8342c","#2f6f9c"][z],[["#c9a070","#e8cf9a","#b98a60"],["#f4efe2","#cfe3ea","#f0dcc0"],["#d8ae74","#e3bf88","#c99a60"],["#d9cf9a","#c4b878","#e6d8a8"]][e.st||0][z]]).forEach(([b,z,D],I)=>{let G=(I-1)*5.2;m.add(Bt(D,.9),Y(5.1,3.7,.5),[G,1.85,-14.4]);for(let Q=0;Q<9;Q++)m.add(P.cream,Y(.3,.22,.56,.02),[G-2.2+Q*.55,3.8,-14.4]);m.add(P.dark,Y(3.6,2.5,.1),[G,1.25,-14.12]).add(Bt("#ffcf7a",.6,0,{emissive:"#ff9a3a",emissiveIntensity:a?1.5:.7}),Y(3.2,2.2,.06),[G,1.2,-14.06]);for(let Q=0;Q<4;Q++)m.add(P.wood,Y(3.2,.07,.3),[G,.4+Q*.5,-13.95]);for(let Q=0;Q<22;Q++)m.add([P.red,P.leaf2,P.brass,P.cream,P.pot][Q%5],gt(.13,8),[G-1.4+Q%11*.28,.55+(Q/11|0)*.5,-13.88]);let H=Ae(512,110,(Q,X,st)=>{Q.fillStyle=z,Q.fillRect(0,0,X,st),Q.strokeStyle="#fff0c8",Q.lineWidth=6,Q.strokeRect(7,7,X-14,st-14),Q.fillStyle="#fff6dc",Q.font=l("",70),Q.textAlign="center",Q.textBaseline="middle",Q.fillText(b,X/2,st/2+4)});h(new he(4.2,.9),Bt("#fff",.6,0,{map:H,emissive:"#fff",emissiveMap:H,emissiveIntensity:a?.75:.3}),[G,3,-13.9],[-.2,0,0],0)}),i.add(m.done());let _=Wl(i,e.dyn||i,e,e.open?1.45:1);e.open&&Xl(i,e);let y=Ae(512,512,(b,z)=>{b.fillStyle="#a85a26",b.fillRect(0,0,z,z);for(let D=0;D<120;D++){b.strokeStyle=`rgba(60,22,6,${jt()*.22})`,b.lineWidth=1+jt()*3;let I=jt()*z;b.beginPath(),b.moveTo(0,I),b.bezierCurveTo(170,I+jt()*16-8,340,I+jt()*16-8,z,I),b.stroke()}b.strokeStyle="#f0cf8a",b.lineWidth=10,b.strokeRect(44,44,z-88,z-88),b.strokeStyle="#3a160a",b.lineWidth=5,b.strokeRect(58,58,z-116,z-116),b.translate(z/2,z/2);for(let D=0;D<16;D++)b.rotate(Math.PI/8),b.fillStyle=D%2?"#f6e0ac":r.t,b.beginPath(),b.moveTo(0,-18),b.lineTo(17,-60),b.lineTo(0,D%2?-112:-86),b.lineTo(-17,-60),b.fill();b.fillStyle="#7a1c14",b.beginPath(),b.arc(0,0,22,0,7),b.fill()}),w=Bt("#fff",.28,0,{map:y}),M=new ae().add(P.dark,Y(1.16,.09,1.16,.03),[0,.83,0]).add(w,new he(1.1,1.1).rotateX(-Math.PI/2),[0,.877,0]).add(P.dark,_e([[.05,.8],[.06,.7],[.1,.55],[.055,.42],[.09,.25],[.07,.14]],16));for(let b=0;b<4;b++)M.add(P.dark,Ee([[0,.2,0],[.18,.16,0],[.34,.03,0]],.04,10,7),[0,0,0],[0,Math.PI/4+b*Math.PI/2,0]).add(P.brass,gt(.045,10),[Math.cos(Math.PI/4+b*Math.PI/2)*.35,.035,Math.sin(Math.PI/4+b*Math.PI/2)*.35]);i.add(M.inst(n.map(b=>[b[0],b[1],0])));let R=new ae().add(P.straw,Y(.5,.06,.48,.03),[0,.5,0]).add(P.wood,Y(.54,.05,.52,.02),[0,.465,0]);for(let b of[-.23,.23])R.add(P.wood,at(.026,.022,.48,8),[b,.24,.21]).add(P.wood,Ee([[b,0,-.24],[b,.5,-.22],[b,1.02,-.3]],.027,12,8)).add(P.brass,gt(.035,8),[b,1.05,-.303]).add(P.wood,at(.014,.014,.42,6),[b,.2,0],[Math.PI/2,0,0]);for(let b of[.68,.94])R.add(P.wood,Y(.46,.07,.03,.012),[0,b,b===.68?-.243:-.285]);for(let b=-1;b<2;b++)R.add(P.wood,at(.013,.013,.24,6),[b*.12,.81,-.264]);i.add(R.inst(n.flatMap(([b,z])=>Ex.map(([D,I,G])=>[b+D*qd,z+I*qd,G]))));let A=new ae,p=-2.85,v=5.6+s;A.add(P.green,Y(1.5,1,2.9,.04),[p,.5,v]).add(P.marble,Y(1.62,.1,3.06,.03),[p,1.05,v]);for(let b=0;b<3;b++)A.add(P.wood,Y(.04,.7,.8),[p+.76,.5,v-.95+b*.95]).add(P.brass,gt(.04,10),[p+.8,.66,v-.95+b*.95]);A.add(P.brass,Y(.05,.05,2.9),[p+.77,.95,v]),A.add(P.copper,_e([[.001,1.1],[.3,1.1],[.32,1.16],[.27,1.24],[.33,1.45],[.35,1.7],[.3,1.94],[.17,2.04],[.15,2.1],[.19,2.13],[.1,2.22],[.05,2.26],[.001,2.3]]),[p-.3,0,v-.8]).add(P.brass,gt(.06),[p-.3,2.33,v-.8]).add(P.brass,new Te(.345,.022,8,30).rotateX(Math.PI/2),[p-.3,1.45,v-.8]).add(P.brass,new Te(.31,.02,8,30).rotateX(Math.PI/2),[p-.3,1.93,v-.8]).add(P.brass,Ee([[.3,1.32,0],[.45,1.33,0],[.5,1.26,0]],.03,10,8),[p-.3,0,v-.8]).add(P.brass,Y(.03,.13,.03),[p+.13,1.42,v-.8]);for(let b of[-1,1])A.add(P.brass,Ee([[0,1.75,b*.33],[0,1.82,b*.46],[0,1.62,b*.46],[0,1.56,b*.34]],.022,14,8),[p-.3,0,v-.8]);A.add(P.copper,Y(.72,.12,.8,.03),[p-.05,1.16,v+.1]).add(P.straw,Y(.64,.03,.72),[p-.05,1.215,v+.1]),[[-.2,-.12],[.08,.12],[-.2,.28]].forEach(([b,z])=>{A.add(P.brass,_e([[.001,0],[.1,0],[.105,.05],[.065,.13],[.08,.19]],18),[p-.05+b,1.22,v+.1+z]).add(P.dark,at(.062,.062,.01),[p-.05+b,1.385,v+.1+z]).add(P.dark,at(.013,.017,.34,8),[p+.14+b,1.42,v+.1+z],[0,0,-1.2])}),A.add(P.red,Y(.72,.62,.74,.06),[p-.3,1.42,v+1]).add(P.steel,Y(.78,.06,.8,.02),[p-.3,1.75,v+1]).add(P.steel,Y(.5,.05,.7),[p+.16,1.13,v+1]).add(P.steel,Y(.2,.16,.66,.03),[p+.12,1.57,v+1]);for(let b of[-.17,.17])A.add(P.steel,at(.06,.05,.1),[p+.16,1.44,v+1+b]).add(P.dark,at(.02,.026,.22,10),[p+.32,1.42,v+1+b],[0,0,1.45]).add(P.cream,_e([[.001,0],[.035,0],[.055,.07]],14),[p+.16,1.16,v+1+b]);for(let b=0;b<6;b++)A.add(P.cream,_e([[.001,0],[.035,0],[.055,.08]],14),[p-.5+b%3*.17,1.78,v+.85+(b/3|0)*.2]);for(let b=0;b<6;b++)A.add(P.glass,at(.05,.042,.15,14),[p+.55+b%2*.15,1.18,v-.95+(b/2|0)*.17]).add(P.tea,at(.044,.038,.1,14),[p+.55+b%2*.15,1.16,v-.95+(b/2|0)*.17]);A.add(P.brass,at(.24,.22,.025,28),[p+.55,1.115,v+.35]);for(let b=0;b<3;b++)A.add([P.red,P.brass,P.leaf][b],at(.09,.09,.22),[p-.62,1.22,v-.1+b*.22-.1]).add(P.steel,at(.094,.094,.04),[p-.62,1.35,v-.1+b*.22-.1]);i.add(A.done());let L=new ae().add(P.dark,Y(1,.5,2.4),[3.75,.25,6.1+s]).add(P.wood,Y(1.08,.07,2.5),[3.75,.53,6.1+s]);for(let b=0;b<4;b++)Rx(L,3.72,.56,5.25+s+b*.55,[P.red,P.green,P.copper,P.steel][b],.9);L.add(P.iron,_e([[.12,0],[.1,.2],[.3,.4],[.36,.52],[.32,.52]],22),[2.3,0,5.2+s]),i.add(L.done());let E=h(gt(.29,14),P.fire,[2.3,.38,5.2+s],null,0);E.scale.y=.45;let F=new ae().add(P.red,Y(.8,2,.9,.05),[4.15,1,-5.75]).add(P.cream,Y(.62,1.4,.04),[4.15,1.05,-5.29]).add(P.steel,Y(.04,.5,.06),[3.88,1.1,-5.25]);for(let b=0;b<4;b++)for(let z=0;z<4;z++)F.add([P.pot,P.leaf2,P.red,P.brass][b],at(.05,.055,.24,8),[3.94+z*.14,.56+b*.33,-5.24]);for(let[b,z,D]of[[-4.2,-5.7,1.15],[-1.75,-7.2,.9],[1.75,-7.2,.9],...o.plant?[[-4.25,-2.3,.85],[4.25,-2.3,.85],[-4.25,.85,.85],[4.25,.85,.85]]:[]]){F.add(P.pot,_e([[.001,0],[.15*D,0],[.2*D,.28*D],[.25*D,.3*D],[.25*D,.36*D],[.2*D,.36*D],[.001,.32*D]],20),[b,0,z]);for(let I=0;I<13;I++){let G=new he(.17*D,.85*D,2,6).translate(0,.42*D,0),H=G.attributes.position,Q=.25+I%3*.28;for(let X=0;X<H.count;X++){let st=H.getY(X)/(.85*D),yt=Math.sin(Math.min(1,st*.9+.1)*Math.PI)*1.05;H.setXYZ(X,H.getX(X)*yt,st*.85*D*Math.cos(Q*st*1.3),Math.sin(Q*st*1.4)*.7*D-Math.abs(H.getX(X))*.4)}G.computeVertexNormals(),F.add(I%2?P.leaf:P.leaf2,G,[b,.3*D,z],[0,I*2.4,0])}}F.add(P.wood,Y(.14,.05,.9),[-4.5,1.85,2.4]).add(P.wood,Y(.26,.42,.7,.06),[-4.46,2.1,2.4]).add(P.brass,at(.12,.12,.03),[-4.32,2.1,2.24],[0,0,Math.PI/2]).add(P.cream,at(.03,.03,.04),[-4.31,2.02,2.58],[0,0,Math.PI/2]),i.add(F.done());for(let[b,z,D]of[[-1,-3.6,"#2f6f9c"],[-1,-.6,"#b8342c"],[1,-3.4,"#d9852f"],[1,-.4,"#1f6b57"],[1,2.6,"#7a4a9a"]]){h(Y(.07,.95,.78),P.brass,[b*4.56,2.15,z]);let I=Ae(200,250,(G,H,Q)=>{G.fillStyle="#f3e2be",G.fillRect(0,0,H,Q),G.fillStyle=D,G.fillRect(18,18,H-36,Q-36),G.fillStyle="#ffdf8a",G.beginPath(),G.arc(H*.68,78,26,0,7),G.fill(),G.fillStyle="rgba(40,18,10,.65)",G.beginPath(),G.moveTo(18,210),G.lineTo(80,110),G.lineTo(120,170),G.lineTo(145,135),G.lineTo(182,210),G.fill()});h(new he(.68,.85),Bt("#fff",.4,0,{map:I}),[b*4.52,2.15,z],[0,-b*Math.PI/2,0],0)}let V=Ae(128,128,b=>{let z=b.createRadialGradient(64,64,0,64,64,64);z.addColorStop(0,"rgba(255,226,150,.95)"),z.addColorStop(.25,"rgba(255,180,80,.38)"),z.addColorStop(1,"rgba(255,140,40,0)"),b.fillStyle=z,b.fillRect(0,0,128,128)}),O=(b,z,D,I,G=.8)=>{let H=new wi(new oi({map:V,blending:as,depthWrite:!1,opacity:G}));return H.position.set(b,z,D),H.scale.setScalar(I),i.add(H),H},W=new ae,q=[];for(let b=0;b<=16;b++){let z=b/16,D=-4.5+z*9,I=3.25-Math.sin(z*2%1*Math.PI)*.42;q.push([D,I,-5.6]),b%1===0&&b&&b<16&&(W.add(P.bulb,gt(.055,10),[D,I-.08,-5.6]),O(D,I-.08,-5.55,.5,.55))}W.add(P.iron,Ee(q,.012,60,5));for(let b of[-1,1]){let z=b*3.35,D=2,I=-6.2;W.add(P.brass,new Pe(.2,.16,6),[z,D+.3,I]).add(P.brass,at(.13,.1,.05,6),[z,D-.2,I]).add(P.bulb,at(.13,.1,.34,6),[z,D,I]),O(z,D,I+.2,1.7)}let $=W.done({cast:!1});return i.add($),O(2.3,.55,5.2+s,1.3,.5),Wd(i,e,O,r.w),{glow:O,coal:E,glowT:V,mv:_}}function Rx(i,t,e,n,s,r=1){i.add(s,_e([[.001,0],[.13,0],[.16,.06],[.15,.14],[.06,.25],[.045,.3],[.07,.34],[.04,.38]].map(a=>a.map(o=>o*r)),20),[t,e,n]).add(P.brass,_e([[.03,.36],[.05,.44],[.025,.5],[.045,.6],[.022,.66],[.04,.76],[.11,.79],[.11,.8],[.02,.81]].map(a=>a.map(o=>o*r)),16),[t,e,n]).add(P.pot,_e([[.02,.81],[.05,.86],[.075,.93],[.05,.93]].map(a=>a.map(o=>o*r)),14),[t,e,n]).add(P.fire,gt(.045*r,8),[t,e+.945*r,n]).add(P.red,Ee([[.05,.3,0],[.2,.42,.05],[.24,.2,.12],[.12,.06,.22]].map(a=>a.map(o=>o*r)),.015*r,20,6),[t,e,n])}var Hi=(i,t,e,n,s=.34)=>i.add(P.iron,new Te(s,.07,8,22),[t,e,n]).add(P.steel,at(s*.55,s*.55,.08,16),[t,e,n],[Math.PI/2,0,0]),Zd={},we=(i,t=.35)=>Zd[i]||(Zd[i]=Bt(i,t));function Cx(i,t){let e=we("#8a7a70",.85),n=we("#5a4c46",.85),s=we("#e8ddd0",.9);i.add(e,gt(.42,16).scale(1.35,.82,.75),[t,1,0]).add(e,at(.16,.24,.6,12),[t-.62,1.35,0],[0,0,.7]).add(e,gt(.22,14).scale(1.5,.9,.8),[t-.98,1.6,0],[0,0,.5]).add(s,gt(.13,12).scale(1.2,.9,.9),[t-1.22,1.45,0]);for(let r of[-1,1]){i.add(e,gt(.1,10).scale(.5,2.2,.6),[t-.82,1.95,r*.12],[r*.25,0,-.1]).add(n,gt(.035,8),[t-1.08,1.68,r*.15]);for(let a of[-.36,.36])i.add(e,at(.09,.07,.75,10),[t+a,.42,r*.2]).add(n,at(.08,.09,.1,10),[t+a,.05,r*.2])}i.add(n,Ee([[t+.55,1.15,0],[t+.72,1,0],[t+.74,.7,0]],.03,8,6)).add(P.red,Y(.5,.05,.62),[t,1.34,0])}var Jd={roba(i,t){i.add(P.steel,Y(.5,.8,.5),[t-.5,1.4,0]).add(P.wood,Y(.5,.4,.5),[t+.1,1.2,.1]).add(we("#4a86b8"),Y(.45,.5,.45),[t+.55,1.25,-.05]).add(P.iron,Y(.4,.3,.06),[t+.1,1.58,.05]).add(P.copper,gt(.2),[t+.55,1.6,.05])},karo(i,t){for(let e=0;e<3;e++)i.add(P.wood,Y(.5,.28,.8),[t-.55+e*.55,1.12,0]);for(let e=0;e<30;e++)i.add(we(["#ff9a2e","#e03a2e","#5ab04a"][e/10|0],.5),gt(.1,8),[t-.72+(e/10|0)*.55+e%4*.12,1.32+e%3*.05,-.28+e%5*.14])},veg(i,t){for(let e=0;e<26;e++)i.add(we(["#d8402e","#4a9a3c","#7a3a8a","#f3c04a","#8ac04a"][e%5],.5),gt(.13,8),[t-.7+e%7*.23,1.12+(e/14|0)*.16,-.3+e%4*.2])},lift(i,t){for(let e=0;e<6;e++)i.add(P.glass,at(.17,.17,.5),[t-.65+e%3*.5,1.22,-.2+(e/3|0)*.4]).add(we(["#e0487a","#f3a02e","#8ac04a"][e%3]),at(.15,.15,.4),[t-.65+e%3*.5,1.2,-.2+(e/3|0)*.4]).add(P.red,at(.18,.18,.05),[t-.65+e%3*.5,1.5,-.2+(e/3|0)*.4])}};function Kh(i){let t=new ke,e=new ae,n=(s,r,a,o,l=0,c)=>{let h=new Ci(s);h.position.set(r,a,o),h.rotation.y=l,h.pose=c?"stand":"sit",h.act=c||"",h.scale.multiplyScalar(.85),t.add(h),(t.crew=t.crew||[]).push(h)};if(Jd[i]){Cx(e,-1.7);let s={roba:"#2f7fb0",karo:"#2f8a4a",veg:"#d9452e",lift:"#c9427a"}[i];e.add(we(s),Y(2,.14,1),[.35,.92,0]).add(P.wood,Y(2,.3,.06),[.35,1.05,.5]).add(P.wood,Y(2,.3,.06),[.35,1.05,-.5]).add(P.brass,Y(2.02,.05,.08),[.35,1.2,.5]);for(let r of[-1,1])Hi(e,.5,.42,r*.56,.42),e.add(P.wood,at(.03,.03,1.9,8),[-1.4,.95,r*.32],[0,0,Math.PI/2]);Jd[i](e,.5),n(i,-.5,.72,0,-Math.PI/2)}else if(i==="tuk"){let s=we("#f2b22c"),r=we("#22242e");e.add(s,Y(1.7,.6,1.1,.12),[.1,.65,0]).add(r,Y(1.75,.1,1.14,.04),[.1,1.78,0]).add(s,Y(.5,.9,1,.12),[-.75,.8,0]).add(r,Y(.06,.8,1),[.9,1.3,0]).add(P.glass,Y(.05,.6,.9),[-.72,1.45,0]).add(P.bulb,gt(.1,10),[-1.02,.8,0]);for(let a of[-1,1])e.add(r,at(.03,.03,.8,6),[-.6,1.35,a*.5]).add(r,at(.03,.03,.8,6),[.85,1.35,a*.5]),Hi(e,.6,.28,a*.5,.27);Hi(e,-.75,.28,0,.27),n("n6",-.1,.5,0,-Math.PI/2)}else if(i==="bus"){let s=we("#f6f1e4"),r=we("#1f6fa8"),a=we("#27404e",.1);e.add(s,Y(3.6,1.5,1.4,.16),[0,1.2,0]).add(r,Y(3.64,.4,1.44,.1),[0,.75,0]).add(a,Y(3.1,.5,1.46,.04),[.1,1.52,0]).add(a,Y(.06,.55,1.2),[-1.8,1.5,0]).add(P.steel,Y(1.8,.05,1),[.3,2,0]).add(P.bulb,gt(.1,8),[-1.82,.75,.5]).add(P.wood,Y(.5,.4,.5),[.2,2.2,0]).add(P.red,Y(.6,.3,.5),[.8,2.15,.1]);for(let o of[-1.1,1.15])for(let l of[-1,1])Hi(e,o,.36,l*.66,.34);for(let o=-1;o<3;o++)e.add(s,Y(.09,.5,1.48),[o*.75-.2,1.52,0])}else if(i==="bread"){e.add(P.red,Ee([[-.6,.4,0],[-.3,.85,0],[.2,.8,0],[.6,.4,0]],.035,16,6)).add(P.red,Ee([[-.3,.85,0],[.05,.4,0],[.6,.4,0]],.03,12,6)).add(P.iron,Y(.3,.06,.16),[.22,.92,0]).add(P.steel,Ee([[-.35,.85,0],[-.3,1.15,0],[-.18,1.18,.22]],.025,8,6)),Hi(e,-.6,.36,0,.36),Hi(e,.6,.36,0,.36),e.add(P.wood,Y(1.5,.06,.9),[.1,2.55,0]);for(let s=0;s<24;s++)e.add(P.straw,gt(.13,10).scale(1,.4,1),[-.5+s%6*.24,2.63+(s/24|0)*.1,-.3+(s/6|0)*.2]);n("x5",.2,.5,0,-Math.PI/2)}else{let s={gas:"#e06a2a",lamp:"#3f9ac0",oil:"#6a8a4a"}[i]||"#3f9ac0",r=we(s),a=we("#27404e",.1);e.add(r,Y(1,1.2,1.25,.16),[-1.25,1.05,0]).add(a,Y(.05,.5,1.05),[-1.76,1.35,0]).add(a,Y(.6,.42,1.28,.03),[-1.25,1.38,0]).add(r,Y(2.2,.12,1.3),[.35,.72,0]).add(P.bulb,gt(.1,8),[-1.78,.75,.45]).add(P.bulb,gt(.1,8),[-1.78,.75,-.45]);for(let o of[-1,1])e.add(r,Y(2.2,.32,.06),[.35,.92,o*.62]),Hi(e,-1.2,.34,o*.58,.32),Hi(e,.75,.34,o*.58,.32);if(i==="gas")for(let o=0;o<8;o++)e.add(we(o%3?"#3f8fd0":"#e8b830",.3),_e([[.001,0],[.2,0],[.22,.12],[.22,.45],[.12,.6],[.08,.7],[.001,.7]],14),[-.4+o%4*.46,.78,-.3+(o/4|0)*.55]);if(i==="lamp"){e.add(P.iron,Y(2.1,1,.06),[.35,1.4,0]);for(let o=0;o<14;o++)e.add(P.bulb,gt(.09,8),[-.45+o%7*.27,1.2+(o/7|0)*.42,.1]).add(P.steel,at(.05,.05,.08,8),[-.45+o%7*.27,1.32+(o/7|0)*.42,.1])}if(i==="oil")for(let o=0;o<6;o++)e.add(we(o%2?"#3a6a9a":"#c9a83a",.4),at(.24,.24,.7),[-.35+o%3*.62,1.12,-.28+(o/3|0)*.55]);n(i==="lamp"?"seller":i,.95,.78,.25,0,"wave")}return t.add(e.done()),t}function Kd(){let i=new ke,t=we("#e8953a",.8),e=we("#fff4e2",.8),n=we("#9a5218",.8),s=new ae;s.add(t,gt(.2,16).scale(1.5,.95,.85),[0,.32,0]).add(e,gt(.14,12).scale(1.2,.8,.8),[.06,.26,0]).add(t,gt(.19,16),[.36,.5,0]).add(e,gt(.09,10),[.5,.44,0]).add(n,gt(.025,8),[.58,.47,0]);for(let a of[-1,1])s.add(t,new Pe(.07,.15,8),[.34,.7,a*.1],[a*.2,0,0]).add(Bt("#8ae04a",.1),gt(.035,8),[.51,.54,a*.08]).add(P.iron,gt(.016,6),[.54,.54,a*.085]);for(let a=0;a<4;a++)s.add(n,new Te(.175,.02,5,14),[-.2+a*.1,.34,0],[0,Math.PI/2,0]);i.add(s.done()),i.legs=[];for(let a of[-.18,.2])for(let o of[-1,1]){let l=new Jt(at(.045,.04,.28,8).translate(0,-.14,0),t);l.position.set(a,.28,o*.09),l.castShadow=!0,i.add(l),i.legs.push(l)}let r=new Jt(Ee([[0,0,0],[-.16,.1,0],[-.2,.32,0],[-.12,.45,0]],.035,14,7),t);return r.position.set(-.28,.38,0),i.add(r),i.tail=r,i.scale.setScalar(1.35),i}var $d={tea:["g","#a8380e"],coffee:["c","#2a120a"],lemon:["t","#f3e27a"],mint:["g","#8a4a10"],sahlab:["m","#fff4e2"],karkade:["t","#a01030"],cinn:["m","#b8743a"],sobia:["t","#fffaf0"],mango:["t","#ffb02e"],basbosa:["p","#e89a3a"],omali:["p","#f0c88a"],yansoon:["g","#d9b04a"],helba:["g","#d8c04a"],tamr:["t","#6b2a14"],asab:["t","#b8d06a"],gawafa:["t","#f6c0b0"],nescafe:["m","#8a5630"],farawla:["t","#f0486a"],capp:["m","#d9b088"],hotch:["m","#5a2c18"],rozlaban:["p","#fff8ee"],konafa:["p","#f09a2e"],greent:["g","#a8c05a"],kharoub:["t","#4a2012"],erksous:["t","#2f1a10"],mahwg:["c","#3a1a0c"],batikh:["t","#f04a4a"],portoqan:["t","#ff9a1e"],zabado:["t","#fdeef2"],moz:["t","#fff0b0"],roman:["t","#c01038"],mahal:["p","#fff4f0"],icecof:["t","#a8744a"],zalabia:["p","#e8a84a"],cocktail:["t","#ff6a4a"],fiteer:["p","#e8b45a"]};function Px(i=1.15){let t=new ae,e=n=>n.map(s=>s.map(r=>r*i));return t.add(we("#1f9a86",.08),_e(e([[.001,0],[.13,0],[.16,.06],[.15,.14],[.06,.25],[.045,.3],[.07,.34],[.04,.38]]),20)).add(P.brass,_e(e([[.03,.36],[.05,.44],[.025,.5],[.045,.6],[.022,.66],[.04,.76],[.11,.79],[.11,.8],[.02,.81]]),16)).add(P.pot,_e(e([[.02,.81],[.05,.86],[.075,.93],[.05,.93]]),14)).add(P.fire,gt(.05*i,8),[0,.945*i,0]).add(P.red,Ee(e([[.05,.3,0],[.2,.42,.05],[.24,.2,.12],[.12,.06,.22]]),.016*i,20,6)),t.done()}function Jl(i){if(i==="shisha"){let r=Px();return r.big=1,r}let[t,e]=$d[i]||$d.tea,n=new ae,s=we(e,.12);if(t==="g"&&n.add(P.steel,at(.13,.11,.018,22)).add(s,at(.066,.054,.15,16),[0,.088,0]).add(P.glass,at(.075,.06,.21,16),[0,.115,0]).add(P.brass,at(.006,.006,.2,5),[.03,.2,0],[0,0,-.35]),t==="c"&&n.add(P.cream,at(.14,.11,.022,22)).add(P.cream,_e([[.001,.01],[.045,.01],[.075,.1],[.07,.1]],18)).add(s,at(.066,.066,.006,16),[0,.09,0]).add(P.brass,new Te(.074,.006,5,20).rotateX(Math.PI/2),[0,.1,0]),t==="m"&&n.add(P.cream,_e([[.001,0],[.07,0],[.08,.05],[.08,.17],[.074,.17]],18)).add(s,at(.073,.073,.006,16),[0,.16,0]).add(P.cream,new Te(.045,.014,6,14),[.1,.09,0]),t==="t"&&n.add(s,at(.07,.05,.24,16),[0,.13,0]).add(P.glass,at(.08,.058,.3,16),[0,.15,0]).add(P.red,at(.01,.01,.34,6),[.03,.24,0],[0,0,-.2]).add(s,gt(.04,8),[-.06,.3,0]),t==="p"){n.add(P.cream,_e([[.001,0],[.1,0],[.17,.03],[.165,.035]],22)).add(s,gt(.12,14).scale(1,.5,1),[0,.05,0]);for(let r=0;r<4;r++)n.add(we("#7a4a20"),gt(.018,6),[Math.cos(r*1.6)*.05,.11,Math.sin(r*1.6)*.05])}return n.done()}var jd={drum(i){let t=new ae;t.add(P.red,at(.3,.3,.34,24),[0,0,0],[Math.PI/2,0,0]).add(P.cream,at(.29,.29,.36,24),[0,0,0],[Math.PI/2,0,0]).add(P.brass,new Te(.3,.025,7,26),[0,0,.17]).add(P.brass,new Te(.3,.025,7,26),[0,0,-.17]);let e=t.done();e.scale.setScalar(.82),i.hold("spine",e,[0,1.02,.36])},pipe(i){let t=new ae;t.add(P.wood,at(.022,.035,.6,10),[0,0,.3],[Math.PI/2-.25,0,0]).add(P.brass,_e([[.035,0],[.06,.1],[.12,.16]],16),[0,-.08,.58],[Math.PI/2-.25,0,0]);let e=t.done();e.scale.setScalar(.72),i.hold("head",e,[0,1.545,.17])},box(i){let t=new ae;t.add(P.iron,Y(.72,.36,.22,.05),[0,0,0]).add(P.steel,at(.13,.13,.02,22),[-.2,0,.115],[Math.PI/2,0,0]).add(P.steel,at(.13,.13,.02,22),[.2,0,.115],[Math.PI/2,0,0]).add(P.red,at(.07,.07,.03,18),[-.2,0,.118],[Math.PI/2,0,0]).add(P.red,at(.07,.07,.03,18),[.2,0,.118],[Math.PI/2,0,0]).add(P.brass,Y(.16,.1,.02),[0,.02,.115]).add(P.steel,Ee([[-.3,.18,0],[-.28,.28,0],[.28,.28,0],[.3,.18,0]],.02,16,6));let e=t.done();e.scale.setScalar(.85),e.rotation.y=.25,i.carry(e,"fR",.14,.02,0)},mic(i){let t=new ae;t.add(P.iron,at(.02,.028,.2,10)).add(P.steel,gt(.05,12),[0,.13,0]);let e=t.done();e.rotation.x=-.5,e.scale.setScalar(.85),i.carry(e,"fR",.06,0,.02)},candy(i){let t=new ae;t.add(P.wood,at(.03,.03,1.8,8),[0,.5,0]);for(let n=0;n<16;n++)t.add(we(["#ff9ac4","#9ad8ff","#fff4fa"][n%3],.9),gt(.15,10).scale(1,1.25,1),[Math.cos(n*2.4)*.22,.75+(n/5|0)*.24,Math.sin(n*2.4)*.22]);let e=t.done();e.scale.setScalar(.85),e.position.set(-.36,.62,.16),i.add(e)},erk(i){let t=new ae;t.add(P.brass,_e([[.001,0],[.2,0],[.27,.2],[.24,.42],[.1,.55],[.12,.65],[.001,.7]],22)).add(P.brass,Ee([[.2,.3,.1],[.36,.4,.16],[.4,.6,.2]],.028,10,7)).add(P.cream,at(.16,.2,.16,14),[0,.72,0]);let e=t.done();e.scale.setScalar(.72),i.hold("spine",e,[.1,.84,.27])},fol(i){let t=new ae;for(let n=0;n<3;n++)for(let s=0;s<9;s++)t.add(P.cream,gt(.035,7),[-.1+n*.1,-s*.065,0]);let e=t.done();e.scale.setScalar(.7),i.hold("fL",e,[.2,.78,.05])},bag(i){let t=new ae;t.add(P.wood,Y(.34,.3,.14,.04)).add(P.brass,Y(.08,.06,.02),[0,.03,.08]);let e=t.done();i.hold("fL",e,[.2,.6,0])},puppets(i){let t=new ke;for(let[e,n]of[[-1,"kid"],[1,"kid"]]){let s=new Ci(n);s.scale.setScalar(.27),s.act="dance",s.position.set(e*.24,.98,.4),t.add(s),(i.pups=i.pups||[]).push(s)}i.add(t)},duff(i){let t=new ae;t.add(P.wood,at(.23,.23,.07,28),[0,0,0],[Math.PI/2,0,0]).add(P.cream,at(.215,.215,.078,28),[0,0,0],[Math.PI/2,0,0]);for(let n=0;n<5;n++)t.add(P.brass,at(.026,.026,.09,10),[Math.cos(n*1.257)*.225,Math.sin(n*1.257)*.225,0],[Math.PI/2,0,0]);let e=t.done();e.scale.setScalar(.85),i.hold("spine",e,[.16,1.12,.33])},gor(i){let t=i.J,e=Math.abs(t.aL[0])+.1,n=t.aL[1],s=t.head[1]+.13,r=Math.abs(t.tL[0])+.045,a=we("#3a3431",.55),o=we("#0c0a0a",.25),l=we("#fff8ea",.3),c=we("#a85a14",.15),h=Oh.value>0,f={spine:[[0,1.24,-.01,.37,.33,.27],[0,.99,.03,.345,.3,.285],[.27,1.37,-.02,.18,.16,.175],[-.27,1.37,-.02,.18,.16,.175],[0,1.47,-.11,.23,.17,.16]],head:[[0,s+.03,-.03,.245,.26,.245],[0,s+.23,-.07,.16,.15,.2],[.17,s-.1,0,.1,.13,.13],[-.17,s-.1,0,.1,.13,.13]],aL:[[e,n-.15,0,.135,.21,.135]],fL:[[e,n-.43,0,.13,.2,.13]],tL:[[r,.74,0,.165,.25,.17]],sL:[[r,.33,0,.14,.24,.145]]};for(let g of["aL","fL","tL","sL"])f[g[0]+"R"]=f[g].map(_=>[-_[0],..._.slice(1)]);let d=11,u=()=>(d=d*16807%2147483647)/2147483647,m=new Nn({vertexColors:!0,roughness:1,envMapIntensity:.25,side:Ve}),x=(g,_,y,w)=>w==="head"?y>.1&&_<s+.15&&Math.abs(g)<.175:!1;for(let g in f){let _=new ae;for(let E of f[g])_.add(we("#0f0d0d",.95),gt(1,22).scale(E[3],E[4],E[5]),[E[0],E[1],E[2]]);let y=[],w=[],M=[],R=f[g].reduce((E,F)=>E+F[3]*F[4]+F[4]*F[5]+F[3]*F[5],0),A=Math.round(R*(h?34e3:3200));for(let E=0;E<A;E++){let F=f[g][Math.floor(u()*f[g].length)],V=u()*2-1,O=u()*6.283,W=Math.sqrt(1-V*V),q=[Math.cos(O)*W,V,Math.sin(O)*W],$=[F[0]+q[0]*F[3],F[1]+q[1]*F[4],F[2]+q[2]*F[5]];if(x(...$,g)||f[g].some(lt=>lt!==F&&(($[0]-lt[0])/lt[3])**2+(($[1]-lt[1])/lt[4])**2+(($[2]-lt[2])/lt[5])**2<.9))continue;let b=[q[0]/F[3],q[1]/F[4],q[2]/F[5]],z=Math.hypot(...b);b.forEach((lt,Ut)=>{b[Ut]=lt/z});let D=g==="head"&&$[1]>s+.2?.25:-1,I=(h?.075:.085)*(.6+.8*u()),G=[b[0]*.5+(u()-.5)*.5,b[1]*.5+D*.8,b[2]*.5+(u()-.5)*.5-(D>0?.5:0)],H=(h?.0034:.0135)*(.7+.6*u()),Q=[b[1]*G[2]-b[2]*G[1],b[2]*G[0]-b[0]*G[2],b[0]*G[1]-b[1]*G[0]],X=Math.hypot(...Q)||1;Q=Q.map(lt=>lt/X);let st=$.map((lt,Ut)=>lt+b[Ut]*I*.42+G[Ut]*I*.3),yt=$.map((lt,Ut)=>lt+b[Ut]*I*.5+G[Ut]*I*.95),Lt=.008+.016*u(),_t=[$.map((lt,Ut)=>lt-Q[Ut]*H),$.map((lt,Ut)=>lt+Q[Ut]*H),st.map((lt,Ut)=>lt-Q[Ut]*H*.8),st.map((lt,Ut)=>lt+Q[Ut]*H*.8),yt];for(let[lt,Ut,kt]of[[0,1,2],[1,3,2],[2,3,4]])for(let Vt of[lt,Ut,kt]){y.push(..._t[Vt]);let ie=Vt===0||Vt===2?-.45:Vt<4?.45:0,tt=b.map((At,ot)=>At+Q[ot]*ie),mt=Math.hypot(...tt);w.push(tt[0]/mt,tt[1]/mt,tt[2]/mt);let dt=Vt<2?.4:Vt<4?1:1.9;M.push(Lt*dt,Lt*dt*.95,Lt*dt*1.02)}}let p=new Le;p.setAttribute("position",new ee(y,3)),p.setAttribute("normal",new ee(w,3)),p.setAttribute("color",new ee(M,3));let v=new Jt(p,m);if(v.castShadow=h,g==="head"){_.add(a,gt(.165,26).scale(1.05,.72,.7),[0,s+.055,.135]).add(a,gt(.142,26).scale(1.2,.82,.98),[0,s-.1,.185]).add(a,Ee([[-.165,s+.1,.165],[-.08,s+.14,.255],[0,s+.115,.27],[.08,s+.14,.255],[.165,s+.1,.165]],.04,26,10)).add(a,gt(.062,18).scale(1.25,.72,.8),[0,s-.035,.3]);for(let E of[-1,1])_.add(l,gt(.029,16),[E*.066,s+.065,.236]).add(c,gt(.0215,14),[E*.064,s+.064,.249]).add(o,gt(.0125,12),[E*.063,s+.064,.262]).add(o,gt(.017,12).scale(1.2,.85,.6),[E*.031,s-.042,.346]).add(a,gt(.06,14).scale(.5,1,.8),[E*.25,s+.04,0]);_.add(o,gt(.085,18).scale(1.05,.4,.4),[0,s-.15,.292]);for(let E=-2;E<3;E++)_.add(l,Y(.026,E%2||!E?.024:.036,.014,.005),[E*.03,s-.137,.326-Math.abs(E)*.009])}if(g[0]==="f"){let E=g==="fL"?1:-1;_.add(a,gt(.09,18).scale(.85,1.15,1),[E*e,n-.66,.01]);for(let F=0;F<4;F++)_.add(a,gt(.03,10).scale(.95,1.8,.95),[E*(e-.01),n-.75,-.052+F*.037])}if(g[0]==="s"&&g.length===2){let E=g==="sL"?1:-1;_.add(a,gt(.12,18).scale(1.02,.55,1.65),[E*r,.062,.07])}let L=_.done();i.hold(g,L,[0,0,0]),i.hold(g,v,[0,0,0])}},slip(i){let t=new ae;t.add(we("#3f8fd0",.5),Y(.12,.03,.32,.014)).add(P.red,Ee([[-.05,.02,-.02],[0,.07,.04],[.05,.02,-.02]],.014,10,5)),i.hold("fR",t.done(),[-.2,.74,.06])}},jh={drum:"drum",miz:"pipe",dj:"box",candy:"candy",erk:"erk",fol:"fol",sup:"bag",gam:"bag",ara:"puppets",nub:"duff",nub2:"duff",gor:"gor"},Qh={nub:"drum",nub2:"drum",gor:"dance",shaby:"sing",groom:"dance",bride:"dance",drum:"drum",miz:"pipe",dj:"box",guest:"sing",ara:"show",star:"wave"};var zn=[-1.2,1.35,-1.5,1.5,-1.35,1.3,-1.2,1.55,-1.6,1.25,-1.2,.4],Kl=2.75,ps=i=>-i*Kl,Ix=["#d8402e","#1f8a80","#f0a32e","#2f7fb4","#c9427a","#5a9a3c"],$l=class{constructor(t,e){$h(t),this.O=t,this.X=e;let n=this.s=new Zn,s=0,r=t.g,a=Zl[t.st||0],o=gi[r]||gi[0],l=o.g==="sea"||o.g==="nile",c=l,h=t.map;n.background=new Zt("#8fd0e6"),n.fog=new Qi("#cfe6e0",20,44),n.environment=e.env,n.environmentIntensity=.4;let f=this.sun=new hi("#ffe0a8",2.7);f.castShadow=!0,f.shadow.mapSize.set(e.q?4096:2048,2048),f.position.set(-6,14,-10),f.target.position.set(0,0,-15),Object.assign(f.shadow.camera,{left:-22,right:22,top:9,bottom:-9,near:1,far:40}),f.shadow.camera.up.set(1,0,0),f.shadow.normalBias=.03,f.shadow.radius=4,n.add(f,f.target,new zi("#fff2d8","#7a6a48",.95)),this.cam=new je(44,1,.5,80),this.len=11*Kl,this.z=t.at??0;let d={d:["#7fb356","#6aa348"],s:["#e6c084","#d9ae6c"],c:["#ecd3a0","#e0c188"],n:["#a8b45e","#94a24e"]}[h]||["#c9b07a","#b89c66"],u=new ae,m=11+r*7,x=()=>(m=m*16807%2147483647)/2147483647,g=Ae(1024,1024,(I,G)=>{I.fillStyle=d[0],I.fillRect(0,0,G,G);for(let H=0;H<260;H++)I.fillStyle=H%3?d[1]:"rgba(255,246,206,.16)",I.globalAlpha=.3+x()*.4,I.beginPath(),I.ellipse(x()*G,x()*G,14+x()*60,8+x()*28,x()*3,0,7),I.fill();I.globalAlpha=1;for(let H=0;H<700;H++)I.fillStyle=h==="d"?["#4f8a34","#9ad06a","#f3cf5a"][H%3]:["#b98a4c","#f6e2b4"][H%2],I.fillRect(x()*G,x()*G,3,7)});g.wrapS=g.wrapT=xn,g.repeat.set(2,4);let _=new Jt(new he(26,60),Bt("#fff",.95,0,{map:g}));if(_.rotation.x=-Math.PI/2,_.position.set(0,-.02,-14),_.receiveShadow=!0,n.add(_),this.side=r%2?1:-1,c){let I=Hl([(o.ts||["#3a8fa8"])[0],(o.ts||["#3a8fa8"])[0]]);I.wrapS=I.wrapT=xn,I.repeat.set(1,1),this.wt=I;let G=new li,H=this.side,Q=[];for(let lt=0;lt<=30;lt++){let Ut=8-lt*1.6;Q.push([H*(4.3+Math.sin(lt*.7)*.16),Ut])}G.moveTo(H*18,-8),Q.forEach(([lt,Ut])=>G.lineTo(lt,-Ut)),G.lineTo(H*18,40);let X=new ia(G);X.rotateX(-Math.PI/2);let st=X.attributes.uv,yt=X.attributes.position;for(let lt=0;lt<st.count;lt++)st.setXY(lt,yt.getX(lt)*.12,yt.getZ(lt)*.02);let Lt=new Jt(X,Bt("#fff",.12,.05,{map:I}));Lt.position.y=.012,n.add(Lt);let _t=new Jt(new ci(new Dn(Q.map(([lt,Ut])=>new U(lt,.02,Ut))),90,.1,5),Bt("#ffffff",.8));_t.scale.y=.3,n.add(_t),this.boats=[0,1,2,3].map(lt=>{let Ut=lt%2?qh(["#e0562e","#2f7fb4","#f0b43c"][lt%3],.8):Xh(.72);return Ut.position.set(this.side*(5.6+lt%2*.5),0,-2.4-lt*7.6),n.add(Ut),Ut})}let y=[[zn[0]-.4,3.4],...zn.map((I,G)=>[I,ps(G)]),[0,ps(11)-3]],w=new Dn(y.map(([I,G])=>new U(I,0,G)),!1,"centripetal"),M=200,R=(I,G,H,Q,X)=>{let st=[],yt=[],Lt=[];for(let Ut=0;Ut<=M;Ut++){let kt=H+(Q-H)*Ut/M,Vt=w.getPoint(kt),ie=w.getTangent(kt),tt=-ie.z,mt=ie.x,dt=Math.hypot(tt,mt);if(st.push(Vt.x+tt/dt*I,G,Vt.z+mt/dt*I,Vt.x-tt/dt*I,G,Vt.z-mt/dt*I),Lt.push(0,Ut*.4,1,Ut*.4),Ut<M){let At=Ut*2;yt.push(At,At+1,At+2,At+1,At+3,At+2)}}let _t=new Le;_t.setAttribute("position",new ee(st,3)),_t.setAttribute("uv",new ee(Lt,2)),_t.setIndex(yt),_t.computeVertexNormals();let lt=new Jt(_t,X);X.side=Ve,lt.receiveShadow=!0,n.add(lt)},A=(I,G)=>{let H=Ae(128,128,Q=>{Q.fillStyle=G,Q.fillRect(0,0,128,128);for(let X=0;X<4;X++)for(let st=0;st<4;st++)Q.fillStyle=I,Q.globalAlpha=.75+x()*.25,Q.beginPath(),Q.roundRect(st*32+X%2*16-14,X*32+3,27,26,8),Q.fill();Q.globalAlpha=1});return H.wrapS=H.wrapT=xn,H},p=Math.min(1,(t.open+1.02)/13);R(.72,.004,0,1,Bt("#8a6844",.95)),R(.6,.01,0,1,Bt("#cbb8a4",.9,0,{map:A("#b8a898","#97877a")})),R(.6,.016,0,p,Bt("#fff",.85,0,{map:A("#ffd892","#d99a4c")})),this.lit=[];for(let I=0;I<12;I++){let G=zn[I]>0,H=G?-2.75:2.75,Q=ps(I)-.35,X=I<t.open||t.done[I],st=I===t.open,yt=(ot,Ht)=>X||st?ot:"#"+new Zt(ot).lerp(new Zt("#a59a94"),Ht).getHexString(),Lt=yt(Ix[(I+r)%6],.5),_t=yt(["#f6dfb0","#fbeed2","#e9c794","#f3d6b8"][(I+r)%4],.32),lt=new ae,Ut=Bt(_t,.85),kt=Bt(Lt,.5),Vt=Bt(yt("#5b2f18",.3),.7),ie=1.5+I*7%3*.22;lt.add(Ut,Y(2.1,ie,1.5,.06),[0,ie/2,0]).add(Vt,Y(2.24,.12,1.64,.03),[0,ie+.03,0]).add(kt,Y(1.9,.1,1.3,.03),[0,ie+.13,0]).add(Vt,Y(1.5,.86,.06),[0,.5,.76]).add(Vt,Y(2.2,.1,1.62),[0,.05,.02]);for(let ot=0;ot<7;ot++)lt.add(ot%2?Bt("#fff6e0",.8):kt,Y(.29,.06,.62,.02),[-.87+ot*.29,1.12,1],[.42,0,0]);for(let ot=0;ot<12;ot++)lt.add(Bt(yt(["#d8402e","#f0b43c","#5ab04a","#2f7fb4"][ot%4],.5),.6),gt(.085,8),[-.55+ot%6*.22,.24+(ot/6|0)*.2,.98]);lt.add(P.wood,Y(1.4,.16,.3),[0,.1,.98]);let tt=lt.done();if(X){let ot=new Jt(new he(1.36,.72),new qe({color:"#ffd27a"}));ot.position.set(0,.54,.795),tt.add(ot);let Ht=new wi(new oi({map:t.glow||(t.glow=Ae(64,64,Dt=>{let se=Dt.createRadialGradient(32,32,0,32,32,32);se.addColorStop(0,"rgba(255,214,120,.8)"),se.addColorStop(1,"rgba(255,170,60,0)"),Dt.fillStyle=se,Dt.fillRect(0,0,64,64)})),blending:as,depthWrite:!1,opacity:.55}));Ht.scale.setScalar(2.3),Ht.position.set(0,.6,1.2),tt.add(Ht)}let mt=Ae(512,112,(ot,Ht,Dt)=>{ot.fillStyle=yt("#7a1c14",.4),ot.fillRect(0,0,Ht,Dt),ot.strokeStyle=yt("#f3c04a",.4),ot.lineWidth=9,ot.strokeRect(7,7,Ht-14,Dt-14),ot.fillStyle=yt("#ffe6a4",.2),ot.font=`68px ${e.FONT}`,ot.textAlign="center",ot.textBaseline="middle",ot.fillText(t.shops[I],Ht/2,Dt/2+3,Ht-50)}),dt=new Jt(new he(1.95,.43),new qe({map:mt}));dt.position.set(0,1.5,.98),dt.rotation.x=-.28,tt.add(dt),tt.position.set(H,0,Q),tt.rotation.y=G?.42:-.42,n.add(tt),this.lit.push(tt);let At=new ae().add(P.wood,at(.64,.7,.16,30),[0,.08,0]).add(X||st?P.brass:P.steel,new Te(.6,.06,8,34).rotateX(Math.PI/2),[0,.17,0]).add(Bt(X?"#1f9a72":st?"#e0452e":"#7f7a8c",.4),at(.56,.56,.05,30),[0,.17,0]).done();At.position.set(zn[I],0,ps(I)),n.add(At),st&&(this.now=At)}let v=(I,G,H=1)=>{u.add(P.wood,Ee([[I,0,G],[I+.1*H,.9*H,G],[I+.04*H,1.8*H,G]],.09*H,10,7));for(let Q=0;Q<8;Q++){let X=Q*.785+I;u.add(Q%2?P.leaf:P.leaf2,new vn(1,8,5).scale(.55*H,.035*H,.13*H).translate(.5*H,0,0),[I+.04*H,1.84*H,G],[0,X,-.42])}u.add(P.pot,gt(.1*H,8),[I+.1*H,1.72*H,G+.1])},L=(I,G,H=1)=>{u.add(P.wood,at(.09*H,.12*H,.8*H,8),[I,.4*H,G]).add(P.leaf,gt(.55*H,12),[I,1.1*H,G]).add(P.leaf2,gt(.4*H,12),[I+.3*H,.95*H,G+.2]);for(let Q=0;Q<7;Q++)u.add(P.pot,gt(.065*H,6),[I+Math.cos(Q*2.4)*.5*H,1*H+Q%3*.16,G+Math.sin(Q*2.4)*.45*H])},E=(I,G,H)=>u.add(Bt("#e2b76c",.9,0,{flatShading:!0}),new Pe(1.5*H,1.9*H,4,6),[I,.95*H,G],[0,.5,0]),F=(I,G)=>u.add(P.iron,at(.03,.05,1.3,7),[I,.65,G]).add(P.bulb,gt(.1,9),[I,1.36,G]).add(P.iron,new Pe(.13,.1,8),[I,1.48,G]);for(let I=0;I<12;I+=2)F(zn[I]>0?zn[I]+1:zn[I]-1,ps(I)-1.3);let V=o.it.filter(I=>!["mount","dune","bridge","ship","crane"].includes(I[0])),O=o.it.filter(I=>["fort","light","bridge","ship","cliff"].includes(I[0])),W={pyr:.62,step:.6,mosque:.72,fort:.62,pylon:.6,light:.8,bridge:.5,ship:.62,cliff:.75,sphinx:.8,wheel:.75,pig:.75,tent:.75},q=[],$=(I,G,H,Q,X)=>{let st=W[I[0]]||.8;gr[I[0]](u,G,H,st,Q,...I.slice(5)),X||q.push([G,H,{palm:.5,tree:.7,umb:.5}[I[0]]||1.5*st])},b=[...new Map(V.map(I=>[I[0]+(I[5]||""),I])).values()],z=h==="d"||o.g==="farm";for(let I=0,G=0;I<22;I++){let H=I%2?1:-1,Q=1.6-I*1.55;if(c&&H===this.side){I%4===(this.side>0?1:0)&&$(b.find(st=>st[0]==="umb")?V.filter(st=>st[0]==="umb")[I%3]||b[0]:["palm"],H*4.05,Q,0);continue}if(I%4<2){let st=b[G++%b.length]||["palm"],yt=["palm","tree","umb","reeds","pots"].includes(st[0]);$(st,H*(yt?4.5:5.35),Q,H*-.5)}else z&&I%3?L(H*4.5,Q,.85):$(["palm"],H*4.5,Q,0)}c&&O.forEach((I,G)=>[0,1].forEach(H=>{let Q=-5.5-(G+H*O.length)*11;Q>-30&&$(I,this.side*(I[0]==="ship"||I[0]==="bridge"?8:6.9),Q,this.side*-.45,1)})),n.add(u.done()),Yh(n,q);let D=new ke;if(D.position.z=ps(11)+9.6,n.add(D),this.mv=Wl(D,D,{g:r},1.15),Xl(D,{g:r},-40,9),t.here){let I=this.zk=new Ci("waiter"),G=t.open;I.position.set(zn[G]+(zn[G]>0?1:-1),0,ps(G)+.25),I.rotation.y=zn[G]>0?-.35:.35,I.act="wave",I.scale.multiplyScalar(.82),n.add(I)}this.t=0,this.fit()}fit(){let t=this.cam;t.aspect=this.X.W/this.X.H,t.fov=Math.min(64,2*Math.atan(Math.tan(20.6*Math.PI/180)/t.aspect)*180/Math.PI),t.updateProjectionMatrix(),this.place()}place(){let t=this.cam,e=this.z,n=this.O.g!=null&&this.wt?this.side*.5:0;t.position.set(n,9.2,e+6.9),t.lookAt(n,0,e-2.1),t.updateMatrixWorld()}pr(t,e,n=0){let s=new U(t,n,e).project(this.cam);return[(s.x+1)/2*this.X.W,(1-s.y)/2*this.X.H,s.z]}ppu(t,e){return this.X.H/(2*Math.tan(this.cam.fov*Math.PI/360)*new U(t,0,e).distanceTo(this.cam.position))}frame(t,e){this.t+=t,this.z=e,this.place(),this.zk&&this.zk.step(t),Ea(this.mv,this.t),this.wt&&(this.wt.offset.y=this.t*.012,this.boats.forEach((n,s)=>{n.position.y=Math.sin(this.t*1.3+s)*.05,n.rotation.z=Math.sin(this.t+s)*.05,n.position.z=-2.4-s*7.6+Math.sin(this.t*.12+s*2)*2.4})),this.now&&this.now.scale.setScalar(1+Math.sin(this.t*4)*.035)}render(){let t=this.X.R;if(!(Math.abs(this.z-(this.rz??99))>.001)&&this.n++%3)return!1;this.rz=this.z,this.n=this.n||0,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,this.sd||(this.sd=1,t.shadowMap.needsUpdate=!0),t.toneMappingExposure=1.05,t.clear(),t.render(this.s,this.cam)}end(){this.zk&&this.zk.kill(),this.X.free(this.s),this.s.clear()}};var de,au,tn=null,Kn=1,kn=1,xr=1,yr=1;var Qd=0,jl=0,nu=60,iu=2,ip="Rakkas, sans-serif",Ca=new U;var _i=i=>(i-900)/100,tu=()=>de||(de=new Bl({antialias:!0,stencil:!0,powerPreference:"high-performance"}),de.toneMapping=ua,de.shadowMap.enabled=!0,de.shadowMap.type=qo,de.domElement.id="gl3",de.autoClear=!1,de.domElement.addEventListener("webglcontextlost",i=>i.preventDefault()),au=new ur(de).fromScene(new Gl,.04).texture,de),tp=0,eu=i=>{let t=yr===i&&tp;tp=1,yr=i,Fd([.55,.75,1][i]),iu=[1.6,2.4,3.2][i],t||(xr=Math.min(devicePixelRatio||1,iu),Ql=0),gs=0},ms=i=>i.traverse(t=>{if(t.isSkinnedMesh)return t.skeleton&&t.skeleton.dispose();if(t.geometry&&t.geometry.dispose(),t.material&&!t.material.keep){let e=t.material;e.map&&e.map.dispose(),e.dispose()}}),o2=i=>i.dz||0,Lx=new he(2,2),ep=new ss(-1,1,1,-1,0,1),np="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",su=class{constructor(){this.A=new Tn({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},e:{value:1}},vertexShader:np,fragmentShader:`varying vec2 u;uniform sampler2D t;uniform float e;
vec3 fit(vec3 v){vec3 a=v*(v+.0245786)-.000090537;vec3 b=v*(.983729*v+.4329510)+.238081;return a/b;}
void main(){vec3 c=texture2D(t,u).rgb*e/.6;const mat3 I=mat3(vec3(.59719,.07600,.02840),vec3(.35458,.90834,.13383),vec3(.04823,.01566,.83777));const mat3 O=mat3(vec3(1.60475,-.10208,-.00327),vec3(-.53108,1.10813,-.07276),vec3(-.07367,-.00605,1.07602));c=clamp(O*fit(I*c),0.,1.);gl_FragColor=vec4(mix(pow(c,vec3(.41666))*1.055-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308)))),1.);}`}),this.B=new Tn({depthFunc:Os,toneMapped:!1,uniforms:{t:{value:null},d:{value:null},k:{value:new Zt(1,1,1)}},vertexShader:np,fragmentShader:"varying vec2 u;uniform sampler2D t,d;uniform vec3 k;void main(){gl_FragColor=vec4(texture2D(t,u).rgb*k,1.);gl_FragDepth=texture2D(d,u).r;}"}),this.q=new Jt(Lx,this.B),this.q.frustumCulled=!1,this.s=new Zn,this.s.add(this.q)}shoot(t,e,n){let s=de.domElement.width,r=de.domElement.height;this.free();let a=new $n(s,r,En),o=new ln(s,r,{type:Rn,samples:4,depthTexture:a}),l=this.b=new ln(s,r,{depthBuffer:!1});this.a=o,de.shadowMap.enabled=!0,de.shadowMap.needsUpdate=!0,de.setRenderTarget(o),de.clear(),de.render(t,e),this.A.uniforms.t.value=o.texture,this.A.uniforms.e.value=n,this.q.material=this.A,de.setRenderTarget(l),de.render(this.s,ep),de.setRenderTarget(null),this.q.material=this.B,this.B.uniforms.t.value=l.texture,this.B.uniforms.d.value=a,o.texture.dispose()}show(){de.render(this.s,ep)}free(){this.a&&(this.a.depthTexture.dispose(),this.a.dispose(),this.b.dispose(),this.a=null)}},tc=class{constructor(t){this.O=t;let e=this.s=new Zn,n=this.d=new Zn,s=t.night,r=s?"#1a1438":"#8ec8dc";e.background=new Zt(r),e.fog=new Qi(s?"#3a2450":"#d8d8c8",40,95),e.environment=n.environment=au,e.environmentIntensity=n.environmentIntensity=s?.26:.36,this.still=new su,this.dz=t.dz||0;let a=this.sun=new hi(s?"#ffc890":"#ffdca4",s?1.75:2.6);a.position.set(-5,11,-3.5+this.dz),a.target.position.set(0,0,.3+this.dz*.5),a.castShadow=!0;let o=[1024,1536,2048][yr];a.shadow.mapSize.set(o,o),Object.assign(a.shadow.camera,{left:-8.5,right:8.5,top:9,bottom:-8.5-this.dz,near:1,far:28}),a.shadow.normalBias=.03,a.shadow.bias=-4e-4,a.shadow.radius=5,e.add(a,a.target),this.hemi=new zi(s?"#c8b4ff":"#ffe9cc",s?"#6a3428":"#6a3a2c",s?.62:.85),this.fill=new hi("#ffe6cc",s?.62:.72),this.fill.position.set(2,6,10);let l=this.p1=new Ti("#ff8a3a",s?16:9,7,1.8);l.position.set(2.3,1.2,5.2+this.dz);let c=this.p2=new Ti("#ffc070",s?34:12,11,1.6);c.position.set(0,2.8,-4.6),e.add(this.hemi,this.fill,l,c),this.sun2=new hi("#ffe4bc",s?1.9:2.3),this.sun2.position.set(-4,9,5),this.hemi2=new zi(s?"#e6d4ff":"#fff0dc",s?"#7a4434":"#80503c",s?.95:1.05);let h=this.a2=l.clone();if(this.rim=new hi(s?"#ff9a5a":"#ffd9a0",.9),this.rim.position.set(3,5,-8),n.add(this.sun2,this.hemi2,h,this.rim),kd([5,-11,3.8]),s&&yr){let x=this.p3=new Ti("#ffc27a",20,10,1.6);x.position.set(0,3.2,2),e.add(x)}t.dyn=n,this.C=Yd(e,ip,t),this.P=new Map,this.G=new Map,this.cups=new Map,this.cam=new je(60,1,.5,70),this.t=0,this.puff=[];let f=new oi({map:this.C.glowT,transparent:!0,opacity:.3,depthWrite:!1,color:"#ffffff"});for(let x=0;x<[10,18,30][yr];x++){let g=new wi(f.clone());g.visible=!1,n.add(g),this.puff.push({m:g,l:0})}this.boss=this.man("boss",-385,1355+this.dz*100,.9),this.boss.act="hip",this.coal=this.man("coal",300,1375+this.dz*100,-.95),this.coal.act="fan",this.z=this.man("waiter",-160,1430+this.dz*100,Math.PI),this.z.tray=1,this.zx=null;let d=this.tray=new ke,u=new Jt(at(.31,.28,.03,32),P.brass),m=new Jt(new Te(.31,.018,8,34).rotateX(Math.PI/2),P.brass);u.castShadow=!0,m.position.y=.015,d.add(u,m),d.scale.setScalar(.92),this.z.carry(d,"fR",.07,-.02,.03),this.tk="",t.staff&&t.staff.forEach((x,g)=>{x==="dahab"&&(this.cash=this.man(x,-120,1180+this.dz*100,0),this.cash.position.set(-1.55,0,6.8+this.dz),this.cash.rotation.y=-1.2,this.cash.act="talk"),x==="awatef"&&(this.coal2=this.man("x5",370,1290+this.dz*100,-1))}),this.tv=[],(t.tv||[]).forEach((x,g)=>{let _=new es(x);_.colorSpace=Ge;let y=[3.3,-3.3,0][g],w=[3.35,3.35,4.1][g],M=new ae().add(P.iron,Y(2,1.2,.1,.04),[0,0,0]).done(),R=new Jt(new he(1.86,1.05),new qe({map:_,toneMapped:!1}));R.position.z=.06,M.add(R),M.position.set(y,w,-6.2),M.rotation.x=-.16,n.add(M),this.tv.push(_)}),this.fit()}man(t,e,n,s=0){let r=new Ci(Ta[t]?t:"n1");return r.who=t,r.position.set(e/100,0,_i(n)),r.rotation.y=s,r.X=e,r.Y=n,jh[t]&&jd[jh[t]](r),this.d.add(r),r}fit(){this.ok=0;let t=this.cam,e=33.4+this.dz*1.2;t.aspect=Kn/kn,t.fov=Math.min(74,2*Math.atan(Math.tan(e/2*Math.PI/180)/t.aspect)*180/Math.PI);let n=this.dz*.75;this.cy=11.6+this.dz*.5,this.cz=12.6+n,t.position.set(0,this.cy,this.cz),this.look=-.2+n+(this.O.lift??-1.45),t.lookAt(0,0,this.look),t.updateProjectionMatrix(),t.updateMatrixWorld()}pr(t,e,n=0){return Ca.set(t/100,n,_i(e)).project(this.cam),[(Ca.x+1)/2*Kn,(1-Ca.y)/2*kn]}ppu(t,e){let n=Ca.set(t/100,1,_i(e)).distanceTo(this.cam.position);return kn/(2*Math.tan(this.cam.fov*Math.PI/360)*n)}unpr(t,e){let n=new ca;n.setFromCamera(new ct(t/Kn*2-1,1-e/kn*2),this.cam);let s=n.ray.origin,r=n.ray.direction,a=-s.y/r.y;return[(s.x+r.x*a)*100,(s.z+r.z*a)*100+900]}people(t,e){let n=this.P,s=new Map(t.map(a=>[a.key,a])),r=[];for(let[a,o]of n)s.has(a)||r.push([a,o]);for(let a of t){let o=n.get(a.key);if(!o){let u=r.findIndex(([,m])=>m.who===a.who&&Math.hypot(m.X-a.x,m.Y-a.y)<170);u>=0?(o=r[u][1],n.delete(r[u][0]),r.splice(u,1),o.fromX=1):o=this.man(a.who,a.x,a.y,a.ry??0),n.set(a.key,o)}let l=1-Math.exp(-e*(a.sit?9:14)),c=o.X,h=o.Y;o.X+=(a.x-o.X)*l,o.Y+=(a.y-o.Y)*l;let f=Math.hypot(o.X-c,o.Y-h)/100/Math.max(e,.001);o.position.set(o.X/100,a.spin?Math.abs(Math.sin(this.t*6))*.9:0,_i(o.Y)),o.sp+=((a.sit?0:f)-o.sp)*Math.min(1,e*12);let d=a.ry;if(f>.25&&!a.sit&&(d=Math.atan2(o.X-c,o.Y-h)),d!=null){let u=(d-o.rotation.y)%6.2832;u>Math.PI&&(u-=6.2832),u<-Math.PI&&(u+=6.2832),o.rotation.y+=u*(1-Math.exp(-e*10))}a.spin&&(o.rotation.y+=e*14),o.pose=a.sit?"sit":"stand",o.act=a.act||"",o.fig=a.fig||null,o.look=a.look||null,o.clap=a.clap,a.talk&&(o.talk=.2),a.paper&&!o.pp&&(o.pp=new Jt(new he(.62,.42),Bt("#f6efdc",.9,0,{side:Ve,map:Ae(128,90,u=>{u.fillStyle="#f6efdc",u.fillRect(0,0,128,90),u.fillStyle="#4a3a30",u.fillRect(8,8,112,12);for(let m=0;m<7;m++)u.fillRect(8,28+m*8,52,3),u.fillRect(68,28+m*8,52,3)})})),o.pp.position.set(0,1.1,.52),o.pp.rotation.x=-.5,o.add(o.pp)),o.pp&&(o.pp.visible=!!a.paper),o.step(e),o.pups&&o.pups.forEach(u=>u.step(e))}r.forEach(([a,o])=>{n.delete(a),this.d.remove(o),o.kill()})}things(t,e){let n=this.G,s=new Set(t.map(r=>r.key));for(let[r,a]of n)s.has(r)||(this.d.remove(a),ms(a),n.delete(r));for(let r of t){let a=n.get(r.key);a||(a=r.make(),n.set(r.key,a),this.d.add(a),a.position.set(r.x/100,0,_i(r.y)));let o=1-Math.exp(-e*14),l=r.x/100;if(a.position.x+=(l-a.position.x)*o,a.position.z+=(_i(r.y)-a.position.z)*o,a.position.y=(r.h||0)+(r.go&&r.bob?Math.abs(Math.sin(this.t*9))*.035:0),a.rotation.y=r.ry||0,r.roll&&(a.rotation.z-=e*7),a.crew&&a.crew.forEach(c=>c.step(e)),a.legs){let c=r.go?Math.sin(this.t*13):0;a.legs.forEach((h,f)=>{h.rotation.z=c*(f%3?-.6:.6)}),a.tail.rotation.z=Math.sin(this.t*3)*.2}}}smoke(t,e,n,s){let r=this.puff.find(a=>a.l<=0);r&&(r.l=r.T=s?2.4:1.3,r.big=s,r.m.position.set(t/100,n,_i(e)),r.m.visible=!0)}frame(t,e,n){this.t+=t,Ea(this.C.mv,this.t);let s=this.t,r=[],a=n.chair;n.places=n.places||(()=>[2]),e.seats.forEach((p,v)=>{let L=p.c;if(!L||L.st==="walk")return;let E=[L.who,...L.mates],F=n.places(E.length),V=L.st==="drink",O=L.st==="want"||L.st==="ok"?L.p/L.full:1,W=this.z;E.forEach((b,z)=>{let D=F[z],[I,G]=a[D],H=E.length>1,Q=n.sing===L.id&&!z;r.push({key:`s${L.id}-${z}`,who:b,x:p.x+I*.97,y:p.y+G*.97,ry:[Math.PI/2,-Math.PI/2,0,Math.PI][D],sit:!Q,act:Q?"sing":V&&Math.floor(s/5+z+v)%3?"drink":O<.35&&!z?"call":L.st==="want"&&!z?"wait":"chat",clap:e.clap>0&&b!=="miser",look:L.st==="want"&&!z?W.position:null,talk:H&&L.st!=="want"&&Math.floor(s/2.3)%E.length===z&&Math.sin(s*2+v)>-.2||n.talk===b,paper:e.news===L.id&&!z&&!e.newsDone})});let q=V?L.id+L.items.join():"",$=this.cups.get(v);if(!$||$.k!==q){if($&&$.g&&(this.d.remove($.g),ms($.g)),$={k:q,g:null,hk:null},q){let b=$.g=new ke;L.items.forEach((z,D)=>{let I=F[D];if(I===void 0)return;let[G,H]=a[I],Q=Jl(z);if(Q.big){let X=G?G*.92:62,st=H?H*.7:(H||1)*58;Q.position.set(X/100,0,st/100),$.hk=[p.x+X,p.y+st]}else Q.position.set(G*.0036,.88,H*.0036);b.add(Q)}),b.position.set(p.x/100,0,_i(p.y)),this.d.add(b)}this.cups.set(v,$)}$.g&&Math.random()<t*($.hk?1.6:.7)&&($.hk?this.smoke(p.x+(Math.random()-.5)*60,p.y+10,1.5,1):this.smoke(p.x+(Math.random()-.5)*40,p.y,1.05))}),e.seats.forEach((p,v)=>{(!p.c||p.c.st==="walk")&&this.cups.get(v)&&this.cups.get(v).g&&(this.d.remove(this.cups.get(v).g),ms(this.cups.get(v).g),this.cups.delete(v))});let o=[];for(let p of n.actors||[]){if(p.hid)continue;if(p.img&&p.img[0]==="c"){o.push({key:"v"+p.id,x:p.x,y:p.y,go:p.go,bob:1,ry:p.dir>0?Math.PI:0,make:()=>Kh(p.img.slice(2).replace(/_1$/,""))});continue}let v=p.who||p.z||p.k;if(!v)continue;let L=p.hold&&p.done||p.z&&!p.go;r.push({key:p.seat?`s${p.c.id}-${p.nth}`:"a"+p.id,who:v,x:p.x,y:p.y,ry:p.st==="ask"||p.st==="talk"||L||p.tr&&!p.go?0:void 0,act:p.z?L||!p.go?Qh[v]||"dance":v==="drum"||v==="miz"||v==="dj"?Qh[v]:"":p.act||(p.st==="ask"||p.st==="talk"||p.tb?"talk":(p.fightR,"")),fig:p.fig,talk:p.st==="ask"||p.st==="talk"||p.tb||n.talk===v,spin:p.spin})}n.cat&&o.push({key:"cat",x:n.cat.x,y:n.cat.y,go:n.cat.go,ry:n.cat.dir>0?0:Math.PI,make:Kd}),n.ball&&o.push({key:"ball",x:n.ball.x,y:n.ball.y,h:n.ball.h,roll:1,make:()=>{let p=new ke,v=new Jt(new vn(.17,20,14),Bt("#fff",.5,0,{map:Ae(128,64,L=>{L.fillStyle="#fff",L.fillRect(0,0,128,64),L.fillStyle="#1c1f30";for(let E=0;E<10;E++)L.beginPath(),L.arc(E%5*28+12+(E/5|0)*14,16+(E/5|0)*32,7,0,7),L.fill()})}));return v.castShadow=!0,p.add(v),p}}),n.moto&&o.push({key:"moto",...n.moto,make:()=>Kh("bread")}),e.w2&&r.push({key:"w2",who:"samir",x:e.w2.x,y:e.w2.y,act:e.w2.h>0?"give":""}),this.people(r,t),this.things(o,t);let l=this.z,c=e.w;(this.zx===null||Math.hypot(c.x-l.X,c.y-l.Y)>500)&&(this.zx=1,l.X=c.x,l.Y=c.y);let h=1-Math.exp(-t*14),f=l.X,d=l.Y;l.X+=(c.x-l.X)*h,l.Y+=(c.y-l.Y)*h;let u=Math.hypot(l.X-f,l.Y-d)/100/Math.max(t,.001);l.sp+=(u-l.sp)*Math.min(1,t*12),l.position.set(l.X/100,0,_i(l.Y));let m=u>.3?Math.atan2(l.X-f,l.Y-d):e.face?Math.atan2(e.face[0]-l.X,e.face[1]-l.Y):null;if(m!==null){let p=(m-l.rotation.y)%6.2832;p>Math.PI&&(p-=6.2832),p<-Math.PI&&(p+=6.2832),l.rotation.y+=p*(1-Math.exp(-t*12))}l.act=e.hold>0&&e.face&&u<.5?"give":"",l.look=e.face&&u<.5?Ca.set(e.face[0]/100,1,_i(e.face[1])).clone():null,l.talk=n.talk==="waiter"?.2:l.talk,l.step(t);let x=e.tray.flatMap(p=>p.items).slice(0,6),g=x.join();if(g!==this.tk){for(this.tk=g;this.tray.children.length>2;){let p=this.tray.children[2];this.tray.remove(p),ms(p)}x.forEach((p,v)=>{let L=Jl(p),E=v/x.length*6.28;L.position.set(x.length>1?Math.cos(E)*.17:0,.02,x.length>1?Math.sin(E)*.17:0),L.big?L.scale.setScalar(.55):L.scale.setScalar(.9),this.tray.add(L)})}for(let[p,v]of[[this.boss,"boss"],[this.coal,"coal"],[this.cash,""],[this.coal2,""]])p&&(v&&(p.talk=n.talk===v?.2:p.talk),p.step(t));this.boss.act=n.talk==="boss"?"talk":e.fire.length?"fan":e.clap>0?"clap":"hip",this.coal2&&(this.coal2.act="fan"),e.fire.length&&Math.random()<t*2.4&&this.smoke(-315,1460+this.dz*100,1.5);for(let p of this.puff)if(p.l>0){p.l-=t;let v=1-p.l/p.T;p.m.position.y+=t*(p.big?.5:.36),p.m.position.x+=Math.sin(s*2+p.T)*t*.1,p.m.scale.setScalar((p.big?.3:.14)+v*(p.big?.95:.3)),p.m.material.opacity=(p.big?.34:.4)*Math.sin(Math.PI*Math.min(1,v*1.1+.06)),p.l<=0&&(p.m.visible=!1)}let _=n.dark,y=1-Math.exp(-t*6),w=this.O.night,M=this.still.B.uniforms.k.value,R=[1,1,1];_?R=[.2,.17,.3]:n.party&&(R=[[1.12,.86,.98],[.88,1,1.12],[1.12,1.04,.84]][Math.floor(s*2.6)%3]),M.r+=(R[0]-M.r)*y,M.g+=(R[1]-M.g)*y,M.b+=(R[2]-M.b)*y;let A=(p,v)=>{p.intensity+=(v-p.intensity)*y};A(this.sun2,_?.22:w?1.9:2.3),A(this.hemi2,_?.3:w?.95:1.05),A(this.rim,_?.1:.9),A(this.a2,(_?24:w?14:9)*(1+Math.sin(s*9)*.08)),this.d.environmentIntensity+=((_?.06:w?.26:.36)-this.d.environmentIntensity)*y,this.tv.length&&(Qd+=t)>.07&&(Qd=0,this.tv.forEach(p=>{p.needsUpdate=!0}))}render(){let t=this.O.night?1.08:1.02;this.ok||(this.ok=1,this.still.shoot(this.s,this.cam,t)),de.toneMappingExposure=t,de.shadowMap.enabled=!1,de.clear(),this.still.show(),de.render(this.d,this.cam)}end(){this.still.free(),this.d.traverse(t=>{t.kill&&t.m.skeleton.dispose()}),ms(this.s),ms(this.d),this.s.clear(),this.d.clear()}},ru=class extends tc{constructor(t){super({...t,open:1,tables:[[-2.5,-3.6],[2.5,-3.6],[-2.5,-.6],[2.5,-.6]],dz:0}),[this.boss,this.coal].forEach(n=>this.d.remove(n));let e=this.z;e.position.set(0,0,3.7),e.rotation.y=.12,e.act="smile",this.L=[["boss",-115,1235,.22,"hip"],["coal",118,1225,-.24,"wave"],["regular",-205,1150,.34,"talk"],["miser",208,1145,-.36,"show"],["dj",72,1095,-.1,"box"],["guest",-70,1095,.1,"sing"]].map(([n,s,r,a,o])=>{let l=this.man(n,s,r,a);return l.act=o,l}),this.sit=[["n1",-350,540,1.57],["n3",-150,540,-1.57],["n5",150,540,1.57],["n6",350,540,-1.57],["hurry",350,840,-1.57],["dither",150,840,1.57],["n2",-350,840,1.57]].map(([n,s,r,a])=>{let o=this.man(n,s,r,a);return o.pose="sit",o}),["tea","coffee","lemon"].forEach((n,s)=>{let r=Jl(n);r.position.set(Math.cos(s*2.1)*.16,.02,Math.sin(s*2.1)*.16),this.tray.add(r)}),this.half=1,this.fit()}fit(){this.ok=0;let t=this.cam;t.position.set(.15,2.55,11.6),t.lookAt(0,1.62,2.2),t.aspect=Kn/kn,t.fov=Math.min(60,2*Math.atan(Math.tan(15.5*Math.PI/180)/Math.min(t.aspect,.95))*180/Math.PI),t.updateProjectionMatrix()}frame(t){this.t+=t;let e=this.t;Ea(this.C.mv,e),this.z.step(t),this.L.forEach(n=>n.step(t)),this.sit.forEach((n,s)=>{n.act=Math.floor(e/4+s)%3?"chat":"drink",n.step(t)})}},gs=0,Ql=0;function Dx(){let i=performance.now();if((!gs||i-gs>6e3)&&(gs=i,jl=0),jl++,i-gs<1500)return;nu=jl*1e3/(i-gs),gs=i,jl=0;let t=Math.min(devicePixelRatio||1,iu),e=Math.min(t,t*.62),n=tn&&tn.half?22:40;nu<n&&xr>e+.02?++Ql>1&&(Ql=0,xr=Math.max(e,xr*.85),_r()):Ql=0}function _r(){if(!de)return;let i=de.domElement.parentElement;i&&(Kn=i.clientWidth||Kn,kn=i.clientHeight||kn,de.setPixelRatio(xr),de.setSize(Kn,kn),tn&&(tn.fit(),tn.rz=null))}var Wi={climb:3,ready:Bd(),get fps(){return nu},get dpr(){return xr},get cur(){return tn},ok:(()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}})(),cafe(i,t){return tu(),eu(t.q??1),Wi.stop(),i.prepend(de.domElement),Kn=i.clientWidth,kn=i.clientHeight,tn=new tc(t),Wi.climb=3,_r(),tn},home(i,t){return tu(),eu(t.q??1),Wi.stop(),i.prepend(de.domElement),Kn=i.clientWidth,kn=i.clientHeight,tn=new ru(t),Wi.climb=0,_r(),tn},MAP:{MP:zn,GAP:Kl},map(i,t){return tu(),eu(t.q??1),Wi.stop(),i.prepend(de.domElement),Kn=i.clientWidth,kn=i.clientHeight,tn=new $l(t,{env:au,q:yr,free:ms,FONT:ip,get W(){return Kn},get H(){return kn},R:de}),Wi.climb=3,_r(),tn},frame(i,...t){tn&&(tn.frame(i,...t),!Wi.skip&&(Dx(),tn.render()))},stop(){tn&&(tn.end(),tn=null,de.renderLists.dispose()),de&&de.domElement.parentElement&&de.domElement.remove()},size:_r};addEventListener("resize",_r);window.E3=Wi;})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
