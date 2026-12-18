(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const pc="180",Hu=0,Hc=1,Vu=2,Pd=1,Dd=2,mi=3,Ai=0,rn=1,Fe=2,yi=0,Vs=1,Gi=2,Vc=3,Wc=4,Wu=5,ls=100,Xu=101,qu=102,Yu=103,Zu=104,$u=200,ju=201,Ku=202,Ju=203,dl=204,ul=205,Qu=206,th=207,eh=208,nh=209,ih=210,sh=211,oh=212,ah=213,rh=214,hl=0,fl=1,pl=2,Zs=3,ml=4,gl=5,vl=6,Ml=7,Id=0,lh=1,ch=2,Hi=0,Ld=1,Ud=2,Fd=3,mc=4,Nd=5,kd=6,zd=7,Od=300,$s=301,js=302,xl=303,wl=304,tr=306,Do=1e3,Oi=1001,_l=1002,Mn=1003,dh=1004,qo=1005,bn=1006,lr=1007,xi=1008,si=1009,Bd=1010,Gd=1011,Io=1012,gc=1013,Wi=1014,ti=1015,Yn=1016,vc=1017,Mc=1018,Lo=1020,Hd=35902,Vd=35899,Wd=1021,Xd=1022,zn=1023,Uo=1026,Fo=1027,xc=1028,wc=1029,qd=1030,_c=1031,yc=1033,Na=33776,ka=33777,za=33778,Oa=33779,yl=35840,bl=35841,Sl=35842,Tl=35843,Al=36196,El=37492,Cl=37496,Rl=37808,Pl=37809,Dl=37810,Il=37811,Ll=37812,Ul=37813,Fl=37814,Nl=37815,kl=37816,zl=37817,Ol=37818,Bl=37819,Gl=37820,Hl=37821,Vl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Zl=36285,$l=36286,uh=3200,hh=3201,Yd=0,fh=1,Rn="",Ve="srgb",Ks="srgb-linear",Va="linear",ye="srgb",vs=7680,Xc=519,ph=512,mh=513,gh=514,Zd=515,vh=516,Mh=517,xh=518,wh=519,jl=35044,wi=35048,qc="300 es",ei=2e3,Wa=2001;class io{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cr=Math.PI/180,Kl=180/Math.PI;function bi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function _h(i,t){return(i%t+t)%t}function dr(i,t,e){return(1-e)*i+e*t}function Qn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Se(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class wt{constructor(t=0,e=0){wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*s+t.x,this.y=o*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,a,r){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const f=o[a+0],d=o[a+1],m=o[a+2],v=o[a+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(r===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(h!==v||l!==f||c!==d||u!==m){let g=1-r;const p=l*f+c*d+u*m+h*v,w=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const E=Math.sqrt(_),C=Math.atan2(E,p*w);g=Math.sin(g*C)/E,r=Math.sin(r*C)/E}const y=r*w;if(l=l*g+f*y,c=c*g+d*y,u=u*g+m*y,h=h*g+v*y,g===1-r){const E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,a){const r=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=o[a],f=o[a+1],d=o[a+2],m=o[a+3];return t[e]=r*m+u*h+l*d-c*f,t[e+1]=l*m+u*f+c*h-r*d,t[e+2]=c*m+u*d+r*f-l*h,t[e+3]=u*m-r*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,a=t._order,r=Math.cos,l=Math.sin,c=r(n/2),u=r(s/2),h=r(o/2),f=l(n/2),d=l(s/2),m=l(o/2);switch(a){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],a=e[1],r=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+r+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(o-c)*d,this._z=(a-s)*d}else if(n>r&&n>h){const d=2*Math.sqrt(1+n-r-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(o+c)/d}else if(r>h){const d=2*Math.sqrt(1+r-n-h);this._w=(o-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-r);this._w=(a-s)/d,this._x=(o+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,a=t._w,r=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*r+s*c-o*l,this._y=s*u+a*l+o*r-n*c,this._z=o*u+a*c+n*l-s*r,this._w=a*u-n*r-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,a=this._w;let r=a*t._w+n*t._x+s*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=s,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,r),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=o*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(t=0,e=0,n=0){Z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,a=t.y,r=t.z,l=t.w,c=2*(a*s-r*n),u=2*(r*e-o*s),h=2*(o*n-a*e);return this.x=e+l*c+a*h-r*u,this.y=n+l*u+r*c-o*h,this.z=s+l*h+o*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,a=e.x,r=e.y,l=e.z;return this.x=s*l-o*r,this.y=o*a-n*l,this.z=n*r-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ur.copy(this).projectOnVector(t),this.sub(ur)}reflect(t){return this.sub(ur.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ur=new Z,Yc=new Xe;class ce{constructor(t,e,n,s,o,a,r,l,c){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,c)}set(t,e,n,s,o,a,r,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=r,u[3]=e,u[4]=o,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],w=s[1],_=s[4],y=s[7],E=s[2],C=s[5],R=s[8];return o[0]=a*v+r*w+l*E,o[3]=a*g+r*_+l*C,o[6]=a*p+r*y+l*R,o[1]=c*v+u*w+h*E,o[4]=c*g+u*_+h*C,o[7]=c*p+u*y+h*R,o[2]=f*v+d*w+m*E,o[5]=f*g+d*_+m*C,o[8]=f*p+d*y+m*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*r*c-n*o*u+n*r*l+s*o*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],u=t[8],h=u*a-r*c,f=r*l-u*o,d=c*o-a*l,m=e*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(r*n-s*a)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*o-r*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,a,r){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*a+c*r)+a+t,-s*c,s*l,-s*(-c*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(hr.makeScale(t,e)),this}rotate(t){return this.premultiply(hr.makeRotation(-t)),this}translate(t,e){return this.premultiply(hr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const hr=new ce;function $d(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yh(){const i=Xa("canvas");return i.style.display="block",i}const Zc={};function No(i){i in Zc||(Zc[i]=!0,console.warn(i))}function bh(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}const $c=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jc=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sh(){const i={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===ye&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rn?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return No("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return No("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ks]:{primaries:t,whitePoint:n,transfer:Va,toXYZ:$c,fromXYZ:jc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:$c,fromXYZ:jc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}const ve=Sh();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ms;class Th{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ms===void 0&&(Ms=Xa("canvas")),Ms.width=t.width,Ms.height=t.height;const s=Ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Xa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=Si(o[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ah=0;class bc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=bi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(fr(s[a].image)):o.push(fr(s[a]))}else o=fr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function fr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Th.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Eh=0;const pr=new Z;class ln extends io{constructor(t=ln.DEFAULT_IMAGE,e=ln.DEFAULT_MAPPING,n=Oi,s=Oi,o=bn,a=xi,r=zn,l=si,c=ln.DEFAULT_ANISOTROPY,u=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=bi(),this.name="",this.source=new bc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pr).x}get height(){return this.source.getSize(pr).y}get depth(){return this.source.getSize(pr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Do:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Do:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Od;ln.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,n=0,s=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,y=(d+1)/2,E=(p+1)/2,C=(u+f)/4,R=(h+v)/4,T=(m+g)/4;return _>y&&_>E?_<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(_),s=C/n,o=R/n):y>E?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=C/s,o=T/s):E<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(E),n=R/o,s=T/o),this.set(n,s,o,e),this}let w=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(h-v)/w,this.z=(f-u)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ch extends io{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const s={width:t,height:e,depth:n.depth},o=new ln(s);this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new bc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pn extends Ch{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class jd extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rh extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ms{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,Gn):Gn.fromBufferAttribute(o,a),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(t.matrixWorld),this.union(Yo)}const s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(co),Zo.subVectors(this.max,co),xs.subVectors(t.a,co),ws.subVectors(t.b,co),_s.subVectors(t.c,co),Ri.subVectors(ws,xs),Pi.subVectors(_s,ws),Ki.subVectors(xs,_s);let e=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-Ki.z,Ki.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,Ki.z,0,-Ki.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-Ki.y,Ki.x,0];return!mr(e,xs,ws,_s,Zo)||(e=[1,0,0,0,1,0,0,0,1],!mr(e,xs,ws,_s,Zo))?!1:($o.crossVectors(Ri,Pi),e=[$o.x,$o.y,$o.z],mr(e,xs,ws,_s,Zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ci=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Gn=new Z,Yo=new ms,xs=new Z,ws=new Z,_s=new Z,Ri=new Z,Pi=new Z,Ki=new Z,co=new Z,Zo=new Z,$o=new Z,Ji=new Z;function mr(i,t,e,n,s){for(let o=0,a=i.length-3;o<=a;o+=3){Ji.fromArray(i,o);const r=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),u=n.dot(Ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>r)return!1}return!0}const Ph=new ms,uo=new Z,gr=new Z;class ni{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ph.setFromPoints(t).getCenter(n);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;uo.subVectors(t,this.center);const e=uo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(uo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(uo.copy(t.center).add(gr)),this.expandByPoint(uo.copy(t.center).sub(gr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const di=new Z,vr=new Z,jo=new Z,Di=new Z,Mr=new Z,Ko=new Z,xr=new Z;class er{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vr.copy(t).add(e).multiplyScalar(.5),jo.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(vr);const o=t.distanceTo(e)*.5,a=-this.direction.dot(jo),r=Di.dot(this.direction),l=-Di.dot(jo),c=Di.lengthSq(),u=Math.abs(1-a*a);let h,f,d,m;if(u>0)if(h=a*l-r,f=a*r-l,m=o*u,h>=0)if(f>=-m)if(f<=m){const v=1/u;h*=v,f*=v,d=h*(h+a*f+2*r)+f*(a*h+f+2*l)+c}else f=o,h=Math.max(0,-(a*f+r)),d=-h*h+f*(f+2*l)+c;else f=-o,h=Math.max(0,-(a*f+r)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-a*o+r)),f=h>0?-o:Math.min(Math.max(-o,-l),o),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-o,-l),o),d=f*(f+2*l)+c):(h=Math.max(0,-(a*o+r)),f=h>0?o:Math.min(Math.max(-o,-l),o),d=-h*h+f*(f+2*l)+c);else f=a>0?-o:o,h=Math.max(0,-(a*f+r)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(vr).addScaledVector(jo,f),d}intersectSphere(t,e){di.subVectors(t.center,this.origin);const n=di.dot(this.direction),s=di.dot(di)-n*n,o=t.radius*t.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,a,r,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(o=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(o=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||o>s||((o>n||isNaN(n))&&(n=o),(a<s||isNaN(s))&&(s=a),h>=0?(r=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(r=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,o){Mr.subVectors(e,t),Ko.subVectors(n,t),xr.crossVectors(Mr,Ko);let a=this.direction.dot(xr),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Di.subVectors(this.origin,t);const l=r*this.direction.dot(Ko.crossVectors(Di,Ko));if(l<0)return null;const c=r*this.direction.dot(Mr.cross(Di));if(c<0||l+c>a)return null;const u=-r*Di.dot(xr);return u<0?null:this.at(u/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _t{constructor(t,e,n,s,o,a,r,l,c,u,h,f,d,m,v,g){_t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,c,u,h,f,d,m,v,g)}set(t,e,n,s,o,a,r,l,c,u,h,f,d,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=a,p[9]=r,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),o=1/ys.setFromMatrixColumn(t,1).length(),a=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const f=a*u,d=a*h,m=r*u,v=r*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=f-v*c,e[9]=-r*l,e[2]=v-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,m=c*u,v=c*h;e[0]=f+v*r,e[4]=m*r-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-r,e[2]=d*r-m,e[6]=v+f*r,e[10]=a*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,m=c*u,v=c*h;e[0]=f-v*r,e[4]=-a*h,e[8]=m+d*r,e[1]=d+m*r,e[5]=a*u,e[9]=v-f*r,e[2]=-a*c,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const f=a*u,d=a*h,m=r*u,v=r*h;e[0]=l*u,e[4]=m*c-d,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=d*c-m,e[2]=-c,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,m=r*l,v=r*c;e[0]=l*u,e[4]=v-f*h,e[8]=m*h+d,e[1]=h,e[5]=a*u,e[9]=-r*u,e[2]=-c*u,e[6]=d*h+m,e[10]=f-v*h}else if(t.order==="XZY"){const f=a*l,d=a*c,m=r*l,v=r*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=a*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=r*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dh,t,Ih)}lookAt(t,e,n){const s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Ii.crossVectors(n,En),Ii.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Ii.crossVectors(n,En)),Ii.normalize(),Jo.crossVectors(En,Ii),s[0]=Ii.x,s[4]=Jo.x,s[8]=En.x,s[1]=Ii.y,s[5]=Jo.y,s[9]=En.y,s[2]=Ii.z,s[6]=Jo.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],w=n[3],_=n[7],y=n[11],E=n[15],C=s[0],R=s[4],T=s[8],A=s[12],b=s[1],x=s[5],M=s[9],P=s[13],D=s[2],I=s[6],L=s[10],O=s[14],F=s[3],q=s[7],J=s[11],N=s[15];return o[0]=a*C+r*b+l*D+c*F,o[4]=a*R+r*x+l*I+c*q,o[8]=a*T+r*M+l*L+c*J,o[12]=a*A+r*P+l*O+c*N,o[1]=u*C+h*b+f*D+d*F,o[5]=u*R+h*x+f*I+d*q,o[9]=u*T+h*M+f*L+d*J,o[13]=u*A+h*P+f*O+d*N,o[2]=m*C+v*b+g*D+p*F,o[6]=m*R+v*x+g*I+p*q,o[10]=m*T+v*M+g*L+p*J,o[14]=m*A+v*P+g*O+p*N,o[3]=w*C+_*b+y*D+E*F,o[7]=w*R+_*x+y*I+E*q,o[11]=w*T+_*M+y*L+E*J,o[15]=w*A+_*P+y*O+E*N,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],a=t[1],r=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+o*l*h-s*c*h-o*r*f+n*c*f+s*r*d-n*l*d)+v*(+e*l*d-e*c*f+o*a*f-s*a*d+s*c*u-o*l*u)+g*(+e*c*h-e*r*d-o*a*h+n*a*d+o*r*u-n*c*u)+p*(-s*r*u-e*l*h+e*r*f+s*a*h-n*a*f+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],w=h*g*c-v*f*c+v*l*d-r*g*d-h*l*p+r*f*p,_=m*f*c-u*g*c-m*l*d+a*g*d+u*l*p-a*f*p,y=u*v*c-m*h*c+m*r*d-a*v*d-u*r*p+a*h*p,E=m*h*l-u*v*l-m*r*f+a*v*f+u*r*g-a*h*g,C=e*w+n*_+s*y+o*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return t[0]=w*R,t[1]=(v*f*o-h*g*o-v*s*d+n*g*d+h*s*p-n*f*p)*R,t[2]=(r*g*o-v*l*o+v*s*c-n*g*c-r*s*p+n*l*p)*R,t[3]=(h*l*o-r*f*o-h*s*c+n*f*c+r*s*d-n*l*d)*R,t[4]=_*R,t[5]=(u*g*o-m*f*o+m*s*d-e*g*d-u*s*p+e*f*p)*R,t[6]=(m*l*o-a*g*o-m*s*c+e*g*c+a*s*p-e*l*p)*R,t[7]=(a*f*o-u*l*o+u*s*c-e*f*c-a*s*d+e*l*d)*R,t[8]=y*R,t[9]=(m*h*o-u*v*o-m*n*d+e*v*d+u*n*p-e*h*p)*R,t[10]=(a*v*o-m*r*o+m*n*c-e*v*c-a*n*p+e*r*p)*R,t[11]=(u*r*o-a*h*o-u*n*c+e*h*c+a*n*d-e*r*d)*R,t[12]=E*R,t[13]=(u*v*s-m*h*s+m*n*f-e*v*f-u*n*g+e*h*g)*R,t[14]=(m*r*s-a*v*s-m*n*l+e*v*l+a*n*g-e*r*g)*R,t[15]=(a*h*s-u*r*s+u*n*l-e*h*l-a*n*f+e*r*f)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,a=t.x,r=t.y,l=t.z,c=o*a,u=o*r;return this.set(c*a+n,c*r-s*l,c*l+s*r,0,c*r+s*l,u*r+n,u*l-s*a,0,c*l-s*r,u*l+s*a,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,a){return this.set(1,n,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,a=e._y,r=e._z,l=e._w,c=o+o,u=a+a,h=r+r,f=o*c,d=o*u,m=o*h,v=a*u,g=a*h,p=r*h,w=l*c,_=l*u,y=l*h,E=n.x,C=n.y,R=n.z;return s[0]=(1-(v+p))*E,s[1]=(d+y)*E,s[2]=(m-_)*E,s[3]=0,s[4]=(d-y)*C,s[5]=(1-(f+p))*C,s[6]=(g+w)*C,s[7]=0,s[8]=(m+_)*R,s[9]=(g-w)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=ys.set(s[0],s[1],s[2]).length();const a=ys.set(s[4],s[5],s[6]).length(),r=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);const c=1/o,u=1/a,h=1/r;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=h,Hn.elements[9]*=h,Hn.elements[10]*=h,e.setFromRotationMatrix(Hn),n.x=o,n.y=a,n.z=r,this}makePerspective(t,e,n,s,o,a,r=ei,l=!1){const c=this.elements,u=2*o/(e-t),h=2*o/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let m,v;if(l)m=o/(a-o),v=a*o/(a-o);else if(r===ei)m=-(a+o)/(a-o),v=-2*a*o/(a-o);else if(r===Wa)m=-a/(a-o),v=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,a,r=ei,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let m,v;if(l)m=1/(a-o),v=a/(a-o);else if(r===ei)m=-2/(a-o),v=-(a+o)/(a-o);else if(r===Wa)m=-1/(a-o),v=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ys=new Z,Hn=new _t,Dh=new Z(0,0,0),Ih=new Z(1,1,1),Ii=new Z,Jo=new Z,En=new Z,Kc=new _t,Jc=new Xe;class xn{constructor(t=0,e=0,n=0,s=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],a=s[4],r=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(r,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(r,d));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jc.setFromEuler(this),this.setFromQuaternion(Jc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class Sc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Lh=0;const Qc=new Z,bs=new Xe,ui=new _t,Qo=new Z,ho=new Z,Uh=new Z,Fh=new Xe,t0=new Z(1,0,0),e0=new Z(0,1,0),n0=new Z(0,0,1),i0={type:"added"},Nh={type:"removed"},Ss={type:"childadded",child:null},wr={type:"childremoved",child:null};class De extends io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new Z,e=new xn,n=new Xe,s=new Z(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new ce}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(t0,t)}rotateY(t){return this.rotateOnAxis(e0,t)}rotateZ(t){return this.rotateOnAxis(n0,t)}translateOnAxis(t,e){return Qc.copy(t).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(t0,t)}translateY(t){return this.translateOnAxis(e0,t)}translateZ(t){return this.translateOnAxis(n0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qo.copy(t):Qo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(ho,Qo,this.up):ui.lookAt(Qo,ho,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(ui),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(i0),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nh),wr.child=t,this.dispatchEvent(wr),wr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(i0),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,t,Uh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,Fh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(r=>({...r})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(o(t.materials,this.material[l]));s.material=r}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(o(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(r){const l=[];for(const c in r){const u=r[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}De.DEFAULT_UP=new Z(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new Z,hi=new Z,_r=new Z,fi=new Z,Ts=new Z,As=new Z,s0=new Z,yr=new Z,br=new Z,Sr=new Z,Tr=new _e,Ar=new _e,Er=new _e;class kn{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Vn.subVectors(s,e),hi.subVectors(n,e),_r.subVectors(t,e);const a=Vn.dot(Vn),r=Vn.dot(hi),l=Vn.dot(_r),c=hi.dot(hi),u=hi.dot(_r),h=a*c-r*r;if(h===0)return o.set(0,0,0),null;const f=1/h,d=(c*l-r*u)*f,m=(a*u-r*l)*f;return o.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,o,a,r,l){return this.getBarycoord(t,e,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(r,fi.z),l)}static getInterpolatedAttribute(t,e,n,s,o,a){return Tr.setScalar(0),Ar.setScalar(0),Er.setScalar(0),Tr.fromBufferAttribute(t,e),Ar.fromBufferAttribute(t,n),Er.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Tr,o.x),a.addScaledVector(Ar,o.y),a.addScaledVector(Er,o.z),a}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),hi.subVectors(t,e),Vn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Vn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return kn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let a,r;Ts.subVectors(s,n),As.subVectors(o,n),yr.subVectors(t,n);const l=Ts.dot(yr),c=As.dot(yr);if(l<=0&&c<=0)return e.copy(n);br.subVectors(t,s);const u=Ts.dot(br),h=As.dot(br);if(u>=0&&h<=u)return e.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Ts,a);Sr.subVectors(t,o);const d=Ts.dot(Sr),m=As.dot(Sr);if(m>=0&&d<=m)return e.copy(o);const v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return r=c/(c-m),e.copy(n).addScaledVector(As,r);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return s0.subVectors(o,s),r=(h-u)/(h-u+(d-m)),e.copy(s).addScaledVector(s0,r);const p=1/(g+v+f);return a=v*p,r=f*p,e.copy(n).addScaledVector(Ts,a).addScaledVector(As,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ta={h:0,s:0,l:0};function Cr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Tt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=_h(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=Cr(a,o,t+1/3),this.g=Cr(a,o,t),this.b=Cr(a,o,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const n=Kd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return ve.workingToColorSpace(nn.copy(this),t),Math.round(fe(nn.r*255,0,255))*65536+Math.round(fe(nn.g*255,0,255))*256+Math.round(fe(nn.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(nn.copy(this),e);const n=nn.r,s=nn.g,o=nn.b,a=Math.max(n,s,o),r=Math.min(n,s,o);let l,c;const u=(r+a)/2;if(r===a)l=0,c=0;else{const h=a-r;switch(c=u<=.5?h/(a+r):h/(2-a-r),a){case n:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-n)/h+2;break;case o:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Ve){ve.workingToColorSpace(nn.copy(this),t);const e=nn.r,n=nn.g,s=nn.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(ta);const n=dr(Li.h,ta.h,e),s=dr(Li.s,ta.s,e),o=dr(Li.l,ta.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new Tt;Tt.NAMES=Kd;let kh=0;class Yi extends io{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=Vs,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=ul,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==Ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dl&&(n.blendSrc=this.blendSrc),this.blendDst!==ul&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(e){const o=s(t.textures),a=s(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class fs extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Id,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Be=new Z,ea=new wt;let zh=0;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jl,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ea.fromBufferAttribute(this,e),ea.applyMatrix3(t),this.setXY(e,ea.x,ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),s=Se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),s=Se(s,this.array),o=Se(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jl&&(t.usage=this.usage),t}}class Jd extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Qd extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Kt extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Oh=0;const Fn=new _t,Rr=new De,Es=new Z,Cn=new ms,fo=new ms,$e=new Z;class Me extends io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($d(t)?Qd:Jd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ce().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return Rr.lookAt(t),Rr.updateMatrix(),this.applyMatrix4(Rr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Cn.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];fo.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(Cn.min,fo.min),Cn.expandByPoint($e),$e.addVectors(Cn.max,fo.max),Cn.expandByPoint($e)):(Cn.expandByPoint(fo.min),Cn.expandByPoint(fo.max))}Cn.getCenter(n);let s=0;for(let o=0,a=t.count;o<a;o++)$e.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared($e));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],l=this.morphTargetsRelative;for(let c=0,u=r.count;c<u;c++)$e.fromBufferAttribute(r,c),l&&(Es.fromBufferAttribute(t,c),$e.add(Es)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let T=0;T<n.count;T++)r[T]=new Z,l[T]=new Z;const c=new Z,u=new Z,h=new Z,f=new wt,d=new wt,m=new wt,v=new Z,g=new Z;function p(T,A,b){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),f.fromBufferAttribute(o,T),d.fromBufferAttribute(o,A),m.fromBufferAttribute(o,b),u.sub(c),h.sub(c),d.sub(f),m.sub(f);const x=1/(d.x*m.y-m.x*d.y);isFinite(x)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(x),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(x),r[T].add(v),r[A].add(v),r[b].add(v),l[T].add(g),l[A].add(g),l[b].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,A=w.length;T<A;++T){const b=w[T],x=b.start,M=b.count;for(let P=x,D=x+M;P<D;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const _=new Z,y=new Z,E=new Z,C=new Z;function R(T){E.fromBufferAttribute(s,T),C.copy(E);const A=r[T];_.copy(A),_.sub(E.multiplyScalar(E.dot(A))).normalize(),y.crossVectors(C,A);const x=y.dot(l[T])<0?-1:1;a.setXYZW(T,_.x,_.y,_.z,x)}for(let T=0,A=w.length;T<A;++T){const b=w[T],x=b.start,M=b.count;for(let P=x,D=x+M;P<D;P+=3)R(t.getX(P+0)),R(t.getX(P+1)),R(t.getX(P+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new Z,o=new Z,a=new Z,r=new Z,l=new Z,c=new Z,u=new Z,h=new Z;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,o),h.subVectors(s,o),u.cross(h),r.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),r.add(u),l.add(u),c.add(u),n.setXYZ(m,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,o),h.subVectors(s,o),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(r,l){const c=r.array,u=r.itemSize,h=r.normalized,f=new c.constructor(l.length*u);let d=0,m=0;for(let v=0,g=l.length;v<g;v++){r.isInterleavedBufferAttribute?d=l[v]*r.data.stride+r.offset:d=l[v]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new Te(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,n);e.setAttribute(r,c)}const o=this.morphAttributes;for(const r in o){const l=[],c=o[r];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const o=t.morphAttributes;for(const c in o){const u=[],h=o[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const o0=new _t,Qi=new er,na=new ni,a0=new Z,ia=new Z,sa=new Z,oa=new Z,Pr=new Z,aa=new Z,r0=new Z,ra=new Z;class Jt extends De{constructor(t=new Me,e=new fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(o&&r){aa.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const u=r[l],h=o[l];u!==0&&(Pr.fromBufferAttribute(h,t),a?aa.addScaledVector(Pr,u):aa.addScaledVector(Pr.sub(e),u))}e.add(aa)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(o),Qi.copy(t.ray).recast(t.near),!(na.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(na,a0)===null||Qi.origin.distanceToSquared(a0)>(t.far-t.near)**2))&&(o0.copy(o).invert(),Qi.copy(t.ray).applyMatrix4(o0),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,f=o.groups,d=o.drawRange;if(r!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=a[g.materialIndex],w=Math.max(g.start,d.start),_=Math.min(r.count,Math.min(g.start+g.count,d.start+d.count));for(let y=w,E=_;y<E;y+=3){const C=r.getX(y),R=r.getX(y+1),T=r.getX(y+2);s=la(this,p,t,n,c,u,h,C,R,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(r.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const w=r.getX(g),_=r.getX(g+1),y=r.getX(g+2);s=la(this,a,t,n,c,u,h,w,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=a[g.materialIndex],w=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=w,E=_;y<E;y+=3){const C=y,R=y+1,T=y+2;s=la(this,p,t,n,c,u,h,C,R,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const w=g,_=g+1,y=g+2;s=la(this,a,t,n,c,u,h,w,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Bh(i,t,e,n,s,o,a,r){let l;if(t.side===rn?l=n.intersectTriangle(a,o,s,!0,r):l=n.intersectTriangle(s,o,a,t.side===Ai,r),l===null)return null;ra.copy(r),ra.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ra);return c<e.near||c>e.far?null:{distance:c,point:ra.clone(),object:i}}function la(i,t,e,n,s,o,a,r,l,c){i.getVertexPosition(r,ia),i.getVertexPosition(l,sa),i.getVertexPosition(c,oa);const u=Bh(i,t,e,n,ia,sa,oa,r0);if(u){const h=new Z;kn.getBarycoord(r0,ia,sa,oa,h),s&&(u.uv=kn.getInterpolatedAttribute(s,r,l,c,h,new wt)),o&&(u.uv1=kn.getInterpolatedAttribute(o,r,l,c,h,new wt)),a&&(u.normal=kn.getInterpolatedAttribute(a,r,l,c,h,new Z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:r,b:l,c,normal:new Z,materialIndex:0};kn.getNormal(ia,sa,oa,f.normal),u.face=f,u.barycoord=h}return u}class U extends Me{constructor(t=1,e=1,n=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,o,0),m("z","y","x",1,-1,n,e,-t,a,o,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,o,4),m("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(h,2));function m(v,g,p,w,_,y,E,C,R,T,A){const b=y/R,x=E/T,M=y/2,P=E/2,D=C/2,I=R+1,L=T+1;let O=0,F=0;const q=new Z;for(let J=0;J<L;J++){const N=J*x-P;for(let X=0;X<I;X++){const tt=X*b-M;q[v]=tt*w,q[g]=N*_,q[p]=D,c.push(q.x,q.y,q.z),q[v]=0,q[g]=0,q[p]=C>0?1:-1,u.push(q.x,q.y,q.z),h.push(X/R),h.push(1-J/T),O+=1}}for(let J=0;J<T;J++)for(let N=0;N<R;N++){const X=f+N+I*J,tt=f+N+I*(J+1),nt=f+(N+1)+I*(J+1),pt=f+(N+1)+I*J;l.push(X,tt,pt),l.push(tt,nt,pt),F+=6}r.addGroup(d,F,A),d+=F,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new U(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Js(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){const t={};for(let e=0;e<i.length;e++){const n=Js(i[e]);for(const s in n)t[s]=n[s]}return t}function Gh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}const Xi={clone:Js,merge:hn};var Hh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pe extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hh,this.fragmentShader=Vh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=Gh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class eu extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new Z,l0=new wt,c0=new wt;class yn extends eu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Kl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kl*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,l0,c0),e.subVectors(c0,l0)}setViewOffset(t,e,n,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(cr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Cs=-90,Rs=1;class Wh extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(Cs,Rs,t,e);s.layers=this.layers,this.add(s);const o=new yn(Cs,Rs,t,e);o.layers=this.layers,this.add(o);const a=new yn(Cs,Rs,t,e);a.layers=this.layers,this.add(a);const r=new yn(Cs,Rs,t,e);r.layers=this.layers,this.add(r);const l=new yn(Cs,Rs,t,e);l.layers=this.layers,this.add(l);const c=new yn(Cs,Rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,a,r,l]=e;for(const c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,r),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class nu extends ln{constructor(t=[],e=$s,n,s,o,a,r,l,c,u){super(t,e,n,s,o,a,r,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xh extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new nu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new U(5,5,5),o=new Pe({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:yi});o.uniforms.tEquirect.value=e;const a=new Jt(s,o),r=e.minFilter;return e.minFilter===xi&&(e.minFilter=bn),new Wh(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(o)}}class jt extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qh={type:"move"};class Dr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(qh)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Tc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(t),this.density=e}clone(){return new Tc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class iu extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Yh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jl,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const dn=new Z;class qa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),s=Se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),s=Se(s,this.array),o=Se(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new qa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ba extends Yi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ps;const po=new Z,Ds=new Z,Is=new Z,Ls=new wt,mo=new wt,su=new _t,ca=new Z,go=new Z,da=new Z,d0=new wt,Ir=new wt,u0=new wt;class Lr extends De{constructor(t=new Ba){if(super(),this.isSprite=!0,this.type="Sprite",Ps===void 0){Ps=new Me;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yh(e,5);Ps.setIndex([0,1,2,0,2,3]),Ps.setAttribute("position",new qa(n,3,0,!1)),Ps.setAttribute("uv",new qa(n,2,3,!1))}this.geometry=Ps,this.material=t,this.center=new wt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),su.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Is.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const a=this.center;ua(ca.set(-.5,-.5,0),Is,a,Ds,s,o),ua(go.set(.5,-.5,0),Is,a,Ds,s,o),ua(da.set(.5,.5,0),Is,a,Ds,s,o),d0.set(0,0),Ir.set(1,0),u0.set(1,1);let r=t.ray.intersectTriangle(ca,go,da,!1,po);if(r===null&&(ua(go.set(-.5,.5,0),Is,a,Ds,s,o),Ir.set(0,1),r=t.ray.intersectTriangle(ca,da,go,!1,po),r===null))return;const l=t.ray.origin.distanceTo(po);l<t.near||l>t.far||e.push({distance:l,point:po.clone(),uv:kn.getInterpolation(po,ca,go,da,d0,Ir,u0,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ua(i,t,e,n,s,o){Ls.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(mo.x=o*Ls.x-s*Ls.y,mo.y=s*Ls.x+o*Ls.y):mo.copy(Ls),i.copy(t),i.x+=mo.x,i.y+=mo.y,i.applyMatrix4(su)}class ou extends ln{constructor(t=null,e=1,n=1,s,o,a,r,l,c=Mn,u=Mn,h,f){super(null,a,r,l,c,u,s,o,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class We extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Us=new _t,h0=new _t,ha=[],f0=new ms,Zh=new _t,vo=new Jt,Mo=new ni;class fn extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new We(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ms),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),f0.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(f0)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),Mo.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,a=t*o+1;for(let r=0;r<n.length;r++)n[r]=s[a+r]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(n),t.ray.intersectsSphere(Mo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Us),h0.multiplyMatrices(n,Us),vo.matrixWorld=h0,vo.raycast(t,ha);for(let a=0,r=ha.length;a<r;a++){const l=ha[a];l.instanceId=o,l.object=this,e.push(l)}ha.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new We(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ou(new Float32Array(s*this.count),s,this.count,xc,ti));const o=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=s*t;o[l]=r,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ur=new Z,$h=new Z,jh=new ce;class zi{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ur.subVectors(n,e).cross($h.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ur),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||jh.getNormalMatrix(t),s=this.coplanarPoint(Ur).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ts=new ni,Kh=new wt(.5,.5),fa=new Z;class Ac{constructor(t=new zi,e=new zi,n=new zi,s=new zi,o=new zi,a=new zi){this.planes=[t,e,n,s,o,a]}set(t,e,n,s,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){const s=this.planes,o=t.elements,a=o[0],r=o[1],l=o[2],c=o[3],u=o[4],h=o[5],f=o[6],d=o[7],m=o[8],v=o[9],g=o[10],p=o[11],w=o[12],_=o[13],y=o[14],E=o[15];if(s[0].setComponents(c-a,d-u,p-m,E-w).normalize(),s[1].setComponents(c+a,d+u,p+m,E+w).normalize(),s[2].setComponents(c+r,d+h,p+v,E+_).normalize(),s[3].setComponents(c-r,d-h,p-v,E-_).normalize(),n)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,d-f,p-g,E-y).normalize();else if(s[4].setComponents(c-l,d-f,p-g,E-y).normalize(),e===ei)s[5].setComponents(c+l,d+f,p+g,E+y).normalize();else if(e===Wa)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);const e=Kh.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(fa.x=s.normal.x>0?t.max.x:t.min.x,fa.y=s.normal.y>0?t.max.y:t.min.y,fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Jh extends Yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ya=new Z,Za=new Z,p0=new _t,xo=new er,pa=new ni,Fr=new Z,m0=new Z;class Qh extends De{constructor(t=new Me,e=new Jh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)Ya.fromBufferAttribute(e,s-1),Za.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ya.distanceTo(Za);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=o,t.ray.intersectsSphere(pa)===!1)return;p0.copy(s).invert(),xo.copy(t.ray).applyMatrix4(p0);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){const p=u.getX(v),w=u.getX(v+1),_=ma(this,t,xo,l,p,w,v);_&&e.push(_)}if(this.isLineLoop){const v=u.getX(m-1),g=u.getX(d),p=ma(this,t,xo,l,v,g,m-1);p&&e.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){const p=ma(this,t,xo,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=ma(this,t,xo,l,m-1,d,m-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function ma(i,t,e,n,s,o,a){const r=i.geometry.attributes.position;if(Ya.fromBufferAttribute(r,s),Za.fromBufferAttribute(r,o),e.distanceSqToSegment(Ya,Za,Fr,m0)>n)return;Fr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Fr);if(!(c<t.near||c>t.far))return{distance:c,point:m0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const g0=new Z,v0=new Z;class tf extends Qh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)g0.fromBufferAttribute(e,s),v0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+g0.distanceTo(v0);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ef extends Yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const M0=new _t,Jl=new er,ga=new ni,va=new Z;class Nr extends De{constructor(t=new Me,e=new ef){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=o,t.ray.intersectsSphere(ga)===!1)return;M0.copy(s).invert(),Jl.copy(t.ray).applyMatrix4(M0);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,v=d;m<v;m++){const g=c.getX(m);va.fromBufferAttribute(h,g),x0(va,g,l,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=f,v=d;m<v;m++)va.fromBufferAttribute(h,m),x0(va,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function x0(i,t,e,n,s,o,a){const r=Jl.distanceSqToPoint(i);if(r<e){const l=new Z;Jl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ei extends ln{constructor(t,e,n,s,o,a,r,l,c){super(t,e,n,s,o,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ec extends ln{constructor(t,e,n=Wi,s,o,a,r=Mn,l=Mn,c,u=Uo,h=1){if(u!==Uo&&u!==Fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,o,a,r,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class au extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Dn extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],a=[],r=[],l=[],c=new Z,u=new wt;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),r.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Q extends Me{constructor(t=1,e=1,n=1,s=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const u=[],h=[],f=[],d=[];let m=0;const v=[],g=n/2;let p=0;w(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function w(){const y=new Z,E=new Z;let C=0;const R=(e-t)/n;for(let T=0;T<=o;T++){const A=[],b=T/o,x=b*(e-t)+t;for(let M=0;M<=s;M++){const P=M/s,D=P*l+r,I=Math.sin(D),L=Math.cos(D);E.x=x*I,E.y=-b*n+g,E.z=x*L,h.push(E.x,E.y,E.z),y.set(I,R,L).normalize(),f.push(y.x,y.y,y.z),d.push(P,1-b),A.push(m++)}v.push(A)}for(let T=0;T<s;T++)for(let A=0;A<o;A++){const b=v[A][T],x=v[A+1][T],M=v[A+1][T+1],P=v[A][T+1];(t>0||A!==0)&&(u.push(b,x,P),C+=3),(e>0||A!==o-1)&&(u.push(x,M,P),C+=3)}c.addGroup(p,C,0),p+=C}function _(y){const E=m,C=new wt,R=new Z;let T=0;const A=y===!0?t:e,b=y===!0?1:-1;for(let M=1;M<=s;M++)h.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;const x=m;for(let M=0;M<=s;M++){const D=M/s*l+r,I=Math.cos(D),L=Math.sin(D);R.x=A*L,R.y=g*b,R.z=A*I,h.push(R.x,R.y,R.z),f.push(0,b,0),C.x=I*.5+.5,C.y=L*.5*b+.5,d.push(C.x,C.y),m++}for(let M=0;M<s;M++){const P=E+M,D=x+M;y===!0?u.push(D,D+1,P):u.push(D+1,D,P),T+=3}c.addGroup(p,T,y===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Q(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class te extends Q{constructor(t=1,e=1,n=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,n,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new te(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nr extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],a=[];r(s),c(n),u(),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(o.slice(),3)),this.setAttribute("uv",new Kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(w){const _=new Z,y=new Z,E=new Z;for(let C=0;C<e.length;C+=3)d(e[C+0],_),d(e[C+1],y),d(e[C+2],E),l(_,y,E,w)}function l(w,_,y,E){const C=E+1,R=[];for(let T=0;T<=C;T++){R[T]=[];const A=w.clone().lerp(y,T/C),b=_.clone().lerp(y,T/C),x=C-T;for(let M=0;M<=x;M++)M===0&&T===C?R[T][M]=A:R[T][M]=A.clone().lerp(b,M/x)}for(let T=0;T<C;T++)for(let A=0;A<2*(C-T)-1;A++){const b=Math.floor(A/2);A%2===0?(f(R[T][b+1]),f(R[T+1][b]),f(R[T][b])):(f(R[T][b+1]),f(R[T+1][b+1]),f(R[T+1][b]))}}function c(w){const _=new Z;for(let y=0;y<o.length;y+=3)_.x=o[y+0],_.y=o[y+1],_.z=o[y+2],_.normalize().multiplyScalar(w),o[y+0]=_.x,o[y+1]=_.y,o[y+2]=_.z}function u(){const w=new Z;for(let _=0;_<o.length;_+=3){w.x=o[_+0],w.y=o[_+1],w.z=o[_+2];const y=g(w)/2/Math.PI+.5,E=p(w)/Math.PI+.5;a.push(y,1-E)}m(),h()}function h(){for(let w=0;w<a.length;w+=6){const _=a[w+0],y=a[w+2],E=a[w+4],C=Math.max(_,y,E),R=Math.min(_,y,E);C>.9&&R<.1&&(_<.2&&(a[w+0]+=1),y<.2&&(a[w+2]+=1),E<.2&&(a[w+4]+=1))}}function f(w){o.push(w.x,w.y,w.z)}function d(w,_){const y=w*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function m(){const w=new Z,_=new Z,y=new Z,E=new Z,C=new wt,R=new wt,T=new wt;for(let A=0,b=0;A<o.length;A+=9,b+=6){w.set(o[A+0],o[A+1],o[A+2]),_.set(o[A+3],o[A+4],o[A+5]),y.set(o[A+6],o[A+7],o[A+8]),C.set(a[b+0],a[b+1]),R.set(a[b+2],a[b+3]),T.set(a[b+4],a[b+5]),E.copy(w).add(_).add(y).divideScalar(3);const x=g(E);v(C,b+0,w,x),v(R,b+2,_,x),v(T,b+4,y,x)}}function v(w,_,y,E){E<0&&w.x===1&&(a[_]=w.x-1),y.x===0&&y.z===0&&(a[_]=E/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nr(t.vertices,t.indices,t.radius,t.details)}}class Cc extends nr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Cc(t.radius,t.detail)}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let a;e?a=e:a=t*n[o-1];let r=0,l=o-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=n[s]-a,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(o-1);const u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),l=e||(a.isVector2?new wt:new Z);return l.copy(r).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new Z,s=[],o=[],a=[],r=new Z,l=new _t;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new Z)}o[0]=new Z,a[0]=new Z;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),a[d]=a[d-1].clone(),r.crossVectors(s[d-1],s[d]),r.length()>Number.EPSILON){r.normalize();const m=Math.acos(fe(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(r,m))}a[d].crossVectors(s[d],o[d])}if(e===!0){let d=Math.acos(fe(o[0].dot(o[t]),-1,1));d/=t,s[0].dot(r.crossVectors(o[0],o[t]))>0&&(d=-d);for(let m=1;m<=t;m++)o[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Rc extends oi{constructor(t=0,e=0,n=1,s=1,o=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new wt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(a?o=0:o=s),this.aClockwise===!0&&!a&&(o===s?o=-s:o=o-s);const r=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class nf extends Rc{constructor(t,e,n,s,o,a){super(t,e,n,n,s,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Pc(){let i=0,t=0,e=0,n=0;function s(o,a,r,l){i=o,t=r,e=-3*o+3*a-2*r-l,n=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,c){s(a,r,c*(r-o),c*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,c,u,h){let f=(a-o)/c-(r-o)/(c+u)+(r-a)/u,d=(r-a)/u-(l-a)/(u+h)+(l-r)/h;f*=u,d*=u,s(a,r,f,d)},calc:function(o){const a=o*o,r=a*o;return i+t*o+e*a+n*r}}}const Ma=new Z,kr=new Pc,zr=new Pc,Or=new Pc;class Ti extends oi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){const n=e,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let c,u;this.closed||r>0?c=s[(r-1)%o]:(Ma.subVectors(s[0],s[1]).add(s[0]),c=Ma);const h=s[r%o],f=s[(r+1)%o];if(this.closed||r+2<o?u=s[(r+2)%o]:(Ma.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),kr.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,v,g),zr.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,v,g),Or.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(kr.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),zr.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Or.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(kr.calc(l),zr.calc(l),Or.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function w0(i,t,e,n,s){const o=(n-t)*.5,a=(s-e)*.5,r=i*i,l=i*r;return(2*e-2*n+o+a)*l+(-3*e+3*n-2*o-a)*r+o*i+e}function sf(i,t){const e=1-i;return e*e*t}function of(i,t){return 2*(1-i)*i*t}function af(i,t){return i*i*t}function Ao(i,t,e,n){return sf(i,t)+of(i,e)+af(i,n)}function rf(i,t){const e=1-i;return e*e*e*t}function lf(i,t){const e=1-i;return 3*e*e*i*t}function cf(i,t){return 3*(1-i)*i*i*t}function df(i,t){return i*i*i*t}function Eo(i,t,e,n,s){return rf(i,t)+lf(i,e)+cf(i,n)+df(i,s)}class ru extends oi{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){const n=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(Eo(t,s.x,o.x,a.x,r.x),Eo(t,s.y,o.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class uf extends oi{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){const n=e,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(Eo(t,s.x,o.x,a.x,r.x),Eo(t,s.y,o.y,a.y,r.y),Eo(t,s.z,o.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class lu extends oi{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hf extends oi{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cu extends oi{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){const n=e,s=this.v0,o=this.v1,a=this.v2;return n.set(Ao(t,s.x,o.x,a.x),Ao(t,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class du extends oi{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){const n=e,s=this.v0,o=this.v1,a=this.v2;return n.set(Ao(t,s.x,o.x,a.x),Ao(t,s.y,o.y,a.y),Ao(t,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uu extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){const n=e,s=this.points,o=(s.length-1)*t,a=Math.floor(o),r=o-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(w0(r,l.x,c.x,u.x,h.x),w0(r,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new wt().fromArray(s))}return this}}var $a=Object.freeze({__proto__:null,ArcCurve:nf,CatmullRomCurve3:Ti,CubicBezierCurve:ru,CubicBezierCurve3:uf,EllipseCurve:Rc,LineCurve:lu,LineCurve3:hf,QuadraticBezierCurve:cu,QuadraticBezierCurve3:du,SplineCurve:uu});class ff extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $a[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const a=s[o]-n,r=this.curves[o],l=r.getLength(),c=l===0?0:1-a/l;return r.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const a=o[s],r=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(r);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new $a[s.type]().fromJSON(s))}return this}}class ko extends ff{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new lu(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new cu(this.currentPoint.clone(),new wt(t,e),new wt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,a){const r=new ru(this.currentPoint.clone(),new wt(t,e),new wt(n,s),new wt(o,a));return this.curves.push(r),this.currentPoint.set(o,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new uu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,n,s,o,a),this}absarc(t,e,n,s,o,a){return this.absellipse(t,e,n,n,s,o,a),this}ellipse(t,e,n,s,o,a,r,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,o,a,r,l),this}absellipse(t,e,n,s,o,a,r,l){const c=new Rc(t,e,n,s,o,a,r,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Zi extends ko{constructor(t){super(t),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new ko().fromJSON(s))}return this}}function pf(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=hu(i,0,s,e,!0);const a=[];if(!o||o.next===o.prev)return a;let r,l,c;if(n&&(o=xf(i,t,o,e)),i.length>80*e){r=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){const d=i[f],m=i[f+1];d<r&&(r=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-r,h-l),c=c!==0?32767/c:0}return zo(o,a,e,r,l,c,0),a}function hu(i,t,e,n,s){let o;if(s===Pf(i,t,e,n)>0)for(let a=t;a<e;a+=n)o=_0(a/n|0,i[a],i[a+1],o);else for(let a=e-n;a>=t;a-=n)o=_0(a/n|0,i[a],i[a+1],o);return o&&Qs(o,o.next)&&(Bo(o),o=o.next),o}function ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qs(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Bo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zo(i,t,e,n,s,o,a){if(!i)return;!a&&o&&Sf(i,n,s,o);let r=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(o?gf(i,n,s,o):mf(i)){t.push(l.i,i.i,c.i),Bo(i),i=c.next,r=c.next;continue}if(i=c,i===r){a?a===1?(i=vf(ps(i),t),zo(i,t,e,n,s,o,2)):a===2&&Mf(i,t,e,n,s,o):zo(ps(i),t,e,n,s,o,1);break}}}function mf(i){const t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;const s=t.x,o=e.x,a=n.x,r=t.y,l=e.y,c=n.y,u=Math.min(s,o,a),h=Math.min(r,l,c),f=Math.max(s,o,a),d=Math.max(r,l,c);let m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&bo(s,r,o,l,a,c,m.x,m.y)&&Ne(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gf(i,t,e,n){const s=i.prev,o=i,a=i.next;if(Ne(s,o,a)>=0)return!1;const r=s.x,l=o.x,c=a.x,u=s.y,h=o.y,f=a.y,d=Math.min(r,l,c),m=Math.min(u,h,f),v=Math.max(r,l,c),g=Math.max(u,h,f),p=Ql(d,m,t,e,n),w=Ql(v,g,t,e,n);let _=i.prevZ,y=i.nextZ;for(;_&&_.z>=p&&y&&y.z<=w;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&bo(r,u,l,h,c,f,_.x,_.y)&&Ne(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&bo(r,u,l,h,c,f,y.x,y.y)&&Ne(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&bo(r,u,l,h,c,f,_.x,_.y)&&Ne(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=w;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&bo(r,u,l,h,c,f,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function vf(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Qs(n,s)&&pu(n,e,e.next,s)&&Oo(n,s)&&Oo(s,n)&&(t.push(n.i,e.i,s.i),Bo(e),Bo(e.next),e=i=s),e=e.next}while(e!==i);return ps(e)}function Mf(i,t,e,n,s,o){let a=i;do{let r=a.next.next;for(;r!==a.prev;){if(a.i!==r.i&&Ef(a,r)){let l=mu(a,r);a=ps(a,a.next),l=ps(l,l.next),zo(a,t,e,n,s,o,0),zo(l,t,e,n,s,o,0);return}r=r.next}a=a.next}while(a!==i)}function xf(i,t,e,n){const s=[];for(let o=0,a=t.length;o<a;o++){const r=t[o]*n,l=o<a-1?t[o+1]*n:i.length,c=hu(i,r,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Af(c))}s.sort(wf);for(let o=0;o<s.length;o++)e=_f(s[o],e);return e}function wf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function _f(i,t){const e=yf(i,t);if(!e)return t;const n=mu(e,i);return ps(n,n.next),ps(e,e.next)}function yf(i,t){let e=t;const n=i.x,s=i.y;let o=-1/0,a;if(Qs(i,e))return e;do{if(Qs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>o&&(o=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;const r=a,l=a.x,c=a.y;let u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&fu(s<c?n:o,s,l,c,s<c?o:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);Oo(e,i)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&bf(a,e)))&&(a=e,u=h)}e=e.next}while(e!==r);return a}function bf(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function Sf(i,t,e,n){let s=i;do s.z===0&&(s.z=Ql(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Tf(s)}function Tf(i){let t,e=1;do{let n=i,s;i=null;let o=null;for(t=0;n;){t++;let a=n,r=0;for(let c=0;c<e&&(r++,a=a.nextZ,!!a);c++);let l=e;for(;r>0||l>0&&a;)r!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,r--):(s=a,a=a.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;n=a}o.nextZ=null,e*=2}while(t>1);return i}function Ql(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Af(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fu(i,t,e,n,s,o,a,r){return(s-a)*(t-r)>=(i-a)*(o-r)&&(i-a)*(n-r)>=(e-a)*(t-r)&&(e-a)*(o-r)>=(s-a)*(n-r)}function bo(i,t,e,n,s,o,a,r){return!(i===a&&t===r)&&fu(i,t,e,n,s,o,a,r)}function Ef(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cf(i,t)&&(Oo(i,t)&&Oo(t,i)&&Rf(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||Qs(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qs(i,t){return i.x===t.x&&i.y===t.y}function pu(i,t,e,n){const s=wa(Ne(i,t,e)),o=wa(Ne(i,t,n)),a=wa(Ne(e,n,i)),r=wa(Ne(e,n,t));return!!(s!==o&&a!==r||s===0&&xa(i,e,t)||o===0&&xa(i,n,t)||a===0&&xa(e,i,n)||r===0&&xa(e,t,n))}function xa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wa(i){return i>0?1:i<0?-1:0}function Cf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&pu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Oo(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function Rf(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function mu(i,t){const e=tc(i.i,i.x,i.y),n=tc(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function _0(i,t,e,n){const s=tc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pf(i,t,e,n){let s=0;for(let o=t,a=e-n;o<e;o+=n)s+=(i[a]-i[o])*(i[o+1]+i[a+1]),a=o;return s}class Df{static triangulate(t,e,n=2){return pf(t,e,n)}}class Bs{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Bs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];y0(t),b0(n,t);let a=t.length;e.forEach(y0);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,b0(n,e[l]);const r=Df.triangulate(n,s);for(let l=0;l<r.length;l+=3)o.push(r.slice(l,l+3));return o}}function y0(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function b0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ai extends Me{constructor(t=new Zi([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let r=0,l=t.length;r<l;r++){const c=t[r];a(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(o,2)),this.computeVertexNormals();function a(r){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:If;let _,y=!1,E,C,R,T;p&&(_=p.getSpacedPoints(u),y=!0,f=!1,E=p.computeFrenetFrames(u,!1),C=new Z,R=new Z,T=new Z),f||(g=0,d=0,m=0,v=0);const A=r.extractPoints(c);let b=A.shape;const x=A.holes;if(!Bs.isClockWise(b)){b=b.reverse();for(let K=0,it=x.length;K<it;K++){const st=x[K];Bs.isClockWise(st)&&(x[K]=st.reverse())}}function P(K){const st=10000000000000001e-36;let lt=K[0];for(let ct=1;ct<=K.length;ct++){const ft=ct%K.length,mt=K[ft],yt=mt.x-lt.x,bt=mt.y-lt.y,V=yt*yt+bt*bt,S=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(lt.x),Math.abs(lt.y)),Y=st*S*S;if(V<=Y){K.splice(ft,1),ct--;continue}lt=mt}}P(b),x.forEach(P);const D=x.length,I=b;for(let K=0;K<D;K++){const it=x[K];b=b.concat(it)}function L(K,it,st){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(it,st)}const O=b.length;function F(K,it,st){let lt,ct,ft;const mt=K.x-it.x,yt=K.y-it.y,bt=st.x-K.x,V=st.y-K.y,S=mt*mt+yt*yt,Y=mt*V-yt*bt;if(Math.abs(Y)>Number.EPSILON){const ot=Math.sqrt(S),rt=Math.sqrt(bt*bt+V*V),ut=it.x-yt/ot,Rt=it.y+mt/ot,Et=st.x-V/rt,Gt=st.y+bt/rt,qt=((Et-ut)*V-(Gt-Rt)*bt)/(mt*V-yt*bt);lt=ut+mt*qt-K.x,ct=Rt+yt*qt-K.y;const Pt=lt*lt+ct*ct;if(Pt<=2)return new wt(lt,ct);ft=Math.sqrt(Pt/2)}else{let ot=!1;mt>Number.EPSILON?bt>Number.EPSILON&&(ot=!0):mt<-Number.EPSILON?bt<-Number.EPSILON&&(ot=!0):Math.sign(yt)===Math.sign(V)&&(ot=!0),ot?(lt=-yt,ct=mt,ft=Math.sqrt(S)):(lt=mt,ct=yt,ft=Math.sqrt(S/2))}return new wt(lt/ft,ct/ft)}const q=[];for(let K=0,it=I.length,st=it-1,lt=K+1;K<it;K++,st++,lt++)st===it&&(st=0),lt===it&&(lt=0),q[K]=F(I[K],I[st],I[lt]);const J=[];let N,X=q.concat();for(let K=0,it=D;K<it;K++){const st=x[K];N=[];for(let lt=0,ct=st.length,ft=ct-1,mt=lt+1;lt<ct;lt++,ft++,mt++)ft===ct&&(ft=0),mt===ct&&(mt=0),N[lt]=F(st[lt],st[ft],st[mt]);J.push(N),X=X.concat(N)}let tt;if(g===0)tt=Bs.triangulateShape(I,x);else{const K=[],it=[];for(let st=0;st<g;st++){const lt=st/g,ct=d*Math.cos(lt*Math.PI/2),ft=m*Math.sin(lt*Math.PI/2)+v;for(let mt=0,yt=I.length;mt<yt;mt++){const bt=L(I[mt],q[mt],ft);H(bt.x,bt.y,-ct),lt===0&&K.push(bt)}for(let mt=0,yt=D;mt<yt;mt++){const bt=x[mt];N=J[mt];const V=[];for(let S=0,Y=bt.length;S<Y;S++){const ot=L(bt[S],N[S],ft);H(ot.x,ot.y,-ct),lt===0&&V.push(ot)}lt===0&&it.push(V)}}tt=Bs.triangulateShape(K,it)}const nt=tt.length,pt=m+v;for(let K=0;K<O;K++){const it=f?L(b[K],X[K],pt):b[K];y?(R.copy(E.normals[0]).multiplyScalar(it.x),C.copy(E.binormals[0]).multiplyScalar(it.y),T.copy(_[0]).add(R).add(C),H(T.x,T.y,T.z)):H(it.x,it.y,0)}for(let K=1;K<=u;K++)for(let it=0;it<O;it++){const st=f?L(b[it],X[it],pt):b[it];y?(R.copy(E.normals[K]).multiplyScalar(st.x),C.copy(E.binormals[K]).multiplyScalar(st.y),T.copy(_[K]).add(R).add(C),H(T.x,T.y,T.z)):H(st.x,st.y,h/u*K)}for(let K=g-1;K>=0;K--){const it=K/g,st=d*Math.cos(it*Math.PI/2),lt=m*Math.sin(it*Math.PI/2)+v;for(let ct=0,ft=I.length;ct<ft;ct++){const mt=L(I[ct],q[ct],lt);H(mt.x,mt.y,h+st)}for(let ct=0,ft=x.length;ct<ft;ct++){const mt=x[ct];N=J[ct];for(let yt=0,bt=mt.length;yt<bt;yt++){const V=L(mt[yt],N[yt],lt);y?H(V.x,V.y+_[u-1].y,_[u-1].x+st):H(V.x,V.y,h+st)}}}j(),k();function j(){const K=s.length/3;if(f){let it=0,st=O*it;for(let lt=0;lt<nt;lt++){const ct=tt[lt];G(ct[2]+st,ct[1]+st,ct[0]+st)}it=u+g*2,st=O*it;for(let lt=0;lt<nt;lt++){const ct=tt[lt];G(ct[0]+st,ct[1]+st,ct[2]+st)}}else{for(let it=0;it<nt;it++){const st=tt[it];G(st[2],st[1],st[0])}for(let it=0;it<nt;it++){const st=tt[it];G(st[0]+O*u,st[1]+O*u,st[2]+O*u)}}n.addGroup(K,s.length/3-K,0)}function k(){const K=s.length/3;let it=0;$(I,it),it+=I.length;for(let st=0,lt=x.length;st<lt;st++){const ct=x[st];$(ct,it),it+=ct.length}n.addGroup(K,s.length/3-K,1)}function $(K,it){let st=K.length;for(;--st>=0;){const lt=st;let ct=st-1;ct<0&&(ct=K.length-1);for(let ft=0,mt=u+g*2;ft<mt;ft++){const yt=O*ft,bt=O*(ft+1),V=it+lt+yt,S=it+ct+yt,Y=it+ct+bt,ot=it+lt+bt;B(V,S,Y,ot)}}}function H(K,it,st){l.push(K),l.push(it),l.push(st)}function G(K,it,st){et(K),et(it),et(st);const lt=s.length/3,ct=w.generateTopUV(n,s,lt-3,lt-2,lt-1);z(ct[0]),z(ct[1]),z(ct[2])}function B(K,it,st,lt){et(K),et(it),et(lt),et(it),et(st),et(lt);const ct=s.length/3,ft=w.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);z(ft[0]),z(ft[1]),z(ft[3]),z(ft[1]),z(ft[2]),z(ft[3])}function et(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function z(K){o.push(K.x),o.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lf(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,a=t.shapes.length;o<a;o++){const r=e[t.shapes[o]];n.push(r)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new $a[s.type]().fromJSON(s)),new ai(n,t.options)}}const If={generateTopUV:function(i,t,e,n,s){const o=t[e*3],a=t[e*3+1],r=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new wt(o,a),new wt(r,l),new wt(c,u)]},generateSideWallUV:function(i,t,e,n,s,o){const a=t[e*3],r=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[o*3],g=t[o*3+1],p=t[o*3+2];return Math.abs(r-u)<Math.abs(a-c)?[new wt(a,1-l),new wt(c,1-h),new wt(f,1-m),new wt(v,1-p)]:[new wt(r,1-l),new wt(u,1-h),new wt(d,1-m),new wt(g,1-p)]}};function Lf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Oe extends nr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Oe(t.radius,t.detail)}}class to extends Me{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);const o=[],a=[],r=[],l=[],c=[],u=1/e,h=new Z,f=new wt,d=new Z,m=new Z,v=new Z;let g=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:g=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let w=0;w<=e;w++){const _=n+w*u*s,y=Math.sin(_),E=Math.cos(_);for(let C=0;C<=t.length-1;C++){h.x=t[C].x*y,h.y=t[C].y,h.z=t[C].x*E,a.push(h.x,h.y,h.z),f.x=w/e,f.y=C/(t.length-1),r.push(f.x,f.y);const R=l[3*C+0]*y,T=l[3*C+1],A=l[3*C+0]*E;c.push(R,T,A)}}for(let w=0;w<e;w++)for(let _=0;_<t.length-1;_++){const y=_+w*t.length,E=y,C=y+t.length,R=y+t.length+1,T=y+1;o.push(E,C,T),o.push(R,T,C)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(r,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new to(t.points,t.segments,t.phiStart,t.phiLength)}}class In extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,a=e/2,r=Math.floor(n),l=Math.floor(s),c=r+1,u=l+1,h=t/r,f=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){const w=p*f-a;for(let _=0;_<c;_++){const y=_*h-o;m.push(y,-w,0),v.push(0,0,1),g.push(_/r),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<r;w++){const _=w+c*p,y=w+c*(p+1),E=w+1+c*(p+1),C=w+1+c*p;d.push(_,y,C),d.push(y,E,C)}this.setIndex(d),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.width,t.height,t.widthSegments,t.heightSegments)}}class St extends Me{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let c=0;const u=[],h=new Z,f=new Z,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const w=[],_=p/n;let y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){const C=E/e;h.x=-t*Math.cos(s+C*o)*Math.sin(a+_*r),h.y=t*Math.cos(a+_*r),h.z=t*Math.sin(s+C*o)*Math.sin(a+_*r),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(C+y,1-_),w.push(c++)}u.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){const _=u[p][w+1],y=u[p][w],E=u[p+1][w],C=u[p+1][w+1];(p!==0||a>0)&&d.push(_,y,C),(p!==n-1||l<Math.PI)&&d.push(y,E,C)}this.setIndex(d),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new St(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class xt extends Me{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const a=[],r=[],l=[],c=[],u=new Z,h=new Z,f=new Z;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const v=m/s*o,g=d/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),r.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,w=(s+1)*d+m;a.push(v,g,w),a.push(g,p,w)}this.setIndex(a),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xt(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class us extends Me{constructor(t=new du(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const a=t.computeFrenetFrames(e,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const r=new Z,l=new Z,c=new wt;let u=new Z;const h=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function v(){for(let _=0;_<e;_++)g(_);g(o===!1?e:0),w(),p()}function g(_){u=t.getPointAt(_/e,u);const y=a.normals[_],E=a.binormals[_];for(let C=0;C<=s;C++){const R=C/s*Math.PI*2,T=Math.sin(R),A=-Math.cos(R);l.x=A*y.x+T*E.x,l.y=A*y.y+T*E.y,l.z=A*y.z+T*E.z,l.normalize(),f.push(l.x,l.y,l.z),r.x=u.x+n*l.x,r.y=u.y+n*l.y,r.z=u.z+n*l.z,h.push(r.x,r.y,r.z)}}function p(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){const E=(s+1)*(_-1)+(y-1),C=(s+1)*_+(y-1),R=(s+1)*_+y,T=(s+1)*(_-1)+y;m.push(E,C,T),m.push(C,R,T)}}function w(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)c.x=_/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new us(new $a[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Uf extends Pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Sn extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yd,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ff extends Sn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Nf extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class kf extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Dc extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class zf extends Dc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Br=new _t,S0=new Z,T0=new Z;class gu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ac,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;S0.setFromMatrixPosition(t.matrixWorld),e.position.copy(S0),T0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(T0),e.updateMatrixWorld(),Br.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Br,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Br)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const A0=new _t,wo=new Z,Gr=new Z;class Of extends gu{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new wt(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),wo.setFromMatrixPosition(t.matrixWorld),n.position.copy(wo),Gr.copy(n.position),Gr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Gr),n.updateMatrixWorld(),s.makeTranslation(-wo.x,-wo.y,-wo.z),A0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(A0,n.coordinateSystem,n.reversedDepth)}}class Xs extends Dc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Of}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ic extends eu{constructor(t=-1,e=1,n=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,a=n+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,r-=u*this.view.offsetY,l=r-u*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Bf extends gu{constructor(){super(new Ic(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ec extends Dc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Bf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Gf extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Hf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const E0=new _t;class Vf{constructor(t,e,n=0,s=1/0){this.ray=new er(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Sc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return E0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(E0),this}intersectObject(t,e=!0,n=[]){return nc(t,this,n,e),n.sort(C0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)nc(t[s],this,n,e);return n.sort(C0),n}}function C0(i,t){return i.distance-t.distance}function nc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let a=0,r=o.length;a<r;a++)nc(o[a],t,e,!0)}}function R0(i,t,e,n){const s=Wf(n);switch(e){case Wd:return i*t;case xc:return i*t/s.components*s.byteLength;case wc:return i*t/s.components*s.byteLength;case qd:return i*t*2/s.components*s.byteLength;case _c:return i*t*2/s.components*s.byteLength;case Xd:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case yc:return i*t*4/s.components*s.byteLength;case Na:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case za:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:case Tl:return Math.max(i,16)*Math.max(t,8)/4;case yl:case Sl:return Math.max(i,8)*Math.max(t,8)/2;case Al:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vl:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ql:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wf(i){switch(i){case si:case Bd:return{byteLength:1,components:1};case Io:case Gd:case Yn:return{byteLength:2,components:1};case vc:case Mc:return{byteLength:2,components:4};case Wi:case gc:case ti:return{byteLength:4,components:1};case Hd:case Vd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pc);function vu(){let i=null,t=!1,e=null,n=null;function s(o,a){e(o,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Xf(i){const t=new WeakMap;function e(r,l){const c=r.array,u=r.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),r.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:h}}function n(r,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,r),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const v=h[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(i.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const u=t.get(r);(!u||u.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:s,remove:o,update:a}}var qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yf=`#ifdef USE_ALPHAHASH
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
#endif`,Zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jf=`#ifdef USE_AOMAP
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
#endif`,Qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,op=`#ifdef USE_IRIDESCENCE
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
#endif`,ap=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mp=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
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
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lp=`#ifdef USE_GRADIENTMAP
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
}`,Up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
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
#endif`,zp=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Wp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,em=`#if defined( USE_POINTS_UV )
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
#endif`,nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pm=`#ifdef USE_NORMALMAP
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
#endif`,mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pm=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qm=`uniform sampler2D t2D;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
}`,Qm=`#define DISTANCE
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
}`,tg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,sg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,ag=`uniform vec3 diffuse;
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
}`,rg=`#define LAMBERT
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
}`,lg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cg=`#define MATCAP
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
}`,dg=`#define MATCAP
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
}`,ug=`#define NORMAL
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
}`,hg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fg=`#define PHONG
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
}`,pg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,mg=`#define STANDARD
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
}`,gg=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,vg=`#define TOON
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
}`,Mg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,yg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,bg=`uniform float rotation;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:qf,alphahash_pars_fragment:Yf,alphamap_fragment:Zf,alphamap_pars_fragment:$f,alphatest_fragment:jf,alphatest_pars_fragment:Kf,aomap_fragment:Jf,aomap_pars_fragment:Qf,batching_pars_vertex:tp,batching_vertex:ep,begin_vertex:np,beginnormal_vertex:ip,bsdfs:sp,iridescence_fragment:op,bumpmap_pars_fragment:ap,clipping_planes_fragment:rp,clipping_planes_pars_fragment:lp,clipping_planes_pars_vertex:cp,clipping_planes_vertex:dp,color_fragment:up,color_pars_fragment:hp,color_pars_vertex:fp,color_vertex:pp,common:mp,cube_uv_reflection_fragment:gp,defaultnormal_vertex:vp,displacementmap_pars_vertex:Mp,displacementmap_vertex:xp,emissivemap_fragment:wp,emissivemap_pars_fragment:_p,colorspace_fragment:yp,colorspace_pars_fragment:bp,envmap_fragment:Sp,envmap_common_pars_fragment:Tp,envmap_pars_fragment:Ap,envmap_pars_vertex:Ep,envmap_physical_pars_fragment:zp,envmap_vertex:Cp,fog_vertex:Rp,fog_pars_vertex:Pp,fog_fragment:Dp,fog_pars_fragment:Ip,gradientmap_pars_fragment:Lp,lightmap_pars_fragment:Up,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:Np,lights_pars_begin:kp,lights_toon_fragment:Op,lights_toon_pars_fragment:Bp,lights_phong_fragment:Gp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Vp,lights_physical_pars_fragment:Wp,lights_fragment_begin:Xp,lights_fragment_maps:qp,lights_fragment_end:Yp,logdepthbuf_fragment:Zp,logdepthbuf_pars_fragment:$p,logdepthbuf_pars_vertex:jp,logdepthbuf_vertex:Kp,map_fragment:Jp,map_pars_fragment:Qp,map_particle_fragment:tm,map_particle_pars_fragment:em,metalnessmap_fragment:nm,metalnessmap_pars_fragment:im,morphinstance_vertex:sm,morphcolor_vertex:om,morphnormal_vertex:am,morphtarget_pars_vertex:rm,morphtarget_vertex:lm,normal_fragment_begin:cm,normal_fragment_maps:dm,normal_pars_fragment:um,normal_pars_vertex:hm,normal_vertex:fm,normalmap_pars_fragment:pm,clearcoat_normal_fragment_begin:mm,clearcoat_normal_fragment_maps:gm,clearcoat_pars_fragment:vm,iridescence_pars_fragment:Mm,opaque_fragment:xm,packing:wm,premultiplied_alpha_fragment:_m,project_vertex:ym,dithering_fragment:bm,dithering_pars_fragment:Sm,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:Am,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:Cm,shadowmap_vertex:Rm,shadowmask_pars_fragment:Pm,skinbase_vertex:Dm,skinning_pars_vertex:Im,skinning_vertex:Lm,skinnormal_vertex:Um,specularmap_fragment:Fm,specularmap_pars_fragment:Nm,tonemapping_fragment:km,tonemapping_pars_fragment:zm,transmission_fragment:Om,transmission_pars_fragment:Bm,uv_pars_fragment:Gm,uv_pars_vertex:Hm,uv_vertex:Vm,worldpos_vertex:Wm,background_vert:Xm,background_frag:qm,backgroundCube_vert:Ym,backgroundCube_frag:Zm,cube_vert:$m,cube_frag:jm,depth_vert:Km,depth_frag:Jm,distanceRGBA_vert:Qm,distanceRGBA_frag:tg,equirect_vert:eg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:og,meshbasic_frag:ag,meshlambert_vert:rg,meshlambert_frag:lg,meshmatcap_vert:cg,meshmatcap_frag:dg,meshnormal_vert:ug,meshnormal_frag:hg,meshphong_vert:fg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:vg,meshtoon_frag:Mg,points_vert:xg,points_frag:wg,shadow_vert:_g,shadow_frag:yg,sprite_vert:bg,sprite_frag:Sg},zt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Kn={basic:{uniforms:hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:hn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:hn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:hn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:hn([zt.points,zt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:hn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:hn([zt.common,zt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:hn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:hn([zt.sprite,zt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:hn([zt.common,zt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:hn([zt.lights,zt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Kn.physical={uniforms:hn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const _a={r:0,b:0,g:0},es=new xn,Tg=new _t;function Ag(i,t,e,n,s,o,a){const r=new Tt(0);let l=o===!0?0:1,c,u,h=null,f=0,d=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function v(_){let y=!1;const E=m(_);E===null?p(r,l):E&&E.isColor&&(p(E,1),y=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,y){const E=m(y);E&&(E.isCubeTexture||E.mapping===tr)?(u===void 0&&(u=new Jt(new U(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:Js(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),es.copy(y.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(es)),u.material.toneMapped=ve.getTransfer(E.colorSpace)!==ye,(h!==E||f!==E.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Jt(new In(2,2),new Pe({name:"BackgroundMaterial",uniforms:Js(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ve.getTransfer(E.colorSpace)!==ye,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(_a,tu(i)),n.buffers.color.setClear(_a.r,_a.g,_a.b,y,a)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(_,y=1){r.set(_),l=y,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(r,l)},render:v,addToRenderList:g,dispose:w}}function Eg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,a=!1;function r(b,x,M,P,D){let I=!1;const L=h(P,M,x);o!==L&&(o=L,c(o.object)),I=d(b,P,M,D),I&&m(b,P,M,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,y(b,x,M,P),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,x,M){const P=M.wireframe===!0;let D=n[b.id];D===void 0&&(D={},n[b.id]=D);let I=D[x.id];I===void 0&&(I={},D[x.id]=I);let L=I[P];return L===void 0&&(L=f(l()),I[P]=L),L}function f(b){const x=[],M=[],P=[];for(let D=0;D<e;D++)x[D]=0,M[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:M,attributeDivisors:P,object:b,attributes:{},index:null}}function d(b,x,M,P){const D=o.attributes,I=x.attributes;let L=0;const O=M.getAttributes();for(const F in O)if(O[F].location>=0){const J=D[F];let N=I[F];if(N===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(N=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(N=b.instanceColor)),J===void 0||J.attribute!==N||N&&J.data!==N.data)return!0;L++}return o.attributesNum!==L||o.index!==P}function m(b,x,M,P){const D={},I=x.attributes;let L=0;const O=M.getAttributes();for(const F in O)if(O[F].location>=0){let J=I[F];J===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));const N={};N.attribute=J,J&&J.data&&(N.data=J.data),D[F]=N,L++}o.attributes=D,o.attributesNum=L,o.index=P}function v(){const b=o.newAttributes;for(let x=0,M=b.length;x<M;x++)b[x]=0}function g(b){p(b,0)}function p(b,x){const M=o.newAttributes,P=o.enabledAttributes,D=o.attributeDivisors;M[b]=1,P[b]===0&&(i.enableVertexAttribArray(b),P[b]=1),D[b]!==x&&(i.vertexAttribDivisor(b,x),D[b]=x)}function w(){const b=o.newAttributes,x=o.enabledAttributes;for(let M=0,P=x.length;M<P;M++)x[M]!==b[M]&&(i.disableVertexAttribArray(M),x[M]=0)}function _(b,x,M,P,D,I,L){L===!0?i.vertexAttribIPointer(b,x,M,D,I):i.vertexAttribPointer(b,x,M,P,D,I)}function y(b,x,M,P){v();const D=P.attributes,I=M.getAttributes(),L=x.defaultAttributeValues;for(const O in I){const F=I[O];if(F.location>=0){let q=D[O];if(q===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){const J=q.normalized,N=q.itemSize,X=t.get(q);if(X===void 0)continue;const tt=X.buffer,nt=X.type,pt=X.bytesPerElement,j=nt===i.INT||nt===i.UNSIGNED_INT||q.gpuType===gc;if(q.isInterleavedBufferAttribute){const k=q.data,$=k.stride,H=q.offset;if(k.isInstancedInterleavedBuffer){for(let G=0;G<F.locationSize;G++)p(F.location+G,k.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let G=0;G<F.locationSize;G++)g(F.location+G);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let G=0;G<F.locationSize;G++)_(F.location+G,N/F.locationSize,nt,J,$*pt,(H+N/F.locationSize*G)*pt,j)}else{if(q.isInstancedBufferAttribute){for(let k=0;k<F.locationSize;k++)p(F.location+k,q.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let k=0;k<F.locationSize;k++)g(F.location+k);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let k=0;k<F.locationSize;k++)_(F.location+k,N/F.locationSize,nt,J,N*pt,N/F.locationSize*k*pt,j)}}else if(L!==void 0){const J=L[O];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(F.location,J);break;case 3:i.vertexAttrib3fv(F.location,J);break;case 4:i.vertexAttrib4fv(F.location,J);break;default:i.vertexAttrib1fv(F.location,J)}}}}w()}function E(){T();for(const b in n){const x=n[b];for(const M in x){const P=x[M];for(const D in P)u(P[D].object),delete P[D];delete x[M]}delete n[b]}}function C(b){if(n[b.id]===void 0)return;const x=n[b.id];for(const M in x){const P=x[M];for(const D in P)u(P[D].object),delete P[D];delete x[M]}delete n[b.id]}function R(b){for(const x in n){const M=n[x];if(M[b.id]===void 0)continue;const P=M[b.id];for(const D in P)u(P[D].object),delete P[D];delete M[b.id]}}function T(){A(),a=!0,o!==s&&(o=s,c(o.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:T,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:w}}function Cg(i,t,e){let n;function s(c){n=c}function o(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function r(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*f[v];e.update(m,n,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function Rg(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==zn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(R){const T=R===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==si&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ti&&!T)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:E,maxSamples:C}}function Pg(i){const t=this;let e=null,n=0,s=!1,o=!1;const a=new zi,r=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||o&&!g)o?u(null):c();else{const w=o?0:n,_=w*4;let y=p.clippingState||null;l.value=y,y=u(m,f,_,d);for(let E=0;E!==_;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,m){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=d+v*4,w=f.matrixWorldInverse;r.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=d;_!==v;++_,y+=4)a.copy(h[_]).applyMatrix4(w,r),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Dg(i){let t=new WeakMap;function e(a,r){return r===xl?a.mapping=$s:r===wl&&(a.mapping=js),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===xl||r===wl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Xh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Gs=4,P0=[.125,.215,.35,.446,.526,.582],cs=20,Hr=new Ic,D0=new Tt;let Vr=null,Wr=0,Xr=0,qr=!1;const rs=(1+Math.sqrt(5))/2,Fs=1/rs,I0=[new Z(-rs,Fs,0),new Z(rs,Fs,0),new Z(-Fs,0,rs),new Z(Fs,0,rs),new Z(0,rs,-Fs),new Z(0,rs,Fs),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],Ig=new Z;class ic{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:a=256,position:r=Ig}=o;Vr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,r),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vr,Wr,Xr),this._renderer.xr.enabled=qr,t.scissorTest=!1,ya(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Yn,format:zn,colorSpace:Ks,depthBuffer:!1},s=L0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=L0(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lg(o)),this._blurMaterial=Ug(o,t,e)}return s}_compileMaterial(t){const e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,Hr)}_sceneToCubeUV(t,e,n,s,o){const l=new yn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(D0),h.toneMapping=Hi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new fs({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new Jt(new U,v);let p=!1;const w=t.background;w?w.isColor&&(v.color.copy(w),t.background=null,p=!0):(v.color.copy(D0),p=!0);for(let _=0;_<6;_++){const y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+u[_],o.y,o.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+u[_],o.z)):(l.up.set(0,c[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+u[_]));const E=this._cubeSize;ya(s,y*E,_>2?E:0,E,E),h.setRenderTarget(s),p&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=w}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===$s||t.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=F0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=U0());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new Jt(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const l=this._cubeSize;ya(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Hr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=I0[(s-o-1)%I0.length];this._blur(t,o-1,o,a,r)}e.autoClear=n}_blur(t,e,n,s,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",o),this._halfBlur(a,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Jt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*cs-1),v=o/m,g=isFinite(o)?1+Math.floor(u*v):cs;g>cs&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${cs}`);const p=[];let w=0;for(let R=0;R<cs;++R){const T=R/v,A=Math.exp(-T*T/2);p.push(A),R===0?w+=A:R<g&&(w+=2*A)}for(let R=0;R<p.length;R++)p[R]=p[R]/w;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",r&&(f.poleAxis.value=r);const{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;const y=this._sizeLods[s],E=3*y*(s>_-Gs?s-_+Gs:0),C=4*(this._cubeSize-y);ya(e,E,C,3*y,2*y),l.setRenderTarget(e),l.render(h,Hr)}}function Lg(i){const t=[],e=[],n=[];let s=i;const o=i-Gs+1+P0.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);e.push(r);let l=1/r;a>i-Gs?l=P0[a-i+Gs-1]:a===0&&(l=0),n.push(l);const c=1/(r-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,v=3,g=2,p=1,w=new Float32Array(v*m*d),_=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let C=0;C<d;C++){const R=C%3*2/3-1,T=C>2?0:-1,A=[R,T,0,R+2/3,T,0,R+2/3,T+1,0,R,T,0,R+2/3,T+1,0,R,T+1,0];w.set(A,v*m*C),_.set(f,g*m*C);const b=[C,C,C,C,C,C];y.set(b,p*m*C)}const E=new Me;E.setAttribute("position",new Te(w,v)),E.setAttribute("uv",new Te(_,g)),E.setAttribute("faceIndex",new Te(y,p)),t.push(E),s>Gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function L0(i,t,e){const n=new Pn(i,t,e);return n.texture.mapping=tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ya(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ug(i,t,e){const n=new Float32Array(cs),s=new Z(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function U0(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function F0(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Lc(){return`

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
	`}function Fg(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===xl||l===wl,u=l===$s||l===js;if(c||u){let h=t.get(r);const f=h!==void 0?h.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==f)return e===null&&(e=new ic(i)),h=c?e.fromEquirectangular(r,h):e.fromCubemap(r,h),h.texture.pmremVersion=r.pmremVersion,t.set(r,h),h.texture;if(h!==void 0)return h.texture;{const d=r.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new ic(i)),h=c?e.fromEquirectangular(r):e.fromCubemap(r),h.texture.pmremVersion=r.pmremVersion,t.set(r,h),r.addEventListener("dispose",o),h.texture):null}}}return r}function s(r){let l=0;const c=6;for(let u=0;u<c;u++)r[u]!==void 0&&l++;return l===c}function o(r){const l=r.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Ng(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&No("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function kg(i,t,e,n){const s={},o=new WeakMap;function a(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];const d=o.get(f);d&&(t.remove(d),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function r(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,m=h.attributes.position;let v=0;if(d!==null){const w=d.array;v=d.version;for(let _=0,y=w.length;_<y;_+=3){const E=w[_+0],C=w[_+1],R=w[_+2];f.push(E,C,C,R,R,E)}}else if(m!==void 0){const w=m.array;v=m.version;for(let _=0,y=w.length/3-1;_<y;_+=3){const E=_+0,C=_+1,R=_+2;f.push(E,C,C,R,R,E)}}else return;const g=new($d(f)?Qd:Jd)(f,1);g.version=v;const p=o.get(h);p&&t.remove(p),o.set(h,g)}function u(h){const f=o.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return o.get(h)}return{get:r,update:l,getWireframeAttribute:u}}function zg(i,t,e){let n;function s(f){n=f}let o,a;function r(f){o=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,o,f*a),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,o,f*a,m),e.update(d,n,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function h(f,d,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,o,f,0,v,0,m);let p=0;for(let w=0;w<m;w++)p+=d[w]*v[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Og(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=r*(o/3);break;case i.LINES:e.lines+=r*(o/2);break;case i.LINE_STRIP:e.lines+=r*(o-1);break;case i.LINE_LOOP:e.lines+=r*o;break;case i.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Bg(i,t,e){const n=new WeakMap,s=new _e;function o(a,r,l){const c=a.morphTargetInfluences,u=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(r);if(f===void 0||f.count!==h){let b=function(){T.dispose(),n.delete(r),r.removeEventListener("dispose",b)};var d=b;f!==void 0&&f.texture.dispose();const m=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,g=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],w=r.morphAttributes.normal||[],_=r.morphAttributes.color||[];let y=0;m===!0&&(y=1),v===!0&&(y=2),g===!0&&(y=3);let E=r.attributes.position.count*y,C=1;E>t.maxTextureSize&&(C=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const R=new Float32Array(E*C*4*h),T=new jd(R,E,C,h);T.type=ti,T.needsUpdate=!0;const A=y*4;for(let x=0;x<h;x++){const M=p[x],P=w[x],D=_[x],I=E*C*4*x;for(let L=0;L<M.count;L++){const O=L*A;m===!0&&(s.fromBufferAttribute(M,L),R[I+O+0]=s.x,R[I+O+1]=s.y,R[I+O+2]=s.z,R[I+O+3]=0),v===!0&&(s.fromBufferAttribute(P,L),R[I+O+4]=s.x,R[I+O+5]=s.y,R[I+O+6]=s.z,R[I+O+7]=0),g===!0&&(s.fromBufferAttribute(D,L),R[I+O+8]=s.x,R[I+O+9]=s.y,R[I+O+10]=s.z,R[I+O+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:T,size:new wt(E,C)},n.set(r,f),r.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=r.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function Gg(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}const Mu=new ln,N0=new Ec(1,1),xu=new jd,wu=new Rh,_u=new nu,k0=[],z0=[],O0=new Float32Array(16),B0=new Float32Array(9),G0=new Float32Array(4);function so(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=k0[s];if(o===void 0&&(o=new Float32Array(s),k0[s]=o),t!==0){n.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,i[a].toArray(o,r)}return o}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ir(i,t){let e=z0[t];e===void 0&&(e=new Int32Array(t),z0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Hg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function Wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function Xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function qg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;G0.set(n),i.uniformMatrix2fv(this.addr,!1,G0),Ye(e,n)}}function Yg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;B0.set(n),i.uniformMatrix3fv(this.addr,!1,B0),Ye(e,n)}}function Zg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;O0.set(n),i.uniformMatrix4fv(this.addr,!1,O0),Ye(e,n)}}function $g(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function Kg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function Jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function Qg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function t1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function e1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function n1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function i1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(N0.compareFunction=Zd,o=N0):o=Mu,e.setTexture2D(t||o,s)}function s1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wu,s)}function o1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_u,s)}function a1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xu,s)}function r1(i){switch(i){case 5126:return Hg;case 35664:return Vg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return $g;case 35667:case 35671:return jg;case 35668:case 35672:return Kg;case 35669:case 35673:return Jg;case 5125:return Qg;case 36294:return t1;case 36295:return e1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return a1}}function l1(i,t){i.uniform1fv(this.addr,t)}function c1(i,t){const e=so(t,this.size,2);i.uniform2fv(this.addr,e)}function d1(i,t){const e=so(t,this.size,3);i.uniform3fv(this.addr,e)}function u1(i,t){const e=so(t,this.size,4);i.uniform4fv(this.addr,e)}function h1(i,t){const e=so(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function f1(i,t){const e=so(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function p1(i,t){const e=so(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function m1(i,t){i.uniform1iv(this.addr,t)}function g1(i,t){i.uniform2iv(this.addr,t)}function v1(i,t){i.uniform3iv(this.addr,t)}function M1(i,t){i.uniform4iv(this.addr,t)}function x1(i,t){i.uniform1uiv(this.addr,t)}function w1(i,t){i.uniform2uiv(this.addr,t)}function _1(i,t){i.uniform3uiv(this.addr,t)}function y1(i,t){i.uniform4uiv(this.addr,t)}function b1(i,t,e){const n=this.cache,s=t.length,o=ir(e,s);qe(n,o)||(i.uniform1iv(this.addr,o),Ye(n,o));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Mu,o[a])}function S1(i,t,e){const n=this.cache,s=t.length,o=ir(e,s);qe(n,o)||(i.uniform1iv(this.addr,o),Ye(n,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wu,o[a])}function T1(i,t,e){const n=this.cache,s=t.length,o=ir(e,s);qe(n,o)||(i.uniform1iv(this.addr,o),Ye(n,o));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||_u,o[a])}function A1(i,t,e){const n=this.cache,s=t.length,o=ir(e,s);qe(n,o)||(i.uniform1iv(this.addr,o),Ye(n,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xu,o[a])}function E1(i){switch(i){case 5126:return l1;case 35664:return c1;case 35665:return d1;case 35666:return u1;case 35674:return h1;case 35675:return f1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return v1;case 35669:case 35673:return M1;case 5125:return x1;case 36294:return w1;case 36295:return _1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return A1}}class C1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=r1(e.type)}}class R1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E1(e.type)}}class P1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(t,e[r.id],n)}}}const Yr=/(\w+)(\])?(\[|\.)?/g;function H0(i,t){i.seq.push(t),i.map[t.id]=t}function D1(i,t,e){const n=i.name,s=n.length;for(Yr.lastIndex=0;;){const o=Yr.exec(n),a=Yr.lastIndex;let r=o[1];const l=o[2]==="]",c=o[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===s){H0(e,c===void 0?new C1(r,i,t):new R1(r,i,t));break}else{let h=e.map[r];h===void 0&&(h=new P1(r),H0(e,h)),e=h}}}class Ga{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),a=t.getUniformLocation(e,o.name);D1(o,a,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,a=e.length;o!==a;++o){const r=e[o],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function V0(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const I1=37297;let L1=0;function U1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const W0=new ce;function F1(i){ve._getMatrix(W0,ve.workingColorSpace,i);const t=`mat3( ${W0.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case Va:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function X0(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+o+`

`+U1(i.getShaderSource(t),r)}else return o}function N1(i,t){const e=F1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function k1(i,t){let e;switch(t){case Ld:e="Linear";break;case Ud:e="Reinhard";break;case Fd:e="Cineon";break;case mc:e="ACESFilmic";break;case kd:e="AgX";break;case zd:e="Neutral";break;case Nd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ba=new Z;function z1(){ve.getLuminanceCoefficients(ba);const i=ba.x.toFixed(4),t=ba.y.toFixed(4),e=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function B1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function G1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),a=o.name;let r=1;o.type===i.FLOAT_MAT2&&(r=2),o.type===i.FLOAT_MAT3&&(r=3),o.type===i.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:i.getAttribLocation(t,a),locationSize:r}}return e}function So(i){return i!==""}function q0(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Y0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const H1=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(i){return i.replace(H1,W1)}const V1=new Map;function W1(i,t){let e=de[t];if(e===void 0){const n=V1.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return sc(e)}const X1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Z0(i){return i.replace(X1,q1)}function q1(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function $0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Y1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Pd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function Z1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $s:case js:t="ENVMAP_TYPE_CUBE";break;case tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===js&&(t="ENVMAP_MODE_REFRACTION"),t}function j1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Id:t="ENVMAP_BLENDING_MULTIPLY";break;case lh:t="ENVMAP_BLENDING_MIX";break;case ch:t="ENVMAP_BLENDING_ADD";break}return t}function K1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function J1(i,t,e,n){const s=i.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=Y1(e),c=Z1(e),u=$1(e),h=j1(e),f=K1(e),d=O1(e),m=B1(o),v=s.createProgram();let g,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(So).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(So).join(`
`),p.length>0&&(p+=`
`)):(g=[$0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),p=[$0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?de.tonemapping_pars_fragment:"",e.toneMapping!==Hi?k1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,N1("linearToOutputTexel",e.outputColorSpace),z1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),a=sc(a),a=q0(a,e),a=Y0(a,e),r=sc(r),r=q0(r,e),r=Y0(r,e),a=Z0(a),r=Z0(r),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=w+g+a,y=w+p+r,E=V0(s,s.VERTEX_SHADER,_),C=V0(s,s.FRAGMENT_SHADER,y);s.attachShader(v,E),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(x){if(i.debug.checkShaderErrors){const M=s.getProgramInfoLog(v)||"",P=s.getShaderInfoLog(E)||"",D=s.getShaderInfoLog(C)||"",I=M.trim(),L=P.trim(),O=D.trim();let F=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,C);else{const J=X0(s,E,"vertex"),N=X0(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+I+`
`+J+`
`+N)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||O==="")&&(q=!1);q&&(x.diagnostics={runnable:F,programLog:I,vertexShader:{log:L,prefix:g},fragmentShader:{log:O,prefix:p}})}s.deleteShader(E),s.deleteShader(C),T=new Ga(s,v),A=G1(s,v)}let T;this.getUniforms=function(){return T===void 0&&R(this),T};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,I1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=C,this}let Q1=0;class t2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new e2(t),e.set(t,n)),n}}class e2{constructor(t){this.id=Q1++,this.code=t,this.usedTimes=0}}function n2(i,t,e,n,s,o,a){const r=new Sc,l=new t2,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(A){return c.add(A),A===0?"uv":`uv${A}`}function g(A,b,x,M,P){const D=M.fog,I=P.geometry,L=A.isMeshStandardMaterial?M.environment:null,O=(A.isMeshStandardMaterial?e:t).get(A.envMap||L),F=O&&O.mapping===tr?O.image.height:null,q=m[A.type];A.precision!==null&&(d=s.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));const J=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,N=J!==void 0?J.length:0;let X=0;I.morphAttributes.position!==void 0&&(X=1),I.morphAttributes.normal!==void 0&&(X=2),I.morphAttributes.color!==void 0&&(X=3);let tt,nt,pt,j;if(q){const we=Kn[q];tt=we.vertexShader,nt=we.fragmentShader}else tt=A.vertexShader,nt=A.fragmentShader,l.update(A),pt=l.getVertexShaderID(A),j=l.getFragmentShaderID(A);const k=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),H=P.isInstancedMesh===!0,G=P.isBatchedMesh===!0,B=!!A.map,et=!!A.matcap,z=!!O,K=!!A.aoMap,it=!!A.lightMap,st=!!A.bumpMap,lt=!!A.normalMap,ct=!!A.displacementMap,ft=!!A.emissiveMap,mt=!!A.metalnessMap,yt=!!A.roughnessMap,bt=A.anisotropy>0,V=A.clearcoat>0,S=A.dispersion>0,Y=A.iridescence>0,ot=A.sheen>0,rt=A.transmission>0,ut=bt&&!!A.anisotropyMap,Rt=V&&!!A.clearcoatMap,Et=V&&!!A.clearcoatNormalMap,Gt=V&&!!A.clearcoatRoughnessMap,qt=Y&&!!A.iridescenceMap,Pt=Y&&!!A.iridescenceThicknessMap,kt=ot&&!!A.sheenColorMap,ee=ot&&!!A.sheenRoughnessMap,Ht=!!A.specularMap,Nt=!!A.specularColorMap,se=!!A.specularIntensityMap,at=rt&&!!A.transmissionMap,Dt=rt&&!!A.thicknessMap,Ft=!!A.gradientMap,Wt=!!A.alphaMap,It=A.alphaTest>0,At=!!A.alphaHash,$t=!!A.extensions;let le=Hi;A.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(le=i.toneMapping);const Ee={shaderID:q,shaderType:A.type,shaderName:A.name,vertexShader:tt,fragmentShader:nt,defines:A.defines,customVertexShaderID:pt,customFragmentShaderID:j,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:G,batchingColor:G&&P._colorsTexture!==null,instancing:H,instancingColor:H&&P.instanceColor!==null,instancingMorph:H&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ks,alphaToCoverage:!!A.alphaToCoverage,map:B,matcap:et,envMap:z,envMapMode:z&&O.mapping,envMapCubeUVHeight:F,aoMap:K,lightMap:it,bumpMap:st,normalMap:lt,displacementMap:f&&ct,emissiveMap:ft,normalMapObjectSpace:lt&&A.normalMapType===fh,normalMapTangentSpace:lt&&A.normalMapType===Yd,metalnessMap:mt,roughnessMap:yt,anisotropy:bt,anisotropyMap:ut,clearcoat:V,clearcoatMap:Rt,clearcoatNormalMap:Et,clearcoatRoughnessMap:Gt,dispersion:S,iridescence:Y,iridescenceMap:qt,iridescenceThicknessMap:Pt,sheen:ot,sheenColorMap:kt,sheenRoughnessMap:ee,specularMap:Ht,specularColorMap:Nt,specularIntensityMap:se,transmission:rt,transmissionMap:at,thicknessMap:Dt,gradientMap:Ft,opaque:A.transparent===!1&&A.blending===Vs&&A.alphaToCoverage===!1,alphaMap:Wt,alphaTest:It,alphaHash:At,combine:A.combine,mapUv:B&&v(A.map.channel),aoMapUv:K&&v(A.aoMap.channel),lightMapUv:it&&v(A.lightMap.channel),bumpMapUv:st&&v(A.bumpMap.channel),normalMapUv:lt&&v(A.normalMap.channel),displacementMapUv:ct&&v(A.displacementMap.channel),emissiveMapUv:ft&&v(A.emissiveMap.channel),metalnessMapUv:mt&&v(A.metalnessMap.channel),roughnessMapUv:yt&&v(A.roughnessMap.channel),anisotropyMapUv:ut&&v(A.anisotropyMap.channel),clearcoatMapUv:Rt&&v(A.clearcoatMap.channel),clearcoatNormalMapUv:Et&&v(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&v(A.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&v(A.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(A.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&v(A.sheenColorMap.channel),sheenRoughnessMapUv:ee&&v(A.sheenRoughnessMap.channel),specularMapUv:Ht&&v(A.specularMap.channel),specularColorMapUv:Nt&&v(A.specularColorMap.channel),specularIntensityMapUv:se&&v(A.specularIntensityMap.channel),transmissionMapUv:at&&v(A.transmissionMap.channel),thicknessMapUv:Dt&&v(A.thicknessMap.channel),alphaMapUv:Wt&&v(A.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(lt||bt),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(B||Wt),fog:!!D,useFog:A.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:$,skinning:P.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:X,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:B&&A.map.isVideoTexture===!0&&ve.getTransfer(A.map.colorSpace)===ye,decodeVideoTextureEmissive:ft&&A.emissiveMap.isVideoTexture===!0&&ve.getTransfer(A.emissiveMap.colorSpace)===ye,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Fe,flipSided:A.side===rn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:$t&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&A.extensions.multiDraw===!0||G)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function p(A){const b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(const x in A.defines)b.push(x),b.push(A.defines[x]);return A.isRawShaderMaterial===!1&&(w(b,A),_(b,A),b.push(i.outputColorSpace)),b.push(A.customProgramCacheKey),b.join()}function w(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapCubeUVHeight),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.morphAttributeCount),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbes),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function _(A,b){r.disableAll(),b.supportsVertexTextures&&r.enable(0),b.instancing&&r.enable(1),b.instancingColor&&r.enable(2),b.instancingMorph&&r.enable(3),b.matcap&&r.enable(4),b.envMap&&r.enable(5),b.normalMapObjectSpace&&r.enable(6),b.normalMapTangentSpace&&r.enable(7),b.clearcoat&&r.enable(8),b.iridescence&&r.enable(9),b.alphaTest&&r.enable(10),b.vertexColors&&r.enable(11),b.vertexAlphas&&r.enable(12),b.vertexUv1s&&r.enable(13),b.vertexUv2s&&r.enable(14),b.vertexUv3s&&r.enable(15),b.vertexTangents&&r.enable(16),b.anisotropy&&r.enable(17),b.alphaHash&&r.enable(18),b.batching&&r.enable(19),b.dispersion&&r.enable(20),b.batchingColor&&r.enable(21),b.gradientMap&&r.enable(22),A.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),A.push(r.mask)}function y(A){const b=m[A.type];let x;if(b){const M=Kn[b];x=Xi.clone(M.uniforms)}else x=A.uniforms;return x}function E(A,b){let x;for(let M=0,P=u.length;M<P;M++){const D=u[M];if(D.cacheKey===b){x=D,++x.usedTimes;break}}return x===void 0&&(x=new J1(i,b,A,o),u.push(x)),x}function C(A){if(--A.usedTimes===0){const b=u.indexOf(A);u[b]=u[u.length-1],u.pop(),A.destroy()}}function R(A){l.remove(A)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:C,releaseShaderCache:R,programs:u,dispose:T}}function i2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let r=i.get(a);return r===void 0&&(r={},i.set(a,r)),r}function n(a){i.delete(a)}function s(a,r,l){i.get(a)[r]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function s2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function j0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function K0(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function a(h,f,d,m,v,g){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),t++,p}function r(h,f,d,m,v,g){const p=a(h,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,f,d,m,v,g){const p=a(h,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||s2),n.length>1&&n.sort(f||j0),s.length>1&&s.sort(f||j0)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:r,unshift:l,finish:u,sort:c}}function o2(){let i=new WeakMap;function t(n,s){const o=i.get(n);let a;return o===void 0?(a=new K0,i.set(n,[a])):s>=o.length?(a=new K0,o.push(a)):a=o[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function a2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new Tt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function r2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let l2=0;function c2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function d2(i){const t=new a2,e=r2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);const s=new Z,o=new _t,a=new _t;function r(c){let u=0,h=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,w=0,_=0,y=0,E=0,C=0,R=0;c.sort(c2);for(let A=0,b=c.length;A<b;A++){const x=c[A],M=x.color,P=x.intensity,D=x.distance,I=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)u+=M.r*P,h+=M.g*P,f+=M.b*P;else if(x.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(x.sh.coefficients[L],P);R++}else if(x.isDirectionalLight){const L=t.get(x);if(L.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){const O=x.shadow,F=e.get(x);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=I,n.directionalShadowMatrix[d]=x.shadow.matrix,w++}n.directional[d]=L,d++}else if(x.isSpotLight){const L=t.get(x);L.position.setFromMatrixPosition(x.matrixWorld),L.color.copy(M).multiplyScalar(P),L.distance=D,L.coneCos=Math.cos(x.angle),L.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),L.decay=x.decay,n.spot[v]=L;const O=x.shadow;if(x.map&&(n.spotLightMap[E]=x.map,E++,O.updateMatrices(x),x.castShadow&&C++),n.spotLightMatrix[v]=O.matrix,x.castShadow){const F=e.get(x);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=I,y++}v++}else if(x.isRectAreaLight){const L=t.get(x);L.color.copy(M).multiplyScalar(P),L.halfWidth.set(x.width*.5,0,0),L.halfHeight.set(0,x.height*.5,0),n.rectArea[g]=L,g++}else if(x.isPointLight){const L=t.get(x);if(L.color.copy(x.color).multiplyScalar(x.intensity),L.distance=x.distance,L.decay=x.decay,x.castShadow){const O=x.shadow,F=e.get(x);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,F.shadowCameraNear=O.camera.near,F.shadowCameraFar=O.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=I,n.pointShadowMatrix[m]=x.shadow.matrix,_++}n.point[m]=L,m++}else if(x.isHemisphereLight){const L=t.get(x);L.skyColor.copy(x.color).multiplyScalar(P),L.groundColor.copy(x.groundColor).multiplyScalar(P),n.hemi[p]=L,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const T=n.hash;(T.directionalLength!==d||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==w||T.numPointShadows!==_||T.numSpotShadows!==y||T.numSpotMaps!==E||T.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,T.directionalLength=d,T.pointLength=m,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=w,T.numPointShadows=_,T.numSpotShadows=y,T.numSpotMaps=E,T.numLightProbes=R,n.version=l2++)}function l(c,u){let h=0,f=0,d=0,m=0,v=0;const g=u.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const _=c[p];if(_.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(_.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(_.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),a.identity(),o.copy(_.matrixWorld),o.premultiply(g),a.extractRotation(o),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:r,setupView:l,state:n}}function J0(i){const t=new d2(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function a(u){n.push(u)}function r(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function u2(i){let t=new WeakMap;function e(s,o=0){const a=t.get(s);let r;return a===void 0?(r=new J0(i),t.set(s,[r])):o>=a.length?(r=new J0(i),a.push(r)):r=a[o],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const h2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function p2(i,t,e){let n=new Ac;const s=new wt,o=new wt,a=new _e,r=new Nf({depthPacking:hh}),l=new kf,c={},u=e.maxTextureSize,h={[Ai]:rn,[rn]:Ai,[Fe]:Fe},f=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:h2,fragmentShader:f2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Me;m.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Jt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pd;let p=this.type;this.render=function(C,R,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const A=i.getRenderTarget(),b=i.getActiveCubeFace(),x=i.getActiveMipmapLevel(),M=i.state;M.setBlending(yi),M.buffers.depth.getReversed()===!0?M.buffers.color.setClear(0,0,0,0):M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);const P=p!==mi&&this.type===mi,D=p===mi&&this.type!==mi;for(let I=0,L=C.length;I<L;I++){const O=C[I],F=O.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const q=F.getFrameExtents();if(s.multiply(q),o.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/q.x),s.x=o.x*q.x,F.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/q.y),s.y=o.y*q.y,F.mapSize.y=o.y)),F.map===null||P===!0||D===!0){const N=this.type!==mi?{minFilter:Mn,magFilter:Mn}:{};F.map!==null&&F.map.dispose(),F.map=new Pn(s.x,s.y,N),F.map.texture.name=O.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const J=F.getViewportCount();for(let N=0;N<J;N++){const X=F.getViewport(N);a.set(o.x*X.x,o.y*X.y,o.x*X.z,o.y*X.w),M.viewport(a),F.updateMatrices(O,N),n=F.getFrustum(),y(R,T,F.camera,O,this.type)}F.isPointLightShadow!==!0&&this.type===mi&&w(F,T),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(A,b,x)};function w(C,R){const T=t.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Pn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,T,f,v,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,T,d,v,null)}function _(C,R,T,A){let b=null;const x=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(x!==void 0)b=x;else if(b=T.isPointLight===!0?l:r,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const M=b.uuid,P=R.uuid;let D=c[M];D===void 0&&(D={},c[M]=D);let I=D[P];I===void 0&&(I=b.clone(),D[P]=I,R.addEventListener("dispose",E)),b=I}if(b.visible=R.visible,b.wireframe=R.wireframe,A===mi?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:h[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const M=i.properties.get(b);M.light=T}return b}function y(C,R,T,A,b){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===mi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);const P=t.update(C),D=C.material;if(Array.isArray(D)){const I=P.groups;for(let L=0,O=I.length;L<O;L++){const F=I[L],q=D[F.materialIndex];if(q&&q.visible){const J=_(C,q,A,b);C.onBeforeShadow(i,C,R,T,P,J,F),i.renderBufferDirect(T,null,P,J,C,F),C.onAfterShadow(i,C,R,T,P,J,F)}}}else if(D.visible){const I=_(C,D,A,b);C.onBeforeShadow(i,C,R,T,P,I,null),i.renderBufferDirect(T,null,P,I,C,null),C.onAfterShadow(i,C,R,T,P,I,null)}}const M=C.children;for(let P=0,D=M.length;P<D;P++)y(M[P],R,T,A,b)}function E(C){C.target.removeEventListener("dispose",E);for(const T in c){const A=c[T],b=C.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}const m2={[hl]:fl,[pl]:vl,[ml]:Ml,[Zs]:gl,[fl]:hl,[vl]:pl,[Ml]:ml,[gl]:Zs};function g2(i,t){function e(){let at=!1;const Dt=new _e;let Ft=null;const Wt=new _e(0,0,0,0);return{setMask:function(It){Ft!==It&&!at&&(i.colorMask(It,It,It,It),Ft=It)},setLocked:function(It){at=It},setClear:function(It,At,$t,le,Ee){Ee===!0&&(It*=le,At*=le,$t*=le),Dt.set(It,At,$t,le),Wt.equals(Dt)===!1&&(i.clearColor(It,At,$t,le),Wt.copy(Dt))},reset:function(){at=!1,Ft=null,Wt.set(-1,0,0,0)}}}function n(){let at=!1,Dt=!1,Ft=null,Wt=null,It=null;return{setReversed:function(At){if(Dt!==At){const $t=t.get("EXT_clip_control");At?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),Dt=At;const le=It;It=null,this.setClear(le)}},getReversed:function(){return Dt},setTest:function(At){At?k(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(At){Ft!==At&&!at&&(i.depthMask(At),Ft=At)},setFunc:function(At){if(Dt&&(At=m2[At]),Wt!==At){switch(At){case hl:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case gl:i.depthFunc(i.GEQUAL);break;case vl:i.depthFunc(i.GREATER);break;case Ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Wt=At}},setLocked:function(At){at=At},setClear:function(At){It!==At&&(Dt&&(At=1-At),i.clearDepth(At),It=At)},reset:function(){at=!1,Ft=null,Wt=null,It=null,Dt=!1}}}function s(){let at=!1,Dt=null,Ft=null,Wt=null,It=null,At=null,$t=null,le=null,Ee=null;return{setTest:function(we){at||(we?k(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(we){Dt!==we&&!at&&(i.stencilMask(we),Dt=we)},setFunc:function(we,li,Zn){(Ft!==we||Wt!==li||It!==Zn)&&(i.stencilFunc(we,li,Zn),Ft=we,Wt=li,It=Zn)},setOp:function(we,li,Zn){(At!==we||$t!==li||le!==Zn)&&(i.stencilOp(we,li,Zn),At=we,$t=li,le=Zn)},setLocked:function(we){at=we},setClear:function(we){Ee!==we&&(i.clearStencil(we),Ee=we)},reset:function(){at=!1,Dt=null,Ft=null,Wt=null,It=null,At=null,$t=null,le=null,Ee=null}}}const o=new e,a=new n,r=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,w=null,_=null,y=null,E=null,C=null,R=new Tt(0,0,0),T=0,A=!1,b=null,x=null,M=null,P=null,D=null;const I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,O=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=O>=2);let q=null,J={};const N=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),tt=new _e().fromArray(N),nt=new _e().fromArray(X);function pt(at,Dt,Ft,Wt){const It=new Uint8Array(4),At=i.createTexture();i.bindTexture(at,At),i.texParameteri(at,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(at,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<Ft;$t++)at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?i.texImage3D(Dt,0,i.RGBA,1,1,Wt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(Dt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return At}const j={};j[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),k(i.DEPTH_TEST),a.setFunc(Zs),st(!1),lt(Hc),k(i.CULL_FACE),K(yi);function k(at){u[at]!==!0&&(i.enable(at),u[at]=!0)}function $(at){u[at]!==!1&&(i.disable(at),u[at]=!1)}function H(at,Dt){return h[at]!==Dt?(i.bindFramebuffer(at,Dt),h[at]=Dt,at===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Dt),at===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Dt),!0):!1}function G(at,Dt){let Ft=d,Wt=!1;if(at){Ft=f.get(Dt),Ft===void 0&&(Ft=[],f.set(Dt,Ft));const It=at.textures;if(Ft.length!==It.length||Ft[0]!==i.COLOR_ATTACHMENT0){for(let At=0,$t=It.length;At<$t;At++)Ft[At]=i.COLOR_ATTACHMENT0+At;Ft.length=It.length,Wt=!0}}else Ft[0]!==i.BACK&&(Ft[0]=i.BACK,Wt=!0);Wt&&i.drawBuffers(Ft)}function B(at){return m!==at?(i.useProgram(at),m=at,!0):!1}const et={[ls]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};et[Yu]=i.MIN,et[Zu]=i.MAX;const z={[$u]:i.ZERO,[ju]:i.ONE,[Ku]:i.SRC_COLOR,[dl]:i.SRC_ALPHA,[ih]:i.SRC_ALPHA_SATURATE,[eh]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[ul]:i.ONE_MINUS_SRC_ALPHA,[nh]:i.ONE_MINUS_DST_COLOR,[th]:i.ONE_MINUS_DST_ALPHA,[sh]:i.CONSTANT_COLOR,[oh]:i.ONE_MINUS_CONSTANT_COLOR,[ah]:i.CONSTANT_ALPHA,[rh]:i.ONE_MINUS_CONSTANT_ALPHA};function K(at,Dt,Ft,Wt,It,At,$t,le,Ee,we){if(at===yi){v===!0&&($(i.BLEND),v=!1);return}if(v===!1&&(k(i.BLEND),v=!0),at!==Wu){if(at!==g||we!==A){if((p!==ls||y!==ls)&&(i.blendEquation(i.FUNC_ADD),p=ls,y=ls),we)switch(at){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",at);break}else switch(at){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",at);break}w=null,_=null,E=null,C=null,R.set(0,0,0),T=0,g=at,A=we}return}It=It||Dt,At=At||Ft,$t=$t||Wt,(Dt!==p||It!==y)&&(i.blendEquationSeparate(et[Dt],et[It]),p=Dt,y=It),(Ft!==w||Wt!==_||At!==E||$t!==C)&&(i.blendFuncSeparate(z[Ft],z[Wt],z[At],z[$t]),w=Ft,_=Wt,E=At,C=$t),(le.equals(R)===!1||Ee!==T)&&(i.blendColor(le.r,le.g,le.b,Ee),R.copy(le),T=Ee),g=at,A=!1}function it(at,Dt){at.side===Fe?$(i.CULL_FACE):k(i.CULL_FACE);let Ft=at.side===rn;Dt&&(Ft=!Ft),st(Ft),at.blending===Vs&&at.transparent===!1?K(yi):K(at.blending,at.blendEquation,at.blendSrc,at.blendDst,at.blendEquationAlpha,at.blendSrcAlpha,at.blendDstAlpha,at.blendColor,at.blendAlpha,at.premultipliedAlpha),a.setFunc(at.depthFunc),a.setTest(at.depthTest),a.setMask(at.depthWrite),o.setMask(at.colorWrite);const Wt=at.stencilWrite;r.setTest(Wt),Wt&&(r.setMask(at.stencilWriteMask),r.setFunc(at.stencilFunc,at.stencilRef,at.stencilFuncMask),r.setOp(at.stencilFail,at.stencilZFail,at.stencilZPass)),ft(at.polygonOffset,at.polygonOffsetFactor,at.polygonOffsetUnits),at.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(at){b!==at&&(at?i.frontFace(i.CW):i.frontFace(i.CCW),b=at)}function lt(at){at!==Hu?(k(i.CULL_FACE),at!==x&&(at===Hc?i.cullFace(i.BACK):at===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),x=at}function ct(at){at!==M&&(L&&i.lineWidth(at),M=at)}function ft(at,Dt,Ft){at?(k(i.POLYGON_OFFSET_FILL),(P!==Dt||D!==Ft)&&(i.polygonOffset(Dt,Ft),P=Dt,D=Ft)):$(i.POLYGON_OFFSET_FILL)}function mt(at){at?k(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function yt(at){at===void 0&&(at=i.TEXTURE0+I-1),q!==at&&(i.activeTexture(at),q=at)}function bt(at,Dt,Ft){Ft===void 0&&(q===null?Ft=i.TEXTURE0+I-1:Ft=q);let Wt=J[Ft];Wt===void 0&&(Wt={type:void 0,texture:void 0},J[Ft]=Wt),(Wt.type!==at||Wt.texture!==Dt)&&(q!==Ft&&(i.activeTexture(Ft),q=Ft),i.bindTexture(at,Dt||j[at]),Wt.type=at,Wt.texture=Dt)}function V(){const at=J[q];at!==void 0&&at.type!==void 0&&(i.bindTexture(at.type,null),at.type=void 0,at.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function ot(){try{i.texSubImage2D(...arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function rt(){try{i.texSubImage3D(...arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function ut(){try{i.compressedTexSubImage2D(...arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function Et(){try{i.texStorage2D(...arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function Gt(){try{i.texStorage3D(...arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function qt(){try{i.texImage2D(...arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function Pt(){try{i.texImage3D(...arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function kt(at){tt.equals(at)===!1&&(i.scissor(at.x,at.y,at.z,at.w),tt.copy(at))}function ee(at){nt.equals(at)===!1&&(i.viewport(at.x,at.y,at.z,at.w),nt.copy(at))}function Ht(at,Dt){let Ft=c.get(Dt);Ft===void 0&&(Ft=new WeakMap,c.set(Dt,Ft));let Wt=Ft.get(at);Wt===void 0&&(Wt=i.getUniformBlockIndex(Dt,at.name),Ft.set(at,Wt))}function Nt(at,Dt){const Wt=c.get(Dt).get(at);l.get(Dt)!==Wt&&(i.uniformBlockBinding(Dt,Wt,at.__bindingPointIndex),l.set(Dt,Wt))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},q=null,J={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,w=null,_=null,y=null,E=null,C=null,R=new Tt(0,0,0),T=0,A=!1,b=null,x=null,M=null,P=null,D=null,tt.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:k,disable:$,bindFramebuffer:H,drawBuffers:G,useProgram:B,setBlending:K,setMaterial:it,setFlipSided:st,setCullFace:lt,setLineWidth:ct,setPolygonOffset:ft,setScissorTest:mt,activeTexture:yt,bindTexture:bt,unbindTexture:V,compressedTexImage2D:S,compressedTexImage3D:Y,texImage2D:qt,texImage3D:Pt,updateUBOMapping:Ht,uniformBlockBinding:Nt,texStorage2D:Et,texStorage3D:Gt,texSubImage2D:ot,texSubImage3D:rt,compressedTexSubImage2D:ut,compressedTexSubImage3D:Rt,scissor:kt,viewport:ee,reset:se}}function v2(i,t,e,n,s,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(V,S){return d?new OffscreenCanvas(V,S):Xa("canvas")}function v(V,S,Y){let ot=1;const rt=bt(V);if((rt.width>Y||rt.height>Y)&&(ot=Y/Math.max(rt.width,rt.height)),ot<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){const ut=Math.floor(ot*rt.width),Rt=Math.floor(ot*rt.height);h===void 0&&(h=m(ut,Rt));const Et=S?m(ut,Rt):h;return Et.width=ut,Et.height=Rt,Et.getContext("2d").drawImage(V,0,0,ut,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+ut+"x"+Rt+")."),Et}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),V;return V}function g(V){return V.generateMipmaps}function p(V){i.generateMipmap(V)}function w(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(V,S,Y,ot,rt=!1){if(V!==null){if(i[V]!==void 0)return i[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let ut=S;if(S===i.RED&&(Y===i.FLOAT&&(ut=i.R32F),Y===i.HALF_FLOAT&&(ut=i.R16F),Y===i.UNSIGNED_BYTE&&(ut=i.R8)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ut=i.R8UI),Y===i.UNSIGNED_SHORT&&(ut=i.R16UI),Y===i.UNSIGNED_INT&&(ut=i.R32UI),Y===i.BYTE&&(ut=i.R8I),Y===i.SHORT&&(ut=i.R16I),Y===i.INT&&(ut=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(ut=i.RG32F),Y===i.HALF_FLOAT&&(ut=i.RG16F),Y===i.UNSIGNED_BYTE&&(ut=i.RG8)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ut=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ut=i.RG16UI),Y===i.UNSIGNED_INT&&(ut=i.RG32UI),Y===i.BYTE&&(ut=i.RG8I),Y===i.SHORT&&(ut=i.RG16I),Y===i.INT&&(ut=i.RG32I)),S===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),Y===i.UNSIGNED_INT&&(ut=i.RGB32UI),Y===i.BYTE&&(ut=i.RGB8I),Y===i.SHORT&&(ut=i.RGB16I),Y===i.INT&&(ut=i.RGB32I)),S===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ut=i.RGBA32UI),Y===i.BYTE&&(ut=i.RGBA8I),Y===i.SHORT&&(ut=i.RGBA16I),Y===i.INT&&(ut=i.RGBA32I)),S===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),S===i.RGBA){const Rt=rt?Va:ve.getTransfer(ot);Y===i.FLOAT&&(ut=i.RGBA32F),Y===i.HALF_FLOAT&&(ut=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ut=Rt===ye?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function y(V,S){let Y;return V?S===null||S===Wi||S===Lo?Y=i.DEPTH24_STENCIL8:S===ti?Y=i.DEPTH32F_STENCIL8:S===Io&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wi||S===Lo?Y=i.DEPTH_COMPONENT24:S===ti?Y=i.DEPTH_COMPONENT32F:S===Io&&(Y=i.DEPTH_COMPONENT16),Y}function E(V,S){return g(V)===!0||V.isFramebufferTexture&&V.minFilter!==Mn&&V.minFilter!==bn?Math.log2(Math.max(S.width,S.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?S.mipmaps.length:1}function C(V){const S=V.target;S.removeEventListener("dispose",C),T(S),S.isVideoTexture&&u.delete(S)}function R(V){const S=V.target;S.removeEventListener("dispose",R),b(S)}function T(V){const S=n.get(V);if(S.__webglInit===void 0)return;const Y=V.source,ot=f.get(Y);if(ot){const rt=ot[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&A(V),Object.keys(ot).length===0&&f.delete(Y)}n.remove(V)}function A(V){const S=n.get(V);i.deleteTexture(S.__webglTexture);const Y=V.source,ot=f.get(Y);delete ot[S.__cacheKey],a.memory.textures--}function b(V){const S=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(S.__webglFramebuffer[ot]))for(let rt=0;rt<S.__webglFramebuffer[ot].length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[ot][rt]);else i.deleteFramebuffer(S.__webglFramebuffer[ot]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ot])}else{if(Array.isArray(S.__webglFramebuffer))for(let ot=0;ot<S.__webglFramebuffer.length;ot++)i.deleteFramebuffer(S.__webglFramebuffer[ot]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ot=0;ot<S.__webglColorRenderbuffer.length;ot++)S.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ot]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const Y=V.textures;for(let ot=0,rt=Y.length;ot<rt;ot++){const ut=n.get(Y[ot]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(Y[ot])}n.remove(V)}let x=0;function M(){x=0}function P(){const V=x;return V>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+s.maxTextures),x+=1,V}function D(V){const S=[];return S.push(V.wrapS),S.push(V.wrapT),S.push(V.wrapR||0),S.push(V.magFilter),S.push(V.minFilter),S.push(V.anisotropy),S.push(V.internalFormat),S.push(V.format),S.push(V.type),S.push(V.generateMipmaps),S.push(V.premultiplyAlpha),S.push(V.flipY),S.push(V.unpackAlignment),S.push(V.colorSpace),S.join()}function I(V,S){const Y=n.get(V);if(V.isVideoTexture&&mt(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&Y.__version!==V.version){const ot=V.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(Y,V,S);return}}else V.isExternalTexture&&(Y.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function L(V,S){const Y=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&Y.__version!==V.version){j(Y,V,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function O(V,S){const Y=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&Y.__version!==V.version){j(Y,V,S);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function F(V,S){const Y=n.get(V);if(V.version>0&&Y.__version!==V.version){k(Y,V,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}const q={[Do]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[_l]:i.MIRRORED_REPEAT},J={[Mn]:i.NEAREST,[dh]:i.NEAREST_MIPMAP_NEAREST,[qo]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[lr]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},N={[ph]:i.NEVER,[wh]:i.ALWAYS,[mh]:i.LESS,[Zd]:i.LEQUAL,[gh]:i.EQUAL,[xh]:i.GEQUAL,[vh]:i.GREATER,[Mh]:i.NOTEQUAL};function X(V,S){if(S.type===ti&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===bn||S.magFilter===lr||S.magFilter===qo||S.magFilter===xi||S.minFilter===bn||S.minFilter===lr||S.minFilter===qo||S.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,q[S.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,q[S.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,q[S.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,J[S.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,J[S.minFilter]),S.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,N[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Mn||S.minFilter!==qo&&S.minFilter!==xi||S.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(V,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function tt(V,S){let Y=!1;V.__webglInit===void 0&&(V.__webglInit=!0,S.addEventListener("dispose",C));const ot=S.source;let rt=f.get(ot);rt===void 0&&(rt={},f.set(ot,rt));const ut=D(S);if(ut!==V.__cacheKey){rt[ut]===void 0&&(rt[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),rt[ut].usedTimes++;const Rt=rt[V.__cacheKey];Rt!==void 0&&(rt[V.__cacheKey].usedTimes--,Rt.usedTimes===0&&A(S)),V.__cacheKey=ut,V.__webglTexture=rt[ut].texture}return Y}function nt(V,S,Y){return Math.floor(Math.floor(V/Y)/S)}function pt(V,S,Y,ot){const ut=V.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Y,ot,S.data);else{ut.sort((Pt,kt)=>Pt.start-kt.start);let Rt=0;for(let Pt=1;Pt<ut.length;Pt++){const kt=ut[Rt],ee=ut[Pt],Ht=kt.start+kt.count,Nt=nt(ee.start,S.width,4),se=nt(kt.start,S.width,4);ee.start<=Ht+1&&Nt===se&&nt(ee.start+ee.count-1,S.width,4)===Nt?kt.count=Math.max(kt.count,ee.start+ee.count-kt.start):(++Rt,ut[Rt]=ee)}ut.length=Rt+1;const Et=i.getParameter(i.UNPACK_ROW_LENGTH),Gt=i.getParameter(i.UNPACK_SKIP_PIXELS),qt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Pt=0,kt=ut.length;Pt<kt;Pt++){const ee=ut[Pt],Ht=Math.floor(ee.start/4),Nt=Math.ceil(ee.count/4),se=Ht%S.width,at=Math.floor(Ht/S.width),Dt=Nt,Ft=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,se),i.pixelStorei(i.UNPACK_SKIP_ROWS,at),e.texSubImage2D(i.TEXTURE_2D,0,se,at,Dt,Ft,Y,ot,S.data)}V.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Et),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Gt),i.pixelStorei(i.UNPACK_SKIP_ROWS,qt)}}function j(V,S,Y){let ot=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ot=i.TEXTURE_3D);const rt=tt(V,S),ut=S.source;e.bindTexture(ot,V.__webglTexture,i.TEXTURE0+Y);const Rt=n.get(ut);if(ut.version!==Rt.__version||rt===!0){e.activeTexture(i.TEXTURE0+Y);const Et=ve.getPrimaries(ve.workingColorSpace),Gt=S.colorSpace===Rn?null:ve.getPrimaries(S.colorSpace),qt=S.colorSpace===Rn||Et===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let Pt=v(S.image,!1,s.maxTextureSize);Pt=yt(S,Pt);const kt=o.convert(S.format,S.colorSpace),ee=o.convert(S.type);let Ht=_(S.internalFormat,kt,ee,S.colorSpace,S.isVideoTexture);X(ot,S);let Nt;const se=S.mipmaps,at=S.isVideoTexture!==!0,Dt=Rt.__version===void 0||rt===!0,Ft=ut.dataReady,Wt=E(S,Pt);if(S.isDepthTexture)Ht=y(S.format===Fo,S.type),Dt&&(at?e.texStorage2D(i.TEXTURE_2D,1,Ht,Pt.width,Pt.height):e.texImage2D(i.TEXTURE_2D,0,Ht,Pt.width,Pt.height,0,kt,ee,null));else if(S.isDataTexture)if(se.length>0){at&&Dt&&e.texStorage2D(i.TEXTURE_2D,Wt,Ht,se[0].width,se[0].height);for(let It=0,At=se.length;It<At;It++)Nt=se[It],at?Ft&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,Nt.width,Nt.height,kt,ee,Nt.data):e.texImage2D(i.TEXTURE_2D,It,Ht,Nt.width,Nt.height,0,kt,ee,Nt.data);S.generateMipmaps=!1}else at?(Dt&&e.texStorage2D(i.TEXTURE_2D,Wt,Ht,Pt.width,Pt.height),Ft&&pt(S,Pt,kt,ee)):e.texImage2D(i.TEXTURE_2D,0,Ht,Pt.width,Pt.height,0,kt,ee,Pt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){at&&Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,Ht,se[0].width,se[0].height,Pt.depth);for(let It=0,At=se.length;It<At;It++)if(Nt=se[It],S.format!==zn)if(kt!==null)if(at){if(Ft)if(S.layerUpdates.size>0){const $t=R0(Nt.width,Nt.height,S.format,S.type);for(const le of S.layerUpdates){const Ee=Nt.data.subarray(le*$t/Nt.data.BYTES_PER_ELEMENT,(le+1)*$t/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,le,Nt.width,Nt.height,1,kt,Ee)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,0,Nt.width,Nt.height,Pt.depth,kt,Nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,It,Ht,Nt.width,Nt.height,Pt.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,0,Nt.width,Nt.height,Pt.depth,kt,ee,Nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,It,Ht,Nt.width,Nt.height,Pt.depth,0,kt,ee,Nt.data)}else{at&&Dt&&e.texStorage2D(i.TEXTURE_2D,Wt,Ht,se[0].width,se[0].height);for(let It=0,At=se.length;It<At;It++)Nt=se[It],S.format!==zn?kt!==null?at?Ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,It,0,0,Nt.width,Nt.height,kt,Nt.data):e.compressedTexImage2D(i.TEXTURE_2D,It,Ht,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Ft&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,Nt.width,Nt.height,kt,ee,Nt.data):e.texImage2D(i.TEXTURE_2D,It,Ht,Nt.width,Nt.height,0,kt,ee,Nt.data)}else if(S.isDataArrayTexture)if(at){if(Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,Ht,Pt.width,Pt.height,Pt.depth),Ft)if(S.layerUpdates.size>0){const It=R0(Pt.width,Pt.height,S.format,S.type);for(const At of S.layerUpdates){const $t=Pt.data.subarray(At*It/Pt.data.BYTES_PER_ELEMENT,(At+1)*It/Pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,At,Pt.width,Pt.height,1,kt,ee,$t)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Pt.width,Pt.height,Pt.depth,kt,ee,Pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,Pt.width,Pt.height,Pt.depth,0,kt,ee,Pt.data);else if(S.isData3DTexture)at?(Dt&&e.texStorage3D(i.TEXTURE_3D,Wt,Ht,Pt.width,Pt.height,Pt.depth),Ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Pt.width,Pt.height,Pt.depth,kt,ee,Pt.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,Pt.width,Pt.height,Pt.depth,0,kt,ee,Pt.data);else if(S.isFramebufferTexture){if(Dt)if(at)e.texStorage2D(i.TEXTURE_2D,Wt,Ht,Pt.width,Pt.height);else{let It=Pt.width,At=Pt.height;for(let $t=0;$t<Wt;$t++)e.texImage2D(i.TEXTURE_2D,$t,Ht,It,At,0,kt,ee,null),It>>=1,At>>=1}}else if(se.length>0){if(at&&Dt){const It=bt(se[0]);e.texStorage2D(i.TEXTURE_2D,Wt,Ht,It.width,It.height)}for(let It=0,At=se.length;It<At;It++)Nt=se[It],at?Ft&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,kt,ee,Nt):e.texImage2D(i.TEXTURE_2D,It,Ht,kt,ee,Nt);S.generateMipmaps=!1}else if(at){if(Dt){const It=bt(Pt);e.texStorage2D(i.TEXTURE_2D,Wt,Ht,It.width,It.height)}Ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,ee,Pt)}else e.texImage2D(i.TEXTURE_2D,0,Ht,kt,ee,Pt);g(S)&&p(ot),Rt.__version=ut.version,S.onUpdate&&S.onUpdate(S)}V.__version=S.version}function k(V,S,Y){if(S.image.length!==6)return;const ot=tt(V,S),rt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+Y);const ut=n.get(rt);if(rt.version!==ut.__version||ot===!0){e.activeTexture(i.TEXTURE0+Y);const Rt=ve.getPrimaries(ve.workingColorSpace),Et=S.colorSpace===Rn?null:ve.getPrimaries(S.colorSpace),Gt=S.colorSpace===Rn||Rt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);const qt=S.isCompressedTexture||S.image[0].isCompressedTexture,Pt=S.image[0]&&S.image[0].isDataTexture,kt=[];for(let At=0;At<6;At++)!qt&&!Pt?kt[At]=v(S.image[At],!0,s.maxCubemapSize):kt[At]=Pt?S.image[At].image:S.image[At],kt[At]=yt(S,kt[At]);const ee=kt[0],Ht=o.convert(S.format,S.colorSpace),Nt=o.convert(S.type),se=_(S.internalFormat,Ht,Nt,S.colorSpace),at=S.isVideoTexture!==!0,Dt=ut.__version===void 0||ot===!0,Ft=rt.dataReady;let Wt=E(S,ee);X(i.TEXTURE_CUBE_MAP,S);let It;if(qt){at&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,se,ee.width,ee.height);for(let At=0;At<6;At++){It=kt[At].mipmaps;for(let $t=0;$t<It.length;$t++){const le=It[$t];S.format!==zn?Ht!==null?at?Ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t,0,0,le.width,le.height,Ht,le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t,se,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?Ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t,0,0,le.width,le.height,Ht,Nt,le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t,se,le.width,le.height,0,Ht,Nt,le.data)}}}else{if(It=S.mipmaps,at&&Dt){It.length>0&&Wt++;const At=bt(kt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,se,At.width,At.height)}for(let At=0;At<6;At++)if(Pt){at?Ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,kt[At].width,kt[At].height,Ht,Nt,kt[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,se,kt[At].width,kt[At].height,0,Ht,Nt,kt[At].data);for(let $t=0;$t<It.length;$t++){const Ee=It[$t].image[At].image;at?Ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t+1,0,0,Ee.width,Ee.height,Ht,Nt,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t+1,se,Ee.width,Ee.height,0,Ht,Nt,Ee.data)}}else{at?Ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Ht,Nt,kt[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,se,Ht,Nt,kt[At]);for(let $t=0;$t<It.length;$t++){const le=It[$t];at?Ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t+1,0,0,Ht,Nt,le.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,$t+1,se,Ht,Nt,le.image[At])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),ut.__version=rt.version,S.onUpdate&&S.onUpdate(S)}V.__version=S.version}function $(V,S,Y,ot,rt,ut){const Rt=o.convert(Y.format,Y.colorSpace),Et=o.convert(Y.type),Gt=_(Y.internalFormat,Rt,Et,Y.colorSpace),qt=n.get(S),Pt=n.get(Y);if(Pt.__renderTarget=S,!qt.__hasExternalTextures){const kt=Math.max(1,S.width>>ut),ee=Math.max(1,S.height>>ut);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,ut,Gt,kt,ee,S.depth,0,Rt,Et,null):e.texImage2D(rt,ut,Gt,kt,ee,0,Rt,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,V),ft(S)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,rt,Pt.__webglTexture,0,ct(S)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,rt,Pt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(V,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,V),S.depthBuffer){const ot=S.depthTexture,rt=ot&&ot.isDepthTexture?ot.type:null,ut=y(S.stencilBuffer,rt),Rt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=ct(S);ft(S)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,ut,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,ut,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ut,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,V)}else{const ot=S.textures;for(let rt=0;rt<ot.length;rt++){const ut=ot[rt],Rt=o.convert(ut.format,ut.colorSpace),Et=o.convert(ut.type),Gt=_(ut.internalFormat,Rt,Et,ut.colorSpace),qt=ct(S);Y&&ft(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Gt,S.width,S.height):ft(S)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,Gt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Gt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function G(V,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,V),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ot=n.get(S.depthTexture);ot.__renderTarget=S,(!ot.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),I(S.depthTexture,0);const rt=ot.__webglTexture,ut=ct(S);if(S.depthTexture.format===Uo)ft(S)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(S.depthTexture.format===Fo)ft(S)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function B(V){const S=n.get(V),Y=V.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==V.depthTexture){const ot=V.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ot){const rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ot.removeEventListener("dispose",rt)};ot.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=ot}if(V.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const ot=V.texture.mipmaps;ot&&ot.length>0?G(S.__webglFramebuffer[0],V):G(S.__webglFramebuffer,V)}else if(Y){S.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ot]),S.__webglDepthbuffer[ot]===void 0)S.__webglDepthbuffer[ot]=i.createRenderbuffer(),H(S.__webglDepthbuffer[ot],V,!1);else{const rt=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=S.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,ut)}}else{const ot=V.texture.mipmaps;if(ot&&ot.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),H(S.__webglDepthbuffer,V,!1);else{const rt=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,ut)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(V,S,Y){const ot=n.get(V);S!==void 0&&$(ot.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&B(V)}function z(V){const S=V.texture,Y=n.get(V),ot=n.get(S);V.addEventListener("dispose",R);const rt=V.textures,ut=V.isWebGLCubeRenderTarget===!0,Rt=rt.length>1;if(Rt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=S.version,a.memory.textures++),ut){Y.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[Et]=[];for(let Gt=0;Gt<S.mipmaps.length;Gt++)Y.__webglFramebuffer[Et][Gt]=i.createFramebuffer()}else Y.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Et=0;Et<S.mipmaps.length;Et++)Y.__webglFramebuffer[Et]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let Et=0,Gt=rt.length;Et<Gt;Et++){const qt=n.get(rt[Et]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(V.samples>0&&ft(V)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Et=0;Et<rt.length;Et++){const Gt=rt[Et];Y.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Et]);const qt=o.convert(Gt.format,Gt.colorSpace),Pt=o.convert(Gt.type),kt=_(Gt.internalFormat,qt,Pt,Gt.colorSpace,V.isXRRenderTarget===!0),ee=ct(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,kt,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),H(Y.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),X(i.TEXTURE_CUBE_MAP,S);for(let Et=0;Et<6;Et++)if(S.mipmaps&&S.mipmaps.length>0)for(let Gt=0;Gt<S.mipmaps.length;Gt++)$(Y.__webglFramebuffer[Et][Gt],V,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Gt);else $(Y.__webglFramebuffer[Et],V,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let Et=0,Gt=rt.length;Et<Gt;Et++){const qt=rt[Et],Pt=n.get(qt);let kt=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(kt=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(kt,Pt.__webglTexture),X(kt,qt),$(Y.__webglFramebuffer,V,qt,i.COLOR_ATTACHMENT0+Et,kt,0),g(qt)&&p(kt)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Et=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,ot.__webglTexture),X(Et,S),S.mipmaps&&S.mipmaps.length>0)for(let Gt=0;Gt<S.mipmaps.length;Gt++)$(Y.__webglFramebuffer[Gt],V,S,i.COLOR_ATTACHMENT0,Et,Gt);else $(Y.__webglFramebuffer,V,S,i.COLOR_ATTACHMENT0,Et,0);g(S)&&p(Et),e.unbindTexture()}V.depthBuffer&&B(V)}function K(V){const S=V.textures;for(let Y=0,ot=S.length;Y<ot;Y++){const rt=S[Y];if(g(rt)){const ut=w(V),Rt=n.get(rt).__webglTexture;e.bindTexture(ut,Rt),p(ut),e.unbindTexture()}}}const it=[],st=[];function lt(V){if(V.samples>0){if(ft(V)===!1){const S=V.textures,Y=V.width,ot=V.height;let rt=i.COLOR_BUFFER_BIT;const ut=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(V),Et=S.length>1;if(Et)for(let qt=0;qt<S.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);const Gt=V.texture.mipmaps;Gt&&Gt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let qt=0;qt<S.length;qt++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[qt]);const Pt=n.get(S[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,Y,ot,0,0,Y,ot,rt,i.NEAREST),l===!0&&(it.length=0,st.length=0,it.push(i.COLOR_ATTACHMENT0+qt),V.depthBuffer&&V.resolveDepthBuffer===!1&&(it.push(ut),st.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,st)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let qt=0;qt<S.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[qt]);const Pt=n.get(S[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&l){const S=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ct(V){return Math.min(s.maxSamples,V.samples)}function ft(V){const S=n.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function mt(V){const S=a.render.frame;u.get(V)!==S&&(u.set(V,S),V.update())}function yt(V,S){const Y=V.colorSpace,ot=V.format,rt=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||Y!==Ks&&Y!==Rn&&(ve.getTransfer(Y)===ye?(ot!==zn||rt!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),S}function bt(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(c.width=V.naturalWidth||V.width,c.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(c.width=V.displayWidth,c.height=V.displayHeight):(c.width=V.width,c.height=V.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=M,this.setTexture2D=I,this.setTexture2DArray=L,this.setTexture3D=O,this.setTextureCube=F,this.rebindTextures=et,this.setupRenderTarget=z,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=$,this.useMultisampledRTT=ft}function M2(i,t){function e(n,s=Rn){let o;const a=ve.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bd)return i.BYTE;if(n===Gd)return i.SHORT;if(n===Io)return i.UNSIGNED_SHORT;if(n===gc)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===Wd)return i.ALPHA;if(n===Xd)return i.RGB;if(n===zn)return i.RGBA;if(n===Uo)return i.DEPTH_COMPONENT;if(n===Fo)return i.DEPTH_STENCIL;if(n===xc)return i.RED;if(n===wc)return i.RED_INTEGER;if(n===qd)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===yc)return i.RGBA_INTEGER;if(n===Na||n===ka||n===za||n===Oa)if(a===ye)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Na)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Na)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===bl||n===Sl||n===Tl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===yl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Al||n===El||n===Cl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Al||n===El)return a===ye?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Cl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rl||n===Pl||n===Dl||n===Il||n===Ll||n===Ul||n===Fl||n===Nl||n===kl||n===zl||n===Ol||n===Bl||n===Gl||n===Hl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Rl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return a===ye?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===Wl||n===Xl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Vl)return a===ye?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Yl||n===Zl||n===$l)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===ql)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const x2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w2=`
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

}`;class _2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new au(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Pe({vertexShader:x2,fragmentShader:w2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class y2 extends io{constructor(t,e){super();const n=this;let s=null,o=1,a=null,r="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",g=new _2,p={},w=e.getContextAttributes();let _=null,y=null;const E=[],C=[],R=new wt;let T=null;const A=new yn;A.viewport=new _e;const b=new yn;b.viewport=new _e;const x=[A,b],M=new Gf;let P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let k=E[j];return k===void 0&&(k=new Dr,E[j]=k),k.getTargetRaySpace()},this.getControllerGrip=function(j){let k=E[j];return k===void 0&&(k=new Dr,E[j]=k),k.getGripSpace()},this.getHand=function(j){let k=E[j];return k===void 0&&(k=new Dr,E[j]=k),k.getHandSpace()};function I(j){const k=C.indexOf(j.inputSource);if(k===-1)return;const $=E[k];$!==void 0&&($.update(j.inputSource,j.frame,c||a),$.dispatchEvent({type:j.type,data:j.inputSource}))}function L(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",O);for(let j=0;j<E.length;j++){const k=C[j];k!==null&&(C[j]=null,E[j].disconnect(k))}P=null,D=null,g.reset();for(const j in p)delete p[j];t.setRenderTarget(_),d=null,f=null,h=null,s=null,y=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",L),s.addEventListener("inputsourceschange",O),w.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,H=null,G=null;w.depth&&(G=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=w.stencil?Fo:Uo,H=w.stencil?Lo:Wi);const B={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:o};h=this.getBinding(),f=h.createProjectionLayer(B),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Pn(f.textureWidth,f.textureHeight,{format:zn,type:si,depthTexture:new Ec(f.textureWidth,f.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const $={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Pn(d.framebufferWidth,d.framebufferHeight,{format:zn,type:si,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(r),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(j){for(let k=0;k<j.removed.length;k++){const $=j.removed[k],H=C.indexOf($);H>=0&&(C[H]=null,E[H].disconnect($))}for(let k=0;k<j.added.length;k++){const $=j.added[k];let H=C.indexOf($);if(H===-1){for(let B=0;B<E.length;B++)if(B>=C.length){C.push($),H=B;break}else if(C[B]===null){C[B]=$,H=B;break}if(H===-1)break}const G=E[H];G&&G.connect($)}}const F=new Z,q=new Z;function J(j,k,$){F.setFromMatrixPosition(k.matrixWorld),q.setFromMatrixPosition($.matrixWorld);const H=F.distanceTo(q),G=k.projectionMatrix.elements,B=$.projectionMatrix.elements,et=G[14]/(G[10]-1),z=G[14]/(G[10]+1),K=(G[9]+1)/G[5],it=(G[9]-1)/G[5],st=(G[8]-1)/G[0],lt=(B[8]+1)/B[0],ct=et*st,ft=et*lt,mt=H/(-st+lt),yt=mt*-st;if(k.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(yt),j.translateZ(mt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),G[10]===-1)j.projectionMatrix.copy(k.projectionMatrix),j.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{const bt=et+mt,V=z+mt,S=ct-yt,Y=ft+(H-yt),ot=K*z/V*bt,rt=it*z/V*bt;j.projectionMatrix.makePerspective(S,Y,ot,rt,bt,V),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function N(j,k){k===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(k.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let k=j.near,$=j.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&($=g.depthFar)),M.near=b.near=A.near=k,M.far=b.far=A.far=$,(P!==M.near||D!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,D=M.far),M.layers.mask=j.layers.mask|6,A.layers.mask=M.layers.mask&3,b.layers.mask=M.layers.mask&5;const H=j.parent,G=M.cameras;N(M,H);for(let B=0;B<G.length;B++)N(G[B],H);G.length===2?J(M,A,b):M.projectionMatrix.copy(A.projectionMatrix),X(j,M,H)};function X(j,k,$){$===null?j.matrix.copy(k.matrixWorld):(j.matrix.copy($.matrixWorld),j.matrix.invert(),j.matrix.multiply(k.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(k.projectionMatrix),j.projectionMatrixInverse.copy(k.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Kl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)},this.getCameraTexture=function(j){return p[j]};let tt=null;function nt(j,k){if(u=k.getViewerPose(c||a),m=k,u!==null){const $=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let H=!1;$.length!==M.cameras.length&&(M.cameras.length=0,H=!0);for(let z=0;z<$.length;z++){const K=$[z];let it=null;if(d!==null)it=d.getViewport(K);else{const lt=h.getViewSubImage(f,K);it=lt.viewport,z===0&&(t.setRenderTargetTextures(y,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(y))}let st=x[z];st===void 0&&(st=new yn,st.layers.enable(z),st.viewport=new _e,x[z]=st),st.matrix.fromArray(K.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(K.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(it.x,it.y,it.width,it.height),z===0&&(M.matrix.copy(st.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),H===!0&&M.cameras.push(st)}const G=s.enabledFeatures;if(G&&G.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const z=h.getDepthInformation($[0]);z&&z.isValid&&z.texture&&g.init(z,s.renderState)}if(G&&G.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let z=0;z<$.length;z++){const K=$[z].camera;if(K){let it=p[K];it||(it=new au,p[K]=it);const st=h.getCameraImage(K);it.sourceTexture=st}}}}for(let $=0;$<E.length;$++){const H=C[$],G=E[$];H!==null&&G!==void 0&&G.update(H,k,c||a)}tt&&tt(j,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),m=null}const pt=new vu;pt.setAnimationLoop(nt),this.setAnimationLoop=function(j){tt=j},this.dispose=function(){}}}const ns=new xn,b2=new _t;function S2(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,tu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(g,p):p.isMeshToonMaterial?(o(g,p),h(g,p)):p.isMeshPhongMaterial?(o(g,p),u(g,p)):p.isMeshStandardMaterial?(o(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(o(g,p),m(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),v(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&r(g,p)):p.isPointsMaterial?l(g,p,w,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const w=t.get(p),_=w.envMap,y=w.envMapRotation;_&&(g.envMap.value=_,ns.copy(y),ns.x*=-1,ns.y*=-1,ns.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),g.envMapRotation.value.setFromMatrix4(b2.makeRotationFromEuler(ns)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function r(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const w=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function T2(i,t,e,n){let s={},o={},a=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,_){const y=_.program;n.uniformBlockBinding(w,y)}function c(w,_){let y=s[w.id];y===void 0&&(m(w),y=u(w),s[w.id]=y,w.addEventListener("dispose",g));const E=_.program;n.updateUBOMapping(w,E);const C=t.render.frame;o[w.id]!==C&&(f(w),o[w.id]=C)}function u(w){const _=h();w.__bindingPointIndex=_;const y=i.createBuffer(),E=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function h(){for(let w=0;w<r;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const _=s[w.id],y=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let C=0,R=y.length;C<R;C++){const T=Array.isArray(y[C])?y[C]:[y[C]];for(let A=0,b=T.length;A<b;A++){const x=T[A];if(d(x,C,A,E)===!0){const M=x.__offset,P=Array.isArray(x.value)?x.value:[x.value];let D=0;for(let I=0;I<P.length;I++){const L=P[I],O=v(L);typeof L=="number"||typeof L=="boolean"?(x.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,M+D,x.__data)):L.isMatrix3?(x.__data[0]=L.elements[0],x.__data[1]=L.elements[1],x.__data[2]=L.elements[2],x.__data[3]=0,x.__data[4]=L.elements[3],x.__data[5]=L.elements[4],x.__data[6]=L.elements[5],x.__data[7]=0,x.__data[8]=L.elements[6],x.__data[9]=L.elements[7],x.__data[10]=L.elements[8],x.__data[11]=0):(L.toArray(x.__data,D),D+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,_,y,E){const C=w.value,R=_+"_"+y;if(E[R]===void 0)return typeof C=="number"||typeof C=="boolean"?E[R]=C:E[R]=C.clone(),!0;{const T=E[R];if(typeof C=="number"||typeof C=="boolean"){if(T!==C)return E[R]=C,!0}else if(T.equals(C)===!1)return T.copy(C),!0}return!1}function m(w){const _=w.uniforms;let y=0;const E=16;for(let R=0,T=_.length;R<T;R++){const A=Array.isArray(_[R])?_[R]:[_[R]];for(let b=0,x=A.length;b<x;b++){const M=A[b],P=Array.isArray(M.value)?M.value:[M.value];for(let D=0,I=P.length;D<I;D++){const L=P[D],O=v(L),F=y%E,q=F%O.boundary,J=F+q;y+=q,J!==0&&E-J<O.storage&&(y+=E-J),M.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),M.__offset=y,y+=O.storage}}}const C=y%E;return C>0&&(y+=E-C),w.__size=y,w.__cache={},this}function v(w){const _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=48,_.storage=48):w.isMatrix4?(_.boundary=64,_.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),_}function g(w){const _=w.target;_.removeEventListener("dispose",g);const y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function p(){for(const w in s)i.deleteBuffer(s[w]);a=[],s={},o={}}return{bind:l,update:c,dispose:p}}class A2{constructor(t={}){const{canvas:e=yh(),context:n=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const w=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let E=!1;this._outputColorSpace=Ve;let C=0,R=0,T=null,A=-1,b=null;const x=new _e,M=new _e;let P=null;const D=new Tt(0);let I=0,L=e.width,O=e.height,F=1,q=null,J=null;const N=new _e(0,0,L,O),X=new _e(0,0,L,O);let tt=!1;const nt=new Ac;let pt=!1,j=!1;const k=new _t,$=new Z,H=new _e,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let B=!1;function et(){return T===null?F:1}let z=n;function K(W,dt){return e.getContext(W,dt)}try{const W={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pc}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",It,!1),z===null){const dt="webgl2";if(z=K(dt,W),z===null)throw K(dt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(W){throw console.error("THREE.WebGLRenderer: "+W.message),W}let it,st,lt,ct,ft,mt,yt,bt,V,S,Y,ot,rt,ut,Rt,Et,Gt,qt,Pt,kt,ee,Ht,Nt,se;function at(){it=new Ng(z),it.init(),Ht=new M2(z,it),st=new Rg(z,it,t,Ht),lt=new g2(z,it),st.reversedDepthBuffer&&f&&lt.buffers.depth.setReversed(!0),ct=new Og(z),ft=new i2,mt=new v2(z,it,lt,ft,st,Ht,ct),yt=new Dg(y),bt=new Fg(y),V=new Xf(z),Nt=new Eg(z,V),S=new kg(z,V,ct,Nt),Y=new Gg(z,S,V,ct),Pt=new Bg(z,st,mt),Et=new Pg(ft),ot=new n2(y,yt,bt,it,st,Nt,Et),rt=new S2(y,ft),ut=new o2,Rt=new u2(it),qt=new Ag(y,yt,bt,lt,Y,d,l),Gt=new p2(y,Y,st),se=new T2(z,ct,st,lt),kt=new Cg(z,it,ct),ee=new zg(z,it,ct),ct.programs=ot.programs,y.capabilities=st,y.extensions=it,y.properties=ft,y.renderLists=ut,y.shadowMap=Gt,y.state=lt,y.info=ct}at();const Dt=new y2(y,z);this.xr=Dt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const W=it.get("WEBGL_lose_context");W&&W.loseContext()},this.forceContextRestore=function(){const W=it.get("WEBGL_lose_context");W&&W.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(W){W!==void 0&&(F=W,this.setSize(L,O,!1))},this.getSize=function(W){return W.set(L,O)},this.setSize=function(W,dt,vt=!0){if(Dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=W,O=dt,e.width=Math.floor(W*F),e.height=Math.floor(dt*F),vt===!0&&(e.style.width=W+"px",e.style.height=dt+"px"),this.setViewport(0,0,W,dt)},this.getDrawingBufferSize=function(W){return W.set(L*F,O*F).floor()},this.setDrawingBufferSize=function(W,dt,vt){L=W,O=dt,F=vt,e.width=Math.floor(W*vt),e.height=Math.floor(dt*vt),this.setViewport(0,0,W,dt)},this.getCurrentViewport=function(W){return W.copy(x)},this.getViewport=function(W){return W.copy(N)},this.setViewport=function(W,dt,vt,Mt){W.isVector4?N.set(W.x,W.y,W.z,W.w):N.set(W,dt,vt,Mt),lt.viewport(x.copy(N).multiplyScalar(F).round())},this.getScissor=function(W){return W.copy(X)},this.setScissor=function(W,dt,vt,Mt){W.isVector4?X.set(W.x,W.y,W.z,W.w):X.set(W,dt,vt,Mt),lt.scissor(M.copy(X).multiplyScalar(F).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(W){lt.setScissorTest(tt=W)},this.setOpaqueSort=function(W){q=W},this.setTransparentSort=function(W){J=W},this.getClearColor=function(W){return W.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(W=!0,dt=!0,vt=!0){let Mt=0;if(W){let ht=!1;if(T!==null){const Lt=T.texture.format;ht=Lt===yc||Lt===_c||Lt===wc}if(ht){const Lt=T.texture.type,Bt=Lt===si||Lt===Wi||Lt===Io||Lt===Lo||Lt===vc||Lt===Mc,Yt=qt.getClearColor(),Xt=qt.getClearAlpha(),oe=Yt.r,ae=Yt.g,Qt=Yt.b;Bt?(m[0]=oe,m[1]=ae,m[2]=Qt,m[3]=Xt,z.clearBufferuiv(z.COLOR,0,m)):(v[0]=oe,v[1]=ae,v[2]=Qt,v[3]=Xt,z.clearBufferiv(z.COLOR,0,v))}else Mt|=z.COLOR_BUFFER_BIT}dt&&(Mt|=z.DEPTH_BUFFER_BIT),vt&&(Mt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),qt.dispose(),ut.dispose(),Rt.dispose(),ft.dispose(),yt.dispose(),bt.dispose(),Y.dispose(),Nt.dispose(),se.dispose(),ot.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",Zn),Dt.removeEventListener("sessionend",Nc),$i.stop()};function Ft(W){W.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Wt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const W=ct.autoReset,dt=Gt.enabled,vt=Gt.autoUpdate,Mt=Gt.needsUpdate,ht=Gt.type;at(),ct.autoReset=W,Gt.enabled=dt,Gt.autoUpdate=vt,Gt.needsUpdate=Mt,Gt.type=ht}function It(W){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",W.statusMessage)}function At(W){const dt=W.target;dt.removeEventListener("dispose",At),$t(dt)}function $t(W){le(W),ft.remove(W)}function le(W){const dt=ft.get(W).programs;dt!==void 0&&(dt.forEach(function(vt){ot.releaseProgram(vt)}),W.isShaderMaterial&&ot.releaseShaderCache(W))}this.renderBufferDirect=function(W,dt,vt,Mt,ht,Lt){dt===null&&(dt=G);const Bt=ht.isMesh&&ht.matrixWorld.determinant()<0,Yt=Nu(W,dt,vt,Mt,ht);lt.setMaterial(Mt,Bt);let Xt=vt.index,oe=1;if(Mt.wireframe===!0){if(Xt=S.getWireframeAttribute(vt),Xt===void 0)return;oe=2}const ae=vt.drawRange,Qt=vt.attributes.position;let me=ae.start*oe,be=(ae.start+ae.count)*oe;Lt!==null&&(me=Math.max(me,Lt.start*oe),be=Math.min(be,(Lt.start+Lt.count)*oe)),Xt!==null?(me=Math.max(me,0),be=Math.min(be,Xt.count)):Qt!=null&&(me=Math.max(me,0),be=Math.min(be,Qt.count));const ke=be-me;if(ke<0||ke===1/0)return;Nt.setup(ht,Mt,Yt,vt,Xt);let Ie,Ae=kt;if(Xt!==null&&(Ie=V.get(Xt),Ae=ee,Ae.setIndex(Ie)),ht.isMesh)Mt.wireframe===!0?(lt.setLineWidth(Mt.wireframeLinewidth*et()),Ae.setMode(z.LINES)):Ae.setMode(z.TRIANGLES);else if(ht.isLine){let ne=Mt.linewidth;ne===void 0&&(ne=1),lt.setLineWidth(ne*et()),ht.isLineSegments?Ae.setMode(z.LINES):ht.isLineLoop?Ae.setMode(z.LINE_LOOP):Ae.setMode(z.LINE_STRIP)}else ht.isPoints?Ae.setMode(z.POINTS):ht.isSprite&&Ae.setMode(z.TRIANGLES);if(ht.isBatchedMesh)if(ht._multiDrawInstances!==null)No("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ae.renderMultiDrawInstances(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount,ht._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Ae.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{const ne=ht._multiDrawStarts,Le=ht._multiDrawCounts,xe=ht._multiDrawCount,Tn=Xt?V.get(Xt).bytesPerElement:1,gs=ft.get(Mt).currentProgram.getUniforms();for(let An=0;An<xe;An++)gs.setValue(z,"_gl_DrawID",An),Ae.render(ne[An]/Tn,Le[An])}else if(ht.isInstancedMesh)Ae.renderInstances(me,ke,ht.count);else if(vt.isInstancedBufferGeometry){const ne=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,Le=Math.min(vt.instanceCount,ne);Ae.renderInstances(me,ke,Le)}else Ae.render(me,ke)};function Ee(W,dt,vt){W.transparent===!0&&W.side===Fe&&W.forceSinglePass===!1?(W.side=rn,W.needsUpdate=!0,Xo(W,dt,vt),W.side=Ai,W.needsUpdate=!0,Xo(W,dt,vt),W.side=Fe):Xo(W,dt,vt)}this.compile=function(W,dt,vt=null){vt===null&&(vt=W),p=Rt.get(vt),p.init(dt),_.push(p),vt.traverseVisible(function(ht){ht.isLight&&ht.layers.test(dt.layers)&&(p.pushLight(ht),ht.castShadow&&p.pushShadow(ht))}),W!==vt&&W.traverseVisible(function(ht){ht.isLight&&ht.layers.test(dt.layers)&&(p.pushLight(ht),ht.castShadow&&p.pushShadow(ht))}),p.setupLights();const Mt=new Set;return W.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;const Lt=ht.material;if(Lt)if(Array.isArray(Lt))for(let Bt=0;Bt<Lt.length;Bt++){const Yt=Lt[Bt];Ee(Yt,vt,ht),Mt.add(Yt)}else Ee(Lt,vt,ht),Mt.add(Lt)}),p=_.pop(),Mt},this.compileAsync=function(W,dt,vt=null){const Mt=this.compile(W,dt,vt);return new Promise(ht=>{function Lt(){if(Mt.forEach(function(Bt){ft.get(Bt).currentProgram.isReady()&&Mt.delete(Bt)}),Mt.size===0){ht(W);return}setTimeout(Lt,10)}it.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let we=null;function li(W){we&&we(W)}function Zn(){$i.stop()}function Nc(){$i.start()}const $i=new vu;$i.setAnimationLoop(li),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(W){we=W,Dt.setAnimationLoop(W),W===null?$i.stop():$i.start()},Dt.addEventListener("sessionstart",Zn),Dt.addEventListener("sessionend",Nc),this.render=function(W,dt){if(dt!==void 0&&dt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),dt.parent===null&&dt.matrixWorldAutoUpdate===!0&&dt.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(dt),dt=Dt.getCamera()),W.isScene===!0&&W.onBeforeRender(y,W,dt,T),p=Rt.get(W,_.length),p.init(dt),_.push(p),k.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),nt.setFromProjectionMatrix(k,ei,dt.reversedDepth),j=this.localClippingEnabled,pt=Et.init(this.clippingPlanes,j),g=ut.get(W,w.length),g.init(),w.push(g),Dt.enabled===!0&&Dt.isPresenting===!0){const Lt=y.xr.getDepthSensingMesh();Lt!==null&&ar(Lt,dt,-1/0,y.sortObjects)}ar(W,dt,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(q,J),B=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,B&&qt.addToRenderList(g,W),this.info.render.frame++,pt===!0&&Et.beginShadows();const vt=p.state.shadowsArray;Gt.render(vt,W,dt),pt===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();const Mt=g.opaque,ht=g.transmissive;if(p.setupLights(),dt.isArrayCamera){const Lt=dt.cameras;if(ht.length>0)for(let Bt=0,Yt=Lt.length;Bt<Yt;Bt++){const Xt=Lt[Bt];zc(Mt,ht,W,Xt)}B&&qt.render(W);for(let Bt=0,Yt=Lt.length;Bt<Yt;Bt++){const Xt=Lt[Bt];kc(g,W,Xt,Xt.viewport)}}else ht.length>0&&zc(Mt,ht,W,dt),B&&qt.render(W),kc(g,W,dt);T!==null&&R===0&&(mt.updateMultisampleRenderTarget(T),mt.updateRenderTargetMipmap(T)),W.isScene===!0&&W.onAfterRender(y,W,dt),Nt.resetDefaultState(),A=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],pt===!0&&Et.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function ar(W,dt,vt,Mt){if(W.visible===!1)return;if(W.layers.test(dt.layers)){if(W.isGroup)vt=W.renderOrder;else if(W.isLOD)W.autoUpdate===!0&&W.update(dt);else if(W.isLight)p.pushLight(W),W.castShadow&&p.pushShadow(W);else if(W.isSprite){if(!W.frustumCulled||nt.intersectsSprite(W)){Mt&&H.setFromMatrixPosition(W.matrixWorld).applyMatrix4(k);const Bt=Y.update(W),Yt=W.material;Yt.visible&&g.push(W,Bt,Yt,vt,H.z,null)}}else if((W.isMesh||W.isLine||W.isPoints)&&(!W.frustumCulled||nt.intersectsObject(W))){const Bt=Y.update(W),Yt=W.material;if(Mt&&(W.boundingSphere!==void 0?(W.boundingSphere===null&&W.computeBoundingSphere(),H.copy(W.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),H.copy(Bt.boundingSphere.center)),H.applyMatrix4(W.matrixWorld).applyMatrix4(k)),Array.isArray(Yt)){const Xt=Bt.groups;for(let oe=0,ae=Xt.length;oe<ae;oe++){const Qt=Xt[oe],me=Yt[Qt.materialIndex];me&&me.visible&&g.push(W,Bt,me,vt,H.z,Qt)}}else Yt.visible&&g.push(W,Bt,Yt,vt,H.z,null)}}const Lt=W.children;for(let Bt=0,Yt=Lt.length;Bt<Yt;Bt++)ar(Lt[Bt],dt,vt,Mt)}function kc(W,dt,vt,Mt){const ht=W.opaque,Lt=W.transmissive,Bt=W.transparent;p.setupLightsView(vt),pt===!0&&Et.setGlobalState(y.clippingPlanes,vt),Mt&&lt.viewport(x.copy(Mt)),ht.length>0&&Wo(ht,dt,vt),Lt.length>0&&Wo(Lt,dt,vt),Bt.length>0&&Wo(Bt,dt,vt),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function zc(W,dt,vt,Mt){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Mt.id]===void 0&&(p.state.transmissionRenderTarget[Mt.id]=new Pn(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Yn:si,minFilter:xi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));const Lt=p.state.transmissionRenderTarget[Mt.id],Bt=Mt.viewport||x;Lt.setSize(Bt.z*y.transmissionResolutionScale,Bt.w*y.transmissionResolutionScale);const Yt=y.getRenderTarget(),Xt=y.getActiveCubeFace(),oe=y.getActiveMipmapLevel();y.setRenderTarget(Lt),y.getClearColor(D),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear(),B&&qt.render(vt);const ae=y.toneMapping;y.toneMapping=Hi;const Qt=Mt.viewport;if(Mt.viewport!==void 0&&(Mt.viewport=void 0),p.setupLightsView(Mt),pt===!0&&Et.setGlobalState(y.clippingPlanes,Mt),Wo(W,vt,Mt),mt.updateMultisampleRenderTarget(Lt),mt.updateRenderTargetMipmap(Lt),it.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let be=0,ke=dt.length;be<ke;be++){const Ie=dt[be],Ae=Ie.object,ne=Ie.geometry,Le=Ie.material,xe=Ie.group;if(Le.side===Fe&&Ae.layers.test(Mt.layers)){const Tn=Le.side;Le.side=rn,Le.needsUpdate=!0,Oc(Ae,vt,Mt,ne,Le,xe),Le.side=Tn,Le.needsUpdate=!0,me=!0}}me===!0&&(mt.updateMultisampleRenderTarget(Lt),mt.updateRenderTargetMipmap(Lt))}y.setRenderTarget(Yt,Xt,oe),y.setClearColor(D,I),Qt!==void 0&&(Mt.viewport=Qt),y.toneMapping=ae}function Wo(W,dt,vt){const Mt=dt.isScene===!0?dt.overrideMaterial:null;for(let ht=0,Lt=W.length;ht<Lt;ht++){const Bt=W[ht],Yt=Bt.object,Xt=Bt.geometry,oe=Bt.group;let ae=Bt.material;ae.allowOverride===!0&&Mt!==null&&(ae=Mt),Yt.layers.test(vt.layers)&&Oc(Yt,dt,vt,Xt,ae,oe)}}function Oc(W,dt,vt,Mt,ht,Lt){W.onBeforeRender(y,dt,vt,Mt,ht,Lt),W.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,W.matrixWorld),W.normalMatrix.getNormalMatrix(W.modelViewMatrix),ht.onBeforeRender(y,dt,vt,Mt,W,Lt),ht.transparent===!0&&ht.side===Fe&&ht.forceSinglePass===!1?(ht.side=rn,ht.needsUpdate=!0,y.renderBufferDirect(vt,dt,Mt,ht,W,Lt),ht.side=Ai,ht.needsUpdate=!0,y.renderBufferDirect(vt,dt,Mt,ht,W,Lt),ht.side=Fe):y.renderBufferDirect(vt,dt,Mt,ht,W,Lt),W.onAfterRender(y,dt,vt,Mt,ht,Lt)}function Xo(W,dt,vt){dt.isScene!==!0&&(dt=G);const Mt=ft.get(W),ht=p.state.lights,Lt=p.state.shadowsArray,Bt=ht.state.version,Yt=ot.getParameters(W,ht.state,Lt,dt,vt),Xt=ot.getProgramCacheKey(Yt);let oe=Mt.programs;Mt.environment=W.isMeshStandardMaterial?dt.environment:null,Mt.fog=dt.fog,Mt.envMap=(W.isMeshStandardMaterial?bt:yt).get(W.envMap||Mt.environment),Mt.envMapRotation=Mt.environment!==null&&W.envMap===null?dt.environmentRotation:W.envMapRotation,oe===void 0&&(W.addEventListener("dispose",At),oe=new Map,Mt.programs=oe);let ae=oe.get(Xt);if(ae!==void 0){if(Mt.currentProgram===ae&&Mt.lightsStateVersion===Bt)return Gc(W,Yt),ae}else Yt.uniforms=ot.getUniforms(W),W.onBeforeCompile(Yt,y),ae=ot.acquireProgram(Yt,Xt),oe.set(Xt,ae),Mt.uniforms=Yt.uniforms;const Qt=Mt.uniforms;return(!W.isShaderMaterial&&!W.isRawShaderMaterial||W.clipping===!0)&&(Qt.clippingPlanes=Et.uniform),Gc(W,Yt),Mt.needsLights=zu(W),Mt.lightsStateVersion=Bt,Mt.needsLights&&(Qt.ambientLightColor.value=ht.state.ambient,Qt.lightProbe.value=ht.state.probe,Qt.directionalLights.value=ht.state.directional,Qt.directionalLightShadows.value=ht.state.directionalShadow,Qt.spotLights.value=ht.state.spot,Qt.spotLightShadows.value=ht.state.spotShadow,Qt.rectAreaLights.value=ht.state.rectArea,Qt.ltc_1.value=ht.state.rectAreaLTC1,Qt.ltc_2.value=ht.state.rectAreaLTC2,Qt.pointLights.value=ht.state.point,Qt.pointLightShadows.value=ht.state.pointShadow,Qt.hemisphereLights.value=ht.state.hemi,Qt.directionalShadowMap.value=ht.state.directionalShadowMap,Qt.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,Qt.spotShadowMap.value=ht.state.spotShadowMap,Qt.spotLightMatrix.value=ht.state.spotLightMatrix,Qt.spotLightMap.value=ht.state.spotLightMap,Qt.pointShadowMap.value=ht.state.pointShadowMap,Qt.pointShadowMatrix.value=ht.state.pointShadowMatrix),Mt.currentProgram=ae,Mt.uniformsList=null,ae}function Bc(W){if(W.uniformsList===null){const dt=W.currentProgram.getUniforms();W.uniformsList=Ga.seqWithValue(dt.seq,W.uniforms)}return W.uniformsList}function Gc(W,dt){const vt=ft.get(W);vt.outputColorSpace=dt.outputColorSpace,vt.batching=dt.batching,vt.batchingColor=dt.batchingColor,vt.instancing=dt.instancing,vt.instancingColor=dt.instancingColor,vt.instancingMorph=dt.instancingMorph,vt.skinning=dt.skinning,vt.morphTargets=dt.morphTargets,vt.morphNormals=dt.morphNormals,vt.morphColors=dt.morphColors,vt.morphTargetsCount=dt.morphTargetsCount,vt.numClippingPlanes=dt.numClippingPlanes,vt.numIntersection=dt.numClipIntersection,vt.vertexAlphas=dt.vertexAlphas,vt.vertexTangents=dt.vertexTangents,vt.toneMapping=dt.toneMapping}function Nu(W,dt,vt,Mt,ht){dt.isScene!==!0&&(dt=G),mt.resetTextureUnits();const Lt=dt.fog,Bt=Mt.isMeshStandardMaterial?dt.environment:null,Yt=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ks,Xt=(Mt.isMeshStandardMaterial?bt:yt).get(Mt.envMap||Bt),oe=Mt.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,ae=!!vt.attributes.tangent&&(!!Mt.normalMap||Mt.anisotropy>0),Qt=!!vt.morphAttributes.position,me=!!vt.morphAttributes.normal,be=!!vt.morphAttributes.color;let ke=Hi;Mt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ke=y.toneMapping);const Ie=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,Ae=Ie!==void 0?Ie.length:0,ne=ft.get(Mt),Le=p.state.lights;if(pt===!0&&(j===!0||W!==b)){const cn=W===b&&Mt.id===A;Et.setState(Mt,W,cn)}let xe=!1;Mt.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Le.state.version||ne.outputColorSpace!==Yt||ht.isBatchedMesh&&ne.batching===!1||!ht.isBatchedMesh&&ne.batching===!0||ht.isBatchedMesh&&ne.batchingColor===!0&&ht.colorTexture===null||ht.isBatchedMesh&&ne.batchingColor===!1&&ht.colorTexture!==null||ht.isInstancedMesh&&ne.instancing===!1||!ht.isInstancedMesh&&ne.instancing===!0||ht.isSkinnedMesh&&ne.skinning===!1||!ht.isSkinnedMesh&&ne.skinning===!0||ht.isInstancedMesh&&ne.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&ne.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&ne.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&ne.instancingMorph===!1&&ht.morphTexture!==null||ne.envMap!==Xt||Mt.fog===!0&&ne.fog!==Lt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Et.numPlanes||ne.numIntersection!==Et.numIntersection)||ne.vertexAlphas!==oe||ne.vertexTangents!==ae||ne.morphTargets!==Qt||ne.morphNormals!==me||ne.morphColors!==be||ne.toneMapping!==ke||ne.morphTargetsCount!==Ae)&&(xe=!0):(xe=!0,ne.__version=Mt.version);let Tn=ne.currentProgram;xe===!0&&(Tn=Xo(Mt,dt,ht));let gs=!1,An=!1,lo=!1;const Ue=Tn.getUniforms(),Ln=ne.uniforms;if(lt.useProgram(Tn.program)&&(gs=!0,An=!0,lo=!0),Mt.id!==A&&(A=Mt.id,An=!0),gs||b!==W){lt.buffers.depth.getReversed()&&W.reversedDepth!==!0&&(W._reversedDepth=!0,W.updateProjectionMatrix()),Ue.setValue(z,"projectionMatrix",W.projectionMatrix),Ue.setValue(z,"viewMatrix",W.matrixWorldInverse);const _n=Ue.map.cameraPosition;_n!==void 0&&_n.setValue(z,$.setFromMatrixPosition(W.matrixWorld)),st.logarithmicDepthBuffer&&Ue.setValue(z,"logDepthBufFC",2/(Math.log(W.far+1)/Math.LN2)),(Mt.isMeshPhongMaterial||Mt.isMeshToonMaterial||Mt.isMeshLambertMaterial||Mt.isMeshBasicMaterial||Mt.isMeshStandardMaterial||Mt.isShaderMaterial)&&Ue.setValue(z,"isOrthographic",W.isOrthographicCamera===!0),b!==W&&(b=W,An=!0,lo=!0)}if(ht.isSkinnedMesh){Ue.setOptional(z,ht,"bindMatrix"),Ue.setOptional(z,ht,"bindMatrixInverse");const cn=ht.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Ue.setValue(z,"boneTexture",cn.boneTexture,mt))}ht.isBatchedMesh&&(Ue.setOptional(z,ht,"batchingTexture"),Ue.setValue(z,"batchingTexture",ht._matricesTexture,mt),Ue.setOptional(z,ht,"batchingIdTexture"),Ue.setValue(z,"batchingIdTexture",ht._indirectTexture,mt),Ue.setOptional(z,ht,"batchingColorTexture"),ht._colorsTexture!==null&&Ue.setValue(z,"batchingColorTexture",ht._colorsTexture,mt));const Un=vt.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&Pt.update(ht,vt,Tn),(An||ne.receiveShadow!==ht.receiveShadow)&&(ne.receiveShadow=ht.receiveShadow,Ue.setValue(z,"receiveShadow",ht.receiveShadow)),Mt.isMeshGouraudMaterial&&Mt.envMap!==null&&(Ln.envMap.value=Xt,Ln.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),Mt.isMeshStandardMaterial&&Mt.envMap===null&&dt.environment!==null&&(Ln.envMapIntensity.value=dt.environmentIntensity),An&&(Ue.setValue(z,"toneMappingExposure",y.toneMappingExposure),ne.needsLights&&ku(Ln,lo),Lt&&Mt.fog===!0&&rt.refreshFogUniforms(Ln,Lt),rt.refreshMaterialUniforms(Ln,Mt,F,O,p.state.transmissionRenderTarget[W.id]),Ga.upload(z,Bc(ne),Ln,mt)),Mt.isShaderMaterial&&Mt.uniformsNeedUpdate===!0&&(Ga.upload(z,Bc(ne),Ln,mt),Mt.uniformsNeedUpdate=!1),Mt.isSpriteMaterial&&Ue.setValue(z,"center",ht.center),Ue.setValue(z,"modelViewMatrix",ht.modelViewMatrix),Ue.setValue(z,"normalMatrix",ht.normalMatrix),Ue.setValue(z,"modelMatrix",ht.matrixWorld),Mt.isShaderMaterial||Mt.isRawShaderMaterial){const cn=Mt.uniformsGroups;for(let _n=0,rr=cn.length;_n<rr;_n++){const ji=cn[_n];se.update(ji,Tn),se.bind(ji,Tn)}}return Tn}function ku(W,dt){W.ambientLightColor.needsUpdate=dt,W.lightProbe.needsUpdate=dt,W.directionalLights.needsUpdate=dt,W.directionalLightShadows.needsUpdate=dt,W.pointLights.needsUpdate=dt,W.pointLightShadows.needsUpdate=dt,W.spotLights.needsUpdate=dt,W.spotLightShadows.needsUpdate=dt,W.rectAreaLights.needsUpdate=dt,W.hemisphereLights.needsUpdate=dt}function zu(W){return W.isMeshLambertMaterial||W.isMeshToonMaterial||W.isMeshPhongMaterial||W.isMeshStandardMaterial||W.isShadowMaterial||W.isShaderMaterial&&W.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(W,dt,vt){const Mt=ft.get(W);Mt.__autoAllocateDepthBuffer=W.resolveDepthBuffer===!1,Mt.__autoAllocateDepthBuffer===!1&&(Mt.__useRenderToTexture=!1),ft.get(W.texture).__webglTexture=dt,ft.get(W.depthTexture).__webglTexture=Mt.__autoAllocateDepthBuffer?void 0:vt,Mt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(W,dt){const vt=ft.get(W);vt.__webglFramebuffer=dt,vt.__useDefaultFramebuffer=dt===void 0};const Ou=z.createFramebuffer();this.setRenderTarget=function(W,dt=0,vt=0){T=W,C=dt,R=vt;let Mt=!0,ht=null,Lt=!1,Bt=!1;if(W){const Xt=ft.get(W);if(Xt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(z.FRAMEBUFFER,null),Mt=!1;else if(Xt.__webglFramebuffer===void 0)mt.setupRenderTarget(W);else if(Xt.__hasExternalTextures)mt.rebindTextures(W,ft.get(W.texture).__webglTexture,ft.get(W.depthTexture).__webglTexture);else if(W.depthBuffer){const Qt=W.depthTexture;if(Xt.__boundDepthTexture!==Qt){if(Qt!==null&&ft.has(Qt)&&(W.width!==Qt.image.width||W.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(W)}}const oe=W.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Bt=!0);const ae=ft.get(W).__webglFramebuffer;W.isWebGLCubeRenderTarget?(Array.isArray(ae[dt])?ht=ae[dt][vt]:ht=ae[dt],Lt=!0):W.samples>0&&mt.useMultisampledRTT(W)===!1?ht=ft.get(W).__webglMultisampledFramebuffer:Array.isArray(ae)?ht=ae[vt]:ht=ae,x.copy(W.viewport),M.copy(W.scissor),P=W.scissorTest}else x.copy(N).multiplyScalar(F).floor(),M.copy(X).multiplyScalar(F).floor(),P=tt;if(vt!==0&&(ht=Ou),lt.bindFramebuffer(z.FRAMEBUFFER,ht)&&Mt&&lt.drawBuffers(W,ht),lt.viewport(x),lt.scissor(M),lt.setScissorTest(P),Lt){const Xt=ft.get(W.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Xt.__webglTexture,vt)}else if(Bt){const Xt=dt;for(let oe=0;oe<W.textures.length;oe++){const ae=ft.get(W.textures[oe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+oe,ae.__webglTexture,vt,Xt)}}else if(W!==null&&vt!==0){const Xt=ft.get(W.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Xt.__webglTexture,vt)}A=-1},this.readRenderTargetPixels=function(W,dt,vt,Mt,ht,Lt,Bt,Yt=0){if(!(W&&W.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=ft.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&Bt!==void 0&&(Xt=Xt[Bt]),Xt){lt.bindFramebuffer(z.FRAMEBUFFER,Xt);try{const oe=W.textures[Yt],ae=oe.format,Qt=oe.type;if(!st.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}dt>=0&&dt<=W.width-Mt&&vt>=0&&vt<=W.height-ht&&(W.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Yt),z.readPixels(dt,vt,Mt,ht,Ht.convert(ae),Ht.convert(Qt),Lt))}finally{const oe=T!==null?ft.get(T).__webglFramebuffer:null;lt.bindFramebuffer(z.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(W,dt,vt,Mt,ht,Lt,Bt,Yt=0){if(!(W&&W.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=ft.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&Bt!==void 0&&(Xt=Xt[Bt]),Xt)if(dt>=0&&dt<=W.width-Mt&&vt>=0&&vt<=W.height-ht){lt.bindFramebuffer(z.FRAMEBUFFER,Xt);const oe=W.textures[Yt],ae=oe.format,Qt=oe.type;if(!st.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const me=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,me),z.bufferData(z.PIXEL_PACK_BUFFER,Lt.byteLength,z.STREAM_READ),W.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Yt),z.readPixels(dt,vt,Mt,ht,Ht.convert(ae),Ht.convert(Qt),0);const be=T!==null?ft.get(T).__webglFramebuffer:null;lt.bindFramebuffer(z.FRAMEBUFFER,be);const ke=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await bh(z,ke,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,me),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Lt),z.deleteBuffer(me),z.deleteSync(ke),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(W,dt=null,vt=0){const Mt=Math.pow(2,-vt),ht=Math.floor(W.image.width*Mt),Lt=Math.floor(W.image.height*Mt),Bt=dt!==null?dt.x:0,Yt=dt!==null?dt.y:0;mt.setTexture2D(W,0),z.copyTexSubImage2D(z.TEXTURE_2D,vt,0,0,Bt,Yt,ht,Lt),lt.unbindTexture()};const Bu=z.createFramebuffer(),Gu=z.createFramebuffer();this.copyTextureToTexture=function(W,dt,vt=null,Mt=null,ht=0,Lt=null){Lt===null&&(ht!==0?(No("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Lt=ht,ht=0):Lt=0);let Bt,Yt,Xt,oe,ae,Qt,me,be,ke;const Ie=W.isCompressedTexture?W.mipmaps[Lt]:W.image;if(vt!==null)Bt=vt.max.x-vt.min.x,Yt=vt.max.y-vt.min.y,Xt=vt.isBox3?vt.max.z-vt.min.z:1,oe=vt.min.x,ae=vt.min.y,Qt=vt.isBox3?vt.min.z:0;else{const Un=Math.pow(2,-ht);Bt=Math.floor(Ie.width*Un),Yt=Math.floor(Ie.height*Un),W.isDataArrayTexture?Xt=Ie.depth:W.isData3DTexture?Xt=Math.floor(Ie.depth*Un):Xt=1,oe=0,ae=0,Qt=0}Mt!==null?(me=Mt.x,be=Mt.y,ke=Mt.z):(me=0,be=0,ke=0);const Ae=Ht.convert(dt.format),ne=Ht.convert(dt.type);let Le;dt.isData3DTexture?(mt.setTexture3D(dt,0),Le=z.TEXTURE_3D):dt.isDataArrayTexture||dt.isCompressedArrayTexture?(mt.setTexture2DArray(dt,0),Le=z.TEXTURE_2D_ARRAY):(mt.setTexture2D(dt,0),Le=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,dt.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,dt.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,dt.unpackAlignment);const xe=z.getParameter(z.UNPACK_ROW_LENGTH),Tn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),gs=z.getParameter(z.UNPACK_SKIP_PIXELS),An=z.getParameter(z.UNPACK_SKIP_ROWS),lo=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ie.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ie.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,oe),z.pixelStorei(z.UNPACK_SKIP_ROWS,ae),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Qt);const Ue=W.isDataArrayTexture||W.isData3DTexture,Ln=dt.isDataArrayTexture||dt.isData3DTexture;if(W.isDepthTexture){const Un=ft.get(W),cn=ft.get(dt),_n=ft.get(Un.__renderTarget),rr=ft.get(cn.__renderTarget);lt.bindFramebuffer(z.READ_FRAMEBUFFER,_n.__webglFramebuffer),lt.bindFramebuffer(z.DRAW_FRAMEBUFFER,rr.__webglFramebuffer);for(let ji=0;ji<Xt;ji++)Ue&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ft.get(W).__webglTexture,ht,Qt+ji),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ft.get(dt).__webglTexture,Lt,ke+ji)),z.blitFramebuffer(oe,ae,Bt,Yt,me,be,Bt,Yt,z.DEPTH_BUFFER_BIT,z.NEAREST);lt.bindFramebuffer(z.READ_FRAMEBUFFER,null),lt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ht!==0||W.isRenderTargetTexture||ft.has(W)){const Un=ft.get(W),cn=ft.get(dt);lt.bindFramebuffer(z.READ_FRAMEBUFFER,Bu),lt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Gu);for(let _n=0;_n<Xt;_n++)Ue?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Un.__webglTexture,ht,Qt+_n):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Un.__webglTexture,ht),Ln?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,cn.__webglTexture,Lt,ke+_n):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,cn.__webglTexture,Lt),ht!==0?z.blitFramebuffer(oe,ae,Bt,Yt,me,be,Bt,Yt,z.COLOR_BUFFER_BIT,z.NEAREST):Ln?z.copyTexSubImage3D(Le,Lt,me,be,ke+_n,oe,ae,Bt,Yt):z.copyTexSubImage2D(Le,Lt,me,be,oe,ae,Bt,Yt);lt.bindFramebuffer(z.READ_FRAMEBUFFER,null),lt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ln?W.isDataTexture||W.isData3DTexture?z.texSubImage3D(Le,Lt,me,be,ke,Bt,Yt,Xt,Ae,ne,Ie.data):dt.isCompressedArrayTexture?z.compressedTexSubImage3D(Le,Lt,me,be,ke,Bt,Yt,Xt,Ae,Ie.data):z.texSubImage3D(Le,Lt,me,be,ke,Bt,Yt,Xt,Ae,ne,Ie):W.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Lt,me,be,Bt,Yt,Ae,ne,Ie.data):W.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Lt,me,be,Ie.width,Ie.height,Ae,Ie.data):z.texSubImage2D(z.TEXTURE_2D,Lt,me,be,Bt,Yt,Ae,ne,Ie);z.pixelStorei(z.UNPACK_ROW_LENGTH,xe),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Tn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,gs),z.pixelStorei(z.UNPACK_SKIP_ROWS,An),z.pixelStorei(z.UNPACK_SKIP_IMAGES,lo),Lt===0&&dt.generateMipmaps&&z.generateMipmap(Le),lt.unbindTexture()},this.initRenderTarget=function(W){ft.get(W).__webglFramebuffer===void 0&&mt.setupRenderTarget(W)},this.initTexture=function(W){W.isCubeTexture?mt.setTextureCube(W,0):W.isData3DTexture?mt.setTexture3D(W,0):W.isDataArrayTexture||W.isCompressedArrayTexture?mt.setTexture2DArray(W,0):mt.setTexture2D(W,0),lt.unbindTexture()},this.resetState=function(){C=0,R=0,T=null,lt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}}const gt=Math.PI*2,Vt=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Ut=(i,t,e)=>i+(t-i)*e,re=(i,t,e)=>{const n=Vt((e-i)/(t-i));return n*n*(3-2*n)},Go=(i,t,e)=>{const n=Vt((e-i)/(t-i));return n*n*n*(n*(n*6-15)+10)},ze=(i,t,e,n)=>Ut(i,t,1-Math.exp(-e*n)),ds=(i,t)=>(i%t+t)%t,qs=i=>(i=(i+Math.PI)%gt,i<0&&(i+=gt),i-Math.PI);function ri(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}class wn{constructor(t){this.seed=t>>>0,this.next=ri(this.seed)}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)%t.length]}chance(t){return this.next()<t}sign(){return this.next()<.5?-1:1}fork(t=0){return new wn(this.seed*1664525+1013904223+t*2654435761>>>0)}}function To(i,t,e=0){let n=Math.imul(i|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,2147483647);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}const Q0=i=>i*i*i*(i*(i*6-15)+10);function yu(i,t,e=0){const n=Math.floor(i),s=Math.floor(t),o=i-n,a=t-s,r=Q0(o),l=Q0(a),c=To(n,s,e),u=To(n+1,s,e),h=To(n,s+1,e),f=To(n+1,s+1,e);return Ut(Ut(c,u,r),Ut(h,f,r),l)}function qn(i,t,e=0,n=4,s=.5,o=2){let a=.5,r=1,l=0,c=0;for(let u=0;u<n;u++)l+=a*yu(i*r,t*r,e+u*101),c+=a,a*=s,r*=o;return l/c}function E2(i,t,e,n,s,o){const a=s-e,r=o-n,l=i-e,c=t-n,u=a*a+r*r,h=u>1e-9?Vt((l*a+c*r)/u):0,f=i-(e+a*h),d=t-(n+r*h);return{d:Math.hypot(f,d),t:h,cx:e+a*h,cz:n+r*h}}function sr(i,t,e){let n=1/0,s=0,o=0,a=0,r=0,l=0;const c=[];for(let u=0;u<e.length-1;u++){const h=Math.hypot(e[u+1][0]-e[u][0],e[u+1][1]-e[u][1]);c.push(h),l+=h}for(let u=0;u<e.length-1;u++){const h=E2(i,t,e[u][0],e[u][1],e[u+1][0],e[u+1][1]);h.d<n&&(n=h.d,s=(r+h.t*c[u])/l,o=h.cx,a=h.cz),r+=c[u]}return{d:n,t:s,cx:o,cz:a}}const Ge=i=>new Tt(i);function sn(i,t,e,n=new Tt){return n.copy(i).lerp(t,Vt(e))}new Z;new Z;new Z;new _t;const td=Math.PI/180,C2=[{t:0,zenith:"#050a1c",horizon:"#111c3c",below:"#060a18",sun:"#b7ccff",sunI:0,ambSky:"#21345f",ambGround:"#0b1120",fog:"#0b1326",exposure:1.02,waterDeep:"#04131c",waterShallow:"#0e2c3a"},{t:4.4,zenith:"#0a1230",horizon:"#272c56",below:"#0c1128",sun:"#ff9c6b",sunI:.1,ambSky:"#2c3866",ambGround:"#12141f",fog:"#1c2340",exposure:1.02,waterDeep:"#061724",waterShallow:"#10303f"},{t:5.8,zenith:"#1c3872",horizon:"#e8825f",below:"#2a2b50",sun:"#ff9e68",sunI:.6,ambSky:"#5c6ea6",ambGround:"#38323d",fog:"#8d707e",exposure:1.02,waterDeep:"#08243a",waterShallow:"#24526c"},{t:6.8,zenith:"#33619f",horizon:"#ffb072",below:"#65618c",sun:"#ffb26a",sunI:2.1,ambSky:"#8b9fce",ambGround:"#5c514d",fog:"#d5a384",exposure:1,waterDeep:"#0a3148",waterShallow:"#2c6478"},{t:8.4,zenith:"#2e72bb",horizon:"#f0c896",below:"#8fa6c2",sun:"#ffddb0",sunI:2.75,ambSky:"#a2c2ea",ambGround:"#7c7761",fog:"#cfc4b8",exposure:.95,waterDeep:"#0a3a4e",waterShallow:"#2f7188"},{t:12.5,zenith:"#1c5db7",horizon:"#a2cdf0",below:"#89b3d6",sun:"#fff3dd",sunI:3.15,ambSky:"#a8ccf4",ambGround:"#8f9078",fog:"#b4d4ea",exposure:.9,waterDeep:"#083a54",waterShallow:"#3183a0"},{t:16.2,zenith:"#2464b2",horizon:"#e6cfae",below:"#88a4c8",sun:"#ffe7c2",sunI:2.95,ambSky:"#9fc2ec",ambGround:"#8b8b72",fog:"#c8d2da",exposure:.92,waterDeep:"#0a3a52",waterShallow:"#2f7890"},{t:18.2,zenith:"#1d3c7c",horizon:"#ffa85c",below:"#4c5a92",sun:"#ffb45f",sunI:2.85,ambSky:"#8a9bd0",ambGround:"#7f6a58",fog:"#d79f78",exposure:.93,waterDeep:"#0a3248",waterShallow:"#306c82"},{t:19.2,zenith:"#1e2c66",horizon:"#ff7d52",below:"#3d3566",sun:"#ff8a52",sunI:1.9,ambSky:"#7276ad",ambGround:"#554759",fog:"#b87e7c",exposure:1.03,waterDeep:"#092a42",waterShallow:"#36587a"},{t:19.9,zenith:"#101a48",horizon:"#5c5494",below:"#201f40",sun:"#ff8068",sunI:.5,ambSky:"#3f4b85",ambGround:"#232236",fog:"#444676",exposure:1.06,waterDeep:"#071d32",waterShallow:"#224266"},{t:20.8,zenith:"#060d24",horizon:"#19264e",below:"#0a0f22",sun:"#c0b9ff",sunI:0,ambSky:"#253564",ambGround:"#101424",fog:"#131a34",exposure:1.05,waterDeep:"#051421",waterShallow:"#0e2c40"},{t:24,zenith:"#050a1c",horizon:"#111c3c",below:"#060a18",sun:"#b7ccff",sunI:0,ambSky:"#21345f",ambGround:"#0b1120",fog:"#0b1326",exposure:1.02,waterDeep:"#04131c",waterShallow:"#0e2c3a"}],ed=new Map;function pi(i){let t=ed.get(i);return t||(t=new Tt(i),ed.set(i,t)),t}const Fi=C2.map(i=>({...i,zenith:pi(i.zenith),horizon:pi(i.horizon),below:pi(i.below),sun:pi(i.sun),ambSky:pi(i.ambSky),ambGround:pi(i.ambGround),fog:pi(i.fog),waterDeep:pi(i.waterDeep),waterShallow:pi(i.waterShallow)})),Zr={clear:{cloud:.2,rain:0,snow:0,fog:35e-5,sunMul:1,ambMul:1,windMul:.75,skyTint:"#ffffff",fogTint:"#ffffff"},overcast:{cloud:.84,rain:0,snow:0,fog:.0022,sunMul:.34,ambMul:1.04,windMul:1.15,skyTint:"#9aa7b8",fogTint:"#b7c2cf",tintAmt:.62},rain:{cloud:1,rain:1,snow:0,fog:.0044,sunMul:.17,ambMul:.82,windMul:1.4,skyTint:"#5f6f82",fogTint:"#8c9aa8",tintAmt:.8},snow:{cloud:.9,rain:0,snow:1,fog:.0048,sunMul:.42,ambMul:1.28,windMul:.95,skyTint:"#b3c2d4",fogTint:"#e6ecf2",tintAmt:.72}};new Tt("#8c98a7");new Tt("#c3ccd4");new Tt("#aebac8");function R2(i){i=(i%24+24)%24;let t=Fi[0],e=Fi[Fi.length-1];for(let s=0;s<Fi.length-1;s++)if(i>=Fi[s].t&&i<=Fi[s+1].t){t=Fi[s],e=Fi[s+1];break}const n=re(t.t,e.t,i);return{a:t,b:e,s:n}}function P2(){const i={time:17.4,weather:"clear",windLevel:.55,season:0,sunDir:new Z,moonDir:new Z,lightDir:new Z(.5,.5,.4),lightColor:new Tt(1,.9,.75),lightIntensity:2.6,moonColor:new Tt("#9fb9ff"),ambientSky:new Tt("#aab6d6"),ambientGround:new Tt("#7d6a55"),ambientIntensity:.95,fogColor:new Tt("#e8c4a0"),fogDensity:.0011,skyZenith:new Tt("#3b63a1"),skyHorizon:new Tt("#ffc282"),skyBelow:new Tt("#a98a7c"),sunColor:new Tt("#ffb969"),sunsetColor:new Tt("#ff8a50"),sunVisual:new Tt("#fff0d0"),waterDeep:new Tt("#0c3448"),waterShallow:new Tt("#346e82"),exposure:.99,night:0,daylight:1,golden:.2,stars:0,cloudCover:.2,rain:0,snow:0,fogAmount:35e-5,wetness:0,snowCover:0,wind:.45,cloudSpeed:1,storm:0,wTargets:Zr.clear,wCur:{cloud:.2,rain:0,snow:0,fog:35e-5,sunMul:1,ambMul:1,windMul:.75},sunsetAmount:0,frameEvents:{hourChanged:!1}};i.setWeather=e=>{Zr[e]&&(i.wTargets=Zr[e])};const t=55e-5;return i.update=(e,n=null)=>{n!==null&&(i.time=n);const s=i.time,{a:o,b:a,s:r}=R2(s),l=i.wTargets,c=i.wCur;c.cloud=ze(c.cloud,l.cloud,.55,e),c.rain=ze(c.rain,l.rain,.7,e),c.snow=ze(c.snow,l.snow,.5,e),c.fog=ze(c.fog,l.fog,.5,e),c.sunMul=ze(c.sunMul,l.sunMul,.55,e),c.ambMul=ze(c.ambMul,l.ambMul,.55,e),c.windMul=ze(c.windMul,l.windMul,.6,e),i.cloudCover=c.cloud,i.rain=Vt(c.rain,0,1),i.snow=Vt(c.snow,0,1),i.fogAmount=c.fog,i.wetness=ze(i.wetness,Vt(i.rain*1+i.cloudCover*.18,0,1),.55,e);const u=i.snow>.15?Vt(i.snow,0,1):0;i.snowCover=ze(i.snowCover,u,u>i.snowCover?.22:.12,e),i.storm=Vt((c.cloud-.5)/.5,0,1)*Vt(1.15-o.sunI*.25,.55,1);const h=(s-6)/12*Math.PI,f=Math.PI*(s-6)/12,d=Math.sin(h)*62*td;i.sunDir.set(Math.cos(d)*Math.cos(f),Math.sin(d),Math.cos(d)*Math.sin(f)).normalize();const v=-Math.sin(h)*54*td;i.moonDir.set(Math.cos(v)*Math.cos(f+Math.PI),Math.sin(v),Math.cos(v)*Math.sin(f+Math.PI)).normalize();const g=i.sunDir.y;i.daylight=re(-.12,.1,g),i.night=1-re(-.14,.06,g),i.stars=re(-.02,-.2,g)*(1-i.cloudCover*.85),i.golden=Math.exp(-Math.pow(g/.24,2))*re(-.1,.05,g),i.lamp=1-re(-.06,.14,g),i.windowGlow=1-re(0,.24,g),i.skyZenith.lerpColors(o.zenith,a.zenith,r),i.skyHorizon.lerpColors(o.horizon,a.horizon,r),i.skyBelow.lerpColors(o.below,a.below,r),i.sunColor.lerpColors(o.sun,a.sun,r),i.ambientSky.lerpColors(o.ambSky,a.ambSky,r),i.ambientGround.lerpColors(o.ambGround,a.ambGround,r),i.fogColor.lerpColors(o.fog,a.fog,r),i.waterDeep.lerpColors(o.waterDeep,a.waterDeep,r),i.waterShallow.lerpColors(o.waterShallow,a.waterShallow,r);const p=Ut(o.sunI,a.sunI,r),w=Ut(o.exposure,a.exposure,r),_=(l.tintAmt??0)*Vt(i.cloudCover,0,1),y=new Tt(l.skyTint||"#ffffff"),E=Ut(1,.16,i.night),C=y.clone().multiplyScalar(E*(.75+.25*i.daylight));i.skyZenith.lerp(C,_*.8),i.skyHorizon.lerp(C.clone().lerp(new Tt("#e8eef5"),.25*i.snow).multiplyScalar(Ut(1,.22,i.night)),_*.85);const R=new Tt(l.fogTint||"#ffffff").multiplyScalar(Ut(1,.22,i.night));i.fogColor.lerp(R,_*.8),i.sunsetColor.copy(i.skyHorizon).lerp(new Tt("#ff8a4a"),.55*i.golden);const T=re(-.03,.1,g),A=p*i.daylight*c.sunMul,b=.62*i.night*(1-i.cloudCover*.78)*Ut(.7,1,re(.1,.5,i.moonDir.y));T>.02||b<.02?(i.lightDir.copy(i.sunDir),i.lightColor.copy(i.sunColor),i.lightIntensity=A+b*.3,T<=.02&&(i.lightDir.copy(i.moonDir),i.lightColor.copy(i.moonColor),i.lightIntensity=b)):b>A?(i.lightDir.copy(i.moonDir),i.lightColor.copy(i.moonColor),i.lightIntensity=b):(i.lightDir.copy(i.sunDir),i.lightColor.copy(i.sunColor),i.lightIntensity=A),i.ambientIntensity=(.34+.62*i.daylight)*c.ambMul*(1+i.snow*.22)*(1-i.cloudCover*.1),i.ambientSky.multiplyScalar(Ut(.72,1,i.daylight)),i.sunVisual.copy(i.sunColor).lerp(new Tt("#fff6e6"),.6-i.golden*.35),i.fogDensity=t+i.fogAmount+i.night*4e-4+i.snow*.0012,i.golden=Vt(i.golden,0,1),i.sunsetAmount=Vt(i.golden*.95+re(.25,0,g)*i.daylight*.3,0,1),i.exposure=w*(1+i.storm*.05+i.snow*.06-i.night*.02);const x=.9+.1*Math.sin(i.time*7.3)+.05*Math.sin(i.time*17.1);return i.wind=Vt((.18+i.windLevel*.95)*c.windMul*x,.05,2.2),i.cloudSpeed=.55+i.wind*1.15,i},i.update(0),i}const D2=[{id:"clear",label:"Clear Skies",icon:"☀"},{id:"overcast",label:"Overcast",icon:"☁"},{id:"rain",label:"Rain & Mist",icon:"☂"},{id:"snow",label:"Snowfall",icon:"❄"}];function Ze(i,t=i){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function Ci(i,{srgb:t=!0,repeat:e=[1,1],anisotropy:n=8}={}){const s=new Ei(i);return s.wrapS=s.wrapT=Do,s.repeat.set(e[0],e[1]),s.colorSpace=t?Ve:Rn,s.anisotropy=n,s.needsUpdate=!0,s}function oo(i,t=2){const e=i.width,n=i.height,s=i.getContext("2d").getImageData(0,0,e,n).data,o=new Uint8Array(e*n*4),a=(l,c)=>(l=(l%e+e)%e,c=(c%n+n)%n,s[(c*e+l)*4]/255);for(let l=0;l<n;l++)for(let c=0;c<e;c++){const u=(a(c+1,l)-a(c-1,l))*t,h=(a(c,l+1)-a(c,l-1))*t;let f=-u,d=h,m=1;const v=Math.hypot(f,d,m);f/=v,d/=v,m/=v;const g=(l*e+c)*4;o[g]=(f*.5+.5)*255,o[g+1]=(d*.5+.5)*255,o[g+2]=(m*.5+.5)*255,o[g+3]=255}const r=new ou(o,e,n,zn);return r.wrapS=r.wrapT=Do,r.colorSpace=Rn,r.generateMipmaps=!0,r.minFilter=xi,r.magFilter=bn,r.anisotropy=4,r.needsUpdate=!0,r}function ao(i,t,e,n,s,o=.15,a=.5,r=2){for(let l=0;l<e;l++){i.globalAlpha=o*(.35+n()*.65),i.fillStyle=s[Math.floor(n()*s.length)];const c=n()*t,u=n()*t,h=Ut(a,r,n());i.beginPath(),i.arc(c,u,h,0,gt),i.fill()}i.globalAlpha=1}function I2(i){const e=ri(i),n=Ze(512),s=n.getContext("2d"),o=Ze(512),a=o.getContext("2d");s.fillStyle="#8a7c69",s.fillRect(0,0,512,512),a.fillStyle="#2a2a2a",a.fillRect(0,0,512,512);const r=6,l=512/r,c=4,u=512/c,h=["#d8c8aa","#cfbea0","#dccdb1","#c8b696","#d4c2a4","#e0d2b8","#c3b192"];for(let d=0;d<r;d++){const m=d%2*(u/2)-(d%2?u:0);for(let v=0;v<c+(d%2?2:1);v++){const g=m+v*u,p=d*l,w=.86+e()*.14,_=h[Math.floor(e()*h.length)];s.fillStyle=_,s.globalAlpha=.96,s.beginPath(),s.roundRect(g+3,p+3,u-6,l-6,5),s.fill(),s.globalAlpha=1;const y=s.createLinearGradient(g,p,g,p+l);y.addColorStop(0,"rgba(255,255,255,0.16)"),y.addColorStop(1,"rgba(50,35,20,0.12)"),s.fillStyle=y,s.fillRect(g+4,p+4,u-8,l-8),s.globalAlpha=.25;for(let C=0;C<10;C++)s.fillStyle=e()>.5?"#f4e7cf":"#7a6c5a",s.fillRect(g+5+e()*(u-14),p+5+e()*(l-10),2+e()*12,1+e()*2);s.globalAlpha=1;const E=Math.floor(160+w*70);a.fillStyle=`rgb(${E},${E},${E})`,a.beginPath(),a.roundRect(g+4,p+4,u-8,l-8,6),a.fill()}}ao(s,512,500,e,["#6f6252","#f1e2c8","#8f816c"],.12,.6,2.2);const f=s.createLinearGradient(0,512*.6,0,512);return f.addColorStop(0,"rgba(70,55,40,0)"),f.addColorStop(1,"rgba(70,55,40,0.16)"),s.fillStyle=f,s.fillRect(0,0,512,512),{map:Ci(n),normalMap:oo(o,2.6)}}function L2(i){const e=ri(i),n=Ze(256),s=n.getContext("2d"),o=Ze(256),a=o.getContext("2d");s.fillStyle="#e9e2d6",s.fillRect(0,0,256,256),a.fillStyle="#808080",a.fillRect(0,0,256,256);for(let r=0;r<260;r++){const l=e()*256,c=e()*256,u=8+e()*36,h=s.createRadialGradient(l,c,0,l,c,u),f=e()>.5;h.addColorStop(0,f?"rgba(130,110,90,0.10)":"rgba(255,250,240,0.14)"),h.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=h,s.fillRect(l-u,c-u,u*2,u*2);const d=a.createRadialGradient(l,c,0,l,c,u);d.addColorStop(0,f?"rgba(40,40,40,0.12)":"rgba(220,220,220,0.12)"),d.addColorStop(1,"rgba(128,128,128,0)"),a.fillStyle=d,a.fillRect(l-u,c-u,u*2,u*2)}return ao(s,256,200,e,["#a99b87","#fff8ea"],.08,.4,1.2),{map:Ci(n),normalMap:oo(o,1)}}function U2(i){const e=ri(i),n=Ze(512),s=n.getContext("2d");s.fillStyle="#8fa262",s.fillRect(0,0,512,512);for(let o=0;o<90;o++){const a=e()*512,r=e()*512,l=20+e()*70,c=s.createRadialGradient(a,r,0,a,r,l),u=e()>.45;c.addColorStop(0,u?"rgba(190,200,120,0.22)":"rgba(72,96,50,0.25)"),c.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=c,s.fillRect(a-l,r-l,l*2,l*2)}for(let o=0;o<9e3;o++){const a=e()*512,r=e()*512,l=2+e()*6,c=-Math.PI/2+(e()-.5)*1.1;s.strokeStyle=["#6f8a48","#a8b56c","#7e9a52","#c1c37d","#5e7b40","#d7d493"][Math.floor(e()*6)],s.globalAlpha=.25+e()*.45,s.lineWidth=.6+e()*.9,s.beginPath(),s.moveTo(a,r),s.lineTo(a+Math.cos(c)*l,r+Math.sin(c)*l),s.stroke()}return s.globalAlpha=1,ao(s,512,130,e,["#f4e6ba","#f0c6cf","#f5f0da","#e6c25b"],.65,.8,1.8),Ci(n)}function F2(i){const e=ri(i),n=Ze(512),s=n.getContext("2d"),o=Ze(512),a=o.getContext("2d");s.fillStyle="#b5aa99",s.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512);for(let r=0;r<512;r+=2){const l=Math.sin(r*.045+Math.sin(r*.013)*2.4)*.5+.5,c=e();s.fillStyle=`rgba(${Math.floor(120+l*70+c*20)},${Math.floor(108+l*60+c*15)},${Math.floor(92+l*50)},0.24)`,s.fillRect(0,r,512,2),a.fillStyle=`rgba(${Math.floor(100+l*90)},${Math.floor(100+l*90)},${Math.floor(100+l*90)},0.35)`,a.fillRect(0,r,512,2)}for(let r=0;r<130;r++){let l=e()*512,c=e()*512;s.strokeStyle=e()>.5?"rgba(70,58,46,0.35)":"rgba(235,220,196,0.28)",s.lineWidth=.8+e()*2.2,s.beginPath(),s.moveTo(l,c);for(let u=0;u<5;u++)l+=(e()-.35)*34,c+=(e()-.5)*12,s.lineTo(l,c);s.stroke()}for(let r=0;r<50;r++){const l=e()*512,c=e()*512,u=12+e()*50,h=4+e()*16;s.fillStyle=e()>.5?"rgba(80,64,50,0.20)":"rgba(220,205,180,0.18)",s.beginPath(),s.ellipse(l,c,u,h,e()*.4,0,gt),s.fill()}return ao(s,512,800,e,["#6f6255","#d8ccb8","#8c7c68"],.3,.5,2.2),{map:Ci(n),normalMap:oo(o,2.4)}}function N2(i){const e=ri(i),n=Ze(512),s=n.getContext("2d"),o=Ze(512),a=o.getContext("2d");s.fillStyle="#5b4f48",s.fillRect(0,0,512,512),a.fillStyle="#262626",a.fillRect(0,0,512,512);const r=8,l=8,c=512/l,u=512/r;for(let h=-1;h<=r;h++){const f=h&1?c/2:0;for(let d=-1;d<=l+1;d++){const m=f+d*c,v=h*u,g=.78+e()*.22,p=Math.floor(215*g+e()*25);s.fillStyle=`rgb(${p+12},${p+2},${p-8})`,s.beginPath(),s.moveTo(m+1.5,v-u*.35),s.lineTo(m+1.5,v+u*.55),s.quadraticCurveTo(m+1.5,v+u+2,m+c/2,v+u+2),s.quadraticCurveTo(m+c-1.5,v+u+2,m+c-1.5,v+u*.55),s.lineTo(m+c-1.5,v-u*.35),s.closePath(),s.fill();const w=s.createLinearGradient(0,v-u*.2,0,v+u+2);w.addColorStop(0,"rgba(255,255,255,0.22)"),w.addColorStop(.55,"rgba(255,255,255,0.02)"),w.addColorStop(.9,"rgba(0,0,0,0.22)"),w.addColorStop(1,"rgba(0,0,0,0.40)"),s.fillStyle=w,s.fill(),s.strokeStyle="rgba(30,20,15,0.45)",s.lineWidth=2,s.stroke();const _=Math.floor(120+120*g),y=a.createLinearGradient(0,v-u*.2,0,v+u+2);y.addColorStop(0,`rgb(${_-40},${_-40},${_-40})`),y.addColorStop(.5,`rgb(${_+50},${_+50},${_+50})`),y.addColorStop(.92,`rgb(${_-50},${_-50},${_-50})`),y.addColorStop(1,"rgb(20,20,20)"),a.fillStyle=y,a.beginPath(),a.moveTo(m+5,v-u*.3),a.lineTo(m+5,v+u*.5),a.quadraticCurveTo(m+5,v+u-2,m+c/2,v+u-2),a.quadraticCurveTo(m+c-5,v+u-2,m+c-5,v+u*.5),a.lineTo(m+c-5,v-u*.3),a.closePath(),a.fill()}}return ao(s,512,320,e,["#6f7c58","#3b2e28","#e6d2b4"],.14,.5,2.4),{map:Ci(n),normalMap:oo(o,2.8)}}function k2(i){const e=ri(i),n=Ze(512),s=n.getContext("2d"),o=Ze(512),a=o.getContext("2d");s.fillStyle="#5c554c",s.fillRect(0,0,512,512),a.fillStyle="#1e1e1e",a.fillRect(0,0,512,512);const r=9,l=8,c=512/l,u=512/r,h=["#b9ac97","#aa9d89","#c4b8a2","#9c9282","#b3a38e","#a7a39a","#c9bda7"];for(let f=-1;f<=r;f++){const d=f&1?c/2:0;for(let m=-1;m<=l+1;m++){const v=d+m*c+(e()-.5)*6+3,g=f*u+(e()-.5)*4+3,p=c-8+e()*3,w=u-7+e()*2,_=.82+e()*.25;s.fillStyle=h[Math.floor(e()*h.length)],s.beginPath(),s.roundRect(v,g,p,w,7+e()*5),s.fill();const y=s.createRadialGradient(v+p*.35,g+w*.3,1,v+p*.5,g+w*.55,p*.75);y.addColorStop(0,`rgba(255,248,232,${.2*_})`),y.addColorStop(.7,"rgba(0,0,0,0)"),y.addColorStop(1,"rgba(20,15,10,0.24)"),s.fillStyle=y,s.beginPath(),s.roundRect(v,g,p,w,8),s.fill();const E=Math.floor(150+_*85),C=a.createRadialGradient(v+p*.42,g+w*.38,2,v+p*.5,g+w*.5,p*.7);C.addColorStop(0,`rgb(${E+45},${E+45},${E+45})`),C.addColorStop(.75,`rgb(${E-30},${E-30},${E-30})`),C.addColorStop(1,"rgb(25,25,25)"),a.fillStyle=C,a.beginPath(),a.roundRect(v,g,p,w,8),a.fill()}}return ao(s,512,420,e,["#e9dfcc","#51493f","#8d806d"],.14,.4,1.8),{map:Ci(n),normalMap:oo(o,2.4)}}function z2(i){const e=ri(i),n=Ze(256),s=n.getContext("2d"),o=Ze(256),a=o.getContext("2d");s.fillStyle="#7e5a3a",s.fillRect(0,0,256,256),a.fillStyle="#808080",a.fillRect(0,0,256,256);const r=4,l=256/r;for(let c=0;c<r;c++){const u=.82+e()*.3;s.fillStyle=`rgb(${Math.floor(128*u)},${Math.floor(92*u)},${Math.floor(58*u)})`,s.fillRect(c*l+1.5,0,l-3,256),s.fillStyle="rgba(25,16,8,0.6)",s.fillRect(c*l,0,2.2,256),a.fillStyle="rgb(30,30,30)",a.fillRect(c*l,0,2.5,256);for(let h=0;h<26;h++){const f=c*l+4+e()*(l-8);s.strokeStyle=e()>.5?"rgba(50,30,15,0.28)":"rgba(230,190,140,0.20)",s.lineWidth=.6+e()*1.1,s.beginPath(),s.moveTo(f,0);for(let d=0;d<=256;d+=16)s.lineTo(f+Math.sin(d*.04+h)*3.2,d);s.stroke()}if(e()>.45){const h=c*l+l*.5,f=e()*256;for(let d=6;d>1;d-=2)s.strokeStyle="rgba(45,28,14,0.4)",s.beginPath(),s.ellipse(h,f,d,d*1.8,0,0,gt),s.stroke();a.fillStyle="rgba(30,30,30,0.5)",a.beginPath(),a.ellipse(h,f,5,9,0,0,gt),a.fill()}}return{map:Ci(n),normalMap:oo(o,1.5)}}function O2(i){const e=ri(i),n=Ze(256),s=n.getContext("2d");s.fillStyle="#9a9a9a",s.fillRect(0,0,256,256);for(let o=0;o<2600;o++){const a=e()*256,r=e()*256,l=20+e()*120,c=Math.floor(80+e()*150);s.strokeStyle=`rgba(${c},${c},${c},${.12+e()*.25})`,s.lineWidth=.5+e()*1.4,s.beginPath(),s.moveTo(r,a),s.lineTo(r+l,a+(e()-.5)*2),s.stroke()}return Ci(n,{srgb:!1,repeat:[2,2]})}function Sa(i,t,e=64,n=16){const s=Ze(e,16),o=s.getContext("2d");for(let a=0;a<e;a+=n)o.fillStyle=a/n%2===0?i:t,o.fillRect(a,0,n,16);o.fillStyle="rgba(0,0,0,0.08)";for(let a=0;a<16;a+=4)o.fillRect(0,a,e,1);return Ci(s,{repeat:[1,1]})}function B2(i=3){const e=ri(i),n=Ze(128),s=n.getContext("2d");s.clearRect(0,0,128,128);const o=s.createRadialGradient(128/2,128/2,2,128/2,128/2,128/2);o.addColorStop(0,"rgba(255,255,255,0.95)"),o.addColorStop(.45,"rgba(255,255,255,0.55)"),o.addColorStop(.8,"rgba(255,255,255,0.12)"),o.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=o,s.fillRect(0,0,128,128);for(let r=0;r<26;r++){const l=e()*gt,c=e()*128*.28,u=128/2+Math.cos(l)*c,h=128/2+Math.sin(l)*c,f=128*(.1+e()*.2),d=s.createRadialGradient(u,h,0,u,h,f);d.addColorStop(0,"rgba(255,255,255,0.25)"),d.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=d,s.fillRect(u-f,h-f,f*2,f*2)}const a=new Ei(n);return a.colorSpace=Rn,a}const ja="'Cormorant Garamond', 'Noto Serif SC', 'Noto Serif CJK SC', 'Source Han Serif SC', 'Songti SC', 'STSong', 'SimSun', Georgia, serif",G2=i=>/[\u3400-\u9fff]/.test(i||"");function nd(i="en"){const t=i==="zh",e=1024,n=Ze(e),s=n.getContext("2d"),o=e/2,a=e/2;s.clearRect(0,0,e,e);const r=s.createRadialGradient(o,a-80,40,o,a,500);r.addColorStop(0,"#1f4654"),r.addColorStop(.55,"#112d39"),r.addColorStop(1,"#08151d"),s.fillStyle=r,s.beginPath(),s.arc(o,a,500,0,gt),s.fill(),s.save(),s.translate(o,a);for(let h=0;h<180;h++)s.rotate(gt/180),s.strokeStyle=h%2?"rgba(230,200,130,0.055)":"rgba(0,0,0,0.10)",s.lineWidth=2,s.beginPath(),s.moveTo(150,0),s.lineTo(475,0),s.stroke();s.restore();const l=(h,f,d,m=[])=>{s.save(),s.strokeStyle=d,s.lineWidth=f,s.setLineDash(m),s.beginPath(),s.arc(o,a,h,0,gt),s.stroke(),s.restore()};l(494,12,"#e3b86a"),l(474,3,"#b88b43"),l(418,4,"#caa25c"),l(296,8,"#c49a52"),l(282,2,"#8a6b3a"),l(196,3,"#b68d4e"),s.save(),s.translate(o,a);for(let h=0;h<60;h++){const f=h%5===0;s.save(),s.rotate(h/60*gt),s.fillStyle=f?"#f7dfa6":"rgba(238,211,158,0.82)",s.fillRect(-(f?5:2),-468,f?10:4,f?44:22),s.restore()}s.restore(),H2(s,o,a,304,60,10,"rgba(214,174,104,0.65)");const c=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];s.textAlign="center",s.textBaseline="middle";for(let h=0;h<12;h++){const f=h/12*gt-Math.PI/2,d=352;s.save(),s.translate(o+Math.cos(f)*d,a+Math.sin(f)*d),s.fillStyle="#f8e4b8",s.shadowColor="rgba(0,0,0,0.65)",s.shadowBlur=8,s.shadowOffsetY=4,s.font=h===0?"bold 76px Georgia, serif":"bold 68px Georgia, serif",s.fillText(c[h],0,2),s.restore()}for(let h=0;h<12;h++){const f=(h+.5)/12*gt-Math.PI/2;s.save(),s.translate(o+Math.cos(f)*392,a+Math.sin(f)*392),s.rotate(f+Math.PI/2),s.strokeStyle="rgba(222,184,112,0.8)",s.lineWidth=4,s.lineCap="round",s.beginPath(),s.moveTo(-22,0),s.quadraticCurveTo(0,-24,22,0),s.stroke(),s.beginPath(),s.arc(0,10,6,0,gt),s.fillStyle="rgba(230,196,128,0.85)",s.fill(),s.restore()}s.save(),s.translate(o,a-232),s.fillStyle="#e8c98e",s.textAlign="center",t?(s.font=`600 40px ${ja}`,"letterSpacing"in s&&(s.letterSpacing="10px"),s.fillText("奥蕾莉亚",5,0)):(s.font="600 34px Georgia, serif",s.fillText("A U R E L I A",0,0)),"letterSpacing"in s&&(s.letterSpacing="0px"),s.restore(),s.save(),s.translate(o,a+238),s.fillStyle="rgba(232,201,142,0.9)",s.textAlign="center",t?(s.font=`500 26px ${ja}`,"letterSpacing"in s&&(s.letterSpacing="3px"),s.fillText("天穹时辰仪 · 始于 1887",0,0)):(s.font="italic 25px Georgia, serif",s.fillText("Horologium Caeleste · MDCCCLXXXVII",0,0)),"letterSpacing"in s&&(s.letterSpacing="0px"),s.restore(),s.save(),s.translate(o,a);for(let h=0;h<16;h++)s.rotate(gt/16),s.fillStyle=h%2?"rgba(214,174,104,0.55)":"rgba(150,110,60,0.5)",s.beginPath(),s.moveTo(132,-6),s.lineTo(168,0),s.lineTo(132,6),s.closePath(),s.fill();s.strokeStyle="#c8a05c",s.lineWidth=4,s.beginPath(),s.arc(0,0,100,0,gt),s.stroke(),s.restore();const u=new Ei(n);return u.colorSpace=Ve,u.anisotropy=8,u}function H2(i,t,e,n,s,o,a){i.save(),i.translate(t,e),i.strokeStyle=a,i.lineWidth=3;for(let r=0;r<s;r++)i.save(),i.rotate(r/s*gt),i.beginPath(),i.moveTo(0,-304),i.lineTo(0,-304-(r%2?o*.6:o)),i.stroke(),i.restore();i.restore()}function id(i,t,e="#22302f",n="#f1d9a3",s="en"){const o=s==="zh"||G2(i),a=512,r=160,l=Ze(a,r),c=l.getContext("2d"),u=c.createLinearGradient(0,0,0,r);u.addColorStop(0,e),u.addColorStop(1,"#0f1818"),c.fillStyle=u,c.fillRect(0,0,a,r),c.strokeStyle=n,c.lineWidth=4,c.strokeRect(9,9,a-18,r-18),c.lineWidth=1.5,c.strokeRect(17,17,a-34,r-34);for(const[f,d]of[[17,17],[a-17,17],[17,r-17],[a-17,r-17]])c.fillStyle=n,c.beginPath(),c.arc(f,d,4,0,gt),c.fill();if(c.fillStyle=n,c.textAlign="center",c.textBaseline="middle",o){const f=Math.max(1,[...i].length),d=Math.min(62,Math.floor(440/f));if(c.font=`700 ${d}px ${ja}`,"letterSpacing"in c&&(c.letterSpacing=`${Math.max(3,Math.round(d*.14))}px`),c.fillText(i,a/2+2,t?r*.41:r*.52),"letterSpacing"in c&&(c.letterSpacing="0px"),t){const m=Math.max(1,[...t].length),v=Math.min(25,Math.floor(430/m));c.font=`500 ${v}px ${ja}`,"letterSpacing"in c&&(c.letterSpacing="2px"),c.fillStyle="rgba(241,217,163,0.86)",c.fillText(t,a/2+1,r*.765),"letterSpacing"in c&&(c.letterSpacing="0px")}}else c.font=`600 ${i.length>11?46:58}px Georgia, serif`,c.fillText(i,a/2,t?r*.43:r*.52),t&&(c.font="italic 24px Georgia, serif",c.fillStyle="rgba(241,217,163,0.82)",c.fillText(t,a/2,r*.74));const h=new Ei(l);return h.colorSpace=Ve,h.anisotropy=8,h}function $r(i,t,e="clock"){const o=Ze(256,160),a=o.getContext("2d");if(a.fillStyle=i,a.fillRect(0,0,256,160),a.fillStyle=t,a.fillRect(0,160*.72,256,160*.28),a.fillRect(0,0,256*.14,160),a.strokeStyle="rgba(255,235,190,0.85)",a.lineWidth=6,a.beginPath(),a.arc(256*.56,160*.45,30,0,gt),a.stroke(),a.fillStyle="rgba(255,235,190,0.9)",e==="clock")a.fillRect(256*.56-3,160*.45-20,6,22),a.fillRect(256*.56+2,160*.45-3,17,6);else{a.beginPath();for(let l=0;l<8;l++){const c=l/8*gt;a.lineTo(256*.56+Math.cos(c)*20,160*.45+Math.sin(c)*20),a.lineTo(256*.56+Math.cos(c+gt/16)*8,160*.45+Math.sin(c+gt/16)*8)}a.closePath(),a.fill()}const r=new Ei(o);return r.colorSpace=Ve,r}function V2(){const i=I2(101),t=L2(102),e=F2(103),n=N2(104),s=k2(105),o=z2(106),a=O2(107),r=U2(108),l=B2(109),c=nd(),u=(y,E,C)=>{const R=y.clone();return R.repeat.set(E,C),R.needsUpdate=!0,R},h=(y,E,C)=>{const R=y.clone();return R.repeat.set(E,C),R.needsUpdate=!0,R},f=y=>new Sn(y),d={};d.stone=f({map:u(i.map,2.4,1.1),normalMap:h(i.normalMap,2.4,1.1),normalScale:new wt(.8,.8),roughness:.9,metalness:.02,color:16777215}),d.stoneDark=f({map:u(i.map,2.4,1.1),normalMap:h(i.normalMap,2.4,1.1),roughness:.86,metalness:.04,color:10328736}),d.stoneWarm=f({map:u(i.map,2,1),normalMap:h(i.normalMap,2,1),roughness:.9,metalness:.02,color:15780258}),d.plasterCream=f({map:t.map,normalMap:t.normalMap,roughness:.92,metalness:0,color:15983554}),d.plasterRose=f({map:t.map,normalMap:t.normalMap,roughness:.92,color:15119264}),d.plasterSage=f({map:t.map,normalMap:t.normalMap,roughness:.92,color:12043428}),d.plasterBlue=f({map:t.map,normalMap:t.normalMap,roughness:.92,color:11058380}),d.plasterOchre=f({map:t.map,normalMap:t.normalMap,roughness:.92,color:15254139}),d.plasterLilac=f({map:t.map,normalMap:t.normalMap,roughness:.92,color:12759238}),d.plasterWhite=f({map:t.map,normalMap:t.normalMap,roughness:.9,color:16052194}),d.brick=f({map:u(i.map,2.8,1.4),normalMap:h(i.normalMap,2.8,1.4),roughness:.9,color:13072989});const m=y=>f({map:n.map,normalMap:n.normalMap,normalScale:new wt(1.1,1.1),roughness:.66,metalness:.06,color:y});d.roofRed=m(10236452),d.roofTerracotta=m(11882025),d.roofTeal=m(1795683),d.roofSlate=m(3819100),d.roofPlum=m(5910347),d.roofOchre=m(11233828);const v=y=>{const E=y.clone();return E.flatShading=!0,E.needsUpdate=!0,E};for(const[y,E]of[["roofRed",10236452],["roofTerracotta",11882025],["roofTeal",1795683],["roofSlate",3819100],["roofPlum",5910347],["roofOchre",11233828]])d[y+"Flat"]=v(d[y]);d.cobble=f({map:u(s.map,1,1),normalMap:h(s.normalMap,1,1),roughness:.86,metalness:.02,color:16116955}),d.cobbleDark=f({map:u(s.map,1,1),normalMap:h(s.normalMap,1,1),roughness:.82,metalness:.04,color:11118765}),d.wood=f({map:o.map,normalMap:o.normalMap,roughness:.78,metalness:0,color:13148277}),d.woodLight=f({map:o.map,normalMap:o.normalMap,roughness:.8,color:14859660}),d.woodDark=f({map:o.map,normalMap:o.normalMap,roughness:.75,color:4863271}),d.woodRed=f({map:o.map,normalMap:o.normalMap,roughness:.8,color:9064250}),d.rock=f({map:u(e.map,2,2),normalMap:h(e.normalMap,2,2),normalScale:new wt(1.3,1.3),roughness:.96,metalness:0,vertexColors:!0}),d.rockPlain=f({map:e.map,normalMap:e.normalMap,roughness:.95,color:10195074}),d.grass=f({map:r,roughness:.97,metalness:0,vertexColors:!0}),d.brass=f({color:13673042,metalness:1,roughness:.32,roughnessMap:a,envMapIntensity:1.2}),d.brassPolished=f({color:15121778,metalness:1,roughness:.16,roughnessMap:a,envMapIntensity:1.4}),d.brassDark=f({color:9333813,metalness:.95,roughness:.5,roughnessMap:a,envMapIntensity:.9}),d.copper=f({color:13662792,metalness:1,roughness:.24,roughnessMap:a,envMapIntensity:1.3}),d.copperAged=f({color:5216648,metalness:.55,roughness:.62,roughnessMap:a,envMapIntensity:.8}),d.bronze=f({color:8807226,metalness:.88,roughness:.46,roughnessMap:a,envMapIntensity:.95}),d.iron=f({color:2830391,metalness:.72,roughness:.62,roughnessMap:a,envMapIntensity:.7}),d.ironLight=f({color:5002334,metalness:.7,roughness:.55,roughnessMap:a,envMapIntensity:.8}),d.steel=f({color:10134701,metalness:.96,roughness:.34,roughnessMap:a,envMapIntensity:1.1}),d.steelDark=f({color:4739677,metalness:.9,roughness:.42,roughnessMap:a,envMapIntensity:.9}),d.gold=f({color:15778410,metalness:1,roughness:.2,envMapIntensity:1.35}),d.paintedTeal=f({color:2054751,metalness:.38,roughness:.48,roughnessMap:a,envMapIntensity:.8}),d.paintedRed=f({color:9383719,metalness:.34,roughness:.5,roughnessMap:a,envMapIntensity:.7}),d.paintedCream=f({color:15193776,metalness:.25,roughness:.55,envMapIntensity:.6}),d.paintedGreen=f({color:3103301,metalness:.36,roughness:.48,envMapIntensity:.7}),d.rubber=f({color:1711134,metalness:.1,roughness:.88}),d.leather=f({color:5321759,roughness:.82,metalness:0}),d.paper=f({color:15918532,roughness:.9,metalness:0}),d.glass=new Ff({color:10406868,metalness:0,roughness:.06,transparent:!0,opacity:.32,envMapIntensity:1.4,side:Fe,depthWrite:!1}),d.windowWarm=f({color:2827292,roughness:.25,metalness:.1,emissive:16757596,emissiveIntensity:.15}),d.windowGold=f({color:3812636,roughness:.25,metalness:.1,emissive:16764794,emissiveIntensity:.1}),d.windowCool=f({color:1516329,roughness:.2,metalness:.2,emissive:8378856,emissiveIntensity:.25}),d.lampGlass=f({color:16773327,roughness:.2,emissive:16762219,emissiveIntensity:2}),d.lampGlassCool=f({color:14218488,roughness:.2,emissive:7329766,emissiveIntensity:1.5}),d.lampGlassRed=f({color:16765120,roughness:.2,emissive:16730666,emissiveIntensity:2}),d.bell=f({color:11767628,metalness:1,roughness:.34,envMapIntensity:1.1}),d.dial=f({map:c,emissiveMap:c,emissive:16777215,emissiveIntensity:.05,roughness:.36,metalness:.25}),d.clockHand=f({color:15980441,metalness:.95,roughness:.22,emissive:16761706,emissiveIntensity:.12,envMapIntensity:1.2}),d.awningRed=f({map:Sa("#b7453a","#f1e2c4"),roughness:.88,side:Fe}),d.awningTeal=f({map:Sa("#216a70","#f0e4c8"),roughness:.88,side:Fe}),d.awningOchre=f({map:Sa("#cf9540","#f7ecd3"),roughness:.88,side:Fe}),d.awningPlum=f({map:Sa("#75445e","#f1e4cf"),roughness:.88,side:Fe}),d.fabricCream=f({color:15787212,roughness:.92,side:Fe}),d.fabricRed=f({color:12010810,roughness:.92,side:Fe});const g=[{bg:"#1d3034",en:["THE MERIDIAN","Horologium Caeleste"],zh:["子午线旅馆","酒馆 · 茶室 · 驿宿"]},{bg:"#2a2320",en:["AETHER & CO.","Fine Clockworks"],zh:["以太铜器工坊","精密钟表 · 机械制造"]},{bg:"#3a2420",en:["THE WAYFARER","Inn & Tearoom"],zh:["旅人装备铺","云路行装 · 茶室"]},{bg:"#1e2a3a",en:["MORROW BOOKS","Maps · Charts · Fables"],zh:["莫罗书店","海图 · 星图 · 传说"]},{bg:"#262b2c",en:["BRASSWORKS","Gears & Instruments"],zh:["黄铜工匠","齿轮与仪器"]},{bg:"#1e333a",en:["CLOUDLINE","Railway Station"],zh:["云线车站","齿轨铁路 · 天空港线"]},{bg:"#1f3328",en:["BOTANICA","Glasshouse & Gardens"],zh:["植物园温室","玻璃花房与花园"]},{bg:"#1d243a",en:["OBSERVATORY","Hall of Hours"],zh:["时辰之殿","天文台 · 太阳系仪"]},{bg:"#3a2a22",en:["THE TIDY KETTLE","Tea & Provisions"],zh:["整洁茶壶","香茗与杂货"]},{bg:"#2c2c38",en:["WINDWARD","Lamps & Lanterns"],zh:["风向杂货","灯具与提灯"]},{bg:"#243038",en:["SKY HARBOR","Airship Landing"],zh:["天空港","飞艇停泊坞"]},{bg:"#1c3036",en:["AURELIA","City Above the Clouds"],zh:["奥蕾莉亚","云上之城"]}],p={en:g.map(y=>id(y.en[0],y.en[1],y.bg,"#f1d9a3","en")),zh:null},w={en:c,zh:null};d.signs=p.en.map(y=>f({map:y,emissiveMap:y,emissive:16777215,emissiveIntensity:.08,roughness:.6,metalness:.1,side:Fe})),d.signs.forEach((y,E)=>{d["sign"+E]=y}),d.flagTextures={royal:$r("#1d4e63","#d2a44e","clock"),crimson:$r("#8f3029","#e9c36a","star"),teal:$r("#1f6d6b","#f0dcc0","clock")};const _={M:d,lang:"en",textures:{stone:i,plaster:t,rock:e,tiles:n,cobble:s,wood:o,brushed:a,grass:r,smoke:l,dial:c},raw:{stone:i.map,rock:e.map,tiles:n.map,cobble:s.map,grass:r,smoke:l,dial:c,brushed:a},setLanguage(y="en"){const E=y==="zh"?"zh":"en";p[E]||(p[E]=g.map(R=>id(R[E][0],R[E][1],R.bg,"#f1d9a3",E))),w[E]||(w[E]=nd(E));for(let R=0;R<d.signs.length;R++){const T=p[E][R],A=d.signs[R];A.map!==T&&(A.map=T,A.emissiveMap=T,A.needsUpdate=!0)}const C=w[E];return d.dial.map!==C&&(d.dial.map=C,d.dial.emissiveMap=C,d.dial.needsUpdate=!0),_.lang=E,_.textures.dial=C,_.raw.dial=C,E},getLanguage(){return _.lang},update({night:y=0,wetness:E=0,snow:C=0,lamp:R=0}={}){d.windowWarm.emissiveIntensity=.08+R*4.2+y*3,d.windowGold.emissiveIntensity=.06+R*3.4+y*2.6,d.windowCool.emissiveIntensity=.12+y*2.2+R*1.2,d.lampGlass.emissiveIntensity=.15+R*7.5,d.lampGlassCool.emissiveIntensity=.2+R*5,d.lampGlassRed.emissiveIntensity=.25+R*5.5,d.clockHand.emissiveIntensity=.1+y*.9,d.dial.emissiveIntensity=.04+R*.75+y*.5;for(const T of d.signs)T.emissiveIntensity=.05+R*.75;d.cobble.roughness=Ut(.86,.36,E),d.cobbleDark.roughness=Ut(.82,.34,E),d.stone.roughness=Ut(.9,.62,E),d.stoneDark.roughness=Ut(.86,.6,E);for(const T of["roofRed","roofTerracotta","roofTeal","roofSlate","roofPlum","roofOchre","roofRedFlat","roofTerracottaFlat","roofTealFlat","roofSlateFlat","roofPlumFlat","roofOchreFlat"])d[T].roughness=Ut(.66,.3,E),d[T].color.copy(d[T].userData.baseColor||(d[T].userData.baseColor=d[T].color.clone())),C>0&&d[T].color.lerp(new Tt(14542575),C*.55);d.stone.color.set(16777215).lerp(new Tt(15199733),C*.35),d.grass.color.set(16777215).lerp(new Tt(14674414),C*.22),d.wood.roughness=Ut(.78,.5,E),d.brass.roughness=Ut(.32,.26,E),d.iron.roughness=Ut(.62,.4,E)}};return _}const pn=(()=>{const i=new URLSearchParams(typeof location<"u"?location.search:""),t=parseInt(i.get("seed")??"1847",10);return Number.isFinite(t)?t:1847})(),tn={groundY:2.8,trackRadius:35.6,waterfallBottomY:-24};function an(i){return 51+3.6*Math.sin(3*i+.7)+2.1*Math.sin(5*i+2.1)+1.25*Math.sin(9*i+.3)+.9*Math.sin(2*i-1.2)+1.2*(qn(Math.cos(i)*1.4+3.1,Math.sin(i)*1.4+7.7,pn+11,2)-.5)}const ge={cx:Math.cos(1.02)*21.2,cz:Math.sin(1.02)*21.2,angle:1.02,r:21.2,rx:6.3,rz:4.05,rot:.9,y:1.7};function Ho(i,t){const e=i-ge.cx,n=t-ge.cz,s=Math.cos(ge.rot),o=Math.sin(ge.rot),a=e*s+n*o,r=-e*o+n*s;return{u:a,v:r,q:(a/ge.rx)**2+(r/ge.rz)**2}}function ii(i,t){const e=Math.cos(ge.rot),n=Math.sin(ge.rot);return[ge.cx+i*e-t*n,ge.cz+i*n+t*e]}const jr=.78,pe=(()=>{const[i,t]=ii(ge.rx-.3,.2),e=an(jr)+2.2;return[[i,t],[i+5,t+2.5],[i+10.6,t+4.8],[i+16.2,t+6.9],[i+21.2,t+9],[Math.cos(jr+.05)*e,Math.sin(jr+.05)*e]]})(),Ys=(()=>{let i={d:1/0,x:36,z:35};for(let t=0;t<160;t++){const e=t/160,n=e*(pe.length-1),s=Math.floor(n),o=Math.min(pe.length-1,s+1),a=n-s,r=Ut(pe[s][0],pe[o][0],a),l=Ut(pe[s][1],pe[o][1],a),c=Math.hypot(r,l),u=Math.atan2(l,r),h=Math.abs(c-(an(u)-.25));h<i.d&&(i={d:h,x:r,z:l,t:e})}return{x:i.x,z:i.z,y:ge.y,t:i.t,angle:Math.atan2(i.z,i.x)}})();function hs(i,t){return sr(i,t,pe)}function Kr(i,t,e=0){const{q:n}=Ho(i,t);return n<(1+e)**2}function vi(i,t,e=.2){const{u:n,v:s}=Ho(i,t);return(n/(ge.rx+e))**2+(s/(ge.rz+e))**2<1||hs(i,t).d<1.9+e}const Ta={x:-21.5,z:-13.5,r:8.5,h:1.55};function ie(i,t){const e=Math.hypot(i,t),n=Math.atan2(t,i),s=e/an(n),o=2.8+.58*Math.sin(i*.155+.5)*Math.cos(t*.14-.3)+.75*(qn(i*.105+10,t*.105+5,pn+5,3)-.5);let a=Ut(o,2.8,re(22,12,e));const r=i-Ta.x,l=t-Ta.z,c=Math.exp(-(r*r+l*l)/(2*Ta.r**2));a+=Ta.h*c*(1-re(12,20,e)*.35),a+=.7*re(.55,.88,s)*(qn(i*.09+30,t*.09+9,pn+8,2)-.35);const{q:u}=Ho(i,t);if(u<2.2){const f=.35+.95*re(.35,1,u);a=Ut(Math.min(a,f+.15),a,re(.98,1.75,u))}const h=sr(i,t,pe).d;if(h<4.2){const f=.6+Math.max(0,a-.6)*re(1.05,4.2,h);a=Math.min(a,f)}if(a-=re(.94,1,s)*1.35,u<1.5||h<3){const f=Math.min(re(1.5,1.05,u),re(3,1.6,h));a=Ut(a,Math.min(a,ge.y-.18),f*.4)}return a}function Jr(i,t=0){const e=Vt(i,0,1),n=[[0,12.5],[.16,15],[.3,20.5],[.46,26],[.62,27],[.76,23.5],[.88,15.5],[.95,8],[1,0]];let s=0;for(let a=0;a<n.length-1;a++)if(e>=n[a][0]&&e<=n[a+1][0]){const r=(e-n[a][0])/(n[a+1][0]-n[a][0]),l=r*r*(3-2*r);s=Ut(n[a][1],n[a+1][1],l);break}const o=Math.sin(Math.PI*e);return s*=1+(.16*Math.sin(t*3+.4)+.1*Math.sin(t*7+1.1))*o,s+=2.5*Math.sin(t*5+.3)*o*(1-e*.5),s}function _i(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},a={},r=i[0].morphTargetsRelative,l=new Me;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(r!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(const u in o){const h=sd(o[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let v=0;v<a[u].length;++v)d.push(a[u][v][f]);const m=sd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function sd(i){let t,e,n,s=-1,o=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*e}const a=new t(o),r=new Te(a,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<e;m++){const v=u.getComponent(f,m);r.setComponent(f+h,m,v)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(r.gpuType=s),r}new _t;const od=new Xe,ad=new xn,rd=new Z,Qr=new Z,W2=new Z(0,1,0);function Ct(i=[0,0,0],t=[0,0,0],e=[1,1,1]){return rd.set(i[0],i[1],i[2]),ad.set(t[0],t[1],t[2],"YXZ"),od.setFromEuler(ad),typeof e=="number"?Qr.setScalar(e):Qr.set(e[0],e[1],e[2]),new _t().compose(rd,od,Qr)}function ld(i){let t=i.index?i.toNonIndexed():i.clone();for(const e of Object.keys(t.attributes))["position","normal","uv"].includes(e)||t.deleteAttribute(e);if(t.attributes.normal||t.computeVertexNormals(),!t.attributes.uv){const e=t.attributes.position.count;t.setAttribute("uv",new Te(new Float32Array(e*2),2))}return t.morphAttributes={},t}class ue{constructor(t,{castShadow:e=!0,receiveShadow:n=!0}={}){this.mats=t,this.buckets=new Map,this.castShadow=e,this.receiveShadow=n,this.count=0}add(t,e,n=null,s=null){const o=ld(t);n&&o.applyMatrix4(n);const a=e;return typeof a!="string"&&console.warn("[Builder] non-string material key",a,new Error().stack.split(`
`).slice(2,6).join(" | ")),this.buckets.has(a)||this.buckets.set(a,{list:[],materialOverride:s}),this.buckets.get(a).list.push(o),this.count++,this}addAt(t,e,n=[0,0,0],s=[0,0,0],o=[1,1,1]){return this.add(t,e,Ct(n,s,o))}box(t,e,n,s,o,a,r,l=0,c=null){const u=new U(e,n,s),h=[c?.rx??0,l,c?.rz??0],f=c?.scale??[1,1,1];return this.add(u,t,Ct([o,a,r],h,f))}boxM(t,e,n,s,o,a,r,l,c=0){const u=Ct([a,r,l],[0,c,0]);return this.add(new U(n,s,o),e,new _t().multiplyMatrices(t,u))}addM(t,e,n,s=[0,0,0],o=[0,0,0],a=[1,1,1]){const r=Ct(s,o,a);return this.add(e,n,new _t().multiplyMatrices(t,r))}cylinder(t,e,n,s,o,a,r,l,c=[0,0,0],u=[1,1,1]){return this.add(new Q(e,n,s,o),t,Ct([a,r,l],c,u))}sphere(t,e,n,s,o,a,r,l=[1,1,1]){return this.add(new St(e,n,s),t,Ct([o,a,r],[0,0,0],l))}beam(t,e,n,s,o=.2,a=o,r=!1){const l=new Z(...n),c=new Z(...s),u=l.distanceTo(c);if(u<1e-5)return this;const h=l.clone().add(c).multiplyScalar(.5),f=c.clone().sub(l).normalize(),d=new Xe().setFromUnitVectors(W2,f),m=new _t().compose(h,d,new Z(1,1,1)),v=r?new Q(o*.5,o*.5,u,8):new U(o,u,a),g=new _t().multiplyMatrices(t||new _t,m);return this.add(v,e,g)}addMerged(t,e,n=null){const s=ld(t);return n&&s.applyMatrix4(n),this.buckets.has(e)||this.buckets.set(e,{list:[],materialOverride:null}),this.buckets.get(e).list.push(s),this}build(t="static"){const e=new jt;e.name=t;for(const[n,{list:s,materialOverride:o}]of this.buckets){if(!s.length)continue;const a=_i(s,!1);for(const c of s)c.dispose();if(!a){console.warn("[Builder] merge failed for",n);continue}a.computeBoundingSphere(),a.computeBoundingBox();const r=o||this.mats[n];if(!r){console.warn("[Builder] missing material",n,new Error().stack.split(`
`).slice(2,5).join(" | "));continue}const l=new Jt(a,r);l.name=`${t}:${n}`,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.matrixAutoUpdate=!1,l.updateMatrix(),e.add(l)}return this.buckets.clear(),e}}function qi(i,t,e){const n=new Zi;n.moveTo(-i/2,0),n.lineTo(i/2,0),n.lineTo(0,t),n.closePath();const s=new ai(n,{depth:e,bevelEnabled:!1,curveSegments:1});return s.translate(0,0,-e/2),s}function vn(i,t,e=.25,n=.16,s=8,o=6){const a=[],r=[],l=[];for(let u=0;u<=o;u++){const h=u/o;for(let f=0;f<=s;f++){const d=f/s,m=(d-.5)*i,v=Math.sin(d*Math.PI)*e*(.3+.7*Math.sin(h*Math.PI*.85+.1)),g=-h*t-(1-Math.sin(d*Math.PI))*e*.55-Math.pow(h,2.2)*e*.5+v*.55;a.push(m,g,(f-0)*0),r.push(d*i*.32,h*t*.32)}}a.length=0,r.length=0;for(let u=0;u<=o;u++){const h=u/o;for(let f=0;f<=s;f++){const d=f/s,m=(d-.5)*i,v=h*t,p=Math.sin(d*Math.PI)*e*(.4+.6*Math.sin(h*Math.PI))-(1-Math.sin(d*Math.PI))*e*.55;a.push(m,p,v),r.push(d*i*.34,h*t*.34)}}for(let u=0;u<o;u++)for(let h=0;h<s;h++){const f=u*(s+1)+h,d=f+1,m=f+s+1,v=m+1;l.push(f,m,d,d,m,v)}const c=new Me;return c.setAttribute("position",new Kt(a,3)),c.setAttribute("uv",new Kt(r,2)),c.setIndex(l),c.computeVertexNormals(),c}function oc(i,t,e=.55){const n=new Zi,s=i/2;return n.moveTo(-s,0),n.lineTo(-s,t*(1-e)),n.quadraticCurveTo(-s,t*.93,0,t),n.quadraticCurveTo(s,t*.93,s,t*(1-e)),n.lineTo(s,0),n.closePath(),n}function mn(i,t,e=.08,n=.55){const s=new ai(oc(i,t,n),{depth:e,bevelEnabled:!1,curveSegments:5});return s.translate(0,0,-e/2),s}function gn(i,t,e=.12,n=.14){const s=oc(i+e*2,t+e,.6),o=oc(i,t,.6);s.holes.push(o);const a=new ai(s,{depth:n,bevelEnabled:!1,curveSegments:6});return a.translate(0,0,-n/2),a}function Vo(i,t,e=12,n="ogee"){const s=[];for(let r=0;r<=18;r++){const l=r/18;let c;n==="ogee"?(c=i*Math.pow(1-l,.72)*(1+.38*Math.sin(l*Math.PI)*(1-l)*1.8)+i*.18*Math.sin(l*Math.PI*2)*(1-l),c=Math.max(.005,c)):n==="onion"?(c=i*Math.cos(l*Math.PI*.5)**.75+i*.5*Math.sin(l*Math.PI)**2*(1-l)**2,c=Math.max(.005,c)):c=i*(1-l)**1.25+.005,s.push(new wt(c,l*t))}const a=new to(s,e);return a.computeVertexNormals(),a}function Aa(i,t,e=28,n=6){return new xt(i,t,n,e)}function X2(i=1,t=1.6){const e=[];for(let s=0;s<=16;s++){const o=s/16;let a;o<.78?a=i*(.3+.7*Math.pow(o/.78,2)):a=i*(1+.16*Math.sin((o-.78)/.22*Math.PI)),e.push(new wt(Math.max(.01,a),t*(1-o)))}return new to(e,20)}const je={grassA:Ge("#5f8240"),grassB:Ge("#8aa257"),grassDry:Ge("#b0a066"),grassLush:Ge("#4d7438"),shore:Ge("#a99a75"),lakeBed:Ge("#4e5a52"),mud:Ge("#6f6a4c"),soil:Ge("#7c6a52"),rockTop:Ge("#c8b090"),rockOchre:Ge("#e2bd90"),rockSand:Ge("#f4dcb8"),rockRust:Ge("#cf8e64"),rockUmber:Ge("#a98a70"),rockSlate:Ge("#9a9fb6"),rockGrey:Ge("#c9c0b4"),rockDeep:Ge("#7c88ac"),rockBlue:Ge("#8d9cc2")};function q2(i){const t=new jt;t.name="terrain";const e=168,n=50,s=[],o=[],a=[],r=[];for(let M=0;M<=n;M++){const P=Math.pow(M/n,.94);for(let D=0;D<=e;D++){const I=D/e*gt,O=an(I)*P,F=Math.cos(I)*O,q=Math.sin(I)*O,J=ie(F,q);s.push(F,J,q),o.push(F/7,q/7);const N=qn(F*.115+4.2,q*.115+8.1,pn+31,3),X=qn(F*.38+1.7,q*.38+2.3,pn+47,2);let tt=sn(je.grassA,je.grassB,re(.25,.75,N));tt=sn(tt,je.grassLush,re(.55,.85,qn(F*.07,q*.07,pn+61,2))*.8),tt=sn(tt,je.grassDry,re(.58,.9,N*.6+X*.5)*.75);const nt=F+21.5,pt=q+13.5,j=Math.exp(-(nt*nt+pt*pt)/(2*8.5*8.5));tt=sn(tt,Ge("#a7a760"),j*.55);const{q:k}=Ho(F,q),$=hs(F,q).d,H=Math.min(k,($+.6)/2.6);tt=sn(tt,je.shore,re(2.1,1.15,H)*.85),tt=sn(tt,je.mud,re(1.15,.92,H)*.8);const G=re(1.02,.8,k),B=re(2.2,1.3,$),et=Math.max(G,B);tt=sn(tt,je.lakeBed,et*.9);const z=re(.9,.995,P);tt=sn(tt,je.soil,z*.7),tt=sn(tt,Ge("#6e6252"),re(.965,1,P)*.65),tt.multiplyScalar(.88+X*.24),a.push(tt.r,tt.g,tt.b)}}for(let M=0;M<n;M++)for(let P=0;P<e;P++){const D=M*(e+1)+P,I=D+1,L=D+e+1,O=L+1;r.push(D,I,L,I,O,L)}const l=new Me;l.setAttribute("position",new Kt(s,3)),l.setAttribute("uv",new Kt(o,2)),l.setAttribute("color",new Kt(a,3)),l.setIndex(r),l.computeVertexNormals(),l.computeBoundingSphere();const c=new Jt(l,i.grass);c.name="terrain:top",c.receiveShadow=!0,c.castShadow=!0,c.matrixAutoUpdate=!1,t.add(c);const u=168,h=64,f=[],d=[],m=[],v=[],g=(M,P)=>Jr(M,P);for(let M=0;M<=h;M++){const P=1-M/h;for(let D=0;D<=u;D++){const I=D/u*gt,L=an(I),O=Math.cos(I),F=Math.sin(I),q=O*L,J=F*L,N=ie(q,J),X=tn.groundY+(N-tn.groundY)*re(0,.32,P);let tt=O*L*P,nt=F*L*P;const pt=g(P,I),j=Vt(pt/28,0,1.4),k=Math.pow(Math.sin(Math.PI*Vt(P,0,1)),.65),$=qn(tt*.085+13,nt*.085-8,pn+3,3),H=qn(tt*.18+40,nt*.18+17,pn+9,3),G=qn(I*2.35+7.1+Math.sin(I*5)*.35,(X-pt)*.16+2.2,pn+71,3),B=qn(I*5.6+1.3,(X-pt)*.22+5,pn+77,2);let et=X-pt,z=((G-.5)*8.6+(B-.5)*2.8+(H-.5)*3.2)*k;const K=Math.sin(et*1.05+($-.5)*5.5+I*1.5);if(z+=K*1.55*k,et+=((H-.5)*4.4+($-.5)*2.6)*k,et+=Math.sin(et*1.6+G*6)*.75*k,z-=2.2*re(.8,.92,P)*(1-re(.95,1,P))*(.35+G*1.1),z=Vt(z,-5.2,4.6),tt+=O*z,nt+=F*z,P<.22){const yt=re(.22,0,P);et-=yt*1.6}f.push(tt,et,nt),d.push(D/u*7,(N-et)*.16+P*1.2);const it=N-et,st=.5+.5*Math.sin(it*.95+$*4+H*2.5+I*3),lt=.5+.5*Math.sin(it*.33+1.7+I*4+$*2);let ct;lt<.28?ct=sn(je.rockUmber,je.rockRust,st):lt<.52?ct=sn(je.rockOchre,je.rockSand,st):lt<.78?ct=sn(je.rockSlate,je.rockUmber,st):ct=sn(je.rockGrey,je.rockOchre,st),ct=sn(ct,je.rockDeep,re(.45,.95,j)*.72),ct=sn(ct,je.rockBlue,re(.8,1.2,j)*.55);const ft=re(.9,.985,P)*re(.42,.72,H);ct=sn(ct,Ge("#5c6440"),ft*.65);const mt=re(.44,.18,G)*.42;ct.multiplyScalar((.86+H*.34)*(1-mt)),m.push(ct.r,ct.g,ct.b)}}for(let M=0;M<h;M++)for(let P=0;P<u;P++){const D=M*(u+1)+P,I=D+1,L=D+u+1,O=L+1;v.push(D,I,L,I,O,L)}{const M=new Z(f[0],f[1],f[2]),P=new Z(f[3],f[4],f[5]),D=new Z(f[(u+1)*3],f[(u+1)*3+1],f[(u+1)*3+2]),I=P.clone().sub(M).cross(D.clone().sub(M));if(I.x*1+I.z*0<0)for(let L=0;L<v.length;L+=3){const O=v[L+1];v[L+1]=v[L+2],v[L+2]=O}}const p=new Me;p.setAttribute("position",new Kt(f,3)),p.setAttribute("uv",new Kt(d,2)),p.setAttribute("color",new Kt(m,3)),p.setIndex(v),p.computeVertexNormals(),p.computeBoundingSphere();const w=i.rock.clone();w.flatShading=!0,w.vertexColors=!0,w.needsUpdate=!0;const _=new Jt(p,w);_.name="terrain:hull",_.castShadow=!0,_.receiveShadow=!0,_.matrixAutoUpdate=!1,t.add(_);const y=new ue(i),E=(()=>{let M=(pn^40503)>>>0;return()=>(M=M*1664525+1013904223>>>0,M/4294967296)})(),C=new Xe,R=new xn,T=new _t,A=new Z,b=new Z;for(let M=0;M<62;M++){const P=E()*gt,D=.52+E()*.38,I=an(P),L=Math.cos(P)*I*D,O=Math.sin(P)*I*D,F=ie(Math.cos(P)*I,Math.sin(P)*I),q=Jr(D,P),J=Math.sin(Math.PI*D),N=F-q+(E()-.5)*2*J,X=5+E()*10.5,tt=1.3+E()*2.5,nt=new te(tt,X,5+Math.floor(E()*3),3,!1),pt=nt.attributes.position;for(let j=0;j<pt.count;j++)pt.setXYZ(j,pt.getX(j)*(.75+E()*.5),pt.getY(j)*(.85+E()*.3),pt.getZ(j)*(.75+E()*.5));nt.computeVertexNormals(),R.set(Math.PI+(E()-.5)*.45,E()*gt,(E()-.5)*.45,"YXZ"),C.setFromEuler(R),A.set(L*.97,N-X*.18,O*.97),b.set(1,1,1),T.compose(A,C,b),y.add(nt,"rockPlain",T)}for(let M=0;M<30;M++){const P=E()*gt,D=an(P),I=.9+E()*.075,L=Math.cos(P)*D*I,O=Math.sin(P)*D*I,F=ie(Math.cos(P)*D,Math.sin(P)*D),q=Jr(I,P),J=new Oe(1.4+E()*2.3,1),N=J.attributes.position;for(let X=0;X<N.count;X++){const tt=N.getX(X),nt=N.getY(X),pt=N.getZ(X),j=.78+E()*.42;N.setXYZ(X,tt*j*1.25,nt*j*.85,pt*j)}J.computeVertexNormals(),R.set(E()*.5,E()*gt,E()*.5,"YXZ"),C.setFromEuler(R),A.set(L,F-q*(.55+E()*.3)+.4,O),T.compose(A,C,b.set(1,1,1)),y.add(J,"rockPlain",T)}const x=y.build("crags");return t.add(x),t}class or extends Jt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new yn;const n=this,s=e.color!==void 0?new Tt(e.color):new Tt(8355711),o=e.textureWidth||512,a=e.textureHeight||512,r=e.clipBias||0,l=e.shader||or.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,u=new zi,h=new Z,f=new Z,d=new Z,m=new _t,v=new Z(0,0,-1),g=new _e,p=new Z,w=new Z,_=new _e,y=new _t,E=this.camera,C=new Pn(o,a,{samples:c,type:Yn}),R=new Pe({name:l.name!==void 0?l.name:"unspecified",uniforms:Xi.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=C.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=y,this.material=R,this.onBeforeRender=function(T,A,b){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(b.matrixWorld),m.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),m.extractRotation(b.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(d),w.subVectors(f,v),w.reflect(h).negate(),w.add(f),E.position.copy(p),E.up.set(0,1,0),E.up.applyMatrix4(m),E.up.reflect(h),E.lookAt(w),E.far=b.far,E.updateMatrixWorld(),E.projectionMatrix.copy(b.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(E.projectionMatrix),y.multiply(E.matrixWorldInverse),y.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(E.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const M=E.projectionMatrix;_.x=(Math.sign(g.x)+M.elements[8])/M.elements[0],_.y=(Math.sign(g.y)+M.elements[9])/M.elements[5],_.z=-1,_.w=(1+M.elements[10])/M.elements[14],g.multiplyScalar(2/g.dot(_)),M.elements[2]=g.x,M.elements[6]=g.y,M.elements[10]=g.z+1-r,M.elements[14]=g.w,n.visible=!1;const P=T.getRenderTarget(),D=T.xr.enabled,I=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(C),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(A,E),T.xr.enabled=D,T.shadowMap.autoUpdate=I,T.setRenderTarget(P);const L=b.viewport;L!==void 0&&T.state.viewport(L),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return C},this.dispose=function(){C.dispose(),n.material.dispose()}}}or.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const Y2={name:"AureliaWater",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uSunDir:{value:new Z(.4,.6,.3)},uSunColor:{value:new Tt(1,.9,.7)},uDeep:{value:new Tt(799808)},uShallow:{value:new Tt(2977912)},uSkyTint:{value:new Tt(9418710)},uWind:{value:.6},uRain:{value:0},uNight:{value:0},uFogColor:{value:new Tt(12374754)},uFogDensity:{value:.0015}},vertexShader:`
    uniform mat4 textureMatrix;
    attribute vec2 aFlow;
    attribute float aEdge;
    varying vec4 vUvRef;
    varying vec3 vWorld;
    varying vec2 vFlow;
    varying float vEdge;
    varying vec2 vUv;
    #include <fog_pars_vertex>
    void main() {
      vUv = uv;
      vFlow = aFlow;
      vEdge = aEdge;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorld = wp.xyz;
      vUvRef = textureMatrix * vec4(position, 1.0);
      vec4 mvPosition = viewMatrix * wp;
      gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec3 uSunDir;
    uniform vec3 uSunColor;
    uniform vec3 uDeep;
    uniform vec3 uShallow;
    uniform vec3 uSkyTint;
    uniform float uWind;
    uniform float uRain;
    uniform float uNight;
    varying vec4 vUvRef;
    varying vec3 vWorld;
    varying vec2 vFlow;
    varying float vEdge;
    varying vec2 vUv;
    #include <fog_pars_fragment>

    float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float vnoise(vec2 p){
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }
    float waveH(vec2 p, float t) {
      float h = 0.0;
      h += 0.50 * sin(p.x * 0.62 + t * 1.05 + sin(p.y * 0.37 + t * 0.35) * 1.3);
      h += 0.26 * sin(p.y * 0.95 - t * 1.35 + sin(p.x * 0.51 - t * 0.3) * 1.2);
      h += 0.14 * sin((p.x + p.y) * 1.9 + t * 2.2);
      h += 0.08 * sin((p.x - p.y) * 3.1 - t * 2.9);
      h += 0.05 * sin(p.x * 5.3 + p.y * 2.7 + t * 4.1);
      return h;
    }
    void main() {
      vec2 p = vWorld.xz;
      float t = uTime;
      float amp = 0.22 + uWind * 0.30 + uRain * 0.25;
      float e = 0.14;
      float h0 = waveH(p, t);
      float hx = waveH(p + vec2(e, 0.0), t);
      float hz = waveH(p + vec2(0.0, e), t);
      vec3 n = normalize(vec3((h0 - hx) * amp / e, 1.0, (h0 - hz) * amp / e));

      // rain rings
      if (uRain > 0.01) {
        vec2 rc = floor(p * 0.85);
        vec2 rf = fract(p * 0.85) - 0.5;
        float ph = fract(uTime * 1.25 + hash21(rc) * 3.0);
        float ring = sin((length(rf) - ph * 0.55) * 34.0) * smoothstep(0.0, 0.18, ph) * smoothstep(1.0, 0.45, ph) * smoothstep(0.5, 0.1, length(rf));
        n.xz += normalize(rf + 1e-4) * ring * 0.26 * uRain;
        n = normalize(n);
      }

      vec3 V = normalize(cameraPosition - vWorld);
      float NdotV = clamp(dot(V, n), 0.0, 1.0);
      float fres = 0.035 + 0.93 * pow(1.0 - NdotV, 4.4);

      // reflection lookup with ripple distortion
      vec2 ruv = vUvRef.xy / vUvRef.w;
      ruv += n.xz * 0.055;
      vec3 refl = texture2D(tDiffuse, clamp(ruv, 0.002, 0.998)).rgb;

      // body colour: depth-ish gradient by edge attribute and view angle
      float depthMix = clamp(1.0 - vEdge, 0.0, 1.0);
      vec3 body = mix(uShallow, uDeep, smoothstep(0.18, 0.9, depthMix) * (0.65 + 0.35 * NdotV));
      body += uSkyTint * 0.10 * NdotV;

      // sun glints
      vec3 H = normalize(uSunDir + V);
      float spec = pow(max(dot(n, H), 0.0), 380.0) * 5.0 + pow(max(dot(n, H), 0.0), 34.0) * 0.28;
      spec *= smoothstep(-0.02, 0.12, uSunDir.y);

      // shoreline & flow foam
      float fn = vnoise(p * 2.6 + vec2(t * 0.35, -t * 0.22));
      float fn2 = vnoise(p * 5.4 - vec2(t * 0.5, t * 0.3));
      float edgeFoam = smoothstep(0.74, 0.98, vEdge + (fn - 0.5) * 0.26 + 0.05 * sin(t * 1.4 + p.x * 3.0));
      edgeFoam *= 0.55 + 0.45 * smoothstep(0.35, 0.8, fn2);
      // moving streaks along the river
      float isRiver = step(-0.5, -abs(vFlow.x + 1.0) + 0.5); // unused placeholder
      float streak = 0.0;
      if (vFlow.x >= 0.0) {
        float line = sin(vUv.y * 9.0 + sin(vFlow.x * 34.0) * 1.5 + t * 0.9) * 0.5 + 0.5;
        float flow = sin(vFlow.x * 90.0 - t * 5.0 + vUv.y * 5.0) * 0.5 + 0.5;
        streak = smoothstep(0.72, 0.97, flow * 0.65 + line * 0.35) * smoothstep(0.15, 0.85, vEdge) * (0.5 + 0.5 * fn);
      }
      float foam = clamp(edgeFoam * 0.85 + streak * 0.55, 0.0, 1.0) * (1.0 - uRain * 0.3);
      vec3 foamCol = mix(vec3(0.78, 0.88, 0.92), uSkyTint, 0.35) * (1.0 - uNight * 0.55);

      vec3 col = mix(body, refl, fres);
      col += uSunColor * spec * (1.0 - uNight * 0.6);
      col = mix(col, foamCol, foam * 0.75);
      // rain haze darkens/normalises
      col = mix(col, vec3(0.30, 0.40, 0.45), uRain * 0.12);

      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }
  `};function Z2(){const e=[],n=[],s=[],o=[],a=[];for(let l=0;l<=14;l++){const c=l/14;for(let u=0;u<=72;u++){const h=u/72*gt,f=1+.035*Math.sin(h*3+1)+.025*Math.sin(h*5+.4),d=Math.cos(h)*ge.rx*c*f,m=Math.sin(h)*ge.rz*c*f,[v,g]=ii(d,m);e.push(v,-g,0),n.push(u/72,c),s.push(-1,c),o.push(c)}}for(let l=0;l<14;l++)for(let c=0;c<72;c++){const u=l*73+c,h=u+1,f=u+72+1,d=f+1;a.push(u,f,h,h,f,d)}const r=new Me;return r.setAttribute("position",new Kt(e,3)),r.setAttribute("uv",new Kt(n,2)),r.setAttribute("aFlow",new Kt(s,2)),r.setAttribute("aEdge",new Kt(o,1)),r.setIndex(a),r.computeVertexNormals(),r}function $2(){const i=[];for(let r=0;r<pe.length-1;r++){const[l,c]=pe[r],[u,h]=pe[r+1],f=Math.hypot(u-l,h-c),d=Math.ceil(f/.15);for(let m=0;m<=d;m++){const v=m/d,g=Ut(l,u,v),p=Ut(c,h,v),{q:w}=Ho(g,p);w>=1.06&&i.push([g,p])}}const t=[];for(const r of i){const l=t[t.length-1];(!l||Math.hypot(r[0]-l[0],r[1]-l[1])>1)&&t.push(r)}const e=pe[pe.length-1];Math.hypot(t[t.length-1][0]-e[0],t[t.length-1][1]-e[1])>1.2&&t.push(e);const n=t[0],s=t[1][0]-n[0],o=t[1][1]-n[1],a=Math.hypot(s,o);return t.unshift([n[0]-s/a*1.6,n[1]-o/a*1.6]),t}function j2(){const i=$2(),t=new Ti(i.map(([h,f])=>new Z(h,0,f)),!1,"catmullrom",.35),e=64,n=[],s=[],o=[],a=[],r=[],l=t.getLength();for(let h=0;h<=e;h++){const f=h/e,d=t.getPointAt(f),m=t.getTangentAt(f),v=-m.z,g=m.x,p=Ut(2.65,2.15,re(0,.55,f))+re(.85,1,f)*.45;for(let w=0;w<=4;w++){const _=w/4*2-1,y=d.x+v*p*_,E=d.z+g*p*_;n.push(y,-E,0),s.push(_*.5+.5,f*l*.16),o.push(f,_),a.push(Math.abs(_))}}const c=5;for(let h=0;h<e;h++)for(let f=0;f<4;f++){const d=h*c+f,m=d+1,v=d+c,g=v+1;r.push(d,v,m,m,v,g)}const u=new Me;return u.setAttribute("position",new Kt(n,3)),u.setAttribute("uv",new Kt(s,2)),u.setAttribute("aFlow",new Kt(o,2)),u.setAttribute("aEdge",new Kt(a,1)),u.setIndex(r),u.computeVertexNormals(),u}function K2(){const i=new jt;i.name="waterfall";const t=40,e=8,n=[],s=[],o=[],a=Ys.angle,r=Math.cos(a),l=Math.sin(a),c=ge.y-.02,u=tn.waterfallBottomY,h=c-u,f=Ys.x,d=Ys.z,m=b=>{const x=c-h*Math.pow(b,1.35),M=0+7.4*Math.pow(b,.72);return{x:f+r*M,z:d+l*M,y:x,out:M}},v=-l,g=r;let p=[0],w=m(0);for(let b=0;b<=t;b++){const x=b/t,M=m(x);b>0&&p.push(p[b-1]+Math.hypot(M.x-w.x,M.y-w.y,M.z-w.z)),w=M}const _=p[t];for(let b=0;b<=t;b++){const x=b/t,M=m(x),P=Ut(2.55,1.6,Math.pow(x,.5))+.6*Math.sin(x*Math.PI);for(let D=0;D<=e;D++){const I=D/e*2-1,L=(1-I*I)*.55;n.push(M.x+v*P*I+r*L,M.y,M.z+g*P*I+l*L),s.push(I*.5+.5,p[b]/_)}}for(let b=0;b<t;b++)for(let x=0;x<e;x++){const M=b*(e+1)+x,P=M+1,D=M+e+1,I=D+1;o.push(M,D,P,P,D,I)}const y=new Me;y.setAttribute("position",new Kt(n,3)),y.setAttribute("uv",new Kt(s,2)),y.setIndex(o),y.computeVertexNormals();const E={uTime:{value:0},uSunColor:{value:new Tt(1,.9,.75)},uAmbient:{value:new Tt(.6,.75,.85)},uNight:{value:0},uRain:{value:0},uFogColor:{value:new Tt(12374754)},uFogDensity:{value:.0015}},C=new Pe({uniforms:E,transparent:!0,depthWrite:!1,side:Fe,fog:!0,vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorld;
      #include <fog_pars_vertex>
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunColor;
      uniform vec3 uAmbient;
      uniform float uNight;
      uniform float uRain;
      varying vec2 vUv;
      varying vec3 vWorld;
      #include <fog_pars_fragment>
      float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float vnoise(vec2 p){
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      void main() {
        float u = vUv.x, v = vUv.y;
        float flow = v * 6.5 - uTime * 1.55;
        float n1 = vnoise(vec2(u * 5.0, flow * 2.6));
        float n2 = vnoise(vec2(u * 11.0 + 3.0, flow * 6.0 - uTime * 0.9));
        float n3 = vnoise(vec2(u * 22.0 - 5.0, flow * 11.0 + uTime * 1.6));
        float streak = pow(clamp(n1 * 0.55 + n2 * 0.35 + n3 * 0.25, 0.0, 1.0), 1.6);
        // ends fade so the ribbon melts into mist
        float topFade = smoothstep(0.0, 0.035, v);
        float bottomFade = smoothstep(1.0, 0.86, v);
        float edgeFade = smoothstep(0.0, 0.12, u) * smoothstep(1.0, 0.88, u);
        float alpha = (0.42 + streak * 0.65) * topFade * bottomFade * edgeFade;
        // vertical velocity stretch: whiter with speed
        vec3 waterCol = mix(vec3(0.34, 0.58, 0.66), vec3(0.80, 0.93, 0.97), streak);
        waterCol = waterCol * (uAmbient * 0.9 + vec3(0.25)) + uSunColor * streak * 0.30 * (1.0 - uNight * 0.7);
        waterCol = mix(waterCol, vec3(0.72, 0.86, 0.95), uRain * 0.15);
        gl_FragColor = vec4(waterCol, clamp(alpha, 0.0, 1.0));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `}),R=new Jt(y,C);R.renderOrder=4,R.frustumCulled=!1,i.add(R);const T=C.clone();T.uniforms=Xi.clone(E),T.uniforms.uTime=E.uTime;const A=new Jt(y,T);A.scale.set(.72,.96,.86),A.position.set(r*.9,.05,l*.9),A.renderOrder=3,A.frustumCulled=!1,i.add(A);for(const b of[C,T])b.uniforms.fogColor=b.uniforms.uFogColor,b.uniforms.fogDensity=b.uniforms.uFogDensity;return{group:i,material:C,material2:T,uniforms:E,uniforms2:T.uniforms,mesh:R,mesh2:A}}function J2(i,t={}){const e=new jt;e.name="water";const n=Z2(),s=j2(),o=_i([n,s],!1);n.dispose(),s.dispose();const a=t.reflectionSize??512,r=new or(o,{clipBias:.003,textureWidth:a,textureHeight:a,shader:Y2,multisample:0});r.name="water:surface",r.material.fog=!0,r.material.side=Fe,r.material.needsUpdate=!0,r.rotation.x=-Math.PI/2,r.position.y=ge.y,r.matrixAutoUpdate=!1,r.updateMatrix(),r.renderOrder=2,r.castShadow=!1,r.receiveShadow=!1,r.material.uniforms.fogColor={value:new Tt(12374754)},r.material.uniforms.fogDensity={value:.0015};const l=r.material.uniforms;l.uFogColor=l.fogColor,l.uFogDensity={value:.0015},e.add(r);let c=1,u=0;const h=r.onBeforeRender;r.onBeforeRender=function(d,m,v){u++,!(c>1&&u%c!==0)&&h.call(this,d,m,v)};const f=K2();return e.add(f.group),{group:e,reflector:r,uniforms:l,waterfall:f,setReflectionSize(d){r.getRenderTarget().setSize(d,d)},setReflectionStride(d){c=Math.max(1,d|0)},update(d,m){l.uTime.value=d,l.uSunDir.value.copy(m.lightDir),l.uSunColor.value.copy(m.lightColor),l.uDeep.value.copy(m.waterDeep),l.uShallow.value.copy(m.waterShallow),l.uSkyTint.value.copy(m.skyHorizon),l.uWind.value=m.wind,l.uRain.value=m.rain,l.uNight.value=m.night,m.fogColor&&(l.fogColor.value.copy(m.fogColor),l.fogDensity.value=m.fogDensity,l.uFogDensity.value=m.fogDensity),f.uniforms.uTime.value=d,f.uniforms.uSunColor.value.copy(m.lightColor),f.uniforms.uAmbient.value.copy(m.ambientSky),f.uniforms.uNight.value=m.night,f.uniforms.uRain.value=m.rain,f.uniforms.uFogColor.value.copy(m.fogColor||new Tt(12374754)),f.uniforms.uFogDensity.value=m.fogDensity??.0015;const v=f.uniforms2;v.uSunColor.value.copy(m.lightColor),v.uAmbient.value.copy(m.ambientSky),v.uNight.value=m.night,v.uRain.value=m.rain,v.uFogColor.value.copy(m.fogColor||new Tt(12374754)),v.uFogDensity.value=m.fogDensity??.0015}}}const cd=31.3,dd=13.1,bu=11.15,Su=[-.48,2.02,2.95,3.7,4.12,5.35];function is(i,t,{yOff:e=.07,uvScale:n=.5,closed:s=!1,taper:o=null}={}){const a=[],r=[],l=[],c=i.length;let u=0;for(let d=0;d<c;d++){const m=i[d],v=i[(d-1+c)%c],g=i[(d+1)%c],p=d===0&&!s?m[0]:v[0],w=d===0&&!s?m[1]:v[1],_=d===c-1&&!s?m[0]:g[0],y=d===c-1&&!s?m[1]:g[1];let E=_-p,C=y-w;const R=Math.hypot(E,C)||1;E/=R,C/=R;const T=-C,A=E;d>0&&(u+=Math.hypot(m[0]-i[d-1][0],m[1]-i[d-1][1]));const b=typeof m[2]=="number"?m[2]:t,x=b*.5,M=m[0]+T*x,P=m[1]+A*x,D=m[0]-T*x,I=m[1]-A*x;a.push(M,ie(M,P)+e,P,D,ie(D,I)+e,I),r.push(0,u*n,b*n,u*n)}for(let d=0;d<c-1;d++){const m=d*2,v=m+1,g=m+2,p=m+3;l.push(m,v,g,v,p,g)}const h=new Me;if(h.setAttribute("position",new Kt(a,3)),h.setAttribute("uv",new Kt(r,2)),h.setIndex(l),h.computeVertexNormals(),h.attributes.normal.getY(0)<0){for(let d=0;d<l.length;d+=3){const m=l[d+1];l[d+1]=l[d+2],l[d+2]=m}h.setIndex(l),h.computeVertexNormals()}return h}function ss(i,t,e,n=.5,s=!1){for(let o=0;o<i.length-1;o++){const[a,r]=i[o],[l,c]=i[o+1],u=Math.hypot(l-a,c-r),h=Math.max(1,Math.ceil(u/n));for(let f=0;f<=h;f++){const d=f/h;e.push({x:Ut(a,l,d),z:Ut(r,c,d),hw:t})}}}function Q2(i){const t=new jt;t.name="paths";const e=[],n=new ue(i);{const F=[],q=[],J=[];for(let tt=0;tt<=10;tt++){const nt=tt/10*bu;for(let pt=0;pt<=96;pt++){const j=pt/96*gt,k=Math.cos(j)*nt,$=Math.sin(j)*nt;F.push(k,tn.groundY+.055,$),q.push(k*.42,$*.42)}}for(let tt=0;tt<10;tt++)for(let nt=0;nt<96;nt++){const pt=tt*97+nt,j=pt+1,k=pt+96+1,$=k+1;J.push(pt,k,j,j,k,$)}const N=new Me;if(N.setAttribute("position",new Kt(F,3)),N.setAttribute("uv",new Kt(q,2)),N.setIndex(J),N.computeVertexNormals(),N.attributes.normal.getY(0)<0){for(let tt=0;tt<J.length;tt+=3){const nt=J[tt+1];J[tt+1]=J[tt+2],J[tt+2]=nt}N.setIndex(J),N.computeVertexNormals()}const X=new Jt(N,i.cobble);X.name="plaza",X.receiveShadow=!0,t.add(X)}const s=tn.groundY+.065;for(const[L,O,F]of[[8.9,.09,"brass"],[9.15,.06,"brass"],[10.6,.16,"stoneDark"],[10.9,.2,"stoneDark"],[10.35,.07,"cobbleDark"]])n.addAt(new xt(L,O,6,96),F,[0,s+(O>.15?.02:0),0],[Math.PI/2,0,0]);for(let L=0;L<16;L++){const O=L*gt/16,F=L%2===0,q=8.95,J=F?10.2:9.7,N=new te(F?.15:.1,J-q,4),X=(q+J)/2;n.add(N,F?"brass":"stoneWarm",Ct([Math.cos(O)*X,s+.01,Math.sin(O)*X],[Math.PI/2,-O+Math.PI/2,0],[1,1,.12]))}for(let L=0;L<4;L++){const O=L*Math.PI/2;for(const F of[-1,1]){if(L===0&&F===-1)continue;const q=new U(.14,.025,3.4);n.addAt(q,"brass",[Math.cos(O)*7.65*F,s+.01,Math.sin(O)*7.65*F],[0,-O+Math.PI/2,0])}}const o=[];for(let L=0;L<=240;L++){const O=L/240*gt;o.push([Math.cos(O)*dd,Math.sin(O)*dd])}const a=[];for(let L=0;L<=300;L++){const O=L/300*gt;a.push([Math.cos(O)*cd,Math.sin(O)*cd])}let r=0,l=1e9;for(let L=0;L<a.length;L++){const[O,F]=a[L],q=hs(O,F).d;q<l&&(l=q,r=L)}let c=r,u=r;for(;hs(...a[(c-1+a.length-1)%(a.length-1)]).d<3.25;)c=(c-1+a.length-1)%(a.length-1);for(;hs(...a[(u+1)%(a.length-1)]).d<3.25;)u=(u+1)%(a.length-1);c>u&&(u+=a.length-1);const h=[];for(let L=0;L<a.length;L++){const O=(u+L)%(a.length-1);if(h.push(a[O]),L>0&&O===(c%(a.length-1)+(a.length-1))%(a.length-1))break}const f=a.length-1;{const L=[];for(let F=0;F<f;F++)L.push(hs(a[F][0],a[F][1]).d>=3.25);let O=0;for(let F=0;F<f;F++)if(!L[F]&&L[(F+1)%f]){O=(F+1)%f;break}h.length=0;for(let F=0;F<f;F++){const q=(O+F)%f;if(!L[q])break;h.push(a[q])}}const d=a[c],m=a[u%f],v=is(h,2.25,{uvScale:.5}),g=is(o,1.85,{uvScale:.5}),p=[];for(const[L,O]of[[g,"roadInner"],[v,"roadOuter"]]){const F=new Jt(L,i.cobble);F.name=O,F.receiveShadow=!0,F.castShadow=!1,t.add(F),p.push(F)}ss(o,1.05,e),ss(h,1.2,e);const w=[];for(const L of Su){const O=[];for(let N=0;N<=34;N++){const X=Ut(14.05,30.1,N/34);O.push([Math.cos(L)*X,Math.sin(L)*X])}w.push(is(O,1.7,{uvScale:.5,yOff:.08})),ss(O,.95,e)}const _=[[2.35,32.2,42],[3.35,32.2,40.2],[5.05,32.2,40.8],[4.55,32.2,42.3],[.18,32.2,42.6]];for(const[L,O,F]of _){const q=[];for(let N=0;N<=26;N++){const X=Ut(O,F,N/26),tt=.06*Math.sin(N*.45+L*3);q.push([Math.cos(L+tt)*X,Math.sin(L+tt)*X])}w.push(is(q,1.55,{uvScale:.5,yOff:.08})),ss(q,.88,e)}const y=[],E=1.16,C=.62,R=gt-.62,T=110;for(let L=0;L<=T;L++){const O=Ut(C,R,L/T),[F,q]=ii(Math.cos(O)*ge.rx*E,Math.sin(O)*ge.rz*E);y.push([F,q])}w.push(is(y,1.45,{uvScale:.5,yOff:.09})),ss(y,.84,e);{const L=y[y.length-1],O=Math.atan2(L[1],L[0]),F=[];for(let X=0;X<=10;X++){const tt=Ut(Math.hypot(L[0],L[1]),30.15,X/10);F.push([Math.cos(O)*tt,Math.sin(O)*tt])}w.push(is(F,1.5,{uvScale:.5,yOff:.085})),ss(F,.86,e);const q=y[0],J=Math.atan2(q[1],q[0]),N=[];for(let X=0;X<=14;X++){const tt=Ut(14.05,Math.hypot(q[0],q[1]),X/14);N.push([Math.cos(J)*tt,Math.sin(J)*tt])}w.push(is(N,1.5,{uvScale:.5,yOff:.085})),ss(N,.86,e)}const A=_i(w,!1);w.forEach(L=>L.dispose());const b=new Jt(A,i.cobble);b.name="spokes",b.receiveShadow=!0,t.add(b);const x=[d[0],d[1]],M=[m[0],m[1]];{const L=M[0]-x[0],O=M[1]-x[1],F=Math.hypot(L,O)||1,q=L/F*.9,J=O/F*.9;x[0]-=q,x[1]-=J,M[0]+=q,M[1]+=J}const P=Math.hypot(M[0]-x[0],M[1]-x[1]);{const L=Math.atan2(M[0]-x[0],M[1]-x[1]),O=ie(x[0],x[1])+.1,F=ie(M[0],M[1])+.1,q=Math.max(O,F)+.55,J=.38,N=Ct([x[0],q,x[1]],[0,L,0]),X=P,tt=12;for(let G=0;G<tt;G++){const B=(G+.5)/tt,et=-J*0+Math.sin(Math.PI*B)*J,z=Math.cos(Math.PI*B)*J*Math.PI/(X/tt);n.addM(N,new U(3.1,.34,X/tt+.08),"cobble",[0,et,B*X],[-Math.atan(z),0,0]);for(const K of[-1,1])n.addM(N,new U(.3,.78,X/tt+.04),"stoneWarm",[K*1.52,et+.55,B*X],[-Math.atan(z),0,0]),n.addM(N,new U(.42,.12,X/tt+.06),"stone",[K*1.52,et+.98,B*X],[-Math.atan(z),0,0])}const nt=new Zi,pt=-2.9,j=-.42,k=.12;nt.moveTo(0,pt),nt.lineTo(X,pt),nt.lineTo(X,k),nt.lineTo(0,k),nt.closePath();const $=X*.165;for(const G of[X*.28,X*.72]){const B=new ko;B.moveTo(G-$,pt),B.lineTo(G-$,j),B.absarc(G,j,$,Math.PI,0,!0),B.lineTo(G+$,pt),B.closePath(),nt.holes.push(B)}const H=new ai(nt,{depth:.36,bevelEnabled:!1,curveSegments:10});for(const G of[-1,1]){const et=-G*1.42;n.addM(N,H,"stone",[0,0,et],[0,-Math.PI/2,0])}n.addM(N,new U(2.7,2.9,.55),"stoneDark",[0,pt+1.35+.35,X*.5]);for(const G of[0,1])for(const B of[-1,1])n.addM(N,new Q(.11,.13,1.5,8),"stone",[B*1.68,.5,G*X]),n.addM(N,new St(.2,10,8),"stoneDark",[B*1.68,1.35,G*X]),n.addM(N,new St(.16,10,8),"lampGlass",[B*1.68,1.68,G*X],[0,0,0],[1,1.3,1]),n.addM(N,new te(.22,.2,8),"brass",[B*1.68,1.95,G*X]);for(let G=0;G<=12;G++){const B=G/12;e.push({x:Ut(x[0],M[0],B),z:Ut(x[1],M[1],B),hw:1.4})}}const D={v:2.7};D.A=ii(-6.3*1.19,D.v),D.B=ii(ge.rx*1.19,D.v),D.yA=ie(D.A[0],D.A[1])+.1,D.yB=ie(D.B[0],D.B[1])+.1;{const L=D.B[0]-D.A[0],O=D.B[1]-D.A[1],F=Math.hypot(L,O),q=Math.atan2(L,O),J=Math.max(D.yA,D.yB)+.42,N=Ct([D.A[0],J,D.A[1]],[0,q,0]),X=.7,tt=14;for(let nt=0;nt<tt;nt++){const pt=(nt+.5)/tt,j=Math.sin(Math.PI*pt)*X,k=Math.cos(Math.PI*pt)*X*Math.PI/(F/tt);n.addM(N,new U(2.1,.14,F/tt+.06),"woodLight",[0,j,pt*F],[-Math.atan(k),0,0]);for(const $ of[-1,1])n.addM(N,new U(.09,.6,F/tt+.06),"iron",[$*1,j+.35,pt*F],[-Math.atan(k),0,0]),n.addM(N,new U(.12,.08,F/tt+.08),"brass",[$*1,j+.92,pt*F],[-Math.atan(k),0,0])}for(let nt=0;nt<=tt;nt++){const pt=nt/tt,j=Math.sin(Math.PI*pt)*X;for(const k of[-1,1]){if(n.addM(N,new Q(.055,.065,1.02,6),"iron",[k*1.02,j+.48,pt*F]),nt<tt){const $=(nt+1)/tt,H=Math.sin(Math.PI*$)*X;n.beam(N,"iron",[k*1.02,j+.5,pt*F],[k*1.02,H+.5,$*F],.045,.045,!1)}nt%3===0&&n.addM(N,new St(.11,8,6),"brass",[k*1.02,j+1.06,pt*F])}}for(const nt of[0,1]){const pt=Math.sin(Math.PI*nt)*X;n.addM(N,new U(2.8,1.9,.85),"stoneWarm",[0,pt-.85,nt*F+(nt===0?-.35:.35)]),n.addM(N,new U(3,.2,1),"stone",[0,pt-.02,nt*F+(nt===0?-.35:.35)])}for(const nt of[0,1]){const pt=nt===0?-.5:F+.5;for(const j of[-1,1])n.addM(N,new Q(.07,.09,2.2,8),"iron",[j*1.25,1.1,pt]),n.addM(N,new St(.17,10,8),"lampGlass",[j*1.25,2.32,pt],[0,0,0],[1,1.3,1]),n.addM(N,new te(.22,.2,8),"brass",[j*1.25,2.58,pt])}for(let nt=0;nt<=14;nt++){const pt=nt/14;e.push({x:Ut(D.A[0],D.B[0],pt),z:Ut(D.A[1],D.B[1],pt),hw:1})}D.mid=[(D.A[0]+D.B[0])/2,J+X,(D.A[1]+D.B[1])/2]}const I=n.build("pathsDetail");return t.add(I),{group:t,samples:e,meshes:p,bridgeY:0,lakeFootbridge:D,outerBridge:{pA:x,pB:M},riverGapAngles:[d?Math.atan2(d[1],d[0]):0,m?Math.atan2(m[1],m[0]):0]}}const Ke=tn.trackRadius,tl=.74,tv=.34;function Mi(i){return 3.78+.26*Math.sin(2*i+.55)+.12*Math.sin(3*i+1.3)}function Co(i,t=new Z,e=0){return t.set(Math.cos(i)*Ke,Mi(i)+e,Math.sin(i)*Ke)}function ev(){const t=[];for(let r=0;r<720;r++){const l=r/720*gt,c=Math.cos(l)*Ke,u=Math.sin(l)*Ke;t.push(hs(c,u).d<3.4)}let e=0,n=0,s=-1;for(let r=0;r<720*2;r++){const l=r%720;if(t[l])s<0&&(s=r);else if(s>=0){const c=r-s;c>n&&(n=c,e=s),s=-1}}const o=(e-2)/720*gt,a=(e+n+1)/720*gt;return{a0:o,a1:a}}function nv(i){const t=new jt;t.name="railway";const e=ev(),n=new ue(i),s=260,o=gt/s;let a=e.a0+.012,r=e.a1-.012;for(let d=0;d<s;d++){const m=(d+.5)*o;if(m>a&&m<r)continue;const g=Math.cos(m)*Ke,p=Math.sin(m)*Ke,w=Ke*o+.06;n.add(new U(2.55,.32,w),"cobbleDark",Ct([g,Mi(m)-.16,p],[0,-m,0]));for(const _ of[-1.18,1.18])n.add(new U(.1,.2,w),"woodDark",Ct([g+Math.cos(m)*_,Mi(m)-.1,p+Math.sin(m)*_],[0,-m,0]))}const l=210,c=gt/l;for(let d=0;d<l;d++){const m=(d+.5)*c;if(m>a&&m<r)continue;const v=Mi(m),g=Math.cos(m)*Ke,p=Math.sin(m)*Ke,w=Ke*c+.05,_=(Mi(m+c*.5)-Mi(m-c*.5))/(Ke*c),y=-Math.atan(_);for(const E of[-tl,tl])n.add(new U(.11,.15,w),"steel",Ct([g+Math.cos(m)*E,v+.26,p+Math.sin(m)*E],[y,-m,0]));n.add(new U(.2,.14,w),"iron",Ct([g,v+.2,p],[y,-m,0]))}{const m=new U(.26,.12,.12),v=new fn(m,i.iron,300),g=new _t;let p=0;for(let w=0;w<300;w++){const _=w/300*gt;_>e.a0&&_<e.a1||(g.copy(Ct([Math.cos(_)*Ke,Mi(_)+.31,Math.sin(_)*Ke],[0,-_,0])),v.setMatrixAt(p++,g))}v.count=p,v.castShadow=!1,v.receiveShadow=!0,v.name="rackTeeth",t.add(v)}const u=68;for(let d=0;d<u;d++){const m=d/u*gt+.03;if(m>e.a0-.02&&m<e.a1+.02)continue;const v=Math.cos(m)*Ke,g=Math.sin(m)*Ke,p=Mi(m)-.3;for(const y of[-.88,.88]){const E=v+Math.cos(m)*y,C=g+Math.sin(m)*y,R=ie(E,C),T=p-.05,A=R-.45;n.beam(null,"iron",[E,T,C],[E,A,C],.17,.17,!0),n.addAt(new U(.52,.32,.52),"stoneDark",[E,R-.06,C],[0,-m,0]),n.addAt(new Q(.14,.14,.16,8),"brass",[E,T-.12,C])}n.beam(null,"iron",[v+Math.cos(m)*-.88,p-.02,g+Math.sin(m)*-.88],[v+Math.cos(m)*.88,p-.02,g+Math.sin(m)*.88],.16,.22,!1);const w=(ie(v+Math.cos(m)*.88,g+Math.sin(m)*.88)+ie(v-Math.cos(m)*.88,g-Math.sin(m)*.88))*.5-.2,_=Ut(p,w,.5);_>w+.15&&(n.beam(null,"iron",[v+Math.cos(m)*-.88,p-.15,g+Math.sin(m)*-.88],[v+Math.cos(m)*.88,_,g+Math.sin(m)*.88],.07,.07,!0),n.beam(null,"iron",[v+Math.cos(m)*.88,p-.15,g+Math.sin(m)*.88],[v+Math.cos(m)*-.88,_,g+Math.sin(m)*-.88],.07,.07,!0))}const h=Co(e.a0,new Z,0),f=Co(e.a1,new Z,0);{const d=f.x-h.x,m=f.z-h.z,v=Math.hypot(d,m),g=Math.atan2(d,m),p=Ct([h.x,h.y,h.z],[0,g,0]);for(let y=0;y<10;y++){const E=(y+.5)/10,C=Math.sin(Math.PI*E)*.22,R=Math.cos(Math.PI*E)*.22*Math.PI/(v/10);for(const T of[-1,1])n.addM(p,new U(.11,.15,v/10+.04),"steel",[T*tl,.26+C,E*v],[-Math.atan(R),0,0]),n.addM(p,new U(.16,.5,v/10+.05),"paintedRed",[T*1.35,.05+C,E*v],[-Math.atan(R),0,0]);n.addM(p,new U(2.5,.3,v/10+.05),"cobbleDark",[0,-.2+C,E*v],[-Math.atan(R),0,0])}const w=8,_=2.35;for(const y of[-1,1]){const E=y*1.42;for(let C=0;C<w;C++){const R=C/w,T=(C+1)/w,A=.2+Math.sin(Math.PI*R)*.22,b=.2+Math.sin(Math.PI*T)*.22;n.beam(p,"paintedRed",[E,A,R*v],[E,b,T*v],.2,.24,!1),n.beam(p,"paintedRed",[E,A+_,R*v],[E,b+_,T*v],.2,.2,!1),n.beam(p,"paintedRed",[E,A,R*v],[E,A+_,R*v],.11,.11,!1),n.beam(p,"paintedRed",[E,A+(C%2===0?0:_),R*v],[E,b+(C%2===0?_:0),T*v],.09,.09,!1),n.addM(p,new Q(.19,.19,.06,8),"brass",[E,A,R*v],[0,0,Math.PI/2])}n.beam(p,"paintedRed",[E,.2+_+Math.sin(Math.PI)*.22,0],[E,.2+_,v],.2,.2,!1),n.beam(p,"paintedRed",[E,.2+_,0],[E,.2+_,v],.2,.2,!1)}for(let y=0;y<=w;y++){const E=y/w,C=.2+_+Math.sin(Math.PI*E)*.22;if(n.beam(p,"iron",[-1.42,C,E*v],[1.42,C,E*v],.09,.12,!1),y<w){const R=(y+1)/w,T=.2+_+Math.sin(Math.PI*R)*.22;n.beam(p,"iron",[-1.42,C,E*v],[1.42,T,R*v],.05,.05,!1)}}for(const y of[0,1])n.addM(p,new U(3.6,3.2,1.1),"stone",[0,-1.75,y*v+(y===0?-.35:.35)]),n.addM(p,new U(3.9,.32,1.3),"stoneWarm",[0,-.1,y*v+(y===0?-.35:.35)]);for(const y of[0,1])for(const E of[-1,1])n.addM(p,new St(.15,8,6),"lampGlass",[E*1.42,2.85,y*v+(y===0?-.2:.2)]),n.addM(p,new Q(.04,.04,.35,6),"brass",[E*1.42,2.6,y*v+(y===0?-.2:.2)])}for(let d=0;d<18;d++){const m=d/18*gt+.17;if(m>e.a0-.05&&m<e.a1+.05)continue;const v=Ke+2.25,g=Math.cos(m)*v,p=Math.sin(m)*v,w=ie(g,p)-.1;n.addAt(new Q(.075,.11,3.5,7),"woodDark",[g,w+1.75,p]),n.addAt(new U(1.05,.09,.09),"woodDark",[g,w+3.1,p],[0,-m,0]);for(const _ of[-.4,-.15,.15,.4])n.addAt(new St(.055,6,5),"lampGlassCool",[g+Math.cos(m)*_,w+3.21,p+Math.sin(m)*_])}for(const d of[.42,2.45,4.2]){const m=Ke+1.75,v=Math.cos(d)*m,g=Math.sin(d)*m,p=ie(v,g)-.05;n.addAt(new Q(.06,.08,2.6,7),"iron",[v,p+1.3,g]),n.addAt(new U(.85,.2,.06),"paintedRed",[v,p+2.35,g],[0,-d+.4,.35]),n.addAt(new St(.09,8,6),"lampGlass",[v,p+2.62,g]),n.addAt(new te(.14,.14,8),"brass",[v,p+2.75,g])}return t.add(n.build("railStatic")),{group:t,gap:e,TRACK_R:Ke}}const Je=15.6,os=2.3,_o=3.56;function ud(i,t,e,n){const s=new Zi,o=i*.7;s.moveTo(-e*.5,-t),s.lineTo(e*.5,-t),s.lineTo(e*.56,o),s.lineTo(n*.5,o+(i-o)*.55),s.lineTo(0,i),s.lineTo(-n*.5,o+(i-o)*.55),s.lineTo(-e*.56,o),s.closePath();const a=new ai(s,{depth:.075,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1,curveSegments:2});return a.translate(0,0,-.0375),a}function iv(i,t={}){const e=new ue(i),n=new jt;n.name="clockTower",n.position.y=tn.groundY;const s=k=>Ct([0,0,0],[0,k*Math.PI/2,0]),o=(k,$,H,G,B=[0,0,0],et=[1,1,1])=>{e.addM(s(k),$,H,G,B,et)},a=(k,$,H,G,B,et,z,K)=>{o(k,new U(H,G,B),$,[et,z,K])};e.box("cobbleDark",13.6,.18,13.6,0,.09,0),e.box("stoneDark",11.9,.34,11.9,0,.34,0),e.box("stoneWarm",10.7,.32,10.7,0,.67,0),e.box("stone",9.7,.34,9.7,0,1,0);for(const k of[-1,1])e.box("brass",9.74,.07,.12,0,1,k*4.78),e.box("brass",.12,.07,9.74,k*4.78,1,0);const r=1.18,l=7.6,c=7.3,u=r;e.box("stoneWarm",l,c,l,0,u+c/2,0),e.box("stoneDark",l+.35,.55,l+.35,0,u+.275,0);for(const k of[-1,1])for(const $ of[-1,1]){const H=k*(l/2-.1),G=$*(l/2-.1);e.box("stone",1.05,c,1.05,H,u+c/2,G),e.box("stone",1.28,.42,1.28,H,u+.35,G),e.box("stone",1.22,.34,1.22,H,u+c-.2,G),e.box("brass",1.1,.08,1.1,H,u+3.1,G),e.box("brass",1.1,.08,1.1,H,u+5.6,G)}e.box("stone",l+.45,.28,l+.45,0,u+c-.35,0),e.box("stoneDark",l+.85,.42,l+.85,0,u+c+.21,0),e.box("brass",l+.9,.1,l+.9,0,u+c+.47,0);for(let k=0;k<4;k++){a(k,"woodDark",5.6,.42,.12,0,u+c-.85,l/2+.06);for(let $=-3;$<=3;$++)o(k,new U(.28,.3,.1),"brass",[$*.8,u+c-.85,l/2+.13])}for(let k=0;k<4;k++)for(const $ of[-1,1])a(k,"stone",.44,c-.9,.3,$*2.95,u+c/2-.05,l/2+.1),a(k,"stone",.62,.26,.42,$*2.95,u+.55,l/2+.12);const h=l/2;for(let k=0;k<4;k++){for(let G=0;G<4;G++){const B=r-G*.29,et=.29;a(k,G%2?"stone":"stoneWarm",3.9-G*.12,et+.02,.55,0,B-et/2,h+.5+G*.55)}for(const G of[-1,1])a(k,"stoneDark",.42,1.35,2.6,G*2.08,.67,h+1.18),a(k,"stone",.56,.22,2.75,G*2.08,1.44,h+1.18),o(k,new St(.24,10,8),"brass",[G*2.08,1.72,h+2.42]),o(k,new Q(.07,.09,2.5,8),"iron",[G*2.08,2.3,h+2.42]),o(k,new U(.42,.06,.42),"iron",[G*2.08,3.52,h+2.42]),o(k,new St(.19,10,8),"lampGlass",[G*2.08,3.72,h+2.42],[0,0,0],[1,1.25,1]),o(k,new te(.24,.22,8),"brass",[G*2.08,3.98,h+2.42]);const $=2.15,H=3.35;o(k,mn($,H,.22,.62),"woodDark",[0,r,h+.02]);for(const G of[-1,1])a(k,"brass",.1,2.25,.06,G*.5,r+1.12,h+.16),a(k,"brass",.86,.1,.06,G*.5,r+.55,h+.16),a(k,"brass",.86,.1,.06,G*.5,r+1.85,h+.16),o(k,new St(.075,8,6),"gold",[G*.2,r+1.3,h+.22]),o(k,new Q(.035,.035,.34,8),"gold",[G*.14,r+1.28,h+.22]);o(k,mn($-.5,.62,.05,.6),"windowWarm",[0,r+2.74,h+.08]);for(let G=-2;G<=2;G++)a(k,"woodDark",.055,.62,.06,G*.33,r+3,h+.13);o(k,gn($,H,.3,.42),"stone",[0,r,h+.06]),a(k,"stoneDark",.42,.55,.5,0,r+H+.2,h+.27),o(k,new St(.17,10,8),"gold",[0,r+H+.22,h+.55]);for(const G of[-1,1])o(k,new Q(.18,.24,3.5,10),"stone",[G*($/2+.62),r+1.75,h+.32]),a(k,"stone",.62,.26,.62,G*($/2+.62),r+.14,h+.32),a(k,"stone",.62,.24,.62,G*($/2+.62),r+3.55,h+.32),a(k,"brass",.1,.1,.55,G*($/2+.95),r+2.75,h+.26),a(k,"iron",.28,.06,.28,G*($/2+.95),r+2.62,h+.52),o(k,new St(.17,10,8),"lampGlass",[G*($/2+.95),r+2.42,h+.52],[0,0,0],[1,1.2,1]),o(k,new te(.22,.2,8),"brass",[G*($/2+.95),r+2.2,h+.52],[Math.PI,0,0]);o(k,qi(4.6,1.05,.7),"stone",[0,r+H+.72,h+.18],[0,0,0]),a(k,"stoneDark",5.1,.22,1,0,r+H+.68,h+.25),o(k,new Q(.36,.36,.12,20),"brass",[0,r+H+1.22,h+.56],[Math.PI/2,0,0]),o(k,new Q(.24,.24,.15,20),"gold",[0,r+H+1.22,h+.58],[Math.PI/2,0,0]);for(const G of[-1,1]){const B=G*1.85,et=r+5.05;o(k,mn(.86,1.72,.06,.62),"windowWarm",[B,et,h+.05]),o(k,gn(.86,1.72,.16,.2),"stone",[B,et,h+.08]),a(k,"woodDark",.07,1.55,.07,B,et+.82,h+.14),a(k,"woodDark",.86,.07,.07,B,et+.88,h+.14),a(k,"stoneDark",1.35,.18,.36,B,et-.12,h+.16),a(k,"woodRed",1.15,.26,.3,B,et-.34,h+.3);for(let z=-2;z<=2;z++)o(k,new St(.13,6,5),z%2?"awningPlum":"awningRed",[B+z*.22,et-.16,h+.34]),o(k,new St(.11,6,5),"paintedGreen",[B+z*.22+.05,et-.22,h+.26])}}const f=6.4,d=r+c+.5,m=21.7,v=m-d;e.box("plasterCream",f,v,f,0,d+v/2,0);const g=f/2;for(const k of[-1,1])for(const $ of[-1,1]){const H=k*(g-.02),G=$*(g-.02);e.box("stone",.82,v,.82,H,d+v/2,G);for(let B=d+.7;B<m-.4;B+=1.55)e.box("stoneDark",.94,.34,.94,H,B,G),e.box("brass",.86,.07,.86,H,B+.24,G);e.box("stone",1.06,.42,1.06,H,d+.35,G),e.box("stone",1.02,.42,1.02,H,m-.25,G)}e.box("stone",f+.5,.36,f+.5,0,d+.2,0),e.box("brass",f+.56,.09,f+.56,0,d+.44,0),e.box("stone",f+.55,.4,f+.55,0,12.62,0),e.box("brass",f+.62,.1,f+.62,0,12.9,0),e.box("stone",f+.5,.32,f+.5,0,18.8,0),e.box("brass",f+.56,.09,f+.56,0,19,0),e.box("stoneDark",f+1.15,.42,f+1.15,0,21.25,0),e.box("stone",f+1.55,.4,f+1.55,0,21.66,0),e.box("brass",f+1.6,.1,f+1.6,0,21.9,0);for(let k=-3;k<=3;k++)e.box("stone",.34,.3,.5,k*1.05,21.25,f/2+.6),e.box("stone",.34,.3,.5,k*1.05,21.25,-f/2-.6),e.box("stone",.5,.3,.34,f/2+.6,21.25,k*1.05),e.box("stone",.5,.3,.34,-f/2-.6,21.25,k*1.05);for(let k=0;k<4;k++){a(k,"stoneWarm",5.75,5.75,.34,0,Je,g+.17),a(k,"stoneDark",6.05,.3,.46,0,Je+2.92,g+.2),a(k,"stoneDark",6.05,.3,.46,0,Je-2.92,g+.2),a(k,"stoneDark",.3,5.75,.46,-2.88,Je,g+.2),a(k,"stoneDark",.3,5.75,.46,2.88,Je,g+.2),o(k,new Dn(os+.12,64),"stoneDark",[0,Je,g+.345]),o(k,new Dn(os,64),"dial",[0,Je,_o+.02]),o(k,Aa(os+.1,.12,64,8),"brass",[0,Je,_o+.04]),o(k,Aa(os+.36,.055,64,6),"brassPolished",[0,Je,_o+0]);for(const $ of[-1,1])for(const H of[-1,1])o(k,new Q(.24,.24,.12,16),"brass",[$*2.42,Je+H*2.42,g+.42],[Math.PI/2,0,0]),o(k,new Q(.11,.11,.16,12),"gold",[$*2.42,Je+H*2.42,g+.46],[Math.PI/2,0,0]),o(k,new xt(.54,.035,6,22,Math.PI*.5),"brass",[$*2.48,Je+H*2.48,g+.44],[0,0,$*H>0?-Math.PI*.5:Math.PI]);for(const $ of[-1,1])o(k,new Q(.1,.1,3.6,10),"brass",[$*(os+.82),Je,g+.42]),o(k,new St(.15,10,8),"brassPolished",[$*(os+.82),Je+1.85,g+.42]),o(k,new St(.15,10,8),"brassPolished",[$*(os+.82),Je-1.85,g+.42]);for(const $ of[d+1.15,20.2])o(k,mn(.5,1.25,.06,.64),"windowWarm",[0,$,g+.04]),o(k,gn(.5,1.25,.13,.16),"stoneDark",[0,$,g+.06]),a(k,"woodDark",.05,1.1,.05,0,$+.55,g+.11)}const p=12.35,w=4.75;e.box("stone",w*2,.32,w*2,0,p,0),e.box("wood",w*2+.12,.12,w*2+.12,0,p+.2,0),e.box("stoneDark",w*2-.5,.28,w*2-.5,0,p-.26,0);for(let k=0;k<4;k++)for(let $=-3;$<=3;$++){const H=$*1.28,G=H,B=g+.02,et=p-2,z=H,K=w-.3,it=p-.3;e.beam(s(k),"stoneDark",[G,et,B],[z,it,K],.28,.32),e.beam(s(k),"stone",[G,et+.65,B],[z,it-.34,K],.2,.24),e.addM(s(k),new Q(.2,.2,.34,10),"brass",[G,et,B],[0,0,Math.PI/2])}const _=p+.26,y=16;for(let k=0;k<4;k++){const $=s(k);for(let H=0;H<=y;H++){const G=Ut(-w+.12,w-.12,H/y),B=w-.12;if(e.addM($,new Q(.045,.045,.92,6),"iron",[G,_+.46,B]),H<y){const et=Ut(-w+.12,w-.12,(H+1)/y);e.addM($,new Q(.022,.022,et-G,5),"iron",[(G+et)/2,_+.46,B],[0,0,Math.PI/2])}}e.addM($,new U(w*2-.1,.1,.16),"brass",[0,_+.95,w-.12]),e.addM($,new U(w*2-.1,.06,.1),"iron",[0,_+.5,w-.12]);for(const H of[-1,1])e.addM($,new Q(.11,.13,1.25,8),"stone",[H*(w-.12),_+.62,w-.12]),e.addM($,new St(.19,10,8),"brass",[H*(w-.12),_+1.35,w-.12]),e.addM($,new te(.16,.34,8),"brass",[H*(w-.12),_+1.6,w-.12]),e.addM($,new St(.2,10,8),"lampGlass",[H*(w+.1),11.35,w-.12],[0,0,0],[1,1.3,1]),e.addM($,new te(.26,.24,8),"brass",[H*(w+.1),11.64,w-.12]),e.addM($,new te(.2,.18,8),"brass",[H*(w+.1),11.08,w-.12],[Math.PI,0,0]),e.addM($,new U(.06,.06,.75),"brass",[H*(w+.1),11.86,w-.5]),e.addM($,new U(.06,.62,.06),"iron",[H*(w+.1),11.86,w-.14]),e.addM($,new U(.05,.05,.5),"brass",[H*(w+.1),11.7,w+.02])}const E=[[1,1],[1,-1],[-1,1],[-1,-1]];for(const[k,$]of E){const H=k*3.15,G=$*3.15,B=1.08;e.cylinder("stoneDark",B+.32,B-.05,1.25,10,H,9.25,G),e.cylinder("stone",B+.4,B+.32,.3,10,H,9.95,G),e.cylinder("stoneWarm",B,B,13.6,12,H,9.9+6.8,G);for(const K of[11.25,14.2,17.5,20.6,22.9])e.cylinder("stone",B+.1,B+.1,.28,12,H,K,G),e.cylinder("brass",B+.14,B+.14,.07,12,H,K+.19,G);e.cylinder("stone",B+.32,B+.16,.42,12,H,23.6,G),e.cylinder("brass",B+.36,B+.36,.1,12,H,23.45,G);const et=new te(B+.42,4.5,8,1,!1);e.addAt(et,"roofTealFlat",[H,23.82+2.25,G],[0,Math.PI/8,0]),e.cylinder("gold",.11,.11,.5,8,H,28.55,G),e.sphere("gold",.2,10,8,H,28.85,G),e.cylinder("brass",.035,.035,1.3,6,H,29.65,G),e.sphere("gold",.1,8,6,H,30.35,G);const z=Math.atan2(H,G);for(const K of[-.75,.75]){const it=z+K,st=B-.02;for(const lt of[10.95,14.9,19.2,21.6]){new jt;const ct=mn(.36,.86,.05,.66);e.addM(Ct([H+Math.sin(it)*st,lt,G+Math.cos(it)*st],[0,it,0]),ct,"windowWarm",[0,0,0]),e.addM(Ct([H+Math.sin(it)*st,lt,G+Math.cos(it)*st],[0,it,0]),gn(.36,.86,.1,.14),"stoneDark",[0,0,0])}}}const C=22,R=26.5;e.cylinder("stoneDark",3.25,3.45,.42,8,0,C-.05,0,[0,Math.PI/8,0]),e.cylinder("stone",3,3.1,.26,8,0,C+.25,0,[0,Math.PI/8,0]);const T=2.72;for(let k=0;k<8;k++){const $=k*Math.PI/4,H=Math.sin($)*T,G=Math.cos($)*T;e.cylinder("stone",.26,.3,2.4,10,H,C+.38+1.2,G),e.cylinder("brass",.32,.32,.14,10,H,C+.42,G),e.cylinder("brass",.34,.34,.16,10,H,C+2.85,G),e.box("brass",.72,.2,.72,H,C+3,G),e.cylinder("stone",.16,.2,1.45,10,H,C+3.82,G),e.box("stone",.6,.22,.6,H,C+3.1,G),e.box("stone",.7,.24,.7,H,C+4.58,G)}e.cylinder("stoneWarm",3.12,3.12,.4,8,0,R-.1,0,[0,Math.PI/8,0]),e.cylinder("brass",3.2,3.2,.11,8,0,R+.16,0,[0,Math.PI/8,0]),e.cylinder("stoneDark",2.95,2.95,.3,8,0,C+.55,0,[0,Math.PI/8,0]);for(let k=0;k<8;k++){const $=(k+.5)*Math.PI/4,H=2.52,G=Ct([Math.sin($)*H,C+.8,Math.cos($)*H],[0,$,0]);e.addM(G,gn(1.6,2.25,.13,.16),"brass",[0,0,0]),e.addM(G,new Q(.1,.1,.08,10),"brassPolished",[0,2.42,.05],[Math.PI/2,0,0])}for(let k=0;k<8;k++){const $=k*Math.PI/4,H=(k+1)*Math.PI/4,G=Math.sin($)*2.86,B=Math.cos($)*2.86,et=Math.sin(H)*2.86,z=Math.cos(H)*2.86;e.beam(null,"stone",[G,C+1.32,B],[et,C+1.32,z],.16,.2),e.beam(null,"stone",[G,C+.76,B],[et,C+.76,z],.12,.14)}e.box("woodDark",.4,.36,5.5,0,R-.15,0),e.box("iron",.7,.5,.7,0,R-.55,0);const A=X2(1.25,2.05);e.addAt(A,"bell",[0,24.15,0]),e.addAt(Aa(1.38,.07,24,8),"brass",[0,24.05,0],[Math.PI/2,0,0]),e.sphere("iron",.2,10,8,0,24.55,0),e.cylinder("iron",.05,.05,.8,6,.22,24,.12),e.sphere("iron",.16,8,6,.3,23.6,.16),e.sphere("windowGold",.3,12,10,0,24.2,0);const b=26.75,x=3.75,M=7.6;e.cylinder("brass",3.95,4.05,.3,8,0,b+.02,0,[0,Math.PI/8,0]),e.addAt(Vo(x,M,8,"ogee"),"roofTealFlat",[0,b+.2,0],[0,Math.PI/8,0]);const P=k=>{let $=x*Math.pow(1-k,.72)*(1+.38*Math.sin(k*Math.PI)*(1-k)*1.8)+x*.18*Math.sin(k*Math.PI*2)*(1-k);return Math.max(.02,$)};for(const k of[.16,.36,.58,.78]){const $=P(k)+.04;e.addAt(Aa($,.07+.03*(1-k),8,6),"brass",[0,b+.2+k*M,0],[Math.PI/2,0,Math.PI/8])}for(let k=0;k<4;k++){const $=s(k);e.addM($,new U(.95,.95,.8),"plasterCream",[0,b+1.15,3.28]),e.addM($,new te(.82,.8,4),"roofTealFlat",[0,b+2.02,3.36],[0,Math.PI/4,0]),e.addM($,new Q(.3,.3,.08,20),"brass",[0,b+1.18,3.7],[Math.PI/2,0,0]),e.addM($,new Dn(.25,20),"windowGold",[0,b+1.18,3.75])}const D=b+.2+M;e.cylinder("brass",.42,.52,.42,12,0,D+.15,0),e.sphere("brassPolished",.5,16,12,0,D+.72,0),e.sphere("gold",.3,14,10,0,D+1.35,0),e.cylinder("brass",.1,.16,1,10,0,D+1.95,0),e.sphere("gold",.16,12,8,0,D+2.5,0),e.cylinder("brass",.035,.055,2.4,6,0,D+3.7,0);for(let k=0;k<8;k++){const $=k*Math.PI/4,H=k%2?.72:1.02;e.beam(null,"gold",[Math.cos($)*.24,D+2.5,Math.sin($)*.24],[Math.cos($)*(.3+H),D+2.5,Math.sin($)*(.3+H)],.075,.075,!0)}e.cylinder("brass",.06,.06,.5,8,0,D+4.25,0),e.box("brassPolished",1.7,.07,.07,0,D+4.6,0),e.addAt(new te(.18,.5,6),"gold",[.95,D+4.6,0],[0,0,-Math.PI/2]),e.box("brassPolished",.06,.62,.06,-.76,D+4.6,0),e.beam(null,"brassPolished",[-.6,D+4.4,0],[-.95,D+4.6,0],.06,.06,!0),e.beam(null,"brassPolished",[-.6,D+4.8,0],[-.95,D+4.6,0],.06,.06,!0),e.cylinder("gold",.09,.09,.16,8,0,D+2.72,0),e.cylinder("brassPolished",.12,.12,12,10,3.95,9.2+6,2.15);for(let k=9.8;k<21.2;k+=1.7)e.cylinder("brass",.26,.26,.22,12,3.95,k,2.15),e.box("iron",.7,.14,.2,3.78,k+.45,2.15);for(const k of[-2.55,2.65])e.cylinder("copper",.09,.09,11.6,8,g+.22,8.9+5.8,k),e.cylinder("copperAged",.14,.14,.24,8,g+.22,9.5,k),e.cylinder("copperAged",.14,.14,.24,8,g+.22,14.3,k);e.cylinder("copper",.08,.08,1.2,8,g+.22,11,1.5);const I=10.35,L=Ct([0,0,0],[0,Math.PI/2,0]);e.addM(L,new U(3.5,2.45,.26),"stoneDark",[0,I,g+.1]),e.addM(L,new U(2.95,2,.08),"woodDark",[0,I,g+.2]),e.addM(L,new U(2.75,1.82,.06),"bronze",[0,I,g+.27]);for(const k of[-1,1])e.addM(L,new U(.16,2.3,.2),"brass",[k*1.6,I,g+.42]),e.addM(L,new U(3.4,.16,.2),"brass",[0,I+k*1.1,g+.42]);for(const[k,$]of[[-1.52,1.02],[1.52,1.02],[-1.52,-1.02],[1.52,-1.02]])e.addM(L,new St(.1,8,6),"gold",[k,I+$,g+.5]);e.addM(L,new In(3.02,2.02),"glass",[0,I,g+.47]),e.addM(L,new U(2.2,.42,.16),"brass",[0,I+1.55,g+.45]);const O=Ct([0,0,0],[0,Math.PI/2,0]);e.addM(O,new U(3.6,.95,.16),"brassDark",[0,7.75,g+.35]),e.addM(O,new U(3.35,.72,.2),"woodDark",[0,7.75,g+.38]);for(const k of[-1,1])e.addM(O,new St(.09,8,6),"gold",[k*1.56,8.12,g+.5]),e.addM(O,new St(.09,8,6),"gold",[k*1.56,7.38,g+.5]);const F=e.build("tower");n.add(F);const q=new jt;q.name="clockHands",n.add(q);const J=new Sn({color:1315087,metalness:.85,roughness:.32,emissive:3810312,emissiveIntensity:.25}),N=new Sn({color:1840915,metalness:.85,roughness:.28,emissive:4861192,emissiveIntensity:.3}),X=i.brassPolished,tt=ud(1.42,.34,.24,.1),nt=ud(2.08,.4,.17,.065),pt=new Sn({color:11569738,metalness:.95,roughness:.25}),j=[];for(let k=0;k<4;k++){const $=new jt;$.position.set(0,Je,0),$.rotation.y=k*Math.PI/2,$.name=`clockFace${k}`;const H=new jt;H.position.z=_o+.1;const G=new Jt(tt,J);G.castShadow=!0,G.receiveShadow=!0,H.add(G);const B=new Jt(new Q(.2,.2,.12,16),X);B.rotation.x=Math.PI/2,B.position.z=.05,H.add(B);const et=new Jt(new St(.1,10,8),pt);et.position.set(0,-.1,.02),H.add(et),$.add(H);const z=new jt;z.position.z=_o+.19;const K=new Jt(nt,N);K.castShadow=!0,K.receiveShadow=!0,z.add(K);const it=new Jt(new Q(.14,.14,.13,16),X);it.rotation.x=Math.PI/2,it.position.z=.05,z.add(it);const st=new Jt(new St(.075,10,8),pt);st.position.set(0,-.1,.02),z.add(st),$.add(z),q.add($),j.push({face:$,hour:H,minute:z})}return n.userData.selectable={id:"clocktower",title:"The Aurelia Horologium",subtitle:"Civic timepiece · est. MDCCCLXXXVII",description:"The celestial clock tower at the heart of Aurelia. Its four enamel dials are driven by a single brass movement, wound daily by the town's aether engine.",focus:{position:[0,34,0],distance:62,height:18}},{root:n,hands:j,clockY:Je,topY:tn.groundY+D+4.8,update(k){const $=(k%12+12)%12,H=k%1*60,G=($/12+H/720)*gt,B=H/60*gt;for(const et of j)et.hour.rotation.z=-G,et.minute.rotation.z=-B}}}function Ea(i,t,e,n,{h:s=3.3,ry:o=0,double:a=!1,mat:r="iron",glass:l="lampGlass",baseMat:c="stoneDark",scale:u=1}={}){const h=Ct([t,e,n],[0,o,0],[u,u,u]);i.addM(h,new Q(.26,.34,.3,8),c,[0,.13,0]),i.addM(h,new Q(.16,.24,.3,8),c,[0,.42,0]),i.addM(h,new Q(.065,.1,s-.55,8),r,[0,.55+(s-.55)/2,0]),i.addM(h,new xt(.11,.035,6,10),"brass",[0,.62,0],[Math.PI/2,0,0]),i.addM(h,new xt(.085,.03,6,10),"brass",[0,s-.45,0],[Math.PI/2,0,0]);const f=(m,v,g)=>{i.addM(h,new U(.06,.06,Math.abs(m)+.05),r,[m*.5,v+.55,g]),i.addM(h,new Q(.045,.045,.32,6),r,[m,v+.36,g]),i.addM(h,new te(.25,.2,4),r,[m,v+.26,g],[0,Math.PI/4,0]),i.addM(h,new St(.055,8,6),"brass",[m,v+.4,g]),i.addM(h,new U(.3,.36,.3),l,[m,v,g]);for(const p of[-1,1])for(const w of[-1,1])i.addM(h,new U(.035,.4,.035),r,[m+p*.16,v,g+w*.16]);i.addM(h,new U(.36,.04,.36),r,[m,v-.2,g]),i.addM(h,new Q(.035,.06,.14,6),r,[m,v-.28,g])},d=.55+(s-.55)-.35;return f(0,d,0),a&&(f(.48,d-.06,0),f(-.48,d-.06,0)),[t,e+d*u,n]}function Tu(i,t,e,n,{h:s=3.6,ry:o=0,scale:a=1}={}){const r=Ct([t,e,n],[0,o,0],[a,a,a]);i.addM(r,new Q(.24,.4,.35,8),"stoneWarm",[0,.16,0]),i.addM(r,new Q(.1,.2,.5,8),"stoneWarm",[0,.55,0]),i.addM(r,new Q(.05,.085,s-.8,8),"iron",[0,.8+(s-.8)/2,0]);for(const l of[.95,s*.55,s-.3])i.addM(r,new xt(.085,.035,6,10),"brass",[0,l,0],[Math.PI/2,0,0]);return i.addM(r,new St(.24,12,10),"lampGlass",[0,s,0],[0,0,0],[1,1.15,1]),i.addM(r,new xt(.24,.035,6,12),"brass",[0,s,0],[Math.PI/2,0,0]),i.addM(r,new te(.16,.22,8),"brass",[0,s+.33,0]),i.addM(r,new St(.055,8,6),"gold",[0,s+.47,0]),[t,e+s*a,n]}function sv(i,t,e,n,s=0){const o=Ct([t,e,n],[0,s,0]);for(let a=0;a<3;a++)i.addM(o,new U(1.55,.055,.14),"woodLight",[0,.46,-.14+a*.16]);for(let a=0;a<3;a++)i.addM(o,new U(1.55,.13,.05),"woodLight",[0,.68+a*.17,-.28-a*.02],[-.14,0,0]);for(const a of[-.66,.66])i.addM(o,new U(.07,.46,.44),"iron",[a,.23,-.02]),i.addM(o,new U(.07,.52,.07),"iron",[a,.72,-.3],[-.14,0,0]),i.addM(o,new U(.09,.06,.56),"iron",[a,.63,-.02]),i.addM(o,new St(.055,8,6),"brass",[a,.9,-.34])}const Ka=["paintedRed","awningOchre","plasterLilac","paintedCream","plasterRose"];function ov(i,t,e,n,s,o=.9){i.addM(t,new U(o,.2,.24),"woodDark",[e,n,s]),i.addM(t,new U(o+.06,.05,.28),"wood",[e,n+.11,s]);const a=Math.max(3,Math.round(o/.2));for(let r=0;r<a;r++){const l=e-o*.42+r/(a-1)*o*.84,c=s+(r%2?.05:-.04);i.addM(t,new te(.075,.2,5),"paintedGreen",[l,n+.2,c],[0,r*1.3,0]),i.addM(t,new St(.07,6,5),Ka[(r+Math.round(e*10))%Ka.length],[l,n+.32+r%2*.04,c])}}function av(i,t,e,n,s=1.3,o=.55,a=.5,r=!0){const l=Ct([t,e,n]);i.addM(l,new U(s,a,o),"stoneWarm",[0,a/2,0]),i.addM(l,new U(s+.12,.1,o+.12),"stone",[0,a+.02,0]);const c=Math.max(3,Math.round(s/.26));for(let u=0;u<c;u++){const h=-s*.42+u/(c-1)*s*.84,f=(u%2-.5)*o*.35;if(i.addM(l,new Oe(.23+u%3*.045,1),"paintedGreen",[h,a+.2,f],[u,u*.7,0],[1,.85,1]),r)for(let d=0;d<2;d++){const m=Ka[(u+d*2)%Ka.length];i.addM(l,new St(.06,6,5),m,[h+(d?.1:-.08),a+.36+d*.05,f+(d?.08:-.05)])}}}function rv(i,t,e,n,s,o,a,r,l){const c=Ct([e,n,s],[0,o,0]);for(const h of[-1.05,1.05])for(const f of[-.62,.62]){const d=f>0?2.25:2.65;i.addM(c,new U(.09,d,.09),"woodDark",[h,d/2,f])}i.addM(c,new U(2.2,.12,.85),"woodLight",[0,1.02,.2]),i.addM(c,new U(2.1,.9,.7),"wood",[0,.5,.2]);for(let h=0;h<5;h++)i.addM(c,new U(.38,.72,.05),h%2?"woodLight":"wood",[-.82+h*.41,.5,.57]);i.addM(c,new U(2.5,.06,1.65),a,[0,2.42,.06],[.36,0,0]);for(let h=0;h<7;h++)i.addM(c,new Q(.18,.18,.05,8,1,!1,0,Math.PI),h%2?a:"fabricCream",[-1.05+h*.35,1.92,.84],[Math.PI/2,0,Math.PI]);const u=["roofOchre","plasterRose","awningOchre","paintedRed","paintedGreen"];for(let h=0;h<9;h++){const f=-.85+h*.21;if(h%3===0)i.addM(c,new U(.26,.2,.3),"woodLight",[f,1.18,.2]);else if(h%3===1)i.addM(c,new Q(.06,.07,.3,7),"brassDark",[f,1.23,.05]),i.addM(c,new St(.05,6,5),"copper",[f,1.24,.2]);else for(let d=0;d<3;d++)i.addM(c,new St(.08,6,5),u[(h+d)%u.length],[f-.07+d*.08,1.16+d*.025,.28+d%2*.1])}return i.addM(c,new U(1.9,.56,.1),"woodDark",[0,2.92,-.58]),i.addM(c,new U(1.74,.44,.05),"sign"+r,[0,2.92,-.51]),i.addM(c,new Q(.03,.03,.28,6),"brass",[1.05,2.25,.62]),i.addM(c,new U(.2,.26,.2),"lampGlass",[1.05,2.06,.62]),i.addM(c,new te(.16,.13,4),"brass",[1.05,2.26,.62],[0,Math.PI/4,0]),c}const lv=["plasterCream","plasterCream","plasterWhite","plasterWhite","plasterRose","plasterSage","plasterBlue","plasterOchre","plasterLilac"],cv=["roofRedFlat","roofTerracottaFlat","roofTerracottaFlat","roofTealFlat","roofSlateFlat","roofPlumFlat","roofOchreFlat"],dv=["awningRed","awningTeal","awningOchre","awningPlum"],uv=["windowWarm","windowWarm","windowWarm","windowGold","windowCool","windowCool"],hd=["woodRed","woodDark","paintedTeal","paintedGreen","wood"],Bi=new Z;function gi(i){return i.pick(uv)}function Ns(i,t,e,n,{arched:s=!1,frameMat:o="stoneWarm",paneMat:a="windowWarm",shutters:r=null,flowers:l=!1,bars:c=!0,sill:u=!0}={}){s?(i.addM(t,mn(e,n,.08,.55),a,[0,0,.02]),i.addM(t,gn(e,n,.11,.14),o,[0,0,.05]),c&&(i.addM(t,new U(.04,n*.82,.04),"woodDark",[0,n*.38,.09]),i.addM(t,new U(e*.9,.04,.04),"woodDark",[0,n*.42,.09]))):(i.addM(t,new U(e,n,.08),a,[0,n/2,.02]),i.addM(t,new U(e+.26,.13,.16),o,[0,n+.06,.05]),i.addM(t,new U(e+.26,.11,.18),o,[0,-.04,.06]),i.addM(t,new U(.13,n,.16),o,[-e/2-.06,n/2,.05]),i.addM(t,new U(.13,n,.16),o,[e/2+.06,n/2,.05]),c&&(i.addM(t,new U(.04,n*.94,.035),"woodDark",[0,n/2,.075]),i.addM(t,new U(e*.94,.045,.035),"woodDark",[0,n*.52,.075]))),u&&i.addM(t,new U(e+.42,.1,.3),"stone",[0,s?-.06:-.13,.13]);const h=r===!0?"awningPlum":r;if(h)for(const f of[-1,1]){const d=f*(e/2+.3);i.addM(t,new U(e*.46,n*.98,.055),h,[d,n/2,.08]);for(let m=0;m<3;m++)i.addM(t,new U(e*.38,.035,.02),"woodDark",[d,n*(.25+m*.25),.115])}l&&ov(i,t,0,s?-.16:-.22,.18,e+.12)}function fd(i,t,e,{mat:n="woodRed",dw:s=1.02,dh:o=1.98,arch:a=!1,porch:r=!1,roofMat:l="roofTealFlat",lantern:c=!0}={}){i.addM(t,new U(s+.32,o+.14,.2),"stoneWarm",[0,o/2+.02,-.01]),i.addM(t,new U(s+.52,.2,.26),"stone",[0,o+.12,.02]),i.addM(t,new U(s+.1,o+.06,.16),"stoneWarm",[0,o/2,.015]),i.addM(t,new U(s+.06,o-.04,.16),n,[0,o/2,.06]);for(const u of[-1,1])for(const h of[.32,.72])i.addM(t,new U(s*.3,o*.28,.035),"woodDark",[u*s*.21,o*h,.15]);if(i.addM(t,new St(.055,8,6),"brass",[s*.33,o*.46,.17]),a&&(i.addM(t,mn(s*.9,.5,.1),"windowGold",[0,o+.16,.06]),i.addM(t,gn(s*.9,.5,.1,.16),"stone",[0,o+.16,.06])),i.addM(t,new U(s+.6,.12,.55),"stone",[0,-.02,.28]),i.addM(t,new U(s+.4,.12,.36),"stoneWarm",[0,.08,.18]),r){for(const u of[-1,1])i.addM(t,new U(.11,2.25,.11),"woodDark",[u*(s/2+.28),1.12,.72]),i.addM(t,new U(.09,.09,.85),"woodDark",[u*(s/2+.28),2.16,.36]);i.addM(t,new U(s+.75,.1,.68),"woodDark",[0,2.31,.3]),i.addM(t,vn(s+1,.95,.03,.1,4,3),l,[0,2.72,.52],[.62,0,0]),i.addM(t,new U(s+.55,.32,.1),"plasterCream",[0,2.48,.02])}if(c){const u=s/2+.42,h=2.08,f=.2;i.addM(t,new U(.05,.05,.28),"iron",[u,h+.2,f-.04]),i.addM(t,new Q(.025,.025,.16,6),"iron",[u,h+.1,f+.08]),i.addM(t,new U(.19,.26,.19),"lampGlass",[u,h-.06,f+.08]),i.addM(t,new te(.17,.12,4),"iron",[u,h+.12,f+.08],[0,Math.PI/4,0])}}function hv(i,t,e,n,s,o,a=.95){i.addM(t,new U(o,.1,a),"woodDark",[e,n,s+a/2]),i.addM(t,new U(o+.1,.06,.08),"wood",[e,n-.08,s+a]);for(const l of[-1,1])i.beam(t,"woodDark",[e+l*(o/2-.2),n-.05,s+.02],[e+l*(o/2-.2),n-1,s+.02],.13,.13,!1),i.beam(t,"woodDark",[e+l*(o/2-.2),n-.5,s+.02],[e+l*(o/2-.2),n-.08,s+a*.7],.08,.08,!1);for(const l of[-1,1])i.addM(t,new U(.05,.85,.05),"iron",[e+l*o/2,n+.43,s+a]),i.addM(t,new U(.05,.85,.05),"iron",[e+l*o/2,n+.43,s+.06]),i.addM(t,new U(.05,.08,a),"brass",[e+l*o/2,n+.87,s+a/2]),i.addM(t,new U(.04,.06,a),"iron",[e+l*o/2,n+.4,s+a/2]);i.addM(t,new U(o,.08,.06),"brass",[e,n+.87,s+a]),i.addM(t,new U(o,.06,.05),"iron",[e,n+.4,s+a]);const r=Math.max(3,Math.round(o/.3));for(let l=0;l<=r;l++){const c=e-o/2+l/r*o;i.addM(t,new U(.035,.8,.035),"iron",[c,n+.44,s+a]),i.addM(t,new St(.05,6,5),"brass",[c,n+.93,s+a])}}function fv(i,t,e,n,s,o,a,r){const l=o-s,c=a.chance(.55)?"brick":"stoneWarm";i.addM(t,new U(.62,l,.62),c,[e,s+l/2,n]),i.addM(t,new U(.78,.14,.78),"stone",[e,o+.02,n]),i.addM(t,new U(.7,.1,.7),"stoneWarm",[e,o-.25,n]);const u=a.chance(.6)?2:1;for(let h=0;h<u;h++){const f=u===2?h===0?-.17:.17:0;i.addM(t,new Q(.1,.14,.46,8),"roofOchreFlat",[e+f,o+.28,n]),i.addM(t,new xt(.13,.035,6,10),"brick",[e+f,o+.49,n],[Math.PI/2,0,0])}i.addM(t,new U(.82,.06,.82),"copperAged",[e,o+.11,n]),r&&(Bi.set(e,o+.62,n).applyMatrix4(t),r.push({x:Bi.x,y:Bi.y,z:Bi.z,w:.9+a.range(0,.6),rate:a.range(.45,.8),phase:a.range(0,10)}))}function pv(i,t,e,n){const{bw:s,bd:o,roofTop:a,mat:r,kind:l,pitch:c,ov:u,curve:h,riseOut:f,ridgeOut:d,gableWallMat:m}=n;let v=0,g=a;if(l==="gableFront"){v=(s/2+u)*Math.tan(c),g=a+v;const p=o+u*2+.16,w=Math.hypot(s/2+u,v);i.addM(t,vn(p,w,h,.16,8,6),r,[0,a,0],[c,Math.PI/2,0]),i.addM(t,vn(p,w,h,.16,8,6),r,[0,a,0],[c,-Math.PI/2,0]);for(const _ of[-1,1]){i.addM(t,qi(s,v,.24),m,[0,a,_*(o/2-.1)]);for(const y of[-1,1])i.beam(t,"woodDark",[y*(s/2+u),a-v*(1-.03),_*(o/2+u+.02)],[0,a+.06,_*(o/2+u+.02)],.12,.17,!1)}i.addM(t,new U(.22,.15,p),r,[0,a+.04,0]);for(const _ of[-1,1])i.addM(t,new Q(.03,.05,.75,6),"brass",[0,a+.42,_*(p/2-.05)]),i.addM(t,new St(.1,8,6),"gold",[0,a+.8,_*(p/2-.05)]);for(const _ of[-1,1])i.addM(t,new U(.13,.2,p),"woodDark",[_*(s/2+u),a-v+.02,0])}else if(l==="gableSide"){v=(o/2+u)*Math.tan(c),g=a+v;const p=s+u*2+.16,w=Math.hypot(o/2+u,v);i.addM(t,vn(p,w,h,.16,8,6),r,[0,a,0],[c,0,0]),i.addM(t,vn(p,w,h,.16,8,6),r,[0,a,0],[c,Math.PI,0]);for(const _ of[-1,1]){i.addM(t,qi(o,v,.24),m,[_*(s/2-.1),a,0],[0,Math.PI/2,0]);for(const y of[-1,1])i.beam(t,"woodDark",[_*(s/2+u+.02),a-v*.97,y*(o/2+u)],[_*(s/2+u+.02),a+.06,0],.17,.12,!1)}i.addM(t,new U(p,.15,.22),r,[0,a+.04,0]);for(const _ of[-1,1])i.addM(t,new Q(.03,.05,.75,6),"brass",[_*(p/2-.05),a+.42,0]),i.addM(t,new St(.1,8,6),"gold",[_*(p/2-.05),a+.8,0]),i.addM(t,new U(.13,.2,p),"woodDark",[0,a-v+.02,_*(o/2+u)])}else{const p=Math.min(1.95,s*.4)+.35;v=p,g=a+p;const w=s/2+u,_=o/2+u,y=w*Math.SQRT2,E=.62,C=new Q(y*E,y,p,4,1);C.rotateY(Math.PI/4),i.addM(t,C,r,[0,a+p/2,0],[0,0,0],[1,1,_/w]),i.addM(t,new U(w*2*E-.1,.12,_*2*E-.1),r,[0,a+p+.02,0]);const R=w*2*E-.4,T=_*2*E-.4;for(let A=0;A<7;A++){const b=-R/2+A/6*R;for(const x of[-1,1])i.addM(t,new Q(.025,.035,.5,5),"iron",[b,a+p+.3,x*T/2]),i.addM(t,new St(.06,6,5),"brass",[b,a+p+.57,x*T/2])}i.addM(t,new Q(.05,.08,1,6),"brass",[0,a+p+.5,0]),i.addM(t,new St(.18,10,8),"gold",[0,a+p+1.04,0]);for(const A of[-1,1])i.addM(t,new U(s+u*2+.1,.2,.14),"woodDark",[0,a-.04,A*_]),i.addM(t,new U(.14,.2,o+u*2+.1),"woodDark",[A*w,a-.04,0])}return d&&(d.value=g),f&&(f.value=v),v}function mv(i,t,e,n,s,o,a,r,l,c){const u=s*.25,h=e-u*Math.tan(n);Ct([a,h+.35,u],[0,0,0]),i.addM(t,new U(.95,1,1.15),l,[a,h+.55,u]),i.addM(t,qi(1.12,.42,1.3),r,[a,h+1.05,u]),i.addM(t,new U(.56,.6,.08),gi(c),[a,h+.62,u+.58]),i.addM(t,new U(.72,.1,.12),"stoneWarm",[a,h+.28,u+.58]),i.addM(t,new U(.08,.66,.1),"stoneWarm",[a-.35,h+.62,u+.57]),i.addM(t,new U(.08,.66,.1),"stoneWarm",[a+.35,h+.62,u+.57]),i.addM(t,new U(.045,.6,.03),"woodDark",[a,h+.62,u+.63]),i.addM(t,new U(.56,.045,.03),"woodDark",[a,h+.62,u+.63])}function Au(i,t,e,n,s,o,a={}){const r=a.baseY??ie(n,s),l=Ct([n,r,s],[0,o,0]),c=a.style??"gable";let u,h,f,d,m,v=!1,g=!1,p=!1,w="gableSide";const _=(H,G)=>e.range(H,G);c==="tudor"?(u=_(3.8,5),h=_(3.6,4.5),f=e.chance(.45)?3:2,d=_(2.6,2.9),m=_(2.35,2.6),v=!0,g=!0,w="gableFront"):c==="townhouse"?(u=_(3,3.8),h=_(3.6,4.4),f=3,d=_(2.7,3),m=_(2.45,2.7),w=e.chance(.25)?"mansard":"gableFront",g=e.chance(.15)):c==="cottage"?(u=_(4,5),h=_(3.4,4.2),f=e.chance(.55)?2:1,d=_(2.55,2.85),m=_(2.3,2.5),w=e.chance(.5)?"gableSide":"gableFront",p=f===1||e.chance(.5)):c==="shop"?(u=_(4.2,5.3),h=_(3.8,4.6),f=e.chance(.6)?3:2,d=3.15,m=_(2.4,2.65),w=e.chance(.3)?"gableFront":"gableSide",v=e.chance(.4)):(u=_(3.6,4.9),h=_(3.6,4.7),f=e.chance(.4)?3:2,d=_(2.6,2.9),m=_(2.35,2.6),w=e.chance(.35)?"gableFront":"gableSide",g=e.chance(.2),v=g),u=a.w??u,h=a.d??h,f=a.floors??f,d=a.groundH??d,m=a.floorH??m,v=a.jetty??v,g=a.halfTimber??g,w=a.kind??w,p=a.porch??p;const y=a.shop??c==="shop",E=a.plaster??e.pick(lv),C=a.roof??e.pick(cv),R=a.gableWall??(g?"plasterWhite":E),T=a.groundMat??(c==="tudor"||c==="factory"?"brick":e.chance(.3)?"stoneWarm":E),A=a.pitch??(w==="gableFront"?_(.68,.9):_(.6,.8)),b=.36,x=.45,M=d+m*(f-1),P=x+M,D=v?.28:0,I=u+D,L=h+D,O=L/2,F=h/2;i.addM(l,new U(u+.5,1.75,h+.5),"stone",[0,-.4,0]),i.addM(l,new U(u+.64,.16,h+.64),"stoneDark",[0,.36,0]),i.addM(l,new U(u,d,h),T,[0,x+d/2,0]),(f>1||v)&&i.addM(l,new U(I,M-d,L),E,[0,x+d+(M-d)/2,0]);for(const H of[-1,1])for(const G of[-1,1])i.addM(l,new U(.2,M,.2),"stoneWarm",[H*(I/2-.03),x+M/2,G*(L/2-.03)]);if(v){for(const H of[-1,1])i.addM(l,new U(I+.16,.24,.22),"woodDark",[0,x+d-.02,H*(L/2-.03)]),i.addM(l,new U(.22,.24,L+.16),"woodDark",[H*(I/2-.03),x+d-.02,0]);for(let H=0;H<4;H++){const G=-u/2+.4+H/3*(u-.8);i.addM(l,new U(.14,.3,.3),"woodDark",[G,x+d-.3,F+.08])}}if(f>1&&!v)for(const H of[-1,1])i.addM(l,new U(I+.12,.16,.12),"stoneWarm",[0,x+d,H*(L/2+.02)]),i.addM(l,new U(.12,.16,L+.12),"stoneWarm",[H*(I/2+.02),x+d,0]);if(i.addM(l,new U(u+.22,.14,h+.22),"stoneWarm",[0,x+.1,0]),g){const H=x+d,G=P,B=[];for(const et of[-1,1])B.push([[-I/2+.08,G-.12,et*O],[I/2-.08,G-.12,et*O],.2,.13]),B.push([[-I/2+.08,H+.16,et*O],[I/2-.08,H+.16,et*O],.2,.13]);for(const et of[-1,1])for(let z=0;z<5;z++){const K=-I/2+.12+z/4*(I-.24);B.push([[K,H+.16,et*O],[K,G-.12,et*O],.13,.11])}for(const et of[-1,1]){for(const z of[-1,1])B.push([[et*I/2,H+.16,z*(L/2-.12)],[et*I/2,G-.12,z*(L/2-.12)],.11,.13]);B.push([[et*I/2,H+.16,0],[et*I/2,G-.12,0],.11,.13])}for(const[et,z,K,it]of B)K<it,i.beam(l,"woodDark",et,z,K,it,!1);for(const et of[-1,1])i.beam(l,"woodDark",[-I/2+.15,H+.22,et*(O+.04)],[-I*.22,G-.16,et*(O+.04)],.12,.09,!1),i.beam(l,"woodDark",[I/2-.15,H+.22,et*(O+.04)],[I*.22,G-.16,et*(O+.04)],.12,.09,!1)}const q=a.signIdx??e.int(0,9),J=gi(e);let N;if(y){N=u*.31;const H=Math.min(u*.52,2.7),G=1.5,B=-u*.1;i.addM(l,new U(H+.2,.82,.2),"woodDark",[B,x+.42,F+.03]),i.addM(l,new U(H,G,.08),"windowWarm",[B,x+.85+G/2,F+.03]),i.addM(l,new U(H+.28,.15,.2),"woodDark",[B,x+.85+G+.07,F+.06]),i.addM(l,new U(H+.28,.16,.22),"woodDark",[B,x+.83,F+.07]);for(const K of[-1,1])i.addM(l,new U(.16,G+.16,.2),"woodDark",[B+K*(H/2+.07),x+.85+G/2,F+.06]);for(const K of[-.5,.5])i.addM(l,new U(.05,G,.07),"woodDark",[B+K*H*.5,x+.85+G/2,F+.085]);i.addM(l,new U(H,.05,.07),"woodDark",[B,x+.85+G*.55,F+.085]),i.addM(l,new U(H+.2,.05,.26),"brass",[B,x+.78,F+.08]);for(let K=0;K<4;K++){const it=B-H*.36+K*H*.24,st=["brass","copper","roofOchreFlat","woodLight"][K];i.addM(l,new Q(.09,.12,.3+K%2*.12,8),st,[it,x+1.08+K%2*.06,F+.12])}const et=H+.35,z=a.awning??e.pick(dv);i.addM(l,new U(et,.07,1.3),z,[B,x+2.64,F+.62],[.5,0,0]),i.addM(l,new U(et,.26,.05),z,[B,x+2,F+1.18]);for(const K of[-1,1])i.addM(l,new Q(.035,.035,1.1,6),"iron",[B+K*(et/2-.1),x+2.5,F+.55],[1,0,0]),i.addM(l,new St(.05,6,5),"brass",[B+K*(et/2-.1),x+2.14,F+1.2]);i.addM(l,new U(Math.min(u*.82,3.5),.56,.1),"woodDark",[0,x+2.98,F+.09]),i.addM(l,new U(Math.min(u*.78,3.3),.44,.05),"sign"+q,[0,x+2.98,F+.15]);{const K=Ct([N,x,F],[0,0,0]),it=new _t().multiplyMatrices(l,K);fd(i,it,e,{mat:e.pick(hd),dw:.95,dh:2.05,arch:!1,porch:!1,roofMat:C,lantern:!0})}}else{const H=u>=4.2;N=H?a.doorX??0:e.chance(.5)?u*.25:-u*.25;const G=c==="tudor"||c==="cottage";{const et=new _t().multiplyMatrices(l,Ct([N,x,F],[0,0,0]));fd(i,et,e,{mat:e.pick(hd),dw:1.02,dh:1.98,arch:G,porch:p,roofMat:C,lantern:!0})}const B=(et,z)=>{const K=new _t().multiplyMatrices(l,Ct([et,x+.98,F],[0,0,0]));Ns(i,K,.82,1.3,{arched:z,frameMat:"stoneWarm",paneMat:J,shutters:a.shutters??(e.chance(.4)?"awningPlum":null),flowers:e.chance(.35),sill:!0})};H?(B(-u*.3,!1),B(u*.3,!1)):B(N>0?-u*.26:u*.26,!1),a.signIdx!=null&&(i.addM(l,new U(1.7,.44,.08),"woodDark",[0,x+d-.22,F+.1]),i.addM(l,new U(1.56,.34,.05),"sign"+a.signIdx,[0,x+d-.22,F+.145]))}const X=e.chance(.45)?"woodDark":e.chance(.5)?"awningPlum":"awningTeal";for(let H=1;H<f;H++){const G=x+d+(H-1)*m,B=G+m*.24,et=m*.58,z=I>4.3?3:2,K=I>4.3?.74:.86;for(let it=0;it<z;it++){const st=z===3?(it-1)*I*.29:it===0?-I*.23:I*.23,lt=a.arched?H===f-1:H===f-1&&e.chance(.3),ct=new _t().multiplyMatrices(l,Ct([st,B,O],[0,0,0]));Ns(i,ct,K,et,{arched:lt,frameMat:H===f-1?"plasterWhite":"woodDark",paneMat:gi(e),shutters:e.chance(.45)?X:null,flowers:e.chance(.4),sill:!0})}H>1&&i.addM(l,new U(I+.08,.1,.1),"woodDark",[0,G,O+.02])}if(w==="gableFront"){i.addM(l,new Dn(.34,20),gi(e),[0,P+.6,L/2+.06]),i.addM(l,new xt(.36,.07,6,20),"woodDark",[0,P+.6,L/2+.07]);for(const H of[-1,1])i.addM(l,new U(.05,.62,.05),"woodDark",[0,P+.6,L/2+.09]);g&&i.beam(l,"woodDark",[0,P+.1,L/2+.04],[0,P+1.9,L/2+.04],.14,.1,!1)}else if(w==="mansard")for(const H of[-1,1]){const G=H*I*.24;i.addM(l,new U(.98,1,.95),"plasterCream",[G,P+.85,L/2+.08]),i.addM(l,new Dn(.32,18),gi(e),[G,P+.93,L/2+.58],[0,0,0],[1,1.15,1]),i.addM(l,new xt(.34,.065,6,18),"brass",[G,P+.93,L/2+.59],[0,0,0],[1,1.15,1]),i.addM(l,new te(.7,.42,4),C,[G,P+1.5,L/2+.12],[0,Math.PI/4,0],[1,1,.8])}for(const H of[-1,1]){for(let G=1;G<f;G++){const B=x+d+(G-1)*m;for(const et of[-.22,.22]){const z=new _t().multiplyMatrices(l,Ct([H*I/2,B+m*.26,et*L],[0,H*Math.PI/2,0]));Ns(i,z,.68,m*.54,{arched:!1,frameMat:"woodDark",paneMat:gi(e),sill:!0,bars:!0})}}{const G=new _t().multiplyMatrices(l,Ct([H*u/2,x+1,(e.chance(.5)?.16:-.16)*h],[0,H*Math.PI/2,0]));Ns(i,G,.72,1.15,{arched:!1,frameMat:"stoneWarm",paneMat:gi(e),sill:!0})}}for(let H=0;H<f;H++){const G=H>0,B=G?x+d+(H-1)*m:x,et=G?L/2:h/2,z=G?I:u,K=H===0?[-.26,.26]:[-.24,.24];for(const it of K){const st=new _t().multiplyMatrices(l,Ct([it*z,B+(G?m*.26:1),-et],[0,Math.PI,0]));Ns(i,st,.72,G?m*.54:1.15,{arched:!1,frameMat:"woodDark",paneMat:gi(e),sill:!0,bars:!1})}}(a.balcony??(f>=2&&e.chance(.25)))&&f>=2&&hv(i,l,0,x+d+.05,O,Math.min(I*.62,2.7),.95);let tt=0;if(a.turret){const H=a.turretSide??1,G=a.turretRadius??1.02,B=H*(I/2-.18),et=L/2-.4,z=P+1.5-x;i.addM(l,new Q(G,G*.82,.9,12),"stoneWarm",[B,x+.5,et]),i.addM(l,new Q(G*1.03,G*1.03,2.35,12),"stoneWarm",[B,x+1.85,et]),i.addM(l,new Q(G,G,z-2.3,12),E,[B,x+2.3+(z-2.3)/2,et]);for(const it of[x+3.05,x+3.25,P-.25])i.addM(l,new xt(G+.02,.06,6,16),"stone",[B,it,et],[Math.PI/2,0,0]);for(let it=0;it<f;it++){const st=x+1.55+it*m+(it===0?1.25:.2),lt=new _t().multiplyMatrices(l,Ct([B,st,et+G],[0,0,0]));Ns(i,lt,.52,1.05,{arched:!0,frameMat:"stoneWarm",paneMat:gi(e),sill:!0})}const K=2.35;i.addM(l,new te(G+.28,K,12),C,[B,P+1.5+K/2,et]),i.addM(l,new xt(G+.26,.07,6,16),"brass",[B,P+1.56,et],[Math.PI/2,0,0]),i.addM(l,new Q(.035,.05,.9,6),"brass",[B,P+1.5+K+.35,et]),i.addM(l,new St(.11,8,6),"gold",[B,P+1.5+K+.78,et]),tt=P+1.5+K+.8}const nt={value:0},pt={value:0};pv(i,l,e,{bw:I,bd:L,roofTop:P,mat:C,kind:w,pitch:A,ov:b,curve:a.curve??e.range(.08,.26),riseOut:pt,ridgeOut:nt,gableWallMat:R});const j=nt.value;if(pt.value,!a.flatRoof&&w==="gableSide"&&(a.dormers??!0)&&e.chance(.72)){const H=I>4.4?2:1;for(let G=0;G<H;G++){const B=H===2?G===0?-I*.22:I*.22:0;mv(i,l,P,A,L,I,B,C,E,e)}}const k=[],$=a.chimneys??(c==="factory"?2:e.chance(.85)?1:2);for(let H=0;H<$;H++){let G,B,et;w==="gableFront"?(G=(H===0?1:-1)*I*(.2+e.range(0,.08)),B=e.range(-L*.26,L*.26),et=P-(I/2-Math.abs(G))*Math.tan(A)-.25):w==="gableSide"?(G=(H===0?-1:1)*I*e.range(.18,.3),B=(e.chance(.5)?1:-1)*L*e.range(.12,.24),et=P-(L/2-Math.abs(B))*Math.tan(A)-.25):(G=(H===0?1:-1)*I*.27,B=(H===0?1:-1)*L*.25,et=P-.3);const z=j+e.range(.65,1.35)+(a.chimneyExtra??0);fv(i,l,G,B,et,z,e,k)}if(a.tallChimney){const H=a.tallChimneyX??-I*.28,G=a.tallChimneyZ??-L*.1,B=a.tallChimney,et=P-.4,z=P+B;i.addM(l,new Q(.42,.68,B+.4,10),"brick",[H,et+(B+.4)/2,G]);for(let K=1;K<=3;K++){const it=et+(B+.4)*(K/4);i.addM(l,new xt(.5+(1-K/4)*.17,.07,6,12),"iron",[H,it,G],[Math.PI/2,0,0])}i.addM(l,new Q(.56,.48,.5,10),"stoneDark",[H,z+.05,G]),i.addM(l,new xt(.52,.1,6,12),"copperAged",[H,z+.31,G],[Math.PI/2,0,0]),Bi.set(H,z+.6,G).applyMatrix4(l),k.push({x:Bi.x,y:Bi.y,z:Bi.z,w:1.5+e.range(0,.7),rate:.85,phase:e.range(0,10)})}{const H=e.chance(.5)?-1:1,G=y?H*(u/2-.05):H*(u/2-.45),B=l.clone().multiply(Ct([G,0,F+(y?.55:.32)],[0,e.range(-.4,.4),0]));e.chance(.6)&&gv(i,B,.55+e.range(0,.2)),e.chance(.45)&&vv(i,B,.5+e.range(0,.2)),e.chance(.3)&&Mv(t,i,B,.9)}for(const H of[-1,1]){const G=H*(I/2+.15),B=x+d+m*.55,et=F+.16;i.addM(l,new U(.05,.05,.26),"iron",[G,B+.2,et]),i.addM(l,new U(.17,.22,.17),"lampGlass",[G,B+.02,et+.1])}return{x:n,z:s,ry:o,w:u,d:h,bw:I,bd:L,baseY:r,top0:x,H:M,roofTop:P,ridgeY:j,ridgeTop:Math.max(j,tt),kind:w,style:c,smoke:k,radius:Math.hypot(I,L)*.5+.75,isShop:y,signIdx:q}}function gv(i,t,e){i.addM(t,new Q(.3,.3,.72,10),"wood",[0,.36,0],[0,0,0],[e,e/1,e]);for(const n of[.12,.6])i.addM(t,new Q(.335,.335,.06,12),"iron",[0,n*e,0],[0,0,0],[e,1,e]);i.addM(t,new Q(.26,.26,.03,10),"woodDark",[0,.73*e,0],[0,0,0],[e,1,e])}function vv(i,t,e){i.addM(t,new U(e,e,e),"woodLight",[0,e/2,0]),i.addM(t,new U(e+.04,.06,.06),"woodDark",[0,e-.05,e/2+.01]),i.addM(t,new U(.06,e*1.2,.05),"woodDark",[0,e/2,e/2+.02],[0,0,Math.PI/4])}function Mv(i,t,e,n){t.addM(e,new U(.75*n,.42,.5),"stoneWarm",[0,.21,0]);for(let s=0;s<3;s++)t.addM(e,new Oe(.2,1),"paintedGreen",[-.22+s*.22,.52,s%2?.06:-.06]),t.addM(e,new St(.065,6,5),["paintedRed","plasterLilac","awningOchre"][s],[-.22+s*.22+.04,.7,.08])}const pd=(i,t,e)=>new Z(i,t,e),He={angle:5.62,half:.145,rIn:32.58,rOut:34.18,hallAngle:5.325,hallR:33.25};function xv(i,t){const e=new ue(i),n=new jt;n.name="station";const s=He.angle,o=He.half,a=He.rIn,r=He.rOut,l=(a+r)/2,c=o*2/16,u=Mi(s)+.52,h=l*c,f=[];for(let C=0;C<16;C++){const R=s+((C+.5)/16-.5)*2*o,T=Ct([Math.cos(R)*l,0,Math.sin(R)*l],[0,-R,0]),A=ie(Math.cos(R)*(a-1.2),Math.sin(R)*(a-1.2)),b=ie(Math.cos(R)*r,Math.sin(R)*r),x=Math.min(A,b)-.8,M=u-.24-x;e.addM(T,new U(1.58,M,h+.05),C%2?"brick":"stoneWarm",[0,x+M/2,0]),e.addM(T,new U(1.72,.22,h+.05),"cobble",[0,u-.11,0]),e.addM(T,new U(.16,.06,h+.02),"roofOchreFlat",[.68,u+.03,0]),e.addM(T,new U(.2,.14,h+.05),"stone",[-.78,u+.06,0]),C%2===0&&(e.addM(T,new U(.2,M-.15,.42),"stone",[-.86,x+(M-.15)/2,0]),e.addM(T,new St(.2,8,6),"stone",[-.86,u-.1,0],[0,0,0],[.8,1,1.1]))}for(const C of[-.118,.118]){const R=s+C,T=10,A=32,b=32.62,x=ie(Math.cos(R)*A,Math.sin(R)*A);for(let M=0;M<T;M++){const P=(M+.5)/T,D=Ut(A,b,P),I=Ut(x-.05,u,(M+1)/T),L=(b-A)/T+.03;e.addAt(new U(1.5,.2,L),"stoneWarm",[Math.cos(R)*D,I-.1,Math.sin(R)*D],[0,-R+Math.PI/2,0])}for(const M of[-.8,.8]){const P=-Math.sin(R)*M,D=Math.cos(R)*M;e.beam(null,"iron",[Math.cos(R)*A+P,x+.8,Math.sin(R)*A+D],[Math.cos(R)*(b+.1)+P,u+.85,Math.sin(R)*(b+.1)+D],.07,.07,!0)}}const d=[-.128,-.064,0,.064,.128],m=a+.16,v=r-.18;for(const C of d)for(const R of[m,v]){const T=Math.cos(s+C)*R,A=Math.sin(s+C)*R;e.addAt(new Q(.065,.09,2.72,8),"iron",[T,u+1.36,A]),e.addAt(new Q(.13,.16,.16,8),"brass",[T,u+.09,A]),e.addAt(new xt(.08,.03,6,10),"brass",[T,u+2.5,A],[Math.PI/2,0,0]),e.addAt(new Q(.12,.07,.26,8),"brass",[T,u+2.78,A])}for(let C=0;C<16;C++){const R=s+((C+.5)/16-.5)*2*o,T=Ct([Math.cos(R)*l,0,Math.sin(R)*l],[0,-R,0]),A=u+2.98;e.addM(T,new U(1.12,.08,h+.04),"roofTealFlat",[-.48,A-.06,0],[0,0,.48]),e.addM(T,new U(1.12,.08,h+.04),"roofTealFlat",[.48,A-.06,0],[0,0,-.48]),e.addM(T,new U(.2,.14,h+.06),"brass",[0,A+.2,0]),e.addM(T,new U(.42,.045,h*.66),"glass",[-.5,A+.06,0],[0,0,.48]),e.addM(T,new U(.42,.045,h*.66),"glass",[.5,A+.06,0],[0,0,-.48]),e.addM(T,new U(.07,.26,h+.02),"awningTeal",[-1.05,A-.36,0]),e.addM(T,new U(.07,.26,h+.02),"awningTeal",[1.05,A-.36,0]),e.addM(T,new U(2.1,.07,.08),"iron",[0,A-.16,h*.48]),C%4===2&&(e.addM(T,new Q(.02,.02,.36,5),"brass",[0,A-.32,0]),e.addM(T,new St(.16,10,8),"lampGlass",[0,A-.52,0],[0,0,0],[1,1.15,1]),e.addM(T,new te(.15,.12,8),"brass",[0,A-.35,0]))}for(const C of[m,v])for(let R=0;R<d.length-1;R++){const T=s+d[R],A=s+d[R+1],b=pd(Math.cos(T)*C,u+2.55,Math.sin(T)*C),x=pd(Math.cos(A)*C,u+2.55,Math.sin(A)*C),M=b.clone().add(x).multiplyScalar(.5);M.y+=.42,e.beam(null,"iron",b.toArray(),M.toArray(),.065,.065,!0),e.beam(null,"iron",M.toArray(),x.toArray(),.065,.065,!0)}{const C=a-.22;e.addAt(new U(2.9,.62,.1),"woodDark",[Math.cos(s)*C,u+2.56,Math.sin(s)*C],[0,-Math.PI/2-s,0]),e.addAt(new U(2.72,.5,.05),"sign5",[Math.cos(s)*C,u+2.56,Math.sin(s)*C],[0,-Math.PI/2-s,0]);for(const R of[-1,1]){const T=Math.cos(s)*C-Math.sin(s)*R,A=Math.sin(s)*C+Math.cos(s)*R;e.beam(null,"brass",[T,u+2.9,A],[T,u+3.3,A],.04,.04,!0)}}for(const C of[-.095,-.03,.03,.095]){const R=a+.12;Tu(e,Math.cos(s+C)*R,u,Math.sin(s+C)*R,{h:2.3,scale:.8})}for(const C of[-.06,0,.06]){const R=r-.25,T=Math.cos(s+C)*R,A=Math.sin(s+C)*R,b=Ct([T,u,A],[0,Math.atan2(Math.cos(s+C),Math.sin(s+C)),0]);e.addM(b,new U(1.45,.07,.42),"woodLight",[0,.45,0]),e.addM(b,new U(1.45,.42,.06),"woodLight",[0,.72,-.22]);for(const x of[-.6,.6])e.addM(b,new U(.08,.45,.4),"iron",[x,.22,0]),e.addM(b,new U(.06,.42,.06),"iron",[x,.7,.16])}for(const[C,R,T]of[[-.085,33.7,.52],[-.07,33.55,.42],[.08,33,.55]]){const A=Math.cos(s+C)*R,b=Math.sin(s+C)*R,x=Ct([A,u,b],[0,s*1.7+C*9,0]);e.addM(x,new U(T,T,T),"woodLight",[0,T/2,0]),e.addM(x,new U(T+.04,.06,.06),"brass",[0,T*.8,T/2+.01]),e.addM(x,new U(.14,.1,.04),"leather",[0,T*.45,T/2+.05])}for(let C=0;C<3;C++){const T=33.45+C*.28;e.addAt(new Q(.19,.21,.62,10),"steel",[Math.cos(s+.066)*T,u+.31,Math.sin(s+.066)*T]),e.addAt(new Q(.13,.19,.18,10),"steelDark",[Math.cos(s+.066)*T,u+.7,Math.sin(s+.066)*T]),e.addAt(new xt(.2,.03,6,10),"brass",[Math.cos(s+.066)*T,u+.5,Math.sin(s+.066)*T],[Math.PI/2,0,0])}const g=Math.cos(He.hallAngle)*He.hallR,p=Math.sin(He.hallAngle)*He.hallR,w=ie(g,p),_=-5.325,y=new wn(5501),E=Au(e,i,y,g,p,_,{style:"gable",kind:"gableFront",w:4.3,d:3.1,floors:2,groundH:2.45,floorH:1.5,plaster:"plasterCream",groundMat:"brick",roof:"roofTealFlat",pitch:.6,jetty:!0,halfTimber:!0,signIdx:5,porch:!0,arched:!0,shutters:!1,chimneys:1,balcony:!1});f.push(...E.smoke);{const C=Ct([g,w,p],[0,_,0]),R=E.top0+E.H+.66;e.addM(C,new Dn(.62,28),"dial",[0,R,1.7]),e.addM(C,new xt(.64,.075,8,28),"brass",[0,R,1.72]),e.addM(C,new Q(.04,.04,.1,8),"gold",[0,R,1.76],[Math.PI/2,0,0]);for(const[T,A]of[[.32,-5.32],[.48,-.95]]){let b=A;const x=C.clone().multiply(Ct([0,R,1.78],[0,0,b]));e.addM(x,new U(.055,T,.035),"clockHand",[0,T/2-.05,0])}e.addM(C,new St(.12,10,8),"gold",[0,E.roofTop+E.ridgeY-E.roofTop+.9,1.75])}return n.add(e.build("station")),n.userData.selectable={id:"station",title:"Cloudline Station",subtitle:"Cog railway · Sky Harbor line",description:"Every quarter hour the little cog train climbs the island rim from Cloudline Station, carrying post, clock parts and passengers between the plaza and the outer districts. The canopy of wrought iron and glass was cast by Aether & Co. in 1887.",focus:{position:[Math.cos(s)*l,u+2.2,Math.sin(s)*l],distance:26,height:4.5,azimuth:s+1.9}},{group:n,Py:u,smoke:f,hall:E,platformCenter:[Math.cos(s)*l,u,Math.sin(s)*l]}}const eo={x:-22.7,z:-14.3};function wv(i){const t=new ue(i),e=new jt;e.name="observatory";const n=eo.x,s=eo.z,o=ie(n,s),a=Math.atan2(-n,-s);e.position.set(n,o,s),e.rotation.y=a,t.addM(new _t,new Q(4.4,4.7,1.5,28),"stoneWarm",[0,-.35,0]),t.addM(new _t,new Q(4.55,4.55,.22,28),"stone",[0,.5,0]);const r=.62,l=30;for(let b=0;b<l;b++){const x=b/l*gt;if(Math.abs(x-Math.PI/2)<.3)continue;const M=4.28;t.addAt(new U(.8,.62,.36),"stoneWarm",[Math.cos(x)*M,r+.31,Math.sin(x)*M],[0,-x+Math.PI/2,0]),b%3===0&&t.addAt(new St(.2,8,6),"stone",[Math.cos(x)*M,r+.78,Math.sin(x)*M],[0,0,0],[1,.9,1])}for(let b=0;b<5;b++)t.addAt(new U(2.2,.2,.5),"stone",[0,r-.1-b*.19,4.7+b*.42]);const c=2.45,u=6.7,h=r;t.addM(new _t,new Q(c,c+.22,u,24),"stoneWarm",[0,h+u/2,0]);for(let b=0;b<4;b++)t.addM(new _t,new xt(c+.04,.075,6,28),"stone",[0,h+.3+b*1.95,0],[Math.PI/2,0,0]);t.addM(new _t,new Q(c+.14,c+.1,.3,24),"stone",[0,h+u-.15,0]),t.addM(new _t,new Q(c+.3,c+.3,.26,24),"brass",[0,h+u+.2,0]);const f=Ct([0,h,c+.02],[0,0,0]);t.addM(f,mn(1.2,2.1,.14,.5),"woodDark",[0,0,0]),t.addM(f,gn(1.2,2.1,.16,.2),"stone",[0,0,.05]),t.addM(f,new U(2,.16,.55),"stone",[0,.05,.28]),t.addM(f,new U(2.3,.2,.7),"stoneWarm",[0,-.1,.4]);for(const b of[-1,1])t.addM(f,new U(.17,.26,.17),"lampGlass",[b*.95,2.05,.16]),t.addM(f,new te(.16,.14,4),"brass",[b*.95,2.25,.16],[0,Math.PI/4,0]);for(let b=0;b<5;b++){const x=[.9,-.7,2.5,-2.4,3.6][b],M=h+1.3+b*.95,P=Ct([Math.sin(x)*c,M,Math.cos(x)*c],[0,x,0]);t.addM(P,mn(.42,.95,.1,.55),"windowWarm",[0,0,0]),t.addM(P,gn(.42,.95,.09,.13),"stone",[0,0,.04])}{const b=Ct([-2.7,r,-.4],[0,.25,0]);t.addM(b,new U(2.6,2.9,2.9),"plasterCream",[0,1.45,0]),t.addM(b,new U(2.8,.9,3.1),"stoneWarm",[0,.45,0]),t.addM(b,vn(3.5,2.1,.12,.12,6,4),"roofTealFlat",[0,3.55,0],[.66,0,0]),t.addM(b,vn(3.5,2.1,.12,.12,6,4),"roofTealFlat",[0,3.55,0],[.66,Math.PI,0]);for(const M of[-1,1])t.addM(b,qi(3,1.35,.22),"plasterCream",[M*1.3,2.9,0],[0,Math.PI/2,0]);t.addM(b,new U(3.6,.14,.24),"roofTealFlat",[0,3.6,0]);const x=b.clone().multiply(Ct([.2,1.5,1.46],[0,0,0]));t.addM(x,new Dn(.5,20),"windowWarm",[0,0,0]),t.addM(x,new xt(.52,.09,6,20),"woodDark",[0,0,.03]),t.addM(x,new U(.05,.9,.04),"woodDark",[0,0,.05]),t.addM(x,new U(.9,.05,.04),"woodDark",[0,0,.05]),t.addM(b,new Q(.3,.5,.5,8),"brass",[.4,4.05,0]),t.addM(b,new St(.42,12,8,0,gt,0,Math.PI/2),"copperAged",[.4,4.3,0]),t.addM(b,new St(.08,8,6),"gold",[.4,4.82,0])}{const b=Ct([2.6,r,2.1]);t.addM(b,new Q(.45,.65,1.05,10),"stoneWarm",[0,.52,0]),t.addM(b,new Q(.72,.72,.14,16),"brass",[0,1.1,0]),t.addM(b,new te(.12,.5,4),"brass",[0,1.42,0],[0,.7,.33])}t.addM(f,new U(1.8,.42,.08),"woodDark",[0,3.05,.14]),t.addM(f,new U(1.66,.32,.05),"sign7",[0,3.05,.19]);const d=new jt;d.position.set(0,h+u+.33,0);const m=new ue(i);m.add(new Q(c+.15,c+.15,.55,24,1,!0),"stoneWarm",Ct([0,.28,0])),m.add(new St(c+.2,28,16,0,gt,0,Math.PI/2),"copperAged",Ct([0,.5,0]));for(let b=0;b<8;b++){const x=b/8*gt+.3;if(Math.abs(x-Math.PI/2)<.3)continue;const M=[];for(let P=0;P<=10;P++){const D=P/10*Math.PI/2;M.push([Math.cos(x)*(c+.22)*Math.cos(D),.5+(c+.22)*Math.sin(D),Math.sin(x)*(c+.22)*Math.cos(D)])}for(let P=0;P<10;P++)m.beam(null,"copper",M[P],M[P+1],.07,.07,!0)}m.add(new xt(c+.22,.08,6,28),"brass",Ct([0,.52,0],[Math.PI/2,0,0])),m.add(new U(1.05,2.75,.5),"iron",Ct([0,1.5,c-.05],[.22,0,0])),m.add(new U(1.25,.14,.62),"brass",Ct([0,2.92,c-.32],[.22,0,0])),m.add(new U(.14,2.85,.6),"brass",Ct([-.56,1.5,c-.05],[.22,0,0])),m.add(new U(.14,2.85,.6),"brass",Ct([.56,1.5,c-.05],[.22,0,0])),m.add(new St(.2,10,8),"gold",Ct([0,c+.78,0])),m.add(new Q(.04,.05,.7,6),"brass",Ct([0,c+1.2,0])),d.add(m.build("observatoryDome"));const v=new jt;v.position.set(0,1.9,.4);const g=new ue(i);g.add(new Q(.2,.3,.5,10),"brass",Ct([0,0,0],[Math.PI/2,0,0]));const p=new Q(.27,.36,3.6,14);p.rotateX(Math.PI/2),g.add(p,"brass",Ct([0,0,1.5])),g.add(new Q(.4,.4,.5,14),"copperAged",Ct([0,0,.15],[Math.PI/2,0,0])),g.add(new Q(.3,.3,.14,14),"copperAged",Ct([0,0,3.28],[Math.PI/2,0,0])),g.add(new Q(.11,.13,.7,10),"brass",Ct([0,-.34,2.6],[Math.PI/2,0,0])),v.add(g.build("telescope")),d.add(v),e.add(d);const w=new jt;w.position.set(2.35,r+1.2,1.9);const _=new ue(i);_.add(new Q(.14,.26,.75,10),"brass",Ct([0,-.42,0])),_.add(new Q(.62,.72,.12,16),"brassDark",Ct([0,-.82,0])),_.add(new xt(.7,.05,6,24),"copperAged",Ct([0,.1,0],[Math.PI/2.6,0,.2])),_.add(new xt(.82,.04,6,24),"brass",Ct([0,-.1,0],[Math.PI/2,0,.6])),w.add(_.build("orreryBase"));const y=new Jt(new St(.26,16,12),i.lampGlass);w.add(y);const E=[],C=[{r:.62,s:.085,mat:"copper",speed:1.9,phase:.3,tilt:0},{r:.86,s:.12,mat:"paintedTeal",speed:1.1,phase:2.1,tilt:.12},{r:1.1,s:.1,mat:"roofOchreFlat",speed:.72,phase:4,tilt:-.1},{r:1.34,s:.165,mat:"brass",speed:.42,phase:5.3,tilt:.06,moon:!0}];for(const b of C){const x=new Jt(new xt(b.r,.012,5,48),i.brass);x.rotation.x=Math.PI/2+b.tilt,w.add(x);const M=new jt;M.rotation.y=b.phase;const P=new Jt(new Q(.018,.018,b.r,5),i.brass);P.rotation.z=Math.PI/2,P.position.x=b.r/2,M.add(P);const D=new Jt(new St(b.s,14,10),i[b.mat]);if(D.position.set(b.r,0,0),M.add(D),b.moon){const I=new jt,L=new Jt(new St(.055,10,8),i.plasterWhite);L.position.set(.3,0,0),I.add(L),D.add(I),M.userData.moonPivot=I}w.add(M),E.push({pivot:M,speed:b.speed})}const R=new jt,T=new Jt(new xt(1.5,.03,6,48),i.copper);R.add(T);const A=new Jt(new St(.1,10,8),i.lampGlass);return A.position.set(1.5,0,0),R.add(A),R.rotation.x=Math.PI/2.3,w.add(R),e.add(w),e.userData.selectable={id:"observatory",title:"The Hall of Hours",subtitle:"Astronomer’s observatory & orrery",description:"Perched on the western knoll, the observatory keeps Aurelia’s calendar. Its copper dome follows the sun and moon, while the brass orrery tracks the Wanderers on their long orbits. The little kinetic model is driven by the same gearing that turns the tower clocks.",focus:{position:[n,o+6.2,s],distance:24,height:6,azimuth:a+Math.PI+.5}},{group:e,orrery:w,planets:E,hourRing:R,sun:y,domeGroup:d,telescopePivot:v,baseY:o,ry:a,update(b,x,M){for(const D of E)D.pivot.rotation.y+=0;const P=b;if(E.forEach((D,I)=>{D.pivot.rotation.y=C[I].phase+P*C[I].speed*.22,D.pivot.userData.moonPivot&&(D.pivot.userData.moonPivot.rotation.y=P*2.3)}),R.rotation.z=x/24*gt,R.rotation.y=P*.02,M){const D=Math.cos(-a),I=Math.sin(-a),L=M.x*D+M.z*I,O=-M.x*I+M.z*D;let F=Math.atan2(L,O),q=Math.atan2(M.y,Math.hypot(L,O));d.rotation.y=Ut(d.rotation.y,F,.03),v.rotation.x=Ut(v.rotation.x,-Vt(q,-.15,1.1)*.9,.03)}}}}const On={angle:4.55,r:44.2};function _v(i){const t=new ue(i),e=new jt;e.name="dock";const n=Math.cos(On.angle)*On.r,s=Math.sin(On.angle)*On.r,o=ie(n,s),a=Math.atan2(-n,-s);e.position.set(n,o,s),e.rotation.y=a;const r=4.2,l=5.2;for(let d=0;d<8;d++){const m=d/8*gt+.2,v=Math.cos(m)*(l-.7),g=Math.sin(m)*(l-.7),p=n+Math.cos(a)*v+Math.sin(a)*g,w=s-Math.sin(a)*v+Math.cos(a)*g,_=ie(p,w)-o-.6;t.addM(new _t,new Q(.2,.3,r-_,8),"iron",[v,(r+_)/2-.15,g]),t.addM(new _t,new U(.9,.35,.9),"stoneDark",[v,_+.3,g]),t.addM(new _t,new xt(.24,.05,6,10),"brass",[v,r-1.2,g],[Math.PI/2,0,0])}for(let d=0;d<8;d++){const m=d/8*gt+.2,v=(d+1)/8*gt+.2,g=l-.7,p=r*.45-.6,w=[Math.cos(m)*g,r-.3,Math.sin(m)*g],_=[Math.cos(v)*g,p,Math.sin(v)*g],y=[Math.cos(v)*g,r-.3,Math.sin(v)*g];t.beam(null,"iron",w,_,.07,.07,!0),t.beam(null,"iron",y,[Math.cos(m)*g,p,Math.sin(m)*g],.07,.07,!0),t.beam(null,"iron",[Math.cos(m)*g,p,Math.sin(m)*g],[Math.cos(v)*g,p,Math.sin(v)*g],.08,.08,!0)}t.addM(new _t,new Q(l,l*.96,.36,32),"woodLight",[0,r-.18,0]),t.addM(new _t,new xt(l,.13,8,40),"brass",[0,r,0],[Math.PI/2,0,0]),t.addM(new _t,new Q(l*.42,l*.42,.03,28),"woodDark",[0,r+.02,0]);for(let d=0;d<8;d++){const m=d*gt/8;t.addAt(new te(.2,1.7,4),d%2?"brass":"copperAged",[Math.cos(m)*1.25,r+.045,Math.sin(m)*1.25],[Math.PI/2,-m+Math.PI/2,0],[1,1,.1])}t.addM(new _t,new xt(1.7,.05,6,36),"brass",[0,r+.04,0],[Math.PI/2,0,0]);for(let d=0;d<12;d++){const m=d/12*gt;t.addAt(new U(.045,.03,l*1.5),"woodDark",[Math.cos(m)*l*.55,r+.025,Math.sin(m)*l*.55],[0,-m+Math.PI/2,0])}for(let d=0;d<40;d++){const m=d/40*gt,v=Math.abs(m-Math.PI/2)<.42,g=Math.abs(m-.15)<.26;if(v||g)continue;const p=l-.12;t.addAt(new Q(.055,.065,1.05,6),"iron",[Math.cos(m)*p,r+.52,Math.sin(m)*p]),d%2===0&&t.addAt(new St(.075,6,5),"brass",[Math.cos(m)*p,r+1.08,Math.sin(m)*p]);const w=(d+1)/40*gt;if(Math.abs(w-Math.PI/2)<.42||Math.abs(w-.15)<.26)continue;const _=[Math.cos(m)*p,r+1,Math.sin(m)*p],y=[Math.cos(w)*p,r+1,Math.sin(w)*p];t.beam(null,"brass",_,y,.07,.07,!0),t.beam(null,"iron",[_[0],r+.55,_[2]],[y[0],r+.55,y[2]],.045,.045,!0)}{const v=l-.05,g=l+4.4,p=(_,y)=>{const E=n+Math.cos(a)*_+Math.sin(a)*y,C=s-Math.sin(a)*_+Math.cos(a)*y;return ie(E,C)-o},w=Math.min(p(0,g),p(0,v+1.2));for(let _=0;_<16;_++){const y=(_+.5)/16,E=Ut(v,g,y),C=Ut(r,w,(_+1)/16);t.addM(new _t,new U(2.1,.22,(g-v)/16+.04),_%3===0?"brass":"woodLight",[0,C-.11,E])}for(const _ of[-2.1/2-.05,2.1/2+.05]){t.beam(null,"woodDark",[_,r+.9,v],[_,w+.9,g],.1,.1,!1);for(let y=0;y<=4;y++){const E=y/4,C=Ut(v,g,E),R=Ut(r,w,E);t.addM(new _t,new Q(.07,.08,1.05,6),"iron",[_,R+.5,C]),t.addM(new _t,new St(.1,8,6),"lampGlass",[_,R+1.08,C]),t.addM(new _t,new te(.14,.12,6),"brass",[_,R+1.2,C])}}}const c=-.4,u=-2.1,h=14.5,f=.85;{for(const[m,v]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.beam(null,"iron",[c+m*f,r,u+v*f],[c+m*.32,r+h,u+v*.32],.16,.16,!0);for(let m=0;m<7;m++){const v=r+m/7*h,g=r+(m+1)/7*h,p=Ut(f,.32,m/7),w=Ut(f,.32,(m+1)/7);for(const[_,y]of[[[-1,-1],[1,-1]],[[1,-1],[1,1]],[[1,1],[-1,1]],[[-1,1],[-1,-1]]])t.beam(null,"iron",[c+_[0]*p,v,u+_[1]*p],[c+y[0]*w,g,u+y[1]*w],.055,.055,!0),t.beam(null,"iron",[c+_[0]*p,v,u+_[1]*p],[c+y[0]*p,g,u+y[1]*p],.045,.045,!0),t.beam(null,"paintedRed",[c+y[0]*p,v,u+y[1]*p],[c+_[0]*p,g,u+_[1]*p],.045,.045,!0);t.addM(new _t,new xt(w+.05,.055,6,8),"brass",[c,g,u],[Math.PI/2,0,0])}const d=r+h;t.addM(new _t,new Q(1.25,1.05,.22,12),"brass",[c,d+.1,u]);for(let m=0;m<10;m++){const v=m/10*gt;t.addM(new _t,new Q(.04,.04,.75,5),"brass",[c+Math.cos(v)*1.15,d+.55,u+Math.sin(v)*1.15])}t.addM(new _t,new xt(1.15,.045,6,20),"brass",[c,d+.95,u],[Math.PI/2,0,0]),t.addM(new _t,new St(.28,12,10),"lampGlass",[c,d+.55,u]),t.addM(new _t,new te(.55,.9,10),"copperAged",[c,d+1.35,u]),t.addM(new _t,new Q(.03,.045,1,6),"brass",[c,d+2.2,u]),t.addM(new _t,new St(.12,8,6),"gold",[c,d+2.75,u]),t.beam(null,"brass",[c+.25,d-2.6,u+.3],[c+2.6,d-3.6,u+2.3],.12,.12,!0),t.beam(null,"iron",[c+.2,d-4.5,u+.2],[c+2.6,d-3.66,u+2.3],.07,.07,!0),t.addM(new _t,new xt(.3,.08,8,16),"brass",[c+2.65,d-3.65,u+2.35],[.3,.7,0]);for(const[m,v]of[[3.8,2.2],[-3.8,2.2],[3.6,-3.2],[-3.6,-3.4]])t.beam(null,"steelDark",[c,d-1.2,u],[m,r+.25,v],.035,.035,!0),t.addM(new _t,new Q(.14,.18,.3,8),"iron",[m,r+.15,v])}{t.addM(new _t,new Q(.22,.32,4.2,10),"iron",[3.15,r+2.1,-1.25]),t.addM(new _t,new Q(.5,.6,.5,10),"brass",[3.15,r+.25,-1.25]),t.beam(null,"brass",[3.15,r+4,-1.25],[3.15+2.9,r+5.4,-1.25+.6],.18,.18,!1),t.beam(null,"paintedRed",[3.15,r+4.05,-1.25],[3.15-1.15,r+3.35,-1.25-.25],.16,.16,!1),t.addM(new _t,new Q(.42,.42,.7,10),"stoneDark",[3.15-1.25,r+3.2,-1.25-.27],[0,0,Math.PI/2]),t.addM(new _t,new Q(.17,.17,.3,10),"brass",[3.15,r+4.25,-1.25],[0,0,Math.PI/2]);const v=3.15+2.65,g=-1.25+.55;t.beam(null,"steelDark",[v,r+5.32,g],[v,r+1.75,g],.035,.035,!0),t.addM(new _t,new xt(.13,.04,6,12),"iron",[v,r+1.65,g],[0,.6,0]),t.addM(new _t,new U(.95,.8,.95),"woodLight",[v,r+1,g],[0,.3,0]);for(const p of[-1,1])t.addM(new _t,new U(1,.08,.08),"woodDark",[v,r+1+p*.33,g+.42],[0,.3,0]),t.addM(new _t,new U(1,.08,.08),"woodDark",[v,r+1+p*.33,g-.42],[0,.3,0]);t.beam(null,"brass",[3.15,r+4.2,-1.25],[v,r+5.32,g],.045,.045,!0)}{const d=Ct([-3,r,2.45],[0,.55,0]);t.addM(d,new U(2.2,2.5,1.7),"wood",[0,1.25,0]),t.addM(d,new U(2.32,.5,1.82),"woodDark",[0,.25,0]),t.addM(d,new U(2.4,.16,1.9),"woodDark",[0,2.55,0]),t.addM(d,vn(2.7,1.35,.1,.12,6,4),"roofTealFlat",[0,3.15,0],[.62,0,0]),t.addM(d,vn(2.7,1.35,.1,.12,6,4),"roofTealFlat",[0,3.15,0],[.62,Math.PI,0]);for(const m of[-1,1])t.addM(d,qi(1.9,.9,.2),"plasterCream",[m*1.1,2.63,0],[0,Math.PI/2,0]);t.addM(d,new U(1.25,.85,.08),"windowWarm",[-.25,1.65,.87]),t.addM(d,new U(1.45,.12,.22),"woodDark",[-.25,1.15,.9]),t.addM(d,new U(1.45,.12,.2),"woodDark",[-.25,2.15,.9]),t.addM(d,new U(.08,.9,.12),"woodDark",[-.25,1.65,.9]),t.addM(d,new U(.8,1.9,.1),"woodRed",[.65,1.2,.86]),t.addM(d,new U(1.9,.45,.08),"woodDark",[0,2.55,.88]),t.addM(d,new U(1.76,.34,.05),"sign10",[0,2.55,.94]),t.addM(d,new St(.15,10,8),"lampGlass",[.95,2.1,1.05]),t.addM(d,new te(.18,.16,6),"brass",[.95,2.3,1.05])}for(const[d,m,v,g]of[[2.2,2.8,.55,1.5],[3.4,2.2,.45,1.2]]){t.addM(new _t,new Q(v,v,g,14),"copperAged",[d,r+.35+g/2,m]),t.addM(new _t,new St(v,14,8,0,gt,0,Math.PI/2),"copperAged",[d,r+.35+g,m]);for(const p of[.2,.55,.9])t.addM(new _t,new xt(v+.02,.045,6,14),"brass",[d,r+.35+g*p,m],[Math.PI/2,0,0]);t.beam(null,"copper",[d,r+.35+g+v*.8,m],[d-.5,r+.35+g+v+.3,m-.4],.08,.08,!0),t.addM(new _t,new xt(.11,.035,6,12),"brass",[d-.5,r+.35+g+v+.3,m-.4],[0,.7,0])}for(const[d,m,v]of[[-1.4,3.4,.65],[-.6,3.8,.5],[1.2,3.6,.6],[-3.9,.3,.55]])Eu(t,d,r,m,v,.4,"woodLight");for(const[d,m]of[[-2,3.9],[-1.6,4.2],[4.1,-.2],[-4.3,1.2]])Cu(t,d,r,m,.75);for(const[d,m]of[[-4.2,3.5],[4.4,1]])t.addM(new _t,new xt(.3,.11,8,16),"wood",[d,r+.13,m],[Math.PI/2,0,0]),t.addM(new _t,new xt(.28,.09,8,16),"woodLight",[d,r+.3,m],[Math.PI/2,0,.2]);for(let d=0;d<6;d++){const m=d/6*gt+.5;Math.abs(m-Math.PI/2)<.5||Ru(t,Math.cos(m)*(l-.55),r,Math.sin(m)*(l-.55))}return e.add(t.build("dock")),e.userData.selectable={id:"dock",title:"Sky Harbor",subtitle:"High-altitude airship landing",description:"Suspended on iron stilts above the western meadows, Sky Harbor is where cargo airships moor to the great lattice mast. The brass crane swings supplies onto the deck, where they are lowered by lift to the town below. Aether tankers refuel from the copper reservoirs.",focus:{position:[n,o+9,s],distance:34,height:11,azimuth:a+Math.PI+.55}},{group:e,baseY:o,deckY:r,ry:a,deckCenter:[n,o+r,s],mastTopLocal:[c,r+h,u]}}function Eu(i,t,e,n,s,o,a){const r=Ct([t,e,n],[0,o,0]);i.addM(r,new U(s,s,s),a,[0,s/2,0]);for(const l of[s*.2,s*.8])i.addM(r,new U(s+.04,.06,.06),"woodDark",[0,l,s/2+.01]);i.addM(r,new U(.07,s*1.25,.05),"woodDark",[0,s/2,s/2+.02],[0,0,Math.PI/4])}function Cu(i,t,e,n,s){i.addM(new _t,new Q(.3*s,.3*s,.75*s,10),"wood",[t,e+.375*s,n]);for(const o of[.15,.6])i.addM(new _t,new xt(.31*s,.03*s,6,12),"iron",[t,e+o*s,n],[Math.PI/2,0,0]);i.addM(new _t,new Q(.26*s,.26*s,.04,10),"woodDark",[t,e+.76*s,n])}function Ru(i,t,e,n,s){const o=i,a=Ct([t,e,n]);o.addM(a,new Q(.15,.22,.28,8),"iron",[0,.14,0]),o.addM(a,new Q(.045,.07,2.1,8),"iron",[0,1.3,0]),o.addM(a,new St(.17,10,8),"lampGlass",[0,2.5,0],[0,0,0],[1,1.25,1]),o.addM(a,new te(.16,.16,8),"brass",[0,2.78,0]),o.addM(a,new xt(.09,.03,6,10),"brass",[0,2.02,0],[Math.PI/2,0,0])}function yv(i,t,e,n,s=0,o=1){const a=new jt;a.name="windmill"+s;const r=ie(t,e);a.position.set(t,r,e),a.rotation.y=n,a.scale.setScalar(o);const l=new wn(9100+s*37),c=new ue(i);c.addM(new _t,new Q(2.25,2.45,.9,8),"stoneWarm",[0,.1,0]),c.addM(new _t,new Q(2.05,2.25,2.2,8),"stoneWarm",[0,1.65,0]),c.addM(new _t,new Q(1.72,2.05,2.1,8),"plasterCream",[0,3.8,0]),c.addM(new _t,new Q(1.45,1.72,2,8),"wood",[0,5.85,0]);for(const[g,p]of[[2.72,2.08],[4.85,1.74],[6.85,1.47]])c.addM(new _t,new xt(p,.08,6,8),"woodDark",[0,g,0],[Math.PI/2,0,0]);c.addM(new _t,new Q(2.65,2.3,.16,12),"woodDark",[0,4.95,0]),c.addM(new _t,new xt(2.62,.07,6,24),"brass",[0,5.02,0],[Math.PI/2,0,0]);for(let g=0;g<20;g++){const p=g/20*gt;c.addM(new _t,new Q(.035,.04,.9,5),"iron",[Math.cos(p)*2.58,5.45,Math.sin(p)*2.58]);const w=(g+1)/20*gt;c.beam(null,"iron",[Math.cos(p)*2.58,5.88,Math.sin(p)*2.58],[Math.cos(w)*2.58,5.88,Math.sin(w)*2.58],.045,.045,!0)}for(let g=0;g<8;g++){const p=g/8*gt;c.beam(null,"woodDark",[Math.cos(p)*1.95,4.2,Math.sin(p)*1.95],[Math.cos(p)*2.55,4.9,Math.sin(p)*2.55],.1,.12,!1)}{const p=Ct([0,.55,2.24],[0,0,0]);c.addM(p,mn(1.15,2,.14,.45),"woodRed",[0,0,0]),c.addM(p,gn(1.15,2,.15,.22),"stone",[0,0,.04]),c.addM(p,new U(1.9,.16,.5),"stone",[0,.04,.22]),c.addM(p,new U(.14,2.05,.06),"brass",[0,1.02,.12]),c.addM(p,new St(.06,8,6),"brass",[.3,1,.14]),c.addM(p,new U(.2,.28,.2),"lampGlass",[.85,2.2,.05]),c.addM(p,new te(.18,.16,4),"brass",[.85,2.42,.05],[0,Math.PI/4,0])}for(const[g,p]of[[.9,2.9],[-.8,4.2],[2.4,3.6],[-2.2,5.6],[.5,6.2]]){const w=1.95-(p-2.7)*.12+.2,_=Ct([Math.sin(g)*w,p,Math.cos(g)*w],[0,g,0]);c.addM(_,mn(.5,.9,.1,.55),l.chance(.6)?"windowWarm":"windowCool",[0,0,0]),c.addM(_,gn(.5,.9,.09,.14),"woodDark",[0,0,.04])}const u=6.86,h=Vo(2.05,2.45,8,"ogee");c.addM(new _t,h,"roofTealFlat",[0,u,0]),c.addM(new _t,new xt(2.07,.09,6,8),"brass",[0,u+.02,0],[Math.PI/2,0,0]),c.addM(new _t,new Q(.04,.07,1.1,6),"brass",[0,u+2.8,0]),c.addM(new _t,new St(.15,10,8),"gold",[0,u+3.1,0]),c.beam(null,"woodDark",[0,8,-1.5],[0,.7,-3.2],.13,.13,!1),a.add(c.build("windmillTower"));const f=7.85,d=2.35,m=new jt;m.position.set(0,f,d);const v=new ue(i);v.add(new Q(.36,.42,.6,14),"brass",Ct([0,0,0],[Math.PI/2,0,0])),v.add(new St(.3,12,8),"brassDark",Ct([0,0,.36])),v.add(new xt(.38,.06,6,16),"copper",Ct([0,0,.26])),v.add(new Q(.15,.15,1.4,8),"iron",Ct([0,0,-.75],[Math.PI/2,0,0]));for(let g=0;g<4;g++){const p=Ct([0,0,0],[0,0,g*Math.PI/2+s*.5]);v.addM(p,new U(.15,5.1,.13),"woodDark",[0,2.55,.16]),v.addM(p,new U(.11,.5,.11),"woodDark",[0,.2,.16]);const w=.72;v.addM(p,new U(.07,4.15,.08),"wood",[w-.42,2.75,.22]),v.addM(p,new U(.07,4.15,.08),"wood",[w+.5,2.75,.22]);for(let _=0;_<7;_++)v.addM(p,new U(1,.055,.06),"wood",[w+.04,.78+_*.65,.23]);v.addM(p,new U(.86,3.95,.035),"fabricCream",[w+.04,2.75,.26]);for(let _=0;_<4;_++)v.addM(p,new U(.9,.05,.05),s===1?"awningRed":"awningTeal",[w+.04,1.2+_*1.05,.29]);v.addM(p,new St(.09,8,6),"brass",[0,5.15,.16])}return m.add(v.build("windmillSails")),a.add(m),a.userData.selectable={id:"windmill"+s,title:s===1?"The Old Mill":"Aether Windmill "+String.fromCharCode(65+s),subtitle:"Wind-driven grist & saw mill",description:"Aurelia’s windmills turn the island’s steady west wind into torque for grinding grain, sawing timber and pumping aether. Their sails are reefed by the miller whenever the weather turns; the great brake wheel inside meshes with a lantern pinion on the millstone shaft.",focus:{position:[t,r+6.5,e],distance:24,height:5,azimuth:n+.9}},{group:a,sails:m,x:t,z:e,baseY:r,hubY:f,speed:.55+s*.07,phase:s*1.7,smoke:[]}}const Bn={angle:.18,r:45};function bv(i){const t=new ue(i),e=new jt;e.name="beacon";const n=Math.cos(Bn.angle)*Bn.r,s=Math.sin(Bn.angle)*Bn.r,o=ie(n,s),a=Math.atan2(-n,-s);e.position.set(n,o,s),e.rotation.y=a,t.addM(new _t,new Q(3.2,3.5,1.1,20),"stoneWarm",[0,.05,0]),t.addM(new _t,new Q(2.75,2.95,1,20),"stone",[0,1,0]);for(let M=0;M<4;M++)t.addAt(new U(2,.2,.55),"stoneWarm",[0,.62-M*.2,3.35+M*.45]);const r=13.6,l=2.35,c=1.5,u=1.5;t.addM(new _t,new Q(c,l,r,20),"stoneWarm",[0,u+r/2,0]);for(let M=0;M<5;M++){const P=u+1.3+M*2.65,D=Ut(l,c,(P-u)/r)+.05;t.addM(new _t,new xt(D,.12,8,24),M%2?"stone":"brass",[0,P,0],[Math.PI/2,0,0])}{const M=Ct([0,2,l-.1],[0,0,0]);t.addM(M,mn(1.3,2.2,.2,.5),"paintedTeal",[0,0,0]),t.addM(M,gn(1.3,2.2,.2,.28),"brass",[0,0,.05]),t.addM(M,new St(.08,8,6),"gold",[.4,1,.18]),t.addM(M,new U(.17,.28,.17),"lampGlass",[-1.1,2.3,.25]),t.addM(M,new U(.17,.28,.17),"lampGlass",[1.1,2.3,.25])}for(let M=0;M<7;M++){const P=4.4+M*1.35,D=.5+M*1.15,I=Ut(l,c,(P-u)/r)-.06,L=Ct([Math.sin(D)*I,P,Math.cos(D)*I],[0,D,0]);t.addM(L,mn(.55,.95,.12,.55),M%3===1?"windowCool":"windowWarm",[0,0,0]),t.addM(L,gn(.55,.95,.1,.16),"brass",[0,0,.03])}const h=u+r;t.addM(new _t,new Q(2.7,2.3,.3,24),"stone",[0,h+.1,0]),t.addM(new _t,new xt(2.68,.09,6,36),"brass",[0,h+.27,0],[Math.PI/2,0,0]);for(let M=0;M<24;M++){const P=M/24*gt;t.addM(new _t,new Q(.04,.05,.95,5),"iron",[Math.cos(P)*2.55,h+.72,Math.sin(P)*2.55]);const D=(M+1)/24*gt;t.beam(null,"iron",[Math.cos(P)*2.55,h+1.2,Math.sin(P)*2.55],[Math.cos(D)*2.55,h+1.2,Math.sin(D)*2.55],.055,.055,!0)}for(let M=0;M<12;M++){const P=M/12*gt;t.beam(null,"stone",[Math.cos(P)*1.7,h-1.4,Math.sin(P)*1.7],[Math.cos(P)*2.4,h-.05,Math.sin(P)*2.4],.16,.2,!1)}const f=h+.25,d=2.5,m=1.5;t.addM(new _t,new Q(m,m+.15,.45,24),"brass",[0,f+.22,0]);for(let M=0;M<8;M++){const P=M/8*gt+.2;t.addM(new _t,new U(.12,d,.12),"iron",[Math.cos(P)*m,f+.4+d/2,Math.sin(P)*m])}t.addM(new _t,new Q(m+.1,m+.1,.22,24),"brass",[0,f+.42+d,0]),t.addM(new _t,new Q(m-.05,m-.05,.14,24),"brass",[0,f+.42+d*.5,0]);const v=f+.55+d,g=Vo(1.95,2.4,16,"ogee");t.addM(new _t,g,"copperAged",[0,v,0]),t.addM(new _t,new xt(1.96,.1,6,28),"brass",[0,v+.02,0],[Math.PI/2,0,0]);for(let M=0;M<8;M++){const P=M/8*gt;t.beam(null,"copper",[Math.cos(P)*1.92,v+.15,Math.sin(P)*1.92],[Math.cos(P)*.08,v+2.32,Math.sin(P)*.08],.055,.055,!0)}t.addM(new _t,new St(.3,14,10),"gold",[0,v+2.55,0]),t.addM(new _t,new Q(.035,.055,1.6,6),"brass",[0,v+3.35,0]),t.addM(new _t,new St(.13,8,6),"gold",[0,v+4.1,0]),t.addAt(new U(2,.46,.1),"woodDark",[0,4,2.35]),t.addAt(new U(1.84,.34,.05),"sign11",[0,4,2.41]);{const M=Ct([-3.4,0,-.8],[0,.45,0]);t.addM(M,new U(2.5,2.6,2.1),"plasterCream",[0,1.3,0]),t.addM(M,new U(2.7,1,2.3),"stoneWarm",[0,.45,0]),t.addM(M,vn(2.95,1.85,.12,.12,6,4),"roofTealFlat",[0,2.62,0],[.72,0,0]),t.addM(M,vn(2.95,1.85,.12,.12,6,4),"roofTealFlat",[0,2.62,0],[.72,Math.PI,0]);for(const P of[-1,1])t.addM(M,qi(2.1,1.12,.2),"plasterCream",[P*1.15,2.62,0],[0,Math.PI/2,0]);t.addM(M,new U(3,.12,.2),"roofTealFlat",[0,2.72,0]),t.addM(M,new U(.9,1.3,.08),"windowWarm",[.5,1.7,1.07]),t.addM(M,new U(1.06,.12,.2),"woodDark",[.5,1,1.1]),t.addM(M,new U(.8,1.8,.1),"woodRed",[-.65,1.4,1.07]),t.addM(M,new U(.52,1.5,.52),"brick",[.5,3.3,-.4]),t.addM(M,new U(.66,.12,.66),"stone",[.5,4.08,-.4])}Ru(t,2.2,.45,3.1),Cu(t,-2,.55,2.8,.9),Eu(t,1.4,.5,3.2,.6,.3,"woodLight"),e.add(t.build("beacon"));const p=f+.42+d*.5,w=new jt;w.position.set(0,p,0);const _=new Q(m-.16,m-.16,1.15,20,1,!0),y=new Jt(_,i.glass);y.renderOrder=2,w.add(y);const E=new ue(i);E.add(new Q(m-.2,m-.2,d-.2,16,1,!0),"glass",Ct([0,0,0])),E.add(new Q(.55,.65,.7,16),"brass",Ct([0,-.45,0]));for(let M=0;M<4;M++)E.add(new xt(.5+M%2*.12,.08,8,20),"lampGlass",Ct([0,-.05+M*.24,0],[Math.PI/2,0,0]));E.add(new Q(.26,.3,.95,14),"lampGlass",Ct([0,.3,0])),E.add(new te(.5,.34,14),"brass",Ct([0,.95,0])),E.add(new Q(.06,.08,.45,8),"brass",Ct([0,1.2,0])),E.add(new St(.12,10,8),"lampGlass",Ct([0,1.5,0])),w.add(E.build("beaconLens"));const C={uColor:{value:new Tt(1,.82,.5)},uOpacity:{value:0}},R=new Pe({uniforms:C,transparent:!0,depthWrite:!1,blending:Gi,side:Fe,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 uColor; uniform float uOpacity; varying vec2 vUv;
      void main(){ float along = vUv.y; float fade = pow(along, 2.4) * smoothstep(0.0, 0.06, along); float edge = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x); float a = fade * edge * uOpacity; gl_FragColor = vec4(uColor * a, a); }`}),T=new Q(.2,3.6,42,24,8,!0);T.translate(0,-21,0);const A=new Jt(T,R);A.rotation.z=Math.PI/2,A.renderOrder=3;const b=new Jt(T,R);b.rotation.z=-Math.PI/2,b.renderOrder=3,w.add(A,b),e.add(w);const x=new Xs(16764808,0,55,1.8);return x.position.set(0,p,0),e.add(x),e.userData.selectable={id:"beacon",title:"The Aether Beacon",subtitle:"Lighthouse of the upper sky",description:"The easternmost tower of Aurelia. Its Fresnel lens is turned by a belt from the under-island engine and sweeps twin amber beams through the cloud sea at night, guiding airships home. The keeper’s cottage and the little Aether engine at its base are the first lights seen by travellers.",focus:{position:[n,o+12.5,s],distance:38,height:14,azimuth:a+Math.PI+.6}},{group:e,beamPivot:w,beamUniforms:C,lampLight:x,baseY:o,ry:a,lensLocalY:p,lensWorld:new Z(n,o+p,s),bx:n,bz:s,update(M,P){const D=P.lamp;C.uOpacity.value=(.05+.32*D)*(1-P.cloudCover*.35),x.intensity=(.4+14*D)*(1-P.cloudCover*.2)}}}const Uc=[{angle:2.35,r:42.6},{angle:3.35,r:41},{angle:5.05,r:41.6},{angle:.47,r:43}],md=["roofRedFlat","roofTerracottaFlat","roofTealFlat","roofSlateFlat","roofPlumFlat","roofOchreFlat"];function Sv(i,t={}){const e=t.samples||[],n=new jt;n.name="town";const s=new ue(i),o=new wn((pn^5370206)>>>0),a=[],r=[],l=[],c=[],u=[],h=[],f=(M,P,D)=>u.push({x:M,z:P,r:D});f(0,0,8.6);const d=He.angle;f(Math.cos(d)*33.38,Math.sin(d)*33.38,6),f(Math.cos(He.hallAngle)*He.hallR,Math.sin(He.hallAngle)*He.hallR,4.2),f(eo.x,eo.z,6.2),f(Math.cos(On.angle)*On.r,Math.sin(On.angle)*On.r,7.4);for(const M of Uc)f(Math.cos(M.angle)*M.r,Math.sin(M.angle)*M.r,4.1);f(Math.cos(Bn.angle)*Bn.r,Math.sin(Bn.angle)*Bn.r,4.9);function m(M,P,D,I,L){const O=Math.cos(D),F=Math.sin(D);return[M+O*I+F*L,P-F*I+O*L]}function v(M,P,D,I,L){const O=[[0,0]];for(const X of[-1,1])for(const tt of[-1,1])O.push([X*I,tt*L]);O.push([I*1.05,0],[-I*1.05,0],[0,L*1.05],[0,-L*1.05]);let F=1/0,q=-1/0,J=!1;const N=[];for(const[X,tt]of O){const[nt,pt]=m(M,P,D,X,tt),j=ie(nt,pt);N.push(j),F=Math.min(F,j),q=Math.max(q,j),vi(nt,pt,.9)&&(J=!0)}return{min:F,max:q,water:J,hs:N}}function g(M,P,D,I,L,O,F,q,J,N,X=.35){const tt=Math.cos(D),nt=Math.sin(D),pt=Math.cos(q),j=Math.sin(q),k=tt,$=-nt,H=nt,G=tt,B=pt,et=-j,z=j,K=pt,it=O-M,st=F-P,lt=[[k,$],[H,G],[B,et],[z,K]];for(const[ct,ft]of lt){const mt=I*Math.abs(ct*k+ft*$)+L*Math.abs(ct*H+ft*G),yt=J*Math.abs(ct*B+ft*et)+N*Math.abs(ct*z+ft*K);if(Math.abs(it*ct+st*ft)>mt+yt+X)return!1}return!0}function p(M,P,D,I,L){const O=Math.hypot(M,P),F=Math.atan2(P,M),q=Math.hypot(I/2+.4,L/2+.4)+.15;if(O+q*.92>an(F)*.96||O-q<bu+.9||Math.abs(O-35.6)<q+1.9||sr(M,P,pe).d<q+2.4+.6)return!1;const J=ie(M,P);if(J<2.05||vi(M,P,1+q*.25))return!1;let N=J,X=J;for(const[k,$]of[[q*.7,0],[-q*.7,0],[0,q*.7],[0,-q*.7],[q*.5,q*.5],[-q*.5,-q*.5],[q*.5,-q*.5],[-q*.5,q*.5]]){const H=M+k,G=P+$;if(vi(H,G,.9))return!1;const B=ie(H,G);if(N=Math.min(N,B),X=Math.max(X,B),Math.hypot(H,G)>an(Math.atan2(G,H))*.955)return!1}if(X-N>2.2)return!1;const tt=Math.cos(D),nt=Math.sin(D),pt=I/2+.35,j=L/2+.35;for(let k=0;k<e.length;k++){const $=e[k],H=$.x-M,G=$.z-P,B=tt*H-nt*G,et=nt*H+tt*G,z=Math.max(0,Math.abs(B)-pt),K=Math.max(0,Math.abs(et)-j),it=$.hw+.5;if(z*z+K*K<it*it)return!1}for(let k=0;k<u.length;k++){const $=u[k];if((M-$.x)**2+(P-$.z)**2<($.r+q)**2)return!1}for(let k=0;k<c.length;k++){const $=c[k],H=$.r+q+.3;if(!((M-$.x)**2+(P-$.z)**2>H*H)&&$.hw&&g(M,P,D,I/2+.25,L/2+.25,$.x,$.z,$.ry,$.hw,$.hd,.38))return!1}return!0}function w(M,P,D,I,L={}){const O=I.w??4.6,F=I.d??4.2,q=O/2+.45,J=F/2+.45,N=v(M,P,D,q,J),X=N.max-.03,tt=Au(s,i,o,M,P,D,{...I,baseY:X}),nt=Math.max(1.3,N.max-N.min+2),pt=Ct([M,X,P],[0,D,0]);s.addM(pt,new U(tt.bw+.5,nt,tt.bd+.5),"stoneDark",[0,-nt/2-.02,0]),s.addM(pt,new U(tt.bw+.72,.16,tt.bd+.72),"stoneWarm",[0,-.08,0]),l.push(tt),c.push({x:M,z:P,ry:D,r:Math.hypot(tt.bw,tt.bd)/2,hw:tt.bw/2+.2,hd:tt.bd/2+.2}),a.push(...tt.smoke);const j={x:M,z:P,ry:D,...tt};return L.id&&(j.selectable={id:L.id,title:L.title,subtitle:L.subtitle,description:L.description,focus:{position:[M,X+(L.focusHeight??5),P],distance:L.distance??26,height:7,azimuth:L.azimuth}},j.userData=j.selectable,r.push(j.selectable)),j}function _(M,P,D,I,L,O,F,q,J=0,N=!1){const X=P.clone().multiply(Ct([D,I,L],[0,J,0]));if(M.addM(X,new U(O+.2,F+.16,.1),"woodDark",[0,0,0]),M.addM(X,new U(O+.34,.07,.16),"brass",[0,F/2+.1,0]),M.addM(X,new U(O+.34,.07,.16),"brass",[0,-F/2-.1,0]),M.addM(X,new In(O,F),"sign"+q,[0,0,.056]),N)for(const tt of[-O/2+.2,O/2-.2])M.addM(X,new Q(.035,.035,.75,6),"iron",[tt,F/2+.5,0])}function y(M,P,D,I,L,O,F,q,{arched:J=!1,mullion:N="woodDark",rotY:X=0,sill:tt=!0}={}){const nt=M.clone().multiply(Ct([P,D,I],[0,X,0]));J?(s.addM(nt,mn(L,O,.12,.55),F,[0,0,0]),s.addM(nt,gn(L,O,.14,.17),q,[0,0,.025])):(s.addM(nt,new U(L,O,.12),F,[0,O/2,0]),s.addM(nt,new U(L+.26,.16,.2),q,[0,O+.06,.02]),s.addM(nt,new U(.17,O+.1,.2),q,[-L/2-.06,O/2,.02]),s.addM(nt,new U(.17,O+.1,.2),q,[L/2+.06,O/2,.02]),tt&&s.addM(nt,new U(L+.34,.13,.3),"stone",[0,-.04,.06])),s.addM(nt,new U(.055,O*.9,.07),N,[0,O*.46,.075]),s.addM(nt,new U(L*.92,.055,.07),N,[0,O*.5,.075]);for(const pt of[-1,1])s.addM(nt,new U(L*.3,O*.4,.06),N,[pt*L*.255,O*.5,.075]);return nt}{const L=Math.cos(2.02)*25.2,O=Math.sin(2.02)*25.2,F=L-Math.sin(2.02)*4.1,q=O+Math.cos(2.02)*4.1,J=Math.PI-2.02;w(F,q,J,{style:"tudor",w:6.6,d:4.9,floors:3,groundH:2.65,floorH:1.8,halfTimber:!0,jetty:!0,kind:"gableFront",plaster:"plasterCream",groundMat:"stoneWarm",roof:"roofRedFlat",pitch:.82,signIdx:0,awning:"awningRed",shop:!0,porch:!0,arched:!0,shuttered:!0,shutters:!0,balcony:!0,turret:!0,turretSide:1,turretRadius:.95,dormers:!0,chimneys:2,curve:.2},{id:"meridian",title:"The Meridian Inn",subtitle:"Alehouse & posting house · est. 1851",description:"Three storeys of jettied timber and warm lamplight, The Meridian has lodged travellers since the first airships found Aurelia. Its corner turret carries a gilded meridian line, and the cellars are cut straight into the island rock. Try the cloudberry cordial and the clockwork roast.",focusHeight:6.2,distance:30,azimuth:J+.55});const N=l[l.length-1],X=Ct([F,N.baseY,q],[0,J,0]);s.addM(X,new U(.09,.09,1.2),"iron",[N.w/2-.25,3.55,N.d/2+.65]),s.addM(X,new U(.06,.72,.06),"iron",[N.w/2-.25,3.25,N.d/2+1.15]),_(s,X,N.w/2-.25,2.55,N.d/2+1.15,1.35,.72,12%12,Math.PI/2);const[tt,nt]=m(F,q,J,-N.w/2-.6,N.d/2+.8);sv(s,tt,ie(tt,nt),nt,J+.2)}{const I=3.8000000000000003,L=Math.cos(2.02)*25+Math.sin(2.02)*I,O=Math.sin(2.02)*25-Math.cos(2.02)*I,F=-2.02;w(L,O,F,{style:"tudor",w:5.6,d:4.3,floors:2,groundH:2.85,floorH:1.95,halfTimber:!0,jetty:!0,kind:"gableFront",plaster:"plasterOchre",groundMat:"brick",roof:"roofSlateFlat",pitch:.78,signIdx:2,awning:"awningTeal",shop:!0,porch:!0,arched:!0,balcony:!0,turret:!1,dormers:!0,chimneys:1,curve:.16},{id:"wayfarer",title:"The Wayfarer",subtitle:"Outfitters for the cloud roads",description:"Waxed canvas coats, brass telescopes, rope, compasses and cloud-proof boots: The Wayfarer has equipped every expedition that ever left Aurelia. The landlord keeps a weather-eye on the harbour and a kettle always on the hob.",focusHeight:5.4,distance:27,azimuth:F+.5})}{const L=Math.cos(2.95)*25,O=Math.sin(2.95)*25,F=L-Math.sin(2.95)*4.35,q=O+Math.cos(2.95)*4.35,J=Math.PI-2.95,N=8.2,tt=v(F,q,J,N/2+.6,5.4/2+.6).max-.03,nt=Ct([F,tt,q],[0,J,0]),pt=.45,j=3,k=2.7,$=pt+j+k;s.addM(nt,new U(N+1.1,2.4,5.4+1.1),"stoneDark",[0,-1.2,0]),s.addM(nt,new U(N+.8,.9,5.4+.8),"stoneWarm",[0,0,0]),s.addM(nt,new U(N+.35,.2,5.4+.35),"stone",[0,pt+.08,0]),s.addM(nt,new U(N,j,5.4),"brick",[0,pt+j/2,0]),s.addM(nt,new U(N-.06,k,5.4-.06),"brick",[0,pt+j+k/2,0]);for(const bt of[-1,1])for(const V of[-1,1])s.addM(nt,new U(.6,j+k,.6),"stoneWarm",[bt*(N/2-.22),pt+(j+k)/2,V*(5.4/2-.22)]),s.addM(nt,new U(.74,.22,.74),"stone",[bt*(N/2-.22),pt+j+k-.1,V*(5.4/2-.22)]);s.addM(nt,new U(N+.18,.22,5.4+.18),"stone",[0,pt+j,0]),s.addM(nt,new U(N+.24,.12,5.4+.24),"brass",[0,pt+j-.18,0]),s.addM(nt,new U(N+.5,.32,5.4+.5),"stone",[0,$,0]),s.addM(nt,new U(N+.7,.16,5.4+.7),"brass",[0,$-.14,0]);const H=5.4/2+.055,G=-5.4/2-.055,B=N/2+.055;for(const bt of[-3.05,-1.65,-.25])y(nt,bt,pt+.5,H,1,1.95,"windowWarm","stoneWarm",{arched:!0});y(nt,2.55,pt,H+.02,1.75,2.55,"woodDark","stone",{arched:!0,mullion:"iron"}),s.addM(nt,new U(.1,2.2,.08),"brass",[2.55,pt+1.1,H+.12]);for(const bt of[pt+.5,pt+1.5])s.addM(nt,new U(1.7,.1,.08),"iron",[2.55,bt,H+.12]);for(const bt of[-3.25,-1.62,0,1.62,3.25])y(nt,bt,pt+j+.62,H,.82,1.35,"windowWarm","stoneWarm");for(const bt of[-1,1]){const V=bt*B,S=bt*Math.PI/2;for(const Y of[-1.9,-.55,.8])y(nt,V,pt+.5,Y,.95,1.9,"windowWarm","stoneWarm",{arched:!0,rotY:S});for(const Y of[-1.8,-.6,.6,1.8])y(nt,V,pt+j+.62,Y,.78,1.35,"windowCool","stoneWarm",{rotY:S})}for(const bt of[-2.5,-.9,.9,2.5])y(nt,bt,pt+.55,G,.9,1.7,"windowWarm","stoneWarm",{arched:!0,rotY:Math.PI});for(const bt of[-2.8,-1,1,2.8])y(nt,bt,pt+j+.62,G,.8,1.3,"windowCool","stoneWarm",{rotY:Math.PI});{const bt=nt.clone().multiply(Ct([0,pt+j+.32,H+.12],[0,0,0]));s.addM(bt,new U(4.7,.84,.13),"woodDark",[0,0,0]),s.addM(bt,new U(4.86,.08,.19),"brass",[0,.46,0]),s.addM(bt,new U(4.86,.08,.19),"brass",[0,-.46,0]),s.addM(bt,new In(4.5,.66),"sign1",[0,0,.072])}for(const[bt,V]of[[-3.92,"brass"],[3.94,"copper"]]){s.addM(nt,new Q(.11,.11,$-.1,8),V,[bt,.45+($-.45)/2,H+.2]);for(const S of[1.1,3.4,5.5])s.addM(nt,new xt(.15,.055,6,10),"brass",[bt,S,H+.2],[Math.PI/2,0,0])}s.addM(nt,new Q(.1,.1,N+.9,8),"copperAged",[0,2.95,H+.18],[0,0,Math.PI/2]);for(const bt of[-2.9,.9])s.addM(nt,new xt(.2,.045,6,14),"paintedRed",[bt,3.2,H+.3]),s.addM(nt,new U(.36,.045,.045),"paintedRed",[bt,3.2,H+.3]),s.addM(nt,new U(.045,.36,.045),"paintedRed",[bt,3.2,H+.3]);{const S=H+.34;s.addM(nt,new xt(.68,.1,8,26),"brass",[3.75,3.55,S]),s.addM(nt,new xt(.3,.06,6,16),"brassDark",[3.75,3.55,S]),s.addM(nt,new Q(.16,.16,.36,12),"iron",[3.75,3.55,S],[Math.PI/2,0,0]);for(let Y=0;Y<6;Y++){const ot=Y/6*Math.PI;s.addM(nt,new U(.09,1.28,.07),"brassDark",[3.75,3.55,S],[0,0,ot])}s.addM(nt,new Q(.07,.07,.9,8),"steel",[3.75,3.55,S-.16],[Math.PI/2,0,0])}const et=2.35,z=Math.atan2(et,N/2+.42),K=Math.hypot(N/2+.42,et);s.addM(nt,vn(5.4+.9,K,.16,.16,6,6),"roofSlateFlat",[0,$+.2,0],[z,Math.PI/2,0]),s.addM(nt,vn(5.4+.9,K,.16,.16,6,6),"roofSlateFlat",[0,$+.2,0],[z,-Math.PI/2,0]);for(const bt of[5.4/2+.02,-5.4/2-.02])s.addM(nt,qi(N+.3,et+.12,.36),"brick",[0,$+.6+(et+.12)/2-.45,bt]),s.addM(nt,new Q(.16,.16,.28,8),"stone",[0,$+.6+et+.45,bt],[Math.PI/2,0,0]),s.addM(nt,new Dn(.55,20),"windowGold",[0,$+.95,bt+Math.sign(bt)*.2]),s.addM(nt,new xt(.57,.1,6,20),"stoneWarm",[0,$+.95,bt+Math.sign(bt)*.22]),s.addM(nt,new U(.07,1,.06),"iron",[0,$+.95,bt+Math.sign(bt)*.24]);const it=$+.2+et-.12;{const Y=it+.5;for(const ot of[-1,1]){s.addM(nt,new U(.08,1.15,4.4),"glass",[ot*.95/2,Y,0]);for(const rt of[-4.4/2+.1,0,4.4/2-.1])s.addM(nt,new U(.12,1.15+.08,.12),"iron",[ot*.95/2,Y,rt]);s.addM(nt,new U(.1,.1,4.4+.3),"iron",[ot*.95/2-.02,Y-1.15/2-.24,0])}for(let ot=0;ot<5;ot++)s.addM(nt,new U(.95+.16,.06,.06),"iron",[0,Y,-4.4/2+.1+ot*(4.4-.2)/4]);s.addM(nt,vn(4.4+.3,.82,.05,.08,2,3),"roofSlateFlat",[0,Y+1.15/2+.08,0],[.62,Math.PI/2,0]),s.addM(nt,vn(4.4+.3,.82,.05,.08,2,3),"roofSlateFlat",[0,Y+1.15/2+.08,0],[.62,-Math.PI/2,0]),s.addM(nt,new U(.12,.12,4.4+.34),"brass",[0,Y+1.15/2+.62,0])}const st=3.15,lt=-1.85,ct=$+8.3;s.addM(nt,new U(1.35,ct+1.2,1.35),"brick",[st,(ct-1.2)/2+.1,lt]),s.addM(nt,new U(1.5,.35,1.5),"stone",[st,ct-1.7,lt]),s.addM(nt,new U(1.56,.4,1.56),"stoneWarm",[st,ct-.2,lt]),s.addM(nt,new U(1.1,.5,1.1),"brick",[st,ct+.2,lt]),s.addM(nt,new U(1.3,.18,1.3),"stone",[st,ct+.48,lt]);for(const bt of[ct-5,ct-3])s.addM(nt,new U(1.42,.14,1.42),"brass",[st,bt,lt]);s.addM(nt,new U(2.4,.28,1),"woodLight",[2.55,pt+.02,5.4/2+.65]),gd(s,nt,1.7,.45,5.4/2+.7,.62,.2),gd(s,nt,3.35,.45,5.4/2+.75,.5,-.3),Av(s,nt,3.85,.45,5.4/2+.55,.85);const[ft,mt]=m(F,q,J,st,lt);a.push({x:ft,y:tt+ct+.55,z:mt,w:1.15,rate:1.5,phase:.3});const yt={id:"factory",title:"Aether & Co. Brassworks",subtitle:"Manufactory of clockwork & aetheric engines",description:"The island’s largest works: lathes, gear-cutters and steam hammers under one slate roof. Aether & Co. cast the clock-tower drive gears, forged the dock crane and build the pressure hulls of the merchant airships. The great brick stack vents the engine house below, and the copper mains carry aether from the under-island turbines to the whole town.",focus:{position:[F,tt+6,q],distance:34,height:10,azimuth:J+.55}};r.push(yt),c.push({x:F,z:q,ry:J,r:Math.hypot(N,5.4)*.5+.6,hw:N/2+.7,hd:5.4/2+.7})}{const L=Math.cos(2.95)*21.4+Math.sin(2.95)*3.95,O=Math.sin(2.95)*21.4-Math.cos(2.95)*3.95,F=-2.95;w(L,O,F,{style:"shop",w:5.7,d:4.6,floors:2,groundH:3.15,floorH:2.5,kind:"gableSide",plaster:"brick",groundMat:"brick",roof:"roofSlateFlat",pitch:.62,jetty:!1,halfTimber:!1,signIdx:4,awning:"awningOchre",shop:!0,chimneys:1,tallChimney:6,tallChimneyX:1.9,tallChimneyZ:-1,balcony:!1,dormers:!0},{id:"workshop",title:"The Brassworks Cooperative",subtitle:"Guild workshop of instrument-makers",description:"A dozen independent artisans share this workshop: clockmakers, lens-grinders, barometer and automaton makers. Its shopfront glows late into the night, and the tall copper-hooded stack is the sign that a new order of precision parts is on the bench.",focusHeight:5.2,distance:27,azimuth:F+.5})}{const L=Math.cos(4.12)*23-Math.sin(4.12)*3.75,O=Math.sin(4.12)*23+Math.cos(4.12)*3.75,F=Math.PI-4.12;w(L,O,F,{style:"shop",w:5.2,d:4.1,floors:2,groundH:3.1,floorH:2.35,kind:"gableFront",plaster:"plasterCream",groundMat:"stoneWarm",roof:"roofTealFlat",pitch:.8,jetty:!0,halfTimber:!0,signIdx:8,awning:"awningOchre",shop:!0,chimneys:2,dormers:!0,balcony:!0,curve:.2},{id:"kettle",title:"The Tidy Kettle",subtitle:"Tea room & pâtisserie",description:"Copper kettles sing all day behind the mullioned windows of this crooked little tea house. Cloudberry tarts, honey cake and a dozen blends from the Botanica conservatory are served beneath the striped awning. Townsfolk say the clock in the back room never loses a second.",focusHeight:5,distance:26,azimuth:F+.5})}{const L=Math.cos(-.48)*25.2,O=Math.sin(-.48)*25.2,F=L-Math.sin(-.48)*3.7,q=O+Math.cos(-.48)*3.7,J=Math.PI- -.48;w(F,q,J,{style:"shop",w:4.4,d:4.1,floors:3,groundH:3.15,floorH:2.35,kind:"gableFront",plaster:"plasterSage",groundMat:"woodDark",roof:"roofPlumFlat",pitch:.85,jetty:!0,halfTimber:!0,signIdx:3,awning:"awningPlum",shop:!0,chimneys:1,dormers:!0,balcony:!0,turret:!0,turretSide:-1,turretRadius:.8,shutters:!0},{id:"books",title:"Morrow Books",subtitle:"Booksellers, map-makers & stationers",description:"A tall, narrow shop that smells of paper, ink and pipe smoke. Morrow’s prints the island’s charts and tide-tables of the cloud sea, binds the observatory’s annals, and keeps in its back room a locked cabinet of books that “fell from the sky”.",focusHeight:5.6,distance:26,azimuth:J+.5})}{const L=Math.cos(5.35)*23.4,O=Math.sin(5.35)*23.4,F=L+Math.sin(5.35)*4.1,q=O-Math.cos(5.35)*4.1,J=-5.35,N=5.6,X=.45,tt=X+1+1.6,pt=v(F,q,J,N/2+.6,4.8/2+.7).max-.03,j=Ct([F,pt,q],[0,J,0]);s.addM(j,new U(N+1.3,2.4,4.8+1.4),"stoneDark",[0,-1.2,0]),s.addM(j,new U(N+1,.55,4.8+1.1),"stoneWarm",[0,.08,0]),s.addM(j,new U(N+.5,.3,4.8+.6),"stone",[0,.45,0]);for(const B of[-1,1])s.addM(j,new U(.42,1,4.8+.2),"stoneWarm",[B*(N/2-.05),X+.5,0]);for(const B of[-1,1])s.addM(j,new U(N+.2,1,.42),"stoneWarm",[0,X+.5,B*(4.8/2-.05)]);s.addM(j,new U(N+.36,.14,4.8+.36),"brass",[0,X+1.02,0]);for(const B of[-1,1]){s.addM(j,new U(.08,1.62,4.8),"glass",[B*(N/2),X+1+.81,0]);for(const et of[-4.8/2+.12,-4.8/4+.03,0,4.8/4-.03,4.8/2-.12])s.addM(j,new U(.13,1.72,.1),"iron",[B*(N/2),X+1+.81,et]);s.addM(j,new U(.1,.1,4.8+.1),"iron",[B*(N/2),tt,0])}const k=N/2,$=new Q(k,k,4.8,22,1,!0,Math.PI/2,Math.PI);$.rotateX(Math.PI/2),s.addM(j,$,"glass",[0,tt,0]);for(const B of[-1,1]){const et=new Dn(k,22,0,Math.PI);s.addM(j,et,"glass",[0,tt,B*(4.8/2-.02)],[0,B>0?0:Math.PI,0]),s.addM(j,new xt(k+.04,.09,6,24,Math.PI),"iron",[0,tt,B*(4.8/2+.02)]),s.addM(j,new U(N+.3,.16,.2),"brass",[0,tt,B*(4.8/2+.02)])}for(const B of[-4.8/2+.35,-4.8/4-.1,0,4.8/4+.1,4.8/2-.35])s.addM(j,new xt(k+.06,.075,6,26,Math.PI),"iron",[0,tt,B]);s.addM(j,new xt(k+.1,.05,6,26,Math.PI),"brass",[0,tt,4.8/2-.1]),s.addM(j,new Q(.07,.07,4.8+.25,8),"brass",[0,tt+k+.08,0],[Math.PI/2,0,0]);const H=tt+k;s.addM(j,new Q(.95,1.1,.55,12),"stoneWarm",[0,H-.1,0]),s.addM(j,new Q(.8,.8,.8,12,1,!0),"glass",[0,H+.55,0]);for(let B=0;B<8;B++){const et=B/8*gt;s.addM(j,new U(.09,.9,.09),"iron",[Math.cos(et)*.82,H+.55,Math.sin(et)*.82])}s.addM(j,new xt(.86,.065,6,16),"brass",[0,H+.95,0],[Math.PI/2,0,0]),s.addM(j,new xt(.86,.065,6,16),"brass",[0,H+.15,0],[Math.PI/2,0,0]),s.addM(j,Vo(1.08,1.65,12,"ogee"),"copperAged",[0,H+1,0]),s.addM(j,new St(.12,8,6),"gold",[0,H+2.85,0]),s.addM(j,new Q(.03,.045,.7,6),"brass",[0,H+3.25,0]);{const B=j.clone().multiply(Ct([0,0,2.4299999999999997],[0,0,0]));s.addM(B,mn(1.7,2.5,.12,.5),"windowWarm",[0,X,0]),s.addM(B,gn(1.7,2.5,.18,.26),"brass",[0,X,0]),s.addM(B,new U(.075,2.25,.06),"iron",[0,X+1.16,.08]);for(const et of[X+.6,X+1.25,X+1.85])s.addM(B,new U(1.5,.065,.06),"iron",[0,et,.08]);s.addM(B,new U(4.5,.78,.16),"woodDark",[0,X+2.92,.1]),s.addM(B,new U(4.66,.08,.22),"brass",[0,X+3.34,.1]),s.addM(B,new U(4.66,.08,.22),"brass",[0,X+2.5,.1]),s.addM(B,new In(4.3,.62),"sign6",[0,X+2.92,.19]);for(let et=0;et<3;et++)s.addM(j,new U(2.8,.18,.55),"stone",[0,.32-et*.17,4.8/2+.55+et*.4])}const G=[[-1.5,-1.2,2.5],[1.45,-.6,2.9],[.2,-1.75,2.2],[-1.3,1.2,2],[1.3,1.35,2.4]];for(const[B,et,z]of G){s.addM(j,new Q(.09,.14,z,7),"wood",[B,X+z/2,et]),s.addM(j,new St(.24,8,6),"paintedGreen",[B,X+z+.05,et]);for(let K=0;K<7;K++){const it=K/7*gt+B,st=.5+K%2*.2;s.addM(j,new te(.16,1.35,4),K%2?"paintedGreen":"plasterSage",[B+Math.cos(it)*.5,X+z-.1-st*.25,et+Math.sin(it)*.5],[0,-it,-1.05-st*.3])}}for(let B=0;B<9;B++){const et=-2.1+B*.63%4.2,z=-1.9+B*1.37%3.5;s.addM(j,new St(.22+B%3*.05,8,6),B%3===0?"paintedGreen":B%3===1?"plasterSage":"awningOchre",[et,X+.35,z]);const K=B%4===0?"awningRed":B%4===1?"plasterLilac":B%4===2?"awningOchre":"plasterRose";s.addM(j,new St(.085,6,5),K,[et+.16,X+.52,z+.1]),s.addM(j,new St(.07,6,5),K,[et-.14,X+.48,z-.12])}for(let B=0;B<8;B++)s.addM(j,new U(.9,.05,1.15),B%2?"stone":"stoneWarm",[-1.75+B%4*1.15,X+.03,-1.4+Math.floor(B/4)*2.6]);for(const B of[-1,1])s.addM(j,new Q(.07,.07,4.8,8),"copper",[B*(N/2+.28),X+.14,0],[Math.PI/2,0,0]),s.addM(j,new Q(.07,.07,1,8),"copper",[B*(N/2+.28),X-.35,4.8/2-.2]);for(const B of[-1,1])s.addM(j,new U(.7,.5,1.5),"woodDark",[B*(N/2+.35),X+.15,4.8/2-.4]),s.addM(j,new te(.3,.8,6),"paintedGreen",[B*(N/2+.35),X+.8,4.8/2-.75]),s.addM(j,new te(.32,.9,6),"awningOchre",[B*(N/2+.35),X+.85,4.8/2-.2]),s.addM(j,new St(.24,8,6),"lampGlass",[B*(N/2+.42),X+2.1,4.8/2+.1]),s.addM(j,new te(.26,.2,6),"brass",[B*(N/2+.42),X+2.38,4.8/2+.1]),s.addM(j,new Q(.04,.05,2.1,6),"iron",[B*(N/2+.42),X+1.05,4.8/2+.1]);r.push({id:"botanica",title:"The Botanica Conservatory",subtitle:"Glasshouse & botanical garden",description:"A cathedral of iron, brass and glass, warmed through the winter by copper pipes from the under-island engine. Here the island’s gardeners coax cloud-orchids, lantern palms and tea shrubs into bloom, and every spring the conservatory opens its doors for the Festival of Seeds.",focus:{position:[F,pt+3.8,q],distance:26,height:6,azimuth:J+.55}}),c.push({x:F,z:q,ry:J,r:4.6,hw:3.45,hd:3.15})}{const L=Math.cos(4.55)*39.2,O=Math.sin(4.55)*39.2,F=L-Math.sin(4.55)*3.55,q=O+Math.cos(4.55)*3.55,J=Math.PI-4.55;w(F,q,J,{style:"shop",w:4.6,d:4,floors:2,groundH:3.15,floorH:2.45,kind:"gableFront",plaster:"plasterBlue",groundMat:"stoneWarm",roof:"roofTealFlat",pitch:.8,jetty:!0,halfTimber:!0,signIdx:9,awning:"awningTeal",shop:!0,chimneys:1,dormers:!0,balcony:!0,turret:!1,shutters:!0,curve:.18},{id:"windward",title:"Windward Chandlery",subtitle:"Ship chandlers & airship outfitters",description:"Tucked beside the harbour road, Windward sells everything an airship needs: varnished envelope silk, brass valves, pressure gauges, storm lanterns and tins of aether. The proprietor will also mend a torn envelope or tune a lift engine for the price of a story.",focusHeight:5.3,distance:26,azimuth:J+.5})}function E(M){return M==="inner"?o.pick(["tudor","townhouse","cottage","shop","townhouse","cottage"]):M==="outer"?o.pick(["cottage","cottage","tudor","shop","townhouse"]):M==="spoke"?o.pick(["tudor","townhouse","shop","cottage","townhouse","shop"]):M==="country"?o.pick(["cottage","cottage","tudor"]):o.pick(["cottage","cottage","tudor","gable"])}function C(M){const P=E(M),D={style:P};return P==="shop"?(D.shop=!0,D.signIdx=o.int(0,9),D.awning=o.pick(["awningRed","awningTeal","awningOchre","awningPlum"]),D.w=o.range(4.2,5.3),D.d=o.range(3.9,4.6)):M==="country"&&(D.w=o.range(4,5),D.d=o.range(3.8,4.6)),o.chance(M==="country"?.35:.28)&&(D.balcony=!0),o.chance(M==="country"?.2:.14)&&(D.turret=!0),o.chance(.3)&&(D.shutters=!0),o.chance(.4)&&(D.signIdx=o.int(0,9)),D.turretSide=o.sign(),M==="inner"&&(D.floors=o.chance(.45)?3:2,D.roof=o.pick(md)),M==="outer"&&(D.roof=o.pick(md)),D}function R(M,P,D,I,L,O){const F=L.w??4.6,q=L.d??4.2;return p(M,P,D,F,q)?w(M,P,D,L):null}for(const M of Su)for(const P of[-1,1])for(const D of[16.7,19.7,23.2,26.3,29]){if(o.chance(.1))continue;const I=C("spoke"),O=2.1+(I.d??4.2)/2+o.range(0,.12),F=D+o.range(-.25,.25),q=Math.cos(M)*F,J=Math.sin(M)*F,N=q+P*-Math.sin(M)*O,X=J+P*Math.cos(M)*O,tt=(P>0?Math.PI-M:-M)+o.range(-.045,.045);R(N,X,tt,"spoke",I)}for(let M=.07;M<gt;M+=.165)if(!o.chance(.1))for(const P of[0,.55,-.4]){const D=17.55+o.range(-.15,.15)+P,I=Math.cos(M+o.range(-.03,.03))*D,L=Math.sin(M+o.range(-.03,.03))*D,O=C("inner"),F=-M-Math.PI/2;if(R(I,L,F,"inner",O))break}for(let M=.02;M<gt;M+=.18)if(!o.chance(.1))for(const P of[0,.5,-.35]){const D=26.85+o.range(-.15,.15)+P,I=Math.cos(M+o.range(-.03,.03))*D,L=Math.sin(M+o.range(-.03,.03))*D,O=C("outer"),F=Math.PI/2-M;if(R(I,L,F,"outer",O))break}for(let M=.04;M<gt;M+=.21)if(!o.chance(.25))for(const P of[0,.4,-.35]){const D=22.95+o.range(-.2,.2)+P,I=Math.cos(M)*D,L=Math.sin(M)*D,O=C("inner");O.style==="shop"&&o.chance(.5)&&(O.style="cottage");const F=Math.PI/2-M+o.range(-.03,.03);if(R(I,L,F,"inner",O))break}let T=0;for(let M=0;M<260&&T<10;M++){const P=o.range(0,gt),D=o.range(19.6,29.6),I=Math.cos(P)*D,L=Math.sin(P)*D,O=C("country"),F=ge.cx-I,q=ge.cz-L,J=Math.hypot(F,q)<17?Math.atan2(F,q)+o.range(-.3,.3):-P-Math.PI/2+o.range(-.3,.3);R(I,L,J,"country",O)&&T++}for(let M=.1;M<gt;M+=.31)if(!o.chance(.16))for(const P of[41.75,42.9]){const D=P+o.range(-.4,.4),I=Math.cos(M)*D,L=Math.sin(M)*D,O=C("country"),F=-M-Math.PI/2;if(R(I,L,F,"country",O))break}const A=tn.groundY,b=[{a:.16,awning:"awningOchre",sign:8},{a:1.72,awning:"awningRed",sign:0},{a:3.3,awning:"awningTeal",sign:6},{a:4.86,awning:"awningPlum",sign:3}];for(const M of b){const D=Math.cos(M.a)*9.8,I=Math.sin(M.a)*9.8;rv(s,i,D,A+.06,I,-M.a-Math.PI/2,M.awning,M.sign);const L=-Math.sin(M.a),O=Math.cos(M.a);vd(s,D+L*1.6,A+.06,I+O*1.6,.5,-M.a,"woodLight"),o.chance(.7)&&vd(s,D-L*1.55,A+.06,I-O*1.55,.42,-M.a+.3,"wood")}for(const M of[.92,2.48,4.1,5.64]){const D=Math.cos(M)*10.15,I=Math.sin(M)*10.15;Ev(s,D,A+.06,I,-M-Math.PI/2)}for(const M of[.785,2.356,3.927,5.498]){const D=Math.cos(M)*10.72,I=Math.sin(M)*10.72;Tu(s,D,A+.06,I,{h:4.2,scale:1.1})}for(const M of[1.25,2.88,4.48,5.92]){const D=Math.cos(M)*10.5,I=Math.sin(M)*10.5;av(s,D,A+.06,I,1.5,.62,.55,!0)}for(const M of[.62,2.42,3.98,5.6]){const D=Math.cos(M)*10.55,I=Math.sin(M)*10.55;s.addAt(new Q(.11,.18,.45,8),"stoneDark",[D,A+.29,I]),s.addAt(new Q(.035,.06,6,8),"brass",[D,A+3.45,I]),s.addAt(new St(.1,8,6),"gold",[D,A+6.5,I]),s.addAt(new Q(.05,.05,.2,6),"woodDark",[D,A+5.95,I],[Math.PI/2,0,M+Math.PI/2]),h.push({x:D,y:A+5.9,z:I,ry:M+.9,scale:1.25})}const x=(M,P,D)=>{for(let I=0;I<e.length;I++){const L=e[I],O=M-L.x,F=P-L.z;if(O*O+F*F<D*D)return!0}return!1};for(let M=.16;M<gt;M+=.36){const D=Math.cos(M)*14.35,I=Math.sin(M)*14.35;x(D,I,1.05)||ie(D,I)<2||vi(D,I,1)||Ea(s,D,ie(D,I),I,{h:3.3,ry:M,glass:"lampGlass"})}for(let M=.05;M<gt;M+=.29){const D=Math.cos(M)*29.95,I=Math.sin(M)*29.95;if(x(D,I,1.2)||ie(D,I)<2.05||vi(D,I,1))continue;let L=!1;for(const O of c)if((D-O.x)**2+(I-O.z)**2<1.2*1.2){L=!0;break}L||Ea(s,D,ie(D,I),I,{h:3.4,ry:M+Math.PI,glass:"lampGlassCool"})}for(const[M,P]of[[33.6,-1],[36.9,1],[40.3,-1],[42.6,1]]){const I=1.55*P,L=Math.cos(4.55)*M-Math.sin(4.55)*I,O=Math.sin(4.55)*M+Math.cos(4.55)*I;if(x(L,O,1.1)||Math.abs(Math.hypot(L,O)-35.6)<1.9||vi(L,O,1.2))continue;let F=!1;for(const q of c)if((L-q.x)**2+(O-q.z)**2<(q.r*.85)**2){F=!0;break}F||Ea(s,L,ie(L,O),O,{h:3.3,double:!0,glass:"lampGlass"})}for(let M=0;M<7;M++){const P=-.82+M*.27,[D,I]=Tv(P,1.42);x(D,I,1.1)||vi(D,I,.8)||ie(D,I)<2||Ea(s,D,ie(D,I),I,{h:3,glass:"lampGlassCool"})}return n.add(s.build("town")),n.userData.town={houses:l,placed:c,selectables:r,smoke:a,flagSpots:h},{group:n,houses:l,placed:c,selectables:r,smoke:a,flagSpots:h,builder:s}}function Tv(i,t){return ii(i,t)}function gd(i,t,e,n,s,o,a){const r=t.clone().multiply(Ct([e,n+o/2,s],[0,a,0]));i.addM(r,new U(o,o,o),"woodLight",[0,0,0]),i.addM(r,new U(o+.05,.07,.07),"woodDark",[0,o*.3,o/2+.01]),i.addM(r,new U(o+.05,.07,.07),"woodDark",[0,-o*.3,o/2+.01]),i.addM(r,new U(.07,o*1.15,.06),"woodDark",[0,0,o/2+.03],[0,0,Math.PI/4])}function Av(i,t,e,n,s,o){i.addM(t,new Q(.28*o,.28*o,.72*o,10),"wood",[e,n+.36*o,s]);for(const a of[.14,.58])i.addM(t,new xt(.29*o,.028*o,6,12),"iron",[e,n+a*o,s],[Math.PI/2,0,0]);i.addM(t,new Q(.24*o,.24*o,.04,10),"woodDark",[e,n+.73*o,s])}function vd(i,t,e,n,s,o,a){const r=Ct([t,e+s/2,n],[0,o,0]);i.addM(r,new U(s,s,s),a,[0,0,0]),i.addM(r,new U(s+.05,.065,.065),"woodDark",[0,s*.28,s/2+.01]),i.addM(r,new U(s+.05,.065,.065),"woodDark",[0,-s*.28,s/2+.01])}function Ev(i,t,e,n,s){const o=Ct([t,e,n],[0,s,0]);i.addM(o,new U(1.7,.08,.5),"woodLight",[0,.46,0]);for(const a of[-.72,0,.72])i.addM(o,new U(.2,.05,.46),"woodDark",[a,.515,0]);i.addM(o,new U(1.7,.08,.08),"woodLight",[0,.78,-.26]),i.addM(o,new U(1.7,.08,.08),"woodLight",[0,.98,-.3]);for(const a of[-.72,.72])i.addM(o,new U(.08,.46,.46),"iron",[a,.23,0]),i.addM(o,new U(.07,.62,.07),"iron",[a,.76,-.27],[-.14,0,0]),i.addM(o,new U(.07,.44,.07),"iron",[a,.67,.23]),i.addM(o,new St(.065,6,5),"brass",[a,1.05,-.31])}const as=i=>new Tt(i);function yo(i,t={}){const e=new Sn({color:i,roughness:t.roughness??.85,metalness:0,flatShading:!!t.flatShading}),{uTime:n,uWind:s}=t.uniforms;return e.onBeforeCompile=o=>{o.uniforms.uTime=n,o.uniforms.uWind=s,o.vertexShader=`uniform float uTime;
uniform float uWind;
`+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec4 swWp = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float swPh = swWp.x * 0.27 + swWp.z * 0.21 + swWp.y * 0.13;
        float swAmp = ${(t.amp??.035).toFixed(4)} * uWind * ${t.stiff?"0.35":"1.0"};
        float swH = max(transformed.y, 0.0);
        float sw = sin(uTime * 1.35 + swPh) + 0.45 * sin(uTime * 2.3 + swPh * 1.7 + 1.3);
        transformed.x += sw * swAmp * swH;
        transformed.z += cos(uTime * 1.1 + swPh * 1.3) * swAmp * 0.6 * swH;
      #endif
    `)},e.customProgramCacheKey=()=>"aurelia-sway-"+(t.amp??.035)+(t.stiff?"-s":""),e}function Ni(i){return _i(i.map(([t,e,n,s])=>{const o=new _t().compose(new Z(...e),new Xe().setFromEuler(new xn(...n||[0,0,0])),new Z(...s||[1,1,1]));return t.applyMatrix4(o),t}),!1)}function Cv(){const i={};{const t=Ni([[new Q(.22,.42,3.2,7),[0,1.6,0]],[new Q(.1,.17,1.5,6),[.45,3.2,.1],[0,0,-.55]],[new Q(.09,.15,1.4,6),[-.4,3.25,-.15],[.2,0,.6]],[new Q(.07,.12,1.2,6),[.05,3.3,.4],[-.5,0,0]]]),e=Ni([[new Oe(1.85,1),[0,4.8,0],[0,.3,0],[1,.9,1]],[new Oe(1.45,1),[1.35,4.1,.25],[0,.8,0],[1,.9,1]],[new Oe(1.4,1),[-1.25,4.25,-.35],[0,1.4,0],[1,.9,1]],[new Oe(1.35,1),[.15,4.15,1.25],[0,2.1,0],[1,.85,1]],[new Oe(1.3,1),[-.25,4.3,-1.25],[0,.4,0],[1,.85,1]],[new Oe(1.1,1),[.35,5.7,-.2],[0,1.1,0],[1,.85,1]]]);i.oak={trunk:t,canopy:e,colors:["#4e7a3b","#5a8845","#456f40","#678c47","#527f4a","#74964b","#3f6942"],w:1.9}}{const t=Ni([[new Q(.18,.32,2.4,7),[0,1.2,0]]]),e=Ni([[new te(1.75,2.6,9),[0,3.1,0]],[new te(1.45,2.4,9),[0,4.45,0]],[new te(1.1,2.2,9),[0,5.75,0]],[new te(.72,2,8),[0,6.95,0]]]);i.spruce={trunk:t,canopy:e,colors:["#2f5144","#365b4b","#3b6350","#2b4a3f","#416a54"],w:1.35}}{const t=Ni([[new Q(.15,.3,2.2,7),[0,1.1,0]],[new Q(.07,.12,1.2,6),[.35,2.5,.05],[0,0,-.55]],[new Q(.06,.1,1.1,6),[-.3,2.45,-.1],[.15,0,.55]]]),e=Ni([[new Oe(1.5,1),[0,3.65,0],[0,.3,0],[1,.85,1]],[new Oe(1.15,1),[1,3.15,.2],[0,1,0],[1,.85,1]],[new Oe(1.1,1),[-.95,3.2,-.25],[0,1.8,0],[1,.85,1]],[new Oe(1,1),[.1,3.2,1],[0,2.4,0],[1,.85,1]],[new Oe(.95,1),[.2,4.3,-.1],[0,.7,0],[1,.85,1]]]);i.blossom={trunk:t,canopy:e,colors:["#e9a9b8","#f2c3c9","#eab8cb","#f4d5d0","#de93ab","#f0cbd1"],w:1.45}}{const t=Ni([[new Q(.15,.28,1.5,7),[0,.75,0]]]),e=Ni([[new Oe(1.05,1),[0,2.6,0],[0,.4,0],[1,1.45,1]],[new Oe(.88,1),[0,4.2,0],[0,1.3,0],[1,1.5,1]],[new Oe(.62,1),[0,5.6,0],[0,.2,0],[1,1.5,1]]]);i.cypress={trunk:t,canopy:e,colors:["#33594a","#3b6552","#2f5145","#456f58","#385f4d"],w:.95}}return i}function Rv(i,t={}){const e=t.samples||[],n=t.placed||[],s=new jt;s.name="nature";const o=new wn(1851880565),a={uTime:{value:0},uWind:{value:1}},r=new De,l=new Tt,c=[{x:0,z:0,r:9.4},{x:Math.cos(He.angle)*33.38,z:Math.sin(He.angle)*33.38,r:6.4},{x:Math.cos(He.hallAngle)*He.hallR,z:Math.sin(He.hallAngle)*He.hallR,r:4.6},{x:eo.x,z:eo.z,r:6.3},{x:Math.cos(On.angle)*On.r,z:Math.sin(On.angle)*On.r,r:8.2},{x:Math.cos(Bn.angle)*Bn.r,z:Math.sin(Bn.angle)*Bn.r,r:5.2},...Uc.map(p=>({x:Math.cos(p.angle)*p.r,z:Math.sin(p.angle)*p.r,r:4.3}))];function u(p,w,_){for(let y=0;y<e.length;y++){const E=e[y],C=p-E.x,R=w-E.z,T=E.hw+_;if(C*C+R*R<T*T)return!0}return!1}function h(p,w,_,y){const E=Math.cos(p.ry),C=Math.sin(p.ry),R=w-p.x,T=_-p.z,A=E*R-C*T,b=C*R+E*T;return Math.abs(A)<(p.hw||2.5)+y&&Math.abs(b)<(p.hd||2.5)+y}function f(p,w,_,{nearBuilding:y=1,track:E=2.4,roadMargin:C=.8}={}){const R=Math.hypot(p,w),T=Math.atan2(w,p);if(R>an(T)-2-_||R<12.2||Math.abs(R-35.6)<E+_||vi(p,w,1.1+_*.6)||ie(p,w)<2.02||sr(p,w,pe).d<3.2+_+.8||u(p,w,C+_))return!1;for(const b of c){const x=p-b.x,M=w-b.z;if(x*x+M*M<(b.r+_)*(b.r+_))return!1}for(const b of n){const x=p-b.x,M=w-b.z;if(!(x*x+M*M>(b.r+_+y+2.5)**2)&&(h(b,p,w,_*.7+y)||x*x+M*M<(b.r*.8+_+y)**2))return!1}return!0}const d=Cv(),m={oak:[],spruce:[],blossom:[],cypress:[]};function v(p,w,_,y=.85,E=1.45){const C=d[p],R=o.range(y,E),T=C.w*R*.55;return f(w,_,T,{nearBuilding:1.1,track:2.5})?(m[p].push({x:w,y:ie(w,_)-.08,z:_,s:R,rot:o.range(0,gt),tilt:o.range(-.05,.05)}),!0):!1}for(let p=0;p<420;p++){const w=o.range(0,gt),_=an(w)-3.2,y=o.range(39.2,Math.max(40.5,_)),E=Math.cos(w)*y,C=Math.sin(w)*y,R=o.range(0,1),T=R<.5?"oak":R<.82?"spruce":R<.93?"cypress":"blossom";v(T,E,C,.9,1.55)}for(let p=0;p<220;p++){const w=o.range(0,gt),_=o.range(14.8,31.5),y=Math.cos(w)*_,E=Math.sin(w)*_,C=o.range(0,1),R=C<.45?"oak":C<.68?"blossom":C<.86?"cypress":"spruce";v(R,y,E,.75,1.15)}for(const[p,w,_,y]of[["blossom",2,8.6,1.05],["blossom",-3.8,8.8,1],["oak",4.1,28.9,1.25],["oak",12.8,27.9,1.15],["cypress",-17.9,-10.2,1],["cypress",-16.9,-18.3,.95],["spruce",-25.9,-19.2,1.15],["spruce",-27.4,-9.6,1.1],["blossom",-20.4,-20.6,.95],["oak",16.3,13.4,1.05],["oak",5.2,10.3,.95],["cypress",20.4,-3.5,1],["blossom",13.2,-23.6,.9],["blossom",7.8,-25.5,.9],["oak",-15.6,26.8,1.1],["spruce",-28.6,18.2,1.05],["spruce",26.6,20.4,1],["cypress",-8.2,30.4,.95]])v(p,w,_,y*.96,y*1.04);const g={};for(const p of Object.keys(d)){const w=m[p];if(!w.length)continue;const _=d[p],y=i.woodDark,E=new fn(_.trunk,y,w.length),C=yo(16777215,{uniforms:a,amp:.022,roughness:.82}),R=new fn(_.canopy,C,w.length);R.instanceColor=new We(new Float32Array(w.length*3),3);const T=_.colors.map(as);for(let A=0;A<w.length;A++){const b=w[A];r.position.set(b.x,b.y,b.z),r.rotation.set(b.tilt,b.rot,b.tilt*.6),r.scale.set(b.s,b.s*o.range(.92,1.12),b.s),r.updateMatrix(),E.setMatrixAt(A,r.matrix),R.setMatrixAt(A,r.matrix);const x=T[o.int(0,T.length-1)];l.copy(x).multiplyScalar(o.range(.86,1.1)),p==="blossom"&&o.chance(.08)&&l.set("#fff4ee"),R.setColorAt(A,l)}E.castShadow=!0,E.receiveShadow=!0,E.frustumCulled=!1,R.castShadow=!0,R.receiveShadow=!0,R.frustumCulled=!1,E.name="treeTrunks_"+p,R.name="treeCanopy_"+p,E.instanceMatrix.needsUpdate=!0,R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0),s.add(E,R),g[p]=w.length}{const p=[];for(let T=0;T<4;T++){const A=new te(.07,.62,4);A.translate(0,.31,0);const b=new _t().compose(new Z((T-1.5)*.09,0,T%2*.08-.04),new Xe().setFromEuler(new xn(T%2?.18:-.14,T*1.4,T%2?.25:-.22)),new Z(1,.8+T%3*.18,1));A.applyMatrix4(b),p.push(A)}const w=_i(p,!1),_=[];let y=0;for(;_.length<1700&&y++<9e3;){const T=o.range(0,gt),A=an(T)-2.2,b=Math.sqrt(o.range(169,A*A)),x=Math.cos(T)*b,M=Math.sin(T)*b;f(x,M,.15,{nearBuilding:.35,track:1.5,roadMargin:.35})&&(Kr(x,M,.15)||_.push({x,y:ie(x,M),z:M,s:o.range(.75,1.55),rot:o.range(0,gt)}))}const E=yo(16777215,{uniforms:a,amp:.085,roughness:.9}),C=new fn(w,E,_.length);C.instanceColor=new We(new Float32Array(_.length*3),3);const R=["#5d8a45","#6b9550","#4f7c40","#7a9f57","#648f4a","#86a85e","#587f46"].map(as);for(let T=0;T<_.length;T++){const A=_[T];r.position.set(A.x,A.y-.02,A.z),r.rotation.set(0,A.rot,0),r.scale.set(A.s,A.s*o.range(.85,1.3),A.s),r.updateMatrix(),C.setMatrixAt(T,r.matrix),l.copy(R[o.int(0,R.length-1)]).multiplyScalar(o.range(.85,1.08)),C.setColorAt(T,l)}C.receiveShadow=!0,C.castShadow=!1,C.frustumCulled=!1,C.name="grassTufts",C.instanceMatrix.needsUpdate=!0,C.instanceColor&&(C.instanceColor.needsUpdate=!0),s.add(C)}{const p=new Oe(.62,1);p.scale(1.15,.78,1.05);const w=[];let _=0;for(;w.length<150&&_++<3e3;){const M=o.range(0,gt),P=an(M)-2.6,D=o.range(13.2,P),I=Math.cos(M)*D,L=Math.sin(M)*D;f(I,L,.55,{nearBuilding:.55,track:2,roadMargin:.5})&&w.push({x:I,y:ie(I,L),z:L,s:o.range(.65,1.35),rot:o.range(0,gt)})}const y=yo(16777215,{uniforms:a,amp:.03,roughness:.88,flatShading:!0}),E=new fn(p,y,w.length);E.instanceColor=new We(new Float32Array(w.length*3),3);const C=["#4f7a3d","#5f8a47","#42704a","#6c934f","#557f42","#3d6845"].map(as);for(let M=0;M<w.length;M++){const P=w[M];r.position.set(P.x,P.y+.25*P.s,P.z),r.rotation.set(0,P.rot,0),r.scale.set(P.s,P.s,P.s),r.updateMatrix(),E.setMatrixAt(M,r.matrix),l.copy(C[o.int(0,C.length-1)]).multiplyScalar(o.range(.86,1.1)),E.setColorAt(M,l)}E.castShadow=!0,E.receiveShadow=!0,E.frustumCulled=!1,E.name="bushes",s.add(E);const R=[];for(_=0;R.length<260&&_++<5e3;){const M=o.range(0,gt),P=o.range(13,an(M)-2.6),D=Math.cos(M)*P,I=Math.sin(M)*P;f(D,I,.2,{nearBuilding:.45,track:1.7,roadMargin:.4})&&(Kr(D,I,.25)||R.push(D,ie(D,I),I))}const T=_i([new Q(.022,.03,.5,4).translate(0,.25,0),new St(.1,5,4).translate(0,.54,0),new St(.07,5,4).translate(.16,.42,.05),new St(.065,5,4).translate(-.13,.36,-.08)],!1),A=R.length/3*3,b=new fn(T,yo(16777215,{uniforms:a,amp:.11,roughness:.8}),A);b.instanceColor=new We(new Float32Array(A*3),3);const x=["#f4e6a4","#f2b8c6","#f6f2e6","#f0c36a","#d98fc2","#f09a8a","#f7e07c","#e86f7a","#c9b3f0"].map(as);as("#5b8a44");for(let M=0;M<A;M++){const P=Math.floor(M/3)*3,D=R[P]+o.range(-.35,.35),I=R[P+2]+o.range(-.35,.35),L=ie(D,I),O=o.range(.7,1.3);r.position.set(D,L-.02,I),r.rotation.set(o.range(-.12,.12),o.range(0,gt),o.range(-.15,.15)),r.scale.set(O,O*o.range(.9,1.25),O),r.updateMatrix(),b.setMatrixAt(M,r.matrix),l.copy(x[o.int(0,x.length-1)]),b.setColorAt(M,l)}b.frustumCulled=!1,b.name="wildflowers",b.castShadow=!1,s.add(b)}{const p=_i([new Q(.022,.035,1.25,4).translate(0,.62,0),new Q(.02,.03,.95,4).rotateZ(.12).translate(.1,.47,.03),new Q(.018,.028,1.05,4).rotateZ(-.14).translate(-.09,.52,-.04),new Q(.04,.045,.26,5).translate(0,1.32,0)],!1),w=[];for(let x=0;x<300&&w.length<120;x++){const M=o.range(0,gt),P=o.range(1.02,1.09),[D,I]=ii(Math.cos(M)*ge.rx*P,Math.sin(M)*ge.rz*P),L=ie(D,I);Kr(D,I,-.35)||u(D,I,.3)||w.push({x:D,y:Math.max(L,ge.y-.22),z:I,s:o.range(.75,1.35),rot:o.range(0,gt)})}for(let x=0;x<200&&w.length<190;x++){const M=o.range(.1,.95),P=Math.min(pe.length-2,Math.floor(M*(pe.length-1))),D=M*(pe.length-1)-P,I=Ut(pe[P][0],pe[P+1][0],D),L=Ut(pe[P][1],pe[P+1][1],D),O=pe[P+1][0]-pe[P][0],F=pe[P+1][1]-pe[P][1],q=Math.hypot(O,F)||1,J=o.sign(),N=o.range(2.15,2.9),X=I+-F/q*N*J,tt=L+O/q*N*J,nt=ie(X,tt);vi(X,tt,-.25)||u(X,tt,.4)||nt<.5||w.push({x:X,y:Math.max(nt,.55),z:tt,s:o.range(.7,1.25),rot:o.range(0,gt)})}const _=yo(16777215,{uniforms:a,amp:.06,roughness:.86}),y=new fn(p,_,w.length);y.instanceColor=new We(new Float32Array(w.length*3),3);const E=["#6f8a4c","#8a9a55","#597546","#7c9554","#a39a5c"].map(as);for(let x=0;x<w.length;x++){const M=w[x];r.position.set(M.x,M.y,M.z),r.rotation.set(0,M.rot,0),r.scale.set(M.s,M.s,M.s),r.updateMatrix(),y.setMatrixAt(x,r.matrix),y.setColorAt(x,l.copy(E[o.int(0,E.length-1)]))}y.castShadow=!1,y.receiveShadow=!0,y.frustumCulled=!1,y.name="reeds",s.add(y);const C=new Dn(.42,9,.35,gt-.6);C.rotateX(-Math.PI/2);const R=[];for(let x=0;x<120&&R.length<34;x++){const M=o.range(0,gt),P=Math.sqrt(o.range(.08,.5)),[D,I]=ii(Math.cos(M)*ge.rx*P,Math.sin(M)*ge.rz*P);u(D,I,1.1)||R.push({x:D,z:I,s:o.range(.7,1.5),rot:o.range(0,gt)})}const T=new fn(C,new Sn({color:5209413,roughness:.75,side:Fe}),R.length);for(let x=0;x<R.length;x++){const M=R[x];r.position.set(M.x,ge.y+.025+x%4*.004,M.z),r.rotation.set(0,M.rot,0),r.scale.set(M.s,1,M.s),r.updateMatrix(),T.setMatrixAt(x,r.matrix)}T.receiveShadow=!0,T.frustumCulled=!1,T.name="lilyPads",s.add(T);const A=_i([new te(.11,.2,5).translate(0,.1,0),new te(.09,.17,5).rotateZ(.6).translate(.12,.08,0),new te(.09,.17,5).rotateZ(-.6).translate(-.12,.08,0)],!1),b=new fn(A,new Sn({color:16107219,roughness:.62,emissive:3807778,emissiveIntensity:.25}),Math.min(12,R.length));for(let x=0;x<b.count;x++){const M=R[(x*3+1)%R.length];r.position.set(M.x+.15,ge.y+.06,M.z-.1),r.rotation.set(0,x*1.3,0),r.scale.setScalar(o.range(1,1.6)),r.updateMatrix(),b.setMatrixAt(x,r.matrix)}b.castShadow=!1,b.frustumCulled=!1,b.name="lotus",s.add(b)}{const p=new Oe(.8,1);{const E=p.attributes.position,C=new wn(9911);for(let R=0;R<E.count;R++){const T=.78+C.range(0,.45);E.setXYZ(R,E.getX(R)*T,E.getY(R)*T*.75,E.getZ(R)*T)}p.computeVertexNormals()}const w=[];for(let E=0;E<140&&w.length<26;E++){const C=o.range(0,gt),R=o.range(1,1.13),[T,A]=ii(Math.cos(C)*ge.rx*R,Math.sin(C)*ge.rz*R);u(T,A,.8)||w.push({x:T,z:A,s:o.range(.45,1.25),y:ge.y-.12+o.range(0,.18)})}for(let E=0;E<90&&w.length<44;E++){const C=o.range(.05,.98),R=Math.min(pe.length-2,Math.floor(C*(pe.length-1))),T=C*(pe.length-1)-R,A=Ut(pe[R][0],pe[R+1][0],T),b=Ut(pe[R][1],pe[R+1][1],T),x=pe[R+1][0]-pe[R][0],M=pe[R+1][1]-pe[R][1],P=Math.hypot(x,M)||1,D=o.sign(),I=o.range(1.8,2.6),L=A+-M/P*I*D,O=b+x/P*I*D;u(L,O,.5)||Math.hypot(L,O)>an(Math.atan2(O,L))-3||w.push({x:L,z:O,s:o.range(.35,.85),y:ie(L,O)-.12})}for(let E=0;E<200&&w.length<84;E++){const C=o.range(0,gt),R=an(C)-3.2,T=o.range(13.4,R),A=Math.cos(C)*T,b=Math.sin(C)*T;f(A,b,.75,{nearBuilding:.7,track:2,roadMargin:.6})&&w.push({x:A,z:b,s:o.range(.4,1.45),y:ie(A,b)-.14-o.range(0,.12)})}const _=new fn(p,new Sn({color:9144448,roughness:.93,metalness:.02,flatShading:!0}),w.length);_.instanceColor=new We(new Float32Array(w.length*3),3);const y=["#8d8a82","#7b7872","#9a958a","#6f6e6b","#858078"].map(as);for(let E=0;E<w.length;E++){const C=w[E];r.position.set(C.x,C.y+.15*C.s,C.z),r.rotation.set(o.range(0,3),o.range(0,gt),o.range(0,3)),r.scale.set(C.s*o.range(.8,1.4),C.s*o.range(.55,1),C.s*o.range(.8,1.3)),r.updateMatrix(),_.setMatrixAt(E,r.matrix),_.setColorAt(E,l.copy(y[o.int(0,y.length-1)]))}_.castShadow=!0,_.receiveShadow=!0,_.frustumCulled=!1,_.name="boulders",s.add(_)}return{group:s,swayUniforms:a,treeCounts:g,update(p,w){a.uTime.value=p,a.uWind.value=Vt(w,.1,2.4)}}}const Pv=new Z(0,-30.5,0),Ja=.62,he=13.2,el=.4,on=3.25,Ce=-2.05,Ro=-1.85,Nn=-2.65,un=-4.3,Md=-6.1,Wn=1.5,$n=4.2,ks=2.45,Ca=.085,Os=[];for(let i=0;i<7;i++)Os.push(i*gt/7+.17);const xd=.28,Dv=[{id:"G0",teeth:44,pos:[0,0],mat:"brass",spokes:6,thickness:.94,rim:.62,phase:.13,hub:"brassDark"},{id:"G1",teeth:14,pos:[8.12,0],parent:"G0",mat:"steel",solid:!0,thickness:.58,hub:"brassDark",pulley:{r:1.05,mat:"brass"}},{id:"G2",teeth:22,pos:[8.9952,4.9632],parent:"G1",mat:"copper",spokes:4,thickness:.64,rim:.5,hub:"brassDark"},{id:"G3",teeth:12,pos:[-7.105,-3.313],parent:"G0",mat:"bronze",solid:!0,thickness:.52,hub:"steel"},{id:"G4",teeth:18,pos:[-7.517,4.34],parent:"G0",mat:"brassPolished",spokes:4,thickness:.6,rim:.5,hub:"brassDark",pulley:{r:1.05,mat:"brass"}},{id:"G5",teeth:15,pos:[-4.13,-7.153],parent:"G0",mat:"copper",spokes:3,thickness:.55,rim:.42,hub:"brassDark"},{id:"G6",teeth:10,pos:[-1.0989,-8.903],parent:"G5",mat:"steel",solid:!0,thickness:.48,hub:"brassPolished"},{id:"G7",teeth:28,pos:[7.1276,-7.1276],parent:"G0",mat:"brass",spokes:5,thickness:.7,rim:.55,hub:"copper"}],Iv=[{id:"TL",cx:-11.6,cy:-2,R:2.48,blades:9,bladeMat:"copper",hubMat:"brass",shroudMat:"copperAged",beltFrom:"G4",rPulley:1.95,mat:"copper",phase:.4,dir:-1,off:[-3.6,-.5,1.1]},{id:"TR",cx:12.35,cy:-3.05,R:2.48,blades:8,bladeMat:"brassPolished",hubMat:"steel",shroudMat:"brassDark",beltFrom:"G1",rPulley:1.9,mat:"brass",phase:1.1,dir:-1,off:[3.7,-.6,1.1]}],Ra=[{x:-3.9,y:-12.75,ratio:2.45,phase:.3,off:[-1.7,-3.2,0]},{x:3.9,y:-12.75,ratio:-2.45,phase:1.4,off:[1.7,-3.2,0]}],jn=2.05;function Lv(i,t,e=!1){const n=[];for(let s=0;s<t;s++){const o=(e?-1:1)*(s/t)*gt;n.push(new wt(Math.cos(o)*i,Math.sin(o)*i))}return n}function Uv({teeth:i,module:t,thickness:e,rimDepth:n,solid:s}){const o=t*i/2,a=o+t*1.02,r=o-t*1.25,l=r-t*.05,c=gt/i,u=[];for(let v=0;v<i;v++){const g=v*c;u.push(new wt(Math.cos(g-c*.315)*l,Math.sin(g-c*.315)*l)),u.push(new wt(Math.cos(g-c*.255)*(r+(a-r)*.35),Math.sin(g-c*.255)*(r+(a-r)*.35))),u.push(new wt(Math.cos(g-c*.148)*a,Math.sin(g-c*.148)*a)),u.push(new wt(Math.cos(g+c*.148)*a,Math.sin(g+c*.148)*a)),u.push(new wt(Math.cos(g+c*.255)*(r+(a-r)*.35),Math.sin(g+c*.255)*(r+(a-r)*.35))),u.push(new wt(Math.cos(g+c*.315)*l,Math.sin(g+c*.315)*l)),i<=28?(u.push(new wt(Math.cos(g+c*.405)*l,Math.sin(g+c*.405)*l)),u.push(new wt(Math.cos(g+c*.595)*l,Math.sin(g+c*.595)*l))):u.push(new wt(Math.cos(g+c*.5)*l,Math.sin(g+c*.5)*l))}const h=new Zi(u),f=s?0:o-t*1.25-n;!s&&f>t*.4&&h.holes.push(new ko(Lv(f,Math.max(28,i*2),!0)));const d=Math.min(.034,t*.12,e*.1),m=new ai(h,{depth:e,bevelEnabled:d>.004,bevelThickness:d,bevelSize:d,bevelSegments:1,steps:1,curveSegments:1});return m.translate(0,0,-e/2),m.computeVertexNormals(),{geo:m,rp:o,ro:a,rf:r,rIn:Math.max(f,0)}}function Fv(i,t,e,n){const s=t.thickness??.55,o=t.solid??t.teeth<=12,a=t.rim??e*2.3,r=Uv({teeth:t.teeth,module:e,thickness:s,rimDepth:a,solid:o}),{rp:l,ro:c,rf:u,rIn:h}=r,f=t.z??n.z??0,d=new jt;d.name="gear_"+t.id,d.position.set(t.pos[0],t.pos[1],f);const m=new Jt(r.geo,i[t.mat]);m.castShadow=!0,m.receiveShadow=!0,d.add(m);const v=new ue(i),g=Math.max(e*2.3,l*.17+e*.35),p=t.hub||"brassDark",w=t.spokeMat||t.mat,_=new Q(g,g*1.06,s+.34,22).rotateX(Math.PI/2);v.addAt(_,p),v.addAt(new Q(g*.62,g*.7,.16,18).rotateX(Math.PI/2),"brassPolished",[0,0,s/2+.23]),v.addAt(new xt(g*.92,e*.16,6,22),"brassPolished",[0,0,s/2+.06]);const y=Math.max(5,Math.min(10,Math.round(t.teeth/4)));for(let E=0;E<y;E++){const C=E/y*gt+.2;v.addAt(new St(e*.32,6,5),"brassPolished",[Math.cos(C)*g*.84,Math.sin(C)*g*.84,s/2+.22])}if(!o&&h>g*1.15){const E=t.spokes??(t.teeth>=36?6:t.teeth>=20?4:3),C=g*.72,R=h+a*.55,T=Math.max(e*1.05,(R-C)*.12),A=R-C;for(let b=0;b<E;b++){const x=b/E*gt+(t.spokeOffset??.26),M=(C+R)/2,P=new U(A,T,s*.52);v.addAt(P,w,[Math.cos(x)*M,Math.sin(x)*M,0],[0,0,x]),v.addAt(new Q(g*.42,g*.42,s*.6,10).rotateX(Math.PI/2),"brassDark",[Math.cos(x+gt/E/2)*(C+h)*.56,Math.sin(x+gt/E/2)*(C+h)*.56,0])}v.addAt(new xt(h+a*.32,a*.26,6,36),w,[0,0,0])}else v.addAt(new xt(Math.max(g*1.1,l*.58),e*.11,6,26),"brassDark",[0,0,s/2+.045]);if(t.pulley){const E=t.pulley.r,C=Ro-(t.z??0);v.addAt(new xt(E,.13,8,40),t.pulley.mat||"brass",[0,0,C]),v.addAt(new xt(E*.78,.08,6,32),"brassDark",[0,0,C]),v.addAt(new Q(.34,.34,.55,14).rotateX(Math.PI/2),p,[0,0,C]);for(let R=0;R<5;R++){const T=R/5*gt+.3;v.addAt(new U(E*.86,.2,.18),"brassDark",[Math.cos(T)*E*.5,Math.sin(T)*E*.5,C],[0,0,T])}for(let R=0;R<4;R++){const T=R*gt/4+.7;v.addAt(new Q(.085,.085,.36,8).rotateX(Math.PI/2),"steel",[Math.cos(T)*E,Math.sin(T)*E,C+.06])}}return d.add(v.build("gearRig_"+t.id)),{pivot:d,info:r,thickness:s,teeth:t.teeth,rp:l,ro:c,rIn:h,solid:o}}function Pu(i,t,e,n={}){const s=new Map,o=[];for(const a of t){const r=Fv(i,a,e,n),{teeth:l}=r;let c,u;if(!a.parent)c=a.ratio??1,u=a.phase??.13;else{const f=s.get(a.parent);if(!f)throw new Error("[mechanics] parent gear not yet built: "+a.parent);const d=Math.atan2(a.pos[1]-f.pos[1],a.pos[0]-f.pos[0]),m=f.teeth,v=l;c=-f.ratio*m/v,u=d+Math.PI-gt/v*(.5-(d-f.phase)*m/gt)}const h={...r,...a,pos:a.pos,ratio:c,phase:u,parent:a.parent||null,meshParent:a.parent||null,meshDir:a.parent?Math.atan2(a.pos[1]-s.get(a.parent).pos[1],a.pos[0]-s.get(a.parent).pos[0]):0};s.set(a.id,h),o.push(h)}return o}function Du(i,t){for(let e=0;e<i.length;e++){const n=i[e];n.pivot.rotation.z=n.phase+n.ratio*t}}function ac(i,t,e,n,s=48){const o=e[0]-i[0],a=e[1]-i[1],r=Math.hypot(o,a),l=Math.atan2(a,o),c=Math.acos(Vt((t-n)/r,-.999,.999)),u=l+c,h=l-c,f=[],d=Math.max(8,Math.round(s*(gt-2*c)/gt)),m=Math.max(4,Math.round(s*(2*c)/gt));for(let v=0;v<=m;v++){const g=Ut(u,h,v/m);f.push([e[0]+Math.cos(g)*n,e[1]+Math.sin(g)*n])}for(let v=0;v<=d;v++){const g=Ut(h,u-gt,v/d);f.push([i[0]+Math.cos(g)*t,i[1]+Math.sin(g)*t])}return f}function Nv(i){const t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return{cum:t,total:t[t.length-1]}}function kv(i,t,e){const n=t.total;e=(e%n+n)%n;const s=t.cum;let o=0,a=s.length-1;for(;o+1<a;){const d=o+a>>1;s[d]<=e?o=d:a=d}const r=s[a]-s[o]||1,l=(e-s[o])/r,c=Ut(i[o][0],i[a][0],l),u=Ut(i[o][1],i[a][1],l),h=(i[a][0]-i[o][0])/r,f=(i[a][1]-i[o][1])/r;return{x:c,y:u,tx:h,ty:f}}function zv(i,t,e,n,s,o=.13,a=.44,r=Ro){const l=ac(t,e+o,n,s+o,64),c=ac(t,e,n,s,64),u=new Zi(l.map(d=>new wt(d[0],d[1])));u.holes.push(new ko(c.slice().reverse().map(d=>new wt(d[0],d[1]))));const h=new ai(u,{depth:a,bevelEnabled:!1,steps:1,curveSegments:1});h.translate(0,0,r-a/2);const f=new Jt(h,i.rubber);return f.castShadow=!0,f.receiveShadow=!0,f.name="driveBelt",f}function nl(i,t=1.3){return new Sn({color:729638,emissive:i,emissiveIntensity:t,roughness:.32,metalness:.15})}function Ov(i){const t=new jt;t.name="clockAlcoveMechanism";const s=Pu(i,[{id:"CA",teeth:20,pos:[0,0],mat:"brass",spokes:4,thickness:.14,rim:.13,phase:.2,hub:"brassDark",z:.16},{id:"CB",teeth:10,pos:[.8568,-.1511],parent:"CA",mat:"steel",solid:!0,thickness:.12,hub:"brassPolished",z:.16},{id:"CC",teeth:14,pos:[.7359,-.8365],parent:"CB",mat:"copper",spokes:3,thickness:.13,rim:.14,hub:"brassDark",z:.16}],.058,{z:.16});for(const a of s)a.pivot.position.set(a.pos[0]+.1,a.pos[1]+.62,a.pos[2]),t.add(a.pivot);const o=new ue(i);o.addAt(new U(2.5,2.25,.08),"bronze",[.28,.1,.02]),o.addAt(new xt(1.2,.06,6,36),"brassPolished",[.28,.1,.07]);for(const a of s)o.addAt(new Q(.075,.09,.3,12).rotateX(Math.PI/2),"brassPolished",[a.pos[0]+.1,a.pos[1]+.62,.32]),o.addAt(new Q(.16,.16,.08,14).rotateX(Math.PI/2),"iron",[a.pos[0]+.1,a.pos[1]+.62,.05]);return o.addAt(new Q(.055,.055,.95,10),"steel",[.1,1.45,.2]),o.addAt(new xt(.09,.03,6,16).rotateX(Math.PI/2),"brassPolished",[.1,1.05,.2]),o.addAt(new Q(.12,.12,.1,14).rotateX(Math.PI/2),"brass",[.1,1.02,.2]),t.add(o.build("alcoveRig")),t.userData.selectableRef="clockwork",t.position.set(3.86,10.35,0),t.rotation.y=Math.PI/2,{group:t,gears:s,update(a){Du(s,a*.78)}}}function Bv(i,t={}){const e=new jt;e.name="engine",e.position.copy(Pv),e.userData.selectableRef="engine";const n=nl(3662034,1.35),s=nl(16757575,1.25),o=nl(7324927,1.1),a=[n,s,o],r=new wn(714722),l=new jt;l.name="engineFrame";const c=new jt;c.name="gearTrain";const u=new jt;u.name="frontBrackets";const h=new jt;h.name="crankAssembly";const f=new jt;f.name="flywheel";const d=new jt;d.name="conduits",e.add(l,c,u,h,f,d);const m=Pu(i,Dv,xd,{z:el}),v=new Map(m.map(x=>[x.id,x]));for(const x of m)x.pivot.position.z=el,x.pivot.userData.selectableRef="engine",c.add(x.pivot);{const x=new ue(i);x.addAt(new xt(4.55,.085,8,72),"brassPolished",[0,0,.5]),x.addAt(new xt(4.55,.06,8,72),"copper",[0,0,-.5]);for(let M=0;M<12;M++){const P=M*gt/12+.1;x.addAt(new Q(.11,.11,.06,10).rotateX(Math.PI/2),"brassPolished",[Math.cos(P)*5.28,Math.sin(P)*5.28,.5])}v.get("G0").pivot.add(x.build("greatWheelTrim"))}{const x=new ue(i);for(const M of m){const P=M.pos[0],D=M.pos[1],I=M.id==="G0"?0:on-Ce+1.2;if(M.id==="G0")continue;const L=(on+Ce)/2;x.addAt(new Q(.3,.3,I,14).rotateX(Math.PI/2),"steel",[P,D,L]),x.addAt(new Q(.42,.42,.14,6).rotateX(Math.PI/2),"brassPolished",[P,D,on+.42]),x.addAt(new Q(.38,.38,.1,16).rotateX(Math.PI/2),"brass",[P,D,on+.3]),x.addAt(new xt(.42,.11,6,16),"brassDark",[P,D,Ce])}x.addAt(new Q(.52,.56,7.4,20).rotateX(Math.PI/2),"steel",[0,0,.85]),x.addAt(new Q(.8,.8,.5,18).rotateX(Math.PI/2),"brassPolished",[0,0,5.6]),x.addAt(new Q(.95,.95,.24,20).rotateX(Math.PI/2),"brassDark",[0,0,5.95]),x.addAt(new xt(1.15,.16,8,26),"brass",[0,0,6.12]),v.get("G0"),x.addAt(new Q(.68,.78,.7,18).rotateX(Math.PI/2),"brass",[0,0,3.25]),c.add(x.build("gearAxles"))}{const x=new ue(i);x.addAt(new xt(he,.34,10,96),"brass",[0,0,on]),x.addAt(new xt(he,.44,8,96),"iron",[0,0,on-.55]);for(let P=0;P<36;P++){const D=P/36*gt;x.addAt(new St(.15,7,5),"brassPolished",[Math.cos(D)*(he+.3),Math.sin(D)*(he+.3),on+.08])}const M={G0:1.57,G1:.08,G2:1,G3:-2.75,G4:2.4,G5:-1.98,G6:-1.2,G7:-.75};for(const P of m){const D=P.pos[0],I=P.pos[1],L=M[P.id]??Math.atan2(I,D),O=Math.cos(L)*(he-.1),F=Math.sin(L)*(he-.1),q=O-D,J=F-I,N=Math.hypot(q,J),X=Math.atan2(J,q);x.addAt(new U(N,.34,.26),"brassDark",[D+q/2,I+J/2,on],[0,0,X]),x.addAt(new U(N*.86,.13,.34),"brassPolished",[D+q/2,I+J/2,on+.04],[0,0,X]),x.addAt(new Q(.72,.82,.42,20).rotateX(Math.PI/2),"brass",[D,I,on+.1]),x.addAt(new xt(.62,.13,8,22),"brassPolished",[D,I,on+.34]),x.addAt(new Q(.4,.4,.16,6).rotateX(Math.PI/2),"steelDark",[D,I,on+.42]);for(let tt=1;tt<=4;tt++){const nt=tt/5;x.addAt(new St(.085,6,5),"steel",[D+q*nt,I+J*nt,on+.23])}x.addAt(new U(.7,.7,.22),"brassDark",[O,F,on],[0,0,X])}u.add(x.build("frontBracket")),u.userData.selectableRef="engine"}const g=new ue(i);{const x=g;x.addAt(new xt(he,.46,10,96),"iron",[0,0,Ce]),x.addAt(new xt(he-.55,.18,8,80),"brassDark",[0,0,Ce-.3]),x.addAt(new xt(he-3.2,.26,8,72),"iron",[0,0,Ce-.35]);for(let M=0;M<12;M++){const P=M/12*gt+.12,D=Math.cos(P)*he,I=Math.sin(P)*he;x.beam(null,"iron",[D,I,Ce],[D,I,on-.5],.42,.38);const L=P+gt/12,O=Math.cos(L)*he,F=Math.sin(L)*he;x.beam(null,"ironLight",[D,I,Ce],[O,F,Ce+1.35],.16,.16),x.beam(null,"ironLight",[O,F,Ce],[D,I,Ce+1.35],.16,.16),x.addAt(new xt(.42,.11,6,14),"brass",[D,I,Ce+.15]),x.addAt(new St(.2,7,5),"brassPolished",[D*.985,I*.985,Ce+.44])}for(let M=0;M<4;M++){const P=M*gt/4+gt/8,D=[Math.cos(P)*(he-.4),Math.sin(P)*(he-.4),Ce-.2],I=[Math.cos(P)*2.15,Math.sin(P)*2.15,Ce-1.25];x.beam(null,"iron",D,I,.36,.3),x.beam(null,"ironLight",[D[0]*.86,D[1]*.86,Ce-.85],[I[0]*1.15,I[1]*1.15,Ce-1.25],.15,.15),x.addAt(new St(.3,8,6),"brass",[I[0],I[1],I[2]])}x.addAt(new Q(1.55,1.75,1.5,26).rotateX(Math.PI/2),"iron",[0,0,Ce-1.45]),x.addAt(new xt(1.55,.18,8,30),"brass",[0,0,Ce-.72]),x.addAt(new xt(1.4,.15,8,30),"brassDark",[0,0,Ce-2.2]);for(let M=0;M<10;M++){const P=M*gt/10;x.addAt(new St(.12,6,5),"brassPolished",[Math.cos(P)*1.56,Math.sin(P)*1.56,Ce-1])}x.addAt(new xt(3.35,.58,12,64),"iron",[0,0,un]),x.addAt(new xt(3.35,.16,8,64),"brass",[0,0,un+.48]),x.addAt(new xt(3.35,.16,8,64),"brassDark",[0,0,un-.5]),x.addAt(new xt(2.2,.32,10,40),"brassDark",[0,0,un+.95]);for(let M=0;M<6;M++){const P=M*gt/6+.2;x.beam(null,"iron",[Math.cos(P)*2.2,Math.sin(P)*2.2,un+.95],[Math.cos(P)*4.4,Math.sin(P)*4.4,un+2.3],.22,.22)}}{const x=g;for(let M=0;M<7;M++){const P=Os[M],D=Ct([0,0,un+(M-3)*Ca],[0,0,P],1),I=new Q(.76,.76,5.15,22,1,!0).rotateZ(-Math.PI/2);x.addM(D,I,"glass",[ks+2.575,0,0]);for(let q=0;q<8;q++){const J=ks+.35+q*.68,N=new xt(.86,.115,8,26).rotateY(Math.PI/2);x.addM(D,N,q%2?"brass":"iron",[J,0,0])}x.addM(D,new Q(1.02,1.08,.34,22).rotateZ(-Math.PI/2),"brassDark",[ks-.05,0,0]),x.addM(D,new xt(1,.1,8,26).rotateY(Math.PI/2),"brass",[ks+.14,0,0]);for(let q=0;q<4;q++){const J=q*gt/4+.35,N=Math.cos(J)*1.02,X=Math.sin(J)*1.02;x.addM(D,new Q(.075,.075,5.5,8).rotateZ(-Math.PI/2),"steel",[ks+2.75,N,X]),x.addM(D,new Q(.14,.14,.12,8).rotateZ(-Math.PI/2),"brass",[ks+.2,N,X]),x.addM(D,new Q(.14,.14,.12,8).rotateZ(-Math.PI/2),"brass",[7.86,N,X])}const L=7.95;x.addM(D,new Q(.98,.92,.62,22).rotateZ(-Math.PI/2),"iron",[L,0,0]),x.addM(D,new Q(.74,.86,.22,20).rotateZ(-Math.PI/2),"brass",[L+.4,0,0]),x.addM(D,new xt(.94,.1,8,26).rotateY(Math.PI/2),"brassDark",[L-.28,0,0]);for(const q of[-1,1])x.addM(D,new Q(.075,.075,.95,8).rotateZ(-Math.PI/2),"steel",[L+.75,q*.36,.18]),x.addM(D,new Q(.16,.16,.14,10).rotateZ(-Math.PI/2),"brassPolished",[L+1.22,q*.36,.18]);for(let q=0;q<6;q++){const J=q*gt/6+.2;x.addM(D,new Q(.11,.11,.1,6).rotateZ(-Math.PI/2),"steel",[L-.17,Math.cos(J)*.68,Math.sin(J)*.68])}const O=Math.cos(P),F=Math.sin(P);x.beam(null,"iron",[O*8.85,F*8.85,un],[O*(he-.25),F*(he-.25),Ce+.15],.26,.26,!0),x.beam(null,"ironLight",[O*6.2+F*.9,F*6.2-O*.9,un],[O*(he-.2)+F*1.2,F*(he-.2)-O*1.2,Ce+.15],.16,.16,!0),x.addAt(new St(.34,8,6),"brass",[O*8.95,F*8.95,un])}}{const x=g;x.beam(null,"iron",[-5.4,-12.75,0],[5.4,-12.75,0],.62,.44),x.beam(null,"iron",[-4.2,-12.75,1],[4.2,-12.75,1],.3,.3),x.beam(null,"iron",[-4.2,-12.75,-1],[4.2,-12.75,-1],.3,.3);for(const M of[-1,1])x.beam(null,"iron",[M*2.6,-he+.2,0],[M*3.5,-11.9,0],.5,.42),x.beam(null,"iron",[M*7.4,-he+1.1,0],[M*4.8,-12.2,0],.42,.36),x.beam(null,"ironLight",[M*4.4,-10.6,1.8],[M*4.4,-12.5,1.8],.2,.2),x.beam(null,"copper",[M*.4,-12.95,.55],[M*3.6,-12.95,.55],.13,.13,!0);x.addAt(new Q(1.55,1.2,1.1,16),"iron",[0,-13.45,0]),x.addAt(new xt(1.35,.18,8,24).rotateX(Math.PI/2),"brass",[0,-13,0]),x.addAt(new xt(1.05,.14,8,24).rotateX(Math.PI/2),"brassPolished",[0,-13.96,0]);for(let M=0;M<8;M++){const P=M*gt/8;x.beam(null,"brassDark",[Math.cos(P)*1.2,-13.95,Math.sin(P)*1.2],[Math.cos(P)*.75,-14.65,Math.sin(P)*.75],.14,.14,!0)}for(const M of Ra){x.addAt(new xt(jn,.27,12,48).rotateX(Math.PI/2),"brassDark",[M.x,M.y,0]),x.addAt(new xt(jn+.28,.1,8,48).rotateX(Math.PI/2),"brass",[M.x,M.y,0]),x.addAt(new xt(jn+.28,.1,8,48).rotateX(Math.PI/2),"brass",[M.x,M.y-.34,0]);for(let P=0;P<4;P++){const D=P*gt/4+Math.PI/4;x.beam(null,"ironLight",[M.x+Math.cos(D)*.55,M.y,Math.sin(D)*.55],[M.x+Math.cos(D)*(jn-.12),M.y,Math.sin(D)*(jn-.12)],.16,.12)}x.addAt(new Q(.52,.6,.75,14),"brass",[M.x,M.y+.55,0]),x.addAt(new xt(.52,.12,8,20).rotateX(Math.PI/2),"brassPolished",[M.x,M.y-.78,0])}}const p=[.33,.95,Math.PI/2,Math.PI-.95,Math.PI-.33];{const x=g;for(const P of p){const D=Math.cos(P),I=Math.sin(P),L=new Z(D*he,I*he,0),O=new Z(D*he*1.06,I*he+2.8,0),F=new Z(D*he*1.2,I*he+6.9,0),q=new Z(D*he*1.32,19.6,0),J=[L,O,F,q];for(let N=0;N<3;N++){x.beam(null,N===2?"brassDark":"iron",J[N].toArray(),J[N+1].toArray(),.48+N*.05,.42+N*.04);const X=new Z(0,0,.42);N<2&&(x.beam(null,"ironLight",J[N].clone().add(X).toArray(),J[N+1].clone().add(X).toArray(),.14,.3),x.beam(null,"ironLight",J[N].clone().sub(X).toArray(),J[N+1].clone().sub(X).toArray(),.14,.3));const tt=new xt(.52,.16,8,18);new Xe().setFromUnitVectors(new Z(0,0,1),J[N+1].clone().sub(J[N]).normalize()),x.addAt(tt,"brass",[J[N].x,J[N].y,0],[0,0,0])}x.beam(null,"copper",[L.x*1.01+I*.55,L.y+.2,-.65],[F.x+I*.55,F.y,-.65],.16,.16,!0),x.addAt(new Q(1.15,1.35,.55,18),"iron",[q.x,q.y+.1,0]),x.addAt(new xt(1.05,.16,8,24).rotateX(Math.PI/2),"brass",[q.x,q.y-.22,0]);for(let N=0;N<6;N++){const X=N*gt/6;x.addAt(new St(.15,7,5),"steel",[q.x+Math.cos(X)*.86,q.y-.44,Math.sin(X)*.86])}x.beam(null,"steel",[Math.cos(P-.42)*he,Math.sin(P-.42)*he,Ce],[O.x,O.y,-.3],.16,.16,!0),x.beam(null,"steel",[Math.cos(P+.42)*he,Math.sin(P+.42)*he,Ce],[O.x,O.y,-.3],.16,.16,!0)}const M=new xt(he*1.14,.26,8,48,Math.PI);x.addAt(M,"iron",[0,he+2.15,0],[0,0,0]);for(const P of p)x.addAt(new St(.36,8,6),"brass",[Math.cos(P)*he*1.06,Math.sin(P)*he+2.8,0])}l.add(g.build("engineFrameMerged")),l.userData.selectableRef="engine";{for(let P=0;P<7;P++){const D=Os[P],I=un+(P-3)*Ca,L=new Jt(new St(.12,8,6),s);L.position.set(Math.cos(D)*8.72,Math.sin(D)*8.72,I),l.add(L);const O=new Jt(new xt(jn-.2,.055,8,48).rotateX(Math.PI/2),n);O.position.set(Ra[P%2].x,Ra[P%2].y-.02,0),P<2&&l.add(O)}const x=new Jt(new St(.66,16,12),s);x.position.set(0,-14.05,0),l.add(x);const M=new Xs(16760682,0,26,1.9);M.position.set(0,-13.4,0),M.name="keelLamp",e.add(M),e.userData.keelLamp=M}v.get("G0").phase;{const x=new ue(i);x.addAt(new Q(1.05,1.05,.7,24).rotateX(Math.PI/2),"steel",[0,0,0]),x.addAt(new xt(1.05,.17,8,26),"brass",[0,0,.38]),x.addAt(new xt(1.05,.17,8,26),"brass",[0,0,-.38]);for(const I of[-.32,.32])x.addAt(new U(Wn+.85,.62,.26),"iron",[Wn/2,0,I]),x.addAt(new Q(.47,.47,.3,18).rotateX(Math.PI/2),"brassDark",[Wn,0,I]);x.addAt(new Q(.27,.27,1.28,16).rotateX(Math.PI/2),"steel",[Wn,0,0]),x.addAt(new St(.3,10,8),"brassPolished",[Wn,0,.66]);for(let I=0;I<7;I++){const L=Math.PI-.72+I/6*1.44;x.addAt(new U(1.45,.48,.42),"iron",[Math.cos(L)*1.75,Math.sin(L)*1.75,0],[0,0,L]),x.addAt(new Q(.11,.11,.66,8).rotateX(Math.PI/2),"brassPolished",[Math.cos(L)*2.36,Math.sin(L)*2.36,0])}x.addAt(new Q(.56,.56,3.3,20).rotateX(Math.PI/2),"steel",[0,0,-.45]),x.addAt(new Q(.85,.85,.4,20).rotateX(Math.PI/2),"brassDark",[0,0,.85]);for(let I=0;I<8;I++){const L=I*gt/8;x.addAt(new St(.12,6,5),"brassPolished",[Math.cos(L)*.85,Math.sin(L)*.85,1.06])}const M=x.build("crankDisc");M.position.set(0,0,un),M.name="crankDisc",M.userData.selectableRef="pistons",h.add(M),h.userData.selectableRef="pistons",h.userData.crankDisc=M;const P=[],D=[];for(let I=0;I<7;I++){const L=new ue(i),O=.42,F=.3;L.addAt(new xt(O,.14,8,18),"bronze",[0,0,0]),L.addAt(new Q(O,O,.28,18).rotateX(Math.PI/2),"bronze",[0,0,0]),L.addAt(new Q(F,F,.3,16).rotateX(Math.PI/2),"steel",[0,$n,0]),L.addAt(new xt(F,.11,8,16),"steel",[0,$n,0]),L.addAt(new U(.34,$n-.9,.14),"steel",[0,$n/2,0]),L.addAt(new U(.14,$n-.9,.3),"steel",[0,$n/2,0]),L.addAt(new U(.2,.5,.2),"brass",[0,.78,0]),L.addAt(new U(.16,.36,.17),"brass",[0,$n-.64,0]);const q=L.build("rod"+I);q.position.z=un+(I-3)*Ca,q.userData.selectableRef="pistons",h.add(q),P.push(q);const J=new ue(i);J.addAt(new Q(.58,.6,1.28,22).rotateZ(-Math.PI/2),"steel",[.3,0,0]),J.addAt(new Q(.6,.6,.14,22).rotateZ(-Math.PI/2),"brassDark",[.9,0,0]);for(const X of[.42,.62])J.addAt(new xt(.6,.055,6,22).rotateY(Math.PI/2),"steelDark",[X,0,0]);J.addAt(new Q(.2,.2,.86,12).rotateX(Math.PI/2),"brassPolished",[0,0,0]),J.addAt(new U(.46,.42,.7),"iron",[.02,0,0]);const N=J.build("piston"+I);N.position.z=un+(I-3)*Ca,N.userData.selectableRef="pistons",N.userData.cylAngle=Os[I],h.add(N),D.push(N)}e.userData.rods=P,e.userData.pistons=D}{const x=new ue(i),M=3.55;x.addAt(new xt(M,.58,12,72),"iron",[0,0,0]),x.addAt(new xt(M+.34,.22,10,72),"brass",[0,0,0]),x.addAt(new xt(M+.34,.16,8,72),"brassPolished",[0,0,.42]),x.addAt(new xt(M+.34,.16,8,72),"brassDark",[0,0,-.42]),x.addAt(new Q(1.15,1.25,1.4,24).rotateX(Math.PI/2),"steel",[0,0,0]);for(let D=0;D<6;D++){const I=D/6*gt+.26,L=new U(M-1,.52,.46);x.addAt(L,"iron",[Math.cos(I)*(M+1)/2,Math.sin(I)*(M+1)/2,0],[0,0,I]),x.addAt(new U(M-1.4,.2,.56),"brass",[Math.cos(I)*(M+1)/2,Math.sin(I)*(M+1)/2,0],[0,0,I]),x.addAt(new Q(.24,.24,1.02,10).rotateX(Math.PI/2),"brassPolished",[Math.cos(I)*(M+.34),Math.sin(I)*(M+.34),0])}x.addAt(new Q(.56,.56,1.5,18).rotateX(Math.PI/2),"steel",[0,0,.4]),x.addAt(new Q(.8,.8,.3,6).rotateX(Math.PI/2),"brassPolished",[0,0,1.35]);const P=x.build("flywheel");P.position.set(0,0,Md),P.name="flywheel",P.userData.selectableRef="engine",f.add(P),f.userData.selectableRef="engine",e.userData.flywheel=P}const w=[];for(const x of Iv){const M=new jt;M.name="turbine_"+x.id,M.position.set(0,0,0),M.userData.selectableRef="turbines",M.userData.explodeOffset=new Z(...x.off);const P=v.get(x.beltFrom);if(!P||!P.pulley)throw new Error("[mechanics] missing driving pulley for "+x.id);const D=P.pulley.r,I=P.ratio*D/x.rPulley,L=new ue(i),O=1.2;L.addAt(new Q(.62,.72,O,20).rotateX(Math.PI/2),x.hubMat,[0,0,0]),L.addAt(new xt(.7,.13,8,22),"brassPolished",[0,0,.42]),L.addAt(new te(.44,.9,14).rotateX(Math.PI/2),"brassPolished",[0,0,.95]),L.addAt(new St(.22,10,8),"brass",[0,0,1.42]);for(let ft=0;ft<x.blades;ft++){const mt=ft/x.blades*gt,yt=new U(.52,x.R-.62,.1);L.addAt(yt,x.bladeMat,[0,.6+(x.R-.62)/2,.05],[0,.62,mt]),L.addAt(new U(.3,.34,.26),x.hubMat,[0,.66,.05],[0,0,mt])}L.addAt(new xt(x.R-.03,.085,8,48),"steel",[0,0,.32]);const F=L.build("turbineRotor_"+x.id);F.position.set(x.cx,x.cy,Nn),F.name="turbineRotor_"+x.id,F.userData.selectableRef="turbines",M.add(F);const q=new ue(i);q.addAt(new xt(x.rPulley,.14,8,48),"brass",[0,0,0]),q.addAt(new xt(x.rPulley-.18,.09,6,40),"brassDark",[0,0,.03]),q.addAt(new Q(.42,.46,.56,16).rotateX(Math.PI/2),"steel",[0,0,0]);for(let ft=0;ft<6;ft++){const mt=ft*gt/6+.2;q.addAt(new U(x.rPulley-.2,.22,.2),"brassDark",[Math.cos(mt)*x.rPulley/2,Math.sin(mt)*x.rPulley/2,0],[0,0,mt])}for(let ft=0;ft<5;ft++){const mt=ft*gt/5+.5;q.addAt(new Q(.085,.085,.42,8).rotateX(Math.PI/2),"steel",[Math.cos(mt)*(x.rPulley-.07),Math.sin(mt)*(x.rPulley-.07),.02])}const J=q.build("turbinePulley_"+x.id);J.position.set(x.cx,x.cy,Ro),J.userData.selectableRef="turbines",M.add(J);const N=new ue(i);N.addAt(new xt(x.R+.3,.27,12,56),x.shroudMat,[x.cx,x.cy,Nn]),N.addAt(new xt(x.R+.52,.1,8,56),"brass",[x.cx,x.cy,Nn+.2]),N.addAt(new xt(x.R+.52,.1,8,56),"brass",[x.cx,x.cy,Nn-.2]),N.addAt(new Q(1.25,1.45,.8,20).rotateX(Math.PI/2),"iron",[x.cx,x.cy,Nn-.95]),N.addAt(new xt(1.28,.16,8,24),"brass",[x.cx,x.cy,Nn-.62]);for(let ft=0;ft<5;ft++){const mt=ft*gt/5+.35;N.addAt(new U(.5,x.R-.9,.14),"ironLight",[x.cx+Math.cos(mt)*(.7+(x.R-.8)/2),x.cy+Math.sin(mt)*(.7+(x.R-.8)/2),Nn-.5],[0,.5,mt+Math.PI/2])}const X=Math.hypot(x.cx,x.cy),tt=x.cx/X,nt=x.cy/X,pt=tt*he,j=nt*he;for(const ft of[-.38,.38]){const mt=Math.cos(ft),yt=Math.sin(ft),bt=tt*mt-nt*yt,V=tt*yt+nt*mt;N.beam(null,"iron",[pt,j,Nn-.2],[x.cx+bt*(x.R+.3),x.cy+V*(x.R+.3),Nn],.34,.3),N.addAt(new St(.32,8,6),"brass",[x.cx+bt*(x.R+.3),x.cy+V*(x.R+.3),Nn])}N.addAt(new St(.4,8,6),"brass",[pt,j,Nn-.2]);const k=N.build("turbineHousing_"+x.id);k.userData.selectableRef="turbines",M.add(k);const $=new Jt(new xt(x.R+.04,.075,8,56),n);$.position.set(x.cx,x.cy,Nn+.42),M.add($);const H=[P.pos[0],P.pos[1]],G=[x.cx,x.cy],B=zv(i,H,D,G,x.rPulley,.13,.44,Ro);B.userData.selectableRef="turbines",M.add(B);const et=ac(H,D+.13,G,x.rPulley+.13,72),z=Nv(et),K=Math.max(10,Math.round(z.total/1.15)),it=new Sn({color:16777215,roughness:.35,metalness:.9}),st=new fn(new U(.26,.13,.48),it,K);st.instanceColor=new We(new Float32Array(K*3),3);const lt=new Tt(14267242);for(let ft=0;ft<K;ft++)st.setColorAt(ft,lt);st.castShadow=!1,st.frustumCulled=!1,st.renderOrder=1,st.instanceMatrix.setUsage(wi),st.userData={loop:et,table:z,nFast:K,advance:-P.ratio*D,phase:r.range(0,z.total)},st.userData.frustumCulled=!1,M.add(st),e.add(M);const ct={def:x,layer:M,rotor:F,pulley:J,ratio:I,phase:x.phase,fasteners:st,rPulley:x.rPulley};w.push(ct)}const _=[];for(const x of Ra){const M=new jt;M.name="propPod",M.userData.selectableRef="engine",M.userData.explodeOffset=new Z(...x.off);const P=new ue(i);P.addAt(new Q(.38,.46,1.5,16),"iron",[0,0,0]),P.addAt(new Q(.5,.5,.2,16),"brass",[0,0,.72]),P.addAt(new te(.36,.7,14),"brassPolished",[0,-.95,0]),P.addAt(new xt(.44,.1,8,20).rotateX(Math.PI/2),"brass",[0,.86,0]);for(let I=0;I<4;I++){const L=I/4*gt;P.addAt(new U(.56,.09,jn-.7),"brassPolished",[Math.sin(L)*(.45+(jn-.8)/2),0,Math.cos(L)*(.45+(jn-.8)/2)],[.46,L,0]),P.addAt(new U(.3,.26,.3),"brassDark",[Math.sin(L)*.55,0,Math.cos(L)*.55],[0,L,0])}P.addAt(new xt(jn-.32,.055,6,40).rotateX(Math.PI/2),"steel",[0,0,0]);const D=P.build("propRotor");D.position.set(x.x,x.y,0),D.name="propRotor",D.userData.selectableRef="engine",M.add(D),e.add(M),_.push({def:x,layer:M,rotor:D})}const y=[];{const x=[[[-11.6,.9,-2.3],[-12.9,5,-1.9],[-11,10,-1.4],[-6.9,14.4,-.7],[-3.6,17.5,0],[-3,19.4,0]],[[12.35,-.25,-2.3],[13.9,4,-1.9],[11.2,9.4,-1.4],[6.7,14.2,-.7],[3.6,17.5,0],[3,19.4,0]],[[-4.7,-10.4,-3.1],[-7.9,-5.4,-2.1],[-9.2,1.6,-1.7],[-6.4,10.2,-1],[-2.1,17.2,-.2],[-1.4,19.4,0]],[[4.7,-10.4,-3.1],[7.9,-5.4,-2.1],[9.2,1.6,-1.7],[6.4,10.2,-1],[2.1,17.2,-.2],[1.4,19.4,0]]],M=new ue(i);for(const j of x){const k=new Ti(j.map(et=>new Z(...et)),!1,"catmullrom",.55);k.arcLengthDivisions=140;const $=k.getSpacedPoints(64),H=new Jt(new us(k,96,.19,8,!1),i.rubber);H.castShadow=!1,H.receiveShadow=!1,d.add(H);const G=new Ti($.map(et=>et.clone()),!1,"catmullrom",.55),B=new Jt(new us(G,96,.105,8,!1),n);B.position.z=.17,d.add(B);for(let et=1;et<12;et++){const z=et/12,K=k.getPointAt(z),it=k.getTangentAt(z),st=new Xe().setFromUnitVectors(new Z(0,0,1),it),lt=new _t().compose(K,st,new Z(1,1,1));M.add(new xt(.26,.07,6,14),"brass",lt)}y.push({curve:k,points:$,length:k.getLength()})}const P=[];for(let j=0;j<16;j++){const k=j/16*gt;P.push(new Z(Math.cos(k)*5.9,-9.95+Math.sin(k*2)*.35,Math.sin(k)*5.9+.3))}const D=new Ti(P,!0,"catmullrom",.5);D.arcLengthDivisions=160;const I=new Jt(new us(D,140,.2,8,!0),i.rubber);d.add(I);const L=new Jt(new us(D,140,.085,8,!0),o);L.scale.set(1,1.03,1.03),d.add(L),y.push({curve:D,closed:!0,length:D.getLength()}),d.add(M.build("conduitCollars"));const O=[15,15,13,13,12],F=O.reduce((j,k)=>j+k,0),q=new fs({color:16777215,toneMapped:!1}),J=new fn(new St(.15,8,6),q,F);J.instanceColor=new We(new Float32Array(F*3),3);const N=new Tt(10485745),X=new Tt(16765562),tt=new Tt(11196927);let nt=0;const pt=[];for(let j=0;j<O.length;j++)for(let k=0;k<O[j];k++){const $=j===4?tt:k%3===0?X:N;J.setColorAt(nt,$),pt.push({ci:j,phase:k/O[j]+r.range(-.02,.02),speed:.42+j%2*.1,idx:nt}),nt++}J.instanceMatrix.setUsage(wi),J.frustumCulled=!1,J.renderOrder=2,J.name="aetherPulses",d.add(J),e.userData.pulses=J,e.userData.pulseInfo=pt,e.userData.conduitCurves=y}const E=new Xs(4777688,0,46,1.9);E.position.set(0,2,6.5);const C=new Xs(16757850,0,34,2);C.position.set(0,-11.5,2.5),e.add(E,C);const R={driveAngle:v.get("G0").phase,speed:Vt(t.engineSpeed??1,0,3),speedTarget:Vt(t.engineSpeed??1,0,3),flow:0,exploded:0,explodedTarget:0,ratios:Object.fromEntries(m.map(x=>[x.id,+x.ratio.toFixed(4)]))},T=new De;function A(){const x=Go(0,1,R.exploded);c.position.set(0,0,5.4*x),u.position.set(0,0,8.8*x),h.position.set(0,0,-4.6*x),f.position.set(0,0,-9.4*x),d.position.set(0,2.6*x,-.6*x);for(const M of w)M.layer.position.set(M.def.off[0]*x,M.def.off[1]*x,M.def.off[2]*x);for(const M of _)M.layer.position.set(M.def.off[0]*x,M.def.off[1]*x,M.def.off[2]*x)}function b(x,M,P={}){const{engineSpeed:D=1,exploded:I=0,env:L=null}=P;R.speedTarget=Vt(D,0,3),R.speed=ze(R.speed,R.speedTarget,1.6,x),R.exploded=ze(R.exploded,Vt(I,0,1),3,x);const O=R.speed*Ja*x;R.driveAngle+=O;const F=R.driveAngle;R.flow+=x*(.035+.075*R.speed),Du(m,F);const q=v.get("G0"),J=q.phase+F,N=h.userData.crankDisc;N.rotation.z=J,e.userData.flywheel.rotation.z=q.phase+F;const X=e.userData.rods,tt=e.userData.pistons;for(let k=0;k<7;k++){const $=Os[k],H=J-$,G=Math.sin(H),B=Math.cos(H),et=Wn*B+Math.sqrt($n*$n-Wn*Wn*G*G),z=Wn*Math.cos(J),K=Wn*Math.sin(J),it=et*Math.cos($),st=et*Math.sin($),lt=it-z,ct=st-K,ft=X[k];ft.position.set(z,K,ft.position.z),ft.rotation.z=Math.atan2(-lt,ct);const mt=tt[k];mt.position.set(it,st,mt.position.z),mt.rotation.z=$}for(const k of w){const $=k.phase+k.ratio*F;k.rotor.rotation.z=$,k.pulley.rotation.z=$;const H=k.fasteners,G=H.userData,B=G.phase+G.advance*(F-q.phase);for(let et=0;et<G.nFast;et++){const z=kv(G.loop,G.table,B+et/G.nFast*G.table.total);T.position.set(z.x,z.y,Ro),T.rotation.set(0,0,Math.atan2(z.ty,z.tx)-Math.PI/2),T.scale.set(1,1,1),T.updateMatrix(),H.setMatrixAt(et,T.matrix)}H.instanceMatrix.needsUpdate=!0}for(const k of _)k.rotor.rotation.y=k.def.phase+k.def.ratio*F;{const k=e.userData.pulses,$=e.userData.pulseInfo;for(let H=0;H<$.length;H++){const G=$[H],B=y[G.ci];B.length;let et=(G.phase+R.flow*G.speed)%1;et<0&&(et+=1);const z=B.curve.getPointAt(et)||B.curve.getPoint(0);T.position.set(z.x,z.y,z.z+.17);const K=.75+.35*Math.sin((R.flow*14+H)*1.7);T.scale.setScalar(K),T.rotation.set(0,0,0),T.updateMatrix(),k.setMatrixAt(H,T.matrix)}k.instanceMatrix.needsUpdate=!0}A();const nt=L?.55+.75*L.night+.25*L.daylight:1,pt=.86+.14*Math.sin(M*2.1),j=(.55+.6*R.speed)*nt*pt;if(n.emissiveIntensity=1.15*j,s.emissiveIntensity=1.05*j,o.emissiveIntensity=.95*j,E.intensity=16*j,C.intensity=9*j,e.userData.keelLamp&&(e.userData.keelLamp.intensity=11*j),L&&L.lamp!==void 0){const k=.25+.85*L.lamp;n.emissiveIntensity*=k,s.emissiveIntensity*=k,o.emissiveIntensity*=k,E.intensity*=k,C.intensity*=k,e.userData.keelLamp&&(e.userData.keelLamp.intensity*=k)}}return{root:e,gears:m,gearById:v,turbines:w,pods:_,conduitCurves:y,glowMats:a,state:R,ratios:R.ratios,update:b,applyExploded:A,setExploded(x){R.explodedTarget=Vt(x,0,1)},setSpeed(x){R.speedTarget=Vt(x,0,3)},constants:{R_FRAME:he,Z_GEAR:el,Z_FRONT:on,Z_BACK:Ce,Z_CRANK:un,Z_FLY:Md,CRANK_R:Wn,ROD_L:$n,CYL_ANGLES:Os,MODULE:xd,BASE_OMEGA:Ja}}}const wd=new Z(0,1,0);function _d(i){const t=[],e=i.a0,n=i.a1,s=gt-(n-e),o=Math.ceil(s/.006);for(let v=0;v<=o;v++){const g=n+s*(v/o),p=Co(g);t.push([p.x,p.y,p.z])}const a=Co(e),r=Co(n),l=Math.max(8,Math.ceil(a.distanceTo(r)/.3));for(let v=1;v<l;v++){const g=v/l;t.push([Ut(a.x,r.x,g),Ut(a.y,r.y,g),Ut(a.z,r.z,g)])}const c=[0];for(let v=1;v<t.length;v++)c.push(c[v-1]+Math.hypot(t[v][0]-t[v-1][0],t[v][1]-t[v-1][1],t[v][2]-t[v-1][2]));const u=c[c.length-1];function h(v,g){v=ds(v,u);let p=0,w=c.length-1;for(;p+1<w;){const T=p+w>>1;c[T]<=v?p=T:w=T}const _=c[w]-c[p]||1e-6,y=(v-c[p])/_,E=t[p],C=t[w];g.x=Ut(E[0],C[0],y),g.y=Ut(E[1],C[1],y),g.z=Ut(E[2],C[2],y);const R=Math.hypot(C[0]-E[0],C[2]-E[2])||1e-6;return g.tx=(C[0]-E[0])/R,g.tz=(C[2]-E[2])/R,g.ty=(C[1]-E[1])/_,g}let f=0,d=1e9;for(let v=0;v<t.length;v++){const g=Math.atan2(t[v][2],t[v][0]),p=Math.abs(qs(g-He.angle));Math.sign(Math.sin(g-e))!==Math.sign(Math.sin(g-n))&&Math.abs(qs(g-(e+n)/2))<(n-e)/2||p<d&&(d=p,f=c[v])}let m=0;d=1e9;for(let v=0;v<t.length;v++){const g=Math.atan2(t[v][2],t[v][0]),p=Math.abs(qs(g-.42));p<d&&(d=p,m=c[v])}return{pts:t,cum:c,total:u,sample:h,stationS:f,startS:m}}function Hs(i,t,e,n,s,o,a=0){for(const r of[-1,1]){const l=new jt;l.position.set(e,n,r*s/2);const c=new ue(i),u=new Q(n,n,.13,20).rotateX(Math.PI/2);c.addAt(u,"iron",[0,0,0]),c.addAt(new xt(n-.01,.055,6,20),"steel",[0,0,0]);const h=new Q(n*.78,n*.78,.15,18).rotateX(Math.PI/2);c.addAt(h,r<0?"paintedRed":"paintedTeal",[0,0,.01]);for(let f=0;f<6;f++){const d=f*gt/6;c.addAt(new U(n*1.35,.075,.11),"iron",[0,0,.06],[0,0,d])}c.addAt(new Q(n*.24,n*.24,.24,12).rotateX(Math.PI/2),"brassPolished",[0,0,0]),c.addAt(new Q(.085,.085,.3,8).rotateX(Math.PI/2),"brass",[n*.42,0,.16]),l.add(c.build("wheel")),t.add(l),o.push({group:l,side:r,x:e,radius:n})}}function Gv(i){const t=new jt;t.name="locomotive";const e=new ue(i),n=.74;e.addAt(new U(3.9,.26,1.18),"iron",[0,.62,0]),e.addAt(new U(3.7,.12,1.3),"woodDark",[0,.77,0]);for(const u of[-1,1])e.addAt(new U(3.4,.1,.3),"brassDark",[.1,.98,u*.62]),e.addAt(new U(1.55,.5,.06),"paintedTeal",[.75,.72,u*.62]),e.addAt(new U(1.55,.06,.065),"gold",[.75,.82,u*.65]),e.addAt(new Q(.25,.27,.75,14).rotateX(Math.PI/2),"iron",[0,.62,u*.56]),e.addAt(new Q(.285,.285,.1,14).rotateX(Math.PI/2),"brass",[.28,.62,u*.56]),e.addAt(new Q(.285,.285,.1,14).rotateX(Math.PI/2),"brass",[-.28,.62,u*.56]),e.addAt(new Q(.34,.34,.09,16).rotateX(Math.PI/2),"brassPolished",[.39,.62,u*.56]);e.addAt(new U(.18,.42,1.35),"paintedRed",[2.08,.72,0]);for(const u of[-1,1])e.addAt(new Q(.085,.085,.34,10).rotateX(Math.PI/2),"steel",[2.24,.72,u*.42]),e.addAt(new Q(.16,.16,.06,12).rotateX(Math.PI/2),"brassPolished",[2.42,.72,u*.42]);for(let u=0;u<7;u++){const h=-.48+u*.16;e.addAt(new U(.9,.07,.07),"iron",[2.38+(u===0||u===6?-.14:0),.28,h],[0,0,-.42])}e.addAt(new U(.1,.1,1.08),"iron",[2,.22,0]),e.addAt(new U(.1,.1,.8),"iron",[2.5,.2,0]);const s=new Q(.56,.56,2.25,24).rotateZ(Math.PI/2);e.addAt(s,"paintedTeal",[.72,1.52,0]);for(const u of[-.05,.5,1.05,1.55])e.addAt(new xt(.575,.04,6,26).rotateY(Math.PI/2),"brassPolished",[u,1.52,0]);e.addAt(new Q(.6,.6,.55,24).rotateZ(Math.PI/2),"iron",[1.58,1.52,0]),e.addAt(new xt(.6,.055,6,26).rotateY(Math.PI/2),"brass",[1.86,1.52,0]),e.addAt(new Q(.47,.5,.12,20).rotateZ(Math.PI/2),"ironLight",[1.91,1.52,0]),e.addAt(new U(.06,.08,.94),"brassPolished",[1.98,1.52,0]),e.addAt(new Q(.08,.08,.1,10).rotateZ(Math.PI/2),"brassPolished",[2,1.52,0]),e.addAt(new Q(.17,.2,.62,14),"iron",[1.42,2.36,0]),e.addAt(new Q(.3,.19,.3,14),"brassDark",[1.42,2.8,0]),e.addAt(new xt(.3,.06,6,18),"brassPolished",[1.42,2.95,0]),e.addAt(new xt(.2,.04,6,18),"brass",[1.42,2.08,0]),e.addAt(new Q(.22,.27,.42,14),"brassPolished",[.55,2.24,0]),e.addAt(new St(.22,12,8,0,gt,0,Math.PI/2),"brassPolished",[.55,2.45,0]),e.addAt(new Q(.16,.2,.26,12),"paintedRed",[.05,2.16,0]),e.addAt(new Q(.045,.055,.34,8),"brassPolished",[.24,2.45,0]),e.addAt(new te(.075,.14,8),"brassPolished",[.24,2.68,0]),e.addAt(new U(.06,.34,.06),"brass",[.95,2.2,0]),e.addAt(new St(.12,10,8,0,gt,0,Math.PI*.62),"gold",[.95,2.4,0]),e.addAt(new U(.3,.34,.34),"brass",[1.9,2.17,0]),e.addAt(new Q(.14,.14,.05,14).rotateZ(Math.PI/2),"lampGlass",[2.07,2.17,0]),e.addAt(new te(.25,.16,4),"brassDark",[1.9,2.42,0],[0,Math.PI/4,0]);for(const u of[-1,1]){e.addAt(new Q(.025,.025,2,6).rotateZ(Math.PI/2),"brassPolished",[.68,1.98,u*.62]);for(const h of[-.2,.7,1.5])e.addAt(new Q(.03,.03,.18,6).rotateX(Math.PI/2),"brass",[h,1.98,u*.55])}const o=-1.18;e.addAt(new U(1.2,1.3,1.32),"paintedTeal",[o,1.42,0]),e.addAt(new U(1.22,.42,1.34),"paintedCream",[o,2.05,0]),e.addAt(new U(1.04,.5,1.36),"woodDark",[o,1.16,0]),e.addAt(new U(1.05,.05,.02),"gold",[o,1.6,.67]),e.addAt(new U(1.05,.05,.02),"gold",[o,1.6,-.67]);for(const u of[-1,1])e.addAt(new U(.56,.42,.04),"windowWarm",[o+.18,1.98,u*.665]),e.addAt(new U(.62,.05,.06),"brassPolished",[o+.18,2.21,u*.67]),e.addAt(new U(.62,.05,.06),"brassPolished",[o+.18,1.75,u*.67]),e.addAt(new U(.05,.48,.06),"brassPolished",[o-.13,1.98,u*.67]),e.addAt(new U(.05,.48,.06),"brassPolished",[o+.49,1.98,u*.67]),e.addAt(new U(.04,.48,.06),"brassPolished",[o+.18,1.98,u*.67]),e.addAt(new Q(.16,.16,.05,14).rotateX(Math.PI/2),"windowGold",[o+.56,1.98,u*.36]),e.addAt(new xt(.17,.035,6,16),"brassPolished",[o+.6,1.98,u*.36]),e.addAt(new U(.34,.05,.2),"iron",[o-.1,.62,u*.72]),e.addAt(new U(.34,.05,.2),"iron",[o-.1,.84,u*.72]);const a=new Q(.82,.82,1.42,18,1,!0,0,Math.PI).rotateZ(Math.PI/2).rotateX(Math.PI/2);e.addAt(a,"roofTealFlat",[o,2.14,0],[0,0,0],[1,.42,1]),e.addAt(new U(1.47,.06,1.5),"gold",[o,2.38,0]),e.addAt(new U(.6,.86,1.26),"paintedTeal",[-1.98,1.36,0]),e.addAt(new U(.64,.06,1.3),"brass",[-1.98,1.8,0]),e.addAt(new U(.62,.06,.05),"gold",[-1.98,1.52,.64]);const r=new wn(717);for(let u=0;u<9;u++)e.addAt(new Cc(r.range(.11,.2)),"rubber",[-2+r.range(-.2,.2),1.86+r.range(0,.14),r.range(-.42,.42)],[r.range(0,3),r.range(0,3),0]);e.addAt(new U(.14,.34,1.2),"paintedRed",[-2.24,.72,0]),e.addAt(new xt(.11,.035,6,12),"iron",[-2.42,.62,0]),e.addAt(new U(1,.045,.02),"gold",[.7,1.23,.565]),e.addAt(new U(.72,.2,.04),"brassPolished",[.7,1.5,.565]),t.add(e.build("locoBody"));const l=[],c=[];Hs(i,t,.92,.34,n,l),Hs(i,t,-.12,.4,n,l),Hs(i,t,-1.12,.4,n,l),Hs(i,t,1.78,.24,n,l);for(const u of[-1,1]){const h=new jt,f=new ue(i);f.addAt(new U(1.7,.07,.05),"steel",[0,0,0]),f.addAt(new Q(.08,.08,.085,10).rotateX(Math.PI/2),"brassPolished",[-.85,0,0]),f.addAt(new Q(.08,.08,.085,10).rotateX(Math.PI/2),"brassPolished",[.85,0,0]),h.add(f.build("couplingRod")),t.add(h),c.push({group:h,side:u})}return t.userData.wheels=l,t.userData.rods=c,t}function il(i,t="coach",e=0){const n=new jt,s=new ue(i),o=3.5,a=1.36,r=.74,l="paintedTeal",c="paintedCream";s.addAt(new U(o-.05,.2,1.14),"iron",[0,.62,0]),s.addAt(new U(o-.25,.1,1.26),"woodDark",[0,.75,0]);for(const h of[-1,1]){s.addAt(new U(o-.5,.08,.22),"brassDark",[0,.9,h*.6]);for(const f of[-.95,.95])s.addAt(new U(.95,.22,.1),"iron",[f,.4,h*.5]),s.addAt(new Q(.09,.09,.12,8).rotateX(Math.PI/2),"brass",[f-.36,.4,h*.56]),s.addAt(new Q(.09,.09,.12,8).rotateX(Math.PI/2),"brass",[f+.36,.4,h*.56])}s.addAt(new U(o-.2,.84,a),l,[0,1.36,0]),s.addAt(new U(o-.2,.56,a),c,[0,2.03,0]),s.addAt(new U(o-.22,.07,a+.02),"gold",[0,1.79,0]),s.addAt(new U(o-.16,.08,a+.06),"brass",[0,2.31,0]);for(const h of[-1,1]){for(const f of[-1,1])s.addAt(new U(.09,1.38,.09),"woodDark",[h*(o/2-.14),1.65,f*(a/2-.02)]),s.addAt(new St(.055,6,5),"brassPolished",[h*(o/2-.14),2.36,f*(a/2+.02)]);s.addAt(new U(.05,.95,.42),"woodDark",[h*(o/2-.085),1.62,0]),s.addAt(new U(.06,.34,.26),"windowWarm",[h*(o/2-.08),1.97,0]),s.addAt(new U(.075,.47,.05),"brassPolished",[h*(o/2-.07),1.62,.22]),s.addAt(new U(.1,.2,.16),"brassDark",[h*(o/2-.05),1.08,.48]),s.addAt(new St(.07,8,6),e===2&&h<0?"lampGlassRed":"lampGlass",[h*(o/2-.05),1.08,.56]),s.addAt(new xt(.095,.032,6,12),"iron",[h*(o/2+.05),.62,0])}for(const h of[-1,1]){const f=[-1.33,-.89,0,.44,.88,1.3];for(let d=0;d<f.length;d++){const m=f[d];if(d===2){s.addAt(new U(.38,1.32,.04),"woodDark",[m,1.67,h*(a/2+.005)]),s.addAt(new U(.26,.42,.05),"windowWarm",[m,1.98,h*(a/2+.02)]),s.addAt(new U(.42,.05,.06),"brass",[m,2.22,h*(a/2+.02)]),s.addAt(new Q(.03,.03,.09,6).rotateX(Math.PI/2),"brassPolished",[m-.13,1.55,h*(a/2+.03)]);continue}s.addAt(new U(.36,.46,.04),"windowWarm",[m,2.02,h*(a/2+.002)]),s.addAt(new U(.42,.055,.07),"brassPolished",[m,2.275,h*(a/2+.01)]),s.addAt(new U(.42,.055,.07),"brassPolished",[m,1.765,h*(a/2+.01)]),s.addAt(new U(.045,.52,.07),"brassPolished",[m-.2,2.02,h*(a/2+.01)]),s.addAt(new U(.045,.52,.07),"brassPolished",[m+.2,2.02,h*(a/2+.01)]),s.addAt(new U(.032,.46,.075),"brassPolished",[m,2.02,h*(a/2+.01)]),d%2===1&&s.addAt(new U(.32,.1,.12),"awningRed",[m,1.7,h*(a/2+.08)])}s.addAt(new U(o-.34,.06,.03),"gold",[0,1.48,h*(a/2+.012)]),s.addAt(new U(o-.34,.04,.03),"brassPolished",[0,1.24,h*(a/2+.012)])}{const h=new Q(.78,.78,o+.1,20,1,!0,0,Math.PI).rotateZ(Math.PI/2).rotateX(Math.PI/2);s.addAt(h,"roofTealFlat",[0,2.36,0],[0,0,0],[1,.42,1]);for(const f of[-1,1]){const d=new Dn(.78,16,0,Math.PI).rotateY(Math.PI/2);s.addAt(d,"paintedCream",[f*(o/2+.02),2.36,0],[0,0,0],[1,.37,1])}s.addAt(new U(o-.9,.11,.34),"brassDark",[0,2.69,0]),s.addAt(new U(o-1.1,.09,.12),"lampGlass",[0,2.75,0]);for(const f of[-1.1,0,1.1])s.addAt(new Q(.11,.14,.16,10),"brass",[f,2.72,.28])}n.add(s.build("carriageBody"));const u=[];return Hs(i,n,-.95,.3,r,u),Hs(i,n,.95,.3,r,u),n.userData.wheels=u,n.userData.rods=[],n}function yd(i,t){const{L:e=16,R:n=3.6,scheme:s="royal",nacelles:o=2,gondola:a=!0,propR:r=.95}=t,l=new jt;l.name="airship_"+s;const c=new jt;c.rotation.y=-Math.PI/2,l.add(c);const u=s==="crimson"?"fabricRed":s==="teal"?"awningTeal":"fabricCream",h=s==="crimson"||s==="teal"?"fabricCream":"awningTeal",f=s==="teal"?"roofSlateFlat":"roofRedFlat",d=new ue(i),m=[];{const y=[];for(let x=0;x<=28;x++){const M=x/28,P=Math.pow(Math.sin(Math.PI*Math.pow(M,.88)),.58),D=Math.max(.02,n*P*(.94+.06*Math.sin(M*Math.PI)));y.push(new wt(D,-e/2+e*M))}const C=new to(y,32);C.rotateZ(-Math.PI/2),d.addAt(C,u,[0,0,0]);const R=[],T=.38,A=.62;for(let x=0;x<=10;x++){const M=Ut(T,A,x/10),P=Math.pow(Math.sin(Math.PI*Math.pow(M,.88)),.58);R.push(new wt(Math.max(.02,n*P*1.012+.015),-e/2+e*M))}const b=new to(R,32);b.rotateZ(-Math.PI/2),d.addAt(b,h,[0,0,0]);for(const x of[.16,.27,.38,.62,.73,.84]){const M=Math.pow(Math.sin(Math.PI*Math.pow(x,.88)),.58),P=n*M*1.014,D=new xt(P,.075,8,36).rotateY(Math.PI/2);d.addAt(D,x===.38||x===.62?"brassPolished":"brassDark",[-e/2+e*x,0,0])}for(let x=0;x<8;x++){const M=x*gt/8+.2,P=[];for(let I=0;I<=16;I++){const L=.08+.84*I/16,O=Math.pow(Math.sin(Math.PI*Math.pow(L,.88)),.58),F=n*O*1.008;P.push(new Z(-e/2+e*L,Math.cos(M)*F,Math.sin(M)*F))}const D=new Ti(P);d.addAt(new us(D,24,.035,5,!1),"brassDark",[0,0,0])}d.addAt(new te(n*.11,.65,16).rotateZ(-Math.PI/2),"brassPolished",[e/2+.32,0,0]),d.addAt(new xt(n*.1,.06,6,18).rotateY(Math.PI/2),"brass",[e/2-.01,0,0]),d.addAt(new te(n*.24,.8,14).rotateZ(Math.PI/2),"brassDark",[-e/2-.38,0,0])}{const y=new Zi;y.moveTo(0,0),y.lineTo(1.1,.05),y.lineTo(2.25,1.55),y.lineTo(1.25,1.62),y.closePath();const E=new ai(y,{depth:.12,bevelEnabled:!1,steps:1});E.translate(0,0,-.06);const C=-e/2-.1,R=n*.26;for(let T=0;T<4;T++){const A=T*gt/4,b=new _t().makeTranslation(C,0,0),x=new _t().makeRotationX(A),M=E.clone();M.applyMatrix4(new _t().makeScale(-1,1,1)),d.addM(b.multiply(x),M,T%2?f:h,[0,R,0]);const P=b.clone().multiply(x);d.beam(P,"brassPolished",[0,R+.05,0],[-1.2,R+1.62,0],.08,.08,!0),d.beam(P,"brass",[-1.2,R+1.62,0],[-2.3,R+1.58,0],.08,.08,!0),T%2===1&&d.addM(b,new U(1.15,1.15,.09),f,[-3.05,R+.6,0],[0,0,.1])}d.addAt(new St(.22,10,8),"brass",[-e/2-.86,0,0])}const v=-n-.95,g=e*.36,p=t.gondolaW??n*.52,w=1.4;if(a){for(const E of[-1,1])for(const C of[-1,1])d.beam(null,"iron",[E*g*.34,v+w+.1,C*p*.42],[E*(g*.5+.6),-n*.5,C*n*.58],.075,.075,!0);d.addAt(new U(g,w*.56,p),"woodDark",[0,v+w*.3,0]),d.addAt(new U(g,w*.46,p),"paintedCream",[0,v+w*.76,0]),d.addAt(new U(g+.16,.1,p+.14),"woodRed",[0,v+w*1.02,0]),d.addAt(new U(g+.1,.1,p+.1),"brassPolished",[0,v+w*.52,0]),d.addAt(new U(g*.86,.16,.32),"brass",[0,v-.1,0]);for(const E of[-1,1])d.addAt(new Q(.07,.07,p*.9,8).rotateX(Math.PI/2),"brass",[E*g*.32,v-.22,0]),d.addAt(new te(.38,.6,8).rotateZ(-Math.PI/2),"brassPolished",[E*(g/2+.3),v+w*.36,0]);const y=5;for(const E of[-1,1]){for(let C=0;C<y;C++){const R=Ut(-g*.36,g*.36,C/(y-1));d.addAt(new U(g*.13,.46,.045),"windowWarm",[R,v+w*.78,E*(p/2+.005)]),d.addAt(new U(g*.15,.055,.075),"brassPolished",[R,v+w*.78+.27,E*(p/2+.01)]),d.addAt(new U(g*.15,.055,.075),"brassPolished",[R,v+w*.78-.27,E*(p/2+.01)])}for(let C=0;C<6;C++){const R=Ut(-g*.42,g*.42,C/5);d.addAt(new Q(.035,.035,.36,6),"brass",[R,v+w*1.22,E*(p/2-.06)])}d.addAt(new Q(.035,.035,g*.86,6).rotateZ(Math.PI/2),"brassPolished",[0,v+w*1.4,E*(p/2-.06)]),d.addAt(new St(.15,10,8),"lampGlass",[-g/2-.28,v+w*.9,E*(p*.32)]),d.addAt(new xt(.15,.035,6,12),"brass",[-g/2-.28,v+w*.9,E*(p*.32)])}d.addAt(new U(.05,.46,p*.66),"windowWarm",[g/2+.005,v+w*.78,0]),d.addAt(new U(.07,.07,p*.74),"brassPolished",[g/2+.01,v+w*.78+.27,0]),d.addAt(new U(.07,.07,p*.74),"brassPolished",[g/2+.01,v+w*.78-.27,0]),d.addAt(new U(.06,.9,.38),"woodRed",[g/2-.04,v+w*.46,p*.28]);for(const E of[-1,1])d.addAt(new U(g*.36,.2,.04),"brassPolished",[0,v+w*.48,E*(p/2+.03)])}const _=[];if(o>=1){const y=o===1?[.05]:[.22,-.22];for(let E=0;E<y.length;E++)for(const C of[-1,1]){const R=y[E]*e,T=v+w+.45+E*.1,A=C*(p/2+.8);_.push([R,T,A]),d.addAt(new Q(.34,.3,1.15,16).rotateZ(Math.PI/2),"brass",[R,T,A]),d.addAt(new te(.34,.45,16).rotateZ(-Math.PI/2),"brassPolished",[R+.8,T,A]),d.addAt(new xt(.35,.055,6,18).rotateY(Math.PI/2),"copper",[R+.56,T,A]),d.addAt(new xt(.35,.055,6,18).rotateY(Math.PI/2),"brassPolished",[R-.5,T,A]),d.beam(null,"iron",[R-.1,T+.2,A-C*.2],[R-.1,-n*.26,C*n*.76],.09,.09,!0),d.beam(null,"iron",[R+.32,T+.1,A-C*.15],[R+.32,-n*.1,C*n*.86],.075,.075,!0);const b=new Jt(new xt(.27,.05,8,20).rotateY(Math.PI/2),new fs({color:16756810,toneMapped:!1}));b.position.set(R-.6,T,A),b.name="airshipGlow",c.add(b)}}c.add(d.build("airshipBody"));for(const[y,E,C]of _){const R=new jt;R.position.set(y-.66,E,C);const T=new ue(i);T.addAt(new Q(.11,.16,.2,10).rotateZ(Math.PI/2),"brassPolished",[0,0,0]);for(let A=0;A<3;A++){const b=A*gt/3,x=new U(r,.27,.075,1,1,1);x.translate(r/2+.1,0,0),x.rotateZ(Math.PI/2),x.rotateY(.35),x.rotateX(b),T.add(x,"woodDark",null)}T.addAt(new xt(r*.94,.035,6,22).rotateY(Math.PI/2),"brass",[0,0,0]),R.add(T.build("propeller")),c.add(R),m.push(R)}{const y=new fs({color:16765050,toneMapped:!1});for(const[E,C,R,T]of[[e*.22,-n*.74,0,16761963],[-e*.22,-n*.78,0,16761963],[g*.42,v+w+.7,0,16768922]]){const A=new Jt(new St(.14,8,6),y.clone());A.material.color.setHex(T),A.position.set(E,C,R),c.add(A)}}return l.userData.selectableRef="airship",l.userData.model=c,l.userData.rotors=m,l.userData.dims={L:e,R:n,propR:r},l}function Hv(i){const n=Math.cos(1.34)*10.46,s=Math.sin(1.34)*10.46,o=tn.groundY+.06,a=new jt;a.name="plazaLift",a.position.set(n,o,s),a.rotation.y=Math.atan2(-n,-s),a.userData.selectableRef="lift";const r=14.6,l=.82,c=new ue(i);c.addAt(new U(2.6,.36,2.6),"stone",[0,.18,0]),c.addAt(new U(2.15,.34,2.15),"stoneDark",[0,.52,0]),c.addAt(new U(1.9,.14,1.9),"cobble",[0,.75,0]);for(let T=0;T<3;T++)c.addAt(new U(1.3-T*.12,.12,.32),"stoneWarm",[0,.14+T*.13,1.45-T*.24]);for(const T of[-1,1])for(const A of[-1,1]){c.addAt(new U(.16,r,.16),"iron",[T*l,.75+r/2,A*l]),c.addAt(new Q(.16,.2,.26,8),"stoneDark",[T*l,.9,A*l]);for(let b=0;b<7;b++){const x=1.8+b*2;c.addAt(new U(.22,.14,.22),"brass",[T*l,x,A*l]),c.addAt(new St(.05,5,4),"brassPolished",[T*l+T*.1,x,A*l+A*.1])}}for(let T=0;T<7;T++){const A=1.9+T*2;T<6&&(c.beam(null,"ironLight",[-l,A,-l],[l,A+2,-l],.07,.07),c.beam(null,"ironLight",[l,A,-l],[-l,A+2,-l],.07,.07),c.beam(null,"ironLight",[-l,A,l],[-l,A+2,-l],.07,.07),c.beam(null,"ironLight",[-l,A+2,l],[-l,A,-l],.07,.07),c.beam(null,"ironLight",[l,A,l],[l,A+2,-l],.07,.07),c.beam(null,"ironLight",[l,A+2,l],[l,A,-l],.07,.07)),c.addAt(new U(2*l,.09,.06),"iron",[0,A,-l]),c.addAt(new U(.06,.09,2*l),"iron",[-l,A,0]),c.addAt(new U(.06,.09,2*l),"iron",[l,A,0])}for(const T of[-1,1])for(const A of[-1,1]){c.addAt(new U(T<0||A<0?1.52:.02,r-1.6,.03),"glass",[0,.8+(r-1.6)/2,A*(l-.02)]),c.addAt(new U(.03,r-1.6,1.52),"glass",[T*(l-.02),.8+(r-1.6)/2,0]);break}c.addAt(new U(1.25,.24,.2),"brass",[0,2.6,l]),c.addAt(new U(1.25,.24,.2),"brass",[0,2,l]);const u=.75+r;c.addAt(new U(2.35,.34,2.35),"brassDark",[0,u+.1,0]),c.addAt(new xt(1.45,.1,8,32).rotateX(Math.PI/2),"brassPolished",[0,u+.3,0]);for(const T of[-1,1])for(const A of[-1,1])c.addAt(new U(.14,2.2,.14),"iron",[T*1,u+1.4,A*1]),c.addAt(new St(.14,8,6),"gold",[T*1,u+2.6,A*1]);c.addAt(new U(2,1.9,.1),"paintedTeal",[0,u+1.3,-1]),c.addAt(new U(.95,.95,.06),"windowWarm",[0,u+1.45,-1.06]),c.addAt(new xt(.58,.07,8,20),"brassPolished",[0,u+1.45,-1.08]),c.addAt(new U(2.06,.08,.16),"gold",[0,u+.44,-1]),c.addAt(new U(2.06,.08,.16),"gold",[0,u+2.26,-1]);for(const[T,A]of[[1,1],[-1,1],[1,-1],[-1,-1]])c.addAt(new St(.12,8,6),"lampGlass",[T*1.04,u+2.75,A*1.04]);const h=Vo(1.55,2.3,8,"ogee");c.addAt(h,"roofTealFlat",[0,u+2.62,0],[0,Math.PI/8,0]),c.addAt(new xt(1.45,.09,8,28).rotateX(Math.PI/2),"brass",[0,u+2.66,0]),c.addAt(new Q(.06,.06,1.3,8),"brassPolished",[0,u+5.35,0]),c.addAt(new St(.2,10,8),"gold",[0,u+5.55,0]),c.addAt(new St(.11,8,6),"gold",[0,u+6.05,0]),c.addAt(new U(1.5,.34,.08),"woodDark",[0,2.32,l+.13]),c.addAt(new U(1.34,.24,.03),"brassPolished",[0,2.32,l+.18]);for(const T of[-1,1])c.beam(null,"steel",[0,u-.1,T*.2],[0,2.9,T*.2],.035,.035,!0);a.add(c.build("liftTower"));const f=new ue(i);f.addAt(new xt(.55,.12,8,26),"brass",[0,0,0]),f.addAt(new xt(.4,.06,6,22),"brassDark",[0,0,.04]);for(let T=0;T<5;T++){const A=T*gt/5;f.addAt(new U(.46,.1,.12),"brassDark",[Math.cos(A)*.25,Math.sin(A)*.25,0],[0,0,A])}f.addAt(new Q(.15,.15,.3,12).rotateX(Math.PI/2),"steel",[0,0,0]);const d=f.build("liftPulley");d.position.set(0,u+.92,0),a.add(d);const m=new jt,v=new ue(i),g=1.34,p=1.34,w=2.1;v.addAt(new U(g,.14,p),"woodDark",[0,.07,0]),v.addAt(new U(g,.12,p),"brass",[0,w-.06,0]);for(const T of[-1,1])for(const A of[-1,1])v.addAt(new U(.09,w,.09),"brassPolished",[T*(g/2-.04),w/2,A*(p/2-.04)]);for(const T of[-1,1])v.addAt(new U(g-.16,w-.34,.03),"glass",[0,w/2,T*(p/2-.02)]),v.addAt(new U(.03,w-.34,p-.16),"glass",[T*(g/2-.02),w/2,0]),v.addAt(new U(g,.06,.07),"brassPolished",[0,.92,T*(p/2-.01)]),v.addAt(new U(.07,.06,p),"brassPolished",[T*(g/2-.01),.92,0]);v.addAt(new U(g-.3,.1,.34),"woodRed",[0,.6,-p/2+.24]),v.addAt(new U(g-.3,.42,.08),"woodRed",[0,.86,-p/2+.1]),v.addAt(new St(.15,10,8),"lampGlass",[0,w+.12,0]),v.addAt(new xt(.16,.04,6,12),"brass",[0,w+.12,0]),v.addAt(new U(.5,.1,.5),"brassDark",[0,w+.02,0]),v.addAt(new Q(.04,.04,.5,6),"steel",[0,w+.3,0]),m.add(v.build("liftCarriage")),a.add(m);const _=new jt,y=new ue(i);y.addAt(new U(.55,.85,.28),"iron",[0,0,0]),y.addAt(new U(.62,.08,.34),"brass",[0,.4,0]),y.addAt(new St(.12,8,6),"lampGlassRed",[0,-.42,0]),_.add(y.build("liftCounterweight")),_.position.set(0,2.4,-l-.28),a.add(_);const E=new Xs(16764816,0,12,2);E.position.set(0,u+1.4,.9),a.add(E),a.userData.lamp=E;const C=1.42,R=11.5;return{group:a,carriage:m,counterweight:_,pulley:d,lamp:E,x:n,z:s,angle:1.34,baseY:o,update(T,A,b){let M=ds(A*b,24),P;M<3.5?P=0:M<10.5?P=Go(0,1,(M-3.5)/7):M<15?P=1:M<22?P=1-Go(0,1,(M-15)/7):P=0;const D=Ut(C,R,P);m.position.set(0,D,0),_.position.y=Ut(11.9,2.6,P),d.rotation.z=-(D-C)/.62,m.rotation.z=Math.sin(A*2.1)*.008*(.3+Math.sin(P*Math.PI)),a.userData.carriageY=D}}}function rc(i,t,e,n){const s=new Sn({map:i,side:Fe,roughness:.86,metalness:0,color:16777215});return s.onBeforeCompile=o=>{o.uniforms.uTime=n.uTime,o.uniforms.uWind=n.uWind,o.vertexShader=`uniform float uTime;
uniform float uWind;
`+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float freePart = ${t==="left"?`clamp(position.x / ${e.toFixed(3)}, 0.0, 1.0)`:`clamp(-position.y / ${e.toFixed(3)}, 0.0, 1.0)`};
      float wAmp = pow(freePart, 1.25) * (0.12 + 0.34 * uWind);
      float wPh = modelMatrix[3].x * 0.37 + modelMatrix[3].z * 0.29;
      float w1 = sin(position.${t==="left"?"x":"y"} * 2.6 - uTime * 5.2 + wPh) * wAmp;
      float w2 = sin(position.x * 5.1 - uTime * 8.3 + position.y * 2.2 + wPh * 1.7) * wAmp * 0.35;
      transformed.z += w1 + w2;
      transformed.x += sin(uTime * 1.3 + wPh) * wAmp * 0.35;
      transformed.y += -freePart * freePart * (0.16 + 0.14 * uWind) + cos(uTime * 3.1 + position.x * 3.0 + wPh) * wAmp * 0.18;
    `)},s.customProgramCacheKey=()=>"aurelia-flag-"+t+e,s}function Vv(i,t,e,n){const s=new jt;s.name="flags";const o=[],a=2.05,r=1.28,l=[];t.forEach((u,h)=>{const f=h%2===0?h===0?"royal":"teal":"crimson",d=e[f],m=new In(a,r,16,9);m.translate(a/2+.1,-r/2-.12,0);const v=rc(d,"left",a,n);o.push(v);const g=new Jt(m,v);g.position.set(u.x,u.y+0,u.z),g.rotation.y=u.ry,g.castShadow=!0,s.add(g),l.push(g)});const c=[{x:-1.55,y:12.15,z:4.78,ry:0,key:"royal"},{x:1.55,y:12.15,z:4.78,ry:0,key:"crimson"},{x:4.86,y:12.15,z:-1.45,ry:Math.PI/2,key:"teal"},{x:4.86,y:12.15,z:1.45,ry:Math.PI/2,key:"royal"}];for(const u of c){const d=new In(.86,2.7,9,16);d.translate(0,-2.7/2-.06,0);const m=rc(e[u.key],"top",2.7,n);o.push(m);const v=new Jt(d,m);v.position.set(u.x,tn.groundY+u.y,u.z),v.rotation.y=u.ry,v.castShadow=!0,s.add(v)}return{group:s,flags:l,materials:o}}function Wv(){const i=[],t=(u,h,f)=>{i.push(...u,...h,...f)},e=(u,h,f)=>[u,h,f],n=e(0,0,.42),s=e(0,-.02,-.36),o=e(0,.1,.02),a=e(0,-.08,.02),r=e(.07,0,.02),l=e(-.07,0,.02);t(n,r,o),t(n,o,l),t(n,a,r),t(n,l,a),t(s,o,r),t(s,l,o),t(s,r,a),t(s,a,l),t(e(.04,.03,.16),e(.42,.05,.1),e(.05,.02,-.1)),t(e(.42,.05,.1),e(.82,0,-.12),e(.05,.02,-.1)),t(e(-.04,.03,.16),e(-.05,.02,-.1),e(-.42,.05,.1)),t(e(-.42,.05,.1),e(-.05,.02,-.1),e(-.82,0,-.12)),t(e(0,0,-.34),e(.14,0,-.6),e(-.14,0,-.6));const c=new Me;return c.setAttribute("position",new Kt(i,3)),c.computeVertexNormals(),To(0,0),c}function Xv(i){const t=Wv(),e=[{r:34,y:26,speed:.085,phase:.3,dir:1,count:8,color:2896960},{r:48,y:33,speed:-.06,phase:2.1,dir:-1,count:7,color:3817287},{r:26,y:21.5,speed:.105,phase:4.4,dir:1,count:6,color:2304564}],n=e.reduce((v,g)=>v+g.count,0),s=new Sn({color:16777215,roughness:.82,metalness:0,side:Fe}),o={value:0};s.onBeforeCompile=v=>{v.uniforms.uTime=o,v.vertexShader=`uniform float uTime;
attribute float aFlapPhase;
`+v.vertexShader,v.vertexShader=v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float wingAmt = smoothstep(0.12, 0.82, abs(position.x));
      transformed.y += wingAmt * 1.15 * sin(uTime * 11.0 + aFlapPhase);
    `)},s.customProgramCacheKey=()=>"aurelia-birds";const a=new fn(t,s,n),r=new Float32Array(n),l=new Float32Array(n*3),c=new Tt;let u=0;const h=[],f=new wn(725717);for(const v of e)for(let g=0;g<v.count;g++)r[u]=f.range(0,gt),c.setHex(v.color).multiplyScalar(f.range(.85,1.15)),l[u*3]=c.r,l[u*3+1]=c.g,l[u*3+2]=c.b,h.push({flock:v,phase:f.range(0,gt),back:Math.floor(g/2)*1.15+f.range(0,.3),side:(g%2?1:-1)*Math.ceil(g/2)*.95+f.range(-.1,.1),bob:f.range(0,gt),bobAmp:f.range(.15,.45),scale:f.range(1,1.35)}),u++;t.setAttribute("aFlapPhase",new We(r,1)),a.instanceColor=new We(l,3),a.frustumCulled=!1,a.name="birdFlocks",a.castShadow=!1,a.instanceMatrix.setUsage(wi);const d=new De;function m(v){o.value=v;for(let g=0;g<h.length;g++){const p=h[g],w=p.flock,_=w.phase+v*w.speed,y=Math.cos(_)*w.r,E=Math.sin(_)*w.r,C=w.y+Math.sin(v*.23+w.phase)*2.2+Math.sin(_*3+w.phase)*2.5,R=-Math.sin(_)*w.dir,T=Math.cos(_)*w.dir,A=T,b=-R,x=Math.sin(v*.9+p.bob)*.35,M=y-R*p.back+A*(p.side+x),P=E-T*p.back+b*(p.side+x),D=C+Math.sin(v*1.6+p.bob)*p.bobAmp+p.back*(.12*(w.dir>0?-1:1));d.position.set(M,D,P),d.rotation.set(Math.sin(v*1.3+p.bob)*.12,Math.atan2(R,T)+x*.2,Math.sin(v*1.1+p.bob)*.18),d.scale.setScalar(p.scale),d.updateMatrix(),a.setMatrixAt(g,d.matrix)}a.instanceMatrix.needsUpdate=!0}return i.add(a),{mesh:a,update:m}}function qv(i){const t=new wn(1749370),n=[[new Q(.16,.28,.92,8),[0,.62,0]],[new St(.085,6,5),[.16,.62,0],[0,0,-.2]],[new St(.085,6,5),[-.16,.62,0],[0,0,.2]],[new St(.15,9,7),[0,1.22,0]],[new Q(.13,.17,.12,9),[0,1.4,0]],[new Q(.02,.02,.62,5),[.24,1.02,.05],[0,0,-.18]]].map(([f,d,m])=>{const v=new _t().compose(new Z(...d),new Xe().setFromEuler(new xn(...m||[0,0,0])),new Z(1,1,1));return f.applyMatrix4(v),f}),s=_i(n,!1),o=new Sn({color:16777215,roughness:.86,metalness:0}),a=[];for(let f=0;f<7;f++)a.push({kind:"circle",r:9.15+t.range(-.25,.3),y:tn.groundY+.07,a0:t.range(0,gt),speed:t.range(.75,1.15),dir:t.sign(),phase:t.range(0,gt),cx:0,cz:0});for(let f=0;f<8;f++)a.push({kind:"circle",r:13.1+t.range(-.3,.3),y:null,a0:t.range(0,gt),speed:t.range(.9,1.35),dir:t.sign(),phase:t.range(0,gt),cx:0,cz:0});for(let f=0;f<6;f++)a.push({kind:"lake",a0:t.range(0,gt),speed:t.range(.55,.85),dir:t.sign(),phase:t.range(0,gt)});for(let f=0;f<8;f++){const d=[.16,1.72,3.3,4.86][f%4]+t.range(-.28,.28),m=10.35+t.range(0,.35);a.push({kind:"idle",x:Math.cos(d)*m,z:Math.sin(d)*m,ry:-d-Math.PI/2+t.range(-.8,.8),phase:t.range(0,gt)})}const r=a.length,l=new fn(s,o,r);l.instanceColor=new We(new Float32Array(r*3),3);const c=["#7c3b3b","#3f5a73","#6a6448","#4a6b57","#7b5a86","#a7653f","#40404c","#8f7a5a","#5c7a8c","#9c4f4f"].map(f=>new Tt(f));for(let f=0;f<r;f++)l.setColorAt(f,c[f%c.length]);l.castShadow=!0,l.receiveShadow=!0,l.frustumCulled=!1,l.name="inhabitants",l.instanceMatrix.setUsage(wi);const u=new De;function h(f,d){for(let m=0;m<r;m++){const v=a[m];if(v.kind==="idle")u.position.set(v.x,ie(v.x,v.z)+.02,v.z),u.rotation.set(0,v.ry+Math.sin(f*.5+v.phase)*.25,0),u.scale.set(.95,1,.95);else if(v.kind==="circle"){const g=v.dir>0?1:-1,p=v.a0+f*d*v.speed/v.r*g,w=v.cx+Math.cos(p)*v.r,_=v.cz+Math.sin(p)*v.r,y=v.y!==null?v.y:ie(w,_)+.04,E=Math.abs(Math.sin(f*d*5.4*v.speed+v.phase))*.06;u.position.set(w,y+E,_),u.rotation.set(0,Math.atan2(-Math.sin(p)*g,Math.cos(p)*g),0),u.scale.set(.95,1,.95)}else{const g=v.dir>0?1:-1,p=ge.rx*1.16,w=ge.rz*1.16,_=v.a0+f*d*v.speed/4.4*g,[y,E]=ii(Math.cos(_)*p,Math.sin(_)*w),C=ie(y,E)+.04,R=-Math.sin(_)*p*g,T=Math.cos(_)*w*g,A=Math.abs(Math.sin(f*d*5*v.speed+v.phase))*.06;u.position.set(y,C+A,E),u.rotation.set(0,Math.atan2(R,T),0),u.scale.set(.95,1,.95)}u.updateMatrix(),l.setMatrixAt(m,u.matrix)}l.instanceMatrix.needsUpdate=!0}return i.add(l),{mesh:l,update:h,count:r}}function Yv(i,t={}){const{gap:e,smoke:n=[],flagSpots:s=[],flagTextures:o={},towerRoot:a=null}=t,r=new jt;r.name="transport";const l=[],c=new wn(31263),u=_d(e),h=Gv(i),f=[il(i,"coach",0),il(i,"coach",1),il(i,"coach",2)];h.userData.selectableRef="train";for(const F of f)F.userData.selectableRef="train",r.add(F);r.add(h);const d=[0,-4.42,-8.5,-12.58],m={s:u.startS,mode:"run",dwell:0,passed:!1,travel:0,speedFactor:0,smokeTimer:0},v={};function g(F,q,J=0){u.sample(q,v),F.position.set(v.x,v.y+tv,v.z);const N=Math.atan2(-v.tz,v.tx),X=Math.atan2(v.ty,Math.max(.2,Math.hypot(v.tx,v.tz)));return F.rotation.set(0,N,J*X,"YXZ"),v}const p={id:"train",title:"Cloudline Express",subtitle:"Rack railway · Aurelia Central Loop",description:"A narrow-gauge steam locomotive circles the island on a rack-and-pinion loop, pausing at Cloudline Station beneath its iron-and-glass canopy. Its coal bunker and water tanks were built by the Aether & Co. Brassworks; the boiler pressure is kept steady by an aether-fed regulator.",focus:{follow:()=>new Z(h.position.x,h.position.y+1.6,h.position.z),distance:24,height:6.5,azimuth:.6}};l.push(p);const w=[];{const F=[{id:"skyliner",name:"Aurelia Skyliner",cfg:{L:17,R:3.85,scheme:"royal",nacelles:2,propR:1},path:[[72,27,2],[64,31,24],[46,35,42],[24,33,58],[0,29,68],[-26,32,64],[-48,36,44],[-64,33,22],[-72,28,-4],[-66,25,-28],[-46,29,-50],[-22,34,-64],[4,36,-68],[30,31,-60],[52,27,-42],[68,25,-20]],speed:4.1,offset:.08,scale:1,dir:1},{id:"freighter",name:"The Wayfarer",cfg:{L:12.5,R:2.95,scheme:"crimson",nacelles:2,propR:.8},path:[[88,17,-8],[78,20,26],[56,18,54],[26,21,74],[-8,19,82],[-40,22,70],[-66,19,44],[-84,16,10],[-86,20,-22],[-68,18,-52],[-40,16,-74],[-8,20,-86],[28,18,-78],[58,16,-56],[80,19,-28]],speed:3.4,offset:.52,scale:1,dir:1},{id:"skiff",name:"Wisp",cfg:{L:8.6,R:2,scheme:"teal",nacelles:2,propR:.58,gondolaW:1.28},path:[[50,17,4],[46,20,22],[36,18,33],[22,22,40],[6,24,44],[-10,21,40],[-22,18,31],[-32,20,18],[-38,23,0],[-34,21,-20],[-22,19,-34],[-5,22,-42],[12,24,-44],[28,21,-36],[42,18,-22],[50,16,-8]],speed:3.2,offset:.3,scale:1,dir:-1}];for(const q of F){const J=new Ti(q.path.map(tt=>new Z(tt[0],tt[1],tt[2])),!0,"catmullrom",.5);J.arcLengthDivisions=320;const N=J.getLength(),X=yd(i,q.cfg);X.scale.setScalar(q.scale),X.userData.selectableRef="airship",r.add(X),w.push({def:q,root:X,curve:J,length:N,u:(q.offset+.2)%1,q:new Xe,speed:q.speed,phase:c.range(0,gt),bank:0,rotors:X.userData.rotors})}l.push({id:"airship",title:"The Skyliner Fleet",subtitle:"Sky Harbor · passenger & freight service",description:"Aurelia’s sky lanes are flown by three aether-lifted airships: the flagship Aurelia Skyliner, the crimson freighter Wayfarer, and the nimble harbour skiff Wisp. Their envelopes are lacquered sailcloth over brass ribs; twin propellers are driven by aether engines and glow rings mark their exhaust.",focus:{follow:()=>w[0].root.position.clone(),distance:46,height:12,azimuth:.7}})}const _=Hv(i);r.add(_.group),l.push({id:"lift",title:"L'Ascenseur",subtitle:"Plaza glass lift · 14.6 m",description:"An iron-and-glass observation lift rises from the plaza cobbles to a teal ogee pavilion above the rooftops. A brass winding drum and counterweight keep the carriage in balance; the ride pauses at both landings before gliding back down.",focus:{position:[_.x,_.baseY+9,_.z],distance:30,height:8,azimuth:Math.atan2(_.z,_.x)+1.4}});const y={uTime:{value:0},uWind:{value:.6}},E=Vv(i,s,o,y);r.add(E.group);{const F=(q,J,N,X,tt,nt,pt)=>{const j=new In(J,N,8,6);j.translate(J/2,-N/2,0);const k=rc(q,"left",J,y),$=new Jt(j,k);$.position.set(X,tt,nt),$.rotation.y=pt,$.castShadow=!0,r.add($)};o.royal&&F(o.royal,1.5,.9,0,tn.groundY+23.3,0,.4)}const C=Xv(r),R=qv(r),T=new Z,A=new Z,b=new _t,x=new Xe,M=new Xe,P=[];function D(F,q,J){const N=u.total,X=ds(u.stationS-m.s+N,N);if(m.passed&&X>.5&&X<15&&(m.passed=!1),m.mode==="dwell")m.dwell-=F*J,m.speedFactor=0,m.dwell<=0&&(m.mode="run");else{let nt=1;!m.passed&&X<18&&(nt=Vt(X/14+.25,.25,1));const pt=3.35*nt*J*F;!m.passed&&J>.01&&pt>0&&pt>=X-.01?(m.travel+=Math.max(0,X),m.s=u.stationS,m.mode="dwell",m.dwell=4.6,m.passed=!0,m.speedFactor=0):(m.s=ds(m.s+pt,N),m.travel+=pt,m.speedFactor=nt*(J>.01?1:0))}h.position.set(0,0,0),g(h,m.s,1);for(let tt=0;tt<f.length;tt++)g(f[tt],m.s-d[tt+1],1);for(const tt of[h,...f]){for(const nt of tt.userData.wheels)nt.group.rotation.z=-m.travel/nt.radius;for(const nt of tt.userData.rods){const pt=-m.travel/.4;nt.group.position.set(.4+Math.cos(pt)*.17,.4+Math.sin(pt)*.17,nt.side*(.74/2+.16))}}return T.set(1.42,3.08,0).applyQuaternion(h.quaternion).add(h.position),P[0].x=T.x,P[0].y=T.y,P[0].z=T.z,P[0].intensity=m.mode==="dwell"?.28:.55+.55*m.speedFactor,m.speedFactor}function I(F,q,J){for(const N of w){N.u=ds(N.u+N.def.dir*N.speed*J*F/N.length,1);const X=N.curve.getPointAt(N.u),tt=N.curve.getPointAt(ds(N.u+N.def.dir*.012,1)),nt=N.curve.getPointAt(ds(N.u-N.def.dir*.012,1)),pt=Math.sin(q*.42+N.phase)*.42;N.root.position.set(X.x,X.y+pt,X.z),T.copy(tt).sub(nt),Math.hypot(T.x,T.z);const j=(tt.x-X.x)*(X.z-nt.z)-(tt.z-X.z)*(X.x-nt.x),k=Vt(-j*46,-.36,.36);N.bank=ze(N.bank,k,1.4,F),T.normalize(),A.copy(T).cross(wd).normalize(),A.copy(wd).cross(T).normalize(),A.lengthSq()<1e-6&&A.set(1,0,0);const $=new Z().copy(T).cross(A).normalize();b.makeBasis(A,$,T),x.setFromRotationMatrix(b),M.setFromAxisAngle(new Z(0,0,1),N.bank),x.multiply(M),N.q.slerp(x,1-Math.exp(-2.6*F)),N.root.quaternion.copy(N.q);for(let H=0;H<N.rotors.length;H++)N.rotors[H].rotation.x+=F*J*(H%2?18:-14)*N.def.dir}}function L(){const F=new Z(1.42,3.08,0).applyQuaternion(h.quaternion).add(h.position);return P[0].x=F.x,P[0].y=F.y,P[0].z=F.z,P}function O(F,q,J={}){const N=J.animSpeed??1,X=J.wind??.6;y.uTime.value=q,y.uWind.value=Vt(X,.05,2.2),D(F,q,N),I(F,q,N),_.update(F,q,N),C.update(q*(.35+.65*N)),R.update(q,N)}return P.push({x:0,y:0,z:0,w:.52,rate:2.6,phase:0,intensity:.6}),L(),{group:r,train:{loco:h,cars:f,state:m,path:u},airships:w,lift:_,flags:E.group,birds:C,inhabitants:R,selectables:l,update:O,getSmokePoints:L,trainState:m,_debug:{buildAirship:yd,buildTrainPath:_d}}}const bd={vertexShader:`
    varying vec3 vDir;
    void main() {
      vDir = normalize(position);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform vec3 uZenith, uHorizon, uBelow, uSunDir, uMoonDir, uSunColor, uSunVisual, uSunsetColor;
    uniform float uNight, uStars, uSunsetAmount, uDaylight, uOvercast, uTime;
    varying vec3 vDir;
    float h31(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123); }
    void main() {
      vec3 dir = normalize(vDir);
      float h = dir.y;
      float up = clamp(h, 0.0, 1.0);
      vec3 col = mix(uHorizon, uZenith, pow(up, 0.37));
      // directional dusk horizon: warm gold toward the sun, cool violet-blue on the far side
      vec2 dh = normalize(dir.xz + vec2(1e-5));
      vec2 sh = normalize(uSunDir.xz + vec2(1e-5));
      float az = dot(dh, sh);
      float anti = smoothstep(0.45, -0.55, az) * smoothstep(0.02, 0.35, uSunsetAmount) * exp(-up * 4.2);
      vec3 coolHorizon = mix(uZenith, uBelow, 0.42) * 0.82;
      col = mix(col, coolHorizon, anti * 0.74);
      // soft horizon haze (stronger toward the sun side)
      col = mix(col, mix(uHorizon, uSunsetColor, 0.22), exp(-up * 8.5) * (0.20 + 0.16 * smoothstep(-0.4, 0.8, az)));
      // warm scatter around the sun
      float sd = clamp(dot(dir, uSunDir), -1.0, 1.0);
      float sdPos = max(sd, 0.0);
      float band = exp(-max(h, 0.0) * 2.6);
      col += uSunsetColor * pow(sdPos, 6.0) * 0.46 * uSunsetAmount * band;
      col += uSunColor * pow(sdPos, 48.0) * 0.32 * uDaylight * (1.0 - uOvercast * 0.75);
      // sun disc (stylised: a touch larger than reality)
      float disc = smoothstep(0.99952, 0.99984, sd);
      vec3 sunDiscCol = uSunVisual * (5.5 + 3.0 * uDaylight);
      col = mix(col, sunDiscCol, disc * smoothstep(-0.035, 0.015, uSunDir.y) * (1.0 - uOvercast * 0.92));
      // moon
      float md = clamp(dot(dir, uMoonDir), 0.0, 1.0);
      float mdisc = smoothstep(0.99925, 0.99962, md);
      float crater = 0.80 + 0.20 * sin(dir.x * 520.0 + dir.y * 380.0) * sin(dir.y * 610.0 - dir.z * 210.0);
      vec3 moonCol = vec3(0.80, 0.88, 1.0) * 2.7 * crater;
      float moonVis = smoothstep(-0.02, 0.06, uMoonDir.y) * smoothstep(0.25, 0.9, uNight) * (1.0 - uOvercast * 0.9);
      col = mix(col, moonCol, mdisc * moonVis);
      col += vec3(0.42, 0.55, 0.9) * pow(md, 36.0) * 0.38 * moonVis;
      // stars
      if (uStars > 0.01) {
        vec3 sdir = dir * 210.0;
        vec3 cell = floor(sdir);
        vec3 f = fract(sdir) - 0.5;
        float rnd = h31(cell);
        if (rnd > 0.9955) {
          float tw = 0.62 + 0.38 * sin(uTime * (0.8 + rnd * 34.0) + rnd * 90.0);
          float size = mix(0.34, 0.16, smoothstep(0.9955, 0.9998, rnd));
          float star = smoothstep(size, size * 0.15, length(f)) * tw;
          col += vec3(0.80, 0.88, 1.0) * star * uStars * (1.0 - uOvercast * 0.92) * 2.2;
        }
      }
      // below horizon fades into the deep atmosphere
      if (h < 0.0) col = mix(uHorizon, uBelow, smoothstep(0.0, -0.42, h));
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `};function Sd(i){return{uZenith:{value:i.skyZenith},uHorizon:{value:i.skyHorizon},uBelow:{value:i.skyBelow},uSunDir:{value:i.sunDir},uMoonDir:{value:i.moonDir},uSunColor:{value:i.sunColor},uSunVisual:{value:i.sunVisual},uSunsetColor:{value:i.sunsetColor},uNight:{value:i.night},uStars:{value:i.stars},uSunsetAmount:{value:i.sunsetAmount},uDaylight:{value:i.daylight},uOvercast:{value:i.cloudCover},uTime:{value:0}}}function Zv(i,t,e,n={}){const s=new jt;s.name="sky";const o=Sd(e),a=new Pe({uniforms:o,...bd,side:rn,depthWrite:!1,depthTest:!1,fog:!1}),r=new St(900,48,24),l=new Jt(r,a);l.name="sky:dome",l.renderOrder=-10,l.frustumCulled=!1,s.add(l);const c=new ec(16769200,2.8);c.name="sunLight",c.castShadow=!0,c.shadow.mapSize.set(n.shadowSize??2048,n.shadowSize??2048),c.shadow.camera.near=10,c.shadow.camera.far=260,c.shadow.camera.left=-72,c.shadow.camera.right=72,c.shadow.camera.top=78,c.shadow.camera.bottom=-70,c.shadow.bias=-6e-4,c.shadow.normalBias=.06,c.shadow.radius=2.2,c.target.position.set(0,-4,0),i.add(c,c.target);const u=new zf(11125475,8157025,.9);u.name="hemiLight",i.add(u);const h=new ec(9417983,.35);h.name="rimLight",i.add(h,h.target),h.target.position.set(0,-6,0);const f=new ic(t);f.compileEquirectangularShader?.();const d=new iu,m=Sd(e),v=new Pe({uniforms:m,...bd,side:rn,depthWrite:!1,depthTest:!1,fog:!1}),g=new Jt(new St(40,32,16),v);d.add(g);let p=null,w=0,_={sun:new Z,night:-1,cloud:-1};function y(){const b=p;p=f.fromScene(d,.035,.1,100),i.environment=p.texture,b&&b.dispose()}function E(){m.uZenith.value=e.skyZenith,m.uHorizon.value=e.skyHorizon,m.uBelow.value=e.skyBelow,m.uSunDir.value=e.sunDir,m.uMoonDir.value=e.moonDir,m.uSunColor.value=e.sunColor,m.uSunVisual.value=e.sunVisual,m.uSunsetColor.value=e.sunsetColor,m.uNight.value=e.night,m.uStars.value=0,m.uSunsetAmount.value=e.sunsetAmount,m.uDaylight.value=e.daylight,m.uOvercast.value=e.cloudCover}y(),y(),i.fog=new Tc(e.fogColor.getHex(),e.fogDensity);const C=new Z;function R(b,x){o.uTime.value+=b,l.position.copy(x.position),c.color.copy(e.lightColor),c.intensity=e.lightIntensity,C.copy(e.lightDir).multiplyScalar(120).add(c.target.position),c.position.copy(C),c.target.updateMatrixWorld(),u.color.copy(e.ambientSky),u.groundColor.copy(e.ambientGround),u.intensity=e.ambientIntensity,h.color.copy(e.skyHorizon).lerp(new Tt(8366335),.45),h.intensity=(.22+.25*e.night)*(1-e.cloudCover*.35),h.position.set(-e.lightDir.x*60+20,45,-e.lightDir.z*60-10),h.target.position.set(0,0,0),h.target.updateMatrixWorld(),i.fog.color.copy(e.fogColor),i.fog.density=e.fogDensity,w+=b,((_.sun.dot(e.sunDir)<.9995||Math.abs(_.night-e.night)>.035||Math.abs(_.cloud-e.cloudCover)>.06)&&w>.18||w>2.2)&&(E(),m.uTime.value=o.uTime.value,y(),_.sun.copy(e.sunDir),_.night=e.night,_.cloud=e.cloudCover,w=0)}function T(b){c.shadow.mapSize.set(b,b),c.shadow.map&&(c.shadow.map.dispose(),c.shadow.map=null)}function A(b){const x=c.shadow.camera;x.left=-b,x.right=b,x.top=b+4,x.bottom=-b+2,x.updateProjectionMatrix()}return{group:s,dome:l,sunLight:c,hemi:u,rim:h,uniforms:o,update:R,refreshEnvMap:y,setShadowSize:T,setShadowBounds:A,envScene:d,dispose(){f.dispose(),p&&p.dispose(),c.shadow.map?.dispose()}}}function Td(i=1){const n=document.createElement("canvas");n.width=320,n.height=200;const s=n.getContext("2d"),o=new wn(i),a=200*.88,r=46;for(let h=0;h<r;h++){const f=o.range(-1,1)*(o.chance(.5)?.92:.7),d=320*.5+f*320*.33,m=Math.sqrt(Math.max(0,1-f*f)),v=o.range(22,46)*(.55+.5*m),g=h<10?o.range(8,30):0,p=Math.min(a-v*.3,a-v*.62-m*o.range(16,58)-g),w=v*o.range(.72,.96),_=s.createRadialGradient(d,p,v*.12,d,p,v);_.addColorStop(0,"rgba(255,255,255,0.96)"),_.addColorStop(.55,"rgba(255,255,255,0.88)"),_.addColorStop(.82,"rgba(255,255,255,0.42)"),_.addColorStop(1,"rgba(255,255,255,0)"),s.save(),s.translate(d,p),s.scale(1,w/v),s.translate(-d,-p),s.fillStyle=_,s.beginPath(),s.arc(d,p,v,0,gt),s.fill(),s.restore()}for(let h=0;h<14;h++){const f=o.range(-.65,.65),d=Math.sqrt(Math.max(0,1-f*f)),m=320*.5+f*320*.33,v=a-d*200*o.range(.46,.62)+o.range(-4,10),g=o.range(12,26),p=s.createRadialGradient(m,v,1,m,v,g);p.addColorStop(0,"rgba(255,255,255,0.95)"),p.addColorStop(.6,"rgba(255,255,255,0.7)"),p.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=p,s.beginPath(),s.arc(m,v,g,0,gt),s.fill()}const l=s.getImageData(0,0,320,200),c=l.data;for(let h=0;h<200;h++)for(let f=0;f<320;f++){const d=(h*320+f)*4,m=f/320,v=h/200;let g=c[d+3]/255;const p=qn(f*.024+i*3.1,h*.024+i*1.7,pn+i*7,3),w=yu(f*.085+3,h*.085+5,i+9),_=re(.24,.58,p*.8+w*.26+.12+g*.32);g*=.62+.48*_;const y=re(.02,.14,m)*re(.98,.86,m),E=re(1,.88,v),C=re(0,.07,v);g*=y*E*(.35+.65*C),g=Vt(g*1.35,0,1);const R=(w-.5)*.55+(p-.5)*.5,T=Vt(.34+.66*Math.pow(1-v,1)+R*.34-(1-g)*.1,.06,1);c[d]=Math.round(T*255),c[d+1]=Math.round(T*255),c[d+2]=Math.round(T*255),c[d+3]=Math.round(g*255)}s.putImageData(l,0,0);const u=new Ei(n);return u.colorSpace=Rn,u.minFilter=xi,u.magFilter=bn,u.wrapS=u.wrapT=Oi,u.generateMipmaps=!0,u.needsUpdate=!0,u}const $v={vertexShader:`
    varying vec3 vWorld;
    varying vec2 vUv;
    #include <fog_pars_vertex>
    void main() {
      vUv = uv;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorld = wp.xyz;
      vec4 mvPosition = viewMatrix * wp;
      gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }
  `,fragmentShader:`
    uniform float uTime, uCoverage, uStorm, uNight, uGolden, uSnow;
    uniform vec3 uLit, uShadow, uWarm, uFog, uLightDir;
    varying vec3 vWorld;
    varying vec2 vUv;
    #include <fog_pars_fragment>
    float hash21(vec2 p){ p = fract(p * vec2(127.34, 311.21)); p += dot(p, p + 34.32); return fract(p.x * p.y); }
    float vnoise(vec2 p){
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p){
      float a = 0.5, s = 0.0;
      for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; }
      return s;
    }
    float heightAt(vec2 p) {
      float drift = uTime * 0.018;
      vec2 q = p * 0.0128 + vec2(drift, drift * 0.35);
      float warp = fbm(q * 1.4 + vec2(3.1, -1.7) + drift * 0.6);
      float h = fbm(q * 2.1 + warp * 1.6);
      h += 0.30 * fbm(q * 4.2 - warp * 0.9 + vec2(8.0, 2.0));
      h += 0.055 * fbm(q * 8.5 + vec2(-4.0, 7.0));
      return h;
    }
    void main() {
      vec2 p = vWorld.xz;
      float h = heightAt(p);
      // finite difference normal for billowy lighting
      float e = 2.2;
      float hx = heightAt(p + vec2(e, 0.0));
      float hz = heightAt(p + vec2(0.0, e));
      // pseudo-normal; the sun (or moon) direction drives the cloud relief shading
      vec3 n = normalize(vec3((h - hx) * 4.4, 0.28, (h - hz) * 4.4));
      vec3 ld = normalize(vec3(uLightDir.x * 0.95, max(uLightDir.y, 0.32), uLightDir.z * 0.95));
      float diff = clamp(dot(n, ld), 0.0, 1.0);
      float top = smoothstep(0.36, 0.82, h);
      float valley = smoothstep(0.55, 0.20, h);
      float lit = clamp(0.05 + diff * 1.0 + top * 0.26 - valley * 0.20, 0.0, 1.0);
      vec3 col = mix(uShadow, uLit, lit);
      // warm kiss on sun-facing crests during golden hours
      col += uWarm * smoothstep(0.55, 0.92, h) * (0.25 + 0.55 * diff) * uGolden * 0.55;
      // overcast flattens contrast a little (still visibly billowed)
      vec3 flatCol = mix(uShadow, uLit, 0.46 + 0.22 * (h - 0.5));
      col = mix(col, flatCol, uStorm * 0.42);
      col = mix(col, vec3(0.80, 0.85, 0.92) * mix(1.0, 0.42, uNight), uSnow * 0.32 * smoothstep(0.3, 0.8, h));
      // distant cloud sea melts into the horizon haze
      float dist = length(vWorld.xz - cameraPosition.xz);
      col = mix(col, uFog, smoothstep(420.0, 1600.0, dist) * 0.82);
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }
  `};function jv(i,t){const e=new jt;e.name="clouds";const n=new wn(pn+777),s={uTime:{value:0},uCoverage:{value:.2},uStorm:{value:0},uNight:{value:0},uGolden:{value:.2},uSnow:{value:0},uLit:{value:new Tt(1,.94,.86)},uShadow:{value:new Tt(.55,.66,.8)},uWarm:{value:new Tt(1,.55,.28)},uFog:{value:new Tt(.9,.92,.96)},uLightDir:{value:new Z(.4,.6,.5)},fogColor:{value:new Tt(.8,.86,.92)},fogDensity:{value:.001}},o=new Pe({uniforms:s,...$v,fog:!0,depthWrite:!0,side:Ai}),a=new In(4200,4200,1,1),r=new Jt(a,o);r.rotation.x=-Math.PI/2,r.position.set(0,-47.5,0),r.name="clouds:sea",r.renderOrder=1,r.frustumCulled=!1,e.add(r);const l=Td(11),c=Td(29),u=[{name:"sea",n:86,rMin:62,rMax:260,yMin:-47,yMax:-43.2,sMin:26,sMax:58,aMin:.72,aMax:1,thMin:-.45,thMax:-.18,drift:1,tex:l},{name:"mid",n:44,rMin:68,rMax:170,yMin:-24,yMax:20,sMin:18,sMax:44,aMin:.42,aMax:.72,thMin:.1,thMax:.72,drift:1.25,tex:c},{name:"high",n:30,rMin:80,rMax:230,yMin:34,yMax:72,sMin:26,sMax:62,aMin:.2,aMax:.4,thMin:0,thMax:.5,drift:.75,tex:l},{name:"horizon",n:34,rMin:250,rMax:430,yMin:-26,yMax:34,sMin:62,sMax:150,aMin:.72,aMax:.96,thMin:-.5,thMax:-.25,drift:.55,tex:c}],h=u.reduce((T,A)=>T+A.n,0),f=new In(1,1,1,1),d=new Float32Array(h*4),m=new Float32Array(h),v=new Float32Array(h),g=[];let p=0;for(const T of u)for(let A=0;A<T.n;A++){const b=n.range(0,gt),x=Ut(T.rMin,T.rMax,Math.pow(n.range(0,1),1.25)),M=Math.cos(b)*x,P=Math.sin(b)*x,D=n.range(T.yMin,T.yMax),I=n.range(T.sMin,T.sMax),L=I*n.range(.34,.48),O=T.drift*n.range(.7,1.3),F=n.range(T.thMin,T.thMax),q=n.range(T.aMin,T.aMax),J=n.range(.9,1.06);d[p*4+0]=J,d[p*4+1]=J,d[p*4+2]=J,d[p*4+3]=q,m[p]=F,v[p]=n.range(0,1),g.push({x:M,y:D,z:P,r:x,a0:b,sx:I*n.range(1.2,1.7),sy:L,drift:O,phase:n.range(0,gt),layer:T.name,bob:n.range(.15,.5)}),p++}f.setAttribute("aColor",new We(d,4)),f.setAttribute("aThreshold",new We(m,1)),f.setAttribute("aSeed",new We(v,1));const w=new Pe({fog:!0,transparent:!0,depthWrite:!1,depthTest:!0,uniforms:{uMapA:{value:l},uMapB:{value:c},uTime:{value:0},uCoverage:{value:.2},uShadow:{value:new Tt(.52,.63,.78)},uLit:{value:new Tt(1,.96,.9)},uWarm:{value:new Tt(1,.58,.32)},uGolden:{value:.2},uNight:{value:0},uStorm:{value:0},fogColor:{value:new Tt(.8,.86,.92)},fogDensity:{value:.001}},vertexShader:`
      attribute vec4 aColor;
      attribute float aThreshold;
      attribute float aSeed;
      uniform float uTime, uCoverage;
      varying vec2 vUv;
      varying vec4 vColor;
      varying float vFade;
      varying float vSeed;
      #include <fog_pars_vertex>
      void main() {
        vec4 center = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float sx = length(instanceMatrix[0].xyz);
        float sy = length(instanceMatrix[1].xyz);
        vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        float breathe = 1.0 + 0.02 * sin(uTime * (0.22 + aSeed * 0.25) + aSeed * 40.0);
        vec3 wp = center.xyz + right * position.x * sx * breathe + up * position.y * sy * breathe;
        vUv = uv;
        vColor = aColor;
        vSeed = aSeed;
        // threshold gates extra puffs as cloud cover rises
        vFade = smoothstep(aThreshold - 0.14, aThreshold + 0.10, uCoverage + 0.16);
        vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      uniform sampler2D uMapA, uMapB;
      uniform vec3 uShadow, uLit, uWarm;
      uniform float uGolden, uNight, uStorm, uCoverage;
      varying vec2 vUv;
      varying vec4 vColor;
      varying float vFade;
      varying float vSeed;
      #include <fog_pars_fragment>
      void main() {
        vec4 ta = texture2D(uMapA, vUv);
        vec4 tb = texture2D(uMapB, vUv);
        vec4 t = mix(ta, tb, step(0.5, vSeed));
        float a = t.a * vFade * vColor.a;
        if (a < 0.004) discard;
        vec3 col = mix(uShadow, uLit, t.r) * vColor.rgb;
        // golden-hour glow on sunlit tops
        col += uWarm * smoothstep(0.55, 0.95, t.r) * vUv.y * uGolden * 0.35;
        // weather: storm dims and cools, snow brightens
        col = mix(col, col * vec3(0.72, 0.78, 0.86), uStorm * 0.5);
        col *= mix(1.0, 0.42, uNight);
        gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `}),_=[];for(const T of u){const A=f.clone(),b=T.n,x=new Float32Array(b*4),M=new Float32Array(b),P=new Float32Array(b),D=u.slice(0,u.indexOf(T)).reduce((O,F)=>O+F.n,0);x.set(d.subarray(D*4,(D+b)*4)),M.set(m.subarray(D,D+b)),P.set(v.subarray(D,D+b)),A.setAttribute("aColor",new We(x,4)),A.setAttribute("aThreshold",new We(M,1)),A.setAttribute("aSeed",new We(P,1));const I=w.clone();I.uniforms=Xi.clone(w.uniforms);for(const O of Object.keys(w.uniforms))I.uniforms[O]=w.uniforms[O];I.uniforms.uMapB={value:T.tex};const L=new fn(A,I,b);L.name=`clouds:${T.name}`,L.frustumCulled=!1,L.renderOrder=6,L.instanceMatrix.setUsage(wi),L.userData.items=g.slice(D,D+b),L.userData.layer=T,_.push(L),e.add(L)}_.forEach(T=>{const A=T.userData.layer,b=T.material;b.uniforms.uMapA=w.uniforms.uMapA,b.uniforms.uMapB={value:A.tex}});const y=new De;new wt(1,.28).normalize();let E=0;function C(T,A){E+=T;const b=E;r.position.x=A.position.x,r.position.z=A.position.z;const x=t.wind*2.4;for(const M of _){const P=M.userData.items;M.userData.layer;for(let D=0;D<P.length;D++){const I=P[D],L=I.a0+x*I.drift*.5/Math.max(I.r,28)*(b+I.phase*30),O=Math.cos(L)*I.r,F=Math.sin(L)*I.r,q=I.y+Math.sin(b*.14+I.phase)*I.bob;y.position.set(O,q,F),y.scale.set(I.sx,I.sy,1),y.rotation.set(0,0,0),y.updateMatrix(),M.setMatrixAt(D,y.matrix)}M.instanceMatrix.needsUpdate=!0}}function R(T){s.uTime.value=E,s.uCoverage.value=T.cloudCover,s.uStorm.value=T.storm,s.uNight.value=T.night,s.uGolden.value=T.golden,s.uSnow.value=T.snowCover;const A=Ut(1,.42,T.night);s.uLit.value.copy(T.lightColor).lerp(T.sunColor,.25).multiplyScalar(Ut(.98,.55,T.night)),s.uLit.value.lerp(new Tt("#eef2f7").multiplyScalar(A),Vt(T.cloudCover*.55,0,.6)),s.uShadow.value.copy(T.ambientSky).lerp(T.skyZenith,.5).lerp(T.skyHorizon,.1).multiplyScalar(Ut(.52,.5,T.night)),s.uShadow.value.lerp(new Tt("#59667e").multiplyScalar(Ut(.95,.32,T.night)),Vt(T.cloudCover*.6,0,.55)),s.uWarm.value.copy(T.sunsetColor),s.uFog.value.copy(T.fogColor).lerp(T.skyHorizon,.42),s.fogColor.value.copy(T.fogColor),s.fogDensity.value=T.fogDensity,s.uLightDir.value.copy(T.lightDir);const b=w.uniforms;b.uTime.value=E,b.uCoverage.value=T.cloudCover,b.uGolden.value=T.golden,b.uNight.value=T.night,b.uStorm.value=T.storm,b.uShadow.value.copy(s.uShadow.value),b.uLit.value.copy(s.uLit.value),b.uWarm.value.copy(T.sunsetColor),b.fogColor.value.copy(s.uFog.value),b.fogDensity.value=T.fogDensity*.85}return{group:e,meshes:_,sea:r,update:C,applyEnv:R,puffMaterial:w,seaMaterial:o,dispose(){l.dispose(),c.dispose(),a.dispose(),o.dispose()}}}function Kv(i=64,t=0){const e=document.createElement("canvas");e.width=e.height=i;const n=e.getContext("2d"),s=n.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25+t*.3,"rgba(255,255,255,0.85)"),s.addColorStop(.6,"rgba(255,255,255,0.25)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,i,i);const o=new Ei(e);return o.colorSpace=Rn,o}function Jv(i,t,e,n={}){const s=n.smokeSources||[],o=n.dynamicSmoke||null,a={value:42},r={particleMul:1},l=new wn(24301),c=1900,u=new Me,h=new Float32Array(c*3),f=new Float32Array(c),d=new Float32Array(c),m=new Float32Array(c);u.setAttribute("position",new Te(h,3).setUsage(wi)),u.setAttribute("aSize",new Te(f,1).setUsage(wi)),u.setAttribute("aAlpha",new Te(d,1).setUsage(wi)),u.setAttribute("aWarm",new Te(m,1).setUsage(wi)),u.boundingSphere=new ni(new Z(0,5,0),150);const v={uMap:{value:e.raw.smoke},uLit:{value:new Tt(.82,.8,.76)},uShadow:{value:new Tt(.36,.38,.43)},uScale:{value:1e3},uOpacity:{value:1}},g=new Pe({uniforms:v,transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:`
      attribute float aSize; attribute float aAlpha; attribute float aWarm;
      uniform float uScale;
      varying float vAlpha; varying float vWarm;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float d = max(1.0, -mv.z);
        gl_PointSize = clamp(aSize * uScale / d, 1.0, 420.0);
        vAlpha = aAlpha; vWarm = aWarm;
      }`,fragmentShader:`
      uniform sampler2D uMap; uniform vec3 uLit; uniform vec3 uShadow; uniform float uOpacity;
      varying float vAlpha; varying float vWarm;
      void main() {
        float a = texture2D(uMap, gl_PointCoord).a;
        a *= vAlpha * uOpacity;
        if (a < 0.004) discard;
        vec3 col = mix(uShadow, uLit, clamp(vWarm, 0.0, 1.0));
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),p=new Nr(u,g);p.name="smokeMist",p.frustumCulled=!1,p.renderOrder=4,t.add(p);const w=[];for(let $=0;$<c;$++)w.push({active:!1,kind:"smoke",x:0,y:0,z:0,vx:0,vy:0,vz:0,age:0,life:1,s0:.3,s1:1.2,seed:0,base:0,warm:.5,fade:1,boost:1});const _=new Map,y=new wt(Math.cos(E()),Math.sin(E()));function E(){return .794}const C={x:36.37,z:37.01},R={x:C.x+y.x*6.4,y:tn.waterfallBottomY+.8,z:C.z+y.y*6.4,acc:0};function T($,H,G,B,et,z,K,it,st){for(let lt=0;lt<c;lt++){const ct=w[lt];if(ct.active)continue;if(ct.active=!0,ct.kind=$,$==="mist"){const mt=l.range(0,gt),yt=l.range(0,2.6);return ct.x=H+Math.cos(mt)*yt+l.range(-.6,.6),ct.y=G+l.range(-1.6,.9),ct.z=B+Math.sin(mt)*yt+l.range(-.6,.6),ct.vx=y.x*l.range(.2,1.1)+l.range(-.3,.3)+it*.25,ct.vy=l.range(.45,1.5),ct.vz=y.y*l.range(.2,1.1)+l.range(-.3,.3)+st*.25,ct.life=l.range(2.6,5.2),ct.age=0,ct.s0=l.range(2,3.6),ct.s1=l.range(5.5,9.5),ct.warm=.55,ct.fade=.34,ct.seed=l.range(0,gt),ct.base=.24*K,ct.boost=1.4,!0}ct.x=H+l.range(-.18,.18)*et,ct.y=G+l.range(0,.15)*et,ct.z=B+l.range(-.18,.18)*et;const ft=l.range(.7,1.15);return ct.vx=l.range(-.18,.18)+it*.35*ft,ct.vy=l.range(1.05,1.75)*(.8+et*.16)*ft,ct.vz=l.range(-.18,.18)+st*.35*ft,ct.life=l.range(3.4,6.2)*(.8+et*.18),ct.age=0,ct.s0=et*l.range(.62,.95),ct.s1=et*l.range(2.3,3.8),ct.warm=l.range(.42,.78),ct.fade=.5,ct.seed=l.range(0,gt),ct.base=.3+.2*K,ct.boost=.8+.5*K,!0}return!1}function A($,H,G,B,et){const z=$*Math.max(.001,et),K=s;for(let mt=0;mt<K.length;mt++){const yt=K[mt],bt=(yt.rate??1)*(.72+.5*B.length())*r.particleMul,V=(_.get(yt)||0)+bt*z,S=Math.floor(V);_.set(yt,V-S);const Y=yt.x,ot=yt.y,rt=yt.z,ut=yt.w??1;for(let Rt=0;Rt<S;Rt++)T("smoke",Y,ot,rt,ut,bt,1,B.x,B.z)}if(o){const mt=o();for(let yt=0;yt<mt.length;yt++){const bt=mt[yt],V=(_.get(bt)||0)+(bt.rate??2.6)*(bt.intensity??1)*z*1.4,S=Math.floor(V);_.set(bt,V-S);for(let Y=0;Y<S;Y++)T("smoke",bt.x,bt.y,bt.z,bt.w??.55,1,.8,B.x,B.z)}}R.acc+=46*z*r.particleMul*(.7+.4*G.wind);const it=Math.min(6,Math.floor(R.acc));R.acc-=it;for(let mt=0;mt<it;mt++)T("mist",R.x,R.y,R.z,1,1,1+G.wind*.3,B.x,B.z);let st=0;for(let mt=0;mt<c;mt++){const yt=w[mt];if(!yt.active){d[mt]=0,f[mt]=0;continue}if(yt.age+=z,yt.age>=yt.life){yt.active=!1,d[mt]=0,f[mt]=0;continue}const bt=yt.age/yt.life;if(yt.kind==="mist"){const ut=Math.exp(-.45*z);yt.vx=yt.vx*ut+B.x*.22*z,yt.vz=yt.vz*ut+B.z*.22*z,yt.vy=yt.vy*Math.exp(-.5*z)+.12*z}else{const ut=Math.exp(-.78*z),Rt=B.x*(.9+.5*bt)+Math.sin(yt.seed+H*.55+yt.age*.9)*.22,Et=B.z*(.9+.5*bt)+Math.cos(yt.seed*1.3+H*.48+yt.age*.8)*.22;yt.vx+=(Rt-yt.vx)*(1-ut),yt.vz+=(Et-yt.vz)*(1-ut),yt.vy=yt.vy*Math.exp(-.42*z)+.1*z}yt.x+=yt.vx*z,yt.y+=yt.vy*z,yt.z+=yt.vz*z;const V=Ut(yt.s0,yt.s1,Math.pow(bt,.62)),S=re(0,.08,bt),Y=1-re(.45,1,bt),ot=S*Y*yt.base*yt.boost,rt=st++;h[rt*3]=yt.x,h[rt*3+1]=yt.y,h[rt*3+2]=yt.z,f[rt]=V,d[rt]=ot,m[rt]=Vt(yt.warm*(1-bt*.5)+(yt.kind==="mist"?.3:0),0,1)}for(let mt=st;mt<c;mt++)d[mt]=0,f[mt]=0;u.attributes.position.needsUpdate=!0,u.attributes.aSize.needsUpdate=!0,u.attributes.aAlpha.needsUpdate=!0,u.attributes.aWarm.needsUpdate=!0;const lt=v.uLit.value,ct=v.uShadow.value,ft=Vt(G.ambientIntensity*.55,.1,1.2);if(G){Vt((G.lightColor.r+G.lightColor.g+G.lightColor.b)/3,0,1.2),lt.setRGB(Vt(.36*ft*G.skyZenith.r*2+.7*G.sunColor.r*(.25+.55*G.daylight)+.45*G.lightColor.r*.8,.2,1.4),Vt(.36*ft*G.skyZenith.g*2+.7*G.sunColor.g*(.25+.55*G.daylight)+.45*G.lightColor.g*.8,.2,1.4),Vt(.4*ft*G.skyZenith.b*2+.7*G.sunColor.b*(.25+.55*G.daylight)+.5*G.lightColor.b*.8,.2,1.4));const mt=.24+.42*ft;ct.setRGB(mt*(.72+.3*G.skyZenith.r*2),mt*(.76+.3*G.skyZenith.g*2),mt*(.84+.35*G.skyZenith.b*2)),lt.lerp(ct,Vt(G.snow*.35+G.rain*.3,0,.6))}}const b=320,x=new Me;{const $=new Float32Array(b*3),H=new Float32Array(b),G=new Float32Array(b),B=new Float32Array(b);for(let et=0;et<b;et++){const z=l.range(0,gt),K=Math.sqrt(l.range(.02,1))*64;$[et*3]=Math.cos(z)*K,$[et*3+1]=l.range(.5,34),$[et*3+2]=Math.sin(z)*K,H[et]=l.range(0,gt),G[et]=l.range(.3,1),B[et]=l.range(.22,.65)}x.setAttribute("position",new Te($,3)),x.setAttribute("aPhase",new Te(H,1)),x.setAttribute("aSpeed",new Te(G,1)),x.setAttribute("aSize",new Te(B,1))}const M={uTime:{value:0},uColor:{value:new Tt(1,.76,.42)},uOpacity:{value:0},uScale:{value:1e3},uMap:{value:Kv(48)},uWind:{value:new wt(.5,.2)}},P=new Pe({uniforms:M,transparent:!0,depthWrite:!1,blending:Gi,vertexShader:`
      attribute float aPhase; attribute float aSpeed; attribute float aSize;
      uniform float uTime; uniform float uScale; uniform vec2 uWind;
      varying float vTw;
      void main() {
        vec3 p = position;
        float t = uTime;
        p.x += sin(t * 0.22 * aSpeed + aPhase) * 3.2 + uWind.x * sin(t * 0.11 + aPhase) * 4.5;
        p.z += cos(t * 0.19 * aSpeed + aPhase * 1.7) * 3.2 + uWind.y * cos(t * 0.13 + aPhase) * 4.5;
        p.y += sin(t * 0.33 * aSpeed + aPhase * 2.3) * 1.4;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float d = max(1.0, -mv.z);
        gl_PointSize = clamp(aSize * uScale / d * 2.2, 1.0, 26.0);
        vTw = 0.45 + 0.55 * sin(t * (0.8 + aSpeed) + aPhase * 3.0);
      }`,fragmentShader:`
      uniform vec3 uColor; uniform float uOpacity; uniform sampler2D uMap;
      varying float vTw;
      void main() {
        float m = texture2D(uMap, gl_PointCoord).a;
        float a = m * uOpacity * (0.25 + 0.75 * vTw * vTw);
        if (a < 0.003) discard;
        gl_FragColor = vec4(uColor * a * 1.6, a);
      }`}),D=new Nr(x,P);D.name="dustMotes",D.frustumCulled=!1,D.renderOrder=5,t.add(D);const I=2600,L=new Me;{const $=new Float32Array(I*2*3),H=new Float32Array(I*2);for(let G=0;G<I;G++){const B=l.range(-55,55),et=l.range(0,72),z=l.range(-55,55);for(let K=0;K<2;K++)$[(G*2+K)*3]=B,$[(G*2+K)*3+1]=et,$[(G*2+K)*3+2]=z,H[G*2+K]=K}L.setAttribute("position",new Te($,3)),L.setAttribute("aEnd",new Te(H,1)),L.boundingSphere=new ni(new Z,1e6)}const O={uTime:{value:0},uCam:{value:new Z},uWind:{value:new wt},uOpacity:{value:0},uColor:{value:new Tt(.72,.8,.9)},uHeight:{value:72},uRange:{value:55}},F=new Pe({uniforms:O,transparent:!0,depthWrite:!1,vertexShader:`
      attribute float aEnd;
      uniform float uTime; uniform vec3 uCam; uniform vec2 uWind; uniform float uHeight; uniform float uRange;
      varying float vFade;
      void main() {
        float speed = 52.0 + 16.0 * fract(position.x * 0.317 + position.z * 0.271);
        float yRel = mod(position.y - uTime * speed, uHeight);
        vec2 rel = mod(position.xz - uCam.xz + uRange, 2.0 * uRange) - uRange;
        vec3 wp = vec3(uCam.x + rel.x + uWind.x * (uHeight - yRel) * 0.018, uCam.y - 24.0 + yRel, uCam.z + rel.y + uWind.y * (uHeight - yRel) * 0.018);
        wp += vec3(uWind.x * 0.026, 1.0, uWind.y * 0.026) * aEnd * (0.75 + 0.25 * fract(position.x * 1.7));
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
        vFade = 1.0 - smoothstep(34.0, 55.0, length(rel));
      }`,fragmentShader:`
      uniform vec3 uColor; uniform float uOpacity; varying float vFade;
      void main() {
        gl_FragColor = vec4(uColor, uOpacity * vFade * 0.62);
      }`}),q=new tf(L,F);q.name="rain",q.frustumCulled=!1,q.renderOrder=6,q.visible=!1,i.add(q);const J=2400,N=new Me;{const $=new Float32Array(J*3),H=new Float32Array(J),G=new Float32Array(J),B=new Float32Array(J);for(let et=0;et<J;et++)$[et*3]=l.range(-50,50),$[et*3+1]=l.range(0,64),$[et*3+2]=l.range(-50,50),H[et]=l.range(0,gt),G[et]=l.range(.14,.34),B[et]=l.range(.7,1.35);N.setAttribute("position",new Te($,3)),N.setAttribute("aPhase",new Te(H,1)),N.setAttribute("aSize",new Te(G,1)),N.setAttribute("aSpeed",new Te(B,1)),N.boundingSphere=new ni(new Z,1e6)}const X={uTime:{value:0},uCam:{value:new Z},uWind:{value:new wt},uOpacity:{value:0},uScale:{value:1e3},uColor:{value:new Tt(.92,.95,1)},uRange:{value:50},uHeight:{value:64}},tt=new Pe({uniforms:X,transparent:!0,depthWrite:!1,vertexShader:`
      attribute float aPhase; attribute float aSize; attribute float aSpeed;
      uniform float uTime; uniform vec3 uCam; uniform float uScale; uniform vec2 uWind; uniform float uRange; uniform float uHeight;
      varying float vFade;
      void main() {
        float fall = 2.0 + 1.8 * aSpeed;
        float yRel = mod(position.y - uTime * fall * aSpeed, uHeight);
        vec2 rel = mod(position.xz - uCam.xz + uRange, 2.0 * uRange) - uRange;
        float swayX = sin(uTime * 0.7 * aSpeed + aPhase) * 1.6 + uWind.x * (uHeight - yRel) * 0.05;
        float swayZ = cos(uTime * 0.6 * aSpeed + aPhase * 1.4) * 1.6 + uWind.y * (uHeight - yRel) * 0.05;
        vec3 wp = vec3(uCam.x + rel.x + swayX, uCam.y - 24.0 + yRel, uCam.z + rel.y + swayZ);
        vec4 mv = viewMatrix * vec4(wp, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aSize * uScale / max(1.0, -mv.z) * 2.0, 1.0, 28.0);
        vFade = 1.0 - smoothstep(32.0, 50.0, length(rel));
      }`,fragmentShader:`
      uniform vec3 uColor; uniform float uOpacity; varying float vFade;
      void main() {
        vec2 d = gl_PointCoord - 0.5;
        float r = length(d);
        float a = smoothstep(0.5, 0.12, r) * uOpacity * vFade;
        if (a < 0.01) discard;
        gl_FragColor = vec4(uColor, a * 0.85);
      }`}),nt=new Nr(N,tt);nt.name="snow",nt.frustumCulled=!1,nt.renderOrder=6,nt.visible=!1,i.add(nt);function pt($,H,G={}){const{env:B,camera:et,windVec:z=new wt(.5,.2),animSpeed:K=1}=G;if(!B||!et)return;const it=G.height||window.innerHeight||900,st=Math.tan(et.fov*Math.PI/180/2),lt=it*.5/Math.max(.05,st);v.uScale.value=lt*.62,M.uScale.value=lt,X.uScale.value=lt,M.uWind.value.set(z.x,z.y),A($,H,B,z,K),M.uTime.value=H*(.3+.7*K);const ct=Vt(B.night*1.1+B.golden*.45,0,1)*(1-B.rain*.85)*(1-B.snow*.35);M.uOpacity.value=(.28+.72*B.night)*ct*.95,M.uColor.value.setRGB(1-.15*B.night,.72-.12*B.night,.38+.1*B.night),D.visible=M.uOpacity.value>.01,q.visible=B.rain>.015,q.visible&&(O.uTime.value=H*1,O.uCam.value.copy(et.position),O.uWind.value.set(z.x*9,z.y*9),O.uOpacity.value=Vt(B.rain*.95,0,1),O.uColor.value.setRGB(.68+B.night*.05,.77+B.night*.04,.9)),nt.visible=B.snow>.015,nt.visible&&(X.uTime.value=H,X.uCam.value.copy(et.position),X.uWind.value.set(z.x*2.2,z.y*2.2),X.uOpacity.value=Vt(B.snow*.95,0,1),X.uColor.value.setRGB(.9-B.night*.12,.94-B.night*.08,1))}function j($){r.particleMul=$===0?.55:$===1?.85:1}function k(){t.remove(p,D),i.remove(q,nt),u.dispose(),x.dispose(),L.dispose(),N.dispose(),g.dispose(),P.dispose(),F.dispose(),tt.dispose()}return{smokePoints:p,dustPoints:D,rain:q,snow:nt,update:pt,setQuality:j,dispose:k,smoke:w,uniforms:{smokeUniforms:v,dustUniforms:M,rainUniforms:O,snowUniforms:X,fovRef:a}}}const Qv={meridian:{w:7.2,d:5.6,h:11},wayfarer:{w:6.2,d:5,h:9.2},factory:{w:8.8,d:6,h:14.6},workshop:{w:6,d:5.2,h:10},kettle:{w:5.6,d:4.8,h:9},books:{w:5,d:4.6,h:10.6},botanica:{w:6,d:6.6,h:5.4},windward:{w:5.4,d:4.8,h:8.6}};function Ad(i,t,e){const n=document.createElement("canvas");n.width=n.height=256;const s=n.getContext("2d"),o=s.createRadialGradient(128,128,0,128,128,128);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(i,"rgba(255,255,255,0)"),o.addColorStop((i+t)*.5,e),o.addColorStop(t,"rgba(255,255,255,0)"),o.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=o,s.fillRect(0,0,256,256);const a=new Ei(n);return a.colorSpace=Ve,a}function tM(i,t,e,n,s={}){const o=n.M||n,a=o,r=n,l=s.quality??1,c=new jt;c.name="world",i.add(c);const u=Zv(i,t,e,{shadowSize:s.shadowSize??2048});i.add(u.group);const h=jv(i,e);i.add(h.group);const f=new ec(10335982,.5);f.name="underLight",f.position.set(14,-44,30),f.target.position.set(0,-32,0),i.add(f),i.add(f.target);const d=q2(o);c.add(d);const m=J2(o,{reflectionSize:s.reflectionSize??512});c.add(m.group);const v=Q2(o);c.add(v.group);const g=nv(o);c.add(g.group);const p=iv(o);c.add(p.root);const w=Ov(o);w.group.position.y<tn.groundY+2&&(w.group.position.y+=tn.groundY),p.root.add(w.group);const _=Sv(o,{samples:v.samples});c.add(_.group);const y=xv(o,v.samples);c.add(y.group);const E=wv(o);c.add(E.group);const C=_v(o);c.add(C.group);const R=bv(o);c.add(R.group);const T=Uc.map((S,Y)=>{const ot=Math.cos(S.angle)*S.r,rt=Math.sin(S.angle)*S.r,ut=Math.atan2(-ot,-rt)+(Y%2?.22:-.16),Rt=yv(o,ot,rt,ut,Y,1);return c.add(Rt.group),Rt}),A=Rv(o,{samples:v.samples,placed:_.placed});c.add(A.group);const b=Bv(o,{});c.add(b.root);const x={id:"engine",title:"The Great Aether Engine",subtitle:"Underside heart of Aurelia · 7-cylinder radial",description:"Suspended in the hollow keel, the great engine turns the island’s aether into lift. A 44-tooth brass wheel distributes power through seven meshing gears, two belt-driven turbines, counter-rotating lift rotors and a radial bank of seven pistons whose connecting rods follow exact crank–slider motion. Teal aether pulses travel along the conduits that climb into the rock.",focus:{position:[0,-31.2,0],distance:46,height:-10,azimuth:.78},pickId:"engine"},M={id:"turbines",title:"Aether Turbines",subtitle:"Belt-driven compressors · G1 & G4",description:"Two five-blade turbines draw their motion from pulleys on the main train. G4 (18 teeth) drives the port turbine through a crossed belt, while G1 (14 teeth) drives the starboard one with an open belt. Brass fasteners ride the belt loop at true rim speed, and each turbine spins at the ratio of its pulley diameters.",focus:{position:[12.35,-31.2,.6],distance:25,height:-5,azimuth:.5},pickId:"turbines"},P={id:"pistons",title:"Radial Piston Bank",subtitle:"Seven cylinders · 1.5 m stroke radius",description:"Seven cylinders fire around the crankshaft. The crank pin, connecting rods and piston wrists are computed with exact crank–slider kinematics: rho(θ) = r·cos θ + √(L² − r²·sin² θ). The con-rods keep constant length 4.2 m through every revolution, and the flywheel stores energy between power strokes.",focus:{position:[0,-31.6,0],distance:28,height:-6,azimuth:3.62},pickId:"pistons"},D={id:"clockwork",title:"The Tower Movement",subtitle:"Brass, steel & copper gear train",description:"Behind the glass of the tower’s movement alcove, a 20-tooth brass wheel drives a 10-tooth steel pinion, which in turn drives a 14-tooth copper wheel. The train demonstrates the fundamentals of every mechanism in Aurelia: neighbouring gears counter-rotate and their speeds follow their tooth counts.",focus:{position:[4.65,tn.groundY+11.05,.2],distance:7.5,height:1.35,azimuth:1.18},pickId:"clockwork"};p.root.userData.pickId="clocktower",w.group.userData.pickId="clockwork",y.group.userData.pickId="station",E.group.userData.pickId="observatory",C.group.userData.pickId="dock",R.group.userData.pickId="beacon",T.forEach((S,Y)=>{S.group.userData.pickId="windmill"+Y}),b.root.userData.pickId="engine";const I=Yv(o,{gap:g.gap,smoke:_.smoke,flagSpots:_.flagSpots,flagTextures:o.flagTextures,towerRoot:p.root});c.add(I.group);const L=[],O={};function F(S){!S||!S.id||O[S.id]||(S.focus||(S.focus={}),L.push(S),O[S.id]=S)}for(const S of _.selectables)F(S);for(const S of[p,y,E,C,R]){const Y=S.root||S.group;Y&&Y.userData.selectable&&F({...Y.userData.selectable})}O.clocktower&&(O.clocktower.focus={position:[0,21,0],distance:57,height:14,azimuth:.98}),T.forEach((S,Y)=>{S.group.userData.selectable&&F({...S.group.userData.selectable})});for(const S of I.selectables)F(S);F(x),F(M),F(P),F(D);const q=new fs({visible:!1}),J=new jt;J.name="pickProxies",c.add(J);for(const[S,Y]of Object.entries(Qv)){const ot=O[S];if(!ot)continue;const rt=ot.focus.position[0],ut=ot.focus.position[2],Rt=ie(rt,ut),Et=new Jt(new U(Y.w,Y.h,Y.d),q);Et.position.set(rt,Rt+Y.h*.5,ut),Et.rotation.y=(ot.focus.azimuth??0)-.5,Et.userData.pickId=S,Et.updateMatrixWorld(!0),J.add(Et)}const N=[];function X(S){let Y=S;for(;Y;){if(Y.userData){if(Y.userData.selectableRef)return Y.userData.selectableRef;if(Y.userData.pickId)return Y.userData.pickId}Y=Y.parent}return null}c.updateMatrixWorld(!0),c.traverse(S=>{if(!S.isMesh&&!S.isInstancedMesh||S.userData.isProxy)return;const Y=X(S);Y&&O[Y]&&(S.userData._pickId=Y,N.push(S))});for(const S of J.children)S.userData._pickId=S.userData.pickId,N.push(S);const tt=new jt;tt.name="selectionHighlight",tt.visible=!1,i.add(tt);const nt=Ad(0,.92,"rgba(255,214,140,0.85)"),pt=Ad(0,.86,"rgba(255,236,190,0.95)"),j=document.createElement("canvas");j.width=j.height=256;const k=j.getContext("2d");k.clearRect(0,0,256,256);const $=k.createRadialGradient(128,128,70,128,128,124);$.addColorStop(0,"rgba(255,255,255,0)"),$.addColorStop(.55,"rgba(255,255,255,0)"),$.addColorStop(.68,"rgba(255,244,214,0.95)"),$.addColorStop(.8,"rgba(255,210,130,0.55)"),$.addColorStop(1,"rgba(255,200,110,0)"),k.fillStyle=$,k.fillRect(0,0,256,256);const H=new Ei(j);H.colorSpace=Ve;const G=new Lr(new Ba({map:nt,color:16764808,transparent:!0,opacity:.55,depthTest:!1,depthWrite:!1,blending:Gi})),B=new Lr(new Ba({map:H,color:16769712,transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1,blending:Gi})),et=new Lr(new Ba({map:pt,color:16765066,transparent:!0,opacity:.7,depthTest:!1,depthWrite:!1,blending:Gi}));G.renderOrder=40,B.renderOrder=41,et.renderOrder=41,tt.add(G,B,et);const z=new Xs(16765066,0,16,2);tt.add(z),tt.renderOrder=40;let K=null,it=1;function st(S,Y=1){if(!S){K=null,tt.visible=!1;return}K=S.clone(),it=Y,tt.position.copy(S),tt.visible=!0}const lt=[..._.smoke,...y.smoke||[],...E.smoke||[]],ct=Jv(i,c,r,{smokeSources:lt,dynamicSmoke:()=>I.getSmokePoints()}),ft={quality:l,engineSpeed:1,animSpeed:1,exploded:0,wind:new wt(.7,.45)};function mt(S){ft.quality=S;const Y=S===0?1024:S===1?2048:4096,ot=S===0?256:S===1?512:768;u.setShadowSize(Y),m.setReflectionSize(ot),m.setReflectionStride(S===0?3:S===1?2:1),ct.setQuality(S),t.shadowMap.needsUpdate=!0}function yt(S,Y){if(!K)return;tt.position.copy(K);const ot=Y.position.distanceTo(K),rt=Vt(ot*.055,1,5.5)*it,ut=.5+.5*Math.sin(S*2.6);G.scale.setScalar(rt*(2.6+ut*.5)),G.material.opacity=.28+.18*ut,B.scale.setScalar(rt*(2.25+ut*.22)),B.material.rotation=S*.25,B.material.opacity=.85,et.scale.setScalar(rt*(1.25-ut*.18)),et.material.opacity=.5+.25*ut,z.position.set(0,0,0),z.intensity=2.2+1.6*ut,z.distance=12+rt*3}function bt(S,Y,ot={}){const rt=e,ut=ot.engineSpeed??ft.engineSpeed,Rt=ot.animSpeed??ft.animSpeed,Et=ot.exploded??ft.exploded;ft.engineSpeed=ut,ft.animSpeed=Rt,ft.exploded=Et;const Gt=ot.camera,qt=Math.sin(Y*.34)*.16+Math.sin(Y*.19+1.2)*.08,Pt=Math.sin(Y*.23+.5)*.0022;c.position.y=qt,c.rotation.z=Pt,r.update({night:rt.night,wetness:rt.wetness,snow:rt.snowCover,lamp:rt.lamp}),u.update(S,Gt),h.applyEnv(rt),h.update(S,Gt),m.update(Y,rt),i.fog.color.copy(rt.fogColor),i.fog.density=rt.fogDensity,f.intensity=(.1+.72*rt.daylight)*(1-rt.cloudCover*.3)*(1-rt.rain*.3)+.14*rt.lamp,f.color.copy(rt.ambientSky).lerp(new Tt(10335982),.5),p.update(rt.time);const kt=Y*(.22+.3*ut)*Rt;w.update(kt),E.update(Y*Rt,rt.time,rt.sunDir),R.beamPivot.rotation.y=Y*.42+.6,R.update(Y,rt),T.forEach((Ht,Nt)=>{Ht.sails.rotation.z=-Y*Ht.speed*(.45+rt.wind*.95)*Rt*(Nt%2?.92:1.05),Ht.group.rotation.z=Math.sin(Y*.7+Nt*1.3)*.004}),A.update(Y,rt.wind,Rt),b.setSpeed(ut),b.setExploded(Et),b.update(S*Math.min(1,.5+.5*Rt),Y,{engineSpeed:ut,exploded:Et,env:rt}),I.update(S*Rt,Y*Rt,{animSpeed:Rt,wind:rt.wind});const ee=ft.wind.set(rt.wind*1.4+.5,rt.wind*.9+.25);ct.update(S,Y,{env:rt,camera:Gt,windVec:ee,animSpeed:Rt,height:ot.height}),K&&yt(Y,Gt)}h.applyEnv(e),r.update({night:e.night,wetness:e.wetness,snow:e.snowCover,lamp:e.lamp}),st(null);const V={};{let S=0,Y=0,ot=0;c.traverse(rt=>{if(!(rt.isMesh||rt.isInstancedMesh||rt.isLine||rt.isPoints))return;Y++,rt.isInstancedMesh&&ot++;const ut=rt.geometry;if(ut){const Rt=ut.index?ut.index.count/3:ut.attributes.position?ut.attributes.position.count/3:0;S+=Rt*(rt.isInstancedMesh?rt.count:1)}}),V.worldTriangles=Math.round(S),V.worldMeshes=Y,V.worldInstanced=ot,V.smokeSources=lt.length,V.pickMeshes=N.length,V.collisionTris=0}return{root:c,sky:u,clouds:h,terrain:d,water:m,paths:v,rail:g,tower:p,alcove:w,town:_,station:y,observatory:E,dock:C,beacon:R,windmills:T,nature:A,engine:b,transport:I,particles:ct,env:e,mats:a,matsLib:r,underLight:f,selectables:L,selectablesById:O,pickMeshes:N,proxyGroup:J,highlight:{group:tt,setHighlight:st},state:ft,stats:V,update:bt,applyQuality:mt,getSmokeSources:()=>lt}}const Ha={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ro{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const eM=new Ic(-1,1,1,-1,0,1);class nM extends Me{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}}const iM=new nM;class Fc{constructor(t){this._mesh=new Jt(iM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,eM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class lc extends ro{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Pe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Xi.clone(t.uniforms),this.material=new Pe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Fc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ed extends ro{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let a,r;this.inverse?(a=0,r=1):(a=1,r=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),o.buffers.stencil.setClear(r),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class sM extends ro{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class oM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new wt);this._width=n.width,this._height=n.height,e=new Pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new lc(Ha),this.copyPass.material.blending=yi,this.clock=new Hf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Ed!==void 0&&(a instanceof Ed?n=!0:a instanceof sM&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class aM extends ro{constructor(t,e,n=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Tt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let o,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const rM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Tt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class no extends ro{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new wt(t.x,t.y):new wt(256,256),this.clearColor=new Tt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Pn(o,a,{type:Yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new Pn(o,a,{type:Yn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Pn(o,a,{type:Yn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),a=Math.round(a/2)}const r=rM;this.highPassUniforms=Xi.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pe({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new wt(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xi.clone(Ha.uniforms),this.blendMaterial=new Pe({uniforms:this.copyUniforms,vertexShader:Ha.vertexShader,fragmentShader:Ha.fragmentShader,blending:Gi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Tt,this._oldClearAlpha=1,this._basic=new fs,this._fsQuad=new Fc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new wt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=no.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=no.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),r=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Pe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new wt(.5,.5)},direction:{value:new wt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new Pe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}no.BlurDirectionX=new wt(1,0);no.BlurDirectionY=new wt(0,1);const Pa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class lM extends ro{constructor(){super(),this.uniforms=Xi.clone(Pa.uniforms),this.material=new Uf({name:Pa.name,uniforms:this.uniforms,vertexShader:Pa.vertexShader,fragmentShader:Pa.fragmentShader}),this._fsQuad=new Fc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ve.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ld?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ud?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===kd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zd?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Nd&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Iu=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,cM={name:"AureliaAtmosphere",uniforms:{tDiffuse:{value:null},tDepth:{value:null},uResolution:{value:new wt(1,1)},uNear:{value:.5},uFar:{value:2e3},uFocus:{value:100},uDofStrength:{value:0},uMaxBlur:{value:4},uAO:{value:0},uSunUV:{value:new wt(-10,-10)},uShaftColor:{value:new Tt(1,.75,.45)},uShaftIntensity:{value:0},uShaftVisible:{value:0},uTime:{value:0}},vertexShader:Iu,fragmentShader:`
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform sampler2D tDepth;
    uniform vec2 uResolution;
    uniform float uNear, uFar, uFocus, uDofStrength, uMaxBlur, uAO;
    uniform vec2 uSunUV;
    uniform vec3 uShaftColor;
    uniform float uShaftIntensity, uShaftVisible, uTime;
    varying vec2 vUv;
    #include <packing>

    float linDepth(vec2 uv) {
      float d = texture2D(tDepth, uv).x;
      return -perspectiveDepthToViewZ(d, uNear, uFar);
    }

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      vec3 color = base.rgb;
      vec2 px = 1.0 / uResolution;
      float centerD = linDepth(vUv);
      bool isSky = centerD > uFar * 0.82;

      // ---- Depth of field (subtle): circle of confusion from linear depth.
      if (uDofStrength > 0.001) {
        float coc = clamp(abs(centerD - uFocus) / max(uFocus, 1.0), 0.0, 1.0);
        coc = smoothstep(0.12, 0.95, coc) * smoothstep(0.8, 3.5, centerD);
        float radius = coc * uMaxBlur;
        if (radius > 0.35) {
          vec3 acc = base.rgb;
          float wsum = 1.0;
          const int TAPS = 14;
          for (int i = 0; i < TAPS; i++) {
            float fi = float(i);
            float ang = fi * 2.39996323 + 0.35;
            float rr = sqrt((fi + 0.5) / float(TAPS)) * radius;
            vec2 o = vec2(cos(ang), sin(ang)) * rr * px;
            vec2 suv = vUv + o;
            float sd = linDepth(suv);
            // depth-aware weight: don't let sharp foreground/background bleed too much
            float sw = 1.0 / (1.0 + abs(sd - centerD) * 0.35);
            acc += texture2D(tDiffuse, suv).rgb * sw;
            wsum += sw;
          }
          color = acc / wsum;
        }
      }

      // ---- Subtle screen-space contact occlusion from depth discontinuities.
      if (uAO > 0.001 && !isSky) {
        float occ = 0.0;
        const int AO_TAPS = 10;
        for (int i = 0; i < AO_TAPS; i++) {
          float fi = float(i);
          float ang = fi * 2.39996323 + 1.1;
          float rr = (2.0 + floor(fi / 5.0) * 3.5) * (uResolution.y / 900.0);
          vec2 suv = vUv + vec2(cos(ang), sin(ang)) * rr * px;
          float sd = linDepth(suv);
          float diff = (centerD - sd) / max(centerD, 1.0);
          occ += smoothstep(0.02, 0.25, diff) * (1.0 - smoothstep(0.4, 2.0, diff));
        }
        occ /= float(AO_TAPS);
        float fade = 1.0 - smoothstep(uFar * 0.45, uFar * 0.8, centerD);
        color *= 1.0 - occ * uAO * fade;
      }

      // ---- Volumetric-looking sun shafts (screen-space radial march from the sun).
      if (uShaftVisible > 0.5 && uShaftIntensity > 0.001) {
        vec2 delta = (uSunUV - vUv);
        const int STEPS = 20;
        vec2 stepv = delta / float(STEPS) * 0.82;
        vec2 suv = vUv;
        float acc = 0.0;
        float jitter = fract(sin(dot(vUv * uResolution, vec2(12.9898, 78.233))) * 43758.5453);
        suv += stepv * jitter;
        float w = 1.0;
        float wsum = 0.0;
        for (int i = 0; i < STEPS; i++) {
          suv += stepv;
          float sd = texture2D(tDepth, suv).x;
          float sky = step(0.9996, sd);
          vec3 sc = texture2D(tDiffuse, suv).rgb;
          float lum = dot(sc, vec3(0.299, 0.587, 0.114));
          acc += sky * (0.12 + min(lum, 3.0) * 0.34) * w;
          wsum += w;
          w *= 0.94;
        }
        acc /= wsum;
        float edgeFade = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x) * smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
        float skyHere = step(0.9996, texture2D(tDepth, vUv).x + 0.0) ;
        color += uShaftColor * acc * uShaftIntensity * (0.22 + 0.78 * skyHere) * edgeFade * 0.75;
      }

      gl_FragColor = vec4(color, base.a);
    }`},dM={name:"AureliaGrade",uniforms:{tDiffuse:{value:null},uTime:{value:0},uVignette:{value:.34},uGrain:{value:.018},uSaturation:{value:1.14},uContrast:{value:1.11},uNight:{value:0},uWarmth:{value:0}},vertexShader:Iu,fragmentShader:`
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float uTime, uVignette, uGrain, uSaturation, uContrast, uNight, uWarmth;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    void main() {
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      // gentle split-toning: cool shadows, warm highlights
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      vec3 shadowTint = mix(vec3(0.96, 1.0, 1.05), vec3(0.90, 0.97, 1.12), uNight);
      vec3 highTint = vec3(1.045, 1.0, 0.945);
      c *= mix(shadowTint, highTint, smoothstep(0.05, 0.75, l));
      c += vec3(0.010, 0.006, 0.0) * uWarmth * smoothstep(0.2, 1.2, l);
      // saturation / contrast in linear HDR
      l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, uSaturation);
      c = max(c, 0.0);
      c = pow(c * 0.94 + 0.0001, vec3(uContrast)) * 1.02;
      // vignette (kept away from the centre)
      vec2 q = vUv - 0.5;
      float vig = 1.0 - uVignette * smoothstep(0.28, 0.82, dot(q, q) * 1.65);
      c *= vig;
      // fine film grain, animated
      float g = hash(vUv * vec2(1920.0, 1080.0) + fract(uTime) * 71.3) - 0.5;
      c += g * uGrain * (0.35 + l);
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`};function uM(i,t,e){const n=i.getSize(new wt),s=i.getPixelRatio(),o=Math.max(2,Math.floor(n.x*s)),a=Math.max(2,Math.floor(n.y*s)),r=new Pn(o,a,{type:Yn,minFilter:bn,magFilter:bn,depthBuffer:!0});r.texture.name="AureliaPostHDR";const l=new Ec(o,a,Wi);l.minFilter=Mn,l.magFilter=Mn,r.depthTexture=l;const c=new oM(i,r);c.setPixelRatio(s),c.setSize(n.x,n.y);const u=c.renderTarget2;u.depthTexture&&u.depthTexture!==l&&u.depthTexture.dispose?.(),u.depthTexture=l,c.renderTarget1.depthTexture===l&&(c.renderTarget1.depthTexture=null,c.renderTarget1.depthBuffer=!0);const h=new aM(t,e);c.addPass(h);const f=new no(new wt(o,a),.3,.62,.86);f.threshold=1.02,f.strength=.1,f.radius=.58,c.addPass(f);const d=new lc(cM);d.uniforms.tDepth.value=l,d.material.depthTest=!1,d.material.depthWrite=!1,c.addPass(d);const m=new lc(dM);m.material.depthTest=!1,m.material.depthWrite=!1,c.addPass(m);const v=new lM;v.needsSwap=!1,c.addPass(v);const g={quality:1,bypass:!1,dof:0,dofTarget:0,shaft:0,ao:0,focus:100,sunScreen:new wt(-10,-10),sunVisible:0},p=new Z,w=new wt;function _(T){g.quality=T,T===0?(g.dofTarget=0,g.shaft=0,g.ao=0,f.strength=.05,g.bypass=!1):T===1?(g.dofTarget=0,g.shaft=.55,g.ao=.35,f.strength=.1,g.bypass=!1):(g.dofTarget=1,g.shaft=1,g.ao=.55,f.strength=.14,g.bypass=!1)}function y(T,A){const b=i.getPixelRatio();i.getSize(w),c.setPixelRatio(b),c.setSize(T,A);const x=Math.max(2,Math.floor(T*b)),M=Math.max(2,Math.floor(A*b));d.uniforms.uResolution.value.set(x,M)}function E(T,A,b,x,M){g.focus=ze(g.focus,x?M.position.distanceTo(x.target):60,4,T),g.dof=ze(g.dof,g.dofTarget,3,T),d.uniforms.uTime.value=A,d.uniforms.uFocus.value=g.focus,d.uniforms.uDofStrength.value=g.dof,d.uniforms.uMaxBlur.value=3.6+1.5*(g.quality>1?1:0),d.uniforms.uNear.value=M.near,d.uniforms.uFar.value=M.far,d.uniforms.uAO.value=g.ao,d.uniforms.uResolution.value.set(i.domElement.width,i.domElement.height);const P=b.sunDir,D=P.y;let I=D>.015?Vt((D-.015)*6,0,1)*(1-b.cloudCover*.92):0;if(I>.001){p.copy(P).multiplyScalar(600).add(M.position).project(M);const F=p.x*.5+.5,q=p.y*.5+.5;d.uniforms.uSunUV.value.set(F,q);const J=Math.max(Math.abs(F-.5),Math.abs(q-.5)),N=Vt((1.2-J)/.75,0,1);I*=p.z<1?N:0}else d.uniforms.uSunUV.value.set(-10,-10);g.sunVisible=I,d.uniforms.uShaftVisible.value=I>.02&&g.shaft>.001?1:0,d.uniforms.uShaftIntensity.value=g.shaft*I*.55;const L=b.sunVisual||b.sunColor;d.uniforms.uShaftColor.value.setRGB(L.r,L.g*.86,L.b*.62);const O=g.quality===0?.05:g.quality===1?.1:.14;f.strength=ze(f.strength,O*(1+b.night*.65)*(1-b.cloudCover*.18),2.5,T),f.threshold=1.02-b.night*.1,m.uniforms.uTime.value=A,m.uniforms.uNight.value=b.night,m.uniforms.uWarmth.value=b.golden,m.uniforms.uVignette.value=.32+b.night*.08}function C(T){g.bypass?(i.setRenderTarget(null),i.render(t,e)):c.render(T)}function R(){c.dispose?.(),r.dispose(),l.dispose(),f.dispose?.()}return _(1),y(n.x,n.y),{composer:c,renderPass:h,bloom:f,atmosphere:d,grade:m,output:v,state:g,setQuality:_,setSize:y,update:E,render:C,dispose:R,depthTexture:l,setBypass(T){g.bypass=T}}}const Qe=(i,t,e)=>new Z(i,t,e),Jn={hero:{label:"Hero",target:[-2.8,6.2,2.2],radius:114,theta:.68,phi:1.3,fov:40},tower:{label:"Horologium",target:[0,17.5,0],radius:51,theta:.98,phi:1.33,fov:40},plaza:{label:"Plaza",target:[0,9.5,0],radius:16.5,theta:3.85,phi:1.37,fov:56},lake:{label:"Lake & Falls",target:[9.5,2.5,19.5],radius:30,theta:1.06,phi:1.13,fov:48},harbor:{label:"Sky Harbor",target:[-6.5,8.8,-42],radius:33,theta:4.78,phi:1.199,fov:46},underside:{label:"The Great Engine",target:[0,-31.2,0],radius:46,theta:.78,phi:1.78,fov:50},aerial:{label:"Aerial",target:[0,8,0],radius:132,theta:.95,phi:.78,fov:42}},Xn=[{id:"ascend",title:"Above the Clouds",subtitle:"Dawn breaks over the cloud sea",dur:9.5,time:[null,6.25],fov:[48,42],pos:[[86,-35,82],[70,-20,68],[56,-5,58],[46,8,50]],target:[[8,-14,8],[2,-4,4],[0,7,0],[0,15,0]]},{id:"tower",title:"The Aurelia Horologium",subtitle:"First light on the great clock tower",dur:9.5,time:[6.4,8.1],fov:[42,40],pos:[[50,18,41],[38,25,45],[18,30,50],[-10,30,48],[-31,26,37]],target:[[0,21,0],[0,22.5,0],[0,23.2,0],[0,23.4,0],[0,23.2,0]]},{id:"plaza",title:"Morning in the Plaza",subtitle:"The city wakes beneath its clock",dur:10,time:[8.4,11],fov:[60,56],pos:[[-12.2,8.2,6.4],[-9.8,8.8,-9.8],[4.5,9.1,-12.4],[10.4,8.8,-8.8],[12.8,8.4,3.8]],target:[[-2.8,7.6,2.4],[-3.6,8.4,3],[-4.2,8.8,3],[-3.6,8.4,3],[-2.6,7.8,2.4]]},{id:"airship",title:"The Skyliner",subtitle:"Following the morning airship across the sky lanes",dur:10.5,time:[11.6,14.7],fov:[46,50],followAirship:0,pos:[[0,0,0],[0,0,0]],target:[[0,0,0]]},{id:"engine",title:"The Great Engine",subtitle:"Inside the mechanical heart of Aurelia",dur:11.5,time:[15.3,17],fov:[46,52],pos:[[38,-9,29],[32,-23,30],[23,-34,27],[4,-39,35],[-20,-37,30]],target:[[0,-18,0],[0,-26,0],[0,-31,0],[0,-31.5,0],[0,-29,0]]},{id:"waterfall",title:"Where the River Meets the Sky",subtitle:"Sunset at the great falls",dur:9.5,time:[17.3,18.7],fov:[46,48],pos:[[30,16,44],[44,13,50],[50,10,42],[52,7,50],[38,6.5,55]],target:[[35,4,35.5],[36,-1,36.5],[36.5,-4.5,37.5],[37,-7,38.5],[36.5,-5,37.2]]},{id:"bluehour",title:"Blue Hour",subtitle:"Lanterns kindle across the island",dur:9,time:[18.9,19.8],fov:[46,44],pos:[[36,13,35],[28,17,42],[14,19,46],[-2,21,46]],target:[[0,16,0],[0,18,0],[0,19,0],[0,17.5,0]]},{id:"night",title:"A City Alight",subtitle:"Aurelia glows above the endless clouds",dur:11,time:[20,21.4],fov:[42,40],pos:[[4,22,50],[-12,28,64],[-28,34,84],[-46,42,108]],target:[[0,17,0],[0,16,0],[0,15,0],[0,14,0]]}];function Da(i,t){if(!i||i.length===0)return 0;if(i.length===1)return i[0];const e=Vt(t,0,1)*(i.length-1),n=Math.min(i.length-2,Math.floor(e)),s=e-n;return Ut(i[n],i[n+1],s*s*(3-2*s))}class hM{constructor(t,e,n={}){this.camera=t,this.dom=e,this.opts=n,this.hooks=n.hooks||{};const s=Jn.hero;this.target=Qe(...s.target),this.radius=s.radius,this.theta=s.theta,this.phi=s.phi,this.fov=t.fov??s.fov,this.desired={target:this.target.clone(),radius:s.radius,theta:s.theta,phi:s.phi,fov:s.fov},this.mode="free",this.tween=null,this.prevView=null,this.followFn=null,this.followOffset=new Z,this.focusId=null,this.tour={active:!1,index:0,t:0,blend:0,prevPos:Qe(0,0,0),prevTarget:Qe(0,0,0),prevQuat:new Xe,prevFov:42,active_:!1},this.tourState={active:!1,index:0,title:"",subtitle:"",progress:0,duration:1,count:Xn.length},this.interacting=!1,this.enabled=!0,this.userTouched=!1,this._pointers=new Map,this._pinch=null,this._tmp={pos:Qe(0,0,0),tgt:Qe(0,0,0),off:Qe(0,0,0)},this._lookCam=new De,this._q1=new Xe,this._q2=new Xe,this._bind(),this._applyCamera()}_bind(){const t=this.dom;t.style.touchAction="none",this._onDown=e=>{if(this.enabled&&(t.setPointerCapture?.(e.pointerId),this._pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,button:e.button,shift:e.shiftKey}),this.userTouched=!0,this._interruptForUser(),this.opts.onUserInteract?.(),this._pointers.size===2)){const[n,s]=[...this._pointers.values()];this._pinch={dist:Math.hypot(n.x-s.x,n.y-s.y)||1,cx:(n.x+s.x)/2,cy:(n.y+s.y)/2}}},this._onMove=e=>{const n=this._pointers.get(e.pointerId);if(!n)return;const s=e.clientX-n.x,o=e.clientY-n.y;if(n.x=e.clientX,n.y=e.clientY,this._pointers.size===2&&this._pinch){const[r,l]=[...this._pointers.values()],c=Math.hypot(r.x-l.x,r.y-l.y)||1,u=(r.x+l.x)/2,h=(r.y+l.y)/2;this.desired.radius=Vt(this.desired.radius*(this._pinch.dist/c),5,240),this._panBy(u-this._pinch.cx,h-this._pinch.cy),this._pinch.dist=c,this._pinch.cx=u,this._pinch.cy=h;return}n.button===2||n.button===1||n.shift?this._panBy(s,o):(this.desired.theta-=s*.0052,this.desired.phi=Vt(this.desired.phi-o*.0042,.1,3.03))},this._onUp=e=>{this._pointers.delete(e.pointerId);try{t.releasePointerCapture?.(e.pointerId)}catch{}this._pointers.size<2&&(this._pinch=null)},this._onWheel=e=>{if(!this.enabled)return;e.preventDefault(),this.userTouched=!0,this._interruptForUser(),this.opts.onUserInteract?.();const n=e.deltaMode===1?.05:.0011;this.desired.radius=Vt(this.desired.radius*Math.exp(e.deltaY*n),5,240)},this._onCtx=e=>e.preventDefault(),t.addEventListener("pointerdown",this._onDown),t.addEventListener("pointermove",this._onMove),t.addEventListener("pointerup",this._onUp),t.addEventListener("pointercancel",this._onUp),t.addEventListener("wheel",this._onWheel,{passive:!1}),t.addEventListener("contextmenu",this._onCtx)}dispose(){const t=this.dom;t.removeEventListener("pointerdown",this._onDown),t.removeEventListener("pointermove",this._onMove),t.removeEventListener("pointerup",this._onUp),t.removeEventListener("pointercancel",this._onUp),t.removeEventListener("wheel",this._onWheel),t.removeEventListener("contextmenu",this._onCtx)}_panBy(t,e){if(Math.abs(t)+Math.abs(e)<1e-4)return;const n=this.dom.clientHeight||900,s=2*Math.tan(this.fov*Math.PI/360)*this.radius/n,o=this.camera,a=Qe(1,0,0).applyQuaternion(o.quaternion),r=Qe(0,1,0).applyQuaternion(o.quaternion),l=a.multiplyScalar(-t*s).add(r.multiplyScalar(e*s));this.followFn?this.followOffset.add(l):this.desired.target.add(l),this._clampTarget(this.desired.target),this.followFn&&this._clampTarget(this.followOffset)}_clampTarget(t){t.y=Vt(t.y,-58,62);const e=Math.hypot(t.x,t.z);e>95&&(t.x*=95/e,t.z*=95/e)}_interruptForUser(){this.mode==="tour"?this.completeTour(!1):this.mode==="tween"&&this.cancelTweenForUser()}cancelTweenForUser(){this.syncFromActual(),this.followFn=null,this.focusId=null,this.tween=null,this.mode="free",this.prevView=null}syncFromActual(){this.desired.target.copy(this.target),this.desired.radius=this.radius,this.desired.theta=this.theta,this.desired.phi=this.phi,this.desired.fov=this.fov,this.followOffset.set(0,0,0)}getFocusPos(t){return t?t.follow?t.follow().clone():t.position?Array.isArray(t.position)?Qe(t.position[0],t.position[1],t.position[2]):t.position.clone():this.target.clone():this.target.clone()}startTween(t,e=2,n=!1){this.mode==="tour"&&this.completeTour(!1),this.tween={t:0,dur:Math.max(.2,e),fromTarget:this.target.clone(),toTarget:t.target.clone(),fromRadius:this.radius,toRadius:Vt(t.radius,5,240),fromTheta:this.theta,toTheta:this.theta+qs(t.theta-this.theta),fromPhi:this.phi,toPhi:Vt(t.phi,.1,3.03),fromFov:this.fov,toFov:t.fov??45,keepFollow:n},this.mode="tween",this.syncFromActual(),this.desired.theta=this.tween.toTheta}setPreset(t,e=2.2){const n=Jn[t]||Jn.hero;return this.followFn=null,this.focusId=null,this.prevView=null,this.startTween({target:Qe(...n.target),radius:n.radius,theta:n.theta,phi:n.phi,fov:n.fov},e),this.opts.onFocusChange?.(null),n.label}focusOn(t,e={}){if(!t)return;this.prevView={target:this.target.clone(),radius:this.radius,theta:this.theta,phi:this.phi,fov:this.fov};const n=this.getFocusPos(t);this.focusId=e.id||null;const s=t.distance??28,o=t.azimuth??this.theta+.45,a=t.height!==void 0?Math.acos(Vt(t.height/s,-.95,.95)):this.phi;this.followFn=t.follow||null,this.followOffset.set(0,0,0),this.startTween({target:n,radius:s,theta:o,phi:a,fov:t.fov??45},2,!0),this.syncFromActual(),this.desired.theta=this.tween.toTheta}back(){if(!this.prevView)return!1;const t=this.prevView;return this.prevView=null,this.followFn=null,this.focusId=null,this.startTween({target:t.target,radius:t.radius,theta:t.theta,phi:t.phi,fov:t.fov},1.8,!1),this.opts.onFocusChange?.(null),!0}reset(){this.mode==="tour"&&this.completeTour(!1),this.followFn=null,this.focusId=null,this.prevView=null,this.tween=null,this.mode="free";const t=Jn.hero;this.desired={target:Qe(...t.target),radius:t.radius,theta:t.theta,phi:t.phi,fov:t.fov},this.desired.theta=this.theta+qs(t.theta-this.theta),this.startTween({target:Qe(...t.target),radius:t.radius,theta:t.theta,phi:t.phi,fov:t.fov},1.8,!1),this.opts.onFocusChange?.(null),this.opts.onReset?.()}startTour(){this.tour.active||(this.prevView=null,this.followFn=null,this.focusId=null,this.tween=null,this.opts.onFocusChange?.(null),this.tour.active=!0,this.tour.index=-1,this.tour.startTime=this.hooks.getTime?this.hooks.getTime():17.4,this.tour.prevPos.copy(this.camera.position),this.tour.prevQuat.copy(this.camera.quaternion),this.tour.prevFov=this.fov,this.tour.prevTarget.copy(this.target),this.tourState.active=!0,this.mode="tour",this._nextShot())}_nextShot(){if(this.tour.index++,this.tour.index>=Xn.length){this.completeTour(!0);return}const t=Xn[this.tour.index];t._posCurve=t._posCurve||new Ti(t.pos.map(e=>Qe(...e)),!1,"centripetal"),t._tgtCurve=t._tgtCurve||new Ti(t.target.map(e=>Qe(...e)),!1,"centripetal"),this.tour.t=0,this.tour.blend=0,this.tour.prevPos.copy(this.camera.position),this.tour.prevQuat.copy(this.camera.quaternion),this.tour.prevTarget.copy(this.target),this.tour.prevFov=this.fov,this.tour.shot=t,this.tourState.index=this.tour.index,this.tourState.title=t.title,this.tourState.subtitle=t.subtitle,this.tourState.duration=t.dur,this.tourState.progress=0,this.hooks.onTourShot?.(this.tour.index,t),this.opts.onTourStateChange?.()}completeTour(t){if(!this.tour.active){this.mode="free";return}this.tour.active=!1,this.tourState.active=!1,this.mode="free",this.tween=null;const e=this.lastTourTarget||this.target;this.target.copy(e);const n=this._tmp.off.copy(this.camera.position).sub(e),s=Math.max(3,n.length());this.radius=s,this.theta=Math.atan2(n.x,n.z),this.phi=Math.acos(Vt(n.y/s,-1,1)),this.fov=this.camera.fov,this.syncFromActual(),this.opts.onTourEnd?.(t),this.opts.onTourStateChange?.()}stopTour(){this.completeTour(!1)}toggleTour(){this.tour.active?this.stopTour():this.startTour()}_updateTour(t){const e=this.tour,n=e.shot;if(e.t+=t,e.t>=n.dur){this._nextShot();return}const s=Vt(e.t/n.dur,0,1),o=s*s*(3-2*s);fM(this,n,s);const a=this._tmp.pos,r=this._tmp.tgt;if(n.followAirship!==void 0&&this.hooks.getAirship){const f=this.hooks.getAirship(n.followAirship),d=Qe(0,0,1).applyQuaternion(f.quaternion),m=Qe(1,0,0).applyQuaternion(f.quaternion),v=Qe(0,1,0).applyQuaternion(f.quaternion),g=Da([20,15,10],o),p=Da([7.5,6.5,5],o),w=Da([23,19,13],o);a.copy(f.position).addScaledVector(m,g).addScaledVector(v,p).addScaledVector(d,w),r.copy(f.position).addScaledVector(v,.6).addScaledVector(d,Ut(-1.2,.8,o))}else n._posCurve.getPoint(o,a),n._tgtCurve.getPoint(o,r);const l=Da(n.fov,o);if(n.time){let f=n.time[0],d=n.time[1];f===null&&(f=e.startTime??5.4),this.hooks.setTime?.(Ut(f,d,o))}const c=1.7;if(e.blend<1){e.blend=Math.min(1,e.blend+t/c);const f=Go(0,1,e.blend);a.lerpVectors(e.prevPos,a,f),r.lerpVectors(e.prevTarget,r,f),this.camera.fov=Ut(e.prevFov,l,f),this.camera.position.copy(a),this._lookCam.position.copy(a),this._lookCam.up.set(0,1,0),this._lookCam.lookAt(r),this.camera.quaternion.copy(e.prevQuat).slerp(this._lookCam.quaternion,f),this.camera.updateProjectionMatrix()}else this.camera.position.copy(a),this.camera.fov=l,this.camera.up.set(0,1,0),this.camera.lookAt(r),this.camera.updateProjectionMatrix();this.target.copy(r),this.lastTourTarget=this.target;const u=this._tmp.off.copy(a).sub(r),h=Math.max(3,u.length());this.radius=h,this.theta=Math.atan2(u.x,u.z),this.phi=Math.acos(Vt(u.y/h,-1,1)),this.fov=this.camera.fov}update(t,e){if(t=Math.min(t,.05),this.mode==="tour"){this._updateTour(t);return}if(this.mode==="tween"){const s=this.tween;s.t=Math.min(1,s.t+t/s.dur);const o=Go(0,1,s.t);let a=null;s.keepFollow&&this.followFn&&(a=this.followFn(),s.toTarget.copy(a)),this.target.lerpVectors(s.fromTarget,s.toTarget,o),this.radius=Ut(s.fromRadius,s.toRadius,o),this.theta=Ut(s.fromTheta,s.toTheta,o),this.phi=Ut(s.fromPhi,s.toPhi,o),this.fov=Ut(s.fromFov,s.toFov,o),this.desired.target.copy(this.target),this.desired.radius=this.radius,this.desired.theta=this.theta,this.desired.phi=this.phi,this.desired.fov=this.fov,s.t>=1?(this.tween=null,this.mode="free",this.theta=qs(this.theta),this.desired.theta=this.theta,s.keepFollow&&this.followFn&&this.followOffset.copy(this.target).sub(this.followFn()),this._applyCamera(),this.opts.onTweenEnd?.(this.focusId)):this._applyCamera();return}if(this.followFn){const s=this.followFn();this.desired.target.copy(s).add(this.followOffset),this._clampTarget(this.desired.target)}const n=9;if(this.target.x=ze(this.target.x,this.desired.target.x,n,t),this.target.y=ze(this.target.y,this.desired.target.y,n,t),this.target.z=ze(this.target.z,this.desired.target.z,n,t),this.radius=ze(this.radius,this.desired.radius,8,t),this.theta=ze(this.theta,this.desired.theta,9,t),this.phi=ze(this.phi,this.desired.phi,9,t),this.fov=ze(this.fov,this.desired.fov,6,t),Math.abs(this.theta)>gt*4){const s=Math.round(this.theta/gt)*gt;this.theta-=s,this.desired.theta-=s}this._applyCamera()}_applyCamera(){const t=this.camera,e=Math.sin(this.phi),n=Math.cos(this.phi);t.position.set(this.target.x+this.radius*e*Math.sin(this.theta),this.target.y+this.radius*n,this.target.z+this.radius*e*Math.cos(this.theta)),t.up.set(0,1,0),t.lookAt(this.target),Math.abs(t.fov-this.fov)>.01&&(t.fov=this.fov,t.updateProjectionMatrix())}setViewImmediate(t){const e=Jn[t]||Jn.hero;this.followFn=null,this.prevView=null,this.focusId=null,this.mode="free",this.tween=null,this.tour.active=!1,this.tourState.active=!1,this.target.set(...e.target),this.radius=e.radius,this.theta=e.theta,this.phi=e.phi,this.fov=e.fov,this.syncFromActual(),this._applyCamera()}setSphericalImmediate({target:t,radius:e,theta:n,phi:s,fov:o}){this.followFn=null,this.prevView=null,this.focusId=null,this.mode="free",this.tween=null,this.tour.active=!1,this.tourState.active=!1,t&&this.target.set(t[0],t[1],t[2]),e!==void 0&&(this.radius=e),n!==void 0&&(this.theta=n),s!==void 0&&(this.phi=s),o!==void 0&&(this.fov=o),this.syncFromActual(),this._applyCamera()}}function fM(i,t,e){i.tourState.progress=e,i.tourState.index=i.tour.index,i.tourState.title=t.title,i.tourState.subtitle=t.subtitle,i.tourState.duration=t.dur}function Cd(i,t=4,e=!1){const n=Math.floor(i.sampleRate*t),s=i.createBuffer(1,n,i.sampleRate),o=s.getChannelData(0);let a=0,r=0,l=0,c=0,u=0,h=0,f=0;for(let m=0;m<n;m++){const v=Math.random()*2-1;if(!e){o[m]=v;continue}a=.99886*a+v*.0555179,r=.99332*r+v*.0750759,l=.969*l+v*.153852,c=.8665*c+v*.3104856,u=.55*u+v*.5329522,h=-.7616*h-v*.016898,o[m]=(a+r+l+c+u+h+f+v*.5362)*.11,f=v*.115926}const d=Math.min(512,n>>3);for(let m=0;m<d;m++){const v=m/d;o[m]*=v,o[n-1-m]*=v}return s}function pM(i,t=2.8,e=2.4){const n=Math.floor(i.sampleRate*t),s=i.createBuffer(2,n,i.sampleRate);for(let o=0;o<2;o++){const a=s.getChannelData(o);for(let r=0;r<n;r++){const l=r/n;a[r]=(Math.random()*2-1)*Math.pow(1-l,e)*(1-Math.exp(-r/300))}}return s}function mM(){let i=null,t=!1,e=!1,n,s,o,a,r,l,c,u,h,f,d,m,v,g,p,w,_,y,E,C=.7,R=!1,T,A,b=null,x=0,M=2.2;const P={x:1,z:0};let D=.6,I=.6,L=0;function O(){const B=window.AudioContext||window.webkitAudioContext;i=new B({latencyHint:"interactive"}),T=Cd(i,4.2,!0),A=Cd(i,3,!1),n=i.createGain(),n.gain.value=0,s=i.createDynamicsCompressor(),s.threshold.value=-18,s.knee.value=22,s.ratio.value=3.2,s.attack.value=.02,s.release.value=.35,n.connect(s),s.connect(i.destination),_=i.createConvolver(),_.buffer=pM(i,3.2,2.6),w=i.createGain(),w.gain.value=1;const et=i.createGain();et.gain.value=.55;const z=i.createGain();z.gain.value=.75,w.connect(et),et.connect(n),w.connect(_),_.connect(z),z.connect(n);{const K=i.createBufferSource();K.buffer=T,K.loop=!0,a=i.createBiquadFilter(),a.type="bandpass",a.frequency.value=420,a.Q.value=.55,r=i.createGain(),r.gain.value=.7,o=i.createGain(),o.gain.value=0,K.connect(a),a.connect(r),r.connect(o),o.connect(n),K.start();const it=i.createBufferSource();it.buffer=T,it.loop=!0,it.playbackRate.value=.6;const st=i.createBiquadFilter();st.type="lowpass",st.frequency.value=140,st.Q.value=.3;const lt=i.createGain();lt.gain.value=1.4,it.connect(st),st.connect(lt),lt.connect(o),it.start()}{const K=i.createBufferSource();K.buffer=A,K.loop=!0;const it=i.createBiquadFilter();it.type="highpass",it.frequency.value=900;const st=i.createBiquadFilter();st.type="lowpass",st.frequency.value=6200,st.Q.value=.35,l=i.createGain(),l.gain.value=0,K.connect(it),it.connect(st),st.connect(l),l.connect(n),K.start()}{const K=i.createBufferSource();K.buffer=T,K.loop=!0,K.playbackRate.value=1.35;const it=i.createBiquadFilter();it.type="bandpass",it.frequency.value=760,it.Q.value=.5;const st=i.createWaveShaper(),lt=new Float32Array(257);for(let mt=0;mt<257;mt++){const yt=mt/128-1;lt[mt]=Math.tanh(yt*1.6)*.8}st.curve=lt;const ct=i.createOscillator();ct.frequency.value=.17;const ft=i.createGain();ft.gain.value=190,ct.connect(ft),ft.connect(it.frequency),ct.start(),c=i.createGain(),c.gain.value=0,u=i.createStereoPanner?i.createStereoPanner():null,K.connect(it),it.connect(st),u?(st.connect(c),c.connect(u),u.connect(n)):(st.connect(c),c.connect(n)),K.start()}{const K=i.createGain();K.gain.value=.55,f=i.createBiquadFilter(),f.type="lowpass",f.frequency.value=190,f.Q.value=.8,h=i.createGain(),h.gain.value=0;const it=i.createOscillator();it.type="sawtooth",it.frequency.value=36.5;const st=i.createOscillator();st.type="triangle",st.frequency.value=73.2;const lt=i.createOscillator();lt.type="sine",lt.frequency.value=110.1;const ct=i.createGain();ct.gain.value=.25;const ft=i.createGain();ft.gain.value=.14,it.connect(K),st.connect(ct),ct.connect(K),lt.connect(ft),ft.connect(K);const mt=i.createOscillator();mt.frequency.value=.31;const yt=i.createGain();yt.gain.value=.16;const bt=i.createGain();bt.gain.value=.84,mt.connect(yt),yt.connect(bt.gain),K.connect(bt),bt.connect(f),f.connect(h),h.connect(n),it.start(),st.start(),lt.start(),mt.start();const V=i.createBufferSource();V.buffer=A,V.loop=!0,V.playbackRate.value=.8;const S=i.createBiquadFilter();S.type="bandpass",S.frequency.value=520,S.Q.value=1.6;const Y=i.createOscillator();Y.frequency.value=2.3;const ot=i.createGain();ot.gain.value=180,Y.connect(ot),ot.connect(S.frequency),Y.start(),d=i.createGain(),d.gain.value=0,V.connect(S),S.connect(d),d.connect(h),V.start()}{g=i.createOscillator(),g.type="sawtooth",g.frequency.value=58;const K=i.createOscillator();K.type="triangle",K.frequency.value=87.5;const it=i.createGain();it.gain.value=.5;const st=i.createBiquadFilter();st.type="lowpass",st.frequency.value=240,st.Q.value=1.1,p=i.createOscillator(),p.type="square",p.frequency.value=9.5;const lt=i.createGain();lt.gain.value=.62;const ct=i.createGain();ct.gain.value=.25,p.connect(ct),ct.connect(lt.gain),p.start(),m=i.createGain(),m.gain.value=0,v=i.createStereoPanner?i.createStereoPanner():null,g.connect(st),K.connect(it),it.connect(st),st.connect(lt),lt.connect(m),v?(m.connect(v),v.connect(n)):m.connect(n),g.start(),K.start()}y=i.createGain(),y.gain.value=.5,E=i.createStereoPanner?i.createStereoPanner():null,E?(y.connect(E),E.connect(n)):y.connect(n)}function F(){if(!(t||e))try{O(),t=!0,i.resume?.(),q()}catch(B){console.warn("[Audio] Web Audio unavailable:",B)}}function q(){if(!i)return;const B=R?0:Math.pow(Vt(C,0,1),1.5);n.gain.setTargetAtTime(B,i.currentTime,.08)}function J(B){C=Vt(B,0,1),q()}function N(B){R=!!B,q()}function X(){return N(!R),R}function tt(B,et=196,z=1,K=0){if(!i)return;const it=[[.5,.34,6.5],[1,.52,5],[1.189,.3,4],[1.5,.22,3.2],[2,.3,2.8],[2.51,.14,2.1],[3,.12,1.7],[4.07,.08,1.2],[5.4,.05,.9]],st=i.createStereoPanner?i.createStereoPanner():null,lt=i.createGain();lt.gain.value=.34*z,st?(st.pan.value=K,lt.connect(st),st.connect(w)):lt.connect(w);for(const[yt,bt,V]of it){const S=i.createOscillator();S.type="sine",S.frequency.value=et*yt*(1+(Math.random()-.5)*.0015);const Y=i.createGain();Y.gain.setValueAtTime(1e-4,B),Y.gain.exponentialRampToValueAtTime(bt,B+.006),Y.gain.exponentialRampToValueAtTime(1e-4,B+V),S.connect(Y),Y.connect(lt),S.start(B),S.stop(B+V+.1)}const ct=i.createBufferSource();ct.buffer=A;const ft=i.createBiquadFilter();ft.type="bandpass",ft.frequency.value=et*7,ft.Q.value=2;const mt=i.createGain();mt.gain.setValueAtTime(.12*z,B),mt.gain.exponentialRampToValueAtTime(1e-4,B+.09),ct.connect(ft),ft.connect(mt),mt.connect(lt),ct.start(B),ct.stop(B+.15)}function nt(B=3,et=196){if(!i||!t)return;const z=i.currentTime+.05;for(let K=0;K<B;K++)tt(z+K*1.35,et,1-K*.06,K%2?.16:-.16)}function pt(B=0){if(!i||!t)return;const et=i.currentTime+.02,z=2+Math.floor(Math.random()*3),K=2400+Math.random()*1800;for(let it=0;it<z;it++){const st=et+it*(.085+Math.random()*.05),lt=i.createOscillator();lt.type="sine";const ct=K*(.9+Math.random()*.3),ft=ct*(1.15+Math.random()*.35);lt.frequency.setValueAtTime(ct,st),lt.frequency.exponentialRampToValueAtTime(ft,st+.05),lt.frequency.exponentialRampToValueAtTime(ct*.92,st+.095);const mt=i.createGain();mt.gain.setValueAtTime(1e-4,st),mt.gain.exponentialRampToValueAtTime(.075,st+.012),mt.gain.exponentialRampToValueAtTime(1e-4,st+.11);const yt=i.createStereoPanner?i.createStereoPanner():null;lt.connect(mt),yt?(yt.pan.value=Vt(B+(Math.random()-.5)*.4,-1,1),mt.connect(yt),yt.connect(y)):mt.connect(y),lt.start(st),lt.stop(st+.14)}}function j(B,et){!B||!i||B.pan.setTargetAtTime(Vt(et,-1,1),i.currentTime,.12)}function k(B,et,z=.18){!B||!i||B.gain.setTargetAtTime(Math.max(1e-4,et),i.currentTime,z)}function $(B,et,z){if(!t||!i||!z)return;const K=z.env,it=z.camera;i.state==="suspended"&&!document.hidden&&i.resume?.();const st=it.matrixWorld.elements;P.x=st[0],P.z=st[2];const lt=Math.hypot(P.x,P.z)||1;P.x/=lt,P.z/=lt,L-=B,L<=0&&(L=.9+Math.random()*2.4,I=.45+Math.random()*.75),D=Ut(D,I,1-Math.exp(-B*.8));const ct=K.wind;k(o,(.012+ct*.075)*(1+K.rain*.25),.25),a&&a.frequency.setTargetAtTime(300+ct*260,i.currentTime,.4),r&&r.gain.setTargetAtTime(.55+D*.55,i.currentTime,.6),k(l,.3*K.rain,.5),K.rain>.02;const ft=it.position.x,mt=it.position.y+31,yt=it.position.z,bt=Math.hypot(ft,mt,yt),V=1/(1+Math.pow(bt/38,2)*.9),S=z.engineSpeed??1;k(h,(.055+.11*S)*(.3+.7*V),.3),f&&f.frequency.setTargetAtTime(150+150*S,i.currentTime,.3),k(d,.1*S*(.3+.7*V),.3),g&&g.frequency.setTargetAtTime(48+16*(z.animSpeed??1),i.currentTime,.3),p&&p.frequency.setTargetAtTime(7+5*(z.animSpeed??1),i.currentTime,.3);const Y=z.waterfallPos||{x:36.4,y:-8,z:37},ot=it.position.x-Y.x,rt=it.position.z-Y.z,ut=it.position.y-Y.y,Rt=Math.hypot(ot,ut,rt),Et=1/(1+Math.pow(Rt/17,2)),Gt=Math.hypot(it.position.x-11,it.position.z-18),qt=1/(1+Math.pow(Gt/26,2));k(c,.022+.3*Et+.055*qt,.35);const Pt=(ot*P.x+rt*P.z)/Math.max(Rt,.001);j(u,Pt*.75),u&&u.pan.setTargetAtTime(Vt(Pt*.75,-1,1),i.currentTime,.15);const kt=z.airships;if(kt&&kt.length){let Nt=null,se=1/0;for(const at of kt){const Dt=at.root?at.root.position:at.position;if(!Dt)continue;const Ft=it.position.distanceTo(Dt);Ft<se&&(se=Ft,Nt=Dt)}if(Nt){const at=1/(1+Math.pow(se/30,2));k(m,.16*at*Vt(z.animSpeed??1,.2,2),.3);const Dt=Nt.x-it.position.x,Ft=Nt.z-it.position.z,Wt=Math.hypot(Dt,Ft)||1;j(v,(Dt*P.x+Ft*P.z)/Wt*.7)}}K.daylight>.25&&K.rain<.25&&K.snow<.45?(M-=B*Vt(z.animSpeed??1,.2,2.5),M<=0&&(M=1.6+Math.random()*4.2,pt(Math.random()*1.3-.65)),k(y,.42*Vt(K.daylight*1.2,0,1)*(1-K.rain*2.2),.4)):k(y,0,.5),x-=B;const Ht=Math.floor(K.time*4);if(b===null)b=Ht;else if(Ht!==b){const Nt=Math.abs(Ht-b);if(b=Ht,Nt===1&&B<.25&&x<=0){x=2;const se=Math.floor(K.time)%24;if(Ht%4===0){const at=se===0||se===12?4:1+se%3;nt(Math.min(4,at))}else nt(1)}}}function H(B){return B}function G(){e=!0;try{i?.close()}catch{}i=null,t=!1}return{start:F,setVolume:J,setMuted:N,toggleMute:X,update:$,chime:nt,dispose:G,get volume(){return C},get muted(){return R},get started(){return t},get context(){return i}}}const Lu="aurelia.lang",cc=new Set;let Vi="en";const dc={"meta.title":"AURELIA — The City Above the Clouds","meta.desc":"Aurelia: a living miniature civilization suspended above an endless sea of clouds, powered by a great mechanical heart.","canvas.aria":"Aurelia, the city above the clouds — interactive 3D world","loader.kicker":"An interactive world","loader.title":"Aurelia","loader.sub":"The City Above the Clouds","loader.note":"Forging brass gears and raising the island…","loader.note1":"Polishing brass and laying cobblestones…","loader.note2":"Forging gears and raising the Horologium…","loader.note3":"Hanging lanterns and waking the town…","loader.ready":"The city awaits.","loader.failKicker":"Unable to open Aurelia","loader.failTitle":"A cloud drifted across the lens","loader.failHint":"Requires a modern desktop browser with JavaScript and WebGL 2 enabled.","loader.webgl":"WebGL 2 could not be initialised on this device or browser.","loader.webgl2":"This experience needs WebGL 2, which this browser or GPU does not provide.","loader.unexpected":"Something unexpected interrupted the city’s construction. See the browser console for details.","brand.name":"Aurelia","brand.sub":"The City Above the Clouds","top.primary":"Primary","btn.tour":"Tour","btn.tourStop":"Stop Tour","btn.tourTitle":"Cinematic tour (Space)","btn.tourTitleStop":"Stop cinematic tour (Space)","btn.tourAria":"Start cinematic tour","btn.discover":"Discover","btn.discoverTitle":"Landmarks & field notes (L)","btn.discoverAria":"Open landmark index","btn.stats":"Stats","btn.statsTitle":"Performance statistics (P)","btn.statsAria":"Toggle performance statistics","btn.audio":"Sound","btn.audioMuted":"Muted","btn.audioTitle":"Sound on / off (M)","btn.audioAria":"Toggle sound","btn.shot":"Capture","btn.shotTitle":"Save a screenshot (C)","btn.shotAria":"Capture screenshot","btn.hide":"Hide UI","btn.hideTitle":"Hide interface (H)","btn.hideAria":"Hide interface","btn.fullTitle":"Fullscreen (F)","btn.fullAria":"Toggle fullscreen","btn.lang":"中文","btn.langTitle":"切换到中文 (G)","btn.langAria":"Switch language to Chinese","controls.toggle":"Controls","controls.toggleAria":"Toggle world controls","panel.atelier":"Atelier","panel.controls":"World Controls","panel.seedTitle":"Deterministic world seed","panel.seed":"Seed {seed}","group.atmosphere":"Atmosphere","group.machines":"Machines","group.rendering":"Rendering","label.time":"Time of day","label.timeAria":"Time of day","label.cycle":"Day–night cycle","hint.cycle":"Set to 0 to hold the light. At 0.15 the full day lasts about 2.5 minutes.","label.cycleAria":"Day night cycle speed","unit.hps":"h/s","label.weather":"Weather","label.weatherAria":"Weather","weather.clear":"Clear","weather.overcast":"Overcast","weather.rain":"Rain","weather.snow":"Snow","weatherTitle.clear":"Clear skies","weatherTitle.overcast":"Overcast skies","weatherTitle.rain":"Rain and mist","weatherTitle.snow":"Snowfall","weatherLong.clear":"Clear Skies","weatherLong.overcast":"Overcast","weatherLong.rain":"Rain & Mist","weatherLong.snow":"Snowfall","label.wind":"Wind strength","label.windAria":"Wind strength","label.engine":"Engine speed","label.engineAria":"Engine speed","hint.engine":"Main wheel {rpm} rpm · seven-cylinder radial","label.anim":"Animation speed","label.animAria":"Animation speed","explode.title":"Exploded view","explode.sub":"Separate gear train, crank bank, turbines & conduits","explode.titleAttr":"Separate the engine assemblies (E)","label.exposure":"Exposure","label.exposureAria":"Environment exposure","label.quality":"Graphics quality","label.qualityAria":"Graphics quality","quality.0":"Performance","quality.1":"Balanced","quality.2":"Cinematic","label.volume":"Sound volume","label.volumeAria":"Sound volume","reset.text":"Reset Experience","reset.title":"Reset the experience (R)","info.selected":"Selected","info.closeAria":"Close information panel","info.back":"Back to previous view","info.focus":"Refocus","info.focusTitle":"Refocus camera on this object","info.panelAria":"Selected object","discover.eyebrow":"Field Notes","discover.title":"Wonders of Aurelia","discover.lead":"Choose a landmark to fly to it, or click anything that catches your eye in the world.","discover.aria":"Landmark index","discover.closeAria":"Close landmark index","discover.group.civic":"Civic & Sky","discover.group.town":"The Town","discover.group.engine":"The Great Engine","discover.group.mech":"Mechanisms","stats.eyebrow":"Telemetry","stats.title":"Live Performance","stats.live":"Measured live from the renderer","stats.fps":"FPS","stats.ms":"Frame time","stats.calls":"Draw calls","stats.tris":"Triangles","stats.objects":"Active objects","stats.geoms":"Geometries","stats.textures":"Textures","stats.preset":"Preset","stats.res":"Resolution","stats.renderer":"Renderer","stats.note":"Values are read live from the WebGL renderer and frame timer.","stats.aria":"Performance statistics","stats.rendererSoftware":"SwiftShader (software)","tour.eyebrow":"Cinematic tour","tour.hint1":"Drag, scroll or press","tour.hint2":"to take the helm at any time","tour.initTitle":"Above the Clouds","tour.initSub":"Dawn breaks over the cloud sea","foot.aria":"Camera viewpoints","foot.hint1":"Drag to orbit · Scroll to zoom · Right-drag to pan · Click a landmark to inspect ·","foot.hint2":"hides the interface","preset.hero":"Overview","preset.tower":"Horologium","preset.plaza":"Plaza","preset.lake":"Lake & Falls","preset.harbor":"Sky Harbor","preset.underside":"Underside","preset.aerial":"Aerial","preset.hero.title":"Hero view (1)","preset.tower.title":"Clock tower (2)","preset.plaza.title":"Plaza (3)","preset.lake.title":"Lake and falls (4)","preset.harbor.title":"Sky harbor (5)","preset.underside.title":"Engine underside (6)","preset.aerial.title":"Aerial overview (7)","bar.tour":"Cinematic Tour","bar.tourTitle":"Cinematic tour (Space)","reveal.text":"Show interface","reveal.title":"Show interface (H)",noscript:"Aurelia needs JavaScript and WebGL 2 to render. Please enable JavaScript and open this page in a modern desktop browser.","phase.midnight":"Midnight","phase.deepnight":"Deep Night","phase.earlydawn":"Early Dawn","phase.goldensunrise":"Golden Sunrise","phase.brightmorning":"Bright Morning","phase.midday":"Midday","phase.lateafternoon":"Late Afternoon","phase.goldenhour":"Golden Hour","phase.sunset":"Sunset","phase.bluehour":"Blue Hour","phase.moonlitnight":"Moonlit Night","toast.weather.clear":"Weather drifting toward clear skies","toast.weather.overcast":"Weather drifting toward overcast skies","toast.weather.rain":"Weather drifting toward rain and mist","toast.weather.snow":"Weather drifting toward snowfall","toast.quality":"Graphics quality · {q}{bypass}","toast.qualityBypass":" (post-processing bypassed)","toast.explode":"Exploded view engaged — open Underside (6) for the full mechanism","toast.soundOn":"Sound on","toast.soundMuted":"Sound muted","toast.tourComplete":"Tour complete — the city is yours to explore.","toast.tourStopped":"Manual control restored.","toast.noPrev":"There is no earlier viewpoint to return to","toast.reset":"Aurelia returned to first light","toast.fullscreen":"Fullscreen is not available in this browser","toast.shotOk":"Screenshot captured — check your downloads","toast.shotFail":"Could not capture the screenshot","toast.present":"Presentation mode · press H or click the eye to bring the interface back","toast.lang":"Language switched to English"},gM={"meta.title":"奥蕾莉亚 — 云上之城","meta.desc":"奥蕾莉亚：一座悬浮于无垠云海之上的微缩文明，由云底深处的巨型机械心脏驱动。","canvas.aria":"奥蕾莉亚，云上之城——可交互的 3D 世界","loader.kicker":"一座可交互的微缩世界","loader.title":"奥蕾莉亚","loader.sub":"云上之城","loader.note":"正在锻造黄铜齿轮，升起浮空岛……","loader.note1":"正在擦亮黄铜、铺设鹅卵石街道……","loader.note2":"正在锻造齿轮、竖起时辰钟楼……","loader.note3":"正在挂起灯笼，唤醒整座小城……","loader.ready":"云上之城，静候光临。","loader.failKicker":"无法开启奥蕾莉亚","loader.failTitle":"一片云遮住了镜头","loader.failHint":"需要启用 JavaScript 与 WebGL 2 的现代桌面浏览器。","loader.webgl":"此设备或浏览器无法初始化 WebGL 2。","loader.webgl2":"本体验需要 WebGL 2，但当前浏览器或显卡未能提供。","loader.unexpected":"意外打断了小城的建造。详情请查看浏览器控制台。","brand.name":"奥蕾莉亚","brand.sub":"云上之城","top.primary":"主导航","btn.tour":"导览","btn.tourStop":"结束导览","btn.tourTitle":"电影感导览（空格键）","btn.tourTitleStop":"结束电影感导览（空格键）","btn.tourAria":"开始电影感导览","btn.discover":"发现","btn.discoverTitle":"地标与风物志（L）","btn.discoverAria":"打开地标索引","btn.stats":"统计","btn.statsTitle":"性能统计（P）","btn.statsAria":"切换性能统计面板","btn.audio":"声音","btn.audioMuted":"静音","btn.audioTitle":"声音开 / 关（M）","btn.audioAria":"切换声音","btn.shot":"截图","btn.shotTitle":"保存截图（C）","btn.shotAria":"截取当前画面","btn.hide":"隐藏界面","btn.hideTitle":"隐藏界面（H）","btn.hideAria":"隐藏用户界面","btn.fullTitle":"全屏（F）","btn.fullAria":"切换全屏","btn.lang":"EN","btn.langTitle":"Switch to English (G)","btn.langAria":"切换界面语言为英文","controls.toggle":"控制台","controls.toggleAria":"展开或收起世界控制台","panel.atelier":"工坊","panel.controls":"世界控制","panel.seedTitle":"确定性世界种子","panel.seed":"种子 {seed}","group.atmosphere":"天象","group.machines":"机械","group.rendering":"渲染","label.time":"时刻","label.timeAria":"一天中的时刻","label.cycle":"昼夜循环","hint.cycle":"设为 0 可定格时光；0.15 时完整一天约 2.5 分钟。","label.cycleAria":"昼夜循环速度","unit.hps":"时/秒","label.weather":"天气","label.weatherAria":"天气","weather.clear":"晴朗","weather.overcast":"阴天","weather.rain":"细雨","weather.snow":"落雪","weatherTitle.clear":"晴空万里","weatherTitle.overcast":"阴云低垂","weatherTitle.rain":"细雨与薄雾","weatherTitle.snow":"飞雪漫天","weatherLong.clear":"晴空万里","weatherLong.overcast":"阴云密布","weatherLong.rain":"烟雨迷蒙","weatherLong.snow":"飞雪漫天","label.wind":"风力","label.windAria":"风力强度","label.engine":"引擎转速","label.engineAria":"引擎转速","hint.engine":"主齿轮 {rpm} 转/分 · 七缸星型引擎","label.anim":"动画速度","label.animAria":"动画速度","explode.title":"爆炸视图","explode.sub":"拆解齿轮组、曲柄组、涡轮与能量导管","explode.titleAttr":"分离引擎各组件（E）","label.exposure":"曝光","label.exposureAria":"环境曝光","label.quality":"画面质量","label.qualityAria":"画面质量","quality.0":"性能","quality.1":"均衡","quality.2":"电影","label.volume":"音量","label.volumeAria":"音量","reset.text":"重置体验","reset.title":"重置整段体验（R）","info.selected":"已选对象","info.closeAria":"关闭信息面板","info.back":"返回上一视角","info.focus":"重新聚焦","info.focusTitle":"将镜头重新对准该对象","info.panelAria":"已选对象","discover.eyebrow":"风物手记","discover.title":"奥蕾莉亚奇观","discover.lead":"选择一处地标，镜头将带你飞临其境；也可以直接点击世界中任何吸引你的景物。","discover.aria":"地标索引","discover.closeAria":"关闭地标索引","discover.group.civic":"市政与天空","discover.group.town":"城镇街巷","discover.group.engine":"以太引擎","discover.group.mech":"精密机构","stats.eyebrow":"实时遥测","stats.title":"实时性能","stats.live":"直接采自渲染器","stats.fps":"帧率","stats.ms":"帧耗时","stats.calls":"绘制调用","stats.tris":"三角面","stats.objects":"活动对象","stats.geoms":"几何体","stats.textures":"纹理","stats.preset":"画质预设","stats.res":"分辨率","stats.renderer":"渲染器","stats.note":"以上数值实时读取自 WebGL 渲染器与帧计时器。","stats.aria":"性能统计","stats.rendererSoftware":"SwiftShader（软件渲染）","tour.eyebrow":"电影感导览","tour.hint1":"随时拖动、滚动滚轮或按","tour.hint2":"即可亲自掌镜","tour.initTitle":"云海之上","tour.initSub":"晨曦洒落无垠云海","foot.aria":"镜头视角","foot.hint1":"拖动环绕 · 滚轮缩放 · 右键拖动平移 · 点击地标查看详情 ·","foot.hint2":"隐藏界面","preset.hero":"全景","preset.tower":"时辰钟楼","preset.plaza":"中央广场","preset.lake":"镜湖与瀑布","preset.harbor":"天空港","preset.underside":"机械底部","preset.aerial":"鸟瞰","preset.hero.title":"主视角（1）","preset.tower.title":"时辰钟楼（2）","preset.plaza.title":"中央广场（3）","preset.lake.title":"镜湖与瀑布（4）","preset.harbor.title":"天空港（5）","preset.underside.title":"引擎底部（6）","preset.aerial.title":"空中鸟瞰（7）","bar.tour":"开始导览","bar.tourTitle":"电影感导览（空格键）","reveal.text":"显示界面","reveal.title":"显示界面（H）",noscript:"奥蕾莉亚需要 JavaScript 与 WebGL 2 才能渲染。请启用 JavaScript，并使用现代桌面浏览器打开本页面。","phase.midnight":"午夜","phase.deepnight":"夜深","phase.earlydawn":"拂晓","phase.goldensunrise":"金色日出","phase.brightmorning":"明媚清晨","phase.midday":"正午","phase.lateafternoon":"午后","phase.goldenhour":"黄金时刻","phase.sunset":"日落","phase.bluehour":"蓝调时刻","phase.moonlitnight":"月夜","toast.weather.clear":"天气正在转为晴空万里","toast.weather.overcast":"天气正在转为阴云密布","toast.weather.rain":"天气正在转为烟雨迷蒙","toast.weather.snow":"天气正在转为飞雪漫天","toast.quality":"画面质量 · {q}{bypass}","toast.qualityBypass":"（已跳过后期处理）","toast.explode":"爆炸视图已开启 —— 按 6 切换至机械底部查看完整机构","toast.soundOn":"声音已开启","toast.soundMuted":"已静音","toast.tourComplete":"导览结束 —— 这座云上之城任你探索。","toast.tourStopped":"已恢复手动操控。","toast.noPrev":"没有可返回的上一视角","toast.reset":"奥蕾莉亚已回到初始时光","toast.fullscreen":"此浏览器不支持全屏模式","toast.shotOk":"截图已保存 —— 请查看下载文件夹","toast.shotFail":"截取截图失败","toast.present":"沉浸模式 · 按 H 或点击眼睛图标恢复界面","toast.lang":"界面语言已切换为中文"},vM={en:dc,zh:gM},MM={Midnight:"phase.midnight","Deep Night":"phase.deepnight","Early Dawn":"phase.earlydawn","Golden Sunrise":"phase.goldensunrise","Bright Morning":"phase.brightmorning",Midday:"phase.midday","Late Afternoon":"phase.lateafternoon","Golden Hour":"phase.goldenhour",Sunset:"phase.sunset","Blue Hour":"phase.bluehour","Moonlit Night":"phase.moonlitnight"};function uc(i){if(!i)return null;const t=String(i).toLowerCase();return t==="zh"||t==="zh-cn"||t==="zh_cn"||t==="cn"||t==="chinese"?"zh":t==="en"||t==="en-us"||t==="en_us"||t==="english"?"en":null}function sl(){return Vi}function xM(i){return cc.add(i),()=>cc.delete(i)}function Zt(i,t){let n=(vM[Vi]||dc)[i];return n===void 0&&(n=dc[i]),n===void 0?i:(t&&(n=n.replace(/\{(\w+)\}/g,(s,o)=>t[o]!==void 0?String(t[o]):s)),n)}function Uu(i=document){if(!(!i||!i.querySelectorAll)&&(i.querySelectorAll("[data-i18n]").forEach(t=>{const e=Zt(t.getAttribute("data-i18n"));e!==void 0&&(t.textContent=e)}),i.querySelectorAll("[data-i18n-attr]").forEach(t=>{t.getAttribute("data-i18n-attr").split(";").forEach(e=>{const n=e.indexOf(":");if(n<0)return;const s=e.slice(0,n).trim(),o=e.slice(n+1).trim();s&&o&&t.setAttribute(s,Zt(o))})}),i===document||i===document.documentElement)){document.title=Zt("meta.title");const t=document.querySelector('meta[name="description"]');t&&t.setAttribute("content",Zt("meta.desc"));const e=document.getElementById("scene");e&&e.setAttribute("aria-label",Zt("canvas.aria"));const n=document.querySelector(".noscript");n&&(n.textContent=Zt("noscript"))}}function Fu(i){document.documentElement.lang=i==="zh"?"zh-CN":"en",document.documentElement.dataset.lang=i,document.body?.classList.toggle("lang-zh",i==="zh")}function wM(i){let t=null;try{t=localStorage.getItem(Lu)}catch{}return Vi=uc(i)||uc(t)||"en",Fu(Vi),Uu(),Vi}function hc(i,{announce:t=!0}={}){const e=uc(i)||"en",n=e!==Vi;Vi=e;try{localStorage.setItem(Lu,e)}catch{}try{const o=new URL(location.href);e==="zh"?o.searchParams.set("lang","zh"):o.searchParams.delete("lang"),history.replaceState(history.state,"",o)}catch{}Fu(e),Uu();const s={announce:t&&n,changed:n};return cc.forEach(o=>{try{o(e,s)}catch(a){console.warn("[i18n] listener failed",a)}}),e}function Rd(i){return hc(Vi==="zh"?"en":"zh",i)}const Ia="奥蕾莉亚的风车将岛上稳定的西风化为扭矩，用以磨谷、锯木与泵送以太。天气骤变时，磨坊主便会收卷帆布；内部的大制动轮与磨石轴上的灯笼小齿轮相互啮合。",La="风力磨坊与锯木坊",_M={meridian:{title:"子午线旅馆",subtitle:"酒馆与驿站 · 始建于 1851 年",description:"三层悬挑木构楼阁，灯火温润。自第一艘飞艇发现奥蕾莉亚以来，子午线旅馆便一直款待往来的旅人。转角塔楼饰有鎏金子午线，酒窖则直接凿入浮岛岩层。不妨尝尝云莓利口酒与机械烤肉。"},wayfarer:{title:"旅人装备铺",subtitle:"云路行装专家",description:"上蜡帆布外套、黄铜望远镜、绳索、罗盘与防云靴——每一支离开奥蕾莉亚的探险队都曾在此整装。店主一边留意着港口天色，一边让水壶在炉上咕嘟作响。"},factory:{title:"以太铜器工坊",subtitle:"钟表机械与以太引擎制造厂",description:"岛上规模最大的工厂：车床、切齿机与蒸汽锤齐聚于同一片石板屋顶之下。子午线钟楼的驱动齿轮由以太公司铸造，港口起重机是他们的锻件，商运飞艇的耐压艇壳也出自这里。高大的砖砌烟囱为下方机舱排气，铜质主管则将浮岛底部涡轮产生的以太输往全城。"},workshop:{title:"黄铜工匠合作社",subtitle:"仪器匠人行会工坊",description:"十多位独立匠人共用这间工坊：钟表匠、磨镜师、气压计与自动机械制作师。临街的店面常亮至深夜，那根铜罩高烟囱则昭示着工作台上又有了新的精密零件订单。"},kettle:{title:"整洁茶壶",subtitle:"茶室与法式甜点",description:"铜壶的鸣唱整日回荡在这座歪斜小茶室的菱格窗后。条纹遮阳篷下供应云莓挞、蜂蜜蛋糕，以及十余种采自植物园温室的香茗。镇上人都说，里间那口钟一秒也不会走慢。"},books:{title:"莫罗书店",subtitle:"书商、制图师与文具铺",description:"一间狭长高挑的小店，弥漫着纸张、油墨与烟斗的气息。莫罗书店印制岛上的海图与云海潮汐表，装订天文台的年鉴，里间还锁着一柜所谓“从天而降”的奇书。"},botanica:{title:"植物园温室",subtitle:"玻璃花房与植物园",description:"一座由铸铁、黄铜与玻璃筑成的殿堂，冬日里由浮岛引擎引来的铜管暖气加温。岛上的园丁在此培育云兰、灯笼棕与茶树；每年春天，温室都会为“种子节”敞开大门。"},windward:{title:"风向船具杂货铺",subtitle:"船舶物料与飞艇舾装",description:"藏身于港口路旁，风向杂货铺售卖飞艇所需的一切：上漆的囊体丝绸、黄铜阀门、压力表、防风提灯与一罐罐以太。店主还乐意替你缝补破损的囊布或调校升降机引擎——报酬只消一个精彩的故事。"},clocktower:{title:"奥蕾莉亚时辰钟楼",subtitle:"城市计时器 · 始建于 1887 年",description:"矗立于奥蕾莉亚正中心的天空钟楼。四面珐琅表盘由同一套黄铜机芯驱动，每日由城镇的以太引擎上弦。"},station:{title:"云线车站",subtitle:"齿轨铁路 · 天空港线",description:"每隔一刻钟，小巧的齿轨列车便会从云线车站出发，沿岛缘攀升，在中央广场与外缘街区之间运送邮件、钟表零件与旅客。铸铁与玻璃雨棚由以太公司于 1887 年铸成。"},observatory:{title:"时辰之殿",subtitle:"天文学家观测台与太阳系仪",description:"坐落在西侧小丘上的天文台掌管着奥蕾莉亚的历法。铜质穹顶追随日月运行，黄铜太阳系仪则描绘着漫游星漫长的轨道。这座精巧的动态模型，与驱动钟楼表盘的是同一套齿轮。"},dock:{title:"天空港",subtitle:"高空飞艇停泊坞",description:"由铁柱悬挑于西侧草甸之上，天空港是货运飞艇系泊于巨大桁架桅杆的地方。黄铜起重机将补给吊上甲板，再由升降机送往下方城镇。以太补给船则从铜质储罐中加注燃料。"},beacon:{title:"以太灯塔",subtitle:"高空航标灯塔",description:"奥蕾莉亚最东端的塔楼。灯塔的菲涅耳透镜由来自浮岛引擎的皮带驱动，入夜后向云海扫出两道琥珀色光束，指引飞艇归航。守塔人的小屋与塔基的小型以太机，是旅人们望见的第一缕灯火。"},windmill0:{title:"以太风车 A",subtitle:La,description:Ia},windmill1:{title:"老磨坊",subtitle:La,description:Ia},windmill2:{title:"以太风车 C",subtitle:La,description:Ia},windmill3:{title:"以太风车 D",subtitle:La,description:Ia},train:{title:"云线特快",subtitle:"齿轨铁路 · 奥蕾莉亚环岛线",description:"一列窄轨蒸汽机车沿齿轨环线绕岛而行，在铸铁与玻璃雨棚下的云线车站稍作停靠。煤仓与水箱由以太公司铜器工坊制造；锅炉压力则由以太调节器保持恒定。"},airship:{title:"云端飞艇队",subtitle:"天空港 · 客运与货运航线",description:"奥蕾莉亚的空中航道上飞翔着三艘以太飞艇：旗舰“奥蕾莉亚天际号”、绯红货艇“旅人号”，以及灵巧的港务小艇“微光号”。囊体以漆布覆于黄铜骨架之上；双螺旋桨由以太引擎驱动，发光环则标示着尾流的痕迹。"},lift:{title:"观光升降机",subtitle:"广场玻璃升降机 · 14.6 米",description:"一部铸铁与玻璃的观景升降机从广场鹅卵石地面升起，直达屋顶之上的青绿葱头穹顶亭。黄铜卷筒与配重使轿厢保持平衡；它会在两端停靠片刻，再缓缓滑回地面。"},engine:{title:"巨型以太引擎",subtitle:"奥蕾莉亚的底部心脏 · 七缸星型",description:"悬挂于中空龙骨之中，巨型引擎将岛上的以太化为升力。一只 44 齿黄铜主轮通过七个相互啮合的齿轮传递动力，带动两台皮带驱动的涡轮、一对反转升力旋翼，以及由七个活塞组成的星型缸组——其连杆严格遵循曲柄滑块运动规律。青绿色的以太脉冲沿着攀入岩层的导管奔流。"},turbines:{title:"以太涡轮",subtitle:"皮带驱动压缩机 · G1 与 G4",description:"两台九叶与八叶的涡轮由主齿轮组上的带轮驱动。G4（18 齿）通过交叉皮带带动左舷涡轮，G1（14 齿）则通过开口皮带带动右舷涡轮。黄铜扣件以真实轮缘线速度沿皮带环运行，每台涡轮的转速严格按其带轮直径之比运转。"},pistons:{title:"星型活塞组",subtitle:"七缸 · 曲柄半径 1.5 米",description:"七个气缸环绕曲轴依次做功。曲柄销、连杆与活塞腕销均按精确的曲柄滑块运动学计算：ρ(θ) = r·cos θ + √(L² − r²·sin² θ)。连杆在每一转中始终保持 4.2 米长度，飞轮则在做功冲程之间储存能量。"},clockwork:{title:"钟楼机芯",subtitle:"黄铜、精钢与紫铜齿轮组",description:"钟楼机芯龛的玻璃之后，一只 20 齿黄铜轮驱动 10 齿钢质小齿轮，后者再带动 14 齿紫铜轮。这套轮系展示了奥蕾莉亚一切机械的根本法则：相邻齿轮反向旋转，转速严格遵循齿数比。"}},yM={turbines:{title:"Aether Turbines",subtitle:"Belt-driven compressors · G1 & G4",description:"Two belt-driven turbines (nine and eight blades) draw their motion from pulleys on the main train. G4 (18 teeth) drives the port turbine through a crossed belt, while G1 (14 teeth) drives the starboard one with an open belt. Brass fasteners ride the belt loop at true rim speed, and each turbine spins at the ratio of its pulley diameters."},pistons:{title:"Radial Piston Bank",subtitle:"Seven cylinders · 1.5 m crank radius",description:"Seven cylinders fire around the crankshaft. The crank pin, connecting rods and piston wrists are computed with exact crank–slider kinematics: rho(θ) = r·cos θ + √(L² − r²·sin² θ). The con-rods keep constant length 4.2 m through every revolution, and the flywheel stores energy between power strokes."}};function bM(i,t){if(Array.isArray(i))for(const e of i){if(!e||!e.id)continue;if(!e._i18nEn){const o=yM[e.id];e._i18nEn=o?{title:o.title,subtitle:o.subtitle,description:o.description}:{title:e.title,subtitle:e.subtitle,description:e.description}}const n=e._i18nEn,s=t==="zh"?_M[e.id]:null;e.title=s?s.title:n.title,e.subtitle=s?s.subtitle:n.subtitle,e.description=s?s.description:n.description}}const SM={ascend:{title:"云海之上",subtitle:"晨曦洒落无垠云海"},tower:{title:"奥蕾莉亚时辰钟楼",subtitle:"第一缕晨光映上巍峨钟楼"},plaza:{title:"广场之晨",subtitle:"小城在钟声下苏醒"},airship:{title:"天际号",subtitle:"追随晨间飞艇掠过空中航道"},engine:{title:"伟大的引擎",subtitle:"深入奥蕾莉亚的机械心脏"},waterfall:{title:"河与天空相接之处",subtitle:"日落时分的飞瀑"},bluehour:{title:"蓝调时刻",subtitle:"灯火次第点亮整座浮岛"},night:{title:"灯火之城",subtitle:"奥蕾莉亚在无尽云海之上熠熠生辉"}};function TM(i,t){if(Array.isArray(i))for(const e of i){if(!e||!e.id)continue;e._i18nEn||(e._i18nEn={title:e.title,subtitle:e.subtitle});const n=t==="zh"?SM[e.id]:null;e.title=n?n.title:e._i18nEn.title,e.subtitle=n?n.subtitle:e._i18nEn.subtitle}}const Ot=i=>document.getElementById(i),Po=i=>String(i).padStart(2,"0");function Ua(i){const t=(i%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60);return`${Po(e)}:${Po(n)}`}function ol(i){const t=(i%24+24)%24;return t<3.6?"Midnight":t<4.8?"Deep Night":t<6?"Early Dawn":t<7.4?"Golden Sunrise":t<10.8?"Bright Morning":t<14.6?"Midday":t<16.8?"Late Afternoon":t<18.6?"Golden Hour":t<19.5?"Sunset":t<20.6?"Blue Hour":t<22.6?"Moonlit Night":"Midnight"}function al(i){return Zt(MM[i]||"phase.midnight")}const AM=[{key:"discover.group.civic",ids:["clocktower","observatory","dock","station","beacon","lift","train","airship","windmill0","windmill1","windmill2","windmill3"]},{key:"discover.group.town",ids:["meridian","wayfarer","factory","workshop","kettle","books","botanica","windward"]},{key:"discover.group.engine",ids:["engine","turbines","pistons"]},{key:"discover.group.mech",ids:["clockwork"]}],rl=8;function EM(i){const{state:t,world:e,env:n,rig:s}=i,o=e.selectablesById;let a=0,r=0,l=0;const c={timeRange:Ot("timeRange"),timeVal:Ot("timeVal"),cycleRange:Ot("cycleRange"),cycleVal:Ot("cycleVal"),windRange:Ot("windRange"),windVal:Ot("windVal"),engineRange:Ot("engineRange"),engineVal:Ot("engineVal"),engineHint:Ot("engineHint"),animRange:Ot("animRange"),animVal:Ot("animVal"),exposureRange:Ot("exposureRange"),exposureVal:Ot("exposureVal"),volumeRange:Ot("volumeRange"),volumeVal:Ot("volumeVal"),weatherSeg:Ot("weatherSeg"),qualitySeg:Ot("qualitySeg"),weatherVal:Ot("weatherVal"),qualityVal:Ot("qualityVal"),btnExplode:Ot("btnExplode"),explodeFill:Ot("explodeFill"),statusTime:Ot("statusTime"),statusPhase:Ot("statusPhase"),statusWeather:Ot("statusWeather"),infoPanel:Ot("infoPanel"),infoKicker:Ot("infoKicker"),infoTitle:Ot("infoTitle"),infoSubtitle:Ot("infoSubtitle"),infoDesc:Ot("infoDesc"),discoverPanel:Ot("discoverPanel"),discoverList:Ot("discoverList"),statsPanel:Ot("statsPanel"),tourHud:Ot("tourHud"),tourCount:Ot("tourCount"),tourTitle:Ot("tourTitle"),tourSub:Ot("tourSub"),tourFill:Ot("tourFill"),cameraBar:document.querySelector(".camera-bar"),btnTour:Ot("btnTour"),barTour:Ot("barTour"),loaderFill:Ot("loaderFill"),loaderNote:Ot("loaderNote"),toast:Ot("toast"),revealUI:Ot("revealUI"),controls:Ot("controls"),controlsToggle:Ot("controlsToggle"),btnLang:Ot("btnLang"),langLabel:Ot("langLabel"),audioLabel:Ot("audioLabel"),seedTag:Ot("seedTag"),stats:{fps:Ot("stFps"),ms:Ot("stMs"),calls:Ot("stCalls"),tris:Ot("stTris"),objects:Ot("stObjects"),geoms:Ot("stGeoms"),textures:Ot("stTextures"),preset:Ot("stPreset"),res:Ot("stRes"),renderer:Ot("stRenderer")}};function u(N,X){const tt=parseFloat(N.min),nt=parseFloat(N.max),pt=Math.max(0,Math.min(100,(X-tt)/(nt-tt)*100));N.style.setProperty("--pct",pt+"%"),N.value=String(X)}function h(){const N=t.time;c.timeVal.textContent=Ua(N),c.statusTime.textContent=Ua(N),c.statusPhase.textContent=al(ol(N)),u(c.timeRange,N)}function f(){const N=t.weather,X=Zt("weatherLong."+N)||N;c.statusWeather.textContent=X,c.weatherVal.textContent=X,c.weatherSeg.querySelectorAll("button").forEach(tt=>{const nt=tt.dataset.weather===N;tt.classList.toggle("on",nt),tt.setAttribute("aria-checked",String(nt))})}function d(){const N=t.quality;c.qualityVal.textContent=Zt("quality."+N),c.qualitySeg.querySelectorAll("button").forEach(X=>{const tt=Number(X.dataset.quality)===N;X.classList.toggle("on",tt),X.setAttribute("aria-checked",String(tt))})}function m(N){c.cameraBar.querySelectorAll("button[data-preset]").forEach(X=>X.classList.toggle("on",X.dataset.preset===N))}function v(){c.volumeVal.textContent=Math.round(t.volume*100)+"%",u(c.volumeRange,t.volume),document.body.classList.toggle("audio-muted",t.muted),c.audioLabel.textContent=t.muted?Zt("btn.audioMuted"):Zt("btn.audio")}function g(){c.btnLang&&(c.langLabel.textContent=Zt("btn.lang"),c.btnLang.setAttribute("title",Zt("btn.langTitle")),c.btnLang.setAttribute("aria-label",Zt("btn.langAria")))}function p(){c.btnExplode.setAttribute("aria-pressed",String(t.exploded))}function w(){const N=t.tourActive;c.btnTour.classList.toggle("active",N),c.barTour.classList.toggle("on",N),c.btnTour.querySelector("span").textContent=Zt(N?"btn.tourStop":"btn.tour"),c.btnTour.setAttribute("title",Zt(N?"btn.tourTitleStop":"btn.tourTitle")),c.btnTour.setAttribute("aria-label",Zt(N?"btn.tourTitleStop":"btn.tourAria"))}function _(){h(),u(c.cycleRange,t.cycleSpeed),c.cycleVal.textContent=`${t.cycleSpeed.toFixed(2)} ${Zt("unit.hps")}`,u(c.windRange,t.wind),c.windVal.textContent=t.wind.toFixed(2),u(c.engineRange,t.engineSpeed),c.engineVal.textContent=`${t.engineSpeed.toFixed(2)}×`,u(c.animRange,t.animSpeed),c.animVal.textContent=`${t.animSpeed.toFixed(2)}×`,u(c.exposureRange,t.exposure),c.exposureVal.textContent=t.exposure.toFixed(2),u(c.volumeRange,t.volume),f(),d(),v(),p(),w(),y(),g(),c.seedTag.textContent=Zt("panel.seed",{seed:i.seed})}function y(){const N=i.engineBaseOmega*t.engineSpeed*60/(Math.PI*2);c.engineHint.textContent=Zt("hint.engine",{rpm:N.toFixed(1)})}c.timeRange.addEventListener("input",()=>{i.setTime(parseFloat(c.timeRange.value),{fromSlider:!0})}),c.cycleRange.addEventListener("input",()=>{t.cycleSpeed=parseFloat(c.cycleRange.value),c.cycleVal.textContent=`${t.cycleSpeed.toFixed(2)} ${Zt("unit.hps")}`,u(c.cycleRange,t.cycleSpeed)}),c.windRange.addEventListener("input",()=>{t.wind=parseFloat(c.windRange.value),c.windVal.textContent=t.wind.toFixed(2),u(c.windRange,t.wind)}),c.engineRange.addEventListener("input",()=>{t.engineSpeed=parseFloat(c.engineRange.value),c.engineVal.textContent=`${t.engineSpeed.toFixed(2)}×`,u(c.engineRange,t.engineSpeed),y()}),c.animRange.addEventListener("input",()=>{t.animSpeed=parseFloat(c.animRange.value),c.animVal.textContent=`${t.animSpeed.toFixed(2)}×`,u(c.animRange,t.animSpeed)}),c.exposureRange.addEventListener("input",()=>{t.exposure=parseFloat(c.exposureRange.value),c.exposureVal.textContent=t.exposure.toFixed(2),u(c.exposureRange,t.exposure)}),c.volumeRange.addEventListener("input",()=>{t.volume=parseFloat(c.volumeRange.value),t.muted&&t.volume>0&&(t.muted=!1,i.setMuted(!1)),v(),i.setVolume(t.volume)}),c.weatherSeg.addEventListener("click",N=>{const X=N.target.closest("button[data-weather]");X&&(t.weather=X.dataset.weather,f(),i.setWeather(t.weather))}),c.qualitySeg.addEventListener("click",N=>{const X=N.target.closest("button[data-quality]");if(!X)return;const tt=Number(X.dataset.quality);t.quality=tt,d(),i.setQuality(tt)}),c.btnExplode.addEventListener("click",()=>i.toggleExplode()),Ot("btnReset").addEventListener("click",()=>i.reset()),c.cameraBar.addEventListener("click",N=>{const X=N.target.closest("button");X&&(X.dataset.preset?i.setPreset(X.dataset.preset):X.id==="barTour"&&i.toggleTour())}),c.btnTour.addEventListener("click",()=>i.toggleTour()),Ot("infoClose").addEventListener("click",()=>i.deselect()),Ot("infoBack").addEventListener("click",()=>i.back()),Ot("infoFocus").addEventListener("click",()=>i.refocus()),Ot("btnDiscover").addEventListener("click",()=>E()),Ot("discoverClose").addEventListener("click",()=>C()),Ot("btnStats").addEventListener("click",()=>R()),Ot("btnAudio").addEventListener("click",()=>{i.toggleMute(!0)}),c.btnLang&&c.btnLang.addEventListener("click",()=>i.toggleLanguage()),Ot("btnShot").addEventListener("click",()=>i.capture()),Ot("btnHide").addEventListener("click",()=>T(!0)),c.revealUI.addEventListener("click",()=>T(!1)),Ot("btnFull").addEventListener("click",()=>i.toggleFullscreen()),c.controlsToggle.addEventListener("click",()=>document.body.classList.toggle("controls-open")),i.domElement.addEventListener("pointerdown",()=>{document.body.classList.contains("controls-open")&&document.body.classList.remove("controls-open")},{passive:!0});function E(N){const X=N??!c.discoverPanel.classList.contains("open");c.discoverPanel.classList.toggle("open",X),X&&c.statsPanel.classList.remove("open"),Ot("btnDiscover").classList.toggle("active",X)}function C(){E(!1)}function R(N){const X=N??!c.statsPanel.classList.contains("open");c.statsPanel.classList.toggle("open",X),X&&(c.discoverPanel.classList.remove("open"),Ot("btnDiscover").classList.remove("active")),Ot("btnStats").classList.toggle("active",X)}function T(N){t.uiHidden=N,document.body.classList.toggle("ui-hidden",N),N&&(document.body.classList.remove("controls-open"),A(Zt("toast.present"),3200))}function A(N,X=2200){c.toast.textContent=N,c.toast.classList.add("show"),clearTimeout(a),a=setTimeout(()=>c.toast.classList.remove("show"),X)}function b(){let N=0;const X=document.createDocumentFragment();for(const tt of AM){const nt=tt.ids.map(j=>o[j]).filter(Boolean);if(!nt.length)continue;const pt=document.createElement("p");pt.className="discover-group",pt.textContent=Zt(tt.key),X.appendChild(pt);for(const j of nt){N++;const k=document.createElement("button");k.className="discover-item",k.dataset.id=j.id,k.type="button",k.innerHTML=`<span class="num">${Po(N)}</span><span class="txt"><strong></strong><small></small></span>`,k.querySelector("strong").textContent=j.title,k.querySelector("small").textContent=j.subtitle||"",k.addEventListener("click",()=>i.select(j.id)),X.appendChild(k)}}c.discoverList.replaceChildren(X)}function x(N,X){const tt=N?o[N]:null;if(!tt){c.infoPanel.classList.remove("open"),M(null);return}c.infoKicker.textContent=Zt("info.selected"),c.infoTitle.textContent=tt.title,c.infoSubtitle.textContent=tt.subtitle||"",c.infoDesc.textContent=tt.description||"",c.infoPanel.classList.add("open"),document.body.classList.add("has-selection"),M(X??N)}function M(N){c.discoverList.querySelectorAll(".discover-item").forEach(X=>X.classList.toggle("active",X.dataset.id===N))}function P(){w();const N=t.tourActive;document.body.classList.toggle("tour-active",N),N&&(C(),c.statsPanel.classList.remove("open"),Ot("btnStats").classList.remove("active"),c.infoPanel.classList.remove("open"),document.body.classList.remove("controls-open"))}function D(N,X,tt,nt=rl){c.tourCount.textContent=`${Po(N+1)} / ${Po(nt)}`,c.tourTitle.textContent=X||"",c.tourSub.textContent=tt||""}function I(N){c.tourFill.style.width=`${Math.max(0,Math.min(1,N))*100}%`}function L(N,X){if(r+=N,r<.25)return;r=0;const tt=c.stats;tt.fps.textContent=X.fps.toFixed(1),tt.ms.textContent=`${X.frameMs.toFixed(2)} ms`,tt.calls.textContent=X.drawCalls,tt.tris.textContent=X.triangles.toLocaleString("en-US"),tt.objects.textContent=X.objects.toLocaleString("en-US"),tt.geoms.textContent=X.geometries,tt.textures.textContent=X.textures,tt.preset.textContent=X.preset,tt.res.textContent=X.resolution,tt.renderer.textContent=X.renderer}function O(N){if(l+=N,l>.2){l=0;const X=Ua(t.time);c.timeVal.textContent!==X&&(c.timeVal.textContent=X,c.statusTime.textContent=X,c.statusPhase.textContent=al(ol(t.time))),document.activeElement!==c.timeRange&&u(c.timeRange,t.time)}c.explodeFill.style.width=`${Math.round((t.explodeAmount||0)*100)}%`}function F(N,X){c.loaderFill&&(c.loaderFill.style.width=`${Math.round(N)}%`),X&&c.loaderNote&&(c.loaderNote.textContent=X)}function q(){F(100,Zt("loader.ready")),document.body.classList.remove("is-loading")}function J(){if(b(),_(),t.selectedId?(x(t.selectedId,s.focusId||t.selectedId),M(s.focusId||t.selectedId)):c.infoPanel.classList.remove("open"),t.tourActive&&s.tourState){const N=s.tourState;D(N.index??0,N.title,N.subtitle,N.count??rl)}else D(0,Zt("tour.initTitle"),Zt("tour.initSub"),rl)}return window.addEventListener("keydown",N=>{if(N.defaultPrevented||N.isComposing)return;const X=N.target,tt=X&&X.tagName,nt=tt==="INPUT"&&X.type==="range",pt=tt==="BUTTON";if(N.ctrlKey||N.metaKey||N.altKey)return;const j=N.key;if(j===" "||j==="Spacebar"){if(pt)return;N.preventDefault(),i.toggleTour();return}if(!nt)switch(j.toLowerCase()){case"h":N.preventDefault(),T(!t.uiHidden);break;case"p":N.preventDefault(),R();break;case"l":N.preventDefault(),E();break;case"m":N.preventDefault(),i.toggleMute();break;case"g":N.preventDefault(),i.toggleLanguage();break;case"e":N.preventDefault(),i.toggleExplode();break;case"c":N.preventDefault(),i.capture();break;case"f":N.preventDefault(),i.toggleFullscreen();break;case"r":N.preventDefault(),i.reset();break;case"escape":{if(document.body.classList.contains("controls-open")){document.body.classList.remove("controls-open");break}if(t.uiHidden){T(!1);break}if(t.tourActive){i.stopTour();break}if(c.discoverPanel.classList.contains("open")){C();break}if(c.statsPanel.classList.contains("open")){R(!1);break}t.selectedId&&i.deselect();break}case"1":case"2":case"3":case"4":case"5":case"6":case"7":{const k=["hero","tower","plaza","lake","harbor","underside","aerial"];i.setPreset(k[Number(j)-1]);break}}}),c.timeRange.addEventListener("pointerdown",()=>{c.timeRange.dataset.dragging="1"}),window.addEventListener("pointerup",()=>{delete c.timeRange.dataset.dragging}),b(),_(),c.btnExplode.setAttribute("aria-pressed","false"),{tick:O,updateStats:L,setSelected:x,markDiscover:M,setTourState:P,setTourShot:D,setTourProgress:I,syncAll:_,syncTime:h,syncWeather:f,syncQuality:d,syncPreset:m,syncVolume:v,syncExploded:p,syncTourButton:w,syncEngineHint:y,syncLanguageButton:g,refreshLanguage:J,toggleDiscover:E,closeDiscover:C,toggleStats:R,setUIHidden:T,showToast:A,setLoading:F,hideLoader:q,setTourStateUI:P,el:c,formatClock:Ua,phaseFor:ol,phaseLabel:al}}const Qa=i=>document.getElementById(i),ll=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0))),ki=(i,t,e)=>Math.max(t,Math.min(e,i)),zs=[{name:"Performance",dpr:.8,bypass:!0,shadow:1024,reflection:256,particles:0},{name:"Balanced",dpr:1.25,bypass:!1,shadow:2048,reflection:512,particles:1},{name:"Cinematic",dpr:2,bypass:!1,shadow:4096,reflection:768,particles:2}],Re=new URLSearchParams(location.search),Fa=Re.has("quality")?ki(parseInt(Re.get("quality"),10)||0,0,2):null;wM(Re.get("lang"));function cl(i,t){const e=Qa("loaderFill"),n=Qa("loaderNote");e&&(e.style.width=i+"%"),n&&t&&(n.textContent=t)}function fc(i,t){console.error("[Aurelia]",i,t||"");const e=Qa("loader");e&&(e.innerHTML=`<div class="loader-inner"><p class="loader-kicker">${Zt("loader.failKicker")}</p><h1 class="loader-title" style="font-size:42px;letter-spacing:.08em">${Zt("loader.failTitle")}</h1>
      <p class="loader-sub" style="max-width:540px;font-style:normal;font-size:16px;line-height:1.5">${i}</p>
      <p class="loader-note" style="margin-top:18px">${Zt("loader.failHint")}</p></div>`,e.style.opacity="1",e.style.visibility="visible"),document.body.classList.remove("is-loading")}async function CM(){const i=Qa("scene");let t;try{t=new A2({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1,alpha:!1})}catch(S){fc(Zt("loader.webgl"),S);return}if(!t.capabilities.isWebGL2){fc(Zt("loader.webgl2"));return}cl(14,Zt("loader.note1")),await ll(),t.outputColorSpace=Ve,t.toneMapping=mc,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=Dd,t.shadowMap.autoUpdate=!1,t.info.autoReset=!1,t.setPixelRatio(1),t.setSize(window.innerWidth,window.innerHeight,!1);let e="WebGL 2";try{const S=t.getContext(),Y=S.getExtension("WEBGL_debug_renderer_info");Y?e=String(S.getParameter(Y.UNMASKED_RENDERER_WEBGL)):e=String(S.getParameter(S.RENDERER))}catch{}const n=/swiftshader|llvmpipe|software|basic render/i.test(e),s=e.replace(/^ANGLE \(/,"").replace(/\)$/,"").split(",").slice(0,2).join(" · ").slice(0,42);e=n?Zt("stats.rendererSoftware"):s;const o=new iu,a=new yn(42,window.innerWidth/window.innerHeight,.1,2400),r=P2(),l={time:17.4,cycleSpeed:.15,weather:"clear",wind:.55,engineSpeed:1,animSpeed:1,exploded:!1,explodeAmount:0,exposure:1,quality:1,volume:.65,muted:!1,uiHidden:!1,statsOpen:!1,discoverOpen:!1,tourActive:!1,selectedId:null,preset:"hero",dprScale:1,resolution:""};if(Re.has("time")&&(l.time=(parseFloat(Re.get("time"))%24+24)%24),Re.has("weather")&&D2.some(S=>S.id===Re.get("weather"))&&(l.weather=Re.get("weather")),Re.has("wind")&&(l.wind=ki(parseFloat(Re.get("wind"))||0,0,1)),Re.has("exploded")&&(l.exploded=Re.get("exploded")==="1"||Re.get("exploded")==="true"),r.windLevel=l.wind,r.setWeather(l.weather),Re.has("weather")){for(const S of["cloud","rain","snow","fog","sunMul","ambMul","windMul"])r.wCur[S]=r.wTargets[S];r.cloudCover=r.wCur.cloud,r.rain=r.wCur.rain,r.snow=r.wCur.snow,r.fogAmount=r.wCur.fog,r.wetness=ki(r.rain+r.cloudCover*.18,0,1),r.snowCover=r.snow>.15?ki(r.snow,0,1):0}r.update(0,l.time),r.time=l.time;const c=V2(),u=Fa!==null?Fa:n?0:1;l.quality=u,cl(34,Zt("loader.note2")),await ll();const h=tM(o,t,r,c,{quality:u,shadowSize:zs[u].shadow,reflectionSize:zs[u].reflection});l.exploded&&(h.engine.state.exploded=1,h.engine.state.explodedTarget=1,h.engine.applyExploded()),cl(76,Zt("loader.note3")),await ll();const f=uM(t,o,a);let d=null,m=null,v=!1;const g={started:!1,freshStart:!1},p={getTime:()=>l.time,setTime:S=>{l.time=(S%24+24)%24,r.time=l.time,d&&d.syncTime()},getAirship:S=>h.transport.airships[S]?.root,onTourShot:(S,Y)=>{d&&d.setTourShot(S,Y.title,Y.subtitle,Xn.length)}},w=new hM(a,i,{hooks:p,onUserInteract:()=>{},onFocusChange:S=>{},onTweenEnd:S=>{S&&h.selectablesById[S]&&d&&d.markDiscover(S)},onTourStateChange:()=>{l.tourActive=w.tour.active,d&&d.setTourState()},onTourEnd:S=>{l.tourActive=!1,d&&(d.setTourState(),d.setTourProgress(0),S?d.showToast(Zt("toast.tourComplete"),3200):d.showToast(Zt("toast.tourStopped"),1800)),d?.syncPreset(null),l.preset=null},onReset:()=>{}});try{m=mM()}catch(S){console.warn("[Aurelia] Audio unavailable",S)}function _(){const S=zs[l.quality],Y=Math.min(window.devicePixelRatio||1,S.dpr),ot=Math.max(.5,Y*l.dprScale);t.setPixelRatio(ot),t.setSize(window.innerWidth,window.innerHeight,!1),f.setSize(window.innerWidth,window.innerHeight),l.resolution=`${t.domElement.width}×${t.domElement.height} @${ot.toFixed(2)}`}function y(S,Y=!1){S=ki(S,0,2),l.quality=S;const ot=zs[S];l.dprScale=1,h.applyQuality(S),f.setQuality(S),f.setBypass(ot.bypass),_(),d&&d.syncQuality(),t.shadowMap.needsUpdate=!0,!Y&&d&&d.showToast(Zt("toast.quality",{q:Zt("quality."+S),bypass:ot.bypass?Zt("toast.qualityBypass"):""}),2e3)}function E(){const S=window.innerWidth,Y=window.innerHeight;a.aspect=S/Y,a.updateProjectionMatrix(),t.setPixelRatio(t.getPixelRatio()),t.setSize(S,Y,!1),f.setSize(S,Y),l.resolution=`${t.domElement.width}×${t.domElement.height} @${t.getPixelRatio().toFixed(2)}`}window.addEventListener("resize",E),window.addEventListener("orientationchange",()=>setTimeout(E,120));const C=new Vf,R=new wt,T=new Set(["engine","turbines","pistons","clockwork"]);let A=null;function b(S){const Y=h.selectablesById[S];if(!Y)return null;if(Y.focus?.follow)try{const rt=Y.focus.follow();if(rt)return rt.clone?rt.clone():new Z(rt.x,rt.y,rt.z)}catch{}const ot=Y.focus?.position||[0,0,0];return new Z(ot[0],ot[1],ot[2])}function x(S,Y=null,ot={}){const rt=h.selectablesById[S];if(!rt)return!1;l.tourActive&&L(),document.body.classList.remove("controls-open"),l.selectedId=S;const ut=T.has(S)?.62:S==="airship"||S==="train"?.55:.95;return h.highlight.setHighlight(Y||b(S),ut),d.setSelected(S),d.closeDiscover(),ot.immediate?D(S):w.focusOn(rt.focus,{id:S}),!0}function M(){l.selectedId=null,h.highlight.setHighlight(null),d&&d.setSelected(null)}function P(S=!1){M(),S&&w.back()}function D(S){const Y=h.selectablesById[S];if(!Y)return;const ot=Y.focus||{},rt=b(S),ut=ot.distance??30,Rt=ot.azimuth!==void 0?ot.azimuth:w.theta+.35,Et=ot.height!==void 0?Math.acos(ki(ot.height/ut,-.95,.95)):w.phi;w.setSphericalImmediate({target:[rt.x,rt.y,rt.z],radius:ut,theta:Rt,phi:Et,fov:ot.fov??45}),ot.follow&&(w.followFn=ot.follow,w.focusId=S),l.preset=null,d?.syncPreset(null)}i.addEventListener("pointerdown",S=>{A=S.button===0?{x:S.clientX,y:S.clientY,t:performance.now()}:null}),i.addEventListener("pointerup",S=>{if(!A||S.button!==0){A=null;return}const Y=Math.hypot(S.clientX-A.x,S.clientY-A.y),ot=performance.now()-A.t;if(A=null,Y>6||ot>600||!v)return;const rt=i.getBoundingClientRect();R.x=(S.clientX-rt.left)/rt.width*2-1,R.y=-((S.clientY-rt.top)/rt.height)*2+1,C.setFromCamera(R,a);let ut=null;try{ut=C.intersectObjects(h.pickMeshes,!1)[0]||null}catch(Rt){console.warn("pick failed",Rt)}ut&&ut.object.userData._pickId?x(ut.object.userData._pickId,ut.point):l.selectedId&&P(!1)});function I(){l.tourActive||(M(),d.closeDiscover(),d.toggleStats(!1),document.body.classList.remove("controls-open"),w.startTour(),l.tourActive=w.tour.active,l.preset=null,d.syncPreset(null),d.setTourState(),d.setTourShot(0,Xn[0].title,Xn[0].subtitle,Xn.length))}function L(){w.stopTour(),l.tourActive=!1,d.setTourState(),d.syncPreset(null)}function O(){l.tourActive||w.tour.active?L():I()}function F(){if(!(!v||!m||g.started))try{m.start(),m.setVolume(l.volume),m.setMuted(l.muted),g.started=!0,g.freshStart=!0,m.context&&m.context.state==="suspended"&&m.context.resume()}catch(S){console.warn("[Aurelia] Could not start audio",S)}}const q=S=>{S.type==="keydown"&&S.key==="Tab"||F()};window.addEventListener("pointerdown",q,!0),window.addEventListener("keydown",q,!0);const J={state:l,env:r,world:h,rig:w,post:f,renderer:t,camera:a,scene:o,domElement:i,seed:pn,engineBaseOmega:Ja,audioState:g,setTime:S=>{l.time=(S%24+24)%24,r.time=l.time,r.update(0,l.time),d.syncTime()},setWeather:S=>{l.weather=S,r.setWeather(S),d.showToast(Zt("toast.weather."+S)||S,1800)},setLanguage:S=>hc(S),toggleLanguage:()=>Rd(),setQuality:S=>y(S),toggleExplode:()=>{l.exploded=!l.exploded,d.syncExploded(),l.exploded&&d.showToast(Zt("toast.explode"),2400)},setVolume:S=>{m&&m.setVolume(S)},setMuted:S=>{l.muted=S,m&&m.setMuted(S),d.syncVolume()},toggleMute:(S=!1)=>{if(S&&g.freshStart){g.freshStart=!1,l.muted=!1,m&&(m.setMuted(!1),m.setVolume(l.volume)),d.showToast(Zt("toast.soundOn"),1200),d.syncVolume();return}l.muted=!l.muted,m&&g.started&&m.setMuted(l.muted),l.muted?d.showToast(Zt("toast.soundMuted"),1200):(F(),d.showToast(Zt("toast.soundOn"),1200)),d.syncVolume()},toggleFullscreen:()=>{const S=document;S.fullscreenElement?S.exitFullscreen?.():(S.documentElement.requestFullscreen?.()||Promise.reject(new Error("unsupported"))).catch(()=>d.showToast(Zt("toast.fullscreen"),2e3))},capture:()=>{nt=!0},setPreset:S=>{Jn[S]&&(l.tourActive&&L(),M(),w.setPreset(S),l.preset=S,d.syncPreset(S),document.body.classList.remove("controls-open"))},select:S=>x(S),deselect:()=>P(!0),back:()=>{w.back()?M():d.showToast(Zt("toast.noPrev"),1600)},refocus:()=>{if(!l.selectedId)return;const S=h.selectablesById[l.selectedId],Y=w.prevView;w.focusOn(S.focus,{id:l.selectedId}),w.prevView=Y,h.highlight.setHighlight(b(l.selectedId),T.has(l.selectedId)?.62:.95)},toggleTour:O,startTour:I,stopTour:L,reset:()=>{l.tourActive&&L(),w.reset(),l.preset="hero",d.syncPreset("hero"),l.time=17.4,r.time=17.4,r.setWeather("clear"),l.weather="clear",l.wind=.55,r.windLevel=.55,l.cycleSpeed=.15,l.engineSpeed=1,l.animSpeed=1,l.exploded=!1,l.exposure=1,l.volume=.65,l.muted=!1,m&&(m.setVolume(l.volume),m.setMuted(!1)),M(),w.prevView=null,d.closeDiscover(),d.toggleStats(!1),d.syncAll(),d.showToast(Zt("toast.reset"),2e3)}};d=EM(J),l.dprScale=1,Fa!==null?y(u,!0):(h.applyQuality(u),f.setQuality(u),f.setBypass(zs[u].bypass),_()),Re.has("ui")&&Re.get("ui")==="0"&&d.setUIHidden(!0),Re.has("cam")&&Jn[Re.get("cam")]&&(w.setViewImmediate(Re.get("cam")),l.preset=Re.get("cam"),d.syncPreset(l.preset)),Re.has("select")&&h.selectablesById[Re.get("select")]&&x(Re.get("select"),null,{immediate:!0}),Re.has("nofx")&&Re.get("nofx")==="1"&&f.setBypass(!0),d.syncExploded();let N=performance.now(),X=0,tt=0,nt=!1,pt=0,j=0,k=0,$=0,H=0,G=0;const B={fps:0,frameMs:0,drawCalls:0,triangles:0,objects:h.stats.worldMeshes,geometries:0,textures:0,preset:Zt("quality."+l.quality),resolution:l.resolution||"—",renderer:e},et=h.stats.worldMeshes+h.clouds.meshes.length+1,z={fps:0,frameMs:0,drawCalls:0,triangles:0,objects:et,geometries:0,textures:0,preset:Zt("quality."+l.quality),resolution:l.resolution||"—",renderer:e};function K(S,Y={}){const ot=S==="zh"?"zh":"en";if(c.setLanguage(ot),bM(h.selectables,ot),TM(Xn,ot),e=n?Zt("stats.rendererSoftware"):s,B.preset=Zt("quality."+l.quality),B.renderer=e,Object.assign(z,B),w.tour.active&&w.tourState){const rt=Xn[w.tourState.index]||Xn[0];rt&&(w.tourState.title=rt.title,w.tourState.subtitle=rt.subtitle)}return d&&(d.refreshLanguage(),Y.announce&&d.showToast(Zt("toast.lang"),1800)),ot}xM((S,Y)=>K(S,Y)),K(sl(),{announce:!1});const it=!n&&Fa===null;let st=0,lt=0,ct=0;function ft(S){if(!it||(ct+=S,ct<5)||(st+=S,lt++,st<3.2))return;const Y=st/lt*1e3;st=0,lt=0;let ot=!1;Y>30&&l.dprScale>.64?(l.dprScale=Math.max(.6,l.dprScale*.86),ot=!0):Y<15.2&&l.dprScale<1&&(l.dprScale=Math.min(1,l.dprScale*1.08),ot=!0,l.dprScale>.985&&(l.dprScale=1)),ot&&_()}function mt(){try{const S=i.toDataURL("image/png"),Y=document.createElement("a"),ot=new Date,rt=`${ot.getFullYear()}${String(ot.getMonth()+1).padStart(2,"0")}${String(ot.getDate()).padStart(2,"0")}-${String(ot.getHours()).padStart(2,"0")}${String(ot.getMinutes()).padStart(2,"0")}${String(ot.getSeconds()).padStart(2,"0")}`;Y.download=`aurelia-${rt}.png`,Y.href=S,document.body.appendChild(Y),Y.click(),Y.remove(),d&&d.showToast(Zt("toast.shotOk"),2e3)}catch(S){console.warn("screenshot failed",S),d&&d.showToast(Zt("toast.shotFail"),2e3)}}const yt=new Z(Ys.x,Ys.y+3,Ys.z);function bt(S){requestAnimationFrame(bt);const Y=Math.max(1e-4,(S-N)/1e3);N=S;const ot=Math.min(Y,.25),rt=Math.min(Y,.1);if(X+=rt,tt++,w.update(rt,X),w.tourState.active&&d.setTourProgress(w.tourState.progress),l.tourActive||(l.time=(l.time+l.cycleSpeed*rt)%24),r.windLevel=l.wind,r.setWeather(l.weather),r.update(rt,l.time),t.toneMappingExposure=r.exposure*l.exposure,h.update(rt,X,{engineSpeed:l.engineSpeed,animSpeed:l.animSpeed,exploded:l.exploded?1:0,camera:a,height:window.innerHeight}),l.explodeAmount=h.engine.state.exploded,l.windLevel=l.wind,l.selectedId){const Rt=h.selectablesById[l.selectedId];if(Rt&&Rt.focus&&Rt.focus.follow)try{const Et=Rt.focus.follow();Et&&h.highlight.setHighlight(Et,l.selectedId==="airship"||l.selectedId==="train"?.55:.62)}catch{}}if(m&&g.started)try{m.update(rt,X,{env:r,camera:a,engineSpeed:l.engineSpeed,animSpeed:l.animSpeed,airships:h.transport.airships,waterfallPos:yt})}catch(Rt){console.warn("audio update failed",Rt),g.started=!1}f.update(rt,X,r,w,a);const ut=l.quality===0?3:l.quality===1?2:1;(tt-1)%ut===0&&(t.shadowMap.needsUpdate=!0),t.info.reset(),f.render(rt),nt&&(nt=!1,mt()),pt+=Y,j++,$+=Y,H++,pt>=.5&&(k=j/pt,pt=0,j=0,G=$/H*1e3,$=0,H=0,B.fps=k,B.frameMs=G,B.drawCalls=t.info.render.calls,B.triangles=t.info.render.triangles,B.geometries=t.info.memory.geometries,B.textures=t.info.memory.textures,B.objects=et,B.preset=Zt("quality."+l.quality),B.resolution=l.resolution||"—",B.renderer=e,Object.assign(z,B)),d.tick(rt),d.updateStats(ot,z),ft(ot),!v&&tt>=2&&(v=!0,d.hideLoader(),V&&(V.ready=!0),Re.get("tour")==="1"&&setTimeout(()=>{v&&I()},700))}const V={ready:!1,get audioStarted(){return g.started},state:l,env:r,world:h,rig:w,post:f,camera:a,scene:o,renderer:t,QUALITY:zs,TOUR_SHOTS:Xn,PRESETS:Jn,get ui(){return d},get audio(){return m},ctx:J,get lang(){return sl()},setLanguage:S=>hc(S),toggleLanguage:()=>Rd(),measured:z,setTime:S=>{J.setTime(S)},setWeather:S=>{l.weather=S,r.setWeather(S)},setWeatherInstant:S=>{l.weather=S,r.setWeather(S);for(const Y of["cloud","rain","snow","fog","sunMul","ambMul","windMul"])r.wCur[Y]=r.wTargets[Y];r.cloudCover=r.wCur.cloud,r.rain=r.wCur.rain,r.snow=r.wCur.snow,r.fogAmount=r.wCur.fog,r.wetness=ki(r.rain+r.cloudCover*.18,0,1),r.snowCover=r.snow>.15?ki(r.snow,0,1):0,d.syncWeather&&d.syncWeather()},setQuality:S=>y(S,!0),setPreset:S=>{J.setPreset(S)},jumpTo:S=>{Jn[S]&&(l.tourActive&&L(),w.setViewImmediate(S),l.preset=S,d.syncPreset(S),M())},jumpToFocus:S=>{D(S)},select:S=>x(S),selectImmediate:S=>x(S,null,{immediate:!0}),deselect:()=>{M(),w.prevView=null},toggleExplode:()=>J.toggleExplode(),setExploded:S=>{l.exploded=!!S,d.syncExploded()},setExplodedImmediate:S=>{l.exploded=S>=.5,d.syncExploded(),h.engine.state.exploded=S,h.engine.state.explodedTarget=S,h.engine.applyExploded()},startTour:()=>I(),stopTour:()=>L(),toggleTour:()=>O(),hideUI:S=>d.setUIHidden(!!S),snapshot:()=>({lang:sl(),time:l.time,weather:l.weather,wind:l.wind,engineSpeed:l.engineSpeed,animSpeed:l.animSpeed,exploded:l.exploded,explodeAmount:l.explodeAmount,quality:l.quality,preset:l.preset,selectedId:l.selectedId,tourActive:l.tourActive,uiHidden:l.uiHidden,fps:z.fps,frameMs:z.frameMs,drawCalls:z.drawCalls,triangles:z.triangles,objects:z.objects,geometries:z.geometries,textures:z.textures,resolution:z.resolution,renderer:z.renderer,camera:{pos:a.position.toArray(),target:w.target.toArray(),radius:w.radius,theta:w.theta,phi:w.phi},engine:{speed:h.engine.state.speed,rpm:h.engine.state.speed*Ja*60/(Math.PI*2),exploded:h.engine.state.exploded},gearAngles:h.engine.gears.map(S=>({id:S.id,teeth:S.teeth,ratio:S.ratio,angle:S.pivot.rotation.z})),rigMode:w.mode}),captureNow:()=>{mt()},canvas:i,camera:a};window.__aurelia=V,N=performance.now(),requestAnimationFrame(bt),window.addEventListener("load",()=>setTimeout(E,60))}CM().catch(i=>fc(Zt("loader.unexpected"),i));
