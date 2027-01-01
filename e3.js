(()=>{var Iu=0,pf=1,Lu=2;var ro=1,$l=2,Qr=3,Ms=0,vn=1,Ee=2,js=0,ta=1,Si=2,mf=3,gf=4,Du=5;var Qs=100,Nu=101,Uu=102,Fu=103,Ou=104,Bu=200,ku=201,zu=202,Gu=203,_f=204,xf=205,Vu=206,Hu=207,Wu=208,Xu=209,qu=210,Yu=211,Zu=212,Ju=213,$u=214,yl=0,Lr=1,vl=2,Dr=3,bl=4,Ml=5,Sl=6,Tl=7,Kl=0,Ku=1,ju=2,Bi=0,yf=1,vf=2,bf=3,ao=4,Mf=5,Sf=6,Tf=7,Qh="attached",Qu="detached",wf=300,es=301,Ss=302,oo=303,lo=304,An=1e3,Pi=1001,wl=1002,nn=1003,jl=1004;var Af=1005;var Dn=1006,tp=1007;var tr=1008;var Vn=1009,Ef=1010,Rf=1011,ea=1012,Ql=1013,Qn=1014,Rn=1015,ti=1016,tc=1017,ec=1018,er=1020,Cf=35902,Pf=35899,If=1021,Lf=1022,oi=1023,Di=1026,ki=1027,nc=1028,ic=1029,Ts=1030,sc=1031;var rc=1033,co=33776,ho=33777,fo=33778,uo=33779,ac=35840,oc=35841,lc=35842,cc=35843,hc=36196,fc=37492,dc=37496,uc=37488,pc=37489,po=37490,mc=37491,gc=37808,_c=37809,xc=37810,yc=37811,vc=37812,bc=37813,Mc=37814,Sc=37815,Tc=37816,wc=37817,Ac=37818,Ec=37819,Rc=37820,Cc=37821,Pc=36492,Ic=36494,Lc=36495,Dc=36283,Nc=36284,mo=36285,Uc=36286;var La=2300,Al=2301,gl=2302,tf=2303,ef=2400,nf=2401,sf=2402;var ep=3200;var go=0,np=1,ns="",Qe="srgb",Da="srgb-linear",Na="linear",Ve="srgb";var _l=7680,Df=7681;var Nf=517;var ip=519,sp=512,rp=513,ap=514,Uf=515,op=516,lp=517,Ff=518,Of=519,Bf=35044;var kf="300 es",ii=2e3,Nr=2001;function pm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var mm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mm.Float16Array=Float16Array);function gm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cp(){let i=Ur("canvas");return i.style.display="block",i}var zd={},Fr=null;function Ua(...i){let t="THREE."+i.shift();Fr?Fr("log",t,...i):console.log(t,...i)}function hp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=hp(i);let t="THREE."+i.shift();if(Fr)Fr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=hp(i);let t="THREE."+i.shift();if(Fr)Fr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ii(...i){let t=i.join(" ");t in zd||(zd[t]=!0,ie(...i))}function fp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var dp={[yl]:yl,[vl]:Sl,[bl]:bl,[Dr]:Ml,[Lr]:Lr,[Sl]:vl,[Tl]:Tl,[Ml]:Dr},Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sh=Math.PI/180,Fa=180/Math.PI;function is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function _m(i,t){return(i%t+t)%t}function Th(i,t,e){return(1-e)*i+e*t}function Fc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function up(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function pp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||l!==p||c!==f||h!==m){let g=l*p+c*f+h*m+u*v;g<0&&(p=-p,f=-f,m=-m,v=-v,g=-g);let _=1-o;if(g<.9995){let M=Math.acos(g),A=Math.sin(M);_=Math.sin(_*M)/A,o=Math.sin(o*M)/A,l=l*_+p*o,c=c*_+f*o,h=h*_+m*o,u=u*_+v*o}else{l=l*_+p*o,c=c*_+f*o,h=h*_+m*o,u=u*_+v*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],p=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*p,t[e+1]=l*m+h*p+c*u-o*f,t[e+2]=c*m+h*f+o*p-l*u,t[e+3]=h*m-o*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),p=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*f*m,this._y=c*f*u-p*h*m,this._z=c*h*m+p*f*u,this._w=c*h*u-p*f*m;break;case"YXZ":this._x=p*h*u+c*f*m,this._y=c*f*u-p*h*m,this._z=c*h*m-p*f*u,this._w=c*h*u+p*f*m;break;case"ZXY":this._x=p*h*u-c*f*m,this._y=c*f*u+p*h*m,this._z=c*h*m+p*f*u,this._w=c*h*u-p*f*m;break;case"ZYX":this._x=p*h*u-c*f*m,this._y=c*f*u+p*h*m,this._z=c*h*m-p*f*u,this._w=c*h*u+p*f*m;break;case"YZX":this._x=p*h*u+c*f*m,this._y=c*f*u+p*h*m,this._z=c*h*m-p*f*u,this._w=c*h*u-p*f*m;break;case"XZY":this._x=p*h*u-c*f*m,this._y=c*f*u-p*h*m,this._z=c*h*m+p*f*u,this._w=c*h*u+p*f*m;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wh.copy(this).projectOnVector(t),this.sub(wh)}reflect(t){return this.sub(wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new O,Gd=new sn,pe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],m=n[8],v=s[0],g=s[3],_=s[6],M=s[1],A=s[4],b=s[7],I=s[2],w=s[5],x=s[8];return r[0]=a*v+o*M+l*I,r[3]=a*g+o*A+l*w,r[6]=a*_+o*b+l*x,r[1]=c*v+h*M+u*I,r[4]=c*g+h*A+u*w,r[7]=c*_+h*b+u*x,r[2]=p*v+f*M+m*I,r[5]=p*g+f*A+m*w,r[8]=p*_+f*b+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,f=c*r-a*l,m=e*u+n*p+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=p*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ah.makeScale(t,e)),this}rotate(t){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ah.makeRotation(-t)),this}translate(t,e){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ah=new pe,Vd=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hd=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xm(){let i={enabled:!0,workingColorSpace:Da,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ve&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ve&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?Na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Da]:{primaries:t,whitePoint:n,transfer:Na,toXYZ:Vd,fromXYZ:Hd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:Vd,fromXYZ:Hd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var Ae=xm();function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dr,El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{dr===void 0&&(dr=Ur("canvas")),dr.width=t.width,dr.height=t.height;let s=dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=dr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qi(e[n]/255)*255):e[n]=Qi(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ym=0,Or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Eh(s[a].image)):r.push(Eh(s[a]))}else r=Eh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var vm=0,Rh=new O,dn=class i extends Ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pi,s=Pi,r=Dn,a=tr,o=oi,l=Vn,c=i.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=is(),this.name="",this.source=new Or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case An:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case An:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=wf;dn.DEFAULT_ANISOTROPY=1;var Ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],m=l[9],v=l[2],g=l[6],_=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,b=(f+1)/2,I=(_+1)/2,w=(h+p)/4,x=(u+v)/4,y=(m+g)/4;return A>b&&A>I?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=w/n,r=x/n):b>I?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=y/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=x/r,s=y/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-v)/M,this.z=(p-h)/M,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rl=class extends Ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Rl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Oa=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var te=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,p,f,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,p,f,m,v,g)}set(t,e,n,s,r,a,o,l,c,h,u,p,f,m,v,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=p,_[3]=f,_[7]=m,_[11]=v,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ur.setFromMatrixColumn(t,0).length(),r=1/ur.setFromMatrixColumn(t,1).length(),a=1/ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,f=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=p-v*c,e[9]=-o*l,e[2]=v-p*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,m=c*h,v=c*u;e[0]=p+v*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=v+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,m=c*h,v=c*u;e[0]=p-v*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=v-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=p*c+v,e[1]=l*u,e[5]=v*c+p,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-p*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=p-v*u}else if(t.order==="XZY"){let p=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+v,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bm,t,Mm)}lookAt(t,e,n){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),hs.crossVectors(n,qn),hs.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),hs.crossVectors(n,qn)),hs.normalize(),Fo.crossVectors(qn,hs),s[0]=hs.x,s[4]=Fo.x,s[8]=qn.x,s[1]=hs.y,s[5]=Fo.y,s[9]=qn.y,s[2]=hs.z,s[6]=Fo.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],m=n[2],v=n[6],g=n[10],_=n[14],M=n[3],A=n[7],b=n[11],I=n[15],w=s[0],x=s[4],y=s[8],D=s[12],R=s[1],U=s[5],z=s[9],G=s[13],q=s[2],J=s[6],Q=s[10],X=s[14],nt=s[3],Z=s[7],P=s[11],T=s[15];return r[0]=a*w+o*R+l*q+c*nt,r[4]=a*x+o*U+l*J+c*Z,r[8]=a*y+o*z+l*Q+c*P,r[12]=a*D+o*G+l*X+c*T,r[1]=h*w+u*R+p*q+f*nt,r[5]=h*x+u*U+p*J+f*Z,r[9]=h*y+u*z+p*Q+f*P,r[13]=h*D+u*G+p*X+f*T,r[2]=m*w+v*R+g*q+_*nt,r[6]=m*x+v*U+g*J+_*Z,r[10]=m*y+v*z+g*Q+_*P,r[14]=m*D+v*G+g*X+_*T,r[3]=M*w+A*R+b*q+I*nt,r[7]=M*x+A*U+b*J+I*Z,r[11]=M*y+A*z+b*Q+I*P,r[15]=M*D+A*G+b*X+I*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],m=t[3],v=t[7],g=t[11],_=t[15],M=l*f-c*p,A=o*f-c*u,b=o*p-l*u,I=a*f-c*h,w=a*p-l*h,x=a*u-o*h;return e*(v*M-g*A+_*b)-n*(m*M-g*I+_*w)+s*(m*A-v*I+_*x)-r*(m*b-v*w+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],m=t[12],v=t[13],g=t[14],_=t[15],M=e*o-n*a,A=e*l-s*a,b=e*c-r*a,I=n*l-s*o,w=n*c-r*o,x=s*c-r*l,y=h*v-u*m,D=h*g-p*m,R=h*_-f*m,U=u*g-p*v,z=u*_-f*v,G=p*_-f*g,q=M*G-A*z+b*U+I*R-w*D+x*y;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/q;return t[0]=(o*G-l*z+c*U)*J,t[1]=(s*z-n*G-r*U)*J,t[2]=(v*x-g*w+_*I)*J,t[3]=(p*w-u*x-f*I)*J,t[4]=(l*R-a*G-c*D)*J,t[5]=(e*G-s*R+r*D)*J,t[6]=(g*b-m*x-_*A)*J,t[7]=(h*x-p*b+f*A)*J,t[8]=(a*z-o*R+c*y)*J,t[9]=(n*R-e*z-r*y)*J,t[10]=(m*w-v*b+_*M)*J,t[11]=(u*b-h*w-f*M)*J,t[12]=(o*D-a*U-l*y)*J,t[13]=(e*U-n*D+s*y)*J,t[14]=(v*A-m*I-g*M)*J,t[15]=(h*I-u*A+p*M)*J,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,f=r*h,m=r*u,v=a*h,g=a*u,_=o*u,M=l*c,A=l*h,b=l*u,I=n.x,w=n.y,x=n.z;return s[0]=(1-(v+_))*I,s[1]=(f+b)*I,s[2]=(m-A)*I,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(p+_))*w,s[6]=(g+M)*w,s[7]=0,s[8]=(m+A)*x,s[9]=(g-M)*x,s[10]=(1-(p+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ur.set(s[0],s[1],s[2]).length(),o=ur.set(s[4],s[5],s[6]).length(),l=ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mi.copy(this);let c=1/a,h=1/o,u=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,e.setFromRotationMatrix(mi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ii,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===ii)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Nr)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ii,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===ii)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Nr)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ur=new O,mi=new te,bm=new O(0,0,0),Mm=new O(1,1,1),hs=new O,Fo=new O,qn=new O,Wd=new te,Xd=new sn,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sm=0,qd=new O,pr=new sn,Zi=new te,Oo=new O,xa=new O,Tm=new O,wm=new sn,Yd=new O(1,0,0),Zd=new O(0,1,0),Jd=new O(0,0,1),$d={type:"added"},Am={type:"removed"},mr={type:"childadded",child:null},Ch={type:"childremoved",child:null},Ph=!0,Ih=!0,un=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new yn,n=new sn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new pe}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Ph,this.matrixWorldAutoUpdate=Ih,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(Yd,t)}rotateY(t){return this.rotateOnAxis(Zd,t)}rotateZ(t){return this.rotateOnAxis(Jd,t)}translateOnAxis(t,e){return qd.copy(t).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yd,t)}translateY(t){return this.translateOnAxis(Zd,t)}translateZ(t){return this.translateOnAxis(Jd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oo.copy(t):Oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(xa,Oo,this.up):Zi.lookAt(Oo,xa,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Zi),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($d),mr.child=t,this.dispatchEvent(mr),mr.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Am),Ch.child=t,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($d),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,t,Tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,wm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih=t}};un.DEFAULT_UP=new O(0,1,0);var tn=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Em={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),_=this._getHandJoint(c,v);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&p>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Em)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Os={h:0,s:0,l:0};function Lh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=_m(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Lh(a,r,t+1/3),this.g=Lh(a,r,t),this.b=Lh(a,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=mp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Ae.workingToColorSpace(wn.copy(this),t),Math.round(ve(wn.r*255,0,255))*65536+Math.round(ve(wn.g*255,0,255))*256+Math.round(ve(wn.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(wn.copy(this),e);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=Qe){Ae.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,s=wn.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Os),gi.s===0&&(gi.h=Os.h),Os.s===0&&(Os.h=gi.h);let n=Th(gi.h,Os.h,e),s=Th(gi.s,Os.s,e),r=Th(gi.l,Os.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new re;re.NAMES=mp;var Vs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new re(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zn=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new O,Ji=new O,Dh=new O,$i=new O,gr=new O,_r=new O,Kd=new O,Nh=new O,Uh=new O,Fh=new O,Oh=new Ue,Bh=new Ue,kh=new Ue,zr=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_i.subVectors(s,e),Ji.subVectors(n,e),Dh.subVectors(t,e);let a=_i.dot(_i),o=_i.dot(Ji),l=_i.dot(Dh),c=Ji.dot(Ji),h=Ji.dot(Dh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-o*h)*p,m=(a*h-o*l)*p;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(a,$i.y),l.addScaledVector(o,$i.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Oh.setScalar(0),Bh.setScalar(0),kh.setScalar(0),Oh.fromBufferAttribute(t,e),Bh.fromBufferAttribute(t,n),kh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Oh,r.x),a.addScaledVector(Bh,r.y),a.addScaledVector(kh,r.z),a}static isFrontFacing(t,e,n,s){return _i.subVectors(n,e),Ji.subVectors(t,e),_i.cross(Ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),_i.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;gr.subVectors(s,n),_r.subVectors(r,n),Nh.subVectors(t,n);let l=gr.dot(Nh),c=_r.dot(Nh);if(l<=0&&c<=0)return e.copy(n);Uh.subVectors(t,s);let h=gr.dot(Uh),u=_r.dot(Uh);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(gr,a);Fh.subVectors(t,r);let f=gr.dot(Fh),m=_r.dot(Fh);if(m>=0&&f<=m)return e.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(_r,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Kd.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Kd,o);let _=1/(g+v+p);return a=v*_,o=p*_,e.copy(n).addScaledVector(gr,a).addScaledVector(_r,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ya),ko.subVectors(this.max,ya),xr.subVectors(t.a,ya),yr.subVectors(t.b,ya),vr.subVectors(t.c,ya),!zh(Rm,xr,yr,vr,ko)))return!1;fs.subVectors(yr,xr),ds.subVectors(vr,yr),Bs.subVectors(xr,vr);let e=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-Bs.z,Bs.y,fs.z,0,-fs.x,ds.z,0,-ds.x,Bs.z,0,-Bs.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-Bs.y,Bs.x,0];return zh(e,xr,yr,vr,ko)?(zo.crossVectors(fs,ds),e=[zo.x,zo.y,zo.z],zh(e,xr,yr,vr,ko)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ki=[new O,new O,new O,new O,new O,new O,new O,new O],xi=new O,Bo=new vi,xr=new O,yr=new O,vr=new O,fs=new O,ds=new O,Bs=new O,ya=new O,ko=new O,zo=new O,ks=new O,Rm=[1,0,0,0,1,0,0,0,1];function zh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ks.fromArray(i,r);let o=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),c=e.dot(ks),h=n.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new O,Go=new dt,Cm=0,be=class extends Ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bf,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?Oc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):up(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pp(t,this.array)}};var Gr=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vr=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pm=new vi,va=new O,Gh=new O,Nn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;va.subVectors(t,this.center);let e=va.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(va,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(va.copy(t.center).add(Gh)),this.expandByPoint(va.copy(t.center).sub(Gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Im=0,ni=new te,Vh=new un,br=new O,Yn=new vi,ba=new vi,Ri=new O,Vo=new O,Ho=new O,ke=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pm(t)?Vr:Gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return Vh.lookAt(t),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vo.addVectors(this.boundingBox.min,Yn.min),Ho.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Vo),this.boundingBox.expandByPoint(Ho)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ba.setFromBufferAttribute(o),this.morphTargetsRelative?(Vo.addVectors(Yn.min,ba.min),Ho.addVectors(Yn.max,ba.max),Yn.expandByPoint(Vo),Yn.expandByPoint(Ho)):(Yn.expandByPoint(ba.min),Yn.expandByPoint(ba.max))}Yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ri.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ri));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ri.fromBufferAttribute(o,c),l&&(br.fromBufferAttribute(t,c),Ri.add(br)),s=Math.max(s,n.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new O,l[D]=new O;let h=new O,u=new O,p=new O,f=new dt,m=new dt,v=new dt,g=new O,_=new O;function M(D,R,U){c[D]=c[R]=c[U]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,R),p.fromBufferAttribute(n,U),f.fromBufferAttribute(r,D),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,U),u.sub(h),p.sub(h),m.sub(f),v.sub(f);let z=1/(m.x*v.y-v.x*m.y);isFinite(z)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(p,-m.y).multiplyScalar(z),_.copy(p).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(z),o[D].add(g),o[R].add(g),o[U].add(g),l[D].add(_),l[R].add(_),l[U].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let D=0,R=A.length;D<R;++D){let U=A[D],z=U.start,G=U.count;for(let q=z,J=Math.min(t.count,z+G);q<J;q+=3)M(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let b=new O,I=new O,w=new O,x=new O;function y(D){w.fromBufferAttribute(s,D),x.copy(w);let R=o[D];b.copy(R),b.sub(w.multiplyScalar(w.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),I.crossVectors(x,R);let z=I.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,z)}for(let D=0,R=n.count;D<R;++D)c[D]&&y(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let p=0,f=t.count;p<f;p+=3){let m=t.getX(p+0),v=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ri.fromBufferAttribute(t,e),Ri.normalize(),t.setXYZ(e,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),f=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let _=0;_<h;_++)p[m++]=c[f++]}return new be(p,h,u)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ba=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bf,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=is()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ln=new O,Hr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Oc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):up(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pp(t,this.data.array)}},Hh=new O,Lm=new O,Dm=new pe,yi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hh.subVectors(n,e).cross(Lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dm.getNormalMatrix(t),s=this.coplanarPoint(Hh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Nm=0,Ui=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=is(),this.name="",this.type="Material",this.blending=ta,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_f,this.blendDst=xf,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_l,this.stencilZFail=_l,this.stencilZPass=_l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},si=class extends Ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mr,Ma=new O,Sr=new O,Tr=new O,wr=new dt,Sa=new dt,gp=new te,Wo=new O,Ta=new O,Xo=new O,Qd=new dt,Wh=new dt,tu=new dt,bi=class extends un{constructor(t=new si){if(super(),this.isSprite=!0,this.type="Sprite",Mr===void 0){Mr=new ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ba(e,5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute("position",new Hr(n,3,0,!1)),Mr.setAttribute("uv",new Hr(n,2,3,!1))}this.geometry=Mr,this.material=t,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sr.setFromMatrixScale(this.matrixWorld),gp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sr.multiplyScalar(-Tr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;qo(Wo.set(-.5,-.5,0),Tr,a,Sr,s,r),qo(Ta.set(.5,-.5,0),Tr,a,Sr,s,r),qo(Xo.set(.5,.5,0),Tr,a,Sr,s,r),Qd.set(0,0),Wh.set(1,0),tu.set(1,1);let o=t.ray.intersectTriangle(Wo,Ta,Xo,!1,Ma);if(o===null&&(qo(Ta.set(-.5,.5,0),Tr,a,Sr,s,r),Wh.set(0,1),o=t.ray.intersectTriangle(Wo,Xo,Ta,!1,Ma),o===null))return;let l=t.ray.origin.distanceTo(Ma);l<t.near||l>t.far||e.push({distance:l,point:Ma.clone(),uv:zr.getInterpolation(Ma,Wo,Ta,Xo,Qd,Wh,tu,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function qo(i,t,e,n,s,r){wr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Sa.x=r*wr.x-s*wr.y,Sa.y=s*wr.x+r*wr.y):Sa.copy(wr),i.copy(t),i.x+=Sa.x,i.y+=Sa.y,i.applyMatrix4(gp)}var ji=new O,Xh=new O,Yo=new O,Zo=new O,Wr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xh.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),Zo.copy(this.origin).sub(Xh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yo),o=Zo.dot(this.direction),l=-Zo.dot(Yo),c=Zo.lengthSq(),h=Math.abs(1-a*a),u,p,f,m;if(h>0)if(u=a*l-o,p=a*o-l,m=r*h,u>=0)if(p>=-m)if(p<=m){let v=1/h;u*=v,p*=v,f=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-m?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=m?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xh).addScaledVector(Yo,p),f}intersectSphere(t,e){if(t.radius<0)return null;ji.subVectors(t.center,this.origin);let n=ji.dot(this.direction),s=ji.dot(ji)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,p=t.y-a.y,f=t.z-a.z,m=e.x-a.x,v=e.y-a.y,g=e.z-a.z,_=n.x-a.x,M=n.y-a.y,A=n.z-a.z,b=Math.abs(l),I=Math.abs(c),w=Math.abs(h),x,y,D,R,U,z,G,q,J,Q,X,nt;if(b>=I&&b>=w?(D=l,z=u,J=m,nt=_,l>=0?(x=c,y=h,R=p,U=f,G=v,q=g,Q=M,X=A):(x=h,y=c,R=f,U=p,G=g,q=v,Q=A,X=M)):I>=w?(D=c,z=p,J=v,nt=M,c>=0?(x=h,y=l,R=f,U=u,G=g,q=m,Q=A,X=_):(x=l,y=h,R=u,U=f,G=m,q=g,Q=_,X=A)):(D=h,z=f,J=g,nt=A,h>=0?(x=l,y=c,R=u,U=p,G=m,q=v,Q=_,X=M):(x=c,y=l,R=p,U=u,G=v,q=m,Q=M,X=_)),D===0)return null;let Z=x/D,P=y/D,T=1/D,F=R-Z*z,V=U-P*z,B=G-Z*J,Y=q-P*J,rt=Q-Z*nt,Mt=X-P*nt,ft=rt*Y-Mt*B,lt=F*Mt-V*rt,Nt=B*V-Y*F;if(s){if(ft<0||lt<0||Nt<0)return null}else if((ft<0||lt<0||Nt<0)&&(ft>0||lt>0||Nt>0))return null;let Bt=ft+lt+Nt;if(Bt===0)return null;let Wt=T*(ft*z+lt*J+Nt*nt);return(Bt>0?Wt<0:Wt>0)?null:this.at(Wt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},eu=new te,zs=new Wr,Jo=new Nn,nu=new O,$o=new O,Ko=new O,jo=new O,iu=new O,su=new O,ru=new O,Qo=new dt,tl=new dt,el=new dt,qh=new Ue,nl=new Ue,au=new O,il=new O,Zt=class extends un{constructor(t=new ke,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){nl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(qh.fromBufferAttribute(a[c],e),o?nl.addScaledVector(qh,u):nl.addScaledVector(qh.sub(n),u))}n.add(nl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(Jo.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Jo,nu)===null||zs.origin.distanceToSquared(nu)>(t.far-t.near)**2))&&(eu.copy(r).invert(),zs.copy(t.ray).applyMatrix4(eu),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=p.length;m<v;m++){let g=p[m],_=a[g.materialIndex],M=Math.max(g.start,f.start),A=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=M,I=A;b<I;b+=3){let w=o.getX(b),x=o.getX(b+1),y=o.getX(b+2);s=sl(this,_,t,n,c,h,u,w,x,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,_=v;g<_;g+=3){let M=o.getX(g),A=o.getX(g+1),b=o.getX(g+2);s=sl(this,a,t,n,c,h,u,M,A,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=p.length;m<v;m++){let g=p[m],_=a[g.materialIndex],M=Math.max(g.start,f.start),A=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=M,I=A;b<I;b+=3){let w=b,x=b+1,y=b+2;s=sl(this,_,t,n,c,h,u,w,x,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,_=v;g<_;g+=3){let M=g,A=g+1,b=g+2;s=sl(this,a,t,n,c,h,u,M,A,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Um(i,t,e,n,s,r,a,o){let l;if(t.side===vn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ms,o),l===null)return null;il.copy(o),il.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(il);return c<e.near||c>e.far?null:{distance:c,point:il.clone(),object:i}}function sl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,$o),i.getVertexAttribute("position",l,Ko),i.getVertexAttribute("position",c,jo);let h=Um(i,t,e,n,$o,Ko,jo,au);if(h){let u=new O;zr.getBarycoord(au,$o,Ko,jo,u),s&&(i.getVertexAttribute("uv",o,Qo),i.getVertexAttribute("uv",l,tl),i.getVertexAttribute("uv",c,el),h.uv=new dt().addScaledVector(Qo,u.x).addScaledVector(tl,u.y).addScaledVector(el,u.z)),r&&(i.getVertexAttribute("uv1",o,Qo),i.getVertexAttribute("uv1",l,tl),i.getVertexAttribute("uv1",c,el),h.uv1=new dt().addScaledVector(Qo,u.x).addScaledVector(tl,u.y).addScaledVector(el,u.z)),a&&(i.getVertexAttribute("normal",o,iu),i.getVertexAttribute("normal",l,su),i.getVertexAttribute("normal",c,ru),h.normal=new O().addScaledVector(iu,u.x).addScaledVector(su,u.y).addScaledVector(ru,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new O,materialIndex:0};zr.getNormal($o,Ko,jo,p.normal),h.face=p,h.barycoord=u}return h}var wa=new Ue,ou=new Ue,lu=new Ue,cu=new Ue,Aa=new Ue,rl=new O,Yh=new Nn,hu=new te,Zh=new Wr,ri=class extends Zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qh,this.bindMatrix=new te,this.bindMatrixInverse=new te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new vi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,rl),this.boundingSphere.expandByPoint(rl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yh.copy(this.boundingSphere),Yh.applyMatrix4(s),t.ray.intersectsSphere(Yh)!==!1&&(hu.copy(s).invert(),Zh.copy(t.ray).applyMatrix4(hu),!(this.boundingBox!==null&&Zh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Zh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Aa.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Aa),n.x=Aa.x,n.y=Aa.y,n.z=Aa.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ue,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qu?this.bindMatrixInverse.copy(this.bindMatrix).invert():ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;ou.fromBufferAttribute(s.attributes.skinIndex,t),lu.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(wa.copy(e),e.set(0,0,0,0)):(wa.set(e.x,e.y,e.z,1),e.set(0,0,0)),wa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=lu.getComponent(r);if(a!==0){let o=ou.getComponent(r);cu.copy(wa).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(cu,a)}}return e.isVector4&&(e.w=wa.w),e.applyMatrix4(this.bindMatrixInverse)}},ps=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xr=class extends dn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=nn,h=nn,u,p){super(null,a,o,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fu=new te,Fm=new te,Hs=class i{constructor(t=[],e=[]){this.uuid=is(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new te)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new te;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Fm;fu.multiplyMatrices(o,e[r]),fu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Xr(e,t,t,oi,Rn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(ie("Skeleton: No bone found with UUID:",r),a=new ps),this.bones.push(a),this.boneInverses.push(new te().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},qr=class extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ar=new te,du=new te,ol=[],uu=new vi,Om=new te,Ea=new Zt,Ra=new Nn,Ws=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Om)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),uu.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),Ra.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(n),t.ray.intersectsSphere(Ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),du.multiplyMatrices(n,Ar),Ea.matrixWorld=du,Ea.raycast(t,ol);for(let a=0,o=ol.length;a<o;a++){let l=ol[a];l.instanceId=r,l.object=this,e.push(l)}ol.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(s*this.count),s,this.count,nc,Rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new Nn,Bm=new dt(.5,.5),ll=new O,ms=class{constructor(t=new yi,e=new yi,n=new yi,s=new yi,r=new yi,a=new yi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],m=r[8],v=r[9],g=r[10],_=r[11],M=r[12],A=r[13],b=r[14],I=r[15];if(s[0].setComponents(c-a,f-h,_-m,I-M).normalize(),s[1].setComponents(c+a,f+h,_+m,I+M).normalize(),s[2].setComponents(c+o,f+u,_+v,I+A).normalize(),s[3].setComponents(c-o,f-u,_-v,I-A).normalize(),n)s[4].setComponents(l,p,g,b).normalize(),s[5].setComponents(c-l,f-p,_-g,I-b).normalize();else if(s[4].setComponents(c-l,f-p,_-g,I-b).normalize(),e===ii)s[5].setComponents(c+l,f+p,_+g,I+b).normalize();else if(e===Nr)s[5].setComponents(l,p,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){Gs.center.set(0,0,0);let e=Bm.distanceTo(t.center);return Gs.radius=.7071067811865476+e,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ll.x=s.normal.x>0?t.max.x:t.min.x,ll.y=s.normal.y>0?t.max.y:t.min.y,ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pu=new te,Pl=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(pu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ka=class extends dn{constructor(t=[],e=es,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xs=class extends dn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mi=class extends dn{constructor(t,e,n=Qn,s,r,a,o=nn,l=nn,c,h=Di,u=1){if(h!==Di&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},za=class extends Mi{constructor(t,e=Qn,n=es,s,r,a=nn,o=nn,l,c=Di){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ga=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ke=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function m(v,g,_,M,A,b,I,w,x,y,D){let R=b/x,U=I/y,z=b/2,G=I/2,q=w/2,J=x+1,Q=y+1,X=0,nt=0,Z=new O;for(let P=0;P<Q;P++){let T=P*U-G;for(let F=0;F<J;F++){let V=F*R-z;Z[v]=V*M,Z[g]=T*A,Z[_]=q,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[g]=0,Z[_]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(F/x),u.push(1-P/y),X+=1}}for(let P=0;P<y;P++)for(let T=0;T<x;T++){let F=p+T+J*P,V=p+T+J*(P+1),B=p+(T+1)+J*(P+1),Y=p+(T+1)+J*P;l.push(F,V,Y),l.push(V,B,Y),nt+=6}o.addGroup(f,nt,D),f+=nt,p+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Va=class i extends ke{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,p=e,f=2*u+p,m=n*2+r,v=s+1,g=new O,_=new O;for(let M=0;M<=m;M++){let A=0,b=0,I=0,w=0;if(M<=n){let D=M/n,R=D*Math.PI/2;b=-h-t*Math.cos(R),I=t*Math.sin(R),w=-t*Math.cos(R),A=D*u}else if(M<=n+r){let D=(M-n)/r;b=-h+D*e,I=t,w=0,A=u+D*p}else{let D=(M-n-r)/n,R=D*Math.PI/2;b=h+t*Math.sin(R),I=t*Math.cos(R),w=t*Math.sin(R),A=u+p+D*u}let x=Math.max(0,Math.min(1,A/f)),y=0;M===0?y=-.5/s:M===m&&(y=.5/s);for(let D=0;D<=s;D++){let R=D/s,U=R*Math.PI*2,z=Math.sin(U),G=Math.cos(U);_.x=-I*G,_.y=b,_.z=I*z,o.push(_.x,_.y,_.z),g.set(-I*G,w,I*z),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+y,x)}if(M>0){let D=(M-1)*v;for(let R=0;R<s;R++){let U=D+R,z=D+R+1,G=M*v+R,q=M*v+R+1;a.push(U,z,G),a.push(z,q,G)}}}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},gs=class i extends ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ye=class i extends ke{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],m=0,v=[],g=n/2,_=0;M(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(p,3)),this.setAttribute("uv",new se(f,2));function M(){let b=new O,I=new O,w=0,x=(e-t)/n;for(let y=0;y<=r;y++){let D=[],R=y/r,U=R*(e-t)+t;for(let z=0;z<=s;z++){let G=z/s,q=G*l+o,J=Math.sin(q),Q=Math.cos(q);I.x=U*J,I.y=-R*n+g,I.z=U*Q,u.push(I.x,I.y,I.z),b.set(J,x,Q).normalize(),p.push(b.x,b.y,b.z),f.push(G,1-R),D.push(m++)}v.push(D)}for(let y=0;y<s;y++)for(let D=0;D<r;D++){let R=v[D][y],U=v[D+1][y],z=v[D+1][y+1],G=v[D][y+1];(t>0||D!==0)&&(h.push(R,U,G),w+=3),(e>0||D!==r-1)&&(h.push(U,z,G),w+=3)}c.addGroup(_,w,0),_+=w}function A(b){let I=m,w=new dt,x=new O,y=0,D=b===!0?t:e,R=b===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*R,0),p.push(0,R,0),f.push(.5,.5),m++;let U=m;for(let z=0;z<=s;z++){let q=z/s*l+o,J=Math.cos(q),Q=Math.sin(q);x.x=D*Q,x.y=g*R,x.z=D*J,u.push(x.x,x.y,x.z),p.push(0,R,0),w.x=J*.5+.5,w.y=Q*.5*R+.5,f.push(w.x,w.y),m++}for(let z=0;z<s;z++){let G=I+z,q=U+z;b===!0?h.push(q,q+1,G):h.push(q+1,q,G),y+=3}c.addGroup(_,y,b===!0?1:2),_+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},De=class i extends Ye{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ha=class i extends ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let A=new O,b=new O,I=new O;for(let w=0;w<e.length;w+=3)f(e[w+0],A),f(e[w+1],b),f(e[w+2],I),l(A,b,I,M)}function l(M,A,b,I){let w=I+1,x=[];for(let y=0;y<=w;y++){x[y]=[];let D=M.clone().lerp(b,y/w),R=A.clone().lerp(b,y/w),U=w-y;for(let z=0;z<=U;z++)z===0&&y===w?x[y][z]=D:x[y][z]=D.clone().lerp(R,z/U)}for(let y=0;y<w;y++)for(let D=0;D<2*(w-y)-1;D++){let R=Math.floor(D/2);D%2===0?(p(x[y][R+1]),p(x[y+1][R]),p(x[y][R])):(p(x[y][R+1]),p(x[y+1][R+1]),p(x[y+1][R]))}}function c(M){let A=new O;for(let b=0;b<r.length;b+=3)A.x=r[b+0],A.y=r[b+1],A.z=r[b+2],A.normalize().multiplyScalar(M),r[b+0]=A.x,r[b+1]=A.y,r[b+2]=A.z}function h(){let M=new O;for(let A=0;A<r.length;A+=3){M.x=r[A+0],M.y=r[A+1],M.z=r[A+2];let b=g(M)/2/Math.PI+.5,I=_(M)/Math.PI+.5;a.push(b,1-I)}m(),u()}function u(){for(let M=0;M<a.length;M+=6){let A=a[M+0],b=a[M+2],I=a[M+4],w=Math.max(A,b,I),x=Math.min(A,b,I);w>.9&&x<.1&&(A<.2&&(a[M+0]+=1),b<.2&&(a[M+2]+=1),I<.2&&(a[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function f(M,A){let b=M*3;A.x=t[b+0],A.y=t[b+1],A.z=t[b+2]}function m(){let M=new O,A=new O,b=new O,I=new O,w=new dt,x=new dt,y=new dt;for(let D=0,R=0;D<r.length;D+=9,R+=6){M.set(r[D+0],r[D+1],r[D+2]),A.set(r[D+3],r[D+4],r[D+5]),b.set(r[D+6],r[D+7],r[D+8]),w.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),y.set(a[R+4],a[R+5]),I.copy(M).add(A).add(b).divideScalar(3);let U=g(I);v(w,R+0,M,U),v(x,R+2,A,U),v(y,R+4,b,U)}}function v(M,A,b,I){I<0&&M.x===1&&(a[A]=M.x-1),b.x===0&&b.z===0&&(a[A]=I/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function _(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(a-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new te;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ve(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ve(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Yr=class extends Jn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Il=class extends Yr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zf(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,f*=h,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var mu=new O,gu=new O,Jh=new zf,$h=new zf,Kh=new zf,ai=class extends Jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(gu.subVectors(s[0],s[1]).add(s[0]),c=gu);let u=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(mu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Jh.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,m,v,g),$h.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,m,v,g),Kh.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Jh.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),$h.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Kh.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(Jh.calc(l),$h.calc(l),Kh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _u(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function km(i,t){let e=1-i;return e*e*t}function zm(i,t){return 2*(1-i)*i*t}function Gm(i,t){return i*i*t}function Pa(i,t,e,n){return km(i,t)+zm(i,e)+Gm(i,n)}function Vm(i,t){let e=1-i;return e*e*e*t}function Hm(i,t){let e=1-i;return 3*e*e*i*t}function Wm(i,t){return 3*(1-i)*i*i*t}function Xm(i,t){return i*i*i*t}function Ia(i,t,e,n,s){return Vm(i,t)+Hm(i,e)+Wm(i,n)+Xm(i,s)}var Wa=class extends Jn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ia(t,s.x,r.x,a.x,o.x),Ia(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ll=class extends Jn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ia(t,s.x,r.x,a.x,o.x),Ia(t,s.y,r.y,a.y,o.y),Ia(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends Jn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dl=class extends Jn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Jn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Pa(t,s.x,r.x,a.x),Pa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Jn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Pa(t,s.x,r.x,a.x),Pa(t,s.y,r.y,a.y),Pa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qs=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(_u(o,l.x,c.x,h.x,u.x),_u(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Nl=Object.freeze({__proto__:null,ArcCurve:Il,CatmullRomCurve3:ai,CubicBezierCurve:Wa,CubicBezierCurve3:Ll,EllipseCurve:Yr,LineCurve:Xa,LineCurve3:Dl,QuadraticBezierCurve:qa,QuadraticBezierCurve3:Ya,SplineCurve:qs}),Ul=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Nl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Za=class extends Ul{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xa(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new qa(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Wa(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Yr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$n=class extends Za{constructor(t){super(t),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Za().fromJSON(s))}return this}};function qm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=_p(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Km(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let p=e;p<s;p+=e){let f=i[p],m=i[p+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ja(r,a,e,o,l,c,0),a}function _p(i,t,e,n,s){let r;if(s===l1(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=xu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=xu(a/n|0,i[a],i[a+1],r);return r&&Zr(r,r.next)&&(Ka(r),r=r.next),r}function Ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zr(e,e.next)||en(e.prev,e,e.next)===0)){if(Ka(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ja(i,t,e,n,s,r,a){if(!i)return;!a&&r&&n1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Zm(i,n,s,r):Ym(i)){t.push(l.i,i.i,c.i),Ka(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Jm(Ys(i),t),Ja(i,t,e,n,s,r,2)):a===2&&$m(i,t,e,n,s,r):Ja(Ys(i),t,e,n,s,r,1);break}}}function Ym(i){let t=i.prev,e=i,n=i.next;if(en(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),p=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=p&&m.y>=u&&m.y<=f&&Ca(s,o,r,l,a,c,m.x,m.y)&&en(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Zm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(en(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,p=a.y,f=Math.min(o,l,c),m=Math.min(h,u,p),v=Math.max(o,l,c),g=Math.max(h,u,p),_=rf(f,m,t,e,n),M=rf(v,g,t,e,n),A=i.prevZ,b=i.nextZ;for(;A&&A.z>=_&&b&&b.z<=M;){if(A.x>=f&&A.x<=v&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&Ca(o,h,l,u,c,p,A.x,A.y)&&en(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=f&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Ca(o,h,l,u,c,p,b.x,b.y)&&en(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=_;){if(A.x>=f&&A.x<=v&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&Ca(o,h,l,u,c,p,A.x,A.y)&&en(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=M;){if(b.x>=f&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Ca(o,h,l,u,c,p,b.x,b.y)&&en(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Jm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Zr(n,s)&&yp(n,e,e.next,s)&&$a(n,s)&&$a(s,n)&&(t.push(n.i,e.i,s.i),Ka(e),Ka(e.next),e=i=s),e=e.next}while(e!==i);return Ys(e)}function $m(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&r1(a,o)){let l=vp(a,o);a=Ys(a,a.next),l=Ys(l,l.next),Ja(a,t,e,n,s,r,0),Ja(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Km(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=_p(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(s1(c))}s.sort(jm);for(let r=0;r<s.length;r++)e=Qm(s[r],e);return e}function jm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Qm(i,t){let e=t1(i,t);if(!e)return t;let n=vp(e,i);return Ys(n,n.next),Ys(e,e.next)}function t1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Zr(i,e))return e;do{if(Zr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&xp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);$a(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&e1(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function e1(i,t){return en(i.prev,i,t.prev)<0&&en(t.next,i,i.next)<0}function n1(i,t,e,n){let s=i;do s.z===0&&(s.z=rf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,i1(s)}function i1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function rf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function s1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ca(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&xp(i,t,e,n,s,r,a,o)}function r1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!a1(i,t)&&($a(i,t)&&$a(t,i)&&o1(i,t)&&(en(i.prev,i,t.prev)||en(i,t.prev,t))||Zr(i,t)&&en(i.prev,i,i.next)>0&&en(t.prev,t,t.next)>0)}function en(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zr(i,t){return i.x===t.x&&i.y===t.y}function yp(i,t,e,n){let s=hl(en(i,t,e)),r=hl(en(i,t,n)),a=hl(en(e,n,i)),o=hl(en(e,n,t));return!!(s!==r&&a!==o||s===0&&cl(i,e,t)||r===0&&cl(i,n,t)||a===0&&cl(e,i,n)||o===0&&cl(e,t,n))}function cl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function hl(i){return i>0?1:i<0?-1:0}function a1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $a(i,t){return en(i.prev,i,i.next)<0?en(i,t,i.next)>=0&&en(i,i.prev,t)>=0:en(i,t,i.prev)<0||en(i,i.next,t)<0}function o1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function vp(i,t){let e=af(i.i,i.x,i.y),n=af(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xu(i,t,e,n){let s=af(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ka(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function af(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function l1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var of=class{static triangulate(t,e,n=2){return qm(t,e,n)}},Li=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];yu(t),vu(n,t);let a=t.length;e.forEach(yu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,vu(n,e[l]);let o=of.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function yu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var _s=class i extends ke{constructor(t=new $n([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:c1,A,b=!1,I,w,x,y;if(_){A=_.getSpacedPoints(h),b=!0,p=!1;let it=_.isCatmullRomCurve3?_.closed:!1;I=_.computeFrenetFrames(h,it),w=new O,x=new O,y=new O}p||(g=0,f=0,m=0,v=0);let D=o.extractPoints(c),R=D.shape,U=D.holes;!Li.isClockWise(R)&&(R=R.reverse());for(let it=0,mt=U.length;it<mt;it++){let gt=U[it];Li.isClockWise(gt)&&(U[it]=gt.reverse())}function G(it){let gt=10000000000000001e-36,Pt=it[0];for(let pt=1;pt<=it.length;pt++){let Qt=pt%it.length,kt=it[Qt],me=kt.x-Pt.x,Te=kt.y-Pt.y,Oe=me*me+Te*Te,W=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Pt.x),Math.abs(Pt.y)),cn=gt*W*W;if(Oe<=cn){it.splice(Qt,1),pt--;continue}Pt=kt}}G(R),U.forEach(G);let q=U.length,J=R;for(let it=0;it<q;it++){let mt=U[it];R=R.concat(mt)}function Q(it,mt,gt){return mt||ne("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(mt,gt)}let X=R.length;function nt(it,mt,gt){let Pt,pt,Qt,kt=it.x-mt.x,me=it.y-mt.y,Te=gt.x-it.x,Oe=gt.y-it.y,W=kt*kt+me*me,cn=kt*Oe-me*Te;if(Math.abs(cn)>Number.EPSILON){let Me=Math.sqrt(W),We=Math.sqrt(Te*Te+Oe*Oe),Tt=mt.x-me/Me,rn=mt.y+kt/Me,oe=gt.x-Oe/We,ue=gt.y+Te/We,N=((oe-Tt)*Oe-(ue-rn)*Te)/(kt*Oe-me*Te);Pt=Tt+kt*N-it.x,pt=rn+me*N-it.y;let E=Pt*Pt+pt*pt;if(E<=2)return new dt(Pt,pt);Qt=Math.sqrt(E/2)}else{let Me=!1;kt>Number.EPSILON?Te>Number.EPSILON&&(Me=!0):kt<-Number.EPSILON?Te<-Number.EPSILON&&(Me=!0):Math.sign(me)===Math.sign(Oe)&&(Me=!0),Me?(Pt=-me,pt=kt,Qt=Math.sqrt(W)):(Pt=kt,pt=me,Qt=Math.sqrt(W/2))}return new dt(Pt/Qt,pt/Qt)}let Z=[];for(let it=0,mt=J.length,gt=mt-1,Pt=it+1;it<mt;it++,gt++,Pt++)gt===mt&&(gt=0),Pt===mt&&(Pt=0),Z[it]=nt(J[it],J[gt],J[Pt]);let P=[],T,F=Z.concat();for(let it=0,mt=q;it<mt;it++){let gt=U[it];T=[];for(let Pt=0,pt=gt.length,Qt=pt-1,kt=Pt+1;Pt<pt;Pt++,Qt++,kt++)Qt===pt&&(Qt=0),kt===pt&&(kt=0),T[Pt]=nt(gt[Pt],gt[Qt],gt[kt]);P.push(T),F=F.concat(T)}let V;if(g===0)V=Li.triangulateShape(J,U);else{let it=[],mt=[];for(let gt=0;gt<g;gt++){let Pt=gt/g,pt=f*Math.cos(Pt*Math.PI/2),Qt=m*Math.sin(Pt*Math.PI/2)+v;for(let kt=0,me=J.length;kt<me;kt++){let Te=Q(J[kt],Z[kt],Qt);lt(Te.x,Te.y,-pt),Pt===0&&it.push(Te)}for(let kt=0,me=q;kt<me;kt++){let Te=U[kt];T=P[kt];let Oe=[];for(let W=0,cn=Te.length;W<cn;W++){let Me=Q(Te[W],T[W],Qt);lt(Me.x,Me.y,-pt),Pt===0&&Oe.push(Me)}Pt===0&&mt.push(Oe)}}V=Li.triangulateShape(it,mt)}let B=V.length,Y=m+v;for(let it=0;it<X;it++){let mt=p?Q(R[it],F[it],Y):R[it];b?(x.copy(I.normals[0]).multiplyScalar(mt.x),w.copy(I.binormals[0]).multiplyScalar(mt.y),y.copy(A[0]).add(x).add(w),lt(y.x,y.y,y.z)):lt(mt.x,mt.y,0)}for(let it=1;it<=h;it++)for(let mt=0;mt<X;mt++){let gt=p?Q(R[mt],F[mt],Y):R[mt];b?(x.copy(I.normals[it]).multiplyScalar(gt.x),w.copy(I.binormals[it]).multiplyScalar(gt.y),y.copy(A[it]).add(x).add(w),lt(y.x,y.y,y.z)):lt(gt.x,gt.y,u/h*it)}for(let it=g-1;it>=0;it--){let mt=it/g,gt=f*Math.cos(mt*Math.PI/2),Pt=m*Math.sin(mt*Math.PI/2)+v;for(let pt=0,Qt=J.length;pt<Qt;pt++){let kt=Q(J[pt],Z[pt],Pt);lt(kt.x,kt.y,u+gt)}for(let pt=0,Qt=U.length;pt<Qt;pt++){let kt=U[pt];T=P[pt];for(let me=0,Te=kt.length;me<Te;me++){let Oe=Q(kt[me],T[me],Pt);b?lt(Oe.x,Oe.y+A[h-1].y,A[h-1].x+gt):lt(Oe.x,Oe.y,u+gt)}}}rt(),Mt();function rt(){let it=s.length/3;if(p){let mt=0,gt=X*mt;for(let Pt=0;Pt<B;Pt++){let pt=V[Pt];Nt(pt[2]+gt,pt[1]+gt,pt[0]+gt)}mt=h+g*2,gt=X*mt;for(let Pt=0;Pt<B;Pt++){let pt=V[Pt];Nt(pt[0]+gt,pt[1]+gt,pt[2]+gt)}}else{for(let mt=0;mt<B;mt++){let gt=V[mt];Nt(gt[2],gt[1],gt[0])}for(let mt=0;mt<B;mt++){let gt=V[mt];Nt(gt[0]+X*h,gt[1]+X*h,gt[2]+X*h)}}n.addGroup(it,s.length/3-it,0)}function Mt(){let it=s.length/3,mt=0;ft(J,mt),mt+=J.length;for(let gt=0,Pt=U.length;gt<Pt;gt++){let pt=U[gt];ft(pt,mt),mt+=pt.length}n.addGroup(it,s.length/3-it,1)}function ft(it,mt){let gt=it.length;for(;--gt>=0;){let Pt=gt,pt=gt-1;pt<0&&(pt=it.length-1);for(let Qt=0,kt=h+g*2;Qt<kt;Qt++){let me=X*Qt,Te=X*(Qt+1),Oe=mt+Pt+me,W=mt+pt+me,cn=mt+pt+Te,Me=mt+Pt+Te;Bt(Oe,W,cn,Me)}}}function lt(it,mt,gt){l.push(it),l.push(mt),l.push(gt)}function Nt(it,mt,gt){Wt(it),Wt(mt),Wt(gt);let Pt=s.length/3,pt=M.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);fe(pt[0]),fe(pt[1]),fe(pt[2])}function Bt(it,mt,gt,Pt){Wt(it),Wt(mt),Wt(Pt),Wt(mt),Wt(gt),Wt(Pt);let pt=s.length/3,Qt=M.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);fe(Qt[0]),fe(Qt[1]),fe(Qt[3]),fe(Qt[1]),fe(Qt[2]),fe(Qt[3])}function Wt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function fe(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return h1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nl[s.type]().fromJSON(s)),new i(n,t.options)}},c1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,l),new dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[s*3],f=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],_=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-u),new dt(p,1-m),new dt(v,1-_)]:[new dt(o,1-l),new dt(h,1-u),new dt(f,1-m),new dt(g,1-_)]}};function h1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Jr=class i extends Ha{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Zs=class i extends ke{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ve(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new O,p=new dt,f=new O,m=new O,v=new O,g=0,_=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,_=t[M+1].y-t[M].y,f.x=_*1,f.y=-g,f.z=_*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[M+1].x-t[M].x,_=t[M+1].y-t[M].y,f.x=_*1,f.y=-g,f.z=_*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let M=0;M<=e;M++){let A=n+M*h*s,b=Math.sin(A),I=Math.cos(A);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*b,u.y=t[w].y,u.z=t[w].x*I,a.push(u.x,u.y,u.z),p.x=M/e,p.y=w/(t.length-1),o.push(p.x,p.y);let x=l[3*w+0]*b,y=l[3*w+1],D=l[3*w+0]*I;c.push(x,y,D)}}for(let M=0;M<e;M++)for(let A=0;A<t.length-1;A++){let b=A+M*t.length,I=b,w=b+t.length,x=b+t.length+1,y=b+1;r.push(I,w,y),r.push(x,y,w)}this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("uv",new se(o,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},xs=class i extends Ha{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Xt=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,p=e/l,f=[],m=[],v=[],g=[];for(let _=0;_<h;_++){let M=_*p-a;for(let A=0;A<c;A++){let b=A*u-r;m.push(b,-M,0),v.push(0,0,1),g.push(A/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let M=0;M<o;M++){let A=M+c*_,b=M+c*(_+1),I=M+1+c*(_+1),w=M+1+c*_;f.push(A,b,w),f.push(b,I,w)}this.setIndex(f),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ja=class i extends ke{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,p=(e-t)/s,f=new O,m=new dt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let _=r+g/n*a;f.x=u*Math.cos(_),f.y=u*Math.sin(_),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=p}for(let v=0;v<s;v++){let g=v*(n+1);for(let _=0;_<n;_++){let M=_+g,A=M,b=M+n+1,I=M+n+2,w=M+1;o.push(A,b,w),o.push(b,I,w)}}this.setIndex(o),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Js=class i extends ke{constructor(t=new $n([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(a,2));function c(h){let u=s.length/3,p=h.extractPoints(e),f=p.shape,m=p.holes;Li.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,_=m.length;g<_;g++){let M=m[g];Li.isClockWise(M)===!0&&(m[g]=M.reverse())}let v=Li.triangulateShape(f,m);for(let g=0,_=m.length;g<_;g++){let M=m[g];f=f.concat(M)}for(let g=0,_=f.length;g<_;g++){let M=f[g];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let g=0,_=v.length;g<_;g++){let M=v[g],A=M[0]+u,b=M[1]+u,I=M[2]+u;n.push(A,b,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return f1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function f1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var zn=class i extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,p=new O,f=[],m=[],v=[],g=[];for(let _=0;_<=n;_++){let M=[],A=_/n,b=a+A*o,I=t*Math.cos(b),w=Math.sqrt(t*t-I*I),x=0;_===0&&a===0?x=.5/e:_===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let D=y/e,R=s+D*r;u.x=-w*Math.cos(R),u.y=I,u.z=w*Math.sin(R),m.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),g.push(D+x,1-A),M.push(c++)}h.push(M)}for(let _=0;_<n;_++)for(let M=0;M<e;M++){let A=h[_][M+1],b=h[_][M],I=h[_+1][M],w=h[_+1][M+1];(_!==0||a>0)&&f.push(A,b,w),(_!==n-1||l<Math.PI)&&f.push(b,I,w)}this.setIndex(f),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var he=class i extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=new O,f=new O,m=new O;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let _=0;_<=s;_++){let M=_/s*r;f.x=(t+e*Math.cos(g))*Math.cos(M),f.y=(t+e*Math.cos(g))*Math.sin(M),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),p.x=t*Math.cos(M),p.y=t*Math.sin(M),m.subVectors(f,p).normalize(),h.push(m.x,m.y,m.z),u.push(_/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let _=(s+1)*v+g-1,M=(s+1)*(v-1)+g-1,A=(s+1)*(v-1)+g,b=(s+1)*v+g;l.push(_,M,b),l.push(M,A,b)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Fi=class i extends ke{constructor(t=new Ya(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new dt,h=new O,u=[],p=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(p,3)),this.setAttribute("uv",new se(f,2));function v(){for(let A=0;A<e;A++)g(A);g(r===!1?e:0),M(),_()}function g(A){h=t.getPointAt(A/e,h);let b=a.normals[A],I=a.binormals[A];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,y=Math.sin(x),D=-Math.cos(x);l.x=D*b.x+y*I.x,l.y=D*b.y+y*I.y,l.z=D*b.z+y*I.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function _(){for(let A=1;A<=e;A++)for(let b=1;b<=s;b++){let I=(s+1)*(A-1)+(b-1),w=(s+1)*A+(b-1),x=(s+1)*A+b,y=(s+1)*(A-1)+b;m.push(I,w,y),m.push(w,x,y)}}function M(){for(let A=0;A<=e;A++)for(let b=0;b<=s;b++)c.x=A/e,c.y=b/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Nl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function nr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(bu(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(bu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=nr(i[e]);for(let s in n)t[s]=n[s]}return t}function bu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function d1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var bp={clone:nr,merge:Cn},u1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u1,this.fragmentShader=p1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=d1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fl=class extends Kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},on=class extends Ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Qa=class extends Ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Kl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ol=class extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bl=class extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function dl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ys=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kl=class extends ys{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ef,endingEnd:ef}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nf:r=t,o=2*e-n;break;case sf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nf:a=t,l=2*n-e;break;case sf:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,_=-p*g+2*p*v-p*m,M=(1+p)*g+(-1.5-2*p)*v+(-.5+p)*m+1,A=(-1-f)*g+(1.5+f)*v+.5*m,b=f*g-f*v;for(let I=0;I!==o;++I)r[I]=_*a[h+I]+M*a[c+I]+A*a[l+I]+b*a[u+I];return r}},zl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},Gl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vl=class extends ys{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),v=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*m;return r}let p=o*2,f=t-1;for(let m=0;m!==o;++m){let v=a[c+m],g=a[l+m],_=f*p+m*2,M=u[_],A=u[_+1],b=t*p+m*2,I=h[b],w=h[b+1],x=g1(n,e,M,I,s);r[m]=Mp(x,v,A,w,g)}return r}};function Mp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function m1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function g1(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Mp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=m1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),dl(t.settings)&&(n.settings={inTangents:Er(t.settings.inTangents,Array),outTangents:Er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case La:e=this.InterpolantFactoryMethodDiscrete;break;case Al:e=this.InterpolantFactoryMethodLinear;break;case gl:e=this.InterpolantFactoryMethodSmooth;break;case tf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return La;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return gl;case this.InterpolantFactoryMethodBezier:return tf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;dl(this.settings)&&(Mu(this.settings.inTangents,t),Mu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;dl(this.settings)&&(Su(this.settings.inTangents,t),Su(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ne("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&gm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,p=u-n,f=u+n;for(let m=0;m!==n;++m){let v=e[u+m];if(v!==e[p+m]||v!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,p=a*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,dl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Su(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Al;var vs=class extends jn{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=La;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};Hl.prototype.ValueTypeName="color";var Wl=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};Wl.prototype.ValueTypeName="number";var Xl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},to=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends jn{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=La;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="vector";var xl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Tu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Tu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Tu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Yl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sp=new Yl,$r=class{constructor(t){this.manager=t!==void 0?t:Sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$r.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=new WeakMap,Zl=class extends $r{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=xl.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Rr.get(a);u===void 0&&(u=[],Rr.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Ur("img");function l(){h(),e&&e(this);let u=Rr.get(this)||[];for(let p=0;p<u.length;p++){let f=u[p];f.onLoad&&f.onLoad(this)}Rr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),xl.remove(`image:${t}`);let p=Rr.get(this)||[];for(let f=0;f<p.length;f++){let m=p[f];m.onError&&m.onError(u)}Rr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xl.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var eo=class extends $r{constructor(t){super(t)}load(t,e,n,s){let r=new dn,a=new Zl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},$s=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Oi=class extends $s{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},jh=new te,wu=new O,Au=new O,Kr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(wu),Au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Au),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(jh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Nr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ul=new O,pl=new sn,Ci=new O,no=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ul,pl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,pl,Ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ul,pl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,pl,Ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},us=new O,Eu=new dt,Ru=new dt,ln=class extends no{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(Sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(us.x,us.y).multiplyScalar(-t/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-t/us.z)}getViewSize(t,e){return this.getViewBounds(t,Eu,Ru),e.subVectors(Ru,Eu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},lf=class extends Kr{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Fa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},io=class extends $s{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new lf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},cf=class extends Kr{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},ts=class extends $s{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new cf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ks=class extends no{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hf=class extends Kr{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gn=class extends $s{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new hf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Cr=-90,Pr=1,jr=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Cr,Pr,t,e);s.layers=this.layers,this.add(s);let r=new ln(Cr,Pr,t,e);r.layers=this.layers,this.add(r);let a=new ln(Cr,Pr,t,e);a.layers=this.layers,this.add(a);let o=new ln(Cr,Pr,t,e);o.layers=this.layers,this.add(o);let l=new ln(Cr,Pr,t,e);l.layers=this.layers,this.add(l);let c=new ln(Cr,Pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Jl=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Vf="\\[\\]\\.:\\/",_1=new RegExp("["+Vf+"]","g"),Hf="[^"+Vf+"]",x1="[^"+Vf.replace("\\.","")+"]",y1=/((?:WC+[\/:])*)/.source.replace("WC",Hf),v1=/(WCOD+)?/.source.replace("WCOD",x1),b1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hf),M1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hf),S1=new RegExp("^"+y1+v1+b1+M1+"$"),T1=["material","materials","bones","map"],ml=["__proto__","constructor","prototype"],ff=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_1,"")}static parseTrackName(t){let e=S1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);T1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(ml.includes(n)||ml.includes(e.objectIndex)||ml.includes(s)||ml.includes(r)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=ff;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gv=new Float32Array(1);var Cu=new te,so=class{constructor(t,e,n=0,s=1/0){this.ray=new Wr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cu),this}intersectObject(t,e=!0,n=[]){return df(t,this,n,e),n.sort(Pu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)df(t[s],this,n,e);return n.sort(Pu),n}};function Pu(i,t){return i.distance-t.distance}function df(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)df(r[a],t,e,!0)}}var uf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Wf(i,t,e,n){let s=w1(n);switch(e){case If:return i*t;case nc:return i*t/s.components*s.byteLength;case ic:return i*t/s.components*s.byteLength;case Ts:return i*t*2/s.components*s.byteLength;case sc:return i*t*2/s.components*s.byteLength;case Lf:return i*t*3/s.components*s.byteLength;case oi:return i*t*4/s.components*s.byteLength;case rc:return i*t*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:case cc:return Math.max(i,16)*Math.max(t,8)/4;case ac:case lc:return Math.max(i,8)*Math.max(t,8)/2;case hc:case fc:case uc:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dc:case po:case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pc:case Ic:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mo:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w1(i){switch(i){case Vn:case Ef:return{byteLength:1,components:1};case ea:case Rf:case ti:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case Qn:case Ql:case Rn:return{byteLength:4,components:1};case Cf:case Pf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Xp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function I1(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,p=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let u=c.array,p=c.updateRanges;if(i.bindBuffer(h,l),p.length===0)i.bufferSubData(h,0,u);else{p.sort(s);let f=0;for(let m=1;m<p.length;m++){let v=p[f],g=p[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,p[f]=g)}p.length=f+1;for(let m=0,v=p.length;m<v;m++){let g=p[m];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var L1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D1=`#ifdef USE_ALPHAHASH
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
#endif`,N1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B1=`#ifdef USE_AOMAP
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
#endif`,k1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z1=`#ifdef USE_BATCHING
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
#endif`,G1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X1=`#ifdef USE_IRIDESCENCE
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
#endif`,q1=`#ifdef USE_BUMPMAP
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
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eg=`#define PI 3.141592653589793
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
} // validated`,ng=`vec3 transformedNormal = objectNormal;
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
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
}`,yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sg=`#ifdef USE_ANISOTROPY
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
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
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
#endif`,Cg=`uniform sampler2D dfgLUT;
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
}`,Pg=`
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xg=`#if defined( USE_MORPHCOLORS )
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
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t2=`#ifdef USE_NORMALMAP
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
#endif`,e2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g2=`float getShadowMask() {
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
}`,_2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x2=`#ifdef USE_SKINNING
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
#endif`,y2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v2=`#ifdef USE_SKINNING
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
#endif`,b2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w2=`#ifdef USE_TRANSMISSION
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
#endif`,A2=`#ifdef USE_TRANSMISSION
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
#endif`,E2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L2=`uniform sampler2D t2D;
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
}`,D2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N2=`uniform float backgroundBlurriness;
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
}`,U2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O2=`#include <common>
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
}`,B2=`#if DEPTH_PACKING == 3200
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
}`,k2=`#define DISTANCE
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
}`,z2=`#define DISTANCE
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
}`,G2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H2=`uniform float scale;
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
}`,W2=`uniform vec3 diffuse;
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
}`,X2=`#include <common>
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
}`,q2=`uniform vec3 diffuse;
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
}`,Y2=`#define LAMBERT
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
}`,Z2=`#define LAMBERT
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
}`,J2=`#define MATCAP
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
}`,$2=`#define MATCAP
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
}`,K2=`#define NORMAL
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
}`,j2=`#define NORMAL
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
}`,Q2=`#define PHONG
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
}`,t_=`#define PHONG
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
}`,e_=`#define STANDARD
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
}`,n_=`#define STANDARD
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
}`,i_=`#define TOON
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
}`,s_=`#define TOON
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
}`,r_=`uniform float size;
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
}`,a_=`uniform vec3 diffuse;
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
}`,o_=`#include <common>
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
}`,l_=`uniform vec3 color;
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
}`,c_=`uniform float rotation;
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
}`,h_=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:L1,alphahash_pars_fragment:D1,alphamap_fragment:N1,alphamap_pars_fragment:U1,alphatest_fragment:F1,alphatest_pars_fragment:O1,aomap_fragment:B1,aomap_pars_fragment:k1,batching_pars_vertex:z1,batching_vertex:G1,begin_vertex:V1,beginnormal_vertex:H1,bsdfs:W1,iridescence_fragment:X1,bumpmap_pars_fragment:q1,clipping_planes_fragment:Y1,clipping_planes_pars_fragment:Z1,clipping_planes_pars_vertex:J1,clipping_planes_vertex:$1,color_fragment:K1,color_pars_fragment:j1,color_pars_vertex:Q1,color_vertex:tg,common:eg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:sg,emissivemap_fragment:rg,emissivemap_pars_fragment:ag,colorspace_fragment:og,colorspace_pars_fragment:lg,envmap_fragment:cg,envmap_common_pars_fragment:hg,envmap_pars_fragment:fg,envmap_pars_vertex:dg,envmap_physical_pars_fragment:Sg,envmap_vertex:ug,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:_g,gradientmap_pars_fragment:xg,lightmap_pars_fragment:yg,lights_lambert_fragment:vg,lights_lambert_pars_fragment:bg,lights_pars_begin:Mg,lights_toon_fragment:Tg,lights_toon_pars_fragment:wg,lights_phong_fragment:Ag,lights_phong_pars_fragment:Eg,lights_physical_fragment:Rg,lights_physical_pars_fragment:Cg,lights_fragment_begin:Pg,lights_fragment_maps:Ig,lights_fragment_end:Lg,lightprobes_pars_fragment:Dg,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:Ug,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:kg,map_particle_fragment:zg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:Wg,morphcolor_vertex:Xg,morphnormal_vertex:qg,morphtarget_pars_vertex:Yg,morphtarget_vertex:Zg,normal_fragment_begin:Jg,normal_fragment_maps:$g,normal_pars_fragment:Kg,normal_pars_vertex:jg,normal_vertex:Qg,normalmap_pars_fragment:t2,clearcoat_normal_fragment_begin:e2,clearcoat_normal_fragment_maps:n2,clearcoat_pars_fragment:i2,iridescence_pars_fragment:s2,opaque_fragment:r2,packing:a2,premultiplied_alpha_fragment:o2,project_vertex:l2,dithering_fragment:c2,dithering_pars_fragment:h2,roughnessmap_fragment:f2,roughnessmap_pars_fragment:d2,shadowmap_pars_fragment:u2,shadowmap_pars_vertex:p2,shadowmap_vertex:m2,shadowmask_pars_fragment:g2,skinbase_vertex:_2,skinning_pars_vertex:x2,skinning_vertex:y2,skinnormal_vertex:v2,specularmap_fragment:b2,specularmap_pars_fragment:M2,tonemapping_fragment:S2,tonemapping_pars_fragment:T2,transmission_fragment:w2,transmission_pars_fragment:A2,uv_pars_fragment:E2,uv_pars_vertex:R2,uv_vertex:C2,worldpos_vertex:P2,background_vert:I2,background_frag:L2,backgroundCube_vert:D2,backgroundCube_frag:N2,cube_vert:U2,cube_frag:F2,depth_vert:O2,depth_frag:B2,distance_vert:k2,distance_frag:z2,equirect_vert:G2,equirect_frag:V2,linedashed_vert:H2,linedashed_frag:W2,meshbasic_vert:X2,meshbasic_frag:q2,meshlambert_vert:Y2,meshlambert_frag:Z2,meshmatcap_vert:J2,meshmatcap_frag:$2,meshnormal_vert:K2,meshnormal_frag:j2,meshphong_vert:Q2,meshphong_frag:t_,meshphysical_vert:e_,meshphysical_frag:n_,meshtoon_vert:i_,meshtoon_frag:s_,points_vert:r_,points_frag:a_,shadow_vert:o_,shadow_frag:l_,sprite_vert:c_,sprite_frag:h_},yo=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ka(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:js});r.uniforms.tEquirect.value=e;let a=new Zt(s,r),o=e.minFilter;return e.minFilter===tr&&(e.minFilter=Dn),new jr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},zc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new jr(1,10,null),this._boxMesh=new Zt(new Ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===es||t.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Gc(i,t,e){return new yo(i,{minFilter:tr,generateMipmaps:t,type:ti,colorSpace:Da,depthBuffer:e})}function sa(i,t,e){return new Kn({name:i,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:vn,blending:js,depthTest:!1,depthWrite:!1})}function Tp(i){return sa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wp(i){return sa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var f_=256,Ap=256,d_=512,Yf=class{constructor(t){this._cubeMapGenerator=new zc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Fc(6/r),16),f_),o=Math.min(2*a,Ap),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Gc(a,!1,!1),n.texture.minFilter=Dn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=u_());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===es||t.mapping===Ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Fc(s),Ap),d_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function u_(){return sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Gi={basic:{uniforms:Cn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Cn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Cn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Cn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Cn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new re(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Cn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Cn([Ut.points,Ut.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Cn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Cn([Ut.common,Ut.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Cn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Cn([Ut.sprite,Ut.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Cn([Ut.common,Ut.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Cn([Ut.lights,Ut.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Gi.physical={uniforms:Cn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var Bc={r:0,b:0,g:0},p_=new te,qp=new pe;qp.set(-1,0,0,0,1,0,0,0,1);function m_(i,t,e,n,s,r){let a=new re(0),o=s===!0?0:1,l,c,h=null,u=0,p=null,f=new WeakMap,m=null;function v(I){let w=I.isScene===!0?I.background:null;if(w&&w.isTexture){let x=w.mapping;(x===es||x===Ss||x===oo||x===lo)&&I.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(I):w=t.get(w)}return w}function g(I){let w=I.background,x=f.get(I);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(I,x));let y=I.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==y){let D=w.image;if(!(D&&(w.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new Yf(i)),x.renderTarget=m.fromTexture(w,y,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function _(I){let w=!1,x=v(I);x===null?A(a,o):x&&x.isColor&&(A(x,1),w=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(I,w){let x=v(w);x&&x.isCubeTexture?(c===void 0&&(c=new Zt(new Ke(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:nr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qp),c.material.toneMapped=Ae.getTransfer(x.colorSpace)!==Ve,(h!==x||u!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,p=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Zt(new Xt(2,2),new Kn({name:"BackgroundMaterial",uniforms:nr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(x.colorSpace)!==Ve,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,p=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function A(I,w){I.getRGB(Bc,Gf(i)),e.buffers.color.setClear(Bc.r,Bc.g,Bc.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(I,w=1){a.set(I),o=w,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,A(a,o)},render:_,addToRenderList:M,dispose:b}}function g_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(U,z,G,q,J){let Q=!1,X=u(U,q,G,z);r!==X&&(r=X,c(r.object)),Q=f(U,q,G,J),Q&&m(U,q,G,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,b(U,z,G,q),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,z,G,q){let J=q.wireframe===!0,Q=n[z.id];Q===void 0&&(Q={},n[z.id]=Q);let X=U.isInstancedMesh===!0?U.id:0,nt=Q[X];nt===void 0&&(nt={},Q[X]=nt);let Z=nt[G.id];Z===void 0&&(Z={},nt[G.id]=Z);let P=Z[J];return P===void 0&&(P=p(l()),Z[J]=P),P}function p(U){let z=[],G=[],q=[];for(let J=0;J<e;J++)z[J]=0,G[J]=0,q[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:G,attributeDivisors:q,object:U,attributes:{},index:null}}function f(U,z,G,q){let J=r.attributes,Q=z.attributes,X=0,nt=G.getAttributes();for(let Z in nt)if(nt[Z].location>=0){let T=J[Z],F=Q[Z];if(F===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(F=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(F=U.instanceColor)),T===void 0||T.attribute!==F||F&&T.data!==F.data)return!0;X++}return r.attributesNum!==X||r.index!==q}function m(U,z,G,q){let J={},Q=z.attributes,X=0,nt=G.getAttributes();for(let Z in nt)if(nt[Z].location>=0){let T=Q[Z];T===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(T=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(T=U.instanceColor));let F={};F.attribute=T,T&&T.data&&(F.data=T.data),J[Z]=F,X++}r.attributes=J,r.attributesNum=X,r.index=q}function v(){let U=r.newAttributes;for(let z=0,G=U.length;z<G;z++)U[z]=0}function g(U){_(U,0)}function _(U,z){let G=r.newAttributes,q=r.enabledAttributes,J=r.attributeDivisors;G[U]=1,q[U]===0&&(i.enableVertexAttribArray(U),q[U]=1),J[U]!==z&&(i.vertexAttribDivisor(U,z),J[U]=z)}function M(){let U=r.newAttributes,z=r.enabledAttributes;for(let G=0,q=z.length;G<q;G++)z[G]!==U[G]&&(i.disableVertexAttribArray(G),z[G]=0)}function A(U,z,G,q,J,Q,X){X===!0?i.vertexAttribIPointer(U,z,G,J,Q):i.vertexAttribPointer(U,z,G,q,J,Q)}function b(U,z,G,q){v();let J=q.attributes,Q=G.getAttributes(),X=z.defaultAttributeValues;for(let nt in Q){let Z=Q[nt];if(Z.location>=0){let P=J[nt];if(P===void 0&&(nt==="instanceMatrix"&&U.instanceMatrix&&(P=U.instanceMatrix),nt==="instanceColor"&&U.instanceColor&&(P=U.instanceColor)),P!==void 0){let T=P.normalized,F=P.itemSize,V=t.get(P);if(V===void 0)continue;let B=V.buffer,Y=V.type,rt=V.bytesPerElement,Mt=Y===i.INT||Y===i.UNSIGNED_INT||P.gpuType===Ql;if(P.isInterleavedBufferAttribute){let ft=P.data,lt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,Nt=P.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Bt=0;Bt<Z.locationSize;Bt++)_(Z.location+Bt,ft.meshPerAttribute);U.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Bt=0;Bt<Z.locationSize;Bt++)g(Z.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Bt=0;Bt<Z.locationSize;Bt++)A(Z.location+Bt,F/Z.locationSize,Y,T,lt*rt,(Nt+F/Z.locationSize*Bt)*rt,Mt)}else{if(P.isInstancedBufferAttribute){for(let ft=0;ft<Z.locationSize;ft++)_(Z.location+ft,P.meshPerAttribute);U.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ft=0;ft<Z.locationSize;ft++)g(Z.location+ft);i.bindBuffer(i.ARRAY_BUFFER,B);for(let ft=0;ft<Z.locationSize;ft++)A(Z.location+ft,F/Z.locationSize,Y,T,F*rt,F/Z.locationSize*ft*rt,Mt)}}else if(X!==void 0){let T=X[nt];if(T!==void 0)switch(T.length){case 2:i.vertexAttrib2fv(Z.location,T);break;case 3:i.vertexAttrib3fv(Z.location,T);break;case 4:i.vertexAttrib4fv(Z.location,T);break;default:i.vertexAttrib1fv(Z.location,T)}}}}M()}function I(){D();for(let U in n){let z=n[U];for(let G in z){let q=z[G];for(let J in q){let Q=q[J];for(let X in Q)h(Q[X].object),delete Q[X];delete q[J]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;let z=n[U.id];for(let G in z){let q=z[G];for(let J in q){let Q=q[J];for(let X in Q)h(Q[X].object),delete Q[X];delete q[J]}}delete n[U.id]}function x(U){for(let z in n){let G=n[z];for(let q in G){let J=G[q];if(J[U.id]===void 0)continue;let Q=J[U.id];for(let X in Q)h(Q[X].object),delete Q[X];delete J[U.id]}}}function y(U){for(let z in n){let G=n[z],q=U.isInstancedMesh===!0?U.id:0,J=G[q];if(J!==void 0){for(let Q in J){let X=J[Q];for(let nt in X)h(X[nt].object),delete X[nt];delete J[Q]}delete G[q],Object.keys(G).length===0&&delete n[z]}}}function D(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:I,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function __(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function x_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==oi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Vn&&x!==Rn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:b,maxSamples:I,samples:w}}function y_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new yi,o=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,_=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,A=M*4,b=_.clippingState||null;l.value=b,b=h(m,p,A,f);for(let I=0;I!==A;++I)b[I]=e[I];_.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let _=f+v*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<_)&&(g=new Float32Array(_));for(let A=0,b=f;A!==v;++A,b+=4)a.copy(u[A]).applyMatrix4(M,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Ep=256,v_=3,b_=20,Yp=256,Zp=16,M_=3,S_=new O,T_=new re,ia=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=S_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(T_));let g=new jr(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ep,Fc(t))}_fromTexture(t,e){t.mapping===es||t.mapping===Ss?this._setSize(t.image.length===0?Ep:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Gc(t,!1,!1),n=Math.log2(t)-v_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=w_(),this._integrationMaterial=A_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-M_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Yp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=E_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function w_(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yp}u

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
	`)}function A_(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zp}},`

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
	`)}function E_(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b_}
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
	`)}function R_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,f=!1){return p==null?null:f?a(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===oo||f===lo)if(t.has(p)){let m=t.get(p).texture;return o(m,p.mapping)}else{let m=p.image;if(m&&m.height>0){let v=new yo(m.height);return v.fromEquirectangularTexture(i,p),t.set(p,v),p.addEventListener("dispose",c),o(v.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,m=f===oo||f===lo,v=f===es||f===Ss;if(m||v){let g=e.get(p),_=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==_)return n===null&&(n=new ia(i)),g=m?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let M=p.image;return m&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new ia(i)),g=m?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function o(p,f){return f===oo?p.mapping=es:f===lo&&(p.mapping=Ss),p}function l(p){let f=0,m=6;for(let v=0;v<m;v++)p[v]!==void 0&&f++;return f===m}function c(p){let f=p.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function C_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ii("WebGLRenderer: "+n+" extension not supported."),s}}}function P_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function u(m){let v=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let M=v!==null?v.count:g.count-1,A=g.count>=65535?Vr:Gr,b=new A(Math.ceil(M/3)*6,1),I=b.array;if(v!==null){let x=v.array;_=v.version;for(let y=0,D=0;y<M;y+=3){let R=x[y+0],U=x[y+1],z=x[y+2];I[D++]=R,I[D++]=U,I[D++]=U,I[D++]=z,I[D++]=z,I[D++]=R}}else{_=g.version;for(let x=0,y=0;x<M;x+=3){let D=x+0,R=x+1,U=x+2;I[y++]=D,I[y++]=R,I[y++]=R,I[y++]=U,I[y++]=U,I[y++]=D}}b.version=_;let w=r.get(m);w&&t.remove(w),r.set(m,b)}function p(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function I_(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*a),e.update(p,n,1)}function c(u,p,f){f!==0&&(i.drawElementsInstanced(n,p,r,u*a,f),e.update(p,n,f))}function h(u,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,f);let v=0;for(let g=0;g<f;g++)v+=p[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function L_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function D_(i,t,e){let n=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let D=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;f===!0&&(A=1),m===!0&&(A=2),v===!0&&(A=3);let b=o.attributes.position.count*A,I=1;b>t.maxTextureSize&&(I=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*I*4*u),x=new Oa(w,b,I,u);x.type=Rn,x.needsUpdate=!0;let y=A*4;for(let R=0;R<u;R++){let U=g[R],z=_[R],G=M[R],q=b*I*4*R;for(let J=0;J<U.count;J++){let Q=J*y;f===!0&&(s.fromBufferAttribute(U,J),w[q+Q+0]=s.x,w[q+Q+1]=s.y,w[q+Q+2]=s.z,w[q+Q+3]=0),m===!0&&(s.fromBufferAttribute(z,J),w[q+Q+4]=s.x,w[q+Q+5]=s.y,w[q+Q+6]=s.z,w[q+Q+7]=0),v===!0&&(s.fromBufferAttribute(G,J),w[q+Q+8]=s.x,w[q+Q+9]=s.y,w[q+Q+10]=s.z,w[q+Q+11]=G.itemSize===4?s.w:1)}}p={count:u,texture:x,size:new dt(b,I)},n.set(o,p),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function N_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var U_={[yf]:"LINEAR_TONE_MAPPING",[vf]:"REINHARD_TONE_MAPPING",[bf]:"CINEON_TONE_MAPPING",[ao]:"ACES_FILMIC_TONE_MAPPING",[Sf]:"AGX_TONE_MAPPING",[Tf]:"NEUTRAL_TONE_MAPPING",[Mf]:"CUSTOM_TONE_MAPPING"};function F_(i,t,e,n,s,r){let a=new En(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ke;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let u=new Fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Zt(h,u),f=new Ks(-1,1,1,-1,0,1),m=null,v=null,g=!1,_,M=null,A=[],b=!1,I=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let y=0;y<A.length;y++){let D=A[y];D.setSize&&D.setSize(w,x)}},this.setEffects=function(w){A=w,b=A.length>0&&A[0].isRenderPass===!0;let x=a.width,y=a.height;A.length>0&&o===null&&(o=new En(x,y,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new En(x,y,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&A.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Mi(x,y),r===!0&&(c.format=ki,c.type=er)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<A.length;R++){let U=A[R];U.setSize&&U.setSize(x,y),D&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(w,x){if(g||w.toneMapping===Bi&&A.length===0)return!1;if(M=x,x!==null){let y=x.width,D=x.height;(a.width!==y||a.height!==D)&&this.setSize(y,D)}return b===!1&&w.setRenderTarget(a),_=w.toneMapping,w.toneMapping=Bi,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=_,g=!0;let x=performance.now(),y=(x-I)/1e3;I=x;let D=a,R=o;for(let U=0;U<A.length;U++){let z=A[U];z.enabled!==!1&&(z.render(w,R,D,y),z.needsSwap!==!1&&(D=R,R=R===o?l:o))}if(m!==w.outputColorSpace||v!==w.toneMapping){m=w.outputColorSpace,v=w.toneMapping,u.defines={},Ae.getTransfer(m)===Ve&&(u.defines.SRGB_TRANSFER="");let U=U_[v];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,w.setRenderTarget(M),w.render(p,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Jp=new dn,$p=new Mi(1,1),Kp=new za(1),jp=new Oa,Qp=new Cl,t0=new ka,Rp=[],Cp=[],Pp=new Float32Array(16),Ip=new Float32Array(9),Lp=new Float32Array(4);function ra(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rp[s];if(r===void 0&&(r=new Float32Array(s),Rp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hc(i,t){let e=Cp[t];e===void 0&&(e=new Int32Array(t),Cp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function O_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function G_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;Lp.set(n),i.uniformMatrix2fv(this.addr,!1,Lp),_n(e,n)}}function V_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;Ip.set(n),i.uniformMatrix3fv(this.addr,!1,Ip),_n(e,n)}}function H_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;Pp.set(n),i.uniformMatrix4fv(this.addr,!1,Pp),_n(e,n)}}function W_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function Z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function Wc(i){return i.version===0&&(i.compareFunction=Of,i.needsUpdate=!0),i}function j_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wc($p):r=Jp,e.setTexture2D(t||r,s)}function Q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qp,s)}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wc(Kp):r=t0,e.setTextureCube(t||r,s)}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jp,s)}function nx(i){switch(i){case 5126:return O_;case 35664:return B_;case 35665:return k_;case 35666:return z_;case 35674:return G_;case 35675:return V_;case 35676:return H_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return Y_;case 5125:return Z_;case 36294:return J_;case 36295:return $_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return ex}}function ix(i,t){i.uniform1fv(this.addr,t)}function sx(i,t){let e=ra(t,this.size,2);i.uniform2fv(this.addr,e)}function rx(i,t){let e=ra(t,this.size,3);i.uniform3fv(this.addr,e)}function ax(i,t){let e=ra(t,this.size,4);i.uniform4fv(this.addr,e)}function ox(i,t){let e=ra(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lx(i,t){let e=ra(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cx(i,t){let e=ra(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hx(i,t){i.uniform1iv(this.addr,t)}function fx(i,t){i.uniform2iv(this.addr,t)}function dx(i,t){i.uniform3iv(this.addr,t)}function ux(i,t){i.uniform4iv(this.addr,t)}function px(i,t){i.uniform1uiv(this.addr,t)}function mx(i,t){i.uniform2uiv(this.addr,t)}function gx(i,t){i.uniform3uiv(this.addr,t)}function _x(i,t){i.uniform4uiv(this.addr,t)}function xx(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wc($p):a=Jp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function yx(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qp,r[a])}function vx(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wc(Kp):a=t0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function bx(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jp,r[a])}function Mx(i){switch(i){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ax;case 35674:return ox;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return hx;case 35667:case 35671:return fx;case 35668:case 35672:return dx;case 35669:case 35673:return ux;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return bx}}var Zf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nx(e.type)}},Jf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mx(e.type)}},$f=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Xf=/(\w+)(\])?(\[|\.)?/g;function Dp(i,t){i.seq.push(t),i.map[t.id]=t}function Sx(i,t,e){let n=i.name,s=n.length;for(Xf.lastIndex=0;;){let r=Xf.exec(n),a=Xf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Dp(e,c===void 0?new Zf(o,i,t):new Jf(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new $f(o),Dp(e,u)),e=u}}}var na=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Sx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Np(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tx=37297,wx=0;function Ax(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Up=new pe;function Ex(i){Ae._getMatrix(Up,Ae.workingColorSpace,i);let t=`mat3( ${Up.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case Na:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ax(i.getShaderSource(t),o)}else return r}function Rx(i,t){let e=Ex(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cx={[yf]:"Linear",[vf]:"Reinhard",[bf]:"Cineon",[ao]:"ACESFilmic",[Sf]:"AgX",[Tf]:"Neutral",[Mf]:"Custom"};function Px(i,t){let e=Cx[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kc=new O;function Ix(){Ae.getLuminanceCoefficients(kc);let i=kc.x.toFixed(4),t=kc.y.toFixed(4),e=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function Dx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xo(i){return i!==""}function Op(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kf(i){return i.replace(Ux,Fx)}function Fx(i,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kf(e)}var Ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kp(i){return i.replace(Ox,Bx)}function Bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var kx={[ro]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function zx(i){return kx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gx={[Ss]:"ENVMAP_MODE_REFRACTION"};function Vx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hx={[Kl]:"ENVMAP_BLENDING_MULTIPLY",[Ku]:"ENVMAP_BLENDING_MIX",[ju]:"ENVMAP_BLENDING_ADD"};function Wx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hx[i.combine]||"ENVMAP_BLENDING_NONE"}function Xx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=zx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vx(e),u=Wx(e),p=Lx(e),f=Dx(r),m=s.createProgram(),v,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xo).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xo).join(`
`),g.length>0&&(g+=`
`)):(v=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),g=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?ye.tonemapping_pars_fragment:"",e.toneMapping!==Bi?Px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,Rx("linearToOutputTexel",e.outputColorSpace),Ix(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xo).join(`
`)),a=Kf(a),a=Op(a,e),a=Bp(a,e),o=Kf(o),o=Op(o,e),o=Bp(o,e),a=kp(a),o=kp(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=_+v+a,A=_+g+o,b=Np(s,s.VERTEX_SHADER,M),I=Np(s,s.FRAGMENT_SHADER,A);s.attachShader(m,b),s.attachShader(m,I),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(b)||"",G=s.getShaderInfoLog(I)||"",q=U.trim(),J=z.trim(),Q=G.trim(),X=!0,nt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,I);else{let Z=Fp(s,b,"vertex"),P=Fp(s,I,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+q+`
`+Z+`
`+P)}else q!==""?ie("WebGLProgram: Program Info Log:",q):(J===""||Q==="")&&(nt=!1);nt&&(R.diagnostics={runnable:X,programLog:q,vertexShader:{log:J,prefix:v},fragmentShader:{log:Q,prefix:g}})}s.deleteShader(b),s.deleteShader(I),x=new na(s,m),y=Nx(s,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,Tx)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=I,this}var qx=0,jf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qf(t),e.set(t,n)),n}},Qf=class{constructor(t){this.id=qx++,this.code=t,this.usedTimes=0}};function Yx(i){return i===Ts||i===po||i===mo}function Zx(i,t,e,n,s,r){let a=new Br,o=new jf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,y,D,R,U,z){let G=R.fog,q=U.geometry,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=t.get(x.envMap||J,Q),nt=p[x.type],Z=n.precision;x.precision!==null&&(Z=n.getMaxPrecision(x.precision),Z!==x.precision&&ie("WebGLProgram.getParameters:",x.precision,"not supported, using",Z,"instead."));let P=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,T=P!==void 0?P.length:0,F=0;q.morphAttributes.position!==void 0&&(F=1),q.morphAttributes.normal!==void 0&&(F=2),q.morphAttributes.color!==void 0&&(F=3);let V,B,Y,rt;if(nt){let Dt=Gi[nt];V=Dt.vertexShader,B=Dt.fragmentShader}else{V=x.vertexShader,B=x.fragmentShader;let Dt=o.getVertexShaderStage(x),xe=o.getFragmentShaderStage(x);o.update(x,Dt,xe),Y=Dt.id,rt=xe.id}let Mt=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),lt=U.isInstancedMesh===!0,Nt=U.isBatchedMesh===!0,Bt=!!x.map,Wt=!!x.matcap,fe=!!X,it=fe&&X.isPMREMTexture===!0,mt=!!x.aoMap,gt=!!x.lightMap,Pt=!!x.bumpMap&&x.wireframe===!1,pt=!!x.normalMap,Qt=!!x.displacementMap,kt=!!x.emissiveMap,me=!!x.metalnessMap,Te=!!x.roughnessMap,Oe=x.anisotropy>0,W=x.clearcoat>0,cn=x.diffuseRoughness>0,Me=x.dispersion>0,We=x.retroreflectivity>0,Tt=x.iridescence>0,rn=x.sheen>0,oe=x.transmission>0,ue=Oe&&!!x.anisotropyMap,N=W&&!!x.clearcoatMap,E=W&&!!x.clearcoatNormalMap,K=W&&!!x.clearcoatRoughnessMap,_t=cn&&!!x.diffuseRoughnessMap,ht=Tt&&!!x.iridescenceMap,wt=Tt&&!!x.iridescenceThicknessMap,Et=rn&&!!x.sheenColorMap,at=rn&&!!x.sheenRoughnessMap,ot=!!x.specularMap,At=!!x.specularColorMap,Gt=!!x.specularIntensityMap,k=oe&&!!x.transmissionMap,st=oe&&!!x.thicknessMap,xt=!!x.gradientMap,St=!!x.alphaMap,It=x.alphaTest>0,Lt=!!x.alphaHash,ce=!!x.extensions,yt=Bi;x.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(yt=i.toneMapping);let ge=it?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Yt={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:V,fragmentShader:B,defines:x.defines,customVertexShaderID:Y,customFragmentShaderID:rt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Z,batching:Nt,batchingColor:Nt&&U._colorsTexture!==null,instancing:lt,instancingColor:lt&&U.instanceColor!==null,instancingMorph:lt&&U.morphTexture!==null,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Bt,matcap:Wt,envMap:fe,envMapMode:fe&&X.mapping,envMapPMREM:it,envMapMaxLod:it?ge.length-1:null,envMapSize:it?ge[0].width:null,aoMap:mt,lightMap:gt,bumpMap:Pt,normalMap:pt,displacementMap:Qt,emissiveMap:kt,normalMapObjectSpace:pt&&x.normalMapType===np,normalMapTangentSpace:pt&&x.normalMapType===go,packedNormalMap:pt&&x.normalMapType===go&&Yx(x.normalMap.format),metalnessMap:me,roughnessMap:Te,anisotropy:Oe,anisotropyMap:ue,clearcoat:W,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:K,diffuseRoughness:cn,diffuseRoughnessMap:_t,dispersion:Me,retroreflection:We,iridescence:Tt,iridescenceMap:ht,iridescenceThicknessMap:wt,sheen:rn,sheenColorMap:Et,sheenRoughnessMap:at,specularMap:ot,specularColorMap:At,specularIntensityMap:Gt,transmission:oe,transmissionMap:k,thicknessMap:st,gradientMap:xt,opaque:x.transparent===!1&&x.blending===ta&&x.alphaToCoverage===!1,alphaMap:St,alphaTest:It,alphaHash:Lt,combine:x.combine,mapUv:Bt&&f(x.map.channel),aoMapUv:mt&&f(x.aoMap.channel),lightMapUv:gt&&f(x.lightMap.channel),bumpMapUv:Pt&&f(x.bumpMap.channel),normalMapUv:pt&&f(x.normalMap.channel),displacementMapUv:Qt&&f(x.displacementMap.channel),emissiveMapUv:kt&&f(x.emissiveMap.channel),metalnessMapUv:me&&f(x.metalnessMap.channel),roughnessMapUv:Te&&f(x.roughnessMap.channel),anisotropyMapUv:ue&&f(x.anisotropyMap.channel),clearcoatMapUv:N&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:at&&f(x.sheenRoughnessMap.channel),specularMapUv:ot&&f(x.specularMap.channel),specularColorMapUv:At&&f(x.specularColorMap.channel),specularIntensityMapUv:Gt&&f(x.specularIntensityMap.channel),transmissionMapUv:k&&f(x.transmissionMap.channel),thicknessMapUv:st&&f(x.thicknessMap.channel),alphaMapUv:St&&f(x.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(pt||Oe),vertexNormals:!!q.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&(Bt||St),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||q.attributes.normal===void 0&&pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:F,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:Bt&&x.map.isVideoTexture===!0&&Ae.getTransfer(x.map.colorSpace)===Ve,decodeVideoTextureEmissive:kt&&x.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(x.emissiveMap.colorSpace)===Ve,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ee,flipSided:x.side===vn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ce&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&x.extensions.multiDraw===!0||Nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function v(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)y.push(D),y.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(g(y,x),_(y,x)),y.push(x.customProgramCacheKey),y.join()}function g(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function _(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let y=p[x.type],D;if(y){let R=Gi[y];D=bp.clone(R.uniforms)}else D=x.uniforms;return D}function A(x,y){let D=h.get(y);return D!==void 0?++D.usedTimes:(D=new Xx(i,y,x,s),c.push(D),h.set(y,D)),D}function b(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function I(x){o.remove(x)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:M,acquireProgram:A,releaseProgram:b,releaseShaderCache:I,programs:c,dispose:w}}function Jx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $x(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Gp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function o(p,f,m,v,g,_){let M=i[t];return M===void 0?(M={id:p.id,object:p,geometry:f,material:m,materialVariant:a(p),groupOrder:v,renderOrder:p.renderOrder,z:g,group:_},i[t]=M):(M.id=p.id,M.object=p,M.geometry=f,M.material=m,M.materialVariant=a(p),M.groupOrder=v,M.renderOrder=p.renderOrder,M.z=g,M.group=_),t++,M}function l(p,f,m,v,g,_,M){M.reversedDepth===!0&&(g=-g);let A=o(p,f,m,v,g,_);m.transmission>0?n.push(A):m.transparent===!0?s.push(A):e.push(A)}function c(p,f,m,v,g,_){let M=o(p,f,m,v,g,_);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function h(p,f){e.length>1&&e.sort(p||$x),n.length>1&&n.sort(f||Gp),s.length>1&&s.sort(f||Gp)}function u(){for(let p=t,f=i.length;p<f;p++){let m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Kx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Vp,i.set(n,[a])):s>=r.length?(a=new Vp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new re};break;case"SpotLight":e={position:new O,direction:new O,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ty=0;function ey(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ny(i){let t=new jx,e=Qx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new te,a=new te;function o(c){let h=0,u=0,p=0,f=0,m=0,v=0,g=0,_=0,M=0,A=0,b=0,I=0,w=0,x=0,y=0,D=0;c.sort(ey);for(let U=0,z=c.length;U<z;U++){let G=c[U],q=G.color,J=G.intensity,Q=G.distance,X=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Ts?X=G.shadow.map.texture:X=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)h+=q.r*J,u+=q.g*J,p+=q.b*J;else if(G.isSunLight){let nt=t.get(G);if(nt.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let Z=G.shadow,P=e.get(G);P.shadowIntensity=Z.intensity,P.shadowBias=Z.bias,P.shadowNormalBias=Z.normalBias,P.shadowRadius=Z.radius,P.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[m]=P,n.sunShadowMap[m]=X;let T=Z.getViewportCount();for(let F=0;F<T;F++)n.sunShadowMatrix[v+F]=Z.getMatrix(F),n.sunShadowCascade[v+F]=Z._cascadeData[F];v+=T,m++}n.sun[f]=nt,f++}else if(G.isDirectionalLight){let nt=t.get(G);if(nt.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let Z=G.shadow,P=e.get(G);P.shadowIntensity=Z.intensity,P.shadowBias=Z.bias,P.shadowNormalBias=Z.normalBias,P.shadowRadius=Z.radius,P.shadowMapSize=Z.mapSize,n.directionalShadow[g]=P,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=G.shadow.matrix,I++}n.directional[g]=nt,g++}else if(G.isSpotLight){let nt=t.get(G);nt.position.setFromMatrixPosition(G.matrixWorld),nt.color.copy(q).multiplyScalar(J),nt.distance=Q,nt.coneCos=Math.cos(G.angle),nt.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),nt.decay=G.decay,n.spot[M]=nt;let Z=G.shadow;if(G.map&&(n.spotLightMap[y]=G.map,y++,Z.updateMatrices(G),G.castShadow&&D++),n.spotLightMatrix[M]=Z.matrix,G.castShadow){let P=e.get(G);P.shadowIntensity=Z.intensity,P.shadowBias=Z.bias,P.shadowNormalBias=Z.normalBias,P.shadowRadius=Z.radius,P.shadowMapSize=Z.mapSize,n.spotShadow[M]=P,n.spotShadowMap[M]=X,x++}M++}else if(G.isRectAreaLight){let nt=t.get(G);nt.color.copy(q).multiplyScalar(J),nt.halfWidth.set(G.width*.5,0,0),nt.halfHeight.set(0,G.height*.5,0),n.rectArea[A]=nt,A++}else if(G.isPointLight){let nt=t.get(G);if(nt.color.copy(G.color).multiplyScalar(G.intensity),nt.distance=G.distance,nt.decay=G.decay,G.castShadow){let Z=G.shadow,P=e.get(G);P.shadowIntensity=Z.intensity,P.shadowBias=Z.bias,P.shadowNormalBias=Z.normalBias,P.shadowRadius=Z.radius,P.shadowMapSize=Z.mapSize,P.shadowCameraNear=Z.camera.near,P.shadowCameraFar=Z.camera.far,n.pointShadow[_]=P,n.pointShadowMap[_]=X,n.pointShadowMatrix[_]=G.shadow.matrix,w++}n.point[_]=nt,_++}else if(G.isHemisphereLight){let nt=t.get(G);nt.skyColor.copy(G.color).multiplyScalar(J),nt.groundColor.copy(G.groundColor).multiplyScalar(J),n.hemi[b]=nt,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==_||R.spotLength!==M||R.rectAreaLength!==A||R.hemiLength!==b||R.numSunShadows!==m||R.numDirectionalShadows!==I||R.numPointShadows!==w||R.numSpotShadows!==x||R.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=g,n.spot.length=M,n.rectArea.length=A,n.point.length=_,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,R.sunLength=f,R.directionalLength=g,R.pointLength=_,R.spotLength=M,R.rectAreaLength=A,R.hemiLength=b,R.numSunShadows=m,R.numDirectionalShadows=I,R.numPointShadows=w,R.numSpotShadows=x,R.numSpotMaps=y,n.version=ty++)}function l(c,h){let u=0,p=0,f=0,m=0,v=0,g=0,_=h.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let b=c[M];if(b.isSunLight){let I=n.sun[u];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(_),u++}else if(b.isDirectionalLight){let I=n.directional[p];I.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(_),p++}else if(b.isSpotLight){let I=n.spot[m];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(_),I.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(_),m++}else if(b.isRectAreaLight){let I=n.rectArea[v];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(_),a.identity(),r.copy(b.matrixWorld),r.premultiply(_),a.extractRotation(r),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let I=n.point[f];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(_),f++}else if(b.isHemisphereLight){let I=n.hemi[g];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:n}}function Hp(i){let t=new ny(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function iy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Hp(i),t.set(s,[o])):r>=a.length?(o=new Hp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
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
}`,ay=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],oy=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Wp=new te,_o=new O,qf=new O;function ly(i,t,e){let n=new ms,s=new dt,r=new dt,a=new Ue,o=new Ol,l=new Bl,c={},h=e.maxTextureSize,u={[Ms]:vn,[vn]:Ms,[Ee]:Ee},p=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:sy,fragmentShader:ry}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let m=new ke;m.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Zt(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let _=this.type;this.render=function(w,x,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===$l&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ro);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),z=i.state;z.setBlending(js),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let G=_!==this.type;G&&x.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(J=>J.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,J=w.length;q<J;q++){let Q=w[q],X=Q.shadow;if(X===void 0){ie("WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let nt=X.getFrameExtents();s.multiply(nt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,X.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Z,X.map===null||G===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Qr){if(Q.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new En(s.x,s.y,{format:Ts,type:ti,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),X.map.texture.name=Q.name+".shadowMap",X.map.depthTexture=new Mi(s.x,s.y,Rn),X.map.depthTexture.name=Q.name+".shadowMapDepth",X.map.depthTexture.format=Di,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=nn,X.map.depthTexture.magFilter=nn}else Q.isPointLight?(X.map=new yo(s.x),X.map.depthTexture=new za(s.x,Qn)):(X.map=new En(s.x,s.y),X.map.depthTexture=new Mi(s.x,s.y,Qn)),X.map.depthTexture.name=Q.name+".shadowMap",X.map.depthTexture.format=Di,this.type===ro?(X.map.depthTexture.compareFunction=Z?Ff:Uf,X.map.depthTexture.minFilter=Dn,X.map.depthTexture.magFilter=Dn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=nn,X.map.depthTexture.magFilter=nn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let P=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Q.isPointLight!==!0&&X.updateMatrices(Q,y);let T=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:y.layers;for(let F=0;F<P;F++){let V=X.getCamera(F);if(Q.isPointLight){let B=X.camera,Y=X.matrix,rt=Q.distance||B.far;rt!==B.far&&(B.far=rt,B.updateProjectionMatrix()),_o.setFromMatrixPosition(Q.matrixWorld),B.position.copy(_o),qf.copy(B.position),qf.add(ay[F]),B.up.copy(oy[F]),B.lookAt(qf),B.updateMatrixWorld(),Y.makeTranslation(-_o.x,-_o.y,-_o.z),Wp.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Wp,B.coordinateSystem,B.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,F),i.clear();else{F===0&&(i.setRenderTarget(X.map),i.clear());let B=X.getViewport(F);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),z.viewport(a)}n=X.getFrustum(F),b(x,y,V,Q,T,this.type)}X.isPointLightShadow!==!0&&this.type===Qr&&M(X,y),X.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(D,R,U)};function M(w,x){let y=t.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new En(s.x,s.y,{format:Ts,type:ti}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,y,p,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,y,f,v,null)}function A(w,x,y,D){let R=null,U=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)R=U;else if(R=y.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=R.uuid,G=x.uuid,q=c[z];q===void 0&&(q={},c[z]=q);let J=q[G];J===void 0&&(J=R.clone(),q[G]=J,x.addEventListener("dispose",I)),R=J}if(R.visible=x.visible,R.wireframe=x.wireframe,D===Qr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=i.properties.get(R);z.light=y}return R}function b(w,x,y,D,R,U){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===Qr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let q=t.update(w),J=w.material;if(Array.isArray(J)){let Q=q.groups;for(let X=0,nt=Q.length;X<nt;X++){let Z=Q[X],P=J[Z.materialIndex];if(P&&P.visible){let T=A(w,P,D,U);w.onBeforeShadow(i,w,x,y,q,T,Z),i.renderBufferDirect(y,null,q,T,w,Z),w.onAfterShadow(i,w,x,y,q,T,Z)}}}else if(J.visible){let Q=A(w,J,D,U);w.onBeforeShadow(i,w,x,y,q,Q,null),i.renderBufferDirect(y,null,q,Q,w,null),w.onAfterShadow(i,w,x,y,q,Q,null)}}let G=w.children;for(let q=0,J=G.length;q<J;q++)b(G[q],x,y,D,R,U)}function I(w){w.target.removeEventListener("dispose",I);for(let y in c){let D=c[y],R=w.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function cy(i,t){function e(){let k=!1,st=new Ue,xt=null,St=new Ue(0,0,0,0);return{setMask:function(It){xt!==It&&!k&&(i.colorMask(It,It,It,It),xt=It)},setLocked:function(It){k=It},setClear:function(It,Lt,ce,yt,ge){ge===!0&&(It*=yt,Lt*=yt,ce*=yt),st.set(It,Lt,ce,yt),St.equals(st)===!1&&(i.clearColor(It,Lt,ce,yt),St.copy(st))},reset:function(){k=!1,xt=null,St.set(-1,0,0,0)}}}function n(){let k=!1,st=!1,xt=null,St=null,It=null;return{setReversed:function(Lt){if(st!==Lt){let ce=t.get("EXT_clip_control");Lt?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),st=Lt;let yt=It;It=null,this.setClear(yt)}},getReversed:function(){return st},setTest:function(Lt){Lt?ft(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(Lt){xt!==Lt&&!k&&(i.depthMask(Lt),xt=Lt)},setFunc:function(Lt){if(st&&(Lt=dp[Lt]),St!==Lt){switch(Lt){case yl:i.depthFunc(i.NEVER);break;case Lr:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case Tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Lt}},setLocked:function(Lt){k=Lt},setClear:function(Lt){It!==Lt&&(It=Lt,st&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){k=!1,xt=null,St=null,It=null,st=!1}}}function s(){let k=!1,st=null,xt=null,St=null,It=null,Lt=null,ce=null,yt=null,ge=null;return{setTest:function(Yt){k||(Yt?ft(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(Yt){st!==Yt&&!k&&(i.stencilMask(Yt),st=Yt)},setFunc:function(Yt,Dt,xe){(xt!==Yt||St!==Dt||It!==xe)&&(i.stencilFunc(Yt,Dt,xe),xt=Yt,St=Dt,It=xe)},setOp:function(Yt,Dt,xe){(Lt!==Yt||ce!==Dt||yt!==xe)&&(i.stencilOp(Yt,Dt,xe),Lt=Yt,ce=Dt,yt=xe)},setLocked:function(Yt){k=Yt},setClear:function(Yt){ge!==Yt&&(i.clearStencil(Yt),ge=Yt)},reset:function(){k=!1,st=null,xt=null,St=null,It=null,Lt=null,ce=null,yt=null,ge=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},p={},f=new WeakMap,m=[],v=null,g=!1,_=null,M=null,A=null,b=null,I=null,w=null,x=null,y=new re(0,0,0),D=0,R=!1,U=null,z=null,G=null,q=null,J=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,nt=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=nt>=1):Z.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=nt>=2);let P=null,T={},F=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),B=new Ue().fromArray(F),Y=new Ue().fromArray(V);function rt(k,st,xt,St){let It=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(k,Lt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ce=0;ce<xt;ce++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(st+ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Lt}let Mt={};Mt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(Dr),pt(!1),Qt(pf),ft(i.CULL_FACE),gt(js);function ft(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function lt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Nt(k,st){return k===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===st&&p[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),p[i.DRAW_FRAMEBUFFER]=st,p[i.READ_FRAMEBUFFER]=st,!0):p[k]===st?!1:(i.bindFramebuffer(k,st),p[k]=st,!0)}function Bt(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),p[k]||null}function Wt(k,st){let xt=m,St=!1;if(k){xt=f.get(st),xt===void 0&&(xt=[],f.set(st,xt));let It=k.textures;if(xt.length!==It.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,ce=It.length;Lt<ce;Lt++)xt[Lt]=i.COLOR_ATTACHMENT0+Lt;xt.length=It.length,St=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,St=!0);St&&i.drawBuffers(xt)}function fe(k){return v!==k?(i.useProgram(k),v=k,!0):!1}let it={[Qs]:i.FUNC_ADD,[Nu]:i.FUNC_SUBTRACT,[Uu]:i.FUNC_REVERSE_SUBTRACT};it[Fu]=i.MIN,it[Ou]=i.MAX;let mt={[Bu]:i.ZERO,[ku]:i.ONE,[zu]:i.SRC_COLOR,[_f]:i.SRC_ALPHA,[qu]:i.SRC_ALPHA_SATURATE,[Wu]:i.DST_COLOR,[Vu]:i.DST_ALPHA,[Gu]:i.ONE_MINUS_SRC_COLOR,[xf]:i.ONE_MINUS_SRC_ALPHA,[Xu]:i.ONE_MINUS_DST_COLOR,[Hu]:i.ONE_MINUS_DST_ALPHA,[Yu]:i.CONSTANT_COLOR,[Zu]:i.ONE_MINUS_CONSTANT_COLOR,[Ju]:i.CONSTANT_ALPHA,[$u]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(k,st,xt,St,It,Lt,ce,yt,ge,Yt){if(k===js){g===!0&&(lt(i.BLEND),g=!1);return}if(g===!1&&(ft(i.BLEND),g=!0),k!==Du){if(k!==_||Yt!==R){if((M!==Qs||I!==Qs)&&(i.blendEquation(i.FUNC_ADD),M=Qs,I=Qs),Yt)switch(k){case ta:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Si:i.blendFunc(i.ONE,i.ONE);break;case mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",k);break}else switch(k){case ta:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mf:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gf:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",k);break}A=null,b=null,w=null,x=null,y.set(0,0,0),D=0,_=k,R=Yt}return}It=It||st,Lt=Lt||xt,ce=ce||St,(st!==M||It!==I)&&(i.blendEquationSeparate(it[st],it[It]),M=st,I=It),(xt!==A||St!==b||Lt!==w||ce!==x)&&(i.blendFuncSeparate(mt[xt],mt[St],mt[Lt],mt[ce]),A=xt,b=St,w=Lt,x=ce),(yt.equals(y)===!1||ge!==D)&&(i.blendColor(yt.r,yt.g,yt.b,ge),y.copy(yt),D=ge),_=k,R=!1}function Pt(k,st){k.side===Ee?lt(i.CULL_FACE):ft(i.CULL_FACE);let xt=k.side===vn;st&&(xt=!xt),pt(xt),k.blending===ta&&k.transparent===!1?gt(js):gt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let St=k.stencilWrite;o.setTest(St),St&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),me(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(k){U!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),U=k)}function Qt(k){k!==Iu?(ft(i.CULL_FACE),k!==z&&(k===pf?i.cullFace(i.BACK):k===Lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),z=k}function kt(k){k!==G&&(X&&i.lineWidth(k),G=k)}function me(k,st,xt){k?(ft(i.POLYGON_OFFSET_FILL),(q!==st||J!==xt)&&(q=st,J=xt,a.getReversed()&&(st=-st,xt=-xt),i.polygonOffset(st,xt))):lt(i.POLYGON_OFFSET_FILL)}function Te(k){k?ft(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function Oe(k){k===void 0&&(k=i.TEXTURE0+Q-1),P!==k&&(i.activeTexture(k),P=k)}function W(k,st,xt){xt===void 0&&(P===null?xt=i.TEXTURE0+Q-1:xt=P);let St=T[xt];St===void 0&&(St={type:void 0,texture:void 0},T[xt]=St),(St.type!==k||St.texture!==st)&&(P!==xt&&(i.activeTexture(xt),P=xt),i.bindTexture(k,st||Mt[k]),St.type=k,St.texture=st)}function cn(){let k=T[P];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Me(){try{i.compressedTexImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function We(){try{i.compressedTexImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function rn(){try{i.texSubImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function oe(){try{i.compressedTexSubImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function N(){try{i.texStorage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function E(){try{i.texStorage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function K(){try{i.texImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function _t(){try{i.texImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function ht(k){return u[k]!==void 0?u[k]:i.getParameter(k)}function wt(k,st){u[k]!==st&&(i.pixelStorei(k,st),u[k]=st)}function Et(k){B.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),B.copy(k))}function at(k){Y.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Y.copy(k))}function ot(k,st){let xt=c.get(st);xt===void 0&&(xt=new WeakMap,c.set(st,xt));let St=xt.get(k);St===void 0&&(St=i.getUniformBlockIndex(st,k.name),i.uniformBlockBinding(st,St,St),xt.set(k,St))}function At(k,st,xt){let It=c.get(st).get(k);l[It]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,xt),l[It]=xt)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},P=null,T={},p={},l={},f=new WeakMap,m=[],v=null,g=!1,_=null,M=null,A=null,b=null,I=null,w=null,x=null,y=new re(0,0,0),D=0,R=!1,U=null,z=null,G=null,q=null,J=null,B.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:lt,bindFramebuffer:Nt,getBoundFramebuffer:Bt,drawBuffers:Wt,useProgram:fe,setBlending:gt,setMaterial:Pt,setFlipSided:pt,setCullFace:Qt,setLineWidth:kt,setPolygonOffset:me,setScissorTest:Te,activeTexture:Oe,bindTexture:W,unbindTexture:cn,compressedTexImage2D:Me,compressedTexImage3D:We,texImage2D:K,texImage3D:_t,pixelStorei:wt,getParameter:ht,updateUBOMapping:ot,uniformBlockBinding:At,texStorage2D:N,texStorage3D:E,texSubImage2D:Tt,texSubImage3D:rn,compressedTexSubImage2D:oe,compressedTexSubImage3D:ue,scissor:Et,viewport:at,reset:Gt}}function hy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,u=new Set,p,f=new WeakMap,m=new Set,v=new FinalizationRegistry(N=>m.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(N,E){return g?new OffscreenCanvas(N,E):Ur("canvas")}function M(N,E,K){let _t=1,ht=ue(N);if((ht.width>K||ht.height>K)&&(_t=K/Math.max(ht.width,ht.height)),_t<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let wt=Math.floor(_t*ht.width),Et=Math.floor(_t*ht.height);p===void 0&&(p=_(wt,Et));let at=E?_(wt,Et):p;return at.width=wt,at.height=Et,at.getContext("2d").drawImage(N,0,0,wt,Et),ie("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+wt+"x"+Et+")."),at}else return"data"in N&&ie("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),N;return N}function A(N){return N.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function b(N){i.generateMipmap(N)}function I(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(N,E,K,_t,ht,wt=!1){if(N!==null){if(i[N]!==void 0)return i[N];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Et;_t&&(Et=t.get("EXT_texture_norm16"),Et||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=E;if(E===i.RED&&(K===i.FLOAT&&(at=i.R32F),K===i.HALF_FLOAT&&(at=i.R16F),K===i.UNSIGNED_BYTE&&(at=i.R8),K===i.UNSIGNED_SHORT&&Et&&(at=Et.R16_EXT),K===i.SHORT&&Et&&(at=Et.R16_SNORM_EXT)),E===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.R8UI),K===i.UNSIGNED_SHORT&&(at=i.R16UI),K===i.UNSIGNED_INT&&(at=i.R32UI),K===i.BYTE&&(at=i.R8I),K===i.SHORT&&(at=i.R16I),K===i.INT&&(at=i.R32I)),E===i.RG&&(K===i.FLOAT&&(at=i.RG32F),K===i.HALF_FLOAT&&(at=i.RG16F),K===i.UNSIGNED_BYTE&&(at=i.RG8),K===i.UNSIGNED_SHORT&&Et&&(at=Et.RG16_EXT),K===i.SHORT&&Et&&(at=Et.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RG8UI),K===i.UNSIGNED_SHORT&&(at=i.RG16UI),K===i.UNSIGNED_INT&&(at=i.RG32UI),K===i.BYTE&&(at=i.RG8I),K===i.SHORT&&(at=i.RG16I),K===i.INT&&(at=i.RG32I)),E===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RGB8UI),K===i.UNSIGNED_SHORT&&(at=i.RGB16UI),K===i.UNSIGNED_INT&&(at=i.RGB32UI),K===i.BYTE&&(at=i.RGB8I),K===i.SHORT&&(at=i.RGB16I),K===i.INT&&(at=i.RGB32I)),E===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),K===i.UNSIGNED_INT&&(at=i.RGBA32UI),K===i.BYTE&&(at=i.RGBA8I),K===i.SHORT&&(at=i.RGBA16I),K===i.INT&&(at=i.RGBA32I)),E===i.RGB&&(K===i.UNSIGNED_SHORT&&Et&&(at=Et.RGB16_EXT),K===i.SHORT&&Et&&(at=Et.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),E===i.RGBA){let ot=wt?Na:Ae.getTransfer(ht);K===i.FLOAT&&(at=i.RGBA32F),K===i.HALF_FLOAT&&(at=i.RGBA16F),K===i.UNSIGNED_BYTE&&(at=ot===Ve?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Et&&(at=Et.RGBA16_EXT),K===i.SHORT&&Et&&(at=Et.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function x(N,E){let K;return N?E===null||E===Qn||E===er?K=i.DEPTH24_STENCIL8:E===Rn?K=i.DEPTH32F_STENCIL8:E===ea&&(K=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Qn||E===er?K=i.DEPTH_COMPONENT24:E===Rn?K=i.DEPTH_COMPONENT32F:E===ea&&(K=i.DEPTH_COMPONENT16),K}function y(N,E){return A(N)===!0||N.isFramebufferTexture&&N.minFilter!==nn&&N.minFilter!==Dn?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function D(N){let E=new WeakRef(N);n.get(N).__ref=E,m.add(E),v.register(N,E,E)}function R(N){let E=n.get(N).__ref;E!==void 0&&(m.delete(E),v.unregister(E))}function U(N){G(N.target)}function z(N){q(N.target)}function G(N){N.removeEventListener("dispose",U),R(N),Q(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function q(N){N.removeEventListener("dispose",z),R(N),nt(N)}function J(){for(let N of m){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?q(E):G(E))}m.clear(),u.clear()}function Q(N){let E=n.get(N);if(E.__webglInit===void 0)return;let K=N.source,_t=f.get(K);if(_t){let ht=_t[E.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&X(N),Object.keys(_t).length===0&&f.delete(K)}n.remove(N)}function X(N){let E=n.get(N);i.deleteTexture(E.__webglTexture);let K=N.source,_t=f.get(K);delete _t[E.__cacheKey],a.memory.textures--}function nt(N){let E=n.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let K=N.depthTexture;if(K&&K.renderTarget===N&&G(K),N.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(E.__webglFramebuffer[ht]))for(let wt=0;wt<E.__webglFramebuffer[ht].length;wt++)i.deleteFramebuffer(E.__webglFramebuffer[ht][wt]);else i.deleteFramebuffer(E.__webglFramebuffer[ht]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ht])}else{if(Array.isArray(E.__webglFramebuffer))for(let ht=0;ht<E.__webglFramebuffer.length;ht++)i.deleteFramebuffer(E.__webglFramebuffer[ht]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ht=0;ht<E.__webglColorRenderbuffer.length;ht++)E.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ht]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let _t=N.textures;for(let ht=0,wt=_t.length;ht<wt;ht++){let Et=n.get(_t[ht]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),a.memory.textures--),n.remove(_t[ht])}n.remove(N)}let Z=0;function P(){Z=0}function T(){return Z}function F(N){Z=N}function V(){let N=Z;return N>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,N}function B(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function Y(N,E){let K=n.get(N);if(N.isVideoTexture&&rn(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){let _t=N.image;if(_t===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(K,N,E);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+E)}function rt(N,E){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){gt(K,N,E);return}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+E)}function Mt(N,E){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){gt(K,N,E);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+E)}function ft(N,E){let K=n.get(N);if(N.version>0&&K.__version!==N.version){Pt(K,N,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+E)}let lt={[An]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[wl]:i.MIRRORED_REPEAT},Nt={[nn]:i.NEAREST,[jl]:i.NEAREST_MIPMAP_NEAREST,[Af]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[tp]:i.LINEAR_MIPMAP_NEAREST,[tr]:i.LINEAR_MIPMAP_LINEAR},Bt={[sp]:i.NEVER,[Of]:i.ALWAYS,[rp]:i.LESS,[Uf]:i.LEQUAL,[ap]:i.EQUAL,[Ff]:i.GEQUAL,[op]:i.GREATER,[lp]:i.NOTEQUAL};function Wt(N,E){let K=E.magFilter,_t=E.minFilter;if(E.type===Rn&&E.format!==Di&&E.format!==ki&&t.has("OES_texture_float_linear")===!1&&((K!==nn||_t!==nn&&_t!==jl)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=nn,_t=_t!==nn&&_t!==Dn&&E.mipmaps.length>0?jl:nn),i.texParameteri(N,i.TEXTURE_WRAP_S,lt[E.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,lt[E.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,lt[E.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Nt[K]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Nt[_t]),E.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Bt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===nn||E.minFilter!==Af&&E.minFilter!==tr||E.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function fe(N,E){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",U),D(E));let _t=E.source,ht=f.get(_t);ht===void 0&&(ht={},f.set(_t,ht));let wt=B(E);if(wt!==N.__cacheKey){ht[wt]===void 0&&(ht[wt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ht[wt].usedTimes++;let Et=ht[N.__cacheKey];Et!==void 0&&(ht[N.__cacheKey].usedTimes--,Et.usedTimes===0&&X(E)),N.__cacheKey=wt,N.__webglTexture=ht[wt].texture}return K}function it(N,E,K){return Math.floor(Math.floor(N/K)/E)}function mt(N,E,K,_t){let wt=N.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,K,_t,E.data);else{wt.sort((Gt,k)=>Gt.start-k.start);let Et=0;for(let Gt=1;Gt<wt.length;Gt++){let k=wt[Et],st=wt[Gt],xt=k.start+k.count,St=it(st.start,E.width,4),It=it(k.start,E.width,4);st.start<=xt+1&&St===It&&it(st.start+st.count-1,E.width,4)===St?k.count=Math.max(k.count,st.start+st.count-k.start):(++Et,wt[Et]=st)}wt.length=Et+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Gt=0,k=wt.length;Gt<k;Gt++){let st=wt[Gt],xt=Math.floor(st.start/4),St=Math.ceil(st.count/4),It=xt%E.width,Lt=Math.floor(xt/E.width),ce=St,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,It,Lt,ce,yt,K,_t,E.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function gt(N,E,K){let _t=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(_t=i.TEXTURE_3D);let ht=fe(N,E),wt=E.source;e.bindTexture(_t,N.__webglTexture,i.TEXTURE0+K);let Et=n.get(wt);if(wt.version!==Et.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let yt=Ae.getPrimaries(Ae.workingColorSpace),ge=E.colorSpace===ns?null:Ae.getPrimaries(E.colorSpace),Yt=E.colorSpace===ns||yt===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ot=M(E.image,!1,s.maxTextureSize);ot=oe(E,ot);let At=r.convert(E.format,E.colorSpace),Gt=r.convert(E.type),k=w(E.internalFormat,At,Gt,E.normalized,E.colorSpace,E.isVideoTexture);Wt(_t,E);let st,xt=E.mipmaps,St=E.isVideoTexture!==!0,It=Et.__version===void 0||ht===!0,Lt=wt.dataReady,ce=y(E,ot);if(E.isDepthTexture)k=x(E.format===ki,E.type),It&&(St?e.texStorage2D(i.TEXTURE_2D,1,k,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,k,ot.width,ot.height,0,At,Gt,null));else if(E.isDataTexture)if(xt.length>0){St&&It&&e.texStorage2D(i.TEXTURE_2D,ce,k,xt[0].width,xt[0].height);for(let yt=0,ge=xt.length;yt<ge;yt++)st=xt[yt],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,st.width,st.height,At,Gt,st.data):e.texImage2D(i.TEXTURE_2D,yt,k,st.width,st.height,0,At,Gt,st.data);E.generateMipmaps=!1}else St?(It&&e.texStorage2D(i.TEXTURE_2D,ce,k,ot.width,ot.height),Lt&&mt(E,ot,At,Gt)):e.texImage2D(i.TEXTURE_2D,0,k,ot.width,ot.height,0,At,Gt,ot.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){St&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,k,xt[0].width,xt[0].height,ot.depth);for(let yt=0,ge=xt.length;yt<ge;yt++)if(st=xt[yt],E.format!==oi)if(At!==null)if(St){if(Lt)if(E.layerUpdates.size>0){let Yt=Wf(st.width,st.height,E.format,E.type);for(let Dt of E.layerUpdates){let xe=st.data.subarray(Dt*Yt/st.data.BYTES_PER_ELEMENT,(Dt+1)*Yt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Dt,st.width,st.height,1,At,xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,st.width,st.height,ot.depth,At,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,k,st.width,st.height,ot.depth,0,st.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,st.width,st.height,ot.depth,At,Gt,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,k,st.width,st.height,ot.depth,0,At,Gt,st.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{St&&It&&e.texStorage2D(i.TEXTURE_2D,ce,k,xt[0].width,xt[0].height);for(let yt=0,ge=xt.length;yt<ge;yt++)st=xt[yt],E.format!==oi?At!==null?St?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,st.width,st.height,At,st.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,k,st.width,st.height,0,st.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Lt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,st.width,st.height,At,Gt,st.data):e.texImage2D(i.TEXTURE_2D,yt,k,st.width,st.height,0,At,Gt,st.data)}else if(E.isDataArrayTexture)if(St){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,k,ot.width,ot.height,ot.depth),Lt)if(E.layerUpdates.size>0){let yt=Wf(ot.width,ot.height,E.format,E.type);for(let ge of E.layerUpdates){let Yt=ot.data.subarray(ge*yt/ot.data.BYTES_PER_ELEMENT,(ge+1)*yt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,ot.width,ot.height,1,At,Gt,Yt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,At,Gt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,k,ot.width,ot.height,ot.depth,0,At,Gt,ot.data);else if(E.isData3DTexture)St?(It&&e.texStorage3D(i.TEXTURE_3D,ce,k,ot.width,ot.height,ot.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,At,Gt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,k,ot.width,ot.height,ot.depth,0,At,Gt,ot.data);else if(E.isFramebufferTexture){if(It)if(St)e.texStorage2D(i.TEXTURE_2D,ce,k,ot.width,ot.height);else{let yt=ot.width,ge=ot.height;for(let Yt=0;Yt<ce;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,k,yt,ge,0,At,Gt,null),yt>>=1,ge>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let yt=i.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==yt){yt.appendChild(ot),u.add(E),yt.onpaint=xe=>{let hn=xe.changedElements;for(let ui of u)hn.includes(ui.image)&&(ui.needsUpdate=!0)},yt.requestPaint();return}let ge;try{ge=yt.getElementImageDefaultSize(ot)}catch(xe){if(xe.name!=="InvalidStateError")throw xe;yt.requestPaint();return}let Yt=Math.ceil(ge.width),Dt=Math.ceil(ge.height);if(Yt===0||Dt===0)return;(It||N.__width!==Yt||N.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Yt,N.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ot,{width:Yt,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(St&&It){let yt=ue(xt[0]);e.texStorage2D(i.TEXTURE_2D,ce,k,yt.width,yt.height)}for(let yt=0,ge=xt.length;yt<ge;yt++)st=xt[yt],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,At,Gt,st):e.texImage2D(i.TEXTURE_2D,yt,k,At,Gt,st);E.generateMipmaps=!1}else if(St){if(It){let yt=ue(ot);e.texStorage2D(i.TEXTURE_2D,ce,k,yt.width,yt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Gt,ot)}else e.texImage2D(i.TEXTURE_2D,0,k,At,Gt,ot);A(E)&&E.mipmapsAutoUpdate===!0&&b(_t),Et.__version=wt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Pt(N,E,K){if(E.image.length!==6)return;let _t=fe(N,E),ht=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+K);let wt=n.get(ht);if(ht.version!==wt.__version||_t===!0){e.activeTexture(i.TEXTURE0+K);let Et=Ae.getPrimaries(Ae.workingColorSpace),at=E.colorSpace===ns?null:Ae.getPrimaries(E.colorSpace),ot=E.colorSpace===ns||Et===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let At=E.isCompressedTexture||E.image[0].isCompressedTexture,Gt=E.image[0]&&E.image[0].isDataTexture,k=[];for(let Dt=0;Dt<6;Dt++)!At&&!Gt?k[Dt]=M(E.image[Dt],!0,s.maxCubemapSize):k[Dt]=Gt?E.image[Dt].image:E.image[Dt],k[Dt]=oe(E,k[Dt]);let st=k[0],xt=r.convert(E.format,E.colorSpace),St=r.convert(E.type),It=w(E.internalFormat,xt,St,E.normalized,E.colorSpace),Lt=E.isVideoTexture!==!0,ce=wt.__version===void 0||_t===!0,yt=ht.dataReady,ge=y(E,st);Wt(i.TEXTURE_CUBE_MAP,E);let Yt;if(E.isDepthTexture){if(It=x(E.format===ki,E.type),ce)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,st.width,st.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,It,st.width,st.height,0,xt,St,null)}else if(At){Lt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ge,It,st.width,st.height);for(let Dt=0;Dt<6;Dt++){Yt=k[Dt].mipmaps;for(let xe=0;xe<Yt.length;xe++){let hn=Yt[xe];E.format!==oi?xt!==null?Lt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,xe,0,0,hn.width,hn.height,xt,hn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,xe,It,hn.width,hn.height,0,hn.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,xe,0,0,hn.width,hn.height,xt,St,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,xe,It,hn.width,hn.height,0,xt,St,hn.data)}}}else{if(Yt=E.mipmaps,Lt&&ce){Yt.length>0&&ge++;let Dt=ue(k[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ge,It,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Gt){Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,k[Dt].width,k[Dt].height,xt,St,k[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,It,k[Dt].width,k[Dt].height,0,xt,St,k[Dt].data);for(let xe=0;xe<Yt.length;xe++){let ui=Yt[xe].image[Dt].image;Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,xe+1,0,0,ui.width,ui.height,xt,St,ui.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,xe+1,It,ui.width,ui.height,0,xt,St,ui.data)}}else{Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,xt,St,k[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,It,xt,St,k[Dt]);for(let xe=0;xe<Yt.length;xe++){let hn=Yt[xe];Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,xe+1,0,0,xt,St,hn.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,xe+1,It,xt,St,hn.image[Dt])}}}A(E)&&E.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),wt.__version=ht.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function pt(N,E,K,_t,ht,wt){let Et=r.convert(K.format,K.colorSpace),at=r.convert(K.type),ot=w(K.internalFormat,Et,at,K.normalized,K.colorSpace),At=n.get(E),Gt=n.get(K);if(Gt.__renderTarget=E,!At.__hasExternalTextures){let k=Math.max(1,E.width>>wt),st=Math.max(1,E.height>>wt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,wt,ot,k,st,E.depth,0,Et,at,null):e.texImage2D(ht,wt,ot,k,st,0,Et,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Tt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,ht,Gt.__webglTexture,0,We(E)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,ht,Gt.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(N,E,K){if(i.bindRenderbuffer(i.RENDERBUFFER,N),E.depthBuffer){let _t=E.depthTexture,ht=_t&&_t.isDepthTexture?_t.type:null,wt=x(E.stencilBuffer,ht),Et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We(E),wt,E.width,E.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,We(E),wt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,wt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,N)}else{let _t=E.textures;for(let ht=0;ht<_t.length;ht++){let wt=_t[ht],Et=r.convert(wt.format,wt.colorSpace),at=r.convert(wt.type),ot=w(wt.internalFormat,Et,at,wt.normalized,wt.colorSpace);Tt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We(E),ot,E.width,E.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,We(E),ot,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ot,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(N,E,K){let _t=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(E.depthTexture);ht.__renderTarget=E;let wt=_t?E.depthTexture.image[0]:E.depthTexture.image;(!ht.__webglTexture||wt.width!==E.width||wt.height!==E.height)&&(wt.width=E.width,wt.height=E.height,E.depthTexture.needsUpdate=!0),_t?ft(E.depthTexture,0):Y(E.depthTexture,0);let Et=ht.__webglTexture,at=We(E),ot=_t?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,At=E.depthTexture.format===ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Di)Tt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ot,Et,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,At,ot,Et,0);else if(E.depthTexture.format===ki)Tt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ot,Et,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,At,ot,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(N){let E=n.get(N),K=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let _t=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),_t){let ht=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,_t.removeEventListener("dispose",ht)};_t.addEventListener("dispose",ht),E.__depthDisposeCallback=ht}E.__boundDepthTexture=_t}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(K)for(let _t=0;_t<6;_t++)kt(E.__webglFramebuffer[_t],N,_t);else N.texture.mipmaps.length>0?kt(E.__webglFramebuffer[0],N,0):kt(E.__webglFramebuffer,N,0);else if(K){E.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[_t]),E.__webglDepthbuffer[_t]===void 0)E.__webglDepthbuffer[_t]=i.createRenderbuffer(),Qt(E.__webglDepthbuffer[_t],N,!1);else{let ht=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,wt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Qt(E.__webglDepthbuffer,N,!1);else{let ht=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(N,E,K){let _t=n.get(N);E!==void 0&&pt(_t.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&me(N)}function Oe(N){let E=N.texture,K=n.get(N),_t=n.get(E);N.addEventListener("dispose",z),D(N);let ht=N.textures,wt=N.isWebGLCubeRenderTarget===!0,Et=ht.length>1;if(Et||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=E.version,a.memory.textures++),wt){K.__webglFramebuffer=[];for(let at=0;at<6;at++)if(E.mipmaps.length>0){K.__webglFramebuffer[at]=[];for(let ot=0;ot<E.mipmaps.length;ot++)K.__webglFramebuffer[at][ot]=i.createFramebuffer()}else K.__webglFramebuffer[at]=i.createFramebuffer()}else{if(E.mipmaps.length>0){K.__webglFramebuffer=[];for(let at=0;at<E.mipmaps.length;at++)K.__webglFramebuffer[at]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Et)for(let at=0,ot=ht.length;at<ot;at++){let At=n.get(ht[at]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&Tt(N)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let at=0;at<ht.length;at++){let ot=ht[at];K.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[at]);let At=r.convert(ot.format,ot.colorSpace),Gt=r.convert(ot.type),k=w(ot.internalFormat,At,Gt,ot.normalized,ot.colorSpace,N.isXRRenderTarget===!0),st=We(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,k,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,K.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(K.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,E);for(let at=0;at<6;at++)if(E.mipmaps.length>0)for(let ot=0;ot<E.mipmaps.length;ot++)pt(K.__webglFramebuffer[at][ot],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ot);else pt(K.__webglFramebuffer[at],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);A(E)?b(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let at=0,ot=ht.length;at<ot;at++){let At=ht[at],Gt=n.get(At),k=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(k=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,Gt.__webglTexture),Wt(k,At),pt(K.__webglFramebuffer,N,At,i.COLOR_ATTACHMENT0+at,k,0),A(At)&&b(k)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(at=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,_t.__webglTexture),Wt(at,E),E.mipmaps.length>0)for(let ot=0;ot<E.mipmaps.length;ot++)pt(K.__webglFramebuffer[ot],N,E,i.COLOR_ATTACHMENT0,at,ot);else pt(K.__webglFramebuffer,N,E,i.COLOR_ATTACHMENT0,at,0);A(E)?b(at):E.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&me(N)}function W(N){let E=N.textures;for(let K=0,_t=E.length;K<_t;K++){let ht=E[K];if(A(ht)&&ht.mipmapsAutoUpdate===!0){let wt=I(N),Et=n.get(ht).__webglTexture;e.bindTexture(wt,Et),b(wt),e.unbindTexture()}}}let cn=[];function Me(N){if(N.samples>0){if(Tt(N)===!1){let E=N.textures,K=N.width,_t=N.height,ht=i.COLOR_BUFFER_BIT,wt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(N),at=E.length>1;if(at)for(let At=0;At<E.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let At=0;At<E.length;At++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[At]);let Gt=n.get(E[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,K,_t,0,0,K,_t,ht,i.NEAREST),l===!0&&(cn.length=0,cn.push(i.COLOR_ATTACHMENT0+At),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&cn.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,cn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let At=0;At<E.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Et.__webglColorRenderbuffer[At]);let Gt=n.get(E[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let E=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function We(N){return Math.min(s.maxSamples,N.samples)}function Tt(N){let E=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function rn(N){let E=a.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function oe(N,E){let K=N.colorSpace,_t=N.format,ht=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==Da&&K!==ns&&(Ae.getTransfer(K)===Ve?(_t!==oi||ht!==Vn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",K)),E}function ue(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=P,this.getTextureUnits=T,this.setTextureUnits=F,this.setTexture2D=Y,this.setTexture2DArray=rt,this.setTexture3D=Mt,this.setTextureCube=ft,this.rebindTextures=Te,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Tt,this.dispose=J}function fy(i,t){function e(n,s=ns){let r,a=Ae.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ef)return i.BYTE;if(n===Rf)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===Ql)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===If)return i.ALPHA;if(n===Lf)return i.RGB;if(n===oi)return i.RGBA;if(n===Di)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===nc)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===Ts)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===co||n===ho||n===fo||n===uo)if(a===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ac||n===oc||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===fc||n===dc||n===uc||n===pc||n===po||n===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hc||n===fc)return a===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uc)return r.COMPRESSED_R11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===po)return r.COMPRESSED_RG11_EAC;if(n===mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gc||n===_c||n===xc||n===yc||n===vc||n===bc||n===Mc||n===Sc||n===Tc||n===wc||n===Ac||n===Ec||n===Rc||n===Cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pc||n===Ic||n===Lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pc)return a===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Nc||n===mo||n===Uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uy=`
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

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Kn({vertexShader:dy,fragmentShader:uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends Ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,m=null,v=typeof XRWebGLBinding<"u",g=new td,_={},M=e.getContextAttributes(),A=null,b=null,I=[],w=[],x=new dt,y=null,D=null,R=new ln;R.viewport=new Ue;let U=new ln;U.viewport=new Ue;let z=[R,U],G=new Jl,q=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Y=I[B];return Y===void 0&&(Y=new kr,I[B]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(B){let Y=I[B];return Y===void 0&&(Y=new kr,I[B]=Y),Y.getGripSpace()},this.getHand=function(B){let Y=I[B];return Y===void 0&&(Y=new kr,I[B]=Y),Y.getHandSpace()};function Q(B){let Y=w.indexOf(B.inputSource);if(Y===-1)return;let rt=I[Y];rt!==void 0&&(rt.update(B.inputSource,B.frame,c||a),rt.dispatchEvent({type:B.type,data:B.inputSource}))}function X(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",nt);for(let B=0;B<I.length;B++){let Y=w[B];Y!==null&&(w[B]=null,I[B].disconnect(Y))}q=null,J=null,g.reset();for(let B in _)delete _[B];if(t.setRenderTarget(A),f=null,p=null,u=null,s=null,b=null,V.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),D!==null){let B=D.camera;B.fov=D.fov,B.zoom=D.zoom,B.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",X),s.addEventListener("inputsourceschange",nt),M.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,Mt=null,ft=null;M.depth&&(ft=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=M.stencil?ki:Di,Mt=M.stencil?er:Qn);let lt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(lt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new En(p.textureWidth,p.textureHeight,{format:oi,type:Vn,depthTexture:new Mi(p.textureWidth,p.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new En(f.framebufferWidth,f.framebufferHeight,{format:oi,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),V.setContext(s),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function nt(B){for(let Y=0;Y<B.removed.length;Y++){let rt=B.removed[Y],Mt=w.indexOf(rt);Mt>=0&&(w[Mt]=null,I[Mt].disconnect(rt))}for(let Y=0;Y<B.added.length;Y++){let rt=B.added[Y],Mt=w.indexOf(rt);if(Mt===-1){for(let lt=0;lt<I.length;lt++)if(lt>=w.length){w.push(rt),Mt=lt;break}else if(w[lt]===null){w[lt]=rt,Mt=lt;break}if(Mt===-1)break}let ft=I[Mt];ft&&ft.connect(rt)}}function Z(B,Y){Y===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Y.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let Y=B.near,rt=B.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(rt=g.depthFar)),G.near=U.near=R.near=Y,G.far=U.far=R.far=rt,(q!==G.near||J!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),q=G.near,J=G.far),G.layers.mask=B.layers.mask|6,R.layers.mask=G.layers.mask&-5,U.layers.mask=G.layers.mask&-3;let Mt=B.parent,ft=G.cameras;Z(G,Mt);for(let lt=0;lt<ft.length;lt++)Z(ft[lt],Mt);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&B.isPerspectiveCamera&&(D={camera:B,fov:B.fov,zoom:B.zoom}),P(B,G,Mt)};function P(B,Y,rt){rt===null?B.matrix.copy(Y.matrixWorld):(B.matrix.copy(rt.matrixWorld),B.matrix.invert(),B.matrix.multiply(Y.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Y.projectionMatrix),B.projectionMatrixInverse.copy(Y.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Fa*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(B){l=B,p!==null&&(p.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(B){return _[B]};let T=null;function F(B,Y){if(h=Y.getViewerPose(c||a),m=Y,h!==null){let rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Mt=!1;rt.length!==G.cameras.length&&(G.cameras.length=0,Mt=!0);for(let Bt=0;Bt<rt.length;Bt++){let Wt=rt[Bt],fe=null;if(f!==null)fe=f.getViewport(Wt);else{let mt=u.getViewSubImage(p,Wt);fe=mt.viewport,Bt===0&&(t.setRenderTargetTextures(b,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(b))}let it=z[Bt];it===void 0&&(it=new ln,it.layers.enable(Bt),it.viewport=new Ue,z[Bt]=it),it.matrix.fromArray(Wt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Wt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(fe.x,fe.y,fe.width,fe.height),Bt===0&&(G.matrix.copy(it.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Mt===!0&&G.cameras.push(it)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Bt=u.getDepthInformation(rt[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(Bt,s.renderState)}if(ft&&ft.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Bt=0;Bt<rt.length;Bt++){let Wt=rt[Bt].camera;if(Wt){let fe=_[Wt];fe||(fe=new Ga,_[Wt]=fe);let it=u.getCameraImage(Wt);fe.sourceTexture=it}}}}for(let rt=0;rt<I.length;rt++){let Mt=w[rt],ft=I[rt];Mt!==null&&ft!==void 0&&ft.update(Mt,Y,c||a)}T&&T(B,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}let V=new Xp;V.setAnimationLoop(F),this.setAnimationLoop=function(B){T=B},this.dispose=function(){}}},py=new te,e0=new pe;e0.set(-1,0,0,0,1,0,0,0,1);function my(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,Gf(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,M,A,b){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),u(g,_)):_.isMeshPhongMaterial?(r(g,_),h(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),p(g,_),_.isMeshPhysicalMaterial&&f(g,_,b)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),v(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,M,A):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===vn&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===vn&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let M=t.get(_),A=M.envMap,b=M.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(e0),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,M,A){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*M,g.scale.value=A*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function u(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function p(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function f(g,_,M){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===vn&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function v(g,_){let M=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gy(i,t,e,n){let s={},r={};function a(M,A){let b=A.program;n.uniformBlockBinding(M,b,s[M.id])}function o(M,A){let b=s[M.id];b===void 0&&(m(M),b=l(M),s[M.id]=b,M.addEventListener("dispose",g));let I=A.program;n.updateUBOMapping(M,I);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let A=i.createBuffer(),b=M.__size,I=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,I),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(M){let A=s[M.id],b=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,x=b.length;w<x;w++){let y=b[w];if(Array.isArray(y))for(let D=0,R=y.length;D<R;D++)h(y[D],w,D,I);else h(y,w,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,A,b,I){if(p(M,A,b,I)===!0){let w=M.__offset,x=M.value;if(Array.isArray(x)){let y=0;for(let D=0;D<x.length;D++){let R=x[D],U=v(R,!0);u(R,M.__data,y),y+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function u(M,A,b){typeof M=="number"||typeof M=="boolean"?A[b]=M:M.isMatrix3?(A[b]=M.elements[0],A[b+1]=M.elements[1],A[b+2]=M.elements[2],A[b+3]=0,A[b+4]=M.elements[3],A[b+5]=M.elements[4],A[b+6]=M.elements[5],A[b+7]=0,A[b+8]=M.elements[6],A[b+9]=M.elements[7],A[b+10]=M.elements[8],A[b+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-b),b):M.toArray(A,b)}function p(M,A,b,I){let w=M.value,x=A+"_"+b;if(Array.isArray(w)){I[x]===void 0&&(I[x]=[]);let y=I[x],D=!1;for(let R=0;R<w.length;R++)f(w[R],y,R)===!0&&(D=!0);return D}return f(w,I,x)}function f(M,A,b){if(A[b]===void 0)return typeof M=="number"||typeof M=="boolean"?A[b]=M:ArrayBuffer.isView(M)?A[b]=M.slice():A[b]=M.clone(),!0;{let I=A[b];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return A[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(I.equals(M)===!1)return I.copy(M),!0}}return!1}function m(M){let A=M.uniforms,b=0,I=16;for(let x=0,y=A.length;x<y;x++){let D=Array.isArray(A[x])?A[x]:[A[x]];for(let R=0,U=D.length;R<U;R++){let z=D[R],G=Array.isArray(z.value)?z.value:[z.value],q=Array.isArray(A[x])||Array.isArray(z.value),J=b;for(let X=0,nt=G.length;X<nt;X++){let Z=G[X],P=v(Z,q),T=b%I,F=T%P.boundary,V=T+F;b+=F,V!==0&&I-V<P.storage&&(b+=I-V),X===0&&(J=b),b+=P.storage}let Q=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Q((b-J)/Float32Array.BYTES_PER_ELEMENT),z.__offset=J}}let w=b%I;return w>0&&(b+=I-w),M.__size=b,M.__cache={},this}function v(M,A){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(M){let A=M.target;A.removeEventListener("dispose",g),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function _(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:_}}var _y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function xy(){return zi===null&&(zi=new Xr(_y,16,16,Ts,ti),zi.name="DFG_LUT",zi.minFilter=Dn,zi.magFilter=Dn,zi.wrapS=Pi,zi.wrapT=Pi,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Vc=class{constructor(t={}){let{canvas:e=cp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=Vn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=f,g=new Set([rc,sc,ic]),_=new Set([Vn,Qn,ea,er,tc,ec]),M=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,w=null,x=[],y=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,z=null,G=null,q=null,J=null;this._outputColorSpace=Qe;let Q=0,X=0,nt=null,Z=-1,P=null,T=new Ue,F=new Ue,V=null,B=new re(0),Y=0,rt=e.width,Mt=e.height,ft=1,lt=null,Nt=null,Bt=new Ue(0,0,rt,Mt),Wt=new Ue(0,0,rt,Mt),fe=!1,it=new ms,mt=new Pl,gt=!1,Pt=!1,pt=new te,Qt=new O,kt=new Ue,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Oe(){return nt===null?ft:1}let W=n;function cn(C,H){return e.getContext(C,H)}let Me,We,Tt,rn,oe,ue,N,E,K,_t,ht,wt,Et,at,ot,At,Gt,k,st,xt,St,It,Lt;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),W===null){let H="webgl2";if(W=cn(H,C),W===null)throw cn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(C){throw e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),ne("WebGLRenderer: "+C.message),C}function ce(){Me=new C_(W),Me.init(),St=new fy(W,Me),We=new x_(W,Me,t,St),Tt=new cy(W,Me),We.reversedDepthBuffer&&p&&Tt.buffers.depth.setReversed(!0),G=W.createFramebuffer(),q=W.createFramebuffer(),J=W.createFramebuffer(),rn=new L_(W),oe=new Jx,ue=new hy(W,Me,Tt,oe,We,St,rn),N=new R_(R),E=new I1(W),It=new g_(W,E),K=new P_(W,E,rn,It),_t=new N_(W,K,E,It,rn),k=new D_(W,We,ue),ot=new y_(oe),ht=new Zx(R,N,Me,We,It,ot),wt=new my(R,oe),Et=new Kx,at=new iy(Me),Gt=new m_(R,N,Tt,_t,m,l),At=new ly(R,_t,We),Lt=new gy(W,rn,We,Tt),st=new __(W,Me,rn),xt=new I_(W,Me,rn),rn.programs=ht.programs,R.capabilities=We,R.extensions=Me,R.properties=oe,R.renderLists=Et,R.shadowMap=At,R.state=Tt,R.info=rn}v!==Vn&&(D=new F_(v,e.width,e.height,o,s,r));let yt=new ed(R,W);this.xr=yt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let C=Me.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Me.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(C){C===void 0||C===ft||(ft=C,this.setSize(rt,Mt,!1))},this.getSize=function(C){return C.set(rt,Mt)},this.setSize=function(C,H,et=!0){if(yt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=C,Mt=H,e.width=Math.floor(C*ft),e.height=Math.floor(H*ft),et===!0&&(e.style.width=C+"px",e.style.height=H+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(rt*ft,Mt*ft).floor()},this.setDrawingBufferSize=function(C,H,et){rt=C,Mt=H,ft=et,e.width=Math.floor(C*et),e.height=Math.floor(H*et),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(v===Vn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(Bt)},this.setViewport=function(C,H,et,j){C.isVector4?Bt.set(C.x,C.y,C.z,C.w):Bt.set(C,H,et,j),Tt.viewport(T.copy(Bt).multiplyScalar(Oe()).round())},this.getScissor=function(C){return C.copy(Wt)},this.setScissor=function(C,H,et,j){C.isVector4?Wt.set(C.x,C.y,C.z,C.w):Wt.set(C,H,et,j),Tt.scissor(F.copy(Wt).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(C){Tt.setScissorTest(fe=C)},this.setOpaqueSort=function(C){lt=C},this.setTransparentSort=function(C){Nt=C},this.getClearColor=function(C){return C.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,et=!0){let j=0;if(C){let tt=!1;if(nt!==null){let Rt=nt.texture.format;tt=g.has(Rt)}if(tt){let Rt=nt.texture.type,Vt=_.has(Rt),Ct=Gt.getClearColor(),Ot=Gt.getClearAlpha(),ee=Ct.r,de=Ct.g,we=Ct.b;Vt?(M[0]=ee,M[1]=de,M[2]=we,M[3]=Ot,W.clearBufferuiv(W.COLOR,0,M)):(A[0]=ee,A[1]=de,A[2]=we,A[3]=Ot,W.clearBufferiv(W.COLOR,0,A))}else j|=W.COLOR_BUFFER_BIT}H&&(j|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(j|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&W.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),z=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),D!==null&&D.dispose(),Gt.dispose(),Et.dispose(),at.dispose(),ue.dispose(),oe.dispose(),N.dispose(),_t.dispose(),K.dispose(),It.dispose(),Lt.dispose(),ht.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Pd),yt.removeEventListener("sessionend",Id),Ns.stop()};function ge(C){C.preventDefault(),Ua("WebGLRenderer: Context Lost."),U=!0}function Yt(){Ua("WebGLRenderer: Context Restored."),U=!1;let C=rn.autoReset,H=At.enabled,et=At.autoUpdate,j=At.needsUpdate,tt=At.type;ce(),rn.autoReset=C,At.enabled=H,At.autoUpdate=et,At.needsUpdate=j,At.type=tt}function Dt(C){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function xe(C){let H=C.target;H.removeEventListener("dispose",xe),hn(H)}function hn(C){ui(C),oe.remove(C)}function ui(C){let H=oe.get(C).programs;H!==void 0&&(H.forEach(function(et){ht.releaseProgram(et)}),(C.isShaderMaterial||C.isNodeMaterial)&&ht.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,et,j,tt,Rt){H===null&&(H=me);let Vt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Ct=fm(C,H,et,j,tt);Tt.setMaterial(j,Vt);let Ot=et.index,ee=1;if(j.wireframe===!0){if(Ot=K.getWireframeAttribute(et),Ot===void 0)return;ee=2}let de=et.drawRange,we=et.attributes.position,qt=de.start*ee,Se=(de.start+de.count)*ee;Rt!==null&&(qt=Math.max(qt,Rt.start*ee),Se=Math.min(Se,(Rt.start+Rt.count)*ee)),Ot!==null?(qt=Math.max(qt,0),Se=Math.min(Se,Ot.count)):we!=null&&(qt=Math.max(qt,0),Se=Math.min(Se,we.count));let an=Se-qt;if(an<0||an===1/0)return;It.setup(tt,j,Ct,et,Ot);let qe,Xe=st;if(Ot!==null&&(qe=E.get(Ot),Xe=xt,Xe.setIndex(qe)),tt.isMesh)j.wireframe===!0?(Tt.setLineWidth(j.wireframeLinewidth*Oe()),Xe.setMode(W.LINES)):Xe.setMode(W.TRIANGLES);else if(tt.isLine){let Mn=j.linewidth;Mn===void 0&&(Mn=1),Tt.setLineWidth(Mn*Oe()),tt.isLineSegments?Xe.setMode(W.LINES):tt.isLineLoop?Xe.setMode(W.LINE_LOOP):Xe.setMode(W.LINE_STRIP)}else tt.isPoints?Xe.setMode(W.POINTS):tt.isSprite&&Xe.setMode(W.TRIANGLES);if(tt.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))Xe.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Mn=tt._multiDrawStarts,Ht=tt._multiDrawCounts,In=tt._multiDrawCount,Be=Ot?E.get(Ot).bytesPerElement:1,Us=oe.get(j).currentProgram.getUniforms();for(let Sn=0;Sn<In;Sn++)Us.setValue(W,"_gl_DrawID",Sn),Xe.render(Mn[Sn]/Be,Ht[Sn])}else if(tt.isInstancedMesh)Xe.renderInstances(qt,an,tt.count);else if(et.isInstancedBufferGeometry){let Mn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ht=Math.min(et.instanceCount,Mn);Xe.renderInstances(qt,an,Ht)}else Xe.render(qt,an)};function Cd(C,H,et,j){z!==null&&C.isNodeMaterial&&z.setObject(j,C),gt===!0&&ot.setState(C,et,!1),C.transparent===!0&&C.side===Ee&&C.forceSinglePass===!1?(C.side=vn,C.needsUpdate=!0,_a(C,H,j),C.side=Ms,C.needsUpdate=!0,_a(C,H,j),C.side=Ee):_a(C,H,j)}this.compile=function(C,H,et=null){et===null&&(et=C),z!==null&&z.renderStart(C,H,et),w=at.get(et),w.init(H),y.push(w),et.traverseVisible(function(tt){tt.isLight&&tt.layers.test(H.layers)&&(w.pushLight(tt),tt.castShadow&&w.pushShadow(tt))}),C!==et&&C.traverseVisible(function(tt){tt.isLight&&tt.layers.test(H.layers)&&(w.pushLight(tt),tt.castShadow&&w.pushShadow(tt))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),Pt=this.localClippingEnabled,gt=ot.init(this.clippingPlanes,Pt),gt===!0&&ot.setGlobalState(this.clippingPlanes,H),z!==null&&At.render(w.state.shadowsArray,et,H);let j=new Set;return C.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Rt=tt.material;if(Rt)if(Array.isArray(Rt))for(let Vt=0;Vt<Rt.length;Vt++){let Ct=Rt[Vt];Cd(Ct,et,H,tt),j.add(Ct)}else Cd(Rt,et,H,tt),j.add(Rt)}),w=y.pop(),z!==null&&z.renderEnd(),j},this.compileAsync=function(C,H,et=null){let j=this.compile(C,H,et);return new Promise(tt=>{function Rt(){if(j.forEach(function(Vt){let Ot=oe.get(Vt).currentProgram;(Ot===void 0||Ot.isReady())&&j.delete(Vt)}),j.size===0){tt(C);return}setTimeout(Rt,10)}Me.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let bh=null;function cm(C){bh&&bh(C)}function Pd(){Ns.stop()}function Id(){Ns.start()}let Ns=new Xp;Ns.setAnimationLoop(cm),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(C){bh=C,yt.setAnimationLoop(C),C===null?Ns.stop():Ns.start()},yt.addEventListener("sessionstart",Pd),yt.addEventListener("sessionend",Id),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(C,H);let et=yt.enabled===!0&&yt.isPresenting===!0,j=D!==null&&(nt===null||et)&&D.begin(R,nt);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(H),H=yt.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,H,nt),w=at.get(C,y.length),w.init(H),w.state.textureUnits=ue.getTextureUnits(),y.push(w),pt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?mt.setFromArrayCamera(H):it.setFromProjectionMatrix(pt,ii,H.reversedDepth),Pt=this.localClippingEnabled,gt=ot.init(this.clippingPlanes,Pt),I=Et.get(C,x.length),I.init(),x.push(I),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Vt=R.xr.getDepthSensingMesh();Vt!==null&&Mh(Vt,H,-1/0,R.sortObjects)}Mh(C,H,0,R.sortObjects),I.finish(),z!==null&&z.updateLights(w.state.lightsArray),R.sortObjects===!0&&I.sort(lt,Nt),Te=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Te&&Gt.addToRenderList(I,C),this.info.autoReset===!0&&this.info.reset(),gt===!0&&ot.beginShadows();let tt=w.state.shadowsArray;if(At.render(tt,C,H),gt===!0&&ot.endShadows(),(j&&D.hasRenderPass())===!1){let Vt=I.opaque,Ct=I.transmissive;if(w.setupLights(),H.isArrayCamera){let Ot=H.cameras;if(Ct.length>0)for(let ee=0,de=Ot.length;ee<de;ee++){let we=Ot[ee];Dd(Vt,Ct,C,we)}Te&&Gt.render(C);for(let ee=0,de=Ot.length;ee<de;ee++){let we=Ot[ee];Ld(I,C,we,we.viewport)}}else Ct.length>0&&Dd(Vt,Ct,C,H),Te&&Gt.render(C),Ld(I,C,H)}nt!==null&&X===0&&(ue.updateMultisampleRenderTarget(nt),ue.updateRenderTargetMipmap(nt)),j&&D.end(R),C.isScene===!0&&C.onAfterRender(R,C,H),It.resetDefaultState(),Z=-1,P=null,y.pop(),y.length>0?(w=y[y.length-1],ue.setTextureUnits(w.state.textureUnits),gt===!0&&ot.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?I=x[x.length-1]:I=null,z!==null&&z.renderEnd()};function Mh(C,H,et,j){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)et=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let Vt=H.isArrayCamera?mt:it;if(!C.frustumCulled||C.intersectsFrustum(Vt)){j&&kt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pt);let Ct=_t.update(C),Ot=C.material;Ot.visible&&I.push(C,Ct,Ot,et,kt.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let Vt=H.isArrayCamera?mt:it;if(!C.frustumCulled||C.intersectsFrustum(Vt)){let Ct=_t.update(C),Ot=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),kt.copy(C.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),kt.copy(Ct.boundingSphere.center)),kt.applyMatrix4(C.matrixWorld).applyMatrix4(pt)),Array.isArray(Ot)){let ee=Ct.groups;for(let de=0,we=ee.length;de<we;de++){let qt=ee[de],Se=Ot[qt.materialIndex];Se&&Se.visible&&I.push(C,Ct,Se,et,kt.z,qt,H)}}else Ot.visible&&I.push(C,Ct,Ot,et,kt.z,null,H)}}}let Rt=C.children;for(let Vt=0,Ct=Rt.length;Vt<Ct;Vt++)Mh(Rt[Vt],H,et,j)}function Ld(C,H,et,j){let{opaque:tt,transmissive:Rt,transparent:Vt}=C;w.setupLightsView(et),gt===!0&&ot.setGlobalState(R.clippingPlanes,et),j&&Tt.viewport(T.copy(j)),tt.length>0&&No(tt,H,et),Rt.length>0&&No(Rt,H,et),Vt.length>0&&No(Vt,H,et),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Dd(C,H,et,j){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[j.id]===void 0){let qt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[j.id]=new En(1,1,{generateMipmaps:!0,type:qt?ti:Vn,minFilter:tr,samples:Math.max(4,We.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let Rt=w.state.transmissionRenderTarget[j.id],Vt=j.viewport||T;Rt.setSize(Vt.z*R.transmissionResolutionScale,Vt.w*R.transmissionResolutionScale);let Ct=R.getRenderTarget(),Ot=R.getActiveCubeFace(),ee=R.getActiveMipmapLevel();R.setRenderTarget(Rt),R.getClearColor(B),Y=R.getClearAlpha(),Y<1&&R.setClearColor(16777215,.5),R.clear(),Te&&Gt.render(et);let de=R.toneMapping;R.toneMapping=Bi;let we=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),w.setupLightsView(j),gt===!0&&ot.setGlobalState(R.clippingPlanes,j),No(C,et,j),ue.updateMultisampleRenderTarget(Rt),ue.updateRenderTargetMipmap(Rt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Se=0,an=H.length;Se<an;Se++){let qe=H[Se],{object:Xe,geometry:Mn,material:Ht,group:In}=qe;if(Ht.side===Ee&&Xe.layers.test(j.layers)){let Be=Ht.side;Ht.side=vn,Ht.needsUpdate=!0,Nd(Xe,et,j,Mn,Ht,In),Ht.side=Be,Ht.needsUpdate=!0,qt=!0}}qt===!0&&(ue.updateMultisampleRenderTarget(Rt),ue.updateRenderTargetMipmap(Rt))}R.setRenderTarget(Ct,Ot,ee),R.setClearColor(B,Y),we!==void 0&&(j.viewport=we),R.toneMapping=de}function No(C,H,et){let j=H.isScene===!0?H.overrideMaterial:null;for(let tt=0,Rt=C.length;tt<Rt;tt++){let Vt=C[tt],{object:Ct,geometry:Ot,group:ee}=Vt,de=Vt.material;de.allowOverride===!0&&j!==null&&(de=j),Ct.layers.test(et.layers)&&Nd(Ct,H,et,Ot,de,ee)}}function Nd(C,H,et,j,tt,Rt){z!==null&&tt.isNodeMaterial&&z.setObject(C,tt),C.onBeforeRender(R,H,et,j,tt,Rt),C.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),tt.onBeforeRender(R,H,et,j,C,Rt),tt.transparent===!0&&tt.side===Ee&&tt.forceSinglePass===!1?(tt.side=vn,tt.needsUpdate=!0,R.renderBufferDirect(et,H,j,tt,C,Rt),tt.side=Ms,tt.needsUpdate=!0,R.renderBufferDirect(et,H,j,tt,C,Rt),tt.side=Ee):R.renderBufferDirect(et,H,j,tt,C,Rt),C.onAfterRender(R,H,et,j,tt,Rt)}function Ud(C){let H=0;for(let et of C)et.texture!==null&&H++;return H}function _a(C,H,et){H.isScene!==!0&&(H=me);let j=oe.get(C),tt=w.state.lights,Rt=w.state.shadowsArray,Vt=tt.state.version,Ct=ht.getParameters(C,tt.state,Rt,H,et,w.state.lightProbeGridArray),Ot=ht.getProgramCacheKey(Ct),ee=j.programs;j.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,j.fog=H.fog;let de=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;j.envMap=N.get(C.envMap||j.environment,de),j.envMapRotation=j.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,ee===void 0&&(C.addEventListener("dispose",xe),ee=new Map,j.programs=ee,j.programVariants=new Map);let we=ee.get(Ot);if(we!==void 0){if(j.currentProgram===we&&j.lightsStateVersion===Vt)return Od(C,Ct),we}else Ct.uniforms=ht.getUniforms(C),z!==null&&C.isNodeMaterial&&z.build(C,et,Ct),C.onBeforeCompile(Ct,R),we=ht.acquireProgram(Ct,Ot),ee.set(Ot,we),j.uniforms=Ct.uniforms;let qt=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qt.clippingPlanes=ot.uniform),Od(C,Ct),j.needsLights=um(C),j.lightsStateVersion=Vt,j.needsLights&&(qt.ambientLightColor.value=tt.state.ambient,qt.sunLights.value=tt.state.sun,qt.sunLightShadows.value=tt.state.sunShadow,qt.directionalLights.value=tt.state.directional,qt.directionalLightShadows.value=tt.state.directionalShadow,qt.spotLights.value=tt.state.spot,qt.spotLightShadows.value=tt.state.spotShadow,qt.rectAreaLights.value=tt.state.rectArea,qt.ltc_1.value=tt.state.rectAreaLTC1,qt.ltc_2.value=tt.state.rectAreaLTC2,qt.pointLights.value=tt.state.point,qt.pointLightShadows.value=tt.state.pointShadow,qt.hemisphereLights.value=tt.state.hemi,qt.sunShadowMatrix.value=tt.state.sunShadowMatrix,qt.sunShadowCascade.value=tt.state.sunShadowCascade,qt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,qt.spotLightMatrix.value=tt.state.spotLightMatrix,qt.spotLightMap.value=tt.state.spotLightMap,qt.pointShadowMatrix.value=tt.state.pointShadowMatrix),j.numLightProbeGrids=Ud(w.state.lightProbeGridArray),j.currentProgram=we,j.uniformsList=null,we}function hm(C,H,et,j,tt){let Rt=oe.get(C),Vt=Rt.currentProgram.id+","+j+","+tt,Ct=Rt.programVariants.get(Vt);return Ct===void 0?(Ct=_a(C,H,et),Rt.programVariants.set(Vt,Ct)):(Rt.currentProgram=Ct,Rt.uniformsList=null,Rt.outputColorSpace=j,Rt.toneMapping=tt),Ct}function Fd(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=na.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Od(C,H){let et=oe.get(C);et.outputColorSpace=H.outputColorSpace,et.batching=H.batching,et.batchingColor=H.batchingColor,et.instancing=H.instancing,et.instancingColor=H.instancingColor,et.instancingMorph=H.instancingMorph,et.skinning=H.skinning,et.morphTargets=H.morphTargets,et.morphNormals=H.morphNormals,et.morphColors=H.morphColors,et.morphTargetsCount=H.morphTargetsCount,et.numClippingPlanes=H.numClippingPlanes,et.numIntersection=H.numClipIntersection,et.vertexAlphas=H.vertexAlphas,et.vertexTangents=H.vertexTangents,et.toneMapping=H.toneMapping}function fm(C,H,et,j,tt){H.isScene!==!0&&(H=me),ue.resetTextureUnits();let Rt=H.fog,Vt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?H.environment:null,Ct=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ae.workingColorSpace,Ot=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,ee=N.get(j.envMap||Vt,Ot),de=j.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,we=!!et.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),qt=!!et.morphAttributes.position,Se=!!et.morphAttributes.normal,an=!!et.morphAttributes.color,qe=Bi;j.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(qe=R.toneMapping);let Xe=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Mn=Xe!==void 0?Xe.length:0,Ht=oe.get(j),In=w.state.lights;if(gt===!0&&(Pt===!0||C!==P)){let Je=C===P&&j.id===Z;ot.setState(j,C,Je)}let Be=!1,Us=!1;j.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==In.state.version||tt.isBatchedMesh&&Ht.batching===!1||!tt.isBatchedMesh&&Ht.batching===!0||tt.isBatchedMesh&&Ht.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Ht.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Ht.instancing===!1||!tt.isInstancedMesh&&Ht.instancing===!0||tt.isSkinnedMesh&&Ht.skinning===!1||!tt.isSkinnedMesh&&Ht.skinning===!0||tt.isInstancedMesh&&Ht.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Ht.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Ht.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Ht.instancingMorph===!1&&tt.morphTexture!==null||Ht.envMap!==ee||j.fog===!0&&Ht.fog!==Rt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ot.numPlanes||Ht.numIntersection!==ot.numIntersection)||Ht.vertexAlphas!==de||Ht.vertexTangents!==we||Ht.morphTargets!==qt||Ht.morphNormals!==Se||Ht.morphColors!==an||Ht.morphTargetsCount!==Mn||Ht.numLightProbeGrids!==Ud(w.state.lightProbeGridArray)?Be=!0:(Ht.outputColorSpace!==Ct||Ht.toneMapping!==qe)&&(Us=!0):(Be=!0,Ht.__version=j.version);let Sn=Ht.currentProgram;(Be===!0||Us===!0)&&(Sn=Us===!0?hm(j,H,tt,Ct,qe):_a(j,H,tt),z&&j.isNodeMaterial&&z.onUpdateProgram(j,Sn,Ht));let Uo=!1,cs=!1,Fs=!1,Ne=Sn.getUniforms(),xn=Ht.uniforms;if(Tt.useProgram(Sn.program)&&(Uo=!0,cs=!0,Fs=!0),j.id!==Z&&(Z=j.id,cs=!0),Uo||P!==C){Tt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ne.setValue(W,"projectionMatrix",C.projectionMatrix),Ne.setValue(W,"viewMatrix",C.matrixWorldInverse);let mn=Ne.map.cameraPosition;mn!==void 0&&mn.setValue(W,Qt.setFromMatrixPosition(C.matrixWorld)),We.logarithmicDepthBuffer&&Ne.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ne.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),P!==C&&(P=C,cs=!0,Fs=!0)}if(Ht.needsLights&&(In.state.sunShadowMap.length>0&&Ne.setValue(W,"sunShadowMap",In.state.sunShadowMap,ue),In.state.directionalShadowMap.length>0&&Ne.setValue(W,"directionalShadowMap",In.state.directionalShadowMap,ue),In.state.spotShadowMap.length>0&&Ne.setValue(W,"spotShadowMap",In.state.spotShadowMap,ue),In.state.pointShadowMap.length>0&&Ne.setValue(W,"pointShadowMap",In.state.pointShadowMap,ue)),tt.isSkinnedMesh){Ne.setOptional(W,tt,"bindMatrix"),Ne.setOptional(W,tt,"bindMatrixInverse");let Je=tt.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Ne.setValue(W,"boneTexture",Je.boneTexture,ue))}tt.isBatchedMesh&&(Ne.setOptional(W,tt,"batchingTexture"),Ne.setValue(W,"batchingTexture",tt._matricesTexture,ue),Ne.setOptional(W,tt,"batchingIdTexture"),Ne.setValue(W,"batchingIdTexture",tt._indirectTexture,ue),Ne.setOptional(W,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Ne.setValue(W,"batchingColorTexture",tt._colorsTexture,ue));let pi=et.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&k.update(tt,et,Sn),(cs||Ht.receiveShadow!==tt.receiveShadow)&&(Ht.receiveShadow=tt.receiveShadow,Ne.setValue(W,"receiveShadow",tt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&H.environment!==null&&(xn.envMapIntensity.value=H.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=xy()),cs){if(Ne.setValue(W,"toneMappingExposure",R.toneMappingExposure),Ht.needsLights&&dm(xn,Fs),Rt&&j.fog===!0&&wt.refreshFogUniforms(xn,Rt),wt.refreshMaterialUniforms(xn,j,ft,Mt,w.state.transmissionRenderTarget[C.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Je=b,mn=0;for(let Ei of w.state.lightProbeGridArray)Ei.texture!==null&&(Je.textures[mn]=Ei.texture,Je.min[mn]=Ei.boundingBox.min,Je.max[mn]=Ei.boundingBox.max,Je.resolution[mn]=Ei.resolution,Je.intensity[mn]=Ei.intensity,mn++);for(let Ei in Je)Je[Ei].length=mn;xn.probesSH.value=Je.textures,xn.probesMin.value=Je.min,xn.probesMax.value=Je.max,xn.probesResolution.value=Je.resolution,xn.probesIntensity.value=Je.intensity}na.upload(W,Fd(Ht),xn,ue)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(na.upload(W,Fd(Ht),xn,ue),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ne.setValue(W,"center",tt.center),Ne.setValue(W,"modelViewMatrix",tt.modelViewMatrix),Ne.setValue(W,"normalMatrix",tt.normalMatrix),Ne.setValue(W,"modelMatrix",tt.matrixWorld),j.uniformsGroups!==void 0){let Je=j.uniformsGroups;for(let mn=0,Ei=Je.length;mn<Ei;mn++){let kd=Je[mn];Lt.update(kd,Sn),Lt.bind(kd,Sn)}}return Sn}function dm(C,H){C.ambientLightColor.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function um(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(C,H,et){let j=oe.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),oe.get(C.texture).__webglTexture=H,oe.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:et,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let et=oe.get(C);et.__webglFramebuffer=H,et.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,et=0){nt=C,Q=H,X=et;let j=null,tt=!1,Rt=!1;if(C){let Ct=oe.get(C);if(Ct.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(W.FRAMEBUFFER,Ct.__webglFramebuffer),T.copy(C.viewport),F.copy(C.scissor),V=C.scissorTest,Tt.viewport(T),Tt.scissor(F),Tt.setScissorTest(V),Z=-1;return}else if(Ct.__webglFramebuffer===void 0)ue.setupRenderTarget(C);else if(Ct.__hasExternalTextures)ue.rebindTextures(C,oe.get(C.texture).__webglTexture,oe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let de=C.depthTexture;if(Ct.__boundDepthTexture!==de){if(de!==null&&oe.has(de)&&(C.width!==de.image.width||C.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(C)}}let Ot=C.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Rt=!0);let ee=oe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ee[H])?j=ee[H][et]:j=ee[H],tt=!0):C.samples>0&&ue.useMultisampledRTT(C)===!1?j=oe.get(C).__webglMultisampledFramebuffer:Array.isArray(ee)?j=ee[et]:j=ee,T.copy(C.viewport),F.copy(C.scissor),V=C.scissorTest}else T.copy(Bt).multiplyScalar(ft).round(),F.copy(Wt).multiplyScalar(ft).round(),V=fe;if(et!==0&&(j=G),Tt.bindFramebuffer(W.FRAMEBUFFER,j)&&Tt.drawBuffers(C,j),Tt.viewport(T),Tt.scissor(F),Tt.setScissorTest(V),tt){let Ct=oe.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ct.__webglTexture,et)}else if(Rt){let Ct=H;for(let Ot=0;Ot<C.textures.length;Ot++){let ee=oe.get(C.textures[Ot]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ot,ee.__webglTexture,et,Ct)}}else if(C!==null&&et!==0){let Ct=oe.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ct.__webglTexture,et)}Z=-1};function Bd(C){let H=oe.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=We.textureFormatReadable(C.format),H.__typeReadable=We.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,et,j,tt,Rt,Vt,Ct=0){if(!(C&&C.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ot=Ot[Vt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let ee=Tt.getBoundFramebuffer(W.READ_FRAMEBUFFER);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,Ot);try{let de=C.textures[Ct],we=de.format,qt=de.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ct);let Se=Bd(de);if(Se.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-j&&et>=0&&et<=C.height-tt&&W.readPixels(H,et,j,tt,St.convert(we),St.convert(qt),Rt)}finally{Tt.bindFramebuffer(W.READ_FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(C,H,et,j,tt,Rt,Vt,Ct=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ot=Ot[Vt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if(H>=0&&H<=C.width-j&&et>=0&&et<=C.height-tt){let ee=Tt.getBoundFramebuffer(W.READ_FRAMEBUFFER);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,Ot);let de=C.textures[Ct],we=de.format,qt=de.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ct);let Se=Bd(de);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let an=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,an),W.bufferData(W.PIXEL_PACK_BUFFER,Rt.byteLength,W.STREAM_READ),W.readPixels(H,et,j,tt,St.convert(we),St.convert(qt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(W.READ_FRAMEBUFFER,ee);let qe=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await fp(W,qe,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,an),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Rt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(an),W.deleteSync(qe),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,et=0){let j=Math.pow(2,-et),tt=Math.floor(C.image.width*j),Rt=Math.floor(C.image.height*j),Vt=H!==null?H.x:0,Ct=H!==null?H.y:0;ue.setTexture2D(C,0),Tt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,et,0,0,Vt,Ct,tt,Rt),Tt.unbindTexture()},this.copyTextureToTexture=function(C,H,et=null,j=null,tt=0,Rt=0){let Vt,Ct,Ot,ee,de,we,qt,Se,an,qe=C.isCompressedTexture?C.mipmaps[Rt]:C.image;if(et!==null)Vt=et.max.x-et.min.x,Ct=et.max.y-et.min.y,Ot=et.isBox3?et.max.z-et.min.z:1,ee=et.min.x,de=et.min.y,we=et.isBox3?et.min.z:0;else{let Ne=Math.pow(2,-tt);Vt=Math.floor(C.width*Ne),Ct=Math.floor(C.height*Ne),C.isDataArrayTexture?Ot=qe.depth:C.isData3DTexture?Ot=Math.floor(qe.depth*Ne):Ot=1,ee=0,de=0,we=0}j!==null?(qt=j.x,Se=j.y,an=j.z):(qt=0,Se=0,an=0);let Xe=St.convert(H.format),Mn=St.convert(H.type),Ht;H.isData3DTexture?(ue.setTexture3D(H,0),Ht=W.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ue.setTexture2DArray(H,0),Ht=W.TEXTURE_2D_ARRAY):(ue.setTexture2D(H,0),Ht=W.TEXTURE_2D),Tt.activeTexture(W.TEXTURE0),Tt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,H.flipY),Tt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Tt.pixelStorei(W.UNPACK_ALIGNMENT,H.unpackAlignment);let In=Tt.getParameter(W.UNPACK_ROW_LENGTH),Be=Tt.getParameter(W.UNPACK_IMAGE_HEIGHT),Us=Tt.getParameter(W.UNPACK_SKIP_PIXELS),Sn=Tt.getParameter(W.UNPACK_SKIP_ROWS),Uo=Tt.getParameter(W.UNPACK_SKIP_IMAGES);Tt.pixelStorei(W.UNPACK_ROW_LENGTH,qe.width),Tt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,qe.height),Tt.pixelStorei(W.UNPACK_SKIP_PIXELS,ee),Tt.pixelStorei(W.UNPACK_SKIP_ROWS,de),Tt.pixelStorei(W.UNPACK_SKIP_IMAGES,we);let cs=C.isDataArrayTexture||C.isData3DTexture,Fs=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let Ne=oe.get(C),xn=oe.get(H),pi=oe.get(Ne.__renderTarget),Je=oe.get(xn.__renderTarget);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,pi.__webglFramebuffer),Tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let mn=0;mn<Ot;mn++)cs&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,oe.get(C).__webglTexture,tt,we+mn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,oe.get(H).__webglTexture,Rt,an+mn)),W.blitFramebuffer(ee,de,ee+Vt,de+Ct,qt,Se,qt+Vt,Se+Ct,W.DEPTH_BUFFER_BIT,W.NEAREST);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(tt!==0||C.isRenderTargetTexture||oe.has(C)){let Ne=oe.get(C),xn=oe.get(H);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,q),Tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,J);for(let pi=0;pi<Ot;pi++)cs?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ne.__webglTexture,tt,we+pi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ne.__webglTexture,tt),Fs?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xn.__webglTexture,Rt,an+pi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xn.__webglTexture,Rt),tt!==0?W.blitFramebuffer(ee,de,ee+Vt,de+Ct,qt,Se,qt+Vt,Se+Ct,W.COLOR_BUFFER_BIT,W.NEAREST):Fs?W.copyTexSubImage3D(Ht,Rt,qt,Se,an+pi,ee,de,Vt,Ct):W.copyTexSubImage2D(Ht,Rt,qt,Se,ee,de,Vt,Ct);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Fs?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(Ht,Rt,qt,Se,an,Vt,Ct,Ot,Xe,Mn,qe.data):H.isCompressedArrayTexture?W.compressedTexSubImage3D(Ht,Rt,qt,Se,an,qe.width,qe.height,Ot,Xe,qe.data):W.texSubImage3D(Ht,Rt,qt,Se,an,Vt,Ct,Ot,Xe,Mn,qe):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Rt,qt,Se,Vt,Ct,Xe,Mn,qe.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Rt,qt,Se,qe.width,qe.height,Xe,qe.data):W.texSubImage2D(W.TEXTURE_2D,Rt,qt,Se,Vt,Ct,Xe,Mn,qe);Tt.pixelStorei(W.UNPACK_ROW_LENGTH,In),Tt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Be),Tt.pixelStorei(W.UNPACK_SKIP_PIXELS,Us),Tt.pixelStorei(W.UNPACK_SKIP_ROWS,Sn),Tt.pixelStorei(W.UNPACK_SKIP_IMAGES,Uo),Rt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&W.generateMipmap(Ht),Tt.unbindTexture()},this.initRenderTarget=function(C){oe.get(C).__webglFramebuffer===void 0&&ue.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ue.setTextureCube(C,0):C.isData3DTexture?ue.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ue.setTexture2DArray(C,0):ue.setTexture2D(C,0),Tt.unbindTexture()},this.resetState=function(){Q=0,X=0,nt=null,Tt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var Xc=class extends Zn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ke;t.deleteAttribute("uv");let e=new on({side:vn}),n=new on,s=new ts(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Zt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ws(t,n,6),o=new un;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Zt(t,aa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Zt(t,aa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Zt(t,aa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Zt(t,aa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let p=new Zt(t,aa(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let f=new Zt(t,aa(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function aa(i){return new Qa({color:0,emissive:16777215,emissiveIntensity:i})}var Pn="#c98a5a",Fn="#d99a6c",Hn="#a9683f",vo="#eab58c",ir="#b87748",Vi={waiter:{sk:Pn,hair:"curly",hc:"#2e1510",stub:1,fit:"vest",vest:"#c1301f",top:"#fff3dc",pants:"#2b2f4a",bw:.27,h:1.06},boss:{sk:Fn,fw:1.03,jw:1.05,fem:1,hij:"#f0752e",hij2:"#ffb35c",fit:"gown",top:"#1f8a80",trim:"#f3bf4a",apron:"#fbeccb",bw:.33},coal:{sk:Hn,old:1,ns:1.15,long:.05,hat:"imma",hatc:"#f6ecd6",beard:"#f1ece4",eye:"happy",fit:"gala",top:"#4a7298",trim:"#24344a",bw:.31},regular:{sk:Fn,fw:1.05,jw:1.12,ns:1.15,fem:1,hij:"#7d4aa6",hij2:"#e9d9f3",gl:"#b9791f",fit:"gown",top:"#5a3474",trim:"#d9b45a",bw:.33},miser:{sk:Fn,thin:1,wisp:1,old:1,ns:1.35,jw:.92,hair:"sides",hc:"#d8d2ca",gl:"#6b4a2a",must:"thin",mc:"#e0dad2",fit:"suit",top:"#8a7648",tie:"#8a2432",pants:"#5b4038",bw:.25,sad:1},hurry:{sk:vo,fem:1,hair:"bob",hc:"#5a2416",fit:"suit",top:"#e0a51f",pants:"#2f3a5c",shoe:"#a8302a",bw:.26},dither:{sk:Pn,hair:"short",hc:"#3a1d12",gl:"#2a1a26",fit:"tee",top:"#2fa89f",stripe:"#fff1d6",short:1,pants:"#5b6a8a",shoe:"#f0f0ea",bw:.27},n1:{sk:Hn,fw:1.05,jw:1.12,ns:1.2,hair:"short",hc:"#1f1210",must:"thick",mc:"#1f1210",fit:"shirt",top:"#5f9650",bw:.33,pants:"#4a4038"},n3:{sk:Pn,hat:"wool",hatc:"#b8342c",fit:"gala",top:"#9fb0bd",trim:"#4a5a66",must:"thick",mc:"#9a9088",bw:.3},n5:{sk:Fn,hair:"slick",hc:"#6a3a1a",beard:"#6a3a1a",fit:"shirt",top:"#3f66b4",bw:.3,pants:"#3a4048"},n6:{sk:Hn,ns:.85,jw:.95,hair:"short",hc:"#1a1010",fit:"tee",top:"#e04a30",stripe:"#f6e9d0",short:1,bw:.27,pants:"#33415a",shoe:"#f0f0ea"},guest:{sk:vo,fem:1,hair:"updo",hc:"#8a2a18",fit:"gown",top:"#cc2a5a",trim:"#f3bf4a",bw:.29,ear:"#f5c04a",flower:1},seller:{sk:ir,hat:"cap",hatc:"#2f86ba",hair:"sides",hc:"#3a1d12",stub:1,fit:"shirt",top:"#ee8f2c",trim:"#fff1d6",pants:"#4a5a3a",bw:.31},dj:{sk:Pn,hair:"curly",hc:"#1f1210",gl:"dark",must:"thin",mc:"#1f1210",fit:"track",top:"#17a8a6",pants:"#5a2a9a",shoe:"#ffffff",bw:.3,band:"#ff4f93"},n2:{sk:Fn,fem:1,hij:"#2f9c96",hij2:"#c8efe6",fit:"gown",top:"#b4482f",trim:"#f3bf4a",bw:.3},n4:{sk:ir,fem:1,hair:"curly",hc:"#3a1a14",fit:"tee",top:"#f5a83c",pants:"#7a2c50",short:1,bw:.25,ear:"#fff1d6"},groom:{sk:Pn,hair:"slick",hc:"#1f1210",stub:1,fit:"suit",top:"#262a44",tie:"#d42c3c",pants:"#1c1f30",shoe:"#15121a",bw:.31,rose:1},bride:{sk:vo,fem:1,hair:"updo",hc:"#4a2014",fit:"gown",wide:1,top:"#fffdf8",trim:"#e6c25a",bw:.26,ear:"#f7e6b0",veil:1},amthal:{sk:Hn,fw:1.05,jw:1.12,ns:1.1,fem:1,hij:"#33283c",hij2:"#f0a32e",fit:"gown",top:"#d83d70",trim:"#f3bf4a",bw:.35,ear:"#f5c04a"},beg:{sk:ir,old:1,hat:"wool",hatc:"#7a6a55",beard:"#cfc8c0",fit:"gala",top:"#94836a",trim:"#5b4a38",bw:.28,sad:1},hawi:{sk:Hn,hat:"fez",hatc:"#b0202a",must:"thick",mc:"#1f1210",fit:"suit",top:"#702c94",tie:"#f3bf4a",pants:"#2a1a3a",bw:.3,hair:"low",hc:"#1f1210"},drum:{sk:ir,hat:"imma",hatc:"#f7ecd0",must:"thick",mc:"#2a1512",fit:"gala",top:"#f3e6cc",trim:"#a8302a",bw:.32},miz:{sk:Hn,hat:"imma",hatc:"#f7ecd0",must:"thin",mc:"#2a1512",fit:"gala",top:"#3f8a62",trim:"#f3bf4a",bw:.3},kid:{sk:Pn,ns:.7,jw:.95,hair:"short",hc:"#2e1510",fit:"tee",top:"#e04a30",short:1,pants:"#2f6f9c",bw:.27,h:.68},x1:{sk:Fn,fem:1,hij:"#e58aa8",hij2:"#fff1d6",fit:"gown",top:"#6452a0",trim:"#f3e2b0",bw:.28},x2:{sk:Hn,jw:1.12,long:.02,hair:"sides",hc:"#2a1a14",beard:"#2a1a14",fit:"shirt",top:"#d2aa4c",trim:"#5b2f1c",pants:"#3a3a48",bw:.34},x3:{sk:vo,fem:1,hair:"bob",hc:"#1f1210",fit:"tee",top:"#e85c80",short:1,pants:"#3f5a8a",bw:.25,ear:"#ffd34d",shoe:"#ffffff"},x4:{sk:Fn,fem:1,hij:"#f4efe6",hij2:"#d8c8a8",gl:"#6b4a2a",fit:"gown",top:"#435a70",trim:"#c9b48a",bw:.33},x5:{sk:Pn,hat:"cap",hatc:"#c9302f",hair:"sides",hc:"#2a1512",fit:"tee",top:"#38477a",short:1,pants:"#8a7a5a",shoe:"#f0f0ea",bw:.28},x6:{sk:Fn,hair:"slick",hc:"#2a1a14",must:"thick",mc:"#2a1a14",fit:"suit",top:"#46708e",tie:"#c9a24a",pants:"#2f4458",bw:.3},x7:{sk:vo,fem:1,hair:"curly",hc:"#8a3a1c",fit:"shirt",top:"#3fae94",trim:"#fff1d6",pants:"#4a3a5a",bw:.26,ear:"#f5c04a",gl:"#2a1a26"},x8:{sk:Hn,hair:"short",hc:"#14100e",fit:"tee",top:"#f5c93f",stripe:"#2f2f3a",short:1,pants:"#3a4a6a",shoe:"#ffffff",bw:.27},star:{sk:Fn,hair:"slick",hc:"#1a1210",gl:"dark",must:"thin",mc:"#1a1210",fit:"suit",top:"#f7f1e2",tie:"#c22f22",pants:"#f1e9d6",shoe:"#2a1a12",bw:.3,rose:1,h:1.05},sup:{sk:Pn,hat:"cap",hatc:"#6b3416",hair:"sides",hc:"#2a1512",must:"thin",mc:"#2a1512",fit:"shirt",top:"#d2933c",trim:"#fff1d6",pants:"#4a3a2a",bw:.3},gam:{sk:Fn,fem:1,hij:"#c9427a",hij2:"#ffe9b0",gl:"#8a5a2a",fit:"gown",top:"#2f7480",trim:"#f3bf4a",bw:.33},ara:{sk:Hn,hat:"wool",hatc:"#2f86ba",must:"thick",mc:"#4a3a30",fit:"shirt",top:"#e04a30",trim:"#ffe36a",pants:"#3a3a5a",bw:.3},gas:{sk:Pn,hat:"cap",hatc:"#e06a2a",hair:"sides",hc:"#2a1512",must:"thick",mc:"#2a1512",fit:"shirt",top:"#4378b4",trim:"#fff1d6",pants:"#2f3a5c",bw:.31},roba:{sk:Hn,hat:"wool",hatc:"#5a6a7a",must:"thin",mc:"#8a8078",stub:1,fit:"shirt",top:"#86754f",pants:"#4a4038",bw:.3},karo:{sk:ir,hat:"imma",hatc:"#f3ecd8",must:"thick",mc:"#2a1512",fit:"gala",top:"#3f9a62",trim:"#f3e2b0",bw:.32},veg:{sk:Pn,hat:"wool",hatc:"#a8302a",must:"thick",mc:"#4a3a30",fit:"gala",top:"#d4954e",trim:"#5b2f1c",bw:.32},erk:{sk:Hn,hat:"fez",hatc:"#b0202a",hair:"low",hc:"#1f1210",must:"thick",mc:"#1f1210",fit:"gala",top:"#fbf4e4",trim:"#c9302f",bw:.3},fol:{sk:Fn,fem:1,hij:"#f7f3ea",hij2:"#f0a0b8",fit:"gown",top:"#4fa85c",trim:"#fff1d6",bw:.3},candy:{sk:Pn,hat:"cap",hatc:"#f27fb0",hair:"sides",hc:"#2a1512",fit:"tee",top:"#fff1f6",stripe:"#f27fb0",short:1,pants:"#5b6a8a",bw:.29},oil:{sk:Hn,hat:"wool",hatc:"#5b7a4a",beard:"#4a3a30",fit:"gala",top:"#6f8296",trim:"#2f3a4a",bw:.32},lift:{sk:ir,hat:"imma",hatc:"#f7ecd0",beard:"#e8e2da",fit:"gala",top:"#b85680",trim:"#fff1d6",bw:.3},samir:{sk:Pn,hair:"fade",hc:"#241410",must:"thin",mc:"#241410",fit:"vest",vest:"#1f7a66",top:"#fff3dc",pants:"#3a2c28",bw:.3},dahab:{sk:ir,hat:"wool",hatc:"#2f3a5c",stub:1,hair:"low",hc:"#2a1512",fit:"shirt",top:"#8a3a2c",trim:"#f3bf4a",pants:"#3a3a48",bw:.32},awatef:{sk:Fn,fem:1,hij:"#2f6f9c",hij2:"#ffe9b0",gl:"#2a1a26",fit:"suit",top:"#a8436a",tie:"#fff1d6",pants:"#2f2a3c",bw:.28},hay:{sk:Fn,fw:1.05,jw:1.1,ns:1.2,hair:"sides",hc:"#3a2a22",gl:"#4a2e1c",must:"thick",mc:"#2a1a14",fit:"shirt",top:"#a9c8dc",trim:"#ffffff",pants:"#5b4a3a",bw:.33},seha:{sk:Fn,fem:1,hij:"#2f8f8a",hij2:"#d8f0ea",gl:"#2a3a4a",fit:"suit",top:"#fbfaf5",tie:"#8fd0c4",pants:"#3a5a6a",shoe:"#ffffff",bw:.28},kahr:{sk:Pn,hat:"cap",hatc:"#f0b41e",hair:"sides",hc:"#2a1512",must:"thin",mc:"#2a1512",fit:"vest",vest:"#f08a1e",top:"#3f6a94",pants:"#2f3a5c",bw:.3},dabet:{sk:Pn,jw:1.08,hat:"cap",hatc:"#1f2a44",hair:"sides",hc:"#1a1210",must:"thick",mc:"#1a1210",gl:"dark",fit:"suit",top:"#24365c",tie:"#11151f",pants:"#1c2742",shoe:"#11110f",bw:.32,h:1.05},awad:{sk:Fn,fw:1.05,jw:1.1,ns:1.2,old:1,hat:"wool",hatc:"#f3ead6",gl:"#8a5a2a",beard:"#e8e2da",fit:"gala",top:"#7a5236",trim:"#f3d9a0",bw:.34},nub:{sk:"#7d4a2e",hat:"imma",hatc:"#ffffff",must:"thin",mc:"#1a1210",fit:"gala",top:"#fdfbf4",trim:"#2f9c96",bw:.29,h:1.04},nub2:{sk:"#8a5434",hat:"imma",hatc:"#ffffff",stub:1,fit:"gala",top:"#fdfbf4",trim:"#e0562e",bw:.28,h:1.02},shaby:{sk:Pn,hair:"slick",hc:"#1a1210",gl:"dark",must:"thin",mc:"#1a1210",fit:"suit",top:"#8f2c9c",tie:"#f3bf4a",pants:"#2a1a3a",shoe:"#ffffff",bw:.31,rose:1},gor:{sk:"#26221f",hair:"low",hc:"#0d0b0b",fit:"tee",top:"#141212",pants:"#141212",shoe:"#1c1918",bw:.36,h:1.36},askari:{sk:Hn,hat:"cap",hatc:"#111318",fit:"shirt",top:"#17181c",pants:"#141519",bw:.28},askari2:{sk:Hn,hat:"cap",hatc:"#111318",fit:"shirt",top:"#17181c",pants:"#141519",bw:.29},bol:{sk:Pn,hat:"cap",hatc:"#f2b22c",hair:"low",hc:"#2a1512",fit:"tee",top:"#e0562e",stripe:"#ffe36a",short:1,pants:"#33415a",shoe:"#ffffff",bw:.27}};var ws=(i,t)=>{let e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)},nd={},yy=[],n0=(i,t,e)=>{let n=new dn;return n.flipY=!1,n.anisotropy=4,t&&(n.colorSpace=Qe),e&&(n.wrapS=n.wrapT=An),n.keep=1,yy.push(createImageBitmap(new Blob([ws(i,Uint8Array)]),{imageOrientation:"flipY"}).then(s=>{n.image=s,n.needsUpdate=!0})),n},i0=i=>!!(window.HUM&&HUM[i]);function s0(i){if(nd[i])return nd[i];let t=HUM[i],e=t.J,n=t.parts.map(s=>{let r=new ke;if(r.setAttribute("position",new be(ws(s.p,Float32Array),3)),r.setAttribute("normal",new be(ws(s.N,Float32Array),3)),r.setAttribute("uv",new be(ws(s.u,Float32Array),2)),r.setAttribute("skinIndex",new be(ws(s.si,Uint8Array),4)),r.setAttribute("skinWeight",new be(ws(s.sw,Float32Array),4)),s.ao){let o=ws(s.ao,Uint8Array),l=new Float32Array(o.length*3),c=s.kind==="skin";for(let h=0;h<o.length;h++){let u=o[h]/255;l[h*3]=c?u**.75:u,l[h*3+1]=u,l[h*3+2]=c?u**1.15:u}r.setAttribute("color",new be(l,3))}r.setIndex(new be(ws(s.i,Uint32Array),1)),r.boundingSphere=new Nn(new O(0,1,0),3);let a=new on({color:s.col||"#fff",roughness:s.rough??.8,vertexColors:!!s.ao,map:s.tex?n0(s.tex,1):null,normalMap:s.nm?n0(s.nm):null});return a.keep=1,/eyeb/.test(s.kind)&&(a.vertexColors=!1),s.kind==="hair"&&(a.alphaTest=.3,a.alphaToCoverage=!0,a.side=Ee),/eye/.test(s.kind)&&(a.transparent=!0,a.alphaTest=.03,s.kind!=="eyes"&&(a.depthWrite=!1,a.side=Ee)),s.side&&(a.side=Ee),{G:r,m:a,kind:s.kind,n:s.i.length/16}});return nd[i]={parts:n,J:e,tris:n.reduce((s,r)=>s+r.n,0)}}var ss=i=>new O(...i),qc=new O(0,-1,0);function id(i,t,e,n){let s={},r={};e.forEach(a=>{s[a]=ss(n[a]),r[a]=new sn});for(let a of"LR")r["a"+a].setFromUnitVectors(qc,ss(n["f"+a]).sub(ss(n["a"+a])).normalize()),r["f"+a].setFromUnitVectors(qc,ss(n["h"+a]).sub(ss(n["f"+a])).normalize()),r["h"+a].copy(r["f"+a]),r["t"+a].setFromUnitVectors(qc,ss(n["s"+a]).sub(ss(n["t"+a])).normalize()),r["s"+a].setFromUnitVectors(qc,ss(n["o"+a]).sub(ss(n["s"+a])).normalize());e.forEach(a=>{let o=t[a];if(!o)return;i[o].add(i[a]);let l=r[o].clone().invert();i[a].position.copy(s[a]).sub(s[o]).applyQuaternion(l),i[a].quaternion.copy(l).multiply(r[a])}),i.root.updateMatrixWorld(!0)}var oa=(i,t,e)=>new O(i,t,e),As=Math.sin,o0=(i,t,e)=>Math.min(e,Math.max(t,i)),r0=(i,t,e)=>(e=o0((e-i)/(t-i),0,1),e*e*e*(e*(6*e-15)+10)),sd=(i,t,e,n,s)=>r0(i,t,s)*(1-r0(e,n,s)),Wn=Math.random,Yc={offer:{R:[[.21,-.27,.33],[.25,.18,1],[.15,1,-.15]],w:3},both:{R:[[.22,-.27,.31],[.05,.28,1],[-.45,.8,0]],L:1,w:3},self:{R:[[.035,-.17,.185],[-.95,.22,.12],[.05,0,-1]],w:1.2},tell:{R:[[.19,-.22,.31],[-.1,.55,.85],[-.95,.1,.1]],w:3},left:{L:[[.21,-.26,.32],[.25,.2,1],[.1,1,-.1]],w:2},away:{R:[[.31,-.17,.26],[.5,.5,.7],[.15,.75,.6]],w:1.2},frame:{R:[[.14,-.25,.33],[-.05,.45,.9],[-.98,.05,0]],L:1,w:1.6},up:{R:[[.23,-.06,.25],[-.05,.95,.3],[-.75,0,.6]],w:.9}},l0=Object.keys(Yc),vy=l0.reduce((i,t)=>i+Yc[t].w,0),by=i=>{for(let t=0;t<6;t++){let e=Wn()*vy;for(let n of l0)if((e-=Yc[n].w)<=0){if(n!==i)return n;break}}return"offer"},a0={side:[[.235,-.6,.07]],clasp:[[.045,-.4,.22],[-.8,-.45,.35],[-.2,.1,-1]],hip:[[.2,-.4,.03]]};function c0(i,t,e,n){let s=i.gs=i.gs||{k:null,t:0,d:.15+Wn()*.3,n:1.5+Wn()*2,nt:9,a:0,l:0,lt:0,tw:0},{reach:r,H:a,palm:o,hq:l,sh:c}=n;if(s.t+=t,s.a+=((n.talk?1:0)-s.a)*(1-Math.exp(-t*5)),s.t>=s.d){let _=s.k&&Wn()<.5;s.last=s.k||s.last,s.t=0,!n.talk||_?(s.k=null,s.d=n.talk?.35+Wn()*.8:.25):(s.k=by(s.last),s.d=1.35+Wn()*1.15,s.s=.82+Wn()*.3,s.b=Wn()<.6?1:2,s.til=(Wn()-.5)*.12,s.yw=(Wn()-.5)*.14,s.nd=Wn()<.75?1:.3)}let h=s.k&&Yc[s.k],u=s.t/s.d,p=h?sd(0,.36,.66,1,u):0,f=h?As(o0((u-.3)/.4,0,1)*Math.PI*2*s.b)*.022*p:0,m=n.sit?null:a0[i.rest]||a0.side;for(let _ of"RL"){let M=_==="L"?1:-1,A=h&&(_==="R"||h.L===1?h.R:h.L),b=0;if(A){let I=A[0],w=n.sit?[.15,.77-c,.36]:m[0],x=s.s,y=w[0]+(I[0]*x-w[0])*p+As(Math.PI*p)*.03,D=w[1]+(I[1]*(2-x)-w[1])*p,R=w[2]+(I[2]*x-w[2])*p+As(Math.PI*p)*.06;p>.02&&(b=1,r(_,M*(y+f*.3),c+D-Math.abs(f)*.5+f,R,15,M*.3),p>.16&&(a[_]=o(_,oa(M*A[1][0],A[1][1]+f*5,A[1][2]),oa(M*A[2][0],A[2][1],A[2][2]),l[_])))}if(!b&&m&&m.length>1){let I=_==="R"?0:-.022,w=_==="R"?.018:0;r(_,M*(m[0][0]+(h?.055*p:0)),c+m[0][1]+I+(h?.035*p:0),m[0][2]+w,7,M*.6),a[_]=o(_,oa(M*m[1][0],m[1][1],m[1][2]),oa(M*m[2][0],m[2][1],m[2][2]),l[_])}if(!b&&i.rest==="hip"&&_==="L"&&!n.sit){let I=i.A;r("L",I.sx+.02,I.hip+.115,.035,8,1.4,.3,-.3),a.L=o("L",oa(-.5,-.45,.75),oa(-1,0,0),l.L)}}let v=i.t,g=i.seed*20;if(h){let _=sd(.22,.38,.42,.62,u)*s.nd;e.head[0]+=_*.075-.02*p,e.head[2]+=s.til*p,e.head[1]+=s.yw*p,e.spine[0]+=.035*p,e.spine[1]+=(h.L===1?0:h.R?.05:-.05)*p,i.br=(s.nd>.5?.006:.001)*sd(.15,.3,.5,.8,u)}else i.br=0;if(s.a>.01&&(e.head[0]+=(As(v*3.1+g)*.012+As(v*5.3+g*2)*.008)*s.a,e.head[1]+=As(v*1.3+g)*.03*s.a),n.hear){s.n-=t,s.nt+=t,s.n<0&&(s.n=2.4+Wn()*3,s.nt=0,s.nk=1+(Wn()<.5),s.na=.05+Wn()*.04);let _=.62*(s.nk||1);s.nt<_&&(e.head[0]+=As(s.nt/.62*Math.PI)**2*s.na),e.head[2]+=As(v*.43+g)*.035,e.spine[0]+=.02}}var On=(i,t,e)=>new O(i,t,e),ae=Math.sin,sr=Math.cos,rs=(i,t,e)=>Math.min(e,Math.max(t,i)),Ze=(i,t,e)=>(e=rs((e-i)/(t-i),0,1),e*e*(3-2*e)),je=(i,t,e)=>i+(t-i)*e,la=new sn,h0=new sn,f0=new sn,d0=new te,My=On(),Sy=On(),Pe=On(),ze=On(),Es=On(),rr=On(),Rs=On(),bo=On(),Ty=new yn(0,0,0,"YXZ"),aS=On(0,1,0),Zc={};function u0(i){let t=i.J,e=(n,s)=>On(...t[n]).distanceTo(On(...t[s]));i.A={l1:e("aL","fL"),l2:e("fL","hL"),t:e("tL","sL"),s:e("sL","oL"),hip:t.tL[1],ank:t.oL[1],sho:t.aL[1],sx:Math.abs(t.aL[0]),my:t.pup[1]-.078,mz:t.pup[2]+.045},i.ik={};for(let n of"LR")i.ik[n]={w:0,T:On(n==="L"?.25:-.25,t.aL[1]-.45,.1),g:null,h:null,hw:0,H:new sn,pole:On()};i.seed=Math.random(),i.gt=-1,i.grab=0,i.fem=!!(i.K&&i.K.fem)}var Re=(i,t,e,n)=>(Rs.copy(t).normalize().negate(),rr.copy(e).multiplyScalar(i==="L"?-1:1),rr.addScaledVector(Rs,-rr.dot(Rs)).normalize(),bo.crossVectors(rr,Rs),n.setFromRotationMatrix(d0.makeBasis(rr,Rs,bo)));function wy(i,t,e){let n=i.ik[t],s=i.b,r=i.A,a=s["a"+t],o=s["f"+t],l=s["h"+t],c=1-Math.exp(-e*(n.k||13));if(n.g&&(n.w<.02?n.T.copy(n.g):n.T.lerp(n.g,c)),n.w+=((n.g?1:0)-n.w)*(1-Math.exp(-e*9)),n.w<.01){n.hw=0;return}let h=r.l2+(n.h?0:.06),u=My.copy(n.T);n.h&&u.addScaledVector(Es.set(0,-1,0).applyQuaternion(n.hw<.05?n.h:n.H),-.082),u.sub(s.root.position).applyQuaternion(la.copy(s.root.quaternion).invert()).sub(s.spine.position).applyQuaternion(h0.copy(s.spine.quaternion).invert()).sub(a.position),d=rs(u.length(),.09,r.l1+h-.012),T0=Sy.copy(u).normalize(),ca=rs((r.l1*r.l1+d*d-h*h)/(2*r.l1*d),-1,1),al=Math.acos(ca),fl=Math.PI-Math.acos(rs((r.l1*r.l1+h*h-d*d)/(2*r.l1*h),-1,1));let p=t==="L"?1:-1,f=Pe.set(p*.55,-.8,-.45).add(n.pole);f.addScaledVector(T0,-f.dot(T0)).normalize();let m=ze.copy(T0).multiplyScalar(sr(al)).addScaledVector(f,ae(al));if(bo.copy(T0).multiplyScalar(ae(al)).addScaledVector(f,-sr(al)),Rs.copy(m).negate(),rr.crossVectors(Rs,bo).normalize(),f0.setFromRotationMatrix(d0.makeBasis(rr,Rs,bo)),a.quaternion.slerp(f0,n.w),o.quaternion.slerp(la.setFromEuler(Ty.set(-fl,0,0)),n.w),n.hw+=((n.h?1:0)-n.hw)*(1-Math.exp(-e*9)),n.h&&n.H.slerp(n.h,n.hw<.05?1:c),n.hw>.01){la.copy(s.root.quaternion).multiply(s.spine.quaternion).multiply(a.quaternion).multiply(o.quaternion).invert().multiply(n.H);let v=2*Math.acos(rs(Math.abs(la.w),0,1));v>1.5&&la.slerp(h0.identity(),1-1.5/v),l.quaternion.slerp(la,n.hw*n.w)}}var Ce={L:new sn,R:new sn};function p0(i,t,e){let n=i.b,s=i.A,r={},a=i.t+=t,o=i.pose==="sit",l=(P,T=0,F=0,V=0)=>{r[P]=[T,F,V]},c=i.act,h=i.seed,u=ae(a*1.6+h*6)*.012,p={L:null,R:null},f={L:null,R:null},m=(P,T,F,V,B=13,Y=0,rt=0,Mt=0)=>{let ft=i.ik[P];p[P]=On(T,F,V),ft.k=B,ft.pole.set(Y,rt,Mt)},v=9,g=0,_=0,M=0,A=0,b=.605,I=o?b-s.hip:0,w=s.sho+I,x=s.my+I,y=o?0:Ze(.05,.7,i.sp),D=ae(a*.37+h*20),R=ae(a*.31+h*9)*ae(a*.19+h*4);l("spine",u+.02,R*.06,-D*.018),l("head",-u*.6,R*.34,D*.02),l("aL",.05,0,.11+u),l("aR",.05,0,-.11-u),l("fL",-.26),l("fR",-.26),l("hL",-.08),l("hR",-.08);let U=Ze(-.2,.2,D);if(l("tL",-.05-.13*U,.1,.055+.03*U),l("tR",-.05-.13*(1-U),-.1,-.055-.03*(1-U)),l("sL",.07+.22*U),l("sR",.07+.22*(1-U)),A=D*.012,_=0,y>.01){let P=Ze(2.6,4.2,i.sp),T=je(.3,.52,Ze(.5,3,i.sp))*(i.fem||i.gown?.9:1),F=je(.6,.46,P),V=(s.t+s.s)*1.1;i.ph+=t*i.sp/(2*V*ae(T))*2*F*Math.PI,isFinite(i.ph)||(i.ph=0),v=60;let B=(ft,lt)=>{let Nt=((i.ph/6.2832+lt)%1+1)%1,Bt,Wt,fe;if(Nt<F){let mt=Nt/F;Bt=je(T,-T*.92,mt),Wt=.1+.16*ae(Math.PI*rs(mt*2.2,0,1))+Ze(.72,1,mt)*.42;let gt=Ze(.62,1,mt)*.62;fe=-(-Bt+Wt)+gt-(1-Ze(0,.14,mt))*.26}else{let mt=(Nt-F)/(1-F);Bt=je(-T*.92,T*1.06,Ze(0,.92,mt)),Wt=je(.52,.12,mt)+ae(Math.PI*rs(mt*1.12,0,1))*je(.62,1.05,P),fe=-(-Bt+Wt)*je(.35,1,mt)+je(.42,-.26,Ze(.1,.8,mt))}let it=r["t"+ft];r["t"+ft]=[je(it[0],-Bt,y),it[1]*(1-y*.6),je(it[2],(ft==="L"?1:-1)*.022,y)],r["s"+ft]=[je(r["s"+ft][0],Wt,y),0,0],r["o"+ft]=[je(0,fe,y),0,0]};B("L",0),B("R",.5);let Y=sr(i.ph),rt=ae(i.ph-.25),Mt=je(.32,.62,Ze(.8,3.4,i.sp));M=-Y*.085*y,A=ae(i.ph)*.022*y,r.spine=[je(.03,.13,P)*y+u,Y*.16*y,-ae(i.ph)*.018*y],r.head=[-.03*y,-Y*.075*y+R*.12,0],r.aL=[Y*Mt*y+.04,0,.12],r.aR=[-Y*Mt*y+.04,0,-.12],r.fL=[-.2-P*.8-Math.max(0,-Y)*.45*y,0,0],r.fR=[-.2-P*.8-Math.max(0,Y)*.45*y,0,0],i.b.root.rotation.x*=.9}if(o){let P=b,T=s.s+s.ank,F=Math.asin(rs((P-T)/s.t,-.25,.5)),V=-(Math.PI/2-F);g=I;let B=i.fem?.05:.16+h*.12,Y=ae(a*.23+h*8),rt=c==="wait"||h>.6?Math.max(0,ae(a*7.5))*.1*(ae(a*.7+h*5)>.1?1:0):0;l("tL",V,B,0),l("tR",V,-B,0),l("sL",-V+.04+.1*h),l("sR",-V+.1*(1-h)),l("oL",-.04-.1*h),l("oR",-.1*(1-h)-rt);let Mt=.02+.07*ae(h*9+a*.11);l("spine",u+Mt,R*.1,Y*.025),l("head",-Mt*.5,R*.4,-Y*.02),m("L",.15,P+.165,.36,7,.5),m("R",-.15,P+.165,.36+Y*.02,7,-.5),f.L=Re("L",Es.set(-.15,-.1,1),Pe.set(0,-1,0),Ce.L),f.R=Re("R",Es.set(.15,-.1,1),Pe.set(0,-1,0),Ce.R)}let z=.845,G=i.cup?i.cup:null;i.grab=i.busy=0;let q=!i.tray;if(o&&c==="wait"&&(m("R",-.14,z,.44,12,-.5),f.R=Re("R",Es.set(.2,-.15-Math.max(0,ae(a*9))*.3,1),Pe.set(0,-1,0),Ce.R),m("L",.12,z,.42,8,.5),r.spine[0]+=.11,r.head[0]-=.04),c==="call"){let P=ae(a*8);m("R",-.3+P*.09,w+.52,.16,16,-.4,.3),f.R=Re("R",Es.set(P*.35,1,.1),Pe.set(0,.1,1),Ce.R),r.spine[2]=.07,r.head[0]-=.1,o&&(r.spine[0]=-.02)}if(c==="drink"){let P=(a+h*9)%9.2/6.4,T=.1,F=.22,V=.36,B=.5,Y=.62,rt=G||Es.set(-.03,z+.03,.5),Mt=Ze(F,V,P)*(1-Ze(B,Y,P));if(P>T&&P<.7){i.busy=1;let ft=je(rt.x,0,Mt),lt=je(rt.y+.045,x-.04,Mt)+ae(Math.PI*Mt)*.03,Nt=je(rt.z-.035,s.mz+.075,Mt);m("R",ft-.058,lt-.01,Nt+.012,15,-.35,-.1);let Bt=Mt*Ze(.9,1,Mt)*.35;f.R=Re("R",Pe.set(.55,.1+Bt,.8),ze.set(1,0,-.35),Ce.R),i.grab=P>F-.02&&P<Y+.02?1:0,i.tilt=Ze(V-.03,V+.05,P)*(1-Ze(B-.04,B+.02,P)),r.head[0]+=-.13*i.tilt+.06*(1-Mt),r.head[1]*=1-Mt,r.spine[0]+=.1*(1-Mt)*Ze(T,F,P)*(1-Ze(Y,.7,P))}P>.7&&(r.head[0]-=.03)}if(c==="smoke"){let P=(a*.22+h)%1,T=Ze(.05,.2,P)*(1-Ze(.45,.6,P));m("R",je(-.16,-.072,T),je(z-.02,x-.175,T),je(.34,s.mz+.11,T),11,-.4),f.R=Re("R",Pe.set(.6,.3,.6),ze.set(1,0,-.3),Ce.R),r.head[0]-=Ze(.5,.62,P)*(1-Ze(.8,.95,P))*.16,r.spine[0]-=.05,i.puffT=P>.55&&P<.75}let J=(c==="chat"||c==="drink"&&(a+h*9)%9.2/6.4>.74)&&i.talk>0||c==="talk";if((J||c==="chat"||c==="hear"||i.gs&&i.gs.k)&&!i.busy&&!i.tray&&c0(i,t,r,{reach:m,H:f,palm:Re,hq:Ce,sit:o,sh:w,talk:J,hear:!J}),c==="fan"){let P=ae(a*9.5);r.spine=[.24,-.1+P*.03,0],r.head[0]=.12,m("R",-.08+P*.12,w-.36,.46,30,-.4),f.R=Re("R",Pe.set(.4,-.2,1),ze.set(1,P*.3,0),Ce.R),m("L",.19,s.hip+.1,.13,8,.9),f.L=Re("L",Pe.set(-.6,-.4,.5),ze.set(-1,0,0),Ce.L)}if(c==="hip"&&(m("L",s.sx+.02,s.hip+.115,.035,9,1.4,.3,-.3),m("R",-s.sx-.02,s.hip+.115,.035,9,-1.4,.3,-.3),f.L=Re("L",Pe.set(-.5,-.45,.75),ze.set(-1,0,0),Ce.L),f.R=Re("R",Pe.set(.5,-.45,.75),ze.set(1,0,0),Ce.R)),c==="smile"&&(r.head[0]-=.02),c==="wave"){let P=ae(a*6.5);m("L",.34+P*.08,w+.34,.14,16,.5,-.2),f.L=Re("L",Pe.set(P*.4,1,.05),ze.set(0,.05,1),Ce.L),r.head[2]-=.05}if(c==="dance"){let P=ae(a*5.2),T=ae(a*2.6),F=ae(a*5.2+1.2);m("L",.4+P*.06,w+.2+T*.14,.14,18,.7,-.3),m("R",-.4+P*.06,w+.2-T*.14,.14,18,-.7,-.3),f.L=Re("L",Pe.set(.3+F*.4,1,.2),ze.set(0,0,1),Ce.L),f.R=Re("R",Pe.set(-.3+F*.4,1,.2),ze.set(0,0,1),Ce.R),M=T*.22,A=P*.035,r.spine=[.02,-T*.15,-P*.11],r.head=[-.04,T*.16,P*.1];let V=Math.max(0,P),B=Math.max(0,-P);l("tL",-.1-V*.32,.1,.07),l("sL",.18+V*.55),l("tR",-.1-B*.32,-.1,-.07),l("sR",.18+B*.55),r.oL=[-.08-V*.1,0,0],r.oR=[-.08-B*.1,0,0],v=18}if(c==="sing"){let P=ae(a*2.6);m("R",-.045,x-.055,s.mz+.11,14,-.5),f.R=Re("R",Pe.set(.5,.5,.5),ze.set(.8,0,-.5),Ce.R),m("L",.42+P*.07,w-.1+ae(a*1.7)*.16,.26,7,.4,-.4),f.L=Re("L",Pe.set(.4,.4,.7),ze.set(-.2,1,.1),Ce.L),r.spine=[-.03,P*.1,P*.05],r.head=[-.1,P*.1,P*.06],v=7}if(c==="drum"){let P=ae(a*10.4),T=i.k==="nub"||i.k==="nub2";T?(m("L",.3,1.05,.3,20,.5),m("R",.1,1.12+P*.02,.4+P*.05,34,-.6)):(m("L",.22,1.2+P*.055,.4,34,.6),m("R",-.22,1.2-P*.055,.4,34,-.6)),f.L=Re("L",Pe.set(-.35,-.2,1),ze.set(0,-1,0),Ce.L),f.R=Re("R",Pe.set(T?.6:.35,-.2,1),ze.set(0,T?0:-1,T?1:0),Ce.R),r.spine[2]=ae(a*5.2)*.05,r.head[0]+=Math.abs(ae(a*5.2))*.05;let F=ae(a*5.2);r.sL[0]+=Math.max(0,F)*.2,r.sR[0]+=Math.max(0,-F)*.2,r.tL[0]-=Math.max(0,F)*.1,r.tR[0]-=Math.max(0,-F)*.1,v=20}if(c==="pipe"&&(m("L",.05,x-.1,s.mz+.24,14,.7),m("R",-.05,x-.17,s.mz+.36,14,-.7),f.L=Re("L",Pe.set(-.8,.3,.5),ze.set(-.3,0,-1),Ce.L),f.R=Re("R",Pe.set(.8,.3,.5),ze.set(.3,0,-1),Ce.R),r.head=[-.06,ae(a*2.6)*.12,0],r.spine[1]=ae(a*2.6)*.08,r.spine[2]=ae(a*5.2)*.03),c==="box"){let P=ae(a*5.2);m("R",-s.sx-.1,w+.2,.06,14,-.9),f.R=Re("R",Pe.set(.4,1,.1),ze.set(1,0,0),Ce.R),m("L",.36,w-.06+P*.14,.28,16,.4),r.spine[2]=P*.05,r.head[0]+=Math.abs(P)*.06}if(c==="clap"||o&&i.clap&&!i.busy&&c!=="smoke"){let P=Math.abs(ae(a*6.6)),T=.032+P*.11;m("L",T,w-.16,.33,30,.6),m("R",-T,w-.16,.33,30,-.6),f.L=Re("L",Pe.set(-.25,.6,.7),ze.set(-1,0,0),Ce.L),f.R=Re("R",Pe.set(.25,.6,.7),ze.set(1,0,0),Ce.R),r.spine[1]=ae(a*3.3)*.04}if(c==="stick"&&(m("R",-.355,.98,.165,20,-.8),f.R=Re("R",Pe.set(.75,0,.65),ze.set(.6,0,-.8),Ce.R)),c==="jar"&&(m("L",.235,.9,.33,16,.8),m("R",-.07,.86,.33,16,-.8),f.L=Re("L",Pe.set(-.35,.35,.8),ze.set(-.9,.1,-.2),Ce.L),f.R=Re("R",Pe.set(.35,.35,.8),ze.set(.9,.1,-.2),Ce.R),r.spine[0]-=.04),c==="cards"&&(m("L",.09,1.1,.34,10,.6),m("R",-.09,1.1,.34,10,-.6),f.L=Re("L",Pe.set(-.5,.6,.5),ze.set(-.7,0,-.7),Ce.L),f.R=Re("R",Pe.set(.5,.6,.5),ze.set(.7,0,-.7),Ce.R)),c==="point"){m("L",s.sx+.02,s.hip+.115,.035,9,1.4,.3,-.3),f.L=Re("L",Pe.set(-.5,-.45,.75),ze.set(-1,0,0),Ce.L);let P=ae(a*2.4)*.03;m("R",-.24,w+.02+P,.3,11,-.4),f.R=Re("R",Pe.set(.2,.9,.4),ze.set(.6,0,.6),Ce.R)}if(c==="show"){let P=ae(a*1.6);m("L",.44,w-.1+P*.05,.28,8,.4,-.3),f.L=Re("L",Pe.set(.6,.15,.7),ze.set(-.1,1,.1),Ce.L),m("R",-.24,w-.22-P*.03,.3,8,-.4),f.R=Re("R",Pe.set(.1,.2,1),ze.set(.2,1,0),Ce.R)}if(Zc[c]&&Zc[c]({p:i,A:s,R:r,H:f,reach:m,palm:Re,hq:Ce,t:a,sd:h,sh:w,my:x,sit:o,S:ae,V:On,mix:je,HP:b}),i.tray){let P=y*ae(i.ph*2)*.008;m("R",-s.sx-(i.tlow,.1),w-(i.tlow?.36:.13)+P,i.tlow?.34:.27,18,-.7,-.5,-.1),f.R=Re("R",Pe.set(-.25,.05,1),ze.set(.05,1,-.05),Ce.R),r.spine[2]-=.02,r.head[1]*=.7}if(i.gt>=0&&i.gw){let P=i.gt,T=i.gw,F=Es.set(-s.sx+.04,w-.02,.33),V=i.gk==="pick"?T:F,B=i.gk==="pick"?F:T;if(i.gk==="take"?0:1){let rt=Ze(.26,.56,P),Mt=je(V.x,B.x,rt),ft=je(V.z,B.z,rt),lt=je(V.y,B.y,rt)+ae(Math.PI*rt)*.06;P<.86&&(m("L",Mt,lt+.02,ft,P<.2?20:26,.4),f.L=Re("L",Pe.set(-.35,-.05,1),ze.set(-1,0,-.2),Ce.L)),i.grab=P>.2&&P<.58?1:0;let Nt=i.gk==="pick"?1-Ze(.3,.6,P):Ze(.24,.5,P)*(1-Ze(.66,.95,P));r.spine[0]+=.26*Nt,r.head[0]+=.1*Nt,i.gk!=="pick"&&(r.tR[0]-=.12*Nt)}else m("L",.13,w-.2,.3,12,.6),f.L=Re("L",Pe.set(-.6,.3,.6),ze.set(-.1,1,-.1),Ce.L),r.spine[0]+=.1,r.head[0]+=.1+Math.max(0,ae(P*14))*.1}if(i.fig&&e[i.fig]){let P=e[i.fig];v=40;for(let T in P)r[T]=P[T].slice();i.fig==="ready"&&(r.spine[1]+=ae(a*4)*.05),p.L=p.R=null,r.oL=[-(r.tL[0]+r.sL[0])*.9,0,0],r.oR=[-(r.tR[0]+r.sR[0])*.9,0,0]}if(i.look){let P=i.worldToLocal(Es.copy(i.look).setY(1.5)),T=rs(Math.atan2(P.x,P.z),-1.15,1.15),F=1-y*.5;r.head[1]=je(r.head[1],T*.62,F*.85),r.spine[1]+=T*.16*F,n.pup.position.x+=(T*.008-n.pup.position.x)*.2}else n.pup.position.x+=(ae(a*.5+h*5)*.003-n.pup.position.x)*.08;!r.oL&&!o&&(r.oL=[-(r.tL[0]+r.sL[0]),0,0],r.oR=[-(r.tR[0]+r.sR[0]),0,0]);let Q=1-Math.exp(-t*v),X=1-Math.exp(-t*Math.max(v,12));for(let P in r){let T=i.R[P],F="tso".includes(P[0])&&P.length===2,V=F?X:Math.min(Q,1-Math.exp(-t*(y>.01?26:v)));for(let B=0;B<3;B++)T[B]+=(r[P][B]-T[B])*V;n[P].rotation.set(T[0],T[1],T[2])}let nt=1-Math.exp(-t*(y>.01?24:9)),Z=i.rr=i.rr||[0,0,0];if(Z[0]+=(_-Z[0])*nt,Z[1]+=(M-Z[1])*nt,Z[2]+=(A-Z[2])*nt,n.root.rotation.set(Z[0],Z[1],Z[2]),!o){let P=T=>{let F=i.R["t"+T][0],V=F+i.R["s"+T][0],B=V+i.R["o"+T][0];return s.t*sr(F)*sr(i.R["t"+T][2])+s.s*sr(V)+s.ank*sr(B)+Math.max(0,ae(B))*.125+Math.max(0,-ae(B))*.055};g=Math.max(P("L"),P("R"))-s.hip,y>.01&&i.sp>2.8&&(g+=Math.max(0,ae(i.ph*2+.6))*.02*Ze(2.8,4.2,i.sp))}i.y+=(g-i.y)*(1-Math.exp(-t*(o||i.was?7:40))),i.was=o||i.was&&Math.abs(g-i.y)>.02,n.root.position.set(0,i.y,0);for(let P of"LR"){let T=n["a"+P];T.p0||(T.p0=T.position.clone());let F=Math.max(0,-Pe.set(0,-1,0).applyQuaternion(T.quaternion).y);T.position.set(T.p0.x-(P==="L"?.018:-.018)*F,T.p0.y-.012*F,T.p0.z)}for(let P of"LR"){let T=i.ik[P];T.g=p[P],T.h=p[P]?f[P]:null,wy(i,P,t)}i.blink-=t,i.blink<-.13&&(i.blink=1.6+Math.random()*4),n.lid.rotation.x+=((i.blink<0?.42:.075)-n.lid.rotation.x)*Math.min(1,t*30),n.brow.position.y=i.browY+(c==="call"?.004:ae(a*.8)*.0012)+(i.br||0)*.5,i.talk-=t,i.op+=((i.mo!=null?i.mo:i.talk>0?Math.max(0,.42+.5*ae(a*13.1+h*9)*ae(a*4.3+1)+.3*ae(a*7.7))*(ae(a*1.7+h*5)>-.82?1:0):0)-i.op)*Math.min(1,t*22),n.jaw.position.y=i.jawY-i.op*.0105,n.jaw.position.z=i.jawZ-i.op*.003}var So=(i,t,e)=>new O(i,t,e),Ay=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),Cs=["root","spine","head","pup","lid","brow","jaw","aL","fL","aR","fR","tL","sL","tR","sR","oL","oR","hL","hR"],rd=Cs.slice(0,15),ad=new on({vertexColors:!0,roughness:.78,metalness:0});ad.keep=1;var od={value:0};ad.onBeforeCompile=i=>{i.uniforms.uDet=od,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float gl;varying float vGl;varying vec3 vOp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGl=gl;vOp=position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vGl;varying vec3 vOp;uniform float uDet;
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 p=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(p),h3(p+vec3(1,0,0)),f.x),mix(h3(p+vec3(0,1,0)),h3(p+vec3(1,1,0)),f.x),f.y),mix(mix(h3(p+vec3(0,0,1)),h3(p+vec3(1,0,1)),f.x),mix(h3(p+vec3(0,1,1)),h3(p+vec3(1,1,1)),f.x),f.y),f.z);}
float hgt(vec3 p,float sk){return sk>.5?(n3(p*520.)*.5+n3(p*240.)*.7+n3(p*60.)*.5)*.00034:(sin(p.y*1500.)*sin((p.x+p.z)*1500.)*.12+n3(p*42.)*1.6+n3(p*vec3(95.,30.,95.))*.9)*.0019;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(uDet>.01&&(vGl<.12||(vGl>.27&&vGl<.33))){float sk=vGl>.2?1.:0.;vec3 dx=dFdx(vOp),dy=dFdy(vOp);float a=hgt(vOp,sk),bx=hgt(vOp+dx,sk)-a,by=hgt(vOp+dy,sk)-a;vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec3 r1=cross(py,normal),r2=cross(normal,px);float dt=dot(px,r1);normal=normalize(abs(dt)*normal-uDet*sign(dt)*(bx*r1+by*r2));}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.14,smoothstep(.35,1.,vGl));float skn=smoothstep(.2,.28,vGl)*(1.-smoothstep(.32,.4,vGl));roughnessFactor=mix(roughnessFactor,.56,skn);").replace("#include <opaque_fragment>",`float fz=pow(1.-saturate(dot(normalize(vViewPosition),normal)),2.6);outgoingLight+=diffuseColor.rgb*fz*mix(vec3(.34,.3,.28),vec3(.62,.3,.2),skn);
#include <opaque_fragment>`)};var $c=null,as={},m0=async()=>{if($c)return;let i=atob(PEOPLE.z),t=new Uint8Array(i.length);for(let e=0;e<i.length;e++)t[e]=i.charCodeAt(e);PEOPLE.z="",$c=new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer())};function Ey(i){let t=PEOPLE.m[i],e=t.n,n=t.a,s=$c,r=(b,I)=>s.slice(n+e*b,n+e*b+e*I),a=new ke,o=new Float32Array(e*3),l=new Int16Array(r(0,6).buffer);for(let b=0;b<e*3;b++)o[b]=l[b]/12e3;a.setAttribute("position",new be(o,3)),a.setAttribute("normal",new be(new Int8Array(r(6,3).buffer),3,!0)),a.setAttribute("color",new be(r(9,3),3,!0));let c=a.attributes.color,h=new Float32Array(e*3),u=new re;for(let b=0;b<e;b++)u.setRGB(c.array[b*3]/255,c.array[b*3+1]/255,c.array[b*3+2]/255,Qe),h[b*3]=u.r,h[b*3+1]=u.g,h[b*3+2]=u.b;let p=r(12,1);a.setAttribute("color",new be(h,3)),a.setAttribute("gl",new be(p,1,!0));let f=r(13,3),m=r(16,2),v=new Uint8Array(e*4),g=new Float32Array(e*4);for(let b=0;b<e;b++){let I=m[b*2]/255,w=m[b*2+1]/255;for(let x=0;x<3;x++)v[b*4+x]=f[b*3+x];g[b*4]=1-I-w,g[b*4+1]=I,g[b*4+2]=w}a.setAttribute("skinIndex",new be(v,4)),a.setAttribute("skinWeight",new be(g,4));let _=n+e*18,M=new Uint32Array(t.i),A=0;for(let b=0;b<t.i;b++)A+=s[_+b]|s[_+t.i+b]<<8|s[_+t.i*2+b]<<16|s[_+t.i*3+b]<<24,M[b]=A;return a.setIndex(new be(e<65536?new Uint16Array(M):M,1)),a.boundingSphere=new Nn(So(0,1,0),3),{geo:a,J:t.J,sx:t.sx,o:Vi[i],tris:t.i/3}}var Jc=1024,g0=i=>{Jc=i},Ps={},Ry=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float gl;attribute float ao;varying float vGl,vAo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGl=gl;vAo=ao;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vGl,vAo;`).replace("#include <color_fragment>",`#include <color_fragment>
float skn=smoothstep(.2,.24,vGl)*(1.-smoothstep(.28,.32,vGl));float ao1=clamp(vAo,0.,1.);diffuseColor.rgb*=mix(vec3(ao1),pow(vec3(ao1),vec3(.7,1.,1.12)),skn);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vGl>.9?.1:vGl>.44?.42:mix(.84,.56,skn);").replace("#include <opaque_fragment>",`float fz=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.);outgoingLight+=diffuseColor.rgb*fz*ao1*mix(vec3(.30,.28,.27),vec3(.55,.28,.18),skn);
#include <opaque_fragment>`)},Cy=async i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer())},Is={},wo=i=>Is[i]||(Is[i]=new Promise((t,e)=>{let n=document.createElement("script");n.src=`a/hd_${i}.js`,n.onload=()=>{n.remove();let s=window.HD[i];delete window.HD[i],Cy(s.z).then(r=>{s.R=r,s.z="",Is[i].h=s,t(s)},e)},n.onerror=()=>{n.remove(),e()},document.head.append(n)})),ld=i=>!!(Is[i]&&Is[i].h),Kc=()=>{for(let i in Is){delete Is[i];let t=as[i+"@"],e=Ps[i+"@"];t&&t.geo.dispose(),e&&(e.t.dispose(),e.t.image&&e.t.image.close&&e.t.image.close(),e.m.dispose()),delete as[i+"@"],delete Ps[i+"@"]}},_0=i=>i.endsWith("@")?Is[i.slice(0,-1)].h:null;function Py(i){let t=_0(i),e=t?t.m:PEOPLE.m[i],n=e.n,s=e.a,r=e.i,a=t?t.R:$c,o=new ke,l=(b,I,w,x)=>{let y=0,D=s+b;for(let R=0;R<n;R++){let U=a[D+R]|a[D+n+R]<<8;y=y+(U>>1^-(U&1))&65535,x[R*I+w]=y}},c=new Uint16Array(n*3),h=new Float32Array(n*3),u=new Uint16Array(n*2),p=new Int8Array(n*4),f=new Uint8Array(n),m=a.slice(s+n*14,s+n*15),v=new Uint8Array(n*4),g=new Float32Array(n*4);for(let b=0;b<3;b++)l(n*2*b,3,b,c);for(let b=0;b<2;b++)l(n*(6+2*b),2,b,u);for(let b=0;b<n*3;b++)h[b]=(c[b]<<16>>16)/12e3;for(let b=0;b<n;b++){let I=b-1;for(let y=0;y<3;y++)p[b*4+y]=(I<0?0:p[I*4+y])+a[s+n*(10+y)+b],v[b*4+y]=a[s+n*(15+y)+b];f[b]=(I<0?0:f[I])+a[s+n*13+b];let w=a[s+n*18+b]/255,x=a[s+n*19+b]/255;g[b*4]=1-w-x,g[b*4+1]=w,g[b*4+2]=x}o.setAttribute("position",new be(h,3)),o.setAttribute("normal",new be(p,4,!0)),o.setAttribute("uv",new be(u,2,!0)),o.setAttribute("ao",new be(f,1,!0)),o.setAttribute("gl",new be(m,1,!0)),o.setAttribute("skinIndex",new be(v,4)),o.setAttribute("skinWeight",new be(g,4));let _=s+n*20,M=new Uint32Array(r),A=0;for(let b=0;b<r;b++){let I=a[_+b]|a[_+r+b]<<8|a[_+r*2+b]<<16;A+=I>>1^-(I&1),M[b]=A}return o.setIndex(new be(n<65536?new Uint16Array(M):M,1)),o.boundingSphere=new Nn(So(0,1,0),3),{geo:o,J:e.J,tris:r/3,v2:1}}function Iy(i){let t=Ps[i];if(t)return t.n++,t.at=performance.now(),t;let e=new dn;e.flipY=!1,e.anisotropy=4,e.colorSpace=Qe,e.keep=1;let n=new on({map:e,side:Ee,alphaTest:.35,metalness:0});n.keep=1,n.onBeforeCompile=Ry,n.customProgramCacheKey=()=>"hum2",t=Ps[i]={t:e,m:n,n:1,at:performance.now(),ok:0,wait:[]};let s=_0(i),r=atob(s?s.t:PEOPLE.t[i]),a=new Uint8Array(r.length);for(let l=0;l<r.length;l++)a[l]=r.charCodeAt(l);t.job=createImageBitmap(new Blob([a],{type:"image/webp"}),{imageOrientation:"flipY",premultiplyAlpha:"none",...Jc<1024&&!s?{resizeWidth:Jc,resizeHeight:Jc}:{}}).then(l=>{e.image=l,e.needsUpdate=!0,t.ok=1,t.wait.forEach(c=>c()),t.wait=[]});let o=Object.entries(Ps).filter(([l,c])=>c.n<1&&c.ok&&!l.endsWith("@"));return Object.keys(Ps).length>26&&o.sort((l,c)=>l[1].at-c[1].at).slice(0,6).forEach(([l,c])=>{c.t.dispose(),c.t.image.close&&c.t.image.close(),c.m.dispose(),delete Ps[l],as[l]&&(as[l].geo.dispose(),delete as[l])}),t}var x0=()=>Promise.all(Object.values(Ps).map(i=>i.job)),y0={value:new O(5,-11,3.8).normalize()},jc=i=>y0.value.set(...i).normalize(),To=new He({color:"#2a1206",transparent:!0,opacity:.3,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:Nf,stencilZPass:Df,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});To.keep=1;To.onBeforeCompile=i=>{i.uniforms.uSun=y0,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uSun;`).replace("#include <project_vertex>","vec4 wp=modelMatrix*vec4(transformed,1.);wp.xyz+=uSun*(max(wp.y,.012)-.012)/-uSun.y;wp.y=.012;vec4 mvPosition=viewMatrix*wp;gl_Position=projectionMatrix*mvPosition;")};var ha={ready:{aL:[-.85,0,.15],fL:[-1.75,0,-.25],aR:[-.45,0,-.2],fR:[-2.15,0,.3],spine:[.08,.35,0],tL:[-.25],sL:[.3],tR:[.2],sR:[.3]},punch:{aL:[-.5,0,.2],fL:[-2.1,0,-.3],aR:[-1.5,-.42,-.05],fR:[-.05],spine:[.22,-.45,0],tL:[-.45],sL:[.35],tR:[.35],sR:[.15]},slip:{aL:[-.5,0,.2],fL:[-2.1],aR:[-2.2,0,-.35],fR:[-1.1],spine:[-.12,-.2,0],tL:[-.4],sL:[.3],tR:[.3],sR:[.2]},block:{aL:[-1.15,0,.1],fL:[-2.1,0,-.35],aR:[-1.15,0,-.1],fR:[-2.1,0,.35],spine:[.18,0,0],head:[.15]},hurt:{aL:[-.5,0,1.3],fL:[-.6],aR:[-.4,0,-1.2],fR:[-.7],spine:[-.4,.3,.1],head:[-.35,.4,.2],tL:[-.4],sL:[.5],tR:[.1],sR:[.2]}};for(let i in ha)for(let t in ha[i])for(;ha[i][t].length<3;)ha[i][t].push(0);var Mo={spine:"root",head:"spine",pup:"head",lid:"head",brow:"head",jaw:"head",aL:"spine",aR:"spine",fL:"aL",fR:"aR",tL:"root",tR:"root",sL:"tL",sR:"tR",oL:"sL",oR:"sR",hL:"fL",hR:"fR"},Ti=class extends tn{constructor(t,e){if(super(),this.t=Math.random()*9,i0(t))return void this.real(t);if(e)return void this.real2(t,1);if(PEOPLE.m[t]||(t="n1"),PEOPLE.m[t].v===2)return void this.real2(t,e);let n=as[t]=as[t]||Ey(t),s=this.b={};this.k=t,this.tris=n.tris;let r=n.J,a=.62;rd.forEach(l=>{s[l]=new ps,s[l].rotation.order="YXZ"}),rd.forEach(l=>{if(!Mo[l])return;s[Mo[l]].add(s[l]);let c=r[l],h=r[Mo[l]];l==="fL"||l==="fR"?s[l].position.set(0,-.27,0):s[l].position.set(c[0]-h[0],c[1]-h[1],c[2]-h[2])}),s.aL.rotation.z=a,s.aR.rotation.z=-a,s.root.updateMatrixWorld(!0);let o=new Hs(rd.map(l=>s[l]));this.m=new ri(n.geo,ad),this.m.add(s.root),this.m.bind(o,new te),this.m.castShadow=!0,this.sh=new ri(n.geo,To),this.sh.bind(o,new te),this.sh.renderOrder=-1,this.sh.frustumCulled=this.m.frustumCulled=!1,this.add(this.m,this.sh),this.scale.setScalar((n.o.h||1)*1.1),this.init(r)}real(t){let e=s0(t),n=this.b={};this.k=t,this.hum=1,this.tris=e.tris,Cs.forEach(r=>{n[r]=new ps,n[r].rotation.order="YXZ"}),id(n,Mo,Cs,e.J);let s=new Hs(Cs.map(r=>n[r]));this.add(n.root),e.parts.forEach(r=>{let a=new ri(r.G,r.m);if(a.bind(s,new te),a.frustumCulled=!1,this.add(a),this.m||(this.m=a),!/eye/.test(r.kind)){let o=new ri(r.G,To);o.bind(s,new te),o.renderOrder=-1,o.frustumCulled=!1,this.add(o)}}),this.scale.setScalar(1.1),this.init(e.J)}real2(t,e){let n=e?t+"@":t,s=as[n]=as[n]||Py(n),r=this.b={},a=this.lv=Iy(n);this.k=t,this.hum=1,this.tris=s.tris,Cs.forEach(l=>{r[l]=new ps,r[l].rotation.order="YXZ"}),id(r,Mo,Cs,s.J);let o=new Hs(Cs.map(l=>r[l]));this.add(r.root),this.m=new ri(s.geo,a.m),this.m.bind(o,new te),this.m.castShadow=!0,this.sh=new ri(s.geo,To),this.sh.bind(o,new te),this.sh.renderOrder=-1,this.sh.frustumCulled=this.m.frustumCulled=!1,this.add(this.m,this.sh),a.ok||(this.m.visible=!1,a.wait.push(()=>{this.m.visible=!0})),this.scale.setScalar(1.1),this.init(s.J)}init(t){let e=this.b;this.pose="stand",this.ph=Math.random()*6,this.sp=0,this.t=Math.random()*9,this.look=null,this.blink=2+Math.random()*3,this.talk=0,this.R={},Cs.forEach(n=>this.R[n]=[0,0,0]),this.y=0,this.J=t,this.browY=e.brow.position.y,this.jawY=e.jaw.position.y,this.jawZ=e.jaw.position.z,this.op=0,this.K=Vi[this.k],this.hum&&u0(this)}carry(t,e,n=0,s=0,r=0){return(this.fol=this.fol||[]).push([t,e,s,n,r]),this.add(t),t}kill(){this.dead||(this.dead=1,this.lv&&this.lv.n--,this.m.skeleton.dispose())}hold(t,e,n){let s=this.J,r=Math.abs(s.aL[0]),a=t[1]==="L"?1:-1,o=this.hum&&"ts".includes(t[0])&&t.length===2?[s[t][0],s[t][1],s[t][2]]:this.hum&&t[0]==="a"?s[t]:this.hum&&t[0]==="f"?[s["a"+t[1]][0],s["a"+t[1]][1]-So(...s[t]).distanceTo(So(...s["a"+t[1]])),s["a"+t[1]][2]]:t[0]==="a"?[a*r,s.aL[1],0]:t[0]==="f"?[a*r,s.aL[1]-.27,0]:s[t];return e.position.set(n[0]-o[0],n[1]-o[1],n[2]-o[2]),this.b[t].add(e),e}follow(){if(!this.fol)return;let t=this.b;this.updateWorldMatrix(!0,!1),t.root.updateMatrixWorld(!0);for(let[e,n,s,r,a]of this.fol)this.hum?e.position.set(0,-.085,0).applyMatrix4(t["h"+n[1]].matrixWorld):e.position.set(0,-.29,0).applyMatrix4(t[n].matrixWorld),this.worldToLocal(e.position),this.hum?e.position.y+=e.dy||0:(e.position.x+=s,e.position.y+=r,e.position.z+=a)}palmAt(t,e){return this.b["h"+t].updateWorldMatrix(!0,!1),e.set(t==="L"?-.028:.028,-.085,0).applyMatrix4(this.b["h"+t].matrixWorld)}step(t){if(this.hum)return p0(this,t,ha),this.follow();let e=this.b,n={},s=this.t+=t,r=Math.sin,a=this.pose==="sit",o=(f,m=0,v=0,g=0)=>n[f]=[m,v,g],l=0,c=9,h=r(s*1.7)*.02;o("spine",h),o("head",-h+r(s*.6)*.03,r(s*.43)*.12,r(s*.5)*.03),o("aL",.05,0,.14+h),o("aR",.05,0,-.14-h),o("fL",-.22),o("fR",-.22),o("tL"),o("tR"),o("sL"),o("sR");let u=Math.min(1,this.sp/1.2);if(u>.02&&!a){this.ph+=t*this.sp*3.5;let f=this.ph,m=r(f),v=Math.cos(f),g=.62*u;c=22,o("tL",-m*g),o("tR",m*g),o("sL",Math.max(0,v)*1*u),o("sR",Math.max(0,-v)*1*u),o("aL",m*g*.85,0,.12),o("aR",-m*g*.85,0,-.12),o("fL",-.35-Math.max(0,-m)*.5*u),o("fR",-.35-Math.max(0,m)*.5*u),o("spine",.07*u,m*.09,0),o("head",-.05,-m*.06,r(f*2)*.02),l=Math.abs(v)*.03*u-.03*u,this.b.root.rotation.z=v*.025*u}else this.b.root.rotation.z*=.9;if(a)if(l=-.345,o("tL",-1.44,.14),o("tR",-1.44,-.14),o("sL",1.42),o("sR",1.42),o("spine",.04+h),this.act==="wait")o("aL",-.75,0,.22),o("fL",-.85),o("aR",-.75,0,-.22),o("fR",-.85+r(s*6)*.06);else if(this.act==="call")o("aR",-2.7,0,-.25),o("fR",-.35+r(s*9)*.28),o("aL",-.7,0,.2),o("fL",-.9);else if(this.act==="drink"){let f=Ay(.3,.7,r(s*.9)*.5+.5);o("aR",-.6-f*.55,0,-.15),o("fR",-.9-f*1.15,.35*f),o("head",-.12*f),o("aL",-.6,0,.25),o("fL",-.9)}else o("aL",-.55,0,.15),o("fL",-.8),o("aR",-.6+r(s*2.1)*.2,0,-.3),o("fR",-1.1+r(s*3.3)*.3);if(this.tray&&(o("aR",-.55,0,-.5),o("fR",-2.05,0,.1)),this.act==="fan"&&(o("aR",-.9,.3,-.2),o("fR",-.8+r(s*11)*.4),o("spine",.3)),this.act==="wave"&&(o("aL",-.2,0,2.3),o("fL",-.3,0,r(s*7)*.35+.3),o("aR",.15,0,-.6),o("fR",-1.3,0,.9)),this.act==="dance"){let f=r(s*5.2),m=Math.cos(s*5.2),v=r(s*2.6);o("aL",-.2,0,2.2+f*.35),o("fL",-.5,0,.5+f*.3),o("aR",-.2,0,-2.2+f*.35),o("fR",-.5,0,-.5+f*.3),o("spine",.04,v*.3,f*.1),o("head",-.05,v*.2,-f*.12),o("tL",-Math.max(0,f)*.5,0,.06),o("sL",Math.max(0,f)*.8),o("tR",-Math.max(0,-f)*.5,0,-.06),o("sR",Math.max(0,-f)*.8),l=Math.abs(m)*.05-.03,c=16}if(this.act==="sing"){let f=r(s*3.4);o("aR",-1.05,.25,-.1),o("fR",-1.5,.3,.25),o("aL",-.3,0,1.2+f*.5),o("fL",-.5,0,.3),o("spine",-.03,f*.16,f*.06),o("head",-.14,f*.14,f*.08),l=Math.abs(r(s*3.4))*.02}if(this.act==="drum"){let f=r(s*10.4);o("aL",-.75,0,.3),o("fL",-1+f*.3,0,-.5),o("aR",-.75,0,-.3),o("fR",-1-f*.3,0,.5),o("spine",.03,0,r(s*5.2)*.07),l=Math.abs(r(s*5.2))*.04,c=24}if(this.act==="pipe"&&(o("aL",-1,-.25,.15),o("fL",-1.25,0,-.35),o("aR",-1.1,.25,-.15),o("fR",-1.25,0,.35),o("head",-.12,r(s*2.6)*.2),l=Math.abs(r(s*5.2))*.035),this.act==="box"){let f=r(s*5.2);o("aR",-.7,0,-1.15),o("fR",-2.2,0,.55),o("aL",-.4,0,.9+f*.5),o("fL",-.9+f*.4),o("spine",.04,f*.2,f*.08),o("tL",-Math.max(0,f)*.4),o("sL",Math.max(0,f)*.7),o("tR",-Math.max(0,-f)*.4),o("sR",Math.max(0,-f)*.7),l=Math.abs(f)*.05-.02,c=16}if(this.act==="clap"||a&&this.clap){let f=Math.abs(r(s*7));o("aL",-1,-.1,.18),o("fL",-.95,0,-.35-f*.4),o("aR",-1,.1,-.18),o("fR",-.95,0,.35+f*.4),o("spine",0,r(s*3.5)*.08,r(s*3.5)*.05),c=22}if(this.act==="talk"&&(o("aR",-.7+r(s*2.3)*.25,0,-.35),o("fR",-1.2+r(s*3.7)*.4),o("aL",.1,0,.5),o("fL",-1.1,0,-.6),o("head",r(s*2.9)*.05,r(s*1.3)*.16,0)),this.act==="cards"&&(o("aL",-.55,0,.1),o("fL",-1.25,0,-.5),o("aR",-.55,0,-.1),o("fR",-1.25,0,.5)),this.act==="point"&&(o("aL",.12,0,.55),o("fL",-1.25,0,-.85),o("aR",-.5,0,-.5),o("fR",-2.05,0,.15)),this.act==="give"&&(o("aL",-1.15,0,.05),o("fL",-.35),o("spine",.2)),this.act==="show"&&(o("aL",-.4,0,1),o("fL",-1,0,.5),o("aR",-.35,0,-.35),o("fR",-1.5)),this.fig){let f=ha[this.fig];c=40;for(let m in f)n[m]=f[m].slice();this.fig==="ready"&&(n.spine[1]+=r(s*4)*.05)}if(this.act==="hip"&&(o("aL",.15,0,.62),o("fL",-1.35,0,-.9),o("aR",-.35,0,-.2),o("fR",-1.9+r(s*3)*.12)),n.head[0]-=a?.3:.12,this.look){let f=this.worldToLocal(So(this.look.x,1.5,this.look.z)),m=Math.max(-1,Math.min(1,Math.atan2(f.x,f.z)));n.head[1]+=m*.75,e.pup.position.x+=(m*.009-e.pup.position.x)*.2}let p=1-Math.exp(-t*c);for(let f in n){let m=this.R[f];for(let v=0;v<3;v++)m[v]+=(n[f][v]-m[v])*p;e[f].rotation.set(m[0],m[1],m[2])}this.y+=(l-this.y)*(1-Math.exp(-t*(u>.02?25:7))),e.root.position.y=this.y,this.follow(),this.blink-=t,this.blink<-.13&&(this.blink=1.5+Math.random()*4),e.lid.rotation.x+=((this.blink<0?1.15:Vi[this.k].sad?-.22:-.5)-e.lid.rotation.x)*Math.min(1,t*30),e.brow.position.y=this.browY+(this.act==="call"?.008:r(s*.8)*.002)+(this.br||0),this.talk-=t,this.op+=((this.talk>0?.45+Math.abs(r(s*13))*.75:0)-this.op)*Math.min(1,t*25),e.jaw.position.y=this.jawY-this.op*.0165,e.jaw.position.z=this.jawZ-this.op*.004}};function S0(i,t,e,n){let s=t.dec||{},r=t.up||{},a=new $t,o=t.dz||0;if(t.season&&Uy(a,t.season,e,o,t.open),s.rug){let l=zt(256,512,(h,u,p)=>{h.fillStyle="#a8302a",h.fillRect(0,0,u,p),["#f3cf7a","#1f4a6b","#f6e6c8"].forEach((m,v)=>{h.strokeStyle=m,h.lineWidth=9,h.strokeRect(12+v*15,12+v*15,u-24-v*30,p-24-v*30)});let f=(m,v,g,_)=>{h.fillStyle=_,h.beginPath(),h.moveTo(u/2,m-v),h.lineTo(u/2+g,m),h.lineTo(u/2,m+v),h.lineTo(u/2-g,m),h.fill()};for(let m=0;m<5;m++)f(96+m*80,34,52,m%2?"#f3cf7a":"#2f7a86"),f(96+m*80,14,22,"#a8302a")}),c=new Zt(new Xt(1.7,5.4),vt("#fff",.95,0,{map:l}));c.rotation.x=-Math.PI/2,c.position.set(0,.012,-2.4),c.receiveShadow=!0,i.add(c)}if(s.lamp)for(let l of[-1,1])a.add(S.iron,Kt([[.001,0],[.2,0],[.16,.12],[.06,.2],[.045,2.4],[.08,2.45],[.001,2.5]],14),[l*2.4,0,-8.3]).add(S.bulb,ct(.17,14),[l*2.4,2.66,-8.3]).add(S.iron,new De(.2,.13,10),[l*2.4,2.88,-8.3]),e(l*2.4,2.66,-8.2,1.9);if(s.lights){let l=["#ff4a5a","#ffd34d","#3fd0c4","#8a6aff","#5ae06a"].map(c=>new He({color:c}));[-3.6,-.8].forEach((c,h)=>{let u=[];for(let p=0;p<=18;p++){let f=p/18,m=-4.55+f*9.1,v=3.35-Math.sin(f*Math.PI)*.75;u.push([m,v,c]),p&&p<18&&p%2&&(a.add(l[(p+h)%5],ct(.06,8),[m,v-.07,c]),e(m,v-.07,c,.42,.4))}a.add(S.iron,jt(u,.009,40,4))})}if(s.sign)for(let l=0;l<22;l++){let c=l/21*3.5-1.75;for(let h of[2.93,3.69])a.add(S.bulb,ct(.035,6),[c,h,-6.22]),l%3===0&&e(c,h,-6.2,.4,.5)}if(s.gram&&a.add(S.wood,L(.5,.06,.6),[-4.3,1.4,-.2]).add(S.dark,L(.42,.2,.42,.03),[-4.3,1.53,-.2]).add(S.iron,$(.17,.17,.02),[-4.3,1.645,-.2]).add(S.brass,Kt([[.03,0],[.04,.2],[.1,.36],[.3,.5],[.31,.5]],20),[-4.3,1.68,-.32],[-.55,0,-.45]),s.fount){let l=7.55+o,c=vt(n,.25);a.add(c,new Ye(.62,.7,.34,8),[0,.17,l]).add(S.cream,new he(.64,.05,8,24).rotateX(Math.PI/2),[0,.36,l]).add(vt("#6fd0e6",.06),$(.58,.58,.02),[0,.33,l]).add(S.cream,Kt([[.09,.3],[.06,.6],[.3,.74],[.31,.78],[.05,.76]],18),[0,0,l]).add(S.glass,Kt([[.02,.78],[.03,1.1],[.14,1.18],[.24,.8]],16),[0,0,l])}if(r.till&&a.add(S.brass,L(.4,.26,.36,.04),[-2.35,1.24,6.75+o]).add(S.dark,L(.36,.2,.06),[-2.35,1.46,6.65+o]).add(S.cream,L(.3,.1,.02),[-2.35,1.47,6.69+o]),r.ceil)for(let l of r.ceil>1?[-1,1]:[1]){let c=l*3.9,h=-5.6;a.add(S.steel,$(.03,.04,1.4,8),[c,.7,h]).add(S.iron,$(.22,.26,.06),[c,.03,h]).add(S.steel,new he(.3,.018,6,26),[c,1.62,h+.1]).add(S.steel,new he(.18,.012,6,20),[c,1.62,h+.13]);for(let u=0;u<3;u++)a.add(S.green,L(.1,.24,.02),[c+Math.sin(u*2.1)*.13,1.62+Math.cos(u*2.1)*.13,h+.1],[0,0,-u*2.1])}if(r.lantern)for(let[l,c]of[[-4.45,-1.9],[4.45,-1.9],[4.45,1.2]])a.add(S.brass,new De(.12,.12,6),[l,2.75,c]).add(S.brass,$(.1,.07,.04,6),[l,2.4,c]).add(S.bulb,$(.085,.07,.24,6),[l,2.56,c]),e(l,2.55,c,1);(t.photos||[]).slice(-3).forEach((l,c)=>{let h=3.4-c*.9;a.add(S.brass,L(.06,.7,.62),[4.55,2.35,h]),new eo().load(l,u=>{u.colorSpace=Qe;let p=new Zt(new Xt(.54,.62),vt("#f3e2be",.5,0)),f=new Zt(new Xt(.5,.58),new He({map:u,transparent:!0}));p.position.set(4.51,2.35,h),f.position.set(4.505,2.35,h),p.rotation.y=f.rotation.y=-Math.PI/2,i.add(p,f)},void 0,()=>{})}),i.add(a.done())}var Hi=["#e0402e","#f3c04a","#2f9f8a","#2f7fc4","#c9427a","#ff8f2e"],cd=new Map,Bn=(i,t=.6,e)=>{let n=i+t+JSON.stringify(e||0);if(!cd.has(n)){let s=vt(i,t,0,e);s.keep=1,cd.set(n,s)}return cd.get(n)};function v0(i,t,e,n,s=1,r="#e0402e"){let a=Bn(r,.25,{emissive:r,emissiveIntensity:.3}),o=l=>[t,e+l*s,n];i.add(S.brass,new De(.2*s,.2*s,6),o(.42)).add(S.brass,ct(.045*s,8),o(.55)).add(a,new Ye(.19*s,.13*s,.38*s,6),o(.13)).add(S.brass,new Ye(.14*s,.19*s,.07*s,6),o(-.09));for(let l=0;l<6;l++){let c=l*1.047+.52;i.add(S.brass,$(.012*s,.012*s,.4*s,5),[t+Math.sin(c)*.165*s,e+.13*s,n+Math.cos(c)*.165*s])}i.add(S.brass,new he(.05*s,.012*s,6,12),o(.62))}function Ly(i,t,e,n,s=1,r="#ff7ab0"){let a=(o,l,c,h,u,p)=>{o.scale(s,s,s),i.add(l,o,[t+c*s,e+h*s,n+u*s],p)};a(Kt([[.001,0],[.36,0],[.34,.1],[.14,.5],[.12,.62],[.001,.62]],24),Bn(r),0,0,0);for(let o=0;o<3;o++)a(new he(.33-o*.075,.03,6,26).rotateX(1.571),Bn(["#fff3d8","#f3c04a","#fff3d8"][o]),0,.08+o*.14,0);a(ct(.13,16),Bn("#ffd9b8"),0,.76,0),a(ct(.135,14),Bn("#5a2414"),0,.8,-.03);for(let o=0;o<3;o++)for(let l=0;l<9;l++){let c=l/8*3.14;a(ct(.055,7).scale(1,1,.3),Bn(Hi[(l+o)%6]),Math.cos(c)*(.26+o*.1),.72+Math.sin(c)*(.26+o*.1),-.08-o*.02)}for(let o of[-1,1])a(ct(.018,6),Bn("#22120c"),o*.045,.78,.12)}function b0(i,t,e,n,s=1){i.add(S.wood,$(.08*s,.1*s,.3*s,8),[t,e+.15*s,n]);for(let r=0;r<4;r++)i.add(Bn(r%2?"#2f7a44":"#3a9050",.8),new De((.56-r*.11)*s,.52*s,14),[t,e+(.5+r*.3)*s,n]);for(let r=0;r<26;r++){let a=r*2.4,o=r/26,l=(.5-o*.42)*s;i.add(Bn(Hi[r%6],.3,{emissive:Hi[r%6],emissiveIntensity:.35}),ct(.055*s,8),[t+Math.cos(a)*l,e+(.36+o*1.2)*s,n+Math.sin(a)*l])}i.add(S.brass,new xs(.12*s),[t,e+1.75*s,n])}function M0(i,t,e,n,s=1){i.add(S.straw,Kt([[.001,0],[.2,0],[.28,.14],[.26,.15],[.001,.06]].map(r=>r.map(a=>a*s)),20),[t,e,n]);for(let r=0;r<8;r++)i.add(Bn(Hi[r%6],.35),ct(.085*s,12).scale(1,1.3,1),[t+Math.cos(r*2.4)*.05*Math.sqrt(r)*s*1.4,e+(.17+(r<3?.06:0))*s,n+Math.sin(r*2.4)*.05*Math.sqrt(r)*s*1.4])}var Dy=(i,t,e,n,s,r)=>i.add(Bn(r,.18),ct(.2*s,16).scale(1,1.2,1),[t,e,n]).add(S.cream,$(.006,.006,.7*s,4),[t,e-.55*s,n]);function Ny(i,t,e=3.35,n=.55){let s=[];for(let a=0;a<=26;a++){let o=a/26,l=-4.55+o*9.1,c=e-Math.sin(o*Math.PI)*n;s.push([l,c,t]),a&&a<26&&i.add(Bn(Hi[a%6],.8,{side:2}),new De(.13,.28,3).scale(1,1,.12),[l,c-.15,t],[Math.PI,0,0])}i.add(S.cream,jt(s,.008,40,4))}function Uy(i,t,e,n,s){if(t!=="winter"&&[-4.4,-1.6,1.4].forEach(a=>Ny(i,a)),t==="ramadan"){[[-3,-4.4],[0,-4.4],[3,-4.4],[-1.6,-1.6],[1.6,-1.6],[-3.2,1.4],[3.2,1.4]].forEach(([a,o],l)=>{v0(i,a,1.95,o,1.55,Hi[l%5]),e(a,2.1,o+.1,.9,.22)});for(let a of[-1,1])v0(i,a*1.75,.1,-7.2,1.7,Hi[a>0?0:3])}t==="eid"&&[[-4.2,-5],[4.2,-3],[-4.2,1.6],[4.2,3],[-1.9,-6.3],[1.9,-6.3]].forEach(([a,o],l)=>{for(let c=0;c<6;c++)Dy(i,a+Math.cos(c*1.05)*.2,2.1+c%3*.3,o+Math.sin(c*1.05)*.2,1.05,Hi[(c+l)%6])}),t==="mawlid"&&([[-4.05,-2.5,1.35],[4.05,-2.5,1.35],[-4.05,2.4,1.35],[4.05,2.4,1.35],[-1.9,-7.3,1.5],[1.9,-7.3,1.5]].forEach(([a,o,l],c)=>Ly(i,a,0,o,l,["#ff7ab0","#f3c04a","#6fc4e0"][c%3])),[-3,0].forEach(a=>{for(let o=1;o<14;o++){let l=-4.55+o*.65,c=3.4-Math.sin(o/14*3.14)*.7;i.add(S.bulb,ct(.05,8),[l,c,a]),e(l,c,a,.5,.5)}})),t==="sham"&&([[-4.2,-2.4],[4.2,-2.4],[-4.2,1.8],[4.2,1.8]].forEach(([a,o],l)=>{i.add(S.pot,Kt([[.001,0],[.2,0],[.27,.34],[.24,.36],[.001,.3]],18),[a,0,o]);for(let c=0;c<14;c++){let h=c*2.4,u=.06*Math.sqrt(c)*1.5;i.add(S.leaf,$(.012,.012,.4,4),[a+Math.cos(h)*u,.5,o+Math.sin(h)*u]).add(Bn(Hi[(l+c)%6]),ct(.08,9),[a+Math.cos(h)*u,.74+c%3*.06,o+Math.sin(h)*u]).add(Bn("#ffe27a"),ct(.034,6),[a+Math.cos(h)*u,.81+c%3*.06,o+Math.sin(h)*u+.02])}}),M0(i,-2.3,1.1,4.5+n,1.2),M0(i,3.75,.57,7.1+n,1.3)),t==="winter"&&(b0(i,-4,0,-4.4,1.25),b0(i,4,0,-2.2,1.15),[-4.4,-1.2,1.6].forEach(a=>{for(let o=1;o<18;o++){let l=-4.55+o*.505,c=3.35-Math.abs(Math.sin(o/18*6.28))*.4,h=Hi[o%6];i.add(Bn(h,.3,{emissive:h,emissiveIntensity:1}),ct(.06,8),[l,c,a]),o%2&&e(l,c,a,.45,.4)}}))}var hd=new Map,bt=(i,t=.85,e)=>{let n=i+t+(e?JSON.stringify(e):"");if(!hd.has(n)){let s=vt(i,t,0,e);s.keep=1,hd.set(n,s)}return hd.get(n)},Fe=(i,t,e,n,s=1,r=0)=>{let a=new te().compose(new O(t,e,n),new sn().setFromEuler(new yn(0,r,0)),new O(s,s,s)),o=(l,c,h=[0,0,0],u)=>(c=c.index?c.toNonIndexed():c,u&&c.applyMatrix4(new te().makeRotationFromEuler(new yn(...u))),c.translate(...h),c.applyMatrix4(a),i.add(l,c),o);return o},fd=(i,t)=>new _s(new $n(i.map(e=>new dt(...e))),{depth:t,bevelEnabled:!1}).translate(0,0,-t/2),ar=(i,t,e)=>{let n=new $n;return n.moveTo(-i/2,0),n.lineTo(-i/2,t-i/2),n.absarc(0,t-i/2,i/2,Math.PI,0,!0),n.lineTo(i/2,0),new _s(n,{depth:e,bevelEnabled:!1,curveSegments:10}).translate(0,0,-e/2)},dd=(i,t,e,n=1)=>{let s=new Jr(1,3),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),l=r.getY(a),c=r.getZ(a),h=1+.16*Math.sin(o*5+n)*Math.cos(c*6+n*2)+.1*Math.sin(l*9+o*4+n);r.setXYZ(a,o*i*h,Math.max(-.05,l*t*h),c*e*h)}return s.computeVertexNormals(),s},da={fort(i,t,e,n,s){let r=Fe(i,t,0,e,n,s),a=bt("#ead7ae"),o=bt("#c9b080"),l=bt("#5b4630");r(o,dd(3.3,.35,1.7,2),[0,-.05,0]),r(a,L(4.4,.9,1.9,.04),[0,.55,0]);for(let c=0;c<12;c++)r(a,L(.2,.2,.16,.03),[-2.1+c*.38,1.08,.88]);r(a,L(2.1,1.7,1.5,.04),[0,1.35,-.1]);for(let c=0;c<7;c++)r(a,L(.18,.2,.14,.03),[-.94+c*.31,2.3,.6]);for(let c of[-1,1]){r(a,$(.42,.46,2.05,22),[c*1.05,1.2,.55]),r(o,$(.47,.43,.14,22),[c*1.05,2.2,.55]);for(let h=0;h<8;h++)r(a,L(.13,.17,.1,.02),[c*1.05+Math.cos(h*.785)*.4,2.35,.55+Math.sin(h*.785)*.4]);r(a,$(.34,.4,1.2,18),[c*2.15,.75,.75]),r(o,$(.4,.35,.1,18),[c*2.15,1.36,.75])}r(a,$(.4,.46,.6,20),[0,2.4,-.2]),r(a,ct(.4,20),[0,2.7,-.2]),r(l,ar(.42,.8,.1),[0,.5,.93]);for(let c of[-1,1])for(let h=0;h<2;h++)r(l,ar(.14,.3,.06),[c*.42,1.25+h*.5,.66]);r(S.iron,$(.015,.015,.8,6),[0,3.4,-.2]),r(bt("#d8402e"),L(.42,.24,.02,.005),[.22,3.62,-.2])},light(i,t,e,n,s,r="#d8402e"){let a=Fe(i,t,0,e,n,s),o=bt(r,.55),l=bt("#fbf7ee",.6);a(bt("#b9a888"),dd(1.1,.4,1,5),[0,-.05,0]);for(let c=0;c<6;c++)a(c%2?o:l,$(.4-c*.035,.435-c*.035,.5,26),[0,.55+c*.5,0]);a(S.iron,$(.36,.3,.1,24),[0,3.35,0]),a(S.bulb,$(.17,.17,.36,16),[0,3.57,0]),a(o,new De(.29,.32,20),[0,3.92,0]);for(let c=0;c<10;c++)a(S.iron,$(.012,.012,.24,5),[Math.cos(c*.628)*.33,3.5,Math.sin(c*.628)*.33])},mosque(i,t,e,n,s,r="#4aa08a"){let a=Fe(i,t,0,e,n,s),o=bt("#efdcb2"),l=bt("#c98f58"),c=bt(r,.4),h=bt("#5b3a22");a(o,L(3.2,1.5,2,.04),[0,.75,0]);for(let u=0;u<4;u++)a(l,L(3.22,.1,2.02,.01),[0,.3+u*.36,0]);for(let u=0;u<9;u++)a(o,new De(.12,.26,4),[-1.4+u*.35,1.62,.95]);a(o,$(.82,.9,.5,26),[0,1.72,0]),a(c,Kt([[.001,1.3],[.28,1.08],[.66,.72],[.84,.36],[.8,.06],[.78,0]],30),[0,1.95,0]),a(S.brass,ct(.07,10),[0,3.3,0]),a(S.brass,new he(.1,.025,6,18,4.6),[0,3.5,0],[0,0,-.7]);for(let u of[-1,1]){a(c,ct(.34,18),[u*1.1,1.62,.45]);for(let p=0;p<2;p++)a(h,ar(.3,.75,.06),[u*(.75+p*.5),.28,1])}a(h,ar(.6,1.1,.08),[0,0,1]),a(S.brass,ar(.72,1.2,.04),[0,0,.99])},minaret(i,t,e,n,s){let r=Fe(i,t,0,e,n,s),a=bt("#efdcb2"),o=bt("#c98f58");r(a,L(.62,1.5,.62,.03),[0,.75,0]),r(o,L(.76,.1,.76,.02),[0,1.52,0]),r(a,$(.25,.29,1.2,8),[0,2.15,0]);for(let l=0;l<3;l++)r(o,$(.292,.3,.07,8),[0,1.8+l*.36,0]);r(o,$(.42,.3,.14,16),[0,2.78,0]),r(a,$(.17,.2,.8,14),[0,3.2,0]),r(o,$(.29,.2,.1,16),[0,3.62,0]);for(let l=0;l<6;l++)r(a,$(.025,.025,.36,6),[Math.cos(l*1.047)*.15,3.84,Math.sin(l*1.047)*.15]);r(a,Kt([[.001,.5],[.06,.4],[.17,.2],[.17,.06],[.12,0]],16),[0,4,0]),r(S.brass,new he(.07,.018,6,14,4.6),[0,4.62,0],[0,0,-.7])},pyr(i,t,e,n,s=.5){let r=Fe(i,t,0,e,n,s),a=[bt("#eab95e",.95),bt("#d09a45",.95)],o=13;for(let l=0;l<o;l++){let c=4.4*(1-l/o);r(a[l%2],new Ke(c,.245,c),[0,.12+l*.24,0])}r(bt("#f6e6c0",.8),new De(.34,.5,4),[0,3.3,0],[0,.785,0])},step(i,t,e,n,s=.4){let r=Fe(i,t,0,e,n,s),a=[bt("#e2b56c",.95),bt("#d3a459",.95)];for(let o=0;o<5;o++){let l=4.2-o*.72;r(a[o%2],new Ye(l*.65,l*.707,.62,4),[0,.31+o*.62,0],[0,.785,0]);for(let c=0;c<2;c++)r(bt("#b98a48",.95),new Ke(l*.96,.03,l*.96),[0,.2+o*.62+c*.2,0])}},sphinx(i,t,e,n,s){let r=Fe(i,t,0,e,n,s),a=bt("#dfb46c",.95),o=bt("#b98a48",.95);r(o,L(1.1,.16,3,.04),[0,.08,-.2]),r(a,L(.8,.62,2.1,.2),[0,.5,-.5]),r(a,L(.86,.75,.7,.25),[0,.55,-1.4]);for(let l of[-1,1])r(a,L(.24,.24,1.4,.1),[l*.28,.28,.9]);r(a,L(.62,.7,.55,.2),[0,.95,.3]),r(a,ct(.3,16),[0,1.45,.42]),r(o,fd([[-.46,0],[-.3,.72],[.3,.72],[.46,0]],.3),[0,1,.22]);for(let l of[-1,1])r(bt("#5b4022"),ct(.035,6),[l*.1,1.5,.7])},palm(i,t,e,n=1,s=0){let r=Fe(i,t,0,e,n,s),a=2.5;r(bt("#8a5a34"),jt([[0,0,0],[.1,a*.5,0],[.02,a,0]],.1,12,8));for(let o=0;o<7;o++)r(bt("#6e4526"),new he(.105,.02,5,12).rotateX(1.57),[.02+.08*Math.sin(o/7*3.1),.2+o*.34,0]);for(let o=0;o<11;o++){let l=new Xt(1.35,.34,7,2).translate(.68,0,0),c=l.attributes.position,h=o%2?.55:.2;for(let u=0;u<c.count;u++){let p=c.getX(u)/1.35,f=c.getY(u);c.setXYZ(u,p*1.35*(1-p*.12),h*p*1.6-p*p*(1.15+h*.5)-Math.abs(f)*.55,f*Math.sin(Math.min(1,p*.85+.15)*Math.PI)*1.05)}l.computeVertexNormals(),r(o%2?S.leaf:S.leaf2,l,[.02,a,0],[0,o*.571+t,0])}for(let o=0;o<6;o++)r(bt("#a8431e",.5),ct(.075,7),[.02+Math.cos(o)*.14,a-.16-o%2*.1,Math.sin(o)*.14])},tree(i,t,e,n=1,s=0,r="#ff962a"){let a=Fe(i,t,0,e,n,s);if(a(bt("#7a4a26"),$(.09,.14,.9,9),[0,.45,0]),[[0,1.35,0,.62],[.42,1.1,.1,.42],[-.4,1.12,.12,.44],[.05,1.1,.42,.42],[0,1.2,-.38,.46]].forEach(([o,l,c,h],u)=>{let p=new Jr(h,3),f=p.attributes.position;for(let m=0;m<f.count;m++){let v=1+.09*Math.sin(f.getX(m)*14+u)*Math.cos(f.getY(m)*13)*Math.sin(f.getZ(m)*12+1);f.setXYZ(m,f.getX(m)*v,f.getY(m)*v,f.getZ(m)*v)}p.computeVertexNormals(),a(u%2?bt("#5cae48"):bt("#3f8f3c"),p,[o,l,c])}),r)for(let o=0;o<15;o++){let l=o*2.4,c=.25+o%5*.2;a(bt(r,.45),ct(.075,8),[Math.cos(l)*.66*Math.cos(c*.6),.92+c*.75,Math.sin(l)*.6*Math.cos(c*.6)+.04])}},pig(i,t,e,n=1,s=0){let r=Fe(i,t,0,e,n,s),a=bt("#dcae78");r(a,Kt([[.78,0],[.74,.6],[.62,1.4],[.42,2.2],[.16,2.75],[.001,2.85]],26));for(let o=0;o<6;o++){let l=.75+o*.33,c=.76-o*.085;for(let h=0;h<10;h++){let u=h*.628+o%2*.31;r(bt("#5b3820"),ct(.06,7),[Math.cos(u)*c,l,Math.sin(u)*c]),h%2&&r(bt("#8a5a34"),$(.014,.014,.24,5),[Math.cos(u)*(c+.08),l-.07,Math.sin(u)*(c+.08)],[0,-u,1.57])}}r(bt("#fbf7ee"),ct(.07,8),[.3,2.72,.1]),r(bt("#fbf7ee"),ct(.07,8),[-.2,2.9,.12])},house(i,t,e,n=1,s=0,r="#e2b888",a=2){let o=Fe(i,t,0,e,n,s),l=.95*a;o(bt(r),L(1.5,l,1.2,.04),[0,l/2,0]),o(bt("#8a5a34"),L(1.62,.1,1.32,.02),[0,l+.03,0]);for(let c=0;c<a;c++)for(let h of[-1,1])o(bt("#5b3420"),L(.36,.5,.1,.02),[h*.4,.5+c*.92,.6]),o(bt("#8f5a30"),L(.44,.1,.2,.02),[h*.4,.22+c*.92,.64]),o(bt("#ffd58a",.6,{emissive:"#ffb450",emissiveIntensity:.55}),L(.24,.36,.04,.01),[h*.4,.52+c*.92,.65]);o(bt("#a8643c"),L(.5,.3,.4,.03),[.35,l+.2,-.2])},mash(i,t,e,n=1,s=0,r="#d8ae74"){da.house(i,t,e,n,s,r,3);let a=Fe(i,t,0,e,n,s);a(bt("#7a4322"),L(.86,.95,.42,.03),[0,1.9,.72]);for(let o=0;o<5;o++)a(bt("#b8743c"),L(.05,.8,.03),[-.32+o*.16,1.9,.945]);for(let o=0;o<4;o++)a(bt("#b8743c"),L(.76,.04,.03),[0,1.6+o*.2,.945]);a(bt("#5b3018"),L(1,.1,.54,.02),[0,2.42,.74])},nub(i,t,e,n=1,s=0,r="#2f86ba",a="#ffd15a"){let o=Fe(i,t,0,e,n,s),l=bt(r,.7),c=bt(a,.7),h=bt("#fff6e0",.7);o(l,L(1.7,1.3,1.3,.05),[0,.65,0]),o(l,new zn(.62,24,12,0,6.3,0,1.57),[-.35,1.28,0]),o(c,L(1.74,.12,1.34,.02),[0,1.26,0]),o(h,ar(.5,.95,.06),[0,0,.66]),o(bt("#8a3a20"),ar(.36,.82,.06),[0,0,.68]);for(let u of[-1,1])o(h,L(.3,.3,.05,.02),[u*.58,.75,.66]),o(c,new De(.12,.2,3),[u*.58,1.03,.68]);for(let u=0;u<7;u++)o(u%2?c:h,new De(.1,.16,3),[-.72+u*.24,.12,.67])},pylon(i,t,e,n=1,s=0){let r=Fe(i,t,0,e,n,s),a=bt("#e0b676",.95),o=bt("#b98648",.95),l=bt("#8a5a30",.95);for(let c of[-1,1]){r(a,new Ye(.98,1.2,2.9,4).rotateY(.785).scale(1,1,.42),[c*1.25,1.45,0]),r(a,L(1.62,.16,.76,.03),[c*1.25,2.96,0]),r(o,L(1.5,.07,.7,.02),[c*1.25,2.82,0]);for(let h=0;h<3;h++)for(let u=0;u<3;u++)r(o,L(.2,.46,.05,.02),[c*1.25-.4+u*.4,.72+h*.66,.42-h*.035]);r(l,L(.1,1.9,.06),[c*.72,1.3,.45]),r(bt("#2f86ba"),fd([[0,0],[.34,.12],[0,.26]],.02),[c*.72,3.2,.3]),r(S.wood,$(.03,.04,3.5,7),[c*.72,1.75,.3])}r(a,L(1,.5,.5,.03),[0,1.85,0]),r(o,L(1.05,.1,.56,.02),[0,2.12,0]),r(S.brass,$(.11,.11,.04,16),[0,1.86,.27],[1.57,0,0]),r(bt("#4a2f1c"),L(.72,1.6,.3),[0,.8,-.05])},obel(i,t,e,n=1,s=0){let r=Fe(i,t,0,e,n,s),a=bt("#d99a6c",.7);r(bt("#b98648"),L(.6,.24,.6,.03),[0,.12,0]),r(a,new Ye(.15,.25,3,4).rotateY(.785),[0,1.7,0]),r(S.brass,new De(.155,.3,4).rotateY(.785),[0,3.34,0]);for(let o=0;o<8;o++)r(bt("#a86a40"),L(.12,.14,.02),[0,.6+o*.3,.178-o*.0085])},cols(i,t,e,n=1,s=0){let r=Fe(i,t,0,e,n,s),a=bt("#e6c084",.95);for(let o=0;o<4;o++)r(a,Kt([[.24,0],[.2,.1],[.19,1.3],[.2,1.6],[.34,1.95],[.3,2.05],[.001,2.05]],18),[o*.72-1.08,0,0]);r(a,L(3,.3,.56,.03),[0,2.2,0])},mount(i,t,e,n=1,s=0,r=["#c07a50","#a9623e","#d8976a"]){let a=(o,l,c,h,u,p,f)=>{let m=new De(1,1,40,14),v=m.attributes.position;for(let g=0;g<v.count;g++){let _=v.getX(g),M=v.getY(g)+.5,A=v.getZ(g),b=Math.atan2(A,_),I=1+.26*Math.sin(b*5+h)*(1-M*.5)+.14*Math.sin(b*11+h*3+M*6);v.setXYZ(g,_*I*o,(M+.06*Math.sin(b*7+M*12+h)*(1-M))*l,A*I*c)}m.computeVertexNormals(),Fe(i,t,0,e,n,s)(bt(r[f],.95),m,[u,0,p])};a(3,3,1.8,1,0,0,0),a(2.3,2.2,1.6,4,2.4,.5,1),a(2.1,2.4,1.6,7,-2.4,.3,2)},dune(i,t,e,n=1,s=0,r="#ecc27c"){let a=new zn(1,40,20),o=a.attributes.position;for(let l=0;l<o.count;l++){let c=o.getX(l),h=Math.max(0,o.getY(l));o.setXYZ(l,c*3.4,h*h*1.25*(1+c*.35),o.getZ(l)*1.5+h*.6)}a.computeVertexNormals(),Fe(i,t,-.04,e,n,s)(bt(r,.98),a)},wheel(i,t,e,n=1,s=0){let r=Fe(i,t,0,e,n,s),a=bt("#6b3f20"),o=bt("#4a2a14");r(bt("#b99a78"),L(.5,1.5,.5,.05),[-.4,.7,-.42]),r(bt("#b99a78"),L(.5,1.5,.5,.05),[.4,.7,-.42]);for(let l of[1.4,.95])r(a,new he(l,.07,8,40),[0,1.5,0]);for(let l=0;l<12;l++){let c=l*.5236;r(o,L(.06,1.42,.08),[Math.cos(c)*.71,1.5+Math.sin(c)*.71,0],[0,0,c-1.57]),r(bt("#c8783c"),L(.24,.26,.34,.03),[Math.cos(c)*1.45,1.5+Math.sin(c)*1.45,.05],[0,0,c])}r(o,$(.14,.14,.9,14),[0,1.5,-.1],[1.57,0,0]),r(bt("#8a6a4a"),L(2.6,.3,.8,.05),[0,.1,.1])},bridge(i,t,e,n=1,s=0,r=6,a="#f0e2c4"){let o=Fe(i,t,0,e,n,s),l=bt(a),c=bt("#b98a5a");o(l,L(r*1.5+.3,.26,.9,.03),[0,1.42,0]);for(let h=0;h<=r;h++)o(l,L(.32,1.4,.8,.04),[(h-r/2)*1.5,.68,0]);for(let h=0;h<r;h++){let u=new he(.6,.13,6,18,Math.PI).scale(1,.75,5);o(l,u,[(h-r/2+.5)*1.5,.88,0])}for(let h=0;h<r*5;h++)o(l,L(.05,.24,.05),[(h/5-r/2+.1)*1.5,1.66,.42]);o(l,L(r*1.5+.3,.06,.1),[0,1.8,.42]);for(let h of[-1,1])o(l,L(.55,1.2,.8,.04),[h*r*.5,2.1,0]),o(c,new De(.5,.5,4),[h*r*.5,2.95,0],[0,.785,0]);for(let h=0;h<r;h++)o(S.iron,$(.025,.03,.7,6),[(h-r/2+.5)*1.5,1.9,-.38]),o(S.bulb,ct(.08,8),[(h-r/2+.5)*1.5,2.3,-.38])},umb(i,t,e,n=1,s=0,r="#e0562e"){let a=Fe(i,t,0,e,n,s),o=bt(r,.7),l=bt("#fff8ea",.7);a(S.wood,$(.025,.025,1.3,7),[0,.65,0],[0,0,.08]);for(let c=0;c<8;c++)a(c%2?o:l,new De(.72,.34,4,1,!0,c*.785,.785),[-.05,1.32,0]);a(S.brass,ct(.04,7),[-.05,1.5,0]),a(l,L(.42,.05,1,.02),[.55,.2,.1],[-.12,0,0]),a(o,L(.42,.05,.4,.02),[.55,.32,-.52],[-.75,0,0])},ship(i,t,e,n=1,s=0){let r=Fe(i,t,0,e,n,s);r(bt("#1f3a5c",.5),fd([[-3.4,.75],[-3.1,0],[3,0],[3.7,.95],[3,.8]],1.1)),r(bt("#b8342c",.5),L(6.2,.14,1.12,.03),[-.05,.07,0]);let a=["#e8902e","#2f8ac0","#3f9a52","#d8402e","#f3c04a","#8a5ab0"];for(let o=0;o<9;o++)for(let l=0;l<1+o*5%3;l++)r(bt(a[(o+l*2)%6],.6),L(.48,.4,.92,.02),[-1.5+o*.5,1.02+l*.41,0]);r(bt("#fbf7ee",.5),L(.8,1.3,1,.05),[-2.4,1.4,0]),r(bt("#22304e",.2),L(.82,.2,.9),[-2.38,1.85,.06]),r(bt("#d8402e"),$(.16,.2,.6,12),[-2.6,2.3,0])},crane(i,t,e,n=1,s=0){let r=Fe(i,t,0,e,n,s),a=bt("#f0a02e",.5);for(let o of[-1,1])for(let l of[-1,1])r(a,L(.12,2.6,.12),[o*.6,1.3,l*.4]);r(a,L(1.5,.18,1),[0,2.6,0]),r(a,L(4,.16,.2),[.9,3,0]),r(a,L(.14,.7,.14),[0,3.1,0]),r(S.iron,$(.01,.01,1.2,4),[2.2,2.4,0]),r(bt("#2f8ac0"),L(.5,.36,.5,.02),[2.2,1.7,0])},tent(i,t,e,n=1,s=0){let r=Fe(i,t,0,e,n,s),a=bt("#b8342c"),o=bt("#fff1d6");for(let l=0;l<6;l++)r(l%2?a:o,L(.42,1.1,.08),[-1.05+l*.42,.55,-.5]);for(let l=0;l<8;l++)r(l%2?a:o,new De(1.75,.9,4,1,!0,l*.785,.785),[0,1.52,0]);r(S.brass,ct(.08,8),[0,2.02,0]);for(let l of[-1,1])r(S.wood,$(.04,.04,1.2,6),[l*1.15,.6,.55])},camel(i,t,e,n=1,s=0){let r=Fe(i,t,0,e,n,s),a=bt("#c99254");r(a,ct(.5,16).scale(1.4,.72,.7),[0,1.2,0]),r(a,ct(.3,14).scale(1,1.1,.8),[-.05,1.62,0]);for(let[o,l]of[[-.45,.16],[-.45,-.16],[.42,.16],[.42,-.16]])r(a,jt([[o,1.05,l],[o+.03,.55,l],[o-.02,0,l]],.07,8,7));r(a,jt([[.55,1.2,0],[.95,1.2,0],[1.05,1.75,0],[1.15,2.05,0]],.12,12,8)),r(a,ct(.17,12).scale(1.6,.9,.9),[1.32,2.08,0]),r(bt("#c22f3a"),L(.7,.1,.82,.04),[-.05,1.66,0]),r(bt("#f3c04a"),L(.3,.45,.06),[-.05,1.4,.37])},reeds(i,t,e,n=1,s=0){let r=Fe(i,t,0,e,n,s);for(let a=0;a<16;a++){let o=Math.cos(a*2.4)*.06*a,l=Math.sin(a*2.4)*.04*a,c=.7+a%4*.18;r(a%2?S.leaf:S.leaf2,$(.012,.03,c,5),[o,c/2,l],[0,0,(a%3-1)*.1]),a%3===0&&r(bt("#7a4a26"),$(.035,.035,.2,7),[o,c,l])}},cliff(i,t,e,n=1,s=0,r="#f0e0ba"){let a=Fe(i,t,0,e,n,s);[[0,0,1.6,1.5,1],[1.7,.2,1.1,1,4],[-1.6,.1,1.2,1.15,7]].forEach(([o,l,c,h,u])=>{for(let p=0;p<4;p++)a(p%2?bt("#dcc592",.95):bt(r,.95),dd(c*(1-p*.07),.34,c*.7*(1-p*.05),u+p),[o,h/4*p,l])})},tower(i,t,e,n=1,s=0){let r=Fe(i,t,0,e,n,s),a=bt("#e9d6b0");for(let o=0;o<9;o++)for(let l of[-1,1])for(let c=0;c<6;c++){let h=c*1.047+o*.5236;r(a,jt([[Math.cos(h)*.3,.4*o,Math.sin(h)*.3],[Math.cos(h+l*.5236)*.3,.4*o+.4,Math.sin(h+l*.5236)*.3]],.028,2,5))}r(a,$(.17,.2,3.7,14),[0,1.85,0]),r(a,$(.5,.3,.34,22),[0,3.76,0]),r(bt("#3a6a80",.2),$(.44,.47,.16,22),[0,4,0]),r(a,$(.2,.4,.2,18),[0,4.16,0]),r(S.iron,$(.02,.04,.9,6),[0,4.7,0])},pots(i,t,e,n=1,s=0){let r=Fe(i,t,0,e,n,s);for(let a=0;a<9;a++)r(bt(["#c8743c","#b8602e","#d98a50"][a%3]),Kt([[.001,0],[.14,.02],[.24,.2],[.22,.38],[.1,.5],[.13,.6]],16),[a%5*.45-.9,a>4?.5:0,a>4?0:a%2*.2])},boat(i,t,e,n=1,s=0,r="#2f7fb4"){let a=Fe(i,t,0,e,n,s);pd(a,r),a(S.wood,L(.3,.06,.56),[-.3,.36,0]),a(S.wood,L(.3,.06,.56),[.3,.36,0]),a(bt("#f0b43c"),$(.16,.16,.05,12),[.02,.3,0])}},pd=(i,t)=>{let e=new zn(1,28,12,0,6.3,1.57,1.57),n=e.attributes.position;for(let a=0;a<n.count;a++){let o=n.getX(a),l=Math.abs(o);n.setXYZ(a,o*1.25,n.getY(a)*.38+l*l*l*.3+.4,n.getZ(a)*.42*(1-l*l*.25))}e.computeVertexNormals();let s=bt(t,.5,{side:2});i(s,e);let r=[];for(let a=0;a<40;a++){let o=a/40*6.283,l=Math.cos(o),c=Math.abs(l);r.push(new O(l*1.25,c*c*c*.3+.4,Math.sin(o)*.42*(1-c*c*.25)))}i(bt("#fff3d8",.6),new Fi(new ai(r,!0),60,.035,6,!0)),i(bt("#8a5228"),$(.95,.95,.02,22).scale(1.05,1,.34),[0,.24,0])};function md(i=1,t="#8a4a24",e="#fffaf0"){let n=new $t,s=Fe(n,0,0,0,i);pd(s,t),s(S.wood,$(.03,.045,1.5,7),[.25,1,0]),s(S.wood,$(.022,.03,3,6),[.12,1.9,0],[0,0,-.42]);let r=new Xt(1,1,8,10),a=r.attributes.position;for(let l=0;l<a.count;l++){let c=a.getX(l)+.5,h=a.getY(l)+.5;a.setXYZ(l,-.46+h*1.22-c*(1-h)*1.15,.52+h*2.72+c*(1-h)*.1,Math.sin(c*3.14)*Math.sin(h*3.14)*.24)}return r.computeVertexNormals(),s(bt(e,.8,{side:2}),r),n.done()}function gd(i="#e0562e",t=1){let e=new $t;return da.boat(e,0,0,t,0,i),e.done()}function Fy(i=["#e0562e","#f3c04a","#2f86ba"]){let t=new $t;for(let e=0;e<12;e++){let n=new zn(.8,4,18,e*.5236,.5236),s=n.attributes.position;for(let r=0;r<s.count;r++){let a=s.getY(r);if(a<0){let o=1-a*a*.55;s.setXYZ(r,s.getX(r)*o,a*1.25,s.getZ(r)*o)}}n.computeVertexNormals(),t.add(bt(i[e%3],.6,{side:2}),n,[0,1.5,0])}t.add(S.straw,L(.3,.24,.3,.04),[0,.1,0]);for(let e of[-1,1])for(let n of[-1,1])t.add(S.iron,$(.008,.008,.4,4),[e*.13,.4,n*.13]);return t.done()}var Oy=(...i)=>i.map((t,e)=>["skiff",-5+e*4.2,-19.5-e%2*3,1.1,e%2?.3:-.25,t]),li=(...i)=>i.map(([t,e,n])=>["sail",t,e,n||1.1]),fa=i=>["#e0562e","#2f86ba","#f0b43c","#c9427a"].map((t,e)=>["umb",[-7.2,-4.3,3.6,6.9][e],i||-15.6,1,0,t]),Wi=[{g:"city",it:[["mosque",.4,-21,1.35,0],["minaret",-3.1,-20.2,1.15],["minaret",3.7,-20.6,1.15],["mash",-6.2,-18.6,1.15,.18,"#d8ae74"],["mash",6.7,-18.4,1.15,-.18,"#e3bf8c"],["mash",-9,-19.5,1.2,.2,"#c99a68"],["tower",9.2,-21,1.15]],shop:1},{g:"sea",ts:["#1f86b8","#59c3d2"],wall:1,it:[["fort",-3.6,-23.4,1.45,.16],["bridge",5.6,-22.2,.95,-.1,5],...fa()],mv:[...li([1.4,-20.4,1.15]),...Oy("#e0562e","#2f7fb4","#f0b43c").slice(0,3)]},{g:"sand",it:[["pyr",-4.4,-23.2,1.25,.55],["pyr",1.6,-26,1.2,.62],["pyr",6.2,-25,.85,.5],["sphinx",2.5,-17.8,1.15,-.25],["palm",-8.2,-17,1.1],["palm",7.6,-16.6,1.15]],mv:[["camel",-4.5,-16.4,.9,.1],["camel",-6.7,-16.8,.85,.1]]},{g:"farm",it:[["tree",-7.2,-16.4,1.35],["tree",-4.4,-16.9,1.25],["tree",-1.6,-16.4,1.35],["tree",1.3,-16.9,1.25],["tree",4.2,-16.4,1.35],["tree",7.1,-16.9,1.3],["tree",-5.9,-19.6,1.35],["tree",-2.8,-19.9,1.35],["tree",.2,-19.6,1.3],["tree",3.2,-19.9,1.35],["tree",6.2,-19.6,1.35],["house",8.6,-21.5,1.2,-.3,"#e6c79a"]]},{g:"farm",it:[["pig",-5.2,-18.4,1.2],["pig",-2.9,-19.7,1.35],["pig",5.5,-18.6,1.25],["pig",3.5,-20.6,1.1],["house",.5,-19.4,1.1,0,"#e2b888"],["tree",-7.8,-16.6,1.2,0,""],["palm",7.9,-17,1.2],["tree",1.9,-16.3,.95,0,""]]},{g:"city",it:[["mosque",0,-19.6,1.6,0,"#5a9a6c"],["minaret",-3.7,-19.2,1.2],["minaret",3.7,-19.2,1.2],["tent",-6.4,-16.7,1.15,.1],["tent",6.4,-16.7,1.15,-.1],["house",-9,-19.8,1.2,.2,"#e2b888",3],["house",9,-19.8,1.2,-.2,"#d9a066",3]]},{g:"sea",ts:["#3f8f9c","#8cc8b8"],it:[["house",-7,-17.2,1.1,.3,"#e6d2a6"],["reeds",-4.2,-16.2,1.3],["reeds",4.8,-16,1.4],["reeds",7.4,-17.4,1.5],["palm",8.4,-16.4,1.2],["minaret",-8.8,-19.6,1.1]],mv:[...li([-2.6,-19.6,1.2],[3.2,-22,1.2],[6.8,-24.5,1.15]),["skiff",.8,-17.8,1,.2,"#3f9a52"]]},{g:"nile",wall:1,it:[["bridge",4.5,-24,1.15,-.05,6,"#e8dcc4"],["house",-8,-27,1.4,.1,"#e9c794",3],["house",-5.4,-27.4,1.4,.05,"#d9a066",3],["house",-2.8,-27.2,1.4,0,"#efd9b0",3],["palm",-6.4,-16.2,1.15],["palm",6.6,-16.2,1.15]],mv:li([-2.6,-20,1.25],[1.8,-18.6,1.05])},{g:"farm",it:[["wheel",-3.4,-18.4,1.3,.15],["tree",-6.9,-16.8,1.3,0,""],["tree",3.4,-16.6,1.2,0,""],["palm",5.8,-17.6,1.25],["palm",7.6,-16.6,1.15],["house",2.2,-20.4,1.2,-.1,"#e2b888"],["pig",6,-21,1.15]],canal:1},{g:"nile",it:[["fort",3.8,-23.6,1.35,-.18],["palm",-7.4,-16.4,1.25],["palm",-5.6,-17,1.1],["palm",7.7,-16.6,1.2],["mash",-7.6,-22,1.2,.2,"#c98a5a"],["reeds",5.6,-16,1.2]],mv:li([-3,-20.2,1.25],[-.2,-18.4,1])},{g:"sea",ts:["#2f8fb8","#7accd0"],wall:1,it:[["light",-5.6,-20.6,1.15],["ship",4.6,-25.5,1.05,.1],...fa()],mv:li([-1.4,-19.8,1.2],[2.4,-18.2,1])},{g:"sea",ts:["#1f7fb0","#4fb8cc"],wall:1,it:[["light",-5.8,-19.4,1.2,0,"#2f8a5a"],["ship",2.2,-22.4,1.35,0],["crane",7.4,-19.2,1.2,-.4]],mv:[["skiff",-1.8,-17.8,1,.2,"#f0b43c"],["skiff",3.6,-17.6,1,-.2,"#e0562e"]]},{g:"sea",ts:["#2f97a8","#84d0c0"],it:[["tree",-7.2,-16.2,1.25,0,"#f6a63c"],["tree",7,-16.4,1.3,0,"#f6a63c"],["palm",-5,-16.6,1.15],["ship",3.8,-26,1.1,0],...fa(-16).slice(1,3)],mv:li([-2.6,-20.6,1.2],[1.6,-18.8,1.05])},{g:"sea",ts:["#1a7aa8","#4fb2c4"],wall:1,it:[["mount",-4.6,-29,1.35,0],["mount",5.5,-30,1.2,.3],["ship",2,-21.6,1.3,0]],mv:[["skiff",-4.4,-18,1.1,.2,"#e0562e"],["skiff",5.6,-17.8,1,-.2,"#3f9a52"]]},{g:"sea",ts:["#1f93b8","#74d2d4"],it:[["palm",-7.6,-16,1.3],["palm",-5.8,-17,1.15],["palm",-3.9,-15.9,1.05],["palm",4.2,-16,1.15],["palm",6,-17,1.3],["palm",7.9,-16,1.2],["tent",.4,-16.4,.95]],mv:[["camel",2.6,-15.6,.8,0],...li([-1.8,-20.8,1.15],[4,-22.6,1.15])]},{g:"sea",ts:["#0f8fc0","#5fe0dc"],it:[["mount",-5.4,-26,1.3,.1,["#b8603c","#9c4a2e","#d08058"]],["mount",4.8,-28,1.35,.4,["#c06a44","#a2502f","#d88a60"]],...fa(),["palm",-8.4,-16.6,1.1]],mv:[...li([1,-20.4,1.1]),["skiff",-3.2,-18.4,1,.1,"#fbf7ee"],["skiff",4.6,-18.2,1,-.2,"#f0b43c"]]},{g:"farm",canal:1,it:[["wheel",-4.6,-18.2,1.25,.1],["wheel",-.8,-18.6,1.35,0],["wheel",3.2,-18.2,1.25,-.1],["palm",-7.6,-16.8,1.25],["palm",6.2,-17,1.25],["palm",7.9,-16.4,1.1]]},{g:"sand",it:[["step",-2.4,-21.6,1.35,.45],["palm",-7.4,-16.6,1.2],["palm",4.2,-16.8,1.2],["palm",5.9,-17.8,1.3],["house",7.6,-20,1.2,-.3,"#dcb078"],["dune",4.4,-24,1.4]],mv:[["camel",1.6,-16.4,.9,.1]]},{g:"nile",wall:1,it:[["palm",-6.8,-16.2,1.2],["palm",6.8,-16.2,1.2],["minaret",-4.4,-26,1.5],["mosque",-7.4,-26.6,1.3,0],["mount",5,-30,1.1,0,["#e2c594","#d2b07a","#eed6a8"]],["cols",6.2,-24.4,1.1]],mv:li([-2,-20.2,1.3],[2.6,-19,1.15])},{g:"nile",wall:1,it:[["bridge",0,-21.6,1.35,0,9,"#d8c09a"],["palm",-7,-16.2,1.2],["palm",7,-16.2,1.2]],mv:li([-3.4,-18.4,1.05],[3.6,-18.2,1.05])},{g:"sand",it:[["pylon",0,-20.4,1.35],["palm",-6.8,-16.8,1.25],["palm",6.8,-16.8,1.25],["cols",-6.4,-20.6,1.1,.1],["cols",6.4,-20.6,1.1,-.1],["mount",-7,-30,1.1,0,["#e2c594","#d2b07a","#eed6a8"]]]},{g:"sand",it:[["cols",-1.1,-19.8,1.5],["cols",2.9,-19.8,1.5],["pots",-5.4,-16.4,1.5,.1],["pots",5.8,-16.4,1.5,-.1],["palm",-7.6,-18,1.3],["palm",7.8,-18.2,1.3],["mount",0,-30,1.3,0]]},{g:"sand",it:[["pylon",-.6,-20.8,1.4],["obel",-4.2,-18.4,1.15],["obel",3,-18.4,1.15],["sphinx",-2.4,-16.8,.85,0],["sphinx",1.2,-16.8,.85,0],["palm",-7.4,-17.4,1.25],["palm",7.4,-17.4,1.25],["cols",6,-21.4,1.2]],mv:[["balloon",5.6,-22,1.05,3],["balloon",-7,-25,.9,3.4]]},{g:"nile",it:[["nub",-7,-17.4,1.2,.25,"#2f86ba","#ffd15a"],["nub",-4.6,-18.2,1.15,.1,"#f0b43c","#2f86ba"],["nub",7,-17.4,1.2,-.25,"#e0672e","#fff1c0"],["nub",5,-26.5,1.3,0,"#8a5ab0","#ffd15a"],["cliff",-1,-26,1.2,0,"#b8886a"],["dune",0,-29,2.2],["palm",5,-16.4,1.1]],mv:li([-1.2,-20.4,1.25],[2.6,-18.9,1.1])},{g:"sea",ts:["#0f86c4","#4fd8e0"],it:[["mount",-5,-30,1.3,0],...fa(),["palm",-8.4,-16.8,1.15],["palm",8.4,-16.8,1.15]],mv:[["yacht",-2.4,-20.6,1.2,.1],["yacht",3.6,-22.6,1.2,-.15],["skiff",.8,-18,1,.1,"#f0b43c"]]},{g:"sand",it:[["dune",-4.6,-22,1.5],["dune",4.8,-23.4,1.6,.3],["dune",0,-27,2],["palm",-2.4,-17.2,1.3],["palm",-.6,-16.6,1.15],["palm",1.4,-17.3,1.35],["palm",-7.6,-16.6,1.15],["house",5.6,-17.6,1.05,-.2,"#cf9c62"],["house",7.6,-18.2,1.05,-.3,"#dcae74"]],pool:1,mv:[["camel",3.4,-16.2,.85,3.1]]},{g:"sea",ts:["#12a0c4","#8af0e2"],it:[["cliff",-5.4,-19.4,1.5,.2],["cliff",6.4,-21.4,1.4,-.2],...fa().slice(1,3),["umb",.2,-15.8,1,0,"#e58aa8"]],mv:[...li([1,-21,1.15]),["skiff",-1.6,-18.2,1,.2,"#2f7fb4"]]}],By={sand:["#f3d9a2","#e3bf80","#fff0c8"],farm:["#7fb84e","#63a03c","#a8d468"],city:["#d8bd92","#c4a678","#e9d6b2"],sea:["#f0d9a6","#e2c488","#fbecc8"],nile:["#8fb85a","#76a046","#b0cc78"]},ky=(i,t)=>zt(512,512,e=>{let n=By[i];e.fillStyle=n[0],e.fillRect(0,0,512,512);for(let s=0;s<260;s++)e.globalAlpha=.12+ut()*.25,e.fillStyle=n[1+s%2],e.beginPath(),e.ellipse(ut()*512,ut()*512,8+ut()*40,4+ut()*14,ut()*.4,0,7),e.fill();if(e.globalAlpha=1,t)for(let s=0;s<16;s++){e.fillStyle="rgba(80,60,24,.28)",e.fillRect(0,s*32+22,512,7);for(let r=0;r<32;r++)e.fillStyle=r%2?"#4f9434":"#8ccc58",e.beginPath(),e.arc(r*16+8,s*32+10,6+ut()*3,0,7),e.fill()}}),Qc=(i,t)=>zt(1024,1024,(e,n,s)=>{let r=e.createLinearGradient(0,0,0,s);r.addColorStop(0,t?"#1a3468":i[0]),r.addColorStop(.72,t?"#24508a":i[0]),r.addColorStop(1,t?"#3a78a8":i[1]),e.fillStyle=r,e.fillRect(0,0,n,s);for(let a=0;a<520;a++){let o=ut()*s,l=.5+o/s*1.3,c=ut()*n;e.strokeStyle=a%3?`rgba(235,252,255,${.1+ut()*.28})`:`rgba(8,60,100,${.1+ut()*.16})`,e.lineWidth=1.4*l+ut()*2,e.beginPath(),e.moveTo(c,o),e.quadraticCurveTo(c+14*l,o-6*l,c+28*l,o),e.quadraticCurveTo(c+42*l,o+5*l,c+54*l,o),e.stroke()}}),zy=([i,t,e,n=1,s=0,r],a)=>{let o,l=new $t;if(i==="sail")o=md(n,["#8a4a24","#2f7fb4","#b8342c"][a%3]);else if(i==="skiff")o=gd(r,n);else if(i==="balloon")o=Fy(a%2?["#2f86ba","#fff3d8","#c9427a"]:void 0),o.scale.setScalar(n),o.y=s,s=0;else if(i==="yacht"){let c=Fe(l,0,0,0,n),h=bt("#fdfbf6",.3);pd(c,"#fdfbf6"),c(h,L(1.2,.3,.5,.1),[-.1,.55,0]),c(bt("#22304e",.15),L(1,.13,.52,.05),[-.05,.58,0]),c(h,L(.7,.2,.42,.08),[-.2,.8,0]),o=l.done()}else da[i](l,0,0,n,0),o=l.done();return o.position.set(t,o.y||0,e),o.rotation.y=s,{g:o,k:i,x:t,z:e,i:a,r:s}},Gy={fort:2.6,mosque:2.2,pyr:3,step:2.8,bridge:4,pylon:2.8,cols:1.8,house:1.1,mash:1.1,nub:1.2,pig:1,tent:1.6,wheel:1.4,cliff:2.8,sphinx:1.3,tree:.9,palm:.7,umb:.8,pots:1.3,mount:0,dune:0,ship:0},ud,_d=(i,t)=>{ud=ud||zt(64,64,r=>{let a=r.createRadialGradient(32,32,2,32,32,32);a.addColorStop(0,"rgba(70,36,10,.62)"),a.addColorStop(.55,"rgba(70,36,10,.34)"),a.addColorStop(1,"rgba(70,36,10,0)"),r.fillStyle=a,r.fillRect(0,0,64,64)});let e=new $t,n=new He({map:ud,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});n.keep=1;let s=0;t.forEach(([r,a,o])=>{o&&++s&&e.add(n,new Xt(o*2.7,o*1.7).rotateX(-1.5708),[r+o*.22,.012,a+o*.18])}),s&&i.add(e.done({cast:!1}))};function th(i,t,e,n=1){let s=Wi[e.g]||Wi[0],r=new $t,a=e.night,o=s.g==="sea"||s.g==="nile",l=(f,m,v,g)=>{let _=new Zt(f,m);return _.rotation.x=-Math.PI/2,_.position.set(0,v,g),_.receiveShadow=!0,i.add(_),_},c=-14.2,h=s.g==="nile"?-16.8:s.wall?-15.9:-17,u=ky(s.g,s.g==="farm");if(u.wrapS=u.wrapT=An,u.repeat.set(10,o?2:8),l(new Xt(70,o?5.5:46),vt("#fff",.97,0,{map:u}),-.03,o?c-2.7:c-23),o){let f=s.ts||["#3a86a0","#7ab8b0"],m=Qc(f,a);m.wrapS=An,m.repeat.set(3,1),l(new Xt(90,50),vt("#fff",.28,0,{map:m}),-.012,h-25);let v=[];for(let g=0;g<=40;g++)v.push(new O(-20+g,0,h+Math.sin(g*1.3)*.16));for(let[g,_]of[[0,.95],[-.5,.5]]){let M=new Zt(new Fi(new ai(v),160,.13,5),vt("#ffffff",.7,0,{transparent:!0,opacity:_}));M.scale.y=.25,M.position.z=g,i.add(M)}}if(s.canal){let f=Qc(["#3a86a0","#7ab8b0"],a);f.wrapS=An,f.repeat.set(6,.3),l(new Xt(70,1.7),vt("#fff",.25,0,{map:f}),0,-18.4)}if(s.pool){let f=l(new gs(1.7,40),vt(a?"#24508a":"#3fb0bc",.15),0,-15.8);f.scale.set(1.9,.6,1),f.position.x=-.6}if(s.wall){let f=bt("#fbf3e0",.75),m=Fe(r,0,0,-14.35);m(f,L(40,.12,.34,.03),[0,.1,0]),m(f,L(40,.1,.3,.03),[0,.72,0]);for(let v=0;v<80;v++)m(f,Kt([[.05,0],[.085,.1],[.05,.26],[.085,.42],[.05,.5]],8),[-19.9+v*.5,.16,0]);for(let v=0;v<9;v++){m(f,L(.36,.95,.4,.04),[-16+v*4,.48,0]),m(S.iron,$(.035,.06,1.6,8),[-16+v*4,1.7,0]);for(let g of[-1,1])m(S.iron,jt([[0,2.4,0],[g*.2,2.55,0],[g*.34,2.4,0]],.02,8,5),[-16+v*4,0,0]),m(S.bulb,ct(.11,10),[-16+v*4+g*.34,2.3,0])}}for(let[f,m,v,g=1,_=0,...M]of s.it)da[f](r,m,v,g*n,_,...M);i.add(r.done()),_d(i,s.it.filter(f=>!(o&&f[2]<h-.5)).map(f=>[f[1],f[2],(Gy[f[0]]||1)*(f[3]||1)*n]));let p=(s.mv||[]).map(zy);return p.forEach(f=>{f.g.scale.multiplyScalar(n),t.add(f.g)}),p}var Ao=(i,t)=>{for(let e of i){let n=e.g,s=t*.5+e.i*2.1;e.k==="camel"?(n.position.y=Math.abs(Math.sin(t*1.6+e.i))*.02,n.position.x=e.x+Math.sin(t*.12+e.i)*.5):e.k==="balloon"?(n.position.y=3+Math.sin(s)*.35+e.i*.5,n.position.x=e.x+Math.sin(s*.3)*.8):(n.position.x=e.x+Math.sin(t*.1+e.i*1.7)*1.3,n.position.y=Math.sin(s*2)*.04,n.rotation.z=Math.sin(s*1.7)*.035)}};function eh(i,t,e=-44,n=10){let s=t.night,r=Wi[t.g]||Wi[0],a=zt(1024,512,(l,c,h)=>{let u=l.createLinearGradient(0,0,0,h);if((s?[[0,"#0b1036"],[.6,"#3a2560"],[1,"#c8644a"]]:[[0,"#3f9fdc"],[.55,"#9ad6ee"],[1,"#fff0cc"]]).forEach(([f,m])=>u.addColorStop(f,m)),l.fillStyle=u,l.fillRect(0,0,c,h),s)for(let f=0;f<160;f++)l.fillStyle=`rgba(255,246,214,${ut()})`,l.fillRect(ut()*c,ut()*h*.7,2,2);let p=l.createRadialGradient(c*.74,130,6,c*.74,130,s?90:170);if(p.addColorStop(0,s?"rgba(255,246,214,1)":"rgba(255,252,226,1)"),p.addColorStop(s?.3:.2,s?"rgba(255,240,200,.95)":"rgba(255,244,190,.9)"),p.addColorStop(s?.34:.4,"rgba(255,240,190,.22)"),p.addColorStop(1,"rgba(255,240,190,0)"),l.fillStyle=p,l.fillRect(0,0,c,h),!s)for(let f=0;f<9;f++){let m=ut()*c,v=60+ut()*240,g=.5+ut()*.8;for(let _=0;_<7;_++)l.fillStyle=_<3?"rgba(214,234,244,.55)":"rgba(255,255,255,.75)",l.beginPath(),l.ellipse(m+_%4*30*g-45*g,v-(_>2?7*g:0),34*g,15*g,0,0,7),l.fill()}if(r.g!=="sea"){l.fillStyle=s?"#33244f":r.g==="sand"?"#e0b878":"#8fb890",l.beginPath(),l.moveTo(0,h);for(let f=0;f<=30;f++)l.lineTo(f*c/30,h-34-Math.sin(f*1.7)*9-Math.sin(f*.6)*12);l.lineTo(c,h),l.fill()}}),o=new Zt(new Xt(76,30),new He({map:a,fog:!1,toneMapped:!1}));o.position.set(0,n,e),i.add(o)}var Ft=Math.PI,Ie=(i,t=.5,e=0,n)=>vt(i,t,e,n),or=()=>S.brass,Ds=(i,t,e,n,s,r=500)=>{for(let a=0;a<r;a++)i.fillStyle=`rgba(${ut()>.5?n:s},${ut()*.16})`,i.fillRect(ut()*t,ut()*e,1+ut()*4,1+ut()*4)},Co=(i,t,e,n,s=22)=>{for(let r=0;r<s;r++){i.strokeStyle=`rgba(${n},${.06+ut()*.22})`,i.lineWidth=.6+ut()*2.6,i.beginPath();let a=ut()*t,o=ut()*e;i.moveTo(a,o);for(let l=0;l<6;l++)i.lineTo(a+=ut()*80-26,o+=ut()*60-30);i.stroke()}},Jt=(i,t,e,n,s)=>{i.fillStyle=s,i.save(),i.translate(t,e);for(let r=0;r<2;r++)i.rotate(Ft/4*r),i.fillRect(-n*.72,-n*.72,n*1.44,n*1.44);i.restore()},ih=(i,t,e,n,s,r,a)=>{i.fillStyle=s,i.fillRect(0,0,t,e);let o=t/n,l=Math.round(e/o);i.lineCap="round";for(let[c,h,u]of[["rgba(20,6,0,.55)",2.5,o*.2],[r,0,o*.17]]){i.strokeStyle=c,i.lineWidth=u;for(let p=0;p<=n;p++)i.beginPath(),i.moveTo(p*o+h,0),i.lineTo(p*o+h,e),i.stroke();for(let p=0;p<=l;p++)i.beginPath(),i.moveTo(0,p*o+h),i.lineTo(t,p*o+h),i.stroke();for(let p=0;p<n;p++)for(let f=0;f<l;f++)i.beginPath(),i.arc((p+.5)*o+h,(f+.5)*o+h,o*.2,0,7),i.stroke()}for(let c=0;c<=n;c++)for(let h=0;h<=l;h++)i.fillStyle=r,i.beginPath(),i.arc(c*o,h*o,o*.23,0,7),i.fill(),i.fillStyle=a,i.beginPath(),i.arc(c*o-o*.06,h*o-o*.06,o*.09,0,7),i.fill()},wi=(i,t,e,n,s,r,a)=>{Jt(i,t,e,n,s),Jt(i,t,e,n*.86,r),Jt(i,t,e,n*.66,a),Jt(i,t,e,n*.52,r),Jt(i,t,e,n*.34,s),Jt(i,t,e,n*.17,a),i.strokeStyle=a,i.lineWidth=n*.035;for(let o=0;o<8;o++){let l=o*Ft/4+Ft/8;i.beginPath(),i.moveTo(t+Math.cos(l)*n*.34,e+Math.sin(l)*n*.34),i.lineTo(t+Math.cos(l)*n*.95,e+Math.sin(l)*n*.95),i.stroke()}},Vy={dirt:[512,4,8,.95,(i,t)=>{i.fillStyle="#b08a5e",i.fillRect(0,0,t,t),Ds(i,t,t,"80,50,24","240,214,170",1800);for(let e=0;e<26;e++)i.fillStyle=`rgba(90,60,34,${.1+ut()*.2})`,i.beginPath(),i.ellipse(ut()*t,ut()*t,5+ut()*22,4+ut()*12,ut()*3,0,7),i.fill()}],cement:[512,3,6,.75,(i,t)=>{i.fillStyle="#b3aca0",i.fillRect(0,0,t,t),Ds(i,t,t,"90,84,78","236,232,222",1600),Co(i,t,t,"80,74,70",7),i.strokeStyle="rgba(70,64,60,.55)",i.lineWidth=5,i.strokeRect(0,0,t,t)}],brick:[512,5,10,.85,(i,t)=>{i.fillStyle="#d8c0a0",i.fillRect(0,0,t,t);for(let e=0;e<8;e++)for(let n=-1;n<4;n++)i.fillStyle=["#b4552f","#c4633a","#a84a2a","#bb5c38"][(n*3+e*5+8)%4],i.fillRect(n*128+e%2*64+4,e*64+4,120,56);Ds(i,t,t,"60,20,8","255,210,170",900)}],check:[512,4,8,.22,(i,t)=>{for(let e=0;e<4;e++)for(let n=0;n<4;n++)i.fillStyle=(e+n)%2?"#23262e":"#f3ede0",i.fillRect(e*128,n*128,128,128);Co(i,t,t,"130,126,130",14),i.strokeStyle="rgba(60,50,44,.5)",i.lineWidth=3;for(let e=0;e<4;e++)i.strokeRect(e*128,0,128,t),i.strokeRect(0,e*128,t,128)}],parquet:[512,4,8,.38,(i,t)=>{let e=["#9a5a2c","#a8683a","#8a4c22","#b87a48"];for(let n=0;n<8;n++)for(let s=0;s<8;s++){i.save(),i.translate(s*64+32,n*64+32),(s+n)%2&&i.rotate(Ft/2);for(let r=0;r<4;r++)i.fillStyle=e[(s*5+n*3+r)%4],i.fillRect(-32,-32+r*16,64,15);i.restore()}Ds(i,t,t,"50,20,6","255,206,150",700)}],mosaic:[512,4,8,.3,(i,t)=>{i.fillStyle="#f2e6cc",i.fillRect(0,0,t,t);for(let e=0;e<2;e++)for(let n=0;n<2;n++){let s=e*256+128,r=n*256+128;Jt(i,s,r,112,"#1f6f78"),Jt(i,s,r,88,"#f0b43c"),Jt(i,s,r,66,"#a8342a"),Jt(i,s,r,40,"#f2e6cc"),Jt(i,s,r,20,"#1f6f78"),Jt(i,e*256,n*256,44,"#a8342a"),Jt(i,e*256,n*256,24,"#f0b43c")}Jt(i,512,512,44,"#a8342a"),Jt(i,512,0,44,"#a8342a"),Jt(i,0,512,44,"#a8342a"),Jt(i,512,256,44,"#a8342a"),Jt(i,256,512,44,"#a8342a")}],marble:[512,3,6,.1,(i,t)=>{i.fillStyle="#f7f3ec",i.fillRect(0,0,t,t),Co(i,t,t,"150,132,120",34),i.strokeStyle="#c79a4a",i.lineWidth=6,i.strokeRect(0,0,t,t),Jt(i,0,0,34,"#3a2a24"),Jt(i,t,0,34,"#3a2a24"),Jt(i,0,t,34,"#3a2a24"),Jt(i,t,t,34,"#3a2a24")}],baladi:[512,6,12,.55,(i,t)=>{for(let e=0;e<2;e++)for(let n=0;n<2;n++){let s=e*256,r=n*256;i.fillStyle="#dccbaa",i.fillRect(s,r,256,256),i.fillStyle="#5b7463";for(let[a,o]of[[0,0],[256,0],[0,256],[256,256]])i.beginPath(),i.arc(s+a,r+o,92,0,7),i.fill();i.fillStyle="#dccbaa";for(let[a,o]of[[0,0],[256,0],[0,256],[256,256]])i.beginPath(),i.arc(s+a,r+o,70,0,7),i.fill();i.fillStyle="#96553f";for(let a=0;a<8;a++)i.save(),i.translate(s+128,r+128),i.rotate(a*Ft/4),i.beginPath(),i.ellipse(0,-46,a%2?11:17,a%2?26:40,0,0,7),i.fill(),i.restore();i.fillStyle="#2c3a34",i.beginPath(),i.arc(s+128,r+128,17,0,7),i.fill();for(let[a,o]of[[0,0],[256,0],[0,256],[256,256]])Jt(i,s+a,r+o,34,"#96553f")}i.save(),i.beginPath(),i.rect(0,0,t,t),i.clip(),i.restore(),i.strokeStyle="rgba(60,40,24,.4)",i.lineWidth=3;for(let e of[0,256,512])i.beginPath(),i.moveTo(e,0),i.lineTo(e,t),i.moveTo(0,e),i.lineTo(t,e),i.stroke();Ds(i,t,t,"70,44,22","255,246,224",1100)}],kelim:[512,2,5,.8,(i,t)=>{for(let n=0;n<8;n++)i.fillStyle=["#5c3018","#6a381c","#54290f"][n%3],i.fillRect(0,n*64,t,62);i.fillStyle="#7a1f22",i.fillRect(36,26,440,460),i.fillStyle="#e8c67a";for(let n=0;n<22;n++)i.fillRect(40+n*20,12,8,14),i.fillRect(40+n*20,486,8,14);let e=["#1f4a52","#d9a23a","#7a1f22","#efe0bc"];for(let n=0;n<4;n++)i.strokeStyle=e[n],i.lineWidth=12,i.strokeRect(50+n*14,40+n*14,412-n*28,432-n*28);for(let n of[160,256,352])for(let s=0;s<4;s++){i.fillStyle=["#efe0bc","#1f4a52","#d9a23a","#7a1f22"][s];let r=58-s*15;i.beginPath(),i.moveTo(256,n-r*.8),i.lineTo(256+r*1.9,n),i.lineTo(256,n+r*.8),i.lineTo(256-r*1.9,n),i.fill()}Ds(i,t,t,"30,8,4","255,220,170",1300)}],herring:[512,4,8,.42,(i,t)=>{i.fillStyle="#b98d5e",i.fillRect(0,0,t,t);let e=["#caa071","#d6b083","#bf9262","#dcb98e"];for(let n=-2;n<10;n++)for(let s=0;s<4;s++)for(let r of[0,1])i.save(),i.translate(s*128+r*64,n*64+32),i.transform(1,r?-.6:.6,0,1,0,0),i.fillStyle=e[(s*3+n*5+r+12)%4],i.fillRect(1,r?20:-19,62,60),i.strokeStyle="rgba(90,54,24,.45)",i.lineWidth=2,i.strokeRect(1,r?20:-19,62,60),i.restore();Ds(i,t,t,"90,54,20","255,236,200",800)}],royal:[512,3,6,.12,(i,t)=>{i.fillStyle="#1d2a4a",i.fillRect(0,0,t,t),Co(i,t,t,"120,146,200",26),Jt(i,t/2,t/2,168,"#d9aa48"),Jt(i,t/2,t/2,154,"#f8f2e4"),Jt(i,t/2,t/2,112,"#7a1f2c"),Jt(i,t/2,t/2,74,"#d9aa48"),Jt(i,t/2,t/2,40,"#1d2a4a"),i.strokeStyle="#d9aa48",i.lineWidth=14,i.strokeRect(0,0,t,t)}]},w0=(i,t=1)=>{let e=Vy[i];return e?vt("#fff",e[3],0,{map:bn(zt(e[0],e[0],e[4]),t?e[1]:1,t?e[2]:1)}):null},Eo={dirt:["#8a6a44","#a8845a"],cement:["#7c766e","#989086"],brick:["#7a3018","#e0b070"],check:["#1b1d24","#d8b04a"],parquet:["#5a2c12","#c98a4a"],mosaic:["#17505a","#f0b43c"],marble:["#3a2a24","#d9b060"],royal:["#141d36","#d9aa48"],baladi:["#2f5240","#e9dcc0"],kelim:["#3a1a0c","#c98a3a"],herring:["#4a4640","#8a8276"]},A0=i=>Eo[i]&&vt("#fff",.4,0,{map:bn(zt(128,128,t=>{t.fillStyle=Eo[i][0],t.fillRect(0,0,128,128),i!=="dirt"&&i!=="cement"&&(Jt(t,64,64,34,Eo[i][1]),Jt(t,64,64,18,Eo[i][0])),t.fillStyle=Eo[i][1],t.fillRect(0,0,9,128),t.fillRect(119,0,9,128)}),1,32)}),Ls=(i,t)=>(e,n,s)=>{let r=e.createLinearGradient(0,0,0,s);r.addColorStop(0,i),r.addColorStop(1,t),e.fillStyle=r,e.fillRect(0,0,n,s);for(let a=0;a<40;a++)e.fillStyle=`rgba(255,255,255,${ut()*.07})`,e.beginPath(),e.ellipse(ut()*n,ut()*s,10+ut()*50,6+ut()*26,ut()*3,0,7),e.fill()},E0={mud:[Ls("#b58a5c","#a87a4c"),"#8a5f38",0,1],lime:[Ls("#e9e2d2","#dcd2bc"),"#5f8fb0",0,1],rose:[Ls("#e8a79a","#f0c4b0"),"#8a2f3a",1,1],sky:[Ls("#8fc4d8","#b8dde6"),"#f4f0e4",1,1],brick:[(i,t,e)=>{i.fillStyle="#d9c4a8",i.fillRect(0,0,t,e);for(let n=0;n<16;n++)for(let s=-1;s<9;s++)i.fillStyle=["#a84c2c","#b85a36","#9a4226","#c0643e"][(s*3+n*7+9)%4],i.fillRect(s*64+n%2*32+2,n*16+2,60,12)},"#3a2a24",1,6],zellij:[(i,t,e)=>{i.fillStyle="#f4ecd8",i.fillRect(0,0,t,e);for(let n=0;n<=8;n++)for(let s=0;s<=4;s++)Jt(i,n*64,s*64,27,(n+s)%2?"#1f7a86":"#2f56a0"),Jt(i,n*64,s*64,15,"#f4ecd8"),Jt(i,n*64,s*64,8,"#e0962e")},"#174f58",1,6],mashr:[(i,t,e)=>{i.fillStyle="#e8c890",i.fillRect(0,0,t,e),i.strokeStyle="#6b3416",i.lineWidth=7;for(let n=0;n<=16;n++)i.beginPath(),i.moveTo(n*32,0),i.lineTo(n*32,e),i.stroke();for(let n=0;n<=8;n++)i.beginPath(),i.moveTo(0,n*32),i.lineTo(t,n*32),i.stroke();i.fillStyle="#8a4a22";for(let n=0;n<=16;n++)for(let s=0;s<=8;s++)i.beginPath(),i.arc(n*32,s*32,10,0,7),i.fill()},"#5a2a12",1,5],zaman:[(i,t,e)=>{Ls("#efe3c0","#e2d2a4")(i,t,e),i.fillStyle="rgba(120,80,30,.06)";for(let n=0;n<9;n++)i.beginPath(),i.ellipse(ut()*t,e*(.5+ut()*.5),20+ut()*60,8+ut()*20,0,0,7),i.fill();i.fillStyle="#4f6b3e",i.fillRect(0,e*.1,t,5),i.fillRect(0,e*.26,t,5);for(let n=0;n<16;n++){let s=n*32+16,r=e*.185;Jt(i,s,r,12,n%2?"#a8462c":"#4f6b3e"),Jt(i,s,r,5,"#efe3c0")}},"#4a6a48",1,4],nost:[(i,t,e)=>{Ls("#d9a860","#c48a44")(i,t,e),i.fillStyle="#5a2712",i.fillRect(0,e*.04,t,e*.3);for(let n=0;n<5;n++)wi(i,n*128,e*.19,36,"#e9c67c","#5a2712","#f6ead0");for(let n=0;n<4;n++)wi(i,n*128+64,e*.19,22,"#c98a3a","#5a2712","#f6ead0");i.fillStyle="#e0b04e",i.fillRect(0,e*.04,t,4),i.fillRect(0,e*.33,t,4)},"#4a1f0e",1,4,i=>ih(i,512,256,16,"#2a0f06","#8a4a22","#d9904a")],slat:[Ls("#cfc6b8","#bdb3a4"),"#5a3a24",1,1,(i,t,e)=>{i.fillStyle="#1d1410",i.fillRect(0,0,t,e);for(let n=0;n<32;n++)i.fillStyle=["#8a5a34","#7c4e2c","#94643c"][n%3],i.fillRect(n*16,0,11,e),i.fillStyle="rgba(255,220,170,.22)",i.fillRect(n*16,0,2,e)}],modern:[Ls("#3d4650","#4a5560"),"#e2762e",1,1],gold:[(i,t,e)=>{i.fillStyle="#6b1a2c",i.fillRect(0,0,t,e);for(let n=0;n<=8;n++)for(let s=0;s<=4;s++){let r=n*64+s%2*32,a=s*64;i.fillStyle="#d9aa48";for(let o=0;o<6;o++)i.save(),i.translate(r,a),i.rotate(o*Ft/3),i.beginPath(),i.ellipse(0,-13,4.5,11,0,0,7),i.fill(),i.restore();i.beginPath(),i.arc(r,a,5,0,7),i.fill()}},"#2a0c14",1,5]};function R0(i){let t=E0[i];return t?{p:vt("#fff",i==="gold"?.45:.88,0,{map:bn(zt(512,256,t[0]),t[3],1)}),w:t[4]?vt("#fff",.5,0,{map:bn(zt(512,256,t[4]),6,1)}):vt(t[1],.45),rail:t[2]}:null}function sh(i,t){let e=new $t,n=t?Ie(t,.55):null,s=n||S.straw,r=(a,o=.022,l=.2,c=.2,h=.48)=>{for(let u of[-l,l])for(let p of[-c,c])e.add(a,$(o,o*.85,h,8),[u,h/2,p])};if(i==="crate"){e.add(S.wood,L(.5,.06,.5,.015),[0,.46,0]);for(let a of[-.21,.21])for(let o of[-.21,.21])e.add(S.wood,L(.06,.46,.06,.01),[a,.23,o]);for(let a of[.14,.3])for(let o of[-1,1])e.add(S.wood,L(.48,.07,.025,.01),[0,a,o*.23]).add(S.wood,L(.025,.07,.48,.01),[o*.23,a,0]);return n&&e.add(n,L(.44,.06,.44,.03),[0,.52,0]),e}if(i==="plastic"){let a=n||Ie("#f4f4f0",.35);e.add(a,L(.52,.05,.5,.025),[0,.48,0]);for(let o of[-.22,.22])e.add(a,$(.026,.034,.5,8),[o,.24,.2]).add(a,jt([[o,0,-.26],[o,.5,-.22],[o*1.02,1,-.31]],.032,12,7)).add(a,jt([[o*1.12,.5,.2],[o*1.16,.72,.16],[o*1.12,.74,-.24]],.026,12,7));for(let o=-2;o<3;o++)e.add(a,L(.055,.42,.022,.01),[o*.085,.76,-.265],[-.17,0,0]);return e.add(a,L(.5,.09,.035,.015),[0,.99,-.31]),e}if(i==="bamboo"){let a=Ie("#d9a452",.5),o=Ie("#8a5a22",.6);e.add(s,L(.5,.08,.48,.035),[0,.5,0]),r(a,.03,.22,.21,.5),e.add(a,jt([[-.24,.4,-.22],[-.27,.86,-.28],[0,1.12,-.32],[.27,.86,-.28],[.24,.4,-.22]],.032,30,8));for(let l=-3;l<4;l++)e.add(a,$(.012,.012,.52,6),[l*.062,.78,-.27],[-.13,0,0]);for(let l of[-.22,.22])for(let c of[.16,.34])e.add(o,new he(.032,.01,5,12).rotateX(Ft/2),[l,c,.21]);return e.add(a,$(.02,.02,.44,7),[0,.2,.21],[0,0,Ft/2]),e}if(i==="iron"){let a=S.iron;e.add(s,$(.26,.26,.07,24),[0,.5,0]).add(a,new he(.26,.018,7,28).rotateX(Ft/2),[0,.465,0]),r(a,.018,.18,.18,.47),e.add(a,jt([[-.23,.46,-.15],[-.25,.84,-.24],[0,1.1,-.3],[.25,.84,-.24],[.23,.46,-.15]],.02,30,7));for(let o of[-1,1])e.add(a,jt([[o*.03,.56,-.2],[o*.15,.68,-.23],[o*.09,.82,-.25],[o*.02,.74,-.24],[o*.06,.7,-.235]],.013,22,6));return e.add(or(),ct(.032,9),[0,1.11,-.3]),e}if(i==="leather"){let a=n||Ie("#6b2a1a",.32);e.add(a,L(.54,.14,.52,.06),[0,.5,.01]).add(a,L(.54,.52,.11,.05),[0,.82,-.25],[-.12,0,0]),r(S.dark,.026,.21,.2,.45);for(let o=-1;o<2;o++)for(let l=0;l<2;l++)e.add(or(),ct(.016,7),[o*.15,.74+l*.17,-.185-l*.02]);return e}if(i==="modern"){let a=n||Ie("#2fa89f",.4);e.add(a,Kt([[.001,.47],[.2,.47],[.29,.54],[.31,.66]],26),[0,0,0]).add(a,new Ye(.31,.3,.42,26,1,!0,Ft*.72,Ft*.56),[0,.84,0]);for(let o of[-1,1])for(let l of[-1,1])e.add(S.wood,$(.02,.014,.5,8),[o*.17,.235,l*.17],[l*.16,0,-o*.16]);return a.side=Ee,e}if(i==="dikka"){let a=n||vt("#fff",.85,0,{map:zt(128,128,o=>{["#8a2420","#e8c67a","#1f4a52","#8a2420","#d98a2e","#efe0bc","#8a2420","#1f4a52"].forEach((l,c)=>{o.fillStyle=l,o.fillRect(c*16,0,16,128)})})});e.add(S.wood,L(.98,.06,.5,.015),[0,.43,0]).add(a,L(.92,.1,.46,.04),[0,.5,.01]).add(S.wood,L(1,.07,.05,.015),[0,1.02,-.26]).add(S.wood,L(.98,.05,.05,.015),[0,.64,-.24]);for(let o of[-.45,.45]){for(let l of[-.2,.2])e.add(S.wood,Kt([[.03,0],[.03,.1],[.045,.16],[.025,.22],[.045,.3],[.03,.42]],10),[o,0,l]);e.add(S.wood,$(.028,.028,.62,8),[o,.74,-.25]).add(S.wood,L(.05,.05,.5,.015),[o,.72,0]).add(S.brass,ct(.035,8),[o,1.08,-.26])}for(let o=0;o<9;o++)e.add(S.wood,Kt([[.012,0],[.012,.06],[.026,.12],[.012,.18],[.026,.24],[.012,.34]],7),[-.36+o*.09,.66,-.25]);return e}if(i==="arab"){let a=Ie("#4a1f0e",.3),o=Ie("#f4e6c8",.2),l=vt("#fff",.45,0,{map:zt(256,256,c=>{c.fillStyle="#4a1f0e",c.fillRect(0,0,256,256),wi(c,128,128,116,"#e0b04e","#4a1f0e","#f6ead0");for(let h of[0,256])for(let u of[0,256])wi(c,h,u,46,"#e0b04e","#4a1f0e","#f6ead0")})});e.add(a,L(.58,.09,.54,.02),[0,.44,0]).add(n||Ie("#7a1f22",.85),L(.5,.09,.46,.04),[0,.52,.01]);for(let c of[-.25,.25]){for(let h of[-.23,.23])e.add(a,L(.06,.42,.06,.01),[c,.21,h]).add(o,L(.064,.03,.064,.005),[c,.3,h]);e.add(a,L(.06,.72,.06,.015),[c,.82,-.25]).add(a,jt([[c,.52,.2],[c*1.06,.74,.16],[c,.78,-.22]],.026,12,7)).add(S.brass,ct(.036,9),[c,1.21,-.25])}return e.add(a,L(.54,.08,.06,.02),[0,1.14,-.25]).add(a,L(.46,.5,.03,.005),[0,.85,-.255]).add(l,new Xt(.44,.48),[0,.85,-.236]).add(l,new Xt(.44,.48).rotateY(Ft),[0,.85,-.274]),e}if(i==="fauteuil"||i==="sofa"){let a=i==="sofa",o=a?1.12:.76,l=n||Ie(a?"#8d9a86":"#c9784a",.92),c=n||Ie(a?"#7c8a76":"#b9693e",.92);e.add(l,L(o,.2,.62,.07),[0,.3,0]).add(l,L(o,.52,.17,.08),[0,.66,-.29],[-.1,0,0]);for(let h of[-1,1])e.add(l,L(.14,.34,.62,.065),[h*(o/2-.05),.5,.01]);for(let h of a?[-.215,.215]:[0])e.add(c,L(a?.42:.5,.13,.48,.055),[h,.45,.04]).add(c,L(a?.4:.48,.36,.13,.06),[h,.7,-.18],[-.14,0,0]);a&&e.add(Ie("#d9903a",.9),L(.26,.26,.1,.045),[-.3,.66,-.05],[-.3,.3,.12]).add(Ie("#efe6d4",.9),L(.24,.24,.1,.045),[.3,.65,-.05],[-.3,-.3,-.1]);for(let h of[-1,1])for(let u of[-.24,.24])e.add(S.brass,$(.02,.013,.2,9),[h*(o/2-.1),.1,u]);return e}if(i==="velvet"){let a=n||Ie("#8a1f34",.85);e.add(a,L(.56,.15,.54,.07),[0,.5,.01]).add(or(),L(.6,.05,.58,.02),[0,.42,0]).add(a,L(.5,.58,.1,.05),[0,.9,-.26],[-.08,0,0]).add(or(),jt([[-.29,.44,-.25],[-.3,1.02,-.3],[-.14,1.24,-.32],[0,1.3,-.32],[.14,1.24,-.32],[.3,1.02,-.3],[.29,.44,-.25]],.028,36,8)).add(or(),ct(.05,12),[0,1.33,-.32]);for(let o of[-.24,.24])for(let l of[-.22,.22])e.add(or(),Kt([[.001,0],[.03,.01],[.022,.1],[.04,.28],[.03,.42]],12),[o,0,l]);for(let o of[-1,1])e.add(or(),jt([[o*.28,.5,.2],[o*.31,.72,.17],[o*.3,.74,-.22]],.02,14,7));return e}e.add(s,L(.5,.06,.48,.03),[0,.5,0]).add(S.wood,L(.54,.05,.52,.02),[0,.465,0]);for(let a of[-.23,.23])e.add(S.wood,$(.026,.022,.48,8),[a,.24,.21]).add(S.wood,jt([[a,0,-.24],[a,.5,-.22],[a,1.02,-.3]],.027,12,8)).add(S.brass,ct(.035,8),[a,1.05,-.303]).add(S.wood,$(.014,.014,.42,6),[a,.2,0],[Ft/2,0,0]);for(let a of[.68,.94])e.add(S.wood,L(.46,.07,.03,.012),[0,a,a===.68?-.243:-.285]);for(let a=-1;a<2;a++)e.add(S.wood,$(.013,.013,.24,6),[a*.12,.81,-.264]);return e}function C0(i){let t=new $t,e=(s,r,a=1.1)=>t.add(vt("#fff",s,0,{map:zt(512,512,r)}),new Xt(a,a).rotateX(-Ft/2),[0,.878,0]),n=s=>{t.add(s,Kt([[.05,.8],[.06,.7],[.1,.55],[.055,.42],[.09,.25],[.07,.14]],16));for(let r=0;r<4;r++)t.add(s,jt([[0,.2,0],[.18,.16,0],[.34,.03,0]],.04,10,7),[0,0,0],[0,Ft/4+r*Ft/2,0])};if(i==="barrel"){t.add(S.wood,Kt([[.001,0],[.3,0],[.38,.22],[.4,.42],[.37,.64],[.3,.8]],22)).add(S.dark,$(.56,.56,.07,26),[0,.84,0]);for(let[s,r]of[[.14,.36],[.42,.405],[.68,.365]])t.add(S.iron,new he(r,.018,6,28).rotateX(Ft/2),[0,s,0]);return t}if(i==="plastic"){let s=Ie("#c8302a",.35);t.add(s,L(1.14,.06,1.14,.05),[0,.848,0]);for(let r of[-.47,.47])for(let a of[-.47,.47])t.add(s,$(.04,.032,.82,9),[r,.41,a]);return e(.35,(r,a)=>{r.fillStyle="#d43a30",r.fillRect(0,0,a,a),r.strokeStyle="#fff4e0",r.lineWidth=12,r.strokeRect(36,36,a-72,a-72),Jt(r,a/2,a/2,70,"#fff4e0"),Jt(r,a/2,a/2,48,"#d43a30")},1.08),t}if(i==="marble"){t.add(S.iron,new he(.57,.025,7,34).rotateX(Ft/2),[0,.84,0]).add(S.marble,$(.57,.57,.06,34),[0,.848,0]);for(let s=0;s<3;s++)t.add(S.iron,jt([[.42,.82,0],[.1,.5,0],[.16,.22,0],[.42,.02,0]],.026,20,7),[0,0,0],[0,s*Ft*2/3,0]);return t.add(S.brass,ct(.06,12),[0,.47,0]),t}if(i==="copper"){t.add(S.copper,$(.6,.56,.05,40),[0,.845,0]).add(S.brass,new he(.6,.028,8,40).rotateX(Ft/2),[0,.872,0]).add(S.brass,new he(.36,.012,6,34).rotateX(Ft/2),[0,.872,0]).add(S.brass,new he(.18,.012,6,28).rotateX(Ft/2),[0,.872,0]);for(let s=0;s<6;s++)t.add(S.dark,$(.024,.024,1,8),[Math.cos(s*Ft/3)*.12,.42,Math.sin(s*Ft/3)*.12],[Math.sin(s*Ft/3)*.5,0,-Math.cos(s*Ft/3)*.5]);return t}if(i==="mosaic")return t.add(S.iron,L(1.16,.07,1.16,.02),[0,.84,0]),n(S.iron),e(.2,(s,r)=>{s.fillStyle="#f4e8cc",s.fillRect(0,0,r,r),Jt(s,r/2,r/2,226,"#1f7a86"),Jt(s,r/2,r/2,190,"#f4e8cc"),Jt(s,r/2,r/2,160,"#e0962e"),Jt(s,r/2,r/2,122,"#a8342a"),Jt(s,r/2,r/2,82,"#f4e8cc"),Jt(s,r/2,r/2,48,"#1f7a86");for(let a of[0,r])for(let o of[0,r])Jt(s,a,o,84,"#a8342a"),Jt(s,a,o,54,"#f0b43c")}),t;if(i==="glass")return t.add(Ie("#9fe0e4",.04,0,{transparent:!0,opacity:.5}),$(.58,.58,.035,36),[0,.857,0]).add(S.steel,new he(.58,.016,7,38).rotateX(Ft/2),[0,.857,0]).add(S.steel,$(.05,.05,.8,16),[0,.42,0]).add(S.steel,Kt([[.001,0],[.36,0],[.34,.04],[.06,.08]],28)),t;if(i==="ahwa"){t.add(S.marble,L(1.14,.06,1.14,.02),[0,.847,0]).add(S.brass,L(1.17,.035,1.17,.012),[0,.822,0]);for(let s of[-1,1])for(let r of[-1,1])t.add(S.iron,jt([[s*.5,.81,r*.5],[s*.24,.66,r*.24],[s*.12,.42,r*.12],[s*.26,.2,r*.26],[s*.46,.015,r*.46]],.026,20,7)).add(S.iron,jt([[s*.44,.78,r*.44],[s*.4,.62,r*.4],[s*.3,.64,r*.3],[s*.34,.72,r*.34]],.013,12,5));return t.add(S.brass,ct(.07,12),[0,.42,0]).add(S.iron,new he(.2,.016,6,24).rotateX(Ft/2),[0,.3,0]),e(.12,(s,r)=>{s.fillStyle="#f6f1e6",s.fillRect(0,0,r,r),Co(s,r,r,"120,110,104",30)},1.12),t}if(i==="arab"){let s=Ie("#4a1f0e",.28),r=vt("#fff",.4,0,{map:zt(256,256,a=>{a.fillStyle="#4a1f0e",a.fillRect(0,0,256,256),a.fillStyle="#1a0a04",a.beginPath(),a.moveTo(62,256),a.lineTo(62,150),a.quadraticCurveTo(62,84,128,58),a.quadraticCurveTo(194,84,194,150),a.lineTo(194,256),a.fill(),a.strokeStyle="#f4e6c8",a.lineWidth=7,a.stroke(),wi(a,40,34,26,"#e0b04e","#4a1f0e","#f6ead0"),wi(a,128,28,22,"#e0b04e","#4a1f0e","#f6ead0"),wi(a,216,34,26,"#e0b04e","#4a1f0e","#f6ead0");for(let o=0;o<8;o++)a.fillStyle="#f4e6c8",a.fillRect(12,74+o*22,9,9),a.fillRect(235,74+o*22,9,9)})});t.add(s,new Ye(.61,.61,.07,8).rotateY(Ft/8),[0,.84,0]).add(S.brass,new Ye(.625,.625,.02,8).rotateY(Ft/8),[0,.82,0]);for(let a=0;a<8;a++){let o=a*Ft/4;t.add(r,new Xt(.39,.8),[Math.sin(o)*.47,.41,Math.cos(o)*.47],[0,o,0])}return t.add(vt("#fff",.22,0,{map:zt(512,512,(a,o)=>{a.fillStyle="#4a1f0e",a.fillRect(0,0,o,o),wi(a,256,256,210,"#e0b04e","#4a1f0e","#f6ead0");for(let l=0;l<8;l++){let c=l*Ft/4+Ft/8;wi(a,256+Math.cos(c)*206,256+Math.sin(c)*206,34,"#e0b04e","#4a1f0e","#f6ead0")}})}),new gs(.6,8,Ft/8).rotateX(-Ft/2),[0,.8785,0]),t}if(i==="oak"){t.add(Ie("#b98a5a",.45),L(1.2,.08,1.2,.035),[0,.835,0]);for(let s of[-1,1])t.add(S.iron,L(.05,.8,.05,.008),[s*.48,.4,.42]).add(S.iron,L(.05,.8,.05,.008),[s*.48,.4,-.42]).add(S.iron,L(.05,.04,.88,.008),[s*.48,.03,0]).add(S.iron,L(.05,.04,.88,.008),[s*.48,.785,0]);return e(.4,(s,r)=>{for(let a=0;a<5;a++)s.fillStyle=["#c79a68","#be8f5d","#cfa474","#b98a58","#c99e6e"][a],s.fillRect(a*103,0,102,r);s.strokeStyle="rgba(92,54,22,.28)";for(let a=0;a<60;a++){s.lineWidth=.8+ut()*2;let o=ut()*r;s.beginPath(),s.moveTo(o,0),s.bezierCurveTo(o+ut()*16-8,r*.3,o+ut()*16-8,r*.6,o,r),s.stroke()}},1.17),t}if(i==="ebony"){t.add(Ie("#1d1512",.2),L(1.18,.09,1.18,.03),[0,.83,0]),n(Ie("#1d1512",.2));for(let s=0;s<4;s++)t.add(S.brass,ct(.055,12),[Math.cos(Ft/4+s*Ft/2)*.35,.045,Math.sin(Ft/4+s*Ft/2)*.35]);return t.add(S.brass,new he(.1,.02,7,20).rotateX(Ft/2),[0,.55,0]),e(.12,(s,r)=>{s.fillStyle="#1b1310",s.fillRect(0,0,r,r),s.strokeStyle="#e0b04e",s.lineWidth=12,s.strokeRect(34,34,r-68,r-68),s.lineWidth=4,s.strokeRect(56,56,r-112,r-112),Jt(s,r/2,r/2,120,"#e0b04e"),Jt(s,r/2,r/2,104,"#1b1310"),Jt(s,r/2,r/2,70,"#f4ead4"),Jt(s,r/2,r/2,44,"#7a1f2c")}),t}return null}function P0(i){return i==="plank"?{b:S.wood,t:S.dark,p:S.dark}:i==="tile"?{b:vt("#fff",.25,0,{map:bn(zt(256,256,t=>{for(let e=0;e<4;e++)for(let n=0;n<4;n++)t.fillStyle=(e+n)%2?"#f4f0e4":"#2478b4",t.fillRect(e*64+1,n*64+1,62,62)}),2,1)}),t:S.marble,p:0}:i==="zaman"?{b:vt("#fff",.25,0,{map:bn(zt(256,256,t=>{for(let e=0;e<4;e++)for(let n=0;n<4;n++)t.fillStyle=(e+n)%2?"#f0e6cc":"#3f6b52",t.fillRect(e*64+1,n*64+1,62,62),Jt(t,e*64+32,n*64+32,17,(e+n)%2?"#3f6b52":"#f0e6cc"),Jt(t,e*64+32,n*64+32,8,"#a8462c")}),2,1)}),t:S.copper,p:0}:i==="arab"?{b:vt("#fff",.4,0,{map:bn(zt(512,256,t=>{ih(t,512,256,20,"#2a0f06","#8a4a22","#d9904a");for(let e of[128,384])t.fillStyle="#4a1f0e",t.fillRect(e-78,40,156,176),t.strokeStyle="#e0b04e",t.lineWidth=6,t.strokeRect(e-72,46,144,164),wi(t,e,128,66,"#e0b04e","#4a1f0e","#f6ead0")}),2,1)}),t:Ie("#2a120a",.15),p:0}:i==="slat"?{b:vt("#fff",.5,0,{map:bn(zt(256,128,E0.slat[4]),3,1)}),t:Ie("#22201f",.12),p:0}:i==="copper"?{b:S.copper,t:S.dark,p:S.brass}:i==="marble"?{b:S.marble,t:Ie("#2a2624",.12),p:S.brass}:i==="steel"?{b:Ie("#38424c",.3,.4),t:S.steel,p:Ie("#e2762e",.4)}:i==="royal"?{b:vt("#fff",.3,0,{map:bn(zt(256,256,t=>{t.fillStyle="#24100c",t.fillRect(0,0,256,256),Jt(t,128,128,104,"#d9aa48"),Jt(t,128,128,90,"#24100c"),Jt(t,128,128,58,"#d9aa48"),Jt(t,128,128,30,"#7a1f2c")}),3,1)}),t:Ie("#f8f2e4",.08),p:S.brass}:null}function I0(i,t,e,n,s){let r={chalk:["#26332c","#8a5a2c","#f6f2e4",0],paint:["#2f6f9c","#f4e6c0","#fff6dc",0],neon:["#1a1230","#ff4f93","#7af0ff",1],brass:["#3a1d10","#d9aa48","#ffd98a",0],led:["#0b0f1c","#35d07a","#fff",1],royal:["#5a1020","#f0c35a","#ffe9a8",0],enamel:["#1f4f9a","#f4f0e4","#ffffff",0],cinema:["#8a1a1a","#ffd98a","#fff3cf",0],mini:["#1b1b1d","#1b1b1d","#ffe6bc",0]}[i]||["#7a1c14","#f3c04a","#ffd86a",0],a=zt(1024,192,(o,l,c)=>{o.fillStyle=r[0],o.fillRect(0,0,l,c),o.strokeStyle=r[1],o.lineWidth=12,r[3]&&(o.shadowColor=r[1],o.shadowBlur=28),o.strokeRect(14,14,l-28,c-28),i==="royal"&&(Jt(o,78,c/2,40,r[1]),Jt(o,l-78,c/2,40,r[1]));let h=120;o.font=e("",h);let u=l-(i==="royal"?280:110);for(;o.measureText(t).width>u&&h>40;)o.font=e("",h-=6);o.fillStyle=r[2],o.textAlign="center",o.textBaseline="middle",r[3]?(o.shadowColor=r[2],o.shadowBlur=34,o.fillText(t,l/2,c/2+6)):(o.shadowColor="rgba(20,6,2,.8)",o.shadowOffsetY=6),o.fillText(t,l/2,c/2+6)});if(i==="cinema"){let o=new He({color:"#ffe9a8"}),l=ct(.034,7);for(let c=0;c<25;c++)for(let h of[-.36,.36])s(l,o,[-1.8+c*.15,3.3+h,-6.26+h*-.12],null,0);for(let c=0;c<4;c++)for(let h of[-1,1])s(l,o,[h*1.83,3.09+c*.14,-6.27],null,0)}s(L(3.7,.74,.1),i==="brass"||i==="royal"?S.brass:r[3]?S.iron:S.dark,[0,3.3,-6.36],[-.12,0,0]),s(new Xt(3.6,.66),vt("#fff",.5,0,{map:a,emissive:"#fff",emissiveMap:a,emissiveIntensity:r[3]?1.15:n?.8:.35}),[0,3.3,-6.3],[-.12,0,0],0)}var L0={none:0,straw:["#c9a25a","#b88c46"],red:["#c8342a","#fff4e0"],navy:["#1f3a6b","#f4ecd8"],sun:["#f0a32e","#fff4d8"],olive:["#5a7a34","#f4ecc8"],gold:["#23181a","#d9aa48"],zaman:["#3f6b52","#efe3c4"],nost:["#7a1f22","#e8cf94"],char:["#3a3a3c","#d8cfc0"]};function D0(i,t,e,n){let s=[-3.9,-.6,2.6];if(i==="lampion"&&s.forEach((r,a)=>{for(let o of[-2.5,0,2.5]){let l=["#e8482e","#f0b43c","#2fa89f"][(a+o+3)%3|0],c=Ie(l,.6,0,{emissive:l,emissiveIntensity:.75});t.add(c,ct(.21,16).scale(1,.86,1),[o,2.95,r]).add(S.dark,$(.07,.07,.04),[o,3.14,r]).add(S.dark,$(.07,.07,.04),[o,2.77,r]).add(S.iron,$(.006,.006,.5,4),[o,3.4,r]),e(o,2.95,r,1,.45)}}),i==="arabesque"&&s.forEach(r=>{for(let a of[-2.4,2.4])t.add(S.brass,new De(.24,.22,8),[a,3.24,r]).add(S.brass,Kt([[.1,.5],[.2,.34],[.23,.16],[.12,.02],[.001,0]],8),[a,2.64,r]).add(S.bulb,Kt([[.09,.47],[.18,.33],[.205,.17],[.1,.05]],8).scale(1.04,1,1.04),[a,2.64,r]).add(S.brass,ct(.045,8),[a,2.6,r]).add(S.brass,$(.008,.008,.4,5),[a,3.5,r]),e(a,2.88,r,1.5,.6)}),i==="crystal"&&s.forEach(r=>{t.add(S.brass,$(.02,.02,.5,6),[0,3.55,r]).add(S.brass,ct(.09,12),[0,3.28,r]).add(S.brass,new he(.62,.022,7,36).rotateX(Ft/2),[0,3.12,r]).add(S.brass,new he(.34,.018,7,30).rotateX(Ft/2),[0,2.94,r]);for(let a=0;a<10;a++){let o=a*Ft/5,l=Math.cos(o)*.62,c=Math.sin(o)*.62;t.add(S.cream,$(.02,.02,.14,8),[l,3.2,r+c]).add(S.bulb,ct(.032,8),[l,3.29,r+c]).add(S.glass,new xs(.055),[l,3.02,r+c]),a%2&&t.add(S.glass,new xs(.05),[Math.cos(o)*.34,2.84,r+Math.sin(o)*.34])}e(0,3.2,r,2.6,.5)}),i==="fanoos"&&s.forEach((r,a)=>{for(let o of[-2.5,2.5]){t.add(S.iron,$(.007,.007,.5,4),[o,2.72+.72,r]).add(S.brass,new he(.09,.01,6,16),[o,2.72+.43,r]).add(S.brass,Kt([[.001,.36],[.07,.34],[.17,.22],[.19,.2]],18),[o,2.72,r]).add(Ie("#ffdf9a",.1,0,{transparent:!0,opacity:.65,emissive:"#ffb84a",emissiveIntensity:.9}),Kt([[.06,.2],[.12,.1],[.12,0],[.07,-.1]],16),[o,2.72,r]).add(S.bulb,ct(.045,8),[o,2.72+.03,r]).add(S.brass,Kt([[.07,-.1],[.15,-.14],[.16,-.22],[.1,-.28],[.001,-.28]],18),[o,2.72,r]);for(let c=0;c<4;c++)t.add(S.brass,$(.007,.007,.34,4),[o+Math.cos(c*Ft/2+.7)*.14,2.72+.04,r+Math.sin(c*Ft/2+.7)*.14]);e(o,2.72,r,1.5,.55)}}),i==="mashr"&&s.forEach(r=>{let a=vt("#fff",.5,0,{map:bn(zt(256,128,o=>ih(o,256,128,12,"#ffcf7a","#6b3416","#c98a4a")),2,1),emissive:"#ffb84a",emissiveIntensity:.35});for(let o of[-2.4,2.4])t.add(a,new Ye(.27,.27,.42,8,1,!0),[o,2.86,r]).add(S.dark,new Ye(.3,.3,.05,8),[o,3.09,r]).add(S.dark,new De(.29,.2,8),[o,3.21,r]).add(S.dark,new Ye(.3,.24,.06,8),[o,2.63,r]).add(S.brass,ct(.05,9),[o,2.57,r]).add(S.brass,$(.008,.008,.4,5),[o,3.5,r]),e(o,2.86,r,1.7,.55)}),i==="globe"&&s.forEach(r=>{let a=Ie("#fff4dc",.1,0,{emissive:"#ffd9a0",emissiveIntensity:.85});t.add(S.iron,L(4.6,.03,.03,.005),[0,3.45,r]),[[-2.1,.5,.17],[-1.5,.75,.12],[1.5,.75,.12],[2.1,.5,.17]].forEach(([o,l,c])=>{t.add(S.iron,$(.006,.006,l,4),[o,3.45-l/2,r]).add(S.brass,$(.035,.045,.06,10),[o,3.45-l,r]).add(a,ct(c,18),[o,3.42-l-c,r]),e(o,3.42-l-c,r,c*7,.4)})}),i==="neon")for(let[r,a]of[[-1,"#ff4f93"],[1,"#38e0f0"]]){let o=new He({color:a});t.add(o,L(.05,.05,15.4,.02),[r*4.5,3.05,1.2]).add(o,L(.05,.05,15.4,.02),[r*4.5,1.28,1.2]);for(let l=0;l<6;l++)e(r*4.4,3.05,-5+l*2.6,1.6,.28)}}function N0(i,t){let e=(n,s=[-2.3,.85,3.3])=>s.forEach(r=>{for(let a of[-4.2,4.2])n(a,r)});if(i==="jasmine"||i==="roses"){let n=i==="roses"?["#d42c4a","#ff7a9a","#f6d04a"]:["#fffdf4","#fff4c0","#ffffff"];e((s,r)=>{t.add(S.pot,L(.5,.34,.8,.04),[s,.17,r]);for(let a=0;a<16;a++)t.add(a%2?S.leaf:S.leaf2,ct(.13,8),[s+(ut()-.5)*.34,.44+ut()*.3,r+(ut()-.5)*.62]);for(let a=0;a<16;a++)t.add(Ie(n[a%3],.6),ct(.052,7),[s+(ut()-.5)*.44,.56+ut()*.32,r+(ut()-.5)*.7])})}if(i==="palm"&&e((n,s)=>{t.add(S.brass,Kt([[.001,0],[.2,0],[.26,.34],[.22,.38],[.001,.34]],18),[n,0,s]).add(S.dark,jt([[0,.3,0],[.03,.8,0],[0,1.35,0]],.055,10,8),[n,0,s]);for(let r=0;r<9;r++){let a=r*.698,o=jt([[0,1.35,0],[Math.cos(a)*.32,1.62,Math.sin(a)*.32],[Math.cos(a)*.66,1.36,Math.sin(a)*.66]],.05,10,5).scale(1,1,1);t.add(r%2?S.leaf:S.leaf2,o,[n,0,s])}}),i==="green")for(let n of[-1,1])for(let s of[-4.6,.3])for(let r=0;r<90;r++)t.add([S.leaf,S.leaf2,Ie("#2f7a3c",.7)][r%3],ct(.1,6).scale(.6,1,1.1),[n*(4.5-ut()*.08),1.35+ut()*1.75,s+(ut()-.5)*2.3])}var ua=(i,t,e=128,n=150)=>{i.fillStyle=t,i.beginPath(),i.ellipse(e,n,40,50,0,0,7),i.fill(),i.fillRect(e-15,n+36,30,40)},Ro=(i,t=144)=>{i.fillStyle="#22120c";for(let e of[-1,1])i.beginPath(),i.ellipse(128+e*16,t,6,4,0,0,7),i.fill();i.lineWidth=4,i.strokeStyle="#22120c";for(let e of[-1,1])i.beginPath(),i.moveTo(128+e*7,t-13),i.quadraticCurveTo(128+e*17,t-19,128+e*27,t-11),i.stroke()},nh=(i,t="#b8302e",e=178)=>{i.fillStyle=t,i.beginPath(),i.ellipse(128,e,12,5,0,0,7),i.fill()},pa=(i,t)=>{i.fillStyle=t,i.beginPath(),i.moveTo(40,300),i.quadraticCurveTo(50,222,112,214),i.lineTo(144,214),i.quadraticCurveTo(206,222,216,300),i.fill()},Hy=[["\u0633\u062A \u0627\u0644\u0637\u0631\u0628","#1f5a5e",i=>{i.fillStyle="#17100e",i.beginPath(),i.ellipse(128,128,54,52,0,0,7),i.fill(),i.beginPath(),i.arc(128,78,26,0,7),i.fill(),ua(i,"#d9a070"),pa(i,"#2f6f4a"),i.fillStyle="#17100e",i.beginPath(),i.ellipse(128,106,40,16,0,0,7),i.fill();for(let t of[-1,1])i.beginPath(),i.ellipse(128+t*19,145,16,12,0,0,7),i.fill();i.fillRect(116,141,24,5),nh(i),i.fillStyle="#ffe9a8";for(let t of[-1,1])i.beginPath(),i.arc(128+t*43,172,6,0,7),i.fill();i.fillStyle="#fffaf0",i.beginPath(),i.moveTo(168,300),i.lineTo(196,232),i.lineTo(214,300),i.fill()}],["\u0635\u0648\u062A \u0627\u0644\u062D\u0628","#8a2f2a",i=>{ua(i,"#c98a5c"),pa(i,"#1b1f2e"),i.fillStyle="#120c0a",i.beginPath(),i.moveTo(86,146),i.quadraticCurveTo(80,90,128,86),i.quadraticCurveTo(180,90,170,146),i.quadraticCurveTo(160,116,118,116),i.quadraticCurveTo(94,118,86,146),i.fill(),Ro(i),nh(i,"#a8584a"),i.fillStyle="#fffaf0",i.beginPath(),i.moveTo(112,214),i.lineTo(144,214),i.lineTo(128,274),i.fill(),i.fillStyle="#a8302a",i.beginPath(),i.moveTo(128,224),i.lineTo(108,214),i.lineTo(108,236),i.lineTo(128,224),i.lineTo(148,214),i.lineTo(148,236),i.fill(),i.fillStyle="#c8c8cc",i.fillRect(184,214,8,90),i.beginPath(),i.ellipse(188,204,14,20,0,0,7),i.fill()}],["\u0645\u0648\u0633\u064A\u0642\u0627\u0631 \u0627\u0644\u062C\u064A\u0644","#3a4a7a",i=>{ua(i,"#d09868"),pa(i,"#5a3a24"),i.fillStyle="#b8261e",i.beginPath(),i.moveTo(92,116),i.lineTo(100,58),i.lineTo(156,58),i.lineTo(164,116),i.fill(),i.strokeStyle="#16100e",i.lineWidth=5,i.beginPath(),i.moveTo(130,60),i.quadraticCurveTo(172,62,174,100),i.stroke(),Ro(i,146),i.lineWidth=3;for(let t of[-1,1])i.beginPath(),i.arc(128+t*17,147,14,0,7),i.stroke();i.fillStyle="#22140e",i.beginPath(),i.ellipse(128,170,17,5,0,0,7),i.fill(),i.fillStyle="#c98a3a",i.beginPath(),i.ellipse(112,278,62,40,-.3,0,7),i.fill(),i.fillStyle="#2a120a",i.beginPath(),i.arc(116,274,13,0,7),i.fill(),i.save(),i.translate(168,256),i.rotate(-.3),i.fillRect(0,-7,78,14),i.restore()}],["\u0646\u062C\u0645\u0629 \u0627\u0644\u0634\u0627\u0634\u0629","#b8862e",i=>{i.fillStyle="#5a2412";for(let[t,e,n]of[[82,130,30],[174,130,30],[80,172,28],[176,172,28],[128,98,46],[90,204,22],[166,204,22]])i.beginPath(),i.arc(t,e,n,0,7),i.fill();ua(i,"#edbd92"),pa(i,"#8a1f34"),i.fillStyle="#5a2412",i.beginPath(),i.ellipse(116,106,42,18,-.3,0,7),i.fill(),Ro(i),nh(i,"#c8202e"),i.fillStyle="#f4f0e8";for(let t=0;t<9;t++)i.beginPath(),i.arc(100+t*7,218+Math.sin(t/8*Ft)*12,4.5,0,7),i.fill();i.fillStyle="#f04a6a";for(let t=0;t<5;t++)i.beginPath(),i.arc(174+Math.cos(t*1.256)*9,108+Math.sin(t*1.256)*9,8,0,7),i.fill()}],["\u0645\u0644\u0643 \u0627\u0644\u0636\u062D\u0643","#4a7a3a",i=>{ua(i,"#c08050",128,152),pa(i,"#d8cbb0"),i.fillStyle="#1a100c",i.beginPath(),i.ellipse(128,104,58,11,0,0,7),i.fill(),i.fillStyle="#6a4a34",i.beginPath(),i.moveTo(90,104),i.lineTo(98,62),i.lineTo(158,62),i.lineTo(166,104),i.fill(),i.fillStyle="#a8302a",i.fillRect(92,90,73,10),Ro(i,146),i.fillStyle="#fffaf0",i.beginPath(),i.arc(128,176,21,0,Ft),i.fill(),i.strokeStyle="#5a1a14",i.lineWidth=4,i.stroke(),i.fillStyle="#1a100c",i.fillRect(114,166,28,7),i.fillStyle="#a8302a",i.fillRect(120,214,16,62)}],["\u0635\u0648\u062A \u0627\u0644\u062C\u0628\u0644","#6a3a6a",i=>{i.fillStyle="#e2b04a";for(let t=0;t<16;t++){let e=Ft+t/15*Ft;i.beginPath(),i.arc(128+Math.cos(e)*52,146+Math.sin(e)*56,20,0,7),i.fill()}for(let t of[-1,1])for(let e=0;e<3;e++)i.beginPath(),i.arc(128+t*54,156+e*24,18,0,7),i.fill();ua(i,"#f0c49c"),pa(i,"#2a6a8a"),Ro(i),nh(i,"#c8303e"),i.fillStyle="#ffd98a";for(let t of[-1,1])i.beginPath(),i.moveTo(128+t*42,168),i.lineTo(128+t*36,190),i.lineTo(128+t*48,190),i.fill()}]],Wy=(i,t)=>zt(256,340,(e,n,s)=>{let[r,a,o]=Hy[i];e.fillStyle="#ead6a8",e.fillRect(0,0,n,s),e.save(),e.beginPath(),e.rect(12,12,n-24,280),e.clip(),e.fillStyle=a,e.fillRect(0,0,n,s),e.fillStyle="rgba(255,232,170,.2)";for(let l=0;l<14;l+=2)e.beginPath(),e.moveTo(128,150),e.arc(128,150,260,l*Ft/7,(l+1)*Ft/7),e.fill();o(e),e.restore(),e.fillStyle="#7a1c14",e.font=t("",40),e.textAlign="center",e.textBaseline="middle",e.fillText(r,n/2,314),Ds(e,n,s,"90,56,20","255,240,200",500)});function U0(i,t,e,n,s,r){let a=(o,l,c,h,u,p,f)=>n(new Xt(h,u),vt("#fff",.6,0,{map:p,...f}),[o*4.5,l,c],[0,-o*Ft/2,0],0);if(i.art&&[[-1,-3.75],[-1,.62],[-1,4.3],[1,-2.95],[1,.1],[1,5.7]].forEach(([o,l],c)=>{t.add(S.dark,L(.06,1.2,.94,.015),[o*4.55,2.42,l]).add(S.brass,L(.05,1.12,.86,.01),[o*4.54,2.42,l]),a(o,2.42,l,.78,1.04,Wy(c,r))}),i.msh)for(let[o,l]of[[-1,-1.55],[1,-1.7],[1,4.4]]){t.add(S.dark,L(.16,1.62,1.5,.02),[o*4.56,2.05,l]).add(S.wood,L(.34,.09,1.66,.02),[o*4.5,1.24,l]).add(S.wood,L(.3,.1,1.62,.02),[o*4.5,2.9,l]);for(let h of[-.74,.74])t.add(S.wood,Kt([[.05,0],[.05,.2],[.075,.3],[.04,.45],[.075,.8],[.04,1.15],[.075,1.3],[.05,1.6]],10),[o*4.44,1.27,l+h]);let c=zt(512,560,(h,u,p)=>{ih(h,u,p,14,"#ffd68a","#6b3416","#d08a48"),h.fillStyle="#4a1f0e",h.fillRect(0,0,u,196);for(let f=0;f<9;f++){let m=["#e0402e","#2f8fc4","#ffd34d","#3aa85a"][f%4];h.fillStyle=m,h.beginPath(),h.moveTo(256,186),h.arc(256,186,164,Ft+f*Ft/9+.035,Ft+(f+1)*Ft/9-.035),h.fill()}h.fillStyle="#4a1f0e",h.beginPath(),h.arc(256,186,66,Ft,0),h.fill(),h.fillStyle="#ffe9b0",h.beginPath(),h.arc(256,186,52,Ft,0),h.fill(),wi(h,256,168,22,"#e0402e","#ffe9b0","#2f8fc4"),h.fillStyle="#e0b04e",h.fillRect(0,190,u,8)});n(new Xt(1.34,1.48),vt("#fff",.55,0,{map:c,emissive:"#fff",emissiveMap:c,emissiveIntensity:.22}),[o*4.47,2.06,l],[0,-o*Ft/2,0],0),e(o*4.3,2.2,l,1.7,.22)}if(i.mus){let o=Ie("#a8642e",.3),l=4.5;t.add(o,new Ye(.2,.24,.07,26).rotateZ(Ft/2).scale(1,1.15,1),[l,1.72,-.65]).add(o,new Ye(.16,.17,.07,26).rotateZ(Ft/2),[l,2.02,-.65]).add(S.dark,L(.05,.56,.05,.01),[l-.03,2.42,-.65]).add(S.dark,ct(.05,9),[l-.03,2.74,-.65]).add(S.cream,L(.012,.8,.03,.002),[l-.07,2.1,-.65]),t.add(S.brass,$(.02,.02,.86,9),[-l,2.5,3.2],[.5,0,0]).add(o,$(.018,.018,1,9),[-l,2.1,3.2],[-.4,0,0]),t.add(o,new he(.26,.04,8,30).rotateY(Ft/2),[-l,1.6,3.2]).add(S.cream,$(.25,.25,.02,28),[-l+.02,1.6,3.2],[0,0,Ft/2]);for(let c=0;c<6;c++)t.add(S.brass,$(.04,.04,.06,10),[-l,1.6+Math.cos(c*1.047)*.26,3.2+Math.sin(c*1.047)*.26],[0,0,Ft/2]);t.add(vt("#fff",.3,0,{map:zt(128,128,c=>{c.fillStyle="#1f5a5e",c.fillRect(0,0,128,128);for(let h=0;h<4;h++)for(let u=0;u<4;u++)Jt(c,h*32+16,u*32+16,13,(h+u)%2?"#f4e6c8":"#e0b04e")})}),Kt([[.17,0],[.15,.08],[.09,.26],[.1,.34],[.21,.5],[.22,.58]],22),[-3.95,0,-5.2]).add(S.cream,$(.21,.21,.02,24),[-3.95,.58,-5.2]).add(S.brass,new he(.215,.02,7,26).rotateX(Ft/2),[-3.95,.57,-5.2])}if(i.samovar){t.add(S.wood,L(.8,.8,.5,.03),[1.3,.4,-5.9]).add(S.brass,Kt([[.001,0],[.14,0],[.1,.08],[.24,.22],[.26,.46],[.14,.62],[.16,.68],[.06,.78],[.001,.8]],24),[1.3,.8,-5.9]).add(S.brass,jt([[.24,1.1,0],[.36,1.1,0],[.38,1.04,0]],.022,8,6),[1.3,0,-5.9]);for(let c of[-1,1])t.add(S.dark,jt([[c*.24,1.2,0],[c*.34,1.28,0],[c*.24,1.34,0]],.018,10,6),[1.3,0,-5.9])}if(i.clock){let o=zt(256,256,l=>{l.fillStyle="#fff6e0",l.beginPath(),l.arc(128,128,120,0,7),l.fill(),l.strokeStyle="#3a1a10",l.lineCap="round";for(let c=0;c<12;c++)l.lineWidth=c%3?6:13,l.beginPath(),l.moveTo(128+Math.cos(c*Ft/6)*96,128+Math.sin(c*Ft/6)*96),l.lineTo(128+Math.cos(c*Ft/6)*110,128+Math.sin(c*Ft/6)*110),l.stroke();l.lineWidth=12,l.beginPath(),l.moveTo(80,96),l.lineTo(128,128),l.lineTo(176,66),l.stroke()});t.add(S.brass,$(.44,.44,.08,32),[-4.52,2.35,1.55],[0,0,Ft/2]),n(new gs(.39,32),vt("#fff",.4,0,{map:o}),[-4.46,2.35,1.55],[0,Ft/2,0],0)}if(i.mirror&&(t.add(S.brass,L(.08,1.5,1.1,.03),[4.55,2.2,1.1]),n(new Xt(.94,1.34),vt("#dfeef2",.02,1),[4.5,2.2,1.1],[0,-Ft/2,0],0)),i.books){t.add(S.dark,L(.4,2.3,1.7,.02),[4.38,1.15,-4.3]);let o=["#a8302a","#1f6f78","#d9a23a","#2f4a8a","#5a7a34","#7a3a6a"].map(l=>Ie(l,.7));for(let l=0;l<4;l++){t.add(S.wood,L(.42,.04,1.62,.01),[4.36,.32+l*.54,-4.3]);for(let c=0;c<13;c++)t.add(o[(c*5+l*3)%6],L(.2,.3+(c*7+l)%4*.035,.095,.01),[4.24,.5+l*.54,-5.02+c*.118])}}if(i.aqua){t.add(S.dark,L(.7,.8,1.7,.03),[-4.1,.4,-4.3]).add(Ie("#3fb4d8",.05,0,{transparent:!0,opacity:.55,emissive:"#1f7aa8",emissiveIntensity:.5}),L(.56,.8,1.56,.02),[-4.1,1.22,-4.3]).add(S.iron,L(.62,.06,1.62,.01),[-4.1,1.65,-4.3]).add(S.straw,L(.5,.08,1.5,.02),[-4.1,.87,-4.3]);for(let c=0;c<8;c++){let h=Ie(["#ff8a2a","#ffd34d","#ff4f6a","#f4f4f4"][c%4],.4,0,{emissive:["#ff8a2a","#ffd34d","#ff4f6a","#aaaaaa"][c%4],emissiveIntensity:.5}),u=1.02+c*37%50/100,p=-4.3-.62+c*.17;t.add(h,ct(.06,9).scale(.5,.8,1.3),[-4.1+.29,u,p]).add(h,new De(.045,.08,5),[-4.1+.29,u,p-.1],[Ft/2,0,0])}e(-4.1+.3,1.3,-4.3,1.8,.4)}if(i.piano){let l=3.4+s,c=Ie("#17120f",.12);t.add(c,L(.7,1.25,1.6,.03),[3.5+.7,.62,l]).add(c,L(.42,.1,1.6,.02),[3.5+.26,.74,l]).add(S.cream,L(.26,.03,1.46,.005),[3.5+.2,.805,l]).add(S.dark,L(.4,.08,.8,.03),[3.5-.35,.5,l]);for(let h=0;h<14;h++)[2,6,9,13].includes(h)||t.add(c,L(.15,.03,.05,.005),[3.5+.26,.83,l-.66+h*.102]);for(let h of[-.3,.3])t.add(S.dark,$(.03,.02,.46,8),[3.5-.35,.23,l+h]).add(S.brass,$(.02,.02,.2,8),[3.5+.5,1.36,l+h*1.6]).add(S.bulb,ct(.03,8),[3.5+.5,1.49,l+h*1.6])}if(i.oud&&t.add(S.wood,Kt([[.001,0],[.2,.03],[.27,.2],[.2,.42],[.05,.58]],22).scale(.45,1,1),[-4.42,1.8,-2.8]).add(S.dark,L(.05,.42,.06,.01),[-4.42,2.55,-2.8]).add(S.dark,L(.05,.16,.06,.01),[-4.46,2.8,-2.8],[0,0,.7]).add(S.iron,$(.055,.055,.01,16),[-4.29,2.06,-2.8],[0,0,Ft/2]),i.arch){t.add(S.dark,L(.3,3,.36,.03),[-1.72,1.5,-6.05]).add(S.dark,L(.3,3,.36,.03),[1.72,1.5,-6.05]).add(S.brass,jt([[-1.72,2.2,0],[-1.6,2.75,0],[-.9,2.92,0],[0,2.98,0],[.9,2.92,0],[1.6,2.75,0],[1.72,2.2,0]],.06,40,8),[0,0,-6]);for(let o=0;o<8;o++)for(let l of[-1,1])t.add(S.brass,ct(.045,8),[l*1.72,.3+o*.36,-5.86])}}var xd=(i,t)=>"#"+new re(i).multiplyScalar(t).getHexString(),lr=4.7;function F0(i,t,e,n,s,r){let a=new $t,o=t.night,l=lr-3.4,c=3.4+l/2,h=18.4+r,u=-6.7+h/2;for(let g of[-1,1]){a.add(e,new Ke(.2,l,h),[g*4.7,c,u]).add(S.dark,L(.3,.16,h),[g*4.62,lr-.1,u]).add(S.dark,L(.27,.07,h),[g*4.6,3.42,u]);for(let _=0;_<h/1.15;_++)a.add(S.wood,L(.46,.15,.2,.03),[g*4.42,lr-.02,-6.2+_*1.15])}a.add(e,new Ke(9.4,l,.22),[0,c,-6.6]).add(S.dark,L(9.4,.14,.34),[0,3.45,-6.55]).add(S.dark,L(9.4,.18,.36),[0,lr-.08,-6.5]);let p=bn(zt(256,256,(g,_)=>{g.fillStyle="#7a4524",g.fillRect(0,0,_,_);for(let M=0;M<4;M++){g.fillStyle=["#6b3a1c","#7d4826","#734020","#84502c"][M],g.fillRect(M*64,0,61,_);for(let A=0;A<14;A++){g.strokeStyle=`rgba(30,12,4,${.08+ut()*.2})`,g.lineWidth=1+ut()*2;let b=M*64+ut()*58;g.beginPath(),g.moveTo(b,0),g.bezierCurveTo(b+5,90,b-5,170,b,_),g.stroke()}}}),5,1);a.add(vt("#fff",.75,0,{map:p}),new Ke(9.4,.1,1),[0,lr+.04,-6.1]);for(let g=0;g<9;g++)a.add(S.wood,L(.17,.22,1.1,.03),[-4+g,lr-.1,-6.1]);let f=zt(256,256,(g,_)=>{let M=g.createLinearGradient(0,0,0,_);M.addColorStop(0,o?"#ffb45a":"#ffe9b8"),M.addColorStop(1,o?"#ff8a3a":"#f6c684"),g.fillStyle=M,g.fillRect(0,0,_,_),g.strokeStyle="#4a2410",g.lineWidth=6;for(let A=0;A<=10;A++){let b=A*_/10;g.beginPath(),g.moveTo(b,0),g.lineTo(b,_),g.moveTo(0,b),g.lineTo(_,b),g.stroke()}g.fillStyle="#4a2410";for(let A=0;A<=10;A++)for(let b=0;b<=10;b++)g.beginPath(),g.arc(A*_/10,b*_/10,8,0,7),g.fill()}),m=new He({map:f,color:o?"#d8a070":"#e8d2ac"});for(let g of[-3.3,3.3])a.add(S.dark,L(1.5,.92,.3,.04),[g,4.02,-6.56]).add(m,new Xt(1.3,.74),[g,4.02,-6.4]),o&&s(g,4.02,-6.2,1.7,.3);let v=vt(o?"#4a3a40":"#a88a6a",.95);for(let g of[-1,1])a.add(v,new Ke(7,.2,h),[g*8.35,lr-.06,u]);i.add(a.done())}var qy=[[/عصير|قصب|فاكه/,"fruit"],[/كشري|فول|طعم|كباب|سمك|فطير|حواوش|مطعم|شاورم/,"food"],[/مكتب|كتب|جرايد/,"books"],[/فرن|عيش|مخبز/,"bread"],[/خياط|قماش|مكوج|ترزي|هدوم|ملابس|سجاد/,"cloth"],[/حلوان|حلوي|بسبوس|كناف|ايس/,"sweet"],[/عطار|بهار|بن/,"spice"]],Yy=i=>(qy.find(t=>t[0].test(i))||[0,"shop"])[1],O0={fruit:["#f08a24","#e8c22e","#c8362c","#6aa63a"],food:["#d89a4a","#b8532a","#e8d2a0","#7a3a1c"],books:["#8a2f2a","#2f5a7a","#d8b45a","#3f6a4a","#5a3a6a"],bread:["#d8a05a","#c4843c","#e6bd7e"],cloth:["#b8455a","#3f6fa0","#e0b04a","#4a8a7a","#8a5a9a","#e8dcc8"],sweet:["#e8a83a","#f6e2c0","#c86a8a","#8a4a24"],spice:["#b8421e","#d8962a","#7a5a2a","#5a7a3a"],shop:["#c8362c","#2f7fb4","#e8b83a","#4a9a5a","#f2ead8"]},Zy=(i,t)=>zt(768,448,(e,n,s)=>{let r=O0[i],a=e.createLinearGradient(0,0,0,s);a.addColorStop(0,"#ffdf9a"),a.addColorStop(.6,"#d99a54"),a.addColorStop(1,"#7a4422"),e.fillStyle=a,e.fillRect(0,0,n,s);let o=()=>r[ut()*r.length|0],l=(c,h,u,p)=>{let f=e.createRadialGradient(c-u*.35,h-u*.4,u*.1,c,h,u);f.addColorStop(0,"#fff2d0"),f.addColorStop(.25,p),f.addColorStop(1,xd(p,.4)),e.fillStyle=f,e.beginPath(),e.arc(c,h,u,0,7),e.fill()};for(let c=0;c<4;c++){let h=96+c*100;if(e.fillStyle="rgba(60,24,8,.28)",e.fillRect(0,h-84,n,16),i==="books")for(let u=8;u<n-10;){let p=9+ut()*14,f=50+ut()*26;e.fillStyle=o(),e.fillRect(u,h-f,p,f),e.fillStyle="rgba(255,226,150,.75)",e.fillRect(u+2,h-f+9,p-4,3),e.fillStyle="rgba(0,0,0,.25)",e.fillRect(u+p-2,h-f,2,f),u+=p+1}else if(i==="cloth")for(let u=6;u<n-40;u+=62)for(let p=0;p<4;p++)e.fillStyle=o(),e.beginPath(),e.roundRect(u,h-17-p*16,56,15,6),e.fill(),e.fillStyle="rgba(255,255,255,.22)",e.fillRect(u+4,h-14-p*16,48,3);else if(i==="fruit"||i==="spice")for(let u=0;u<6;u++){let p=o(),f=8+u*127;for(let m=0;m<3;m++)for(let v=0;v<6-m;v++)l(f+14+m*9+v*18,h-17-m*15,11,p);e.fillStyle="#6b3a1a",e.fillRect(f,h-14,118,14)}else if(i==="bread"||i==="sweet"||i==="food")for(let u=0;u<5;u++){let p=10+u*152;e.fillStyle="#c9ccd0",e.beginPath(),e.roundRect(p,h-12,138,12,5),e.fill();for(let f=0;f<2;f++)for(let m=0;m<6;m++)e.save(),e.translate(p+16+m*21,h-19-f*13),e.scale(1.25,.72),l(0,0,11,o()),e.restore()}else for(let u=8;u<n-16;){let p=18+ut()*16,f=34+ut()*34;e.fillStyle=o(),e.beginPath(),e.roundRect(u,h-f,p,f,4),e.fill(),e.fillStyle="rgba(255,250,230,.8)",e.fillRect(u+2,h-f*.62,p-4,f*.3),u+=p+4}e.fillStyle="#5a2e14",e.fillRect(0,h,n,11),e.fillStyle="rgba(255,214,140,.6)",e.fillRect(0,h,n,2)}for(let c of[150,384,618]){let h=e.createRadialGradient(c,14,4,c,14,150);h.addColorStop(0,"rgba(255,250,214,.95)"),h.addColorStop(.2,"rgba(255,220,140,.42)"),h.addColorStop(1,"rgba(255,190,90,0)"),e.fillStyle=h,e.fillRect(c-150,0,300,170)}});function B0(i,t,e,n,s){let r=e.night,a=e.shops||["\u0639\u0635\u064A\u0631 \u0627\u0644\u0628\u0631\u0643\u0629","\u0641\u0648\u0644 \u0648\u0637\u0639\u0645\u064A\u0629","\u0627\u0644\u0645\u0643\u0648\u062C\u064A"],o=5.2,l=-14.2,c=h=>vt("#fff",.95,0,{map:zt(512,512,(u,p,f)=>{u.fillStyle=h,u.fillRect(0,0,p,f);for(let m=0;m<90;m++)u.fillStyle=`rgba(${ut()>.5?"255,244,220":"90,56,30"},${ut()*.1})`,u.beginPath(),u.ellipse(ut()*p,ut()*f,12+ut()*70,8+ut()*40,ut()*3,0,7),u.fill();for(let m=0;m<14;m++){u.strokeStyle="rgba(70,40,20,.16)",u.lineWidth=1+ut()*2;let v=ut()*p,g=ut()*f;u.beginPath(),u.moveTo(v,g);for(let _=0;_<5;_++)u.lineTo(v+=ut()*40-20,g+=ut()*40);u.stroke()}})});a.forEach((h,u)=>{let p=(u-1)*o,f=["#1f6b57","#8a2f26","#24557f"][u],m=c([["#d8b98e","#e6d3b0","#cda27a"],["#ece6d8","#d5e2e4","#e8dac2"]][e.st===1?1:0][u]),v=vt(f,.5),g=Yy(h),_=6.6+[0,.7,.25][u];t.add(m,new Ke(o-.04,_,.6),[p,_/2,l-.3]);for(let x of[-1,1])t.add(v,L(.34,2.95,.3,.03),[p+x*2.3,1.48,l+.1]);t.add(v,L(o-.3,.2,.4,.03),[p,2.9,l+.12]).add(S.cream,L(o,.16,.5,.04),[p,_,l-.05]).add(S.cream,L(o,.12,.3,.03),[p,4.05,l+.08]);let M=Zy(g,r);t.add(new He({map:M,color:r?"#ffffff":"#cdbfae"}),new Xt(4.2,2.45),[p,1.5,l+.03]),t.add(v,L(4.4,.5,.34,.03),[p,.25,l+.12]).add(S.brass,L(4.3,.035,.37),[p,.5,l+.12]);for(let x of[-1.4,0,1.4])t.add(v,L(.085,2.4,.12),[p+x,1.6,l+.12]);t.add(v,L(4.3,.08,.12),[p,2.25,l+.12]);let A=O0[g];for(let x of[-1,1])if(g!=="books"&&g!=="cloth"){t.add(S.wood,L(1.15,.42,.6,.02),[p+x*1.3,.36,l+.68],[.22,0,0]);for(let y=0;y<6;y++)for(let D=0;D<3;D++)t.add(vt(A[(y/2+(x>0?2:0)|0)%A.length],.5),ct(.095,9),[p+x*1.3-.45+y*.18,.63-D*.045+ut()*.02,l+.52+D*.17])}else for(let y=0;y<4;y++)t.add(vt(A[(y+(x>0?2:0))%A.length],.8),L(.34,.9+ut()*.2,.05,.02),[p+x*1.3-.5+y*.34,2.05-.1,l+.42]);let b=zt(256,64,x=>{for(let y=0;y<8;y++)x.fillStyle=y%2?"#f4ead4":f,x.fillRect(y*32,0,32,64)}),I=vt("#fff",.9,0,{map:b,side:Ee});t.add(I,new Xt(4.7,1),[p,2.72,l+.66],[-1.12,0,0]).add(I,new Xt(4.7,.2),[p,2.41,l+1.1]);let w=zt(1024,176,(x,y,D)=>{let R=x.createLinearGradient(0,0,0,D);R.addColorStop(0,xd(f,1.25)),R.addColorStop(1,xd(f,.7)),x.fillStyle=R,x.fillRect(0,0,y,D),x.strokeStyle="#e8c06a",x.lineWidth=9,x.strokeRect(14,14,y-28,D-28),x.lineWidth=2,x.strokeRect(28,28,y-56,D-56),x.font=n("",104),x.textAlign="center",x.textBaseline="middle",x.fillStyle="rgba(0,0,0,.4)",x.fillText(h,y/2+4,D/2+2),x.fillStyle="#ffe9b4",x.fillText(h,y/2,D/2-4)});t.add(S.dark,L(4.6,.84,.14,.03),[p,3.48,l+.16]).add(new on({map:w,roughness:.5,emissive:"#ffffff",emissiveMap:w,emissiveIntensity:r?.55:.12}),new Xt(4.45,.74),[p,3.48,l+.24]);for(let x of[-1.5,0,1.5])t.add(S.iron,jt([[p+x,3.95,l+.1],[p+x,4.05,l+.35],[p+x,3.98,l+.52]],.018,10,5)).add(S.iron,new De(.1,.12,12),[p+x,3.96,l+.52]).add(S.bulb,ct(.045,8),[p+x,3.9,l+.52]),r&&s(p+x,3.82,l+.5,.9,.5);for(let x of[-1,1]){let y=p+x*1.25,D=r&&(u+(x>0))%2,R=vt(["#2f6a5a","#7a4a2a","#3a6480"][u],.7);t.add(S.cream,L(1.12,1.5,.12,.02),[y,5.15,l+.02]).add(new He({color:D?"#ffcf7a":r?"#1c1626":"#43525c"}),new Xt(.92,1.3),[y,5.15,l+.09]);for(let U of D?[-1,1]:[-1]){t.add(R,L(.5,1.32,.05,.01),[y+U*(D?.74:.24),5.15,l+.13]);for(let z=0;z<9;z++)t.add(S.dark,L(.4,.02,.02,.005),[y+U*(D?.74:.24),4.62+z*.13,l+.165])}D||t.add(R,L(.46,1.32,.05,.01),[y+.24,5.15,l+.13])}t.add(S.cream,L(4.1,.1,.75,.03),[p,4.33,l+.38]);for(let x=0;x<21;x++)t.add(S.iron,$(.013,.013,.55,5),[p-2+x*.2,4.63,l+.72]);if(t.add(S.iron,L(4.05,.04,.04),[p,4.91,l+.72]),u!==1)for(let x=0;x<5;x++)t.add(vt(["#e8e2d4","#a8455a","#4a7aa8","#e0b85a","#7aa07a"][x],.9,0,{side:Ee}),new Xt(.38,.42),[p-1.3+x*.5,4.62,l+.78]);else t.add(S.cream,L(.75,.5,.36,.04),[p+1.4,4.66,l+.3]).add(S.iron,$(.17,.17,.02,18),[p+1.4,4.66,l+.49],[Math.PI/2,0,0])})}function yd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ke;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],p=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=k0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][p]);let m=k0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function k0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Rn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new be(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let p=0,f=h.count;p<f;p++)for(let m=0;m<e;m++){let v=h.getComponent(p,m);o.setComponent(p+u,m,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Jy=new Float64Array(1),bS=new Int32Array(Jy.buffer);var Po=new O;function ci(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Po.copy(t),Po[n]=0,Po.normalize();let c=.5*a/(a+o),h=1-Po.angleTo(i)/l;return Math.sign(Po[e])===1?h*c:o/(a+o)+c+c*(1-h)}var rh=class i extends Ke{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new O,c=new O,h=new O(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,v=new O,g=.5/a;for(let _=0,M=0;_<u.length;_+=3,M+=2)switch(l.fromArray(u,_),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[_+0]=h.x*Math.sign(l.x)+c.x*r,u[_+1]=h.y*Math.sign(l.y)+c.y*r,u[_+2]=h.z*Math.sign(l.z)+c.z*r,p[_+0]=c.x,p[_+1]=c.y,p[_+2]=c.z,Math.floor(_/m)){case 0:v.set(1,0,0),f[M+0]=ci(v,c,"z","y",r,n),f[M+1]=1-ci(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),f[M+0]=1-ci(v,c,"z","y",r,n),f[M+1]=1-ci(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),f[M+0]=1-ci(v,c,"x","z",r,t),f[M+1]=ci(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[M+0]=1-ci(v,c,"x","z",r,t),f[M+1]=1-ci(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[M+0]=1-ci(v,c,"x","y",r,t),f[M+1]=1-ci(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),f[M+0]=ci(v,c,"x","y",r,t),f[M+1]=1-ci(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var zt=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Xs(n);return s.colorSpace=Qe,s.anisotropy=8,s},bn=(i,t,e)=>(i.wrapS=i.wrapT=An,i.repeat.set(t,e),i),vd=3,ut=()=>(vd=vd*16807%2147483647)/2147483647,S={},vt=(i,t=.7,e=0,n={})=>new on({color:i,roughness:t,metalness:e,...n}),$t=class{constructor(){this.m=new Map}add(t,e,n=[0,0,0],s){e=e.index?e.toNonIndexed():e,s&&e.applyMatrix4(new te().makeRotationFromEuler(new yn(...s))),e.translate(...n);for(let r of Object.keys(e.attributes))["position","normal","uv"].includes(r)||e.deleteAttribute(r);return this.m.has(t)||this.m.set(t,[]),this.m.get(t).push(e),this}done(t={}){let e=new tn;for(let[n,s]of this.m){let r=new Zt(yd(s),n);r.castShadow=t.cast??!n.transparent,r.receiveShadow=!0,e.add(r)}return e}inst(t){let e=new tn;for(let[n,s]of this.m){let r=new Ws(yd(s),n,t.length);t.forEach((a,o)=>r.setMatrixAt(o,new te().makeRotationY(a[2]||0).setPosition(a[0],0,a[1]))),r.castShadow=!n.transparent,r.receiveShadow=!0,r.frustumCulled=!1,e.add(r)}return e}},L=(i,t,e,n=.02)=>new rh(i,t,e,2,Math.min(n,i/2.1,t/2.1,e/2.1)),$=(i,t,e,n=20)=>new Ye(i,t,e,n),ct=(i,t=16)=>new zn(i,t,t*.75|0),Kt=(i,t=28)=>new Zs(new qs(i.map(e=>new dt(...e))).getPoints(i.length*6),t),jt=(i,t,e=30,n=8)=>new Fi(new ai(i.map(s=>new O(...s))),e,t,n),$y=[[0,-1,0],[-1,0,Math.PI/2],[1,0,-Math.PI/2],[0,1,Math.PI]],z0=1,ah=[{w:"#1f6b57",a:["#1f7a66","#fff0d2"],p:["#c08a4c","#dcb274"],f:["#b98e5e","#a8774a"],m:["rgba(128,44,22,.62)","rgba(40,92,82,.7)"],b:["#17324a","#e0672e","#f3cf7a"],t:"#1f6b57",wood:"#8a4a24"},{w:"#1f6fa8",a:["#2478b4","#ffffff"],p:["#b9cfd6","#e6eee9"],f:["#cfc9b4","#a9b7b6"],m:["rgba(26,96,150,.7)","rgba(214,120,48,.8)"],b:["#14507e","#ffffff","#6cc4d8"],t:"#1f6fa8",wood:"#a06a3c"},{w:"#9a5a34",a:["#b5452c","#f6dca4"],p:["#c99a5e","#e8c58c"],f:["#d0a56c","#b98650"],m:["rgba(120,50,20,.6)","rgba(30,90,110,.7)"],b:["#6b2f1c","#f0b43c","#2f8a94"],t:"#b5452c",wood:"#7a4322"},{w:"#3f7a34",a:["#4a9a3c","#fff4c8"],p:["#b8a45c","#dfd08c"],f:["#bb9a62","#9d8a52"],m:["rgba(56,100,40,.7)","rgba(200,80,40,.75)"],b:["#24502a","#f3cf5a","#e07a3a"],t:"#3f7a34",wood:"#8a5228"}];function bd(i){let t=ah[i.st||0];S.wood=vt(t.wood,.5,0,{map:zt(256,256,(e,n,s)=>{e.fillStyle="#f0e2d0",e.fillRect(0,0,n,s);for(let r=0;r<90;r++){e.strokeStyle=`rgba(70,28,8,${.08+ut()*.22})`,e.lineWidth=.6+ut()*2.4;let a=ut()*s;e.beginPath(),e.moveTo(0,a),e.bezierCurveTo(n*.3,a+ut()*14-7,n*.7,a+ut()*14-7,n,a),e.stroke()}})}),S.dark=vt("#4a2413",.5,0,{map:S.wood.map}),S.green=vt(t.w,.45),S.brass=vt("#f0b03c",.22,1),S.copper=vt("#e07a3c",.24,1),S.steel=vt("#cfd6da",.24,1),S.iron=vt("#2a2422",.5,.5),S.red=vt("#c22f22",.45),S.cream=vt("#f6e6c8",.7),S.marble=vt("#fff",.16,0,{map:zt(512,256,(e,n,s)=>{e.fillStyle="#f3eee6",e.fillRect(0,0,n,s);for(let r=0;r<26;r++){e.strokeStyle=`rgba(120,110,112,${.08+ut()*.2})`,e.lineWidth=.5+ut()*2.5,e.beginPath();let a=ut()*n,o=ut()*s;e.moveTo(a,o);for(let l=0;l<7;l++)e.lineTo(a+=ut()*70-20,o+=ut()*50-25);e.stroke()}})}),S.glass=vt("#bfe6ea",.05,0,{transparent:!0,opacity:.28,depthWrite:!1}),S.leaf=vt("#3f9a3c",.55,0,{side:Ee}),S.leaf2=vt("#6cbf4a",.55,0,{side:Ee}),S.pot=vt("#c8602e",.7),S.bulb=new He({color:"#fff0b8"}),S.fire=new He({color:"#ff7a2a"}),S.straw=vt(i.up&&i.up.cush?"#d8402e":"#e3b45e",.8,0,{map:bn(zt(64,64,e=>{e.fillStyle="#fff",e.fillRect(0,0,64,64);for(let n=0;n<4;n++)for(let s=0;s<4;s++)e.fillStyle=(n+s)%2?"#d9b98a":"#f6e3c0",e.fillRect(n*16,s*16,15,15)}),2,2)}),S.tea=vt("#a8380e",.1,0,{transparent:!0,opacity:.9})}function G0(i,t,e){vd=3;let n=e.tables,s=e.dz||0,r=ah[e.st||0],a=e.night,o=e.dec||{},l=e.look||{},c=(T,F)=>`${F}px ${t}`;bd(e);let h=bn(zt(512,512,(T,F)=>{let V=F/2;for(let B=0;B<2;B++)for(let Y=0;Y<2;Y++){let rt=B*V,Mt=Y*V,ft=(B+Y)%2;T.fillStyle=ft?r.f[0]:r.f[1],T.fillRect(rt,Mt,V,V);for(let lt=0;lt<420;lt++)T.fillStyle=`rgba(${ft?"120,72,36":"255,236,200"},${ut()*.22})`,T.fillRect(rt+ut()*V,Mt+ut()*V,1+ut()*4,1+ut()*4);if(!ft){T.save(),T.translate(rt+V/2,Mt+V/2),T.fillStyle=r.m[0];for(let lt=0;lt<8;lt++)T.rotate(Math.PI/4),T.beginPath(),T.moveTo(0,-14),T.lineTo(17,-58),T.lineTo(0,-88),T.lineTo(-17,-58),T.fill();T.fillStyle=r.m[1],T.beginPath(),T.arc(0,0,17,0,7),T.fill(),T.restore()}T.strokeStyle="rgba(80,46,26,.6)",T.lineWidth=5,T.strokeRect(rt,Mt,V,V)}}),5.5,10.9),u=(T,F,V,B,Y=1)=>{let rt=new Zt(T,F);return rt.position.set(...V),B&&rt.rotation.set(...B),rt.receiveShadow=!0,rt.castShadow=!!Y,i.add(rt),rt};u(new Xt(9.2,18.2),w0(l.floor)||vt("#fff",.5,0,{map:h}),[0,0,2.5],[-Math.PI/2,0,0],0);let p=bn(zt(128,128,T=>{T.fillStyle=r.b[0],T.fillRect(0,0,128,128),T.translate(64,64);for(let F=0;F<8;F++)T.rotate(Math.PI/4),T.fillStyle=F%2?r.b[1]:r.b[2],T.beginPath(),T.moveTo(0,0),T.lineTo(15,-28),T.lineTo(0,-58),T.lineTo(-15,-28),T.fill();T.fillStyle=r.b[0],T.beginPath(),T.arc(0,0,9,0,7),T.fill()}),1,32);for(let T of[-1,1])u(new Xt(.56,18.2),A0(l.floor)||vt("#fff",.4,0,{map:p}),[T*4.3,.006,2.5],[-Math.PI/2,0,0],0);let f=new $t,m=R0(l.wall),v=m?m.w:S.green,g=m?m.p:vt("#fff",.9,0,{map:zt(512,256,(T,F,V)=>{let B=T.createLinearGradient(0,0,0,V);B.addColorStop(0,r.p[0]),B.addColorStop(1,r.p[1]),T.fillStyle=B,T.fillRect(0,0,F,V);for(let Y=0;Y<60;Y++)T.fillStyle=`rgba(${ut()>.5?"150,92,44":"255,240,205"},${ut()*.1})`,T.beginPath(),T.ellipse(ut()*F,ut()*V,10+ut()*50,6+ut()*26,ut()*3,0,7),T.fill()})});if(!e.open){for(let T of[-1,1])if(f.add(g,new Ke(.2,3.4,18.2),[T*4.7,1.7,2.5]),f.add(v,new Ke(.24,1.1,18.2),[T*4.69,.55,2.5]),f.add(m&&!m.rail?v:S.brass,new Ke(.26,.05,18.2),[T*4.68,1.12,2.5]),!m||m.rail)for(let F=0;F<14;F++)f.add(S.dark,new Ke(.26,1.02,.04),[T*4.685,.54,-6+F*1.3])}if(e.open)i.add(f.done());else{for(let V of[-1,1]){f.add(v,L(2.7,.95,.22),[V*3.35,.48,-6.6]),f.add(S.wood,L(2.8,.09,.34),[V*3.35,.98,-6.58]),f.add(g,new Ke(2.7,.75,.2),[V*3.35,3.05,-6.6]),f.add(S.dark,L(2.75,.1,.28),[V*3.35,2.68,-6.6]);for(let B=0;B<4;B++)f.add(S.dark,L(.08,1.7,.14),[V*(2.05+B*.87),1.85,-6.6]);f.add(S.dark,L(2.7,.06,.12),[V*3.35,1.95,-6.6]),f.add(S.wood,L(.2,3.4,.34),[V*1.98,1.7,-6.6]),f.add(S.brass,ct(.06),[V*1.86,1.2,-6.42])}f.add(S.wood,L(4.2,.32,.34),[0,3.26,-6.6]),i.add(f.done());for(let V of[-1,1])u(new Xt(2.6,1.65),S.glass,[V*3.35,1.85,-6.62],null,0);let T=L0[l.awn]??r.a,F=T&&zt(256,64,V=>{for(let B=0;B<8;B++)V.fillStyle=T[B%2],V.fillRect(B*32,0,32,64)});if(T)for(let V of[-1,1])u(new Xt(2.8,.95),vt("#fff",.85,0,{map:F,side:Ee}),[V*3.3,2.72,-6.15],[-.95,0,0]),u(new Xt(2.8,.2),vt("#fff",.85,0,{map:F,side:Ee}),[V*3.3,2.36,-5.76]);I0(l.sign,e.name||"\u062D\u0643\u0627\u0648\u064A \u0627\u0644\u0642\u0647\u0627\u0648\u064A",c,a,u)}let _=new $t,M=vt("#5a5058",.9),A=vt("#fff",.85,0,{map:bn(zt(128,128,T=>{T.fillStyle="#b79c80",T.fillRect(0,0,128,128),T.strokeStyle="#7d6752",T.lineWidth=4;for(let F=0;F<4;F++){T.beginPath(),T.moveTo(0,F*32),T.lineTo(128,F*32),T.stroke();for(let V=0;V<3;V++)T.beginPath(),T.moveTo(V*48+F%2*24,F*32),T.lineTo(V*48+F%2*24,F*32+32),T.stroke()}}),24,2)});u(new Xt(48,2.2),A,[0,0,-7.75],[-Math.PI/2,0,0],0),u(new Xt(48,4),M,[0,-.08,-10.8],[-Math.PI/2,0,0],0),u(new Xt(48,1.6),A,[0,.02,-13.4],[-Math.PI/2,0,0],0),_.add(S.cream,L(48,.14,.16),[0,-.02,-8.85]).add(S.cream,L(48,.14,.16),[0,-.02,-12.65]),i.add(_.done());let b=th(i,e.dyn||i,e,e.open?1.45:1);e.open&&eh(i,e);let I=zt(512,512,(T,F)=>{T.fillStyle="#a85a26",T.fillRect(0,0,F,F);for(let V=0;V<120;V++){T.strokeStyle=`rgba(60,22,6,${ut()*.22})`,T.lineWidth=1+ut()*3;let B=ut()*F;T.beginPath(),T.moveTo(0,B),T.bezierCurveTo(170,B+ut()*16-8,340,B+ut()*16-8,F,B),T.stroke()}T.strokeStyle="#f0cf8a",T.lineWidth=10,T.strokeRect(44,44,F-88,F-88),T.strokeStyle="#3a160a",T.lineWidth=5,T.strokeRect(58,58,F-116,F-116),T.translate(F/2,F/2);for(let V=0;V<16;V++)T.rotate(Math.PI/8),T.fillStyle=V%2?"#f6e0ac":r.t,T.beginPath(),T.moveTo(0,-18),T.lineTo(17,-60),T.lineTo(0,V%2?-112:-86),T.lineTo(-17,-60),T.fill();T.fillStyle="#7a1c14",T.beginPath(),T.arc(0,0,22,0,7),T.fill()}),w=vt("#fff",.28,0,{map:I}),x=C0(l.table)||new $t().add(S.dark,L(1.16,.09,1.16,.03),[0,.83,0]).add(w,new Xt(1.1,1.1).rotateX(-Math.PI/2),[0,.877,0]).add(S.dark,Kt([[.05,.8],[.06,.7],[.1,.55],[.055,.42],[.09,.25],[.07,.14]],16));if(!l.table||l.table==="inlay")for(let T=0;T<4;T++)x.add(S.dark,jt([[0,.2,0],[.18,.16,0],[.34,.03,0]],.04,10,7),[0,0,0],[0,Math.PI/4+T*Math.PI/2,0]).add(S.brass,ct(.045,10),[Math.cos(Math.PI/4+T*Math.PI/2)*.35,.035,Math.sin(Math.PI/4+T*Math.PI/2)*.35]);i.add(x.inst(n.map(T=>[T[0],T[1],0])));let y=T=>n.flatMap(([F,V])=>$y.filter(T).map(([B,Y,rt])=>[F+B*z0,V+Y*z0,rt]));l.chair==="sofa"?(i.add(sh("sofa",l.cc).inst(y(T=>!T[0]))),i.add(sh("fauteuil",l.cc).inst(y(T=>T[0])))):i.add(sh(l.chair,l.cc).inst(y(()=>1)));let D=new $t,R=P0(l.bar)||{b:S.green,t:S.marble,p:S.wood},U=-2.85,z=5.6+s;if(D.add(R.b,L(1.5,1,2.9,.04),[U,.5,z]).add(R.t,L(1.62,.1,3.06,.03),[U,1.05,z]),R.p)for(let T=0;T<3;T++)D.add(R.p,L(.04,.7,.8),[U+.76,.5,z-.95+T*.95]).add(S.brass,ct(.04,10),[U+.8,.66,z-.95+T*.95]);D.add(S.brass,L(.05,.05,2.9),[U+.77,.95,z]),D.add(S.copper,Kt([[.001,1.1],[.3,1.1],[.32,1.16],[.27,1.24],[.33,1.45],[.35,1.7],[.3,1.94],[.17,2.04],[.15,2.1],[.19,2.13],[.1,2.22],[.05,2.26],[.001,2.3]]),[U-.3,0,z-.8]).add(S.brass,ct(.06),[U-.3,2.33,z-.8]).add(S.brass,new he(.345,.022,8,30).rotateX(Math.PI/2),[U-.3,1.45,z-.8]).add(S.brass,new he(.31,.02,8,30).rotateX(Math.PI/2),[U-.3,1.93,z-.8]).add(S.brass,jt([[.3,1.32,0],[.45,1.33,0],[.5,1.26,0]],.03,10,8),[U-.3,0,z-.8]).add(S.brass,L(.03,.13,.03),[U+.13,1.42,z-.8]);for(let T of[-1,1])D.add(S.brass,jt([[0,1.75,T*.33],[0,1.82,T*.46],[0,1.62,T*.46],[0,1.56,T*.34]],.022,14,8),[U-.3,0,z-.8]);D.add(S.copper,L(.72,.12,.8,.03),[U-.05,1.16,z+.1]).add(S.straw,L(.64,.03,.72),[U-.05,1.215,z+.1]),[[-.2,-.12],[.08,.12],[-.2,.28]].forEach(([T,F])=>{D.add(S.brass,Kt([[.001,0],[.1,0],[.105,.05],[.065,.13],[.08,.19]],18),[U-.05+T,1.22,z+.1+F]).add(S.dark,$(.062,.062,.01),[U-.05+T,1.385,z+.1+F]).add(S.dark,$(.013,.017,.34,8),[U+.14+T,1.42,z+.1+F],[0,0,-1.2])}),D.add(S.red,L(.72,.62,.74,.06),[U-.3,1.42,z+1]).add(S.steel,L(.78,.06,.8,.02),[U-.3,1.75,z+1]).add(S.steel,L(.5,.05,.7),[U+.16,1.13,z+1]).add(S.steel,L(.2,.16,.66,.03),[U+.12,1.57,z+1]);for(let T of[-.17,.17])D.add(S.steel,$(.06,.05,.1),[U+.16,1.44,z+1+T]).add(S.dark,$(.02,.026,.22,10),[U+.32,1.42,z+1+T],[0,0,1.45]).add(S.cream,Kt([[.001,0],[.035,0],[.055,.07]],14),[U+.16,1.16,z+1+T]);for(let T=0;T<6;T++)D.add(S.cream,Kt([[.001,0],[.035,0],[.055,.08]],14),[U-.5+T%3*.17,1.78,z+.85+(T/3|0)*.2]);for(let T=0;T<6;T++)D.add(S.glass,$(.05,.042,.15,14),[U+.55+T%2*.15,1.18,z-.95+(T/2|0)*.17]).add(S.tea,$(.044,.038,.1,14),[U+.55+T%2*.15,1.16,z-.95+(T/2|0)*.17]);D.add(S.brass,$(.24,.22,.025,28),[U+.55,1.115,z+.35]);for(let T=0;T<3;T++)D.add([S.red,S.brass,S.leaf][T],$(.09,.09,.22),[U-.62,1.22,z-.1+T*.22-.1]).add(S.steel,$(.094,.094,.04),[U-.62,1.35,z-.1+T*.22-.1]);i.add(D.done());let G=new $t().add(S.dark,L(1,.5,2.4),[3.75,.25,6.1+s]).add(S.wood,L(1.08,.07,2.5),[3.75,.53,6.1+s]);for(let T=0;T<4;T++)Ky(G,3.72,.56,5.25+s+T*.55,[S.red,S.green,S.copper,S.steel][T],.9);G.add(S.iron,Kt([[.12,0],[.1,.2],[.3,.4],[.36,.52],[.32,.52]],22),[2.3,0,5.2+s]),i.add(G.done());let q=u(ct(.29,14),S.fire,[2.3,.38,5.2+s],null,0);q.scale.y=.45;let J=zt(128,128,T=>{let F=T.createRadialGradient(64,64,0,64,64,64);F.addColorStop(0,"rgba(255,226,150,.95)"),F.addColorStop(.25,"rgba(255,180,80,.38)"),F.addColorStop(1,"rgba(255,140,40,0)"),T.fillStyle=F,T.fillRect(0,0,128,128)}),Q=(T,F,V,B,Y=.8)=>{let rt=new bi(new si({map:J,blending:Si,depthWrite:!1,opacity:Y}));return rt.position.set(T,F,V),rt.scale.setScalar(B),i.add(rt),rt};if(!e.open&&(F0(i,e,g,v,Q,s),(Wi[e.g]||Wi[0]).shop)){let T=new $t;B0(i,T,e,c,Q),i.add(T.done())}let X=new $t().add(S.red,L(.8,2,.9,.05),[4.15,1,-5.75]).add(S.cream,L(.62,1.4,.04),[4.15,1.05,-5.29]).add(S.steel,L(.04,.5,.06),[3.88,1.1,-5.25]);for(let T=0;T<4;T++)for(let F=0;F<4;F++)X.add([S.pot,S.leaf2,S.red,S.brass][T],$(.05,.055,.24,8),[3.94+F*.14,.56+T*.33,-5.24]);for(let[T,F,V]of[[-4.2,-5.7,1.15],[-1.75,-7.2,.9],[1.75,-7.2,.9],...o.plant?[[-4.25,-2.3,.85],[4.25,-2.3,.85],[-4.25,.85,.85],[4.25,.85,.85]]:[]]){X.add(S.pot,Kt([[.001,0],[.15*V,0],[.2*V,.28*V],[.25*V,.3*V],[.25*V,.36*V],[.2*V,.36*V],[.001,.32*V]],20),[T,0,F]);for(let B=0;B<13;B++){let Y=new Xt(.17*V,.85*V,2,6).translate(0,.42*V,0),rt=Y.attributes.position,Mt=.25+B%3*.28;for(let ft=0;ft<rt.count;ft++){let lt=rt.getY(ft)/(.85*V),Nt=Math.sin(Math.min(1,lt*.9+.1)*Math.PI)*1.05;rt.setXYZ(ft,rt.getX(ft)*Nt,lt*.85*V*Math.cos(Mt*lt*1.3),Math.sin(Mt*lt*1.4)*.7*V-Math.abs(rt.getX(ft))*.4)}Y.computeVertexNormals(),X.add(B%2?S.leaf:S.leaf2,Y,[T,.3*V,F],[0,B*2.4,0])}}N0(l.plants,X),U0(o,X,(...T)=>Q(...T),u,s,c),X.add(S.wood,L(.14,.05,.9),[-4.5,1.85,2.4]).add(S.wood,L(.26,.42,.7,.06),[-4.46,2.1,2.4]).add(S.brass,$(.12,.12,.03),[-4.32,2.1,2.24],[0,0,Math.PI/2]).add(S.cream,$(.03,.03,.04),[-4.31,2.02,2.58],[0,0,Math.PI/2]),i.add(X.done());for(let[T,F,V]of[[-1,-3.6,"#2f6f9c"],[-1,-.6,"#b8342c"],[1,-3.4,"#d9852f"],[1,-.4,"#1f6b57"],[1,2.6,"#7a4a9a"]].filter(([B,Y])=>!o.art&&!(o.mus&&B>0&&Y===-.4)&&!(o.msh&&B<0&&Y===-.6))){u(L(.07,.95,.78),S.brass,[T*4.56,2.15,F]);let B=zt(200,250,(Y,rt,Mt)=>{Y.fillStyle="#f3e2be",Y.fillRect(0,0,rt,Mt),Y.fillStyle=V,Y.fillRect(18,18,rt-36,Mt-36),Y.fillStyle="#ffdf8a",Y.beginPath(),Y.arc(rt*.68,78,26,0,7),Y.fill(),Y.fillStyle="rgba(40,18,10,.65)",Y.beginPath(),Y.moveTo(18,210),Y.lineTo(80,110),Y.lineTo(120,170),Y.lineTo(145,135),Y.lineTo(182,210),Y.fill()});u(new Xt(.68,.85),vt("#fff",.4,0,{map:B}),[T*4.52,2.15,F],[0,-T*Math.PI/2,0],0)}let nt=new $t,Z=[];for(let T=0;T<=16;T++){let F=T/16,V=-4.5+F*9,B=3.25-Math.sin(F*2%1*Math.PI)*.42;Z.push([V,B,-5.6]),T&&T<16&&(nt.add(S.bulb,ct(.055,10),[V,B-.08,-5.6]),Q(V,B-.08,-5.55,.5,.55))}nt.add(S.iron,jt(Z,.012,60,5));for(let T of[-1,1]){let F=T*3.35,V=2,B=-6.2;nt.add(S.brass,new De(.2,.16,6),[F,V+.3,B]).add(S.brass,$(.13,.1,.05,6),[F,V-.2,B]).add(S.bulb,$(.13,.1,.34,6),[F,V,B]),Q(F,V,B+.2,1.7)}D0(l.light,nt,Q,s);let P=nt.done({cast:!1});return i.add(P),Q(2.3,.55,5.2+s,1.3,.5),S0(i,e,Q,r.w),{glow:Q,coal:q,glowT:J,mv:b}}function Ky(i,t,e,n,s,r=1){i.add(s,Kt([[.001,0],[.13,0],[.16,.06],[.15,.14],[.06,.25],[.045,.3],[.07,.34],[.04,.38]].map(a=>a.map(o=>o*r)),20),[t,e,n]).add(S.brass,Kt([[.03,.36],[.05,.44],[.025,.5],[.045,.6],[.022,.66],[.04,.76],[.11,.79],[.11,.8],[.02,.81]].map(a=>a.map(o=>o*r)),16),[t,e,n]).add(S.pot,Kt([[.02,.81],[.05,.86],[.075,.93],[.05,.93]].map(a=>a.map(o=>o*r)),14),[t,e,n]).add(S.fire,ct(.045*r,8),[t,e+.945*r,n]).add(S.red,jt([[.05,.3,0],[.2,.42,.05],[.24,.2,.12],[.12,.06,.22]].map(a=>a.map(o=>o*r)),.015*r,20,6),[t,e,n])}var jy=()=>zt(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,.95)"),t.addColorStop(.35,"rgba(255,255,255,.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),Xi=(i,t,e,n,s=.34)=>i.add(S.iron,new he(s,.07,8,22),[t,e,n]).add(S.steel,$(s*.55,s*.55,.08,16),[t,e,n],[Math.PI/2,0,0]),V0={},Le=(i,t=.35)=>V0[i]||(V0[i]=vt(i,t));function Qy(i,t){let e=Le("#8a7a70",.85),n=Le("#5a4c46",.85),s=Le("#e8ddd0",.9);i.add(e,ct(.42,16).scale(1.35,.82,.75),[t,1,0]).add(e,$(.16,.24,.6,12),[t-.62,1.35,0],[0,0,.7]).add(e,ct(.22,14).scale(1.5,.9,.8),[t-.98,1.6,0],[0,0,.5]).add(s,ct(.13,12).scale(1.2,.9,.9),[t-1.22,1.45,0]);for(let r of[-1,1]){i.add(e,ct(.1,10).scale(.5,2.2,.6),[t-.82,1.95,r*.12],[r*.25,0,-.1]).add(n,ct(.035,8),[t-1.08,1.68,r*.15]);for(let a of[-.36,.36])i.add(e,$(.09,.07,.75,10),[t+a,.42,r*.2]).add(n,$(.08,.09,.1,10),[t+a,.05,r*.2])}i.add(n,jt([[t+.55,1.15,0],[t+.72,1,0],[t+.74,.7,0]],.03,8,6)).add(S.red,L(.5,.05,.62),[t,1.34,0])}var H0={roba(i,t){i.add(S.steel,L(.5,.8,.5),[t-.5,1.4,0]).add(S.wood,L(.5,.4,.5),[t+.1,1.2,.1]).add(Le("#4a86b8"),L(.45,.5,.45),[t+.55,1.25,-.05]).add(S.iron,L(.4,.3,.06),[t+.1,1.58,.05]).add(S.copper,ct(.2),[t+.55,1.6,.05])},karo(i,t){for(let e=0;e<3;e++)i.add(S.wood,L(.5,.28,.8),[t-.55+e*.55,1.12,0]);for(let e=0;e<30;e++)i.add(Le(["#ff9a2e","#e03a2e","#5ab04a"][e/10|0],.5),ct(.1,8),[t-.72+(e/10|0)*.55+e%4*.12,1.32+e%3*.05,-.28+e%5*.14])},veg(i,t){for(let e=0;e<26;e++)i.add(Le(["#d8402e","#4a9a3c","#7a3a8a","#f3c04a","#8ac04a"][e%5],.5),ct(.13,8),[t-.7+e%7*.23,1.12+(e/14|0)*.16,-.3+e%4*.2])},lift(i,t){for(let e=0;e<6;e++)i.add(S.glass,$(.17,.17,.5),[t-.65+e%3*.5,1.22,-.2+(e/3|0)*.4]).add(Le(["#e0487a","#f3a02e","#8ac04a"][e%3]),$(.15,.15,.4),[t-.65+e%3*.5,1.2,-.2+(e/3|0)*.4]).add(S.red,$(.18,.18,.05),[t-.65+e%3*.5,1.5,-.2+(e/3|0)*.4])}};function Md(i){let t=new tn,e=new $t,n=(s,r,a,o,l=0,c)=>{let h=new Ti(s);h.position.set(r,a,o),h.rotation.y=l,h.pose=c?"stand":"sit",h.act=c||"",h.scale.multiplyScalar(.85),t.add(h),(t.crew=t.crew||[]).push(h)};if(H0[i]){Qy(e,-1.7);let s={roba:"#2f7fb0",karo:"#2f8a4a",veg:"#d9452e",lift:"#c9427a"}[i];e.add(Le(s),L(2,.14,1),[.35,.92,0]).add(S.wood,L(2,.3,.06),[.35,1.05,.5]).add(S.wood,L(2,.3,.06),[.35,1.05,-.5]).add(S.brass,L(2.02,.05,.08),[.35,1.2,.5]);for(let r of[-1,1])Xi(e,.5,.42,r*.56,.42),e.add(S.wood,$(.03,.03,1.9,8),[-1.4,.95,r*.32],[0,0,Math.PI/2]);H0[i](e,.5),n(i,-.5,.72,0,-Math.PI/2)}else if(i==="tuk"){let s=Le("#f2b22c"),r=Le("#22242e");e.add(s,L(1.7,.6,1.1,.12),[.1,.65,0]).add(r,L(1.75,.1,1.14,.04),[.1,1.78,0]).add(s,L(.5,.9,1,.12),[-.75,.8,0]).add(r,L(.06,.8,1),[.9,1.3,0]).add(S.glass,L(.05,.6,.9),[-.72,1.45,0]).add(S.bulb,ct(.1,10),[-1.02,.8,0]);for(let a of[-1,1])e.add(r,$(.03,.03,.8,6),[-.6,1.35,a*.5]).add(r,$(.03,.03,.8,6),[.85,1.35,a*.5]),Xi(e,.6,.28,a*.5,.27);Xi(e,-.75,.28,0,.27),n("n6",-.1,.5,0,-Math.PI/2)}else if(i==="bus"){let s=Le("#f6f1e4"),r=Le("#1f6fa8"),a=Le("#27404e",.1);e.add(s,L(3.6,1.5,1.4,.16),[0,1.2,0]).add(r,L(3.64,.4,1.44,.1),[0,.75,0]).add(a,L(3.1,.5,1.46,.04),[.1,1.52,0]).add(a,L(.06,.55,1.2),[-1.8,1.5,0]).add(S.steel,L(1.8,.05,1),[.3,2,0]).add(S.bulb,ct(.1,8),[-1.82,.75,.5]).add(S.wood,L(.5,.4,.5),[.2,2.2,0]).add(S.red,L(.6,.3,.5),[.8,2.15,.1]);for(let o of[-1.1,1.15])for(let l of[-1,1])Xi(e,o,.36,l*.66,.34);for(let o=-1;o<3;o++)e.add(s,L(.09,.5,1.48),[o*.75-.2,1.52,0])}else if(i==="box"){let s=Le("#1d3f7a",.3),r=Le("#f4f3ee",.35),a=Le("#1c2c36",.08),o=Le("#15171c",.6),l=Le("#24487f",.45);e.add(s,L(1,.62,1.42,.1),[-1.78,.82,0]).add(s,L(1.25,.72,1.46,.1),[-.95,.86,0]).add(s,L(1.16,.62,1.34,.14),[-.9,1.5,0]).add(a,L(.05,.46,1.14,.02),[-1.49,1.5,0],[0,0,-.22]).add(a,L(.82,.4,1.37,.03),[-.9,1.53,0]).add(s,L(.07,.44,1.39),[-.78,1.53,0]),e.add(o,L(.1,.2,1.5,.03),[-2.32,.58,0]).add(S.steel,L(.05,.2,.8),[-2.29,.85,0]).add(o,L(3.9,.14,1.1),[-.1,.5,0]).add(s,L(2.35,.12,1.5),[1,.72,0]);for(let p of[-1,1]){e.add(r,L(.86,.56,.04,.015),[-.92,.9,p*.725]).add(S.steel,L(.14,.035,.05),[-.66,1.08,p*.745]).add(S.bulb,ct(.1,10),[-2.28,.86,p*.56]).add(Le("#d8301e",.3),L(.05,.16,.14),[2.19,.86,p*.66]).add(o,L(.12,.16,.08,.02),[-1.45,1.36,p*.8]),e.add(s,L(2.35,.52,.06),[1,1,p*.72]).add(r,L(2.36,.1,.065),[1,1.2,p*.72]);for(let f=0;f<5;f++)e.add(s,L(.055,.8,.055),[-.13+f*.565,1.6,p*.72]);for(let f=0;f<26;f++)e.add(o,$(.007,.007,.72,4),[-.1+f*.088,1.6,p*.72]);for(let f=0;f<6;f++)e.add(o,L(2.3,.012,.012),[1,1.32+f*.11,p*.72]);e.add(l,L(2.2,.07,.34,.02),[1,1.02,p*.48]),Xi(e,-1.62,.37,p*.64,.36),Xi(e,1.25,.37,p*.64,.36)}e.add(s,L(2.5,.1,1.56,.04),[1,2.02,0]).add(o,L(.3,.07,1.2),[2.3,.44,0]).add(o,L(.26,.07,.92,.02),[-.9,1.84,0]);let c=(p,f,m,v,g,_)=>vt("#fff",.5,0,{map:zt(f,m,M=>{M.fillStyle=g,M.fillRect(0,0,f,m),M.fillStyle=_,M.font=`900 ${v}px Cairo,Tahoma,sans-serif`,M.textAlign="center",M.textBaseline="middle",M.direction="rtl",M.fillText(p,f/2,m/2+v*.04)})}),h=c("\u0634\u0631\u0637\u0629",256,128,92,"#f4f3ee","#17356b"),u=c("\u0634\u0631\u0637\u0629 \u0627\u0644\u0646\u062C\u062F\u0629 \u0661\u0662\u0662",512,96,62,"#1d3f7a","#ffffff");for(let p of[-1,1])for(let[f,m,v,g,_,M]of[[h,.72,.36,-.92,.86,.75],[u,1.9,.34,1,.97,.755]]){let A=new Zt(new Xt(m,v),f);A.position.set(g,_,p*M),p<0&&(A.rotation.y=Math.PI),t.add(A)}t.fl=[["#ff2a1e",-1],["#2a6cff",1]].map(([p,f])=>{let m=new on({color:p,emissive:p,emissiveIntensity:.3,roughness:.2}),v=new Zt(L(.2,.13,.4,.05),m),g=new bi(new si({map:jy(),color:p,transparent:!0,depthWrite:!1,blending:Si,opacity:0}));return v.position.set(-.9,1.94,f*.23),g.position.set(-.9,1.98,f*.3),g.scale.setScalar(1.7),t.add(v,g),{m,h:g.material}})}else if(i==="bread"){e.add(S.red,jt([[-.6,.4,0],[-.3,.85,0],[.2,.8,0],[.6,.4,0]],.035,16,6)).add(S.red,jt([[-.3,.85,0],[.05,.4,0],[.6,.4,0]],.03,12,6)).add(S.iron,L(.3,.06,.16),[.22,.92,0]).add(S.steel,jt([[-.35,.85,0],[-.3,1.15,0],[-.18,1.18,.22]],.025,8,6)),Xi(e,-.6,.36,0,.36),Xi(e,.6,.36,0,.36),e.add(S.wood,L(1.5,.06,.9),[.1,2.55,0]);for(let s=0;s<24;s++)e.add(S.straw,ct(.13,10).scale(1,.4,1),[-.5+s%6*.24,2.63+(s/24|0)*.1,-.3+(s/6|0)*.2]);n("x5",.2,.5,0,-Math.PI/2)}else{let s={gas:"#e06a2a",lamp:"#3f9ac0",oil:"#6a8a4a"}[i]||"#3f9ac0",r=Le(s),a=Le("#27404e",.1);e.add(r,L(1,1.2,1.25,.16),[-1.25,1.05,0]).add(a,L(.05,.5,1.05),[-1.76,1.35,0]).add(a,L(.6,.42,1.28,.03),[-1.25,1.38,0]).add(r,L(2.2,.12,1.3),[.35,.72,0]).add(S.bulb,ct(.1,8),[-1.78,.75,.45]).add(S.bulb,ct(.1,8),[-1.78,.75,-.45]);for(let o of[-1,1])e.add(r,L(2.2,.32,.06),[.35,.92,o*.62]),Xi(e,-1.2,.34,o*.58,.32),Xi(e,.75,.34,o*.58,.32);if(i==="gas")for(let o=0;o<8;o++)e.add(Le(o%3?"#3f8fd0":"#e8b830",.3),Kt([[.001,0],[.2,0],[.22,.12],[.22,.45],[.12,.6],[.08,.7],[.001,.7]],14),[-.4+o%4*.46,.78,-.3+(o/4|0)*.55]);if(i==="lamp"){e.add(S.iron,L(2.1,1,.06),[.35,1.4,0]);for(let o=0;o<14;o++)e.add(S.bulb,ct(.09,8),[-.45+o%7*.27,1.2+(o/7|0)*.42,.1]).add(S.steel,$(.05,.05,.08,8),[-.45+o%7*.27,1.32+(o/7|0)*.42,.1])}if(i==="oil")for(let o=0;o<6;o++)e.add(Le(o%2?"#3a6a9a":"#c9a83a",.4),$(.24,.24,.7),[-.35+o%3*.62,1.12,-.28+(o/3|0)*.55]);n(i==="lamp"?"seller":i,.95,.78,.25,0,"wave")}return t.add(e.done()),t}function X0(){let i=new tn,t=Le("#e8953a",.8),e=Le("#fff4e2",.8),n=Le("#9a5218",.8),s=new $t;s.add(t,ct(.2,16).scale(1.5,.95,.85),[0,.32,0]).add(e,ct(.14,12).scale(1.2,.8,.8),[.06,.26,0]).add(t,ct(.19,16),[.36,.5,0]).add(e,ct(.09,10),[.5,.44,0]).add(n,ct(.025,8),[.58,.47,0]);for(let a of[-1,1])s.add(t,new De(.07,.15,8),[.34,.7,a*.1],[a*.2,0,0]).add(vt("#8ae04a",.1),ct(.035,8),[.51,.54,a*.08]).add(S.iron,ct(.016,6),[.54,.54,a*.085]);for(let a=0;a<4;a++)s.add(n,new he(.175,.02,5,14),[-.2+a*.1,.34,0],[0,Math.PI/2,0]);i.add(s.done()),i.legs=[];for(let a of[-.18,.2])for(let o of[-1,1]){let l=new Zt($(.045,.04,.28,8).translate(0,-.14,0),t);l.position.set(a,.28,o*.09),l.castShadow=!0,i.add(l),i.legs.push(l)}let r=new Zt(jt([[0,0,0],[-.16,.1,0],[-.2,.32,0],[-.12,.45,0]],.035,14,7),t);return r.position.set(-.28,.38,0),i.add(r),i.tail=r,i.scale.setScalar(1.35),i}var W0={tea:["g","#a8380e"],coffee:["c","#2a120a"],lemon:["t","#f3e27a"],mint:["g","#8a4a10"],sahlab:["m","#fff4e2"],karkade:["t","#a01030"],cinn:["m","#b8743a"],sobia:["t","#fffaf0"],mango:["t","#ffb02e"],basbosa:["p","#e89a3a"],omali:["p","#f0c88a"],yansoon:["g","#d9b04a"],helba:["g","#d8c04a"],tamr:["t","#6b2a14"],asab:["t","#b8d06a"],gawafa:["t","#f6c0b0"],nescafe:["m","#8a5630"],farawla:["t","#f0486a"],capp:["m","#d9b088"],hotch:["m","#5a2c18"],rozlaban:["p","#fff8ee"],konafa:["p","#f09a2e"],greent:["g","#a8c05a"],kharoub:["t","#4a2012"],erksous:["t","#2f1a10"],mahwg:["c","#3a1a0c"],batikh:["t","#f04a4a"],portoqan:["t","#ff9a1e"],zabado:["t","#fdeef2"],moz:["t","#fff0b0"],roman:["t","#c01038"],mahal:["p","#fff4f0"],icecof:["t","#a8744a"],zalabia:["p","#e8a84a"],cocktail:["t","#ff6a4a"],fiteer:["p","#e8b45a"]};function tv(i=1.15){let t=new $t,e=n=>n.map(s=>s.map(r=>r*i));return t.add(Le("#1f9a86",.08),Kt(e([[.001,0],[.13,0],[.16,.06],[.15,.14],[.06,.25],[.045,.3],[.07,.34],[.04,.38]]),20)).add(S.brass,Kt(e([[.03,.36],[.05,.44],[.025,.5],[.045,.6],[.022,.66],[.04,.76],[.11,.79],[.11,.8],[.02,.81]]),16)).add(S.pot,Kt(e([[.02,.81],[.05,.86],[.075,.93],[.05,.93]]),14)).add(S.fire,ct(.05*i,8),[0,.945*i,0]).add(S.red,jt(e([[.05,.3,0],[.2,.42,.05],[.24,.2,.12],[.12,.06,.22]]),.016*i,20,6)),t.done()}function Io(i){if(i==="shisha"){let r=tv();return r.big=1,r}let[t,e]=W0[i]||W0.tea,n=new $t,s=Le(e,.12);if(t==="g"&&n.add(S.steel,$(.13,.11,.018,22)).add(s,$(.066,.054,.15,16),[0,.088,0]).add(S.glass,$(.075,.06,.21,16),[0,.115,0]).add(S.brass,$(.006,.006,.2,5),[.03,.2,0],[0,0,-.35]),t==="c"&&n.add(S.cream,$(.14,.11,.022,22)).add(S.cream,Kt([[.001,.01],[.045,.01],[.075,.1],[.07,.1]],18)).add(s,$(.066,.066,.006,16),[0,.09,0]).add(S.brass,new he(.074,.006,5,20).rotateX(Math.PI/2),[0,.1,0]),t==="m"&&n.add(S.cream,Kt([[.001,0],[.07,0],[.08,.05],[.08,.17],[.074,.17]],18)).add(s,$(.073,.073,.006,16),[0,.16,0]).add(S.cream,new he(.045,.014,6,14),[.1,.09,0]),t==="t"&&n.add(s,$(.07,.05,.24,16),[0,.13,0]).add(S.glass,$(.08,.058,.3,16),[0,.15,0]).add(S.red,$(.01,.01,.34,6),[.03,.24,0],[0,0,-.2]).add(s,ct(.04,8),[-.06,.3,0]),t==="p"){n.add(S.cream,Kt([[.001,0],[.1,0],[.17,.03],[.165,.035]],22)).add(s,ct(.12,14).scale(1,.5,1),[0,.05,0]);for(let r=0;r<4;r++)n.add(Le("#7a4a20"),ct(.018,6),[Math.cos(r*1.6)*.05,.11,Math.sin(r*1.6)*.05])}return n.done()}var q0={drum(i){let t=new $t;t.add(S.red,$(.3,.3,.34,24),[0,0,0],[Math.PI/2,0,0]).add(S.cream,$(.29,.29,.36,24),[0,0,0],[Math.PI/2,0,0]).add(S.brass,new he(.3,.025,7,26),[0,0,.17]).add(S.brass,new he(.3,.025,7,26),[0,0,-.17]);let e=t.done();e.scale.setScalar(.82),i.hold("spine",e,[0,1.02,.36])},pipe(i){let t=new $t;t.add(S.wood,$(.022,.035,.6,10),[0,0,.3],[Math.PI/2-.25,0,0]).add(S.brass,Kt([[.035,0],[.06,.1],[.12,.16]],16),[0,-.08,.58],[Math.PI/2-.25,0,0]);let e=t.done();e.scale.setScalar(.72),i.hold("head",e,[0,1.545,.17])},box(i){let t=new $t;t.add(S.iron,L(.72,.36,.22,.05),[0,0,0]).add(S.steel,$(.13,.13,.02,22),[-.2,0,.115],[Math.PI/2,0,0]).add(S.steel,$(.13,.13,.02,22),[.2,0,.115],[Math.PI/2,0,0]).add(S.red,$(.07,.07,.03,18),[-.2,0,.118],[Math.PI/2,0,0]).add(S.red,$(.07,.07,.03,18),[.2,0,.118],[Math.PI/2,0,0]).add(S.brass,L(.16,.1,.02),[0,.02,.115]).add(S.steel,jt([[-.3,.18,0],[-.28,.28,0],[.28,.28,0],[.3,.18,0]],.02,16,6));let e=t.done();e.scale.setScalar(.85),e.rotation.y=.25,i.carry(e,"fR",.14,.02,0)},mic(i){let t=new $t;t.add(S.iron,$(.02,.028,.2,10)).add(S.steel,ct(.05,12),[0,.13,0]);let e=t.done();e.rotation.x=-.5,e.scale.setScalar(.85),e.dy=-.05,i.carry(e,"fR",.06,0,.02)},candy(i){let t=new $t;t.add(S.wood,$(.03,.03,1.8,8),[0,.5,0]);for(let n=0;n<16;n++)t.add(Le(["#ff9ac4","#9ad8ff","#fff4fa"][n%3],.9),ct(.15,10).scale(1,1.25,1),[Math.cos(n*2.4)*.22,.75+(n/5|0)*.24,Math.sin(n*2.4)*.22]);let e=t.done();e.scale.setScalar(.85),e.position.set(-.36,.62,.16),i.add(e)},erk(i){let t=new $t;t.add(S.brass,Kt([[.001,0],[.2,0],[.27,.2],[.24,.42],[.1,.55],[.12,.65],[.001,.7]],22)).add(S.brass,jt([[.2,.3,.1],[.36,.4,.16],[.4,.6,.2]],.028,10,7)).add(S.cream,$(.16,.2,.16,14),[0,.72,0]);let e=t.done();e.scale.setScalar(.72),i.hold("spine",e,[.1,.84,.27])},fol(i){let t=new $t;for(let n=0;n<3;n++)for(let s=0;s<9;s++)t.add(S.cream,ct(.035,7),[-.1+n*.1,-s*.065,0]);let e=t.done();e.scale.setScalar(.7),i.hold("fL",e,[.2,.78,.05])},bag(i){let t=new $t;t.add(S.wood,L(.34,.3,.14,.04)).add(S.brass,L(.08,.06,.02),[0,.03,.08]);let e=t.done();i.hold("fL",e,[.2,.6,0])},puppets(i){let t=new tn;for(let[e,n]of[[-1,"kid"],[1,"kid"]]){let s=new Ti(n);s.scale.setScalar(.27),s.act="dance",s.position.set(e*.24,.98,.4),t.add(s),(i.pups=i.pups||[]).push(s)}i.add(t)},duff(i){let t=new $t;t.add(S.wood,$(.23,.23,.07,28),[0,0,0],[Math.PI/2,0,0]).add(S.cream,$(.215,.215,.078,28),[0,0,0],[Math.PI/2,0,0]);for(let n=0;n<5;n++)t.add(S.brass,$(.026,.026,.09,10),[Math.cos(n*1.257)*.225,Math.sin(n*1.257)*.225,0],[Math.PI/2,0,0]);let e=t.done();e.scale.setScalar(.85),i.hold("spine",e,[.16,1.12,.33])},gor(i){let t=i.J,e=Math.abs(t.aL[0])+.1,n=t.aL[1],s=t.head[1]+.13,r=Math.abs(t.tL[0])+.045,a=Le("#3a3431",.55),o=Le("#0c0a0a",.25),l=Le("#fff8ea",.3),c=Le("#a85a14",.15),h=od.value>0,u={spine:[[0,1.24,-.01,.37,.33,.27],[0,.99,.03,.345,.3,.285],[.27,1.37,-.02,.18,.16,.175],[-.27,1.37,-.02,.18,.16,.175],[0,1.47,-.11,.23,.17,.16]],head:[[0,s+.03,-.03,.245,.26,.245],[0,s+.23,-.07,.16,.15,.2],[.17,s-.1,0,.1,.13,.13],[-.17,s-.1,0,.1,.13,.13]],aL:[[e,n-.15,0,.135,.21,.135]],fL:[[e,n-.43,0,.13,.2,.13]],tL:[[r,.74,0,.165,.25,.17]],sL:[[r,.33,0,.14,.24,.145]]};for(let g of["aL","fL","tL","sL"])u[g[0]+"R"]=u[g].map(_=>[-_[0],..._.slice(1)]);let p=11,f=()=>(p=p*16807%2147483647)/2147483647,m=new on({vertexColors:!0,roughness:1,envMapIntensity:.25,side:Ee}),v=(g,_,M,A)=>A==="head"?M>.1&&_<s+.15&&Math.abs(g)<.175:!1;for(let g in u){let _=new $t;for(let R of u[g])_.add(Le("#0f0d0d",.95),ct(1,22).scale(R[3],R[4],R[5]),[R[0],R[1],R[2]]);let M=[],A=[],b=[],I=u[g].reduce((R,U)=>R+U[3]*U[4]+U[4]*U[5]+U[3]*U[5],0),w=Math.round(I*(h?34e3:3200));for(let R=0;R<w;R++){let U=u[g][Math.floor(f()*u[g].length)],z=f()*2-1,G=f()*6.283,q=Math.sqrt(1-z*z),J=[Math.cos(G)*q,z,Math.sin(G)*q],Q=[U[0]+J[0]*U[3],U[1]+J[1]*U[4],U[2]+J[2]*U[5]];if(v(...Q,g)||u[g].some(lt=>lt!==U&&((Q[0]-lt[0])/lt[3])**2+((Q[1]-lt[1])/lt[4])**2+((Q[2]-lt[2])/lt[5])**2<.9))continue;let X=[J[0]/U[3],J[1]/U[4],J[2]/U[5]],nt=Math.hypot(...X);X.forEach((lt,Nt)=>{X[Nt]=lt/nt});let Z=g==="head"&&Q[1]>s+.2?.25:-1,P=(h?.075:.085)*(.6+.8*f()),T=[X[0]*.5+(f()-.5)*.5,X[1]*.5+Z*.8,X[2]*.5+(f()-.5)*.5-(Z>0?.5:0)],F=(h?.0034:.0135)*(.7+.6*f()),V=[X[1]*T[2]-X[2]*T[1],X[2]*T[0]-X[0]*T[2],X[0]*T[1]-X[1]*T[0]],B=Math.hypot(...V)||1;V=V.map(lt=>lt/B);let Y=Q.map((lt,Nt)=>lt+X[Nt]*P*.42+T[Nt]*P*.3),rt=Q.map((lt,Nt)=>lt+X[Nt]*P*.5+T[Nt]*P*.95),Mt=.008+.016*f(),ft=[Q.map((lt,Nt)=>lt-V[Nt]*F),Q.map((lt,Nt)=>lt+V[Nt]*F),Y.map((lt,Nt)=>lt-V[Nt]*F*.8),Y.map((lt,Nt)=>lt+V[Nt]*F*.8),rt];for(let[lt,Nt,Bt]of[[0,1,2],[1,3,2],[2,3,4]])for(let Wt of[lt,Nt,Bt]){M.push(...ft[Wt]);let fe=Wt===0||Wt===2?-.45:Wt<4?.45:0,it=X.map((Pt,pt)=>Pt+V[pt]*fe),mt=Math.hypot(...it);A.push(it[0]/mt,it[1]/mt,it[2]/mt);let gt=Wt<2?.4:Wt<4?1:1.9;b.push(Mt*gt,Mt*gt*.95,Mt*gt*1.02)}}let x=new ke;x.setAttribute("position",new se(M,3)),x.setAttribute("normal",new se(A,3)),x.setAttribute("color",new se(b,3));let y=new Zt(x,m);if(y.castShadow=h,g==="head"){_.add(a,ct(.165,26).scale(1.05,.72,.7),[0,s+.055,.135]).add(a,ct(.142,26).scale(1.2,.82,.98),[0,s-.1,.185]).add(a,jt([[-.165,s+.1,.165],[-.08,s+.14,.255],[0,s+.115,.27],[.08,s+.14,.255],[.165,s+.1,.165]],.04,26,10)).add(a,ct(.062,18).scale(1.25,.72,.8),[0,s-.035,.3]);for(let R of[-1,1])_.add(l,ct(.029,16),[R*.066,s+.065,.236]).add(c,ct(.0215,14),[R*.064,s+.064,.249]).add(o,ct(.0125,12),[R*.063,s+.064,.262]).add(o,ct(.017,12).scale(1.2,.85,.6),[R*.031,s-.042,.346]).add(a,ct(.06,14).scale(.5,1,.8),[R*.25,s+.04,0]);_.add(o,ct(.085,18).scale(1.05,.4,.4),[0,s-.15,.292]);for(let R=-2;R<3;R++)_.add(l,L(.026,R%2||!R?.024:.036,.014,.005),[R*.03,s-.137,.326-Math.abs(R)*.009])}if(g[0]==="f"){let R=g==="fL"?1:-1;_.add(a,ct(.09,18).scale(.85,1.15,1),[R*e,n-.66,.01]);for(let U=0;U<4;U++)_.add(a,ct(.03,10).scale(.95,1.8,.95),[R*(e-.01),n-.75,-.052+U*.037])}if(g[0]==="s"&&g.length===2){let R=g==="sL"?1:-1;_.add(a,ct(.12,18).scale(1.02,.55,1.65),[R*r,.062,.07])}let D=_.done();i.hold(g,D,[0,0,0]),i.hold(g,y,[0,0,0])}},slip(i){let t=new $t;t.add(Le("#3f8fd0",.5),L(.12,.03,.32,.014)).add(S.red,jt([[-.05,.02,-.02],[0,.07,.04],[.05,.02,-.02]],.014,10,5)),i.hold("fR",t.done(),[-.2,.74,.06])}},Sd={drum:"drum",miz:"pipe",dj:"box",candy:"candy",erk:"erk",fol:"fol",sup:"bag",gam:"bag",ara:"puppets",nub:"duff",nub2:"duff",gor:"gor",shaby:"mic",guest:"mic"},oh={candy:"stick",erk:"jar",nub:"drum",nub2:"drum",gor:"dance",shaby:"sing",groom:"dance",bride:"dance",drum:"drum",miz:"pipe",dj:"box",guest:"sing",ara:"show",star:"wave"};var hi=[-1.2,1.35,-1.5,1.5,-1.35,1.3,-1.2,1.55,-1.6,1.25,-1.2,.4],ch=2.75,cr=i=>-i*ch,ev=["#d8402e","#1f8a80","#f0a32e","#2f7fb4","#c9427a","#5a9a3c"],lh=class{constructor(t,e){bd(t),this.O=t,this.X=e;let n=this.s=new Zn,s=0,r=t.g,a=ah[t.st||0],o=Wi[r]||Wi[0],l=o.g==="sea"||o.g==="nile",c=l,h=t.map;n.background=new re("#8fd0e6"),n.fog=new Vs("#cfe6e0",20,44),n.environment=e.env,n.environmentIntensity=.4;let u=this.sun=new Gn("#ffe0a8",2.7);u.castShadow=!0,u.shadow.mapSize.set(e.q?4096:2048,2048),u.position.set(-6,14,-10),u.target.position.set(0,0,-15),Object.assign(u.shadow.camera,{left:-22,right:22,top:9,bottom:-9,near:1,far:40}),u.shadow.camera.up.set(1,0,0),u.shadow.normalBias=.03,u.shadow.radius=4,n.add(u,u.target,new Oi("#fff2d8","#7a6a48",.95)),this.cam=new ln(44,1,.5,80),this.len=11*ch,this.z=t.at??0;let p={d:["#7fb356","#6aa348"],s:["#e6c084","#d9ae6c"],c:["#ecd3a0","#e0c188"],n:["#a8b45e","#94a24e"]}[h]||["#c9b07a","#b89c66"],f=new $t,m=11+r*7,v=()=>(m=m*16807%2147483647)/2147483647,g=zt(1024,1024,(P,T)=>{P.fillStyle=p[0],P.fillRect(0,0,T,T);for(let F=0;F<260;F++)P.fillStyle=F%3?p[1]:"rgba(255,246,206,.16)",P.globalAlpha=.3+v()*.4,P.beginPath(),P.ellipse(v()*T,v()*T,14+v()*60,8+v()*28,v()*3,0,7),P.fill();P.globalAlpha=1;for(let F=0;F<700;F++)P.fillStyle=h==="d"?["#4f8a34","#9ad06a","#f3cf5a"][F%3]:["#b98a4c","#f6e2b4"][F%2],P.fillRect(v()*T,v()*T,3,7)});g.wrapS=g.wrapT=An,g.repeat.set(2,4);let _=new Zt(new Xt(26,60),vt("#fff",.95,0,{map:g}));if(_.rotation.x=-Math.PI/2,_.position.set(0,-.02,-14),_.receiveShadow=!0,n.add(_),this.side=r%2?1:-1,c){let P=Qc([(o.ts||["#3a8fa8"])[0],(o.ts||["#3a8fa8"])[0]]);P.wrapS=P.wrapT=An,P.repeat.set(1,1),this.wt=P;let T=new $n,F=this.side,V=[];for(let lt=0;lt<=30;lt++){let Nt=8-lt*1.6;V.push([F*(4.3+Math.sin(lt*.7)*.16),Nt])}T.moveTo(F*18,-8),V.forEach(([lt,Nt])=>T.lineTo(lt,-Nt)),T.lineTo(F*18,40);let B=new Js(T);B.rotateX(-Math.PI/2);let Y=B.attributes.uv,rt=B.attributes.position;for(let lt=0;lt<Y.count;lt++)Y.setXY(lt,rt.getX(lt)*.12,rt.getZ(lt)*.02);let Mt=new Zt(B,vt("#fff",.12,.05,{map:P}));Mt.position.y=.012,n.add(Mt);let ft=new Zt(new Fi(new ai(V.map(([lt,Nt])=>new O(lt,.02,Nt))),90,.1,5),vt("#ffffff",.8));ft.scale.y=.3,n.add(ft),this.boats=[0,1,2,3].map(lt=>{let Nt=lt%2?gd(["#e0562e","#2f7fb4","#f0b43c"][lt%3],.8):md(.72);return Nt.position.set(this.side*(5.6+lt%2*.5),0,-2.4-lt*7.6),n.add(Nt),Nt})}let M=[[hi[0]-.4,3.4],...hi.map((P,T)=>[P,cr(T)]),[0,cr(11)-3]],A=new ai(M.map(([P,T])=>new O(P,0,T)),!1,"centripetal"),b=200,I=(P,T,F,V,B)=>{let Y=[],rt=[],Mt=[];for(let Nt=0;Nt<=b;Nt++){let Bt=F+(V-F)*Nt/b,Wt=A.getPoint(Bt),fe=A.getTangent(Bt),it=-fe.z,mt=fe.x,gt=Math.hypot(it,mt);if(Y.push(Wt.x+it/gt*P,T,Wt.z+mt/gt*P,Wt.x-it/gt*P,T,Wt.z-mt/gt*P),Mt.push(0,Nt*.4,1,Nt*.4),Nt<b){let Pt=Nt*2;rt.push(Pt,Pt+1,Pt+2,Pt+1,Pt+3,Pt+2)}}let ft=new ke;ft.setAttribute("position",new se(Y,3)),ft.setAttribute("uv",new se(Mt,2)),ft.setIndex(rt),ft.computeVertexNormals();let lt=new Zt(ft,B);B.side=Ee,lt.receiveShadow=!0,n.add(lt)},w=(P,T)=>{let F=zt(128,128,V=>{V.fillStyle=T,V.fillRect(0,0,128,128);for(let B=0;B<4;B++)for(let Y=0;Y<4;Y++)V.fillStyle=P,V.globalAlpha=.75+v()*.25,V.beginPath(),V.roundRect(Y*32+B%2*16-14,B*32+3,27,26,8),V.fill();V.globalAlpha=1});return F.wrapS=F.wrapT=An,F},x=Math.min(1,(t.open+1.02)/13);I(.72,.004,0,1,vt("#8a6844",.95)),I(.6,.01,0,1,vt("#cbb8a4",.9,0,{map:w("#b8a898","#97877a")})),I(.6,.016,0,x,vt("#fff",.85,0,{map:w("#ffd892","#d99a4c")})),this.lit=[];for(let P=0;P<12;P++){let T=hi[P]>0,F=T?-2.75:2.75,V=cr(P)-.35,B=P<t.open||t.done[P],Y=P===t.open,rt=(pt,Qt)=>B||Y?pt:"#"+new re(pt).lerp(new re("#a59a94"),Qt).getHexString(),Mt=rt(ev[(P+r)%6],.5),ft=rt(["#f6dfb0","#fbeed2","#e9c794","#f3d6b8"][(P+r)%4],.32),lt=new $t,Nt=vt(ft,.85),Bt=vt(Mt,.5),Wt=vt(rt("#5b2f18",.3),.7),fe=1.5+P*7%3*.22;lt.add(Nt,L(2.1,fe,1.5,.06),[0,fe/2,0]).add(Wt,L(2.24,.12,1.64,.03),[0,fe+.03,0]).add(Bt,L(1.9,.1,1.3,.03),[0,fe+.13,0]).add(Wt,L(1.5,.86,.06),[0,.5,.76]).add(Wt,L(2.2,.1,1.62),[0,.05,.02]);for(let pt=0;pt<7;pt++)lt.add(pt%2?vt("#fff6e0",.8):Bt,L(.29,.06,.62,.02),[-.87+pt*.29,1.12,1],[.42,0,0]);for(let pt=0;pt<12;pt++)lt.add(vt(rt(["#d8402e","#f0b43c","#5ab04a","#2f7fb4"][pt%4],.5),.6),ct(.085,8),[-.55+pt%6*.22,.24+(pt/6|0)*.2,.98]);lt.add(S.wood,L(1.4,.16,.3),[0,.1,.98]);let it=lt.done();if(B){let pt=new Zt(new Xt(1.36,.72),new He({color:"#ffd27a"}));pt.position.set(0,.54,.795),it.add(pt);let Qt=new bi(new si({map:t.glow||(t.glow=zt(64,64,kt=>{let me=kt.createRadialGradient(32,32,0,32,32,32);me.addColorStop(0,"rgba(255,214,120,.8)"),me.addColorStop(1,"rgba(255,170,60,0)"),kt.fillStyle=me,kt.fillRect(0,0,64,64)})),blending:Si,depthWrite:!1,opacity:.55}));Qt.scale.setScalar(2.3),Qt.position.set(0,.6,1.2),it.add(Qt)}let mt=zt(512,112,(pt,Qt,kt)=>{pt.fillStyle=rt("#7a1c14",.4),pt.fillRect(0,0,Qt,kt),pt.strokeStyle=rt("#f3c04a",.4),pt.lineWidth=9,pt.strokeRect(7,7,Qt-14,kt-14),pt.fillStyle=rt("#ffe6a4",.2),pt.font=`68px ${e.FONT}`,pt.textAlign="center",pt.textBaseline="middle",pt.fillText(t.shops[P],Qt/2,kt/2+3,Qt-50)}),gt=new Zt(new Xt(1.95,.43),new He({map:mt}));gt.position.set(0,1.5,.98),gt.rotation.x=-.28,it.add(gt),it.position.set(F,0,V),it.rotation.y=T?.42:-.42,n.add(it),this.lit.push(it);let Pt=new $t().add(S.wood,$(.64,.7,.16,30),[0,.08,0]).add(B||Y?S.brass:S.steel,new he(.6,.06,8,34).rotateX(Math.PI/2),[0,.17,0]).add(vt(B?"#1f9a72":Y?"#e0452e":"#7f7a8c",.4),$(.56,.56,.05,30),[0,.17,0]).done();Pt.position.set(hi[P],0,cr(P)),n.add(Pt),Y&&(this.now=Pt)}let y=(P,T,F=1)=>{f.add(S.wood,jt([[P,0,T],[P+.1*F,.9*F,T],[P+.04*F,1.8*F,T]],.09*F,10,7));for(let V=0;V<8;V++){let B=V*.785+P;f.add(V%2?S.leaf:S.leaf2,new zn(1,8,5).scale(.55*F,.035*F,.13*F).translate(.5*F,0,0),[P+.04*F,1.84*F,T],[0,B,-.42])}f.add(S.pot,ct(.1*F,8),[P+.1*F,1.72*F,T+.1])},D=(P,T,F=1)=>{f.add(S.wood,$(.09*F,.12*F,.8*F,8),[P,.4*F,T]).add(S.leaf,ct(.55*F,12),[P,1.1*F,T]).add(S.leaf2,ct(.4*F,12),[P+.3*F,.95*F,T+.2]);for(let V=0;V<7;V++)f.add(S.pot,ct(.065*F,6),[P+Math.cos(V*2.4)*.5*F,1*F+V%3*.16,T+Math.sin(V*2.4)*.45*F])},R=(P,T,F)=>f.add(vt("#e2b76c",.9,0,{flatShading:!0}),new De(1.5*F,1.9*F,4,6),[P,.95*F,T],[0,.5,0]),U=(P,T)=>f.add(S.iron,$(.03,.05,1.3,7),[P,.65,T]).add(S.bulb,ct(.1,9),[P,1.36,T]).add(S.iron,new De(.13,.1,8),[P,1.48,T]);for(let P=0;P<12;P+=2)U(hi[P]>0?hi[P]+1:hi[P]-1,cr(P)-1.3);let z=o.it.filter(P=>!["mount","dune","bridge","ship","crane"].includes(P[0])),G=o.it.filter(P=>["fort","light","bridge","ship","cliff"].includes(P[0])),q={pyr:.62,step:.6,mosque:.72,fort:.62,pylon:.6,light:.8,bridge:.5,ship:.62,cliff:.75,sphinx:.8,wheel:.75,pig:.75,tent:.75},J=[],Q=(P,T,F,V,B)=>{let Y=q[P[0]]||.8;da[P[0]](f,T,F,Y,V,...P.slice(5)),B||J.push([T,F,{palm:.5,tree:.7,umb:.5}[P[0]]||1.5*Y])},X=[...new Map(z.map(P=>[P[0]+(P[5]||""),P])).values()],nt=h==="d"||o.g==="farm";for(let P=0,T=0;P<22;P++){let F=P%2?1:-1,V=1.6-P*1.55;if(c&&F===this.side){P%4===(this.side>0?1:0)&&Q(X.find(Y=>Y[0]==="umb")?z.filter(Y=>Y[0]==="umb")[P%3]||X[0]:["palm"],F*4.05,V,0);continue}if(P%4<2){let Y=X[T++%X.length]||["palm"],rt=["palm","tree","umb","reeds","pots"].includes(Y[0]);Q(Y,F*(rt?4.5:5.35),V,F*-.5)}else nt&&P%3?D(F*4.5,V,.85):Q(["palm"],F*4.5,V,0)}c&&G.forEach((P,T)=>[0,1].forEach(F=>{let V=-5.5-(T+F*G.length)*11;V>-30&&Q(P,this.side*(P[0]==="ship"||P[0]==="bridge"?8:6.9),V,this.side*-.45,1)})),n.add(f.done()),_d(n,J);let Z=new tn;if(Z.position.z=cr(11)+9.6,n.add(Z),this.mv=th(Z,Z,{g:r},1.15),eh(Z,{g:r},-40,9),t.here){let P=this.zk=new Ti("waiter"),T=t.open;P.position.set(hi[T]+(hi[T]>0?1:-1),0,cr(T)+.25),P.rotation.y=hi[T]>0?-.35:.35,P.act="wave",P.scale.multiplyScalar(.82),n.add(P)}this.t=0,this.fit()}fit(){let t=this.cam;t.aspect=this.X.W/this.X.H,t.fov=Math.min(64,2*Math.atan(Math.tan(20.6*Math.PI/180)/t.aspect)*180/Math.PI),t.updateProjectionMatrix(),this.place()}place(){let t=this.cam,e=this.z,n=this.O.g!=null&&this.wt?this.side*.5:0;t.position.set(n,9.2,e+6.9),t.lookAt(n,0,e-2.1),t.updateMatrixWorld()}pr(t,e,n=0){let s=new O(t,n,e).project(this.cam);return[(s.x+1)/2*this.X.W,(1-s.y)/2*this.X.H,s.z]}ppu(t,e){return this.X.H/(2*Math.tan(this.cam.fov*Math.PI/360)*new O(t,0,e).distanceTo(this.cam.position))}frame(t,e){this.t+=t,this.z=e,this.place(),this.zk&&this.zk.step(t),Ao(this.mv,this.t),this.wt&&(this.wt.offset.y=this.t*.012,this.boats.forEach((n,s)=>{n.position.y=Math.sin(this.t*1.3+s)*.05,n.rotation.z=Math.sin(this.t+s)*.05,n.position.z=-2.4-s*7.6+Math.sin(this.t*.12+s*2)*2.4})),this.now&&this.now.scale.setScalar(1+Math.sin(this.t*4)*.035)}render(){let t=this.X.R;if(!(Math.abs(this.z-(this.rz??99))>.001)&&this.n++%3)return!1;this.rz=this.z,this.n=this.n||0,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,this.sd||(this.sd=1,t.shadowMap.needsUpdate=!0),t.toneMappingExposure=1.05,t.clear(),t.render(this.s,this.cam)}end(){this.zk&&this.zk.kill(),this.X.free(this.s),this.s.clear()}};var nv=Math.sin,iv=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),sv={boss:"hip",regular:"clasp",miser:"clasp",hurry:"clasp",bride:"clasp",n4:"clasp",seller:"clasp"},rv=.345,Y0=1.35,av=2.06,Lo={};[..."\u0627\u0623\u0625\u0622\u0649\u0629\u0647\u0639"].forEach(i=>{Lo[i]=.95});[..."\u0648\u064A\u0624\u0626"].forEach(i=>{Lo[i]=.5});[..."\u0645\u0628\u0641"].forEach(i=>{Lo[i]=.02});[..." .\u060C\u061F!:"].forEach(i=>{Lo[i]=0});var hh=class{constructor(t,e){this.E=e,this.O=t,this.ok=1,this.half=1,this.t=0,this.L=[],this.who=null,this.mo=0;let n=t.night,s=this.s=new Zn;s.environment=e.env,s.environmentIntensity=n?.34:.42,e.R.setClearColor(0,0),jc([-3,5,5]);let r=new Gn(n?"#ffd2a0":"#ffe6c4",n?2.3:2.7);r.position.set(-1.1,3.1,5),r.target.position.set(0,1.3,0),r.castShadow=!0,r.shadow.mapSize.set(640,640),Object.assign(r.shadow.camera,{left:-1.6,right:1.6,top:1.3,bottom:-1.5,near:1,far:12}),r.shadow.normalBias=.02,r.shadow.bias=-4e-4,r.shadow.radius=5,r.shadow.intensity=.5;let a=new Gn(n?"#8a9cff":"#ffe9c0",n?1.7:1.4),o=new Gn(n?"#c9b4ff":"#dbe9ff",.5);a.position.set(3,3.4,-4),o.position.set(4,1.5,4),s.add(r,r.target,a,o,new Oi(n?"#e8d0dc":"#fff2e0",n?"#5a3038":"#8a5c48",n?.75:.95)),this.cam=new ln(20,1,.5,20),this.cx=0,(t.all||[]).forEach(l=>wo(l).catch(()=>{})),this.fit()}fit(){let t=this.cam;t.aspect=this.E.W/this.E.H;let e=Math.max(1.14,1.24/t.aspect);this.h=e,t.fov=2*Math.atan(e/2/5.2)*180/Math.PI,t.updateProjectionMatrix()}one(t,e){let n={k0:t,side:e,st:"load"};this.W=(this.W||[]).filter(r=>r.side!==e),this.W.push(n);let s=r=>{this.dead||!this.W.includes(n)||(this.W.splice(this.W.indexOf(n),1),this.make(t,e,r))};wo(t).then(()=>s(!0),()=>s(!1))}make(t,e,n){let s=new Ti(t,n);s.k0=t,s.side=e,s.rest=sv[t]||"side",s.sh&&(s.sh.visible=!1),s.children.forEach(a=>{a.isSkinnedMesh&&a.renderOrder!==-1&&(a.castShadow=a.receiveShadow=!0)});let r=s.J.pup?s.J.pup[1]*1.1:1.6;return s.position.set(e*Y0,Math.max(-.2,(1.66-r)*.75),e*-.03),s.rotation.y=-e*1.35,s.act=this.who===t?"talk":"hear",s.st="in",this.soft(s,!0),this.s.add(s),this.L.push(s),s}soft(t,e){let n=t.lv&&t.lv.m;if(n)if(n.alphaToCoverage!==e&&(n.alphaToCoverage=e,n.alphaTest=e?.72:.35,n.needsUpdate=!0),e){let s=n.clone();s.alphaToCoverage=!1,s.alphaTest=0,s.transparent=!0,s.depthWrite=!1,s.customProgramCacheKey=()=>"edge",s.onBeforeCompile=(a,o)=>{n.onBeforeCompile(a,o),a.fragmentShader=a.fragmentShader.replace("#include <alphatest_fragment>","if(diffuseColor.a<.04||diffuseColor.a>.8)discard;")};let r=t.ed=new ri(t.m.geometry,s);r.bind(t.m.skeleton,new te),r.frustumCulled=!1,r.receiveShadow=!0,t.add(r)}else t.ed&&(t.ed.material.dispose(),t.ed=null)}put(t){t.forEach((e,n)=>{let s=n?1:-1,r=this.L.find(a=>a.st!=="out"&&a.side===s)||(this.W||[]).find(a=>a.side===s);r&&r.k0===e||(r&&r.st==="in"&&(r.st="out"),this.one(e,s))})}say(t){this.who=t,this.mo=0,this.L.forEach(e=>{e.act=e.st!=="out"&&e.k0===t?"talk":"hear"})}ch(t){let e=Lo[t];this.mo=e??.34}quiet(t){this.who=null,this.mo=0,this.all=t,this.L.forEach(e=>{e.act="hear"})}frame(t){this.t+=t;let e=this.t;for(let o of[...this.L]){let l=o.st==="out",c=o.side*(l?Y0+.15:rv),h=!o.lv||o.lv.ok,u=c-o.position.x,p=Math.abs(u);if(!h&&!l)o.sp=0;else{let _=Math.min(1.5,p*3.4+.02);o.sp=p>.015?_:0,o.position.x+=Math.sign(u)*Math.min(p,_*t)}let f=l?o.side*1.35:-o.side*(.5+.82*iv(.12,.5,p));if(o.rotation.y+=(f-o.rotation.y)*(1-Math.exp(-t*6)),l&&p<.04){this.s.remove(o),this.soft(o,!1),o.kill(),this.L.splice(this.L.indexOf(o),1);continue}let m=this.L.find(_=>_!==o&&_.side===-o.side&&_.st!=="out"),v=o.act==="talk";o.gz=(o.gz||0)-t,o.gz<0&&(o.gz=1.4+Math.random()*2.2,o.cm=Math.random()<(v?.34:.14));let g=this.all||o.cm||!m;o.lk=o.lk||new O(0,1.5,2),o.lk.lerp(g?Z0.set(o.side*.1,1.5,3.2):Z0.set(m.position.x,1.5,.55),1-Math.exp(-t*5)),o.look=p>.5?null:o.lk,o.mo=v?this.mo:0,o.step(t)}let n=this.L.find(o=>o.act==="talk"),s=n?n.side*.045:0;this.cx+=(s-this.cx)*(1-Math.exp(-t*1.6));let r=this.cam,a=av-this.h/2;r.position.set(this.cx+nv(e*.21)*.02,a+.1,5.2-(n?.06:0)),r.lookAt(this.cx,a,0)}render(){let t=this.E.R;t.toneMappingExposure=this.O.night?1:1.05,t.shadowMap.enabled=!0,t.shadowMap.needsUpdate=!0,t.clear(),t.render(this.s,this.cam)}end(){this.dead=1,this.E.R.setClearColor(0,1),this.L.forEach(t=>{this.soft(t,!1),t.kill()}),this.L=[],Kc()}},Z0=new O;var Yi={},Ge=(i,t=.4,e=0)=>Yi[i+t+e]||(Yi[i+t+e]=vt(i,t,e)),fi=Math.PI/2,le=(i,t,e)=>new O(i,t,e),ov=()=>Yi.oud||(Yi.oud=vt("#fff",.28,0,{map:zt(256,64,i=>{for(let t=0;t<16;t++)i.fillStyle=t%2?"#5a2c14":"#8c4e24",i.fillRect(t*16,0,16,64),i.fillStyle="#2a120a",i.fillRect(t*16,0,1,64)})})),lv=()=>Yi.top||(Yi.top=vt("#fff",.45,0,{map:zt(512,512,i=>{i.fillStyle="#d9a866",i.fillRect(0,0,512,512);for(let e=0;e<90;e++)i.fillStyle=`rgba(120,70,30,${.05+e%5*.02})`,i.fillRect(e*5.7,0,1.5,512);let t=(e,n,s)=>{i.fillStyle="#1c0e08",i.beginPath(),i.arc(e,n,s,0,7),i.fill(),i.strokeStyle="#e8d6b0",i.lineWidth=s*.1;for(let r=0;r<8;r++)i.beginPath(),i.arc(e+Math.cos(r*.785)*s*.45,n+Math.sin(r*.785)*s*.45,s*.42,0,7),i.stroke();i.lineWidth=s*.16,i.strokeStyle="#f4ead2",i.beginPath(),i.arc(e,n,s,0,7),i.stroke()};t(256,215,58),t(150,330,27),t(362,330,27),i.fillStyle="#3a1a0c",i.fillRect(170,405,172,14)})})),J0=(i,t,e,n,s,r,a,o=.0011)=>{for(let l=0;l<t;l++){let c=l/(t-1)-.5;i.add(a,jt([[e[0]+c*s,e[1],e[2]],[n[0]+c*r,n[1],n[2]]],o,1,4))}},qi={oud(){let i=new $t,t=[];for(let o=0;o<=26;o++){let l=o/26,c=-.235+l*.5,h=l<.38?Math.sqrt(1-((.38-l)/.38)**2):Math.cos((l-.38)/.62*fi)**.72;t.push([Math.max(.001,h*.185),c])}t[26][0]=.024;let e=new Zs(t.map(o=>new dt(...o)),40,fi,Math.PI);e.scale(1,1,.92),i.add(ov(),e);let n=new $n(t.map(o=>new dt(o[0],o[1])).concat(t.slice().reverse().map(o=>new dt(-o[0],o[1])))),s=new Js(n,8),r=s.attributes.uv,a=s.attributes.position;for(let o=0;o<r.count;o++)r.setXY(o,.5+a.getX(o)/.4,(a.getY(o)+.25)/.52);s.translate(0,0,.001),i.add(lv(),s),i.add(Ge("#2a130a",.35),L(.046,.23,.024,.006),[0,.375,-.008]).add(Ge("#160b07",.3),L(.04,.26,.006,.002),[0,.355,.007]).add(Ge("#f2ead8",.4),L(.046,.008,.012,.002),[0,.487,.004]).add(Ge("#4a2412",.35),L(.05,.2,.022,.006),[0,.515,-.092],[-1.15,0,0]);for(let o=0;o<5;o++)for(let l of[-1,1])i.add(Ge("#160b07",.3),$(.0055,.004,.05,6),[l*.045,.497+o*.016,-.035-o*.034],[0,0,fi]);return J0(i,6,[0,-.158,.012],[0,.487,.013],.055,.03,Ge("#f0e8d8",.3)),i.done()},violin(){let i=new $t,t=[],e=[[0,-.178],[.05,-.176],[.092,-.15],[.103,-.105],[.092,-.062],[.06,-.04],[.054,-.005],[.066,.028],[.083,.055],[.08,.1],[.055,.135],[.02,.146],[0,.147]],n=new $n;n.moveTo(0,-.178),n.splineThru(e.slice(1).map(a=>new dt(...a))),n.splineThru(e.slice(0,-1).reverse().map(a=>new dt(-a[0],a[1])));let s=Ge("#8c3412",.16),r=Ge("#120a08",.3);i.add(s,new _s(n,{depth:.026,bevelEnabled:!0,bevelSize:.004,bevelThickness:.008,bevelSegments:4,curveSegments:10}),[0,0,-.026]).add(r,L(.026,.25,.008,.003),[0,.135,.022],[-.035,0,0]).add(s,L(.02,.12,.018,.005),[0,.205,.008]).add(s,new he(.012,.007,8,16),[0,.285,.008],[0,fi,0]).add(r,L(.036,.085,.008,.003),[0,-.125,.018]).add(Ge("#e6c890",.5),L(.038,.026,.004),[0,-.045,.02]).add(r,ct(.045,14).scale(1,.75,.3),[.045,-.15,.018]);for(let a of[-1,1])i.add(r,$(.003,.002,.05,6),[a*.02,.255,.008],[0,0,fi]).add(r,$(.003,.002,.05,6),[a*.02,.235,.008],[0,0,fi]).add(r,jt([[a*.036,-.075,.0105],[a*.03,-.045,.0105],[a*.034,-.015,.0105]],.0022,8,4));return J0(i,4,[0,-.09,.034],[0,.25,.026],.024,.014,Ge("#e8e4dc",.3)),i.done()},bow(){let i=new $t;return i.add(Ge("#5a2410",.25),jt([[0,-.36,.012],[0,0,.004],[0,.36,.016]],.0042,16,6)).add(Ge("#f6f0e2",.7),L(.008,.68,.0015),[0,0,-.012]).add(Ge("#120a08",.3),L(.012,.035,.026,.003),[0,-.32,0]).add(Ge("#f2ead8",.4),L(.008,.012,.03,.002),[0,.355,.002]),i.done()},accordion(){let i=new $t,t=vt("#a3182a",.12),e=Ge("#111014",.25),n=Ge("#faf6ec",.22),s=Ge("#d9ae4e",.25,.9);i.add(t,L(.1,.36,.19,.018),[-.135,0,0]).add(t,L(.085,.34,.19,.018),[.165,0,0]);for(let r=0;r<9;r++)i.add(r%2?e:Ge("#2a2228",.7),L(.011,.33-(r%2?0:.02),.178-(r%2?0:.02),.003),[-.078+r*.0235,0,0]).add(r%2?s:e,L(.004,.335,.18),[-.066+r*.0235,0,0]);i.add(e,L(.05,.37,.05,.006),[-.205,0,.035]);for(let r=0;r<15;r++)i.add(n,L(.045,.0215,.014,.002),[-.208,-.168+r*.024,.064]),![2,6,9,13].includes(r)&&r<14&&i.add(e,L(.026,.012,.016,.002),[-.197,-.156+r*.024,.072]);for(let r=0;r<11;r++)i.add(s,L(.052,.005,.004),[-.133,-.1+r*.02,.096]);i.add(s,L(.07,.24,.003),[-.133,0,.0945]);for(let r=0;r<24;r++)i.add(n,ct(.006,8),[.212,-.12+r%12*.022,.02+(r/12|0)*.025]);i.add(s,L(.003,.3,.012),[-.083,0,.096]).add(s,L(.003,.3,.012),[.12,0,.096]);for(let r of[-1,1])i.add(Ge("#1a1412",.6),jt([[r*.13,.15,-.09],[r*.135,.25,-.1],[r*.14,.28,-.2]],.011,12,6));return i.done()},tabla(){let i=new $t,t=Yi.tab||(Yi.tab=vt("#fff",.25,.1,{map:zt(256,128,n=>{n.fillStyle="#143c4a",n.fillRect(0,0,256,128);for(let s=0;s<8;s++)for(let r=0;r<16;r++)n.fillStyle=(r+s)%2?"#e8d8b0":"#b8862e",n.beginPath(),n.moveTo(r*16+8,s*16+1),n.lineTo(r*16+14,s*16+8),n.lineTo(r*16+8,s*16+15),n.lineTo(r*16+2,s*16+8),n.fill()})})),e=Kt([[.105,-.42],[.095,-.36],[.062,-.26],[.058,-.2],[.105,-.1],[.128,-.04],[.13,0]],36);e.rotateX(fi),i.add(t,e).add(Ge("#f3ecdc",.5),$(.124,.124,.006,36),[0,0,.001],[fi,0,0]).add(Ge("#d8d8dc",.2,.9),new he(.13,.009,10,40),[0,0,-.002]).add(Ge("#d8d8dc",.2,.9),new he(.106,.006,8,36),[0,0,-.42]);for(let n=0;n<6;n++)i.add(Ge("#d8d8dc",.2,.9),L(.014,.014,.05,.003),[Math.cos(n*1.047)*.134,Math.sin(n*1.047)*.134,-.03]);return i.done()},riq(){let i=new $t,t=Yi.rq||(Yi.rq=vt("#fff",.3,0,{map:zt(512,32,s=>{for(let r=0;r<64;r++)s.fillStyle=["#5a2a12","#efe2c4","#8a4a20","#efe2c4"][r%4],s.fillRect(r*8,0,8,32)})})),e=Ge("#e0b448",.2,.95),n=new Ye(.118,.118,.055,48,1,!0);n.rotateX(fi),i.add(t,n).add(t,new Ye(.11,.11,.055,48,1,!0).rotateX(fi)).add(t,new ja(.11,.118,48),[0,0,.0275]).add(Ge("#efe6d2",.5),$(.115,.115,.003,40),[0,0,.02],[fi,0,0]);for(let s=0;s<5;s++)for(let r of[-.011,.011])i.add(e,$(.026,.026,.003,18),[Math.cos(s*1.257+.6)*.117,Math.sin(s*1.257+.6)*.117,r],[fi,0,0]);return i.done()},stand(i,t=1.42){let e=new $t,n=Ge("#dcdce2",.16,.95),s=Ge("#141418",.35);if(e.add(i?n:s,Kt([[.001,.035],[.05,.034],[.13,.02],[.145,.01],[.145,0],[.001,0]],36)).add(i?n:s,$(.011,.011,t-.06,12),[0,t/2,0]).add(n,$(.016,.016,.07,14),[0,t*.62,0]),i){e.add(n,new Va(.036,.052,8,24).scale(1,1,.72),[0,t+.04,0],[-.22,0,0]);for(let r=0;r<7;r++)e.add(s,L(.0035,.082,.056,.001),[-.026+r*.0087,t+.045,.004],[-.22,0,0]);e.add(n,L(.075,.012,.056,.004),[0,t+.038,.002],[-.22,0,0]).add(n,$(.012,.02,.03,14),[0,t-.022,0])}else e.add(s,$(.016,.011,.15,14),[0,t+.01,.03],[-1.1,0,0]).add(Ge("#8a8d96",.35,.8),ct(.027,18),[0,t+.05,-.05]);return e.done()},hand(i="#17171b"){let t=new $t;return t.add(Ge(i,.3),$(.0165,.011,.15,18),[0,0,0]).add(Ge("#d9ae4e",.2,.9),$(.018,.018,.008,18),[0,.076,0]).add(Ge("#9a9da6",.35,.8),ct(.027,20),[0,.098,0]),t.done()},hanky(i="#f7f1e6"){let t=new Xt(.2,.26,22,26),e=t.attributes.position;for(let s=0;s<e.count;s++){let r=e.getX(s),a=e.getY(s)-.13,o=Math.min(1,-a/.2);e.setXYZ(s,r*(.12+.75*o)+.008*Math.sin(a*30),a-.03*Math.abs(r)*5*o,.018*Math.sin(r*60)*(.4+o)+.01*Math.sin(a*24))}t.computeVertexNormals();let n=new Zt(t,new on({color:i,side:Ee,roughness:.85}));return n.castShadow=n.receiveShadow=!0,n},chair(){let i=new $t,t=S.wood;i.add(vt("#7a1626",.7),L(.44,.06,.42,.025),[0,.5,.02]).add(t,L(.46,.04,.44,.012),[0,.46,.02]);for(let e of[-.2,.2])i.add(t,$(.02,.015,.46,10),[e,.23,.2]).add(t,jt([[e,0,-.24],[e,.5,-.2],[e,.98,-.29]],.019,12,8));return i.add(t,L(.4,.07,.024,.01),[0,.93,-.283]).add(t,L(.4,.04,.024,.01),[0,.7,-.24]),i.done()}};function $0(i,t,e={}){let n=i.J,s=n.aL[1],r=(a,o,l,c)=>{let h=qi[a](...e.a||[]);return h.rotation.set(...c),i.hold(o,h,l),h};if(t==="oud")return r("oud","spine",[-.035,s-.385,.262+(e.z||0)],[-.16,.1,-1.27]);if(t==="violin")return i.bow=qi.bow(),i.add(i.bow),r("violin","spine",[.135,s+.055,.215],[-1.22,-.28,-.62]);if(t==="accordion")return r("accordion","spine",[0,s-.22,.255+(e.z||0)],[-.06,0,0]);if(t==="tabla"){let a=qi.tabla();return a.position.set(.06,.755,.33),a.rotation.set(-.06,-.62,0),i.add(a),a}if(t==="riq"){let a=qi.riq();return a.position.set(.075,i.A.sho+(i.pose==="sit"?.605-i.A.hip:0)-.12,.335),a.rotation.set(.12,-.38,0),i.add(a),i.riq=a}if(t==="mic"){let a=qi.hand(e.c);return i.add(a),i.hm=a,a}if(t==="hanky"){let a=qi.hanky(e.c);return i.add(a),i.hk=a,a}}var Td=(i,t)=>i.worldToLocal(i.palmAt(t,le(0,0,0)));function K0(i){if(i.updateWorldMatrix(!0,!0),i.hm){let t=le(0,i.my2,i.mz2),e=Td(i,"R");t.z+=.02;let n=t.clone().sub(e).normalize();i.hm.position.copy(e).addScaledVector(n,.035),i.hm.quaternion.setFromUnitVectors(le(0,1,0),n)}if(i.hk&&i.hk.position.copy(Td(i,"R")).add(le(0,.01,.02)),i.bow){let t=Td(i,"R"),n=i.bowAt.clone().sub(t).normalize();i.bow.position.copy(t).addScaledVector(n,.3),i.bow.quaternion.setFromUnitVectors(le(0,1,0),n)}}var fh=i=>{i.p.my2=i.my+0,i.p.mz2=i.A.mz};Object.assign(Zc,{mic(i){fh(i);let{A:t,R:e,H:n,reach:s,palm:r,hq:a,t:o,sh:l,my:c,S:h,p:u}=i,p=h(o*2.6),f=u.ges||0;s("R",-.075,c-.085,t.mz+.115,14,-.7,-.3),n.R=r("R",le(.55,.75,.25),le(.55,.2,-.8),a.R),f===0&&(s("L",.4+p*.04,l-.1,.3,7,.4,-.4),n.L=r("L",le(.45,.35,.7),le(-.2,1,.15),a.L)),f===1&&(s("L",.3,l+.36+p*.03,.16,7,.7,-.2),n.L=r("L",le(.15,1,.1),le(-.2,0,1),a.L)),f===2&&(s("L",.06,l-.13,.215,7,.8),n.L=r("L",le(-.85,.35,.1),le(0,0,-1),a.L)),f===3&&(s("L",.22,l-.3,.4,7,.5),n.L=r("L",le(-.1,.1,1),le(-.2,1,0),a.L)),e.spine=[-.03,p*.04+(u.sy||0),p*.03],e.head=[-.09+(u.hx||0),u.hy||0,p*.03+(u.hz||0)]},stand(i){fh(i);let{A:t,R:e,H:n,reach:s,palm:r,hq:a,t:o,sh:l,my:c,S:h,p:u}=i,p=h(o*2.1),f=u.ges||0;f<2&&(s("R",u.mx2??-.02,c-.22,t.mz+.175,10,-.7),n.R=r("R",le(.6,.55,.45),le(.7,0,-.4),a.R)),f===0&&(s("L",.36+p*.04,l-.16,.3,7,.4,-.4),n.L=r("L",le(.35,.3,.8),le(-.2,1,.1),a.L)),f===1&&(s("L",.05,l-.14,.21,7,.8),n.L=r("L",le(-.85,.35,.1),le(0,0,-1),a.L)),f===2&&(s("L",.42+p*.03,l-.02,.24,7,.5,-.4),s("R",-.42-p*.03,l-.06,.24,7,-.5,-.4),n.L=r("L",le(.6,.4,.55),le(-.1,.9,.4),a.L),n.R=r("R",le(-.6,.4,.55),le(.1,.9,.4),a.R)),e.spine=[-.02,u.sy||0,p*.02],e.head=[-.07+(u.hx||0),u.hy||0,u.hz||0]},hanky(i){fh(i);let{A:t,R:e,H:n,reach:s,palm:r,hq:a,t:o,sh:l,S:c,p:h}=i,u=c(o*1.4);s("R",-.1,l-.3,.3,7,-.7),n.R=r("R",le(.6,-.1,.75),le(.5,-.6,-.2),a.R),s("L",.36+u*.03,l-.1+u*.03,.27,7,.5,-.3),n.L=r("L",le(.4,.45,.65),le(-.25,.9,.2),a.L),e.spine=[-.03,h.sy||0,0],e.head=[-.1,h.hy||0,.03]},oud(i){fh(i);let{A:t,R:e,H:n,reach:s,palm:r,hq:a,t:o,sh:l,S:c,p:h}=i,u=c(o*9),p=h.oz||0;s("R",-.115,l-.435+u*.02,.305+p,24,-1.1,.15),n.R=r("R",le(.95,-.25,.12),le(.1,-.1,-1),a.R),s("L",.365,l-.325+c(o*1.3)*.004,.275+p,12,.7,-.6),n.L=r("L",le(-.45,.75,.45),le(-.25,.25,-1),a.L),e.spine=[.02,0,0],e.head=h.sings?[-.05+(h.hx||0),h.hy??-.12,.05]:[.14,.3,.02]},violin(i){let{A:t,R:e,H:n,reach:s,palm:r,hq:a,t:o,sh:l,S:c,p:h}=i,u=c(o*2.2);s("L",.315,l+.055,.405,12,.5,-.7),n.L=r("L",le(-.35,.8,-.25),le(-.7,-.1,-.7),a.L),s("R",-.13+u*.07,l+0+u*.03,.43,14,-.9,-.2),n.R=r("R",le(.8,-.2,.5),le(.2,-.9,0),a.R),h.bowAt=le(.165,l+.105,.262),e.spine=[0,0,0],e.head=[.1,.42,-.16]},accordion(i){let{A:t,R:e,H:n,reach:s,palm:r,hq:a,t:o,sh:l,S:c}=i;s("R",-.215,l-.25+c(o*7)*.02,.345,14,-1.1),n.R=r("R",le(.35,.85,.2),le(.35,0,-1),a.R),s("L",.235,l-.24,.285,12,1.1),n.L=r("L",le(-.1,.75,.55),le(-1,0,0),a.L),e.spine=[-.02,0,0],e.head=[.02,-.18,.06]},tabla(i){let{A:t,R:e,H:n,reach:s,palm:r,hq:a,t:o,S:l}=i,c=l(o*10.4);s("L",.15,.915,.315+Math.max(0,c)*.02,30,.9,.3),s("R",-.105,.755,.4+Math.max(0,-c)*.05,34,-.9),n.L=r("L",le(-.6,-.25,.65),le(-.1,-1,-.3),a.L),n.R=r("R",le(.75,.05,.1),le(.35,0,-.9),a.R),e.spine=[.08,0,0],e.head=[-.02,-.12,.05]},riq(i){let{A:t,R:e,H:n,reach:s,palm:r,hq:a,t:o,sh:l,S:c}=i,h=c(o*9);s("L",.175,l-.185,.315,18,.8,-.3),n.L=r("L",le(-.35,.85,.25),le(-.5,-.1,-.8),a.L),s("R",-.03-Math.max(0,h)*.03,l-.165,.4+Math.max(0,h)*.03,30,-.8),n.R=r("R",le(.7,.5,.1),le(.45,0,-.9),a.R),e.spine=[-.01,0,0],e.head=[-.03,.1,-.04]}});var di=i=>({act:"mic",give:["mic"],c:i}),dh={act:"stand",stand:"old"},j0={act:"stand",stand:"new"},ph={sg_nasr:{...dh,g:[0,2]},sg_hasan:{...di("#c8ccd4"),g:[1,0,3]},sg_nousa:{...di("#c8ccd4"),g:[0,2],hz:.06},sg_fouad:{act:"oud",give:["oud"],sit:1,sings:1},sg_nadim:{...dh,g:[1,2,0]},sg_neamat:{act:"hanky",give:["hanky"],stand:"old",smz:.24},sg_zein:{act:"oud",give:["oud"],sit:1,sings:1,z:.03},sg_sherif:{...di("#c8ccd4"),g:[3,0,1]},sg_layali:{...dh,smz:.26,g:[2,1]},sg_hana:{...di("#c8ccd4"),g:[2,0]},sg_qamar:{...di("#d8dce4"),g:[0,2]},sg_gabali:{...dh,g:[0,2]},sg_karim:{...di(),g:[1,0,3]},sg_soltan:{...di(),g:[2,0]},sg_gaber:{...j0,g:[2,0]},sg_sameh:{...di(),g:[3,1]},sg_amir:{...j0,g:[1,0]},sg_farah:{...di(),g:[2,0]},sg_zizo:{...di("#d9ae4e"),g:[1,3,0]},sg_saber:{...di(),g:[2,0]},sg_yousef:{...di(),g:[0,1]},tk_oud:{act:"oud",give:["oud"],sit:1},tk_violin:{act:"violin",give:["violin"],sit:1},tk_accordion:{act:"accordion",give:["accordion"],sit:1},tk_tabla:{act:"tabla",give:["tabla"],sit:1},tk_riq:{act:"riq",give:["riq"],sit:1}},cv=/neamat|nousa|farah|layali|hana|qamar/,hv=i=>i.traverse(t=>{t.geometry&&t.geometry.dispose()});function Q0(i,t){let e=ph[i.who];if(!(!e||!!i.gg==!!t)){if(!t){i.gg.forEach(n=>{n.parent&&n.parent.remove(n),hv(n)}),i.gg=i.hm=i.hk=i.bow=i.riq=null;return}if(i.fem=cv.test(i.who),i.gg=[],e.sit){let n=qi.chair();n.scale.setScalar(1.1),i.add(n),i.gg.push(n)}for(let n of e.give||[])i.gg.push($0(i,n,{c:e.c,z:e.z})),i.bow&&!i.gg.includes(i.bow)&&i.gg.push(i.bow);if(e.sings&&(i.sings=1),e.z&&(i.oz=e.z),e.stand){let n=qi.stand(e.stand==="old",i.J.pup[1]-(e.stand==="old"?.245:.15));n.position.set(0,0,i.J.pup[2]+.19+(e.smz||0)),i.add(n),i.gg.push(n)}}}function tm(i,t,e){let n=ph[i.who];if(!n||!i.gg)return;i.act=n.act,i.pose=n.sit?"sit":"stand";let s=n.g;s&&(i.ges=s[Math.floor(t/4.6+i.seed*3)%s.length]),i.hy=Math.sin(t*.5+i.seed*9)*.16,i.sy=Math.sin(t*.8+i.seed*5)*.05,i.hz=(n.hz||0)+Math.sin(t*.9)*.04,e&&(t+i.seed)%4.4<3.5&&(i.talk=.2)}var em=i=>{i.gg&&K0(i)},fv=()=>zt(128,128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,.95)"),t.addColorStop(.45,"rgba(255,255,255,.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,128,128)}),dv=i=>zt(512,320,t=>{let e=i?["#7a1420","#e2b45a","#143a4a","#f0e0b8"]:["#2a1648","#ff5fa0","#3fd0c4","#ffd34d"];t.fillStyle=e[0],t.fillRect(0,0,512,320),t.lineWidth=9,t.strokeStyle=e[1],t.strokeRect(14,14,484,292),t.lineWidth=3,t.strokeRect(30,30,452,260);for(let n=0;n<15;n++)for(let s of[46,274])t.fillStyle=e[n%2?2:3],t.beginPath(),t.moveTo(48+n*30,s-10),t.lineTo(58+n*30,s),t.lineTo(48+n*30,s+10),t.lineTo(38+n*30,s),t.fill();for(let[n,s]of[[92,1],[76,2],[52,3],[30,0]]){t.fillStyle=e[s],t.beginPath();for(let r=0;r<=32;r++){let a=r/32*6.2832,o=n*(1+.12*Math.cos(a*8));t[r?"lineTo":"moveTo"](256+Math.cos(a)*o*1.45,160+Math.sin(a)*o)}t.fill()}}),uh=class{constructor(t,e){this.o=e;let n=this.g=new tn,s=e.kind!=="new",r=e.w||2.6;n.position.set(e.x/100,0,(e.y-900)/100);let a=this.r=new Zt(new Xt(r,1.7),new on({map:dv(s),roughness:.95,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));a.rotation.x=-Math.PI/2,a.position.set(0,.012,-.35),a.renderOrder=-2,n.add(a);let o={transparent:!0,depthWrite:!1,blending:Si},l=new He({map:fv(),color:s?"#ffce80":"#ff9ad0",opacity:0,...o}),c=this.f=new Zt(new Xt(2.2,1.7),l);c.rotation.x=-Math.PI/2,c.position.y=.03,c.renderOrder=5,n.add(c),this.c=[];for(let[u,p,f]of s?[[0,0,"#ffe2ac"]]:[[-1.1,-.34,"#ff4f9a"],[1.1,.34,"#38c8ff"],[0,0,"#fff0d0"]]){let m=new Zt(new De(.62,3.6,36,1,!0),new He({color:f,opacity:0,side:Ee,...o}));m.position.set(u*.55,1.75,-.1),m.rotation.z=p,m.renderOrder=6,n.add(m),this.c.push(m)}let h=this.l=new io(s?"#ffd9a0":"#ffe6f4",0,9,.5,.6,1.2);h.position.set(0,4.4,2.6),h.target.position.set(0,.9,0),n.add(h,h.target),this.v=0,t.add(n)}step(t,e,n){let s=n.on?1:0;this.v+=(s-this.v)*(1-Math.exp(-t*3));let r=this.v;if(this.l.intensity=r*46,n.x!==void 0){let o=(n.x-this.o.x)/100,l=(n.y-this.o.y)/100;this.f.position.x+=(o-this.f.position.x)*Math.min(1,t*8),this.f.position.z+=(l-this.f.position.z)*Math.min(1,t*8),this.l.target.position.set(this.f.position.x,.9,this.f.position.z)}this.f.material.opacity=r*.55;let a=this.c.length>1;this.c.forEach((o,l)=>{o.material.opacity=r*(a?.1+.04*Math.sin(e*5+l*2):.075),a&&l<2?o.rotation.z=(l?.34:-.34)+Math.sin(e*1.3+l*2)*.16:(o.position.x=this.f.position.x,o.position.z=this.f.position.z-.1)})}},nm=()=>{let i=qi.chair();return i.scale.setScalar(1.02),i};var _e,yh,pn=null,ei=1,Xn=1,ma=1,ga=1;var im=0,mh=0,wd=60,Ad=2,lm="Rakkas, sans-serif",sm=new sn,uv=new O(1,0,0),kn=new O;var Ai=i=>(i-900)/100,gh=()=>_e||(_e=new Vc({antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"}),_e.toneMapping=ao,_e.shadowMap.enabled=!0,_e.shadowMap.type=$l,_e.domElement.id="gl3",_e.autoClear=!1,_e.setClearColor(0,1),_e.domElement.addEventListener("webglcontextlost",i=>i.preventDefault()),yh=new ia(_e).fromScene(new Xc,.04).texture,_e),rm=0,_h=i=>{let t=ga===i&&rm;rm=1,ga=i,g0([512,1024,1024][i]),Ad=[1.6,2.4,3.2][i],t||(ma=Math.min(devicePixelRatio||1,Ad),xh=0),hr=0},os=i=>i.traverse(t=>{if(t.isSkinnedMesh)return t.skeleton&&t.skeleton.dispose();if(t.geometry&&t.geometry.dispose(),t.material&&!t.material.keep){let e=t.material;e.map&&e.map.dispose(),e.dispose()}}),d3=i=>i.dz||0,pv=new Xt(2,2),am=new Ks(-1,1,1,-1,0,1),om="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Ed=class{constructor(){this.A=new Kn({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},e:{value:1}},vertexShader:om,fragmentShader:`varying vec2 u;uniform sampler2D t;uniform float e;
vec3 fit(vec3 v){vec3 a=v*(v+.0245786)-.000090537;vec3 b=v*(.983729*v+.4329510)+.238081;return a/b;}
void main(){vec3 c=texture2D(t,u).rgb*e/.6;const mat3 I=mat3(vec3(.59719,.07600,.02840),vec3(.35458,.90834,.13383),vec3(.04823,.01566,.83777));const mat3 O=mat3(vec3(1.60475,-.10208,-.00327),vec3(-.53108,1.10813,-.07276),vec3(-.07367,-.00605,1.07602));c=clamp(O*fit(I*c),0.,1.);gl_FragColor=vec4(mix(pow(c,vec3(.41666))*1.055-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308)))),1.);}`}),this.B=new Kn({depthFunc:Lr,toneMapped:!1,uniforms:{t:{value:null},d:{value:null},k:{value:new re(1,1,1)}},vertexShader:om,fragmentShader:"varying vec2 u;uniform sampler2D t,d;uniform vec3 k;void main(){gl_FragColor=vec4(texture2D(t,u).rgb*k,1.);gl_FragDepth=texture2D(d,u).r;}"}),this.q=new Zt(pv,this.B),this.q.frustumCulled=!1,this.s=new Zn,this.s.add(this.q)}shoot(t,e,n){let s=_e.domElement.width,r=_e.domElement.height;this.free();let a=new Mi(s,r,Qn),o=new En(s,r,{type:ti,samples:4,depthTexture:a}),l=this.b=new En(s,r,{depthBuffer:!1});this.a=o,_e.shadowMap.enabled=!0,_e.shadowMap.needsUpdate=!0,_e.setRenderTarget(o),_e.clear(),_e.render(t,e),this.A.uniforms.t.value=o.texture,this.A.uniforms.e.value=n,this.q.material=this.A,_e.setRenderTarget(l),_e.render(this.s,am),_e.setRenderTarget(null),this.q.material=this.B,this.B.uniforms.t.value=l.texture,this.B.uniforms.d.value=a,o.texture.dispose()}show(){_e.render(this.s,am)}free(){this.a&&(this.a.depthTexture.dispose(),this.a.dispose(),this.b.dispose(),this.a=null)}},Do={},vh=class{constructor(t){this.O=t;let e=this.s=new Zn,n=this.d=new Zn,s=t.night,r=s?"#1a1438":"#8ec8dc";e.background=new re(r),e.fog=new Vs(s?"#3a2450":"#d8d8c8",40,95),e.environment=n.environment=yh,e.environmentIntensity=n.environmentIntensity=s?.26:.36,this.still=new Ed,this.dz=t.dz||0;let a=this.sun=new Gn(s?"#ffb468":"#ffdca4",s?1.55:2.6);a.position.set(-5,11,-3.5+this.dz),a.target.position.set(0,0,.3+this.dz*.5),a.castShadow=!0;let o=[1024,1536,2048][ga];a.shadow.mapSize.set(o,o),Object.assign(a.shadow.camera,{left:-8.5,right:8.5,top:9,bottom:-8.5-this.dz,near:1,far:28}),a.shadow.normalBias=.03,a.shadow.bias=-4e-4,a.shadow.radius=5,e.add(a,a.target),this.hemi=new Oi(s?"#d8b8a8":"#ffe9cc",s?"#5a2c1e":"#6a3a2c",s?.5:.85),this.fill=new Gn(s?"#ffcf9a":"#ffe6cc",s?.5:.72),this.fill.position.set(2,6,10);let l=this.p1=new ts("#ff8a3a",s?16:9,7,1.8);l.position.set(2.3,1.2,5.2+this.dz);let c=this.p2=new ts("#ffc070",s?34:12,11,1.6);c.position.set(0,2.8,-4.6),e.add(this.hemi,this.fill,l,c),this.sun2=new Gn(s?"#ffcf94":"#ffe4bc",s?1.75:2.3),this.sun2.position.set(-4,9,5),this.hemi2=new Oi(s?"#f0d4c0":"#fff0dc",s?"#6a3a28":"#80503c",s?.85:1.05);let h=this.a2=l.clone();if(this.rim=new Gn(s?"#ff9a5a":"#ffd9a0",.9),this.rim.position.set(3,5,-8),n.add(this.sun2,this.hemi2,h,this.rim),jc([5,-11,3.8]),s&&ga){let v=this.p3=new ts("#ffc27a",20,10,1.6);v.position.set(0,3.2,2),e.add(v)}t.dyn=n,this.C=G0(e,lm,t),this.P=new Map,this.G=new Map,this.cups=new Map,this.cam=new ln(60,1,.5,70),this.t=0,this.puff=[];let u=new si({map:this.C.glowT,transparent:!0,opacity:.3,depthWrite:!1,color:"#ffffff"});for(let v=0;v<[10,18,30][ga];v++){let g=new bi(u.clone());g.visible=!1,n.add(g),this.puff.push({m:g,l:0})}this.boss=this.man("boss",-385,1355+this.dz*100,.9),this.boss.act="hip",this.coal=this.man("coal",300,1375+this.dz*100,-.95),this.coal.act="fan",this.z=this.man("waiter",-160,1430+this.dz*100,Math.PI),this.z.tray=1,this.zx=null;let p=this.tray=new tn,f=new Zt($(.31,.28,.03,32),S.brass),m=new Zt(new he(.31,.018,8,34).rotateX(Math.PI/2),S.brass);f.castShadow=!0,m.position.y=.015,p.add(f,m),p.scale.setScalar(.92),p.dy=.088,this.z.carry(p,"fR",.07,-.02,.03),this.tk="",t.staff&&t.staff.forEach((v,g)=>{v==="dahab"&&(this.cash=this.man(v,-120,1180+this.dz*100,0),this.cash.position.set(-1.55,0,6.8+this.dz),this.cash.rotation.y=-1.2,this.cash.act="talk"),v==="awatef"&&(this.coal2=this.man("x5",370,1290+this.dz*100,-1))}),this.tv=[],(t.tv||[]).forEach((v,g)=>{let _=new Xs(v);_.colorSpace=Qe;let M={crt:.8,lcd:1.12,wide:1.3,led:1.45}[(t.look||{}).tv]||1,A=t.big&&g===t.tv.length-1,b=A?0:[3.3,-3.3,0][g],I=A?3.75:[3.35,3.35,4.1][g]+(M-1)*.4,w=new $t().add((t.look||{}).tv==="crt"?S.wood:(t.look||{}).tv==="led"?S.brass:S.iron,L(2,1.2,(t.look||{}).tv==="crt"?.5:.1,.04),[0,0,(t.look||{}).tv==="crt"?-.2:0]),x=w.done(),y=new Zt(new Xt(1.86,1.05),new He({map:_,toneMapped:!1}));y.position.z=.06,x.add(y),x.scale.setScalar(A?2.1:M),x.position.set(b,I,A?-5.9:-6.2),x.rotation.x=-.16,n.add(x),this.tv.push(_)}),this.fit()}man(t,e,n,s=0){let r=Do[t]&&ld(Do[t])?Do[t]:t,a=ld(r)&&!Vi[r],o=new Ti(a||Vi[r]?r:"n1",a);return r!==t&&a&&(o.K=Vi[t],o.fem=!!(Vi[t]&&Vi[t].fem)),o.who=t,o.position.set(e/100,0,Ai(n)),o.rotation.y=s,o.X=e,o.Y=n,Sd[t]&&q0[Sd[t]](o),this.d.add(o),o}fit(){this.ok=0;let t=this.cam,e=ei/Xn,n=18*Math.PI/180,s=36*Math.PI/180,r=Math.max(4.75/(Math.tan(n)*e)+3.1+this.dz*.24,(15.5+this.dz)*Math.sin(s)/2/Math.tan(n)+4);t.aspect=e,t.fov=36,this.look=-2.75+this.dz*.6+(this.O.lift??0),t.position.set(0,r*Math.sin(s),this.look+r*Math.cos(s)),t.lookAt(0,0,this.look),t.updateProjectionMatrix(),t.updateMatrixWorld()}pr(t,e,n=0){return kn.set(t/100,n,Ai(e)).project(this.cam),[(kn.x+1)/2*ei,(1-kn.y)/2*Xn]}ppu(t,e){let n=kn.set(t/100,1,Ai(e)).distanceTo(this.cam.position);return Xn/(2*Math.tan(this.cam.fov*Math.PI/360)*n)}unpr(t,e){let n=new so;n.setFromCamera(new dt(t/ei*2-1,1-e/Xn*2),this.cam);let s=n.ray.origin,r=n.ray.direction,a=-s.y/r.y;return[(s.x+r.x*a)*100,(s.z+r.z*a)*100+900]}people(t,e){let n=this.P,s=new Map(t.map(a=>[a.key,a])),r=[];for(let[a,o]of n)s.has(a)||r.push([a,o]);for(let a of t){let o=n.get(a.key);if(!o){let f=r.findIndex(([,m])=>m.who===a.who&&Math.hypot(m.X-a.x,m.Y-a.y)<170);f>=0?(o=r[f][1],n.delete(r[f][0]),r.splice(f,1),o.fromX=1):o=this.man(a.who,a.x,a.y,a.ry??0),n.set(a.key,o)}let l=1-Math.exp(-e*(a.sit?9:14)),c=o.X,h=o.Y;o.X+=(a.x-o.X)*l,o.Y+=(a.y-o.Y)*l;let u=Math.hypot(o.X-c,o.Y-h)/100/Math.max(e,.001);o.position.set(o.X/100,a.spin?Math.abs(Math.sin(this.t*6))*.9:0,Ai(o.Y)),o.sp+=((a.sit?0:u)-o.sp)*Math.min(1,e*12);let p=a.ry;if(u>.25&&!a.sit&&(p=Math.atan2(o.X-c,o.Y-h)),p!=null){let f=(p-o.rotation.y)%6.2832;f>Math.PI&&(f-=6.2832),f<-Math.PI&&(f+=6.2832),o.rotation.y+=f*(1-Math.exp(-e*10))}a.spin&&(o.rotation.y+=e*14),o.pose=a.sit?"sit":"stand",o.act=a.act||"",o.fig=a.fig||null,o.look=a.look||null,o.clap=a.clap,a.talk&&(o.talk=.2),a.paper&&!o.pp&&(o.pp=new Zt(new Xt(.62,.42),vt("#f6efdc",.9,0,{side:Ee,map:zt(128,90,f=>{f.fillStyle="#f6efdc",f.fillRect(0,0,128,90),f.fillStyle="#4a3a30",f.fillRect(8,8,112,12);for(let m=0;m<7;m++)f.fillRect(8,28+m*8,52,3),f.fillRect(68,28+m*8,52,3)})})),o.pp.position.set(0,1.1,.52),o.pp.rotation.x=-.5,o.add(o.pp)),o.pp&&(o.pp.visible=!!a.paper),ph[o.who]&&(Q0(o,a.gig),a.gig&&tm(o,this.t,a.sing)),o.step(e),em(o),o.pups&&o.pups.forEach(f=>f.step(e))}r.forEach(([a,o])=>{n.delete(a),this.d.remove(o),o.kill()})}sip(t,e){t.seats.forEach((n,s)=>{let r=this.cups.get(s),a=n.c;if(!(!a||!r||!r.g))for(let o of r.g.children){if(!o.home)continue;let l=this.P.get(`s${a.id}-${o.pn}`);if(!(!l||!l.hum))if(l.updateWorldMatrix(!0,!1),l.cup=l.worldToLocal((l.cup||new O).copy(o.home).add(r.g.position)),l.grab){l.palmAt("R",kn),kn.sub(r.g.position);let c=l.rotation.y;kn.x+=Math.cos(c)*.062-Math.sin(c)*.012,kn.z-=Math.sin(c)*.062+Math.cos(c)*.012,kn.y-=.085,o.position.lerp(kn,o.up?1:.5),o.up=1,o.quaternion.copy(l.quaternion).multiply(sm.setFromAxisAngle(uv,-(l.tilt||0)*.95))}else{o.up=0;let c=1-Math.exp(-e*14);o.position.lerp(o.home,c),o.quaternion.slerp(sm.identity(),c)}}});for(let n of this.P.values())if(n.act==="smoke"){if(!n.hs){let s=new $t;s.add(S.wood,$(.012,.012,.2,8),[0,.06,0]).add(S.brass,$(.007,.01,.07,8),[0,.19,0]).add(S.red,jt([[0,-.04,0],[.02,-.16,.06],[.1,-.34,.1],[.16,-.62,.06]],.013,14,6)),n.hs=s.done(),n.hs.rotation.set(-.55,0,-.35),n.carry(n.hs,"fR")}n.hs.visible=!0,n.puffT&&Math.random()<e*9&&(kn.set(0,n.A.my+n.y,n.A.mz+.1).applyMatrix4(n.matrixWorld),this.smoke(kn.x*100,kn.z*100+900,kn.y,0))}else n.hs&&(n.hs.visible=!1)}serve(t,e){let n=this.z,s=t.job,r=()=>{let a=0,o=t.w.x,l=t.w.y;for(let[c,h]of t.path||[])a+=Math.hypot(c-o,h-l),o=c,l=h;return a};if(s&&s!==n.gj&&t.path&&r()<60){n.gj=s,n.gt=0,n.gk=s.k;let a=s.k==="pick"?null:t.seats.find(l=>l.c&&l.c.id===s.id),o=s.k==="pick"?t.bar.find(l=>l.id===s.want):s.k==="give"?t.tray.find(l=>l.id===s.id):null;if(n.go=o?{id:o.id,it:o.items[0]}:null,n.gT=a?[a.x/100,.97,Ai(a.y)]:[-2.5,1.18,5.5+this.dz],a){let l=n.position.x-n.gT[0],c=n.position.z-n.gT[2],h=Math.hypot(l,c)||1;n.gT[0]+=l/h*.22,n.gT[2]+=c/h*.22}this.inH&&(this.d.remove(this.inH),os(this.inH),this.inH=null)}n.gt>=0&&(n.gt+=e/(n.gk==="take"?.8:.82),n.updateWorldMatrix(!0,!1),n.gw=n.worldToLocal((n.gw||new O).set(...n.gT)),n.gt>1&&(n.gt=-1,n.gw=null,n.go=null))}inHand(){let t=this.z;t.grab&&t.go?(this.inH||(this.inH=Io(t.go.it),this.inH.big&&this.inH.scale.setScalar(.55),this.d.add(this.inH)),t.palmAt("L",this.inH.position),this.inH.position.y-=.1):this.inH&&(this.d.remove(this.inH),os(this.inH),this.inH=null)}things(t,e){let n=this.G,s=new Set(t.map(r=>r.key));for(let[r,a]of n)s.has(r)||(this.d.remove(a),os(a),n.delete(r));for(let r of t){let a=n.get(r.key);a||(a=r.make(),n.set(r.key,a),this.d.add(a),a.position.set(r.x/100,0,Ai(r.y)));let o=1-Math.exp(-e*14),l=r.x/100;if(a.position.x+=(l-a.position.x)*o,a.position.z+=(Ai(r.y)-a.position.z)*o,a.position.y=(r.h||0)+(r.go&&r.bob?Math.abs(Math.sin(this.t*9))*.035:0),a.rotation.y=r.ry||0,r.roll&&(a.rotation.z-=e*7),a.crew&&a.crew.forEach(c=>c.step(e)),a.fl&&a.fl.forEach((c,h)=>{let u=Math.floor(this.t*5)%2===h?1:0;c.m.emissiveIntensity=.3+u*3,c.h.opacity=u*.75}),a.legs){let c=r.go?Math.sin(this.t*13):0;a.legs.forEach((h,u)=>{h.rotation.z=c*(u%3?-.6:.6)}),a.tail.rotation.z=Math.sin(this.t*3)*.2}}}smoke(t,e,n,s){let r=this.puff.find(a=>a.l<=0);r&&(r.l=r.T=s?2.4:1.3,r.big=s,r.m.position.set(t/100,n,Ai(e)),r.m.visible=!0)}frame(t,e,n){this.t+=t,Ao(this.C.mv,this.t);let s=this.t,r=[],a=n.chair;n.places=n.places||(()=>[2]),e.seats.forEach((y,D)=>{let R=y.c;if(!R||R.st==="walk")return;let U=[R.who,...R.mates],z=n.places(U.length),G=R.st==="drink",q=R.st==="want"||R.st==="ok"?R.p/R.full:1,J=this.z;U.forEach((nt,Z)=>{let P=z[Z],[T,F]=a[P],V=U.length>1,B=n.sing===R.id&&!Z,Y=!Z&&n.up&&n.up[R.id];r.push({key:`s${R.id}-${Z}`,who:nt,x:Y?Y.x:y.x+T*.97,y:Y?Y.y:y.y+F*.97,ry:Y?Y.ry:[Math.PI/2,-Math.PI/2,0,Math.PI][P],sit:!B&&!Y&&!(n.jump&&n.jump(nt)),act:B?"sing":Y?Y.act:n.jump&&n.jump(nt)?"dance":G&&R.items[Z]?R.items[Z]==="shisha"?"smoke":"drink":q<.35&&!Z?"call":R.st==="want"&&!Z?"wait":"chat",clap:e.clap>0&&nt!=="miser",look:R.st==="want"&&!Z?J.position:null,talk:V&&R.st!=="want"&&Math.floor(s/2.3)%U.length===Z&&Math.sin(s*2+D)>-.2||n.talk===nt,paper:e.news===R.id&&!Z&&!e.newsDone})});let Q=G?R.id+R.items.join():"",X=this.cups.get(D);if(!X||X.k!==Q){if(X&&X.g&&(this.d.remove(X.g),os(X.g)),X={k:Q,g:null,hk:null},Q){let nt=X.g=new tn;R.items.forEach((Z,P)=>{let T=z[P];if(T===void 0)return;let[F,V]=a[T],B=Io(Z);if(B.big){let Y=F?F*.92:62,rt=V?V*.7:(V||1)*58;B.position.set(Y/100,0,rt/100),X.hk=[y.x+Y,y.y+rt]}else B.position.set(F*.0036,.88,V*.0036),B.home=B.position.clone(),B.pn=P;nt.add(B)}),nt.position.set(y.x/100,0,Ai(y.y)),this.d.add(nt)}this.cups.set(D,X)}X.g&&Math.random()<t*(X.hk?1.6:.7)&&(X.hk?this.smoke(y.x+(Math.random()-.5)*60,y.y+10,1.5,1):this.smoke(y.x+(Math.random()-.5)*40,y.y,1.05))}),e.seats.forEach((y,D)=>{(!y.c||y.c.st==="walk")&&this.cups.get(D)&&this.cups.get(D).g&&(this.d.remove(this.cups.get(D).g),os(this.cups.get(D).g),this.cups.delete(D))});let o=[];for(let y of n.actors||[]){if(y.hid)continue;if(y.img&&y.img[0]==="c"){o.push({key:"v"+y.id,x:y.x,y:y.y,go:y.go,bob:1,ry:y.dir>0?Math.PI:0,make:()=>Md(y.img.slice(2).replace(/_1$/,""))});continue}let D=y.who||y.z||y.k;if(!D)continue;y.chair&&y.done&&o.push({key:"ch"+y.id,x:y.x,y:y.y,ry:y.ry,make:nm});let R=y.hold&&y.done||y.z&&!y.go;r.push({key:y.seat?`s${y.c.id}-${y.nth}`:"a"+y.id,who:D,x:y.x,y:y.y,sit:y.sit&&!y.go,gig:y.gig&&y.done,sing:y.sing,clap:y.clp,ry:y.done&&y.ry!==void 0?y.ry:y.st==="ask"||y.st==="talk"||R||y.tr&&!y.go?0:void 0,act:y.z?R||!y.go?oh[D]||"dance":/^(drum|miz|dj|candy|erk)$/.test(D)?oh[D]:"":y.act||(D==="candy"||D==="erk"?oh[D]:"")||(y.st==="ask"||y.st==="talk"||y.tb?"talk":(y.fightR,"")),fig:y.fig,talk:y.st==="ask"||y.st==="talk"||y.tb||n.talk===D,spin:y.spin})}n.cat&&o.push({key:"cat",x:n.cat.x,y:n.cat.y,go:n.cat.go,ry:n.cat.dir>0?0:Math.PI,make:X0}),n.ball&&o.push({key:"ball",x:n.ball.x,y:n.ball.y,h:n.ball.h,roll:1,make:()=>{let y=new tn,D=new Zt(new zn(.17,20,14),vt("#fff",.5,0,{map:zt(128,64,R=>{R.fillStyle="#fff",R.fillRect(0,0,128,64),R.fillStyle="#1c1f30";for(let U=0;U<10;U++)R.beginPath(),R.arc(U%5*28+12+(U/5|0)*14,16+(U/5|0)*32,7,0,7),R.fill()})}));return D.castShadow=!0,y.add(D),y}}),n.moto&&o.push({key:"moto",...n.moto,make:()=>Md("bread")}),e.w2&&r.push({key:"w2",who:"samir",x:e.w2.x,y:e.w2.y,act:e.w2.h>0?"give":""}),this.people(r,t),this.sip(e,t),this.things(o,t);let l=this.z,c=e.w;(this.zx===null||Math.hypot(c.x-l.X,c.y-l.Y)>500)&&(this.zx=1,l.X=c.x,l.Y=c.y);let h=1-Math.exp(-t*14),u=l.X,p=l.Y;l.X+=(c.x-l.X)*h,l.Y+=(c.y-l.Y)*h;let f=Math.hypot(l.X-u,l.Y-p)/100/Math.max(t,.001);l.sp+=(f-l.sp)*Math.min(1,t*12),l.position.set(l.X/100,0,Ai(l.Y));let m=f>.3?Math.atan2(l.X-u,l.Y-p):e.face?Math.atan2(e.face[0]-l.X,e.face[1]-l.Y):null;if(m!==null){let y=(m-l.rotation.y)%6.2832;y>Math.PI&&(y-=6.2832),y<-Math.PI&&(y+=6.2832),l.rotation.y+=y*(1-Math.exp(-t*12))}l.act=n.win?"dance":"",l.tray=n.win?0:1,this.tray.visible=!!l.tray,this.serve(e,t),l.look=e.face&&f<.5?kn.set(e.face[0]/100,1,Ai(e.face[1])).clone():null,l.talk=n.talk==="waiter"?.2:l.talk,l.step(t),this.inHand();let v=l.go&&(l.gk==="pick"?l.gt<.56:l.gt>.22)?l.go.id:null,g=e.tray.filter(y=>y.id!==v).flatMap(y=>y.items).slice(0,6),_=g.join();if(_!==this.tk){for(this.tk=_;this.tray.children.length>2;){let y=this.tray.children[2];this.tray.remove(y),os(y)}g.forEach((y,D)=>{let R=Io(y),U=D/g.length*6.28;R.position.set(g.length>1?Math.cos(U)*.17:0,.02,g.length>1?Math.sin(U)*.17:0),R.big?R.scale.setScalar(.55):R.scale.setScalar(.9),this.tray.add(R)})}for(let[y,D]of[[this.boss,"boss"],[this.coal,"coal"],[this.cash,""],[this.coal2,""]])y&&(D&&(y.talk=n.talk===D?.2:y.talk),y.step(t));this.coal.act=n.win?"dance":"fan",this.boss.act=n.win?"clap":n.talk==="boss"?"talk":e.fire.length?"fan":e.clap>0?"clap":"hip",this.coal2&&(this.coal2.act="fan"),e.fire.length&&Math.random()<t*2.4&&this.smoke(-315,1460+this.dz*100,1.5);for(let y of this.puff)if(y.l>0){y.l-=t;let D=1-y.l/y.T;y.m.position.y+=t*(y.big?.5:.36),y.m.position.x+=Math.sin(s*2+y.T)*t*.1,y.m.scale.setScalar((y.big?.3:.14)+D*(y.big?.95:.3)),y.m.material.opacity=(y.big?.34:.4)*Math.sin(Math.PI*Math.min(1,D*1.1+.06)),y.l<=0&&(y.m.visible=!1)}let M=n.dark,A=1-Math.exp(-t*6),b=this.O.night,I=this.still.B.uniforms.k.value,w=[1,1,1];M?w=[.2,.17,.3]:n.gig&&n.gig.dim?w=n.gig.kind==="new"?[[.62,.4,.66],[.4,.5,.72],[.66,.52,.44]][Math.floor(s*1.4)%3]:[.6,.47,.38]:n.party&&(w=[[1.12,.86,.98],[.88,1,1.12],[1.12,1.04,.84]][Math.floor(s*2.6)%3]),I.r+=(w[0]-I.r)*A,I.g+=(w[1]-I.g)*A,I.b+=(w[2]-I.b)*A;let x=(y,D)=>{y.intensity+=(D-y.intensity)*A};n.gig&&!this.stg&&(this.stg=new uh(this.d,n.gig)),this.stg&&this.stg.step(t,s,n.gig||{}),x(this.sun2,n.gig&&n.gig.dim?.75:M?.22:b?1.75:2.3),x(this.hemi2,n.gig&&n.gig.dim?.55:M?.3:b?.85:1.05),x(this.rim,M?.1:.9),x(this.a2,(M?24:b?14:9)*(1+Math.sin(s*9)*.08)),this.d.environmentIntensity+=((M?.06:b?.26:.36)-this.d.environmentIntensity)*A,this.tv.length&&(im+=t)>.07&&(im=0,this.tv.forEach(y=>{y.needsUpdate=!0}))}render(){let t=this.O.night?1.08:1.02;this.ok||(this.ok=1,this.still.shoot(this.s,this.cam,t)),_e.toneMappingExposure=t,_e.shadowMap.enabled=!1,_e.clear(),this.still.show(),_e.render(this.d,this.cam)}end(){Do={},this.still.free(),this.d.traverse(t=>{t.kill&&t.kill()}),os(this.s),os(this.d),this.s.clear(),this.d.clear(),this.O.near&&Kc()}},Rd=class extends vh{constructor(t){super({...t,open:1,tables:[[-2.5,-3.6],[2.5,-3.6],[-2.5,-.6],[2.5,-.6]],dz:0}),[this.boss,this.coal].forEach(n=>this.d.remove(n));let e=this.z;e.position.set(0,0,3.7),e.rotation.y=.12,e.act="smile",this.L=[["boss",-115,1235,.22,"hip"],["coal",118,1225,-.24,"wave"],["regular",-205,1150,.34,"talk"],["miser",208,1145,-.36,"show"],["dj",72,1095,-.1,"box"],["guest",-70,1095,.1,"sing"]].map(([n,s,r,a,o])=>{let l=this.man(n,s,r,a);return l.act=o,l}),this.sit=[["n1",-350,540,1.57],["n3",-150,540,-1.57],["n5",150,540,1.57],["n6",350,540,-1.57],["hurry",350,840,-1.57],["dither",150,840,1.57],["n2",-350,840,1.57]].map(([n,s,r,a])=>{let o=this.man(n,s,r,a);return o.pose="sit",o}),["tea","coffee","lemon"].forEach((n,s)=>{let r=Io(n);r.position.set(Math.cos(s*2.1)*.16,.02,Math.sin(s*2.1)*.16),this.tray.add(r)}),this.half=1,this.fit()}fit(){this.ok=0;let t=this.cam;t.position.set(.15,2.55,11.6),t.lookAt(0,1.62,2.2),t.aspect=ei/Xn,t.fov=Math.min(60,2*Math.atan(Math.tan(15.5*Math.PI/180)/Math.min(t.aspect,.95))*180/Math.PI),t.updateProjectionMatrix()}frame(t){this.t+=t;let e=this.t;Ao(this.C.mv,e),this.z.step(t),this.L.forEach(n=>n.step(t)),this.sit.forEach((n,s)=>{n.act=Math.floor(e/4+s)%3?"chat":"drink",n.step(t)})}},hr=0,xh=0;function mv(){let i=performance.now();if((!hr||i-hr>6e3)&&(hr=i,mh=0),mh++,i-hr<1500)return;wd=mh*1e3/(i-hr),hr=i,mh=0;let t=Math.min(devicePixelRatio||1,Ad),e=Math.min(t,t*.62),n=pn&&pn.half?22:40;wd<n&&ma>e+.02?++xh>1&&(xh=0,ma=Math.max(e,ma*.85),fr()):xh=0}function fr(){if(!_e)return;let i=_e.domElement.parentElement;i&&(ei=i.clientWidth||ei,Xn=i.clientHeight||Xn,_e.setPixelRatio(ma),_e.setSize(ei,Xn),pn&&(pn.fit(),pn.rz=null))}var ls={climb:3,near:i=>Promise.all(i.map(t=>wo(t).catch(()=>{}))),skin(i){Do=i||{}},ready:m0(),allReady:x0,get fps(){return wd},get dpr(){return ma},get cur(){return pn},ok:(()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}})(),cafe(i,t){return gh(),_h(t.q??1),ls.stop(),i.prepend(_e.domElement),ei=i.clientWidth,Xn=i.clientHeight,pn=new vh(t),ls.climb=3,fr(),pn},home(i,t){return gh(),_h(t.q??1),ls.stop(),i.prepend(_e.domElement),ei=i.clientWidth,Xn=i.clientHeight,pn=new Rd(t),ls.climb=0,fr(),pn},MAP:{MP:hi,GAP:ch},map(i,t){return gh(),_h(t.q??1),ls.stop(),i.prepend(_e.domElement),ei=i.clientWidth,Xn=i.clientHeight,pn=new lh(t,{env:yh,q:ga,free:os,FONT:lm,get W(){return ei},get H(){return Xn},R:_e}),ls.climb=3,fr(),pn},talk(i,t){return gh(),_h(Math.max(1,t.q??1)),ls.stop(),i.append(_e.domElement),ei=i.clientWidth,Xn=i.clientHeight,pn=new hh(t,{env:yh,R:_e,get W(){return ei},get H(){return Xn}}),fr(),pn},frame(i,...t){pn&&(pn.frame(i,...t),!ls.skip&&(mv(),pn.render()))},stop(){pn&&(pn.end(),pn=null,_e.renderLists.dispose()),_e&&_e.domElement.parentElement&&_e.domElement.remove()},size:fr};addEventListener("resize",fr);window.E3=ls;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
