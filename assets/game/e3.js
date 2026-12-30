(()=>{var Vu=0,kc=1,Hu=2;var ia=1,Vo=2,rr=3,Gi=0,Ge=1,Ue=2,as=0,ar=1,os=2,Gc=3,Vc=4,Wu=5;var ls=100,Xu=101,qu=102,Yu=103,Zu=104,Ju=200,$u=201,Ku=202,Qu=203,Hc=204,Wc=205,ju=206,td=207,ed=208,nd=209,id=210,sd=211,rd=212,ad=213,od=214,co=0,ho=1,uo=2,Os=3,fo=4,po=5,mo=6,go=7,Ho=0,ld=1,cd=2,li=0,Xc=1,qc=2,Yc=3,sa=4,Zc=5,Jc=6,$c=7,Ac="attached",hd="detached",Kc=300,Ti=301,Vi=302,ra=303,aa=304,Kn=1e3,Jn=1001,_o=1002,Ee=1003,Wo=1004;var Qc=1005;var ln=1006,ud=1007;var cs=1008;var hn=1009,jc=1010,th=1011,or=1012,Xo=1013,Vn=1014,sn=1015,Hn=1016,qo=1017,Yo=1018,hs=1020,eh=35902,nh=35899,ih=1021,sh=1022,Tn=1023,Qn=1026,ci=1027,Zo=1028,Jo=1029,Hi=1030,$o=1031;var Ko=1033,oa=33776,la=33777,ca=33778,ha=33779,Qo=35840,jo=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37488,al=37489,ua=37490,ol=37491,ll=37808,cl=37809,hl=37810,ul=37811,dl=37812,fl=37813,pl=37814,ml=37815,gl=37816,_l=37817,xl=37818,yl=37819,vl=37820,Ml=37821,Sl=36492,bl=36494,wl=36495,Tl=36283,Al=36284,da=36285,El=36286;var Ir=2300,xo=2301,ao=2302,Ec=2303,Rc=2400,Cc=2401,Pc=2402;var dd=3200;var fa=0,fd=1,Ai="",ze="srgb",Lr="srgb-linear",Dr="linear",de="srgb";var oo=7680;var pd=519,md=512,gd=513,_d=514,rh=515,xd=516,yd=517,ah=518,oh=519,lh=35044;var ch="300 es",bn=2e3,Bs=2001;function Bf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var zf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zf.Float16Array=Float16Array);function kf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vd(){let i=zs("canvas");return i.style.display="block",i}var Kh={},ks=null;function Nr(...i){let t="THREE."+i.shift();ks?ks("log",t,...i):console.log(t,...i)}function Md(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=Md(i);let t="THREE."+i.shift();if(ks)ks("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=Md(i);let t="THREE."+i.shift();if(ks)ks("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $n(...i){let t=i.join(" ");t in Kh||(Kh[t]=!0,Ut(...i))}function Sd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bd={[co]:co,[uo]:mo,[fo]:fo,[Os]:po,[ho]:ho,[mo]:uo,[go]:go,[po]:Os},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $l=Math.PI/180,yo=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function Gf(i,t){return(i%t+t)%t}function Kl(i,t,e){return(1-e)*i+e*t}function Rl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Cl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Td(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],p=n[s+3],u=r[a+0],h=r[a+1],f=r[a+2],y=r[a+3];if(p!==y||l!==u||c!==h||d!==f){let g=l*u+c*h+d*f+p*y;g<0&&(u=-u,h=-h,f=-f,y=-y,g=-g);let _=1-o;if(g<.9995){let M=Math.acos(g),A=Math.sin(M);_=Math.sin(_*M)/A,o=Math.sin(o*M)/A,l=l*_+u*o,c=c*_+h*o,d=d*_+f*o,p=p*_+y*o}else{l=l*_+u*o,c=c*_+h*o,d=d*_+f*o,p=p*_+y*o;let M=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=M,c*=M,d*=M,p*=M}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],p=r[a],u=r[a+1],h=r[a+2],f=r[a+3];return t[e]=o*f+d*p+l*h-c*u,t[e+1]=l*f+d*u+c*p-o*h,t[e+2]=c*f+d*h+o*u-l*p,t[e+3]=d*f-o*p-l*u-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),p=o(r/2),u=l(n/2),h=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=u*d*p+c*h*f,this._y=c*h*p-u*d*f,this._z=c*d*f+u*h*p,this._w=c*d*p-u*h*f;break;case"YXZ":this._x=u*d*p+c*h*f,this._y=c*h*p-u*d*f,this._z=c*d*f-u*h*p,this._w=c*d*p+u*h*f;break;case"ZXY":this._x=u*d*p-c*h*f,this._y=c*h*p+u*d*f,this._z=c*d*f+u*h*p,this._w=c*d*p-u*h*f;break;case"ZYX":this._x=u*d*p-c*h*f,this._y=c*h*p+u*d*f,this._z=c*d*f-u*h*p,this._w=c*d*p+u*h*f;break;case"YZX":this._x=u*d*p+c*h*f,this._y=c*h*p+u*d*f,this._z=c*d*f-u*h*p,this._w=c*d*p-u*h*f;break;case"XZY":this._x=u*d*p-c*h*f,this._y=c*h*p-u*d*f,this._z=c*d*f+u*h*p,this._w=c*d*p+u*h*f;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],p=e[10],u=n+o+p;if(u>0){let h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(d-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(n>o&&n>p){let h=2*Math.sqrt(1+n-o-p);this._w=(d-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>p){let h=2*Math.sqrt(1+o-n-p);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+d)/h}else{let h=2*Math.sqrt(1+p-n-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),d=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*d,this.y=n+l*d+o*c-r*p,this.z=s+l*p+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ql.copy(this).projectOnVector(t),this.sub(Ql)}reflect(t){return this.sub(Ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ql=new G,Qh=new ti,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],p=n[7],u=n[2],h=n[5],f=n[8],y=s[0],g=s[3],_=s[6],M=s[1],A=s[4],T=s[7],C=s[2],x=s[5],m=s[8];return r[0]=a*y+o*M+l*C,r[3]=a*g+o*A+l*x,r[6]=a*_+o*T+l*m,r[1]=c*y+d*M+p*C,r[4]=c*g+d*A+p*x,r[7]=c*_+d*T+p*m,r[2]=u*y+h*M+f*C,r[5]=u*g+h*A+f*x,r[8]=u*_+h*T+f*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],p=d*a-o*c,u=o*l-d*r,h=c*r-a*l,f=e*p+n*u+s*h;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return t[0]=p*y,t[1]=(s*c-d*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(d*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=h*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(t,e)),this}rotate(t){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-t)),this}translate(t,e){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jl=new Gt,jh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vf(){let i={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Lr]:{primaries:t,whitePoint:n,transfer:Dr,toXYZ:jh,fromXYZ:tu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:de,toXYZ:jh,fromXYZ:tu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var ie=Vf();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,vo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gs===void 0&&(gs=zs("canvas")),gs.width=t.width,gs.height=t.height;let s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hf=0,Gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tc(s[a].image)):r.push(tc(s[a]))}else r=tc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Wf=0,ec=new G,nn=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=ln,a=cs,o=Tn,l=hn,c=i.DEFAULT_ANISOTROPY,d=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Ei(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kn:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case _o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kn:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case _o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Kc;nn.DEFAULT_ANISOTROPY=1;var re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],d=l[4],p=l[8],u=l[1],h=l[5],f=l[9],y=l[2],g=l[6],_=l[10];if(Math.abs(d-u)<.01&&Math.abs(p-y)<.01&&Math.abs(f-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(p+y)<.1&&Math.abs(f+g)<.1&&Math.abs(c+h+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,T=(h+1)/2,C=(_+1)/2,x=(d+u)/4,m=(p+y)/4,v=(f+g)/4;return A>T&&A>C?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=x/n,r=m/n):T>C?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=x/s,r=v/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=m/r,s=v/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-f)*(g-f)+(p-y)*(p-y)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(g-f)/M,this.y=(p-y)/M,this.z=(u-d)/M,this.w=Math.acos((c+h+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mo=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Mo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ur=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,d,p,u,h,f,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,d,p,u,h,f,y,g)}set(t,e,n,s,r,a,o,l,c,d,p,u,h,f,y,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=d,_[10]=p,_[14]=u,_[3]=h,_[7]=f,_[11]=y,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),a=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=a*d,h=a*p,f=o*d,y=o*p;e[0]=l*d,e[4]=-l*p,e[8]=c,e[1]=h+f*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=f+h*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*d,h=l*p,f=c*d,y=c*p;e[0]=u+y*o,e[4]=f*o-h,e[8]=a*c,e[1]=a*p,e[5]=a*d,e[9]=-o,e[2]=h*o-f,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*d,h=l*p,f=c*d,y=c*p;e[0]=u-y*o,e[4]=-a*p,e[8]=f+h*o,e[1]=h+f*o,e[5]=a*d,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*d,h=a*p,f=o*d,y=o*p;e[0]=l*d,e[4]=f*c-h,e[8]=u*c+y,e[1]=l*p,e[5]=y*c+u,e[9]=h*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,h=a*c,f=o*l,y=o*c;e[0]=l*d,e[4]=y-u*p,e[8]=f*p+h,e[1]=p,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=h*p+f,e[10]=u-y*p}else if(t.order==="XZY"){let u=a*l,h=a*c,f=o*l,y=o*c;e[0]=l*d,e[4]=-p,e[8]=c*d,e[1]=u*p+y,e[5]=a*d,e[9]=h*p-f,e[2]=f*p-h,e[6]=o*d,e[10]=y*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xf,t,qf)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Li.crossVectors(n,dn),Li.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Li.crossVectors(n,dn)),Li.normalize(),Ra.crossVectors(dn,Li),s[0]=Li.x,s[4]=Ra.x,s[8]=dn.x,s[1]=Li.y,s[5]=Ra.y,s[9]=dn.y,s[2]=Li.z,s[6]=Ra.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],p=n[5],u=n[9],h=n[13],f=n[2],y=n[6],g=n[10],_=n[14],M=n[3],A=n[7],T=n[11],C=n[15],x=s[0],m=s[4],v=s[8],E=s[12],D=s[1],R=s[5],N=s[9],P=s[13],B=s[2],V=s[6],X=s[10],q=s[14],w=s[3],F=s[7],k=s[11],K=s[15];return r[0]=a*x+o*D+l*B+c*w,r[4]=a*m+o*R+l*V+c*F,r[8]=a*v+o*N+l*X+c*k,r[12]=a*E+o*P+l*q+c*K,r[1]=d*x+p*D+u*B+h*w,r[5]=d*m+p*R+u*V+h*F,r[9]=d*v+p*N+u*X+h*k,r[13]=d*E+p*P+u*q+h*K,r[2]=f*x+y*D+g*B+_*w,r[6]=f*m+y*R+g*V+_*F,r[10]=f*v+y*N+g*X+_*k,r[14]=f*E+y*P+g*q+_*K,r[3]=M*x+A*D+T*B+C*w,r[7]=M*m+A*R+T*V+C*F,r[11]=M*v+A*N+T*X+C*k,r[15]=M*E+A*P+T*q+C*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],p=t[6],u=t[10],h=t[14],f=t[3],y=t[7],g=t[11],_=t[15],M=l*h-c*u,A=o*h-c*p,T=o*u-l*p,C=a*h-c*d,x=a*u-l*d,m=a*p-o*d;return e*(y*M-g*A+_*T)-n*(f*M-g*C+_*x)+s*(f*A-y*C+_*m)-r*(f*T-y*x+g*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],p=t[9],u=t[10],h=t[11],f=t[12],y=t[13],g=t[14],_=t[15],M=e*o-n*a,A=e*l-s*a,T=e*c-r*a,C=n*l-s*o,x=n*c-r*o,m=s*c-r*l,v=d*y-p*f,E=d*g-u*f,D=d*_-h*f,R=p*g-u*y,N=p*_-h*y,P=u*_-h*g,B=M*P-A*N+T*R+C*D-x*E+m*v;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return t[0]=(o*P-l*N+c*R)*V,t[1]=(s*N-n*P-r*R)*V,t[2]=(y*m-g*x+_*C)*V,t[3]=(u*x-p*m-h*C)*V,t[4]=(l*D-a*P-c*E)*V,t[5]=(e*P-s*D+r*E)*V,t[6]=(g*T-f*m-_*A)*V,t[7]=(d*m-u*T+h*A)*V,t[8]=(a*N-o*D+c*v)*V,t[9]=(n*D-e*N-r*v)*V,t[10]=(f*x-y*T+_*M)*V,t[11]=(p*T-d*x-h*M)*V,t[12]=(o*E-a*R-l*v)*V,t[13]=(e*R-n*E+s*v)*V,t[14]=(y*A-f*C-g*M)*V,t[15]=(d*C-p*A+u*M)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,p=o+o,u=r*c,h=r*d,f=r*p,y=a*d,g=a*p,_=o*p,M=l*c,A=l*d,T=l*p,C=n.x,x=n.y,m=n.z;return s[0]=(1-(y+_))*C,s[1]=(h+T)*C,s[2]=(f-A)*C,s[3]=0,s[4]=(h-T)*x,s[5]=(1-(u+_))*x,s[6]=(g+M)*x,s[7]=0,s[8]=(f+A)*m,s[9]=(g-M)*m,s[10]=(1-(u+y))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),l=_s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,d=1/o,p=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=d,Un.elements[5]*=d,Un.elements[6]*=d,Un.elements[8]*=p,Un.elements[9]*=p,Un.elements[10]*=p,e.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=bn,l=!1){let c=this.elements,d=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),h=(n+s)/(n-s),f,y;if(l)f=r/(a-r),y=a*r/(a-r);else if(o===bn)f=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Bs)f=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=bn,l=!1){let c=this.elements,d=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),h=-(n+s)/(n-s),f,y;if(l)f=1/(a-r),y=a/(a-r);else if(o===bn)f=-2/(a-r),y=-(a+r)/(a-r);else if(o===Bs)f=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_s=new G,Un=new qt,Xf=new G(0,0,0),qf=new G(1,1,1),Li=new G,Ra=new G,dn=new G,eu=new qt,nu=new ti,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],p=s[2],u=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,h),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nu.setFromEuler(this),this.setFromQuaternion(nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yf=0,iu=new G,xs=new ti,pi=new qt,Ca=new G,_r=new G,Zf=new G,Jf=new ti,su=new G(1,0,0),ru=new G(0,1,0),au=new G(0,0,1),ou={type:"added"},$f={type:"removed"},ys={type:"childadded",child:null},nc={type:"childremoved",child:null},ic=!0,sc=!0,qe=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new wn,n=new ti,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new Gt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=ic,this.matrixWorldAutoUpdate=sc,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(su,t)}rotateY(t){return this.rotateOnAxis(ru,t)}rotateZ(t){return this.rotateOnAxis(au,t)}translateOnAxis(t,e){return iu.copy(t).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(su,t)}translateY(t){return this.translateOnAxis(ru,t)}translateZ(t){return this.translateOnAxis(au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ca.copy(t):Ca.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(_r,Ca,this.up):pi.lookAt(Ca,_r,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(pi),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),ys.child=t,this.dispatchEvent(ys),ys.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($f),nc.child=t,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,Zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),p=a(t.shapes),u=a(t.skeletons),h=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc=t}};qe.DEFAULT_UP=new G(0,1,0);var Le=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kf={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),_=this._getHandJoint(c,y);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=d.position.distanceTo(p.position),h=.02,f=.005;c.inputState.pinching&&u>h+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=h-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function rc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Gf(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=rc(a,r,t+1/3),this.g=rc(a,r,t),this.b=rc(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=Ad[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ie.workingToColorSpace(en.copy(this),t),Math.round($t(en.r*255,0,255))*65536+Math.round($t(en.g*255,0,255))*256+Math.round($t(en.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=d<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=ze){ie.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Ji),Fn.s===0&&(Fn.h=Ji.h),Ji.s===0&&(Ji.h=Fn.h);let n=Kl(Fn.h,Ji.h,e),s=Kl(Fn.s,Ji.s,e),r=Kl(Fn.l,Ji.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Dt;Dt.NAMES=Ad;var ts=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vi=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new G,mi=new G,ac=new G,gi=new G,vs=new G,Ms=new G,lu=new G,oc=new G,lc=new G,cc=new G,hc=new re,uc=new re,dc=new re,Ws=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),mi.subVectors(n,e),ac.subVectors(t,e);let a=On.dot(On),o=On.dot(mi),l=On.dot(ac),c=mi.dot(mi),d=mi.dot(ac),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,h=(c*l-o*d)*u,f=(a*d-o*l)*u;return r.set(1-h-f,f,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return hc.setScalar(0),uc.setScalar(0),dc.setScalar(0),hc.fromBufferAttribute(t,e),uc.fromBufferAttribute(t,n),dc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(hc,r.x),a.addScaledVector(uc,r.y),a.addScaledVector(dc,r.z),a}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),mi.subVectors(t,e),On.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),On.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;vs.subVectors(s,n),Ms.subVectors(r,n),oc.subVectors(t,n);let l=vs.dot(oc),c=Ms.dot(oc);if(l<=0&&c<=0)return e.copy(n);lc.subVectors(t,s);let d=vs.dot(lc),p=Ms.dot(lc);if(d>=0&&p<=d)return e.copy(s);let u=l*p-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(n).addScaledVector(vs,a);cc.subVectors(t,r);let h=vs.dot(cc),f=Ms.dot(cc);if(f>=0&&h<=f)return e.copy(r);let y=h*c-l*f;if(y<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Ms,o);let g=d*f-h*p;if(g<=0&&p-d>=0&&h-f>=0)return lu.subVectors(r,s),o=(p-d)/(p-d+(h-f)),e.copy(s).addScaledVector(lu,o);let _=1/(g+y+u);return a=y*_,o=u*_,e.copy(n).addScaledVector(vs,a).addScaledVector(Ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(t.matrixWorld),this.union(Pa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xr),Ia.subVectors(this.max,xr),Ss.subVectors(t.a,xr),bs.subVectors(t.b,xr),ws.subVectors(t.c,xr),!fc(Qf,Ss,bs,ws,Ia)))return!1;Di.subVectors(bs,Ss),Ni.subVectors(ws,bs),$i.subVectors(Ss,ws);let e=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-$i.z,$i.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,$i.z,0,-$i.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-$i.y,$i.x,0];return fc(e,Ss,bs,ws,Ia)?(La.crossVectors(Di,Ni),e=[La.x,La.y,La.z],fc(e,Ss,bs,ws,Ia)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new G,new G,new G,new G,new G,new G,new G,new G],Bn=new G,Pa=new kn,Ss=new G,bs=new G,ws=new G,Di=new G,Ni=new G,$i=new G,xr=new G,Ia=new G,La=new G,Ki=new G,Qf=[1,0,0,0,1,0,0,0,1];function fc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ki.fromArray(i,r);let o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),d=n.dot(Ki);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Ie=new G,Da=new ht,jf=0,De=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lh,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=t!==void 0?Cl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Da.fromBufferAttribute(this,e),Da.applyMatrix3(t),this.setXY(e,Da.x,Da.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Td(t,this.array)}};var Xs=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qs=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},tp=new kn,yr=new G,pc=new G,ei=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(pc)),this.expandByPoint(yr.copy(t.center).sub(pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ep=0,Sn=new qt,mc=new qe,Ts=new G,fn=new kn,vr=new kn,Yn=new G,Na=new G,Ua=new G,Ne=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bf(t)?qs:Xs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return mc.lookAt(t),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Na.addVectors(this.boundingBox.min,fn.min),Ua.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Na),this.boundingBox.expandByPoint(Ua)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Na.addVectors(fn.min,vr.min),Ua.addVectors(fn.max,vr.max),fn.expandByPoint(Na),fn.expandByPoint(Ua)):(fn.expandByPoint(vr.min),fn.expandByPoint(vr.max))}fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Yn.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(t,c),Yn.add(Ts)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new G,l[E]=new G;let d=new G,p=new G,u=new G,h=new ht,f=new ht,y=new ht,g=new G,_=new G;function M(E,D,R){c[E]=c[D]=c[R]=1,d.fromBufferAttribute(n,E),p.fromBufferAttribute(n,D),u.fromBufferAttribute(n,R),h.fromBufferAttribute(r,E),f.fromBufferAttribute(r,D),y.fromBufferAttribute(r,R),p.sub(d),u.sub(d),f.sub(h),y.sub(h);let N=1/(f.x*y.y-y.x*f.y);isFinite(N)&&(g.copy(p).multiplyScalar(y.y).addScaledVector(u,-f.y).multiplyScalar(N),_.copy(u).multiplyScalar(f.x).addScaledVector(p,-y.x).multiplyScalar(N),o[E].add(g),o[D].add(g),o[R].add(g),l[E].add(_),l[D].add(_),l[R].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let E=0,D=A.length;E<D;++E){let R=A[E],N=R.start,P=R.count;for(let B=N,V=Math.min(t.count,N+P);B<V;B+=3)M(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let T=new G,C=new G,x=new G,m=new G;function v(E){x.fromBufferAttribute(s,E),m.copy(x);let D=o[E];T.copy(D),T.sub(x.multiplyScalar(x.dot(D))).normalize(),T.lengthSq()===0&&(Math.abs(m.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(m,T).normalize()),C.crossVectors(m,D);let N=C.dot(l[E])<0?-1:1;a.setXYZW(E,T.x,T.y,T.z,N)}for(let E=0,D=n.count;E<D;++E)c[E]&&v(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,h=n.count;u<h;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,d=new G,p=new G;if(t)for(let u=0,h=t.count;u<h;u+=3){let f=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(d),l.add(d),c.add(d),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,h=e.count;u<h;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yn.fromBufferAttribute(t,e),Yn.normalize(),t.setXYZ(e,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,p=o.normalized,u=new c.constructor(l.length*d),h=0,f=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?h=l[y]*o.data.stride+o.offset:h=l[y]*d;for(let _=0;_<d;_++)u[f++]=c[h++]}return new De(u,d,p)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,p=c.length;d<p;d++){let u=c[d],h=t(u,n);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let p=0,u=c.length;p<u;p++){let h=c[p];d.push(h.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],p=r[c];for(let u=0,h=p.length;u<h;u++)d.push(p[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=lh,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function cu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ei()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var on=new G,Ys=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Cl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Nr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Nr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Td(t,this.data.array)}},gc=new G,np=new G,ip=new Gt,zn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gc.subVectors(n,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ip.getNormalMatrix(t),s=this.coplanarPoint(gc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sp=0,ni=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=ar,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Wc,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ii=class extends ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},As,Mr=new G,Es=new G,Rs=new G,Cs=new ht,Sr=new ht,Ed=new qt,Fa=new G,br=new G,Oa=new G,hu=new ht,_c=new ht,uu=new ht,Mi=class extends qe{constructor(t=new ii){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Ne;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fr(e,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new Ys(n,3,0,!1)),As.setAttribute("uv",new Ys(n,2,3,!1))}this.geometry=As,this.material=t,this.center=new ht(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),Ed.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-Rs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ba(Fa.set(-.5,-.5,0),Rs,a,Es,s,r),Ba(br.set(.5,-.5,0),Rs,a,Es,s,r),Ba(Oa.set(.5,.5,0),Rs,a,Es,s,r),hu.set(0,0),_c.set(1,0),uu.set(1,1);let o=t.ray.intersectTriangle(Fa,br,Oa,!1,Mr);if(o===null&&(Ba(br.set(-.5,.5,0),Rs,a,Es,s,r),_c.set(0,1),o=t.ray.intersectTriangle(Fa,Oa,br,!1,Mr),o===null))return;let l=t.ray.origin.distanceTo(Mr);l<t.near||l>t.far||e.push({distance:l,point:Mr.clone(),uv:Ws.getInterpolation(Mr,Fa,br,Oa,hu,_c,uu,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ba(i,t,e,n,s,r){Cs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Sr.x=r*Cs.x-s*Cs.y,Sr.y=s*Cs.x+r*Cs.y):Sr.copy(Cs),i.copy(t),i.x+=Sr.x,i.y+=Sr.y,i.applyMatrix4(Ed)}var xi=new G,xc=new G,za=new G,ka=new G,Zs=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xc.copy(t).add(e).multiplyScalar(.5),za.copy(e).sub(t).normalize(),ka.copy(this.origin).sub(xc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(za),o=ka.dot(this.direction),l=-ka.dot(za),c=ka.lengthSq(),d=Math.abs(1-a*a),p,u,h,f;if(d>0)if(p=a*l-o,u=a*o-l,f=r*d,p>=0)if(u>=-f)if(u<=f){let y=1/d;p*=y,u*=y,h=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),h=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),h=-p*p+u*(u+2*l)+c;else u<=-f?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),h=-p*p+u*(u+2*l)+c):u<=f?(p=0,u=Math.min(Math.max(-r,-l),r),h=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),h=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),h=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(xc).addScaledVector(za,u),h}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(r=(t.min.y-u.y)*d,a=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,a=(t.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,p=t.x-a.x,u=t.y-a.y,h=t.z-a.z,f=e.x-a.x,y=e.y-a.y,g=e.z-a.z,_=n.x-a.x,M=n.y-a.y,A=n.z-a.z,T=Math.abs(l),C=Math.abs(c),x=Math.abs(d),m,v,E,D,R,N,P,B,V,X,q,w;if(T>=C&&T>=x?(E=l,N=p,V=f,w=_,l>=0?(m=c,v=d,D=u,R=h,P=y,B=g,X=M,q=A):(m=d,v=c,D=h,R=u,P=g,B=y,X=A,q=M)):C>=x?(E=c,N=u,V=y,w=M,c>=0?(m=d,v=l,D=h,R=p,P=g,B=f,X=A,q=_):(m=l,v=d,D=p,R=h,P=f,B=g,X=_,q=A)):(E=d,N=h,V=g,w=A,d>=0?(m=l,v=c,D=p,R=u,P=f,B=y,X=_,q=M):(m=c,v=l,D=u,R=p,P=y,B=f,X=M,q=_)),E===0)return null;let F=m/E,k=v/E,K=1/E,L=D-F*N,Y=R-k*N,z=P-F*V,tt=B-k*V,rt=X-F*w,dt=q-k*w,it=rt*tt-dt*z,Rt=L*dt-Y*rt,Qt=z*Y-tt*L;if(s){if(it<0||Rt<0||Qt<0)return null}else if((it<0||Rt<0||Qt<0)&&(it>0||Rt>0||Qt>0))return null;let Lt=it+Rt+Qt;if(Lt===0)return null;let ce=K*(it*N+Rt*V+Qt*w);return(Lt>0?ce<0:ce>0)?null:this.at(ce/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},du=new qt,Qi=new Zs,Ga=new ei,fu=new G,Va=new G,Ha=new G,Wa=new G,pu=new G,mu=new G,gu=new G,Xa=new ht,qa=new ht,Ya=new ht,yc=new re,Za=new re,_u=new G,Ja=new G,Vt=class extends qe{constructor(t=new Ne,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Za.setScalar(0);for(let c=0,d=a.length;c<d;c++){let p=l[c];p!==0&&(yc.fromBufferAttribute(a[c],e),o?Za.addScaledVector(yc,p):Za.addScaledVector(yc.sub(n),p))}n.add(Za)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(Ga.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Ga,fu)===null||Qi.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(du.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(du),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,u=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,y=u.length;f<y;f++){let g=u[f],_=a[g.materialIndex],M=Math.max(g.start,h.start),A=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let T=M,C=A;T<C;T+=3){let x=o.getX(T),m=o.getX(T+1),v=o.getX(T+2);s=$a(this,_,t,n,c,d,p,x,m,v),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,h.start),y=Math.min(o.count,h.start+h.count);for(let g=f,_=y;g<_;g+=3){let M=o.getX(g),A=o.getX(g+1),T=o.getX(g+2);s=$a(this,a,t,n,c,d,p,M,A,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,y=u.length;f<y;f++){let g=u[f],_=a[g.materialIndex],M=Math.max(g.start,h.start),A=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let T=M,C=A;T<C;T+=3){let x=T,m=T+1,v=T+2;s=$a(this,_,t,n,c,d,p,x,m,v),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,h.start),y=Math.min(l.count,h.start+h.count);for(let g=f,_=y;g<_;g+=3){let M=g,A=g+1,T=g+2;s=$a(this,a,t,n,c,d,p,M,A,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function rp(i,t,e,n,s,r,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gi,o),l===null)return null;Ja.copy(o),Ja.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ja);return c<e.near||c>e.far?null:{distance:c,point:Ja.clone(),object:i}}function $a(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Va),i.getVertexAttribute("position",l,Ha),i.getVertexAttribute("position",c,Wa);let d=rp(i,t,e,n,Va,Ha,Wa,_u);if(d){let p=new G;Ws.getBarycoord(_u,Va,Ha,Wa,p),s&&(i.getVertexAttribute("uv",o,Xa),i.getVertexAttribute("uv",l,qa),i.getVertexAttribute("uv",c,Ya),d.uv=new ht().addScaledVector(Xa,p.x).addScaledVector(qa,p.y).addScaledVector(Ya,p.z)),r&&(i.getVertexAttribute("uv1",o,Xa),i.getVertexAttribute("uv1",l,qa),i.getVertexAttribute("uv1",c,Ya),d.uv1=new ht().addScaledVector(Xa,p.x).addScaledVector(qa,p.y).addScaledVector(Ya,p.z)),a&&(i.getVertexAttribute("normal",o,pu),i.getVertexAttribute("normal",l,mu),i.getVertexAttribute("normal",c,gu),d.normal=new G().addScaledVector(pu,p.x).addScaledVector(mu,p.y).addScaledVector(gu,p.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};Ws.getNormal(Va,Ha,Wa,u.normal),d.face=u,d.barycoord=p}return d}var wr=new re,xu=new re,yu=new re,vu=new re,Tr=new re,Ka=new G,vc=new ei,Mu=new qt,Mc=new Zs,Js=class extends Vt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ac,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ka),this.boundingBox.expandByPoint(Ka)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ka),this.boundingSphere.expandByPoint(Ka)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vc.copy(this.boundingSphere),vc.applyMatrix4(s),t.ray.intersectsSphere(vc)!==!1&&(Mu.copy(s).invert(),Mc.copy(t.ray).applyMatrix4(Mu),!(this.boundingBox!==null&&Mc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Mc)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Tr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Tr),n.x=Tr.x,n.y=Tr.y,n.z=Tr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new re,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ac?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ut("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;xu.fromBufferAttribute(s.attributes.skinIndex,t),yu.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(wr.copy(e),e.set(0,0,0,0)):(wr.set(e.x,e.y,e.z,1),e.set(0,0,0)),wr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=yu.getComponent(r);if(a!==0){let o=xu.getComponent(r);vu.copy(wr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(vu,a)}}return e.isVector4&&(e.w=wr.w),e.applyMatrix4(this.bindMatrixInverse)}},$s=class extends qe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ks=class extends nn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ee,d=Ee,p,u){super(null,a,o,l,c,d,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Su=new qt,ap=new qt,Or=class i{constructor(t=[],e=[]){this.uuid=Ei(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ut("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:ap;Su.multiplyMatrices(o,e[r]),Su.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ks(e,t,t,Tn,sn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Ut("Skeleton: No bone found with UUID:",r),a=new $s),this.bones.push(a),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Qs=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ps=new qt,bu=new qt,Qa=[],wu=new kn,op=new qt,Ar=new Vt,Er=new ei,es=class extends Vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,op)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),wu.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),Er.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),t.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),bu.multiplyMatrices(n,Ps),Ar.matrixWorld=bu,Ar.raycast(t,Qa);for(let a=0,o=Qa.length;a<o;a++){let l=Qa[a];l.instanceId=r,l.object=this,e.push(l)}Qa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(s*this.count),s,this.count,Zo,sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ji=new ei,lp=new ht(.5,.5),ja=new G,Fi=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,a=new zn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],p=r[5],u=r[6],h=r[7],f=r[8],y=r[9],g=r[10],_=r[11],M=r[12],A=r[13],T=r[14],C=r[15];if(s[0].setComponents(c-a,h-d,_-f,C-M).normalize(),s[1].setComponents(c+a,h+d,_+f,C+M).normalize(),s[2].setComponents(c+o,h+p,_+y,C+A).normalize(),s[3].setComponents(c-o,h-p,_-y,C-A).normalize(),n)s[4].setComponents(l,u,g,T).normalize(),s[5].setComponents(c-l,h-u,_-g,C-T).normalize();else if(s[4].setComponents(c-l,h-u,_-g,C-T).normalize(),e===bn)s[5].setComponents(c+l,h+u,_+g,C+T).normalize();else if(e===Bs)s[5].setComponents(l,u,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){ji.center.set(0,0,0);let e=lp.distanceTo(t.center);return ji.radius=.7071067811865476+e,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ja.x=s.normal.x>0?t.max.x:t.min.x,ja.y=s.normal.y>0?t.max.y:t.min.y,ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tu=new qt,bo=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fi),n[s].setFromProjectionMatrix(Tu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Br=class extends nn{constructor(t=[],e=Ti,n,s,r,a,o,l,c,d){super(t,e,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ns=class extends nn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends nn{constructor(t,e,n=Vn,s,r,a,o=Ee,l=Ee,c,d=Qn,p=1){if(d!==Qn&&d!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zr=class extends Si{constructor(t,e=Vn,n=Ti,s,r,a=Ee,o=Ee,l,c=Qn){let d={width:t,height:t,depth:1},p=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},kr=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Te=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],p=[],u=0,h=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,s,a,2),f("x","z","y",1,-1,t,n,-e,s,a,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(p,2));function f(y,g,_,M,A,T,C,x,m,v,E){let D=T/m,R=C/v,N=T/2,P=C/2,B=x/2,V=m+1,X=v+1,q=0,w=0,F=new G;for(let k=0;k<X;k++){let K=k*R-P;for(let L=0;L<V;L++){let Y=L*D-N;F[y]=Y*M,F[g]=K*A,F[_]=B,c.push(F.x,F.y,F.z),F[y]=0,F[g]=0,F[_]=x>0?1:-1,d.push(F.x,F.y,F.z),p.push(L/m),p.push(1-k/v),q+=1}}for(let k=0;k<v;k++)for(let K=0;K<m;K++){let L=u+K+V*k,Y=u+K+V*(k+1),z=u+(K+1)+V*(k+1),tt=u+(K+1)+V*k;l.push(L,Y,tt),l.push(Y,z,tt),w+=6}o.addGroup(h,w,E),h+=w,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Gr=class i extends Ne{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],d=e/2,p=Math.PI/2*t,u=e,h=2*p+u,f=n*2+r,y=s+1,g=new G,_=new G;for(let M=0;M<=f;M++){let A=0,T=0,C=0,x=0;if(M<=n){let E=M/n,D=E*Math.PI/2;T=-d-t*Math.cos(D),C=t*Math.sin(D),x=-t*Math.cos(D),A=E*p}else if(M<=n+r){let E=(M-n)/r;T=-d+E*e,C=t,x=0,A=p+E*u}else{let E=(M-n-r)/n,D=E*Math.PI/2;T=d+t*Math.sin(D),C=t*Math.cos(D),x=t*Math.sin(D),A=p+u+E*p}let m=Math.max(0,Math.min(1,A/h)),v=0;M===0?v=-.5/s:M===f&&(v=.5/s);for(let E=0;E<=s;E++){let D=E/s,R=D*Math.PI*2,N=Math.sin(R),P=Math.cos(R);_.x=-C*P,_.y=T,_.z=C*N,o.push(_.x,_.y,_.z),g.set(-C*P,x,C*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(D+v,m)}if(M>0){let E=(M-1)*y;for(let D=0;D<s;D++){let R=E+D,N=E+D+1,P=M*y+D,B=M*y+D+1;a.push(R,N,P),a.push(N,B,P)}}}this.setIndex(a),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var cn=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],p=[],u=[],h=[],f=0,y=[],g=n/2,_=0;M(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(d),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(h,2));function M(){let T=new G,C=new G,x=0,m=(e-t)/n;for(let v=0;v<=r;v++){let E=[],D=v/r,R=D*(e-t)+t;for(let N=0;N<=s;N++){let P=N/s,B=P*l+o,V=Math.sin(B),X=Math.cos(B);C.x=R*V,C.y=-D*n+g,C.z=R*X,p.push(C.x,C.y,C.z),T.set(V,m,X).normalize(),u.push(T.x,T.y,T.z),h.push(P,1-D),E.push(f++)}y.push(E)}for(let v=0;v<s;v++)for(let E=0;E<r;E++){let D=y[E][v],R=y[E+1][v],N=y[E+1][v+1],P=y[E][v+1];(t>0||E!==0)&&(d.push(D,R,P),x+=3),(e>0||E!==r-1)&&(d.push(R,N,P),x+=3)}c.addGroup(_,x,0),_+=x}function A(T){let C=f,x=new ht,m=new G,v=0,E=T===!0?t:e,D=T===!0?1:-1;for(let N=1;N<=s;N++)p.push(0,g*D,0),u.push(0,D,0),h.push(.5,.5),f++;let R=f;for(let N=0;N<=s;N++){let B=N/s*l+o,V=Math.cos(B),X=Math.sin(B);m.x=E*X,m.y=g*D,m.z=E*V,p.push(m.x,m.y,m.z),u.push(0,D,0),x.x=V*.5+.5,x.y=X*.5*D+.5,h.push(x.x,x.y),f++}for(let N=0;N<s;N++){let P=C+N,B=R+N;T===!0?d.push(B,B+1,P):d.push(B+1,B,P),v+=3}c.addGroup(_,v,T===!0?1:2),_+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ye=class i extends cn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let d=n[s],u=n[s+1]-d,h=(a-d)/u;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ht:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,s=[],r=[],a=[],o=new G,l=new qt;for(let h=0;h<=t;h++){let f=h/t;s[h]=this.getTangentAt(f,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos($t(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,f))}a[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos($t(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(h=-h);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],h*f)),a[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},js=class extends mn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,h=c-this.aY;l=u*d-h*p+this.aX,c=u*p+h*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wo=class extends js{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,p){let u=(a-r)/c-(o-r)/(c+d)+(o-a)/d,h=(o-a)/d-(l-a)/(d+p)+(l-o)/p;u*=d,h*=d,s(a,o,u,h)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Au=new G,Eu=new G,Sc=new hh,bc=new hh,wc=new hh,Gn=class extends mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(Eu.subVectors(s[0],s[1]).add(s[0]),c=Eu);let p=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Au.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Au),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(p),h),y=Math.pow(p.distanceToSquared(u),h),g=Math.pow(u.distanceToSquared(d),h);y<1e-4&&(y=1),f<1e-4&&(f=y),g<1e-4&&(g=y),Sc.initNonuniformCatmullRom(c.x,p.x,u.x,d.x,f,y,g),bc.initNonuniformCatmullRom(c.y,p.y,u.y,d.y,f,y,g),wc.initNonuniformCatmullRom(c.z,p.z,u.z,d.z,f,y,g)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(c.x,p.x,u.x,d.x,this.tension),bc.initCatmullRom(c.y,p.y,u.y,d.y,this.tension),wc.initCatmullRom(c.z,p.z,u.z,d.z,this.tension));return n.set(Sc.calc(l),bc.calc(l),wc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ru(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function cp(i,t){let e=1-i;return e*e*t}function hp(i,t){return 2*(1-i)*i*t}function up(i,t){return i*i*t}function Cr(i,t,e,n){return cp(i,t)+hp(i,e)+up(i,n)}function dp(i,t){let e=1-i;return e*e*e*t}function fp(i,t){let e=1-i;return 3*e*e*i*t}function pp(i,t){return 3*(1-i)*i*i*t}function mp(i,t){return i*i*i*t}function Pr(i,t,e,n,s){return dp(i,t)+fp(i,e)+pp(i,n)+mp(i,s)}var Vr=class extends mn{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(t,s.x,r.x,a.x,o.x),Pr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},To=class extends mn{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(t,s.x,r.x,a.x,o.x),Pr(t,s.y,r.y,a.y,o.y),Pr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hr=class extends mn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends mn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends mn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Cr(t,s.x,r.x,a.x),Cr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends mn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Cr(t,s.x,r.x,a.x),Cr(t,s.y,r.y,a.y),Cr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},si=class extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(Ru(o,l.x,c.x,d.x,p.x),Ru(o,l.y,c.y,d.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},Ic=Object.freeze({__proto__:null,ArcCurve:wo,CatmullRomCurve3:Gn,CubicBezierCurve:Vr,CubicBezierCurve3:To,EllipseCurve:js,LineCurve:Hr,LineCurve3:Ao,QuadraticBezierCurve:Wr,QuadraticBezierCurve3:Xr,SplineCurve:si}),Eo=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ic[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ic[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},qr=class extends Eo{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Hr(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Wr(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Vr(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new si(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new js(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},is=class extends qr{constructor(t){super(t),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new qr().fromJSON(s))}return this}};function gp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Mp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let d=o,p=l;for(let u=e;u<s;u+=e){let h=i[u],f=i[u+1];h<o&&(o=h),f<l&&(l=f),h>d&&(d=h),f>p&&(p=f)}c=Math.max(d-o,p-l),c=c!==0?32767/c:0}return Yr(r,a,e,o,l,c,0),a}function Rd(i,t,e,n,s){let r;if(s===Lp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Cu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Cu(a/n|0,i[a],i[a+1],r);return r&&tr(r,r.next)&&(Jr(r),r=r.next),r}function ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(tr(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Yr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ap(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?xp(i,n,s,r):_p(i)){t.push(l.i,i.i,c.i),Jr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=yp(ss(i),t),Yr(i,t,e,n,s,r,2)):a===2&&vp(i,t,e,n,s,r):Yr(ss(i),t,e,n,s,r,1);break}}}function _p(i){let t=i.prev,e=i,n=i.next;if(Ae(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,d=Math.min(s,r,a),p=Math.min(o,l,c),u=Math.max(s,r,a),h=Math.max(o,l,c),f=n.next;for(;f!==t;){if(f.x>=d&&f.x<=u&&f.y>=p&&f.y<=h&&Rr(s,o,r,l,a,c,f.x,f.y)&&Ae(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function xp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ae(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,p=r.y,u=a.y,h=Math.min(o,l,c),f=Math.min(d,p,u),y=Math.max(o,l,c),g=Math.max(d,p,u),_=Lc(h,f,t,e,n),M=Lc(y,g,t,e,n),A=i.prevZ,T=i.nextZ;for(;A&&A.z>=_&&T&&T.z<=M;){if(A.x>=h&&A.x<=y&&A.y>=f&&A.y<=g&&A!==s&&A!==a&&Rr(o,d,l,p,c,u,A.x,A.y)&&Ae(A.prev,A,A.next)>=0||(A=A.prevZ,T.x>=h&&T.x<=y&&T.y>=f&&T.y<=g&&T!==s&&T!==a&&Rr(o,d,l,p,c,u,T.x,T.y)&&Ae(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;A&&A.z>=_;){if(A.x>=h&&A.x<=y&&A.y>=f&&A.y<=g&&A!==s&&A!==a&&Rr(o,d,l,p,c,u,A.x,A.y)&&Ae(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;T&&T.z<=M;){if(T.x>=h&&T.x<=y&&T.y>=f&&T.y<=g&&T!==s&&T!==a&&Rr(o,d,l,p,c,u,T.x,T.y)&&Ae(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function yp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!tr(n,s)&&Pd(n,e,e.next,s)&&Zr(n,s)&&Zr(s,n)&&(t.push(n.i,e.i,s.i),Jr(e),Jr(e.next),e=i=s),e=e.next}while(e!==i);return ss(e)}function vp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cp(a,o)){let l=Id(a,o);a=ss(a,a.next),l=ss(l,l.next),Yr(a,t,e,n,s,r,0),Yr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Mp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Rd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Rp(c))}s.sort(Sp);for(let r=0;r<s.length;r++)e=bp(s[r],e);return e}function Sp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function bp(i,t){let e=wp(i,t);if(!e)return t;let n=Id(e,i);return ss(n,n.next),ss(e,e.next)}function wp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(tr(i,e))return e;do{if(tr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Cd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);Zr(e,i)&&(p<d||p===d&&(e.x>a.x||e.x===a.x&&Tp(a,e)))&&(a=e,d=p)}e=e.next}while(e!==o);return a}function Tp(i,t){return Ae(i.prev,i,t.prev)<0&&Ae(t.next,i,i.next)<0}function Ap(i,t,e,n){let s=i;do s.z===0&&(s.z=Lc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ep(s)}function Ep(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Lc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Rp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Cd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Rr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Cd(i,t,e,n,s,r,a,o)}function Cp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Pp(i,t)&&(Zr(i,t)&&Zr(t,i)&&Ip(i,t)&&(Ae(i.prev,i,t.prev)||Ae(i,t.prev,t))||tr(i,t)&&Ae(i.prev,i,i.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function tr(i,t){return i.x===t.x&&i.y===t.y}function Pd(i,t,e,n){let s=eo(Ae(i,t,e)),r=eo(Ae(i,t,n)),a=eo(Ae(e,n,i)),o=eo(Ae(e,n,t));return!!(s!==r&&a!==o||s===0&&to(i,e,t)||r===0&&to(i,n,t)||a===0&&to(e,i,n)||o===0&&to(e,t,n))}function to(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function eo(i){return i>0?1:i<0?-1:0}function Pp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Pd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Zr(i,t){return Ae(i.prev,i,i.next)<0?Ae(i,t,i.next)>=0&&Ae(i,i.prev,t)>=0:Ae(i,t,i.prev)<0||Ae(i,i.next,t)<0}function Ip(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Id(i,t){let e=Dc(i.i,i.x,i.y),n=Dc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cu(i,t,e,n){let s=Dc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Nc=class{static triangulate(t,e,n=2){return gp(t,e,n)}},Fs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pu(t),Iu(n,t);let a=t.length;e.forEach(Pu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Iu(n,e[l]);let o=Nc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Pu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Iu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ri=class i extends Ne{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=$t(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],d=1/e,p=new G,u=new ht,h=new G,f=new G,y=new G,g=0,_=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,_=t[M+1].y-t[M].y,h.x=_*1,h.y=-g,h.z=_*0,y.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[M+1].x-t[M].x,_=t[M+1].y-t[M].y,h.x=_*1,h.y=-g,h.z=_*0,f.copy(h),h.x+=y.x,h.y+=y.y,h.z+=y.z,h.normalize(),l.push(h.x,h.y,h.z),y.copy(f)}for(let M=0;M<=e;M++){let A=n+M*d*s,T=Math.sin(A),C=Math.cos(A);for(let x=0;x<=t.length-1;x++){p.x=t[x].x*T,p.y=t[x].y,p.z=t[x].x*C,a.push(p.x,p.y,p.z),u.x=M/e,u.y=x/(t.length-1),o.push(u.x,u.y);let m=l[3*x+0]*T,v=l[3*x+1],E=l[3*x+0]*C;c.push(m,v,E)}}for(let M=0;M<e;M++)for(let A=0;A<t.length-1;A++){let T=A+M*t.length,C=T,x=T+t.length,m=T+t.length+1,v=T+1;r.push(C,x,v),r.push(m,v,x)}this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("uv",new jt(o,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var he=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,p=t/o,u=e/l,h=[],f=[],y=[],g=[];for(let _=0;_<d;_++){let M=_*u-a;for(let A=0;A<c;A++){let T=A*p-r;f.push(T,-M,0),y.push(0,0,1),g.push(A/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let M=0;M<o;M++){let A=M+c*_,T=M+c*(_+1),C=M+1+c*(_+1),x=M+1+c*_;h.push(A,T,x),h.push(T,C,x)}this.setIndex(h),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var er=class i extends Ne{constructor(t=new is([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let d=0;d<t.length;d++)c(t[d]),this.addGroup(o,l,d),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new jt(s,3)),this.setAttribute("normal",new jt(r,3)),this.setAttribute("uv",new jt(a,2));function c(d){let p=s.length/3,u=d.extractPoints(e),h=u.shape,f=u.holes;Fs.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,_=f.length;g<_;g++){let M=f[g];Fs.isClockWise(M)===!0&&(f[g]=M.reverse())}let y=Fs.triangulateShape(h,f);for(let g=0,_=f.length;g<_;g++){let M=f[g];h=h.concat(M)}for(let g=0,_=h.length;g<_;g++){let M=h[g];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let g=0,_=y.length;g<_;g++){let M=y[g],A=M[0]+p,T=M[1]+p,C=M[2]+p;n.push(A,T,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Dp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Dp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var $e=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],p=new G,u=new G,h=[],f=[],y=[],g=[];for(let _=0;_<=n;_++){let M=[],A=_/n,T=a+A*o,C=t*Math.cos(T),x=Math.sqrt(t*t-C*C),m=0;_===0&&a===0?m=.5/e:_===n&&l===Math.PI&&(m=-.5/e);for(let v=0;v<=e;v++){let E=v/e,D=s+E*r;p.x=-x*Math.cos(D),p.y=C,p.z=x*Math.sin(D),f.push(p.x,p.y,p.z),u.copy(p).normalize(),y.push(u.x,u.y,u.z),g.push(E+m,1-A),M.push(c++)}d.push(M)}for(let _=0;_<n;_++)for(let M=0;M<e;M++){let A=d[_][M+1],T=d[_][M],C=d[_+1][M],x=d[_+1][M+1];(_!==0||a>0)&&h.push(A,T,x),(_!==n-1||l<Math.PI)&&h.push(T,C,x)}this.setIndex(h),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ae=class i extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],d=[],p=[],u=new G,h=new G,f=new G;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let _=0;_<=s;_++){let M=_/s*r;h.x=(t+e*Math.cos(g))*Math.cos(M),h.y=(t+e*Math.cos(g))*Math.sin(M),h.z=e*Math.sin(g),c.push(h.x,h.y,h.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),f.subVectors(h,u).normalize(),d.push(f.x,f.y,f.z),p.push(_/s),p.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let _=(s+1)*y+g-1,M=(s+1)*(y-1)+g-1,A=(s+1)*(y-1)+g,T=(s+1)*y+g;l.push(_,M,T),l.push(M,A,T)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var bi=class i extends Ne{constructor(t=new Xr(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,l=new G,c=new ht,d=new G,p=[],u=[],h=[],f=[];y(),this.setIndex(f),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(h,2));function y(){for(let A=0;A<e;A++)g(A);g(r===!1?e:0),M(),_()}function g(A){d=t.getPointAt(A/e,d);let T=a.normals[A],C=a.binormals[A];for(let x=0;x<=s;x++){let m=x/s*Math.PI*2,v=Math.sin(m),E=-Math.cos(m);l.x=E*T.x+v*C.x,l.y=E*T.y+v*C.y,l.z=E*T.z+v*C.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,p.push(o.x,o.y,o.z)}}function _(){for(let A=1;A<=e;A++)for(let T=1;T<=s;T++){let C=(s+1)*(A-1)+(T-1),x=(s+1)*A+(T-1),m=(s+1)*A+T,v=(s+1)*(A-1)+T;f.push(C,x,v),f.push(x,m,v)}}function M(){for(let A=0;A<=e;A++)for(let T=0;T<=s;T++)c.x=A/e,c.y=T/s,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ic[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Lu(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Lu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=us(i[e]);for(let s in n)t[s]=n[s]}return t}function Lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Np(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Ld={clone:us,merge:rn},Up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Up,this.fragmentShader=Fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=Np(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ro=class extends ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},oi=class extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $r=class extends ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Ho,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Co=class extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Po=class extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Is(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function no(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Io=class extends Oi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cc:r=t,o=2*e-n;break;case Pc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cc:a=t,l=2*n-e;break;case Pc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,h=this._weightNext,f=(n-e)/(s-e),y=f*f,g=y*f,_=-u*g+2*u*y-u*f,M=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*f+1,A=(-1-h)*g+(1.5+h)*y+.5*f,T=h*g-h*y;for(let C=0;C!==o;++C)r[C]=_*a[d+C]+M*a[c+C]+A*a[l+C]+T*a[p+C];return r}},Lo=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(n-e)/(s-e),p=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*d;return r}},Do=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},No=class extends Oi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let f=(n-e)/(s-e),y=1-f;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*f;return r}let u=o*2,h=t-1;for(let f=0;f!==o;++f){let y=a[c+f],g=a[l+f],_=h*u+f*2,M=p[_],A=p[_+1],T=t*u+f*2,C=d[T],x=d[T+1],m=Bp(n,e,M,C,s);r[f]=Dd(m,y,A,x,g)}return r}};function Dd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Op(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Dd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Op(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),no(t.settings)&&(n.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new No(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ir:e=this.InterpolantFactoryMethodDiscrete;break;case xo:e=this.InterpolantFactoryMethodLinear;break;case ao:e=this.InterpolantFactoryMethodSmooth;break;case Ec:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return ao;case this.InterpolantFactoryMethodBezier:return Ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;no(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;no(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&kf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,u=p-n,h=p+n;for(let f=0;f!==n;++f){let y=e[p+f];if(y!==e[u+f]||y!==e[h+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,u=a*n;for(let h=0;h!==n;++h)e[u+h]=e[p+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,no(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=xo;var Bi=class extends gn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Ir;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};Uo.prototype.ValueTypeName="color";var Fo=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};Fo.prototype.ValueTypeName="number";var Oo=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)ti.slerpFlat(r,0,a,c-o,a,c,l);return r}},Kr=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Oo(this.times,this.values,this.getValueSize(),t)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends gn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ir;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="vector";var lo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Uu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Uu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Uu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var zo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){let p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,u=c.length;p<u;p+=2){let h=c[p],f=c[p+1];if(h.global&&(h.lastIndex=0),h.test(d))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nd=new zo,nr=class{constructor(t){this.manager=t!==void 0?t:Nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ls=new WeakMap,ko=class extends nr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=lo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let p=Ls.get(a);p===void 0&&(p=[],Ls.set(a,p)),p.push({onLoad:e,onError:s})}return a}let o=zs("img");function l(){d(),e&&e(this);let p=Ls.get(this)||[];for(let u=0;u<p.length;u++){let h=p[u];h.onLoad&&h.onLoad(this)}Ls.delete(this),r.manager.itemEnd(t)}function c(p){d(),s&&s(p),lo.remove(`image:${t}`);let u=Ls.get(this)||[];for(let h=0;h<u.length;h++){let f=u[h];f.onError&&f.onError(p)}Ls.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),lo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Qr=class extends nr{constructor(t){super(t)}load(t,e,n,s){let r=new nn,a=new ko(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ir=class extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},rs=class extends ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Tc=new qt,Fu=new G,Ou=new G,jr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Tc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Bs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},io=new G,so=new ti,Zn=new G,ta=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(io,so,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(io,so,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,Zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ui=new G,Bu=new ht,zu=new ht,Xe=class extends ta{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($l*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yo*2*Math.atan(Math.tan($l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,Bu,zu),e.subVectors(zu,Bu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($l*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Uc=class extends jr{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0}},wi=class extends ir{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ea=class extends ta{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fc=class extends jr{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ki=class extends ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Fc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ds=-90,Ns=1,sr=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(Ds,Ns,t,e);s.layers=this.layers,this.add(s);let r=new Xe(Ds,Ns,t,e);r.layers=this.layers,this.add(r);let a=new Xe(Ds,Ns,t,e);a.layers=this.layers,this.add(a);let o=new Xe(Ds,Ns,t,e);o.layers=this.layers,this.add(o);let l=new Xe(Ds,Ns,t,e);l.layers=this.layers,this.add(l);let c=new Xe(Ds,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(p,u,h),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Go=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var dh="\\[\\]\\.:\\/",zp=new RegExp("["+dh+"]","g"),fh="[^"+dh+"]",kp="[^"+dh.replace("\\.","")+"]",Gp=/((?:WC+[\/:])*)/.source.replace("WC",fh),Vp=/(WCOD+)?/.source.replace("WCOD",kp),Hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),Wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),Xp=new RegExp("^"+Gp+Vp+Hp+Wp+"$"),qp=["material","materials","bones","map"],ro=["__proto__","constructor","prototype"],Oc=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(t){let e=Xp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(ro.includes(n)||ro.includes(e.objectIndex)||ro.includes(s)||ro.includes(r)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=Oc;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kx=new Float32Array(1);var ku=new qt,na=class{constructor(t,e,n=0,s=1/0){this.ray=new Zs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ot("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ku.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ku),this}intersectObject(t,e=!0,n=[]){return Bc(t,this,n,e),n.sort(Gu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Bc(t[s],this,n,e);return n.sort(Gu),n}};function Gu(i,t){return i.distance-t.distance}function Bc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Bc(r[a],t,e,!0)}}var zc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ph(i,t,e,n){let s=Yp(n);switch(e){case ih:return i*t;case Zo:return i*t/s.components*s.byteLength;case Jo:return i*t/s.components*s.byteLength;case Hi:return i*t*2/s.components*s.byteLength;case $o:return i*t*2/s.components*s.byteLength;case sh:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case Ko:return i*t*4/s.components*s.byteLength;case oa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:case el:return Math.max(i,16)*Math.max(t,8)/4;case Qo:case tl:return Math.max(i,8)*Math.max(t,8)/2;case nl:case il:case rl:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sl:case ua:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sl:case bl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tl:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*8;case da:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yp(i){switch(i){case hn:case jc:return{byteLength:1,components:1};case or:case th:case Hn:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case Vn:case Xo:case sn:return{byteLength:4,components:1};case eh:case nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jp(i){let t=new WeakMap;function e(l,c){let d=l.array,p=l.usage,u=d.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,d,p),l.onUploadCallback();let f;if(d instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)f=i.HALF_FLOAT;else if(d instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=i.SHORT;else if(d instanceof Uint32Array)f=i.UNSIGNED_INT;else if(d instanceof Int32Array)f=i.INT;else if(d instanceof Int8Array)f=i.BYTE;else if(d instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:h,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,d){let p=c.array,u=c.updateRanges;if(i.bindBuffer(d,l),u.length===0)i.bufferSubData(d,0,p);else{u.sort(s);let h=0;for(let f=1;f<u.length;f++){let y=u[h],g=u[f];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++h,u[h]=g)}u.length=h+1;for(let f=0,y=u.length;f<y;f++){let g=u[f];i.bufferSubData(d,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,em=`#ifdef USE_ALPHAHASH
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
#endif`,nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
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
#endif`,om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,pm=`#ifdef USE_BUMPMAP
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bm=`#define PI 3.141592653589793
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
} // validated`,wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Im=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,km=`#ifdef USE_GRADIENTMAP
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
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xm=`#ifdef USE_ANISOTROPY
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
#endif`,qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$m=`PhysicalMaterial material;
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
#endif`,Km=`uniform sampler2D dfgLUT;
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
}`,Qm=`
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c0=`#if defined( USE_POINTS_UV )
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
#endif`,h0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f0=`#if defined( USE_MORPHCOLORS )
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
#endif`,p0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`#ifdef USE_MORPHTARGETS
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
#endif`,g0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S0=`#ifdef USE_NORMALMAP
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
#endif`,b0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B0=`float getShadowMask() {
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
}`,z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,H0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tg=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform float backgroundBlurriness;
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`#include <common>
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
}`,ag=`#if DEPTH_PACKING == 3200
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
}`,og=`#define DISTANCE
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
}`,lg=`#define DISTANCE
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`uniform float scale;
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define LAMBERT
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
}`,_g=`#define MATCAP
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
}`,xg=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,vg=`#define NORMAL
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
}`,Mg=`#define PHONG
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
}`,Sg=`#define PHONG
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
}`,bg=`#define STANDARD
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
}`,wg=`#define STANDARD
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
}`,Tg=`#define TOON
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
}`,Ag=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 color;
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
}`,Ig=`uniform float rotation;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:tm,alphahash_pars_fragment:em,alphamap_fragment:nm,alphamap_pars_fragment:im,alphatest_fragment:sm,alphatest_pars_fragment:rm,aomap_fragment:am,aomap_pars_fragment:om,batching_pars_vertex:lm,batching_vertex:cm,begin_vertex:hm,beginnormal_vertex:um,bsdfs:dm,iridescence_fragment:fm,bumpmap_pars_fragment:pm,clipping_planes_fragment:mm,clipping_planes_pars_fragment:gm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:xm,color_fragment:ym,color_pars_fragment:vm,color_pars_vertex:Mm,color_vertex:Sm,common:bm,defaultnormal_vertex:wm,displacementmap_pars_vertex:Tm,displacementmap_vertex:Am,emissivemap_fragment:Em,emissivemap_pars_fragment:Rm,colorspace_fragment:Cm,colorspace_pars_fragment:Pm,envmap_fragment:Im,envmap_common_pars_fragment:Lm,envmap_pars_fragment:Dm,envmap_pars_vertex:Nm,envmap_physical_pars_fragment:Xm,envmap_vertex:Um,fog_vertex:Fm,fog_pars_vertex:Om,fog_fragment:Bm,fog_pars_fragment:zm,gradientmap_pars_fragment:km,lightmap_pars_fragment:Gm,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Hm,lights_pars_begin:Wm,lights_toon_fragment:qm,lights_toon_pars_fragment:Ym,lights_phong_fragment:Zm,lights_phong_pars_fragment:Jm,lights_physical_fragment:$m,lights_physical_pars_fragment:Km,lights_fragment_begin:Qm,lights_fragment_maps:jm,lights_fragment_end:t0,lightprobes_pars_fragment:e0,logdepthbuf_fragment:n0,logdepthbuf_pars_fragment:i0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:r0,map_fragment:a0,map_pars_fragment:o0,map_particle_fragment:l0,map_particle_pars_fragment:c0,metalnessmap_fragment:h0,metalnessmap_pars_fragment:u0,morphinstance_vertex:d0,morphcolor_vertex:f0,morphnormal_vertex:p0,morphtarget_pars_vertex:m0,morphtarget_vertex:g0,normal_fragment_begin:_0,normal_fragment_maps:x0,normal_pars_fragment:y0,normal_pars_vertex:v0,normal_vertex:M0,normalmap_pars_fragment:S0,clearcoat_normal_fragment_begin:b0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:T0,iridescence_pars_fragment:A0,opaque_fragment:E0,packing:R0,premultiplied_alpha_fragment:C0,project_vertex:P0,dithering_fragment:I0,dithering_pars_fragment:L0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:N0,shadowmap_pars_fragment:U0,shadowmap_pars_vertex:F0,shadowmap_vertex:O0,shadowmask_pars_fragment:B0,skinbase_vertex:z0,skinning_pars_vertex:k0,skinning_vertex:G0,skinnormal_vertex:V0,specularmap_fragment:H0,specularmap_pars_fragment:W0,tonemapping_fragment:X0,tonemapping_pars_fragment:q0,transmission_fragment:Y0,transmission_pars_fragment:Z0,uv_pars_fragment:J0,uv_pars_vertex:$0,uv_vertex:K0,worldpos_vertex:Q0,background_vert:j0,background_frag:tg,backgroundCube_vert:eg,backgroundCube_frag:ng,cube_vert:ig,cube_frag:sg,depth_vert:rg,depth_frag:ag,distance_vert:og,distance_frag:lg,equirect_vert:cg,equirect_frag:hg,linedashed_vert:ug,linedashed_frag:dg,meshbasic_vert:fg,meshbasic_frag:pg,meshlambert_vert:mg,meshlambert_frag:gg,meshmatcap_vert:_g,meshmatcap_frag:xg,meshnormal_vert:yg,meshnormal_frag:vg,meshphong_vert:Mg,meshphong_frag:Sg,meshphysical_vert:bg,meshphysical_frag:wg,meshtoon_vert:Tg,meshtoon_frag:Ag,points_vert:Eg,points_frag:Rg,shadow_vert:Cg,shadow_frag:Pg,sprite_vert:Ig,sprite_frag:Lg},ga=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Br(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Te(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:as});r.uniforms.tEquirect.value=e;let a=new Vt(s,r),o=e.minFilter;return e.minFilter===cs&&(e.minFilter=ln),new sr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ll=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new sr(1,10,null),this._boxMesh=new Vt(new Te(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ti||t.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ud(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ud(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dl(i,t,e){return new ga(i,{minFilter:cs,generateMipmaps:t,type:Hn,colorSpace:Lr,depthBuffer:e})}function hr(i,t,e){return new ai({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:Ge,blending:as,depthTest:!1,depthWrite:!1})}function Ud(i){return hr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fd(i){return hr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dg=256,Od=256,Ng=512,_h=class{constructor(t){this._cubeMapGenerator=new Ll(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Rl(6/r),16),Dg),o=Math.min(2*a,Od),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Dl(a,!1,!1),n.texture.minFilter=ln);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ug());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ti||t.mapping===Vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Rl(s),Od),Ng);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ug(){return hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},ui={basic:{uniforms:rn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:rn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:rn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:rn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:rn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:rn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:rn([St.points,St.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:rn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:rn([St.common,St.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:rn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:rn([St.sprite,St.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:rn([St.common,St.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:rn([St.lights,St.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ui.physical={uniforms:rn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Pl={r:0,b:0,g:0},Fg=new qt,sf=new Gt;sf.set(-1,0,0,0,1,0,0,0,1);function Og(i,t,e,n,s,r){let a=new Dt(0),o=s===!0?0:1,l,c,d=null,p=0,u=null,h=new WeakMap,f=null;function y(C){let x=C.isScene===!0?C.background:null;if(x&&x.isTexture){let m=x.mapping;(m===Ti||m===Vi||m===ra||m===aa)&&C.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=g(C):x=t.get(x)}return x}function g(C){let x=C.background,m=h.get(C);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},h.set(C,m));let v=C.backgroundBlurriness;if(m.texture!==x||m.version!==x.pmremVersion||m.blurriness!==v){let E=x.image;if(!(E&&(x.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;f===null&&(f=new _h(i)),m.renderTarget=f.fromTexture(x,v,m.renderTarget),m.texture!==x&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),x.addEventListener("dispose",m.onTextureDispose),m.texture=x),m.version=x.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function _(C){let x=!1,m=y(C);m===null?A(a,o):m&&m.isColor&&(A(m,1),x=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(C,x){let m=y(x);m&&m.isCubeTexture?(c===void 0&&(c=new Vt(new Te(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:us(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,E,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(x.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sf),c.material.toneMapped=ie.getTransfer(m.colorSpace)!==de,(d!==m||p!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=m,p=m.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Vt(new he(2,2),new ai({name:"BackgroundMaterial",uniforms:us(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ie.getTransfer(m.colorSpace)!==de,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(d!==m||p!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=m,p=m.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function A(C,x){C.getRGB(Pl,uh(i)),e.buffers.color.setClear(Pl.r,Pl.g,Pl.b,x,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(C,x=1){a.set(C),o=x,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,A(a,o)},render:_,addToRenderList:M,dispose:T}}function Bg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(R,N,P,B,V){let X=!1,q=p(R,B,P,N);r!==q&&(r=q,c(r.object)),X=h(R,B,P,V),X&&f(R,B,P,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,T(R,N,P,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function d(R){return i.deleteVertexArray(R)}function p(R,N,P,B){let V=B.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let q=R.isInstancedMesh===!0?R.id:0,w=X[q];w===void 0&&(w={},X[q]=w);let F=w[P.id];F===void 0&&(F={},w[P.id]=F);let k=F[V];return k===void 0&&(k=u(l()),F[V]=k),k}function u(R){let N=[],P=[],B=[];for(let V=0;V<e;V++)N[V]=0,P[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:B,object:R,attributes:{},index:null}}function h(R,N,P,B){let V=r.attributes,X=N.attributes,q=0,w=P.getAttributes();for(let F in w)if(w[F].location>=0){let K=V[F],L=X[F];if(L===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(L=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(L=R.instanceColor)),K===void 0||K.attribute!==L||L&&K.data!==L.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function f(R,N,P,B){let V={},X=N.attributes,q=0,w=P.getAttributes();for(let F in w)if(w[F].location>=0){let K=X[F];K===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(K=R.instanceColor));let L={};L.attribute=K,K&&K.data&&(L.data=K.data),V[F]=L,q++}r.attributes=V,r.attributesNum=q,r.index=B}function y(){let R=r.newAttributes;for(let N=0,P=R.length;N<P;N++)R[N]=0}function g(R){_(R,0)}function _(R,N){let P=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;P[R]=1,B[R]===0&&(i.enableVertexAttribArray(R),B[R]=1),V[R]!==N&&(i.vertexAttribDivisor(R,N),V[R]=N)}function M(){let R=r.newAttributes,N=r.enabledAttributes;for(let P=0,B=N.length;P<B;P++)N[P]!==R[P]&&(i.disableVertexAttribArray(P),N[P]=0)}function A(R,N,P,B,V,X,q){q===!0?i.vertexAttribIPointer(R,N,P,V,X):i.vertexAttribPointer(R,N,P,B,V,X)}function T(R,N,P,B){y();let V=B.attributes,X=P.getAttributes(),q=N.defaultAttributeValues;for(let w in X){let F=X[w];if(F.location>=0){let k=V[w];if(k===void 0&&(w==="instanceMatrix"&&R.instanceMatrix&&(k=R.instanceMatrix),w==="instanceColor"&&R.instanceColor&&(k=R.instanceColor)),k!==void 0){let K=k.normalized,L=k.itemSize,Y=t.get(k);if(Y===void 0)continue;let z=Y.buffer,tt=Y.type,rt=Y.bytesPerElement,dt=tt===i.INT||tt===i.UNSIGNED_INT||k.gpuType===Xo;if(k.isInterleavedBufferAttribute){let it=k.data,Rt=it.isInterleavedBuffer===!0?it.stride:it.itemSize,Qt=k.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let Lt=0;Lt<F.locationSize;Lt++)_(F.location+Lt,it.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Lt=0;Lt<F.locationSize;Lt++)g(F.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Lt=0;Lt<F.locationSize;Lt++)A(F.location+Lt,L/F.locationSize,tt,K,Rt*rt,(Qt+L/F.locationSize*Lt)*rt,dt)}else{if(k.isInstancedBufferAttribute){for(let it=0;it<F.locationSize;it++)_(F.location+it,k.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let it=0;it<F.locationSize;it++)g(F.location+it);i.bindBuffer(i.ARRAY_BUFFER,z);for(let it=0;it<F.locationSize;it++)A(F.location+it,L/F.locationSize,tt,K,L*rt,L/F.locationSize*it*rt,dt)}}else if(q!==void 0){let K=q[w];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(F.location,K);break;case 3:i.vertexAttrib3fv(F.location,K);break;case 4:i.vertexAttrib4fv(F.location,K);break;default:i.vertexAttrib1fv(F.location,K)}}}}M()}function C(){E();for(let R in n){let N=n[R];for(let P in N){let B=N[P];for(let V in B){let X=B[V];for(let q in X)d(X[q].object),delete X[q];delete B[V]}}delete n[R]}}function x(R){if(n[R.id]===void 0)return;let N=n[R.id];for(let P in N){let B=N[P];for(let V in B){let X=B[V];for(let q in X)d(X[q].object),delete X[q];delete B[V]}}delete n[R.id]}function m(R){for(let N in n){let P=n[N];for(let B in P){let V=P[B];if(V[R.id]===void 0)continue;let X=V[R.id];for(let q in X)d(X[q].object),delete X[q];delete V[R.id]}}}function v(R){for(let N in n){let P=n[N],B=R.isInstancedMesh===!0?R.id:0,V=P[B];if(V!==void 0){for(let X in V){let q=V[X];for(let w in q)d(q[w].object),delete q[w];delete V[X]}delete P[B],Object.keys(P).length===0&&delete n[N]}}}function E(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:D,dispose:C,releaseStatesOfGeometry:x,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function zg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let h=0;h<d;h++)u+=c[h];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function kg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Tn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let v=m===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==hn&&m!==sn&&!v&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Ut("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),x=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:T,maxSamples:C,samples:x}}function Gg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new zn,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let h=p.length!==0||u||n!==0||s;return s=u,n=p.length,h},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=d(p,u,0)},this.setState=function(p,u,h){let f=p.clippingPlanes,y=p.clipIntersection,g=p.clipShadows,_=i.get(p);if(!s||f===null||f.length===0||r&&!g)r?d(null):c();else{let M=r?0:n,A=M*4,T=_.clippingState||null;l.value=T,T=d(f,u,A,h);for(let C=0;C!==A;++C)T[C]=e[C];_.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(p,u,h,f){let y=p!==null?p.length:0,g=null;if(y!==0){if(g=l.value,f!==!0||g===null){let _=h+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<_)&&(g=new Float32Array(_));for(let A=0,T=h;A!==y;++A,T+=4)a.copy(p[A]).applyMatrix4(M,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Bd=256,Vg=3,Hg=20,rf=256,af=16,Wg=3,Xg=new G,qg=new Dt,cr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ll(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Xg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,h=l.autoClearDepth,f=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(qg));let g=new sr(n,s,d);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=h,l.autoClearStencil=f,t.background=y,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bd,Rl(t))}_fromTexture(t,e){t.mapping===Ti||t.mapping===Vi?this._setSize(t.image.length===0?Bd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Dl(t,!1,!1),n=Math.log2(t)-Vg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yg(),this._integrationMaterial=Zg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/af);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Wg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(rf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Yg(){return hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rf}u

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
	`)}function Zg(){return hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:af}},`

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
	`)}function Jg(){return hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hg}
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
	`)}function $g(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,h=!1){return u==null?null:h?a(u):r(u)}function r(u){if(u&&u.isTexture){let h=u.mapping;if(h===ra||h===aa)if(t.has(u)){let f=t.get(u).texture;return o(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let y=new ga(f.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let h=u.mapping,f=h===ra||h===aa,y=h===Ti||h===Vi;if(f||y){let g=e.get(u),_=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new cr(i)),g=f?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let M=u.image;return f&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new cr(i)),g=f?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function o(u,h){return h===ra?u.mapping=Ti:h===aa&&(u.mapping=Vi),u}function l(u){let h=0,f=6;for(let y=0;y<f;y++)u[y]!==void 0&&h++;return h===f}function c(u){let h=u.target;h.removeEventListener("dispose",c);let f=t.get(h);f!==void 0&&(t.delete(h),f.dispose())}function d(u){let h=u.target;h.removeEventListener("dispose",d);let f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Kg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$n("WebGLRenderer: "+n+" extension not supported."),s}}}function Qg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let y=r.get(f);y&&(t.remove(y),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function d(f){let y=f.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function p(f){let y=f.index,g=f.attributes.position,_=0;if(g===void 0)return;let M=y!==null?y.count:g.count-1,A=g.count>=65535?qs:Xs,T=new A(Math.ceil(M/3)*6,1),C=T.array;if(y!==null){let m=y.array;_=y.version;for(let v=0,E=0;v<M;v+=3){let D=m[v+0],R=m[v+1],N=m[v+2];C[E++]=D,C[E++]=R,C[E++]=R,C[E++]=N,C[E++]=N,C[E++]=D}}else{_=g.version;for(let m=0,v=0;m<M;m+=3){let E=m+0,D=m+1,R=m+2;C[v++]=E,C[v++]=D,C[v++]=D,C[v++]=R,C[v++]=R,C[v++]=E}}T.version=_;let x=r.get(f);x&&t.remove(x),r.set(f,T)}function u(f){let y=r.get(f);if(y){let g=f.index;g!==null&&y.version<g.version&&p(f)}else p(f);return r.get(f)}function h(){for(let f in s){let y=s[f].deref();y!==void 0&&l(y)}}return{get:c,update:d,getWireframeAttribute:u,dispose:h}}function jg(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function c(p,u,h){h!==0&&(i.drawElementsInstanced(n,u,r,p*a,h),e.update(u,n,h))}function d(p,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,h);let y=0;for(let g=0;g<h;g++)y+=u[g];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function t_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function e_(i,t,e){let n=new WeakMap,s=new re;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==p){let E=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let h=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;h===!0&&(A=1),f===!0&&(A=2),y===!0&&(A=3);let T=o.attributes.position.count*A,C=1;T>t.maxTextureSize&&(C=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let x=new Float32Array(T*C*4*p),m=new Ur(x,T,C,p);m.type=sn,m.needsUpdate=!0;let v=A*4;for(let D=0;D<p;D++){let R=g[D],N=_[D],P=M[D],B=T*C*4*D;for(let V=0;V<R.count;V++){let X=V*v;h===!0&&(s.fromBufferAttribute(R,V),x[B+X+0]=s.x,x[B+X+1]=s.y,x[B+X+2]=s.z,x[B+X+3]=0),f===!0&&(s.fromBufferAttribute(N,V),x[B+X+4]=s.x,x[B+X+5]=s.y,x[B+X+6]=s.z,x[B+X+7]=0),y===!0&&(s.fromBufferAttribute(P,V),x[B+X+8]=s.x,x[B+X+9]=s.y,x[B+X+10]=s.z,x[B+X+11]=P.itemSize===4?s.w:1)}}u={count:p,texture:m,size:new ht(T,C)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let h=0;for(let y=0;y<c.length;y++)h+=c[y];let f=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function n_(i,t,e,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,p=c.geometry,u=t.get(c,p);if(r.get(u)!==d&&(t.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==d&&(h.update(),r.set(h,d))}return u}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var i_={[Xc]:"LINEAR_TONE_MAPPING",[qc]:"REINHARD_TONE_MAPPING",[Yc]:"CINEON_TONE_MAPPING",[sa]:"ACES_FILMIC_TONE_MAPPING",[Jc]:"AGX_TONE_MAPPING",[$c]:"NEUTRAL_TONE_MAPPING",[Zc]:"CUSTOM_TONE_MAPPING"};function s_(i,t,e,n,s,r){let a=new pn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new Ne;d.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new jt([0,2,0,0,2,0],2));let p=new Ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Vt(d,p),h=new ea(-1,1,1,-1,0,1),f=null,y=null,g=!1,_,M=null,A=[],T=!1,C=performance.now();this.setSize=function(x,m){a.setSize(x,m),o!==null&&o.setSize(x,m),l!==null&&l.setSize(x,m);for(let v=0;v<A.length;v++){let E=A[v];E.setSize&&E.setSize(x,m)}},this.setEffects=function(x){A=x,T=A.length>0&&A[0].isRenderPass===!0;let m=a.width,v=a.height;A.length>0&&o===null&&(o=new pn(m,v,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(m,v,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&A.some(D=>D.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Si(m,v),r===!0&&(c.format=ci,c.type=hs)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let D=0;D<A.length;D++){let R=A[D];R.setSize&&R.setSize(m,v),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(x,m){if(g||x.toneMapping===li&&A.length===0)return!1;if(M=m,m!==null){let v=m.width,E=m.height;(a.width!==v||a.height!==E)&&this.setSize(v,E)}return T===!1&&x.setRenderTarget(a),_=x.toneMapping,x.toneMapping=li,!0},this.hasRenderPass=function(){return T},this.end=function(x){x.toneMapping=_,g=!0;let m=performance.now(),v=(m-C)/1e3;C=m;let E=a,D=o;for(let R=0;R<A.length;R++){let N=A[R];N.enabled!==!1&&(N.render(x,D,E,v),N.needsSwap!==!1&&(E=D,D=D===o?l:o))}if(f!==x.outputColorSpace||y!==x.toneMapping){f=x.outputColorSpace,y=x.toneMapping,p.defines={},ie.getTransfer(f)===de&&(p.defines.SRGB_TRANSFER="");let R=i_[y];R&&(p.defines[R]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=E.texture,x.setRenderTarget(M),x.render(u,h),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),p.dispose()}}var of=new nn,lf=new Si(1,1),cf=new zr(1),hf=new Ur,uf=new So,df=new Br,zd=[],kd=[],Gd=new Float32Array(16),Vd=new Float32Array(9),Hd=new Float32Array(4);function ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zd[s];if(r===void 0&&(r=new Float32Array(s),zd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ul(i,t){let e=kd[t];e===void 0&&(e=new Int32Array(t),kd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function r_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function c_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Hd.set(n),i.uniformMatrix2fv(this.addr,!1,Hd),He(e,n)}}function h_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Vd.set(n),i.uniformMatrix3fv(this.addr,!1,Vd),He(e,n)}}function u_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Gd.set(n),i.uniformMatrix4fv(this.addr,!1,Gd),He(e,n)}}function d_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function g_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function Fl(i){return i.version===0&&(i.compareFunction=oh,i.needsUpdate=!0),i}function v_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fl(lf):r=of,e.setTexture2D(t||r,s)}function M_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uf,s)}function S_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fl(cf):r=df,e.setTextureCube(t||r,s)}function b_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hf,s)}function w_(i){switch(i){case 5126:return r_;case 35664:return a_;case 35665:return o_;case 35666:return l_;case 35674:return c_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return d_;case 35667:case 35671:return f_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return __;case 36295:return x_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return b_}}function T_(i,t){i.uniform1fv(this.addr,t)}function A_(i,t){let e=ur(t,this.size,2);i.uniform2fv(this.addr,e)}function E_(i,t){let e=ur(t,this.size,3);i.uniform3fv(this.addr,e)}function R_(i,t){let e=ur(t,this.size,4);i.uniform4fv(this.addr,e)}function C_(i,t){let e=ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function P_(i,t){let e=ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I_(i,t){let e=ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function L_(i,t){i.uniform1iv(this.addr,t)}function D_(i,t){i.uniform2iv(this.addr,t)}function N_(i,t){i.uniform3iv(this.addr,t)}function U_(i,t){i.uniform4iv(this.addr,t)}function F_(i,t){i.uniform1uiv(this.addr,t)}function O_(i,t){i.uniform2uiv(this.addr,t)}function B_(i,t){i.uniform3uiv(this.addr,t)}function z_(i,t){i.uniform4uiv(this.addr,t)}function k_(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fl(lf):a=of;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function G_(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||uf,r[a])}function V_(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fl(cf):a=df;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function H_(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hf,r[a])}function W_(i){switch(i){case 5126:return T_;case 35664:return A_;case 35665:return E_;case 35666:return R_;case 35674:return C_;case 35675:return P_;case 35676:return I_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return N_;case 35669:case 35673:return U_;case 5125:return F_;case 36294:return O_;case 36295:return B_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return H_}}var xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=w_(e.type)}},yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W_(e.type)}},vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},mh=/(\w+)(\])?(\[|\.)?/g;function Wd(i,t){i.seq.push(t),i.map[t.id]=t}function X_(i,t,e){let n=i.name,s=n.length;for(mh.lastIndex=0;;){let r=mh.exec(n),a=mh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wd(e,c===void 0?new xh(o,i,t):new yh(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new vh(o),Wd(e,p)),e=p}}}var lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);X_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Xd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var q_=37297,Y_=0;function Z_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var qd=new Gt;function J_(i){ie._getMatrix(qd,ie.workingColorSpace,i);let t=`mat3( ${qd.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Dr:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Z_(i.getShaderSource(t),o)}else return r}function $_(i,t){let e=J_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K_={[Xc]:"Linear",[qc]:"Reinhard",[Yc]:"Cineon",[sa]:"ACESFilmic",[Jc]:"AgX",[$c]:"Neutral",[Zc]:"Custom"};function Q_(i,t){let e=K_[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Il=new G;function j_(){ie.getLuminanceCoefficients(Il);let i=Il.x.toFixed(4),t=Il.y.toFixed(4),e=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function ex(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ma(i){return i!==""}function Zd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(i){return i.replace(ix,sx)}function sx(i,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mh(e)}var rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $d(i){return i.replace(rx,ax)}function ax(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ox={[ia]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function lx(i){return ox[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cx={[Vi]:"ENVMAP_MODE_REFRACTION"};function hx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ux={[Ho]:"ENVMAP_BLENDING_MULTIPLY",[ld]:"ENVMAP_BLENDING_MIX",[cd]:"ENVMAP_BLENDING_ADD"};function dx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ux[i.combine]||"ENVMAP_BLENDING_NONE"}function fx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=lx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=hx(e),p=dx(e),u=tx(e),h=ex(r),f=s.createProgram(),y,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(ma).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(ma).join(`
`),g.length>0&&(g+=`
`)):(y=[Kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),g=[Kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?Jt.tonemapping_pars_fragment:"",e.toneMapping!==li?Q_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,$_("linearToOutputTexel",e.outputColorSpace),j_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ma).join(`
`)),a=Mh(a),a=Zd(a,e),a=Jd(a,e),o=Mh(o),o=Zd(o,e),o=Jd(o,e),a=$d(a),o=$d(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=_+y+a,A=_+g+o,T=Xd(s,s.VERTEX_SHADER,M),C=Xd(s,s.FRAGMENT_SHADER,A);s.attachShader(f,T),s.attachShader(f,C),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function x(D){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(f)||"",N=s.getShaderInfoLog(T)||"",P=s.getShaderInfoLog(C)||"",B=R.trim(),V=N.trim(),X=P.trim(),q=!0,w=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,T,C);else{let F=Yd(s,T,"vertex"),k=Yd(s,C,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+B+`
`+F+`
`+k)}else B!==""?Ut("WebGLProgram: Program Info Log:",B):(V===""||X==="")&&(w=!1);w&&(D.diagnostics={runnable:q,programLog:B,vertexShader:{log:V,prefix:y},fragmentShader:{log:X,prefix:g}})}s.deleteShader(T),s.deleteShader(C),m=new lr(s,f),v=nx(s,f)}let m;this.getUniforms=function(){return m===void 0&&x(this),m};let v;this.getAttributes=function(){return v===void 0&&x(this),v};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(f,q_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y_++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=T,this.fragmentShader=C,this}var px=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bh(t),e.set(t,n)),n}},bh=class{constructor(t){this.id=px++,this.code=t,this.usedTimes=0}};function mx(i){return i===Hi||i===ua||i===da}function gx(i,t,e,n,s,r){let a=new Vs,o=new Sh,l=new Set,c=[],d=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(m){return l.add(m),m===0?"uv":`uv${m}`}function f(m,v,E,D,R,N){let P=D.fog,B=R.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?D.environment:null,X=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,q=t.get(m.envMap||V,X),w=u[m.type],F=n.precision;m.precision!==null&&(F=n.getMaxPrecision(m.precision),F!==m.precision&&Ut("WebGLProgram.getParameters:",m.precision,"not supported, using",F,"instead."));let k=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,K=k!==void 0?k.length:0,L=0;B.morphAttributes.position!==void 0&&(L=1),B.morphAttributes.normal!==void 0&&(L=2),B.morphAttributes.color!==void 0&&(L=3);let Y,z,tt,rt;if(w){let Mt=ui[w];Y=Mt.vertexShader,z=Mt.fragmentShader}else{Y=m.vertexShader,z=m.fragmentShader;let Mt=o.getVertexShaderStage(m),Zt=o.getFragmentShaderStage(m);o.update(m,Mt,Zt),tt=Mt.id,rt=Zt.id}let dt=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),Rt=R.isInstancedMesh===!0,Qt=R.isBatchedMesh===!0,Lt=!!m.map,ce=!!m.matcap,fe=!!q,ee=fe&&q.isPMREMTexture===!0,Ze=!!m.aoMap,Re=!!m.lightMap,xn=!!m.bumpMap&&m.wireframe===!1,Se=!!m.normalMap,Ln=!!m.displacementMap,Je=!!m.emissiveMap,un=!!m.metalnessMap,yn=!!m.roughnessMap,vn=m.anisotropy>0,W=m.clearcoat>0,Mn=m.diffuseRoughness>0,be=m.dispersion>0,we=m.retroreflectivity>0,mt=m.iridescence>0,Oe=m.sheen>0,Bt=m.transmission>0,Wt=vn&&!!m.anisotropyMap,I=W&&!!m.clearcoatMap,S=W&&!!m.clearcoatNormalMap,Z=W&&!!m.clearcoatRoughnessMap,at=Mn&&!!m.diffuseRoughnessMap,st=mt&&!!m.iridescenceMap,ft=mt&&!!m.iridescenceThicknessMap,gt=Oe&&!!m.sheenColorMap,et=Oe&&!!m.sheenRoughnessMap,nt=!!m.specularMap,pt=!!m.specularColorMap,Tt=!!m.specularIntensityMap,O=Bt&&!!m.transmissionMap,j=Bt&&!!m.thicknessMap,ot=!!m.gradientMap,ut=!!m.alphaMap,yt=m.alphaTest>0,vt=!!m.alphaHash,zt=!!m.extensions,lt=li;m.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Yt=ee?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,It={shaderID:w,shaderType:m.type,shaderName:m.name,vertexShader:Y,fragmentShader:z,defines:m.defines,customVertexShaderID:tt,customFragmentShaderID:rt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:F,batching:Qt,batchingColor:Qt&&R._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&R.instanceColor!==null,instancingMorph:Rt&&R.morphTexture!==null,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Lt,matcap:ce,envMap:fe,envMapMode:fe&&q.mapping,envMapPMREM:ee,envMapMaxLod:ee?Yt.length-1:null,envMapSize:ee?Yt[0].width:null,aoMap:Ze,lightMap:Re,bumpMap:xn,normalMap:Se,displacementMap:Ln,emissiveMap:Je,normalMapObjectSpace:Se&&m.normalMapType===fd,normalMapTangentSpace:Se&&m.normalMapType===fa,packedNormalMap:Se&&m.normalMapType===fa&&mx(m.normalMap.format),metalnessMap:un,roughnessMap:yn,anisotropy:vn,anisotropyMap:Wt,clearcoat:W,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:Z,diffuseRoughness:Mn,diffuseRoughnessMap:at,dispersion:be,retroreflection:we,iridescence:mt,iridescenceMap:st,iridescenceThicknessMap:ft,sheen:Oe,sheenColorMap:gt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:pt,specularIntensityMap:Tt,transmission:Bt,transmissionMap:O,thicknessMap:j,gradientMap:ot,opaque:m.transparent===!1&&m.blending===ar&&m.alphaToCoverage===!1,alphaMap:ut,alphaTest:yt,alphaHash:vt,combine:m.combine,mapUv:Lt&&h(m.map.channel),aoMapUv:Ze&&h(m.aoMap.channel),lightMapUv:Re&&h(m.lightMap.channel),bumpMapUv:xn&&h(m.bumpMap.channel),normalMapUv:Se&&h(m.normalMap.channel),displacementMapUv:Ln&&h(m.displacementMap.channel),emissiveMapUv:Je&&h(m.emissiveMap.channel),metalnessMapUv:un&&h(m.metalnessMap.channel),roughnessMapUv:yn&&h(m.roughnessMap.channel),anisotropyMapUv:Wt&&h(m.anisotropyMap.channel),clearcoatMapUv:I&&h(m.clearcoatMap.channel),clearcoatNormalMapUv:S&&h(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&h(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&h(m.diffuseRoughnessMap.channel),iridescenceMapUv:st&&h(m.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&h(m.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&h(m.sheenColorMap.channel),sheenRoughnessMapUv:et&&h(m.sheenRoughnessMap.channel),specularMapUv:nt&&h(m.specularMap.channel),specularColorMapUv:pt&&h(m.specularColorMap.channel),specularIntensityMapUv:Tt&&h(m.specularIntensityMap.channel),transmissionMapUv:O&&h(m.transmissionMap.channel),thicknessMapUv:j&&h(m.thicknessMap.channel),alphaMapUv:ut&&h(m.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Se||vn),vertexNormals:!!B.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!B.attributes.uv&&(Lt||ut),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||B.attributes.normal===void 0&&Se===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:it,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:L,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Lt&&m.map.isVideoTexture===!0&&ie.getTransfer(m.map.colorSpace)===de,decodeVideoTextureEmissive:Je&&m.emissiveMap.isVideoTexture===!0&&ie.getTransfer(m.emissiveMap.colorSpace)===de,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ue,flipSided:m.side===Ge,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:zt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&m.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function y(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let E in m.defines)v.push(E),v.push(m.defines[E]);return m.isRawShaderMaterial===!1&&(g(v,m),_(v,m)),v.push(m.customProgramCacheKey),v.join()}function g(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function _(m,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function M(m){let v=u[m.type],E;if(v){let D=ui[v];E=Ld.clone(D.uniforms)}else E=m.uniforms;return E}function A(m,v){let E=d.get(v);return E!==void 0?++E.usedTimes:(E=new fx(i,v,m,s),c.push(E),d.set(v,E)),E}function T(m){if(--m.usedTimes===0){let v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),d.delete(m.cacheKey),m.destroy()}}function C(m){o.remove(m)}function x(){o.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:M,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:x}}function _x(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function xx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Qd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let h=0;return u.isInstancedMesh&&(h+=2),u.isSkinnedMesh&&(h+=1),h}function o(u,h,f,y,g,_){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:h,material:f,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:_},i[t]=M):(M.id=u.id,M.object=u,M.geometry=h,M.material=f,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=g,M.group=_),t++,M}function l(u,h,f,y,g,_,M){M.reversedDepth===!0&&(g=-g);let A=o(u,h,f,y,g,_);f.transmission>0?n.push(A):f.transparent===!0?s.push(A):e.push(A)}function c(u,h,f,y,g,_){let M=o(u,h,f,y,g,_);f.transmission>0?n.unshift(M):f.transparent===!0?s.unshift(M):e.unshift(M)}function d(u,h){e.length>1&&e.sort(u||xx),n.length>1&&n.sort(h||Qd),s.length>1&&s.sort(h||Qd)}function p(){for(let u=t,h=i.length;u<h;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:d}}function yx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new jd,i.set(n,[a])):s>=r.length?(a=new jd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Dt};break;case"SpotLight":e={position:new G,direction:new G,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Mx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Sx=0;function bx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wx(i){let t=new vx,e=Mx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new qt,a=new qt;function o(c){let d=0,p=0,u=0,h=0,f=0,y=0,g=0,_=0,M=0,A=0,T=0,C=0,x=0,m=0,v=0,E=0;c.sort(bx);for(let R=0,N=c.length;R<N;R++){let P=c[R],B=P.color,V=P.intensity,X=P.distance,q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Hi?q=P.shadow.map.texture:q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=B.r*V,p+=B.g*V,u+=B.b*V;else if(P.isSunLight){let w=t.get(P);if(w.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let F=P.shadow,k=e.get(P);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[f]=k,n.sunShadowMap[f]=q;let K=F.getViewportCount();for(let L=0;L<K;L++)n.sunShadowMatrix[y+L]=F.getMatrix(L),n.sunShadowCascade[y+L]=F._cascadeData[L];y+=K,f++}n.sun[h]=w,h++}else if(P.isDirectionalLight){let w=t.get(P);if(w.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let F=P.shadow,k=e.get(P);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,n.directionalShadow[g]=k,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=P.shadow.matrix,C++}n.directional[g]=w,g++}else if(P.isSpotLight){let w=t.get(P);w.position.setFromMatrixPosition(P.matrixWorld),w.color.copy(B).multiplyScalar(V),w.distance=X,w.coneCos=Math.cos(P.angle),w.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),w.decay=P.decay,n.spot[M]=w;let F=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,F.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[M]=F.matrix,P.castShadow){let k=e.get(P);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,n.spotShadow[M]=k,n.spotShadowMap[M]=q,m++}M++}else if(P.isRectAreaLight){let w=t.get(P);w.color.copy(B).multiplyScalar(V),w.halfWidth.set(P.width*.5,0,0),w.halfHeight.set(0,P.height*.5,0),n.rectArea[A]=w,A++}else if(P.isPointLight){let w=t.get(P);if(w.color.copy(P.color).multiplyScalar(P.intensity),w.distance=P.distance,w.decay=P.decay,P.castShadow){let F=P.shadow,k=e.get(P);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,k.shadowCameraNear=F.camera.near,k.shadowCameraFar=F.camera.far,n.pointShadow[_]=k,n.pointShadowMap[_]=q,n.pointShadowMatrix[_]=P.shadow.matrix,x++}n.point[_]=w,_++}else if(P.isHemisphereLight){let w=t.get(P);w.skyColor.copy(P.color).multiplyScalar(V),w.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[T]=w,T++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=u;let D=n.hash;(D.sunLength!==h||D.directionalLength!==g||D.pointLength!==_||D.spotLength!==M||D.rectAreaLength!==A||D.hemiLength!==T||D.numSunShadows!==f||D.numDirectionalShadows!==C||D.numPointShadows!==x||D.numSpotShadows!==m||D.numSpotMaps!==v)&&(n.sun.length=h,n.directional.length=g,n.spot.length=M,n.rectArea.length=A,n.point.length=_,n.hemi.length=T,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+v-E,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=E,D.sunLength=h,D.directionalLength=g,D.pointLength=_,D.spotLength=M,D.rectAreaLength=A,D.hemiLength=T,D.numSunShadows=f,D.numDirectionalShadows=C,D.numPointShadows=x,D.numSpotShadows=m,D.numSpotMaps=v,n.version=Sx++)}function l(c,d){let p=0,u=0,h=0,f=0,y=0,g=0,_=d.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let T=c[M];if(T.isSunLight){let C=n.sun[p];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(_),p++}else if(T.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),u++}else if(T.isSpotLight){let C=n.spot[f];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(_),C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),f++}else if(T.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(_),a.identity(),r.copy(T.matrixWorld),r.premultiply(_),a.extractRotation(r),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let C=n.point[h];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(_),h++}else if(T.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:n}}function tf(i){let t=new wx(i),e=[],n=[],s=[];function r(p){d.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(e,p)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Tx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new tf(i),t.set(s,[o])):r>=a.length?(o=new tf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ex=`uniform sampler2D shadow_pass;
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
}`,Rx=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Cx=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],ef=new qt,pa=new G,gh=new G;function Px(i,t,e){let n=new Fi,s=new ht,r=new ht,a=new re,o=new Co,l=new Po,c={},d=e.maxTextureSize,p={[Gi]:Ge,[Ge]:Gi,[Ue]:Ue},u=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Ax,fragmentShader:Ex}),h=u.clone();h.defines.HORIZONTAL_PASS=1;let f=new Ne;f.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Vt(f,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ia;let _=this.type;this.render=function(x,m,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;this.type===Vo&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ia);let E=i.getRenderTarget(),D=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(as),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=_!==this.type;P&&m.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=x.length;B<V;B++){let X=x[B],q=X.shadow;if(q===void 0){Ut("WebGLShadowMap:",X,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let w=q.getFrameExtents();s.multiply(w),r.copy(q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/w.x),s.x=r.x*w.x,q.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/w.y),s.y=r.y*w.y,q.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=F,q.map===null||P===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===rr){if(X.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new pn(s.x,s.y,{format:Hi,type:Hn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),q.map.texture.name=X.name+".shadowMap",q.map.depthTexture=new Si(s.x,s.y,sn),q.map.depthTexture.name=X.name+".shadowMapDepth",q.map.depthTexture.format=Qn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ee,q.map.depthTexture.magFilter=Ee}else X.isPointLight?(q.map=new ga(s.x),q.map.depthTexture=new zr(s.x,Vn)):(q.map=new pn(s.x,s.y),q.map.depthTexture=new Si(s.x,s.y,Vn)),q.map.depthTexture.name=X.name+".shadowMap",q.map.depthTexture.format=Qn,this.type===ia?(q.map.depthTexture.compareFunction=F?ah:rh,q.map.depthTexture.minFilter=ln,q.map.depthTexture.magFilter=ln):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ee,q.map.depthTexture.magFilter=Ee);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let k=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();X.isPointLight!==!0&&q.updateMatrices(X,v);let K=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:v.layers;for(let L=0;L<k;L++){let Y=q.getCamera(L);if(X.isPointLight){let z=q.camera,tt=q.matrix,rt=X.distance||z.far;rt!==z.far&&(z.far=rt,z.updateProjectionMatrix()),pa.setFromMatrixPosition(X.matrixWorld),z.position.copy(pa),gh.copy(z.position),gh.add(Rx[L]),z.up.copy(Cx[L]),z.lookAt(gh),z.updateMatrixWorld(),tt.makeTranslation(-pa.x,-pa.y,-pa.z),ef.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),q._frustum.setFromProjectionMatrix(ef,z.coordinateSystem,z.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,L),i.clear();else{L===0&&(i.setRenderTarget(q.map),i.clear());let z=q.getViewport(L);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),N.viewport(a)}n=q.getFrustum(L),T(m,v,Y,X,K,this.type)}q.isPointLightShadow!==!0&&this.type===rr&&M(q,v),q.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(E,D,R)};function M(x,m){let v=t.update(y);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,h.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),x.mapPass===null?x.mapPass=new pn(s.x,s.y,{format:Hi,type:Hn}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),u.uniforms.shadow_pass.value=x.map.depthTexture,u.uniforms.resolution.value.set(x.map.width,x.map.height),u.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(m,null,v,u,y,null),h.uniforms.shadow_pass.value=x.mapPass.texture,h.uniforms.resolution.value.set(x.map.width,x.map.height),h.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(m,null,v,h,y,null)}function A(x,m,v,E){let D=null,R=v.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(R!==void 0)D=R;else if(D=v.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let N=D.uuid,P=m.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let V=B[P];V===void 0&&(V=D.clone(),B[P]=V,m.addEventListener("dispose",C)),D=V}if(D.visible=m.visible,D.wireframe=m.wireframe,E===rr?D.side=m.shadowSide!==null?m.shadowSide:m.side:D.side=m.shadowSide!==null?m.shadowSide:p[m.side],D.alphaMap=m.alphaMap,D.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,D.map=m.map,D.clipShadows=m.clipShadows,D.clippingPlanes=m.clippingPlanes,D.clipIntersection=m.clipIntersection,D.displacementMap=m.displacementMap,D.displacementScale=m.displacementScale,D.displacementBias=m.displacementBias,D.wireframeLinewidth=m.wireframeLinewidth,D.linewidth=m.linewidth,v.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let N=i.properties.get(D);N.light=v}return D}function T(x,m,v,E,D,R){if(x.visible===!1)return;if(x.layers.test(D)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&R===rr)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,x.matrixWorld);let B=t.update(x),V=x.material;if(Array.isArray(V)){let X=B.groups;for(let q=0,w=X.length;q<w;q++){let F=X[q],k=V[F.materialIndex];if(k&&k.visible){let K=A(x,k,E,R);x.onBeforeShadow(i,x,m,v,B,K,F),i.renderBufferDirect(v,null,B,K,x,F),x.onAfterShadow(i,x,m,v,B,K,F)}}}else if(V.visible){let X=A(x,V,E,R);x.onBeforeShadow(i,x,m,v,B,X,null),i.renderBufferDirect(v,null,B,X,x,null),x.onAfterShadow(i,x,m,v,B,X,null)}}let P=x.children;for(let B=0,V=P.length;B<V;B++)T(P[B],m,v,E,D,R)}function C(x){x.target.removeEventListener("dispose",C);for(let v in c){let E=c[v],D=x.target.uuid;D in E&&(E[D].dispose(),delete E[D])}}}function Ix(i,t){function e(){let O=!1,j=new re,ot=null,ut=new re(0,0,0,0);return{setMask:function(yt){ot!==yt&&!O&&(i.colorMask(yt,yt,yt,yt),ot=yt)},setLocked:function(yt){O=yt},setClear:function(yt,vt,zt,lt,Yt){Yt===!0&&(yt*=lt,vt*=lt,zt*=lt),j.set(yt,vt,zt,lt),ut.equals(j)===!1&&(i.clearColor(yt,vt,zt,lt),ut.copy(j))},reset:function(){O=!1,ot=null,ut.set(-1,0,0,0)}}}function n(){let O=!1,j=!1,ot=null,ut=null,yt=null;return{setReversed:function(vt){if(j!==vt){let zt=t.get("EXT_clip_control");vt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),j=vt;let lt=yt;yt=null,this.setClear(lt)}},getReversed:function(){return j},setTest:function(vt){vt?it(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(vt){ot!==vt&&!O&&(i.depthMask(vt),ot=vt)},setFunc:function(vt){if(j&&(vt=bd[vt]),ut!==vt){switch(vt){case co:i.depthFunc(i.NEVER);break;case ho:i.depthFunc(i.ALWAYS);break;case uo:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case fo:i.depthFunc(i.EQUAL);break;case po:i.depthFunc(i.GEQUAL);break;case mo:i.depthFunc(i.GREATER);break;case go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=vt}},setLocked:function(vt){O=vt},setClear:function(vt){yt!==vt&&(yt=vt,j&&(vt=1-vt),i.clearDepth(vt))},reset:function(){O=!1,ot=null,ut=null,yt=null,j=!1}}}function s(){let O=!1,j=null,ot=null,ut=null,yt=null,vt=null,zt=null,lt=null,Yt=null;return{setTest:function(It){O||(It?it(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(It){j!==It&&!O&&(i.stencilMask(It),j=It)},setFunc:function(It,Mt,Zt){(ot!==It||ut!==Mt||yt!==Zt)&&(i.stencilFunc(It,Mt,Zt),ot=It,ut=Mt,yt=Zt)},setOp:function(It,Mt,Zt){(vt!==It||zt!==Mt||lt!==Zt)&&(i.stencilOp(It,Mt,Zt),vt=It,zt=Mt,lt=Zt)},setLocked:function(It){O=It},setClear:function(It){Yt!==It&&(i.clearStencil(It),Yt=It)},reset:function(){O=!1,j=null,ot=null,ut=null,yt=null,vt=null,zt=null,lt=null,Yt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,d={},p={},u={},h=new WeakMap,f=[],y=null,g=!1,_=null,M=null,A=null,T=null,C=null,x=null,m=null,v=new Dt(0,0,0),E=0,D=!1,R=null,N=null,P=null,B=null,V=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,w=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(w=parseFloat(/^WebGL (\d)/.exec(F)[1]),q=w>=1):F.indexOf("OpenGL ES")!==-1&&(w=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),q=w>=2);let k=null,K={},L=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),z=new re().fromArray(L),tt=new re().fromArray(Y);function rt(O,j,ot,ut){let yt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(O,vt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<ot;zt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(j+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return vt}let dt={};dt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(Os),Se(!1),Ln(kc),it(i.CULL_FACE),Re(as);function it(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function Rt(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function Qt(O,j){return O===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[O]===j?!1:(i.bindFramebuffer(O,j),u[O]=j,!0)}function Lt(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),u[O]||null}function ce(O,j){let ot=f,ut=!1;if(O){ot=h.get(j),ot===void 0&&(ot=[],h.set(j,ot));let yt=O.textures;if(ot.length!==yt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,zt=yt.length;vt<zt;vt++)ot[vt]=i.COLOR_ATTACHMENT0+vt;ot.length=yt.length,ut=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,ut=!0);ut&&i.drawBuffers(ot)}function fe(O){return y!==O?(i.useProgram(O),y=O,!0):!1}let ee={[ls]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};ee[Yu]=i.MIN,ee[Zu]=i.MAX;let Ze={[Ju]:i.ZERO,[$u]:i.ONE,[Ku]:i.SRC_COLOR,[Hc]:i.SRC_ALPHA,[id]:i.SRC_ALPHA_SATURATE,[ed]:i.DST_COLOR,[ju]:i.DST_ALPHA,[Qu]:i.ONE_MINUS_SRC_COLOR,[Wc]:i.ONE_MINUS_SRC_ALPHA,[nd]:i.ONE_MINUS_DST_COLOR,[td]:i.ONE_MINUS_DST_ALPHA,[sd]:i.CONSTANT_COLOR,[rd]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(O,j,ot,ut,yt,vt,zt,lt,Yt,It){if(O===as){g===!0&&(Rt(i.BLEND),g=!1);return}if(g===!1&&(it(i.BLEND),g=!0),O!==Wu){if(O!==_||It!==D){if((M!==ls||C!==ls)&&(i.blendEquation(i.FUNC_ADD),M=ls,C=ls),It)switch(O){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case os:i.blendFunc(i.ONE,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",O);break}else switch(O){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gc:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vc:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",O);break}A=null,T=null,x=null,m=null,v.set(0,0,0),E=0,_=O,D=It}return}yt=yt||j,vt=vt||ot,zt=zt||ut,(j!==M||yt!==C)&&(i.blendEquationSeparate(ee[j],ee[yt]),M=j,C=yt),(ot!==A||ut!==T||vt!==x||zt!==m)&&(i.blendFuncSeparate(Ze[ot],Ze[ut],Ze[vt],Ze[zt]),A=ot,T=ut,x=vt,m=zt),(lt.equals(v)===!1||Yt!==E)&&(i.blendColor(lt.r,lt.g,lt.b,Yt),v.copy(lt),E=Yt),_=O,D=!1}function xn(O,j){O.side===Ue?Rt(i.CULL_FACE):it(i.CULL_FACE);let ot=O.side===Ge;j&&(ot=!ot),Se(ot),O.blending===ar&&O.transparent===!1?Re(as):Re(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let ut=O.stencilWrite;o.setTest(ut),ut&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),un(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(O){R!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),R=O)}function Ln(O){O!==Vu?(it(i.CULL_FACE),O!==N&&(O===kc?i.cullFace(i.BACK):O===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),N=O}function Je(O){O!==P&&(q&&i.lineWidth(O),P=O)}function un(O,j,ot){O?(it(i.POLYGON_OFFSET_FILL),(B!==j||V!==ot)&&(B=j,V=ot,a.getReversed()&&(j=-j,ot=-ot),i.polygonOffset(j,ot))):Rt(i.POLYGON_OFFSET_FILL)}function yn(O){O?it(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function vn(O){O===void 0&&(O=i.TEXTURE0+X-1),k!==O&&(i.activeTexture(O),k=O)}function W(O,j,ot){ot===void 0&&(k===null?ot=i.TEXTURE0+X-1:ot=k);let ut=K[ot];ut===void 0&&(ut={type:void 0,texture:void 0},K[ot]=ut),(ut.type!==O||ut.texture!==j)&&(k!==ot&&(i.activeTexture(ot),k=ot),i.bindTexture(O,j||dt[O]),ut.type=O,ut.texture=j)}function Mn(){let O=K[k];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(O){Ot("WebGLState:",O)}}function we(){try{i.compressedTexImage3D(...arguments)}catch(O){Ot("WebGLState:",O)}}function mt(){try{i.texSubImage2D(...arguments)}catch(O){Ot("WebGLState:",O)}}function Oe(){try{i.texSubImage3D(...arguments)}catch(O){Ot("WebGLState:",O)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Ot("WebGLState:",O)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Ot("WebGLState:",O)}}function I(){try{i.texStorage2D(...arguments)}catch(O){Ot("WebGLState:",O)}}function S(){try{i.texStorage3D(...arguments)}catch(O){Ot("WebGLState:",O)}}function Z(){try{i.texImage2D(...arguments)}catch(O){Ot("WebGLState:",O)}}function at(){try{i.texImage3D(...arguments)}catch(O){Ot("WebGLState:",O)}}function st(O){return p[O]!==void 0?p[O]:i.getParameter(O)}function ft(O,j){p[O]!==j&&(i.pixelStorei(O,j),p[O]=j)}function gt(O){z.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),z.copy(O))}function et(O){tt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),tt.copy(O))}function nt(O,j){let ot=c.get(j);ot===void 0&&(ot=new WeakMap,c.set(j,ot));let ut=ot.get(O);ut===void 0&&(ut=i.getUniformBlockIndex(j,O.name),i.uniformBlockBinding(j,ut,ut),ot.set(O,ut))}function pt(O,j,ot){let yt=c.get(j).get(O);l[yt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,ot),l[yt]=ot)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},p={},k=null,K={},u={},l={},h=new WeakMap,f=[],y=null,g=!1,_=null,M=null,A=null,T=null,C=null,x=null,m=null,v=new Dt(0,0,0),E=0,D=!1,R=null,N=null,P=null,B=null,V=null,z.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:Rt,bindFramebuffer:Qt,getBoundFramebuffer:Lt,drawBuffers:ce,useProgram:fe,setBlending:Re,setMaterial:xn,setFlipSided:Se,setCullFace:Ln,setLineWidth:Je,setPolygonOffset:un,setScissorTest:yn,activeTexture:vn,bindTexture:W,unbindTexture:Mn,compressedTexImage2D:be,compressedTexImage3D:we,texImage2D:Z,texImage3D:at,pixelStorei:ft,getParameter:st,updateUBOMapping:nt,uniformBlockBinding:pt,texStorage2D:I,texStorage3D:S,texSubImage2D:mt,texSubImage3D:Oe,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Wt,scissor:gt,viewport:et,reset:Tt}}function Lx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,d=new WeakMap,p=new Set,u,h=new WeakMap,f=new Set,y=new FinalizationRegistry(I=>f.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,S){return g?new OffscreenCanvas(I,S):zs("canvas")}function M(I,S,Z){let at=1,st=Wt(I);if((st.width>Z||st.height>Z)&&(at=Z/Math.max(st.width,st.height)),at<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ft=Math.floor(at*st.width),gt=Math.floor(at*st.height);u===void 0&&(u=_(ft,gt));let et=S?_(ft,gt):u;return et.width=ft,et.height=gt,et.getContext("2d").drawImage(I,0,0,ft,gt),Ut("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+ft+"x"+gt+")."),et}else return"data"in I&&Ut("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),I;return I}function A(I){return I.type===sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function T(I){i.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(I,S,Z,at,st,ft=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let gt;at&&(gt=t.get("EXT_texture_norm16"),gt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=S;if(S===i.RED&&(Z===i.FLOAT&&(et=i.R32F),Z===i.HALF_FLOAT&&(et=i.R16F),Z===i.UNSIGNED_BYTE&&(et=i.R8),Z===i.UNSIGNED_SHORT&&gt&&(et=gt.R16_EXT),Z===i.SHORT&&gt&&(et=gt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.R8UI),Z===i.UNSIGNED_SHORT&&(et=i.R16UI),Z===i.UNSIGNED_INT&&(et=i.R32UI),Z===i.BYTE&&(et=i.R8I),Z===i.SHORT&&(et=i.R16I),Z===i.INT&&(et=i.R32I)),S===i.RG&&(Z===i.FLOAT&&(et=i.RG32F),Z===i.HALF_FLOAT&&(et=i.RG16F),Z===i.UNSIGNED_BYTE&&(et=i.RG8),Z===i.UNSIGNED_SHORT&&gt&&(et=gt.RG16_EXT),Z===i.SHORT&&gt&&(et=gt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.RG8UI),Z===i.UNSIGNED_SHORT&&(et=i.RG16UI),Z===i.UNSIGNED_INT&&(et=i.RG32UI),Z===i.BYTE&&(et=i.RG8I),Z===i.SHORT&&(et=i.RG16I),Z===i.INT&&(et=i.RG32I)),S===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(et=i.RGB16UI),Z===i.UNSIGNED_INT&&(et=i.RGB32UI),Z===i.BYTE&&(et=i.RGB8I),Z===i.SHORT&&(et=i.RGB16I),Z===i.INT&&(et=i.RGB32I)),S===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),Z===i.UNSIGNED_INT&&(et=i.RGBA32UI),Z===i.BYTE&&(et=i.RGBA8I),Z===i.SHORT&&(et=i.RGBA16I),Z===i.INT&&(et=i.RGBA32I)),S===i.RGB&&(Z===i.UNSIGNED_SHORT&&gt&&(et=gt.RGB16_EXT),Z===i.SHORT&&gt&&(et=gt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),S===i.RGBA){let nt=ft?Dr:ie.getTransfer(st);Z===i.FLOAT&&(et=i.RGBA32F),Z===i.HALF_FLOAT&&(et=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(et=nt===de?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&gt&&(et=gt.RGBA16_EXT),Z===i.SHORT&&gt&&(et=gt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function m(I,S){let Z;return I?S===null||S===Vn||S===hs?Z=i.DEPTH24_STENCIL8:S===sn?Z=i.DEPTH32F_STENCIL8:S===or&&(Z=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Vn||S===hs?Z=i.DEPTH_COMPONENT24:S===sn?Z=i.DEPTH_COMPONENT32F:S===or&&(Z=i.DEPTH_COMPONENT16),Z}function v(I,S){return A(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ee&&I.minFilter!==ln?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function E(I){let S=new WeakRef(I);n.get(I).__ref=S,f.add(S),y.register(I,S,S)}function D(I){let S=n.get(I).__ref;S!==void 0&&(f.delete(S),y.unregister(S))}function R(I){P(I.target)}function N(I){B(I.target)}function P(I){I.removeEventListener("dispose",R),D(I),X(I),I.isVideoTexture&&d.delete(I),I.isHTMLTexture&&p.delete(I)}function B(I){I.removeEventListener("dispose",N),D(I),w(I)}function V(){for(let I of f){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?B(S):P(S))}f.clear(),p.clear()}function X(I){let S=n.get(I);if(S.__webglInit===void 0)return;let Z=I.source,at=h.get(Z);if(at){let st=at[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&q(I),Object.keys(at).length===0&&h.delete(Z)}n.remove(I)}function q(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let Z=I.source,at=h.get(Z);delete at[S.__cacheKey],a.memory.textures--}function w(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Z=I.depthTexture;if(Z&&Z.renderTarget===I&&P(Z),I.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let ft=0;ft<S.__webglFramebuffer[st].length;ft++)i.deleteFramebuffer(S.__webglFramebuffer[st][ft]);else i.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)i.deleteFramebuffer(S.__webglFramebuffer[st]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let at=I.textures;for(let st=0,ft=at.length;st<ft;st++){let gt=n.get(at[st]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(at[st])}n.remove(I)}let F=0;function k(){F=0}function K(){return F}function L(I){F=I}function Y(){let I=F;return I>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,I}function z(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function tt(I,S){let Z=n.get(I);if(I.isVideoTexture&&Oe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){let at=I.image;if(at===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(Z,I,S);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+S)}function rt(I,S){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){Re(Z,I,S);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+S)}function dt(I,S){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){Re(Z,I,S);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+S)}function it(I,S){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){xn(Z,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+S)}let Rt={[Kn]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[_o]:i.MIRRORED_REPEAT},Qt={[Ee]:i.NEAREST,[Wo]:i.NEAREST_MIPMAP_NEAREST,[Qc]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[ud]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},Lt={[md]:i.NEVER,[oh]:i.ALWAYS,[gd]:i.LESS,[rh]:i.LEQUAL,[_d]:i.EQUAL,[ah]:i.GEQUAL,[xd]:i.GREATER,[yd]:i.NOTEQUAL};function ce(I,S){let Z=S.magFilter,at=S.minFilter;if(S.type===sn&&S.format!==Qn&&S.format!==ci&&t.has("OES_texture_float_linear")===!1&&((Z!==Ee||at!==Ee&&at!==Wo)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Ee,at=at!==Ee&&at!==ln&&S.mipmaps.length>0?Wo:Ee),i.texParameteri(I,i.TEXTURE_WRAP_S,Rt[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Rt[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Rt[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Qt[Z]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Qt[at]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Lt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ee||S.minFilter!==Qc&&S.minFilter!==cs||S.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function fe(I,S){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",R),E(S));let at=S.source,st=h.get(at);st===void 0&&(st={},h.set(at,st));let ft=z(S);if(ft!==I.__cacheKey){st[ft]===void 0&&(st[ft]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),st[ft].usedTimes++;let gt=st[I.__cacheKey];gt!==void 0&&(st[I.__cacheKey].usedTimes--,gt.usedTimes===0&&q(S)),I.__cacheKey=ft,I.__webglTexture=st[ft].texture}return Z}function ee(I,S,Z){return Math.floor(Math.floor(I/Z)/S)}function Ze(I,S,Z,at){let ft=I.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Z,at,S.data);else{ft.sort((Tt,O)=>Tt.start-O.start);let gt=0;for(let Tt=1;Tt<ft.length;Tt++){let O=ft[gt],j=ft[Tt],ot=O.start+O.count,ut=ee(j.start,S.width,4),yt=ee(O.start,S.width,4);j.start<=ot+1&&ut===yt&&ee(j.start+j.count-1,S.width,4)===ut?O.count=Math.max(O.count,j.start+j.count-O.start):(++gt,ft[gt]=j)}ft.length=gt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Tt=0,O=ft.length;Tt<O;Tt++){let j=ft[Tt],ot=Math.floor(j.start/4),ut=Math.ceil(j.count/4),yt=ot%S.width,vt=Math.floor(ot/S.width),zt=ut,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,yt,vt,zt,lt,Z,at,S.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function Re(I,S,Z){let at=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(at=i.TEXTURE_3D);let st=fe(I,S),ft=S.source;e.bindTexture(at,I.__webglTexture,i.TEXTURE0+Z);let gt=n.get(ft);if(ft.version!==gt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let lt=ie.getPrimaries(ie.workingColorSpace),Yt=S.colorSpace===Ai?null:ie.getPrimaries(S.colorSpace),It=S.colorSpace===Ai||lt===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let nt=M(S.image,!1,s.maxTextureSize);nt=Bt(S,nt);let pt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),O=x(S.internalFormat,pt,Tt,S.normalized,S.colorSpace,S.isVideoTexture);ce(at,S);let j,ot=S.mipmaps,ut=S.isVideoTexture!==!0,yt=gt.__version===void 0||st===!0,vt=ft.dataReady,zt=v(S,nt);if(S.isDepthTexture)O=m(S.format===ci,S.type),yt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,O,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,O,nt.width,nt.height,0,pt,Tt,null));else if(S.isDataTexture)if(ot.length>0){ut&&yt&&e.texStorage2D(i.TEXTURE_2D,zt,O,ot[0].width,ot[0].height);for(let lt=0,Yt=ot.length;lt<Yt;lt++)j=ot[lt],ut?vt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,j.width,j.height,pt,Tt,j.data):e.texImage2D(i.TEXTURE_2D,lt,O,j.width,j.height,0,pt,Tt,j.data);S.generateMipmaps=!1}else ut?(yt&&e.texStorage2D(i.TEXTURE_2D,zt,O,nt.width,nt.height),vt&&Ze(S,nt,pt,Tt)):e.texImage2D(i.TEXTURE_2D,0,O,nt.width,nt.height,0,pt,Tt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ut&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,O,ot[0].width,ot[0].height,nt.depth);for(let lt=0,Yt=ot.length;lt<Yt;lt++)if(j=ot[lt],S.format!==Tn)if(pt!==null)if(ut){if(vt)if(S.layerUpdates.size>0){let It=ph(j.width,j.height,S.format,S.type);for(let Mt of S.layerUpdates){let Zt=j.data.subarray(Mt*It/j.data.BYTES_PER_ELEMENT,(Mt+1)*It/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Mt,j.width,j.height,1,pt,Zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,nt.depth,pt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,O,j.width,j.height,nt.depth,0,j.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,nt.depth,pt,Tt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,O,j.width,j.height,nt.depth,0,pt,Tt,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ut&&yt&&e.texStorage2D(i.TEXTURE_2D,zt,O,ot[0].width,ot[0].height);for(let lt=0,Yt=ot.length;lt<Yt;lt++)j=ot[lt],S.format!==Tn?pt!==null?ut?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,j.width,j.height,pt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,O,j.width,j.height,0,j.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?vt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,j.width,j.height,pt,Tt,j.data):e.texImage2D(i.TEXTURE_2D,lt,O,j.width,j.height,0,pt,Tt,j.data)}else if(S.isDataArrayTexture)if(ut){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,O,nt.width,nt.height,nt.depth),vt)if(S.layerUpdates.size>0){let lt=ph(nt.width,nt.height,S.format,S.type);for(let Yt of S.layerUpdates){let It=nt.data.subarray(Yt*lt/nt.data.BYTES_PER_ELEMENT,(Yt+1)*lt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,nt.width,nt.height,1,pt,Tt,It)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,Tt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,nt.width,nt.height,nt.depth,0,pt,Tt,nt.data);else if(S.isData3DTexture)ut?(yt&&e.texStorage3D(i.TEXTURE_3D,zt,O,nt.width,nt.height,nt.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,Tt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,O,nt.width,nt.height,nt.depth,0,pt,Tt,nt.data);else if(S.isFramebufferTexture){if(yt)if(ut)e.texStorage2D(i.TEXTURE_2D,zt,O,nt.width,nt.height);else{let lt=nt.width,Yt=nt.height;for(let It=0;It<zt;It++)e.texImage2D(i.TEXTURE_2D,It,O,lt,Yt,0,pt,Tt,null),lt>>=1,Yt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==lt){lt.appendChild(nt),p.add(S),lt.onpaint=Zt=>{let Pe=Zt.changedElements;for(let Dn of p)Pe.includes(Dn.image)&&(Dn.needsUpdate=!0)},lt.requestPaint();return}let Yt;try{Yt=lt.getElementImageDefaultSize(nt)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;lt.requestPaint();return}let It=Math.ceil(Yt.width),Mt=Math.ceil(Yt.height);if(It===0||Mt===0)return;(yt||I.__width!==It||I.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,It,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=It,I.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:It,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ut&&yt){let lt=Wt(ot[0]);e.texStorage2D(i.TEXTURE_2D,zt,O,lt.width,lt.height)}for(let lt=0,Yt=ot.length;lt<Yt;lt++)j=ot[lt],ut?vt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,pt,Tt,j):e.texImage2D(i.TEXTURE_2D,lt,O,pt,Tt,j);S.generateMipmaps=!1}else if(ut){if(yt){let lt=Wt(nt);e.texStorage2D(i.TEXTURE_2D,zt,O,lt.width,lt.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Tt,nt)}else e.texImage2D(i.TEXTURE_2D,0,O,pt,Tt,nt);A(S)&&S.mipmapsAutoUpdate===!0&&T(at),gt.__version=ft.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function xn(I,S,Z){if(S.image.length!==6)return;let at=fe(I,S),st=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Z);let ft=n.get(st);if(st.version!==ft.__version||at===!0){e.activeTexture(i.TEXTURE0+Z);let gt=ie.getPrimaries(ie.workingColorSpace),et=S.colorSpace===Ai?null:ie.getPrimaries(S.colorSpace),nt=S.colorSpace===Ai||gt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let pt=S.isCompressedTexture||S.image[0].isCompressedTexture,Tt=S.image[0]&&S.image[0].isDataTexture,O=[];for(let Mt=0;Mt<6;Mt++)!pt&&!Tt?O[Mt]=M(S.image[Mt],!0,s.maxCubemapSize):O[Mt]=Tt?S.image[Mt].image:S.image[Mt],O[Mt]=Bt(S,O[Mt]);let j=O[0],ot=r.convert(S.format,S.colorSpace),ut=r.convert(S.type),yt=x(S.internalFormat,ot,ut,S.normalized,S.colorSpace),vt=S.isVideoTexture!==!0,zt=ft.__version===void 0||at===!0,lt=st.dataReady,Yt=v(S,j);ce(i.TEXTURE_CUBE_MAP,S);let It;if(S.isDepthTexture){if(yt=m(S.format===ci,S.type),zt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,j.width,j.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,j.width,j.height,0,ot,ut,null)}else if(pt){vt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,yt,j.width,j.height);for(let Mt=0;Mt<6;Mt++){It=O[Mt].mipmaps;for(let Zt=0;Zt<It.length;Zt++){let Pe=It[Zt];S.format!==Tn?ot!==null?vt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Zt,0,0,Pe.width,Pe.height,ot,Pe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Zt,yt,Pe.width,Pe.height,0,Pe.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Zt,0,0,Pe.width,Pe.height,ot,ut,Pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Zt,yt,Pe.width,Pe.height,0,ot,ut,Pe.data)}}}else{if(It=S.mipmaps,vt&&zt){It.length>0&&Yt++;let Mt=Wt(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,yt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Tt){vt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,O[Mt].width,O[Mt].height,ot,ut,O[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,O[Mt].width,O[Mt].height,0,ot,ut,O[Mt].data);for(let Zt=0;Zt<It.length;Zt++){let Dn=It[Zt].image[Mt].image;vt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Zt+1,0,0,Dn.width,Dn.height,ot,ut,Dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Zt+1,yt,Dn.width,Dn.height,0,ot,ut,Dn.data)}}else{vt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ot,ut,O[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,ot,ut,O[Mt]);for(let Zt=0;Zt<It.length;Zt++){let Pe=It[Zt];vt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Zt+1,0,0,ot,ut,Pe.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Zt+1,yt,ot,ut,Pe.image[Mt])}}}A(S)&&S.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ft.__version=st.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Se(I,S,Z,at,st,ft){let gt=r.convert(Z.format,Z.colorSpace),et=r.convert(Z.type),nt=x(Z.internalFormat,gt,et,Z.normalized,Z.colorSpace),pt=n.get(S),Tt=n.get(Z);if(Tt.__renderTarget=S,!pt.__hasExternalTextures){let O=Math.max(1,S.width>>ft),j=Math.max(1,S.height>>ft);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,ft,nt,O,j,S.depth,0,gt,et,null):e.texImage2D(st,ft,nt,O,j,0,gt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,st,Tt.__webglTexture,0,we(S)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,st,Tt.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ln(I,S,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let at=S.depthTexture,st=at&&at.isDepthTexture?at.type:null,ft=m(S.stencilBuffer,st),gt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(S),ft,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(S),ft,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ft,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,I)}else{let at=S.textures;for(let st=0;st<at.length;st++){let ft=at[st],gt=r.convert(ft.format,ft.colorSpace),et=r.convert(ft.type),nt=x(ft.internalFormat,gt,et,ft.normalized,ft.colorSpace);mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(S),nt,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(S),nt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,nt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(I,S,Z){let at=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(S.depthTexture);st.__renderTarget=S;let ft=at?S.depthTexture.image[0]:S.depthTexture.image;(!st.__webglTexture||ft.width!==S.width||ft.height!==S.height)&&(ft.width=S.width,ft.height=S.height,S.depthTexture.needsUpdate=!0),at?it(S.depthTexture,0):tt(S.depthTexture,0);let gt=st.__webglTexture,et=we(S),nt=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,pt=S.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Qn)mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,nt,gt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,pt,nt,gt,0);else if(S.depthTexture.format===ci)mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,nt,gt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,pt,nt,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(I){let S=n.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let at=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),at){let st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,at.removeEventListener("dispose",st)};at.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=at}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(Z)for(let at=0;at<6;at++)Je(S.__webglFramebuffer[at],I,at);else I.texture.mipmaps.length>0?Je(S.__webglFramebuffer[0],I,0):Je(S.__webglFramebuffer,I,0);else if(Z){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]===void 0)S.__webglDepthbuffer[at]=i.createRenderbuffer(),Ln(S.__webglDepthbuffer[at],I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ft)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ln(S.__webglDepthbuffer,I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function yn(I,S,Z){let at=n.get(I);S!==void 0&&Se(at.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&un(I)}function vn(I){let S=I.texture,Z=n.get(I),at=n.get(S);I.addEventListener("dispose",N),E(I);let st=I.textures,ft=I.isWebGLCubeRenderTarget===!0,gt=st.length>1;if(gt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=S.version,a.memory.textures++),ft){Z.__webglFramebuffer=[];for(let et=0;et<6;et++)if(S.mipmaps.length>0){Z.__webglFramebuffer[et]=[];for(let nt=0;nt<S.mipmaps.length;nt++)Z.__webglFramebuffer[et][nt]=i.createFramebuffer()}else Z.__webglFramebuffer[et]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let et=0;et<S.mipmaps.length;et++)Z.__webglFramebuffer[et]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(gt)for(let et=0,nt=st.length;et<nt;et++){let pt=n.get(st[et]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&mt(I)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){let nt=st[et];Z.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[et]);let pt=r.convert(nt.format,nt.colorSpace),Tt=r.convert(nt.type),O=x(nt.internalFormat,pt,Tt,nt.normalized,nt.colorSpace,I.isXRRenderTarget===!0),j=we(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,O,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,Z.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ln(Z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),ce(i.TEXTURE_CUBE_MAP,S);for(let et=0;et<6;et++)if(S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)Se(Z.__webglFramebuffer[et][nt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else Se(Z.__webglFramebuffer[et],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);A(S)?T(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let et=0,nt=st.length;et<nt;et++){let pt=st[et],Tt=n.get(pt),O=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,Tt.__webglTexture),ce(O,pt),Se(Z.__webglFramebuffer,I,pt,i.COLOR_ATTACHMENT0+et,O,0),A(pt)&&T(O)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(et=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,at.__webglTexture),ce(et,S),S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)Se(Z.__webglFramebuffer[nt],I,S,i.COLOR_ATTACHMENT0,et,nt);else Se(Z.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,et,0);A(S)?T(et):S.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&un(I)}function W(I){let S=I.textures;for(let Z=0,at=S.length;Z<at;Z++){let st=S[Z];if(A(st)&&st.mipmapsAutoUpdate===!0){let ft=C(I),gt=n.get(st).__webglTexture;e.bindTexture(ft,gt),T(ft),e.unbindTexture()}}}let Mn=[];function be(I){if(I.samples>0){if(mt(I)===!1){let S=I.textures,Z=I.width,at=I.height,st=i.COLOR_BUFFER_BIT,ft=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(I),et=S.length>1;if(et)for(let pt=0;pt<S.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let pt=0;pt<S.length;pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Tt=n.get(S[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,Z,at,0,0,Z,at,st,i.NEAREST),l===!0&&(Mn.length=0,Mn.push(i.COLOR_ATTACHMENT0+pt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Mn.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let pt=0;pt<S.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Tt=n.get(S[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function we(I){return Math.min(s.maxSamples,I.samples)}function mt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Oe(I){let S=a.render.frame;d.get(I)!==S&&(d.set(I,S),I.update())}function Bt(I,S){let Z=I.colorSpace,at=I.format,st=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==Lr&&Z!==Ai&&(ie.getTransfer(Z)===de?(at!==Tn||st!==hn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",Z)),S}function Wt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=k,this.getTextureUnits=K,this.setTextureUnits=L,this.setTexture2D=tt,this.setTexture2DArray=rt,this.setTexture3D=dt,this.setTextureCube=it,this.rebindTextures=yn,this.setupRenderTarget=vn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=mt,this.dispose=V}function Dx(i,t){function e(n,s=Ai){let r,a=ie.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jc)return i.BYTE;if(n===th)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===sh)return i.RGB;if(n===Tn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===Zo)return i.RED;if(n===Jo)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===$o)return i.RG_INTEGER;if(n===Ko)return i.RGBA_INTEGER;if(n===oa||n===la||n===ca||n===ha)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===jo||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl||n===rl||n===al||n===ua||n===ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rl)return r.COMPRESSED_R11_EAC;if(n===al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ua)return r.COMPRESSED_RG11_EAC;if(n===ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sl||n===bl||n===wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sl)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tl||n===Al||n===da||n===El)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ux=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ai({vertexShader:Nx,fragmentShader:Ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new he(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,p=null,u=null,h=null,f=null,y=typeof XRWebGLBinding<"u",g=new wh,_={},M=e.getContextAttributes(),A=null,T=null,C=[],x=[],m=new ht,v=null,E=null,D=new Xe;D.viewport=new re;let R=new Xe;R.viewport=new re;let N=[D,R],P=new Go,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let tt=C[z];return tt===void 0&&(tt=new Hs,C[z]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(z){let tt=C[z];return tt===void 0&&(tt=new Hs,C[z]=tt),tt.getGripSpace()},this.getHand=function(z){let tt=C[z];return tt===void 0&&(tt=new Hs,C[z]=tt),tt.getHandSpace()};function X(z){let tt=x.indexOf(z.inputSource);if(tt===-1)return;let rt=C[tt];rt!==void 0&&(rt.update(z.inputSource,z.frame,c||a),rt.dispatchEvent({type:z.type,data:z.inputSource}))}function q(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",w);for(let z=0;z<C.length;z++){let tt=x[z];tt!==null&&(x[z]=null,C[z].disconnect(tt))}B=null,V=null,g.reset();for(let z in _)delete _[z];if(t.setRenderTarget(A),h=null,u=null,p=null,s=null,T=null,Y.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(m.width,m.height,!1),E!==null){let z=E.camera;z.fov=E.fov,z.zoom=E.zoom,z.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",q),s.addEventListener("inputsourceschange",w),M.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,dt=null,it=null;M.depth&&(it=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=M.stencil?ci:Qn,dt=M.stencil?hs:Vn);let Rt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new pn(u.textureWidth,u.textureHeight,{format:Tn,type:hn,depthTexture:new Si(u.textureWidth,u.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),T=new pn(h.framebufferWidth,h.framebufferHeight,{format:Tn,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function w(z){for(let tt=0;tt<z.removed.length;tt++){let rt=z.removed[tt],dt=x.indexOf(rt);dt>=0&&(x[dt]=null,C[dt].disconnect(rt))}for(let tt=0;tt<z.added.length;tt++){let rt=z.added[tt],dt=x.indexOf(rt);if(dt===-1){for(let Rt=0;Rt<C.length;Rt++)if(Rt>=x.length){x.push(rt),dt=Rt;break}else if(x[Rt]===null){x[Rt]=rt,dt=Rt;break}if(dt===-1)break}let it=C[dt];it&&it.connect(rt)}}function F(z,tt){tt===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(tt.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let tt=z.near,rt=z.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(rt=g.depthFar)),P.near=R.near=D.near=tt,P.far=R.far=D.far=rt,(B!==P.near||V!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,V=P.far),P.layers.mask=z.layers.mask|6,D.layers.mask=P.layers.mask&-5,R.layers.mask=P.layers.mask&-3;let dt=z.parent,it=P.cameras;F(P,dt);for(let Rt=0;Rt<it.length;Rt++)F(it[Rt],dt);P.projectionMatrix.copy(D.projectionMatrix),P.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&z.isPerspectiveCamera&&(E={camera:z,fov:z.fov,zoom:z.zoom}),k(z,P,dt)};function k(z,tt,rt){rt===null?z.matrix.copy(tt.matrixWorld):(z.matrix.copy(rt.matrixWorld),z.matrix.invert(),z.matrix.multiply(tt.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(tt.projectionMatrix),z.projectionMatrixInverse.copy(tt.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=yo*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&h===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(z){return _[z]};let K=null;function L(z,tt){if(d=tt.getViewerPose(c||a),f=tt,d!==null){let rt=d.views;h!==null&&(t.setRenderTargetFramebuffer(T,h.framebuffer),t.setRenderTarget(T));let dt=!1;rt.length!==P.cameras.length&&(P.cameras.length=0,dt=!0);for(let Lt=0;Lt<rt.length;Lt++){let ce=rt[Lt],fe=null;if(h!==null)fe=h.getViewport(ce);else{let Ze=p.getViewSubImage(u,ce);fe=Ze.viewport,Lt===0&&(t.setRenderTargetTextures(T,Ze.colorTexture,Ze.depthStencilTexture),t.setRenderTarget(T))}let ee=N[Lt];ee===void 0&&(ee=new Xe,ee.layers.enable(Lt),ee.viewport=new re,N[Lt]=ee),ee.matrix.fromArray(ce.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(ce.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(fe.x,fe.y,fe.width,fe.height),Lt===0&&(P.matrix.copy(ee.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),dt===!0&&P.cameras.push(ee)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let Lt=p.getDepthInformation(rt[0]);Lt&&Lt.isValid&&Lt.texture&&g.init(Lt,s.renderState)}if(it&&it.includes("camera-access")&&y){t.state.unbindTexture(),p=n.getBinding();for(let Lt=0;Lt<rt.length;Lt++){let ce=rt[Lt].camera;if(ce){let fe=_[ce];fe||(fe=new kr,_[ce]=fe);let ee=p.getCameraImage(ce);fe.sourceTexture=ee}}}}for(let rt=0;rt<C.length;rt++){let dt=x[rt],it=C[rt];dt!==null&&it!==void 0&&it.update(dt,tt,c||a)}K&&K(z,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),f=null}let Y=new nf;Y.setAnimationLoop(L),this.setAnimationLoop=function(z){K=z},this.dispose=function(){}}},Fx=new qt,ff=new Gt;ff.set(-1,0,0,0,1,0,0,0,1);function Ox(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,uh(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,M,A,T){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),p(g,_)):_.isMeshPhongMaterial?(r(g,_),d(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),u(g,_),_.isMeshPhysicalMaterial&&h(g,_,T)):_.isMeshMatcapMaterial?(r(g,_),f(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),y(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,M,A):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===Ge&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===Ge&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let M=t.get(_),A=M.envMap,T=M.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ff),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,M,A){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*M,g.scale.value=A*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function d(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function p(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function u(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function h(g,_,M){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Ge&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,_){_.matcap&&(g.matcap.value=_.matcap)}function y(g,_){let M=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Bx(i,t,e,n){let s={},r={};function a(M,A){let T=A.program;n.uniformBlockBinding(M,T,s[M.id])}function o(M,A){let T=s[M.id];T===void 0&&(f(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",g));let C=A.program;n.updateUBOMapping(M,C);let x=t.render.frame;r[M.id]!==x&&(c(M),r[M.id]=x)}function l(M){let A=i.createBuffer(),T=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,T,C),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(M){let A=s[M.id],T=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let x=0,m=T.length;x<m;x++){let v=T[x];if(Array.isArray(v))for(let E=0,D=v.length;E<D;E++)d(v[E],x,E,C);else d(v,x,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,A,T,C){if(u(M,A,T,C)===!0){let x=M.__offset,m=M.value;if(Array.isArray(m)){let v=0;for(let E=0;E<m.length;E++){let D=m[E],R=y(D,!0);p(D,M.__data,v),v+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,M.__data)}}function p(M,A,T){typeof M=="number"||typeof M=="boolean"?A[T]=M:M.isMatrix3?(A[T]=M.elements[0],A[T+1]=M.elements[1],A[T+2]=M.elements[2],A[T+3]=0,A[T+4]=M.elements[3],A[T+5]=M.elements[4],A[T+6]=M.elements[5],A[T+7]=0,A[T+8]=M.elements[6],A[T+9]=M.elements[7],A[T+10]=M.elements[8],A[T+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-T),T):M.toArray(A,T)}function u(M,A,T,C){let x=M.value,m=A+"_"+T;if(Array.isArray(x)){C[m]===void 0&&(C[m]=[]);let v=C[m],E=!1;for(let D=0;D<x.length;D++)h(x[D],v,D)===!0&&(E=!0);return E}return h(x,C,m)}function h(M,A,T){if(A[T]===void 0)return typeof M=="number"||typeof M=="boolean"?A[T]=M:ArrayBuffer.isView(M)?A[T]=M.slice():A[T]=M.clone(),!0;{let C=A[T];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return A[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function f(M){let A=M.uniforms,T=0,C=16;for(let m=0,v=A.length;m<v;m++){let E=Array.isArray(A[m])?A[m]:[A[m]];for(let D=0,R=E.length;D<R;D++){let N=E[D],P=Array.isArray(N.value)?N.value:[N.value],B=Array.isArray(A[m])||Array.isArray(N.value),V=T;for(let q=0,w=P.length;q<w;q++){let F=P[q],k=y(F,B),K=T%C,L=K%k.boundary,Y=K+L;T+=L,Y!==0&&C-Y<k.storage&&(T+=C-Y),q===0&&(V=T),T+=k.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((T-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}let x=T%C;return x>0&&(T+=C-x),M.__size=T,M.__cache={},this}function y(M,A){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(M){let A=M.target;A.removeEventListener("dispose",g),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function _(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:_}}var zx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function kx(){return hi===null&&(hi=new Ks(zx,16,16,Hi,Hn),hi.name="DFG_LUT",hi.minFilter=ln,hi.magFilter=ln,hi.wrapS=Jn,hi.wrapT=Jn,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var Nl=class{constructor(t={}){let{canvas:e=vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:h=hn}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let y=h,g=new Set([Ko,$o,Jo]),_=new Set([hn,Vn,or,hs,qo,Yo]),M=new Uint32Array(4),A=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,x=null,m=[],v=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,R=!1,N=null,P=null,B=null,V=null;this._outputColorSpace=ze;let X=0,q=0,w=null,F=-1,k=null,K=new re,L=new re,Y=null,z=new Dt(0),tt=0,rt=e.width,dt=e.height,it=1,Rt=null,Qt=null,Lt=new re(0,0,rt,dt),ce=new re(0,0,rt,dt),fe=!1,ee=new Fi,Ze=new bo,Re=!1,xn=!1,Se=new qt,Ln=new G,Je=new re,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yn=!1;function vn(){return w===null?it:1}let W=n;function Mn(b,H){return e.getContext(b,H)}let be,we,mt,Oe,Bt,Wt,I,S,Z,at,st,ft,gt,et,nt,pt,Tt,O,j,ot,ut,yt,vt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),W===null){let H="webgl2";if(W=Mn(H,b),W===null)throw Mn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(b){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ot("WebGLRenderer: "+b.message),b}function zt(){be=new Kg(W),be.init(),ut=new Dx(W,be),we=new kg(W,be,t,ut),mt=new Ix(W,be),we.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),P=W.createFramebuffer(),B=W.createFramebuffer(),V=W.createFramebuffer(),Oe=new t_(W),Bt=new _x,Wt=new Lx(W,be,mt,Bt,we,ut,Oe),I=new $g(D),S=new jp(W),yt=new Bg(W,S),Z=new Qg(W,S,Oe,yt),at=new n_(W,Z,S,yt,Oe),O=new e_(W,we,Wt),nt=new Gg(Bt),st=new gx(D,I,be,we,yt,nt),ft=new Ox(D,Bt),gt=new yx,et=new Tx(be),Tt=new Og(D,I,mt,at,f,l),pt=new Px(D,at,we),vt=new Bx(W,Oe,we,mt),j=new zg(W,be,Oe),ot=new jg(W,be,Oe),Oe.programs=st.programs,D.capabilities=we,D.extensions=be,D.properties=Bt,D.renderLists=gt,D.shadowMap=pt,D.state=mt,D.info=Oe}y!==hn&&(E=new s_(y,e.width,e.height,o,s,r));let lt=new Th(D,W);this.xr=lt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let b=be.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=be.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(b){b===void 0||b===it||(it=b,this.setSize(rt,dt,!1))},this.getSize=function(b){return b.set(rt,dt)},this.setSize=function(b,H,Q=!0){if(lt.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=b,dt=H,e.width=Math.floor(b*it),e.height=Math.floor(H*it),Q===!0&&(e.style.width=b+"px",e.style.height=H+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,b,H)},this.getDrawingBufferSize=function(b){return b.set(rt*it,dt*it).floor()},this.setDrawingBufferSize=function(b,H,Q){rt=b,dt=H,it=Q,e.width=Math.floor(b*Q),e.height=Math.floor(H*Q),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,b,H)},this.setEffects=function(b){if(y===hn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let H=0;H<b.length;H++)if(b[H].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(K)},this.getViewport=function(b){return b.copy(Lt)},this.setViewport=function(b,H,Q,J){b.isVector4?Lt.set(b.x,b.y,b.z,b.w):Lt.set(b,H,Q,J),mt.viewport(K.copy(Lt).multiplyScalar(vn()).round())},this.getScissor=function(b){return b.copy(ce)},this.setScissor=function(b,H,Q,J){b.isVector4?ce.set(b.x,b.y,b.z,b.w):ce.set(b,H,Q,J),mt.scissor(L.copy(ce).multiplyScalar(vn()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(b){mt.setScissorTest(fe=b)},this.setOpaqueSort=function(b){Rt=b},this.setTransparentSort=function(b){Qt=b},this.getClearColor=function(b){return b.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(b=!0,H=!0,Q=!0){let J=0;if(b){let $=!1;if(w!==null){let _t=w.texture.format;$=g.has(_t)}if($){let _t=w.texture.type,At=_.has(_t),xt=Tt.getClearColor(),bt=Tt.getClearAlpha(),Nt=xt.r,kt=xt.g,ne=xt.b;At?(M[0]=Nt,M[1]=kt,M[2]=ne,M[3]=bt,W.clearBufferuiv(W.COLOR,0,M)):(A[0]=Nt,A[1]=kt,A[2]=ne,A[3]=bt,W.clearBufferiv(W.COLOR,0,A))}else J|=W.COLOR_BUFFER_BIT}H&&(J|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(J|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&W.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),E!==null&&E.dispose(),Tt.dispose(),gt.dispose(),et.dispose(),Wt.dispose(),Bt.dispose(),I.dispose(),at.dispose(),Z.dispose(),yt.dispose(),vt.dispose(),st.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Gh),lt.removeEventListener("sessionend",Vh),qi.stop()};function Yt(b){b.preventDefault(),Nr("WebGLRenderer: Context Lost."),R=!0}function It(){Nr("WebGLRenderer: Context Restored."),R=!1;let b=Oe.autoReset,H=pt.enabled,Q=pt.autoUpdate,J=pt.needsUpdate,$=pt.type;zt(),Oe.autoReset=b,pt.enabled=H,pt.autoUpdate=Q,pt.needsUpdate=J,pt.type=$}function Mt(b){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Zt(b){let H=b.target;H.removeEventListener("dispose",Zt),Pe(H)}function Pe(b){Dn(b),Bt.remove(b)}function Dn(b){let H=Bt.get(b).programs;H!==void 0&&(H.forEach(function(Q){st.releaseProgram(Q)}),(b.isShaderMaterial||b.isNodeMaterial)&&st.releaseShaderCache(b))}this.renderBufferDirect=function(b,H,Q,J,$,_t){H===null&&(H=un);let At=$.isMesh&&$.matrixWorld.determinantAffine()<0,xt=Uf(b,H,Q,J,$);mt.setMaterial(J,At);let bt=Q.index,Nt=1;if(J.wireframe===!0){if(bt=Z.getWireframeAttribute(Q),bt===void 0)return;Nt=2}let kt=Q.drawRange,ne=Q.attributes.position,Pt=kt.start*Nt,Kt=(kt.start+kt.count)*Nt;_t!==null&&(Pt=Math.max(Pt,_t.start*Nt),Kt=Math.min(Kt,(_t.start+_t.count)*Nt)),bt!==null?(Pt=Math.max(Pt,0),Kt=Math.min(Kt,bt.count)):ne!=null&&(Pt=Math.max(Pt,0),Kt=Math.min(Kt,ne.count));let Ce=Kt-Pt;if(Ce<0||Ce===1/0)return;yt.setup($,J,xt,Q,bt);let _e,pe=j;if(bt!==null&&(_e=S.get(bt),pe=ot,pe.setIndex(_e)),$.isMesh)J.wireframe===!0?(mt.setLineWidth(J.wireframeLinewidth*vn()),pe.setMode(W.LINES)):pe.setMode(W.TRIANGLES);else if($.isLine){let Qe=J.linewidth;Qe===void 0&&(Qe=1),mt.setLineWidth(Qe*vn()),$.isLineSegments?pe.setMode(W.LINES):$.isLineLoop?pe.setMode(W.LINE_LOOP):pe.setMode(W.LINE_STRIP)}else $.isPoints?pe.setMode(W.POINTS):$.isSprite&&pe.setMode(W.TRIANGLES);if($.isBatchedMesh)if(be.get("WEBGL_multi_draw"))pe.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Qe=$._multiDrawStarts,Et=$._multiDrawCounts,an=$._multiDrawCount,ue=bt?S.get(bt).bytesPerElement:1,Yi=Bt.get(J).currentProgram.getUniforms();for(let je=0;je<an;je++)Yi.setValue(W,"_gl_DrawID",je),pe.render(Qe[je]/ue,Et[je])}else if($.isInstancedMesh)pe.renderInstances(Pt,Ce,$.count);else if(Q.isInstancedBufferGeometry){let Qe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Et=Math.min(Q.instanceCount,Qe);pe.renderInstances(Pt,Ce,Et)}else pe.render(Pt,Ce)};function kh(b,H,Q,J){N!==null&&b.isNodeMaterial&&N.setObject(J,b),Re===!0&&nt.setState(b,Q,!1),b.transparent===!0&&b.side===Ue&&b.forceSinglePass===!1?(b.side=Ge,b.needsUpdate=!0,gr(b,H,J),b.side=Gi,b.needsUpdate=!0,gr(b,H,J),b.side=Ue):gr(b,H,J)}this.compile=function(b,H,Q=null){Q===null&&(Q=b),N!==null&&N.renderStart(b,H,Q),x=et.get(Q),x.init(H),v.push(x),Q.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),b!==Q&&b.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),x.setupLights(),N!==null&&N.updateLights(x.state.lightsArray),xn=this.localClippingEnabled,Re=nt.init(this.clippingPlanes,xn),Re===!0&&nt.setGlobalState(this.clippingPlanes,H),N!==null&&pt.render(x.state.shadowsArray,Q,H);let J=new Set;return b.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let _t=$.material;if(_t)if(Array.isArray(_t))for(let At=0;At<_t.length;At++){let xt=_t[At];kh(xt,Q,H,$),J.add(xt)}else kh(_t,Q,H,$),J.add(_t)}),x=v.pop(),N!==null&&N.renderEnd(),J},this.compileAsync=function(b,H,Q=null){let J=this.compile(b,H,Q);return new Promise($=>{function _t(){if(J.forEach(function(At){let bt=Bt.get(At).currentProgram;(bt===void 0||bt.isReady())&&J.delete(At)}),J.size===0){$(b);return}setTimeout(_t,10)}be.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Zl=null;function Df(b){Zl&&Zl(b)}function Gh(){qi.stop()}function Vh(){qi.start()}let qi=new nf;qi.setAnimationLoop(Df),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(b){Zl=b,lt.setAnimationLoop(b),b===null?qi.stop():qi.start()},lt.addEventListener("sessionstart",Gh),lt.addEventListener("sessionend",Vh),this.render=function(b,H){if(H!==void 0&&H.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;N!==null&&N.renderStart(b,H);let Q=lt.enabled===!0&&lt.isPresenting===!0,J=E!==null&&(w===null||Q)&&E.begin(D,w);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(H),H=lt.getCamera()),b.isScene===!0&&b.onBeforeRender(D,b,H,w),x=et.get(b,v.length),x.init(H),x.state.textureUnits=Wt.getTextureUnits(),v.push(x),Se.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ze.setFromArrayCamera(H):ee.setFromProjectionMatrix(Se,bn,H.reversedDepth),xn=this.localClippingEnabled,Re=nt.init(this.clippingPlanes,xn),C=gt.get(b,m.length),C.init(),m.push(C),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let At=D.xr.getDepthSensingMesh();At!==null&&Jl(At,H,-1/0,D.sortObjects)}Jl(b,H,0,D.sortObjects),C.finish(),N!==null&&N.updateLights(x.state.lightsArray),D.sortObjects===!0&&C.sort(Rt,Qt),yn=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,yn&&Tt.addToRenderList(C,b),this.info.autoReset===!0&&this.info.reset(),Re===!0&&nt.beginShadows();let $=x.state.shadowsArray;if(pt.render($,b,H),Re===!0&&nt.endShadows(),(J&&E.hasRenderPass())===!1){let At=C.opaque,xt=C.transmissive;if(x.setupLights(),H.isArrayCamera){let bt=H.cameras;if(xt.length>0)for(let Nt=0,kt=bt.length;Nt<kt;Nt++){let ne=bt[Nt];Wh(At,xt,b,ne)}yn&&Tt.render(b);for(let Nt=0,kt=bt.length;Nt<kt;Nt++){let ne=bt[Nt];Hh(C,b,ne,ne.viewport)}}else xt.length>0&&Wh(At,xt,b,H),yn&&Tt.render(b),Hh(C,b,H)}w!==null&&q===0&&(Wt.updateMultisampleRenderTarget(w),Wt.updateRenderTargetMipmap(w)),J&&E.end(D),b.isScene===!0&&b.onAfterRender(D,b,H),yt.resetDefaultState(),F=-1,k=null,v.pop(),v.length>0?(x=v[v.length-1],Wt.setTextureUnits(x.state.textureUnits),Re===!0&&nt.setGlobalState(D.clippingPlanes,x.state.camera)):x=null,m.pop(),m.length>0?C=m[m.length-1]:C=null,N!==null&&N.renderEnd()};function Jl(b,H,Q,J){if(b.visible===!1)return;if(b.layers.test(H.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(H);else if(b.isLight)x.pushLight(b),b.castShadow&&x.pushShadow(b);else if(b.isSprite){let At=H.isArrayCamera?Ze:ee;if(!b.frustumCulled||b.intersectsFrustum(At)){J&&Je.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Se);let xt=at.update(b),bt=b.material;bt.visible&&C.push(b,xt,bt,Q,Je.z,null,H)}}else if(b.isMesh||b.isLine||b.isPoints){let At=H.isArrayCamera?Ze:ee;if(!b.frustumCulled||b.intersectsFrustum(At)){let xt=at.update(b),bt=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Je.copy(b.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Je.copy(xt.boundingSphere.center)),Je.applyMatrix4(b.matrixWorld).applyMatrix4(Se)),Array.isArray(bt)){let Nt=xt.groups;for(let kt=0,ne=Nt.length;kt<ne;kt++){let Pt=Nt[kt],Kt=bt[Pt.materialIndex];Kt&&Kt.visible&&C.push(b,xt,Kt,Q,Je.z,Pt,H)}}else bt.visible&&C.push(b,xt,bt,Q,Je.z,null,H)}}}let _t=b.children;for(let At=0,xt=_t.length;At<xt;At++)Jl(_t[At],H,Q,J)}function Hh(b,H,Q,J){let{opaque:$,transmissive:_t,transparent:At}=b;x.setupLightsView(Q),Re===!0&&nt.setGlobalState(D.clippingPlanes,Q),J&&mt.viewport(K.copy(J)),$.length>0&&Aa($,H,Q),_t.length>0&&Aa(_t,H,Q),At.length>0&&Aa(At,H,Q),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Wh(b,H,Q,J){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[J.id]===void 0){let Pt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[J.id]=new pn(1,1,{generateMipmaps:!0,type:Pt?Hn:hn,minFilter:cs,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let _t=x.state.transmissionRenderTarget[J.id],At=J.viewport||K;_t.setSize(At.z*D.transmissionResolutionScale,At.w*D.transmissionResolutionScale);let xt=D.getRenderTarget(),bt=D.getActiveCubeFace(),Nt=D.getActiveMipmapLevel();D.setRenderTarget(_t),D.getClearColor(z),tt=D.getClearAlpha(),tt<1&&D.setClearColor(16777215,.5),D.clear(),yn&&Tt.render(Q);let kt=D.toneMapping;D.toneMapping=li;let ne=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),x.setupLightsView(J),Re===!0&&nt.setGlobalState(D.clippingPlanes,J),Aa(b,Q,J),Wt.updateMultisampleRenderTarget(_t),Wt.updateRenderTargetMipmap(_t),be.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Kt=0,Ce=H.length;Kt<Ce;Kt++){let _e=H[Kt],{object:pe,geometry:Qe,material:Et,group:an}=_e;if(Et.side===Ue&&pe.layers.test(J.layers)){let ue=Et.side;Et.side=Ge,Et.needsUpdate=!0,Xh(pe,Q,J,Qe,Et,an),Et.side=ue,Et.needsUpdate=!0,Pt=!0}}Pt===!0&&(Wt.updateMultisampleRenderTarget(_t),Wt.updateRenderTargetMipmap(_t))}D.setRenderTarget(xt,bt,Nt),D.setClearColor(z,tt),ne!==void 0&&(J.viewport=ne),D.toneMapping=kt}function Aa(b,H,Q){let J=H.isScene===!0?H.overrideMaterial:null;for(let $=0,_t=b.length;$<_t;$++){let At=b[$],{object:xt,geometry:bt,group:Nt}=At,kt=At.material;kt.allowOverride===!0&&J!==null&&(kt=J),xt.layers.test(Q.layers)&&Xh(xt,H,Q,bt,kt,Nt)}}function Xh(b,H,Q,J,$,_t){N!==null&&$.isNodeMaterial&&N.setObject(b,$),b.onBeforeRender(D,H,Q,J,$,_t),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),$.onBeforeRender(D,H,Q,J,b,_t),$.transparent===!0&&$.side===Ue&&$.forceSinglePass===!1?($.side=Ge,$.needsUpdate=!0,D.renderBufferDirect(Q,H,J,$,b,_t),$.side=Gi,$.needsUpdate=!0,D.renderBufferDirect(Q,H,J,$,b,_t),$.side=Ue):D.renderBufferDirect(Q,H,J,$,b,_t),b.onAfterRender(D,H,Q,J,$,_t)}function qh(b){let H=0;for(let Q of b)Q.texture!==null&&H++;return H}function gr(b,H,Q){H.isScene!==!0&&(H=un);let J=Bt.get(b),$=x.state.lights,_t=x.state.shadowsArray,At=$.state.version,xt=st.getParameters(b,$.state,_t,H,Q,x.state.lightProbeGridArray),bt=st.getProgramCacheKey(xt),Nt=J.programs;J.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?H.environment:null,J.fog=H.fog;let kt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;J.envMap=I.get(b.envMap||J.environment,kt),J.envMapRotation=J.environment!==null&&b.envMap===null?H.environmentRotation:b.envMapRotation,Nt===void 0&&(b.addEventListener("dispose",Zt),Nt=new Map,J.programs=Nt,J.programVariants=new Map);let ne=Nt.get(bt);if(ne!==void 0){if(J.currentProgram===ne&&J.lightsStateVersion===At)return Zh(b,xt),ne}else xt.uniforms=st.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,Q,xt),b.onBeforeCompile(xt,D),ne=st.acquireProgram(xt,bt),Nt.set(bt,ne),J.uniforms=xt.uniforms;let Pt=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Pt.clippingPlanes=nt.uniform),Zh(b,xt),J.needsLights=Of(b),J.lightsStateVersion=At,J.needsLights&&(Pt.ambientLightColor.value=$.state.ambient,Pt.sunLights.value=$.state.sun,Pt.sunLightShadows.value=$.state.sunShadow,Pt.directionalLights.value=$.state.directional,Pt.directionalLightShadows.value=$.state.directionalShadow,Pt.spotLights.value=$.state.spot,Pt.spotLightShadows.value=$.state.spotShadow,Pt.rectAreaLights.value=$.state.rectArea,Pt.ltc_1.value=$.state.rectAreaLTC1,Pt.ltc_2.value=$.state.rectAreaLTC2,Pt.pointLights.value=$.state.point,Pt.pointLightShadows.value=$.state.pointShadow,Pt.hemisphereLights.value=$.state.hemi,Pt.sunShadowMatrix.value=$.state.sunShadowMatrix,Pt.sunShadowCascade.value=$.state.sunShadowCascade,Pt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Pt.spotLightMatrix.value=$.state.spotLightMatrix,Pt.spotLightMap.value=$.state.spotLightMap,Pt.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=qh(x.state.lightProbeGridArray),J.currentProgram=ne,J.uniformsList=null,ne}function Nf(b,H,Q,J,$){let _t=Bt.get(b),At=_t.currentProgram.id+","+J+","+$,xt=_t.programVariants.get(At);return xt===void 0?(xt=gr(b,H,Q),_t.programVariants.set(At,xt)):(_t.currentProgram=xt,_t.uniformsList=null,_t.outputColorSpace=J,_t.toneMapping=$),xt}function Yh(b){if(b.uniformsList===null){let H=b.currentProgram.getUniforms();b.uniformsList=lr.seqWithValue(H.seq,b.uniforms)}return b.uniformsList}function Zh(b,H){let Q=Bt.get(b);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function Uf(b,H,Q,J,$){H.isScene!==!0&&(H=un),Wt.resetTextureUnits();let _t=H.fog,At=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?H.environment:null,xt=w===null?D.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ie.workingColorSpace,bt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Nt=I.get(J.envMap||At,bt),kt=J.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ne=!!Q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Pt=!!Q.morphAttributes.position,Kt=!!Q.morphAttributes.normal,Ce=!!Q.morphAttributes.color,_e=li;J.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(_e=D.toneMapping);let pe=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Qe=pe!==void 0?pe.length:0,Et=Bt.get(J),an=x.state.lights;if(Re===!0&&(xn===!0||b!==k)){let ye=b===k&&J.id===F;nt.setState(J,b,ye)}let ue=!1,Yi=!1;J.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==an.state.version||$.isBatchedMesh&&Et.batching===!1||!$.isBatchedMesh&&Et.batching===!0||$.isBatchedMesh&&Et.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Et.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Et.instancing===!1||!$.isInstancedMesh&&Et.instancing===!0||$.isSkinnedMesh&&Et.skinning===!1||!$.isSkinnedMesh&&Et.skinning===!0||$.isInstancedMesh&&Et.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Et.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Et.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Et.instancingMorph===!1&&$.morphTexture!==null||Et.envMap!==Nt||J.fog===!0&&Et.fog!==_t||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==nt.numPlanes||Et.numIntersection!==nt.numIntersection)||Et.vertexAlphas!==kt||Et.vertexTangents!==ne||Et.morphTargets!==Pt||Et.morphNormals!==Kt||Et.morphColors!==Ce||Et.morphTargetsCount!==Qe||Et.numLightProbeGrids!==qh(x.state.lightProbeGridArray)?ue=!0:(Et.outputColorSpace!==xt||Et.toneMapping!==_e)&&(Yi=!0):(ue=!0,Et.__version=J.version);let je=Et.currentProgram;(ue===!0||Yi===!0)&&(je=Yi===!0?Nf(J,H,$,xt,_e):gr(J,H,$),N&&J.isNodeMaterial&&N.onUpdateProgram(J,je,Et));let Ea=!1,Ii=!1,Zi=!1,se=je.getUniforms(),We=Et.uniforms;if(mt.useProgram(je.program)&&(Ea=!0,Ii=!0,Zi=!0),J.id!==F&&(F=J.id,Ii=!0),Ea||k!==b){mt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),se.setValue(W,"projectionMatrix",b.projectionMatrix),se.setValue(W,"viewMatrix",b.matrixWorldInverse);let Be=se.map.cameraPosition;Be!==void 0&&Be.setValue(W,Ln.setFromMatrixPosition(b.matrixWorld)),we.logarithmicDepthBuffer&&se.setValue(W,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&se.setValue(W,"isOrthographic",b.isOrthographicCamera===!0),k!==b&&(k=b,Ii=!0,Zi=!0)}if(Et.needsLights&&(an.state.sunShadowMap.length>0&&se.setValue(W,"sunShadowMap",an.state.sunShadowMap,Wt),an.state.directionalShadowMap.length>0&&se.setValue(W,"directionalShadowMap",an.state.directionalShadowMap,Wt),an.state.spotShadowMap.length>0&&se.setValue(W,"spotShadowMap",an.state.spotShadowMap,Wt),an.state.pointShadowMap.length>0&&se.setValue(W,"pointShadowMap",an.state.pointShadowMap,Wt)),$.isSkinnedMesh){se.setOptional(W,$,"bindMatrix"),se.setOptional(W,$,"bindMatrixInverse");let ye=$.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),se.setValue(W,"boneTexture",ye.boneTexture,Wt))}$.isBatchedMesh&&(se.setOptional(W,$,"batchingTexture"),se.setValue(W,"batchingTexture",$._matricesTexture,Wt),se.setOptional(W,$,"batchingIdTexture"),se.setValue(W,"batchingIdTexture",$._indirectTexture,Wt),se.setOptional(W,$,"batchingColorTexture"),$._colorsTexture!==null&&se.setValue(W,"batchingColorTexture",$._colorsTexture,Wt));let Nn=Q.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&O.update($,Q,je),(Ii||Et.receiveShadow!==$.receiveShadow)&&(Et.receiveShadow=$.receiveShadow,se.setValue(W,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&H.environment!==null&&(We.envMapIntensity.value=H.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=kx()),Ii){if(se.setValue(W,"toneMappingExposure",D.toneMappingExposure),Et.needsLights&&Ff(We,Zi),_t&&J.fog===!0&&ft.refreshFogUniforms(We,_t),ft.refreshMaterialUniforms(We,J,it,dt,x.state.transmissionRenderTarget[b.id]),Et.needsLights&&Et.numLightProbeGrids>0){let ye=T,Be=0;for(let qn of x.state.lightProbeGridArray)qn.texture!==null&&(ye.textures[Be]=qn.texture,ye.min[Be]=qn.boundingBox.min,ye.max[Be]=qn.boundingBox.max,ye.resolution[Be]=qn.resolution,ye.intensity[Be]=qn.intensity,Be++);for(let qn in ye)ye[qn].length=Be;We.probesSH.value=ye.textures,We.probesMin.value=ye.min,We.probesMax.value=ye.max,We.probesResolution.value=ye.resolution,We.probesIntensity.value=ye.intensity}lr.upload(W,Yh(Et),We,Wt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(lr.upload(W,Yh(Et),We,Wt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&se.setValue(W,"center",$.center),se.setValue(W,"modelViewMatrix",$.modelViewMatrix),se.setValue(W,"normalMatrix",$.normalMatrix),se.setValue(W,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let ye=J.uniformsGroups;for(let Be=0,qn=ye.length;Be<qn;Be++){let $h=ye[Be];vt.update($h,je),vt.bind($h,je)}}return je}function Ff(b,H){b.ambientLightColor.needsUpdate=H,b.sunLights.needsUpdate=H,b.sunLightShadows.needsUpdate=H,b.directionalLights.needsUpdate=H,b.directionalLightShadows.needsUpdate=H,b.pointLights.needsUpdate=H,b.pointLightShadows.needsUpdate=H,b.spotLights.needsUpdate=H,b.spotLightShadows.needsUpdate=H,b.rectAreaLights.needsUpdate=H,b.hemisphereLights.needsUpdate=H}function Of(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(b,H,Q){let J=Bt.get(b);J.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Bt.get(b.texture).__webglTexture=H,Bt.get(b.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Q,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,H){let Q=Bt.get(b);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(b,H=0,Q=0){w=b,X=H,q=Q;let J=null,$=!1,_t=!1;if(b){let xt=Bt.get(b);if(xt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(W.FRAMEBUFFER,xt.__webglFramebuffer),K.copy(b.viewport),L.copy(b.scissor),Y=b.scissorTest,mt.viewport(K),mt.scissor(L),mt.setScissorTest(Y),F=-1;return}else if(xt.__webglFramebuffer===void 0)Wt.setupRenderTarget(b);else if(xt.__hasExternalTextures)Wt.rebindTextures(b,Bt.get(b.texture).__webglTexture,Bt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let kt=b.depthTexture;if(xt.__boundDepthTexture!==kt){if(kt!==null&&Bt.has(kt)&&(b.width!==kt.image.width||b.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(b)}}let bt=b.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(_t=!0);let Nt=Bt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Nt[H])?J=Nt[H][Q]:J=Nt[H],$=!0):b.samples>0&&Wt.useMultisampledRTT(b)===!1?J=Bt.get(b).__webglMultisampledFramebuffer:Array.isArray(Nt)?J=Nt[Q]:J=Nt,K.copy(b.viewport),L.copy(b.scissor),Y=b.scissorTest}else K.copy(Lt).multiplyScalar(it).round(),L.copy(ce).multiplyScalar(it).round(),Y=fe;if(Q!==0&&(J=P),mt.bindFramebuffer(W.FRAMEBUFFER,J)&&mt.drawBuffers(b,J),mt.viewport(K),mt.scissor(L),mt.setScissorTest(Y),$){let xt=Bt.get(b.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+H,xt.__webglTexture,Q)}else if(_t){let xt=H;for(let bt=0;bt<b.textures.length;bt++){let Nt=Bt.get(b.textures[bt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+bt,Nt.__webglTexture,Q,xt)}}else if(b!==null&&Q!==0){let xt=Bt.get(b.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xt.__webglTexture,Q)}F=-1};function Jh(b){let H=Bt.get(b);return(H.__readFormat!==b.format||H.__readType!==b.type)&&(H.__readFormat=b.format,H.__readType=b.type,H.__formatReadable=we.textureFormatReadable(b.format),H.__typeReadable=we.textureTypeReadable(b.type)),H}this.readRenderTargetPixels=function(b,H,Q,J,$,_t,At,xt=0){if(!(b&&b.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),Array.isArray(bt)&&(bt=bt[0]),bt){let Nt=mt.getBoundFramebuffer(W.READ_FRAMEBUFFER);mt.bindFramebuffer(W.READ_FRAMEBUFFER,bt);try{let kt=b.textures[xt],ne=kt.format,Pt=kt.type;b.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+xt);let Kt=Jh(kt);if(Kt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=b.width-J&&Q>=0&&Q<=b.height-$&&W.readPixels(H,Q,J,$,ut.convert(ne),ut.convert(Pt),_t)}finally{mt.bindFramebuffer(W.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(b,H,Q,J,$,_t,At,xt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),Array.isArray(bt)&&(bt=bt[0]),bt)if(H>=0&&H<=b.width-J&&Q>=0&&Q<=b.height-$){let Nt=mt.getBoundFramebuffer(W.READ_FRAMEBUFFER);mt.bindFramebuffer(W.READ_FRAMEBUFFER,bt);let kt=b.textures[xt],ne=kt.format,Pt=kt.type;b.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+xt);let Kt=Jh(kt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ce=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ce),W.bufferData(W.PIXEL_PACK_BUFFER,_t.byteLength,W.STREAM_READ),W.readPixels(H,Q,J,$,ut.convert(ne),ut.convert(Pt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(W.READ_FRAMEBUFFER,Nt);let _e=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Sd(W,_e,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ce),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,_t),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Ce),W.deleteSync(_e),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,H=null,Q=0){let J=Math.pow(2,-Q),$=Math.floor(b.image.width*J),_t=Math.floor(b.image.height*J),At=H!==null?H.x:0,xt=H!==null?H.y:0;Wt.setTexture2D(b,0),mt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,Q,0,0,At,xt,$,_t),mt.unbindTexture()},this.copyTextureToTexture=function(b,H,Q=null,J=null,$=0,_t=0){let At,xt,bt,Nt,kt,ne,Pt,Kt,Ce,_e=b.isCompressedTexture?b.mipmaps[_t]:b.image;if(Q!==null)At=Q.max.x-Q.min.x,xt=Q.max.y-Q.min.y,bt=Q.isBox3?Q.max.z-Q.min.z:1,Nt=Q.min.x,kt=Q.min.y,ne=Q.isBox3?Q.min.z:0;else{let se=Math.pow(2,-$);At=Math.floor(b.width*se),xt=Math.floor(b.height*se),b.isDataArrayTexture?bt=_e.depth:b.isData3DTexture?bt=Math.floor(_e.depth*se):bt=1,Nt=0,kt=0,ne=0}J!==null?(Pt=J.x,Kt=J.y,Ce=J.z):(Pt=0,Kt=0,Ce=0);let pe=ut.convert(H.format),Qe=ut.convert(H.type),Et;H.isData3DTexture?(Wt.setTexture3D(H,0),Et=W.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Wt.setTexture2DArray(H,0),Et=W.TEXTURE_2D_ARRAY):(Wt.setTexture2D(H,0),Et=W.TEXTURE_2D),mt.activeTexture(W.TEXTURE0),mt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,H.flipY),mt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),mt.pixelStorei(W.UNPACK_ALIGNMENT,H.unpackAlignment);let an=mt.getParameter(W.UNPACK_ROW_LENGTH),ue=mt.getParameter(W.UNPACK_IMAGE_HEIGHT),Yi=mt.getParameter(W.UNPACK_SKIP_PIXELS),je=mt.getParameter(W.UNPACK_SKIP_ROWS),Ea=mt.getParameter(W.UNPACK_SKIP_IMAGES);mt.pixelStorei(W.UNPACK_ROW_LENGTH,_e.width),mt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,_e.height),mt.pixelStorei(W.UNPACK_SKIP_PIXELS,Nt),mt.pixelStorei(W.UNPACK_SKIP_ROWS,kt),mt.pixelStorei(W.UNPACK_SKIP_IMAGES,ne);let Ii=b.isDataArrayTexture||b.isData3DTexture,Zi=H.isDataArrayTexture||H.isData3DTexture;if(b.isDepthTexture){let se=Bt.get(b),We=Bt.get(H),Nn=Bt.get(se.__renderTarget),ye=Bt.get(We.__renderTarget);mt.bindFramebuffer(W.READ_FRAMEBUFFER,Nn.__webglFramebuffer),mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Be=0;Be<bt;Be++)Ii&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Bt.get(b).__webglTexture,$,ne+Be),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Bt.get(H).__webglTexture,_t,Ce+Be)),W.blitFramebuffer(Nt,kt,Nt+At,kt+xt,Pt,Kt,Pt+At,Kt+xt,W.DEPTH_BUFFER_BIT,W.NEAREST);mt.bindFramebuffer(W.READ_FRAMEBUFFER,null),mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if($!==0||b.isRenderTargetTexture||Bt.has(b)){let se=Bt.get(b),We=Bt.get(H);mt.bindFramebuffer(W.READ_FRAMEBUFFER,B),mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,V);for(let Nn=0;Nn<bt;Nn++)Ii?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,se.__webglTexture,$,ne+Nn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,se.__webglTexture,$),Zi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,We.__webglTexture,_t,Ce+Nn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,We.__webglTexture,_t),$!==0?W.blitFramebuffer(Nt,kt,Nt+At,kt+xt,Pt,Kt,Pt+At,Kt+xt,W.COLOR_BUFFER_BIT,W.NEAREST):Zi?W.copyTexSubImage3D(Et,_t,Pt,Kt,Ce+Nn,Nt,kt,At,xt):W.copyTexSubImage2D(Et,_t,Pt,Kt,Nt,kt,At,xt);mt.bindFramebuffer(W.READ_FRAMEBUFFER,null),mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Zi?b.isDataTexture||b.isData3DTexture?W.texSubImage3D(Et,_t,Pt,Kt,Ce,At,xt,bt,pe,Qe,_e.data):H.isCompressedArrayTexture?W.compressedTexSubImage3D(Et,_t,Pt,Kt,Ce,_e.width,_e.height,bt,pe,_e.data):W.texSubImage3D(Et,_t,Pt,Kt,Ce,At,xt,bt,pe,Qe,_e):b.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,_t,Pt,Kt,At,xt,pe,Qe,_e.data):b.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,_t,Pt,Kt,_e.width,_e.height,pe,_e.data):W.texSubImage2D(W.TEXTURE_2D,_t,Pt,Kt,At,xt,pe,Qe,_e);mt.pixelStorei(W.UNPACK_ROW_LENGTH,an),mt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ue),mt.pixelStorei(W.UNPACK_SKIP_PIXELS,Yi),mt.pixelStorei(W.UNPACK_SKIP_ROWS,je),mt.pixelStorei(W.UNPACK_SKIP_IMAGES,Ea),_t===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&W.generateMipmap(Et),mt.unbindTexture()},this.initRenderTarget=function(b){Bt.get(b).__webglFramebuffer===void 0&&Wt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Wt.setTextureCube(b,0):b.isData3DTexture?Wt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Wt.setTexture2DArray(b,0):Wt.setTexture2D(b,0),mt.unbindTexture()},this.resetState=function(){X=0,q=0,w=null,mt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Ol=class extends vi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Te;t.deleteAttribute("uv");let e=new oi({side:Ge}),n=new oi,s=new wi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Vt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new es(t,n,6),o=new qe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Vt(t,fr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Vt(t,fr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let d=new Vt(t,fr(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let p=new Vt(t,fr(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let u=new Vt(t,fr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let h=new Vt(t,fr(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function fr(i){return new $r({color:0,emissive:16777215,emissiveIntensity:i})}function _a(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ne;l.morphTargetsRelative=o;let c=0;for(let d=0;d<i.length;++d){let p=i[d],u=0,h=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in p.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(p.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in p.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(p.morphAttributes[f]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=p.index.count;else if(p.attributes.position!==void 0)f=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,d),c+=f}}if(e){let d=0,p=[];for(let u=0;u<i.length;++u){let h=i[u].index;for(let f=0;f<h.count;++f)p.push(h.getX(f)+d);d+=i[u].attributes.position.count}l.setIndex(p)}for(let d in r){let p=pf(r[d]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,p)}for(let d in a){let p=a[d][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let u=0;u<p;++u){let h=[];for(let y=0;y<a[d].length;++y)h.push(a[d][y][u]);let f=pf(h);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(f)}}}return l}function pf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let d=i[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=d.isInterleavedBufferAttribute?sn:d.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}let a=new t(r),o=new De(a,e,n),l=0;for(let c=0;c<i.length;++c){let d=i[c];if(d.isInterleavedBufferAttribute){let p=l/e;for(let u=0,h=d.count;u<h;u++)for(let f=0;f<e;f++){let y=d.getComponent(u,f);o.setComponent(u+p,f,y)}}else a.set(d.array,l);l+=d.count*e}return s!==void 0&&(o.gpuType=s),o}var Gx=new Float64Array(1),Yv=new Int32Array(Gx.buffer);var _n="#c98a5a",An="#d99a6c",En="#a9683f",xa="#eab58c",ds="#b87748",gf=1,_f=i=>{gf=i;for(let t in Sa)delete Sa[t]},Ke=(i,t=6)=>Math.max(t,Math.round(i*gf)),zl={waiter:{sk:_n,hair:"curly",hc:"#2e1510",stub:1,fit:"vest",vest:"#c1301f",top:"#fff3dc",pants:"#2b2f4a",bw:.27,h:1.06},boss:{sk:An,fem:1,hij:"#f0752e",hij2:"#ffb35c",fit:"gown",top:"#1f8a80",trim:"#f3bf4a",apron:"#fbeccb",bw:.33},coal:{sk:En,hat:"imma",hatc:"#f6ecd6",beard:"#f1ece4",eye:"happy",fit:"gala",top:"#4a7298",trim:"#24344a",bw:.31},regular:{sk:An,fem:1,hij:"#7d4aa6",hij2:"#e9d9f3",gl:"#b9791f",fit:"gown",top:"#5a3474",trim:"#d9b45a",bw:.33},miser:{sk:An,thin:1,hair:"sides",hc:"#d8d2ca",gl:"#6b4a2a",must:"thin",mc:"#e0dad2",fit:"suit",top:"#8a7648",tie:"#8a2432",pants:"#5b4038",bw:.25,sad:1},hurry:{sk:xa,fem:1,hair:"bob",hc:"#5a2416",fit:"suit",top:"#e0a51f",pants:"#2f3a5c",shoe:"#a8302a",bw:.26},dither:{sk:_n,hair:"short",hc:"#3a1d12",gl:"#2a1a26",fit:"tee",top:"#2fa89f",stripe:"#fff1d6",short:1,pants:"#5b6a8a",shoe:"#f0f0ea",bw:.27},n1:{sk:En,hair:"short",hc:"#1f1210",must:"thick",mc:"#1f1210",fit:"shirt",top:"#5f9650",bw:.33,pants:"#4a4038"},n3:{sk:_n,hat:"wool",hatc:"#b8342c",fit:"gala",top:"#9fb0bd",trim:"#4a5a66",must:"thick",mc:"#9a9088",bw:.3},n5:{sk:An,hair:"slick",hc:"#6a3a1a",beard:"#6a3a1a",fit:"shirt",top:"#3f66b4",bw:.3,pants:"#3a4048"},n6:{sk:En,hair:"short",hc:"#1a1010",fit:"tee",top:"#e04a30",stripe:"#f6e9d0",short:1,bw:.27,pants:"#33415a",shoe:"#f0f0ea"},guest:{sk:xa,fem:1,hair:"updo",hc:"#8a2a18",fit:"gown",top:"#cc2a5a",trim:"#f3bf4a",bw:.29,ear:"#f5c04a",flower:1},seller:{sk:ds,hat:"cap",hatc:"#2f86ba",hair:"sides",hc:"#3a1d12",stub:1,fit:"shirt",top:"#ee8f2c",trim:"#fff1d6",pants:"#4a5a3a",bw:.31},dj:{sk:_n,hair:"curly",hc:"#1f1210",gl:"dark",must:"thin",mc:"#1f1210",fit:"track",top:"#17a8a6",pants:"#5a2a9a",shoe:"#ffffff",bw:.3,band:"#ff4f93"},n2:{sk:An,fem:1,hij:"#2f9c96",hij2:"#c8efe6",fit:"gown",top:"#b4482f",trim:"#f3bf4a",bw:.3},n4:{sk:ds,fem:1,hair:"curly",hc:"#3a1a14",fit:"tee",top:"#f5a83c",pants:"#7a2c50",short:1,bw:.25,ear:"#fff1d6"},groom:{sk:_n,hair:"slick",hc:"#1f1210",stub:1,fit:"suit",top:"#262a44",tie:"#d42c3c",pants:"#1c1f30",shoe:"#15121a",bw:.31,rose:1},bride:{sk:xa,fem:1,hair:"updo",hc:"#4a2014",fit:"gown",wide:1,top:"#fffdf8",trim:"#e6c25a",bw:.26,ear:"#f7e6b0",veil:1},amthal:{sk:En,fem:1,hij:"#33283c",hij2:"#f0a32e",fit:"gown",top:"#d83d70",trim:"#f3bf4a",bw:.35,ear:"#f5c04a"},beg:{sk:ds,hat:"wool",hatc:"#7a6a55",beard:"#cfc8c0",fit:"gala",top:"#94836a",trim:"#5b4a38",bw:.28,sad:1},hawi:{sk:En,hat:"fez",hatc:"#b0202a",must:"thick",mc:"#1f1210",fit:"suit",top:"#702c94",tie:"#f3bf4a",pants:"#2a1a3a",bw:.3,hair:"low",hc:"#1f1210"},drum:{sk:ds,hat:"imma",hatc:"#f7ecd0",must:"thick",mc:"#2a1512",fit:"gala",top:"#f3e6cc",trim:"#a8302a",bw:.32},miz:{sk:En,hat:"imma",hatc:"#f7ecd0",must:"thin",mc:"#2a1512",fit:"gala",top:"#3f8a62",trim:"#f3bf4a",bw:.3},kid:{sk:_n,hair:"short",hc:"#2e1510",fit:"tee",top:"#e04a30",short:1,pants:"#2f6f9c",bw:.27,h:.68},x1:{sk:An,fem:1,hij:"#e58aa8",hij2:"#fff1d6",fit:"gown",top:"#6452a0",trim:"#f3e2b0",bw:.28},x2:{sk:En,hair:"sides",hc:"#2a1a14",beard:"#2a1a14",fit:"shirt",top:"#d2aa4c",trim:"#5b2f1c",pants:"#3a3a48",bw:.34},x3:{sk:xa,fem:1,hair:"bob",hc:"#1f1210",fit:"tee",top:"#e85c80",short:1,pants:"#3f5a8a",bw:.25,ear:"#ffd34d",shoe:"#ffffff"},x4:{sk:An,fem:1,hij:"#f4efe6",hij2:"#d8c8a8",gl:"#6b4a2a",fit:"gown",top:"#435a70",trim:"#c9b48a",bw:.33},x5:{sk:_n,hat:"cap",hatc:"#c9302f",hair:"sides",hc:"#2a1512",fit:"tee",top:"#38477a",short:1,pants:"#8a7a5a",shoe:"#f0f0ea",bw:.28},x6:{sk:An,hair:"slick",hc:"#2a1a14",must:"thick",mc:"#2a1a14",fit:"suit",top:"#46708e",tie:"#c9a24a",pants:"#2f4458",bw:.3},x7:{sk:xa,fem:1,hair:"curly",hc:"#8a3a1c",fit:"shirt",top:"#3fae94",trim:"#fff1d6",pants:"#4a3a5a",bw:.26,ear:"#f5c04a",gl:"#2a1a26"},x8:{sk:En,hair:"short",hc:"#14100e",fit:"tee",top:"#f5c93f",stripe:"#2f2f3a",short:1,pants:"#3a4a6a",shoe:"#ffffff",bw:.27},star:{sk:An,hair:"slick",hc:"#1a1210",gl:"dark",must:"thin",mc:"#1a1210",fit:"suit",top:"#f7f1e2",tie:"#c22f22",pants:"#f1e9d6",shoe:"#2a1a12",bw:.3,rose:1,h:1.05},sup:{sk:_n,hat:"cap",hatc:"#6b3416",hair:"sides",hc:"#2a1512",must:"thin",mc:"#2a1512",fit:"shirt",top:"#d2933c",trim:"#fff1d6",pants:"#4a3a2a",bw:.3},gam:{sk:An,fem:1,hij:"#c9427a",hij2:"#ffe9b0",gl:"#8a5a2a",fit:"gown",top:"#2f7480",trim:"#f3bf4a",bw:.33},ara:{sk:En,hat:"wool",hatc:"#2f86ba",must:"thick",mc:"#4a3a30",fit:"shirt",top:"#e04a30",trim:"#ffe36a",pants:"#3a3a5a",bw:.3},gas:{sk:_n,hat:"cap",hatc:"#e06a2a",hair:"sides",hc:"#2a1512",must:"thick",mc:"#2a1512",fit:"shirt",top:"#4378b4",trim:"#fff1d6",pants:"#2f3a5c",bw:.31},roba:{sk:En,hat:"wool",hatc:"#5a6a7a",must:"thin",mc:"#8a8078",stub:1,fit:"shirt",top:"#86754f",pants:"#4a4038",bw:.3},karo:{sk:ds,hat:"imma",hatc:"#f3ecd8",must:"thick",mc:"#2a1512",fit:"gala",top:"#3f9a62",trim:"#f3e2b0",bw:.32},veg:{sk:_n,hat:"wool",hatc:"#a8302a",must:"thick",mc:"#4a3a30",fit:"gala",top:"#d4954e",trim:"#5b2f1c",bw:.32},erk:{sk:En,hat:"fez",hatc:"#b0202a",hair:"low",hc:"#1f1210",must:"thick",mc:"#1f1210",fit:"gala",top:"#fbf4e4",trim:"#c9302f",bw:.3},fol:{sk:An,fem:1,hij:"#f7f3ea",hij2:"#f0a0b8",fit:"gown",top:"#4fa85c",trim:"#fff1d6",bw:.3},candy:{sk:_n,hat:"cap",hatc:"#f27fb0",hair:"sides",hc:"#2a1512",fit:"tee",top:"#fff1f6",stripe:"#f27fb0",short:1,pants:"#5b6a8a",bw:.29},oil:{sk:En,hat:"wool",hatc:"#5b7a4a",beard:"#4a3a30",fit:"gala",top:"#6f8296",trim:"#2f3a4a",bw:.32},lift:{sk:ds,hat:"imma",hatc:"#f7ecd0",beard:"#e8e2da",fit:"gala",top:"#b85680",trim:"#fff1d6",bw:.3},samir:{sk:_n,hair:"fade",hc:"#241410",must:"thin",mc:"#241410",fit:"vest",vest:"#1f7a66",top:"#fff3dc",pants:"#3a2c28",bw:.3},dahab:{sk:ds,hat:"wool",hatc:"#2f3a5c",stub:1,hair:"low",hc:"#2a1512",fit:"shirt",top:"#8a3a2c",trim:"#f3bf4a",pants:"#3a3a48",bw:.32},awatef:{sk:An,fem:1,hij:"#2f6f9c",hij2:"#ffe9b0",gl:"#2a1a26",fit:"suit",top:"#a8436a",tie:"#fff1d6",pants:"#2f2a3c",bw:.28},bol:{sk:_n,hat:"cap",hatc:"#f2b22c",hair:"low",hc:"#2a1512",fit:"tee",top:"#e0562e",stripe:"#ffe36a",short:1,pants:"#33415a",shoe:"#ffffff",bw:.27}},xf=(i,t,e)=>new G(i,t,e),Wn=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),va=["root","spine","head","pup","lid","brow","jaw","aL","fL","aR","fR","tL","sL","tR","sR"],Vx=Object.fromEntries(va.map((i,t)=>[i,t])),Eh=class{constructor(){this.g=[]}add(t,e,n,s={}){t=(t.index,t),s.r&&t.rotateZ(s.r[2]||0).rotateX(s.r[0]||0).rotateY(s.r[1]||0),s.p&&t.translate(...s.p),(!t.attributes.normal||s.n)&&t.computeVertexNormals();let r=t.attributes.position.count,a=new Float32Array(r*3),o=new Uint8Array(r*4),l=new Float32Array(r*4),c=new Float32Array(r),d=new Float32Array(r),p=new Dt(e),u=s.c2&&new Dt(s.c2),h=t.attributes.position;for(let f=0;f<r;f++){let y=h.getX(f),g=h.getY(f),_=h.getZ(f),M=u&&s.pat(y,g,_)?u:p;a[f*3]=M.r,a[f*3+1]=M.g,a[f*3+2]=M.b,c[f]=s.ol??.013,d[f]=s.gloss||0,(typeof n=="string"?[[n,1]]:n(y,g,_)).forEach(([T,C],x)=>{o[f*4+x]=Vx[T],l[f*4+x]=C})}return t.setAttribute("color",new De(a,3)),t.setAttribute("skinIndex",new De(o,4)),t.setAttribute("skinWeight",new De(l,4)),t.setAttribute("ol",new De(c,1)),t.setAttribute("gl",new De(d,1)),t.deleteAttribute("uv"),this.g.push(t),this}done(){return _a(this.g)}},Xt=(i,t,e,n=16,s=12)=>new $e(1,Ke(n),Ke(s,5)).scale(i,t,e),Rn=(i,t,e=14,n=7)=>new bi(new Gn(i.map(s=>xf(...s))),Ke(e,3),t,Ke(n,4)),mf=(i,t=22)=>new ri(new si(i.map(e=>new ht(...e))).getPoints(Ke(18,9)),Ke(t,12)),Ah=(i,t,e,n,s=1)=>{let r=new cn(1,1,n,Ke(12,8),Ke(14,9),!0).translate(0,-n/2,0),a=r.attributes.position;for(let o=0;o<a.count;o++){let l=-a.getY(o)/n,c=l<.5?i+(t-i)*l*2:t+(e-t)*(l*2-1);a.setX(o,a.getX(o)*c),a.setZ(o,a.getZ(o)*c)}return r.computeVertexNormals(),r},yf=new oi({vertexColors:!0,roughness:.62,metalness:0});yf.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float gl;varying float vGl;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGl=gl;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vGl;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.12,vGl);").replace("#include <opaque_fragment>",`float rimL=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.);outgoingLight+=diffuseColor.rgb*rimL*.45*vec3(1.,.86,.66);
#include <opaque_fragment>`)};var vf=new ke({color:"#2b120e",side:Ge});vf.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float ol;`).replace("#include <begin_vertex>","vec3 transformed=position+normal*ol;")};var Sa={},Ht=.74;var ya=1.42;function Hx(i){let t=zl[i],e=new Eh,n=t.fem,s=t.bw,r=t.sk,a="#"+new Dt(r).multiplyScalar(.8).getHexString(),o=t.fit==="gown"||t.fit==="gala",l="#23100e",c=.74,d,p=t.stripe?{c2:t.stripe,pat:(L,Y)=>(Y*9%1+1)%1<.42}:{};d=(L,Y)=>{let z=Wn(Ht+.02,Ht+.22,Y);return[["root",1-z],["spine",z]]};let u=t.dots?{c2:t.dots,pat:(L,Y,z)=>{let tt=Math.atan2(L,z)*4.2,rt=Y*11;return Math.hypot((tt%1+1)%1-.5,(rt%1+1)%1-.5)<.24}}:{},h=s*.5,f=t.pants||"#33415a",y=L=>(Y,z)=>{let tt=Wn(.44,.32,z);return[["t"+L,1-tt],["s"+L,tt]]};for(let[L,Y]of[["L",1],["R",-1]])o?e.add(Ah(.08,.075,.07,.66),t.fit==="gala"?"#f1e8d8":"#4a3a40",y(L),{p:[Y*h,Ht,0]}):e.add(Ah(.135,.115,.1,.68),f,y(L),{p:[Y*h,Ht+.02,0]}),e.add(Xt(.105,.075,.17,14,10),t.shoe||"#3a2018","s"+L,{p:[Y*h*1.04,.072,.06],gloss:.5}),e.add(Xt(.108,.026,.175,14,6),"#efe3cf","s"+L,{p:[Y*h*1.04,.026,.062],ol:.008});if(o){let L=s*(t.wide?2:n?1.28:1.1),Y=(z,tt,rt)=>{let dt=z>0?"L":"R",it=Math.min(1,Math.abs(z)/(s*.5))*.5+.5,Rt=Wn(Ht+.04,Ht-.2,tt),Qt=Wn(.46,.26,tt),Lt=dt==="L"?"R":"L",ce=Rt*(1-Qt),fe=Rt*Qt;return[["root",1-Rt],["t"+dt,ce*it+1e-4],["s"+dt,fe*it],["t"+Lt,(ce+fe)*(1-it)]]};e.add(mf([[L*1.06,.1],[L,.22],[s*1.08,.5],[s*1.05,Ht],[s*1,Ht+.16]],26).scale(1,1,.9),t.top,Y,u),t.apron&&e.add(new ri([[L*1,.3],[s*1.12,.5],[s*1.09,Ht],[s*1.07,Ht+.16],[s*.97,Ht+.32],[s*1.05,Ht+.42]].map(z=>new ht(...z)),14,-.72,1.44).scale(1,1,.92),t.apron,(z,tt,rt)=>tt>Ht+.04?d(z,tt):Y(z,tt,rt)),e.add(new ae(L*1.05,.02,6,26).rotateX(Math.PI/2),t.trim,Y,{p:[0,.11,0],ol:.008})}else e.add(Xt(s*.98,.15,.2),f,"root",{p:[0,Ht+.04,0]});let g=mf([[.001,Ht-.04],[s*.92,Ht],[s*1.02,Ht+.16],[s*(n?.92:1.02),Ht+.32],[s*1.02,Ht+.46],[s*.78,Ht+.57],[.1,Ht+.64]],26).scale(1,1,c);e.add(g,t.top,d,t.dots?u:p);let _=L=>s*c*(L>Ht+.46?.9:1.02);if(t.fit==="vest"){let L=new ri(new si([[s*.96,Ht-.03],[s*1.05,Ht+.16],[s*1.05,Ht+.32],[s*1.05,Ht+.46],[s*.84,Ht+.56]].map(Y=>new ht(...Y))).getPoints(12),26,.34,Math.PI*2-.68).scale(1,1,c+.02);e.add(L,t.vest,d);for(let Y=0;Y<3;Y++)e.add(Xt(.017,.017,.012,8,6),"#ffc83a",d,{p:[0,Ht+.1+Y*.12,_(1)+.012],ol:.005,gloss:1});e.add(new Te(.2,.3,.03,2,3,1),"#fff8ea",d,{p:[s*.75,Ht-.04,.19],r:[0,.5,.05],c2:"#1f9c8e",pat:(Y,z)=>z<Ht-.09&&z>Ht-.19})}if(t.fit==="suit"){e.add(new Ye(.1,.3,3).rotateX(Math.PI),"#fff6e6",d,{p:[0,Ht+.44,_(1)-.03],ol:.006}),e.add(new Ye(.035,.26,4).rotateX(Math.PI),t.tie||"#24a59c",d,{p:[0,Ht+.42,_(1)+.035],ol:.006});for(let L of[-1,1])e.add(new Te(.075,.32,.02),"#"+new Dt(t.top).multiplyScalar(.8).getHexString(),d,{r:[-.05,0,L*.3],p:[L*.095,Ht+.43,_(1)+.015],ol:.006});for(let L=0;L<2;L++)e.add(Xt(.016,.016,.01,8,6),l,d,{p:[0,Ht+.1+L*.11,_(1)+.01],ol:0})}if(t.fit==="shirt"||t.fit==="gala"){e.add(new Te(.055,.4,.015),t.trim||"#ffffff",d,{p:[0,Ht+.36,_(1)+.008],ol:.005});for(let L=0;L<3;L++)e.add(Xt(.013,.013,.01,8,6),"#fff",d,{p:[0,Ht+.24+L*.1,_(1)+.02],ol:0})}if(t.apron&&e.add(new Te(.17,.13,.02),"#ecd29a",d,{p:[0,Ht+.12,s*.99+.012],ol:.006}),t.fit==="track"){e.add(new Te(.022,.5,.015),"#fff",d,{p:[0,Ht+.3,_(1)+.008],ol:.004});for(let L of[-1,1])e.add(new Te(.06,.5,.02),"#ff4f93",d,{r:[0,L*.5,0],p:[L*s*.62,Ht+.28,s*c*.84],ol:0});e.add(new ae(.1,.035,7,18).rotateX(Math.PI/2),"#ffe36a",d,{p:[0,Ht+.6,0],ol:.006})}if(t.rose)for(let L=0;L<5;L++)e.add(Xt(.022,.022,.015,8,6),"#e0304a",d,{p:[s*.52+Math.cos(L*1.26)*.02,Ht+.42+Math.sin(L*1.26)*.02,s*c*.9+.02],ol:.003});let M=s*1,A=Ht+.49,T=.56;for(let[L,Y]of[["L",1],["R",-1]]){let z=(rt,dt)=>{let it=Wn(A-T*.4,A-T*.6,dt);return[["a"+L,1-it],["f"+L,it]]},tt=t.thin?.85:1;e.add(Xt(.1*tt,.1,.1*tt),t.top,"a"+L,{p:[Y*M,A,0],...p}),e.add(Ah(.097*tt,.085*tt,.078*tt,T),t.top,z,{p:[Y*M,A,0],...t.short?{c2:r,pat:(rt,dt)=>dt<A-.23}:p}),e.add(Xt(.083,.09,.07,14,10),r,"f"+L,{p:[Y*M,A-T-.05,0]}),e.add(Xt(.026,.05,.028,8,6),r,"f"+L,{r:[.5,0,0],p:[Y*M-Y*.03,A-T-.05,.07],ol:.008});for(let rt=0;rt<4;rt++)e.add(new Gr(.021,.06,3,7),r,"f"+L,{p:[Y*M,A-T-.13,-.045+rt*.03],ol:.008})}let C=n?.235:t.thin?.215:.245,x=n?.3:t.thin?.36:.34,m=.24,v=ya+x*.92,E="head",D=L=>n?1-.3*Wn(.1,-1,L):1-.44*Wn(.25,-1,L)+.05*Wn(-.2,.5,L),R=new $e(1,Ke(30),Ke(24)),N=R.attributes.position;for(let L=0;L<N.count;L++){let Y=N.getY(L),z=D(Y);N.setXYZ(L,N.getX(L)*z*C,Y*x,N.getZ(L)*(z*.6+.4)*m)}R.computeVertexNormals(),e.add(R,r,E,{p:[0,v,0],...t.stub?{c2:a,pat:(L,Y,z)=>Y<v-x*.42&&z>-.02}:{}}),e.add(new cn(.085,.1,.2,12),r,E,{p:[0,ya-.03,0]});let P=(L,Y)=>{let z=(Y-v)/x,tt=D(z),rt=Math.sqrt(Math.max(0,1-z*z)),dt=Math.min(.98,Math.abs(L)/(rt*tt*C+1e-4));return Math.sqrt(1-dt*dt)*rt*(tt*.6+.4)*m};if(!t.hij)for(let L of[-1,1])e.add(Xt(.05,.075,.035),r,E,{p:[L*(C+.012),v-.02,0]}),e.add(Xt(.026,.042,.02,10,8),a,E,{p:[L*(C+.03),v-.02,.022],ol:0});let B=v+.035,V=.098;if(t.eye==="happy")for(let L of[-1,1])e.add(Rn([[L*V-.055,B-.015,P(V,B)+.012],[L*V,B+.035,P(V,B)+.02],[L*V+.055,B-.015,P(V,B)+.012]],.013),l,E,{ol:0});else for(let L of[-1,1]){let Y=P(V,B);if(e.add(Xt(.073,.086,.04,18,14),"#fffdf6",E,{p:[L*V,B,Y-.002],ol:.009,gloss:1}),e.add(Xt(.036,.042,.018,14,10),"#5a2c12","pup",{p:[L*(V-.008),B-.004,Y+.027],ol:0,gloss:1}),e.add(Xt(.02,.024,.014,10,8),"#120706","pup",{p:[L*(V-.008),B-.004,Y+.037],ol:0,gloss:1}),e.add(Xt(.011,.012,.008,8,6),"#ffffff","pup",{p:[L*(V-.008)+.013,B+.014,Y+.047],ol:0}),e.add(new $e(1,16,8,0,Math.PI*2,0,Math.PI*.5).scale(.08,.09,.052),n?"#b0607a":a,"lid",{p:[L*V,B+(t.sad?.004:.03),Y-.002],ol:.002}),n)for(let z=0;z<3;z++)e.add(Rn([[L*(V+.045+z*.012),B+.05-z*.017,Y+.015],[L*(V+.085+z*.012),B+.085-z*.022,Y+.01]],.006,3,5),l,E,{ol:0})}for(let L of[-1,1]){let Y=B+.125,z=P(V,Y)+.014,tt=t.sad?-.02:.015;e.add(Rn([[L*.035,Y-tt-.005,P(.035,Y)+.014],[L*V,Y+.02,z],[L*(V+.075),Y-.012+(t.sad?-.02:0),P(V+.075,Y)+.012]],n?.012:.021),t.beard&&!t.hair?t.beard:t.hair==="sides"?t.hc:t.hc||l,"brow",{ol:.005})}e.add(Xt(n?.036:.058,n?.05:.07,n?.045:.07,14,12),"#"+new Dt(r).lerp(new Dt("#e8604a"),.24).getHexString(),E,{p:[0,B-.085,P(0,B-.085)+.025],ol:.008});for(let L of[-1,1])e.add(Xt(.05,.036,.012,12,8),"#"+new Dt(r).lerp(new Dt("#f0523c"),.32).getHexString(),E,{p:[L*.135,B-.11,P(.135,B-.11)-.002],ol:0});let X=B-(n?.175:.2),q=P(0,X);if(n?e.add(Rn([[-.06,X+.006,P(.06,X)+.006],[0,X-.018,q+.012],[.06,X+.012,P(.06,X)+.006]],.018),"#d42c3c","jaw",{ol:.004}):t.sad?e.add(Rn([[-.065,X-.02,P(.065,X)+.006],[0,X+.01,q+.01],[.065,X-.02,P(.065,X)+.006]],.011),l,"jaw",{ol:0}):(e.add(new $e(1,18,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5).scale(.078,.062,.03),"#5a1016","jaw",{p:[0,X+.022,q-.002],ol:.008}),e.add(new Te(.13,.022,.016),"#fffdf6","jaw",{p:[0,X+.012,q+.02],ol:0})),t.must){let L=t.must==="thick"?.032:.016;for(let Y of[-1,1])e.add(Rn([[0,X+.062,q+.035],[Y*.05,X+.062,P(.05,X)+.032],[Y*.105,X+.035,P(.1,X)+.012]],L),t.mc,E,{ol:.007})}if(t.beard){let L=new $e(1,Ke(26),Ke(14),0,Math.PI*2,Math.PI*.5,Math.PI*.5),Y=L.attributes.position;for(let z=0;z<Y.count;z++){let tt=Y.getY(z),rt=Y.getZ(z),dt=D(tt*.9);Y.setXYZ(z,Y.getX(z)*dt*C*1.12,tt*x*.98,rt*m*(rt>0?1.12:.9))}L.computeVertexNormals(),e.add(L,t.beard,E,{p:[0,X+.05,.004]});for(let z of[-1,1])e.add(Rn([[0,X+.072,q+.05],[z*.06,X+.07,q+.035],[z*.12,X+.03,P(.12,X)+.025]],.034),t.beard,E,{ol:.007});e.add(Xt(.05,.022,.016),"#7a1c1c","jaw",{p:[0,X+.012,q+.045],ol:.006})}if(t.gl)for(let L of[-1,1]){let Y=P(V,B)+.05;t.gl==="dark"&&e.add(Xt(.092,.078,.02,16,10),"#15101c",E,{p:[L*V,B,Y],ol:.006,gloss:1}),e.add(new ae(.086,.012,7,24),t.gl==="dark"?"#f3bf4a":t.gl,E,{p:[L*V,B,Y],ol:.004,gloss:.7}),e.add(Rn([[L*.18,B+.01,Y-.01],[L*(C+.02),B+.01,.02]],.009,3,5),t.gl==="dark"?"#f3bf4a":t.gl,E,{ol:0}),L>0&&e.add(Rn([[-.02,B,Y],[.02,B,Y]],.01,3,5),t.gl==="dark"?"#f3bf4a":t.gl,E,{ol:0})}let w=(L,Y=1.06,z=t.hc,tt=0)=>{let rt=new $e(1,Ke(26),Ke(14),0,Math.PI*2,0,L),dt=rt.attributes.position;for(let it=0;it<dt.count;it++){let Rt=dt.getY(it),Qt=D(Rt),Lt=dt.getZ(it);dt.setXYZ(it,dt.getX(it)*Qt*C*Y,Rt*x*Y,Lt*(Qt*.6+.4)*m*Y-(Lt>0?tt:0))}return rt.computeVertexNormals(),e.add(rt,z,E,{p:[0,v,0]})},F=7,k=()=>(F=F*16807%2147483647)/2147483647;if(t.hair==="curly"){w(Math.PI*.38,1.05);for(let L=0;L<34;L++){let Y=k()*6.283,z=.28+k()*.95,tt=Math.sin(z),rt=Math.cos(z);Math.sin(Y)>.3&&tt<.7||e.add(Xt(.082+k()*.03,.075+k()*.025,.082+k()*.02,10,8),t.hc,E,{p:[Math.cos(Y)*rt*C*1.1,v+tt*x*1,Math.sin(Y)*rt*m*1.06],ol:.01})}e.add(Xt(.1,.075,.08,12,10),t.hc,E,{p:[.05,v+x*.8,m*.72]}),e.add(Xt(.085,.07,.07,12,10),t.hc,E,{p:[-.09,v+x*.78,m*.66]})}if(t.hair==="low"||t.hair==="fade"){w(Math.PI*(t.hair==="fade"?.34:.3),1.045);for(let L of[-1,1])e.add(Xt(.02,.1,.1,10,8),t.hc,E,{p:[L*C*.985,v+.08,-.06],ol:.004});e.add(Xt(.19,.18,.08),t.hc,E,{p:[0,v+.05,-m*.86]})}if(t.hair==="updo"){w(Math.PI*.4,1.1),e.add(Xt(.17,.15,.16),t.hc,E,{p:[0,v+x*1.12,-.07]}),e.add(Xt(.1,.07,.1),t.hc,E,{p:[.05,v+x*1.42,-.06]}),e.add(Xt(.2,.07,.09),t.hc,E,{r:[0,0,.3],p:[.06,v+x*.74,m*.7]}),e.add(Xt(.1,.06,.07),t.hc,E,{r:[0,0,-.5],p:[-.13,v+x*.72,m*.62]});for(let L of[-1,1])e.add(Rn([[L*C*.95,v+.12,.1],[L*C*1.06,v-.05,.11],[L*C*.98,v-.2,.1]],.022,8,6),t.hc,E,{ol:.006})}if(t.flower)for(let L=0;L<6;L++)e.add(Xt(.042,.042,.025,9,7),L?"#ff5a86":"#ffd34d",E,{p:[C*.86+(L?Math.cos(L*1.257)*.05:0),v+x*.78+(L?Math.sin(L*1.257)*.05:0),m*.5+(L?0:.025)],ol:.005});if(t.ear)for(let L of[-1,1])e.add(t.hij?Xt(.03,.04,.02,9,7):new ae(.036,.011,6,16),t.ear,E,{p:[L*(C+(t.hij?.075:.02)),v-.13,.06],ol:.004,gloss:1});if(t.band&&e.add(new ae(C*1.12,.03,7,26).rotateX(Math.PI/2-.12),t.band,E,{p:[0,v+x*.5,0],ol:.006}),t.veil){e.add(new ri([[.31,-.62],[.3,-.3],[.27,.05],[.2,.28],[.02,.36]].map(L=>new ht(...L)),18,Math.PI*.52,Math.PI*.96),"#ffffff",E,{p:[0,v+.06,-.03],ol:.006});for(let L=0;L<7;L++)e.add(Xt(.03,.034,.03,8,6),L%2?"#fff6d8":"#ffd96a",E,{p:[Math.cos(L/6*Math.PI)*C*.95,v+x*.72+Math.sin(L/6*Math.PI)*.08,.1],ol:.004,gloss:1})}if(t.hat==="cap"&&(w(Math.PI*.42,1.13,t.hatc),e.add(Xt(.19,.022,.16,18,8),"#"+new Dt(t.hatc).multiplyScalar(.82).getHexString(),E,{r:[.12,0,0],p:[0,v+x*.36,m*1.12]}),e.add(Xt(.025,.02,.025,8,6),"#fff1d6",E,{p:[0,v+x*1.13,0],ol:.005})),t.hat==="fez"&&(e.add(new cn(.15,.2,.24,Ke(22),1),t.hatc,E,{r:[-.06,0,.05],p:[0,v+x*.98,-.01]}),e.add(Rn([[0,v+x*1.33,0],[.12,v+x*1.34,.02],[.2,v+x*1.05,.03]],.012,8,5),"#1a1210",E,{ol:0}),e.add(Xt(.02,.045,.02,8,6),"#1a1210",E,{p:[.2,v+x*.97,.03],ol:0})),t.hair==="short"){w(Math.PI*.36,1.07),e.add(Xt(.19,.08,.1),t.hc,E,{p:[.02,v+x*.82,m*.55]});for(let L of[-1,1])e.add(Xt(.03,.12,.13),t.hc,E,{p:[L*C*.99,v+.1,-.07]});e.add(Xt(.2,.2,.1),t.hc,E,{p:[0,v+.06,-m*.85]})}if(t.hair==="slick"&&(w(Math.PI*.37,1.09),e.add(Xt(.2,.1,.13),t.hc,E,{r:[-.3,0,.1],p:[.02,v+x*.9,m*.3]}),e.add(Xt(.2,.22,.1),t.hc,E,{p:[0,v+.06,-m*.85]})),t.hair==="sides"){for(let L of[-1,1])for(let Y=0;Y<4;Y++)e.add(Xt(.05,.06,.06,10,8),t.hc,E,{p:[L*C*1.02,v+.02+Y*.045,-.1+Y%2*.06],ol:.009});for(let L=0;L<3;L++)e.add(Rn([[-.1+L*.02,v+x*.93,0],[0,v+x*1.1+L*.03,.02],[.1+L*.02,v+x*.98,0]],.009,6,5),t.hc,E,{ol:.004})}if(t.hair==="bob"){w(Math.PI*.4,1.1,t.hc,0);for(let L of[-1,1])e.add(Xt(.085,.24,.16),t.hc,E,{p:[L*C*1,v-.03,-.03]});e.add(Xt(.25,.3,.14),t.hc,E,{p:[0,v-.02,-m*.7]}),e.add(Xt(.2,.07,.09),t.hc,E,{r:[0,0,.25],p:[.05,v+x*.72,m*.72]})}if(t.hij){let L=new $e(1,Ke(32),Ke(26)),Y=L.attributes.position;for(let z=0;z<Y.count;z++){let tt=Y.getX(z),rt=Y.getY(z),dt=Y.getZ(z),it=Math.hypot(tt/.74,(rt+.02)/.8),Rt=dt>0?Wn(1.12,.86,it):0,Qt=1+.16*Wn(0,-1,rt);Y.setXYZ(z,tt*C*1.3*Qt,rt*x*1.22+(rt<0?rt*.06:0),dt*m*1.3*(1-Rt*.82)*Qt)}L.computeVertexNormals(),e.add(L,t.hij,E,{p:[0,v+.005,-.012]}),e.add(new ae(1,.1,8,26,Math.PI*.9).rotateZ(Math.PI*.05).scale(C*.88,x*.86,.28),t.hij2,E,{p:[0,v+0,m*.55],ol:.007}),e.add(new ae(.17,.085,10,24).rotateX(Math.PI/2-.2).scale(1.12,1,.9),t.hij,"spine",{p:[0,ya-.03,.015]}),e.add(new ae(.2,.06,8,24).rotateX(Math.PI/2-.3),"#"+new Dt(t.hij).multiplyScalar(.86).getHexString(),"spine",{p:[0,ya-.1,.01]})}if(t.hat==="imma"){for(let L=0;L<4;L++)e.add(new ae(.2-L*.022,.072,9,26).rotateX(Math.PI/2+(L%2?.13:-.12)).rotateY(L),L%2?"#"+new Dt(t.hatc).multiplyScalar(.93).getHexString():t.hatc,E,{p:[0,v+x*.52+L*.072,-.005],ol:.009});e.add(Xt(.17,.1,.17),t.hatc,E,{p:[0,v+x*.52+.27,0]})}t.hat==="wool"&&(w(Math.PI*.4,1.12,t.hatc),e.add(new ae(.245,.04,9,26).rotateX(Math.PI/2-.08),"#"+new Dt(t.hatc).multiplyScalar(.8).getHexString(),E,{p:[0,v+x*.34,0]}));let K=e.done();return K.computeBoundingSphere(),K.boundingSphere.radius=3,{geo:K,hc:v,hy:x,hx:C,J:{spine:[0,Ht+.1,0],head:[0,ya,0],pup:[0,0,0],lid:[0,B+.03,P(V,B)],brow:[0,B+.12,.2],jaw:[0,X+.02,q],aL:[M,A,0],aR:[-M,A,0],fL:[M,A-T/2,0],fR:[-M,A-T/2,0],tL:[h,Ht,0],tR:[-h,Ht,0],sL:[h,.38,0],sR:[-h,.38,0]},o:t,tris:K.index.count/3}}var Ma={ready:{aL:[-1,0,.2],fL:[-1.7,0,-.2],aR:[-.8,0,-.25],fR:[-1.9,0,.2],spine:[.08,.35,0],tL:[-.25],sL:[.3],tR:[.2],sR:[.3]},punch:{aL:[-.8,0,.2],fL:[-1.8,0,-.2],aR:[-1.55,.1,-.05],fR:[-.05],spine:[.22,-.45,0],tL:[-.45],sL:[.35],tR:[.35],sR:[.15]},slip:{aL:[-.8,0,.2],fL:[-1.8],aR:[-2.7,0,-.2],fR:[-.5],spine:[-.12,-.2,0],tL:[-.4],sL:[.3],tR:[.3],sR:[.2]},block:{aL:[-1.5,0,.1],fL:[-1.9,0,-.55],aR:[-1.5,0,-.1],fR:[-1.9,0,.55],spine:[.18,0,0],head:[.15]},hurt:{aL:[-.5,0,1.3],fL:[-.6],aR:[-.4,0,-1.2],fR:[-.7],spine:[-.4,.3,.1],head:[-.35,.4,.2],tL:[-.4],sL:[.5],tR:[.1],sR:[.2]}};for(let i in Ma)for(let t in Ma[i])for(;Ma[i][t].length<3;)Ma[i][t].push(0);var Bl={spine:"root",head:"spine",pup:"head",lid:"head",brow:"head",jaw:"head",aL:"spine",aR:"spine",fL:"aL",fR:"aR",tL:"root",tR:"root",sL:"tL",sR:"tR"},Ri=class extends Le{constructor(t){super();let e=Sa[t]=Sa[t]||Hx(t),n=this.b={};this.k=t,this.tris=e.tris;let s={root:[0,0,0],...e.J};va.forEach(a=>{n[a]=new $s,n[a].rotation.order="YXZ"}),va.forEach(a=>{if(Bl[a]){n[Bl[a]].add(n[a]);let o=s[a],l=s[Bl[a]];n[a].position.set(o[0]-l[0],o[1]-l[1],o[2]-l[2])}}),n.root.updateMatrixWorld(!0);let r=new Or(va.map(a=>n[a]));this.m=new Js(e.geo,yf),this.m.add(n.root),this.m.bind(r,new qt),this.m.castShadow=!0,this.m.receiveShadow=!0,this.l=new Js(e.geo,vf),this.l.bind(r,new qt),this.l.frustumCulled=this.m.frustumCulled=!1,this.add(this.m,this.l),this.scale.setScalar(e.o.h||1),this.ry0={head:n.head.position.y,root:0},this.pose="stand",this.ph=Math.random()*6,this.sp=0,this.t=Math.random()*9,this.look=null,this.blink=2+Math.random()*3,this.talk=0,this.R={},va.forEach(a=>this.R[a]=[0,0,0]),this.y=0,this.lean=0}hold(t,e,n){let s=t==="root"?[0,0,0]:Sa[this.k].J[t],r=Bl[t];return e.position.set(n[0]-s[0],n[1]-s[1],n[2]-s[2]),this.b[t].add(e),e}step(t){let e=this.b,n={},s=this.t+=t,r=Math.sin,a=this.pose==="sit",o=(h,f=0,y=0,g=0)=>n[h]=[f,y,g],l=0,c=9,d=r(s*1.7)*.02;o("spine",d),o("head",-d+r(s*.6)*.03,r(s*.43)*.12,r(s*.5)*.03),o("aL",.05,0,.14+d),o("aR",.05,0,-.14-d),o("fL",-.22),o("fR",-.22),o("tL"),o("tR"),o("sL"),o("sR");let p=Math.min(1,this.sp/1.2);if(p>.02&&!a){this.ph+=t*this.sp*3.5;let h=this.ph,f=r(h),y=Math.cos(h),g=.62*p;c=22,o("tL",-f*g),o("tR",f*g),o("sL",Math.max(0,y)*1*p),o("sR",Math.max(0,-y)*1*p),o("aL",f*g*.85,0,.12),o("aR",-f*g*.85,0,-.12),o("fL",-.35-Math.max(0,-f)*.5*p),o("fR",-.35-Math.max(0,f)*.5*p),o("spine",.07*p,f*.09,0),o("head",-.05,-f*.06,r(h*2)*.02),l=Math.abs(y)*.035*p-.015,this.b.root.rotation.z=y*.025*p}else this.b.root.rotation.z*=.9;if(a)if(l=-.27,o("tL",-1.5,.12),o("tR",-1.5,-.12),o("sL",1.45),o("sR",1.45),o("spine",.04+d),this.act==="wait")o("aL",-.75,0,.22),o("fL",-.85),o("aR",-.75,0,-.22),o("fR",-.85+r(s*6)*.06);else if(this.act==="call")o("aR",-2.7,0,-.25),o("fR",-.35+r(s*9)*.28),o("aL",-.7,0,.2),o("fL",-.9);else if(this.act==="drink"){let h=Wn(.3,.7,r(s*.9)*.5+.5);o("aR",-.6-h*.55,0,-.15),o("fR",-.9-h*1.15,.35*h),o("head",-.12*h),o("aL",-.6,0,.25),o("fL",-.9)}else o("aL",-.55,0,.15),o("fL",-.8),o("aR",-.6+r(s*2.1)*.2,0,-.3),o("fR",-1.1+r(s*3.3)*.3);if(this.tray&&(o("aR",-.75,0,-.55),o("fR",-1.95,0,.35)),this.act==="fan"&&(o("aR",-.9,.3,-.2),o("fR",-.8+r(s*11)*.4),o("spine",.3)),this.act==="wave"&&(o("aL",-.2,0,2.3),o("fL",-.3,0,r(s*7)*.35+.3),o("aR",.15,0,-.6),o("fR",-1.3,0,.9)),this.act==="dance"){let h=r(s*5.2),f=Math.cos(s*5.2),y=r(s*2.6);o("aL",-.2,0,2.2+h*.35),o("fL",-.5,0,.5+h*.3),o("aR",-.2,0,-2.2+h*.35),o("fR",-.5,0,-.5+h*.3),o("spine",.04,y*.3,h*.1),o("head",-.05,y*.2,-h*.12),o("tL",-Math.max(0,h)*.5,0,.06),o("sL",Math.max(0,h)*.8),o("tR",-Math.max(0,-h)*.5,0,-.06),o("sR",Math.max(0,-h)*.8),l=Math.abs(f)*.05-.03,c=16}if(this.act==="sing"){let h=r(s*3.4);o("aR",-1.05,.25,-.1),o("fR",-1.5,.3,.25),o("aL",-.3,0,1.2+h*.5),o("fL",-.5,0,.3),o("spine",-.03,h*.16,h*.06),o("head",-.14,h*.14,h*.08),l=Math.abs(r(s*3.4))*.02}if(this.act==="drum"){let h=r(s*10.4);o("aL",-.75,0,.3),o("fL",-1+h*.3,0,-.5),o("aR",-.75,0,-.3),o("fR",-1-h*.3,0,.5),o("spine",.03,0,r(s*5.2)*.07),l=Math.abs(r(s*5.2))*.04,c=24}if(this.act==="pipe"&&(o("aL",-1,-.25,.15),o("fL",-1.25,0,-.35),o("aR",-1.1,.25,-.15),o("fR",-1.25,0,.35),o("head",-.12,r(s*2.6)*.2),l=Math.abs(r(s*5.2))*.035),this.act==="box"){let h=r(s*5.2);o("aR",-2.6,0,-.35),o("fR",-.9,0,.3),o("aL",-.4,0,.9+h*.5),o("fL",-.9+h*.4),o("spine",.04,h*.2,h*.08),o("tL",-Math.max(0,h)*.4),o("sL",Math.max(0,h)*.7),o("tR",-Math.max(0,-h)*.4),o("sR",Math.max(0,-h)*.7),l=Math.abs(h)*.05-.02,c=16}if(this.act==="clap"||a&&this.clap){let h=Math.abs(r(s*7));o("aL",-1,-.1,.18),o("fL",-.95,0,-.35-h*.4),o("aR",-1,.1,-.18),o("fR",-.95,0,.35+h*.4),o("spine",0,r(s*3.5)*.08,r(s*3.5)*.05),c=22}if(this.act==="talk"&&(o("aR",-.7+r(s*2.3)*.25,0,-.35),o("fR",-1.2+r(s*3.7)*.4),o("aL",.1,0,.5),o("fL",-1.1,0,-.6),o("head",r(s*2.9)*.05,r(s*1.3)*.16,0)),this.act==="cards"&&(o("aL",-.62,0,.12),o("fL",-1.12,0,-.55),o("aR",-.62,0,-.12),o("fR",-1.12,0,.55)),this.act==="point"&&(o("aL",.12,0,.55),o("fL",-1.25,0,-.85),o("aR",-.5,0,-.5),o("fR",-2.05,0,.15)),this.act==="give"&&(o("aL",-1.15,0,.05),o("fL",-.35),o("spine",.2)),this.act==="show"&&(o("aL",-.4,0,1),o("fL",-1,0,.5),o("aR",-.35,0,-.35),o("fR",-1.5)),this.fig){let h=Ma[this.fig];c=40;for(let f in h)n[f]=h[f].slice();this.fig==="ready"&&(n.spine[1]+=r(s*4)*.05)}if(this.act==="hip"&&(o("aL",.15,0,.62),o("fL",-1.35,0,-.9),o("aR",-.35,0,-.2),o("fR",-1.9+r(s*3)*.12)),n.head[0]-=a?.3:.12,this.look){let h=this.worldToLocal(xf(this.look.x,1.5,this.look.z)),f=Math.max(-1,Math.min(1,Math.atan2(h.x,h.z)));n.head[1]+=f*.75,e.pup.position.x+=(f*.018-e.pup.position.x)*.2}let u=1-Math.exp(-t*c);for(let h in n){let f=this.R[h];for(let y=0;y<3;y++)f[y]+=(n[h][y]-f[y])*u;e[h].rotation.set(f[0],f[1],f[2])}this.y+=(l-this.y)*(1-Math.exp(-t*(p>.02?25:7))),e.root.position.y=this.y,this.blink-=t,this.blink<-.12&&(this.blink=1.5+Math.random()*4),e.lid.scale.y=this.blink<0?-1:.55,e.brow.position.y=zl[this.k]&&(0+this.browY||(this.browY=e.brow.position.y))+(this.act==="call"?.02:r(s*.8)*.006),e.jaw.scale.y=this.talk>0?.7+Math.abs(r(s*13))*.7:1,this.talk-=t}};var di=["minaret.2 dome.5 minaret.8 house.35 house.65","light.25 sail.5 sail.75 dome.9","pyr.3 pyr.55 pyr.75 palm.1 palm.92","tree.2 tree.35 house.5 tree.65 tree.8","pig.25 pig.4 tree.6 pig.8","dome.45 minaret.3 minaret.6 dome.75 house.15","sail.3 light.6 sail.8 palm.1","nile.5 house.2 minaret.4 palm.7 house.85","wheel.35 tree.6 palm.8 tree.15","sail.3 fort.65 palm.15 palm.9","light.5 sail.25 sail.75 ship.88","light.3 ship.65 sail.9 house.1","ship.4 sail.7 palm.12 palm.9","mount.3 ship.6 mount.85 light.15","palm.15 palm.3 palm.45 palm.7 palm.88","mount.25 mount.6 sail.8 mount.9","wheel.3 wheel.55 palm.8 palm.12","step.5 palm.2 palm.8","nile.5 palm.2 palm.35 minaret.7","fort.5 palm.2 nile.8 minaret.75","pylon.5 palm.15 palm.85","pylon.4 palm.7 mount.85","pylon.3 pylon.65 palm.1 palm.9","nub.2 nub.45 sail.65 palm.85","mount.2 sail.5 mount.8 sail.65","dune.3 palm.5 palm.6 dune.8","sail.3 mount.7 sail.5 light.9"];function Rh(i,t,e,n,s,r){let a=i.createLinearGradient(0,0,0,e);if((s?[[0,"#0d1238"],[.55,"#3a2560"],[1,"#c25a3c"]]:[[0,"#4fb2e2"],[.6,"#b9e2ea"],[1,"#ffe6b4"]]).forEach(([u,h])=>a.addColorStop(u,h)),i.fillStyle=a,i.fillRect(0,0,t,e),s)for(let u=0;u<120;u++)i.fillStyle=`rgba(255,246,214,${te()})`,i.fillRect(te()*t,te()*e*.6,2.5,2.5);if(i.fillStyle=s?"#fff3c4":"#fff6d0",i.beginPath(),i.arc(t*.7,90,s?34:44,0,7),i.fill(),!s)for(let u=0;u<9;u++){i.fillStyle="rgba(255,255,255,.7)";let h=te()*t,f=40+te()*130;for(let y=0;y<5;y++)i.beginPath(),i.ellipse(h+y*34-68,f+y%2*8,42,20,0,0,7),i.fill()}let o=s?"#3c2a56":"#c79a66",l=e,c=(u,h)=>{i.fillStyle=s?u:h},d=(...u)=>{i.beginPath(),u.forEach(([h,f],y)=>y?i.lineTo(h,f):i.moveTo(h,f)),i.fill()};if(r){let u=i.createLinearGradient(0,e*.62,0,e);u.addColorStop(0,s?"#2a3f7a":"#2f9cc4"),u.addColorStop(1,s?"#1b2857":"#5cc4cf"),i.fillStyle=u,i.fillRect(0,e*.66,t,e),i.strokeStyle="rgba(255,255,255,.35)",i.lineWidth=3;for(let h=0;h<60;h++){let f=te()*t,y=e*.7+te()*e*.28;i.beginPath(),i.moveTo(f,y),i.lineTo(f+30+te()*50,y),i.stroke()}}else{i.fillStyle=o,i.beginPath(),i.moveTo(0,e);for(let u=0;u<=20;u++)i.lineTo(u*t/20,e*.74-Math.sin(u*1.3)*18);i.lineTo(t,e),i.fill()}let p={pyr(u){c("#5b4470","#e2b76c"),d([u,l-250],[u-250*.9,l],[u+250*.9,l]),c("#3d2c56","#b98a48"),d([u,l-250],[u+250*.28,l],[u+250*.9,l]),i.strokeStyle="rgba(90,50,20,.25)",i.lineWidth=3;for(let f=1;f<9;f++)i.beginPath(),i.moveTo(u-250*.1*f,l-250+f*250/9),i.lineTo(u+250*.1*f,l-250+f*250/9),i.stroke()},step(u){for(let h=0;h<4;h++)c("#5b4470",["#d9ab62","#e2b76c","#ecc680","#f3d394"][h]),i.fillRect(u-210+h*48,l-70-h*62,420-h*96,72)},palm(u){i.strokeStyle=s?"#2a1f3c":"#7a4a26",i.lineWidth=15,i.beginPath(),i.moveTo(u,l),i.quadraticCurveTo(u+14,l-120,u+5,l-205),i.stroke(),i.strokeStyle=s?"#23443f":"#2f8a3c",i.lineWidth=12;for(let h=0;h<9;h++){let f=Math.PI*(1.02+h*.12);i.beginPath(),i.moveTo(u+5,l-205),i.quadraticCurveTo(u+5+Math.cos(f)*60,l-215+Math.sin(f)*62,u+5+Math.cos(f)*105,l-180+Math.sin(f)*45),i.stroke()}},minaret(u){c("#54406e","#ead2a0"),i.fillRect(u-22,l-260,44,260),i.fillRect(u-33,l-210,66,14),i.fillRect(u-31,l-130,62,14),i.fillRect(u-14,l-310,28,52),i.beginPath(),i.ellipse(u,l-316,18,26,0,0,7),i.fill(),c("#ffcf6a","#8a5a34"),i.fillRect(u-5,l-190,10,26),i.fillRect(u-5,l-100,10,30),i.strokeStyle="#f3bf4a",i.lineWidth=5,i.beginPath(),i.arc(u,l-358,9,.9,5.4),i.stroke()},dome(u){c("#4d3a66","#e0c08a"),i.fillRect(u-120,l-120,240,120),c("#5d6a9a","#4aa08a"),i.beginPath(),i.arc(u,l-125,88,Math.PI,0),i.quadraticCurveTo(u+40,l-215,u,l-245),i.quadraticCurveTo(u-40,l-215,u-88,l-125),i.fill(),c("#ffcf6a","#8a5a34");for(let h=-2;h<3;h++)i.beginPath(),i.arc(u+h*42,l-62,12,Math.PI,0),i.fill(),i.fillRect(u+h*42-12,l-62,24,40)},house(u){[[-70,150,"#d9a066","#4d3a66"],[30,200,"#c98a5a","#5a4270"],[120,130,"#e2b888","#46345e"]].forEach(([h,f,y,g])=>{c(g,y),i.fillRect(u+h-48,l-f,96,f),c("#ffc65a","#7a5030");for(let _=0;_<f/48-1;_++)for(let M=0;M<2;M++)i.fillRect(u+h-30+M*38,l-f+18+_*46,20,26)})},tree(u){if(c("#2a1f3c","#7a4a26"),i.fillRect(u-8,l-110,16,110),[[0,150,56],[-42,118,42],[44,122,44]].forEach(([h,f,y])=>{c("#27443e","#3f9a44"),i.beginPath(),i.arc(u+h,l-f,y,0,7),i.fill()}),!s)for(let h=0;h<9;h++)i.fillStyle="#ff9a2e",i.beginPath(),i.arc(u-60+h*15,l-120-h%3*28,8,0,7),i.fill()},pig(u){c("#5b4470","#d8a468"),i.beginPath(),i.moveTo(u-60,l),i.quadraticCurveTo(u-50,l-180,u,l-270),i.quadraticCurveTo(u+50,l-180,u+60,l),i.fill(),c("#2a1f3c","#6b3a1e");for(let h=0;h<6;h++)for(let f=-1;f<2;f++)i.fillRect(u+f*22-5,l-215+h*34,10,10)},light(u){for(let h=0;h<5;h++)c(h%2?"#a8304a":"#cfc4dc",h%2?"#d8402e":"#ffffff"),d([u-38+h*4,l-h*48],[u+38-h*4,l-h*48],[u+34-h*4,l-h*48-48],[u-34+h*4,l-h*48-48]);i.fillStyle="#ffd35a",i.fillRect(u-15,l-276,30,36),i.fillStyle="#a8302a",d([u-24,l-276],[u,l-306],[u+24,l-276]),s&&(i.fillStyle="rgba(255,220,120,.25)",d([u,l-258],[u-420,l-330],[u-420,l-200]))},sail(u){i.fillStyle="#7a3f1e",d([u-80,l-70],[u+90,l-70],[u+60,l-36],[u-56,l-36]),c("#d9cfe6","#fffaf0"),d([u-6,l-78],[u+56,l-250],[u+78,l-84]),i.fillStyle="#e0562e",d([u-14,l-78],[u-14,l-190],[u-66,l-80])},ship(u){i.fillStyle="#a8302a",i.fillRect(u-190,l-60,380,34),i.fillStyle="#22304e",i.fillRect(u-200,l-110,400,52),["#e8902e","#2f8ac0","#3f9a52","#d8402e","#f3c04a"].forEach((h,f)=>{i.fillStyle=h,i.fillRect(u-180+f*56,l-158,52,48),f%2&&i.fillRect(u-180+f*56,l-204,52,44)}),i.fillStyle="#fffaf0",i.fillRect(u+112,l-210,66,100)},nile(u){p.sail(u-180),p.sail(u+190)},wheel(u){i.strokeStyle=s?"#2f2142":"#6b3a1e",i.lineWidth=14,i.beginPath(),i.arc(u,l-120,105,0,7),i.stroke(),i.lineWidth=8,i.beginPath(),i.arc(u,l-120,72,0,7),i.stroke();for(let h=0;h<8;h++)i.beginPath(),i.moveTo(u,l-120),i.lineTo(u+Math.cos(h*.785)*122,l-120+Math.sin(h*.785)*122),i.stroke()},fort(u){c("#54406e","#dfc08a"),i.fillRect(u-200,l-120,400,120),[-200,140].forEach(h=>{i.fillRect(u+h,l-190,64,190);for(let f=0;f<3;f++)i.fillRect(u+h+f*24,l-208,16,20)}),i.fillRect(u-60,l-170,120,60);for(let h=0;h<12;h++)i.fillRect(u-130+h*24,l-136,14,18)},mount(u){[[0,250,330],[130,190,250],[-150,170,240]].forEach(([h,f,y],g)=>{c(["#4c3462","#3c2a56","#5d3f6c"][g],["#b8704a","#a35f40","#c98558"][g]),d([u+h-y,l],[u+h-y*.4,l-f*.6],[u+h-10,l-f],[u+h+y*.3,l-f*.7],[u+h+y,l])})},dune(u){[[0,150,420,"#e6bd78","#5d3f6c"],[160,100,340,"#d8a860","#4c3462"]].forEach(([h,f,y,g,_])=>{c(_,g),i.beginPath(),i.moveTo(u+h-y,l),i.quadraticCurveTo(u+h-40,l-f*1.7,u+h+y,l),i.fill()})},pylon(u){c("#5b4470","#ddb272"),[-1,1].forEach(h=>d([u+h*34,l],[u+h*44,l-240],[u+h*160,l-240],[u+h*184,l])),i.fillRect(u-50,l-170,100,26),c("#3c2a56","#a8743c");for(let h=0;h<4;h++)[-1,1].forEach(f=>i.fillRect(u+f*105-14,l-210+h*50,28,32));[-250,250].forEach(h=>{c("#6a5080","#e8c48a"),d([u+h-15,l],[u+h-9,l-250],[u+h,l-275],[u+h+9,l-250],[u+h+15,l])})},nub(u){[["#2f86ba",-110,120],["#f0b43c",0,150],["#e0672e",112,110]].forEach(([h,f,y])=>{i.fillStyle=h,i.globalAlpha=s?.65:1,i.fillRect(u+f-54,l-y,106,y),i.beginPath(),i.arc(u+f,l-y,40,Math.PI,0),i.fill(),i.fillStyle="#fff6dc",i.beginPath(),i.arc(u+f,l-48,18,Math.PI,0),i.fill(),i.fillRect(u+f-18,l-48,36,48),i.globalAlpha=1})}};(di[n]||di[0]).split(" ").forEach(u=>{let[,h,f]=u.match(/^([a-z]+)(\.\d+)$/);p[h](f*t)})}var Ch=(i,t)=>!!t||/sail|ship|nile/.test(di[i]||"");function Mf(i,t){let e=xe(2048,420,(s,r,a)=>Rh(s,r,a,t.g,t.night,Ch(t.g,t.sea))),n=new Vt(new he(30,6.2),new ke({map:e,fog:!1,toneMapped:!1}));n.position.set(0,4.1,-17.4),n.rotation.x=-.28,i.add(n)}function Sf(i,t,e,n){let s=t.dec||{},r=t.up||{},a=new oe,o=t.dz||0;if(s.rug){let l=xe(256,512,(d,p,u)=>{d.fillStyle="#a8302a",d.fillRect(0,0,p,u),["#f3cf7a","#1f4a6b","#f6e6c8"].forEach((f,y)=>{d.strokeStyle=f,d.lineWidth=9,d.strokeRect(12+y*15,12+y*15,p-24-y*30,u-24-y*30)});let h=(f,y,g,_)=>{d.fillStyle=_,d.beginPath(),d.moveTo(p/2,f-y),d.lineTo(p/2+g,f),d.lineTo(p/2,f+y),d.lineTo(p/2-g,f),d.fill()};for(let f=0;f<5;f++)h(96+f*80,34,52,f%2?"#f3cf7a":"#2f7a86"),h(96+f*80,14,22,"#a8302a")}),c=new Vt(new he(1.7,5.4),Ct("#fff",.95,0,{map:l}));c.rotation.x=-Math.PI/2,c.position.set(0,.012,-2.4),c.receiveShadow=!0,i.add(c)}if(s.lamp)for(let l of[-1,1])a.add(U.iron,me([[.001,0],[.2,0],[.16,.12],[.06,.2],[.045,2.4],[.08,2.45],[.001,2.5]],14),[l*2.4,0,-8.3]).add(U.bulb,Ft(.17,14),[l*2.4,2.66,-8.3]).add(U.iron,new Ye(.2,.13,10),[l*2.4,2.88,-8.3]),e(l*2.4,2.66,-8.2,1.9);if(s.lights){let l=["#ff4a5a","#ffd34d","#3fd0c4","#8a6aff","#5ae06a"].map(c=>new ke({color:c}));[-3.6,-.8].forEach((c,d)=>{let p=[];for(let u=0;u<=18;u++){let h=u/18,f=-4.55+h*9.1,y=3.35-Math.sin(h*Math.PI)*.75;p.push([f,y,c]),u&&u<18&&u%2&&(a.add(l[(u+d)%5],Ft(.06,8),[f,y-.07,c]),e(f,y-.07,c,.42,.4))}a.add(U.iron,Fe(p,.009,40,4))})}if(s.sign)for(let l=0;l<22;l++){let c=l/21*3.5-1.75;for(let d of[2.93,3.69])a.add(U.bulb,Ft(.035,6),[c,d,-6.22]),l%3===0&&e(c,d,-6.2,.4,.5)}if(s.gram&&a.add(U.wood,ct(.5,.06,.6),[-4.3,1.4,-.2]).add(U.dark,ct(.42,.2,.42,.03),[-4.3,1.53,-.2]).add(U.iron,wt(.17,.17,.02),[-4.3,1.645,-.2]).add(U.brass,me([[.03,0],[.04,.2],[.1,.36],[.3,.5],[.31,.5]],20),[-4.3,1.68,-.32],[-.55,0,-.45]),s.fount){let l=7.55+o,c=Ct(n,.25);a.add(c,new cn(.62,.7,.34,8),[0,.17,l]).add(U.cream,new ae(.64,.05,8,24).rotateX(Math.PI/2),[0,.36,l]).add(Ct("#6fd0e6",.06),wt(.58,.58,.02),[0,.33,l]).add(U.cream,me([[.09,.3],[.06,.6],[.3,.74],[.31,.78],[.05,.76]],18),[0,0,l]).add(U.glass,me([[.02,.78],[.03,1.1],[.14,1.18],[.24,.8]],16),[0,0,l])}if(r.till&&a.add(U.brass,ct(.4,.26,.36,.04),[-2.35,1.24,6.75+o]).add(U.dark,ct(.36,.2,.06),[-2.35,1.46,6.65+o]).add(U.cream,ct(.3,.1,.02),[-2.35,1.47,6.69+o]),r.ceil)for(let l of r.ceil>1?[-1,1]:[1]){let c=l*3.9,d=-5.6;a.add(U.steel,wt(.03,.04,1.4,8),[c,.7,d]).add(U.iron,wt(.22,.26,.06),[c,.03,d]).add(U.steel,new ae(.3,.018,6,26),[c,1.62,d+.1]).add(U.steel,new ae(.18,.012,6,20),[c,1.62,d+.13]);for(let p=0;p<3;p++)a.add(U.green,ct(.1,.24,.02),[c+Math.sin(p*2.1)*.13,1.62+Math.cos(p*2.1)*.13,d+.1],[0,0,-p*2.1])}if(r.lantern)for(let[l,c]of[[-4.45,-1.9],[4.45,-1.9],[4.45,1.2]])a.add(U.brass,new Ye(.12,.12,6),[l,2.75,c]).add(U.brass,wt(.1,.07,.04,6),[l,2.4,c]).add(U.bulb,wt(.085,.07,.24,6),[l,2.56,c]),e(l,2.55,c,1);(t.photos||[]).slice(-3).forEach((l,c)=>{let d=3.4-c*.9;a.add(U.brass,ct(.06,.7,.62),[4.55,2.35,d]),new Qr().load(l,p=>{p.colorSpace=ze;let u=new Vt(new he(.54,.62),Ct("#f3e2be",.5,0)),h=new Vt(new he(.5,.58),new ke({map:p,transparent:!0}));u.position.set(4.51,2.35,d),h.position.set(4.505,2.35,d),u.rotation.y=h.rotation.y=-Math.PI/2,i.add(u,h)},void 0,()=>{})}),i.add(a.done())}var ba=new G;function Cn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ba.copy(t),ba[n]=0,ba.normalize();let c=.5*a/(a+o),d=1-ba.angleTo(i)/l;return Math.sign(ba[e])===1?d*c:o/(a+o)+c+c*(1-d)}var kl=class i extends Te{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new G,c=new G,d=new G(t,e,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,f=p.length/6,y=new G,g=.5/a;for(let _=0,M=0;_<p.length;_+=3,M+=2)switch(l.fromArray(p,_),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),p[_+0]=d.x*Math.sign(l.x)+c.x*r,p[_+1]=d.y*Math.sign(l.y)+c.y*r,p[_+2]=d.z*Math.sign(l.z)+c.z*r,u[_+0]=c.x,u[_+1]=c.y,u[_+2]=c.z,Math.floor(_/f)){case 0:y.set(1,0,0),h[M+0]=Cn(y,c,"z","y",r,n),h[M+1]=1-Cn(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),h[M+0]=1-Cn(y,c,"z","y",r,n),h[M+1]=1-Cn(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),h[M+0]=1-Cn(y,c,"x","z",r,t),h[M+1]=Cn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),h[M+0]=1-Cn(y,c,"x","z",r,t),h[M+1]=1-Cn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),h[M+0]=1-Cn(y,c,"x","y",r,t),h[M+1]=1-Cn(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),h[M+0]=Cn(y,c,"x","y",r,t),h[M+1]=1-Cn(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var xe=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ns(n);return s.colorSpace=ze,s.anisotropy=8,s},Gl=(i,t,e)=>(i.wrapS=i.wrapT=Kn,i.repeat.set(t,e),i),Ph=3,te=()=>(Ph=Ph*16807%2147483647)/2147483647,U={},Ct=(i,t=.7,e=0,n={})=>new oi({color:i,roughness:t,metalness:e,...n}),oe=class{constructor(){this.m=new Map}add(t,e,n=[0,0,0],s){e=e.index?e.toNonIndexed():e,s&&e.applyMatrix4(new qt().makeRotationFromEuler(new wn(...s))),e.translate(...n);for(let r of Object.keys(e.attributes))["position","normal","uv"].includes(r)||e.deleteAttribute(r);return this.m.has(t)||this.m.set(t,[]),this.m.get(t).push(e),this}done(t={}){let e=new Le;for(let[n,s]of this.m){let r=new Vt(_a(s),n);r.castShadow=t.cast??!n.transparent,r.receiveShadow=!0,e.add(r)}return e}inst(t){let e=new Le;for(let[n,s]of this.m){let r=new es(_a(s),n,t.length);t.forEach((a,o)=>r.setMatrixAt(o,new qt().makeRotationY(a[2]||0).setPosition(a[0],0,a[1]))),r.castShadow=!n.transparent,r.receiveShadow=!0,r.frustumCulled=!1,e.add(r)}return e}},ct=(i,t,e,n=.02)=>new kl(i,t,e,2,Math.min(n,i/2.1,t/2.1,e/2.1)),wt=(i,t,e,n=20)=>new cn(i,t,e,n),Ft=(i,t=16)=>new $e(i,t,t*.75|0),me=(i,t=28)=>new ri(new si(i.map(e=>new ht(...e))).getPoints(i.length*6),t),Fe=(i,t,e=30,n=8)=>new bi(new Gn(i.map(s=>new G(...s))),e,t,n),Wx=[[0,-1,0],[-1,0,Math.PI/2],[1,0,-Math.PI/2],[0,1,Math.PI]],bf=1,Vl=[{w:"#1f6b57",a:["#1f7a66","#fff0d2"],p:["#c08a4c","#dcb274"],f:["#b98e5e","#a8774a"],m:["rgba(128,44,22,.62)","rgba(40,92,82,.7)"],b:["#17324a","#e0672e","#f3cf7a"],t:"#1f6b57",wood:"#8a4a24"},{w:"#1f6fa8",a:["#2478b4","#ffffff"],p:["#b9cfd6","#e6eee9"],f:["#cfc9b4","#a9b7b6"],m:["rgba(26,96,150,.7)","rgba(214,120,48,.8)"],b:["#14507e","#ffffff","#6cc4d8"],t:"#1f6fa8",wood:"#a06a3c"},{w:"#9a5a34",a:["#b5452c","#f6dca4"],p:["#c99a5e","#e8c58c"],f:["#d0a56c","#b98650"],m:["rgba(120,50,20,.6)","rgba(30,90,110,.7)"],b:["#6b2f1c","#f0b43c","#2f8a94"],t:"#b5452c",wood:"#7a4322"},{w:"#3f7a34",a:["#4a9a3c","#fff4c8"],p:["#b8a45c","#dfd08c"],f:["#bb9a62","#9d8a52"],m:["rgba(56,100,40,.7)","rgba(200,80,40,.75)"],b:["#24502a","#f3cf5a","#e07a3a"],t:"#3f7a34",wood:"#8a5228"}];function Ih(i){let t=Vl[i.st||0];U.wood=Ct(t.wood,.5,0,{map:xe(256,256,(e,n,s)=>{e.fillStyle="#f0e2d0",e.fillRect(0,0,n,s);for(let r=0;r<90;r++){e.strokeStyle=`rgba(70,28,8,${.08+te()*.22})`,e.lineWidth=.6+te()*2.4;let a=te()*s;e.beginPath(),e.moveTo(0,a),e.bezierCurveTo(n*.3,a+te()*14-7,n*.7,a+te()*14-7,n,a),e.stroke()}})}),U.dark=Ct("#4a2413",.5,0,{map:U.wood.map}),U.green=Ct(t.w,.45),U.brass=Ct("#f0b03c",.22,1),U.copper=Ct("#e07a3c",.24,1),U.steel=Ct("#cfd6da",.24,1),U.iron=Ct("#2a2422",.5,.5),U.red=Ct("#c22f22",.45),U.cream=Ct("#f6e6c8",.7),U.marble=Ct("#fff",.16,0,{map:xe(512,256,(e,n,s)=>{e.fillStyle="#f3eee6",e.fillRect(0,0,n,s);for(let r=0;r<26;r++){e.strokeStyle=`rgba(120,110,112,${.08+te()*.2})`,e.lineWidth=.5+te()*2.5,e.beginPath();let a=te()*n,o=te()*s;e.moveTo(a,o);for(let l=0;l<7;l++)e.lineTo(a+=te()*70-20,o+=te()*50-25);e.stroke()}})}),U.glass=Ct("#bfe6ea",.05,0,{transparent:!0,opacity:.28,depthWrite:!1}),U.leaf=Ct("#3f9a3c",.55,0,{side:Ue}),U.leaf2=Ct("#6cbf4a",.55,0,{side:Ue}),U.pot=Ct("#c8602e",.7),U.bulb=new ke({color:"#fff0b8"}),U.fire=new ke({color:"#ff7a2a"}),U.straw=Ct(i.up&&i.up.cush?"#d8402e":"#e3b45e",.8,0,{map:Gl(xe(64,64,e=>{e.fillStyle="#fff",e.fillRect(0,0,64,64);for(let n=0;n<4;n++)for(let s=0;s<4;s++)e.fillStyle=(n+s)%2?"#d9b98a":"#f6e3c0",e.fillRect(n*16,s*16,15,15)}),2,2)}),U.tea=Ct("#a8380e",.1,0,{transparent:!0,opacity:.9})}function wf(i,t,e){Ph=3;let n=e.tables,s=e.dz||0,r=Vl[e.st||0],a=e.night,o=e.dec||{},l=(w,F)=>`${F}px ${t}`;Ih(e);let c=Gl(xe(512,512,(w,F)=>{let k=F/2;for(let K=0;K<2;K++)for(let L=0;L<2;L++){let Y=K*k,z=L*k,tt=(K+L)%2;w.fillStyle=tt?r.f[0]:r.f[1],w.fillRect(Y,z,k,k);for(let rt=0;rt<420;rt++)w.fillStyle=`rgba(${tt?"120,72,36":"255,236,200"},${te()*.22})`,w.fillRect(Y+te()*k,z+te()*k,1+te()*4,1+te()*4);if(!tt){w.save(),w.translate(Y+k/2,z+k/2),w.fillStyle=r.m[0];for(let rt=0;rt<8;rt++)w.rotate(Math.PI/4),w.beginPath(),w.moveTo(0,-14),w.lineTo(17,-58),w.lineTo(0,-88),w.lineTo(-17,-58),w.fill();w.fillStyle=r.m[1],w.beginPath(),w.arc(0,0,17,0,7),w.fill(),w.restore()}w.strokeStyle="rgba(80,46,26,.6)",w.lineWidth=5,w.strokeRect(Y,z,k,k)}}),5.5,10.9),d=(w,F,k,K,L=1)=>{let Y=new Vt(w,F);return Y.position.set(...k),K&&Y.rotation.set(...K),Y.receiveShadow=!0,Y.castShadow=!!L,i.add(Y),Y};d(new he(9.2,18.2),Ct("#fff",.5,0,{map:c}),[0,0,2.5],[-Math.PI/2,0,0],0);let p=Gl(xe(128,128,w=>{w.fillStyle=r.b[0],w.fillRect(0,0,128,128),w.translate(64,64);for(let F=0;F<8;F++)w.rotate(Math.PI/4),w.fillStyle=F%2?r.b[1]:r.b[2],w.beginPath(),w.moveTo(0,0),w.lineTo(15,-28),w.lineTo(0,-58),w.lineTo(-15,-28),w.fill();w.fillStyle=r.b[0],w.beginPath(),w.arc(0,0,9,0,7),w.fill()}),1,32);for(let w of[-1,1])d(new he(.56,18.2),Ct("#fff",.4,0,{map:p}),[w*4.3,.006,2.5],[-Math.PI/2,0,0],0);let u=new oe,h=Ct("#fff",.9,0,{map:xe(512,256,(w,F,k)=>{let K=w.createLinearGradient(0,0,0,k);K.addColorStop(0,r.p[0]),K.addColorStop(1,r.p[1]),w.fillStyle=K,w.fillRect(0,0,F,k);for(let L=0;L<60;L++)w.fillStyle=`rgba(${te()>.5?"150,92,44":"255,240,205"},${te()*.1})`,w.beginPath(),w.ellipse(te()*F,te()*k,10+te()*50,6+te()*26,te()*3,0,7),w.fill()})});for(let w of[-1,1]){u.add(h,new Te(.2,3.4,18.2),[w*4.7,1.7,2.5]),u.add(U.green,new Te(.24,1.1,18.2),[w*4.69,.55,2.5]),u.add(U.brass,new Te(.26,.05,18.2),[w*4.68,1.12,2.5]);for(let F=0;F<14;F++)u.add(U.dark,new Te(.26,1.02,.04),[w*4.685,.54,-6+F*1.3])}for(let w of[-1,1]){u.add(U.green,ct(2.7,.95,.22),[w*3.35,.48,-6.6]),u.add(U.wood,ct(2.8,.09,.34),[w*3.35,.98,-6.58]),u.add(h,new Te(2.7,.75,.2),[w*3.35,3.05,-6.6]),u.add(U.dark,ct(2.75,.1,.28),[w*3.35,2.68,-6.6]);for(let F=0;F<4;F++)u.add(U.dark,ct(.08,1.7,.14),[w*(2.05+F*.87),1.85,-6.6]);u.add(U.dark,ct(2.7,.06,.12),[w*3.35,1.95,-6.6]),u.add(U.wood,ct(.2,3.4,.34),[w*1.98,1.7,-6.6]),u.add(U.brass,Ft(.06),[w*1.86,1.2,-6.42])}u.add(U.wood,ct(4.2,.32,.34),[0,3.26,-6.6]),i.add(u.done());for(let w of[-1,1])d(new he(2.6,1.65),U.glass,[w*3.35,1.85,-6.62],null,0);let f=xe(256,64,w=>{for(let F=0;F<8;F++)w.fillStyle=r.a[F%2],w.fillRect(F*32,0,32,64)});for(let w of[-1,1])d(new he(2.8,.95),Ct("#fff",.85,0,{map:f,side:Ue}),[w*3.3,2.72,-6.15],[-.95,0,0]),d(new he(2.8,.2),Ct("#fff",.85,0,{map:f,side:Ue}),[w*3.3,2.36,-5.76]);let y=xe(1024,192,(w,F,k)=>{w.fillStyle="#7a1c14",w.fillRect(0,0,F,k),w.strokeStyle="#f3c04a",w.lineWidth=12,w.strokeRect(12,12,F-24,k-24),w.fillStyle="#ffd86a",w.font=l("",120),w.textAlign="center",w.textBaseline="middle",w.shadowColor="#2a0804",w.shadowOffsetY=6,w.fillText("\u062D\u0643\u0627\u0648\u064A \u0627\u0644\u0642\u0647\u0627\u0648\u064A",F/2,k/2+6)});d(ct(3.7,.74,.1),U.dark,[0,3.3,-6.36],[-.12,0,0]),d(new he(3.6,.66),Ct("#fff",.5,0,{map:y,emissive:"#fff",emissiveMap:y,emissiveIntensity:a?.8:.35}),[0,3.3,-6.3],[-.12,0,0],0);let g=new oe,_=Ct("#5a5058",.9),M=Ct("#fff",.85,0,{map:Gl(xe(128,128,w=>{w.fillStyle="#b79c80",w.fillRect(0,0,128,128),w.strokeStyle="#7d6752",w.lineWidth=4;for(let F=0;F<4;F++){w.beginPath(),w.moveTo(0,F*32),w.lineTo(128,F*32),w.stroke();for(let k=0;k<3;k++)w.beginPath(),w.moveTo(k*48+F%2*24,F*32),w.lineTo(k*48+F%2*24,F*32+32),w.stroke()}}),12,2)});d(new he(24,2.2),M,[0,0,-7.75],[-Math.PI/2,0,0],0),d(new he(24,4),_,[0,-.08,-10.8],[-Math.PI/2,0,0],0),d(new he(24,1.6),M,[0,.02,-13.4],[-Math.PI/2,0,0],0),g.add(U.cream,ct(24,.14,.16),[0,-.02,-8.85]).add(U.cream,ct(24,.14,.16),[0,-.02,-12.65]),(e.shops||["\u0639\u0635\u064A\u0631 \u0627\u0644\u0628\u0631\u0643\u0629","\u0641\u0648\u0644 \u0648\u0637\u0639\u0645\u064A\u0629","\u0627\u0644\u0645\u0643\u0648\u062C\u064A"]).map((w,F)=>[w,["#d9852f","#b8342c","#2f6f9c"][F],[["#c9a070","#e8cf9a","#b98a60"],["#f4efe2","#cfe3ea","#f0dcc0"],["#d8ae74","#e3bf88","#c99a60"],["#d9cf9a","#c4b878","#e6d8a8"]][e.st||0][F]]).forEach(([w,F,k],K)=>{let L=(K-1)*5.2;g.add(Ct(k,.9),ct(5.1,3.7,.5),[L,1.85,-14.4]);for(let z=0;z<9;z++)g.add(U.cream,ct(.3,.22,.56,.02),[L-2.2+z*.55,3.8,-14.4]);g.add(U.dark,ct(3.6,2.5,.1),[L,1.25,-14.12]).add(Ct("#ffcf7a",.6,0,{emissive:"#ff9a3a",emissiveIntensity:a?1.5:.7}),ct(3.2,2.2,.06),[L,1.2,-14.06]);for(let z=0;z<4;z++)g.add(U.wood,ct(3.2,.07,.3),[L,.4+z*.5,-13.95]);for(let z=0;z<22;z++)g.add([U.red,U.leaf2,U.brass,U.cream,U.pot][z%5],Ft(.13,8),[L-1.4+z%11*.28,.55+(z/11|0)*.5,-13.88]);let Y=xe(512,110,(z,tt,rt)=>{z.fillStyle=F,z.fillRect(0,0,tt,rt),z.strokeStyle="#fff0c8",z.lineWidth=6,z.strokeRect(7,7,tt-14,rt-14),z.fillStyle="#fff6dc",z.font=l("",70),z.textAlign="center",z.textBaseline="middle",z.fillText(w,tt/2,rt/2+4)});d(new he(4.2,.9),Ct("#fff",.6,0,{map:Y,emissive:"#fff",emissiveMap:Y,emissiveIntensity:a?.75:.3}),[L,3,-13.9],[-.2,0,0],0)}),i.add(g.done()),Mf(i,e);let A=xe(512,512,(w,F)=>{w.fillStyle="#a85a26",w.fillRect(0,0,F,F);for(let k=0;k<120;k++){w.strokeStyle=`rgba(60,22,6,${te()*.22})`,w.lineWidth=1+te()*3;let K=te()*F;w.beginPath(),w.moveTo(0,K),w.bezierCurveTo(170,K+te()*16-8,340,K+te()*16-8,F,K),w.stroke()}w.strokeStyle="#f0cf8a",w.lineWidth=10,w.strokeRect(44,44,F-88,F-88),w.strokeStyle="#3a160a",w.lineWidth=5,w.strokeRect(58,58,F-116,F-116),w.translate(F/2,F/2);for(let k=0;k<16;k++)w.rotate(Math.PI/8),w.fillStyle=k%2?"#f6e0ac":r.t,w.beginPath(),w.moveTo(0,-18),w.lineTo(17,-60),w.lineTo(0,k%2?-112:-86),w.lineTo(-17,-60),w.fill();w.fillStyle="#7a1c14",w.beginPath(),w.arc(0,0,22,0,7),w.fill()}),T=Ct("#fff",.28,0,{map:A}),C=new oe().add(U.dark,ct(1.16,.09,1.16,.03),[0,.83,0]).add(T,new he(1.1,1.1).rotateX(-Math.PI/2),[0,.877,0]).add(U.dark,me([[.05,.8],[.06,.7],[.1,.55],[.055,.42],[.09,.25],[.07,.14]],16));for(let w=0;w<4;w++)C.add(U.dark,Fe([[0,.2,0],[.18,.16,0],[.34,.03,0]],.04,10,7),[0,0,0],[0,Math.PI/4+w*Math.PI/2,0]).add(U.brass,Ft(.045,10),[Math.cos(Math.PI/4+w*Math.PI/2)*.35,.035,Math.sin(Math.PI/4+w*Math.PI/2)*.35]);i.add(C.inst(n.map(w=>[w[0],w[1],0])));let x=new oe().add(U.straw,ct(.5,.06,.48,.03),[0,.5,0]).add(U.wood,ct(.54,.05,.52,.02),[0,.465,0]);for(let w of[-.23,.23])x.add(U.wood,wt(.026,.022,.48,8),[w,.24,.21]).add(U.wood,Fe([[w,0,-.24],[w,.5,-.22],[w,1.02,-.3]],.027,12,8)).add(U.brass,Ft(.035,8),[w,1.05,-.303]).add(U.wood,wt(.014,.014,.42,6),[w,.2,0],[Math.PI/2,0,0]);for(let w of[.68,.94])x.add(U.wood,ct(.46,.07,.03,.012),[0,w,w===.68?-.243:-.285]);for(let w=-1;w<2;w++)x.add(U.wood,wt(.013,.013,.24,6),[w*.12,.81,-.264]);i.add(x.inst(n.flatMap(([w,F])=>Wx.map(([k,K,L])=>[w+k*bf,F+K*bf,L]))));let m=new oe,v=-2.85,E=5.6+s;m.add(U.green,ct(1.5,1,2.9,.04),[v,.5,E]).add(U.marble,ct(1.62,.1,3.06,.03),[v,1.05,E]);for(let w=0;w<3;w++)m.add(U.wood,ct(.04,.7,.8),[v+.76,.5,E-.95+w*.95]).add(U.brass,Ft(.04,10),[v+.8,.66,E-.95+w*.95]);m.add(U.brass,ct(.05,.05,2.9),[v+.77,.95,E]),m.add(U.copper,me([[.001,1.1],[.3,1.1],[.32,1.16],[.27,1.24],[.33,1.45],[.35,1.7],[.3,1.94],[.17,2.04],[.15,2.1],[.19,2.13],[.1,2.22],[.05,2.26],[.001,2.3]]),[v-.3,0,E-.8]).add(U.brass,Ft(.06),[v-.3,2.33,E-.8]).add(U.brass,new ae(.345,.022,8,30).rotateX(Math.PI/2),[v-.3,1.45,E-.8]).add(U.brass,new ae(.31,.02,8,30).rotateX(Math.PI/2),[v-.3,1.93,E-.8]).add(U.brass,Fe([[.3,1.32,0],[.45,1.33,0],[.5,1.26,0]],.03,10,8),[v-.3,0,E-.8]).add(U.brass,ct(.03,.13,.03),[v+.13,1.42,E-.8]);for(let w of[-1,1])m.add(U.brass,Fe([[0,1.75,w*.33],[0,1.82,w*.46],[0,1.62,w*.46],[0,1.56,w*.34]],.022,14,8),[v-.3,0,E-.8]);m.add(U.copper,ct(.72,.12,.8,.03),[v-.05,1.16,E+.1]).add(U.straw,ct(.64,.03,.72),[v-.05,1.215,E+.1]),[[-.2,-.12],[.08,.12],[-.2,.28]].forEach(([w,F])=>{m.add(U.brass,me([[.001,0],[.1,0],[.105,.05],[.065,.13],[.08,.19]],18),[v-.05+w,1.22,E+.1+F]).add(U.dark,wt(.062,.062,.01),[v-.05+w,1.385,E+.1+F]).add(U.dark,wt(.013,.017,.34,8),[v+.14+w,1.42,E+.1+F],[0,0,-1.2])}),m.add(U.red,ct(.72,.62,.74,.06),[v-.3,1.42,E+1]).add(U.steel,ct(.78,.06,.8,.02),[v-.3,1.75,E+1]).add(U.steel,ct(.5,.05,.7),[v+.16,1.13,E+1]).add(U.steel,ct(.2,.16,.66,.03),[v+.12,1.57,E+1]);for(let w of[-.17,.17])m.add(U.steel,wt(.06,.05,.1),[v+.16,1.44,E+1+w]).add(U.dark,wt(.02,.026,.22,10),[v+.32,1.42,E+1+w],[0,0,1.45]).add(U.cream,me([[.001,0],[.035,0],[.055,.07]],14),[v+.16,1.16,E+1+w]);for(let w=0;w<6;w++)m.add(U.cream,me([[.001,0],[.035,0],[.055,.08]],14),[v-.5+w%3*.17,1.78,E+.85+(w/3|0)*.2]);for(let w=0;w<6;w++)m.add(U.glass,wt(.05,.042,.15,14),[v+.55+w%2*.15,1.18,E-.95+(w/2|0)*.17]).add(U.tea,wt(.044,.038,.1,14),[v+.55+w%2*.15,1.16,E-.95+(w/2|0)*.17]);m.add(U.brass,wt(.24,.22,.025,28),[v+.55,1.115,E+.35]);for(let w=0;w<3;w++)m.add([U.red,U.brass,U.leaf][w],wt(.09,.09,.22),[v-.62,1.22,E-.1+w*.22-.1]).add(U.steel,wt(.094,.094,.04),[v-.62,1.35,E-.1+w*.22-.1]);i.add(m.done());let D=new oe().add(U.dark,ct(1,.5,2.4),[3.75,.25,6.1+s]).add(U.wood,ct(1.08,.07,2.5),[3.75,.53,6.1+s]);for(let w=0;w<4;w++)Xx(D,3.72,.56,5.25+s+w*.55,[U.red,U.green,U.copper,U.steel][w],.9);D.add(U.iron,me([[.12,0],[.1,.2],[.3,.4],[.36,.52],[.32,.52]],22),[2.3,0,5.2+s]),i.add(D.done());let R=d(Ft(.29,14),U.fire,[2.3,.38,5.2+s],null,0);R.scale.y=.45;let N=new oe().add(U.red,ct(.8,2,.9,.05),[4.15,1,-5.75]).add(U.cream,ct(.62,1.4,.04),[4.15,1.05,-5.29]).add(U.steel,ct(.04,.5,.06),[3.88,1.1,-5.25]);for(let w=0;w<4;w++)for(let F=0;F<4;F++)N.add([U.pot,U.leaf2,U.red,U.brass][w],wt(.05,.055,.24,8),[3.94+F*.14,.56+w*.33,-5.24]);for(let[w,F,k]of[[-4.2,-5.7,1.15],[-1.75,-7.2,.9],[1.75,-7.2,.9],...o.plant?[[-4.25,-2.3,.85],[4.25,-2.3,.85],[-4.25,.85,.85],[4.25,.85,.85]]:[]]){N.add(U.pot,me([[.001,0],[.15*k,0],[.2*k,.28*k],[.25*k,.3*k],[.25*k,.36*k],[.2*k,.36*k],[.001,.32*k]],20),[w,0,F]);for(let K=0;K<13;K++){let L=new he(.17*k,.85*k,2,6).translate(0,.42*k,0),Y=L.attributes.position,z=.25+K%3*.28;for(let tt=0;tt<Y.count;tt++){let rt=Y.getY(tt)/(.85*k),dt=Math.sin(Math.min(1,rt*.9+.1)*Math.PI)*1.05;Y.setXYZ(tt,Y.getX(tt)*dt,rt*.85*k*Math.cos(z*rt*1.3),Math.sin(z*rt*1.4)*.7*k-Math.abs(Y.getX(tt))*.4)}L.computeVertexNormals(),N.add(K%2?U.leaf:U.leaf2,L,[w,.3*k,F],[0,K*2.4,0])}}N.add(U.wood,ct(.14,.05,.9),[-4.5,1.85,2.4]).add(U.wood,ct(.26,.42,.7,.06),[-4.46,2.1,2.4]).add(U.brass,wt(.12,.12,.03),[-4.32,2.1,2.24],[0,0,Math.PI/2]).add(U.cream,wt(.03,.03,.04),[-4.31,2.02,2.58],[0,0,Math.PI/2]),i.add(N.done());for(let[w,F,k]of[[-1,-3.6,"#2f6f9c"],[-1,-.6,"#b8342c"],[1,-3.4,"#d9852f"],[1,-.4,"#1f6b57"],[1,2.6,"#7a4a9a"]]){d(ct(.07,.95,.78),U.brass,[w*4.56,2.15,F]);let K=xe(200,250,(L,Y,z)=>{L.fillStyle="#f3e2be",L.fillRect(0,0,Y,z),L.fillStyle=k,L.fillRect(18,18,Y-36,z-36),L.fillStyle="#ffdf8a",L.beginPath(),L.arc(Y*.68,78,26,0,7),L.fill(),L.fillStyle="rgba(40,18,10,.65)",L.beginPath(),L.moveTo(18,210),L.lineTo(80,110),L.lineTo(120,170),L.lineTo(145,135),L.lineTo(182,210),L.fill()});d(new he(.68,.85),Ct("#fff",.4,0,{map:K}),[w*4.52,2.15,F],[0,-w*Math.PI/2,0],0)}let P=xe(128,128,w=>{let F=w.createRadialGradient(64,64,0,64,64,64);F.addColorStop(0,"rgba(255,226,150,.95)"),F.addColorStop(.25,"rgba(255,180,80,.38)"),F.addColorStop(1,"rgba(255,140,40,0)"),w.fillStyle=F,w.fillRect(0,0,128,128)}),B=(w,F,k,K,L=.8)=>{let Y=new Mi(new ii({map:P,blending:os,depthWrite:!1,opacity:L}));return Y.position.set(w,F,k),Y.scale.setScalar(K),i.add(Y),Y},V=new oe,X=[];for(let w=0;w<=16;w++){let F=w/16,k=-4.5+F*9,K=3.25-Math.sin(F*2%1*Math.PI)*.42;X.push([k,K,-5.6]),w%1===0&&w&&w<16&&(V.add(U.bulb,Ft(.055,10),[k,K-.08,-5.6]),B(k,K-.08,-5.55,.5,.55))}V.add(U.iron,Fe(X,.012,60,5));for(let w of[-1,1]){let F=w*3.35,k=2,K=-6.2;V.add(U.brass,new Ye(.2,.16,6),[F,k+.3,K]).add(U.brass,wt(.13,.1,.05,6),[F,k-.2,K]).add(U.bulb,wt(.13,.1,.34,6),[F,k,K]),B(F,k,K+.2,1.7)}let q=V.done({cast:!1});return i.add(q),B(2.3,.55,5.2+s,1.3,.5),Sf(i,e,B,r.w),{glow:B,coal:R,glowT:P}}function Xx(i,t,e,n,s,r=1){i.add(s,me([[.001,0],[.13,0],[.16,.06],[.15,.14],[.06,.25],[.045,.3],[.07,.34],[.04,.38]].map(a=>a.map(o=>o*r)),20),[t,e,n]).add(U.brass,me([[.03,.36],[.05,.44],[.025,.5],[.045,.6],[.022,.66],[.04,.76],[.11,.79],[.11,.8],[.02,.81]].map(a=>a.map(o=>o*r)),16),[t,e,n]).add(U.pot,me([[.02,.81],[.05,.86],[.075,.93],[.05,.93]].map(a=>a.map(o=>o*r)),14),[t,e,n]).add(U.fire,Ft(.045*r,8),[t,e+.945*r,n]).add(U.red,Fe([[.05,.3,0],[.2,.42,.05],[.24,.2,.12],[.12,.06,.22]].map(a=>a.map(o=>o*r)),.015*r,20,6),[t,e,n])}var Wi=(i,t,e,n,s=.34)=>i.add(U.iron,new ae(s,.07,8,22),[t,e,n]).add(U.steel,wt(s*.55,s*.55,.08,16),[t,e,n],[Math.PI/2,0,0]),Tf={},Me=(i,t=.35)=>Tf[i]||(Tf[i]=Ct(i,t));function qx(i,t){let e=Me("#8a7a70",.85),n=Me("#5a4c46",.85),s=Me("#e8ddd0",.9);i.add(e,Ft(.42,16).scale(1.35,.82,.75),[t,1,0]).add(e,wt(.16,.24,.6,12),[t-.62,1.35,0],[0,0,.7]).add(e,Ft(.22,14).scale(1.5,.9,.8),[t-.98,1.6,0],[0,0,.5]).add(s,Ft(.13,12).scale(1.2,.9,.9),[t-1.22,1.45,0]);for(let r of[-1,1]){i.add(e,Ft(.1,10).scale(.5,2.2,.6),[t-.82,1.95,r*.12],[r*.25,0,-.1]).add(n,Ft(.035,8),[t-1.08,1.68,r*.15]);for(let a of[-.36,.36])i.add(e,wt(.09,.07,.75,10),[t+a,.42,r*.2]).add(n,wt(.08,.09,.1,10),[t+a,.05,r*.2])}i.add(n,Fe([[t+.55,1.15,0],[t+.72,1,0],[t+.74,.7,0]],.03,8,6)).add(U.red,ct(.5,.05,.62),[t,1.34,0])}var Af={roba(i,t){i.add(U.steel,ct(.5,.8,.5),[t-.5,1.4,0]).add(U.wood,ct(.5,.4,.5),[t+.1,1.2,.1]).add(Me("#4a86b8"),ct(.45,.5,.45),[t+.55,1.25,-.05]).add(U.iron,ct(.4,.3,.06),[t+.1,1.58,.05]).add(U.copper,Ft(.2),[t+.55,1.6,.05])},karo(i,t){for(let e=0;e<3;e++)i.add(U.wood,ct(.5,.28,.8),[t-.55+e*.55,1.12,0]);for(let e=0;e<30;e++)i.add(Me(["#ff9a2e","#e03a2e","#5ab04a"][e/10|0],.5),Ft(.1,8),[t-.72+(e/10|0)*.55+e%4*.12,1.32+e%3*.05,-.28+e%5*.14])},veg(i,t){for(let e=0;e<26;e++)i.add(Me(["#d8402e","#4a9a3c","#7a3a8a","#f3c04a","#8ac04a"][e%5],.5),Ft(.13,8),[t-.7+e%7*.23,1.12+(e/14|0)*.16,-.3+e%4*.2])},lift(i,t){for(let e=0;e<6;e++)i.add(U.glass,wt(.17,.17,.5),[t-.65+e%3*.5,1.22,-.2+(e/3|0)*.4]).add(Me(["#e0487a","#f3a02e","#8ac04a"][e%3]),wt(.15,.15,.4),[t-.65+e%3*.5,1.2,-.2+(e/3|0)*.4]).add(U.red,wt(.18,.18,.05),[t-.65+e%3*.5,1.5,-.2+(e/3|0)*.4])}};function Lh(i){let t=new Le,e=new oe,n=(s,r,a,o,l=0,c)=>{let d=new Ri(s);d.position.set(r,a,o),d.rotation.y=l,d.pose=c?"stand":"sit",d.act=c||"",d.scale.multiplyScalar(.85),t.add(d),(t.crew=t.crew||[]).push(d)};if(Af[i]){qx(e,-1.7);let s={roba:"#2f7fb0",karo:"#2f8a4a",veg:"#d9452e",lift:"#c9427a"}[i];e.add(Me(s),ct(2,.14,1),[.35,.92,0]).add(U.wood,ct(2,.3,.06),[.35,1.05,.5]).add(U.wood,ct(2,.3,.06),[.35,1.05,-.5]).add(U.brass,ct(2.02,.05,.08),[.35,1.2,.5]);for(let r of[-1,1])Wi(e,.5,.42,r*.56,.42),e.add(U.wood,wt(.03,.03,1.9,8),[-1.4,.95,r*.32],[0,0,Math.PI/2]);Af[i](e,.5),n(i,-.5,.72,0,-Math.PI/2)}else if(i==="tuk"){let s=Me("#f2b22c"),r=Me("#22242e");e.add(s,ct(1.7,.6,1.1,.12),[.1,.65,0]).add(r,ct(1.75,.1,1.14,.04),[.1,1.78,0]).add(s,ct(.5,.9,1,.12),[-.75,.8,0]).add(r,ct(.06,.8,1),[.9,1.3,0]).add(U.glass,ct(.05,.6,.9),[-.72,1.45,0]).add(U.bulb,Ft(.1,10),[-1.02,.8,0]);for(let a of[-1,1])e.add(r,wt(.03,.03,.8,6),[-.6,1.35,a*.5]).add(r,wt(.03,.03,.8,6),[.85,1.35,a*.5]),Wi(e,.6,.28,a*.5,.27);Wi(e,-.75,.28,0,.27),n("n6",-.1,.5,0,-Math.PI/2)}else if(i==="bus"){let s=Me("#f6f1e4"),r=Me("#1f6fa8"),a=Me("#27404e",.1);e.add(s,ct(3.6,1.5,1.4,.16),[0,1.2,0]).add(r,ct(3.64,.4,1.44,.1),[0,.75,0]).add(a,ct(3.1,.5,1.46,.04),[.1,1.52,0]).add(a,ct(.06,.55,1.2),[-1.8,1.5,0]).add(U.steel,ct(1.8,.05,1),[.3,2,0]).add(U.bulb,Ft(.1,8),[-1.82,.75,.5]).add(U.wood,ct(.5,.4,.5),[.2,2.2,0]).add(U.red,ct(.6,.3,.5),[.8,2.15,.1]);for(let o of[-1.1,1.15])for(let l of[-1,1])Wi(e,o,.36,l*.66,.34);for(let o=-1;o<3;o++)e.add(s,ct(.09,.5,1.48),[o*.75-.2,1.52,0])}else if(i==="bread"){e.add(U.red,Fe([[-.6,.4,0],[-.3,.85,0],[.2,.8,0],[.6,.4,0]],.035,16,6)).add(U.red,Fe([[-.3,.85,0],[.05,.4,0],[.6,.4,0]],.03,12,6)).add(U.iron,ct(.3,.06,.16),[.22,.92,0]).add(U.steel,Fe([[-.35,.85,0],[-.3,1.15,0],[-.18,1.18,.22]],.025,8,6)),Wi(e,-.6,.36,0,.36),Wi(e,.6,.36,0,.36),e.add(U.wood,ct(1.5,.06,.9),[.1,2.55,0]);for(let s=0;s<24;s++)e.add(U.straw,Ft(.13,10).scale(1,.4,1),[-.5+s%6*.24,2.63+(s/24|0)*.1,-.3+(s/6|0)*.2]);n("x5",.2,.5,0,-Math.PI/2)}else{let s={gas:"#e06a2a",lamp:"#3f9ac0",oil:"#6a8a4a"}[i]||"#3f9ac0",r=Me(s),a=Me("#27404e",.1);e.add(r,ct(1,1.2,1.25,.16),[-1.25,1.05,0]).add(a,ct(.05,.5,1.05),[-1.76,1.35,0]).add(a,ct(.6,.42,1.28,.03),[-1.25,1.38,0]).add(r,ct(2.2,.12,1.3),[.35,.72,0]).add(U.bulb,Ft(.1,8),[-1.78,.75,.45]).add(U.bulb,Ft(.1,8),[-1.78,.75,-.45]);for(let o of[-1,1])e.add(r,ct(2.2,.32,.06),[.35,.92,o*.62]),Wi(e,-1.2,.34,o*.58,.32),Wi(e,.75,.34,o*.58,.32);if(i==="gas")for(let o=0;o<8;o++)e.add(Me(o%3?"#3f8fd0":"#e8b830",.3),me([[.001,0],[.2,0],[.22,.12],[.22,.45],[.12,.6],[.08,.7],[.001,.7]],14),[-.4+o%4*.46,.78,-.3+(o/4|0)*.55]);if(i==="lamp"){e.add(U.iron,ct(2.1,1,.06),[.35,1.4,0]);for(let o=0;o<14;o++)e.add(U.bulb,Ft(.09,8),[-.45+o%7*.27,1.2+(o/7|0)*.42,.1]).add(U.steel,wt(.05,.05,.08,8),[-.45+o%7*.27,1.32+(o/7|0)*.42,.1])}if(i==="oil")for(let o=0;o<6;o++)e.add(Me(o%2?"#3a6a9a":"#c9a83a",.4),wt(.24,.24,.7),[-.35+o%3*.62,1.12,-.28+(o/3|0)*.55]);n(i==="lamp"?"seller":i,.95,.78,.25,0,"wave")}return t.add(e.done()),t}function Rf(){let i=new Le,t=Me("#e8953a",.8),e=Me("#fff4e2",.8),n=Me("#9a5218",.8),s=new oe;s.add(t,Ft(.2,16).scale(1.5,.95,.85),[0,.32,0]).add(e,Ft(.14,12).scale(1.2,.8,.8),[.06,.26,0]).add(t,Ft(.19,16),[.36,.5,0]).add(e,Ft(.09,10),[.5,.44,0]).add(n,Ft(.025,8),[.58,.47,0]);for(let a of[-1,1])s.add(t,new Ye(.07,.15,8),[.34,.7,a*.1],[a*.2,0,0]).add(Ct("#8ae04a",.1),Ft(.035,8),[.51,.54,a*.08]).add(U.iron,Ft(.016,6),[.54,.54,a*.085]);for(let a=0;a<4;a++)s.add(n,new ae(.175,.02,5,14),[-.2+a*.1,.34,0],[0,Math.PI/2,0]);i.add(s.done()),i.legs=[];for(let a of[-.18,.2])for(let o of[-1,1]){let l=new Vt(wt(.045,.04,.28,8).translate(0,-.14,0),t);l.position.set(a,.28,o*.09),l.castShadow=!0,i.add(l),i.legs.push(l)}let r=new Vt(Fe([[0,0,0],[-.16,.1,0],[-.2,.32,0],[-.12,.45,0]],.035,14,7),t);return r.position.set(-.28,.38,0),i.add(r),i.tail=r,i.scale.setScalar(1.35),i}var Ef={tea:["g","#a8380e"],coffee:["c","#2a120a"],lemon:["t","#f3e27a"],mint:["g","#8a4a10"],sahlab:["m","#fff4e2"],karkade:["t","#a01030"],cinn:["m","#b8743a"],sobia:["t","#fffaf0"],mango:["t","#ffb02e"],basbosa:["p","#e89a3a"],omali:["p","#f0c88a"],yansoon:["g","#d9b04a"],helba:["g","#d8c04a"],tamr:["t","#6b2a14"],asab:["t","#b8d06a"],gawafa:["t","#f6c0b0"],nescafe:["m","#8a5630"],farawla:["t","#f0486a"],capp:["m","#d9b088"],hotch:["m","#5a2c18"],rozlaban:["p","#fff8ee"],konafa:["p","#f09a2e"],greent:["g","#a8c05a"],kharoub:["t","#4a2012"],erksous:["t","#2f1a10"],mahwg:["c","#3a1a0c"],batikh:["t","#f04a4a"],portoqan:["t","#ff9a1e"],zabado:["t","#fdeef2"],moz:["t","#fff0b0"],roman:["t","#c01038"],mahal:["p","#fff4f0"],icecof:["t","#a8744a"],zalabia:["p","#e8a84a"],cocktail:["t","#ff6a4a"],fiteer:["p","#e8b45a"]};function Yx(i=1.15){let t=new oe,e=n=>n.map(s=>s.map(r=>r*i));return t.add(Me("#1f9a86",.08),me(e([[.001,0],[.13,0],[.16,.06],[.15,.14],[.06,.25],[.045,.3],[.07,.34],[.04,.38]]),20)).add(U.brass,me(e([[.03,.36],[.05,.44],[.025,.5],[.045,.6],[.022,.66],[.04,.76],[.11,.79],[.11,.8],[.02,.81]]),16)).add(U.pot,me(e([[.02,.81],[.05,.86],[.075,.93],[.05,.93]]),14)).add(U.fire,Ft(.05*i,8),[0,.945*i,0]).add(U.red,Fe(e([[.05,.3,0],[.2,.42,.05],[.24,.2,.12],[.12,.06,.22]]),.016*i,20,6)),t.done()}function Hl(i){if(i==="shisha"){let r=Yx();return r.big=1,r}let[t,e]=Ef[i]||Ef.tea,n=new oe,s=Me(e,.12);if(t==="g"&&n.add(U.steel,wt(.13,.11,.018,22)).add(s,wt(.066,.054,.15,16),[0,.088,0]).add(U.glass,wt(.075,.06,.21,16),[0,.115,0]).add(U.brass,wt(.006,.006,.2,5),[.03,.2,0],[0,0,-.35]),t==="c"&&n.add(U.cream,wt(.14,.11,.022,22)).add(U.cream,me([[.001,.01],[.045,.01],[.075,.1],[.07,.1]],18)).add(s,wt(.066,.066,.006,16),[0,.09,0]).add(U.brass,new ae(.074,.006,5,20).rotateX(Math.PI/2),[0,.1,0]),t==="m"&&n.add(U.cream,me([[.001,0],[.07,0],[.08,.05],[.08,.17],[.074,.17]],18)).add(s,wt(.073,.073,.006,16),[0,.16,0]).add(U.cream,new ae(.045,.014,6,14),[.1,.09,0]),t==="t"&&n.add(s,wt(.07,.05,.24,16),[0,.13,0]).add(U.glass,wt(.08,.058,.3,16),[0,.15,0]).add(U.red,wt(.01,.01,.34,6),[.03,.24,0],[0,0,-.2]).add(s,Ft(.04,8),[-.06,.3,0]),t==="p"){n.add(U.cream,me([[.001,0],[.1,0],[.17,.03],[.165,.035]],22)).add(s,Ft(.12,14).scale(1,.5,1),[0,.05,0]);for(let r=0;r<4;r++)n.add(Me("#7a4a20"),Ft(.018,6),[Math.cos(r*1.6)*.05,.11,Math.sin(r*1.6)*.05])}return n.done()}var Cf={drum(i){let t=new oe;t.add(U.red,wt(.3,.3,.34,24),[0,0,0],[Math.PI/2,0,0]).add(U.cream,wt(.29,.29,.36,24),[0,0,0],[Math.PI/2,0,0]).add(U.brass,new ae(.3,.025,7,26),[0,0,.17]).add(U.brass,new ae(.3,.025,7,26),[0,0,-.17]),i.hold("spine",t.done(),[0,.95,.42])},pipe(i){let t=new oe;t.add(U.wood,wt(.022,.035,.6,10),[0,0,.3],[Math.PI/2-.25,0,0]).add(U.brass,me([[.035,0],[.06,.1],[.12,.16]],16),[0,-.08,.58],[Math.PI/2-.25,0,0]),i.hold("head",t.done(),[0,1.6,.24])},box(i){let t=new oe;t.add(U.iron,ct(.72,.36,.22,.05),[0,0,0]).add(U.steel,wt(.13,.13,.02,22),[-.2,0,.115],[Math.PI/2,0,0]).add(U.steel,wt(.13,.13,.02,22),[.2,0,.115],[Math.PI/2,0,0]).add(U.red,wt(.07,.07,.03,18),[-.2,0,.118],[Math.PI/2,0,0]).add(U.red,wt(.07,.07,.03,18),[.2,0,.118],[Math.PI/2,0,0]).add(U.brass,ct(.16,.1,.02),[0,.02,.115]).add(U.steel,Fe([[-.3,.18,0],[-.28,.28,0],[.28,.28,0],[.3,.18,0]],.02,16,6));let e=t.done();e.position.set(-.38,1.98,.02),i.add(e)},mic(i){let t=new oe;t.add(U.iron,wt(.02,.028,.2,10)).add(U.steel,Ft(.05,12),[0,.13,0]);let e=t.done();e.position.set(-.06,1.42,.4),e.rotation.x=-.5,i.add(e)},candy(i){let t=new oe;t.add(U.wood,wt(.03,.03,1.8,8),[0,.5,0]);for(let n=0;n<16;n++)t.add(Me(["#ff9ac4","#9ad8ff","#fff4fa"][n%3],.9),Ft(.15,10).scale(1,1.25,1),[Math.cos(n*2.4)*.22,.75+(n/5|0)*.24,Math.sin(n*2.4)*.22]);let e=t.done();e.position.set(-.5,.8,.2),i.add(e)},erk(i){let t=new oe;t.add(U.brass,me([[.001,0],[.2,0],[.27,.2],[.24,.42],[.1,.55],[.12,.65],[.001,.7]],22)).add(U.brass,Fe([[.2,.3,.1],[.36,.4,.16],[.4,.6,.2]],.028,10,7)).add(U.cream,wt(.16,.2,.16,14),[0,.72,0]),i.hold("spine",t.done(),[.12,.72,.3])},fol(i){let t=new oe;for(let e=0;e<3;e++)for(let n=0;n<9;n++)t.add(U.cream,Ft(.035,7),[-.1+e*.1,-n*.065,0]);i.hold("fL",t.done(),[.32,.7,.1])},bag(i){let t=new oe;t.add(U.wood,ct(.34,.3,.14,.04)).add(U.brass,ct(.08,.06,.02),[0,.03,.08]),i.hold("fL",t.done(),[.34,.5,.04])},puppets(i){let t=new Le;for(let[e,n]of[[-1,"kid"],[1,"kid"]]){let s=new Ri(n);s.scale.setScalar(.34),s.act="dance",s.position.set(e*.34,1.42,.52),t.add(s),(i.pups=i.pups||[]).push(s)}i.add(t)},slip(i){let t=new oe;t.add(Me("#3f8fd0",.5),ct(.12,.03,.32,.014)).add(U.red,Fe([[-.05,.02,-.02],[0,.07,.04],[.05,.02,-.02]],.014,10,5)),i.hold("fR",t.done(),[-.3,.56,.1])}},Dh={drum:"drum",miz:"pipe",dj:"box",candy:"candy",erk:"erk",fol:"fol",sup:"bag",gam:"bag",ara:"puppets"},Nh={groom:"dance",bride:"dance",drum:"drum",miz:"pipe",dj:"box",guest:"sing",ara:"show",star:"wave"};var Pn=[-1.2,1.35,-1.5,1.5,-1.35,1.3,-1.2,1.55,-1.6,1.25,-1.2,.4],Xl=2.75,fs=i=>-i*Xl,Zx=["#d8402e","#1f8a80","#f0a32e","#2f7fb4","#c9427a","#5a9a3c"],Wl=class{constructor(t,e){Ih(t),this.O=t,this.X=e;let n=this.s=new vi,s=0,r=t.g,a=Vl[t.st||0],o=Ch(r,t.sea),l=t.map;n.background=new Dt("#8fd0e6"),n.fog=new ts("#cfe6e0",20,44),n.environment=e.env,n.environmentIntensity=.4;let c=this.sun=new ki("#ffe0a8",2.7);c.castShadow=!0,c.shadow.mapSize.set(e.q?2048:1024,e.q?2048:1024),Object.assign(c.shadow.camera,{left:-9,right:9,top:11,bottom:-11,near:1,far:40}),c.shadow.normalBias=.03,c.shadow.radius=4,n.add(c,c.target,new rs("#fff2d8","#7a6a48",.95)),this.cam=new Xe(44,1,.5,80),this.len=11*Xl,this.z=t.at??0;let d={d:["#7fb356","#6aa348"],s:["#e6c084","#d9ae6c"],c:["#ecd3a0","#e0c188"],n:["#a8b45e","#94a24e"]}[l]||["#c9b07a","#b89c66"],p=new oe,u=11+r*7,h=()=>(u=u*16807%2147483647)/2147483647,f=xe(1024,1024,(R,N)=>{R.fillStyle=d[0],R.fillRect(0,0,N,N);for(let P=0;P<260;P++)R.fillStyle=P%3?d[1]:"rgba(255,246,206,.16)",R.globalAlpha=.3+h()*.4,R.beginPath(),R.ellipse(h()*N,h()*N,14+h()*60,8+h()*28,h()*3,0,7),R.fill();R.globalAlpha=1;for(let P=0;P<700;P++)R.fillStyle=l==="d"?["#4f8a34","#9ad06a","#f3cf5a"][P%3]:["#b98a4c","#f6e2b4"][P%2],R.fillRect(h()*N,h()*N,3,7)});f.wrapS=f.wrapT=Kn,f.repeat.set(2,4);let y=new Vt(new he(26,60),Ct("#fff",.95,0,{map:f}));if(y.rotation.x=-Math.PI/2,y.position.set(0,-.02,-14),y.receiveShadow=!0,n.add(y),this.side=r%2?1:-1,o){let R=xe(256,256,k=>{k.fillStyle="#2f9fc6",k.fillRect(0,0,256,256);for(let K=0;K<40;K++){k.strokeStyle=`rgba(220,248,255,${.15+h()*.35})`,k.lineWidth=2+h()*3;let L=h()*256,Y=h()*256;k.beginPath(),k.moveTo(L,Y),k.quadraticCurveTo(L+16,Y-7,L+34,Y),k.stroke()}});R.wrapS=R.wrapT=Kn,R.repeat.set(2,12),this.wt=R;let N=new is,P=this.side,B=[];for(let k=0;k<=30;k++){let K=8-k*1.6;B.push([P*(5.05+Math.sin(k*.7)*.22),K])}N.moveTo(P*14,-8),B.forEach(([k,K])=>N.lineTo(k,-K)),N.lineTo(P*14,40);let V=new er(N);V.rotateX(-Math.PI/2);let X=V.attributes.uv,q=V.attributes.position;for(let k=0;k<X.count;k++)X.setXY(k,q.getX(k)*.12,q.getZ(k)*.02);let w=new Vt(V,Ct("#fff",.12,.05,{map:R}));w.position.y=.012,n.add(w);let F=new Vt(new bi(new Gn(B.map(([k,K])=>new G(k,.02,K))),90,.1,5),Ct("#ffffff",.8));F.scale.y=.3,n.add(F),this.boats=[0,1,2].map(k=>{let K=new oe().add(U.wood,Ft(.5,14).scale(1.5,.5,.6),[0,.1,0]).add(Ct(["#e0562e","#2f7fb4","#f0b43c"][k],.5),new ae(.5,.06,6,20).rotateX(Math.PI/2).scale(1.5,1,.6),[0,.16,0]).add(U.wood,wt(.03,.04,1.9,7),[.1,1,0]).add(Ct("#fffaf0",.8,0,{side:Ue}),new er(new is([[0,0],[1.1,.1],[.05,1.6]].map(L=>new ht(...L)))),[.12,.3,0]).done();return K.position.set(this.side*6.3,0,-3-k*9.5),n.add(K),K})}let g=[[Pn[0]-.4,3.4],...Pn.map((R,N)=>[R,fs(N)]),[0,fs(11)-3]],_=new Gn(g.map(([R,N])=>new G(R,0,N)),!1,"centripetal"),M=200,A=(R,N,P,B,V)=>{let X=[],q=[],w=[];for(let K=0;K<=M;K++){let L=P+(B-P)*K/M,Y=_.getPoint(L),z=_.getTangent(L),tt=-z.z,rt=z.x,dt=Math.hypot(tt,rt);if(X.push(Y.x+tt/dt*R,N,Y.z+rt/dt*R,Y.x-tt/dt*R,N,Y.z-rt/dt*R),w.push(0,K*.4,1,K*.4),K<M){let it=K*2;q.push(it,it+1,it+2,it+1,it+3,it+2)}}let F=new Ne;F.setAttribute("position",new jt(X,3)),F.setAttribute("uv",new jt(w,2)),F.setIndex(q),F.computeVertexNormals();let k=new Vt(F,V);V.side=Ue,k.receiveShadow=!0,n.add(k)},T=(R,N)=>{let P=xe(128,128,B=>{B.fillStyle=N,B.fillRect(0,0,128,128);for(let V=0;V<4;V++)for(let X=0;X<4;X++)B.fillStyle=R,B.globalAlpha=.75+h()*.25,B.beginPath(),B.roundRect(X*32+V%2*16-14,V*32+3,27,26,8),B.fill();B.globalAlpha=1});return P.wrapS=P.wrapT=Kn,P},C=Math.min(1,(t.open+1.02)/13);A(.72,.004,0,1,Ct("#8a6844",.95)),A(.6,.01,0,1,Ct("#cbb8a4",.9,0,{map:T("#b8a898","#97877a")})),A(.6,.016,0,C,Ct("#fff",.85,0,{map:T("#ffd892","#d99a4c")})),this.lit=[];for(let R=0;R<12;R++){let N=Pn[R]>0,P=N?-2.75:2.75,B=fs(R)-.35,V=R<t.open||t.done[R],X=R===t.open,q=V||X?Zx[(R+r)%6]:"#8a8494",w=V||X?["#f6dfb0","#fbeed2","#e9c794","#f3d6b8"][(R+r)%4]:"#aaa4b0",F=new oe,k=Ct(w,.85),K=Ct(q,.5),L=Ct(V||X?"#5b2f18":"#5f5a68",.7),Y=1.5+R*7%3*.22;F.add(k,ct(2.1,Y,1.5,.06),[0,Y/2,0]).add(L,ct(2.24,.12,1.64,.03),[0,Y+.03,0]).add(K,ct(1.9,.1,1.3,.03),[0,Y+.13,0]).add(L,ct(1.5,.86,.06),[0,.5,.76]).add(L,ct(2.2,.1,1.62),[0,.05,.02]);for(let it=0;it<7;it++)F.add(it%2?Ct("#fff6e0",.8):K,ct(.29,.06,.62,.02),[-.87+it*.29,1.12,1],[.42,0,0]);for(let it=0;it<12;it++)F.add(Ct(V||X?["#d8402e","#f0b43c","#5ab04a","#2f7fb4"][it%4]:"#8f8a98",.6),Ft(.085,8),[-.55+it%6*.22,.24+(it/6|0)*.2,.98]);F.add(U.wood,ct(1.4,.16,.3),[0,.1,.98]);let z=F.done();if(V){let it=new Vt(new he(1.36,.72),new ke({color:"#ffd27a"}));it.position.set(0,.54,.795),z.add(it);let Rt=new Mi(new ii({map:t.glow||(t.glow=xe(64,64,Qt=>{let Lt=Qt.createRadialGradient(32,32,0,32,32,32);Lt.addColorStop(0,"rgba(255,214,120,.8)"),Lt.addColorStop(1,"rgba(255,170,60,0)"),Qt.fillStyle=Lt,Qt.fillRect(0,0,64,64)})),blending:os,depthWrite:!1,opacity:.55}));Rt.scale.setScalar(2.3),Rt.position.set(0,.6,1.2),z.add(Rt)}let tt=xe(512,112,(it,Rt,Qt)=>{it.fillStyle=V||X?"#7a1c14":"#4a4656",it.fillRect(0,0,Rt,Qt),it.strokeStyle=V||X?"#f3c04a":"#8f8a98",it.lineWidth=9,it.strokeRect(7,7,Rt-14,Qt-14),it.fillStyle=V||X?"#ffe6a4":"#cfcad6",it.font=`68px ${e.FONT}`,it.textAlign="center",it.textBaseline="middle",it.fillText(t.shops[R],Rt/2,Qt/2+3,Rt-50)}),rt=new Vt(new he(1.95,.43),new ke({map:tt}));rt.position.set(0,1.5,.98),rt.rotation.x=-.28,z.add(rt),z.position.set(P,0,B),z.rotation.y=N?.42:-.42,n.add(z),this.lit.push(z);let dt=new oe().add(U.wood,wt(.64,.7,.16,30),[0,.08,0]).add(V||X?U.brass:U.steel,new ae(.6,.06,8,34).rotateX(Math.PI/2),[0,.17,0]).add(Ct(V?"#1f9a72":X?"#e0452e":"#7f7a8c",.4),wt(.56,.56,.05,30),[0,.17,0]).done();dt.position.set(Pn[R],0,fs(R)),n.add(dt),X&&(this.now=dt)}let x=(R,N,P=1)=>{p.add(U.wood,Fe([[R,0,N],[R+.1*P,.9*P,N],[R+.04*P,1.8*P,N]],.09*P,10,7));for(let B=0;B<8;B++){let V=B*.785+R;p.add(B%2?U.leaf:U.leaf2,new $e(1,8,5).scale(.55*P,.035*P,.13*P).translate(.5*P,0,0),[R+.04*P,1.84*P,N],[0,V,-.42])}p.add(U.pot,Ft(.1*P,8),[R+.1*P,1.72*P,N+.1])},m=(R,N,P=1)=>{p.add(U.wood,wt(.09*P,.12*P,.8*P,8),[R,.4*P,N]).add(U.leaf,Ft(.55*P,12),[R,1.1*P,N]).add(U.leaf2,Ft(.4*P,12),[R+.3*P,.95*P,N+.2]);for(let B=0;B<7;B++)p.add(U.pot,Ft(.065*P,6),[R+Math.cos(B*2.4)*.5*P,1*P+B%3*.16,N+Math.sin(B*2.4)*.45*P])},v=(R,N,P)=>p.add(Ct("#e2b76c",.9,0,{flatShading:!0}),new Ye(1.5*P,1.9*P,4,6),[R,.95*P,N],[0,.5,0]),E=(R,N)=>p.add(U.iron,wt(.03,.05,1.3,7),[R,.65,N]).add(U.bulb,Ft(.1,9),[R,1.36,N]).add(U.iron,new Ye(.13,.1,8),[R,1.48,N]);for(let R=0;R<24;R++){let N=R%2?1:-1,P=2-R*1.42,B=N*(4.35+R*5%3*.22);o&&N===this.side&&Math.abs(B)>4.6||(l==="d"||l===void 0&&R%3===0?m(B,P,.8+R%3*.12):x(B,P,.8+R%3*.14))}for(let R=0;R<12;R+=2)E(Pn[R]>0?Pn[R]+1:Pn[R]-1,fs(R)-1.3);if(/pyr|step/.test(di[r])&&[[-4.1,-4.6,.85],[4.2,-12.5,1],[-4.2,-20.4,1.1]].forEach(R=>v(...R)),/dome|minaret/.test(di[r])&&[[-4.4,-8.4],[4.4,-18.5]].forEach(([R,N])=>{p.add(U.cream,ct(1.3,.9,1.3),[R,.45,N]).add(Ct("#4aa08a",.4),Ft(.62,18),[R,1,N]).add(U.brass,Ft(.07),[R,1.68,N]).add(U.cream,wt(.13,.17,2.3,10),[R+.8,1.15,N]).add(U.brass,new Ye(.16,.4,10),[R+.8,2.5,N]).add(U.wood,wt(.23,.23,.08,12),[R+.8,1.8,N])}),/light/.test(di[r]))for(let R=0;R<6;R++)p.add(R%2?U.red:U.cream,wt(.34-R*.035,.38-R*.035,.5,16),[this.side*4.5,.25+R*.5,-13.6]);/pylon|fort/.test(di[r])&&[[-4.3,-11],[4.3,-22]].forEach(([R,N])=>{for(let P of[-1,1])p.add(Ct("#ddb272",.9),new cn(.42,.6,2.1,4),[R+P*.62,1.05,N],[0,Math.PI/4,0]);p.add(Ct("#ddb272",.9),ct(.8,.3,.5),[R,1.5,N])}),/mount|dune/.test(di[r])&&[[-6.2,-7],[6.4,-16],[-6.4,-25]].forEach(([R,N],P)=>p.add(Ct(["#c07a50","#b06a44","#cf8a5c"][P],.95,0,{flatShading:!0}),new Ye(2.3,2.7,6,3),[R,1.1,N],[0,P,0])),/pig/.test(di[r])&&[[4.4,-7.4],[-4.4,-17]].forEach(([R,N])=>p.add(Ct("#d8a468",.9),me([[.7,0],[.62,.9],[.4,1.7],[.08,2.3]],14),[R,0,N])),n.add(p.done());let D=new Vt(new he(40,8.4),new ke({map:xe(2048,420,(R,N,P)=>Rh(R,N,P,r,!1,o)),fog:!1,toneMapped:!1}));if(D.position.set(0,3.6,fs(11)-9),D.rotation.x=-.25,n.add(D),t.here){let R=this.zk=new Ri("waiter"),N=t.open;R.position.set(Pn[N]+(Pn[N]>0?1:-1),0,fs(N)+.25),R.rotation.y=Pn[N]>0?-.35:.35,R.act="wave",R.scale.multiplyScalar(.82),n.add(R)}this.t=0,this.fit()}fit(){let t=this.cam;t.aspect=this.X.W/this.X.H,t.fov=Math.min(64,2*Math.atan(Math.tan(19.5*Math.PI/180)/t.aspect)*180/Math.PI),t.updateProjectionMatrix(),this.place()}place(){let t=this.cam,e=this.z;t.position.set(0,9.2,e+6.9),t.lookAt(0,0,e-2.1),t.updateMatrixWorld(),this.sun.position.set(-5,12,e+3),this.sun.target.position.set(0,0,e-3)}pr(t,e,n=0){let s=new G(t,n,e).project(this.cam);return[(s.x+1)/2*this.X.W,(1-s.y)/2*this.X.H,s.z]}ppu(t,e){return this.X.H/(2*Math.tan(this.cam.fov*Math.PI/360)*new G(t,0,e).distanceTo(this.cam.position))}frame(t,e){this.t+=t,this.z=e,this.place(),this.zk&&this.zk.step(t),this.wt&&(this.wt.offset.y=this.t*.012,this.boats.forEach((n,s)=>{n.position.y=Math.sin(this.t*1.3+s)*.05,n.rotation.z=Math.sin(this.t+s)*.05,n.position.z=-3-s*9.5+Math.sin(this.t*.12+s*2)*2.4})),this.now&&this.now.scale.setScalar(1+Math.sin(this.t*4)*.035)}render(){this.X.R.toneMappingExposure=1.05,this.X.R.render(this.s,this.cam)}end(){this.zk&&this.zk.m.skeleton.dispose(),this.X.free(this.s),this.s.clear()}};var le,zh,ge=null,Xn=1,In=1,Pi=1,mr=1;var Pf=0,ql=0,Ta=60,Oh=2,Lf="Rakkas, sans-serif",wa=new G;var fi=i=>(i-900)/100,Uh=()=>le||(le=new Nl({antialias:!0,powerPreference:"high-performance"}),le.toneMapping=sa,le.shadowMap.enabled=!0,le.shadowMap.type=Vo,le.domElement.id="gl3",le.domElement.addEventListener("webglcontextlost",i=>i.preventDefault()),zh=new cr(le).fromScene(new Ol,.04).texture,le),If=0,Fh=i=>{let t=mr===i&&If;If=1,mr=i,_f([.55,.75,1][i]),Oh=[1.25,1.75,2.75][i],t||(Pi=Math.min(devicePixelRatio||1,Oh),Xi=0,le&&(le.shadowMap.autoUpdate=!0)),ps=0,le&&(le.shadowMap.needsUpdate=!0)},pr=i=>i.traverse(t=>{if(t.isSkinnedMesh)return t.skeleton&&t.skeleton.dispose();if(t.geometry&&t.geometry.dispose(),t.material&&!t.material.keep){let e=t.material;e.map&&e.map.dispose(),e.dispose()}}),bM=i=>i.dz||0,Yl=class{constructor(t){this.O=t;let e=this.s=new vi,n=t.night,s=n?"#1a1438":"#8ec8dc";e.background=new Dt(s),e.fog=new ts(n?"#3a2450":"#e8c8a0",26,60),e.environment=zh,e.environmentIntensity=n?.26:.36,this.dz=t.dz||0;let r=this.sun=new ki(n?"#ffc890":"#ffdca4",n?1.75:2.6);r.position.set(-5,11,-3.5+this.dz),r.target.position.set(0,0,.3+this.dz*.5),r.castShadow=!0;let a=[1024,1536,2048][mr];r.shadow.mapSize.set(a,a),Object.assign(r.shadow.camera,{left:-8.5,right:8.5,top:9,bottom:-8.5-this.dz,near:1,far:28}),r.shadow.normalBias=.03,r.shadow.bias=-4e-4,r.shadow.radius=5,e.add(r,r.target),this.hemi=new rs(n?"#c8b4ff":"#ffe9cc",n?"#6a3428":"#6a3a2c",n?.62:.85),this.fill=new ki("#ffe6cc",n?.62:.72),this.fill.position.set(2,6,10);let o=this.p1=new wi("#ff8a3a",n?16:9,7,1.8);o.position.set(2.3,1.2,5.2+this.dz);let l=this.p2=new wi("#ffc070",n?34:12,11,1.6);if(l.position.set(0,2.8,-4.6),e.add(this.hemi,this.fill,o,l),n&&mr){let h=this.p3=new wi("#ffc27a",20,10,1.6);h.position.set(0,3.2,2),e.add(h)}this.C=wf(e,Lf,t),this.P=new Map,this.G=new Map,this.cups=new Map,this.cam=new Xe(60,1,.5,70),this.t=0,this.puff=[];let c=new ii({map:this.C.glowT,transparent:!0,opacity:.3,depthWrite:!1,color:"#ffffff"});for(let h=0;h<[10,18,30][mr];h++){let f=new Mi(c.clone());f.visible=!1,e.add(f),this.puff.push({m:f,l:0})}this.boss=this.man("boss",-385,1355+this.dz*100,.9),this.boss.act="hip",this.coal=this.man("coal",300,1375+this.dz*100,-.95),this.coal.act="fan",this.z=this.man("waiter",-160,1430+this.dz*100,Math.PI),this.z.tray=1,this.zx=null;let d=this.tray=new Le,p=new Vt(wt(.31,.28,.03,32),U.brass),u=new Vt(new ae(.31,.018,8,34).rotateX(Math.PI/2),U.brass);p.castShadow=!0,u.position.y=.015,d.add(p,u),d.position.set(-.42,1.62,.32),this.z.add(d),this.tk="",t.staff&&t.staff.forEach((h,f)=>{h==="dahab"&&(this.cash=this.man(h,-120,1180+this.dz*100,0),this.cash.position.set(-1.55,0,6.8+this.dz),this.cash.rotation.y=-1.2,this.cash.act="talk"),h==="awatef"&&(this.coal2=this.man("x5",370,1290+this.dz*100,-1))}),this.tv=[],(t.tv||[]).forEach((h,f)=>{let y=new ns(h);y.colorSpace=ze;let g=[3.3,-3.3,0][f],_=[3.35,3.35,4.1][f],M=new oe().add(U.iron,ct(2,1.2,.1,.04),[0,0,0]).done(),A=new Vt(new he(1.86,1.05),new ke({map:y,toneMapped:!1}));A.position.z=.06,M.add(A),M.position.set(g,_,-6.2),M.rotation.x=-.16,e.add(M),this.tv.push(y)}),this.fit()}man(t,e,n,s=0){let r=new Ri(zl[t]?t:"n1");return r.who=t,r.position.set(e/100,0,fi(n)),r.rotation.y=s,r.X=e,r.Y=n,Dh[t]&&Cf[Dh[t]](r),this.s.add(r),r}fit(){let t=this.cam,e=33.4+this.dz*1.2;t.aspect=Xn/In,t.fov=Math.min(74,2*Math.atan(Math.tan(e/2*Math.PI/180)/t.aspect)*180/Math.PI);let n=this.dz*.75;this.cy=11.6+this.dz*.5,this.cz=12.6+n,t.position.set(0,this.cy,this.cz),this.look=-.2+n+(this.O.lift||0),t.lookAt(0,0,this.look),t.updateProjectionMatrix(),t.updateMatrixWorld()}pr(t,e,n=0){return wa.set(t/100,n,fi(e)).project(this.cam),[(wa.x+1)/2*Xn,(1-wa.y)/2*In]}ppu(t,e){let n=wa.set(t/100,1,fi(e)).distanceTo(this.cam.position);return In/(2*Math.tan(this.cam.fov*Math.PI/360)*n)}unpr(t,e){let n=new na;n.setFromCamera(new ht(t/Xn*2-1,1-e/In*2),this.cam);let s=n.ray.origin,r=n.ray.direction,a=-s.y/r.y;return[(s.x+r.x*a)*100,(s.z+r.z*a)*100+900]}people(t,e){let n=this.P,s=new Map(t.map(a=>[a.key,a])),r=[];for(let[a,o]of n)s.has(a)||r.push([a,o]);for(let a of t){let o=n.get(a.key);if(!o){let h=r.findIndex(([,f])=>f.who===a.who&&Math.hypot(f.X-a.x,f.Y-a.y)<170);h>=0?(o=r[h][1],n.delete(r[h][0]),r.splice(h,1),o.fromX=1):o=this.man(a.who,a.x,a.y,a.ry??0),n.set(a.key,o)}let l=1-Math.exp(-e*(a.sit?9:14)),c=o.X,d=o.Y;o.X+=(a.x-o.X)*l,o.Y+=(a.y-o.Y)*l;let p=Math.hypot(o.X-c,o.Y-d)/100/Math.max(e,.001);o.position.set(o.X/100,a.spin?Math.abs(Math.sin(this.t*6))*.9:0,fi(o.Y)),o.sp+=((a.sit?0:p)-o.sp)*Math.min(1,e*12);let u=a.ry;if(p>.25&&!a.sit&&(u=Math.atan2(o.X-c,o.Y-d)),u!=null){let h=(u-o.rotation.y)%6.2832;h>Math.PI&&(h-=6.2832),h<-Math.PI&&(h+=6.2832),o.rotation.y+=h*(1-Math.exp(-e*10))}a.spin&&(o.rotation.y+=e*14),o.pose=a.sit?"sit":"stand",o.act=a.act||"",o.fig=a.fig||null,o.look=a.look||null,o.clap=a.clap,a.talk&&(o.talk=.2),a.paper&&!o.pp&&(o.pp=new Vt(new he(.62,.42),Ct("#f6efdc",.9,0,{side:Ue,map:xe(128,90,h=>{h.fillStyle="#f6efdc",h.fillRect(0,0,128,90),h.fillStyle="#4a3a30",h.fillRect(8,8,112,12);for(let f=0;f<7;f++)h.fillRect(8,28+f*8,52,3),h.fillRect(68,28+f*8,52,3)})})),o.pp.position.set(0,1.1,.52),o.pp.rotation.x=-.5,o.add(o.pp)),o.pp&&(o.pp.visible=!!a.paper),o.step(e),o.pups&&o.pups.forEach(h=>h.step(e))}r.forEach(([a,o])=>{n.delete(a),this.s.remove(o),o.m.skeleton.dispose()})}things(t,e){let n=this.G,s=new Set(t.map(r=>r.key));for(let[r,a]of n)s.has(r)||(this.s.remove(a),pr(a),n.delete(r));for(let r of t){let a=n.get(r.key);a||(a=r.make(),n.set(r.key,a),this.s.add(a),a.position.set(r.x/100,0,fi(r.y)));let o=1-Math.exp(-e*14),l=r.x/100;if(a.position.x+=(l-a.position.x)*o,a.position.z+=(fi(r.y)-a.position.z)*o,a.position.y=(r.h||0)+(r.go&&r.bob?Math.abs(Math.sin(this.t*9))*.035:0),a.rotation.y=r.ry||0,r.roll&&(a.rotation.z-=e*7),a.crew&&a.crew.forEach(c=>c.step(e)),a.legs){let c=r.go?Math.sin(this.t*13):0;a.legs.forEach((d,p)=>{d.rotation.z=c*(p%3?-.6:.6)}),a.tail.rotation.z=Math.sin(this.t*3)*.2}}}smoke(t,e,n,s){let r=this.puff.find(a=>a.l<=0);r&&(r.l=r.T=s?2.4:1.3,r.big=s,r.m.position.set(t/100,n,fi(e)),r.m.visible=!0)}frame(t,e,n){this.t+=t;let s=this.t,r=[],a=n.chair;n.places=n.places||(()=>[2]),e.seats.forEach((x,m)=>{let v=x.c;if(!v||v.st==="walk")return;let E=[v.who,...v.mates],D=n.places(E.length),R=v.st==="drink",N=v.st==="want"||v.st==="ok"?v.p/v.full:1,P=this.z;E.forEach((X,q)=>{let w=D[q],[F,k]=a[w],K=E.length>1,L=n.sing===v.id&&!q;r.push({key:`s${v.id}-${q}`,who:X,x:x.x+F*.97,y:x.y+k*.97,ry:[Math.PI/2,-Math.PI/2,0,Math.PI][w],sit:!L,act:L?"sing":R&&Math.floor(s/5+q+m)%3?"drink":N<.35&&!q?"call":v.st==="want"&&!q?"wait":"chat",clap:e.clap>0&&X!=="miser",look:v.st==="want"&&!q?P.position:null,talk:K&&v.st!=="want"&&Math.floor(s/2.3)%E.length===q&&Math.sin(s*2+m)>-.2||n.talk===X,paper:e.news===v.id&&!q&&!e.newsDone})});let B=R?v.id+v.items.join():"",V=this.cups.get(m);if(!V||V.k!==B){if(V&&V.g&&(this.s.remove(V.g),pr(V.g)),V={k:B,g:null,hk:null},B){let X=V.g=new Le;v.items.forEach((q,w)=>{let F=D[w];if(F===void 0)return;let[k,K]=a[F],L=Hl(q);if(L.big){let Y=k?k*.92:62,z=K?K*.7:(K||1)*58;L.position.set(Y/100,0,z/100),V.hk=[x.x+Y,x.y+z]}else L.position.set(k*.0036,.88,K*.0036);X.add(L)}),X.position.set(x.x/100,0,fi(x.y)),this.s.add(X)}this.cups.set(m,V)}V.g&&Math.random()<t*(V.hk?1.6:.7)&&(V.hk?this.smoke(x.x+(Math.random()-.5)*60,x.y+10,1.5,1):this.smoke(x.x+(Math.random()-.5)*40,x.y,1.05))}),e.seats.forEach((x,m)=>{(!x.c||x.c.st==="walk")&&this.cups.get(m)&&this.cups.get(m).g&&(this.s.remove(this.cups.get(m).g),pr(this.cups.get(m).g),this.cups.delete(m))});let o=[];for(let x of n.actors||[]){if(x.hid)continue;if(x.img&&x.img[0]==="c"){o.push({key:"v"+x.id,x:x.x,y:x.y,go:x.go,bob:1,ry:x.dir>0?Math.PI:0,make:()=>Lh(x.img.slice(2).replace(/_1$/,""))});continue}let m=x.who||x.z||x.k;if(!m)continue;let v=x.hold&&x.done||x.z&&!x.go;r.push({key:x.seat?`s${x.c.id}-${x.nth}`:"a"+x.id,who:m,x:x.x,y:x.y,ry:x.st==="ask"||x.st==="talk"||v||x.tr&&!x.go?0:void 0,act:x.z?v||!x.go?Nh[m]||"dance":m==="drum"||m==="miz"||m==="dj"?Nh[m]:"":x.act||(x.st==="ask"||x.st==="talk"||x.tb?"talk":(x.fightR,"")),fig:x.fig,talk:x.st==="ask"||x.st==="talk"||x.tb||n.talk===m,spin:x.spin})}n.cat&&o.push({key:"cat",x:n.cat.x,y:n.cat.y,go:n.cat.go,ry:n.cat.dir>0?0:Math.PI,make:Rf}),n.ball&&o.push({key:"ball",x:n.ball.x,y:n.ball.y,h:n.ball.h,roll:1,make:()=>{let x=new Le,m=new Vt(new $e(.17,20,14),Ct("#fff",.5,0,{map:xe(128,64,v=>{v.fillStyle="#fff",v.fillRect(0,0,128,64),v.fillStyle="#1c1f30";for(let E=0;E<10;E++)v.beginPath(),v.arc(E%5*28+12+(E/5|0)*14,16+(E/5|0)*32,7,0,7),v.fill()})}));return m.castShadow=!0,x.add(m),x}}),n.moto&&o.push({key:"moto",...n.moto,make:()=>Lh("bread")}),e.w2&&r.push({key:"w2",who:"samir",x:e.w2.x,y:e.w2.y,act:e.w2.h>0?"give":""}),this.people(r,t),this.things(o,t);let l=this.z,c=e.w;(this.zx===null||Math.hypot(c.x-l.X,c.y-l.Y)>500)&&(this.zx=1,l.X=c.x,l.Y=c.y);let d=1-Math.exp(-t*14),p=l.X,u=l.Y;l.X+=(c.x-l.X)*d,l.Y+=(c.y-l.Y)*d;let h=Math.hypot(l.X-p,l.Y-u)/100/Math.max(t,.001);l.sp+=(h-l.sp)*Math.min(1,t*12),l.position.set(l.X/100,0,fi(l.Y));let f=h>.3?Math.atan2(l.X-p,l.Y-u):e.face?Math.atan2(e.face[0]-l.X,e.face[1]-l.Y):null;if(f!==null){let x=(f-l.rotation.y)%6.2832;x>Math.PI&&(x-=6.2832),x<-Math.PI&&(x+=6.2832),l.rotation.y+=x*(1-Math.exp(-t*12))}l.act=e.hold>0&&e.face&&h<.5?"give":"",l.look=e.face&&h<.5?wa.set(e.face[0]/100,1,fi(e.face[1])).clone():null,l.talk=n.talk==="waiter"?.2:l.talk,l.step(t);let y=e.tray.flatMap(x=>x.items).slice(0,6),g=y.join();if(g!==this.tk){for(this.tk=g;this.tray.children.length>2;){let x=this.tray.children[2];this.tray.remove(x),pr(x)}y.forEach((x,m)=>{let v=Hl(x),E=m/y.length*6.28;v.position.set(y.length>1?Math.cos(E)*.17:0,.02,y.length>1?Math.sin(E)*.17:0),v.big?v.scale.setScalar(.55):v.scale.setScalar(.9),this.tray.add(v)})}for(let[x,m]of[[this.boss,"boss"],[this.coal,"coal"],[this.cash,""],[this.coal2,""]])x&&(m&&(x.talk=n.talk===m?.2:x.talk),x.step(t));this.boss.act=n.talk==="boss"?"talk":e.fire.length?"fan":e.clap>0?"clap":"hip",this.coal2&&(this.coal2.act="fan"),e.fire.length&&Math.random()<t*2.4&&this.smoke(-315,1460+this.dz*100,1.5);for(let x of this.puff)if(x.l>0){x.l-=t;let m=1-x.l/x.T;x.m.position.y+=t*(x.big?.5:.36),x.m.position.x+=Math.sin(s*2+x.T)*t*.1,x.m.scale.setScalar((x.big?.3:.14)+m*(x.big?.95:.3)),x.m.material.opacity=(x.big?.34:.4)*Math.sin(Math.PI*Math.min(1,m*1.1+.06)),x.l<=0&&(x.m.visible=!1)}this.C.coal.scale.x=this.C.coal.scale.z=1+Math.sin(s*11)*.035;let _=n.dark?.16:1,M=1-Math.exp(-t*6),A=this.O.night,T=(x,m)=>{x.intensity+=(m-x.intensity)*M};if(T(this.sun,(A?1.75:2.6)*_),T(this.hemi,(A?.62:.85)*(n.dark?.4:1)),T(this.fill,(A?.62:.72)*_),T(this.p2,n.dark?2:A?34:12),this.p3&&T(this.p3,n.dark?1:20),T(this.p1,n.dark?26:A?16:9),this.s.environmentIntensity+=((A?.26:.36)*_-this.s.environmentIntensity)*M,n.party){let x=[16734858,5951743,16765773][Math.floor(s*3)%3];this.p2.color.setHex(x),this.p3&&this.p3.color.setHex(x)}else this.p2.color.set("#ffc070");this.tv.length&&(Pf+=t)>.07&&(Pf=0,this.tv.forEach(x=>{x.needsUpdate=!0}));let C=this.foc||0;this.foc=C+((n.focus?1:0)-C)*Math.min(1,t*1.6),this.cam.position.set(Math.sin(s*.22)*.1,this.cy-this.foc*1.1,this.cz-this.foc*1),this.cam.lookAt(Math.sin(s*.22)*.05,0,this.look+this.foc*.5),this.cam.updateMatrixWorld()}render(){le.toneMappingExposure=this.O.night?1.08:1.02,le.render(this.s,this.cam)}end(){for(let[,t]of this.P)t.m.skeleton.dispose();pr(this.s),this.s.clear()}},Bh=class extends Yl{constructor(t){super({...t,tables:[[-2.5,-3.6],[2.5,-3.6],[-2.5,-.6],[2.5,-.6]],dz:0}),[this.boss,this.coal].forEach(n=>this.s.remove(n));let e=this.z;e.position.set(0,0,3.7),e.rotation.y=.12,e.act="smile",this.L=[["boss",-115,1235,.22,"hip"],["coal",118,1225,-.24,"wave"],["regular",-205,1150,.34,"talk"],["miser",208,1145,-.36,"show"],["dj",72,1095,-.1,"box"],["guest",-70,1095,.1,"sing"]].map(([n,s,r,a,o])=>{let l=this.man(n,s,r,a);return l.act=o,l}),this.sit=[["n1",-350,540,1.57],["n3",-150,540,-1.57],["n5",150,540,1.57],["n6",350,540,-1.57],["hurry",350,840,-1.57],["dither",150,840,1.57],["n2",-350,840,1.57]].map(([n,s,r,a])=>{let o=this.man(n,s,r,a);return o.pose="sit",o}),["tea","coffee","lemon"].forEach((n,s)=>{let r=Hl(n);r.position.set(Math.cos(s*2.1)*.16,.02,Math.sin(s*2.1)*.16),this.tray.add(r)}),this.half=1,this.fit()}fit(){let t=this.cam;t.aspect=Xn/In,t.fov=Math.min(60,2*Math.atan(Math.tan(15.5*Math.PI/180)/Math.min(t.aspect,.95))*180/Math.PI),t.updateProjectionMatrix()}frame(t){this.t+=t;let e=this.t,n=this.cam,s=Math.sin(e*.28)*.5;n.position.set(s,2.55+Math.sin(e*.2)*.08,11.6),n.lookAt(s*.12,1.62,2.2),this.z.step(t),this.L.forEach(r=>r.step(t)),this.sit.forEach((r,a)=>{r.act=Math.floor(e/4+a)%3?"chat":"drink",r.step(t)}),this.C.coal.scale.x=1+Math.sin(e*11)*.03}},ps=0,Xi=0,Jx=0;function $x(){let i=performance.now();if((!ps||i-ps>6e3)&&(ps=i,ql=0),ql++,le.shadowMap.autoUpdate===!1&&++Jx%(Xi>2?4:2)===0&&(le.shadowMap.needsUpdate=!0),i-ps<1100)return;Ta=ql*1e3/(i-ps),ps=i,ql=0;let t=Math.min(devicePixelRatio||1,Oh),e=ge&&ge.half?24:45;Ta<e?(Pi>.9?(Pi=Math.max(.9,Pi*(Ta<e*.6?.7:.87)),ms()):Xi<3&&(Xi++,Xi===1&&(le.shadowMap.autoUpdate=!1),Xi===2&&ge&&ge.sun&&(ge.sun.shadow.mapSize.set(1024,1024),ge.sun.shadow.map&&(ge.sun.shadow.map.dispose(),ge.sun.shadow.map=null),le.shadowMap.needsUpdate=!0)),Xi>2&&ge&&ge.s.traverse(n=>{n.isSkinnedMesh&&!n.castShadow&&(n.visible=!1)})):Ta>57&&Pi<t*.97&&Ci.climb-- >0&&(Pi=Math.min(t,Pi*1.07),ms())}function ms(){if(!le)return;let i=le.domElement.parentElement;i&&(Xn=i.clientWidth||Xn,In=i.clientHeight||In,le.setPixelRatio(Pi),le.setSize(Xn,In),ge&&ge.fit())}var Ci={climb:3,get fps(){return Ta},get dpr(){return Pi},get low(){return Xi},get cur(){return ge},ok:(()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}})(),cafe(i,t){return Uh(),Fh(t.q??1),Ci.stop(),i.prepend(le.domElement),Xn=i.clientWidth,In=i.clientHeight,ge=new Yl(t),Ci.climb=3,ms(),le.compile(ge.s,ge.cam),ge},home(i,t){return Uh(),Fh(t.q??1),Ci.stop(),i.prepend(le.domElement),Xn=i.clientWidth,In=i.clientHeight,ge=new Bh(t),Ci.climb=0,ms(),ge},MAP:{MP:Pn,GAP:Xl},map(i,t){return Uh(),Fh(t.q??1),Ci.stop(),i.prepend(le.domElement),Xn=i.clientWidth,In=i.clientHeight,ge=new Wl(t,{env:zh,q:mr,free:pr,FONT:Lf,get W(){return Xn},get H(){return In},R:le}),Ci.climb=3,ms(),ge},frame(i,...t){ge&&(ge.frame(i,...t),!Ci.skip&&(ge.render(),$x()))},stop(){ge&&(ge.end(),ge=null,le.renderLists.dispose()),le&&le.domElement.parentElement&&le.domElement.remove()},size:ms};addEventListener("resize",ms);window.E3=Ci;})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
