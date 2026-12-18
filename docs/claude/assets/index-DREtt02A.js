(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,M=33777,N=33778,te=33779,P=35840,ne=35841,F=35842,re=35843,ie=36196,ae=37492,oe=37496,se=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,et=36495,tt=36283,nt=36284,rt=36285,it=36286,at=2300,ot=2301,I=2302,st=2303,ct=2400,lt=2401,L=2402,ut=3200,dt=`srgb`,ft=`srgb-linear`,pt=`linear`,mt=`srgb`,ht=7680,gt=35044,_t=35048,vt=2e3;function yt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function bt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function St(){let e=xt(`canvas`);return e.style.display=`block`,e}var Ct={};function wt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Et(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function en(...e){let t=e.join(` `);t in Ct||(Ct[t]=!0,R(...e))}function tn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var nn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},an=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),on=1234567,sn=Math.PI/180,cn=180/Math.PI;function ln(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(an[e&255]+an[e>>8&255]+an[e>>16&255]+an[e>>24&255]+`-`+an[t&255]+an[t>>8&255]+`-`+an[t>>16&15|64]+an[t>>24&255]+`-`+an[n&63|128]+an[n>>8&255]+`-`+an[n>>16&255]+an[n>>24&255]+an[r&255]+an[r>>8&255]+an[r>>16&255]+an[r>>24&255]).toLowerCase()}function un(e,t,n){return Math.max(t,Math.min(n,e))}function dn(e,t){return(e%t+t)%t}function fn(e,t,n){return(1-n)*e+n*t}function pn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function mn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function hn(e,t){if(t.constructor===Float32Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function gn(e,t){if(t.constructor===Float32Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var _n={DEG2RAD:sn,RAD2DEG:cn,generateUUID:ln,clamp:un,euclideanModulo:dn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:fn,damp:function(e,t,n,r){return fn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(dn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(on=e);let t=on+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*sn},radToDeg:function(e){return e*cn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:pn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:gn,denormalize:hn},z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(un(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this.z=un(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this.z=un(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yn.copy(this).projectOnVector(e),this.sub(yn)}reflect(e){return this.sub(yn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yn=new B,bn=new vn,xn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return en(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Sn.makeScale(e,t)),this}rotate(e){return en(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Sn.makeRotation(-e)),this}translate(e,t){return en(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Sn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sn=new xn,Cn=new xn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wn=new xn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Tn=function(){let e={enabled:!0,workingColorSpace:ft,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=En(e.r),e.g=En(e.g),e.b=En(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=er(e.r),e.g=er(e.g),e.b=er(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ft]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),e}();function En(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function er(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var tr,nr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=xt(`canvas`)),tr.width=e.width,tr.height=e.height;let t=tr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=En(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(En(t[e]/255)*255):t[e]=En(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},rr=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ar(r[t].image)):e.push(ar(r[t]))}else e=ar(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ar(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?nr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var or=0,sr=new B,cr=class r extends rn{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=ln(),this.name=``,this.source=new ir(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sr).x}get height(){return this.source.getSize(sr).y}get depth(){return this.source.getSize(sr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cr.DEFAULT_IMAGE=null,cr.DEFAULT_MAPPING=300,cr.DEFAULT_ANISOTROPY=1;var lr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this.z=un(this.z,e.z,t.z),this.w=un(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this.z=un(this.z,e,t),this.w=un(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ur=class extends rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lr(0,0,e,t),this.scissorTest=!1,this.viewport=new lr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new cr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},dr=class extends ur{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fr=class extends cr{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pr=class extends cr{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},V=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/mr.setFromMatrixColumn(e,0).length(),i=1/mr.setFromMatrixColumn(e,1).length(),a=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gr,e,_r)}lookAt(e,t,n){let r=this.elements;return br.subVectors(e,t),br.lengthSq()===0&&(br.z=1),br.normalize(),vr.crossVectors(n,br),vr.lengthSq()===0&&(Math.abs(n.z)===1?br.x+=1e-4:br.z+=1e-4,br.normalize(),vr.crossVectors(n,br)),vr.normalize(),yr.crossVectors(br,vr),r[0]=vr.x,r[4]=yr.x,r[8]=br.x,r[1]=vr.y,r[5]=yr.y,r[9]=br.y,r[2]=vr.z,r[6]=yr.z,r[10]=br.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*te,i[12]=a*w+o*O+s*j+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*te,i[13]=l*w+u*O+d*j+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*te,i[14]=p*w+m*O+h*j+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*te,i[15]=_*w+v*O+y*j+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=mr.set(r[0],r[1],r[2]).length(),o=mr.set(r[4],r[5],r[6]).length(),s=mr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),hr.copy(this);let c=1/a,l=1/o,u=1/s;return hr.elements[0]*=c,hr.elements[1]*=c,hr.elements[2]*=c,hr.elements[4]*=l,hr.elements[5]*=l,hr.elements[6]*=l,hr.elements[8]*=u,hr.elements[9]*=u,hr.elements[10]*=u,t.setFromRotationMatrix(hr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mr=new B,hr=new V,gr=new B(0,0,0),_r=new B(1,1,1),vr=new B,yr=new B,br=new B,xr=new V,Sr=new vn,Cr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-un(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(un(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(un(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sr.setFromEuler(this),this.setFromQuaternion(Sr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cr.DEFAULT_ORDER=`XYZ`;var wr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Tr=0,Er=new B,ei=new vn,ti=new V,ni=new B,ri=new B,ii=new B,ai=new vn,oi=new B(1,0,0),si=new B(0,1,0),ci=new B(0,0,1),li={type:`added`},ui={type:`removed`},di={type:`childadded`,child:null},fi={type:`childremoved`,child:null},pi=class e extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=ln(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new Cr,r=new vn,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new V},normalMatrix:{value:new xn}}),this.matrix=new V,this.matrixWorld=new V,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.multiply(ei),this}rotateOnWorldAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.premultiply(ei),this}rotateX(e){return this.rotateOnAxis(oi,e)}rotateY(e){return this.rotateOnAxis(si,e)}rotateZ(e){return this.rotateOnAxis(ci,e)}translateOnAxis(e,t){return Er.copy(e).applyQuaternion(this.quaternion),this.position.add(Er.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oi,e)}translateY(e){return this.translateOnAxis(si,e)}translateZ(e){return this.translateOnAxis(ci,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ni.copy(e):ni.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ri.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(ri,ni,this.up):ti.lookAt(ni,ri,this.up),this.quaternion.setFromRotationMatrix(ti),r&&(ti.extractRotation(r.matrixWorld),ei.setFromRotationMatrix(ti),this.quaternion.premultiply(ei.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Et(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null):Et(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ri,e,ii),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ri,ai,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};pi.DEFAULT_UP=new B(0,1,0),pi.DEFAULT_MATRIX_AUTO_UPDATE=!0,pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var H=class extends pi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mi={type:`move`},hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new H,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new H,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new H,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new H;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_i={h:0,s:0,l:0},vi={h:0,s:0,l:0};function yi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Tn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Tn.workingColorSpace){if(e=dn(e,1),t=un(t,0,1),n=un(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yi(i,r,e+1/3),this.g=yi(i,r,e),this.b=yi(i,r,e-1/3)}return Tn.colorSpaceToWorking(this,r),this}setStyle(e,t=dt){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=gi[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return Tn.workingToColorSpace(bi.copy(this),e),Math.round(un(bi.r*255,0,255))*65536+Math.round(un(bi.g*255,0,255))*256+Math.round(un(bi.b*255,0,255))}getHexString(e=dt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tn.workingColorSpace){Tn.workingToColorSpace(bi.copy(this),t);let n=bi.r,r=bi.g,i=bi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Tn.workingColorSpace){return Tn.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=dt){Tn.workingToColorSpace(bi.copy(this),e);let t=bi.r,n=bi.g,r=bi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(vi);let n=fn(_i.h,vi.h,t),r=fn(_i.s,vi.s,t),i=fn(_i.l,vi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new U;U.NAMES=gi;var xi=class extends pi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cr,this.environmentIntensity=1,this.environmentRotation=new Cr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new B,Ci=new B,wi=new B,Ti=new B,Ei=new B,ea=new B,ta=new B,na=new B,ra=new B,ia=new B,aa=new lr,oa=new lr,sa=new lr,ca=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Si.subVectors(r,t),Ci.subVectors(n,t),wi.subVectors(e,t);let a=Si.dot(Si),o=Si.dot(Ci),s=Si.dot(wi),c=Ci.dot(Ci),l=Ci.dot(wi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)!==null&&Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ti)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ti.x),s.addScaledVector(a,Ti.y),s.addScaledVector(o,Ti.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return aa.setScalar(0),oa.setScalar(0),sa.setScalar(0),aa.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(aa,i.x),a.addScaledVector(oa,i.y),a.addScaledVector(sa,i.z),a}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),Ci.subVectors(e,t),Si.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ei.subVectors(r,n),ea.subVectors(i,n),na.subVectors(e,n);let s=Ei.dot(na),c=ea.dot(na);if(s<=0&&c<=0)return t.copy(n);ra.subVectors(e,r);let l=Ei.dot(ra),u=ea.dot(ra);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ei,a);ia.subVectors(e,i);let f=Ei.dot(ia),p=ea.dot(ia);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ea,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ei,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},la=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(da.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(da.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=da.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,da):da.fromBufferAttribute(r,t),da.applyMatrix4(e.matrixWorld),this.expandByPoint(da);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,da),da.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),ba.subVectors(this.max,ya),pa.subVectors(e.a,ya),ma.subVectors(e.b,ya),ha.subVectors(e.c,ya),ga.subVectors(ma,pa),_a.subVectors(ha,ma),va.subVectors(pa,ha);let t=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-va.z,va.y,ga.z,0,-ga.x,_a.z,0,-_a.x,va.z,0,-va.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-va.y,va.x,0];return!Ca(t,pa,ma,ha,ba)||(t=[1,0,0,0,1,0,0,0,1],!Ca(t,pa,ma,ha,ba))?!1:(xa.crossVectors(ga,_a),t=[xa.x,xa.y,xa.z],Ca(t,pa,ma,ha,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,da).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(da).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ua)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ua=[new B,new B,new B,new B,new B,new B,new B,new B],da=new B,fa=new la,pa=new B,ma=new B,ha=new B,ga=new B,_a=new B,va=new B,ya=new B,ba=new B,xa=new B,Sa=new B;function Ca(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sa.fromArray(e,a);let o=i.x*Math.abs(Sa.x)+i.y*Math.abs(Sa.y)+i.z*Math.abs(Sa.z),s=t.dot(Sa),c=n.dot(Sa),l=r.dot(Sa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wa=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function Ta(e){Math.abs(e)>65504&&R(`DataUtils.toHalfFloat(): Value out of range.`),e=un(e,-65504,65504),wa.floatView[0]=e;let t=wa.uint32View[0],n=t>>23&511;return wa.baseTable[n]+((t&8388607)>>wa.shiftTable[n])}function Ea(e){let t=e>>10;return wa.uint32View[0]=wa.mantissaTable[wa.offsetTable[t]+(e&1023)]+wa.exponentTable[t],wa.floatView[0]}var eo=class{static toHalfFloat(e){return Ta(e)}static fromHalfFloat(e){return Ea(e)}},to=new B,no=new z,ro=0,io=class extends rn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ro++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:mn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix4(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyNormalMatrix(e),this.setXYZ(t,to.x,to.y,to.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.transformDirection(e),this.setXYZ(t,to.x,to.y,to.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.array):Math.round(e*t)}},ao=class extends io{constructor(e,t,n){super(new Uint16Array(e),t,n)}},oo=class extends io{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends io{constructor(e,t,n){super(new Float32Array(e),t,n)}},so=new la,co=new B,lo=new B,uo=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?so.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(co,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(lo)),this.expandByPoint(co.copy(e.center).sub(lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fo=0,po=new V,mo=new pi,ho=new B,go=new la,_o=new la,vo=new B,yo=class e extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fo++}),this.uuid=ln(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(yt(e)?oo:ao)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new xn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return po.makeRotationFromQuaternion(e),this.applyMatrix4(po),this}rotateX(e){return po.makeRotationX(e),this.applyMatrix4(po),this}rotateY(e){return po.makeRotationY(e),this.applyMatrix4(po),this}rotateZ(e){return po.makeRotationZ(e),this.applyMatrix4(po),this}translate(e,t,n){return po.makeTranslation(e,t,n),this.applyMatrix4(po),this}scale(e,t,n){return po.makeScale(e,t,n),this.applyMatrix4(po),this}lookAt(e){return mo.lookAt(e),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Et(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];go.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(this.boundingBox.min,go.min),this.boundingBox.expandByPoint(vo),vo.addVectors(this.boundingBox.max,go.max),this.boundingBox.expandByPoint(vo)):(this.boundingBox.expandByPoint(go.min),this.boundingBox.expandByPoint(go.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Et(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Et(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(go.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(go.min,_o.min),go.expandByPoint(vo),vo.addVectors(go.max,_o.max),go.expandByPoint(vo)):(go.expandByPoint(_o.min),go.expandByPoint(_o.max))}go.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)vo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(vo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)vo.fromBufferAttribute(a,t),o&&(ho.fromBufferAttribute(e,t),vo.add(ho)),r=Math.max(r,n.distanceToSquared(vo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Et(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Et(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new io(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new io(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vo.fromBufferAttribute(e,t),vo.normalize(),e.setXYZ(t,vo.x,vo.y,vo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new io(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},bo=new B,xo=new B,So=new xn,Co=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=bo.subVectors(n,t).cross(xo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(bo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||So.getNormalMatrix(e),r=this.coplanarPoint(bo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wo=0,To=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=ln(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Co().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Eo=new B,es=new B,ts=new B,ns=new B,rs=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Eo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Eo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Eo.copy(this.origin).addScaledVector(this.direction,t),Eo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){es.copy(e).add(t).multiplyScalar(.5),ts.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(es);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ts),o=ns.dot(this.direction),s=-ns.dot(ts),c=ns.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(es).addScaledVector(ts,d),f}intersectSphere(e,t){if(e.radius<0)return null;Eo.subVectors(e.center,this.origin);let n=Eo.dot(this.direction),r=Eo.dot(Eo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Eo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,te=C/w,P=1/w,ne=T-N*D,F=E-te*D,re=O-N*A,ie=k-te*A,ae=ee-N*M,oe=j-te*M,se=ae*ie-oe*re,ce=ne*oe-F*ae,le=re*F-ie*ne;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=P*(se*D+ce*A+le*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},is=class extends To{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},as=new V,os=new rs,ss=new uo,cs=new B,ls=new B,us=new B,ds=new B,fs=new B,ps=new B,ms=new B,hs=new B,gs=class extends pi{constructor(e=new yo,t=new is){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ps.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(fs.fromBufferAttribute(s,e),a?ps.addScaledVector(fs,r):ps.addScaledVector(fs.sub(t),r))}t.add(ps)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ss.copy(n.boundingSphere),ss.applyMatrix4(i),os.copy(e.ray).recast(e.near),ss.containsPoint(os.origin)===!1&&(os.intersectSphere(ss,cs)===null||os.origin.distanceToSquared(cs)>(e.far-e.near)**2)||(as.copy(i).invert(),os.copy(e.ray).applyMatrix4(as),(n.boundingBox===null||os.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _s(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hs.copy(s),hs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hs);return c<n.near||c>n.far?null:{distance:c,point:hs.clone(),object:e}}function vs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ls),e.getVertexPosition(c,us),e.getVertexPosition(l,ds);let u=_s(e,t,n,r,ls,us,ds,ms);if(u){let e=new B;ca.getBarycoord(ms,ls,us,ds,e),i&&(u.uv=ca.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=ca.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=ca.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};ca.getNormal(ls,us,ds,t.normal),u.face=t,u.barycoord=e}return u}var ys=class extends cr{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bs=class extends io{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new V,Ss=new V,Cs=[],ws=new la,Ts=new V,Es=new gs,ec=new uo,tc=class extends gs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ts)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new la),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),ws.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(ws)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new uo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),ec.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(ec)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ec.copy(this.boundingSphere),ec.applyMatrix4(n),e.ray.intersectsSphere(ec)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xs),Ss.multiplyMatrices(n,xs),Es.matrixWorld=Ss,Es.raycast(e,Cs);for(let e=0,n=Cs.length;e<n;e++){let n=Cs[e];n.instanceId=i,n.object=this,t.push(n)}Cs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ys(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nc=new uo,rc=new z(.5,.5),ic=new B,ac=class{constructor(e=new Co,t=new Co,n=new Co,r=new Co,i=new Co,a=new Co){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nc)}intersectsSprite(e){return nc.center.set(0,0,0),nc.radius=.7071067811865476+rc.distanceTo(e.center),nc.applyMatrix4(e.matrixWorld),this.intersectsSphere(nc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ic.x=r.normal.x>0?e.max.x:e.min.x,ic.y=r.normal.y>0?e.max.y:e.min.y,ic.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ic)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oc=new V,sc=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];oc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ac),n[e].setFromProjectionMatrix(oc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ac),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},cc=class extends To{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lc=new B,uc=new B,dc=new V,fc=new rs,pc=new uo,mc=new B,hc=new B,gc=class extends pi{constructor(e=new yo,t=new cc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)lc.fromBufferAttribute(t,e-1),uc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=lc.distanceTo(uc);e.setAttribute(`lineDistance`,new W(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(r),pc.radius+=i,e.ray.intersectsSphere(pc)===!1)return;dc.copy(r).invert(),fc.copy(e.ray).applyMatrix4(dc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=_c(this,e,fc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=_c(this,e,fc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=_c(this,e,fc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=_c(this,e,fc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function _c(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(lc.fromBufferAttribute(s,i),uc.fromBufferAttribute(s,a),n.distanceSqToSegment(lc,uc,mc,hc)>r)return;mc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(mc);if(!(c<t.near||c>t.far))return{distance:c,point:hc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var vc=new B,yc=new B,bc=class extends gc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)vc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+vc.distanceTo(yc);e.setAttribute(`lineDistance`,new W(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},xc=class extends cr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sc=class extends cr{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cc=class extends Sc{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wc=class extends cr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tc=class e extends yo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ec=class e extends yo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},el=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new V;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(un(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(un(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},tl=class extends el{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nl=class extends tl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function rl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var il=new B,al=new B,ol=new rl,sl=new rl,cl=new rl,ll=class extends el{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(al.subVectors(r[0],r[1]).add(r[0]),c=al);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(il.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=il),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ol.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),sl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),cl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ol.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),sl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),cl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ol.calc(s),sl.calc(s),cl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ul(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function dl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function fl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var pl=class extends el{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(fl(e,r.x,i.x,a.x,o.x),fl(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ml=class extends el{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(fl(e,r.x,i.x,a.x,o.x),fl(e,r.y,i.y,a.y,o.y),fl(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hl=class extends el{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends el{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends el{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(dl(e,r.x,i.x,a.x),dl(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends el{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(dl(e,r.x,i.x,a.x),dl(e,r.y,i.y,a.y),dl(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends el{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ul(o,s.x,c.x,l.x,u.x),ul(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},bl=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:ll,CubicBezierCurve:pl,CubicBezierCurve3:ml,EllipseCurve:tl,LineCurve:hl,LineCurve3:gl,QuadraticBezierCurve:_l,QuadraticBezierCurve3:vl,SplineCurve:yl}),xl=class extends el{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new bl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new bl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Sl=class extends xl{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new hl(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new _l(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new pl(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new yl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new tl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Cl=class extends Sl{constructor(e){super(e),this.uuid=ln(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Sl().fromJSON(n))}return this}};function wl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Tl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=au(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return eu(a,o,n,s,c,l,0),o}function Tl(e,t,n,r,i){let a;if(i===nd(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Eu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Eu(i/r|0,e[i],e[i+1],a);return a&&vu(a,a.next)&&(ed(a),a=a.next),a}function El(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(vu(n,n.next)||_u(n.prev,n,n.next)===0)){if(ed(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function eu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&uu(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?nu(e,r,i,a):tu(e))t.push(c.i,e.i,l.i),ed(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=ru(El(e),t),eu(e,t,n,r,i,a,2)):o===2&&iu(e,t,n,r,i,a):eu(El(e),t,n,r,i,a,1);break}}}function tu(e){let t=e.prev,n=e,r=e.next;if(_u(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&hu(i,s,a,c,o,l,m.x,m.y)&&_u(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function nu(e,t,n,r){let i=e.prev,a=e,o=e.next;if(_u(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=fu(p,m,t,n,r),v=fu(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&hu(s,u,c,d,l,f,y.x,y.y)&&_u(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&hu(s,u,c,d,l,f,b.x,b.y)&&_u(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&hu(s,u,c,d,l,f,y.x,y.y)&&_u(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&hu(s,u,c,d,l,f,b.x,b.y)&&_u(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ru(e,t){let n=e;do{let r=n.prev,i=n.next.next;!vu(r,i)&&yu(r,n,n.next,i)&&Cu(r,i)&&Cu(i,r)&&(t.push(r.i,n.i,i.i),ed(n),ed(n.next),n=e=i),n=n.next}while(n!==e);return El(n)}function iu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&gu(o,e)){let s=Tu(o,e);o=El(o,o.next),s=El(s,s.next),eu(o,t,n,r,i,a,0),eu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function au(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Tl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(pu(o))}i.sort(ou);for(let e=0;e<i.length;e++)n=su(i[e],n);return n}function ou(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function su(e,t){let n=cu(e,t);if(!n)return t;let r=Tu(n,e);return El(r,r.next),El(n,n.next)}function cu(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(vu(e,n))return n;do{if(vu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&mu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Cu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&lu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function lu(e,t){return _u(e.prev,e,t.prev)<0&&_u(t.next,e,e.next)<0}function uu(e,t,n,r){let i=e;do i.z===0&&(i.z=fu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,du(i)}function du(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function fu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function pu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function mu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function hu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&mu(e,t,n,r,i,a,o,s)}function gu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Su(e,t)&&(Cu(e,t)&&Cu(t,e)&&wu(e,t)&&(_u(e.prev,e,t.prev)||_u(e,t.prev,t))||vu(e,t)&&_u(e.prev,e,e.next)>0&&_u(t.prev,t,t.next)>0)}function _u(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function vu(e,t){return e.x===t.x&&e.y===t.y}function yu(e,t,n,r){let i=xu(_u(e,t,n)),a=xu(_u(e,t,r)),o=xu(_u(n,r,e)),s=xu(_u(n,r,t));return!!(i!==a&&o!==s||i===0&&bu(e,n,t)||a===0&&bu(e,r,t)||o===0&&bu(n,e,r)||s===0&&bu(n,t,r))}function bu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function xu(e){return e>0?1:e<0?-1:0}function Su(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&yu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Cu(e,t){return _u(e.prev,e,e.next)<0?_u(e,t,e.next)>=0&&_u(e,e.prev,t)>=0:_u(e,t,e.prev)<0||_u(e,e.next,t)<0}function wu(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Tu(e,t){let n=td(e.i,e.x,e.y),r=td(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Eu(e,t,n,r){let i=td(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ed(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function td(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nd(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var rd=class{static triangulate(e,t,n=2){return wl(e,t,n)}},id=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ad(e),od(n,e);let a=e.length;t.forEach(ad);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,od(n,t[e]);let o=rd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ad(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function od(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var sd=class e extends yo{constructor(e=new Cl([new z(.5,.5),new z(-.5,.5),new z(-.5,-.5),new z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new W(r,3)),this.setAttribute(`uv`,new W(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?cd:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new B,b=new B,x=new B}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!id.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];id.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||Et(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new z(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new z(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],M,N=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);j.push(M),N=N.concat(M)}let te;if(p===0)te=id.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=id.triangulateShape(e,t)}let P=te.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<P;e++){let n=te[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<P;e++){let n=te[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<P;e++){let t=te[e];ie(t[2],t[1],t[0])}for(let e=0;e<P;e++){let t=te[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;F(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];F(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function F(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function ae(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ld(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new bl[i.type]().fromJSON(i)),new e(r,t.options)}},cd={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new z(a,o),new z(s,c),new z(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new z(o,1-c),new z(l,1-d),new z(f,1-m),new z(h,1-_)]:[new z(s,1-c),new z(u,1-d),new z(p,1-m),new z(g,1-_)]}};function ld(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ud=class e extends yo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},dd=class e extends yo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function fd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(md(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(md(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function pd(e){let t={};for(let n=0;n<e.length;n++){let r=fd(e[n]);for(let e in r)t[e]=r[e]}return t}function md(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function hd(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function gd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Tn.workingColorSpace}var _d={clone:fd,merge:pd},vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bd=class extends To{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fd(e.uniforms),this.uniformsGroups=hd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new lr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new xn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new V().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xd=class extends bd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Sd=class extends To{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cd=class extends Sd{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new z(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return un(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return en(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){en(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},wd=class extends To{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ut,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Td=class extends To{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ed=class extends cc{constructor(e){super(),this.isLineDashedMaterial=!0,this.type=`LineDashedMaterial`,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function ef(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function tf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var nf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},rf=class extends nf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ct,endingEnd:ct}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lt:i=e,o=2*t-n;break;case L:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case lt:a=e,s=2*n-t;break;case L:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},af=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},of=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},sf=class extends nf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=uf(n,t,g,y,r);i[p]=cf(x,o,_,b,m)}return i}};function cf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function lf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function uf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=cf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=lf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var df=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ef(t,this.TimeBufferType),this.values=ef(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ef(e.times,Array),values:ef(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),tf(e.settings)&&(n.settings={inTangents:ef(e.settings.inTangents,Array),outTangents:ef(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case at:t=this.InterpolantFactoryMethodDiscrete;break;case ot:t=this.InterpolantFactoryMethodLinear;break;case I:t=this.InterpolantFactoryMethodSmooth;break;case st:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return at;case this.InterpolantFactoryMethodLinear:return ot;case this.InterpolantFactoryMethodSmooth:return I;case this.InterpolantFactoryMethodBezier:return st}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;tf(this.settings)&&(ff(this.settings.inTangents,e),ff(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;tf(this.settings)&&(pf(this.settings.inTangents,e),pf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Et(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Et(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Et(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Et(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&bt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Et(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===I,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,tf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ff(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function pf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}df.prototype.ValueTypeName=``,df.prototype.TimeBufferType=Float32Array,df.prototype.ValueBufferType=Float32Array,df.prototype.DefaultInterpolation=ot;var mf=class extends df{constructor(e,t,n){super(e,t,n)}};mf.prototype.ValueTypeName=`bool`,mf.prototype.ValueBufferType=Array,mf.prototype.DefaultInterpolation=at,mf.prototype.InterpolantFactoryMethodLinear=void 0,mf.prototype.InterpolantFactoryMethodSmooth=void 0;var hf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}};hf.prototype.ValueTypeName=`color`;var gf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}};gf.prototype.ValueTypeName=`number`;var _f=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)vn.slerpFlat(i,0,a,c-o,a,c,s);return i}},vf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new _f(this.times,this.values,this.getValueSize(),e)}};vf.prototype.ValueTypeName=`quaternion`,vf.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends df{constructor(e,t,n){super(e,t,n)}};yf.prototype.ValueTypeName=`string`,yf.prototype.ValueBufferType=Array,yf.prototype.DefaultInterpolation=at,yf.prototype.InterpolantFactoryMethodLinear=void 0,yf.prototype.InterpolantFactoryMethodSmooth=void 0;var bf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}};bf.prototype.ValueTypeName=`vector`;var xf=class extends pi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Sf=class extends xf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Cf=new V,wf=new B,Tf=new B,Ef=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new V,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ac,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new lr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wf.setFromMatrixPosition(e.matrixWorld),t.position.copy(wf),Tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Cf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Cf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ep=new B,tp=new vn,np=new B,rp=class extends pi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new V,this.projectionMatrix=new V,this.projectionMatrixInverse=new V,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ep,tp,np),np.x===1&&np.y===1&&np.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ep,tp,np.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ep,tp,np),np.x===1&&np.y===1&&np.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ep,tp,np.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ip=new B,ap=new z,op=new z,sp=class extends rp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cn*2*Math.atan(Math.tan(sn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ip.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ip.x,ip.y).multiplyScalar(-e/ip.z),ip.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ip.x,ip.y).multiplyScalar(-e/ip.z)}getViewSize(e,t){return this.getViewBounds(e,ap,op),t.subVectors(op,ap)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cp=class extends Ef{constructor(){super(new sp(90,1,.5,500)),this.isPointLightShadow=!0}},lp=class extends xf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new cp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},up=class extends rp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dp=class extends Ef{constructor(){super(new up(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fp=class extends xf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new dp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},pp=class extends yo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},mp=-90,hp=1,gp=class extends pi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sp(mp,hp,e,t);r.layers=this.layers,this.add(r);let i=new sp(mp,hp,e,t);i.layers=this.layers,this.add(i);let a=new sp(mp,hp,e,t);a.layers=this.layers,this.add(a);let o=new sp(mp,hp,e,t);o.layers=this.layers,this.add(o);let s=new sp(mp,hp,e,t);s.layers=this.layers,this.add(s);let c=new sp(mp,hp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_p=class extends sp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vp=RegExp(`[\\[\\]\\.:\\/]`,`g`),yp=`[^\\[\\]\\.:\\/]`,bp=`((?:WC+[\\/:])*)`.replace(`WC`,yp),xp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,yp),Sp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,yp),Cp=RegExp(`^`+bp+`([^\\[\\]:\\/]+)?`+xp+Sp+`$`),wp=[`material`,`materials`,`bones`,`map`],Tp=class{constructor(e,t,n){let r=n||Ep.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ep=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vp,``)}static parseTrackName(e){let t=Cp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);wp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Et(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Et(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Et(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Et(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Et(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Et(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Et(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Et(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Et(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Et(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ep.Composite=Tp,Ep.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ep.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ep.prototype.GetterByBindingType=[Ep.prototype._getValue_direct,Ep.prototype._getValue_array,Ep.prototype._getValue_arrayElement,Ep.prototype._getValue_toArray],Ep.prototype.SetterByBindingTypeAndVersioning=[[Ep.prototype._setValue_direct,Ep.prototype._setValue_direct_setNeedsUpdate,Ep.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ep.prototype._setValue_array,Ep.prototype._setValue_array_setNeedsUpdate,Ep.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ep.prototype._setValue_arrayElement,Ep.prototype._setValue_arrayElement_setNeedsUpdate,Ep.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ep.prototype._setValue_fromArray,Ep.prototype._setValue_fromArray_setNeedsUpdate,Ep.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var em=new V,tm=class{constructor(e,t,n=0,r=1/0){this.ray=new rs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Et(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return em.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(em),this}intersectObject(e,t=!0,n=[]){return rm(e,this,n,t),n.sort(nm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)rm(e[r],this,n,t);return n.sort(nm),n}};function nm(e,t){return e.distance-t.distance}function rm(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)rm(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function im(e,t,n,r){let i=am(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ne:case re:return Math.max(e,16)*Math.max(t,8)/4;case P:case F:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function am(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function om(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function sm(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var cm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,lights_fragment_begin:`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},G={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new xn},alphaMap:{value:null},alphaMapTransform:{value:new xn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xn}},envmap:{envMap:{value:null},envMapRotation:{value:new xn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xn},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xn},alphaTest:{value:0},uvTransform:{value:new xn}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xn},alphaMap:{value:null},alphaMapTransform:{value:new xn},alphaTest:{value:0}}},lm={basic:{uniforms:pd([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:cm.meshbasic_vert,fragmentShader:cm.meshbasic_frag},lambert:{uniforms:pd([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:cm.meshlambert_vert,fragmentShader:cm.meshlambert_frag},phong:{uniforms:pd([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:cm.meshphong_vert,fragmentShader:cm.meshphong_frag},standard:{uniforms:pd([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:cm.meshphysical_vert,fragmentShader:cm.meshphysical_frag},toon:{uniforms:pd([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:cm.meshtoon_vert,fragmentShader:cm.meshtoon_frag},matcap:{uniforms:pd([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:cm.meshmatcap_vert,fragmentShader:cm.meshmatcap_frag},points:{uniforms:pd([G.points,G.fog]),vertexShader:cm.points_vert,fragmentShader:cm.points_frag},dashed:{uniforms:pd([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:cm.linedashed_vert,fragmentShader:cm.linedashed_frag},depth:{uniforms:pd([G.common,G.displacementmap]),vertexShader:cm.depth_vert,fragmentShader:cm.depth_frag},normal:{uniforms:pd([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:cm.meshnormal_vert,fragmentShader:cm.meshnormal_frag},sprite:{uniforms:pd([G.sprite,G.fog]),vertexShader:cm.sprite_vert,fragmentShader:cm.sprite_frag},background:{uniforms:{uvTransform:{value:new xn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:cm.background_vert,fragmentShader:cm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xn}},vertexShader:cm.backgroundCube_vert,fragmentShader:cm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:cm.cube_vert,fragmentShader:cm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:cm.equirect_vert,fragmentShader:cm.equirect_frag},distance:{uniforms:pd([G.common,G.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:cm.distance_vert,fragmentShader:cm.distance_frag},shadow:{uniforms:pd([G.lights,G.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:cm.shadow_vert,fragmentShader:cm.shadow_frag}};lm.physical={uniforms:pd([lm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xn},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xn},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xn},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xn},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xn},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xn}}]),vertexShader:cm.meshphysical_vert,fragmentShader:cm.meshphysical_frag};var um={r:0,b:0,g:0},dm=new V,fm=new xn;fm.set(-1,0,0,0,1,0,0,0,1);function pm(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(um,gd(e)),n.buffers.color.setClear(um.r,um.g,um.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new gs(new Tc(1,1,1),new bd({name:`BackgroundCubeMaterial`,uniforms:fd(lm.backgroundCube.uniforms),vertexShader:lm.backgroundCube.vertexShader,fragmentShader:lm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(fm),l.material.toneMapped=Tn.getTransfer(i.colorSpace)!==mt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gs(new ud(2,2),new bd({name:`BackgroundMaterial`,uniforms:fd(lm.background.uniforms),vertexShader:lm.background.vertexShader,fragmentShader:lm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Tn.getTransfer(i.colorSpace)!==mt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function mm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function hm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function gm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function _m(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Co,s=new xn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var vm=class extends dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Tc(5,5,5),i=new bd({name:`CubemapFromEquirect`,uniforms:fd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gs(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new gp(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ym=256,bm=3,xm=20,Sm=256,Cm=16,wm=3,Tm=new B,Em=new U,eh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gp(1,10,null),this._boxMesh=new gs(new Tc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Tm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Em));let h=new gp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ym,pn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ym:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=th(e,!1,!1),n=Math.log2(e)-bm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=th(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=oh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rh(),this._integrationMaterial=ih());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Cm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-wm)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Sm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ah());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function th(e,t,n){return new vm(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:ft,depthBuffer:n})}function nh(e,t,n){return new bd({name:e,uniforms:t,vertexShader:cm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function rh(){return nh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sm}u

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
	`)}function ih(){return nh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cm}},`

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
	`)}function ah(){return nh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xm}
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
	`)}function oh(){return nh(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function sh(){return nh(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ch(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new vm(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new eh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new eh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function lh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&en(`WebGLRenderer: `+e+` extension not supported.`),t}}}function uh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?oo:ao)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function dh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function fh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Et(`WebGLInfo: Unknown draw mode:`,r)}}}}function ph(e,t,n){let r=new WeakMap,i=new lr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new fr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new z(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function mh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var hh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function gh(e,t,n,r,i,a){let o=new dr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new yo;u.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let d=new xd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new gs(u,d),p=new up(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new dr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new dr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Sc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Tn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=hh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var _h=new cr,vh=new Sc(1,1),yh=new Cc(1),bh=new fr,xh=new pr,Sh=new xc,Ch=[],wh=[],Th=new Float32Array(16),Eh=new Float32Array(9),eg=new Float32Array(4);function tg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ch[i];if(a===void 0&&(a=new Float32Array(i),Ch[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ng(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function rg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ig(e,t){let n=wh[t];n===void 0&&(n=new Int32Array(t),wh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ag(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ng(n,t))return;e.uniform2fv(this.addr,t),rg(n,t)}}function sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ng(n,t))return;e.uniform3fv(this.addr,t),rg(n,t)}}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ng(n,t))return;e.uniform4fv(this.addr,t),rg(n,t)}}function lg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ng(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),rg(n,t)}else{if(ng(n,r))return;eg.set(r),e.uniformMatrix2fv(this.addr,!1,eg),rg(n,r)}}function ug(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ng(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),rg(n,t)}else{if(ng(n,r))return;Eh.set(r),e.uniformMatrix3fv(this.addr,!1,Eh),rg(n,r)}}function dg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ng(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),rg(n,t)}else{if(ng(n,r))return;Th.set(r),e.uniformMatrix4fv(this.addr,!1,Th),rg(n,r)}}function fg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ng(n,t))return;e.uniform2iv(this.addr,t),rg(n,t)}}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ng(n,t))return;e.uniform3iv(this.addr,t),rg(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ng(n,t))return;e.uniform4iv(this.addr,t),rg(n,t)}}function gg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function _g(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ng(n,t))return;e.uniform2uiv(this.addr,t),rg(n,t)}}function vg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ng(n,t))return;e.uniform3uiv(this.addr,t),rg(n,t)}}function yg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ng(n,t))return;e.uniform4uiv(this.addr,t),rg(n,t)}}function bg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function xg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?bg(vh):_h,n.setTexture2D(t||a,i)}function Sg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||xh,i)}function Cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?bg(yh):Sh,n.setTextureCube(t||a,i)}function wg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||bh,i)}function Tg(e){switch(e){case 5126:return ag;case 35664:return og;case 35665:return sg;case 35666:return cg;case 35674:return lg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return hg;case 5125:return gg;case 36294:return _g;case 36295:return vg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return wg}}function Eg(e,t){e.uniform1fv(this.addr,t)}function e_(e,t){let n=tg(t,this.size,2);e.uniform2fv(this.addr,n)}function t_(e,t){let n=tg(t,this.size,3);e.uniform3fv(this.addr,n)}function n_(e,t){let n=tg(t,this.size,4);e.uniform4fv(this.addr,n)}function r_(e,t){let n=tg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function i_(e,t){let n=tg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function a_(e,t){let n=tg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function o_(e,t){e.uniform1iv(this.addr,t)}function s_(e,t){e.uniform2iv(this.addr,t)}function c_(e,t){e.uniform3iv(this.addr,t)}function l_(e,t){e.uniform4iv(this.addr,t)}function u_(e,t){e.uniform1uiv(this.addr,t)}function d_(e,t){e.uniform2uiv(this.addr,t)}function f_(e,t){e.uniform3uiv(this.addr,t)}function p_(e,t){e.uniform4uiv(this.addr,t)}function m_(e,t,n){let r=this.cache,i=t.length,a=ig(n,i),o;ng(r,a)||(e.uniform1iv(this.addr,a),rg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?bg(vh):_h;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function h_(e,t,n){let r=this.cache,i=t.length,a=ig(n,i);ng(r,a)||(e.uniform1iv(this.addr,a),rg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||xh,a[e])}function g_(e,t,n){let r=this.cache,i=t.length,a=ig(n,i),o;ng(r,a)||(e.uniform1iv(this.addr,a),rg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?bg(yh):Sh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function __(e,t,n){let r=this.cache,i=t.length,a=ig(n,i);ng(r,a)||(e.uniform1iv(this.addr,a),rg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||bh,a[e])}function v_(e){switch(e){case 5126:return Eg;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return r_;case 35675:return i_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return s_;case 35668:case 35672:return c_;case 35669:case 35673:return l_;case 5125:return u_;case 36294:return d_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return __}}var y_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tg(t.type)}},b_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v_(t.type)}},x_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},S_=/(\w+)(\])?(\[|\.)?/g;function C_(e,t){e.seq.push(t),e.map[t.id]=t}function w_(e,t,n){let r=e.name,i=r.length;for(S_.lastIndex=0;;){let a=S_.exec(r),o=S_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){C_(n,l===void 0?new y_(s,e,t):new b_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new x_(s),C_(n,e)),n=e}}}var T_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);w_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function E_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var e1=37297,t1=0;function n1(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var r1=new xn;function i1(e){Tn._getMatrix(r1,Tn.workingColorSpace,e);let t=`mat3( ${r1.elements.map(e=>e.toFixed(4))} )`;switch(Tn.getTransfer(e)){case pt:return[t,`LinearTransferOETF`];case mt:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function a1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+n1(e.getShaderSource(t),r)}return i}var o1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},s1=new B;function c1(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function l1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function u1(e){return e!==``}function d1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function f1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function m1(e){return e.replace(p1,h1)}function h1(e,t){let n=cm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return m1(n)}var g1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _1(e){return e.replace(g1,v1)}function v1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function y1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var b1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},x1={302:`ENVMAP_MODE_REFRACTION`},S1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function C1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return b1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:x1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:S1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(u1).join(`
`),p=c1(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(u1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(u1).join(`
`)).length>0&&(g+=`
`)):(h=[y1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(u1).join(`
`),g=[y1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:cm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=o1[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,cm.colorspace_pars_fragment,function(e,t){let n=i1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Tn.getLuminanceCoefficients(s1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${s1.x.toFixed(4)}, ${s1.y.toFixed(4)}, ${s1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(u1).join(`
`)),o=m1(o),o=d1(o,n),o=f1(o,n),s=m1(s),s=d1(s,n),s=f1(s,n),o=_1(o),s=_1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=E_(i,i.VERTEX_SHADER,v),x=E_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=a1(i,b,`vertex`),n=a1(i,x,`fragment`);Et(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new T_(i,m),w=l1(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,e1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=t1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var w1=0,T1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new E1(e),t.set(e,n)),n}},E1=class{constructor(e){this.id=w1++,this.code=e,this.usedTimes=0}};function e0(e,t,n,r,i,a){let o=new wr,s=new T1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=lm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,P=!!i.matcap,ne=!!x,F=ne&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,I=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,lt=!!i.extensions,L=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(L=e.toneMapping);let ut=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Tn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:F,envMapMaxLod:F?ut.length-1:null,envMapSize:F?ut[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:I,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:I&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||I),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:L,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Tn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&Tn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=lm[t];n=_d.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new C1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function t0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function n0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function r0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function i0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||n0),r.length>1&&r.sort(t||r0),i.length>1&&i.sort(t||r0)}}}function a0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new i0,e.set(t,[i])):n>=r.length?(i=new i0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function o0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new U};break;case`SpotLight`:n={position:new B,direction:new B,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function s0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var c0=0;function l0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function u0(e){let t=new o0,n=s0(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new V,o=new V;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(l0);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=c0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function d0(e){let t=new u0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function f0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new d0(e),t.set(n,[a])):r>=i.length?(a=new d0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var p0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m0=`uniform sampler2D shadow_pass;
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
}`,h0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],g0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],_0=new V,v0=new B,y0=new B;function b0(e,t,n){let i=new ac,a=new z,s=new z,c=new lr,l=new wd,u=new Td,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new bd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:p0,fragmentShader:m0}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new yo;y.setAttribute(`position`,new io(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new gs(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new dr(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Sc(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new vm(a.x),p.map.depthTexture=new Cc(a.x,m)):(p.map=new dr(a.x,a.y),p.map.depthTexture=new Sc(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),v0.setFromMatrixPosition(d.matrixWorld),e.position.copy(v0),y0.copy(e.position),y0.add(h0[t]),e.up.copy(g0[t]),e.lookAt(y0),e.updateMatrixWorld(),n.makeTranslation(-v0.x,-v0.y,-v0.z),_0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(_0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new dr(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function x0(e,t){let n=new function(){let t=!1,n=new lr,r=null,i=new lr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),ne=new lr().fromArray(te),F=new lr().fromArray(P);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Et(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Et(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Et(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Et(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){Et(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){Et(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){Et(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){Et(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){Et(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){Et(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){Et(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){Et(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Et(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Et(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function S0(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new z,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):xt(`canvas`)}function O(e,t,n){let r=1,i=nt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?pt:Tn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function M(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){re(e.target)}function F(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,ne),P(e),ae(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,F),P(e),se(e)}function ae(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&oe(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function oe(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function se(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&re(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ce=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function de(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let fe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},pe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},me={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function he(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,fe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,fe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,fe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,pe[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,pe[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,me[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ge(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ne),te(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=le(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&oe(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=_e(r.start,t.width,4),c=_e(n.start,t.width,4);r.start<=o+1&&s===c&&_e(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ye(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ge(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Tn.getPrimaries(Tn.workingColorSpace),n=t.colorSpace===``?null:Tn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=tt(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);he(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=N(t,e);if(t.isDepthTexture)u=M(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ve(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=im(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=im(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=nt(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=nt(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function be(e,t,n){if(t.image.length!==6)return;let r=ge(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Tn.getPrimaries(Tn.workingColorSpace),o=t.colorSpace===``?null:Tn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=tt(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=N(t,h),C;if(he(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=M(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=nt(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),et(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Ee(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Se(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=M(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;et(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ee(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ee(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);et(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ee(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ee(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Ce(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?de(t.depthTexture,0):ue(t.depthTexture,0);let o=i.__webglTexture,s=Ee(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)et(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)et(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Ce(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Ce(t.__webglFramebuffer[0],e,0):Ce(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Se(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Se(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(p.maxSamples,e.samples)}function et(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function tt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Tn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Et(`WebGLTextures: Unsupported texture color space:`,n)),t}function nt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ce;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ce+=1,e},this.resetTextureUnits=function(){ce=0},this.getTextureUnits=function(){return ce},this.setTextureUnits=function(e){ce=e},this.setTexture2D=ue,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ye(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ye(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=de,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&xe(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&we(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,F),te(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&et(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Ee(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Se(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),he(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)xe(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else xe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),he(o,r),xe(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),he(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)xe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else xe(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&we(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(et(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Te.length=0,Te.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Te.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Te))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=et,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function C0(e,t){return{convert:function(n,r=``){let i,a=Tn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var w0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T0=`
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

}`,E0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bd({vertexShader:w0,fragmentShader:T0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gs(new ud(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ev=class extends rn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new E0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new z,k=null,A=null,ee=new sp;ee.viewport=new lr;let j=new sp;j.viewport=new lr;let M=[ee,j],N=new _p,te=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getHandSpace()};function ne(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}te=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new dr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Sc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new dr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=ee.near=t,N.far=j.far=ee.far=n,(te!==N.near||P!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,P=N.far),N.layers.mask=e.layers.mask|6,ee.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ie(N,i);for(let e=0;e<a.length;e++)ie(a[e],i);N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,N,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=cn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new om;se.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new sp,o.layers.enable(n),o.viewport=new lr,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new wc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},tv=new V,nv=new xn;nv.set(-1,0,0,0,1,0,0,0,1);function rv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(tv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(nv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function iv(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ov=null;function sv(){return ov===null&&(ov=new ys(av,16,16,k,g),ov.name=`DFG_LUT`,ov.minFilter=o,ov.magFilter=o,ov.wrapS=t,ov.wrapT=t,ov.generateMipmaps=!1,ov.needsUpdate=!0),ov}var cv=class{constructor(e={}){let{canvas:t=St(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,M=[],N=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ne=!1,F=null,re=null,ie=null,ae=null;this._outputColorSpace=dt;let oe=0,se=0,ce=null,le=-1,ue=null,de=new lr,fe=new lr,pe=null,me=new U(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new lr(0,0,ge,_e),Se=new lr(0,0,ge,_e),Ce=!1,we=new ac,Te=new sc,Ee=!1,et=!1,tt=new V,nt=new B,rt=new lr,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return ce===null?ve:1}let I=n;function st(e,n){return t.getContext(e,n)}let ct,lt,L,ut,ft,pt,mt,ht,gt,_t,yt,bt,xt,Ct,Tt,en,nn,rn,an,on,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),I===null){let t=`webgl2`;if((I=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),Et(`WebGLRenderer: `+e.message),e}function un(){ct=new lh(I),ct.init(),sn=new C0(I,ct),lt=new gm(I,ct,e,sn),L=new x0(I,ct),lt.reversedDepthBuffer&&h&&L.buffers.depth.setReversed(!0),re=I.createFramebuffer(),ie=I.createFramebuffer(),ae=I.createFramebuffer(),ut=new fh(I),ft=new t0,pt=new S0(I,ct,L,ft,lt,sn,ut),mt=new ch(P),ht=new sm(I),cn=new mm(I,ht),gt=new uh(I,ht,ut,cn),_t=new mh(I,gt,ht,cn,ut),rn=new ph(I,lt,pt),Tt=new _m(ft),yt=new e0(P,mt,ct,lt,cn,Tt),bt=new rv(P,ft),xt=new a0,Ct=new f0(ct),nn=new pm(P,mt,L,_t,x,s),en=new b0(P,_t,lt),ln=new iv(I,ut,lt,L),an=new hm(I,ct,ut),on=new dh(I,ct,ut),ut.programs=yt.programs,P.capabilities=lt,P.extensions=ct,P.properties=ft,P.renderLists=xt,P.shadowMap=en,P.state=L,P.info=ut}S!==1009&&(te=new gh(S,t.width,t.height,o,r,i));let dn=new ev(P,I);this.xr=dn,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){dn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)Et(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=C.has(t)}if(e){let e=ce.texture.type,t=w.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),nn.dispose(),xt.dispose(),Ct.dispose(),pt.dispose(),ft.dispose(),mt.dispose(),_t.dispose(),gt.dispose(),cn.dispose(),ln.dispose(),yt.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,z),dn.removeEventListener(`sessionend`,vn),yn.stop()};function fn(e){e.preventDefault(),wt(`WebGLRenderer: Context Lost.`),ne=!0}function pn(){wt(`WebGLRenderer: Context Restored.`),ne=!1;let e=ut.autoReset,t=en.enabled,n=en.autoUpdate,r=en.needsUpdate,i=en.type;un(),ut.autoReset=e,en.enabled=t,en.autoUpdate=n,en.needsUpdate=r,en.type=i}function mn(e){Et(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=ft.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial&&yt.releaseShaderCache(e))})(e),ft.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ir(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=gt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;cn.setup(i,r,s,n,c);let h,g=an;if(c!==null&&(h=ht.get(c),(g=on).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ot()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ot()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ht.get(c).bytesPerElement:1,o=ft.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gn(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),Ee===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),j=Ct.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),F!==null&&F.updateLights(j.state.lightsArray),et=this.localClippingEnabled,(Ee=Tt.init(this.clippingPlanes,et))===!0&&Tt.setGlobalState(this.clippingPlanes,t),F!==null&&en.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),j=N.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ft.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function z(){yn.stop()}function vn(){yn.start()}let yn=new om;yn.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){_n=e,dn.setAnimationLoop(e),e===null?yn.stop():yn.start()},dn.addEventListener(`sessionstart`,z),dn.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Et(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;F!==null&&F.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=te!==null&&(ce===null||n)&&te.begin(P,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,ce),j=Ct.get(e,N.length),j.init(t),j.state.textureUnits=pt.getTextureUnits(),N.push(j),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(tt,vt,t.reversedDepth),et=this.localClippingEnabled,Ee=Tt.init(this.clippingPlanes,et),k=xt.get(e,M.length),k.init(),M.push(k),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,P.sortObjects)}bn(e,t,0,P.sortObjects),k.finish(),F!==null&&F.updateLights(j.state.lightsArray),P.sortObjects===!0&&k.sort(ye,be),(at=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&nn.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Tt.beginShadows();let i=j.state.shadowsArray;if(en.render(i,e,t),Ee===!0&&Tt.endShadows(),(r&&te.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);at&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(k,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),at&&nn.render(e),xn(k,e,t)}ce!==null&&se===0&&(pt.updateMultisampleRenderTarget(ce),pt.updateRenderTargetMipmap(ce)),r&&te.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),cn.resetDefaultState(),le=-1,ue=null,N.pop(),N.length>0?(j=N[N.length-1],pt.setTextureUnits(j.state.textureUnits),Ee===!0&&Tt.setGlobalState(P.clippingPlanes,j.state.camera)):j=null,M.pop(),k=M.length>0?M[M.length-1]:null,F!==null&&F.renderEnd()};function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=_t.update(e),a=e.material;a.visible&&k.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,rt.z,s,t)}}else a.visible&&k.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ee===!0&&Tt.setGlobalState(P.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new dr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(me),(he=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),at&&nn.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ee===!0&&Tt.setGlobalState(P.clippingPlanes,r),Cn(e,n,r),pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a))}P.setRenderTarget(s,u,d),P.setClearColor(me,he),p!==void 0&&(r.viewport=p),P.toneMapping=f}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=it);let r=ft.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=yt.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,P),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e,t,n,r,i){let a=ft.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=T_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=ft.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e,t,n,r,i){t.isScene!==!0&&(t=it),pt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?P.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Tn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=mt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ft.get(r),y=j.state.lights;if(Ee===!0&&(et===!0||e!==ue)){let t=e===ue&&r.id===le;Tt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Tt.numPlanes||v.numIntersection!==Tt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===En(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?tr(r,t,i,s,h):er(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(T=w=C=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,nt.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,pt),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,pt),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,pt),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,pt)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,pt))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,pt),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,pt),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,pt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&rn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=sv()),w){if(E.setValue(I,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&ar(O,T),a&&r.fog===!0&&bt.refreshFogUniforms(O,a),bt.refreshMaterialUniforms(O,r,ve,_e,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}T_.upload(I,nr(v),O,pt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(T_.upload(I,nr(v),O,pt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,S),ln.bind(n,S)}}return S}function ar(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=ft.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ft.get(e.texture).__webglTexture=t,ft.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ft.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=ft.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)pt.setupRenderTarget(e);else if(o.__hasExternalTextures)pt.rebindTextures(e,ft.get(e.texture).__webglTexture,ft.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ft.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);pt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ft.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&pt.useMultisampledRTT(e)===!1?ft.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(Se).multiplyScalar(ve).floor(),pe=Ce;if(n!==0&&(r=re),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=ft.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=ft.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=ft.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function or(e){let t=ft.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Et(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ft.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=or(o);if(u.__formatReadable===!1){Et(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Et(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{let e=ce===null?null:ft.get(ce).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ft.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=or(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,sn.convert(l),sn.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=ce===null?null:ft.get(ce).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await tn(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;pt.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(pt.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(pt.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(pt.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ft.get(e),r=ft.get(t),h=ft.get(n.__renderTarget),g=ft.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ft.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ft.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ft.has(e)){let n=ft.get(e),r=ft.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ie),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){ft.get(e).__webglFramebuffer===void 0&&pt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?pt.setTextureCube(e,0):e.isData3DTexture?pt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?pt.setTexture2DArray(e,0):pt.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,L.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tn._getUnpackColorSpace()}},K=Math.PI*2,lv=(e,t=0,n=1)=>e<t?t:e>n?n:e,q=(e,t,n)=>e+(t-e)*n,uv=(e,t,n)=>{let r=lv((n-e)/(t-e));return r*r*(3-2*r)},dv=e=>(e=lv(e),Math.min(1,e*e*e*(e*(e*6-15)+10))),fv=(e,t)=>(e%t+t)%t,pv=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),mv=(e,t)=>fv(t-e+Math.PI,K)-Math.PI,hv=class{constructor(e=0,t=1,n=.5){this.x=e,this.v=0,this.target=e,this.w=t*K,this.z=n}step(e){let{w:t,z:n}=this,r=this.x-this.target;if(n<.999){let i=t*Math.sqrt(1-n*n),a=Math.exp(-n*t*e),o=Math.cos(i*e),s=Math.sin(i*e),c=(this.v+n*t*r)/i;this.x=this.target+a*(r*o+c*s),this.v=a*(this.v*o-(n*t*this.v+t*t*r)/i*s)}else{let n=Math.exp(-t*e),i=this.v+t*r;this.x=this.target+(r+i*e)*n,this.v=(this.v-t*i*e)*n}return this.x}},gv=class e{constructor(e=1){this.seed=e>>>0,this.s=this.seed}next(){let e=this.s+=0x6d2b79f5;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}pick(e){return e[Math.floor(this.next()*e.length)]}chance(e){return this.next()<e}gauss(){return(this.next()+this.next()+this.next()+this.next()-2)*.866}fork(t){let n=0x811c9dc5^this.seed;for(let e=0;e<t.length;e++)n=Math.imul(n^t.charCodeAt(e),16777619);return new e(n>>>0)}},_v=class e{constructor(e=1){let t=new gv(e),n=new Uint8Array(256);for(let e=0;e<256;e++)n[e]=e;for(let e=255;e>0;e--){let r=Math.floor(t.next()*(e+1)),i=n[e];n[e]=n[r],n[r]=i}this.p=new Uint8Array(512);for(let e=0;e<512;e++)this.p[e]=n[e&255]}static grad(e,t,n,r){e&=15;let i=e<8?t:n,a=e<4?n:e===12||e===14?t:r;return(e&1?-i:i)+(e&2?-a:a)}n3(t,n,r){let i=this.p,a=e.grad,o=Math.floor(t),s=Math.floor(n),c=Math.floor(r),l=o&255,u=s&255,d=c&255;t-=o,n-=s,r-=c;let f=t*t*t*(t*(t*6-15)+10),p=n*n*n*(n*(n*6-15)+10),m=r*r*r*(r*(r*6-15)+10),h=i[l]+u,g=i[h]+d,_=i[h+1]+d,v=i[l+1]+u,y=i[v]+d,b=i[v+1]+d;return q(q(q(a(i[g],t,n,r),a(i[y],t-1,n,r),f),q(a(i[_],t,n-1,r),a(i[b],t-1,n-1,r),f),p),q(q(a(i[g+1],t,n,r-1),a(i[y+1],t-1,n,r-1),f),q(a(i[_+1],t,n-1,r-1),a(i[b+1],t-1,n-1,r-1),f),p),m)}n2(e,t){return this.n3(e,t,17.317)}fbm2(e,t,n=4,r=.5){let i=1,a=0,o=0;for(let s=0;s<n;s++)a+=i*this.n2(e,t),o+=i,i*=r,e=e*2.03+11.7,t=t*2.03-7.3;return a/o}fbm3(e,t,n,r=4,i=.5){let a=1,o=0,s=0;for(let c=0;c<r;c++)o+=a*this.n3(e,t,n),s+=a,a*=i,e=e*2.03+11.7,t=t*2.03-7.3,n=n*2.03+3.1;return o/s}ridged2(e,t,n=4){let r=.5,i=0;for(let a=0;a<n;a++){let n=1-Math.abs(this.n2(e,t))*1.6;i+=r*n*n,r*=.5,e=e*2.1+5.2,t=t*2.1+1.3}return i}},vv=class{constructor(e,{closed:t=!1,step:n=.25}={}){this.closed=t;let r=e.length,i=n=>t?e[fv(n,r)]:e[lv(n,0,r-1)],a=t?r:r-1,o=[];for(let e=0;e<a;e++){let t=i(e-1),r=i(e),a=i(e+1),s=i(e+2),c=Math.hypot(a[0]-r[0],a[1]-r[1],a[2]-r[2]),l=Math.max(4,Math.ceil(c/n));for(let e=0;e<l;e++){let n=e/l,i=n*n,c=i*n,u=[0,0,0];for(let e=0;e<3;e++)u[e]=.5*(2*r[e]+(a[e]-t[e])*n+(2*t[e]-5*r[e]+4*a[e]-s[e])*i+(3*r[e]-t[e]-3*a[e]+s[e])*c);o.push(u)}}o.push([...i(t?0:r-1)]);let s=0,c=[0];for(let e=1;e<o.length;e++)s+=Math.hypot(o[e][0]-o[e-1][0],o[e][1]-o[e-1][1],o[e][2]-o[e-1][2]),c.push(s);this.length=s;let l=Math.max(2,Math.ceil(s/n))+1;this.pts=[];let u=0;for(let e=0;e<l;e++){let t=e/(l-1)*s;for(;u<c.length-2&&c[u+1]<t;)u++;let n=(t-c[u])/Math.max(1e-9,c[u+1]-c[u]);this.pts.push([0,1,2].map(e=>q(o[u][e],o[u+1][e],n)))}this.step=s/(l-1)}at(e,t=[0,0,0]){let n=this.pts.length-1;e=this.closed?fv(e,this.length):lv(e,0,this.length);let r=Math.min(e/this.step,n-1e-6),i=Math.floor(r),a=r-i,o=this.pts[i],s=this.pts[i+1];return t[0]=o[0]+(s[0]-o[0])*a,t[1]=o[1]+(s[1]-o[1])*a,t[2]=o[2]+(s[2]-o[2])*a,t}tangent(e,t=[0,0,0],n=.4){let r=this.at(e-n),i=this.at(e+n),a=i[0]-r[0],o=i[1]-r[1],s=i[2]-r[2],c=Math.hypot(a,o,s)||1;return t[0]=a/c,t[1]=o/c,t[2]=s/c,t}nearest(e,t){let n=1e9,r=0;for(let i=0;i<this.pts.length;i++){let a=this.pts[i],o=(a[0]-e)**2+(a[2]-t)**2;o<n&&(n=o,r=i)}return{d:Math.sqrt(n),s:r*this.step,p:this.pts[r]}}},J={tower:{x:0,z:0,r:11,y:8.5},mountain:{x:-30,z:-34},lake:{x:30,z:17,rx:11,rz:8.2,y:3},blossom:{x:21,z:-34,r:6.4,y:5.6},eastDock:{x:61,z:-7,y:8},westDock:{x:-59,z:7,y:8},wharf:{angle:1.72},lift:{x:24.9,z:-9},millA:{x:-53.5,z:17,r:3,y:6.2},millB:{x:-46.5,z:33,r:3,y:5.8},millC:{x:10,z:-55,r:3,y:6.5},satellite:{x:-92,y:21,z:-6},cistern:{x:13,z:-20,r:3.4,y:8.2},workshopCave:{angle:1.18,y:-11.5}},yv=class e{constructor(e=1887){this.seed=e,this.rng=new gv(e).fork(`layout`),this.noise=new _v(e),this.river=new vv([[-18,14.2,-28],[-16.5,11.6,-23],[-18.5,8.6,-15],[-19,7.2,-5],[-15.5,6.2,6],[-7,5.2,15.5],[4,4.4,20.5],[14,3.5,21],[22,3,18.5]],{step:.4}),this.outflow=new vv([[38,3,20],[45,2.8,24.5],[51,2.6,28.5],[60,2.4,33]],{step:.4}),this.westfall=new vv([[-40,13.5,-29],[-46,10.2,-31.5],[-53,8.6,-34],[-62,8,-38]],{step:.4}),this.rivers=[{path:this.river,w:1.35,depth:.95},{path:this.outflow,w:1.9,depth:.9},{path:this.westfall,w:1,depth:.7}],this.rail=new vv([[47.5,10,0],[46.5,9.8,15],[43,9.6,27],[25,9.6,42.5],[0,9.8,47.5],[-24,10,42],[-41.5,10.3,25],[-47.5,10.6,0],[-43,10.8,-22],[-33,10.9,-36],[-20,10.8,-44],[0,10.6,-47.5],[24,10.4,-42.5],[41.5,10.2,-25]],{closed:!0,step:.4});let t=(e,t,n)=>({name:n,w:t,pts:e});this.streetDefs=[t([[2,11],[4,16],[4.4,20.5],[5,27],[2,35],[-3,41],[-6,49],[-8.5,57.5]],1.5,`Lantern Street`),t([[-10,2],[-15.4,2.4],[-24,6],[-33,10],[-42,8.5],[-56,7]],1.4,`Gantry Way`),t([[5,27],[-6,28.5],[-16,26],[-25,19.5],[-33,10]],1.15,`Old Quarter`),t([[5,27],[14,31],[25,33],[35,33],[42.5,36],[44,41]],1.2,`Lakeside`),t([[10,-1.5],[20,-3],[30,-2],[42,-6],[58,-7]],1.5,`Harbour Road`),t([[1.5,-11],[5,-20],[10,-29],[11,-40],[10.5,-51]],1.15,`Orchard Walk`),t([[20,-3],[25,-13],[31,-22],[28,-30],[21,-34],[10,-29]],1.15,`Works Lane`),t([[-16,26],[-21,34],[-12,38],[-3,41]],1,`Kiln Row`),t([[30,-2],[36,4],[43,8],[53,10]],1.05,`Tern Street`),t([[-24,6],[-28,-3],[-30,-12]],.95,`Quarry Steps`),t([[-33,10],[-42,18],[-50,19]],.9,`Mill Lane`),t([[31,-22],[42,-27],[50,-24]],1,`Foundry Cut`)],this.pads=[{...J.tower,m:5},{...J.blossom,m:3},{x:57,z:-7,r:4.5,y:7.6,m:5},{x:-56,z:7,r:4,y:7.6,m:5},{...J.millA,m:4},{...J.millB,m:4},{...J.millC,m:4},{...J.cistern,m:3}],this.#n(),this.bridges=this.#i()}rim(e){let t=this.noise,n=Math.cos(e),r=Math.sin(e);return 62.5+4.5*t.fbm2(n*1.4+4,r*1.4,3)+2.2*t.n2(n*5,r*5+9)+.9*t.n2(n*14,r*14)}#e(e,t){let n=this.noise,r=Math.hypot(e,t),i=r/this.rim(Math.atan2(t,e)),a=4.4+n.fbm2(e*.03,t*.03,4)*4.2+n.n2(e*.14,t*.14)*.35;a+=3.6*uv(34,6,r);let o=e-J.mountain.x,s=t-J.mountain.z,c=n.n2(e*.07,t*.07)*5,l=uv(25,2,Math.hypot(o*.95,s*1.05)+c),u=n.ridged2(e*.055+3,t*.055,5);if(a+=l**1.25*(13+19*u),l>.05){let e=2.1,t=a/e,n=Math.floor(t),r=t-n;a=q(a,(n+uv(.35,.9,r))*e,.6*uv(.05,.3,l))}return a-=uv(.9,1,i)*(1.6+1.5*n.n2(e*.2,t*.2))}#t(e,t,n,r){let i=.25,a=Math.ceil(t/i);for(let t of e.pts){let e=Math.round((t[0]+75)/i),o=Math.round((t[2]+75)/i);for(let s=Math.max(0,o-a);s<=Math.min(600,o+a);s++)for(let o=Math.max(0,e-a);o<=Math.min(600,e+a);o++){let e=o*i-75-t[0],a=s*i-75-t[2],c=Math.sqrt(e*e+a*a),l=s*601+o;c<n[l]&&(n[l]=c,r[l]=t[1])}}}#n(){let e=.25,t=new Float32Array(361201);for(let n=0;n<601;n++)for(let r=0;r<601;r++)t[n*601+r]=this.#e(r*e-75,n*e-75);let n=()=>{for(let n of this.pads){let r=n.r+n.m,i=Math.max(0,Math.floor((n.x-r+75)/e)),a=Math.min(600,Math.ceil((n.x+r+75)/e)),o=Math.max(0,Math.floor((n.z-r+75)/e)),s=Math.min(600,Math.ceil((n.z+r+75)/e));for(let c=o;c<=s;c++)for(let o=i;o<=a;o++){let i=Math.hypot(o*e-75-n.x,c*e-75-n.z);t[c*601+o]=q(n.y,t[c*601+o],uv(n.r,r,i))}}};n(),this.riverField=this.rivers.map(e=>{let t=new Float32Array(361201).fill(99),n=new Float32Array(361201);return this.#t(e.path,9,t,n),{d:t,y:n,w:e.w,depth:e.depth}});let r=new Float32Array(361201);for(let t=0;t<601;t++)for(let n=0;n<601;n++)r[t*601+n]=this.lakeQ(n*e-75,t*e-75);let i=()=>{let e=J.lake;for(let n=0;n<t.length;n++){let i=r[n];if(i>2)continue;let a=q(e.y+.35,t[n],uv(1.04,1.75,i));i<1.06&&(a=q(e.y-2.1,a,uv(.45,1.06,i))),t[n]=a}for(let e of this.riverField)for(let n=0;n<t.length;n++){let i=e.d[n];if(i>8.5)continue;let a=q(e.y[n]+.32,t[n],uv(e.w+.2,e.w+5.5,i));i<e.w+.5&&(a=q(e.y[n]-e.depth,a,uv(e.w*.35,e.w+.5,i))),t[n]=r[n]<1.05?Math.min(a,t[n]):a}};i(),this.H=t,this.streets=this.streetDefs.map(e=>{let t=new vv(e.pts.map(e=>[e[0],0,e[1]]),{step:.4}),n=t.pts.map(e=>this.groundAt(e[0],e[2]));for(let e=0;e<14;e++)n=n.map((e,t)=>(n[Math.max(0,t-3)]+n[Math.max(0,t-1)]+e+n[Math.min(n.length-1,t+1)]+n[Math.min(n.length-1,t+3)])/5);return t.pts.forEach((e,t)=>e[1]=n[t]),{...e,path:t}}),this.streetD=new Float32Array(361201).fill(99);let a=new Float32Array(361201);for(let e of this.streets)this.#t(e.path,4.5,this.streetD,a);for(let e=0;e<t.length;e++)this.streetD[e]<4.4&&(t[e]=q(a[e],t[e],uv(1.5,4.4,this.streetD[e])));n(),i(),this.railD=new Float32Array(361201).fill(99);let o=new Float32Array(361201);this.#t(this.rail,6,this.railD,o)}lakeQ(e,t){let n=J.lake,r=(e-n.x)/n.rx,i=(t-n.z)/n.rz,a=Math.atan2(i,r);return Math.hypot(r,i)/(1+.1*Math.sin(a*3+1)+.05*Math.sin(a*5))}#r(e,t,n){let r=lv((t+75)*4,0,599.999),i=lv((n+75)*4,0,599.999),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*601+a;return(e[l]*(1-s)+e[l+1]*s)*(1-c)+(e[l+601]*(1-s)+e[l+601+1]*s)*c}groundAt(e,t){return this.#r(this.H,e,t)}riverDistance(e,t){let n=99;for(let r of this.riverField)n=Math.min(n,this.#r(r.d,e,t)-r.w);return n}streetDistance(e,t){return this.#r(this.streetD,e,t)}railDistance(e,t){return this.#r(this.railD,e,t)}normalAt(e,t,n=.35){let r=this.groundAt(e+n,t)-this.groundAt(e-n,t),i=this.groundAt(e,t+n)-this.groundAt(e,t-n),a=Math.hypot(r,2*n,i);return[-r/a,2*n/a,-i/a]}inside(e,t,n=0){return Math.hypot(e,t)<this.rim(Math.atan2(t,e))-n}#i(){let e=[];for(let t of this.streets){let n=null,r=()=>{if(n&&n.n>2){let r=(n.a+n.b)/2,i=(n.b-n.a)/2+1.5,a=t.path.at(r-i),o=t.path.at(r+i);e.push({ax:a[0],az:a[2],bx:o[0],bz:o[2],ay:this.groundAt(a[0],a[2])+.06,by:this.groundAt(o[0],o[2])+.06,w:t.w+.25,rise:.75})}n=null};t.path.pts.forEach((e,i)=>{this.riverDistance(e[0],e[2])<.5?(n??={a:i*t.path.step,b:0,n:0},n.b=i*t.path.step,n.n++):r()}),r()}return e}static bridgeHeight(e,t){return q(e.ay,e.by,t)+e.rise*Math.sin(Math.PI*lv(t))}walkHeight(t,n){for(let r of this.bridges){let i=r.bx-r.ax,a=r.bz-r.az,o=i*i+a*a,s=((t-r.ax)*i+(n-r.az)*a)/o;if(!(s<0||s>1)&&Math.abs((t-r.ax)*a-(n-r.az)*i)/Math.sqrt(o)<r.w)return Math.max(this.groundAt(t,n),e.bridgeHeight(r,s))}return this.groundAt(t,n)}rock(e,t){let n=this.rim(e),r=this.noise,i=Math.cos(e),a=Math.sin(e),o=this.groundAt(i*n,a*n),s=r.fbm2(i*2.1+20,a*2.1,3),c=this.skirt(e),l=[[n,o],[n*.992,o-1.1],[n*.965,-3.2],[n*.9,-6.8],[n*.8,q(-11,c,.2)+s*2],[n*.7,q(-11.5,c,.6)],[n*.615,c],[n*.56,c+1.6],[32.6,q(c,-11,.36)],[30.8,q(c,-11,.68)],[30,-11.6],[27.5,-10],[15,-9.1],[0,-8.9]],u=lv(t)*(l.length-1),d=Math.min(l.length-2,Math.floor(u)),f=u-d,p=e=>l[lv(e,0,l.length-1)],m=e=>{let t=p(d-1)[e],n=p(d)[e],r=p(d+1)[e],i=p(d+2)[e];return .5*(2*n+(r-t)*f+(2*t-5*n+4*r-i)*f*f+(3*n-t-3*r+i)*f*f*f)},h=Math.max(0,m(0)),g=m(1),_=uv(.02,.1,t)*uv(1,.8,t),v=i*h,y=a*h,b=r.fbm3(v*.09,g*.12,y*.09,4),x=(e=>{let t=e/1.9,n=t-Math.floor(t);return uv(0,.22,n)-uv(.5,1,n)})(g+r.n2(v*.05,y*.05)*2.5),S=q(1,.32,uv(.6,.72,t));h+=_*S*(b*5.2+x*.95+r.n3(v*.4,g*.5,y*.4)*.7),g+=_*S*r.n3(v*.16+7,g*.1,y*.16)*2.4;let C=J.workshopCave,w=Math.atan2(Math.sin(e-C.angle),Math.cos(e-C.angle))*n;if(t<.5){let e=uv(1.25,.72,Math.hypot(w/4.2,(g-C.y)/3.2));h=q(h,Math.min(h,43.5),e)}return t>.66&&(h=Math.min(h,t>.93?h:34)),[h,g]}skirt(e){let t=this.noise,n=Math.cos(e),r=Math.sin(e),i=-25+t.fbm2(n*2.1+20,r*2.1,3)*10-16*Math.max(0,t.n2(n*5.5,r*5.5+40))**1.2,a=0;for(let[t,n]of[[.62,.46],[1.82,.42],[3.55,.5],[5.2,.46]]){let r=Math.abs(Math.atan2(Math.sin(e-t),Math.cos(e-t)));a=Math.max(a,uv(n,n*.42,r))}return q(i,-13.6+t.n2(n*7,r*7)*1.4,a)}isSolid(e,t,n,r=1.2){let i=Math.hypot(e,n),a=Math.atan2(n,e);return i>this.rim(a)+r||t>this.groundAt(e,n)+r?!1:i<29?t>-9-r:t>this.rockBottom(a,i)-r}rockBottom(e,t){let n=t/this.rim(e),r=this.skirt(e)+2;return n>.62?q(r,1,((n-.62)/.38)**1.15):r}};function bv(t,n=64){let r=new gv(t).fork(`noise-volume`),i=n*n*n,a=e=>{let t=new Float32Array(e*e*e*3);for(let e=0;e<t.length;e++)t[e]=r.next();return t},s=e=>{let t=a(e),r=new Float32Array(i),o=e/n;for(let i=0,a=0;i<n;i++)for(let s=0;s<n;s++)for(let c=0;c<n;c++,a++){let n=c*o,l=s*o,u=i*o,d=n|0,f=l|0,p=u|0,m=9;for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++){let o=(((p+r+e)%e*e+(f+i+e)%e)*e+(d+a+e)%e)*3,s=d+a+t[o]-n,c=f+i+t[o+1]-l,h=p+r+t[o+2]-u,g=s*s+c*c+h*h;g<m&&(m=g)}r[a]=1-Math.min(1,Math.sqrt(m))}return r},u=e=>{let t=a(e),r=new Float32Array(i),o=e/n;for(let e=0;e<t.length;e++)t[e]=t[e]*2-1;let s=e=>e*e*e*(e*(e*6-15)+10),c=(n,r,i,a,o,s)=>{let c=((i%e*e+r%e)*e+n%e)*3;return t[c]*a+t[c+1]*o+t[c+2]*s},l=(e,t,n)=>e+(t-e)*n;for(let e=0,t=0;e<n;e++)for(let i=0;i<n;i++)for(let a=0;a<n;a++,t++){let n=a*o,u=i*o,d=e*o,f=n|0,p=u|0,m=d|0,h=n-f,g=u-p,_=d-m,v=s(h),y=s(g),b=s(_);r[t]=l(l(l(c(f,p,m,h,g,_),c(f+1,p,m,h-1,g,_),v),l(c(f,p+1,m,h,g-1,_),c(f+1,p+1,m,h-1,g-1,_),v),y),l(l(c(f,p,m+1,h,g,_-1),c(f+1,p,m+1,h-1,g,_-1),v),l(c(f,p+1,m+1,h,g-1,_-1),c(f+1,p+1,m+1,h-1,g-1,_-1),v),y),b)}return r},d=s(4),f=s(8),p=s(16),m=u(4),h=u(8),g=u(16),_=u(32),v=new Uint8Array(i*4),y=e=>Math.max(0,Math.min(255,e*255));for(let e=0;e<i;e++){let t=d[e]*.6+f[e]*.28+p[e]*.12,n=m[e]*.55+h[e]*.3+g[e]*.15;v[e*4]=y(t*.78+n*.75+.12),v[e*4+1]=y(f[e]*.6+p[e]*.4),v[e*4+2]=y(.5+.72*(m[e]*.45+h[e]*.3+g[e]*.2+_[e]*.16)),v[e*4+3]=y(.5+h[e]*.8)}let b=new pr(v,n,n,n);return b.format=w,b.type=l,b.wrapS=b.wrapT=b.wrapR=e,b.minFilter=c,b.magFilter=o,b.generateMipmaps=!0,b.unpackAlignment=1,b.needsUpdate=!0,b}var xv=`
uniform float uTime, uSnow, uWet, uNight, uLate, uLeafTurn;
uniform vec3 uLightDir, uLightColor;
uniform sampler2D uLampMap;
uniform highp sampler3D uNoise;
varying vec3 vWPos; varying vec3 vOPos; varying vec3 vWN; varying vec2 vMUv; varying vec2 vData;
float nB(vec3 p){ return texture(uNoise, p).b; }
float hash12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
/* Running-bond masonry. x: joint mask (0 in mortar), y: per-unit random, z: visibility fade with distance */
vec3 masonry(vec2 uv, vec2 size, float joint){
  float row = floor(uv.y / size.y);
  vec2 q = vec2(uv.x / size.x + mod(row, 2.) * .5 + hash12(vec2(row, 3.)) * .22, uv.y / size.y);
  vec2 id = floor(q), f = fract(q), d = min(f, 1. - f) * size;
  float fw = max(fwidth(uv.x), fwidth(uv.y));
  float fade = 1. - smoothstep(size.y * .18, size.y * .7, fw);
  float e = smoothstep(joint * .3, joint + fw, min(d.x, d.y));
  return vec3(mix(.88, e, fade), mix(.5, hash12(id + 7.1), fade), fade);
}
vec3 bumpNormal(vec3 N, float h){
  vec3 dpdx = dFdx(vViewPosition), dpdy = dFdy(vViewPosition);
  float dhx = dFdx(h), dhy = dFdy(h);
  vec3 r1 = cross(dpdy, N), r2 = cross(N, dpdx);
  float det = dot(dpdx, r1);
  vec3 g = sign(det) * (dhx * r1 + dhy * r2);
  return normalize(abs(det) * N - clamp(g, -abs(det) * 1.4, abs(det) * 1.4));
}
/* Sedimentary rock: warped bedding, iron staining and fractures. */
void rockSurface(vec3 p, vec3 wn, inout vec3 col, inout float rough, inout float h){
  float warp = nB(p * .012) * 7. + nB(p * .05) * 1.5;
  float y = p.y + warp;
  float band = nB(vec3(.2, y * .055, .7)), fine = nB(vec3(p.x * .02, y * .42, p.z * .02));
  vec3 a = vec3(.36, .31, .27), b = vec3(.60, .50, .40), c = vec3(.46, .30, .22), d = vec3(.28, .29, .31);
  vec3 r = mix(a, b, smoothstep(.35, .62, band));
  r = mix(r, c, smoothstep(.56, .7, nB(vec3(.6, y * .031, .1))) * .7);
  r = mix(r, d, smoothstep(.58, .7, nB(vec3(.1, y * .083, .4))) * .55);
  /* Thin dark partings between beds, vertical weathering flutes and grain. */
  float part = abs(fract(y * .31 + band) - .5) * 2., flute = nB(p * vec3(.21, .022, .21)), g0 = nB(p * .62), g1 = nB(p * 1.9 + .4);
  r *= .70 + .55 * fine;
  r *= mix(.60, 1., smoothstep(.0, .16, part));
  r *= mix(.66, 1.08, smoothstep(.30, .58, flute));
  r *= (.78 + .44 * g0) * (.88 + .24 * g1);
  r = mix(r, r * vec3(.84, .84, .82), smoothstep(.1, -.7, wn.y) * .5);
  col *= r * 1.12;
  rough = .88;
  /* Relief finer than a few pixels is left to the albedo: screen-space derivatives would turn it into blocks. */
  float px = max(length(dFdx(p)), length(dFdy(p)));
  h = (fine - .5) * .16 * (1. - smoothstep(.04, .16, px)) + (smoothstep(.0, .16, part) - 1.) * .10 * (1. - smoothstep(.05, .22, px)) + (flute - .5) * .30 * (1. - smoothstep(.08, .36, px)) + (g0 - .5) * .10 * (1. - smoothstep(.025, .10, px)) + (g1 - .5) * .03 * (1. - smoothstep(.008, .035, px));
}
`,Sv={plain:`rough = rough;`,brass:`
    float st = nB(vec3(vMUv.x * .22, vMUv.y * 5.5, .31)), t = smoothstep(.5, .72, nB(vOPos * .21));
    rough = mix(.20, .40, st) + t * .16; metal = 1.;
    col *= mix(vec3(1.), vec3(.60, .46, .32), t * .55) * (.86 + .28 * st);
    h = st * .006;`,copper:`
    float t = smoothstep(.55, .78, nB(vOPos * .17)), g = nB(vOPos * .9);
    rough = .13 + .12 * g + t * .2; metal = 1.;
    col *= mix(vec3(1.), vec3(.55, .36, .34), t * .6); h = g * .004;`,bronze:`
    float g = smoothstep(.47, .66, nB(vOPos * .19) + .12 * nB(vOPos * 1.3) - .05);
    float drip = smoothstep(.5, .7, nB(vec3(vMUv.x * .6, vMUv.y * .05, .6)));
    g = clamp(g * .75 + drip * .25, 0., 1.);
    col = mix(col, vec3(.20, .40, .34) * (.7 + .6 * nB(vOPos * .8)), g * .72);
    rough = mix(.36, .78, g); metal = mix(1., .12, g); h = nB(vOPos * .7) * .02;`,verdigris:`
    float s = nB(vec3(vMUv.x * .7, vMUv.y * .06, .2)), n = nB(vOPos * .16);
    col *= mix(vec3(.72, .82, .80), vec3(1.18, 1.12, 1.08), s) * (.78 + .44 * n);
    col = mix(col, vec3(.22, .13, .09), smoothstep(.64, .76, s * .6 + n * .5) * .55);
    rough = .52 + .25 * s; metal = .22; h = s * .012;`,paint:`
    float n = nB(vOPos * .9), c = smoothstep(.69, .73, n + .05 * nB(vOPos * 4.));
    col *= .9 + .2 * nB(vOPos * .3);
    col = mix(col, vec3(.19, .10, .065), c); rough = mix(.38 + .1 * n, .85, c); metal = mix(.08, .35, c); h = -c * .012;`,iron:`
    float n = nB(vOPos * .8), r = smoothstep(.6, .75, nB(vOPos * .24));
    col *= .75 + .5 * n; col = mix(col, vec3(.17, .085, .05), r * .5);
    rough = .42 + .3 * n + r * .2; metal = .86 - r * .5; h = n * .018;`,wood:`
    float w = nB(vec3(vMUv.x * .5, vMUv.y * .02, .4)) * 3., g = nB(vec3(vMUv.x * 2.6 + w * .15, vMUv.y * .09, .1));
    float ring = .5 + .5 * sin((vMUv.x * 9. + w * 8.) * 2.2);
    float pl = abs(fract(vMUv.x / .34) - .5) * .34, fade = 1. - smoothstep(.05, .25, fwidth(vMUv.x));
    float seam = mix(1., smoothstep(0., .022, .17 - pl), fade * vData.y);
    col *= (.60 + .55 * g) * (.88 + .16 * ring * fade) * (.45 + .55 * seam);
    rough = .62 + .25 * g; metal = 0.; h = g * .02 + seam * .012;`,stone:`
    vec3 m = masonry(vMUv, vec2(1.02, .46), .028);
    float n = nB(vOPos * .55), big = nB(vOPos * .06);
    col *= mix(.62, 1., m.x) * (.80 + .34 * m.y) * (.78 + .44 * n) * (.86 + .28 * big);
    col = mix(col, vec3(.16, .19, .12), smoothstep(.58, .74, big + (n - .5) * .4) * .35);
    rough = .86; metal = 0.; h = m.x * .035 * m.z + n * .03;`,brick:`
    vec3 m = masonry(vMUv, vec2(.36, .13), .014);
    float n = nB(vOPos * .7);
    col *= mix(vec3(1.25, 1.2, 1.15), vec3(.72 + .5 * m.y), m.x) * (.75 + .5 * n);
    rough = .88; metal = 0.; h = m.x * .016 * m.z;`,plaster:`
    float n = nB(vOPos * .42), f = nB(vOPos * 2.4), streak = nB(vec3(vMUv.x * .55, vMUv.y * .045, .83));
    col *= (.86 + .22 * n) * mix(.80, 1.04, smoothstep(.3, .6, streak));
    float bare = smoothstep(.70, .74, nB(vOPos * .16) + (f - .5) * .18);
    vec3 m = masonry(vMUv, vec2(.36, .13), .014);
    col = mix(col, vec3(.40, .22, .16) * (.7 + .5 * m.y) * mix(1.3, 1., m.x), bare);
    rough = .9; metal = 0.; h = f * .012 - bare * .03;`,tile:`
    float n = nB(vOPos * .5 + vWPos * .11), l = smoothstep(.60, .72, nB(vWPos * .13));
    col *= .72 + .56 * n; col = mix(col, vec3(.25, .27, .17), l * .42);
    rough = mix(.34, .8, l) + .12 * n; metal = 0.; h = n * .01;`,fabric:`
    vec2 w = sin(vMUv * 95.); float fade = 1. - smoothstep(.01, .04, fwidth(vMUv.x));
    float fold = nB(vOPos * .25);
    col *= (.84 + .3 * fold) * (1. + .08 * w.x * w.y * fade); rough = .93; metal = 0.; h = w.x * w.y * .002 * fade + fold * .05;`,bark:`
    float g = nB(vec3(vOPos.x * 2.2, vOPos.y * .35, vOPos.z * 2.2)); col *= .55 + .9 * g; rough = .95; h = g * .05;`,leaf:`
    float n = nB(vWPos * .045), v = nB(vWPos * .31);
    vec3 turn = mix(vec3(1.), vec3(1.5, .82, .42), smoothstep(.52, .66, n) * uLeafTurn);
    col *= turn * (.74 + .52 * v); rough = .74; metal = 0.;
    float back = pow(clamp(dot(normalize(vWPos - cameraPosition), uLightDir), 0., 1.), 3.);
    emit += col * uLightColor * back * .10;`,rock:`rockSurface(vOPos, wn, col, rough, h); metal = 0.;
    float moss = smoothstep(.25, .75, wn.y) * smoothstep(.42, .58, nB(vOPos * .07)) * smoothstep(-9., 0., vOPos.y);
    col = mix(col, vec3(.15, .23, .08) * (.7 + .7 * nB(vOPos * .9)), moss * .85);`,window:`
    /* vData.x is a per-window random that decides when the lamp behind it is lit. */
    float on = smoothstep(vData.x * .75, vData.x * .75 + .14, uNight) * step(uLate * .82, fract(vData.x * 7.31));
    float flick = .93 + .07 * sin(uTime * (1.3 + vData.x * 2.) + vData.x * 40.);
    float grad = .62 + .5 * nB(vec3(vMUv * .5, vData.x));
    vec3 lamp = mix(vec3(1., .56, .20), vec3(1., .74, .40), fract(vData.x * 3.7));
    col = mix(vec3(.045, .07, .085), vec3(.05), on); rough = .09; metal = 0.;
    emit += lamp * on * flick * grad * 2.3;`,lamp:`
    float on = smoothstep(vData.x * .5, vData.x * .5 + .2, uNight);
    emit += col * (on * 7.5 + .02); col *= .5; rough = .25; metal = 0.;`,glow:`emit += col * 2.6; col *= .2; rough = .4; metal = 0.;`},Cv=`
  float above = smoothstep(-7., -2., vWPos.y);
  float sn = nB(vWPos * .11), snowAmt = uSnow * above * smoothstep(.62, .90, wn.y + (sn - .5) * .55 + (uSnow - 1.) * .35);
  #ifndef NO_WEATHER
    float up = smoothstep(.2, .9, wn.y), wet = uWet * above;
    col *= 1. - wet * (.18 + .24 * up);
    rough = mix(rough, max(.06, rough * .42), wet * (.35 + .55 * up));
    col = mix(col, vec3(.84, .89, .97), snowAmt); rough = mix(rough, .78, snowAmt); metal *= 1. - snowAmt; h = mix(h, sn * .05, snowAmt);
  #endif
  #ifndef NO_LAMPS
    vec2 luv = vWPos.xz / 150. + .5;
    vec4 lm = texture2D(uLampMap, luv);
    float dy = vWPos.y - lm.g * 64.;
    /* Lamps cannot reach the top of a roof above them. */
    float pool = lm.r * exp(-dy * dy * (dy > 0. ? .09 : .4)) * uNight * step(-6., vWPos.y) * (1. - .85 * smoothstep(.15, .7, wn.y) * smoothstep(-.6, .6, dy));
    emit += col * vec3(1., .60, .27) * pool * (1.1 - .45 * metal) * 1.5;
  #endif
`;function wv(e){let t=e=>({value:e});return{uTime:t(0),uSnow:t(0),uWet:t(0),uNight:t(0),uLate:t(0),uLeafTurn:t(.55),uWind:t(new B(1,0,.3)),uLampMap:t(null),uNoise:t(e),uSunDir:t(new B(0,1,0)),uMoonDir:t(new B(0,-1,0)),uLightDir:t(new B(0,1,0)),uLightColor:t(new U),uZenith:t(new U),uMid:t(new U),uHorizon:t(new U),uGlow:t(new U),uCloudLit:t(new U),uCloudAmb:t(new U),uCloudDeep:t(new U),uOvercast:t(0),uStars:t(0),uSunDisc:t(new U),uFogDensity:t(1),uAltitude:t(0),uDrift:t(new z),uEngineGlow:t(1),uCoverage:t(.5)}}var Tv=`
uniform vec3 uWind;
vec3 swayWind(vec3 wp, float amt, float seed){
  float s = length(uWind);
  float gust = .6 + .4 * sin(uTime * .7 + wp.x * .05 + wp.z * .04) + .35 * sin(uTime * 1.9 + wp.x * .13 + seed * 6.);
  float flut = sin(uTime * (3.1 + seed) + seed * 40. + wp.x * .8 + wp.y * .5) * .22;
  return uWind * amt * (gust * .55 + flut * (.4 + s * .5));
}`;function Ev(e,t,n={},{vertexHead:r=``,vertexBody:i=``,fragmentHead:a=``,fragment:o=``,defines:s={},uniforms:c={},physical:l=!1,sway:u=0,grain:d=!1,noShadow:f=!1}={}){let p=new(l?Cd:Sd)({vertexColors:!0,roughness:.8,metalness:0,...n});Object.assign(p.defines??={},s),p.userData={kind:t,grain:d,noShadow:f};let m=u>0||i.includes(`swayWind`);p.onBeforeCompile=n=>{for(let t of[`uTime`,`uSnow`,`uWet`,`uNight`,`uLate`,`uLeafTurn`,`uLightDir`,`uLightColor`,`uLampMap`,`uNoise`,`uWind`])n.uniforms[t]=e[t];Object.assign(n.uniforms,c),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec2 muv; attribute vec2 adata;
        varying vec3 vWPos; varying vec3 vOPos; varying vec3 vWN; varying vec2 vMUv; varying vec2 vData;
        uniform float uTime; ${m?Tv:``}
        ${r}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vOPos = position; vMUv = muv; vData = adata;
        ${u>0?`{
          #ifdef USE_INSTANCING
            mat4 im_ = instanceMatrix;
          #else
            mat4 im_ = mat4(1.);
          #endif
          vec3 base_ = (modelMatrix * im_ * vec4(0., 0., 0., 1.)).xyz;
          vec3 off_ = swayWind(base_ + position, ${u.toFixed(3)} * position.y * position.y * .1, fract(base_.x * 1.7 + base_.z));
          transformed += (transpose(mat3(im_)) * off_) / max(.05, dot(im_[0].xyz, im_[0].xyz));
        }`:``}
        ${i}`).replace(`#include <project_vertex>`,`#include <project_vertex>
        { vec4 w_ = vec4(transformed, 1.); vec3 n_ = objectNormal;
          #ifdef USE_INSTANCING
            w_ = instanceMatrix * w_; n_ = mat3(instanceMatrix) * n_;
          #endif
          vWPos = (modelMatrix * w_).xyz; vWN = mat3(modelMatrix) * n_; }`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
${xv}
${a}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec3 col = diffuseColor.rgb, emit = vec3(0.), wn = normalize(vWN) * faceDirection;
          float rough = roughnessFactor, metal = metalnessFactor, h = 0.;
          ${Sv[t]}
          ${o}
          ${Cv}
          float fw_ = fwidth(vViewPosition.x) + fwidth(vViewPosition.y);
          if (h != 0.) normal = bumpNormal(normal, h * (1. - smoothstep(.12, .9, fw_)));
          diffuseColor.rgb = col; roughnessFactor = clamp(rough, .045, 1.); metalnessFactor = clamp(metal, 0., 1.);
          totalEmissiveRadiance += emit;
        }`)};let h=`${t}|${u}|${i.length}|${r.length}|${o.length}|${a.length}|${Object.keys(s).join()}`;return p.customProgramCacheKey=()=>h,p}function ey(e){let t=(t,n,r)=>Ev(e,t,n,r),n={side:2};return{brass:t(`brass`,{metalness:1}),copper:t(`copper`,{metalness:1}),bronze:t(`bronze`,{metalness:1}),verdigris:t(`verdigris`),paint:t(`paint`),iron:t(`iron`,{metalness:.8}),wood:t(`wood`,{},{grain:!0}),stone:t(`stone`),brick:t(`brick`),plaster:t(`plaster`),tile:t(`tile`),fabric:t(`fabric`,n),bark:t(`bark`),plain:t(`plain`),rock:t(`rock`),leaf:t(`leaf`,n,{sway:.35}),window:t(`window`,{},{noShadow:!0}),lamp:t(`lamp`,{},{noShadow:!0,defines:{NO_LAMPS:1}}),glow:t(`glow`,{},{noShadow:!0,defines:{NO_LAMPS:1,NO_WEATHER:1}}),glass:t(`plain`,{transparent:!0,opacity:.24,roughness:.05,depthWrite:!1,...n},{noShadow:!0,physical:!0,defines:{NO_WEATHER:1}})}}var ty=[`uTime`,`uZenith`,`uMid`,`uHorizon`,`uGlow`,`uSunDir`,`uMoonDir`,`uLightDir`,`uLightColor`,`uOvercast`,`uStars`,`uSunDisc`,`uNoise`,`uDrift`,`uCloudLit`,`uCloudAmb`,`uCloudDeep`,`uCoverage`,`uAltitude`,`uEngineGlow`,`uNight`,`uFogDensity`],ny=`
uniform float uTime, uOvercast, uStars, uCoverage, uAltitude, uEngineGlow, uNight, uFogDensity;
uniform vec3 uZenith, uMid, uHorizon, uGlow, uSunDir, uMoonDir, uLightDir, uLightColor, uSunDisc, uCloudLit, uCloudAmb, uCloudDeep;
uniform vec2 uDrift;
uniform highp sampler3D uNoise;

/* Smooth gradient with Rayleigh-like vertical falloff and a forward-scattering lobe around the sun. */
vec3 skyGradient(vec3 d){
  float h = d.y;
  float hp = max(h, 0.);
  vec3 c = mix(uHorizon, uMid, 1. - exp(-hp * 7.5));
  c = mix(c, uZenith, 1. - exp(-hp * hp * 3.4));
  float mu = clamp(dot(d, uSunDir), -1., 1.), m = max(mu, 0.);
  float low = exp(-hp * 4.2);
  float sunUp = smoothstep(-.22, .02, uSunDir.y);
  c += uGlow * (pow(m, 5.) * .30 * low + pow(m, 28.) * .34 + pow(m, 220.) * .55) * sunUp * (1. - .9 * uOvercast);
  /* The anti-solar sky cools and gains a faint belt of Venus near the horizon. */
  c = mix(c, c * vec3(.90, .93, 1.06), (1. - m) * .5 * low);
  float mm = max(dot(d, uMoonDir), 0.);
  c += vec3(.35, .45, .75) * (pow(mm, 60.) * .16 + pow(mm, 8.) * .03) * uStars * (1. - .8 * uOvercast);
  return c;
}
vec3 skyFogColor(vec3 d){ return skyGradient(normalize(vec3(d.x, max(d.y, .0) * .35 + .012, d.z))); }
`,ry=`
float h31(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
vec3 stars(vec3 d){
  vec3 acc = vec3(0.);
  for (int l = 0; l < 2; l++) {
    float sc = l == 0 ? 130. : 260.;
    vec3 p = d * sc, id = floor(p);
    vec3 r = vec3(h31(id), h31(id + 17.), h31(id + 43.));
    if (r.x > (l == 0 ? .955 : .93)) {
      vec3 c = id + .25 + .5 * r.yzx;
      float q = length(p - c);
      float tw = .72 + .28 * sin(uTime * (1.5 + 4. * r.y) + r.z * 50.);
      acc += mix(vec3(.75, .85, 1.), vec3(1., .86, .68), r.z) * smoothstep(.34, .0, q) * pow(r.y, 4.) * (l == 0 ? 3.2 : 1.1) * tw;
    }
  }
  vec3 ax = normalize(vec3(.45, .55, .7));
  float band = exp(-pow(dot(d, ax) * 3.6, 2.));
  float n = texture(uNoise, d * .62 + .2).b, n2 = texture(uNoise, d * 1.9).b;
  acc += band * (vec3(.10, .12, .20) * smoothstep(.35, .75, n) + vec3(.13, .10, .12) * smoothstep(.55, .8, n2) * n) * .75;
  return acc * smoothstep(.0, .22, d.y);
}
vec3 fullSky(vec3 d){
  vec3 c = skyGradient(d);
  float clr = 1. - uOvercast;
  if (uStars > .01) c += stars(d) * uStars * clr * clr;
  /* Sun disc with limb darkening. */
  float s = dot(d, uSunDir), ds = smoothstep(.99988, .99994, s);
  c += uSunDisc * ds * clr * step(-.03, d.y) * 18.;
  /* Moon: shaded sphere with maria. */
  float mm = dot(d, uMoonDir);
  if (mm > .9993 && uStars > .01) {
    vec3 t = normalize(cross(uMoonDir, vec3(0., 1., 0.))), b = cross(t, uMoonDir);
    vec2 q = vec2(dot(d, t), dot(d, b)) / .0345;
    float r2 = dot(q, q);
    if (r2 < 1.) {
      vec3 nrm = vec3(q, sqrt(1. - r2));
      float lit = smoothstep(-.1, .5, dot(nrm, normalize(vec3(-.55, .25, .8))));
      float sea = texture(uNoise, vec3(q * .16 + .4, .3)).b;
      c = mix(c, vec3(1.15, 1.2, 1.3) * mix(.42, 1., smoothstep(.40, .60, sea)) * (lit * 1.5 + .04), smoothstep(1., .95, r2) * clr);
    }
  }
  /* Two decks of high cloud, sheared by wind. */
  if (d.y > .015) {
    vec2 p = d.xz / (d.y + .12);
    float a = texture(uNoise, vec3(p * .055 + uDrift * .00012, .15)).b, e = texture(uNoise, vec3(p.x * .42 + a * .6, p.y * .13 + uDrift.y * .0003, .55)).b;
    float f = smoothstep(.50, .82, a * .62 + e * .5) * smoothstep(.015, .22, d.y);
    float m = max(dot(d, uSunDir), 0.);
    vec3 cc = mix(uCloudAmb, uCloudLit, .72) * 1.05 + uGlow * pow(m, 12.) * .6 * (1. - uOvercast);
    c = mix(c, cc, f * mix(.42, .16, uNight) * (1. - uOvercast * .6));
    float oc = texture(uNoise, vec3(p * .10 + uDrift * .0002, .8)).r;
    c = mix(c, c * mix(.72, 1.18, oc), uOvercast * .75);
  }
  return c;
}
`,iy=`
const float CLOUD_TOP = 34.;
const float CLOUD_BOT = -150.;
float cloudSurface(vec2 xz){
  vec2 w = xz + uDrift;
  float a = textureLod(uNoise, vec3(w * .00115, .13), 0.).b, b = textureLod(uNoise, vec3(w * .0031, .57), 0.).r;
  float r = length(xz);
  float top = -71. + uAltitude * -1. + (a - .5) * 60. + (b - .5) * 22.;
  /* Towers rise far from the island and stay low around it, keeping the silhouette clear. */
  float far = smoothstep(170., 620., r);
  top += far * (smoothstep(.50, .74, a) * 85. + 10.);
  top -= 9. * exp(-r * r / 14000.);
  top += (uCoverage - .42) * 16.;
  return top;
}
float gEmpty; /* safe distance to march when the sample is empty */
float cloudDensity(vec3 p, float lod, bool detail, float slope){
  float top = cloudSurface(p.xz);
  vec3 q = p + vec3(uDrift.x, uTime * .35, uDrift.y);
  float base = textureLod(uNoise, q * vec3(.0078, .0105, .0078), lod).r;
  float d = (top - p.y) / 17. + (base - .60) * 3.1;
  /* Small independent drifting banks between the sea and the island. */
  float bank = textureLod(uNoise, q * vec3(.0034, .009, .0034) + .37, lod).r;
  float ring = smoothstep(105., 210., length(p.xz));
  float lane = exp(-pow((p.y + 14. + uAltitude) / 13., 2.));
  float rl = ring * lane, bd = (bank - mix(.83, .72, uCoverage)) * 6.5 * rl - (1. - rl) * 2.;
  if (max(d, bd) <= 0.) {
    float sea = max(0., p.y - top - 17. * (1.02 - .60) * 3.1) / (slope + .38), dl = max(0., abs(p.y + 14. + uAltitude) - 26.) / max(slope, .04);
    gEmpty = min(sea + 1.5, dl > 0. ? dl + 4. : 5. + max(0., -bd) * 5.);
    return max(d, bd);
  }
  d = max(d, bd);
  if (detail) {
    float e = textureLod(uNoise, q * .041, lod).g * .65 + textureLod(uNoise, q * .11, lod).g * .35;
    d -= (1. - e) * .78 * (1. - smoothstep(.0, 2.2, d) * .75);
  }
  return d;
}
`,ay=(e,t)=>Object.fromEntries(t.map(t=>[t,e[t]])),oy=class{constructor(e,t,n){this.renderer=e,this.scene=t;let r=e=>new bd({uniforms:ay(n,ty),side:1,depthWrite:!1,depthTest:!e,toneMapped:!1,vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(${e?`modelViewMatrix`:`viewMatrix`}) * position, 1.); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; ${ny} ${e?``:ry}
        void main(){
          vec3 d = normalize(vD);
          ${e?`
            /* Below the horizon the cloud sea acts as a vast bounce card. */
            vec3 c = skyGradient(d);
            vec3 sea = mix(uCloudDeep, uCloudLit, .42) * .62;
            c = mix(c, sea, smoothstep(.03, -.12, d.y));
            gl_FragColor = vec4(min(c, vec3(6.)), 1.);`:`gl_FragColor = vec4(fullSky(d), 1.);`}
        }`});this.dome=new gs(new dd(10,48,24),r(!1)),this.dome.frustumCulled=!1,this.dome.renderOrder=1e3,this.dome.name=`sky`,t.add(this.dome),this.envScene=new xi,this.envScene.add(new gs(new dd(10,24,16),r(!0))),this.pmrem=new eh(e),this.target=null,this.key=``,this.cool=0}update(e,t,n){this.cool-=e;let r=`${Math.round(t*12)}|${Math.round(n.overcast*14)}|${Math.round(n.snow*8)}`;if(r===this.key||this.cool>0&&this.target)return!1;this.key=r,this.cool=.3;let i=this.pmrem.fromScene(this.envScene,0,.1,100,{size:64});return this.scene.environment=i.texture,this.target?.dispose(),this.target=i,!0}dispose(){this.target?.dispose(),this.pmrem.dispose()}},sy={performance:{label:`Performance`,pixelRatio:1,msaa:0,cloudScale:.25,cloudSteps:40,ao:!1,shafts:!1,bloom:4,dof:!1,shadow:1536,shadowEvery:3,reflect:0,detail:.35,far:1700},balanced:{label:`Balanced`,pixelRatio:1.25,msaa:4,cloudScale:.34,cloudSteps:58,ao:!0,shafts:!0,bloom:5,dof:!1,shadow:2048,shadowEvery:2,reflect:.35,detail:.7,far:2600},cinematic:{label:`Cinematic`,pixelRatio:1.75,msaa:4,cloudScale:.5,cloudSteps:84,ao:!0,shafts:!0,bloom:6,dof:!0,shadow:4096,shadowEvery:1,reflect:.5,detail:1,far:3600}},cy=`varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,ly=`
uniform sampler2D tDepth; uniform mat4 uProjInv, uCamWorld; uniform vec2 uNF;
float viewZ(float d){ return uNF.x * uNF.y / ((uNF.y - uNF.x) * d - uNF.y); }
vec3 viewPos(vec2 uv, float d){ vec4 p = uProjInv * vec4(uv * 2. - 1., d * 2. - 1., 1.); return p.xyz / p.w; }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }`,uy=class{constructor(e,t,n,r){Object.assign(this,{renderer:e,scene:t,camera:n,U:r}),this.scale=1,this.focus=60,this.dofAmount=1,this.selection=[],this.selectionAmount=0,this.frame=0,this.quadScene=new xi;let i=new yo;i.setAttribute(`position`,new W([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new gs(i),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.quadCam=new up(-1,1,1,-1,0,1),this.prevVP=new V,this.vp=new V,this.maskMaterial=new is({color:0xffffff,side:2}),this.#t(),this.setPreset(`cinematic`)}#e(e,t,n={}){return new bd({vertexShader:cy,fragmentShader:`varying vec2 vUv;
${e}`,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...n})}#t(){let e=this.U,t={uProjInv:{value:new V},uCamWorld:{value:new V},uNF:{value:new z},tDepth:{value:null}};this.cam=t;let n=ay(e,ty);this.mClouds=this.#e(`
      layout(location = 1) out highp vec4 oDist;
      uniform float uSteps, uFar, uFrame; uniform vec2 uRes;
      ${ly} ${ny} ${iy}
      float hg(float mu, float g){ float q = 1. + g * g - 2. * g * mu; return (1. - g * g) / (12.566 * q * sqrt(q)); }
      void main(){
        float dz = texture2D(tDepth, vUv).r;
        vec3 vp = viewPos(vUv, dz), ro = cameraPosition, rd = normalize(mat3(uCamWorld) * viewPos(vUv, .5));
        float tMax = dz >= 1. ? uFar : min(uFar, length(vp));
        float ytop = CLOUD_TOP, ybot = CLOUD_BOT, t0 = 0., t1 = tMax;
        if (abs(rd.y) > 1e-4) { float a = (ytop - ro.y) / rd.y, b = (ybot - ro.y) / rd.y; t0 = max(0., min(a, b)); t1 = min(tMax, max(a, b)); }
        else if (ro.y > ytop || ro.y < ybot) t1 = -1.;
        vec4 acc = vec4(0., 0., 0., 1.); float wd = 0., ws = 0., hop = 0.;
        if (t1 > t0) {
          float jit = fract(ign(gl_FragCoord.xy) + uFrame * .61803399);
          float mu = dot(rd, uLightDir);
          float phase = mix(hg(mu, .72), hg(mu, -.18), .45) * 5.2 + .34;
          float t = t0 + jit * max(2.1, t0 * (2.35 / uSteps));
          for (int i = 0; i < 110; i++) {
            if (float(i) >= uSteps || t > t1 || acc.a < .02) break;
            vec3 p = ro + rd * t;
            float lod = clamp(log2(max(t, 1.) / 260.), 0., 3.);
            float dt = max(2.1, t * (2.35 / uSteps));
            float d = cloudDensity(p, lod, t < 1500., abs(rd.y));
            if (d > 0.) {
              /* Entering cloud after a long hop: step back by a random part of it so shells never show. */
              if (hop > dt) { t -= hop * .5 * jit; hop = 0.; continue; }
              float dens = clamp(d, 0., 1.) * .105;
              float od = 0.;
              od += max(0., cloudDensity(p + uLightDir * 5., lod, false, 1.)) * 7.;
              od += max(0., cloudDensity(p + uLightDir * 16., lod + .5, false, 1.)) * 13.;
              od += max(0., cloudDensity(p + uLightDir * 38., lod + 1., false, 1.)) * 24.;
              od = min(od, 90.) * .085;
              /* The island throws a soft shadow onto the cloud sea. */
              float k = (-4. - p.y) / max(uLightDir.y, .05);
              vec2 sp = p.xz + uLightDir.xz * k;
              float isl = k > 0. ? 1. - .62 * smoothstep(82., 38., length(sp)) * exp(-k * .003) : 1.;
              float beer = exp(-od) + .34 * exp(-od * .26) + .12 * exp(-od * .07);
              float powder = 1. - .55 * exp(-d * 2.4);
              float hgt = clamp((p.y + uAltitude + 112.) / 75., 0., 1.);
              vec3 amb = mix(uCloudDeep, uCloudAmb, hgt) * (.62 + .5 * hgt);
              vec3 sun = uCloudLit * beer * phase * powder * isl;
              /* Warm light of the engine room and city on the clouds below. */
              vec3 q = p - vec3(0., -34., 0.); float g = exp(-dot(q, q) / 2600.);
              vec3 glow = vec3(1., .46, .16) * g * (.10 + .75 * uNight) * uEngineGlow;
              vec3 S = amb + sun + glow;
              float fog = 1. - exp(-max(0., t - 260.) * .00062 * mix(1., uFogDensity, .35));
              S = mix(S, skyFogColor(rd) * 1.02, fog);
              float a = 1. - exp(-dens * dt);
              acc.rgb += S * a * acc.a; wd += t * a * acc.a; ws += a * acc.a;
              acc.a *= 1. - a;
              t += dt;
            } else { /* A varied stride keeps empty-space skipping from settling on fixed contours. */ hop = max(dt, gEmpty) * mix(.55, 1., fract(jit + float(i) * .7548777)); t += hop; }
          }
          if (t < t1 && dz >= 1. && rd.y < 0. && t > 900.) { acc.rgb += skyFogColor(rd) * acc.a; wd += t * acc.a; ws += acc.a; acc.a = 0.; }
        }
        /* Below the last step the sea always closes over. */
        if (dz >= 1. && rd.y < -.004) { float f = smoothstep(.0, -.05, rd.y); vec3 c = mix(skyFogColor(rd), uCloudDeep, .35); acc.rgb += c * acc.a * f; acc.a *= 1. - f; }
        gl_FragColor = vec4(acc.rgb, 1. - acc.a);
        oDist = vec4(ws > 0. ? wd / ws : uFar, 0., 0., 1.);
      }`,{...n,...t,uSteps:{value:80},uFar:{value:3600},uFrame:{value:0},uRes:{value:new z}},{glslVersion:null}),this.mTemporal=this.#e(`
      uniform sampler2D tCur, tDist, tHist; uniform mat4 uPrevVP; uniform vec2 uTexel; uniform float uBlend; ${ly}
      void main(){
        vec4 c = texture2D(tCur, vUv); float dist = texture2D(tDist, vUv).r;
        vec4 lo = c, hi = c, av = c;
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { if (x == 0 && y == 0) continue; vec4 s = texture2D(tCur, vUv + vec2(x, y) * uTexel); lo = min(lo, s); hi = max(hi, s); av += s; }
        av /= 9.;
        vec3 rd = normalize(mat3(uCamWorld) * viewPos(vUv, .5));
        vec4 pp = uPrevVP * vec4(cameraPosition + rd * dist, 1.);
        vec2 puv = pp.xy / pp.w * .5 + .5;
        vec4 h = texture2D(tHist, puv);
        vec4 pad = (hi - lo) * .12; h = clamp(h, lo - pad, hi + pad);
        float ok = pp.w > 0. && all(greaterThan(puv, vec2(0.))) && all(lessThan(puv, vec2(1.))) ? uBlend : 0.;
        gl_FragColor = mix(mix(c, av, .5), h, ok);
      }`,{...t,tCur:{value:null},tDist:{value:null},tHist:{value:null},uPrevVP:{value:this.prevVP},uTexel:{value:new z},uBlend:{value:.9}}),this.mAO=this.#e(`
      uniform vec2 uTexel; uniform float uRadius; ${ly}
      void main(){
        float d = texture2D(tDepth, vUv).r;
        if (d >= 1.) { gl_FragColor = vec4(1.); return; }
        vec3 p = viewPos(vUv, d);
        vec3 dx1 = viewPos(vUv + vec2(uTexel.x, 0.), texture2D(tDepth, vUv + vec2(uTexel.x, 0.)).r) - p, dx2 = p - viewPos(vUv - vec2(uTexel.x, 0.), texture2D(tDepth, vUv - vec2(uTexel.x, 0.)).r);
        vec3 dy1 = viewPos(vUv + vec2(0., uTexel.y), texture2D(tDepth, vUv + vec2(0., uTexel.y)).r) - p, dy2 = p - viewPos(vUv - vec2(0., uTexel.y), texture2D(tDepth, vUv - vec2(0., uTexel.y)).r);
        vec3 n = normalize(cross(abs(dx1.z) < abs(dx2.z) ? dx1 : dx2, abs(dy1.z) < abs(dy2.z) ? dy1 : dy2));
        float rot = ign(gl_FragCoord.xy) * 6.2832, occ = 0.;
        float R = uRadius * clamp(-p.z / 60., .35, 2.6), sr = R / -p.z;
        for (int i = 0; i < 14; i++) {
          float f = (float(i) + .5) / 14., a = rot + float(i) * 2.39996;
          vec2 o = vec2(cos(a), sin(a) * uTexel.y / uTexel.x) * sqrt(f) * sr;
          vec2 uv = vUv + o * .9; float sd = texture2D(tDepth, uv).r;
          vec3 v = viewPos(uv, sd) - p; float l2 = dot(v, v);
          occ += max(0., dot(v, n) - .012 * -p.z * .1) / (l2 + .06 * R) * (1. - smoothstep(R * R * .5, R * R * 2.2, l2)) * R;
        }
        float ao = 1. - clamp(occ / 14. * 1.35, 0., 1.);
        gl_FragColor = vec4(ao * ao * .35 + ao * .65, -p.z, 0., 1.);
      }`,{...t,uTexel:{value:new z},uRadius:{value:1.7}}),this.mAOBlur=this.#e(`
      uniform sampler2D tAO; uniform vec2 uDir;
      void main(){
        vec2 c = texture2D(tAO, vUv).rg; float s = c.r, w = 1.;
        for (int i = -3; i <= 3; i++) { if (i == 0) continue; vec2 q = texture2D(tAO, vUv + uDir * float(i)).rg; float k = exp(-abs(q.g - c.g) * 14. / max(1., c.g)) * (1. - abs(float(i)) * .2); s += q.r * k; w += k; }
        gl_FragColor = vec4(s / w, c.g, 0., 1.);
      }`,{tAO:{value:null},uDir:{value:new z}}),this.mShafts=this.#e(`
      uniform sampler2D tCloud; uniform vec3 uSunScreen; uniform float uAmt; ${ly}
      void main(){
        vec2 d = (uSunScreen.xy - vUv) / 28.; vec2 uv = vUv + d * ign(gl_FragCoord.xy); float s = 0., w = 1.;
        for (int i = 0; i < 28; i++) { float o = step(1., texture2D(tDepth, uv).r) * (1. - .92 * texture2D(tCloud, uv).a); float r = length((uv - uSunScreen.xy) * vec2(1.6, 1.)); s += o * w * exp(-r * r * 5.); w *= .955; uv += d; }
        gl_FragColor = vec4(vec3(s / 18.) * uAmt, 1.);
      }`,{...t,tCloud:{value:null},uSunScreen:{value:new B},uAmt:{value:0}}),this.mCombine=this.#e(`
      uniform sampler2D tColor, tCloud, tAO, tShafts; uniform vec2 uCloudTexel; uniform float uAO, uShafts; uniform vec3 uShaftColor;
      ${ly} ${ny}
      vec4 cloudUp(vec2 uv, float z){
        vec2 f = uv / uCloudTexel - .5, b = floor(f), q = f - b; vec4 s = vec4(0.); float w = 0.;
        for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
          vec2 u = (b + vec2(i, j) + .5) * uCloudTexel; float dz = -viewZ(texture2D(tDepth, u).r);
          float k = (i == 0 ? 1. - q.x : q.x) * (j == 0 ? 1. - q.y : q.y) + 1e-3; k /= .004 + abs(dz - z) / max(z, 1.);
          s += texture2D(tCloud, u) * k; w += k;
        }
        return s / w;
      }
      void main(){
        vec3 c = texture2D(tColor, vUv).rgb; float d = texture2D(tDepth, vUv).r, z = -viewZ(d);
        if (d < 1.) {
          vec3 vp = viewPos(vUv, d); float dist = length(vp);
          if (uAO > 0.) c *= mix(1., texture2D(tAO, vUv).r, uAO * (1. - smoothstep(260., 480., dist)));
          vec3 rd = normalize(mat3(uCamWorld) * vp), wp = cameraPosition + rd * dist;
          /* Analytic height fog: denser near the cloud tops, thin above the city. */
          float k = .030, y0 = cameraPosition.y, dy = wp.y - y0, hf = abs(dy) < .01 ? exp(-k * (y0 + 60.)) : (exp(-k * (y0 + 60.)) - exp(-k * (wp.y + 60.))) / (k * dy);
          float f = 1. - exp(-max(0., dist - 20.) * (.00022 * uFogDensity + .00085 * max(hf, 0.) * uFogDensity));
          c = mix(c, skyFogColor(rd), clamp(f, 0., .96));
        }
        vec4 cl = cloudUp(vUv, z);
        c = c * (1. - cl.a) + cl.rgb;
        c += texture2D(tShafts, vUv).r * uShaftColor * uShafts;
        gl_FragColor = vec4(min(c, vec3(60.)), 1.);
      }`,{...n,...t,tColor:{value:null},tCloud:{value:null},tAO:{value:null},tShafts:{value:null},uCloudTexel:{value:new z},uAO:{value:1},uShafts:{value:0},uShaftColor:{value:new U}}),this.mDown=this.#e(`
      uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uFirst;
      vec3 s(vec2 o){ return min(texture2D(tSrc, vUv + o * uTexel).rgb, vec3(24.)); }
      void main(){
        vec3 c = s(vec2(0.)) * .25 + (s(vec2(-1., -1.)) + s(vec2(1., -1.)) + s(vec2(-1., 1.)) + s(vec2(1., 1.))) * .125 + (s(vec2(-2., 0.)) + s(vec2(2., 0.)) + s(vec2(0., -2.)) + s(vec2(0., 2.))) * .0625;
        if (uFirst > 0.) { float l = max(c.r, max(c.g, c.b)), k = clamp(l - .95, 0., 1.1); k = k * k / 2.2; c *= max(k, l - 1.5) / max(l, 1e-4); }
        gl_FragColor = vec4(max(c, 0.), 1.);
      }`,{tSrc:{value:null},uTexel:{value:new z},uFirst:{value:0}}),this.mUp=this.#e(`
      uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uGain;
      void main(){ vec3 c = vec3(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) c += texture2D(tSrc, vUv + vec2(x, y) * uTexel).rgb * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); gl_FragColor = vec4(c / 16. * uGain, 1.); }`,{tSrc:{value:null},uTexel:{value:new z},uGain:{value:1}},{blending:2,transparent:!0}),this.mDof=this.#e(`
      uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uFocus, uMax, uRange; ${ly}
      float coc(vec2 uv){ float z = min(-viewZ(texture2D(tDepth, uv).r), 1400.); float c = (z - uFocus) / z; return clamp((abs(c) - uRange) * 1.5, 0., 1.) * (c < 0. ? -1. : .75); }
      void main(){
        float c0 = coc(vUv); vec3 s = texture2D(tSrc, vUv).rgb; float w = 1., rot = ign(gl_FragCoord.xy) * 6.2832;
        for (int i = 0; i < 30; i++) {
          float f = sqrt((float(i) + .5) / 30.), a = float(i) * 2.39996 + rot; vec2 uv = vUv + vec2(cos(a), sin(a)) * f * uMax * uTexel;
          float c = coc(uv), r = c < 0. ? abs(c) : min(abs(c), abs(c0)); float k = smoothstep(f - .18, f + .05, r);
          vec3 q = min(texture2D(tSrc, uv).rgb, vec3(9.)); s += q * k; w += k;
        }
        gl_FragColor = vec4(s / w, 1.);
      }`,{...t,tSrc:{value:null},uTexel:{value:new z},uFocus:{value:60},uMax:{value:7},uRange:{value:.2}}),this.mFinal=this.#e(`
      uniform sampler2D tSrc, tBloom, tMask; uniform float uExposure, uBloomAmt, uSel, uTime, uVignette, uFade; uniform vec2 uTexel; uniform vec3 uFadeColor;
      /* AgX (Sobotka) with a gentle saturation and contrast look. */
      vec3 agx(vec3 v){
        const mat3 M = mat3(.842479062253094, .0423282422610123, .0423756549057051, .0784335999999992, .878468636469772, .0784336, .0792237451477643, .0791661274605434, .879142973793104);
        v = M * v; v = clamp(log2(max(v, 1e-10)), -12.47393, 4.026069); v = (v + 12.47393) / 16.5;
        vec3 x2 = v * v, x4 = x2 * x2;
        return 15.5 * x4 * x2 - 40.14 * x4 * v + 31.96 * x4 - 6.868 * x2 * v + .4298 * x2 + .1191 * v - .00232;
      }
      vec3 agxEnd(vec3 v){
        const mat3 M = mat3(1.19687900512017, -.0528968517574562, -.0529716355144438, -.0980208811401368, 1.15190312990417, -.0980434501171241, -.0990297440797205, -.0989611768448433, 1.15107367264116);
        return pow(max(M * v, 0.), vec3(2.2));
      }
      vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
      void main(){
        vec3 c = texture2D(tSrc, vUv).rgb;
        c += texture2D(tBloom, vUv).rgb * uBloomAmt;
        vec2 q = vUv - .5; c *= 1. - uVignette * smoothstep(.18, .95, dot(q, q) * 2.1);
        c = agx(c * uExposure);
        c = pow(max(c, 0.), vec3(1.26)) * 1.08;
        c = mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, 1.24);
        c = agxEnd(c);
        if (uSel > .001) {
          float m = texture2D(tMask, vUv).r, o = 0.;
          for (int i = 0; i < 16; i++) { float a = float(i) * .3927; o = max(o, texture2D(tMask, vUv + vec2(cos(a), sin(a)) * uTexel * 2.6).r); }
          float e = clamp(o - m, 0., 1.), sw = .75 + .25 * sin((vUv.x + vUv.y) * 22. - uTime * 2.4);
          c = mix(c, vec3(1., .80, .46), e * uSel * sw); c += vec3(1., .7, .35) * m * uSel * .035;
        }
        c = mix(c, uFadeColor, uFade);
        float g = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 61., vec2(12.9898, 78.233))) * 43758.5453) - .5;
        gl_FragColor = vec4(toSRGB(c) + g / 190., 1.);
      }`,{tSrc:{value:null},tBloom:{value:null},tMask:{value:null},uExposure:{value:1},uBloomAmt:{value:.5},uSel:{value:0},uTime:e.uTime,uVignette:{value:.42},uTexel:{value:new z},uFade:{value:0},uFadeColor:{value:new U(.75,.72,.72)}})}setPreset(e){this.presetId=e,this.preset=sy[e],this.scale=1,this.resize()}setScale(e){Math.abs(e-this.scale)>.01&&(this.scale=e,this.resize())}resize(){let{renderer:e,preset:t}=this,n=Math.min(window.devicePixelRatio||1,2),r=window.innerWidth,i=window.innerHeight,a=Math.min(t.pixelRatio,n)*this.scale;a=Math.min(a,Math.sqrt(52e5/Math.max(1,r*i))),e.setPixelRatio(Math.min(n,2)),e.setSize(r,i,!1);let s=Math.max(2,Math.round(r*a)),c=Math.max(2,Math.round(i*a));this.size=new z(s,c),this.#n();let u={type:g,depthBuffer:!1,minFilter:o,magFilter:o},d=(e,t,n={})=>new dr(Math.max(1,Math.round(e)),Math.max(1,Math.round(t)),{...u,...n}),f=new Sc(s,c,m);this.rt={scene:d(s,c,{depthBuffer:!0,samples:t.msaa,depthTexture:f}),cloud:d(s*t.cloudScale,c*t.cloudScale,{count:2}),histA:d(s*t.cloudScale,c*t.cloudScale),histB:d(s*t.cloudScale,c*t.cloudScale),ao:d(s/2,c/2),aoB:d(s/2,c/2),shafts:d(s/4,c/4),hdr:d(s,c),hdrB:d(s,c),mask:d(s/2,c/2,{type:l,depthBuffer:!0}),bloom:Array.from({length:t.bloom},(e,t)=>d(s/2**(t+1),c/2**(t+1)))},this.cam.tDepth.value=f,this.historyValid=!1}#n(){if(this.rt)for(let e of Object.values(this.rt))for(let t of[e].flat())t.depthTexture?.dispose(),t.dispose()}#r(e,t,n=!1){this.quad.material=e,this.renderer.setRenderTarget(t),n&&this.renderer.clear(),this.renderer.render(this.quadScene,this.quadCam)}render(e,{exposure:t,shaftColor:n,shaftAmount:r,fade:i=0}){let{renderer:a,scene:o,camera:s,rt:c,preset:l,cam:u}=this;this.frame++,s.updateMatrixWorld(),u.uProjInv.value.copy(s.projectionMatrixInverse),u.uCamWorld.value.copy(s.matrixWorld),u.uNF.value.set(s.near,s.far),this.vp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),s.layers.set(0),s.layers.enable(3),a.autoClear=!0,a.setRenderTarget(c.scene),a.render(o,s),a.autoClear=!1,a.shadowMap.needsUpdate=!1;let d=s.position;this.quadCam.position.copy(d),this.quadCam.updateMatrixWorld();let f=this.mClouds.uniforms;f.uSteps.value=l.cloudSteps,f.uFar.value=l.far,f.uFrame.value=this.frame%64,this.#r(this.mClouds,c.cloud);let p=this.mTemporal.uniforms;if(p.tCur.value=c.cloud.textures[0],p.tDist.value=c.cloud.textures[1],p.tHist.value=c.histA.texture,p.uTexel.value.set(1/c.cloud.width,1/c.cloud.height),p.uBlend.value=this.historyValid?Math.exp(-e*6.5):0,this.#r(this.mTemporal,c.histB),[c.histA,c.histB]=[c.histB,c.histA],this.prevVP.copy(this.vp),this.historyValid=!0,l.ao){this.mAO.uniforms.uTexel.value.set(1/this.size.x,1/this.size.y),this.#r(this.mAO,c.ao);let e=this.mAOBlur.uniforms;e.tAO.value=c.ao.texture,e.uDir.value.set(1/c.ao.width,0),this.#r(this.mAOBlur,c.aoB),e.tAO.value=c.aoB.texture,e.uDir.value.set(0,1/c.ao.height),this.#r(this.mAOBlur,c.ao)}let m=this.mCombine.uniforms,h=0;if(l.shafts&&r>.01){let e=new B().copy(d).addScaledVector(this.U.uLightDir.value,1e3).project(s),t=new B(0,0,-1).transformDirection(s.matrixWorld).dot(this.U.uLightDir.value);t>.05&&(h=r*Math.min(1,t*1.6)*Math.max(0,1-Math.max(Math.abs(e.x),Math.abs(e.y))*.42),this.mShafts.uniforms.uSunScreen.value.set(e.x*.5+.5,e.y*.5+.5,0),this.mShafts.uniforms.uAmt.value=1,this.mShafts.uniforms.tCloud.value=c.histA.texture,h>.01&&this.#r(this.mShafts,c.shafts))}m.tColor.value=c.scene.texture,m.tCloud.value=c.histA.texture,m.tAO.value=c.ao.texture,m.tShafts.value=c.shafts.texture,m.uCloudTexel.value.set(1/c.histA.width,1/c.histA.height),m.uAO.value=+!!l.ao,m.uShafts.value=h,m.uShaftColor.value.copy(n),this.#r(this.mCombine,c.hdr),s.layers.set(1);let g=o.environment,_=o.background;if(a.setRenderTarget(c.hdr),a.render(o,s),o.environment=g,o.background=_,this.selectionAmount>.001&&this.selection.length){for(let e of this.selection)e.traverse(e=>e.layers.enable(2));s.layers.set(2),o.overrideMaterial=this.maskMaterial,a.setRenderTarget(c.mask),a.setClearColor(0,0),a.clear(),a.render(o,s),o.overrideMaterial=null;for(let e of this.selection)e.traverse(e=>e.layers.disable(2))}s.layers.set(0);let v=c.hdr;if(l.dof&&this.dofAmount>.01){let e=this.mDof.uniforms;e.tSrc.value=c.hdr.texture,e.uTexel.value.set(1/this.size.x,1/this.size.y),e.uFocus.value=this.focus,e.uMax.value=this.size.y/1080*6*this.dofAmount,e.uRange.value=.42,this.#r(this.mDof,c.hdrB),v=c.hdrB}let y=v.texture,b=this.size.x,x=this.size.y;c.bloom.forEach((e,t)=>{let n=this.mDown.uniforms;n.tSrc.value=y,n.uTexel.value.set(1/b,1/x),n.uFirst.value=+(t===0),this.#r(this.mDown,e),y=e.texture,b=e.width,x=e.height});for(let e=c.bloom.length-1;e>0;e--){let t=this.mUp.uniforms;t.tSrc.value=c.bloom[e].texture,t.uTexel.value.set(1/c.bloom[e].width,1/c.bloom[e].height),t.uGain.value=.82,this.#r(this.mUp,c.bloom[e-1])}let S=this.mFinal.uniforms;S.tSrc.value=v.texture,S.tBloom.value=c.bloom[0].texture,S.tMask.value=c.mask.texture,S.uExposure.value=t,S.uSel.value=this.selection.length?this.selectionAmount:0,S.uTexel.value.set(1/this.size.x,1/this.size.y),S.uFade.value=i,S.uBloomAmt.value=.2,this.#r(this.mFinal,null)}dispose(){this.#n(),this.quad.geometry.dispose();for(let e of Object.keys(this))this[e]?.isMaterial&&this[e].dispose()}},dy=e=>new U(e),fy=[[0,`#060c1e`,`#0c1730`,`#1c2b49`,`#33456e`,`#9db9ff`,0,`#6f86b8`,`#1a2746`,`#0c1428`,1.75,.9],[4.6,`#081026`,`#12203f`,`#2b3555`,`#4a4a70`,`#9db9ff`,0,`#6c7fae`,`#1d2a4a`,`#0e172d`,1.7,.9],[5.5,`#17295a`,`#465a8c`,`#cf8f86`,`#ff9a73`,`#ff8a5a`,.25,`#e8a99c`,`#5a6390`,`#2b3358`,1.4,1],[6.5,`#2f5591`,`#8aa0c6`,`#ffc596`,`#ff9f58`,`#ff9a56`,2.5,`#ffc59a`,`#8d92b8`,`#545e8a`,1.12,1],[8.2,`#2a66ae`,`#7db0dd`,`#ecdfca`,`#ffdca6`,`#ffdcb0`,4,`#fff0dc`,`#a9bfdc`,`#6f8bb4`,1,1],[12,`#1f5fb0`,`#66a6df`,`#cbe1ee`,`#fff3da`,`#fff3e2`,4.7,`#ffffff`,`#b4cbe4`,`#7a99c2`,.94,1],[15.4,`#2765ad`,`#76acd8`,`#e4dfcd`,`#ffe6b8`,`#ffe6c2`,4.3,`#fff6e4`,`#b0c2da`,`#7690b8`,.97,1],[17.2,`#35639f`,`#94aec4`,`#ffd7a3`,`#ffb862`,`#ffb873`,3.9,`#ffdcae`,`#a2a6c2`,`#656f98`,1.05,1],[18.3,`#37508c`,`#a5869f`,`#ff9d66`,`#ff7a40`,`#ff8143`,2.3,`#ffab7a`,`#8a7fa3`,`#4d4f7c`,1.18,1],[19.1,`#1c3468`,`#56659a`,`#d58f8f`,`#e57f6c`,`#ff7a4a`,.15,`#c08f9f`,`#4f5a8a`,`#2a3360`,1.4,1],[20.1,`#0c1b40`,`#1d3364`,`#475a8c`,`#6d6f9c`,`#9db9ff`,0,`#7c90c0`,`#24345c`,`#111c3a`,1.65,.95],[22,`#060d20`,`#0d1933`,`#1f2f50`,`#36486f`,`#9db9ff`,0,`#6f86b8`,`#1b2848`,`#0c152a`,1.75,.9]].map(e=>({h:e[0],zenith:dy(e[1]),mid:dy(e[2]),horizon:dy(e[3]),glow:dy(e[4]),sun:dy(e[5]),power:e[6],lit:dy(e[7]),amb:dy(e[8]),deep:dy(e[9]),exposure:e[10],env:e[11]}));fy.push({...fy[0],h:24});var py=[[0,`Midnight`],[1.2,`Moonlit night`],[4.6,`Early dawn`],[6,`Golden sunrise`],[7.6,`Bright morning`],[11,`Midday`],[14,`Late afternoon`],[16.4,`Golden hour`],[17.9,`Sunset`],[18.9,`Blue hour`],[20.2,`Moonlit night`],[23.4,`Midnight`]],my=e=>{let t=py[0][1];for(let[n,r]of py)e>=n&&(t=r);return t},hy=new B(.8,0,-.6),gy=new B(.28,.87,.42).normalize(),_y=class e{constructor(){this.sun=new B,this.moon=new B,this.light=new B,this.c={};for(let e of[`zenith`,`mid`,`horizon`,`glow`,`sun`,`lit`,`amb`,`deep`])this.c[e]=new U;this.lightColor=new U}static sunAt(e,t){let n=(e-6)/12.6*Math.PI,r=e<6||e>18.6?Math.PI+fv(e-18.6,24)/11.4*Math.PI:n;return t.copy(hy).multiplyScalar(Math.cos(r)).addScaledVector(gy,Math.sin(r)).normalize()}evaluate(t,n,r=1){let i=fv(t,24),a=0;for(;a<fy.length-2&&fy[a+1].h<=i;)a++;let o=fy[a],s=fy[a+1],c=uv(0,1,(i-o.h)/(s.h-o.h)),l=this.c;for(let e in l)l[e].copy(o[e]).lerp(s[e],c);let u=q(o.power,s.power,c);this.exposure=q(o.exposure,s.exposure,c),this.env=q(o.env,s.env,c)*r,e.sunAt(i,this.sun),this.moon.copy(this.sun).negate().add(new B(-.25,.16,-.3)).normalize();let d=this.sun.y;this.night=uv(.13,-.1,d),this.stars=uv(-.06,-.28,d);let f=n.overcast,p=new U,m=(e,t,n,r=1)=>{let i=e.r*.2126+e.g*.7152+e.b*.0722;p.setRGB(i*n[0]*r,i*n[1]*r,i*n[2]*r),e.lerp(p,t)},h=[.92,1,1.1],g=n.snow;m(l.zenith,.86*f,h,q(1.7,2.3,g)),m(l.mid,.86*f,h,q(.95,1.2,g)),m(l.horizon,.8*f,h,q(.72,1,g)),m(l.glow,.85*f,h,.5),m(l.lit,.75*f,h,.62),m(l.amb,.6*f,h,.9),m(l.deep,.5*f,h,.85),u*=1-.88*f;let _=uv(-.02,.07,d),v=uv(.02,.2,this.moon.y)*uv(.02,-.1,d);return u*_>.001||d>0?(this.light.copy(this.sun),this.light.y=Math.max(this.light.y,.045),this.light.normalize(),this.lightColor.copy(l.sun),this.lightPower=u*_):(this.light.copy(this.moon),this.lightColor.set(`#8fb0ff`),this.lightPower=.62*v*(1-.8*f)),this.lightPower*=q(.6,1,lv(r))*(r>1?r:1),this.fog=1+n.mist*5.5,this}},vy={clear:{overcast:0,rain:0,snow:0,mist:0,coverage:.42,wind:1},overcast:{overcast:.82,rain:0,snow:0,mist:.16,coverage:.86,wind:1.15},rain:{overcast:1,rain:1,snow:0,mist:.62,coverage:1,wind:1.5},snow:{overcast:.8,rain:0,snow:1,mist:.42,coverage:.9,wind:.75}},yy=class{constructor(){this.kind=`clear`,Object.assign(this,vy.clear),this.wet=0,this.cover=0,this.reservoir=.7}set(e){vy[e]&&(this.kind=e)}jump(e){this.set(e),Object.assign(this,vy[e]),this.wet=this.rain,this.cover=this.snow}step(e){let t=vy[this.kind],n=(n,r)=>{this[n]+=(t[n]-this[n])*(1-Math.exp(-e/r))};n(`coverage`,3.2),n(`overcast`,4),n(`wind`,4.5),n(`mist`,6);let r=uv(.45,.78,this.overcast);this.rain+=(t.rain*r-this.rain)*(1-Math.exp(-e/3.5)),this.snow+=(t.snow*r-this.snow)*(1-Math.exp(-e/3.5)),this.wet+=(Math.min(1,this.rain*1.4)-this.wet)*(1-Math.exp(-e/(this.rain>.2?5:16))),this.cover+=(Math.min(1,this.snow*1.3)-this.cover)*(1-Math.exp(-e/(this.snow>.2?11:9)));let i=this.rain*.012+this.cover*(1-this.snow)*.01,a=.0022*(.4+this.reservoir);return this.reservoir=lv(this.reservoir+(i-a+(.45-this.reservoir)*6e-4)*e,.06,1),this}},by=`
uniform sampler2D tDepth; uniform vec2 uNF, uFxRes;
float fxDepth(float z, float soft){
  float d = texture2D(tDepth, gl_FragCoord.xy / uFxRes).r;
  float s = uNF.x * uNF.y / (uNF.y - (uNF.y - uNF.x) * d);
  return smoothstep(0., soft, s - z);
}`,xy=()=>{let e=new pp;return e.setAttribute(`position`,new W([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e},Sy=class{constructor(e,t,n=0){let r={aPos:[],aVel:[],aShape:[],aTint:[],aBirth:[]},i=e.rng.fork(`puffs`+n);for(let e of t)for(let t=0;t<e.n;t++)r.aPos.push(e.x+i.gauss()*(e.sx??.05),e.y+i.gauss()*(e.sy??0),e.z+i.gauss()*(e.sz??e.sx??.05)),r.aVel.push((e.vx??0)+i.gauss()*.12,e.vy??1,(e.vz??0)+i.gauss()*.12,e.wind??1),r.aShape.push(e.life*i.range(.8,1.25),e.s0,e.s1,(t+i.next())/e.n),r.aTint.push(...e.color??[1,1,1],e.alpha??.4),r.aBirth.push(-1);for(let e=0;e<n;e++)r.aPos.push(0,-999,0),r.aVel.push(0,1,0,1),r.aShape.push(1,.1,1,i.next()),r.aTint.push(1,1,1,0),r.aBirth.push(0);let a=xy();this.count=r.aBirth.length;for(let[e,t]of[[`aPos`,3],[`aVel`,4],[`aShape`,4],[`aTint`,4],[`aBirth`,1]])a.setAttribute(e,new bs(new Float32Array(r[e]),t));a.instanceCount=this.count;let{U:o}=e,s=new bd({uniforms:{...ay(o,ty),...e.fxUniforms,uWind:o.uWind},transparent:!0,depthWrite:!1,depthTest:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:`
        attribute vec3 aPos; attribute vec4 aVel, aShape, aTint; attribute float aBirth;
        uniform float uTime; uniform vec3 uWind; varying vec2 vP; varying vec4 vC; varying float vZ, vA, vSeed, vSize; varying vec3 vW;
        void main(){
          float life = aShape.x, a = aBirth < 0. ? fract(uTime / life + aShape.w) : (uTime - aBirth) / life;
          if (a < 0. || a > 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
          float t = a * life, s = mix(aShape.y, aShape.z, pow(a, .62));
          vec3 p = aPos + aVel.xyz * (1. - exp(-t * .55)) / .55 + uWind * aVel.w * t * t / (t + 1.6) * 1.15;
          p += vec3(sin(t * 1.1 + aShape.w * 40.), 0., cos(t * .9 + aShape.w * 63.)) * a * .5 * aShape.z * .4;
          vec4 w = modelMatrix * vec4(p, 1.), v = viewMatrix * w; vW = w.xyz;
          float r = aShape.w * 43. + t * .16, c = cos(r), q = sin(r);
          v.xy += mat2(c, q, -q, c) * position.xy * s;
          vZ = -v.z; vP = position.xy; vC = aTint; vA = smoothstep(0., .12, a) * pow(1. - a, 1.4); vSeed = aShape.w; vSize = s; gl_Position = projectionMatrix * v;
        }`,fragmentShader:`
        varying vec2 vP; varying vec4 vC; varying float vZ, vA, vSeed, vSize; varying vec3 vW; ${by} ${ny}
        void main(){
          float r = dot(vP, vP); if (r > 1.) discard;
          float n = texture(uNoise, vec3(vP * .17 + vSeed * 7., vSeed * 3. + uTime * .02)).r;
          float n2 = texture(uNoise, vec3(vP * .46 + vSeed * 3., vSeed * 5. - uTime * .03)).g;
          float a = pow(1. - r, 1.2) * smoothstep(.95, .15, (1. - n) * 1.25 + (1. - n2) * .55 - .28 + r * .35) * vC.a * vA * fxDepth(vZ, min(1.2, vSize)) * smoothstep(.6, 3., vZ);
          if (a < .003) discard;
          vec3 N = normalize(vec3(vP, sqrt(1. - r) + .4));
          vec3 L = (uMid * .42 + uCloudAmb * .5) + uLightColor * (.11 + .13 * clamp(dot(mat3(viewMatrix) * uLightDir, N), 0., 1.));
          L += vec3(1., .55, .25) * uNight * .10 * exp(-max(0., vW.y - 8.) * .12) * step(-5., vW.y) + vec3(1., .5, .2) * step(vW.y, -5.) * .18 * uEngineGlow;
          gl_FragColor = vec4(vC.rgb * L * a, a);
        }`});this.mesh=new gs(a,s),this.mesh.frustumCulled=!1,this.mesh.layers.set(1),this.mesh.renderOrder=5,this.mesh.name=`puffs`,this.next=0,this.full=this.count}emit(e,t,n,r,i,a,o,s,c,l,u,d){let f=this.next,p=this.mesh.geometry.attributes;this.next=(f+1)%this.count,p.aPos.setXYZ(f,t,n,r),p.aVel.setXYZW(f,i,a,o,1),p.aShape.setXYZW(f,s,c,l,f*.618%1),p.aTint.setXYZW(f,...u,d),p.aBirth.setX(f,e);for(let e in p)p[e].isInstancedBufferAttribute&&(p[e].addUpdateRange?.(f*p[e].itemSize,p[e].itemSize),p[e].needsUpdate=!0)}},Cy=class{constructor(e){let t=9e3,n=xy(),r=new Float32Array(t*4),i=e.rng.fork(`rain`);for(let e=0;e<r.length;e++)r[e]=i.next();n.setAttribute(`aSeed`,new bs(r,4)),n.instanceCount=t,this.N=t,this.uniforms={...ay(e.U,ty),...e.fxUniforms,uWind:e.U.uWind,uRain:{value:0},uSnowf:{value:0},uDust:{value:0},uFall:{value:new B},uCam:{value:new B}};let a=new bd({uniforms:this.uniforms,transparent:!0,depthWrite:!1,depthTest:!1,side:2,vertexShader:`
        attribute vec4 aSeed; uniform float uTime, uRain, uSnowf, uDust; uniform vec3 uFall, uCam, uWind; varying vec2 vP; varying float vZ, vA, vK;
        void main(){
          float k = aSeed.w; // which population this instance belongs to
          float amt = uRain + uSnowf; bool rain = uRain >= uSnowf;
          float dust = step(k, .07) * uDust * (1. - clamp(amt * 2., 0., 1.));
          float on = max(step(k, amt), dust);
          if (on < .02) { gl_Position = vec4(2., 2., 2., 1.); return; }
          vec3 B = rain && dust < .5 ? vec3(46., 40., 46.) : vec3(54., 34., 54.);
          if (dust > .0) B = vec3(34., 22., 34.);
          vec3 p = aSeed.xyz * B;
          if (dust > 0.) p += uWind * uTime * .5 + vec3(sin(uTime * .3 + aSeed.x * 40.), sin(uTime * .23 + aSeed.y * 50.), cos(uTime * .27 + aSeed.z * 30.)) * .8;
          else { p += uFall * (.85 + .3 * fract(k * 37.)); if (!rain) p += vec3(sin(uTime * 1.1 + aSeed.x * 50.), 0., cos(uTime * .9 + aSeed.z * 50.)) * .55; }
          p = mod(p - uCam, B) - B * .5 + uCam;
          vec4 v = viewMatrix * vec4(p, 1.); vZ = -v.z;
          if (dust > 0.) { v.xy += position.xy * .016; vK = 2.; vA = dust * smoothstep(17., 8., vZ) * smoothstep(2.5, 5., vZ) * .5; }
          else if (rain) { vec3 dir = normalize(mat3(viewMatrix) * (vec3(0., -30., 0.) + uWind * 9.)); vec2 s = normalize(vec2(-dir.y, dir.x) + 1e-4); v.xyz += dir * position.y * .62 + vec3(s, 0.) * position.x * max(.010, vZ * .0012); vK = 0.; vA = .62; }
          else { v.xy += position.xy * mix(.035, .075, fract(k * 91.)); vK = 1.; vA = .9; }
          vA *= smoothstep(1., 5., vZ) * smoothstep(26., 16., vZ); vP = position.xy; gl_Position = projectionMatrix * v;
        }`,fragmentShader:`varying vec2 vP; varying float vZ, vA, vK; ${by} ${ny}
        void main(){ float a = vK < .5 ? (1. - abs(vP.x)) * (1. - abs(vP.y)) : smoothstep(1., .1, length(vP)); a *= vA * fxDepth(vZ, .1); if (a < .004) discard;
          vec3 c = vK > 1.5 ? uLightColor * .5 + uMid * .3 : uMid * .7 + uCloudLit * .45 + uHorizon * .3; gl_FragColor = vec4(c, a); }`});this.mesh=new gs(n,a),this.mesh.frustumCulled=!1,this.mesh.layers.set(1),this.mesh.renderOrder=20,e.scene.add(this.mesh),e.onPreset(e=>n.instanceCount=Math.round(t*e.detail))}update(e,t,n,r,i){let a=this.uniforms;a.uRain.value=t.rain,a.uSnowf.value=t.snow,a.uDust.value=i,a.uCam.value.copy(r.position);let o=t.rain>=t.snow;a.uFall.value.x+=n.x*(o?7:2.4)*e,a.uFall.value.z+=n.z*(o?7:2.4)*e,a.uFall.value.y-=(o?27:2.1)*e,this.mesh.visible=t.rain+t.snow+i>.01}},wy=576;function Ty(e){let t=1536,n=t/150,r=e=>(e+75)*n,i=e=>{let n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`,{willReadFrequently:!0});return r.lineCap=r.lineJoin=`round`,r.strokeStyle=r.fillStyle=`#fff`,e(r),r.getImageData(0,0,t,t).data},a=(e,t,i)=>{e.lineWidth=i*n,e.beginPath(),t.forEach((t,n)=>n?e.lineTo(r(t[0]),r(t[2])):e.moveTo(r(t[0]),r(t[2]))),e.stroke()},s=(e,t,i,a)=>{e.beginPath(),e.arc(r(t),r(i),a*n,0,K),e.fill()},l=i(t=>{t.filter=`blur(2px)`;for(let n of e.streets)a(t,n.path.pts,n.w*2)}),u=i(e=>{e.filter=`blur(1px)`;let t=J.tower;s(e,t.x,t.z,t.r+.4);for(let[t,n,r]of[[5,27.2,3.4],[57,-7,4.2],[-56,7,3.8],[-33,10,2.6],[20,-3,2.4],[J.blossom.x,J.blossom.z,5.6],[10,-29,2.2]])s(e,t,n,r)}),d=i(t=>{t.filter=`blur(9px)`;for(let n of e.rivers)a(t,n.path.pts,n.w*2+1.5);t.beginPath(),t.ellipse(r(J.lake.x),r(J.lake.z),(J.lake.rx+1.2)*n,(J.lake.rz+1.2)*n,0,0,K),t.fill()}),f=new Uint8Array(t*t*4);for(let e=0;e<t*t;e++)f[e*4]=l[e*4+3],f[e*4+1]=u[e*4+3],f[e*4+2]=d[e*4+3],f[e*4+3]=255;let p=new ys(f,t,t);return p.minFilter=c,p.magFilter=o,p.generateMipmaps=!0,p.anisotropy=4,p.needsUpdate=!0,{texture:p,sample:(e,n,i)=>{let a=Math.round(r(e)),o=Math.round(r(n));return a<0||o<0||a>=t||o>=t?0:f[(o*t+a)*4+i]/255}}}var Ey=`
  vec3 p = vOPos;
  vec4 mk = texture2D(uMask, p.xz / 150. + .5);
  float n1 = nB(p * .045), n2 = nB(p * .12 + .3), n3 = nB(p * .85);
  float alt = p.y + (n1 - .5) * 9.;
  float veg = smoothstep(.70, .86, wn.y + (n2 - .5) * .3) * (1. - smoothstep(12.5, 18., alt));
  vec3 g = mix(vec3(.070, .125, .034), vec3(.165, .205, .062), smoothstep(.3, .7, n1));
  g = mix(g, vec3(.31, .275, .10), smoothstep(.50, .70, n2) * .55);
  g *= .62 + .72 * n3;
  col = mix(col, g, veg); rough = mix(rough, .95, veg); h = mix(h, (n3 - .5) * .05 * (1. - smoothstep(.02, .09, max(length(dFdx(p)), length(dFdy(p))))), veg);
  vec3 sand = vec3(.42, .35, .24) * (.7 + .5 * n3);
  col = mix(col, sand, smoothstep(.25, .8, mk.b) * smoothstep(.6, .85, wn.y) * .85);
  /* Setts in the streets, concentric paving on the squares. */
  float pathA = smoothstep(.38, .62, mk.r + (n3 - .5) * .22);
  vec3 cb = masonry(p.xz + (n2 - .5) * .5, vec2(.23, .16), .028);
  vec3 cobble = vec3(.40, .36, .31) * (.62 + .55 * cb.y) * mix(.42, 1., cb.x) * (.8 + .4 * n2);
  float centre = smoothstep(.9, .3, mk.r) ;
  cobble = mix(cobble, g * .9 + .02, centre * .25 * (1. - cb.x));
  col = mix(col, cobble, pathA); rough = mix(rough, .82, pathA); h = mix(h, cb.x * .022 * cb.z, pathA);
  float paveA = smoothstep(.45, .55, mk.g);
  vec2 pc = p.xz; float rr = length(pc);
  vec2 puv = rr < 13. ? vec2(atan(pc.y, pc.x) * max(2., floor(rr / .55) * .55), rr) : pc;
  vec3 pv = masonry(puv, vec2(rr < 13. ? .72 : .52, rr < 13. ? .55 : .34), .03);
  vec3 slab = mix(vec3(.50, .45, .38), vec3(.40, .33, .28), step(.5, fract(floor(rr / 1.1) * .5)) * step(rr, 13.)) * (.75 + .4 * pv.y) * mix(.5, 1., pv.x) * (.82 + .36 * n2);
  col = mix(col, slab, paveA); rough = mix(rough, .72, paveA); h = mix(h, pv.x * .016 * pv.z, paveA);
  float puddle = uWet * max(pathA, paveA) * smoothstep(.50, .60, nB(p * .07 + .6)) * step(.95, wn.y);
  rough = mix(rough, .04, puddle); col *= 1. - .45 * puddle; h *= 1. - puddle;
`;function e2(e){let{layout:t,U:n,root:r}=e,i=Ty(t);e.mask=i;let a=109631,o=new Float32Array(a*3),s=new Float32Array(a*3),c=new Float32Array(a*3).fill(1),l=(e,n,r)=>{let i=t.normalAt(n,r);o.set([n,t.groundAt(n,r),r],e*3),s.set(i,e*3)};l(0,0,0);let u=[];for(let e=0;e<190;e++){let n=((e+1)/190)**.86;for(let r=0;r<=wy;r++){let i=r/wy*K,a=t.rim(i)*n;if(l(1+e*577+r,Math.cos(i)*a,Math.sin(i)*a),r===wy)continue;let o=1+e*577+r;if(e===0)u.push(0,o+1,o);else{let e=o-577;u.push(e,e+1,o,e+1,o+1,o)}}}let d=new yo;d.setAttribute(`position`,new io(o,3)),d.setAttribute(`normal`,new io(s,3)),d.setAttribute(`color`,new io(c,3)),d.setIndex(u);let f=new gs(d,Ev(n,`rock`,{},{uniforms:{uMask:{value:i.texture}},fragmentHead:`uniform sampler2D uMask;`,fragment:Ey}));f.name=`terrain`,f.castShadow=f.receiveShadow=!0,r.add(f),e.terrain=f,e.own(i.texture)}function t2(e){let{layout:t,root:n,mats:r}=e,i=new Float32Array(292539),a=[];for(let e=0;e<=168;e++)for(let n=0;n<=wy;n++){let r=n%wy/wy*K,o=e/168,[s,c]=t.rock(r,o);if(e===0&&(s=t.rim(r),c=t.groundAt(Math.cos(r)*s,Math.sin(r)*s)),i.set([Math.cos(r)*s,c,Math.sin(r)*s],(e*577+n)*3),e<168&&n<wy){let t=e*577+n;a.push(t,t+1,t+577,t+1,t+577+1,t+577)}}let o=new yo;o.setAttribute(`position`,new io(i,3)),o.setIndex(a),o.computeVertexNormals();let s=o.attributes.normal;for(let e=0;e<=168;e++){let t=e*577,n=t+wy,r=new B(s.getX(t)+s.getX(n),s.getY(t)+s.getY(n),s.getZ(t)+s.getZ(n)).normalize();s.setXYZ(t,r.x,r.y,r.z),s.setXYZ(n,r.x,r.y,r.z)}o.setAttribute(`color`,new io(new Float32Array(292539).fill(1),3));let c=new gs(o,r.rock);c.name=`rock`,c.castShadow=c.receiveShadow=!0,n.add(c),e.rock=c}function n2(e,{radius:t,depth:n,seed:r,top:i}){let a=e.layout.noise,o=[],s=[],c=e=>t*(1+.16*a.fbm2(Math.cos(e)*1.3+r,Math.sin(e)*1.3,3)+.05*a.n2(Math.cos(e)*6+r,Math.sin(e)*6));for(let e=0;e<=46;e++)for(let l=0;l<97;l++){let u=l%96/96*K,d=e/46,f=c(u),p=Math.cos(u),m=Math.sin(u),h,g;if(d<.42){let e=d/.42;h=f*e,g=i(p*h,m*h)*(1-uv(.82,1,e)*.4)}else{let e=Math.min(1,(d-.42)/.58);h=f*(1-e)**.62*(1+.06*Math.sin(e*9+u*2)),g=q(i(p*f,m*f)*.6,-n,e**.85);let o=uv(0,.12,e)*uv(1,.9,e);h+=o*a.fbm3(p*h*.16+r,g*.2,m*h*.16,4)*t*.3,g+=o*a.n3(p*h*.3,r,m*h*.3)*n*.1}if(o.push(p*h,g,m*h),e<46&&l<96){let t=e*97+l;s.push(t,t+1,t+97,t+1,t+97+1,t+97)}}let l=new yo;l.setAttribute(`position`,new W(o,3)),l.setIndex(s),l.computeVertexNormals();let u=l.attributes.normal;for(let e=0;e<=46;e++){let t=e*97,n=t+97-1,r=new B(u.getX(t)+u.getX(n),u.getY(t)+u.getY(n),u.getZ(t)+u.getZ(n)).normalize();u.setXYZ(t,r.x,r.y,r.z),u.setXYZ(n,r.x,r.y,r.z)}return l.setAttribute(`color`,new W(new Float32Array(o.length).fill(1),3)),{geometry:l,rim:c}}function r2(e){let t=new Float32Array(1048576),n=512/150;for(let r of e.lamps){let e=(r.r??5.5)*1.5,i=(r.x+75)*n,a=(r.z+75)*n,o=Math.ceil(e*n);for(let s=Math.max(0,Math.floor(a-o));s<Math.min(512,a+o);s++)for(let c=Math.max(0,Math.floor(i-o));c<Math.min(512,i+o);c++){let o=Math.hypot(c+.5-i,s+.5-a)/n,l=(r.i??1)*Math.max(0,1-o/e)**2/(.35+o*o*.16),u=(s*512+c)*4;t[u]+=l,t[u+1]+=l*(r.y/64)}}let r=new Uint16Array(1048576);for(let e=0;e<262144;e++){let n=t[e*4];r[e*4]=eo.toHalfFloat(Math.min(3,n)),r[e*4+1]=eo.toHalfFloat(n>1e-5?t[e*4+1]/n:0)}let i=new ys(r,512,512,w,g);i.minFilter=i.magFilter=o,i.needsUpdate=!0,e.U.uLampMap.value=i,e.own(i)}var i2=class{constructor(e){this.ctx=e;let{U:t,layout:n,root:r}=e;this.uniforms={...ay(t,ty),uRain:{value:0},uFreeze:{value:0},uFlow:{value:1},tReflect:{value:null},uReflect:{value:0},uReflMat:{value:new V},uWind:t.uWind},this.material=new bd({uniforms:this.uniforms,transparent:!0,depthWrite:!0,side:2,vertexShader:`
        attribute vec2 flow; attribute vec3 info; // flow: metres across/along, info: depth, edge, foam
        varying vec3 vW; varying vec2 vF; varying vec3 vI; varying vec4 vR; uniform mat4 uReflMat;
        void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vF = flow; vI = info; vR = uReflMat * w; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
        varying vec3 vW; varying vec2 vF; varying vec3 vI; varying vec4 vR;
        uniform float uRain, uFreeze, uFlow, uReflect; uniform sampler2D tReflect; uniform vec3 uWind; ${ny}
        float n(vec3 p){ return texture(uNoise, p).b; }
        float wave(vec2 p){
          #ifdef LAKE
            return n(vec3(p * .075 + uWind.xz * uTime * .010, uTime * .021)) * .9 + n(vec3(p * .21 - uWind.zx * uTime * .016, uTime * .05)) * .42;
          #else
            return n(vec3(p.x * .16, p.y * .07 - uTime * .085 * uFlow, uTime * .02)) + n(vec3(p.x * .42, p.y * .21 - uTime * .20 * uFlow, .5)) * .5;
          #endif
        }
        vec2 ripples(vec2 p){
          vec2 g = vec2(0.);
          for (int i = 0; i < 2; i++) { vec2 q = p * (1.3 + float(i) * .7) + float(i) * 3.7, id = floor(q), f = fract(q) - .5; float r = fract(sin(dot(id, vec2(12.98, 78.2))) * 43758.5); float t = fract(uTime * .9 + r); float d = length(f), w = sin((d - t * .5) * 42.) * smoothstep(.09, 0., abs(d - t * .5)) * (1. - t); g += f / max(d, .02) * w; }
          return g;
        }
        void main(){
          vec2 p = vF; float e = .12; float h0 = wave(p);
          #ifdef LAKE
            float amp = .55 + .5 * length(uWind);
          #else
            float amp = 1.15;
          #endif
          vec2 g = vec2(wave(p + vec2(e, 0.)) - h0, wave(p + vec2(0., e)) - h0) / e * .20 * amp + ripples(vW.xz) * uRain * .16;
          vec3 V = normalize(cameraPosition - vW); float dist = length(cameraPosition - vW);
          g *= 1. / (1. + dist * .012);
          vec3 N = normalize(vec3(-g.x, 1., -g.y));
          float nv = max(dot(N, V), .02), F = .025 + .975 * pow(1. - nv, 5.);
          vec3 R = reflect(-V, N); R.y = abs(R.y);
          vec3 refl = skyGradient(R);
          if (uReflect > 0.) { vec2 ruv = vR.xy / vR.w + N.xz * vec2(.35, .6) * .18; vec4 q = texture2D(tReflect, clamp(ruv, .002, .998)); refl = mix(refl, q.rgb, uReflect); }
          vec3 light = uMid * .55 + uCloudAmb * .25 + uLightColor * max(uLightDir.y, 0.) * .20;
          vec3 shallow = vec3(.12, .30, .27), deep = vec3(.014, .070, .085);
          float dep = clamp(vI.x, 0., 1.);
          vec3 body = mix(shallow, deep, pow(dep, .7)) * light;
          float foamN = n(vec3(p.x * .55, p.y * .16 - uTime * .22 * uFlow, .2)) * .6 + n(vec3(p.x * 1.3, p.y * .5 - uTime * .55 * uFlow, .7)) * .5;
          float foam = smoothstep(.66 - vI.z * .24 - vI.y * .10, .94 - vI.z * .20, foamN) * clamp(vI.z * 1.4 + vI.y * .35, 0., 1.);
          vec3 c = mix(body, refl, F);
          float sp = pow(max(dot(R, uLightDir), 0.), 380.) * 3.6 + pow(max(dot(R, uLightDir), 0.), 60.) * .10;
          c += uLightColor * sp * (1. - uOvercast);
          c = mix(c, (light * .9 + uLightColor * .10) * (.50 + .55 * foamN), foam);
          /* Warm street light scattered back from the lake at night. */
          c += vec3(1., .55, .22) * uNight * .018 * (1. - dep * .4);
          float ice = uFreeze * smoothstep(.95 - uFreeze * .75, 1.05 - uFreeze * .5, 1. - dep + n(vec3(vW.xz * .09, .4)) * .4 - .12);
          c = mix(c, (light * 1.05 + refl * .12) * vec3(.80, .88, .95), ice * .85);
          gl_FragColor = vec4(c, clamp(mix(.50, .96, pow(dep, .45)) + F + foam + ice, 0., 1.));
        }`}),this.lakeMaterial=this.material.clone(),this.lakeMaterial.uniforms=this.uniforms,this.lakeMaterial.defines={LAKE:1},this.#e(r,n),this.#t(r,n),this.#n(e),this.reflCam=new sp,this.rt=null,e.onPreset(e=>this.#r(e))}#e(e,t){let n=new H;n.name=`rivers`;for(let e of t.rivers){let r=e.path,i=[],a=[],o=[],s=[],c=Math.floor(r.length/.4),l=0;for(let n=0;n<=c;n++){let u=n/c*r.length,d=r.at(u),f=r.tangent(u,[0,0,0],.5),p=Math.hypot(f[0],f[2])||1;if(!t.inside(d[0],d[2],-.8))break;let m=Math.min(1,Math.max(0,-f[1]-.06)*3.2);for(let r=0;r<=8;r++){let h=r/8*2-1,g=(e.w+.75)*h,_=d[0]-f[2]/p*g,v=d[2]+f[0]/p*g,y=d[1]-Math.abs(h)*.02,b=Math.max(0,y-t.groundAt(_,v));if(i.push(_,y,v),a.push(g,u),o.push(Math.min(1,b/.95),Math.abs(h),m),n<c&&r<8){let e=l*9+r;s.push(e,e+8+1,e+1,e+1,e+8+1,e+8+2)}}l++}let u=l*9,d=new yo;d.setAttribute(`position`,new W(i,3)),d.setAttribute(`flow`,new W(a,2)),d.setAttribute(`info`,new W(o,3)),d.setIndex(s.filter((e,t,n)=>{let r=t-t%3;return n[r]<u&&n[r+1]<u&&n[r+2]<u}));let f=new gs(d,this.material);f.renderOrder=1100,n.add(f)}e.add(n)}#t(e,t){let n=J.lake,r=[],i=[],a=[],o=[];for(let e=0;e<=14;e++)for(let s=0;s<=72;s++){let c=s/72*K,l=e/14,u=Math.cos(c),d=Math.sin(c),f=1.06/t.lakeQ(n.x+u*n.rx,n.z+d*n.rz)*l,p=n.x+u*n.rx*f,m=n.z+d*n.rz*f,h=n.y,g=Math.max(0,h-t.groundAt(p,m));if(r.push(p,h,m),i.push(p,m),a.push(Math.min(1,g/1.7),0,0),e<14&&s<72){let t=e*73+s;o.push(t,t+1,t+72+1,t+1,t+72+2,t+72+1)}}let s=new yo;s.setAttribute(`position`,new W(r,3)),s.setAttribute(`flow`,new W(i,2)),s.setAttribute(`info`,new W(a,3)),s.setIndex(o),this.lake=new gs(s,this.lakeMaterial),this.lake.name=`lake`,this.lake.renderOrder=1101,e.add(this.lake)}#n(e){let{root:t,layout:n,U:r}=e,i=[],a=[],o=[],s=[];this.fallBases=[];let c=(e,t,n,r,c,l)=>{let u=Math.sqrt(2*(e[1]-c)/16),d=[-t[1],t[0]];for(let c=0;c<l;c++){let l=i.length/3,f=r*(1-c*.16);for(let r=0;r<=46;r++){let p=r/46*u;for(let u=0;u<=7;u++){let m=u/7*2-1,h=n*(1+p*.1+c*.06),g=(1-m*m)*.35,_=f*p+g-c*.18;if(i.push(e[0]+t[0]*_+d[0]*m*h,e[1]-8*p*p-c*.05,e[2]+t[1]*_+d[1]*m*h),a.push(m*h,p),o.push(c+e[0],r/46,1-Math.abs(m)),r<46&&u<7){let e=l+r*8+u;s.push(e,e+1,e+7+1,e+1,e+7+2,e+7+1)}}}}this.fallBases.push({x:e[0]+t[0]*r*u,y:c,z:e[2]+t[1]*r*u,w:n,top:e})},l=(e,t,r,i,a)=>{let o=e.length;for(let t=e.length;t>0;t-=.2){let r=e.at(t);if(n.inside(r[0],r[2],-.5)){o=t;break}}let s=e.at(o),l=e.tangent(o),u=Math.hypot(l[0],l[2]);c([s[0],s[1]+.03,s[2]],[l[0]/u,l[2]/u],t,r,i,a)};l(n.outflow,2.5,2.6,-74,3),l(n.westfall,1.6,2.2,-74,3);let u=new yo;u.setAttribute(`position`,new W(i,3)),u.setAttribute(`uv`,new W(a,2)),u.setAttribute(`seed`,new W(o,3)),u.setIndex(s);let d=new gs(u,new bd({uniforms:{...this.uniforms,...e.fxUniforms},transparent:!0,depthWrite:!1,depthTest:!1,side:2,vertexShader:`attribute vec3 seed; varying vec2 vUv; varying vec3 vS; varying vec3 vW; varying float vZ; uniform vec3 uWind;
        void main(){ vUv = uv; vS = seed; vec4 w = modelMatrix * vec4(position, 1.); w.xyz += uWind * seed.y * seed.y * 5.; vW = w.xyz; vec4 v = viewMatrix * w; vZ = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec2 vUv; varying vec3 vS; varying vec3 vW; varying float vZ; uniform float uFlow; ${by} ${ny}
        void main(){
          float t = vUv.y, k = t - uTime * 1.;
          float wx = vUv.x + (texture(uNoise, vec3(vUv.x * .12, k * .3, vS.x * .7)).b - .5) * 1.6;
          float a = texture(uNoise, vec3(wx * .21 + vS.x, k * .42, vS.x)).b, b = texture(uNoise, vec3(wx * .63, k * 1.25, vS.x + .3)).b, c = texture(uNoise, vec3(wx * 1.7, k * 2.4, vS.x + .6)).g;
          float brk = vS.y;
          float dens = smoothstep(mix(.30, .62, brk) - (uFlow - 1.) * .12, mix(.52, .95, brk), a * .65 + b * .42);
          dens *= smoothstep(0., .28, vS.z) * (.62 + .6 * c) * smoothstep(1., .55, brk);
          vec3 L = uMid * .55 + uCloudAmb * .35 + uLightColor * .17;
          vec3 col = mix(vec3(.34, .52, .56), vec3(.97), smoothstep(.0, .30, brk + c * .26 - .10)) * L * (.55 + .75 * b + .25 * c);
          float al = clamp(dens, 0., .88) * fxDepth(vZ, .6);
          if (al < .004) discard;
          gl_FragColor = vec4(col, al);
        }`}));d.name=`waterfalls`,d.layers.set(1),d.frustumCulled=!1,t.add(d)}#r(e){this.reflectScale=e.reflect,this.rt?.dispose(),this.rt=e.reflect?new dr(Math.round(1280*e.reflect),Math.round(720*e.reflect),{type:g,samples:0}):null,this.uniforms.tReflect.value=this.rt?.texture??null,this.rt||(this.uniforms.uReflect.value=0)}update(e,t){this.uniforms.uRain.value=t.rain,this.uniforms.uFreeze.value=t.cover,this.uniforms.uFlow.value=.65+t.reservoir*.7}renderReflection(e,t,n){if(!this.rt)return;let r=this.lake.getWorldPosition(new B).y+J.lake.y,i=n.position,a=Math.hypot(i.x-J.lake.x,i.z-J.lake.z),o=new ac().setFromProjectionMatrix(new V().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),s=i.y>r+.2&&a<125&&o.intersectsObject(this.lake),c=s?1-_n.smoothstep(a,90,125):0;if(this.uniforms.uReflect.value=c,!s){this.mirrorAge=9;return}if(this.mirrorAge=(this.mirrorAge??9)+1,a>45&&this.mirrorAge<2)return;this.mirrorAge=0;let l=this.reflCam,u=new B(0,0,-1).applyQuaternion(n.quaternion),d=new B(0,1,0).applyQuaternion(n.quaternion);u.y*=-1,d.y*=-1,l.position.set(i.x,2*r-i.y,i.z),l.up.copy(d),l.lookAt(l.position.clone().add(u)),l.near=n.near,l.far=900,l.projectionMatrix.copy(n.projectionMatrix),l.updateMatrixWorld();let f=new Co().setFromNormalAndCoplanarPoint(new B(0,1,0),new B(0,r-.05,0)).applyMatrix4(l.matrixWorldInverse),p=new lr(f.normal.x,f.normal.y,f.normal.z,f.constant),m=l.projectionMatrix,h=m.elements,g=new lr((Math.sign(p.x)+h[8])/h[0],(Math.sign(p.y)+h[9])/h[5],-1,(1+h[10])/h[14]);p.multiplyScalar(2/p.dot(g)),h[2]=p.x,h[6]=p.y,h[10]=p.z+1,h[14]=p.w,l.projectionMatrixInverse.copy(m).invert(),this.uniforms.uReflMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(m).multiply(l.matrixWorldInverse),l.layers.set(0);let _=this.uniforms.tReflect.value;this.uniforms.tReflect.value=null,this.lake.visible=!1,e.autoClear=!0,e.setRenderTarget(this.rt),e.render(t,l),this.lake.visible=!0,this.uniforms.tReflect.value=_}dispose(){this.rt?.dispose()}},a2=new Map,o2=(e,t)=>{let n=a2.get(e);return n||a2.set(e,n=t()),n},s2=class{constructor(){this.p=[],this.n=[]}tri(e,t,n,r=null){let i=t[0]-e[0],a=t[1]-e[1],o=t[2]-e[2],s=n[0]-e[0],c=n[1]-e[1],l=n[2]-e[2],u=a*l-o*c,d=o*s-i*l,f=i*c-a*s,p=Math.hypot(u,d,f);if(p<1e-12)return this;u/=p,d/=p,f/=p,r&&u*r[0]+d*r[1]+f*r[2]<0&&([t,n]=[n,t],u=-u,d=-d,f=-f),this.p.push(...e,...t,...n);for(let e=0;e<3;e++)this.n.push(u,d,f);return this}quad(e,t,n,r,i=null){return this.tri(e,t,n,i).tri(e,n,r,i)}build(){let e=new yo;return e.setAttribute(`position`,new W(this.p,3)),e.setAttribute(`normal`,new W(this.n,3)),e}};function c2(e,t,n,r=0){return o2(`b${e.toFixed(3)},${t.toFixed(3)},${n.toFixed(3)},${r}`,()=>{let i=[e/2,t/2,n/2],a=new s2;r=Math.min(r,i[0]*.8,i[1]*.8,i[2]*.8);let o=(e,t)=>[0,1,2].map(n=>e[n]*(i[n]-(n===t?0:r)));for(let e=0;e<3;e++){let t=(e+1)%3,n=(e+2)%3;for(let r of[-1,1]){let i=(i,a)=>{let s=[0,0,0];return s[e]=r,s[t]=i,s[n]=a,o(s,e)},s=[0,0,0];s[e]=r,a.quad(i(-1,-1),i(1,-1),i(1,1),i(-1,1),s)}}if(r>0){for(let e=0;e<3;e++){let t=(e+1)%3,n=(e+2)%3;for(let r of[-1,1])for(let i of[-1,1]){let s=a=>{let o=[0,0,0];return o[e]=a,o[t]=r,o[n]=i,o};a.quad(o(s(-1),t),o(s(1),t),o(s(1),n),o(s(-1),n),s(0))}}for(let e of[-1,1])for(let t of[-1,1])for(let n of[-1,1]){let r=[e,t,n];a.tri(o(r,0),o(r,1),o(r,2),r)}}return a.build()})}function Y(e,t=16,{start:n=0,length:r=Math.PI*2,crease:i=.6,inward:a=!1}={}){let o=[],s=[],c=[],l=[],u=e.length-1,d=[];for(let t=0;t<u;t++){let n=e[t+1][0]-e[t][0],r=e[t+1][1]-e[t][1],i=Math.hypot(n,r)||1;d.push([r/i,-n/i])}let f=(e,t)=>{if(!t||e[0]*t[0]+e[1]*t[1]<Math.cos(i))return e;let n=e[0]+t[0],r=e[1]+t[1],a=Math.hypot(n,r)||1;return[n/a,r/a]},p=0,m=Math.max(...e.map(e=>e[0]));for(let i=0;i<u;i++){let[u,h]=[e[i],e[i+1]],g=Math.hypot(h[0]-u[0],h[1]-u[1]);if(g<1e-6)continue;let _=f(d[i],d[i-1]),v=f(d[i],d[i+1]),y=o.length/3;for(let e=0;e<=t;e++){let i=n+e/t*r,d=Math.cos(i),f=Math.sin(i),b=a?-1:1;if(o.push(u[0]*d,u[1],u[0]*f,h[0]*d,h[1],h[0]*f),s.push(b*_[0]*d,b*_[1],b*_[0]*f,b*v[0]*d,b*v[1],b*v[0]*f),c.push(i*m,p,i*m,p+g),e<t){let t=y+e*2;a?l.push(t,t+2,t+1,t+1,t+2,t+3):l.push(t,t+1,t+2,t+1,t+3,t+2)}}p+=g}let h=new yo;return h.setAttribute(`position`,new W(o,3)),h.setAttribute(`normal`,new W(s,3)),h.setAttribute(`uv`,new W(c,2)),h.setIndex(l),h.userData.metricUV=!0,h}function X(e,t,n,r=12,i=0){return o2(`c${e.toFixed(3)},${t.toFixed(3)},${n.toFixed(3)},${r},${i}`,()=>{let a=[[0,-n/2]];return i?a.push([e-i,-n/2],[e,-n/2+i],[t,n/2-i],[Math.max(0,t-i),n/2]):a.push([e,-n/2],[t,n/2]),t>0&&a.push([0,n/2]),Y(a,r)})}function l2(e,t=16,n=10,r=0,i=Math.PI){return o2(`s${e.toFixed(3)},${t},${n},${r.toFixed(2)},${i.toFixed(2)}`,()=>{let a=[];for(let t=0;t<=n;t++){let o=i+(r-i)*t/n;a.push([Math.max(0,Math.sin(o)*e),Math.cos(o)*e])}return Y(a,t,{crease:1.2})})}function u2(e,t,n=32,r=8){return o2(`t${e.toFixed(3)},${t.toFixed(3)},${n},${r}`,()=>{let i=[];for(let n=0;n<=r;n++){let a=n/r*Math.PI*2;i.push([e+Math.cos(a)*t,Math.sin(a)*t])}return Y(i,n,{crease:1.4})})}function d2(e,t,n=8,{closed:r=!1,caps:i=!0,radius:a=null}={}){let o=e.map(e=>e.isVector3?e:new B(...e)),s=o.length,c=[],l=[],u=[],d=[],f=o.map((e,t)=>{let n=o[r?(t-1+s)%s:Math.max(0,t-1)];return o[r?(t+1)%s:Math.min(s-1,t+1)].clone().sub(n).normalize()}),p=new B(0,1,0);Math.abs(f[0].y)>.9&&p.set(1,0,0),p.addScaledVector(f[0],-p.dot(f[0])).normalize();let m=r?s+1:s,h=0,g=new B;for(let e=0;e<m;e++){let r=e%s;e>0&&(p.addScaledVector(f[r],-p.dot(f[r])).normalize(),h+=o[r].distanceTo(o[(e-1)%s])),g.crossVectors(f[r],p);let i=a?a(e/(m-1))*t:t;for(let a=0;a<=n;a++){let s=a/n*Math.PI*2,f=Math.cos(s),_=Math.sin(s),v=p.x*f+g.x*_,y=p.y*f+g.y*_,b=p.z*f+g.z*_;if(c.push(o[r].x+v*i,o[r].y+y*i,o[r].z+b*i),l.push(v,y,b),u.push(s*t,h),e<m-1&&a<n){let t=e*(n+1)+a;d.push(t,t+1,t+n+1,t+1,t+n+2,t+n+1)}}}if(i&&!r)for(let[e,t]of[[0,-1],[s-1,1]]){let r=c.length/3,i=f[e];c.push(o[e].x,o[e].y,o[e].z),l.push(i.x*t,i.y*t,i.z*t),u.push(0,0);for(let r=0;r<=n;r++){let a=(e*(n+1)+r)*3;c.push(c[a],c[a+1],c[a+2]),l.push(i.x*t,i.y*t,i.z*t),u.push(0,0)}for(let e=0;e<n;e++)t>0?d.push(r,r+1+e,r+2+e):d.push(r,r+2+e,r+1+e)}let _=new yo;return _.setAttribute(`position`,new W(c,3)),_.setAttribute(`normal`,new W(l,3)),_.setAttribute(`uv`,new W(u,2)),_.setIndex(d),_.userData.metricUV=!0,_}function f2(e,t,n=8,r=8,i=.5){return d2(new ll(e.map(e=>new B(...e)),!1,`catmullrom`,i).getPoints(r*(e.length-1)),t,n)}function p2(e,t,n=[],r=0){let i=new Cl(e.map(e=>new z(e[0],e[1])));for(let e of n)i.holes.push(new Sl(e.map(e=>new z(e[0],e[1]))));let a=new sd(i,{depth:t-2*r,bevelEnabled:r>0,bevelSize:r,bevelOffset:-r,bevelThickness:r,bevelSegments:1,curveSegments:1});return a.translate(0,0,-t/2+r),a.deleteAttribute(`uv`),a}var m2=(e,t,n=0,r=0,i=0,a=Math.PI*2)=>{let o=Math.abs(a-i-Math.PI*2)<1e-6;return Array.from({length:o?t:t+1},(o,s)=>{let c=i+(a-i)*s/t;return[n+Math.cos(c)*e,r+Math.sin(c)*e]})};function h2(e,t,n=8,r=0){let i=e/2,a=t-i*(1+r),o=[[-i,0],[i,0]];for(let e=0;e<=n;e++){let t=e/n*Math.PI;o.push([Math.cos(t)*i,a+Math.sin(t)*i*(1+r*Math.sin(t)**3)])}return o}function g2(e,t,n,{closed:r=!1}={}){let i=e.length,a=new s2,o=e.map((t,n)=>{let a=e[r?(n-1+i)%i:Math.max(0,n-1)],o=e[r?(n+1)%i:Math.min(i-1,n+1)],s=o[0]-a[0],c=o[2]-a[2],l=Math.hypot(s,c)||1;return[-c/l,s/l]}),s=(n,r,i)=>[e[n][0]+o[n][0]*r*t/2,e[n][1]+i,e[n][2]+o[n][1]*r*t/2];for(let e=0;e<(r?i:i-1);e++){let t=(e+1)%i,r=o[e];a.quad(s(e,-1,0),s(t,-1,0),s(t,1,0),s(e,1,0),[0,1,0]),a.quad(s(e,-1,-n),s(t,-1,-n),s(t,1,-n),s(e,1,-n),[0,-1,0]),a.quad(s(e,1,0),s(t,1,0),s(t,1,-n),s(e,1,-n),[r[0],0,r[1]]),a.quad(s(e,-1,0),s(t,-1,0),s(t,-1,-n),s(e,-1,-n),[-r[0],0,-r[1]])}return a.build()}function _2(e,t,n,r,i=6){let a=[],o=Math.round(r*14);for(let t=0;t<=o;t++){let i=t/o*r*Math.PI*2;a.push([Math.cos(i)*e,t/o*n,Math.sin(i)*e])}return d2(a,t,i)}var v2=new B,y2=new vn,b2=new Cr,x2=new B;function Z(e=0,t=0,n=0,r=0,i=0,a=0,o=1,s=o,c=o){return new V().compose(v2.set(e,t,n),y2.setFromEuler(b2.set(r,i,a,`YXZ`)),x2.set(o,s,c))}function S2(e,t){let n=new B(...e),r=new B(...t);return new V().compose(n.clone().add(r).multiplyScalar(.5),new vn().setFromUnitVectors(new B(0,1,0),r.sub(n).normalize()),new B(1,1,1))}var C2=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),w2=new U,T2=new B,E2=new B,e4=new B,t4=new V,Q=class{constructor(){this.items=new Map,this.frame=new V,this.data=[0,0]}within(e,t){let n=this.frame;return this.frame=n.clone().multiply(e),t(this),this.frame=n,this}add(e,t,n=t4,r=0xffffff,i=this.data){let a=this.items.get(e);return a||this.items.set(e,a=[]),a.push({geo:t,m:n,frame:this.frame,c:r,data:i}),this}box(e,t,n,r,i,a,o,s,{b:c=0,ry:l=0,rx:u=0,rz:d=0}={}){let f=new Cr(u,l,d,`YXZ`);return this.add(e,c2(t,n,r,c),new V().makeRotationFromEuler(f).setPosition(i,a,o),s)}cyl(e,t,n,r,i,a,o,s,c=12,l=0){return this.add(e,X(t,n,r,c,l),new V().setPosition(i,a,o),s)}ball(e,t,n,r,i,a,o=10){return this.add(e,l2(t,o,Math.ceil(o*.6)),new V().setPosition(n,r,i),a)}rod(e,t,n,r,i,a=6){return this.add(e,X(r,r,+C2(t,n).toFixed(3),a),S2(t,n),i)}beam(e,t,n,r,i,a){return this.add(e,c2(r,+C2(t,n).toFixed(3),i),S2(t,n),a)}rivet(e,t,n,r,i,a){return this.add(e,l2(i,6,3),new V().setPosition(t,n,r),a)}build(e,{cast:t=!0,receive:n=!0,name:r=`batch`,filter:i=null}={}){let a=new H;a.name=r;let o=new V,s=new xn,c=new xn;for(let[l,u]of this.items){if(i&&!i(l))continue;let d=e[l];if(!d)throw Error(`Unknown material "${l}"`);let f=0,p=0;for(let{geo:e}of u){let t=e.attributes.position.count;f+=t,p+=e.index?e.index.count:t}let m=new Float32Array(f*3),h=new Float32Array(f*3),g=new Float32Array(f*3),_=new Float32Array(f*2),v=new Float32Array(f*2),y=f>65535?new Uint32Array(p):new Uint16Array(p),b=0,x=0;for(let{geo:e,m:t,frame:n,c:r,data:i}of u){o.multiplyMatrices(n,t),s.getNormalMatrix(o),c.getNormalMatrix(t);let a=o.determinant()<0,l=e.attributes.position,f=e.attributes.normal,p=e.attributes.color,S=e.userData.metricUV?e.attributes.uv:null;r.isColor?w2.copy(r):w2.set(r);let C=0;d.userData.grain&&!S&&(e.boundingBox||e.computeBoundingBox(),e.boundingBox.getSize(T2),C=T2.x>=T2.y&&T2.x>=T2.z?1:T2.y>=T2.z?2:3);for(let e=0;e<l.count;e++){let n=(b+e)*3,r=(b+e)*2;if(T2.fromBufferAttribute(l,e),E2.fromBufferAttribute(f,e),S)_[r]=S.getX(e),_[r+1]=S.getY(e);else if(C){let e=Math.abs(E2.x),t=Math.abs(E2.y);_[r]=(C===1?t>.6?T2.z:T2.y:C===2?e>.6?T2.z:T2.x:t>.6?T2.x:T2.y)+u.length*.001+b*.0137,_[r+1]=(C===1?T2.x:C===2?T2.y:T2.z)+b*.37}else{e4.copy(T2).applyMatrix4(t);let e=E2.clone().applyMatrix3(c),n=Math.abs(e.x),i=Math.abs(e.y),a=Math.abs(e.z);i>n&&i>a?(_[r]=e4.x,_[r+1]=e4.z):n>a?(_[r]=e4.z,_[r+1]=e4.y):(_[r]=e4.x,_[r+1]=e4.y)}T2.applyMatrix4(o),E2.applyMatrix3(s).normalize(),m[n]=T2.x,m[n+1]=T2.y,m[n+2]=T2.z,h[n]=E2.x,h[n+1]=E2.y,h[n+2]=E2.z,g[n]=w2.r,g[n+1]=w2.g,g[n+2]=w2.b,p&&(g[n]*=p.getX(e),g[n+1]*=p.getY(e),g[n+2]*=p.getZ(e)),v[r]=i[0],v[r+1]=i[1]}let w=e.index?e.index.count:l.count;for(let t=0;t<w;t+=3){let n=e.index?e.index.getX(t):t,r=e.index?e.index.getX(t+1):t+1,i=e.index?e.index.getX(t+2):t+2;y[x++]=b+n,y[x++]=b+(a?i:r),y[x++]=b+(a?r:i)}b+=l.count}let S=new yo;S.setAttribute(`position`,new io(m,3)),S.setAttribute(`normal`,new io(h,3)),S.setAttribute(`color`,new io(g,3)),S.setAttribute(`muv`,new io(_,2)),S.setAttribute(`adata`,new io(v,2)),S.setIndex(new io(y,1));let C=new gs(S,d);C.name=`${r}:${l}`,C.castShadow=t&&!d.userData.noShadow,C.receiveShadow=n,a.add(C)}return this.items.clear(),a}},$={walls:[`#eee0c8`,`#e6cfac`,`#dcbf9c`,`#e3c2ae`,`#cbd3ca`,`#d8b685`,`#e9d9bd`,`#c9b79f`],roofs:[`#a9543b`,`#96472f`,`#b56c4a`,`#80463a`,`#a8623f`,`#8a6a4c`,`#a3864f`],teal:`#3d7f7a`,slate:`#565d74`,timber:`#5b3d27`,timberDark:`#3d2a1c`,stone:`#baab95`,stoneDark:`#8f8370`,brick:`#a5583f`,trim:`#efe6d4`,brass:`#d7a650`,copper:`#d98a5c`,bronze:`#9a6f3e`,iron:`#4a4e55`,verdigris:`#5fa393`,red:`#a63d2f`,green:`#3f6b54`,navy:`#2d4560`,cream:`#f0e4cb`,cloth:[`#b5473a`,`#d9a441`,`#3c7a78`,`#e8dcc0`,`#7a4a6a`,`#44648c`]},n4=class{constructor(e,t,n){this.ctx=e,this.b=t,this.rng=n}world(e,t,n){return new B(e,t,n).applyMatrix4(this.b.frame)}lampAt(e,t,n,r=1,i=5.5){let a=this.world(e,t,n);this.ctx.lamps.push({x:a.x,y:a.y,z:a.z,i:r,r:i})}window(e,t,n,{arched:r=!1,frame:i=$.trim,shutters:a=null,box:o=!1,sill:s=!0,cols:c=2,rows:l=2,key:u=`paint`,data:d=null}={}){let{b:f,rng:p}=this,m=d??[p.range(.02,1),0];f.within(e,()=>{let e=Math.min(.07,t*.12),d=.1;if(r)f.add(u,p2(h2(t+e*2,n+e,8),d,[h2(t,n,8).reverse()]),Z(0,0,.03),i),f.add(`window`,p2(h2(t,n,8),.02),Z(0,0,0),`#ffffff`,m);else{for(let r of[-1,1])f.box(u,e,n+e*2,d,r*(t+e)/2,n/2,.03,i);f.box(u,t,e,d,0,n+e/2,.03,i),f.box(u,t,e,d,0,-e/2,.03,i),f.add(`window`,c2(t,n,.02),Z(0,n/2,0),`#ffffff`,m)}let h=e*.42;for(let e=1;e<c;e++)f.box(u,h,n*(r?.97:1),.05,-t/2+t*e/c,n/2,.02,i);for(let e=1;e<l;e++)f.box(u,t,h,.05,0,n*e/l,.02,i);if(s&&f.box(`stone`,t+e*4,.06,.2,0,-e-.02,.08,$.stone),a)for(let r of[-1,1])f.within(Z(r*(t/2+e),0,.05,0,r*.25,0),()=>{f.box(`paint`,t*.48,n+e,.035,r*t*.25,n/2,0,a);for(let e of[.22,.5,.78])f.box(`paint`,t*.36,.03,.05,r*t*.25,n*e,.01,a)});if(o){f.box(`wood`,t+.1,.1,.14,0,-e-.02,.2,$.timber);for(let e=0;e<6;e++)f.ball(`leaf`,p.range(.045,.075),q(-t/2,t/2,(e+.5)/6),-.03+p.range(0,.04),.22,p.pick([`#d9605a`,`#f0c0c8`,`#7a9a48`,`#86a24c`,`#e8b04a`]),5)}})}door(e,t=.5,n=1,{color:r=$.green,arched:i=!0,steps:a=1,lantern:o=!0}={}){let{b:s}=this;s.within(e,()=>{let e=i?h2(t,n,8):[[-t/2,0],[t/2,0],[t/2,n],[-t/2,n]],c=i?h2(t+.22,n+.11,8):[[-t/2-.1,0],[t/2+.1,0],[t/2+.1,n+.12],[-t/2-.1,n+.12]];s.add(`stone`,p2(c,.16,[[...e].reverse()]),Z(0,0,.04),$.stone),s.add(`wood`,p2(e,.06),Z(0,0,.01),r,[0,1]);for(let e of[.22,.68])s.box(`iron`,t*.8,.035,.03,0,n*e,.05,$.iron);s.ball(`brass`,.028,t*.3,n*.45,.08,$.brass,6);for(let e=0;e<a;e++)s.box(`stone`,t+.35+e*.16,.12,.26+e*.2,0,-.06-e*.12,.14+e*.1,$.stone,{b:.02});o&&this.wallLantern(Z(t/2+.26,n*.86,0))})}wallLantern(e){let{b:t,rng:n}=this;t.within(e,()=>{t.rod(`iron`,[0,.1,0],[0,.1,.2],.014,$.iron,5),t.add(`lamp`,X(.045,.06,.13,6),Z(0,0,.2),`#ffb45a`,[n.next(),0]),t.cyl(`iron`,.085,.01,.06,0,.1,.2,$.iron,6),t.cyl(`iron`,.03,.05,.03,0,-.08,.2,$.iron,6),this.lampAt(0,0,.45,.45,2.6)})}streetLamp(e,t,n,r=0,i=1.9){let{b:a,rng:o}=this,s=o.next();a.within(Z(e,t,n,0,r),()=>{a.add(`iron`,Y([[0,0],[.13,0],[.13,.08],[.085,.14],[.07,.36],[.035,.42],[.028,i*.8],[.05,i*.83],[.028,i*.86],[.02,i*.95]],8),Z(),$.iron),a.add(`iron`,d2([[0,i*.9,0],[.05,i+.08,0],[.2,i+.14,0],[.3,i+.04,0]],.018,5),Z(),$.iron),a.add(`lamp`,X(.06,.095,.2,6),Z(.3,i-.14,0),`#ffb866`,[s,0]);for(let e=0;e<6;e++){let t=e/6*K;a.rod(`brass`,[.3+Math.cos(t)*.064,i-.24,Math.sin(t)*.064],[.3+Math.cos(t)*.1,i-.04,Math.sin(t)*.1],.008,$.brass,4)}a.cyl(`iron`,.13,.02,.09,.3,i+0,0,$.iron,6),a.ball(`brass`,.022,.3,i+.07,0,$.brass,5),this.lampAt(.3,i-.1,0,1,6)})}railing(e,{h:t=.5,key:n=`iron`,color:r=$.iron,gap:i=.22,closed:a=!1,post:o=.03,rail:s=`brass`}={}){let{b:c}=this,l=a?[...e,e[0]]:e;for(let e=0;e<l.length-1;e++){let a=l[e],u=l[e+1],d=Math.hypot(u[0]-a[0],u[1]-a[1],u[2]-a[2]),f=Math.max(1,Math.round(d/i));c.rod(s,[a[0],a[1]+t,a[2]],[u[0],u[1]+t,u[2]],o*.8,s===`brass`?$.brass:r,5),c.rod(n,[a[0],a[1]+t*.16,a[2]],[u[0],u[1]+t*.16,u[2]],o*.5,r,4);for(let e=0;e<f;e++){let i=e/f,s=q(a[0],u[0],i),l=q(a[1],u[1],i),d=q(a[2],u[2],i),p=e===0;c.rod(n,[s,l,d],[s,l+t*(p?1.1:1),d],p?o:o*.42,r,p?6:4),p&&c.ball(`brass`,o*1.5,s,l+t*1.14,d,$.brass,6)}}}balustrade(e,{h:t=.6,gap:n=.28,closed:r=!1,color:i=$.stone}={}){let{b:a}=this,o=r?[...e,e[0]]:e,s=Y([[.05,0],[.05,.05],[.03,.08],[.062,t*.35],[.03,t*.62],[.05,t*.75],[.05,t*.8]],7);for(let e=0;e<o.length-1;e++){let r=o[e],c=o[e+1],l=Math.hypot(c[0]-r[0],c[2]-r[2]),u=Math.max(1,Math.round(l/n));a.beam(`stone`,[r[0],r[1]+t*.88,r[2]],[c[0],c[1]+t*.88,c[2]],.17,.17,i),a.box(`stone`,.24,t*1.12,.24,r[0],r[1]+t*.56,r[2],i,{b:.03});for(let e=1;e<u;e++)a.add(`stone`,s,Z(q(r[0],c[0],e/u),q(r[1],c[1],e/u),q(r[2],c[2],e/u)),i)}}stairs(e,t,n,{key:r=`stone`,color:i=$.stone,rail:a=!0,solid:o=!0}={}){let{b:s}=this,c=t[1]-e[1],l=Math.hypot(t[0]-e[0],t[2]-e[2]),u=Math.max(2,Math.ceil(Math.abs(c)/.17)),d=Math.atan2(t[0]-e[0],t[2]-e[2]);s.within(Z(e[0],e[1],e[2],0,d),()=>{for(let e=0;e<u;e++){let t=(e+1)/u*c,a=(e+.5)/u*l,d=o?Math.max(.14,t+.25):.07;s.box(r,n,d,l/u+.03,0,t-d/2,a,i)}if(!o)for(let e of[-1,1])s.beam(`iron`,[e*n/2,-.05,0],[e*n/2,c-.05,l],.05,.16,$.iron);if(a)for(let e of[-1,1])this.railing([[e*n/2,.1,0],[e*n/2,c,l]],{h:.5,gap:.34})})}bench(e,t,n,r){let{b:i}=this;i.within(Z(e,t,n,0,r),()=>{for(let e=0;e<3;e++)i.box(`wood`,.95,.03,.09,0,.27,-.1+e*.11,$.timber),i.box(`wood`,.95,.07,.025,0,.36+e*.1,-.17-e*.03,$.timber);for(let e of[-1,1])i.add(`iron`,d2([[e*.4,0,.15],[e*.4,.25,.12],[e*.4,.26,-.15],[e*.4,.6,-.26]],.02,5),Z(),$.iron)})}crate(e,t,n,r,i=0){let{b:a}=this;a.within(Z(e,t+r/2,n,0,i),()=>{a.box(`wood`,r*.94,r*.94,r*.94,0,0,0,`#8a6442`);for(let e of[-1,1])for(let t of[-1,1])a.box(`wood`,r*.1,r,r*.1,e*r*.95/2,0,t*r*.95/2,`#6b4a30`),a.box(`wood`,r,r*.1,r*.1,0,e*r*.95/2,t*r*.95/2,`#6b4a30`),a.box(`wood`,r*.1,r*.1,r,e*r*.95/2,t*r*.95/2,0,`#6b4a30`)})}barrel(e,t,n,r=.42,i=`#80593a`){let{b:a}=this,o=r*.36;a.add(`wood`,Y([[0,0],[o*.82,0],[o,r*.35],[o,r*.65],[o*.82,r],[0,r]],12,{crease:.5}),Z(e,t,n),i);for(let i of[.16,.84])a.add(`iron`,u2(o*.93,.014,14,5),Z(e,t+r*i,n),$.iron)}tiles(e,t,n,r,i,{size:a=.25}={}){let o=this.world(...e),s=this.world(...t),c=this.world(...n),l=this.world(...r),{rng:u,ctx:d}=this,f=c.clone().add(l).sub(o).sub(s).multiplyScalar(.5),p=f.length(),m=Math.max(1,Math.round(p/(a*1.02))),h=s.clone().sub(o).normalize(),g=h.clone().cross(f).normalize();g.y<0&&g.negate();let _=f.clone().addScaledVector(h,-f.dot(h)).normalize(),v=h.clone().cross(_).normalize(),y=Math.sign(v.dot(g))||1,b=h.clone().multiplyScalar(y),x=new vn().setFromAxisAngle(b,-.1),S=new vn().setFromRotationMatrix(new V().makeBasis(b,_,v.multiplyScalar(y))).premultiply(x),C=new U(i),w=new B,T=new B;for(let e=0;e<m;e++){let t=(e+.42)/m;w.lerpVectors(o,c,t),T.lerpVectors(s,l,t);let n=w.distanceTo(T),r=Math.floor(n/a);if(r<1)continue;let i=e%2?a*.25:-a*.25;for(let e=0;e<r;e++){let t=(n-r*a)/2+(e+.5)*a+i*Math.min(1,r/3);if(t<.06||t>n-.06)continue;let o=w.clone().addScaledVector(h,t).addScaledVector(g,.045+u.next()*.012);d.tiles.push({p:o,q:S,s:a,c:C.clone().multiplyScalar(u.range(.74,1.2))})}}}gable(e,t,n,r,i,{over:a=.22,tile:o=!0,wall:s=$.walls[0],wallKey:c=`plaster`,half:l=!1}={}){let{b:u}=this,d=t/2+a,f=e/2+a*.9,p=t/2*r,m=n-a*r,h=n+p;u.add(c,p2([[-t/2,0],[t/2,0],[0,p]],e),Z(0,n,0,0,Math.PI/2),s);for(let a of[-1,1]){let s=new s2,c=.07,p=[0,1,a*r],g=(e,t,n)=>[e,q(m,h,t)+n*c,a*q(d,0,t)];s.quad(g(-f,0,1),g(f,0,1),g(f,1,1),g(-f,1,1),p).quad(g(-f,0,0),g(f,0,0),g(f,1,0),g(-f,1,0),[0,-1,0]),s.quad(g(-f,0,0),g(f,0,0),g(f,0,1),g(-f,0,1),[0,0,a]);for(let e of[-1,1])s.quad(g(e*f,0,0),g(e*f,1,0),g(e*f,1,1),g(e*f,0,1),[e,0,0]);u.add(`tile`,s.build(),Z(),new U(i).multiplyScalar(.6)),o&&this.tiles([-f,m+c,a*d],[f,m+c,a*d],[-f,h+c,0],[f,h+c,0],i);for(let e of[-1,1])u.beam(`wood`,[e*(f+.01),m+0,a*d],[e*(f+.01),h+.02,0],.05,.13,l?$.timberDark:$.timber);for(let r=-e/2;r<=e/2+.01;r+=.5)u.beam(`wood`,[r,m+0,a*(d+.02)],[r,n-.02,a*t/2],.05,.07,$.timberDark);u.rod(`copper`,[-f,m+.02,a*(d+.05)],[f,m+.02,a*(d+.05)],.035,$.copper,6)}let g=Math.round(2*f/.3);for(let e=0;e<g;e++)u.add(`tile`,X(.085,.07,.33,7),Z(-f+(e+.5)*(2*f/g),h+.09,0,0,0,Math.PI/2),new U(i).multiplyScalar(.9));return h}hip(e,t,n,r,i,{over:a=.22}={}){let{b:o}=this,s=e/2+a,c=t/2+a,l=c*r,u=Math.max(0,s-c),d=n-a*r*.4,f=d+l,p=[[-s,d,c],[s,d,c],[s,d,-c],[-s,d,-c]],m=[-u,f,0],h=[u,f,0],g=new s2;g.quad(p[0],p[1],h,m,[0,1,1]).quad(p[2],p[3],m,h,[0,1,-1]).tri(p[1],p[2],h,[1,1,0]).tri(p[3],p[0],m,[-1,1,0]).quad(p[0],p[1],p[2],p[3],[0,-1,0]),o.add(`tile`,g.build(),Z(),new U(i).multiplyScalar(.6)),this.tiles(p[0],p[1],m,h,i),this.tiles(p[2],p[3],h,m,i),this.tiles(p[1],p[2],h,h,i),this.tiles(p[3],p[0],m,m,i);for(let[e,t]of[[p[0],m],[p[3],m],[p[1],h],[p[2],h]])o.rod(`tile`,[e[0],e[1]+.05,e[2]],[t[0],t[1]+.06,t[2]],.07,new U(i).multiplyScalar(.85),6);return u>0&&o.rod(`tile`,[-u,f+.06,0],[u,f+.06,0],.085,i,6),o.add(`copper`,d2([...p,p[0]].map(e=>[e[0]*1.01,e[1],e[2]*1.01]),.035,5),Z(),$.copper),f}turret(e,t,n,{color:r=$.verdigris,key:i=`verdigris`,sides:a=12,ogee:o=0,finial:s=!0}={}){let{b:c}=this,l=[[0,0],[e*1.14,-.04],[e*1.18,.05]];for(let t=1;t<=10;t++){let r=t/10;l.push([Math.max(.015,e*1.14*((1-r)**(1+o*.7)+o*.16*Math.sin(r*Math.PI)*(1-r))),.05+n*r])}c.add(i,Y(l,a,{crease:.5}),Z(0,t,0),r);for(let e=0;e<a;e++){let n=e/a*K;c.add(i,d2(l.slice(2,11).map(([e,t])=>[Math.cos(n)*(e+.012),t,Math.sin(n)*(e+.012)]),.016,4,{caps:!1}),Z(0,t,0),r)}return s&&(c.rod(`brass`,[0,t+n,0],[0,t+n+.5,0],.02,$.brass,5),c.ball(`brass`,.07,0,t+n+.14,0,$.brass,8),c.ball(`brass`,.035,0,t+n+.5,0,$.brass,6)),t+n}chimney(e,t,n,r,{smoke:i=!0,w:a=.34}={}){let{b:o,rng:s}=this;o.box(`brick`,a,r,a*.8,e,t+r/2,n,$.brick),o.box(`stone`,a+.1,.08,a*.8+.1,e,t+r,n,$.stone,{b:.015});let c=s.int(1,2);for(let i=0;i<c;i++)o.add(`tile`,Y([[.07,0],[.055,.16],[.07,.24],[.05,.24],[.04,.05]],8),Z(e+(i-(c-1)/2)*.16,t+r+.03,n),`#b5653f`);if(i){let i=this.world(e,t+r+.3,n);this.ctx.smoke.push({x:i.x,y:i.y,z:i.z,n:13,vy:s.range(.55,.85),life:s.range(6,9),s0:.1,s1:s.range(.9,1.5),alpha:.42,color:[.82,.8,.8],wind:.7})}}awning(e,t,n,r){let{b:i}=this;i.within(e,()=>{let e=Math.max(4,Math.round(t/.22));for(let a=0;a<e;a++){let o=-t/2+t*a/e,s=o+t/e,c=new s2,l=a%2?$.cream:r;c.quad([o,0,0],[s,0,0],[s,-.28,n],[o,-.28,n],[0,1,.5]),c.quad([o,-.28,n],[s,-.28,n],[s,-.4,n+.01],[o,-.4,n+.01],[0,0,1]),i.add(`fabric`,c.build(),Z(),l)}for(let e of[-1,1])i.rod(`iron`,[e*t/2,-.28,n],[e*t/2,-.42,0],.014,$.iron,4);i.rod(`brass`,[-t/2,-.28,n],[t/2,-.28,n],.018,$.brass,5)})}sign(e,t){let{b:n}=this;n.within(e,()=>{n.add(`iron`,d2([[0,.14,0],[0,.16,.3],[0,.1,.62],[0,.16,.68]],.016,5),Z(),$.iron),n.add(`iron`,d2([[0,-.16,0],[0,-.05,.14],[0,.13,.34]],.012,5),Z(),$.iron);let e={baker:`#c98a3c`,clock:$.navy,fish:$.teal,tailor:`#7a4a6a`,tea:$.green,book:$.red,smith:`#3a3a40`,map:`#4a6a7a`}[t]??$.navy;n.add(`paint`,p2(m2(.2,16),.04),Z(0,-.15,.45,0,Math.PI/2),e),n.add(`brass`,u2(.2,.018,20,5),Z(0,-.15,.45,0,0,Math.PI/2),$.brass),({baker:()=>n.add(`brass`,u2(.08,.03,12,6),Z(.03,-.15,.45,0,0,Math.PI/2),$.brass),clock:()=>{n.box(`brass`,.07,.12,.018,0,-.1,.45,$.brass),n.box(`brass`,.07,.018,.09,0,-.15,.48,$.brass)},fish:()=>n.add(`brass`,p2([[-.12,0],[-.04,.06],[.06,.03],[.13,.07],[.13,-.07],[.06,-.03],[-.04,-.06]],.07),Z(0,-.15,.45,0,Math.PI/2),$.brass),tea:()=>n.add(`brass`,Y([[.02,-.06],[.07,-.03],[.09,.05],[.08,.05],[0,-.02]],10),Z(0,-.15,.45),$.brass)}[t]??(()=>n.add(`brass`,p2(m2(.09,5),.07),Z(0,-.15,.45,0,Math.PI/2),$.brass)))()})}flag(e,t,n,{w:r=1,h:i=.55,color:a=$.cloth[0],pole:o=1.6}={}){let{b:s}=this;s.rod(`wood`,[e,t,n],[e,t+o,n],.028,$.timber,6),s.ball(`brass`,.05,e,t+o+.03,n,$.brass,8);let c=this.world(e,t+o-.08,n);this.ctx.flags.push({p:c,w:r,h:i,color:a})}waterTank(e,t,n,r=.6,i=.9,a=1){let{b:o}=this;for(let i=0;i<4;i++){let s=i/4*K+.785,c=Math.cos(s)*r*.85,l=Math.sin(s)*r*.85;o.rod(`iron`,[e+c*1.15,t,n+l*1.15],[e+c,t+a,n+l],.035,$.iron,5);let u=(i+1)/4*K+.785;o.rod(`iron`,[e+c*1.1,t+a*.2,n+l*1.1],[e+Math.cos(u)*r*.87,t+a*.9,n+Math.sin(u)*r*.87],.014,$.iron,4)}o.cyl(`wood`,r,r*.95,i,e,t+a+i/2,n,`#8c6544`,18);for(let s of[.15,.5,.85])o.add(`iron`,u2(r*.99,.018,22,5),Z(e,t+a+i*s,n),$.iron);o.cyl(`verdigris`,r*1.12,.03,r*.6,e,t+a+i+r*.3,n,$.verdigris,18),o.rod(`copper`,[e+r*.5,t+a,n],[e+r*.5,t,n],.035,$.copper,6)}pipeRun(e,t=.05,n=`copper`,r=$.copper){let{b:i}=this;i.add(n,d2(e,t,7),Z(),r);for(let a of e)i.ball(n,t*1.35,...a,r,7)}};function r4(){let e=new s2,t=(e,t,n)=>{let r=e/4*Math.PI;return[-Math.cos(r)*.52*(t<0?1:.9),t*.66,Math.sin(r)*.17+n]};for(let n=0;n<4;n++)e.quad(t(n,-1,.07),t(n+1,-1,.07),t(n+1,1,0),t(n,1,0),[0,0,1]),e.quad(t(n,-1,-.03),t(n+1,-1,-.03),t(n+1,-1,.07),t(n,-1,.07),[0,-1,0]);return e.build()}var i4=[`baker`,`clock`,`fish`,`tailor`,`tea`,`book`,`smith`,`map`];function a4(e,t){let{b:n,rng:r}=e,{w:i,d:a,floors:o,district:s}=t,c=new U(r.pick($.walls)),l=t.roofColor,u=t.timbered,d=r.chance(.7)?$.trim:$.timber,f=r.chance(.5)?r.pick([$.teal,$.green,$.red,$.navy,`#8a6a3a`]):null,p=t.drop+.25;n.box(`stone`,i+.16,p+.3,a+.16,0,.3-(p+.3)/2+0,0,$.stone,{b:.03});let m=.3,h=t.shop;for(let s=0;s<o;s++){let l=s===0?1.45:1.25,p=u?s*.12:0,g=i+p*2,_=a+p*2,v=s===0&&t.groundKey?t.groundKey:`plaster`,y=v===`plaster`?c:v===`brick`?$.brick:$.stone;if(n.box(v,g,l,_,0,m+l/2,0,y),s>0&&n.box(u?`wood`:`stone`,g+.08,.1,_+.08,0,m,0,u?$.timber:$.stone),u&&s>0){for(let[e,t,r]of[[g,_/2,0],[g,_/2,Math.PI],[_,g/2,Math.PI/2],[_,g/2,-Math.PI/2]])n.within(Z(0,m,0,0,r),()=>{let r=Math.max(2,Math.round(e/.95));for(let i=0;i<=r;i++)n.box(`wood`,.085,l,.05,q(-e/2+.04,e/2-.04,i/r),l/2,t+.005,$.timber);n.box(`wood`,e,.08,.05,0,l*.38,t+.005,$.timber),n.beam(`wood`,[-e/2+.06,.05,t+.004],[-e/2+e/r-.04,l*.36,t+.004],.07,.045,$.timber),n.beam(`wood`,[e/2-.06,.05,t+.004],[e/2-e/r+.04,l*.36,t+.004],.07,.045,$.timber)});for(let e=0;e<=4;e++)for(let t of[-1,1])n.box(`wood`,.07,.1,.16,q(-g/2+.1,g/2-.1,e/4),m-.08,t*(_/2-.02),$.timberDark)}else for(let e of[-1,1])for(let t of[-1,1])for(let r=0;r<5;r++)n.box(`stone`,r%2?.16:.24,.2,r%2?.24:.16,e*(g/2-.06),m+.12+r*l/5,t*(_/2-.06),$.stone);let b=Math.max(1,Math.floor(g/1.05)),x=s===0?.66:.6;for(let a=0;a<4;a++){let c=a%2?_:g,l=a%2?g/2:_/2,u=a%2?Math.max(1,Math.floor(_/1.3)):b;n.within(Z(0,m,0,0,a*Math.PI/2),()=>{if(a===0&&s===0){let a=h?-i/2+.5:r.pick([-1,0,1])*(i/2-.55)*(i>2.4?1:.4);if(e.door(Z(a,0,l),.48,.98,{color:r.pick([$.green,$.navy,$.red,$.teal,`#6b4a30`]),arched:r.chance(.65),steps:2}),h){let a=i-1.25;e.window(Z(.42,.28,l),a,.78,{cols:Math.max(3,Math.round(a/.35)),rows:2,frame:t.accent,sill:!1,data:[r.range(.02,.4),0]}),n.box(`paint`,a+.3,.3,.08,.42,.06,l+.04,t.accent,{b:.02}),n.box(`paint`,i*.96,.2,.1,0,1.2,l+.06,t.accent,{b:.02});for(let e=0;e<7;e++)n.box(`brass`,.07,r.range(.05,.1),.02,.1+e*.12-i*.12,1.2,l+.115,$.brass);e.awning(Z(.42,1.12,l+.05),a+.25,.65,t.cloth),e.sign(Z(i/2-.06,1.45,l),t.trade)}else for(let n=0;n<u;n++){let i=q(-c/2,c/2,(n+.5)/u);Math.abs(i-a)>.75&&e.window(Z(i,.42,l),.46,x,{frame:d,shutters:f,box:r.chance(.35),arched:t.arched})}}else{for(let n=0;n<u;n++){if(a!==0&&r.chance(.28))continue;let i=q(-c/2,c/2,(n+.5)/u);e.window(Z(i,s===0?.42:.4,l),.44,x,{frame:d,shutters:a===0||r.chance(.4)?f:null,box:a===0&&s>0&&r.chance(.4),arched:t.arched&&s===o-1})}if(a===0&&s===1&&t.balcony){let t=Math.min(g*.7,1.9);n.box(`wood`,t,.07,.6,0,.12,l+.3,$.timber);for(let e of[-1,1])n.beam(`wood`,[e*t*.4,-.34,l],[e*t*.4,.08,l+.52],.07,.07,$.timberDark);e.railing([[-t/2,.15,l],[-t/2,.15,l+.58],[t/2,.15,l+.58],[t/2,.15,l]],{h:.4,gap:.14})}}})}m+=l}let g=u?(o-1)*.12:0,_=i+g*2,v=a+g*2,y;if(n.box(`stone`,_+.14,.09,v+.14,0,m,0,d===$.timber?$.stone:$.trim),t.roof===`hip`)y=e.hip(_,v,m+.05,t.pitch*.85,l);else if(t.roof===`mansard`){let t=new s2,r=.42,i=[_/2+.16,v/2+.16],a=[_/2-r,v/2-r],o=m+.05,s=o+1.15;for(let n=0;n<4;n++){let[r,c]=[[[-i[0],i[1]],[i[0],i[1]],[a[0],a[1]],[-a[0],a[1]]],[[i[0],i[1]],[i[0],-i[1]],[a[0],-a[1]],[a[0],a[1]]]][n%2].map(e=>n>1?[-e[0],-e[1]]:e).reduce((e,t,n)=>(e[n<2?0:1].push(t),e),[[],[]]),u=[[r[0][0],o,r[0][1]],[r[1][0],o,r[1][1]],[c[0][0],s,c[0][1]],[c[1][0],s,c[1][1]]];t.quad(u[0],u[1],u[2],u[3],[u[0][0]+u[1][0],1,u[0][2]+u[1][2]]),e.tiles(u[0],u[1],u[3],u[2],l)}n.add(`tile`,t.build(),Z(),new U(l).multiplyScalar(.6)),n.box(`verdigris`,2*a[0]+.12,.1,2*a[1]+.12,0,s+.03,0,$.verdigris),y=e.hip(2*a[0],2*a[1],s+.06,.45,$.slate,{over:.02});for(let t of _>2.6?[-_/4,_/4]:[0])for(let r of[0,Math.PI])n.within(Z(0,0,0,0,r),()=>o4(e,t,o+.15,v/2-.02,l,c))}else{y=e.gable(_,v,m+.05,t.pitch,l,{wall:c,wallKey:u?`plaster`:t.groundKey===`brick`?`brick`:`plaster`});for(let r of[-1,1]){let i=v/2*t.pitch;if(i>1&&e.window(Z(r*_/2,m+i*.28,0,0,r*Math.PI/2),.36,Math.min(.5,i*.35),{frame:d,arched:!0,sill:!1}),u)for(let e of[-.22,.22])n.beam(`wood`,[r*(_/2+.01),m+.08,e*v],[r*(_/2+.01),m+i*.5,e*v],.07,.05,$.timber)}t.dormer&&o4(e,r.range(-_/5,_/5),m+.12,v/2-.35,l,c)}let b=r.chance(.4)?2:1;for(let t=0;t<b;t++)e.chimney((t?-1:1)*_*r.range(.25,.38),m+.3,-v*.2,y-m+r.range(.1,.4),{smoke:r.chance(.6)});if(r.chance(.2)){let e=-_*.1;n.rod(`iron`,[e,y,0],[e,y+1.1,0],.016,$.iron,5);for(let t=0;t<3;t++)n.rod(`brass`,[e-.25+t*.05,y+.65+t*.16,0],[e+.25-t*.05,y+.65+t*.16,0],.01,$.brass,4)}t.turret&&n.within(Z(i/2,0,a/2),()=>{let t=.62,i=m+.5;n.cyl(`plaster`,t,t,i,0,i/2,0,c,14),n.cyl(`stone`,.69,.69,.12,0,i,0,$.stone,14),n.cyl(`stone`,.6799999999999999,.6799999999999999,.5+p,0,.25-p/2,0,$.stone,14);for(let t=0;t<4;t++)e.window(Z(Math.sin(t*.9-.9)*.61,1+t%2*1.2,Math.cos(t*.9-.9)*.61,0,t*.9-.9),.26,.55,{arched:!0,frame:d,cols:1});e.turret(t,i+.06,1.9,{color:l===$.slate?$.slate:$.verdigris,ogee:+!!r.chance(.5)})}),r.chance(.55)&&e.barrel(i/2+.28,.02,a*.2,.42),r.chance(.45)&&e.crate(-i/2-.32,0,a*r.range(-.3,.2),r.range(.26,.4),r.next()),r.chance(.35)&&e.bench(r.range(-.2,.5),.02,a/2+.36,0),s===`old`&&r.chance(.4)&&e.pipeRun([[i/2+.06,.1,-a*.35],[i/2+.06,m,-a*.35]],.03)}function o4(e,t,n,r,i,a){e.b.within(Z(t,n,r),()=>{e.b.box(`plaster`,.62,.7,.8,0,.35,-.22,a),e.window(Z(0,.16,.18),.34,.42,{sill:!1,arched:!1}),e.b.within(Z(0,.7,-.22,0,Math.PI/2),()=>e.gable(.8,.62,0,.9,i,{over:.1,tile:!0,wall:a}))})}function s4(e,t){let{b:n,rng:r}=e,{w:i,d:a}=t;n.box(`stone`,i+.2,t.drop+.6,a+.2,0,.3-(t.drop+.6)/2,0,$.stoneDark,{b:.03}),n.box(`brick`,i,2.3,a,0,1.45,0,t.i%2?`#8e4f3b`:`#9a6248`);for(let e=0;e<=Math.round(i/1.3);e++)for(let t of[-1,1])n.box(`brick`,.22,2.4,.14,q(-i/2+.1,i/2-.1,e/Math.round(i/1.3)),1.45,t*(a/2+.05),$.brick);n.box(`stone`,i+.2,.12,a+.2,0,2.5999999999999996,0,$.stone);let o=Math.max(2,Math.round(i/1.5)),s=i/o;for(let t=0;t<o;t++){let o=-i/2+t*s,c=2.6599999999999997,l=new s2,u=[o,c,a/2],d=[o,3.6099999999999994,a/2],f=[o+s,c,a/2],p=e=>[e[0],e[1],-a/2];l.tri(u,f,d,[0,0,1]).tri(p(u),p(f),p(d),[0,0,-1]).quad(d,f,p(f),p(d),[1,1,0]),n.add(`brick`,l.build(),Z(),`#8e4f3b`),e.tiles([o+s+.02,2.6799999999999997,a/2+.06],[o+s+.02,2.6799999999999997,-a/2-.06],[o,3.63,a/2+.06],[o,3.63,-a/2-.06],$.slate,{size:.3}),n.add(`window`,c2(.02,.8,a*.94),Z(o-.01,3.13,0),`#fff`,[r.range(.02,.35),0]);for(let e=0;e<=5;e++)n.box(`iron`,.05,.92,.05,o-.02,3.13,q(-a/2+.05,a/2-.05,e/5),$.iron);n.box(`iron`,.05,.05,a,o-.02,3.59,0,$.iron)}n.box(`wood`,1.3,1.6,.08,0,1.1,a/2+.06,$.green),n.data=[0,0];for(let e of[-1,1])n.beam(`wood`,[e*.6,.35,a/2+.12],[-e*.6,1.85,a/2+.12],.09,.04,`#2f5240`);n.rod(`iron`,[-1.1,1.98,a/2+.12],[1.5,1.98,a/2+.12],.025,$.iron,5);for(let t of[0,Math.PI])for(let n of[-i/2+.75,i/2-.75])e.window(Z(t?-n:n,.95,(t?-1:1)*(a/2+.005),0,t),.7,1.15,{arched:!0,cols:3,rows:3,frame:$.iron,key:`iron`,data:[r.range(.02,.3),0]});let c=i/2-.5,l=-a/2-.45,u=r.range(5,6.6);n.add(`brick`,Y([[.52,-t.drop-.2],[.5,.5],[.42,.7],[.29,u],[.36,u+.08],[.36,u+.24],[.22,u+.26],[.2,u-.6]],14),Z(c,0,l),`#9b5a44`);for(let e=1;e<5;e++)n.add(`iron`,u2(q(.42,.3,e/5),.025,18,5),Z(c,.7+e*(u-1)/5,l),$.iron);let d=e.world(c,u+.3,l);e.ctx.smoke.push({x:d.x,y:d.y,z:d.z,n:18,vy:1.1,life:8,s0:.2,s1:1.7,alpha:.38,color:[.62,.6,.62],wind:.8}),e.pipeRun([[-i/2-.12,.5,a*.3],[-i/2-.12,2.9,a*.3],[-i/2-.12,2.9,-a*.35],[-i/2-.12,.4,-a*.35]],.06),t.tank&&e.waterTank(-i/2-1,-.1,-a*.1,.62,1,1.5);for(let t=0;t<4;t++)r.chance(.5)?e.barrel(i/2+.35+t%2*.35,0,-.5+t*.4):e.crate(i/2+.4,0,-.5+t*.5,.38,r.next());e.wallLantern(Z(.95,1.6,a/2))}function c4(e){let{layout:t,root:n,mats:r}=e,i=e.rng.fork(`town`),a=new Map,o=(e,t)=>{let n=`${e<-10?`w`:e>18?`e`:`c`}${t<0?`n`:`s`}`;return a.has(n)||a.set(n,new Q),a.get(n)},s=e.occupied,c=(e,n,r)=>{if(!t.inside(e,n,r+1.2)||t.riverDistance(e,n)<r+.35||t.lakeQ(e,n)<1.12+r*.06||t.railDistance(e,n)<r+1.5||Math.hypot(e,n)<12.2+r||Math.hypot(e-57,n+7)<4.5+r||Math.hypot(e+56,n-7)<4+r)return!1;for(let i of t.bridges)if(Math.hypot(e-(i.ax+i.bx)/2,n-(i.az+i.bz)/2)<r+2.4)return!1;for(let t of s)if(Math.hypot(e-t.x,n-t.z)<t.r+r)return!1;return!0};e.clearSite=c;for(let e of[J.blossom,J.millA,J.millB,J.millC,J.cistern])s.push({x:e.x,z:e.z,r:e.r+.4});s.push({x:J.lift.x,z:J.lift.z,r:2.4});let l=0;e.houses=[];for(let n of t.streets){let r=n.name===`Works Lane`||n.name===`Foundry Cut`,a=/Old|Kiln|Gantry|Mill/.test(n.name);for(let u of[-1,1]){let d=1.2+i.range(0,1);for(;d<n.path.length-1;){let f=r?i.range(3.6,4.8):i.range(2.1,3.3),p=r?i.range(2.7,3.2):i.range(2,2.6),m=n.path.at(d+f/2),h=n.path.tangent(d+f/2),g=Math.hypot(h[0],h[2]),_=-h[2]/g*u,v=h[0]/g*u,y=n.w+p/2+i.range(.5,.9),b=m[0]+_*y,x=m[2]+v*y,S=Math.hypot(f,p)/2*.84,C=Math.atan2(-_,-v),w=[],T=c(b,x,S);if(T)for(let e of[-1,1])for(let r of[-1,1]){let i=e*f/2,a=r*p/2,o=b+Math.cos(C)*i+Math.sin(C)*a,s=x-Math.sin(C)*i+Math.cos(C)*a;w.push(t.groundAt(o,s)),t.streetDistance(o,s)<n.w*.85&&(T=!1)}let E=Math.min(...w),D=Math.max(...w);if(!T||D-E>2.2||!r&&i.chance(.06)){d+=.7;continue}let O=q(E,D,.72),k=o(b,x),A=new n4(e,k,i.fork(`h`+l));k.within(Z(b,O,x,0,C),()=>{let e=A.rng,t={w:f,d:p,drop:O-E+.5,i:l,district:r?`works`:a?`old`:`town`};r?s4(A,{...t,tank:e.chance(.45)}):a4(A,{...t,floors:e.next()<(Math.hypot(b,x)<34?.62:.35)?3:e.chance(.85)?2:1,timbered:e.chance(a?.75:.35),shop:e.chance(/Lantern|Harbour|Gantry/.test(n.name)?.6:.2),accent:e.pick([$.green,$.navy,$.red,$.teal,`#7a4a6a`]),cloth:e.pick($.cloth),trade:e.pick(i4),roof:e.pick(a?[`gable`,`gable`,`gable`,`hip`]:[`gable`,`gable`,`hip`,`mansard`]),pitch:e.range(1,1.45),roofColor:e.chance(.66)?e.pick($.roofs):e.chance(.42)?$.teal:$.slate,groundKey:e.pick([`stone`,`brick`,null,`stone`]),arched:e.chance(.35),balcony:e.chance(.35),dormer:e.chance(.45),turret:e.chance(.14)})}),s.push({x:b,z:x,r:S+.15}),e.houses.push({x:m[0],z:m[2],y:m[1]}),l++,d+=f+i.range(.25,.9)}}}e.houseCount=l;for(let n of t.streets){let r=new n4(e,o(...[n.path.at(n.path.length/2)].map(e=>[e[0],e[2]])[0]),i.fork(`f`+n.name)),a=1;for(let e=1.5;e<n.path.length-.5;e+=4.6){let i=n.path.at(e),o=n.path.tangent(e),c=Math.hypot(o[0],o[2]),l=i[0]+-o[2]/c*a*(n.w+.12),u=i[2]+o[0]/c*a*(n.w+.12);t.riverDistance(l,u)>.5&&t.railDistance(l,u)>1.6&&!s.some(e=>Math.hypot(e.x-l,e.z-u)<e.r*.8)&&r.streetLamp(l,t.groundAt(l,u),u,+Math.atan2(o[0]/c*a,o[2]/c*a)+0),a*=-1}}let u=new Q,d=new n4(e,u,i.fork(`civic`));l4(e,u,d),u4(e,u,d),d4(e,u,d),f4(e,u,d),p4(e,u,d),n.add(u.build(r,{name:`civic`}));for(let[e,t]of a)n.add(t.build(r,{name:`town-`+e}))}function l4(e,t,n){for(let r of e.layout.bridges){let e=Math.hypot(r.bx-r.ax,r.bz-r.az),i=Math.atan2(-(r.bz-r.az),r.bx-r.ax);t.within(Z(r.ax,0,r.az,0,i),()=>{let i=[],a=[];for(let t=0;t<=18;t++){let n=t/18;i.push([n*e,yv.bridgeHeight(r,n)])}let o=e-2.4,s=Math.min(r.ay,r.by)-1.2;for(let t=0;t<=14;t++){let n=t/14*Math.PI;a.push([e/2+Math.cos(n)*o/2,s+Math.sin(n)*(yv.bridgeHeight(r,.5)-s-.34)])}t.add(`stone`,p2([[0,s-.6],...a.slice().reverse(),[e,s-.6],...i.slice().reverse()],r.w*2),Z(),$.stone);for(let i of[-1,1]){for(let n=0;n<=14;n++){let a=(n+0)/14*Math.PI,c=o/2+.1,l=yv.bridgeHeight(r,.5)-s-.26;t.box(`stone`,.2,.24,.1,e/2+Math.cos(a)*c,s+Math.sin(a)*l,i*(r.w+.02),$.stoneDark,{rz:a-Math.PI/2})}n.balustrade([0,.25,.5,.75,1].map(t=>[t*e,yv.bridgeHeight(r,t),i*(r.w-.1)]),{h:.5});for(let t of[0,1])n.streetLamp(t*e,yv.bridgeHeight(r,t)+.3,i*(r.w-.1),i>0?Math.PI/2:-Math.PI/2,1.5)}})}}function u4(e,t,n){let r=J.tower.y,{layout:i}=e;for(let e=0;e<12;e++){let i=(e+.5)/12*K,a=10.2,o=Math.cos(i)*a,s=Math.sin(i)*a;n.streetLamp(o,r,s,-i+Math.PI,2.2),e%3!=1&&n.bench(Math.cos(i+.16)*9.9,r,Math.sin(i+.16)*9.9,-(i+.16)-Math.PI/2),t.within(Z(Math.cos(i-.14)*10.1,r,Math.sin(i-.14)*10.1),()=>{t.add(`stone`,Y([[.22,0],[.3,.08],[.22,.14],[.36,.42],[.4,.46],[.3,.46],[0,.38]],12),Z(),$.stone);for(let e=0;e<9;e++)t.ball(`leaf`,n.rng.range(.1,.17),n.rng.gauss()*.18,.52+n.rng.next()*.14,n.rng.gauss()*.18,n.rng.pick([`#6f8f35`,`#e0a0a8`,`#f1d9a0`,`#86a24c`]),6)})}let a=[[1.46],[2.94],[-.15],[-1.43]].flat(),o=[],s=[];for(let e=0;e<=96;e++){let t=e/96*K;a.some(e=>Math.abs(Math.atan2(Math.sin(t-e),Math.cos(t-e)))<.2)?(s.length>1&&o.push(s),s=[]):e%3!=0&&s.length||s.push([Math.cos(t)*11.3,r-.02,Math.sin(t)*11.3])}s.length>1&&o.push(s),o.forEach(e=>n.balustrade(e,{h:.55})),t.within(Z(-5.2,r,7.2),()=>{t.add(`stone`,Y([[1.5,0],[1.55,.1],[1.5,.42],[1.6,.48],[1.36,.48],[1.32,.12],[0,.12]],28),Z(),$.stone),t.add(`stone`,Y([[.3,.1],[.34,.2],[.16,.35],[.13,.9],[.24,1],[.72,1.18],[.76,1.24],[.6,1.2],[0,1.08]],20),Z(),$.stone),t.add(`brass`,l2(.2,14,9),Z(0,1.55,0),$.brass);for(let[e,n,r]of[[.4,.2,.46],[1.2,.5,.52],[.2,1.3,.58]])t.add(`brass`,u2(r,.02,32,6),Z(0,1.55,0,e,0,n),$.brass);t.rod(`brass`,[0,1.1,0],[0,2.25,0],.02,$.brass,6)});let c=n.world(-5.2,r+1.2,7.2);e.mist.push({x:c.x,y:c.y,z:c.z,n:8,vy:.5,life:1.6,s0:.1,s1:.55,alpha:.18,sx:.4,color:[1,1,1],wind:.15}),e.fountain={x:-5.2,y:r,z:7.2}}function d4(e,t,n){let{layout:r}=e,i=n.rng;for(let a=0;a<7;a++){let o=.15+a*.5,s=5.199999999999999+Math.cos(o)*4.4,c=27.4+Math.sin(o)*2.9;r.streetDistance(s,c)<1.4||e.occupied.some(e=>Math.hypot(e.x-s,e.z-c)<e.r+.8)||r.riverDistance(s,c)<1||(e.occupied.push({x:s,z:c,r:.9}),t.within(Z(s,r.groundAt(s,c),c,0,Math.atan2(5-s,27.2-c)),()=>{t.box(`wood`,1.5,.08,.7,0,.55,0,$.timber),t.box(`wood`,1.4,.5,.05,0,.28,.28,`#7d5a3a`);for(let e of[-1,1])for(let n of[-1,1])t.rod(`wood`,[e*.72,0,n*.4],[e*.72,n>0?1.25:1.6,n*.4],.03,$.timber,5);let e=i.pick($.cloth);for(let n=0;n<8;n++){let r=new s2,i=-.85+n*1.7/8,a=i+.2125;r.quad([i,1.62,-.48],[a,1.62,-.48],[a,1.26,.62],[i,1.26,.62],[0,1,.3]).quad([i,1.26,.62],[a,1.26,.62],[a,1.12,.64],[i,1.12,.64],[0,0,1]),t.add(`fabric`,r.build(),Z(),n%2?$.cream:e)}for(let e=0;e<16;e++)t.ball(`paint`,i.range(.035,.06),i.range(-.65,.65),.63,i.range(-.25,.25),i.pick([`#d9603a`,`#e0a53c`,`#7a9a48`,`#b5473a`,`#c97ba0`,`#f0e0b0`]),5);n.crate(-.95,0,.1,.3,.3),t.add(`lamp`,l2(.06,8,6),Z(0,1.35,.1),`#ffb45a`,[.1,0]),n.lampAt(0,1.2,.3,.6,3)}))}}function f4(e,t,n){let r=J.lake,i=(e,n)=>{let r=new s2,i=e=>{let t=e*2-1,n=.3*(1-Math.abs(t)**2.4)**.6,r=.1*t*t;return[[-n,.2+r*1.6],[-n*.7,.02+r],[0,-.05+r*1.3],[n*.7,.02+r],[n,.2+r*1.6]].map(([e,n])=>[e,n,t*.95])};for(let e=0;e<10;e++){let t=i(e/10+.001*(e===0)),n=i((e+1)/10-.001*(e===9));for(let e=0;e<4;e++){let i=[t[e][0]+t[e+1][0],-.3,0];r.quad(t[e],t[e+1],n[e+1],n[e],i),r.quad(...[t[e],t[e+1],n[e+1],n[e]].map(e=>[e[0]*.88,e[1]+.015,e[2]*.96]),[-i[0],.3,0])}}t.add(`wood`,r.build(),Z(0,0,0,0,0,0,e),n);for(let n of[-.4,.05,.45])t.box(`wood`,.5*e,.03,.14,0,.14*e,n*e,$.timber)};t.within(Z(27,r.y+.28,24.1,0,Math.PI),()=>{for(let e=0;e<16;e++)t.box(`wood`,1,.05,.2,0,0,e*.23,e%3?`#8d6b4a`:`#7a5a3c`);for(let e of[.2,1.8,3.4])for(let n of[-1,1])t.cyl(`wood`,.06,.06,2.6,n*.5,-.85,e,$.timberDark,7);n.streetLamp(.4,.02,3.4,Math.PI,1.4)});for(let[e,n,a,o]of[[25.9,21.6,.3,`#a5553f`],[28.3,22.3,2.9,`#3d6f74`],[33.5,14.5,1.1,`#c9a05a`]])t.within(Z(e,r.y-.02,n,0,a),()=>i(1.15,o))}function p4(e,t,n){let{layout:r,rng:i}=e,a=i.fork(`gardens`),o=0;for(let n=0;n<900&&o<16;n++){let n=a.range(0,K),i=a.range(16,55),s=Math.cos(n)*i,c=Math.sin(n)*i,l=a.range(2.2,3.2),u=a.range(1.8,2.6);if(r.normalAt(s,c)[1]<.965||r.groundAt(s,c)>11||!e.clearSite(s,c,Math.hypot(l,u)/2*.95)||r.streetDistance(s,c)<2.6)continue;o++,e.occupied.push({x:s,z:c,r:Math.hypot(l,u)/2});let d=Z(s,0,c,0,a.range(0,K)),f=(e,t)=>{let n=new B(e,0,t).applyMatrix4(d);return r.groundAt(n.x,n.z)};t.within(d,()=>{for(let[e,n,r,i]of[[-l/2,-u/2,l/2,-u/2],[l/2,-u/2,l/2,u/2],[-l/2,u/2,-l/2,-u/2],[l/2,u/2,.4,u/2],[-.4,u/2,-l/2,u/2]]){let a=Math.hypot(r-e,i-n),o=Math.round(a/.17);for(let a=0;a<=o;a++){let s=q(e,r,a/o),c=q(n,i,a/o);t.box(`wood`,.06,.42,.025,s,f(s,c)+.2,c,`#d8ccb4`,{ry:Math.abs(r-e)>.1?0:Math.PI/2})}for(let a of[.12,.3])t.beam(`wood`,[e,f(e,n)+a,n],[r,f(r,i)+a,i],.03,.04,`#cbbd9f`)}for(let e=0;e<4;e++){let n=q(-u/2+.35,u/2-.45,e/3);t.box(`bark`,l-.5,.1,.24,0,f(0,n)+.03,n,`#5a4130`);let r=a.pick([`#6d9a3f`,`#8fae4c`,`#4f7f45`,`#b5553f`,`#c98f3a`]);for(let e=0;e<9;e++){let i=q(-l/2+.4,l/2-.4,e/8);t.ball(`leaf`,a.range(.07,.12),i,f(i,n)+.13,n,r,5)}}})}}var m4=20*Math.PI/180,h4=e=>e.m*e.N/2,g4={wheel:{frame:`Y`,N:72,m:.36,u:0,v:0,level:-15,width:.9,shaft:`main`},pinionA:{frame:`Y`,N:18,m:.36,level:-15,width:1.2,shaft:`liftA`,mesh:`wheel`,dir:-Math.PI/2},pinionB:{frame:`Y`,N:18,m:.36,level:-15,width:1.2,shaft:`liftB`,mesh:`wheel`,dir:Math.PI/6},pinionC:{frame:`Y`,N:18,m:.36,level:-15,width:1.2,shaft:`liftC`,mesh:`wheel`,dir:5*Math.PI/6},crankGearE:{frame:`X`,N:20,m:.25,u:0,v:-26,level:17.2,width:.7,shaft:`crankE`},layGearE:{frame:`X`,N:50,m:.25,level:17.2,width:.6,shaft:`layE`,mesh:`crankGearE`,dir:2.793},stepGearE:{frame:`X`,N:40,m:.25,u:`layGearE`,level:18.6,width:.55,shaft:`layE`},dynamoGear:{frame:`X`,N:16,m:.25,level:18.6,width:.75,shaft:`dynamo`,mesh:`stepGearE`,dir:1.222},crankGearW:{frame:`X`,N:20,m:.25,u:0,v:-26,level:-17.2,width:.7,shaft:`crankW`},layGearW:{frame:`X`,N:50,m:.25,level:-17.2,width:.6,shaft:`layW`,mesh:`crankGearW`,dir:2.793}},_4={wheelN:48,pinionN:16,m:.22,apexY:-26};_4.wheelR=_4.wheelN*_4.m/2,_4.pinionR=_4.pinionN*_4.m/2,_4.ratio=_4.wheelN/_4.pinionN;var v4={y:-26,throw:1.05,rod:3.7,xs:[8,10,12],phases:[0,K/3,2*K/3]},y4={governor:{level:15.9,r1:1.3,r2:1.95,u2:7.5,v2:-31,source:`crankE`},fan:{level:-15.9,r1:1.3,r2:1.95,u2:7.5,v2:-31,source:`crankW`}},b4={r:1.15,pivot:{u:-1.4,v:-14.6},armA:5.9,armB:5,coupler:8.35,pumpU:3.7,pumpRod:3.2,level:-21.2},x4={arm:1.5,g:9.81,gain:1.15},S4={main:{ratio:1,phase:0},crankE:{ratio:_4.ratio,phase:-Math.PI/2+Math.PI/_4.pinionN},crankW:{ratio:-_4.ratio,phase:-Math.PI/2+Math.PI/_4.pinionN}};for(let[e,t]of Object.entries(g4)){if(t.id=e,typeof t.u==`string`){let e=g4[t.u];t.u=e.u,t.v=e.v}if(!t.mesh){t.offset=0;continue}let n=g4[t.mesh],r=h4(n)+h4(t);t.u=n.u+Math.cos(t.dir)*r,t.v=n.v+Math.sin(t.dir)*r;let i=S4[n.shaft],a=n.N/t.N;S4[t.shaft]={ratio:-i.ratio*a,phase:t.dir+Math.PI+Math.PI/t.N-(i.phase+n.offset-t.dir)*a},t.offset=0}var C4=S4,w4=(e,t=v4.throw,n=v4.rod)=>t*Math.sin(e)+Math.sqrt(n*n-(t*Math.cos(e))**2);function T4(e,t,n,r,i,a,o=1){let s=r-e,c=i-t,l=Math.hypot(s,c),u=(n*n-a*a+l*l)/(2*l),d=Math.sqrt(Math.max(0,n*n-u*u));return[e+u*s/l-o*d*c/l,t+u*c/l+o*d*s/l]}function E4(e){let t=b4,n=g4.layGearW,r=[n.u+t.r*Math.cos(e),n.v+t.r*Math.sin(e)],i=T4(t.pivot.u,t.pivot.v,t.armA,r[0],r[1],t.coupler,-1),a=Math.atan2(i[1]-t.pivot.v,i[0]-t.pivot.u),o=[t.pivot.u-t.armB*Math.cos(a),t.pivot.v-t.armB*Math.sin(a)],s=t.pumpU-o[0];return{pin:r,end:i,angle:a,far:o,plunger:o[1]-Math.sqrt(t.pumpRod**2-s*s)}}var e3=class{constructor(){this.phi=0,this.target=1,this.speed=1,this.nominal=.62,this.pressure=.72,this.governor=new hv(.4,1.1,.45),this.mount=new hv(0,1.6,.12),this.altitude=new hv(0,.045,.75),this.beltPhase={governor:0,fan:0},this.energy=0}get omega(){return this.speed*this.nominal}angle(e){let t=C4[e];return t.ratio*this.phi+t.phase}rpm(e){return Math.abs(C4[e].ratio)*this.omega*60/K}get lift(){return this.speed*this.speed}step(e,t=0){let n=this.speed;this.speed=pv(this.speed,this.target,.55,e);let r=(n-this.target)*(1-Math.exp(-.55*e))/.55,i=this.nominal*(this.target*e+r);this.phi+=i,this.pressure=pv(this.pressure,lv(.3+.42*this.target,0,1),.35,e);let a=Math.abs(C4.crankE.ratio)*i;for(let e of Object.keys(y4))this.beltPhase[e]+=a*y4[e].r1;this.energy+=i*6;let o=Math.abs(C4.crankE.ratio)*this.omega*(y4.governor.r1/y4.governor.r2)*2.6,s=x4.g*.62/Math.max(1e-4,o*o*x4.arm);this.governor.target=lv(Math.acos(lv(s,-1,1)),.28,1.15),this.governor.step(e),this.mount.target=-.12*this.lift+t,this.mount.step(e),this.altitude.target=lv((this.lift-1)*9,-16,14),this.altitude.step(e)}readout(){let e=fv(this.angle(`crankE`),K);return{crank:this.rpm(`crankE`),main:this.rpm(`main`),lift:this.rpm(`liftA`),dynamo:this.rpm(`dynamo`),pressure:this.pressure,liftRatio:this.lift,stroke:(w4(e)-(v4.rod-v4.throw))/(2*v4.throw),governor:this.governor.x*180/Math.PI}}},t3=e=>Math.tan(e)-e;function n3(e,t,{backlash:n=.04,flank:r=5}={}){let i=t*e/2,a=i*Math.cos(m4),o=i+t,s=i-1.25*t,c=Math.PI/(2*e)-n*t/i,l=e=>c+t3(m4)-(e>a?t3(Math.acos(a/e)):0),u=Math.max(a,s+.12*t),d=[],f=(e,t)=>d.push([e*Math.cos(t),e*Math.sin(t)]);for(let t=0;t<e;t++){let n=t*2*Math.PI/e,i=Math.min(l(u),Math.PI/e-.004);f(s,n-Math.min(Math.PI/e-.002,i*1.06));for(let e=0;e<=r;e++){let t=u+(o-u)*e/r;f(t,n-l(t))}f(o,n);for(let e=r;e>=0;e--){let t=u+(o-u)*e/r;f(t,n+l(t))}f(s,n+Math.min(Math.PI/e-.002,i*1.06))}return{pts:d,rp:i,ra:o,rf:s,rb:a}}function r3(e,t,{N:n,m:r,width:i,bore:a=.35,spokes:o=6,color:s=0xffffff,hubKey:c=`iron`,hubColor:l=5922662,rimKey:u=t,m4:d=new V}){let{pts:f,rf:p,rp:m}=n3(n,r),h=(t,n,r,i)=>e.add(t,n,d.clone().multiply(r),i),g=p-Math.max(.22,r*1.6),_=Math.max(a*1.9,m*.16),v=[m2(a,14).reverse()],y=g-_>.45;if(y){let e=Math.min(.32,.5/o+.06);for(let t=0;t<o;t++){let n=t/o*Math.PI*2,r=(t+1)/o*Math.PI*2,i=e*m*.28/g+.05,a=e*m*.36/(_*1.12),s=m2(g,8,0,0,n+i,r-i),c=m2(_*1.12,8,0,0,n+Math.min(a,.42),r-Math.min(a,.42));v.push([...s,...c.reverse()].reverse())}}h(t,p2(f,i,v),new V,s);let b=Z(0,0,0,Math.PI/2);if(h(c,X(_,_,i*1.7,20,.05),b,l),h(c,X(a*1.35,a*1.35,i*2.3,14,.04),b,l),y){let e=(e,t)=>Y([[e-t,i/2],[e-t,i/2+.07],[e,i/2+.07],[e,i/2]],Math.min(72,n*2));for(let t of[0,Math.PI])h(u,e(g+r*.5,Math.max(.14,r*.7)),Z(0,0,0,Math.PI/2+t),s);for(let e=0;e<o;e++){let t=e/o*Math.PI*2,n=g-_*.9,r=_*.9+n/2;h(u,c2(+n.toFixed(3),.11,i*1.22,.02),Z(Math.cos(t)*r,Math.sin(t)*r,0,0,0,t),s)}}let x=y?o:4;for(let e=0;e<x;e++){let t=(e+.5)/x*Math.PI*2,n=_*.76;for(let e of[-1,1])h(`brass`,X(.055,.055,.1,6),Z(Math.cos(t)*n,Math.sin(t)*n,e*(i*.85+.03),Math.PI/2),0xd9b36a)}}function i3({N:e,m:t,mateN:n,face:r=1.1,dir:i=1,bore:a=.35}){let o=e*t/2,s=Math.atan2(e,n),c=o/Math.tan(s),l=1-r/(o/Math.sin(s)),u=Math.cos(s),d=Math.sin(s),f=[],p=e=>(Math.PI*t*.25*.93-e*Math.tan(20*Math.PI/180))/(o+e*u);for(let n=0;n<e;n++){let r=n/e*Math.PI*2;for(let[e,n]of[[-1,-1.2*t],[-1,0],[-1,t],[1,t],[1,0],[1,-1.2*t]])f.push([r+e*p(n),n])}let m=(e,t)=>{let[n,r]=f[e%f.length],a=(o+r*u)*t;return[a*Math.cos(n),a*Math.sin(n),i*(c+(r*d-c)*t)]},h=new s2,g=f.length,_=(e,n,r,a)=>{let s=f[e%g][0],l=(o-1.2*t*u)*n*r;return[l*Math.cos(s),l*Math.sin(s),i*(c+(-1.2*t*d-c)*n)+i*a]},v=e=>_(e,1,.94,-t*2.2),y=e=>_(e,l,.97,-t*.6);for(let e=0;e<g;e++){let n=m(e,1),r=m(e+1,1),o=m(e+1,l),s=m(e,l),c=(n[0]+r[0])/2,u=(n[1]+r[1])/2,d=[r[0]-n[0],r[1]-n[1],r[2]-n[2]],p=[s[0]-n[0],s[1]-n[1],s[2]-n[2]],_=[d[1]*p[2]-d[2]*p[1],d[2]*p[0]-d[0]*p[2],d[0]*p[1]-d[1]*p[0]],b=i>0?1:-1;_=_.map(e=>e*b),h.quad(n,r,o,s,_),h.quad(n,r,v(e+1),v(e),[c,u,-i*.5]),h.quad(s,o,y(e+1),y(e),[0,0,i]);let x=[0,0,y(e)[2]-i*t*1.1],S=[a*Math.cos(f[e][0]),a*Math.sin(f[e][0]),x[2]],C=[a*Math.cos(f[(e+1)%g][0]),a*Math.sin(f[(e+1)%g][0]),x[2]];h.quad(y(e),y(e+1),C,S,[0,0,i]);let w=v(e)[2],T=[a*Math.cos(f[e][0]),a*Math.sin(f[e][0]),w],E=[a*Math.cos(f[(e+1)%g][0]),a*Math.sin(f[(e+1)%g][0]),w];h.quad(v(e),v(e+1),E,T,[0,0,-i])}return{geo:h.build(),r:o,apex:c}}function a3({r0:e,r1:t,chord0:n,chord1:r,pitch0:i,pitch1:a,thick:o=.07,sweep:s=.2,n:c=10}){let l=new s2,u=c=>{let l=e+(t-e)*c,u=n+(r-n)*c*c+Math.sin(c*Math.PI)*n*.22,d=i+(a-i)*c,f=[[-.5,0],[-.25,.55],[.1,.5],[.5,0],[.1,-.3],[-.25,-.35]],p=o*(1-.65*c)*2,m=c>.95?.6:1;return f.map(([e,t])=>{let n=e*u*m+s*c*c,r=t*p;return[n*Math.cos(d)-r*Math.sin(d),n*Math.sin(d)+r*Math.cos(d),l]})},d=u(0);for(let e=1;e<=c;e++){let t=u(e/c),n=d.reduce((e,t)=>e+t[0],0)/6,r=d.reduce((e,t)=>e+t[1],0)/6;for(let e=0;e<6;e++){let i=(e+1)%6;l.quad(d[e],d[i],t[i],t[e],[(d[e][0]+d[i][0])/2-n,(d[e][1]+d[i][1])/2-r,0])}d=t}for(let e=1;e<5;e++)l.tri(d[0],d[e],d[e+1],[0,0,1]);return l.build()}var o3=J.tower.y,s3=[0,1,2,3].map(e=>e*Math.PI/2),c3=[`XII`,`I`,`II`,`III`,`IIII`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`,`XI`],l3={hall:.5,terrace:6,gallery:15,chamber:15.25,clock:20.8,dial:24.6,belfry:28.6,roof:32.8,tip:43.2},u3=2.85,d3={m:.06,minute:15,inter:45,interPinion:12,hour:48};function f3(e,t,n,r,i,a,o,s){e.add(t,p2([[-n/2,0],[n/2,0],[n/2,r],[-n/2,r]],i,a.map(e=>e.slice().reverse())),o,s)}var p3=(e,t,n)=>e.map(e=>[e[0]+t,e[1]+n]);function m3(e,t,n,r){let i=.46,a={I:.09,V:.26,X:.26},o=[...t].reduce((e,t)=>e+a[t],0);e.within(Z(Math.sin(r)*n,Math.cos(r)*n,0,0,0,-r),()=>{let n=-o/2;for(let r of t){let t=n+a[r]/2;r===`I`?e.box(`iron`,.045,i,.03,t,0,.02,`#23252b`):r===`V`?(e.beam(`iron`,[t-.1,i/2,.02],[t,-.23,.02],.05,.03,`#23252b`),e.beam(`iron`,[t+.1,i/2,.02],[t,-.23,.02],.03,.03,`#23252b`)):(e.beam(`iron`,[t-.1,i/2,.02],[t+.1,-.23,.02],.05,.03,`#23252b`),e.beam(`iron`,[t+.1,i/2,.02],[t-.1,-.23,.02],.03,.03,`#23252b`)),n+=a[r]}})}function h3(e){let{root:t,mats:n,U:r}=e,i=new H;i.name=`clock-tower`,i.position.y=o3,t.add(i);let a=new Q,o=new n4(e,a,e.rng.fork(`tower`));o.world=(e,t,n)=>new B(e,t,n).applyMatrix4(a.frame).add(new B(0,o3,0));let s=Ev(r,`plain`,{roughness:.35},{fragment:`col *= .9 + .14 * nB(vOPos * .4); emit += vec3(1., .74, .40) * uNight * (1.25 - .06 * dot(vMUv, vMUv));`,defines:{NO_WEATHER:1},noShadow:!0}),c={...n,dial:s};a.add(`stone`,Y([[0,-1.5],[7.6,-1.5],[7.6,.2],[7.2,.2],[7.2,.4],[6.8,.4],[6.8,.55],[0,.55]],8,{start:Math.PI/8}),Z(),$.stone);let l=4.5;for(let e of s3)a.within(Z(0,.5,0,0,e),()=>{let e=h2(1.7,3.9,10,.25),t=h2(1.25,3,10,.25);f3(a,`stone`,l*2,5.4,.55,[p3(e,0,.02),p3(t,-2.7,.5),p3(t,2.7,.5)],Z(0,0,4.23),$.stone),a.add(`stone`,p2(h2(2.1,4.1,10,.25),.2,[h2(1.7,3.9,10,.25).reverse()]),Z(0,0,4.58),$.trim);for(let e of[-2.7,2.7])a.add(`stone`,p2(h2(1.5,3.12,10,.25),.14,[t.slice().reverse()]),Z(e,.5,4.56),$.trim),o.window(Z(e,.55,4.2),1.22,2.9,{arched:!0,cols:3,rows:5,frame:$.iron,key:`iron`,sill:!1,data:[.04+(e>0?.03:0),0]});a.box(`stone`,9.3,.28,.5,0,4.75,4.4,$.trim,{b:.05});for(let e=0;e<18;e++)a.box(`stone`,.16,.2,.2,q(-4.5,l,(e+.5)/18),4.5,4.56,$.stone);for(let e=0;e<4;e++)a.box(`stone`,2.4+e*.3,.15,.36,0,-.04-e*.14,6.58+e*.34,$.stone,{b:.02});for(let e of[-1,1])o.wallLantern(Z(e*1.25,2.6,4.55))});a.box(`stone`,l*2-.4,.2,l*2-.4,0,.5,0,`#a08f78`);for(let e of[-1,1])for(let t of[-1,1])a.within(Z(e*l,.4,t*l),()=>{a.add(`stone`,Y([[1.05,0],[1.05,.5],[.92,.65],[.86,5.2],[1,5.35],[1,5.6],[.82,5.7],[.82,7.4],[.98,7.55],[.98,7.75],[0,7.75]],8,{start:Math.PI/8}),Z(),$.stone);for(let e=0;e<8;e++){let t=e/8*K;o.window(Z(Math.sin(t)*.77,6.1,Math.cos(t)*.77,0,t),.24,.85,{arched:!0,cols:1,rows:2,sill:!1,frame:$.trim})}o.turret(.86,7.75,2.3,{sides:8,ogee:1})});a.box(`stone`,9.7,.34,9.7,0,l3.terrace-.05,0,$.stone,{b:.06});for(let e of s3)a.within(Z(0,l3.terrace+.12,0,0,e),()=>o.balustrade([[-3.5,0,4.6],[-1.2,0,4.6],[1.2,0,4.6],[3.5,0,4.6]],{h:.6}));let u=l3.gallery-l3.terrace;for(let e of s3)a.within(Z(0,l3.terrace,0,0,e),()=>{let t=h2(.95,2.1,8,.2),n=e===0||e===Math.PI?[p3(t,0,5.6)]:[p3(t,0,5.6),p3(t,0,1.2)];f3(a,`stone`,6.3,u,.4,n,Z(0,0,2.9499999999999997),`#c8b9a2`);for(let e of n){let n=e[0][1];o.window(Z(0,n+.04,2.9299999999999997),.92,2,{arched:!0,cols:2,rows:5,frame:$.trim,data:[.1+n*.06,0]}),a.add(`stone`,p2(h2(1.25,2.28,8,.2),.14,[t.slice().reverse()]),Z(0,n,3.1799999999999997),$.trim)}for(let e of[-3.15+.22,2.9299999999999997,-1.15,1.15])a.box(`stone`,.42,u,.3,e,u/2,3.17,$.stone,{b:.04});for(let e of[.2,4.6,8.3])a.box(`stone`,6.8,.24,.36,0,e,3.17,$.trim,{b:.04});for(let e=0;e<5;e++)a.add(`brass`,X(.16,.16,.06,12),Z(q(-2,2,e/4)*(e%2?1.16:1),8.65,3.35,Math.PI/2),$.brass)});let d=3.87,f=(e,t)=>{let n=.72,r=t[0]-e[0],i=t[2]-e[2],s=Math.abs(r)>Math.abs(i);for(let o=0;o<18;o++){let c=(o+.5)/18;a.box(`stone`,s?Math.abs(r)/18+.04:n,.09,s?n:Math.abs(i)/18+.04,q(e[0],t[0],c),q(e[1],t[1],(o+1)/18),q(e[2],t[2],c),$.stone)}let c=n/2-.04,l=s?0:Math.sign(e[0])*c,u=s?Math.sign(e[2])*c:0;o.railing([[e[0]+l,e[1]+.1,e[2]+u],[t[0]+l,t[1]+.05,t[2]+u]],{h:.6,gap:.3});for(let n=0;n<4;n++){let r=(n+.5)/4,i=q(e[0],t[0],r),o=q(e[1],t[1],r),s=q(e[2],t[2],r);a.beam(`iron`,[i+l*.8,o-.03,s+u*.8],[i-Math.sign(l)*.4,o-.75,s-Math.sign(u)*.4],.06,.08,$.iron)}},p=(e,t,n)=>{a.box(`stone`,1,.14,1,e,t-.05,n,$.stone,{b:.03}),a.beam(`iron`,[e,t-.1,n],[e*.82,t-1.1,n*.82],.1,.1,$.iron)};f([3.3200000000000003,6.2,d],[-3.37,9.1,d]),p(-3.87,9.15,d),f([-3.87,9.15,3.37],[-3.87,12.05,-3.37]),p(-3.87,12.1,-3.87),f([-3.37,12.1,-3.87],[3.27,15.1,-3.87]);let m=4.25;a.box(`stone`,m*2,.3,m*2,0,l3.gallery,0,$.stone,{b:.06});for(let e of s3)a.within(Z(0,l3.gallery,0,0,e),()=>{for(let e=0;e<7;e++){let t=q(-3.6,3.6,e/6);a.add(`stone`,p2([[0,0],[1.05,0],[1.05,-.22],[.55,-.42],[.3,-.95],[0,-1.1]],.26),Z(t,-.12,3.13,0,-Math.PI/2),$.trim)}o.railing([[-4.13,.15,4.13],[-1.4,.15,4.13],[1.4,.15,4.13],[4.13,.15,4.13]],{h:.72,gap:.17,post:.045});let e=l3.clock-l3.chamber;for(let t of[-3,3])a.add(`iron`,Y([[.3,0],[.3,.18],[.2,.3],[.17,.5],[.15,e-.7],[.2,e-.5],[.34,e-.2],[.34,e]],12),Z(t,.15,3),$.iron);for(let t of[-1.5,0,1.5])a.rod(`iron`,[t,.15,3.05],[t,e+.1,3.05],.035,$.iron,6);for(let t of[-1,1])a.add(`iron`,d2(Array.from({length:13},(n,r)=>{let i=r/12*Math.PI/2;return[t*(2.85-Math.sin(i)*1.3),e-1.35+(1-Math.cos(i))*1.3+.1,3.02]}),.05,6),Z(),$.iron);a.box(`iron`,6,.16,.14,0,e*.16,3.05,$.iron),a.box(`iron`,6.2,.2,.2,0,e+.02,3.02,$.iron);for(let t=0;t<12;t++)a.rivet(`brass`,q(-2.8,2.8,t/11),e+.02,3.14,.045,$.brass)});a.box(`wood`,5.7,.1,5.7,0,l3.chamber+.06,0,`#6b4a30`),a.add(`lamp`,l2(.16,10,7),Z(0,l3.clock-.55,.9),`#ffb45a`,[.02,0]),a.rod(`brass`,[0,l3.clock-.4,.9],[0,l3.clock,.9],.02,$.brass,5),o.lampAt(0,18,0,1.2,8);let h=l3.belfry-l3.clock,g=l3.dial-l3.clock;for(let e of s3)a.within(Z(0,l3.clock,0,0,e),()=>{f3(a,`stone`,7.5,h,.5,[m2(u3,40,0,g)],Z(0,0,3.5),`#cdbfa8`);for(let e of[-3.5,3.5])a.box(`stone`,.62,h,.62,e,h/2,3.55,$.stone,{b:.07}),a.add(`verdigris`,Y([[.2,0],[.16,.3],[.05,.6],[0,.65]],8),Z(e,h,3.77),$.verdigris);a.box(`stone`,7.8,.3,.5,0,.12,3.7,$.trim,{b:.05}),a.box(`stone`,8.2,.26,.7,0,h-.08,3.73,$.trim,{b:.06});for(let e=0;e<16;e++)a.box(`stone`,.2,.22,.22,q(-3.65,3.65,(e+.5)/16),h-.34,3.87,$.stone);a.within(Z(0,g,3.67),()=>{a.add(`dial`,p2(m2(u3,56),.05),Z(0,0,-.06),`#f2e6cc`);let e=Math.PI/2;a.add(`brass`,Y([[3.13,0],[3.13,.08],[3.0500000000000003,.22],[2.87,.24],[2.77,.14],[2.77,0]],72),Z(0,0,0,e),$.brass),a.add(`brass`,u2(u3*.66,.025,64,6),Z(0,0,0,e),$.brass),a.add(`brass`,u2(u3*.94,.018,64,6),Z(0,0,0,e),$.brass),a.add(`brass`,u2(u3*.3,.02,40,6),Z(0,0,0,e),$.brass);for(let e=0;e<60;e++){let t=e/60*K,n=u3*.9;a.box(`iron`,e%5?.02:.06,.13,.02,Math.sin(t)*n,Math.cos(t)*n,0,`#23252b`,{rz:-t})}c3.forEach((e,t)=>m3(a,e,u3*.78,t/12*K));for(let e=0;e<12;e++){let t=(e+.5)/12*K;a.rod(`brass`,[Math.sin(t)*u3*.3,Math.cos(t)*u3*.3,0],[Math.sin(t)*u3*.66,Math.cos(t)*u3*.66,0],.012,$.brass,4)}for(let e=0;e<24;e++){let t=e/24*K;a.rivet(`copper`,Math.sin(t)*2.98,Math.cos(t)*2.98,.24,.05,$.copper)}});for(let e of[-1,1])for(let t of[-1,1])a.add(`verdigris`,p2([[0,0],[1.1,0],[.55,.3],[.3,.55],[0,1.1]],.08),Z(e*3.15,g+t*3.2,3.78,0,0,e>0?t>0?Math.PI:Math.PI/2:t>0?-Math.PI/2:0),$.verdigris)});o.lampAt(0,l3.dial,0,.5,9),a.box(`stone`,7.7,.3,7.7,0,l3.belfry,0,$.stone,{b:.06});let _=2.75,v=l3.roof-l3.belfry;for(let e of s3)a.within(Z(0,l3.belfry+.1,0,0,e),()=>{let e=h2(1.5,3.2,10,.3);f3(a,`stone`,_*2,v,.45,[p3(e,-1.12,.3),p3(e,1.12,.3)],Z(0,0,2.53),$.stone);for(let t of[-1.12,1.12])a.add(`stone`,p2(h2(1.8,3.36,10,.3),.12,[e.slice().reverse()]),Z(t,.3,2.8),$.trim);o.railing([[-1.8,.35,_],[-.4,.35,_]],{h:.5,gap:.16}),o.railing([[.4,.35,_],[1.8,.35,_]],{h:.5,gap:.16}),a.box(`stone`,6.3,.24,.6,0,v-.12,_,$.trim,{b:.05})});for(let e of[-1,1])for(let t of[-1,1])a.within(Z(e*3.25,l3.belfry+.1,t*3.25),()=>{a.add(`stone`,Y([[.5,0],[.5,.2],[.36,.35],[.33,1.7],[.46,1.85],[.46,2],[0,2]],8),Z(),$.stone),o.turret(.4,2,2.4,{sides:8}),a.beam(`stone`,[-e*.2,1.2,-t*.2],[-e*.95,2.6,-t*.95],.2,.26,$.stone)});a.add(`lamp`,l2(.13,10,7),Z(0,l3.roof-.5,0),`#ffb45a`,[.1,0]);let y=[[0,0],[3.5,0],[3.55,.12],[3.3,.3],[2.65,1.2],[2.15,2.5],[1.8,4],[1.35,6],[.82,8.2],[.3,10],[.2,10.3]],b=Math.SQRT2;a.add(`verdigris`,Y(y.map(([e,t])=>[e*b,t]),4,{start:Math.PI/4,crease:.5}),Z(0,l3.roof,0),$.verdigris);for(let e of s3)a.within(Z(0,l3.roof,0,0,e),()=>{for(let e=-3;e<=3;e++)a.add(`verdigris`,d2(y.slice(2,10).map(([t,n])=>[e/3*t,n,t+.02]),.028,4),Z(),`#74b5a5`);a.add(`brass`,d2(y.slice(2,11).map(([e,t])=>[e+.02,t,e+.02]),.075,6),Z(),$.brass);for(let[e,t,n]of[[1.35,2.42,1],[4.3,1.62,.66]])a.within(Z(0,e,t,0,0,0,n),()=>{a.box(`verdigris`,.95,1.1,1.2,0,.5,-.35,$.verdigris),o.window(Z(0,.1,.26),.52,.85,{arched:!0,frame:$.brass,key:`brass`,sill:!1,data:[.08,0]});let e=new s2;e.tri([-.62,1.02,.36],[.62,1.02,.36],[0,1.85,.36],[0,0,1]);for(let t of[-1,1])e.quad([t*.62,1.02,.36],[0,1.85,.36],[0,1.85,-1.1],[t*.62,1.02,-1.1],[t,1,0]);a.add(`verdigris`,e.build(),Z(),`#6fae9f`),a.ball(`brass`,.07,0,1.92,.36,$.brass,7)})});a.add(`brass`,Y([[.3,0],[.42,.1],[.3,.25],[.12,.4],[.08,1]],14),Z(0,l3.roof+10.1,0),$.brass);let x=4.2;for(let e of[-.62,.62])for(let t of[-.62,.62])a.box(`iron`,.09,u+.9,.09,x+e,l3.terrace+(u+.9)/2,t,$.iron);for(let e=0;e<8;e++){let t=l3.terrace+.2+e*1.15,n=t+1.15;for(let e of[-.62,.62])a.rod(`iron`,[3.58,t,e],[4.82,n,e],.022,$.iron,4),a.rod(`iron`,[4.82,t,e],[3.58,n,e],.022,$.iron,4);a.rod(`brass`,[4.82,t,-.62],[4.82,t,.62],.03,$.brass,5)}a.within(Z(x,l3.gallery+1.2,0),()=>o.turret(.85,0,1.3,{sides:8,ogee:1})),i.add(a.build(c,{name:`tower`}));let S=(t,n)=>{let r=new Q;return t(r,new n4(e,r,o.rng)),r.build(c,{name:n})},C=[];for(let e of s3){let t=new H;t.rotation.y=e;let n=new H;n.position.set(0,l3.dial,3.8);let r=(e,t,n,r,i)=>S(a=>{a.add(n,p2([[-t*.5,-e*.2],[t*.5,-e*.2],[t*.28,e*.12],[t*.5,e*.5],[t*.95,e*.66],[t*.22,e*.78],[0,e],[-t*.22,e*.78],[-t*.95,e*.66],[-t*.5,e*.5],[-t*.28,e*.12]],.04,[m2(t*.34,10,0,e*.64).reverse()]),Z(0,0,i),r),a.add(n,X(t*.9,t*.9,.06,18),Z(0,0,i,Math.PI/2),r),a.add(n,X(t*.75,t*.75,.05,14),Z(0,-e*.2,i,Math.PI/2),r)},`hand`),a=r(u3*.6,.24,`iron`,`#2a2d36`,.06),o=r(u3*.9,.17,`iron`,`#2a2d36`,.13);n.add(a,o,S(e=>e.add(`brass`,X(.12,.08,.1,14),Z(0,0,.2,Math.PI/2),$.brass),`boss`)),t.add(n),i.add(t),C.push({hour:a,minute:o})}let w=[],T=d3,E=(T.minute+T.inter)*T.m/2;for(let e of[0,Math.PI]){let t=new H;t.rotation.y=e;let n=18.1,r=(e,t,n,r,i,a)=>S(o=>r3(o,i,{N:e,m:T.m,width:t,bore:.08,spokes:n,color:r,m4:Z(0,0,a)}),`motion`),a=r(T.minute,.16,0,$.brass,`brass`,2.35),o=r(T.hour,.12,6,$.bronze,`bronze`,2.05),s=new H;s.add(r(T.inter,.12,6,$.copper,`copper`,2.35),r(T.interPinion,.18,0,$.brass,`brass`,2.05));for(let e of[a,o])e.position.set(-E/2,n,0);s.position.set(E/2,n,0);let c=S(e=>{for(let t of[-E/2,E/2])e.add(`iron`,X(.05,.05,1.5,10),Z(t,n,1.8,Math.PI/2),$.iron),e.box(`iron`,.14,2.6,.12,t,16.700000000000003,1.45,$.iron);e.box(`iron`,4.4,.16,.2,0,n,1.45,$.iron)},`arbors`);t.add(a,o,s,c),i.add(t),w.push({minute:a,hour:o,inter:s,dir:1})}let D=new H;D.position.set(0,20.2,0),D.add(S(e=>{e.rod(`wood`,[0,0,0],[0,-3.4,0],.045,`#6b4a30`,7),e.add(`brass`,Y([[0,-.1],[.36,-.06],[.46,0],[.36,.06],[0,.1]],28),Z(0,-3.4,0,Math.PI/2),$.brass),e.add(`brass`,p2([[-.5,-.36],[-.42,-.42],[0,.08],[.42,-.42],[.5,-.36],[.06,.2],[-.06,.2]],.08),Z(0,0,.18),$.brass)},`pendulum`));let O=S(e=>{let t=[];for(let e=0;e<30;e++){let n=e/30*K;t.push([Math.cos(n)*.42,Math.sin(n)*.42],[Math.cos(n+.16)*.55,Math.sin(n+.16)*.55])}e.add(`brass`,p2(t,.05,[0,1,2,3].map(e=>m2(.12,10,Math.cos(e*K/4)*.24,Math.sin(e*K/4)*.24).reverse())),Z(),$.brass)},`escape`);O.position.set(0,19.25,.18),i.add(D,O);let k=S(e=>{e.add(`iron`,X(.32,.32,25,16),Z(0,3.2,0),$.iron);for(let t of[1.4,3.4,8,12]){e.add(`brass`,X(.46,.46,.3,16,.04),Z(0,t,0),$.brass);for(let n=0;n<6;n++){let r=n/6*K;e.rivet(`iron`,Math.cos(r)*.47,t,Math.sin(r)*.47,.05,$.iron)}}},`mainshaft`);i.add(k);let A=new H;A.position.set(0,l3.roof-.55,0),A.add(S(e=>{e.add(`bronze`,Y([[0,-.25],[.35,-.28],[.48,-.5],[.56,-1.2],[.72,-1.65],[.98,-1.95],[.94,-2],[.66,-1.7],[.48,-1.2],[0,-.45]],28,{crease:.9}),Z(),$.bronze),e.add(`iron`,u2(.16,.05,14,6),Z(0,-.16,0,Math.PI/2),$.iron),e.add(`wood`,c2(4.4,.26,.3,.03),Z(0,.02,0),$.timber),e.rod(`iron`,[0,-.5,0],[0,-1.85,0],.04,$.iron,6),e.ball(`iron`,.16,0,-1.9,0,$.iron,10)},`bell`)),i.add(A);let ee=new H;ee.position.set(0,l3.roof+12,0);let j=[];for(let[e,t,n]of[[1.15,0,0],[1.05,.41,0],[.94,Math.PI/2,.3]]){let r=new H;r.rotation.set(t,0,n);let i=S(t=>{t.add(`brass`,Y([[e-.02,-.07],[e+.03,-.07],[e+.03,.07],[e-.02,.07],[e-.02,-.07]],56),Z(),$.brass),t.ball(`copper`,.09,e,0,0,$.copper,9)},`armillary`);r.add(i),ee.add(r),j.push(i)}ee.add(S(e=>{e.add(`glow`,l2(.2,14,9),Z(),`#ffb35c`),e.rod(`brass`,[0,-1.7,0],[0,1.5,0],.035,$.brass,7)},`sun`));let M=S(e=>e.add(`brass`,p2([[.75,0],[.45,.12],[.1,.1],[-.1,.55],[-.28,.6],[-.12,.08],[-.4,.05],[-.85,.2],[-.62,0],[-.85,-.16],[-.35,-.06],[.2,-.1],[.5,-.06]],.05),Z(0,1.75,0),$.brass),`vane`);ee.add(M),i.add(ee);let N=S(e=>{e.box(`brass`,1.02,.08,1.02,0,.04,0,$.brass),e.box(`brass`,1.02,.08,1.02,0,1.45,0,$.brass),e.add(`verdigris`,Y([[.7,0],[.5,.18],[.1,.3],[0,.3]],4,{start:Math.PI/4}),Z(0,1.48,0),$.verdigris);for(let t of[-.48,.48])for(let n of[-.48,.48])e.box(`brass`,.05,1.4,.05,t,.75,n,$.brass);for(let[t,n,r,i]of[[.48,0,.015,.92],[0,.48,.92,.015],[0,-.48,.92,.015]])e.add(`glass`,c2(r,1.3,i),Z(t,.75,n),`#cfe6e0`);e.add(`lamp`,l2(.07,8,6),Z(0,1.3,0),`#ffc070`,[.02,0]),e.rod(`iron`,[0,1.7,0],[0,2.2,0],.025,$.iron,5)},`tower-lift`);N.position.set(x,l3.terrace+.2,0),i.add(N);let te=new hv(0,.42,.06),P=new hv(0,.5,.25),ne=0,F=0,re=null,ie=0,ae=K*Math.sqrt(3.4/9.81);e.onUpdate((t,n)=>{let r=n.hour,i=-(r%1)*K,a=-(r%12/12)*K;for(let e of C)e.minute.rotation.z=i,e.hour.rotation.z=a;let o=-r*K;for(let e of w){let t=Math.PI+Math.PI/T.inter-o*T.minute/T.inter;e.minute.rotation.z=o,e.inter.rotation.z=t,e.hour.rotation.z=Math.PI/T.hour-(t-Math.PI)*T.interPinion/T.hour}let s=n.time%ae/ae;D.rotation.z=.13*Math.cos(s*K);let c=Math.floor(n.time/(ae/2)),l=n.time/(ae/2)%1;O.rotation.z=-((c+Math.min(1,l*9))*K)/60,k.rotation.y=n.engine.angle(`main`),j[0].rotation.y=n.time*.11,j[1].rotation.y=-n.time*.17,j[2].rotation.y=r/24*K,P.target+=Math.atan2(Math.sin(-n.windAngle-P.target),Math.cos(-n.windAngle-P.target)),M.rotation.y=P.step(t);let u=Math.floor(r);re!==null&&u!==re&&n.cycling&&(ne=u%12||12,F=0,n.daySpeed>.12&&(ne=Math.min(ne,3))),re=u,ne>0&&(F-=t)<=0&&(ne--,F=1.5,te.v+=.9,e.emit(`bell`)),te.target=0,A.rotation.x=te.step(t),ie=(ie+t/26)%1;let d=e=>e*e*(3-2*e),f=ie<.14?0:ie<.5?d((ie-.14)/.36):ie<.64?1:1-d((ie-.64)/.36);N.position.y=q(l3.terrace+.2,l3.gallery+.15,f)}),e.towerGroup=i,e.select({id:`tower`,title:`The Meridian Tower`,kicker:`Clock, bell and pilot light`,objects:[i],text:`Raised in the first year aloft, so that a city with no horizon could agree on noon. The shaft in the hall comes straight up from the engine; the hands take one turn for every twelve through the 15:45 and 12:48 wheels in the open chamber below the dials.`,facts:e=>[[`Local time`,e.clock],[`Pendulum beat`,`${(ae/2).toFixed(2)} s`],[`Motion work`,`12 : 1`],[`Height`,`${(l3.roof+13.8).toFixed(0)} m`]],proxy:[{c:[0,o3+12,0],s:[9.4,24,9.4]},{c:[0,o3+33,0],s:[7,20,7]}],view:{target:[0,o3+22,0],yaw:.45,pitch:.08,dist:46}})}var g3=Math.PI/2,_3={Y:new vn().setFromAxisAngle(new B(1,0,0),-g3),X:new vn().setFromAxisAngle(new B(0,1,0),g3)},v3={frame:{title:`Suspension frame`,to:[0,0,0],text:`A lattice ring hung from the rock on eight coil springs. It carries the whole machine and keeps its tremor out of the streets above.`},wheel:{title:`Great wheel`,to:[0,1.3,0],text:`Seventy-two involute teeth driving three eighteen-tooth pinions, so each lift shaft turns four times for every turn of the wheel and in the opposite sense.`},boilers:{title:`Pressure chambers`,to:[0,-3,0],radial:6.5,text:`Four riveted chambers heated by cloudstone, a mineral that gives off warmth as it dries. Pressure follows the throttle with a lag, as it would in a real boiler.`},steam:{title:`Steam mains`,to:[0,-.8,0],text:`Copper mains carry pressure from the chambers to the cylinder heads. The bright pulses show the direction and rate of flow.`},cylinders:{title:`Twin cylinder banks`,to:[0,-4.2,0],text:`Two banks of three, with the casting cut away on both sides. Each head brightens on its power stroke, 120 degrees after its neighbour.`},pistons:{title:`Pistons and connecting rods`,to:[0,-8.6,0],text:`True crank-slider motion: the rods are rigid, so each piston lingers a little longer at the bottom of its stroke than at the top.`},cranks:{title:`Crankshafts and flywheels`,to:[0,-13.4,0],text:`The two shafts turn opposite ways, which cancels most of their vibration. The flywheels store enough energy to smooth a change of throttle over several seconds.`},lift:{title:`Lift shafts and turbines`,to:[0,-9.5,0],radial:4,text:`Three ducted shafts. Turbine stages draw air down the cavity and the rotors below push it away. Lift rises with the square of their speed.`},bevel:{title:`Bevel transfer`,to:[0,-17.5,0],text:`One forty-eight-tooth crown meets a sixteen-tooth pinion from each bank, turning horizontal rotation into vertical at three to one.`},bed:{title:`Engine bed`,to:[0,-22,0],text:`Twin box girders with bearing pedestals. Everything that turns is lined up from this one casting.`},rotor:{title:`Main lift rotor`,to:[0,-13.5,0],text:`The slowest and largest rotor, fixed to the same shaft as the great wheel.`},east:{title:`Dynamo train`,to:[8.5,-2,0],text:`A compound train off the east crank spins the dynamo that lights the city, and a belt drives the flyball governor beside it.`},west:{title:`Pump train`,to:[-8.5,-2,0],text:`The west crank works a walking beam that lifts lake water to the cistern, and a belted fan that keeps the cavity clear of steam.`}},y3=[`rotor`,`bed`,`bevel`,`lift`,`cranks`,`pistons`,`cylinders`,`east`,`west`,`boilers`,`steam`,`wheel`,`frame`];function b3(e){let{root:t,mats:n,U:r,sim:i}=e,a=new H;a.name=`engine`,t.add(a);let o=e.rng.fork(`engine`),s={value:0},c={value:0},l={value:0},u={value:1},d=(e,t)=>Ev(r,`copper`,{metalness:1},{uniforms:{uPulse:s,uPower:u},fragmentHead:`uniform float uPulse, uPower; /*${t}*/`,fragment:`float q_ = fract(vMUv.y * .135 - uPulse * .16); float w_ = smoothstep(.0, .12, q_) * smoothstep(.42, .16, q_); float slot_ = smoothstep(.82, .95, sin(vMUv.x * 26.)); emit += ${e} * (w_ * slot_ * 3.4 + slot_ * .12) * uPower;`,defines:{NO_WEATHER:1,NO_LAMPS:1}}),f=(e,t)=>Ev(r,`fabric`,{side:2,roughness:.8},{uniforms:{uBelt:e},fragmentHead:`uniform float uBelt; /*${t}*/`,fragment:`float q_ = fract((vMUv.y - uBelt) / .42); col *= .7 + .35 * smoothstep(.06, .1, q_) * smoothstep(1., .96, q_); float s_ = fract((vMUv.y - uBelt) / 5.1); col = mix(col, vec3(.55, .42, .22), step(s_, .03));`,defines:{NO_WEATHER:1,NO_LAMPS:1}}),p={...n,steamline:d(`vec3(1., .45, .12)`,`steam`),aether:d(`vec3(.18, .85, .80)`,`aether!`),beltE:f(c,`e`),beltW:f(l,`ww`)},m={};for(let[t,n]of Object.entries(v3)){let r=new H;r.name=t,a.add(r),m[t]={id:t,...n,group:r,batch:new Q,parts:[]},m[t].kit=new n4(e,m[t].batch,o.fork(t))}let h=[],g=(e,t,n,r,a,o,s=m[e].group)=>{let c=new H,l=new H,u=new Q;c.quaternion.copy(_3[n]),c.position.copy(new B(r,a,0).applyQuaternion(_3[n])),o(u),l.add(u.build(p,{name:`${e}-${t}`})),c.add(l),s.add(c);let d={spin:l,angle:typeof t==`function`?t:()=>i.angle(t)};return h.push(d),c},_=e=>Z(0,0,e,g3),v=(e,t,n=.6,r=.35)=>{e.add(`brass`,X(n,n,r,18,.05),_(t),$.brass);for(let i=0;i<6;i++){let a=i/6*K;e.add(`iron`,X(.05,.05,r+.1,6),Z(Math.cos(a)*n*.78,Math.sin(a)*n*.78,t,g3),$.iron)}};{let{batch:e,kit:t}=m.frame,n=(e,t,n=23)=>[Math.cos(e/24*K)*n,t,Math.sin(e/24*K)*n];for(let t=0;t<24;t++){for(let r of[-12.6,-13.9])e.beam(`paint`,n(t,r),n(t+1,r),.3,.3,`#33524f`);e.beam(`paint`,n(t,-12.6),n(t,-13.9),.2,.2,`#33524f`),e.rod(`iron`,n(t,-12.6),n(t+1,-13.9),.06,$.iron,5),e.rod(`iron`,n(t+1,-12.6),n(t,-13.9),.06,$.iron,5);for(let r of[-12.6,-13.9])for(let i of[-.06,.06]){let a=n(t+i*3,r,22.83);e.rivet(`brass`,...a,.07,$.brass)}}for(let t=0;t<6;t++){let n=t/6*K+Math.PI/6,r=Math.cos(n),i=Math.sin(n);e.beam(`paint`,[r*1.2,-12.5,i*1.2],[r*23,-12.6,i*23],.34,.5,`#33524f`);for(let t=1;t<8;t++){let n=1.2+(t-1)*3,a=n+1.5;e.rod(`iron`,[r*n,-12.2,i*n],[r*a,-11.4,i*a],.05,$.iron,5),e.rod(`iron`,[r*a,-11.4,i*a],[r*(n+3),-12.2,i*(n+3)],.05,$.iron,5)}e.beam(`iron`,[r*2,-11.4,i*2],[r*21.5,-11.4,i*21.5],.14,.14,$.iron)}e.add(`iron`,Y([[.5,-13.2],[1.5,-13.2],[1.5,-12.1],[.9,-11.6],[.8,-10.9],[.5,-10.9],[.5,-13.2]],24),Z(),$.iron),e.add(`brass`,u2(1.45,.1,28,8),Z(0,-12.2,0),$.brass);for(let t of[`pinionA`,`pinionB`,`pinionC`]){let n=g4[t],r=n.u,i=-n.v,a=Math.atan2(i,r);e.add(`iron`,Y([[.42,-13.4],[.95,-13.4],[.95,-12.6],[.6,-12.2],[.42,-12.2],[.42,-13.4]],18),Z(r,0,i),$.iron);for(let t of[-.2,.2])e.beam(`paint`,[r,-12.7,i],[Math.cos(a+t)*23,-12.7,Math.sin(a+t)*23],.26,.36,`#33524f`);for(let t of[-.45,.45])e.beam(`paint`,[r,-12.7,i],[Math.cos(a+t)*10,-12.55,Math.sin(a+t)*10],.2,.26,`#33524f`)}for(let t of[-1,1])for(let n of[-1,1]){e.beam(`paint`,[t*22.4,-13.9,n*2.6],[t*22.4,-29.6,n*2.6],.42,.42,`#33524f`),e.rod(`iron`,[t*22.4,-15,n*2.6],[t*22.4,-29,-n*2.6],.08,$.iron,6),e.beam(`paint`,[t*22.4,-14,n*2.6],[t*19.5,-13.9,n*12],.24,.3,`#33524f`);for(let r=-15;r>-29;r-=2)e.rivet(`brass`,t*22.62,r,n*2.6,.08,$.brass)}}let y=[],b=_2(.55,.11,1,7,7);for(let e=0;e<8;e++){let n=(e+.5)/8*K,r=new H,i=new Q;i.add(`brass`,b,Z(),`#c89a52`);let a=i.build(p,{name:`spring`});r.add(a),r.position.set(Math.cos(n)*23,-9.3,Math.sin(n)*23),t.add(r);let o=new Q;o.cyl(`iron`,.8,.8,.25,0,0,0,$.iron,16,.04),o.cyl(`iron`,.2,.2,2.2,0,-1,0,$.iron,10),o.cyl(`iron`,.95,.8,1,0,.55,0,$.iron,12),r.add(o.build(p,{name:`spring-seat`})),y.push(a)}g(`wheel`,`main`,`Y`,0,0,e=>{let t=g4.wheel;r3(e,`bronze`,{...t,bore:.6,spokes:8,color:`#b98a4e`,rimKey:`brass`,m4:Z(0,0,t.level)}),e.add(`iron`,X(.58,.58,9.5,22),_(-15.6),`#62676f`),v(e,-13.6,1),v(e,-16.8,.95),v(e,-20.1,1,.5);for(let n=0;n<24;n++){let r=n/24*K;e.add(`copper`,X(.13,.13,1.1,8),Z(Math.cos(r)*11.3,Math.sin(r)*11.3,t.level,g3),$.copper)}});let x=a3({r0:.5,r1:5.1,chord0:1,chord1:1.5,pitch0:.95,pitch1:.42,thick:.1,sweep:.5,n:12}),S=a3({r0:.6,r1:2.25,chord0:.4,chord1:.5,pitch0:.95,pitch1:.65,thick:.035,sweep:.08,n:4}),C=[];for(let e of[`pinionA`,`pinionB`,`pinionC`]){let t=g4[e],n=new H,r=t.u,i=-t.v;m.lift.group.add(n),C.push({holder:n,dir:new B(r,0,i).normalize()}),g(`lift`,t.shaft,`Y`,t.u,t.v,e=>{r3(e,`brass`,{...t,bore:.36,spokes:5,color:$.brass,m4:Z(0,0,t.level)}),e.add(`iron`,X(.34,.34,23.6,16),_(-23.8),`#62676f`),v(e,-17.6,.62),v(e,-26,.62),v(e,-33.6,.7,.5);for(let t=0;t<3;t++){let n=-20.3-t*1.5;e.add(`copper`,X(.72,.72,.5,18,.05),_(n),$.copper);for(let r=0;r<18;r++)e.add(`brass`,S,Z(0,0,n,g3).multiply(Z(0,0,0,0,r/18*K+t*.2)),`#cfa460`)}for(let t=0;t<3;t++)e.add(`brass`,x,Z(0,0,-35,g3).multiply(Z(0,0,0,0,t/3*K)),`#c79a55`);e.add(`copper`,Y([[0,-1.3],[.35,-1.1],[.7,-.5],[.82,.1],[.8,.5],[.5,.9],[0,.9]],20,{crease:.9}),Z(0,0,-35,g3),$.copper)},n);let a=new Q,o=-24.6,s=-19.2;a.within(Z(r,0,i),()=>{for(let e of[o,-21.9,s])a.add(`iron`,u2(2.5,.1,40,8),Z(0,e,0),$.iron);for(let e=0;e<10;e++){let t=e/10*K;a.rod(`brass`,[Math.cos(t)*2.5,o,Math.sin(t)*2.5],[Math.cos(t)*2.5,s,Math.sin(t)*2.5],.07,$.brass,6)}for(let e of[s,o]){a.add(`iron`,Y([[.4,-.16],[.66,-.16],[.66,.16],[.4,.16],[.4,-.16]],16),Z(0,e,0),$.iron);for(let t=0;t<5;t++){let n=t/5*K;a.beam(`iron`,[Math.cos(n)*.6,e,Math.sin(n)*.6],[Math.cos(n)*2.5,e,Math.sin(n)*2.5],.1,.16,$.iron)}}a.add(`copper`,Y([[5.42,-.75],[5.6,-.8],[5.75,0],[5.6,.8],[5.42,.75],[5.35,0],[5.42,-.75]],56,{crease:.9}),Z(0,-35,0),$.copper);for(let e of[-35.7,-34.3])a.add(`brass`,u2(5.62,.07,56,6),Z(0,e,0),$.brass);a.add(`iron`,Y([[.4,-.3],[.8,-.3],[.8,.3],[.4,.3],[.4,-.3]],18),Z(0,-32.6,0),$.iron);for(let e=0;e<3;e++){let t=e/3*K+.5;a.rod(`iron`,[Math.cos(t)*.7,-32.6,Math.sin(t)*.7],[Math.cos(t)*5.5,-34.4,Math.sin(t)*5.5],.1,$.iron,7),a.rod(`iron`,[Math.cos(t)*2.5,o,Math.sin(t)*2.5],[Math.cos(t)*.7,-32.4,Math.sin(t)*.7],.07,$.iron,6)}}),n.add(a.build(p,{name:`lift-cage`}))}let w=p2([...m2(.46,10,v4.throw,0,-1.9,1.9),...m2(1.5,14,-.1,0,2.15,4.13)],.2,[],.02);for(let e of[1,-1])g(`cranks`,e>0?`crankE`:`crankW`,`X`,0,v4.y,t=>{let n=(e,n)=>t.add(`iron`,X(.36,.36,Math.abs(n-e),18),_((e+n)/2),`#757b84`),r=v4.xs.map(t=>t*e),i=5.6*e;r.forEach((r,a)=>{n(i,r-.42*e),i=r+.42*e;for(let e of[-.34,.34])t.add(`iron`,w,Z(0,0,r+e,0,0,v4.phases[a]),`#6b7078`);t.add(`brass`,X(.27,.27,.5,16),Z(Math.cos(v4.phases[a])*v4.throw,Math.sin(v4.phases[a])*v4.throw,r,g3),$.brass)}),n(i,17.8*e),v(t,13*e,.6,.3);let a=Z(0,0,14.5*e),o=g3;t.add(`paint`,Y([[3.55,-.36],[4.2,-.36],[4.28,-.28],[4.28,.28],[4.2,.36],[3.55,.36],[3.55,-.36]],72),a.clone().multiply(Z(0,0,0,o)),`#8c3427`);for(let e of[-.37,.37])t.add(`brass`,u2(3.9,.05,72,6),a.clone().multiply(Z(0,0,e,o)),$.brass);t.add(`iron`,X(.8,.8,.9,22,.06),a.clone().multiply(Z(0,0,0,o)),$.iron);for(let e=0;e<6;e++){let n=e/6*K,r=(e,t)=>[Math.cos(n+t)*e,Math.sin(n+t)*e,0];t.add(`paint`,d2([r(.6,0),r(1.6,.16),r(2.6,.16),r(3.65,0)],.17,8),a,`#8c3427`)}for(let n=0;n<36;n++){let r=n/36*K;t.rivet(`brass`,Math.cos(r)*4.02,Math.sin(r)*4.02,14.5*e+.37,.06,$.brass)}t.add(`iron`,Y([[.36,-.4],[1.2,-.4],[1.38,-.4],[1.38,-.34],[1.3,-.3],[1.3,.3],[1.38,.34],[1.38,.4],[.36,.4]],32),Z(0,0,15.9*e,o),$.iron);let s=g4[e>0?`crankGearE`:`crankGearW`];r3(t,`brass`,{...s,bore:.37,spokes:5,color:$.brass,m4:Z(0,0,s.level)});let c=i3({N:_4.pinionN,m:_4.m,mateN:_4.wheelN,face:1.25,dir:-e,bore:.35});t.add(`brass`,c.geo,Z(0,0,_4.wheelR*e),$.brass),t.add(`iron`,X(.75,.75,.5,18,.05),_((_4.wheelR+.72)*e),$.iron)});g(`bevel`,`main`,`Y`,0,0,e=>{let t=i3({N:_4.wheelN,m:_4.m,mateN:_4.pinionN,face:1.25,dir:1,bore:.6}),n=_4.apexY-_4.pinionR;e.add(`bronze`,t.geo,Z(0,0,n),`#b98a4e`),e.add(`iron`,X(.58,.58,12.6,22),_(-26.6),`#62676f`),e.add(`iron`,Y([[.58,-.4],[2.4,-.55],[1.2,-1.1],[.95,-1.5],[.58,-1.5]],24),Z(0,0,n,g3),$.iron),v(e,-20.65,1,.4),v(e,-32.4,1,.5),v(e,-24.2,.85);for(let t=0;t<12;t++){let r=t/12*K;e.add(`brass`,X(.09,.09,.2,6),Z(Math.cos(r)*1.9,Math.sin(r)*1.9,n-.75,g3),$.brass)}});let T=(()=>{let e=new Q;return e.add(`copper`,Y([[0,-.25],[.5,-.25],[.57,-.2],[.57,.12],[.6,.12],[.6,.2],[.57,.2],[.57,.3],[.6,.3],[.6,.38],[.57,.38],[.57,.5],[.6,.5],[.6,.58],[.57,.58],[.55,.72],[.3,.78],[0,.78]],26),Z(),`#d6905f`),e.add(`iron`,X(.13,.13,1.1,12),Z(0,0,0,0,0,g3),$.iron),e.build(p,{name:`piston`})})(),E=(()=>{let e=new Q,t=v4.rod,n=[[-.16,.36],[.16,.36],[.11,t-.2],[-.11,t-.2]];e.add(`iron`,p2(n,.1),Z(0,0,0,0,g3),`#8a9099`);for(let n of[-1,1])e.add(`iron`,p2([[n*.2,.34],[n*.12,.34],[n*.075,t-.18],[n*.15,t-.18]],.24),Z(0,0,0,0,g3),`#8a9099`);e.add(`brass`,Y([[.28,-.17],[.46,-.17],[.46,.17],[.28,.17],[.28,-.17]],22),Z(0,0,0,0,0,g3),$.brass),e.add(`brass`,Y([[.13,-.15],[.25,-.15],[.25,.15],[.13,.15],[.13,-.15]],18),Z(0,t,0,0,0,g3),$.brass);for(let t of[-.4,.4])e.add(`iron`,X(.055,.055,.5,6),Z(0,0,t),$.iron);return e.build(p,{name:`conrod`})})(),D=[];for(let e of[1,-1])v4.xs.forEach((t,n)=>{let r=T.clone(),i=E.clone();m.pistons.group.add(r,i);let a=new gs(new dd(.3,14,10),new is({color:0}));a.position.set(t*e,-19.75,0),m.cylinders.group.add(a),D.push({x:t*e,shaft:e>0?`crankE`:`crankW`,phase:v4.phases[n],piston:r,rod:i,head:a,way:e});let{batch:o}=m.cylinders;o.within(Z(t*e,0,0),()=>{for(let e of[0,Math.PI]){let t={start:e-.95,length:1.9};o.add(`paint`,Y([[.63,-23.4],[.86,-23.4],[.86,-19.95],[.63,-19.95],[.63,-23.4]],18,t),Z(),`#33524f`);for(let e=0;e<6;e++)o.add(`paint`,Y([[.85,-22.9+e*.5],[1,-22.87+e*.5],[1,-22.79+e*.5],[.85,-22.76+e*.5]],18,t),Z(),`#33524f`);for(let t of[-.95,.95]){let n=e+t;o.box(`brass`,.26,3.45,.05,Math.cos(n)*.75,-21.68,Math.sin(n)*.75,$.brass,{ry:-n})}}o.add(`brass`,Y([[.63,-23.55],[1.12,-23.55],[1.12,-23.38],[.63,-23.38]],28),Z(),$.brass),o.add(`brass`,Y([[.63,-19.97],[1.12,-19.97],[1.12,-19.78],[.63,-19.78]],28),Z(),$.brass),o.add(`copper`,Y([[.3,-19.8],[.98,-19.8],[.94,-19.4],[.6,-19.1],[.28,-19],[.28,-18.6],[0,-18.6]],24,{crease:.8}),Z(),$.copper);for(let e=0;e<10;e++){let t=e/10*K;o.add(`iron`,X(.055,.055,.34,6),Z(Math.cos(t)*1.04,-19.82,Math.sin(t)*1.04),$.iron),o.add(`iron`,X(.055,.055,.3,6),Z(Math.cos(t)*1.04,-23.46,Math.sin(t)*1.04),$.iron)}})});for(let e of[1,-1]){let{batch:t}=m.cylinders;for(let n of[-1.25,1.25]){t.beam(`paint`,[6.6*e,-23.75,n],[13.4*e,-23.75,n],.3,.36,`#33524f`);for(let r of[7,9,11,13])t.beam(`paint`,[r*e,-23.75,n],[r*e,-29.4,Math.sign(n)*2.6],.2,.26,`#33524f`)}for(let n of[7,9,11,13])t.beam(`paint`,[n*e,-23.75,-1.25],[n*e,-23.75,1.25],.2,.3,`#33524f`);t.add(`copper`,f2([[6.6*e,-18.3,0],[8*e,-18.3,0],[10*e,-18.3,0],[12.9*e,-18.3,0]],.32,12),Z(),$.copper);for(let n of[6.7,9,11,12.9])t.add(`brass`,u2(.35,.07,18,6),Z(n*e,-18.3,0,0,0,g3),$.brass)}{let{batch:e}=m.bed;for(let t of[-2.6,2.6]){for(let n of[-.32,.32])e.beam(`paint`,[-22.6,-30+n,t],[22.6,-30+n,t],.62,.1,`#2e4a48`);e.beam(`paint`,[-22.6,-30,t],[22.6,-30,t],.12,.62,`#2e4a48`);for(let n=-22;n<=22;n+=1)e.rivet(`brass`,n,-29.64,t+.2,.055,$.brass),e.rivet(`brass`,n,-29.64,t-.2,.055,$.brass),n%2==0&&e.box(`paint`,.08,.56,.56,n,-30,t,`#2e4a48`)}for(let t=-21;t<=21;t+=3.5)e.beam(`paint`,[t,-30.1,-2.6],[t,-30.1,2.6],.2,.3,`#2e4a48`);for(let t of[1,-1])for(let n of[6.75,9,11,13.35,16.5]){let r=n*t;e.add(`iron`,p2([[-2.5,-29.65],[2.5,-29.65],[2.2,-29.3],[.75,-26.3],[.62,-25.95],[.36,-25.95],[0,-26.4],[-.36,-25.95],[-.62,-25.95],[-.75,-26.3],[-2.2,-29.3]],.26,[[[-1.25,-29.2],[0,-27.2],[1.25,-29.2]].reverse()]),Z(r,0,0,0,g3),$.iron),e.add(`brass`,Y([[.37,-.2],[.58,-.2],[.58,.2],[.37,.2],[.37,-.2]],22),Z(r,-26,0,0,0,g3),$.brass),e.add(`brass`,X(.12,.09,.22,8),Z(r,-25.32,0),$.brass)}e.add(`iron`,Y([[.62,-31.8],[1.5,-31.8],[1.5,-30.6],[1,-30],[.62,-30],[.62,-31.8]],24),Z(),$.iron);for(let t of[-1.3,1.3])e.beam(`paint`,[t,-30.3,-2.6],[t,-30.3,2.6],.3,.4,`#2e4a48`);for(let t of[`pinionA`,`pinionB`,`pinionC`]){let n=g4[t],r=n.u,i=-n.v,a=Math.sign(i);e.add(`iron`,Y([[.38,-30.5],[.85,-30.5],[.85,-29.6],[.38,-29.6],[.38,-30.5]],18),Z(r,0,i),$.iron);for(let t of[-1,1])e.beam(`paint`,[r+t*.6,-30.05,i],[r+t*(Math.abs(r)<1?5:1.8),-30.05,a*2.6],.26,.36,`#2e4a48`)}}let O=a3({r0:1,r1:9.2,chord0:1.7,chord1:2.3,pitch0:.85,pitch1:.36,thick:.17,sweep:1.2,n:18});g(`rotor`,`main`,`Y`,0,0,e=>{e.add(`iron`,X(.58,.58,12.6,22),_(-39.2),`#62676f`),v(e,-33.1,1,.5);for(let t=0;t<5;t++)e.add(`bronze`,O,Z(0,0,-44.5,g3).multiply(Z(0,0,0,0,t/5*K)),`#b98a4e`);e.add(`copper`,Y([[0,-2.6],[.4,-2.4],[1.1,-1.3],[1.5,-.2],[1.5,.8],[1.1,1.4],[.6,1.7]],30,{crease:.9}),Z(0,0,-44.5,g3),$.copper),e.add(`brass`,u2(1.52,.1,36,8),Z(0,0,-44.2,g3),$.brass);for(let t=0;t<5;t++){let n=t/5*K;e.rod(`brass`,[Math.cos(n)*.6,Math.sin(n)*.6,-39.5],[Math.cos(n)*4.4,Math.sin(n)*4.4,-44.1],.07,$.brass,6)}});let k=[];for(let t of[1,-1])for(let n of[1,-1]){let r=t*10,i=n*17.3,a=new H,s=new Q;new n4(e,s,o),s.within(Z(r,-20.5,i),()=>{let e=[[0,-3.7]];for(let t=1;t<=8;t++){let n=t/8*g3;e.push([Math.sin(n)*2.2,-2.2-Math.cos(n)*1.5])}for(let t=0;t<=8;t++){let n=t/8*g3;e.push([Math.cos(n)*2.2,2.2+Math.sin(n)*1.5])}s.add(`copper`,Y(e,40,{crease:.7}),Z(),`#c27e54`);for(let e of[-2.2,-.75,.75,2.2]){s.add(`brass`,Y([[2.18,e-.13],[2.28,e-.13],[2.28,e+.13],[2.18,e+.13]],44),Z(),$.brass);for(let t=0;t<30;t++){let n=t/30*K;s.rivet(`iron`,Math.cos(n)*2.29,e,Math.sin(n)*2.29,.05,$.iron)}}let t=Math.atan2(r,i)+Math.PI;s.within(Z(0,0,0,0,t),()=>{s.add(`iron`,X(.72,.72,.3,22,.05),Z(0,-1.45,2.2,g3),$.iron),s.add(`glow`,X(.46,.46,.34,20),Z(0,-1.45,2.22,g3),`#ff7a2a`);for(let e=-2;e<=2;e++)s.box(`iron`,.06,.95,.06,e*.18,-1.45,2.42,$.iron);s.add(`brass`,X(.42,.42,.16,24,.03),Z(0,.1,2.28,g3),$.brass),s.add(`plain`,X(.35,.35,.18,24),Z(0,.1,2.285,g3),`#f3ead6`);for(let e=0;e<9;e++){let t=q(-2.2,2.2,e/8);s.box(`iron`,.02,.07,.02,Math.sin(t)*.27,.1+Math.cos(t)*.27,2.38,`#222`,{rz:-t})}});for(let e=0;e<4;e++){let t=e/4*K+.5;s.rod(`iron`,[Math.cos(t)*2.1,2.3,Math.sin(t)*2.1],[Math.cos(t)*1.6,6.7,Math.sin(t)*1.6],.09,$.iron,7)}s.cyl(`brass`,.2,.2,.6,.9,3.7,0,$.brass,12),s.cyl(`iron`,.32,.32,.1,.9,4.05,0,$.iron,12)}),a.add(s.build(p,{name:`boiler`}));let c=new Q;c.box(`paint`,.03,.27,.02,0,.11,0,`#b02a1c`);let l=c.build(p,{name:`needle`}),u=Math.atan2(r,i)+Math.PI;l.position.set(r+Math.sin(u)*2.4,-20.4,i+Math.cos(u)*2.4),l.rotation.order=`YXZ`,l.rotation.y=u,a.add(l),m.boilers.group.add(a),k.push({g:a,nd:l,dir:new B(r,0,i).normalize()}),e.smoke.push({x:r+.9,y:-16.2,z:i,n:10,vy:.9,life:3.6,s0:.12,s1:1.2,alpha:.26,color:[1,.96,.92],wind:.12});let{batch:d}=m.steam;d.add(`steamline`,f2([[r,-16.7,i],[r*.995,-16.3,i*.9],[t*11,-17,n*10],[t*10,-17.4,n*4],[t*10,-17.6,n*1.2],[t*10,-18.1,0]],.28,12,9),Z(),$.copper);for(let e of[[r,-16.5,i*.97],[t*11,-17,n*10],[t*10.05,-17.4,n*4.2]])d.add(`brass`,u2(.34,.08,18,7),Z(e[0],e[1],e[2],g3),$.brass);d.add(`iron`,u2(.42,.05,20,6),Z(t*10.9,-16.2,n*8.6),`#a33b2c`),d.rod(`iron`,[t*10.9,-17,n*8.6],[t*10.9,-16.2,n*8.6],.05,$.iron,6);for(let e=0;e<4;e++){let r=e/4*K;d.rod(`iron`,[t*10.9,-16.2,n*8.6],[t*10.9+Math.cos(r)*.42,-16.2,n*8.6+Math.sin(r)*.42],.03,`#a33b2c`,5)}}let A=(e,t,n)=>{let r=g4[t];g(e,r.shaft,`X`,r.u,r.v,n)};A(`east`,`layGearE`,e=>{r3(e,`bronze`,{...g4.layGearE,bore:.34,spokes:6,color:`#b98a4e`,m4:Z(0,0,17.2)}),r3(e,`brass`,{...g4.stepGearE,bore:.34,spokes:5,color:$.brass,m4:Z(0,0,18.6)}),e.add(`iron`,X(.32,.32,4.4,16),_(18.2),`#757b84`)}),A(`east`,`dynamoGear`,e=>{r3(e,`copper`,{...g4.dynamoGear,bore:.3,spokes:0,color:$.copper,m4:Z(0,0,18.6)}),e.add(`iron`,X(.28,.28,6.8,16),_(21),`#757b84`),e.add(`copper`,X(.98,.98,2.2,30,.05),_(22),`#c9784a`);for(let t=0;t<18;t++){let n=t/18*K;e.add(`brass`,c2(.12,.1,2.3),Z(+Math.cos(n),+Math.sin(n),22,0,0,n),$.brass)}e.add(`brass`,X(.5,.5,.5,24),_(24),$.brass)}),A(`west`,`layGearW`,e=>{r3(e,`bronze`,{...g4.layGearW,bore:.34,spokes:6,color:`#b98a4e`,m4:Z(0,0,-17.2)}),e.add(`iron`,X(.32,.32,5,16),_(-18.9),`#757b84`),e.add(`iron`,p2([...m2(.4,8,b4.r,0,-1.6,1.6),...m2(.62,10,0,0,1.75,4.53)],.24),Z(0,0,b4.level+.42),`#6b7078`),e.add(`brass`,X(.17,.17,.75,12),Z(b4.r,0,b4.level+.1,g3),$.brass)});let ee=(e,t,n,r,i,a=.28)=>{e.add(`iron`,Y([[.33,-.2],[.55,-.2],[.55,.2],[.33,.2],[.33,-.2]],18),Z(t,r,n,0,0,g3),$.iron);for(let o of i)e.beam(`paint`,[t,r,n],o,a,a,`#33524f`)};{let{batch:e,kit:t}=m.east,n=g4.layGearE,r=g4.dynamoGear,i=-n.u,a=-r.u;for(let t of[16.3,19.9])ee(e,t,i,n.v,[[t,-29.7,2.6],[t,-13.9,12.5]]);e.within(Z(22,r.v,a),()=>{for(let t of[.55,.55+Math.PI])e.add(`paint`,Y([[1.14,-1.15],[1.75,-1.15],[1.85,-1],[1.85,1],[1.75,1.15],[1.14,1.15],[1.14,-1.15]],20,{start:t,length:2.1}),Z(0,0,0,0,0,g3),`#8c3427`);for(let t=0;t<6;t++){let n=t/6*K+.3;e.add(`copper`,u2(.36,.13,16,7),Z(0,Math.cos(n)*1.5,Math.sin(n)*1.5,n,0,0,1,1,2.1),$.copper)}for(let t of[-1.3,1.3])e.add(`brass`,u2(1.75,.09,36,7),Z(t,0,0,0,0,g3),$.brass);e.add(`glow`,u2(1.06,.04,36,6),Z(1.2,0,0,0,0,g3),`#43e0d0`);for(let t of[-1,1])e.beam(`paint`,[0,1.6,t*1.2],[0,2.7,t*1.2],.6,.3,`#33524f`)});for(let t of[20.2,24.2])ee(e,t,a,r.v,[[t*.97,-13.7,a+1.6],[t*.97,-13.7,a-1.6]],.2);let o=[22,r.v+1.8,a];for(let t of[-.5,.5])e.add(`aether`,f2([[o[0]+t,o[1],o[2]],[22+t,-13,a+.4],[23+t,-11.5,a+2.5],[21+t,-10,a+5],[19+t,-8.4,a+6]],.16,10,8),Z(),$.copper);e.box(`wood`,1.8,1.2,.2,19.4,-20.8,11.6,`#6b4a30`);for(let t=0;t<3;t++)e.add(`brass`,X(.2,.2,.1,18),Z(18.9+t*.5,-20.6,11.45,g3),$.brass);for(let t of[-.7,.7])e.beam(`iron`,[19.4+t,-21.4,11.7],[19.4+t,-21.9,24],.1,.1,$.iron)}let j=(e,t,n)=>{let r=Math.sign(t.level),a=t.u2,o=t.v2-v4.y,s=Math.hypot(a,o),c=Math.atan2(o,a),l=Math.acos((t.r1-t.r2)/s),u=[];for(let e=0;e<=18;e++){let n=c+l+e/18*(K-2*l);u.push([Math.cos(n)*t.r1,v4.y+Math.sin(n)*t.r1])}for(let e=0;e<=18;e++){let n=c-l+e/18*2*l;u.push([a+Math.cos(n)*t.r2,t.v2+Math.sin(n)*t.r2])}let d=[],f=[],p=[],h=[],v=u.length,y=0;for(let e=0;e<=v;e++){let n=u[e%v],r=u[(e-1+v)%v],i=u[(e+1)%v];e&&(y+=Math.hypot(n[0]-u[e-1][0],n[1]-u[e-1][1]));let a=i[0]-r[0],o=i[1]-r[1],s=Math.hypot(a,o),c=o/s,l=-a/s;for(let[e,r,i]of[[-.28,.05,1],[.28,.05,1],[-.28,0,-1],[.28,0,-1]])d.push(n[0]+c*r,n[1]+l*r,t.level+e),f.push(c*i,l*i,0),p.push(e,y);if(e<v){let t=e*4;h.push(t,t+1,t+4,t+1,t+5,t+4,t+2,t+6,t+3,t+3,t+6,t+7,t,t+4,t+2,t+2,t+4,t+6,t+1,t+3,t+5,t+3,t+7,t+5)}}let b=new yo;b.setAttribute(`position`,new W(d,3)),b.setAttribute(`normal`,new W(f,3)),b.setAttribute(`uv`,new W(p,2)),b.setIndex(h),b.userData.metricUV=!0;let x=new V().makeRotationFromQuaternion(_3.X);m[e].batch.add(n,b,x,`#8a5a38`);let S=()=>r*i.beltPhase[t===y4.governor?`governor`:`fan`]/t.r2;return g(e,S,`X`,a,t.v2,n=>{n.add(`paint`,Y([[.3,-.36],[1.85,-.36],[2.03,-.36],[2.03,-.31],[1.95,-.28],[1.95,.28],[2.03,.31],[2.03,.36],[.3,.36]],44),Z(0,0,t.level,g3),`#8c3427`);for(let e=0;e<5;e++){let r=e/5*K;for(let e of[-.38,.38])n.add(`brass`,X(.3,.3,.05,14),Z(Math.cos(r)*1.15,Math.sin(r)*1.15,t.level+e,g3),$.brass)}if(n.add(`iron`,X(.22,.22,3.6,14),_(t.level+r*1.3),`#757b84`),e===`east`)n.add(`brass`,i3({N:14,m:.11,mateN:14,face:.36,dir:1,bore:.2}).geo,Z(0,0,17.63),$.brass);else{let e=a3({r0:.4,r1:2,chord0:.6,chord1:.95,pitch0:.9,pitch1:.5,thick:.05,sweep:.3,n:6});for(let t=0;t<6;t++)n.add(`brass`,e,Z(0,0,-18.9,g3).multiply(Z(0,0,0,0,t/6*K)),$.brass);n.add(`copper`,l2(.5,16,10),Z(0,0,-18.95),$.copper)}}),S},M=j(`east`,y4.governor,`beltE`);j(`west`,y4.fan,`beltW`);{let{batch:e}=m.east;ee(e,16.9,-7.5,-31,[[16.9,-30.1,-2.6]],.24),e.add(`iron`,Y([[.2,-31.9],[1,-31.9],[1,-31.7],[.4,-31.5],[.3,-31.4]],18),Z(18.4,0,-7.5),$.iron),e.beam(`paint`,[18.4,-31.9,-7.5],[18.4,-30.1,-2.6],.3,.2,`#33524f`),e.beam(`paint`,[16.9,-31.2,-7.5],[18.4,-31.8,-7.5],.22,.2,`#33524f`);let{batch:t}=m.west;ee(t,-16.9,-7.5,-31,[[-16.9,-30.1,-2.6]],.24),t.add(`brass`,Y([[2.12,-.5],[2.3,-.55],[2.4,0],[2.3,.55],[2.12,.5],[2.06,0],[2.12,-.5]],44,{crease:.9}),Z(-18.9,-31,-7.5,0,0,g3),$.brass);for(let e=0;e<4;e++){let n=e/4*K+.4;t.rod(`iron`,[-17.1,-31,-7.5],[-18.6,-31+Math.cos(n)*2.2,-7.5+Math.sin(n)*2.2],.06,$.iron,6)}let n=g4.layGearW,r=-n.u;for(let e of[-16.3,-19.4])ee(t,e,r,n.v,[[e,-29.7,2.6],[e,-13.9,12.5]]);let i=b4.pivot,a=b4.level;for(let e of[-.5,.5])t.beam(`paint`,[a+e,i.v,-i.u],[a+e,-13.8,-i.u+1.4],.2,.24,`#33524f`),t.beam(`paint`,[a+e,i.v,-i.u],[a+e,-13.8,-i.u-1.4],.2,.24,`#33524f`);t.add(`brass`,X(.24,.24,1.3,14),Z(a,i.v,-i.u,0,0,g3),$.brass);let o=-b4.pumpU;t.add(`copper`,Y([[.52,-23.6],[.72,-23.6],[.72,-19.3],[.86,-19.3],[.86,-19.1],[.52,-19.1],[.52,-23.6]],24),Z(a,0,o),$.copper);for(let e of[-22.6,-21.2,-19.9])t.add(`brass`,u2(.73,.06,24,6),Z(a,e,o),$.brass);t.add(`steamline`,f2([[a,-23.6,o],[a,-24.6,o],[a-1.5,-25,o-1],[a-3,-20,o-2],[a-2.2,-12,o-3],[a+1,-8.6,o-5]],.22,10,8),Z(),`#8fb3b0`);for(let e of[-1,1])t.beam(`paint`,[a+e*.7,-22,o],[a*.995-e*.2,-29.8,-2.6],.2,.2,`#33524f`)}let N=new H,te=new H;N.position.set(18.4,-31,-7.5),N.add(te),m.east.group.add(N);{let e=new Q;e.add(`iron`,X(.12,.12,4.6,12),Z(0,1.9,0),`#757b84`),e.add(`brass`,i3({N:14,m:.11,mateN:14,face:.36,dir:1,bore:.13}).geo,Z(0,-.77,0,-g3),$.brass),e.add(`brass`,X(.3,.3,.3,16,.04),Z(0,4.1,0),$.brass),e.ball(`copper`,.16,0,4.4,0,$.copper,12),te.add(e.build(p,{name:`governor`}))}let P=[],ne=(()=>{let e=new Q;e.add(`brass`,Y([[.13,-.16],[.42,-.16],[.3,0],[.42,.16],[.13,.16],[.13,-.16]],20),Z(),$.brass);let t=e.build(p,{name:`sleeve`});return te.add(t),t})();for(let e of[0,Math.PI]){let t=new H,n=new H,r=new Q,i=new Q,a=new H;r.rod(`iron`,[0,0,0],[0,-1.5,0],.05,$.iron,6),r.ball(`brass`,.34,0,-1.6,0,$.brass,16),i.rod(`iron`,[0,0,0],[0,1,0],.035,$.iron,6),t.add(r.build(p,{name:`fly`})),n.add(i.build(p,{name:`link`})),a.rotation.y=e,a.add(t,n),t.position.set(.14,4.1,0),te.add(a),P.push({a:t,l:n})}let F=new H,re=new H,ie=new H,ae=new H;m.west.group.add(F,re,ie,ae);{let e=b4.armA,t=b4.armB,n=new Q;n.add(`paint`,p2([[-t-.3,-.14],[0,-.62],[e+.3,-.14],[e+.3,.14],[0,.62],[-t-.3,.14]],.3,[[[.7,-.3],[e*.72,-.06],[e*.72,.06],[.7,.3]].reverse(),[[-t*.7,-.06],[-.7,-.3],[-.7,.3],[-t*.7,.06]].reverse()]),Z(0,0,0,0,-g3),`#8c3427`);for(let r of[e,-t,0])n.add(`brass`,X(r?.2:.4,r?.2:.4,.5,16,.03),Z(0,0,r,0,0,g3),$.brass);F.add(n.build(p,{name:`beam`})),F.position.set(b4.level,b4.pivot.v,-b4.pivot.u);let r=new Q;r.add(`iron`,X(.1,.1,b4.coupler,10),Z(0,b4.coupler/2,0),`#8a9099`);for(let e of[0,b4.coupler])r.add(`brass`,X(.28,.28,.22,16,.03),Z(0,e,0,0,0,g3),$.brass);re.add(r.build(p,{name:`coupler`}));let i=new Q;i.add(`iron`,X(.07,.07,b4.pumpRod,9),Z(0,-b4.pumpRod/2,0),`#8a9099`),ae.add(i.build(p,{name:`pump-rod`}));let a=new Q;a.add(`brass`,X(.48,.48,2,22,.04),Z(0,-.9,0),$.brass),ie.add(a.build(p,{name:`plunger`}))}for(let e of Object.values(m))e.batch.items.size&&e.group.add(e.batch.build(p,{name:e.id}));let oe=new yo,se=[];for(let[e,t]of Object.entries({wheel:[0,-15,0],steam:[10,-17.4,4],cylinders:[10,-21,0],pistons:[-10,-22,0],cranks:[14.5,-26,0],bevel:[0,-27,0],bed:[0,-30,2.6],rotor:[0,-44,0],east:[18,-22,8],west:[-18,-22,8]}))se.push({id:e,p:new B(...t)});oe.setAttribute(`position`,new io(new Float32Array(se.length*6),3));let ce=new Ed({color:`#ffd79a`,transparent:!0,opacity:0,dashSize:.35,gapSize:.25}),le=new bc(oe,ce);le.frustumCulled=!1,a.add(le);let ue=new B,de=new U,fe={explode:0,target:0},pe=(e,t)=>{let n=y3.indexOf(e.id)/y3.length*.55,r=dv((fe.explode-n)/.45);return e.e=r,t.set(e.to[0]*r,e.to[1]*r,e.to[2]*r)};e.onUpdate((e,t)=>{for(let e of h)e.spin.rotation.z=e.angle()%K;for(let e of D){let t=i.angle(e.shaft)+e.phase,n=v4.y+w4(t),r=v4.y+v4.throw*Math.sin(t),a=-v4.throw*Math.cos(t);e.piston.position.set(e.x,n,0),e.rod.position.set(e.x,r,a),e.rod.rotation.x=Math.atan2(-a,n-r);let o=uv(.1,-.7,Math.cos(t)*e.way)*uv(-.9,.5,Math.sin(t))*i.pressure*Math.min(1,i.speed*1.5);e.head.material.color.copy(de.setRGB(3.2,1.15,.25).multiplyScalar(.06+o))}let n=i.governor.x;te.rotation.y=M();for(let e of P){e.a.rotation.z=n;let t=.14+Math.sin(n)*.85,r=4.1-Math.cos(n)*.85,i=t-.3,a=Math.sqrt(Math.max(.01,1-i*i));e.l.position.set(.3,r-a,0),e.l.rotation.z=-Math.asin(Math.min(1,i)),ne.position.y=r-a}let r=E4(i.angle(`layW`)),o=b4.level;F.rotation.x=Math.atan2(-(r.end[1]-b4.pivot.v),-(r.end[0]-b4.pivot.u)),re.position.set(o,r.pin[1],-r.pin[0]),re.rotation.x=Math.atan2(-(r.end[0]-r.pin[0]),r.end[1]-r.pin[1]),ae.position.set(o,r.far[1],-r.far[0]);{let e=r.far[1]-r.plunger,t=-b4.pumpU+r.far[0];ae.rotation.x=Math.atan2(-t,e)}ie.position.set(o,r.plunger,-b4.pumpU),c.value=i.beltPhase.governor,l.value=-i.beltPhase.fan,s.value=i.energy,u.value=.25+.75*Math.min(1.4,i.speed),i.pressure;for(let e of k)e.nd.rotation.z=-q(-2.2,2.2,i.pressure+.012*Math.sin(t.time*9+e.dir.x*5));a.position.y=i.mount.x;let d=3.15-i.mount.x;for(let e of y)e.scale.y=d,e.position.y=-d;Math.abs(fe.target-fe.explode)>1e-5?fe.explode+=Math.sign(fe.target-fe.explode)*Math.min(Math.abs(fe.target-fe.explode),e/3.6):fe.explode=fe.target;for(let e of Object.values(m))e.group.position.copy(pe(e,ue));for(let e of k)e.g.position.copy(e.dir).multiplyScalar(m.boilers.radial*m.boilers.e);for(let e of C)e.holder.position.copy(e.dir).multiplyScalar(m.lift.radial*m.lift.e);if(ce.opacity=Math.min(.75,fe.explode*2),le.visible=fe.explode>.01,le.visible){let e=oe.attributes.position;se.forEach((t,n)=>{let r=m[t.id].group.position;e.setXYZ(n*2,t.p.x,t.p.y,t.p.z),e.setXYZ(n*2+1,t.p.x+r.x,t.p.y+r.y,t.p.z+r.z)}),e.needsUpdate=!0,le.computeLineDistances()}}),e.engine={group:a,asm:m,state:fe,labels:se};let me=(t,n,r,i)=>e.select({id:`engine-${t}`,engine:t,title:v3[t].title,kicker:`The Undersong`,text:v3[t].text,objects:[m[t].group],proxy:n,parent:m[t].group,view:r,facts:i}),he=e=>`${e.toFixed(1)} rpm`;me(`wheel`,[{c:[0,-15,0],s:[26,1.4,26],cyl:1}],{target:[4,-15,4],yaw:.6,pitch:-.5,dist:30},()=>[[`Teeth`,`${g4.wheel.N} : ${g4.pinionA.N}`],[`Pitch radius`,`${h4(g4.wheel).toFixed(2)} m`],[`Speed`,he(i.rpm(`main`))],[`Pinions`,he(i.rpm(`liftA`))]]),me(`boilers`,[1,-1].flatMap(e=>[1,-1].map(t=>({c:[e*10,-20.5,t*17.3],s:[4.6,7.4,4.6]}))),{target:[10,-20.3,-17.3],yaw:-.645,pitch:.02,dist:14},()=>[[`Pressure`,`${(i.pressure*12).toFixed(1)} bar`],[`Chambers`,`4`]]),me(`cylinders`,[1,-1].map(e=>({c:[e*10,-20.6,0],s:[6.6,5.4,2.6]})),{target:[10,-22.5,0],yaw:.25,pitch:.02,dist:13},()=>[[`Bore`,`1.26 m`],[`Firing interval`,`120°`],[`Pressure`,`${(i.pressure*12).toFixed(1)} bar`]]),me(`pistons`,[1,-1].map(e=>({c:[e*10,-24.2,0],s:[5.4,1.6,2.2]})),{target:[10,-24,0],yaw:.35,pitch:.05,dist:11},()=>[[`Stroke`,`${(2*v4.throw).toFixed(2)} m`],[`Rod length`,`${v4.rod} m`],[`Cylinder 1 at`,`${Math.round(i.readout().stroke*100)}% of stroke`]]),me(`cranks`,[...[1,-1].map(e=>({c:[e*14.5,-26,0],s:[1.4,8.6,8.6]})),...[1,-1].map(e=>({c:[e*10,-26.3,0],s:[8,2.6,2.6]}))],{target:[11,-26,0],yaw:-.42,pitch:.08,dist:14},()=>[[`Speed`,he(i.rpm(`crankE`))],[`Throttle`,`${Math.round(i.speed*100)}%`],[`Ratio to main`,`${_4.ratio} : 1`]]),me(`bevel`,[{c:[0,-27,0],s:[11,2.4,11],cyl:1}],{target:[2.6,-26.6,0],yaw:.5,pitch:.38,dist:14},()=>[[`Teeth`,`${_4.wheelN} : ${_4.pinionN}`],[`Output`,he(i.rpm(`main`))]]),me(`rotor`,[{c:[0,-44.5,0],s:[18.6,2.4,18.6],cyl:1}],{target:[0,-42,0],yaw:.5,pitch:-.1,dist:34},()=>[[`Speed`,he(i.rpm(`main`))],[`Lift`,`${Math.round(i.lift*100)}% of weight`]]),me(`lift`,[`pinionA`,`pinionB`,`pinionC`].map(e=>({c:[g4[e].u,-27,-g4[e].v],s:[6,17,6]})),{target:[g4.pinionA.u,-27,-g4.pinionA.v],yaw:.2,pitch:-.08,dist:24},()=>[[`Speed`,he(i.rpm(`liftA`))],[`Stages`,`3 turbine, 1 rotor`],[`Lift`,`${Math.round(i.lift*100)}% of weight`]]),me(`east`,[{c:[18,-23,8.2],s:[2.4,12.6,12.6]},{c:[22,g4.dynamoGear.v,-g4.dynamoGear.u],s:[4,4,4]},{c:[17.6,-29.4,-7.5],s:[4.2,6,4.2]}],{target:[19,-21.5,6],yaw:1.05,pitch:.05,dist:19},()=>[[`Dynamo`,he(i.rpm(`dynamo`))],[`Train`,`20:50 · 40:16`],[`Governor arms`,`${i.readout().governor.toFixed(0)}°`]]),me(`west`,[{c:[-18,-23,8.2],s:[2.4,12.6,12.6]},{c:[-21,-15,1],s:[1.4,3,13]},{c:[-18,-31,-7.5],s:[5,5,5]}],{target:[-19.5,-20,2.5],yaw:-1.98,pitch:.02,dist:21},()=>[[`Pump`,he(i.rpm(`layW`))],[`Cistern`,`${Math.round(e.weather.reservoir*100)}% full`]]),me(`bed`,[1,-1].map(e=>({c:[0,-30,e*2.6],s:[45,.8,.8]})),{target:[-2,-29,0],yaw:-.2,pitch:-.14,dist:30},()=>[[`Span`,`45 m`],[`Pedestals`,`10`]]),me(`frame`,[{c:[0,-13.2,0],s:[47,1.6,47],ring:1}],{target:[0,-14,0],yaw:-.25,pitch:-.33,dist:44},()=>[[`Springs`,`8`],[`Deflection`,`${(i.mount.x*1e3).toFixed(0)} mm`]]),x3(e);let ge=[[0,-20,0,90],[17,-22,9,46],[-17,-22,9,46],[0,-33,-12,60]].map(([e,t,n,r])=>{let i=new lp(`#ffa65a`,r,52,1.7);return i.position.set(e,t,n),a.add(i),{l:i,i:r}});e.onUpdate((e,t)=>{for(let e of ge)e.l.intensity=e.i*(.75+.45*t.night)*(.45+.55*Math.min(1.3,i.speed))*t.engineLight})}function x3(e){let{root:t,mats:n}=e,r=new Q,i=new n4(e,r,e.rng.fork(`catwalk`)),a=26.6,o=(e,t,n=-22)=>[Math.cos(e)*t,n,Math.sin(e)*t],s=[],c=[];for(let e=0;e<48;e++){let t=e/48*K,n=(e+1)/48*K;for(let e=0;e<4;e++){let i=26+e*.4;r.beam(`iron`,o(t,i),o(n,i),.26,.05,`#5c6168`)}for(let e of[25.85,27.35])r.beam(`iron`,o(t,e,-22.08),o(n,e,-22.08),.08,.2,$.iron);if(r.beam(`iron`,o(t,25.85,-22.1),o(t,27.35,-22.1),.08,.12,$.iron),e%4==0){for(let e of[-.8,.8])r.rod(`iron`,o(t,a+e,-22.1),o(t,a+e*.6,-9.2),.055,$.iron,6);r.beam(`iron`,o(t,25.8,-22.2),o(t,27.400000000000002,-22.2),.12,.16,$.iron),r.rod(`brass`,o(t,25.740000000000002,-22.2),o(t,27.46,-22.2),.07,$.brass,6)}s.push(o(t,25.880000000000003)),c.push(o(t,27.32)),e%6==2&&(r.rod(`iron`,o(t,27.35),o(t,27.35,-19.8),.05,$.iron,6),r.add(`lamp`,l2(.14,10,7),Z(...o(t,27.05,-19.9)),`#ffb866`,[0,0]),r.add(`brass`,Y([[.26,0],[.06,.14],[.04,.22],[0,.22]],12),Z(...o(t,27.05,-19.84)),$.brass),r.rod(`iron`,o(t,27.35,-19.8),o(t,27.05,-19.64),.03,$.iron,5))}i.railing(s,{h:.8,gap:.6,closed:!0,post:.035}),i.railing(c,{h:.8,gap:.6,closed:!0,post:.035});for(let e of[.4,2.2,3.9,5.3])i.crate(...o(e,26.900000000000002),.45,-e),i.barrel(...o(e+.035,26.950000000000003),.5);t.add(r.build(n,{name:`gallery`})),e.galleryRadius=a,e.galleryY=-22}var S3=Math.PI/2,C3=e=>Math.atan2(e[0],e[2]);function w3(e){let{layout:t,root:n,mats:r}=e,i=t.rail,a=new Q,o=new n4(e,a,e.rng.fork(`rail`)),s=Math.round(i.length/4.6),c=i.length/s,l=2.1,u=e=>{let n=i.at(e);return t.groundAt(n[0],n[2])>n[1]+.4},d=[];for(let e=0;e<s;e++){let n=e*c,r=i.at(n),a=t.groundAt(r[0],r[2]);d.push({s:n,p:r,g:a,buried:u(n),ok:t.streetDistance(r[0],r[2])>1.7&&t.riverDistance(r[0],r[2])>.5&&t.lakeQ(r[0],r[2])>1.06})}let f=d.findIndex(e=>e.ok&&!e.buried),p=Array.from({length:s+1},(e,t)=>d[(f+t)%s]),m=-2.55;for(let e of d)if(e.ok&&!e.buried){let t=i.tangent(e.s),n=e.p[1]+m-e.g+.7;n>.2&&a.within(Z(e.p[0],e.g-.7,e.p[2],0,C3(t)),()=>{a.box(`stone`,l,n,.72,0,n/2,0,$.stone),a.box(`stone`,2.4,1.1,1.05,0,.55,0,$.stoneDark,{b:.06}),a.box(`stone`,2.3200000000000003,.18,.95,0,n-.06,0,$.trim,{b:.04})}),a.within(Z(e.p[0],e.p[1],e.p[2],0,C3(t)),()=>{for(let e of[-1,1])a.box(`stone`,.16,3,.62,e*1.11,-1.35,0,$.stone,{b:.03})})}let h=0;for(;h<s;){let e=h+1;for(;e<=s&&(!p[e].ok||p[e].buried);)e++;if(e>s)break;let n=p[h],r=p[e],o=i.at(n.s+(e-h)*c/2),u=t.groundAt(o[0],o[2])>o[1]+.2,d=r.p[0]-n.p[0],f=r.p[2]-n.p[2],g=Math.hypot(d,f),_=Math.atan2(-f,d),v=n.p[1],y=r.p[1]-n.p[1];e-h===1?a.within(Z(n.p[0],v,n.p[2],0,_,Math.atan2(y,g)),()=>{let e=g/2-.36,t=[[0,-.12],[0,m],[.36,m]];for(let n=1;n<12;n++){let r=Math.PI-n/12*Math.PI;t.push([g/2+Math.cos(r)*e,m+Math.sin(r)*e*.93])}t.push([g-.36,m],[g,m],[g,-.12]),a.add(`stone`,p2(t.reverse(),l),Z(),$.stone);let n=(t,n)=>[g/2+Math.cos(t)*(e+n),m+Math.sin(t)*(e*.93+n)];for(let e of[-1,1])for(let t=0;t<13;t++){let r=t/13*Math.PI+.012,i=(t+1)/13*Math.PI-.012,o=t===6,s=o?.42:.3;a.add(`plaster`,p2([n(r,-.02),n(r,s),n(i,s),n(i,-.02)],o?.16:.09),Z(0,0,e*1.07),o?$.trim:t%2?`#b3a48b`:`#a39379`)}}):!u&&g<24&&T3(a,n.p,r.p,g,_,Math.atan2(y,g),l),h=e}let g=Math.round(i.length/.75),_=Array.from({length:g},(e,t)=>i.at(t/g*i.length));a.add(`stone`,g2(_,2.44,.24,{closed:!0}),Z(),$.stone);let v=(e,t)=>_.map((n,r)=>{let a=r/g*i.length,o=i.tangent(a),s=Math.hypot(o[0],o[2]);return[_[r][0]+o[2]/s*e,_[r][1]+t,_[r][2]-o[0]/s*e]});for(let e of[-1.12,1.12])a.add(`stone`,g2(v(e,.3),.16,.32,{closed:!0}),Z(),$.trim);a.add(`bark`,g2(_.map(e=>[e[0],e[1]+.06,e[2]]),1.5,.08,{closed:!0}),Z(),`#7a7068`);for(let e of[-.34,.34])a.add(`iron`,g2(v(e,.2),.07,.09,{closed:!0}),Z(),`#9aa0a8`);let y=Math.round(i.length/.42),b=c2(1.15,.07,.17).clone();b.setAttribute(`color`,new W(new Float32Array(b.attributes.position.count*3).fill(1),3));let x=new tc(b,r.wood,y),S=new V,C=new U;for(let e=0;e<y;e++){let t=e/y*i.length,n=i.at(t);S.copy(Z(n[0],n[1]+.09,n[2],0,C3(i.tangent(t)))),x.setMatrixAt(e,S),x.setColorAt(e,C.set(`#5c4532`).multiplyScalar(.8+e*.618%1*.4))}x.receiveShadow=!0,x.name=`sleepers`,n.add(x);for(let e=0;e<400;e++){let n=e/400*i.length,r=(e+1)/400*i.length,o=e=>{let n=i.at(e);return t.groundAt(n[0],n[2])-n[1]-2};if(o(n)*o(r)>0)continue;let s=i.at(n),c=i.tangent(n),l=o(r)>0?-1:1;a.within(Z(s[0],s[1],s[2],0,C3(c)+(l>0?0:Math.PI)),()=>{let e=h2(2.5,2.9,12).map(e=>[e[0],e[1]-.3]);a.add(`stone`,p2([[-2.4,-3.2],[2.4,-3.2],[2.4,3.3],[-2.4,3.3]],1.6,[e.slice().reverse()]),Z(0,0,-.1),$.stone),a.add(`stone`,p2(h2(3.1,3.25,12).map(e=>[e[0],e[1]-.3]),.25,[e.slice().reverse()]),Z(0,0,.75),$.trim),a.box(`stone`,5.1,.28,1.9,0,3.4,-.1,$.trim,{b:.05});for(let e of[-1,1])a.box(`stone`,.6,7,1.9,e*2.45,.2,-.1,$.stone,{b:.05}),a.add(`verdigris`,Y([[.34,0],[.3,.2],[.1,.6],[0,.65]],8),Z(e*2.45,3.7,-.1),$.verdigris);a.add(`brass`,X(.3,.3,.1,20,.02),Z(0,2.98,.9,S3),$.brass),a.add(`rock`,Y([[1.3,0],[1.3,9]],14,{inward:!0}),Z(0,1,-9.6,S3),`#4a4540`),a.box(`rock`,3,.1,9,0,-.06,-5,`#3a3632`)})}let w=[{near:[43.5,-21],side:-1,name:`Foundry Halt`},{near:[-25,41.6],side:-1,name:`Old Quarter`},{near:[27,41.5],side:-1,name:`Lakeside`}].map(e=>({...e,s:i.nearest(...e.near).s}));for(let e of w){let n=4.4,r=i.at(e.s),s=i.tangent(e.s),c=t.groundAt(r[0],r[2]),l=s[2]*-r[0]+-s[0]*-r[2]>0?1:-1;a.within(Z(r[0],r[1],r[2],0,C3(s)),()=>{let e=2.15*l,i=1.7;a.box(`wood`,i,.16,n*2,e,.16,0,`#8a6848`),a.box(`stone`,.14,.2,n*2,e-i/2*l,.17,0,$.trim);for(let t=0;t<5;t++){let n=q(-4.4+.3,4.1000000000000005,t/4),i=c-r[1]-1.2;a.add(`iron`,X(.1,.13,Math.abs(i),9),Z(e+l*.55,i/2,n),$.iron),a.beam(`iron`,[e+l*.5,-.1,n],[e-l*.7,-1.1,n],.1,.12,$.iron)}for(let t=0;t<4;t++){let n=q(-4.4+.8,3.6000000000000005,t/3);a.add(`iron`,Y([[.09,.24],[.06,.5],[.045,2.2],[.1,2.3]],10),Z(e+l*.35,0,n),$.green);for(let t of[-1,1])a.add(`iron`,d2([[0,1.8,0],[t*.2,2.15,0],[t*.6,2.28,0]],.025,5),Z(e+l*.35,0,n),$.green)}let s=new s2;s.quad([e-l*.95,2.34,-4.2],[e-l*.95,2.34,4.2],[e+l*.35,2.7399999999999998,4.2],[e+l*.35,2.7399999999999998,-4.2],[0,1,0]).quad([e+l*1.1,2.42,-4.2],[e+l*1.1,2.42,4.2],[e+l*.35,2.7399999999999998,4.2],[e+l*.35,2.7399999999999998,-4.2],[0,1,0]),s.quad([e-l*.95,2.3,-4.2],[e-l*.95,2.3,4.2],[e+l*1.1,2.3699999999999997,4.2],[e+l*1.1,2.3699999999999997,-4.2],[0,-1,0]),a.add(`verdigris`,s.build(),Z(),$.verdigris);for(let t=0;t<30;t++)a.box(`paint`,.02,.16,.16,e-l*.96,2.26-t%2*.04,q(-4.4+.3,4.1000000000000005,t/29),$.cream);o.railing([[e+l*.82,.24,-4.4],[e+l*.82,.24,-.6]],{h:.6}),o.railing([[e+l*.82,.24,.6],[e+l*.82,.24,n]],{h:.6}),o.bench(e+l*.45,.24,-2.1,-l*S3),o.bench(e+l*.45,.24,2.1,-l*S3);for(let t of[-2.8,0,2.8])a.add(`lamp`,l2(.09,9,6),Z(e-l*.1,2.06,t),`#ffb866`,[.1,0]),o.lampAt(e,1.9,t,.8,4);a.box(`paint`,.05,.3,1.7,e+l*.75,1.5,0,$.navy);for(let t=0;t<9;t++)a.box(`brass`,.07,.13,.06,e+l*.75,1.5,-.6+t*.15,$.brass);let u=e+l*.85,d=new B(u+l*5.2,0,0).applyMatrix4(a.frame);o.stairs([u,.24,0],[u+l*5.2,t.groundAt(d.x,d.z)-r[1]+.05,0],1.1,{solid:!1,key:`wood`,color:`#7d5f44`})})}n.add(a.build(r,{name:`viaduct`})),t6(e,i,w)}function T3(e,t,n,r,i,a,o){e.within(Z(t[0],t[1],t[2],0,i,a),()=>{let t=Math.max(4,Math.round(r/1.5)),n=Math.min(2.4,r*.22),i=`#8c3427`;for(let a of[-o/2-.22,o/2+.22]){let o=e=>[e/t*r,.1+Math.sin(e/t*Math.PI)*n,a],s=e=>[e/t*r,-.35,a];for(let n=0;n<t;n++){e.beam(`paint`,o(n),o(n+1),.17,.2,i),e.beam(`paint`,s(n),s(n+1),.2,.3,i),n>0&&e.beam(`paint`,s(n),o(n),.09,.12,i),e.rod(`iron`,s(n),o(n+1),.035,$.iron,5),e.rod(`iron`,o(n),s(n+1),.035,$.iron,5);for(let t of[-.08,.08])e.rivet(`brass`,o(n)[0]+t,o(n)[1],a+Math.sign(a)*.11,.035,$.brass)}}for(let n=0;n<=t;n++)e.beam(`paint`,[n/t*r,-.4,-o/2-.2],[n/t*r,-.4,o/2+.2],.14,.26,i)})}function E3(e,t,n){let r=new H,i=new Q,a=new n4(e,i,n.rng),o=`#24564f`;a.lampAt=()=>{},i.box(`iron`,.82,.1,2.75,0,.5,0,`#8c3427`),i.box(`paint`,.95,.07,2.9,0,.6,0,o),i.add(`paint`,X(.36,.36,1.65,22,.03),Z(0,1.02,.35,S3),o);for(let e of[-.4,.05,.5,.95])i.add(`brass`,u2(.365,.022,26,6),Z(0,1.02,e,S3),$.brass);i.add(`iron`,X(.37,.37,.22,22,.03),Z(0,1.02,1.24,S3),`#2c3036`),i.add(`brass`,X(.09,.09,.08,12),Z(0,1.02,1.38,S3),$.brass),i.add(`iron`,Y([[.1,0],[.09,.3],[.11,.42],[.19,.56],[.2,.62],[.13,.62],[.1,.5]],16),Z(0,1.34,1.05),`#2c3036`),i.add(`copper`,u2(.195,.022,18,6),Z(0,1.93,1.05),$.copper),i.add(`brass`,l2(.17,16,9,0,1.75),Z(0,1.38,.5),$.brass),i.add(`copper`,l2(.14,14,8,0,1.75),Z(0,1.36,0),$.copper),i.box(`paint`,.96,.92,.75,0,1.08,-.92,o,{b:.03}),i.box(`verdigris`,1.12,.07,1.05,0,1.62,-.95,`#3a4046`,{b:.02});for(let e of[-1,1])i.add(`window`,c2(.02,.34,.4),Z(e*.485,1.28,-.92),`#fff`,[.02,0]),i.box(`brass`,.03,.42,.05,e*.49,1.28,-.7,$.brass),i.box(`brass`,.03,.42,.05,e*.49,1.28,-1.14,$.brass),i.add(`copper`,X(.13,.13,.42,14,.02),Z(e*.46,.46,.98,S3),$.copper),i.rod(`brass`,[e*.42,1.16,-.5],[e*.42,1.16,1.2],.018,$.brass,5),i.add(`lamp`,X(.08,.08,.08,12),Z(e*.3,.74,1.5,S3),`#ffd9a0`,[.02,0]),i.add(`brass`,u2(.085,.018,14,5),Z(e*.3,.74,1.53,S3),$.brass);let s=new s2;for(let e of[-1,1])s.quad([0,.5,1.75],[e*.45,.5,1.45],[e*.45,.22,1.5],[0,.22,1.95],[e,.2,1]);i.add(`paint`,s.build(),Z(),`#8c3427`),r.add(i.build(t,{name:`locomotive`}));let c=[],l=.27,u=new Q;u.add(`iron`,Y([[.21000000000000002,-.035],[l,-.035],[.30000000000000004,-.045],[.30000000000000004,-.03],[l,.035],[.21000000000000002,.035],[.21000000000000002,-.035]],26),Z(0,0,0,0,0,S3),`#8c3427`);for(let e=0;e<8;e++){let t=e/8*K;u.rod(`paint`,[0,0,0],[0,Math.cos(t)*.24,Math.sin(t)*.24],.017,`#8c3427`,5)}u.add(`brass`,X(.05,.05,.12,10),Z(0,0,0,0,0,S3),$.brass),u.add(`iron`,X(.025,.025,.18,8),Z(0,.13,0,0,0,S3),$.iron);let d=u.build(t,{name:`wheel`});for(let e of[-1,1])for(let t of[-.55,.05,.65]){let n=d.clone();n.position.set(e*.37,.47,t),r.add(n),c.push({w:n,phase:e>0?0:S3})}let f=[-1,1].map(e=>{let n=new Q;n.box(`iron`,.03,.06,1.36,0,0,.05,`#a3a9b1`);for(let e of[-.55,.05,.65])n.add(`brass`,X(.05,.05,.05,10),Z(0,0,e,0,0,S3),$.brass);let i=n.build(t,{name:`siderod`});return i.position.x=e*.47,r.add(i),{r:i,phase:e>0?0:S3}});return{g:r,roll(e){let t=e/l;for(let{w:e,phase:n}of c)e.rotation.x=t+n;for(let{r:e,phase:n}of f)e.position.y=.47+Math.cos(t+n)*.13,e.position.z=Math.sin(t+n)*.13}}}function e6(e,t,n,r){let i=new H,a=new Q,o=n===`tender`?`#24564f`:n===`goods`?`#7a4a34`:`#7c2f3a`;if(a.box(`iron`,.8,.1,2.3,0,.46,0,$.iron),n===`tender`){a.box(`paint`,.9,.55,1.9,0,.82,0,o,{b:.03});for(let e=0;e<40;e++)a.ball(`iron`,r.range(.07,.12),r.range(-.34,.34),1.1+r.next()*.08,r.range(-.8,.8),`#1c1d20`,5)}else if(n===`goods`){a.box(`wood`,.95,.4,2.3,0,.75,0,o);for(let e=0;e<3;e++)a.add(`copper`,X(.24,.24,.75,14,.03),Z(0,1.15,-.75+e*.75,0,0,S3),e%2?$.copper:$.teal)}else{a.box(`paint`,.96,.5,2.4,0,.8,0,o,{b:.02}),a.box(`paint`,.94,.2,2.38,0,1.5,0,$.cream);for(let e of[-1,1]){for(let t=0;t<5;t++){let n=-.93+t*.465;a.add(`window`,c2(.02,.34,.36),Z(e*.455,1.23,n),`#fff`,[.02+t*.01,0])}for(let t=0;t<6;t++)a.box(`paint`,.06,.4,.09,e*.45,1.23,-1.16+t*.465,$.cream);a.box(`brass`,.02,.03,2.4,e*.485,1.02,0,$.brass)}for(let e of[-1.18,1.18])a.box(`paint`,.92,.42,.04,0,1.23,e,o);a.add(`verdigris`,p2([[-.54,0],[.54,0],[.44,.13],[.2,.2],[-.2,.2],[-.44,.13]],2.56),Z(0,1.58,0),`#4b5058`);for(let e of[-.7,.7])a.add(`brass`,X(.07,.05,.1,10),Z(0,1.82,e),$.brass)}for(let e of[-1,1])for(let t of[-.75,.75])a.add(`iron`,X(.2,.2,.06,18,.01),Z(e*.37,.4,t,0,0,S3),`#3a3d43`);for(let e of[-1.28,1.28])a.rod(`iron`,[0,.46,e-.15],[0,.46,e+.15],.03,$.iron,5);return i.add(a.build(t,{name:`carriage`})),i}function t6(e,t,n){let{root:r,mats:i}=e,a=e.rng.fork(`train`),o=E3(e,i,{rng:a}),s=[{g:o.g,off:0},{g:e6(e,i,`tender`,a),off:-3},{g:e6(e,i,`coach`,a),off:-5.75},{g:e6(e,i,`coach`,a),off:-8.5},{g:e6(e,i,`goods`,a),off:-11.2}],c=new H;c.name=`train`,s.forEach(e=>c.add(e.g)),r.add(c);let l={s:20,v:0,state:`run`,wait:0,odo:0,chuff:0},u=n.map(e=>fv(e.s+4.2,t.length)).sort((e,t)=>e-t),d=.9;e.train={st:l,group:c,next:``},e.onUpdate((r,i)=>{let a=Math.min(...u.map(e=>{let n=fv(e-l.s,t.length);return n<.02?t.length:n}));if(e.train.next=n[u.length?n.map(e=>fv(fv(e.s+4.2,t.length)-l.s,t.length)).reduce((e,t,n,r)=>t<r[e]?n:e,0):0].name,l.state===`stop`)l.v=0,(l.wait-=r)<=0&&(l.state=`run`,l.s+=.03,e.emit(`whistle`,c.position));else{let e=Math.sqrt(2*d*.8*Math.max(0,a)),t=Math.min(5.2,e);l.v=t<l.v?Math.max(t,l.v-d*2*r):Math.min(t,l.v+d*r);let n=Math.min(a,Math.max(.03,l.v)*r);l.s+=n,l.odo+=n,a-n<.04&&(l.state=`stop`,l.wait=7)}for(let e of s){let n=t.at(l.s+e.off+.75),r=t.at(l.s+e.off-.75);e.g.position.set((n[0]+r[0])/2,(n[1]+r[1])/2+.02,(n[2]+r[2])/2),e.g.rotation.set(-Math.atan2(n[1]-r[1],Math.hypot(n[0]-r[0],n[2]-r[2])),Math.atan2(n[0]-r[0],n[2]-r[2]),0,`YXZ`)}if(o.roll(l.odo),l.chuff+=r*(.8+l.v*1.6),l.chuff>1&&e.trail){l.chuff=0;let t=new B(0,2.05,1.05).applyMatrix4(o.g.matrixWorld);e.trail.emit(i.time,t.x,t.y,t.z,0,1.1,0,4.2,.16,1.15,[.95,.94,.93],.42)}}),e.select({id:`train`,title:`The Orbital Express`,kicker:`One loop, three stops`,objects:[c],dynamic:o.g,text:`Saddle engine No. 3 and her carriages circle the island on sixty-odd stone arches, run through the crag, and cross the lake outfall on a bowstring truss. Nobody has ever needed a second timetable.`,facts:()=>[[`Next stop`,e.train.next],[`Speed`,`${(l.v*3.6).toFixed(0)} km/h`],[`State`,l.state===`stop`?`At platform`:`Under way`],[`Line`,`${t.length.toFixed(0)} m`]],proxy:[{c:[0,1,0],s:[1.6,2.6,3.6]}],parent:o.g,view:{follow:o.g,yaw:.9,pitch:.28,dist:14}})}function n6(e,{length:t,r:n,hull:r,trim:i,pods:a,name:o}){let s=new H,c=new Q,l=new n4(e,c,e.rng.fork(o)),u=l.rng;l.lampAt=()=>{},s.name=o;let d=e=>n*Math.sin(Math.PI*lv(e,1e-4,.9999)**.82)**.56,f={p:[],n:[],uv:[],idx:[]};for(let e=0;e<=34;e++)for(let r=0;r<=48;r++){let i=e/34,a=r/48*K,o=1+.035*Math.abs(Math.sin(a*16/2)),s=d(i)*o,c=(d(i+.005)-d(i-.005))/(.01*t),l=Math.hypot(1,c);if(f.p.push(Math.cos(a)*s,Math.sin(a)*s,(.5-i)*t),f.n.push(Math.cos(a)/l,Math.sin(a)/l,c/l),f.uv.push(a*n,i*t),e<34&&r<48){let t=e*49+r;f.idx.push(t,t+49,t+1,t+1,t+49,t+49+1)}}let p=new yo;p.setAttribute(`position`,new W(f.p,3)),p.setAttribute(`normal`,new W(f.n,3)),p.setAttribute(`uv`,new W(f.uv,2)),p.setIndex(f.idx),p.userData.metricUV=!0;let m=new U(r),h=new U(i),g=[];for(let e=0;e<=34;e++)for(let t=0;t<=48;t++){let n=Math.floor((t/3+.01)%16)%4==0||e>12&&e<15;g.push(...(n?h:m).toArray())}p.setAttribute(`color`,new W(g,3)),c.add(`fabric`,p);for(let e of[.12,.3,.5,.7,.87])c.add(`brass`,u2(d(e)*1.035,n*.014,48,6),Z(0,0,(.5-e)*t,S3),$.brass);c.add(`brass`,Y([[0,.6*n*.3],[n*.1,n*.1],[n*.24,-n*.16]],20),Z(0,0,t/2+n*.02,S3),$.brass);for(let e=0;e<4;e++)c.within(Z(0,0,-t*.36,0,0,e*Math.PI/2),()=>{let e=[[d(.84)*.8,1.6],[n*1.25,.2],[n*1.4,-t*.12],[n*.95,-t*.14],[d(.97)*.6,-t*.125]].map(([e,t])=>[e,t]);c.add(`fabric`,p2(e,.07),Z(0,0,0,S3),i);for(let e=0;e<4;e++)c.rod(`brass`,[n*.5,.05,q(1,-t*.12,e/3)],[n*q(.95,1.3,e/3),.05,q(.2,-t*.12,e/3)],.03,$.brass,5);c.add(`brass`,d2([...e,e[0]].map(([e,t])=>[e,0,t]),.04,5),Z(),$.brass)});let _=t*.34,v=n*.42,y=-n-n*.42,b=e=>v*Math.max(.02,1-Math.abs(e*2-1)**3.2)**.6,x=new s2;for(let e=0;e<16;e++){let t=e/16,n=(e+1)/16,r=(t-.5)*_,i=(n-.5)*_,a=b(t),o=b(n);for(let e of[-1,1])x.quad([e*a,0,r],[e*o,0,i],[e*o*.62,-v*.85,i*.95],[e*a*.62,-v*.85,r*.95],[e,-.3,0]);x.quad([-a*.62,-v*.85,r*.95],[a*.62,-v*.85,r*.95],[o*.62,-v*.85,i*.95],[-o*.62,-v*.85,i*.95],[0,-1,0]),x.quad([-a,0,r],[a,0,r],[o,0,i],[-o,0,i],[0,1,0])}c.within(Z(0,y,t*.04),()=>{c.add(`wood`,x.build(),Z(),`#8a5a38`);let e=Math.round(_/.75);for(let t of[-1,1])for(let n=1;n<e;n++){let r=n/e,i=(r-.5)*_,a=b(r)*.94;c.add(`window`,c2(.03,v*.62,_/e*.72),Z(t*a,v*.44,i),`#fff`,[.02+u.next()*.2,0]),c.box(`wood`,.08,v*.86,.1,t*a,v*.42,i+_/e/2,`#6b4530`)}c.box(`wood`,v*1.7,v*.12,_*.82,0,v*.06,0,`#6b4530`),c.box(`wood`,v*1.9,v*.1,_*.88,0,v*.86,0,`#6b4530`,{b:.03}),c.box(`paint`,v*1.3,v*.16,_*.6,0,v*.98,0,i,{b:.04});for(let e of[-1,1])c.add(`brass`,d2(Array.from({length:12},(t,n)=>{let r=.04+n/11*.92;return[e*b(r)*1.03,.02,(r-.5)*_]}),.045,6),Z(),$.brass),c.add(`lamp`,l2(.1,9,6),Z(e*v*.95,v*.1,_*.36),e>0?`#ff6a4a`:`#6affa8`,[.02,0]);c.add(`lamp`,l2(.15,10,7),Z(0,-v*.5,_*.5),`#ffe0a8`,[.02,0]);for(let e of[-1,1])for(let t=0;t<5;t++){let r=q(-_*.42,_*.42,t/4);c.rod(`iron`,[e*v*.8,v*.9,r],[e*n*.62,n*.66+v*.2,r*1.5],.022,$.iron,4)}});let S=[],C=a3({r0:.14,r1:n*.42,chord0:n*.07,chord1:n*.1,pitch0:.9,pitch1:.45,thick:.02,sweep:.03,n:6});for(let[t,r,i]of a)for(let a of[-1,1]){c.within(Z(a*t,r,i),()=>{c.add(`copper`,Y([[0,-n*.4],[n*.1,-n*.34],[n*.14,-n*.1],[n*.14,n*.12],[n*.08,n*.28],[0,n*.3]],18,{crease:.8}),Z(0,0,0,S3),$.copper),c.add(`brass`,u2(n*.142,.025,20,5),Z(0,0,0,S3),$.brass),c.beam(`iron`,[0,0,0],[-a*t*.5,-r-n*.82+n*.1,0],.08,.2,$.iron),c.beam(`iron`,[0,0,-n*.14],[-a*(t-v*.9),y-r+v*.6,0],.06,.12,$.iron)});let o=new Q;for(let e=0;e<3;e++)o.add(`wood`,C,Z(0,0,0,S3).multiply(Z(0,0,0,0,e/3*K)),`#7a5236`);o.add(`brass`,l2(n*.06,12,8),Z(),$.brass);let l=o.build(e.mats,{name:`prop`});l.position.set(a*t,r,i-n*.42),s.add(l),S.push({p:l,s:a})}return s.add(c.build(e.mats,{name:o})),{g:s,props:S,R:d}}function r6(e){let{root:t}=e,n=e.rng.fork(`ships`);J.eastDock;let r=[{id:`halcyon`,title:`The Halcyon`,kicker:`Passenger liner`,L:19,r:3.3,hull:`#efe0c2`,trim:`#a8402f`,pods:[[2.9,-3.4,1.5],[2.9,-3.4,-4.5]],v:4.2,dock:0,pts:[[78.5,13.1,-7],[78.5,14.2,-30],[60,21,-70],[5,29,-100],[-70,33,-86],[-128,31,-30],[-118,27,38],[-62,21,84],[2,13,92],[58,10.5,66],[78,12,24]],text:`She calls at the harbour mast each circuit, stays just long enough for tea, and leaves exactly late. The gondola still carries ballast plates stamped with the name of a port on the ground.`},{id:`barnacle`,title:`The Barnacle`,kicker:`Cargo hauler`,L:12,r:2.5,hull:`#3f6d6c`,trim:`#d7a650`,pods:[[2.2,-2.5,.4]],v:3.1,pts:[[-70,45,-40],[-20,50,-74],[50,46,-62],[86,42,-10],[70,38,52],[14,40,78],[-52,43,60],[-84,45,8]].reverse(),text:`Brings cloudstone in from the drifting reefs. Slow, dented, and the only ship that has never missed a winter.`},{id:`wren`,title:`The Wren`,kicker:`Mail courier`,L:6.2,r:1.25,hull:`#c8623f`,trim:`#f0e2c4`,pods:[[1.15,-1.1,-.2]],v:6.4,pts:[[26,41,12],[12,47,30],[-20,45,24],[-34,38,-6],[-20,42,-36],[14,48,-34],[34,42,-16]],text:`Circles the tower until the bell rings, then lands wherever the postmistress happens to be standing.`}];e.ships=[];for(let i of r){let r=n6(e,{length:i.L,r:i.r,hull:i.hull,trim:i.trim,pods:i.pods,name:i.id}),a=new vv(i.pts,{closed:!0,step:1});t.add(r.g);let o={s:n.range(.2,.8)*a.length,v:i.v,wait:0,docked:!1,roll:0,yaw:0,spin:0,seed:n.range(0,50)};i.id===`halcyon`&&(o.s=.02,o.docked=!0,o.wait=34,o.v=0),o.yaw=C3(a.tangent(o.s)),e.ships.push({...i,...r,path:a,st:o}),e.onUpdate((e,t)=>{if(i.dock!==void 0){let t=fv(-o.s,a.length);if(o.docked)(o.wait-=e)<=0&&(o.docked=!1,o.s+=.3),o.v=0;else{let n=Math.sqrt(.44*t)+.02;o.v=n<o.v?Math.max(n,o.v-1.2*e):Math.min(i.v,o.v+.32*e),t<.12&&(o.docked=!0,o.wait=40,o.s=a.length)}}else o.v=pv(o.v,i.v*(1-.35*t.weather.rain),.5,e);o.s+=o.v*e;let n=a.at(o.s),s=a.tangent(o.s,[0,0,0],4),c=C3(s),l=mv(C3(a.tangent(o.s-5)),C3(a.tangent(o.s+5))),u=o.docked?.25:1;r.g.position.set(n[0]+Math.sin(t.time*.21+o.seed)*.5*u,n[1]+Math.sin(t.time*.34+o.seed*2)*.45*u,n[2]),o.yaw+=mv(o.yaw,c)*(1-Math.exp(-1.2*e)),o.roll=pv(o.roll,lv(-l*o.v*.16,-.2,.2)+Math.sin(t.time*.4+o.seed)*.012*t.windSpeed,.8,e),r.g.rotation.set(-Math.asin(lv(s[1],-.5,.5))*.6+Math.sin(t.time*.27+o.seed)*.012,o.yaw,o.roll,`YXZ`),o.spin+=e*(2+o.v*3.4);for(let e of r.props)e.p.rotation.z=o.spin*e.s}),e.select({id:i.id,title:i.title,kicker:i.kicker,objects:[r.g],text:i.text,parent:r.g,proxy:[{c:[0,-i.r*.3,0],s:[i.r*2.2,i.r*3,i.L]}],facts:()=>[[`Airspeed`,`${(o.v*3.6).toFixed(0)} km/h`],[`Altitude`,`${(r.g.position.y+2400+e.sim.altitude.x*10).toFixed(0)} m`],[`State`,o.docked?`Moored`:`Under way`]],view:{follow:r.g,yaw:.8,pitch:.06,dist:i.L*1.9}})}}function i6(e){let{root:t,mats:n}=e,r=J.eastDock,i=J.westDock,a=new Q,o=new n4(e,a,e.rng.fork(`docks`)),s=o.rng,c=(e,t,n,r,i,s)=>a.within(Z(e,s,t,0,n),()=>{for(let e=0;e<r/.28;e++)a.box(`wood`,i,.08,.25,0,0,e*.28+.14,e%5?`#8f6c4b`:`#7c5b3e`);for(let e of[-1,1])a.beam(`iron`,[e*i*.42,-.2,0],[e*i*.42,-.2,r],.16,.32,$.iron),o.railing([[e*i*.49,.04,.4],[e*i*.49,.04,r*.5],[e*i*.49,.04,r-.2]],{h:.62,gap:.32});for(let e=1;e<=4;e++){let t=e/4*(r-1);for(let n of[-1,1])a.beam(`paint`,[n*i*.42,-.3,t],[n*i*.3,-4.6-(4-e)*.4,Math.min(2,t*.25)-1.5],.22,.26,`#33524f`);a.beam(`paint`,[-i*.42,-.35,t],[i*.42,-.35,t],.16,.2,`#33524f`),a.rod(`iron`,[-i*.4,-.5,t],[i*.33,-3.2,Math.min(2,t*.25)-1+(t-1)*.35],.045,$.iron,5)}for(let e=1.2;e<r;e+=3.4)o.streetLamp(-i*.44,.04,e,0,1.7)});c(r.x-2,r.z,S3,17,3.2,r.y);let l=r.x+10.5,u=r.z-3.6;a.within(Z(l,r.y,u),()=>{a.beam(`paint`,[0,-.3,0],[0,-.3,2.4],2.2,.3,`#33524f`),a.cyl(`wood`,1.7,1.7,.14,0,0,0,`#8f6c4b`,24),a.beam(`paint`,[0,-.3,0],[-5,-6.5,1.6],.4,.4,`#33524f`);for(let e=0;e<4;e++){let t=e/4*K+.785,n=(e,n)=>[Math.cos(t)*n,e,Math.sin(t)*n],r=(e+1)/4*K+.785,i=(e,t)=>[Math.cos(r)*t,e,Math.sin(r)*t];a.beam(`paint`,n(0,1.25),n(11,.5),.13,.13,`#8c3427`);for(let e=0;e<6;e++){let t=e*1.83,r=t+1.83,o=q(1.25,.5,t/11),s=q(1.25,.5,r/11);a.rod(`iron`,n(t,o),i(r,s),.035,$.iron,5),a.rod(`iron`,i(t,o),n(r,s),.035,$.iron,5),a.rod(`iron`,n(r,s),i(r,s),.04,$.iron,5)}}for(let e=0;e<64;e++){let t=e*.34,n=.12+e*.168;a.box(`iron`,.62,.04,.22,Math.cos(t)*1.65,n,Math.sin(t)*1.65,`#5c6168`,{ry:-t}),e%2==0&&a.rod(`iron`,[Math.cos(t)*1.92,n,Math.sin(t)*1.92],[Math.cos(t)*1.92,n+.6,Math.sin(t)*1.92],.014,$.iron,4)}a.add(`brass`,d2(Array.from({length:64},(e,t)=>[Math.cos(t*.34)*1.92,.72+t*.168,Math.sin(t*.34)*1.92]),.026,5),Z(),$.brass),a.cyl(`wood`,1.9,1.9,.12,0,11,0,`#8f6c4b`,24),o.railing(m2(1.8,12).map(([e,t])=>[e,11.06,t]),{h:.6,gap:.3,closed:!0}),a.cyl(`paint`,.55,.55,1.4,0,11.75,0,$.cream,16),o.turret(.62,12.45,1,{sides:10,ogee:1})});let d=a.build(n,{name:`harbour`});t.add(d),a=new Q,o=new n4(e,a,s),a.within(Z(r.x-3.5,r.y-.35,r.z+4.2,0,-.4),()=>{a.box(`plaster`,2.6,1.6,2,0,.8,0,$.walls[4]),a.box(`stone`,2.8,.9,2.2,0,-.2,0,$.stone);for(let e of[0,S3,Math.PI,-S3])a.within(Z(0,.55,0,0,e),()=>o.window(Z(e%Math.PI?.4:.6,0,e%Math.PI?1.305:1.005),.6,.65,{frame:$.trim,data:[.05,0]}));o.door(Z(-.5,.26,1),.46,.95,{color:$.navy}),o.hip(2.6,2,1.62,.8,$.teal),o.flag(0,2.4,0,{color:$.cloth[0],w:1.2,h:.65,pole:1.8})});for(let e=0;e<9;e++)s.chance(.6)?o.crate(r.x-4+s.range(0,14),r.y+(r.x-4>0?.04:0),r.z-1.2+s.range(-.1,.1),s.range(.32,.5),s.next()):o.barrel(r.x+s.range(-1,13),r.y+.04,r.z-1.15);e.beaconAt=[l,r.y+13.6,u];let f=J.satellite,p=[i.x-5.5,i.y+5.2,i.z+.2],m=[f.x+7.6,f.y+4.6,f.z+2.4];c(i.x+1.5,i.z,-S3,7.4,3,i.y);let h=(e,t)=>a.within(Z(e[0],0,e[2],0,t),()=>{for(let t of[-1,1])a.beam(`paint`,[t*1.25,e[1]-5.2,.7],[t*.95,e[1]+.3,0],.18,.18,`#33524f`),a.beam(`paint`,[t*1.25,e[1]-5.2,-.7],[t*.95,e[1]+.3,0],.18,.18,`#33524f`),a.rod(`iron`,[t*1.2,e[1]-3,.4],[-t*1.05,e[1]-1,.1],.04,$.iron,5);a.beam(`paint`,[-1.5,e[1]+.3,0],[1.5,e[1]+.3,0],.26,.3,`#33524f`),o.turret(.4,e[1]+.45,.8,{sides:8})}),g=Math.atan2(m[0]-p[0],m[2]-p[2]);h(p,g),h(m,g);let _=[Math.cos(g),0,-Math.sin(g)],v=(e,t)=>[q(p[0],m[0],t)+_[0]*e,q(p[1],m[1],t)-6.4*t*(1-t)*.8,q(p[2],m[2],t)+_[2]*e];for(let e of[-1,1])a.add(`iron`,d2(Array.from({length:25},(t,n)=>v(e,n/24)),.035,5),Z(),`#2f3238`);t.add(a.build(n,{name:`docks`}));let y=[],b=[];for(let e of[p,m])for(let r of[-1,1]){let i=new Q;i.add(`brass`,Y([[.1,-.05],[.5,-.05],[.56,-.08],[.5,0],[.56,.08],[.5,.05],[.1,.05],[.1,-.05]],26),Z(0,0,0,0,0,S3),$.brass);for(let e=0;e<5;e++){let t=e/5*K;i.rod(`iron`,[.07,Math.cos(t)*.15,Math.sin(t)*.15],[.07,Math.cos(t)*.48,Math.sin(t)*.48],.03,$.iron,5)}let a=new H,o=i.build(n,{name:`sheave`});a.position.set(e[0]+_[0]*r,e[1]-.48,e[2]+_[2]*r),a.rotation.y=g,a.add(o),t.add(a),b.push({w:o,o:r})}for(let r of[-1,1]){let i=new Q,a=new n4(e,i,s);a.lampAt=()=>{},i.add(`paint`,Y([[0,-1.6],[.5,-1.55],[.72,-1.2],[.72,-.95]],18,{crease:.9}),Z(0,-.75,0),r>0?`#a8402f`:$.teal),i.add(`window`,Y([[.69,-.95],[.69,-.3]],18),Z(0,-.75,0),`#fff`,[.05,0]);for(let e=0;e<9;e++){let t=e/9*K;i.rod(`brass`,[Math.cos(t)*.71,-1.7,Math.sin(t)*.71],[Math.cos(t)*.71,-1.05,Math.sin(t)*.71],.03,$.brass,5)}i.add(`verdigris`,Y([[.86,-.34],[.8,-.24],[.4,.04],[.08,.16],[0,.16]],18,{crease:.9}),Z(0,-.75,0),$.verdigris),i.rod(`iron`,[0,-.6,0],[0,0,0],.04,$.iron,6),i.box(`iron`,.1,.12,.6,0,.04,0,$.iron);let o=i.build(n,{name:`cablecar`});o.rotation.y=g,t.add(o),y.push({c:o,o:r})}let x=.1,S=0,C=0;e.onUpdate((e,t)=>{x=(x+e/64)%2;let n=uv(.06,.94,x<1?x:2-x);C+=(n-S)*36,S=n;for(let{c:e,o:r}of y){let i=v(r,r>0?n:1-n);e.position.set(i[0],i[1],i[2]),e.rotation.z=Math.sin(t.time*1.3+r)*.02*(1+t.windSpeed)}for(let e of b)e.w.rotation.x=C/.5*e.o});let w=new H,T=new Q;T.add(`glow`,l2(.17,10,7),Z(),`#ffd08a`),T.add(`brass`,Y([[.3,-.2],[.34,0],[.3,.2]],12,{start:.4,length:4.2}),Z(),$.brass),w.add(T.build(n,{name:`beacon`})),w.position.set(...e.beaconAt),w.position.y+=.55,t.add(w),e.onUpdate((e,t)=>{w.rotation.y=t.time*.9}),e.select({id:`dock`,title:`Harbour Mast`,kicker:`East pier`,objects:[d,w],text:`The pier is built a hand’s width short on purpose. Passengers step across the gap, and the city counts that step as the start of every journey.`,facts:()=>[[`Next arrival`,e.ships[0].st.docked?`The Halcyon, moored`:`The Halcyon, inbound`]],proxy:[{c:[l,r.y+6,u],s:[4,14,4]},{c:[r.x+6.5,r.y+.2,r.z],s:[17,1.4,3.4]}],view:{target:[r.x+8,r.y+4,r.z],yaw:.6,pitch:.14,dist:34}})}var a6=(e,t,n)=>new B(e,t,n);function o6(e,t){let n=[],r=[],i=(a,o,s,c,l)=>{let u=[a.clone()],d=o.clone(),f=a.clone();for(let n=0;n<4;n++)d.add(a6(e.gauss()*t.wander,t.lift*.25,e.gauss()*t.wander)).normalize(),f.addScaledVector(d,s/4),u.push(f.clone());if(n.push(d2(u,c,l===0?7:5,{caps:!1,radius:e=>1-e*.42})),l>=t.depth){r.push({p:f.clone(),r:t.clump*e.range(.8,1.2)});return}l>0&&r.push({p:u[3].clone(),r:t.clump*.75});let p=t.split+ +!!e.chance(.4),m=e.range(0,K);for(let n=0;n<p;n++){let r=m+n/p*K+e.gauss()*.3,a=a6(Math.cos(r),0,Math.sin(r)),o=d.clone().multiplyScalar(1-t.spread).addScaledVector(a,t.spread).normalize();i(u[e.chance(.5)?4:3],o,s*e.range(.62,.8),c*.56,l+1)}};if(t.kind===`conifer`||t.kind===`column`){let i=t.height;n.push(d2([[0,-.4,0],[0,i*.5,0],[e.gauss()*.08,i*.96,e.gauss()*.08]],t.trunk,6,{caps:!1,radius:e=>1-e*.85}));let a=t.rows;for(let e=0;e<a;e++){let n=e/(a-1),o=q(i*t.base,i,n),s=t.radius*(t.kind===`conifer`?1-n*.93:Math.sin(Math.PI*Math.min(.97,.16+n*.82))**.8),c=Math.max(2,Math.round(s*8));for(let i=0;i<c;i++){let a=i/c*K+e*1.3;r.push({p:a6(Math.cos(a)*s*.72,o-(t.kind===`conifer`?s*.28:0),Math.sin(a)*s*.72),r:t.clump*(.5+.6*(1-n)),out:a6(Math.cos(a),t.kind===`conifer`?-.35:.6,Math.sin(a))})}}}else i(a6(0,-.35,0),a6(0,1,0),t.height,t.trunk,0);let a=[],o=[],s=[],c=a6(0,0,0);r.forEach(e=>c.add(e.p)),c.divideScalar(r.length);let l=[];for(let e of r)for(let n=0;n<t.leaves;n++)l.push(e);for(let t=l.length-1;t>0;t--){let n=Math.floor(e.next()*(t+1));[l[t],l[n]]=[l[n],l[t]]}let u=0;r.forEach(e=>u=Math.max(u,e.p.distanceTo(c)+e.r));for(let n of l){let r=a6(e.gauss(),e.gauss()*.8,e.gauss()).normalize(),i=n.r*e.next()**.42,l=n.p.clone().addScaledVector(r,i);n.out&&l.addScaledVector(n.out,n.r*.4);let d=r.clone().multiplyScalar(.55).add(l.clone().sub(c).normalize().multiplyScalar(.6)).add(a6(0,.35,0)).normalize(),f=a6(e.gauss(),e.gauss()-(t.droop??0),e.gauss()).cross(r).normalize(),p=f.clone().cross(r).normalize(),m=t.leaf*e.range(.7,1.3),h=m*t.aspect,g=l.clone().addScaledVector(f,-m),_=l.clone().addScaledVector(p,h),v=l.clone().addScaledVector(f,m),y=l.clone().addScaledVector(p,-h);_.addScaledVector(r,h*.35),y.addScaledVector(r,h*.35);let b=.45+.65*uv(.25,.95,l.distanceTo(c)/u)*q(.75,1.15,(r.y+1)/2),x=e.range(.86,1.14);for(let t of[g,_,v,g,v,y])a.push(t.x,t.y,t.z),o.push(d.x,d.y,d.z),s.push(b*x,b,b*e.range(.8,1.05))}let d=new yo;return d.setAttribute(`position`,new W(a,3)),d.setAttribute(`normal`,new W(o,3)),d.setAttribute(`color`,new W(s,3)),{bark:s6(n),leaves:d}}function s6(e){let t=[],n=[],r=[];for(let i of e){let e=t.length/3;t.push(...i.attributes.position.array),n.push(...i.attributes.normal.array);for(let t of i.index.array)r.push(e+t)}let i=new yo;return i.setAttribute(`position`,new W(t,3)),i.setAttribute(`normal`,new W(n,3)),i.setAttribute(`color`,new W(new Float32Array(t.length).fill(1),3)),i.setIndex(r),i}var c6={oak:{height:1.25,trunk:.17,depth:2,split:3,spread:.55,wander:.14,lift:.5,clump:.62,leaves:78,leaf:.108,aspect:.55,tints:[`#6f8f35`,`#86983c`,`#5f8236`,`#9a9a3e`]},birch:{height:1.7,trunk:.09,depth:2,split:2,spread:.4,wander:.1,lift:.7,clump:.46,leaves:66,leaf:.09,aspect:.6,tints:[`#a7ad4a`,`#c0a945`,`#93a548`]},blossom:{height:.95,trunk:.12,depth:2,split:3,spread:.62,wander:.2,lift:.4,clump:.5,leaves:74,leaf:.082,aspect:.8,tints:[`#f2b8bd`,`#f5cdc8`,`#ea9fae`,`#f7dcd4`]},pine:{kind:`conifer`,height:4.4,trunk:.13,rows:10,base:.2,radius:1.15,clump:.36,leaves:13,leaf:.17,aspect:.26,droop:.8,tints:[`#3f6240`,`#4a6c45`,`#365640`]},cypress:{kind:`column`,height:4,trunk:.1,rows:13,base:.1,radius:.46,clump:.27,leaves:18,leaf:.12,aspect:.4,tints:[`#48683c`,`#557340`]},shrub:{height:.16,trunk:.05,depth:1,split:4,spread:.8,wander:.3,lift:.3,clump:.34,leaves:38,leaf:.1,aspect:.6,tints:[`#6d8638`,`#7f9145`,`#5c7a3c`,`#b0743c`]}};function l6(e){let{layout:t,mats:n,U:r,root:i,mask:a,occupied:o}=e,s=e.rng.fork(`vegetation`),c=new H;c.name=`vegetation`;let l=(e,n,r)=>{if(!t.inside(e,n,1.5)||t.riverDistance(e,n)<r+.5||t.lakeQ(e,n)<1.12||t.streetDistance(e,n)<1.4+r*.8||a.sample(e,n,1)>.1)return!1;for(let t of o)if((e-t.x)**2+(n-t.z)**2<(t.r+r)**2)return!1;return!0};e.isFree=l;let u=Object.fromEntries(Object.keys(c6).map(e=>[e,[]])),d=[],f=(e,n,r,i,a=.7*i)=>{if(!l(n,r,a)||t.railDistance(n,r)<(e===`shrub`?1.5:2.6))return!1;let o=t.groundAt(n,r);if(t.normalAt(n,r)[1]<(e===`pine`?.66:.8))return!1;for(let e of d)if((e.x-n)**2+(e.z-r)**2<((e.r+a)*.82)**2)return!1;return d.push({x:n,z:r,r:a}),u[e].push({x:n,y:o,z:r,s:i*s.range(.82,1.22),a:s.range(0,K),t:s.pick(c6[e].tints)}),!0};for(let e=0;e<5;e++)for(let t=0;t<4;t++)f(`blossom`,-4+e*2.1+s.gauss()*.2,-34+t*2.2+s.gauss()*.2,.8);for(let e=0;e<26;e++){let t=e/26*K,n=s.range(1.25,1.5);f(s.chance(.7)?`blossom`:`birch`,J.lake.x+Math.cos(t)*J.lake.rx*n,J.lake.z+Math.sin(t)*J.lake.rz*n,s.range(.9,1.2))}for(let e=0;e<24;e++){let t=e/24*K;f(`cypress`,Math.cos(t)*13.4,Math.sin(t)*13.4,1,.5)}for(let e=0;e<2600;e++){let e=s.range(0,K),n=Math.sqrt(s.next())*62,r=Math.cos(e)*n,i=Math.sin(e)*n,a=t.groundAt(r,i),o=t.noise.fbm2(r*.06+50,i*.06,3);a>10||Math.hypot(r-J.mountain.x,i-J.mountain.z)<24?a<21&&o>-.22&&f(`pine`,r,i,s.range(.7,1.15),.62):o>(n>44?-.1:.06)?f(s.chance(.62)?`oak`:s.chance(.5)?`birch`:`pine`,r,i,s.range(.85,1.35),.95):s.chance(.2)&&f(`shrub`,r,i,s.range(.7,1.4),.3)}let p=new V,m=new vn,h=new Cr,g=new U,_=[];for(let[e,t]of Object.entries(u)){let r=e===`shrub`?2:3;for(let i=0;i<r;i++){let a=t.filter((e,t)=>t%r===i);if(!a.length)continue;let{bark:o,leaves:l}=o6(s.fork(e+i),c6[e]),u=new tc(o,n.bark,a.length),d=new tc(l,n.leaf,a.length);a.forEach((t,n)=>{p.compose(a6(t.x,t.y,t.z),m.setFromEuler(h.set(s.gauss()*.04,t.a,s.gauss()*.04)),a6(t.s,t.s*s.range(.9,1.12),t.s)),u.setMatrixAt(n,p),d.setMatrixAt(n,p),u.setColorAt(n,g.set(e===`birch`?`#cfc6b4`:`#6b4f38`)),d.setColorAt(n,g.set(t.t).multiplyScalar(s.range(.82,1.12)))});for(let t of[u,d])t.castShadow=t.receiveShadow=!0,t.name=`${e}:${t===u?`wood`:`leaves`}`,c.add(t);e===`shrub`&&(d.castShadow=!1);let f=l.attributes.position.count;_.push(e=>l.setDrawRange(0,Math.floor(f*q(.55,1,e)/6)*6))}}e.treeCount=d.length;let v=new s2,y=s.fork(`tuft`);for(let e=0;e<6;e++){let e=y.range(0,K),t=y.gauss()*.13,n=y.gauss()*.13,r=.026,i=y.range(.2,.46),a=Math.cos(e)*i*.4,o=Math.sin(e)*i*.4;v.tri([t-Math.sin(e)*r,0,n+Math.cos(e)*r],[t+Math.sin(e)*r,0,n-Math.cos(e)*r],[t+a,i,n+o])}let b=v.build(),x=[];for(let e=0;e<b.attributes.position.count;e++){let t=.55+b.attributes.position.getY(e)*2.9;x.push(t,t,t*.9),b.attributes.normal.setXYZ(e,0,1,0)}b.setAttribute(`color`,new W(x,3));let S=(e,t)=>`{
    vec3 b_ = (modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.)).xyz; float k_ = 1. - smoothstep(${e.toFixed(1)}, ${t.toFixed(1)}, distance(b_, cameraPosition));
    vec3 o_ = swayWind(b_, position.y * .5, fract(b_.x * 3.1 + b_.z * 1.7)); transformed += (transpose(mat3(instanceMatrix)) * o_) / max(.05, dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz)); transformed *= k_; transformed.y *= 1. - uSnow * .55; }`,C=Ev(r,`leaf`,{side:2},{vertexHead:`uniform float uSnow;`,vertexBody:S(48,92)}),w=64e3,T=new tc(b,C,w),E=0;for(let e=0;e<w*4&&E<w;e++){let e=s.range(0,K),n=Math.sqrt(s.next())*64,r=Math.cos(e)*n,i=Math.sin(e)*n;if(!t.inside(r,i,.6))continue;let a=t.groundAt(r,i);if(t.normalAt(r,i)[1]<.86||a>13||!l(r,i,-.15))continue;let o=s.range(.7,1.5)*(1+t.noise.n2(r*.2,i*.2)*.5);p.compose(a6(r,a-.02,i),m.setFromEuler(h.set(0,s.range(0,K),0)),a6(o,o,o)),T.setMatrixAt(E,p),T.setColorAt(E,g.setHSL(.17+s.gauss()*.025+t.noise.n2(r*.05,i*.05)*.03,.46,s.range(.2,.3))),E++}T.count=E,T.receiveShadow=!0,T.name=`grass`,T.frustumCulled=!1,T.layers.set(3),c.add(T),_.push(e=>T.count=Math.round(E*e));let D=new s2,O=[],k=e=>{let t=Math.cos(e),n=Math.sin(e),r=Math.cos(e+.5),i=Math.sin(e+.5),a=Math.cos(e-.5),o=Math.sin(e-.5);D.quad([0,.2,0],[r*.035,.215,i*.035],[t*.075,.23,n*.075],[a*.035,.215,o*.035],[0,1,0]);for(let e=0;e<6;e++)O.push(1,1,1)};for(let e=0;e<5;e++)k(e/5*K);D.tri([-.006,0,0],[.006,0,0],[0,.2,0]);for(let e=0;e<3;e++)O.push(.25,.5,.15);let A=D.build();A.setAttribute(`color`,new W(O,3));let ee=Ev(r,`plain`,{side:2,roughness:.8},{vertexHead:`uniform float uSnow, uNight, uWet;`,vertexBody:`transformed.xz *= step(.19, position.y) * -.75 * max(uNight, uWet * .7) + 1.; ${S(26,60)}`}),j=4200,M=new tc(A,ee,j);E=0;let N=[`#f4e4b0`,`#e8a44a`,`#d9605a`,`#b9a2e0`,`#f2f0ea`,`#7ea0e0`];for(let e=0;e<j*8&&E<j;e++){let e=s.range(0,K),n=Math.sqrt(s.next())*60,r=Math.cos(e)*n,i=Math.sin(e)*n;if(t.noise.n2(r*.11+90,i*.11)<.12||!l(r,i,0))continue;let a=t.groundAt(r,i);if(a>11||t.normalAt(r,i)[1]<.9)continue;let o=s.range(.9,1.7);p.compose(a6(r,a,i),m.setFromEuler(h.set(s.gauss()*.2,s.range(0,K),s.gauss()*.2)),a6(o,o,o)),M.setMatrixAt(E,p),M.setColorAt(E,g.set(N[Math.floor(Math.abs(t.noise.n2(r*.06,i*.06+30))*14)%N.length])),E++}M.count=E,M.name=`flowers`,M.frustumCulled=!1,M.layers.set(3),c.add(M),_.push(e=>M.count=Math.round(E*e));{let e=s.fork(`vine`),r=[],i=[],a=[];for(let t=0;t<80;t++){let n=t/80,o=-n*5.5,s=Math.sin(n*9)*.16*n,c=Math.cos(n*7)*.14*n,l=e.range(0,K),u=.2*(1-n*.55),d=Math.cos(l)*u,f=Math.sin(l)*u,p=[[s,o,c],[s+d*.7-f*.5,o-u*.4,c+f*.7+d*.5],[s+d*1.3,o-u*1.1,c+f*1.3],[s+d*.7+f*.5,o-u*.6,c+f*.7-d*.5]];for(let t of[0,1,2,0,2,3]){r.push(...p[t]),i.push(Math.cos(l)*.8,.5,Math.sin(l)*.8);let n=e.range(.6,1.1);a.push(n,n,n)}}let o=new yo;o.setAttribute(`position`,new W(r,3)),o.setAttribute(`normal`,new W(i,3)),o.setAttribute(`color`,new W(a,3));let l=new tc(o,n.leaf,230);for(let e=0;e<230;e++){let n=s.range(0,K),[r,i]=t.rock(n,s.range(.005,.07)),a=s.range(.5,1.5);p.compose(a6(Math.cos(n)*(r+.12),i+.1,Math.sin(n)*(r+.12)),m.setFromEuler(h.set(0,s.range(0,K),0)),a6(a,a*s.range(.6,1.5),a)),l.setMatrixAt(e,p),l.setColorAt(e,g.set(s.pick([`#5f7d36`,`#73893c`,`#4d6b35`,`#8f7a3a`])))}l.castShadow=!0,l.name=`ivy`,c.add(l)}let te=new s2;for(let e=0;e<9;e++){let t=.35+e/9*(K-.7),n=.35+(e+1)/9*(K-.7);te.tri([0,0,0],[Math.cos(t)*.32,.012,Math.sin(t)*.32],[Math.cos(n)*.32,.012,Math.sin(n)*.32],[0,1,0])}let P=te.build();P.setAttribute(`color`,new W(new Float32Array(P.attributes.position.count*3).fill(1),3));let ne=new tc(P,Ev(r,`plain`,{side:2,roughness:.5}),90);E=0;for(let e=0;e<900&&E<90;e++){let e=J.lake.x+s.range(-11,11),n=J.lake.z+s.range(-8,8),r=t.lakeQ(e,n);if(r>.93||r<.55||t.noise.n2(e*.3,n*.3)<.05)continue;let i=s.range(.5,1.1);p.compose(a6(e,J.lake.y+.02+E*2e-4,n),m.setFromEuler(h.set(0,s.range(0,K),0)),a6(i,i,i)),ne.setMatrixAt(E,p),ne.setColorAt(E,g.set(s.pick([`#55803c`,`#6b8f45`,`#48703c`]))),E++}ne.count=E,ne.renderOrder=1102,ne.name=`lilies`,c.add(ne);let F=new s2;for(let e=0;e<7;e++){let e=s.range(0,K),t=s.gauss()*.16,n=s.gauss()*.16,r=s.range(.6,1.2);F.tri([t-.02,0,n],[t+.02,0,n],[t+Math.cos(e)*.12,r,n+Math.sin(e)*.12])}let re=F.build();re.setAttribute(`color`,new W(new Float32Array(re.attributes.position.count*3).fill(1),3));let ie=new tc(re,Ev(r,`leaf`,{side:2},{sway:.8}),170);E=0;for(let e=0;e<2e3&&E<170;e++){let e=s.range(0,K),n=s.range(.95,1.1),r=J.lake.x+Math.cos(e)*J.lake.rx*n,i=J.lake.z+Math.sin(e)*J.lake.rz*n;if(Math.abs(t.lakeQ(r,i)-1)>.05||t.noise.n2(e*2,4)<-.05)continue;let a=s.range(.7,1.2);p.compose(a6(r,t.groundAt(r,i)-.05,i),m.setFromEuler(h.set(0,e*9,0)),a6(a,a,a)),ie.setMatrixAt(E,p),ie.setColorAt(E,g.set(s.pick([`#8f9a4a`,`#a39c50`,`#74883f`]))),E++}ie.count=E,ie.name=`reeds`,c.add(ie),i.add(c),e.onPreset(e=>_.forEach(t=>t(e.detail)))}var u6=Math.PI/2;function d6(e){let{root:t,mats:n}=e,r=e.rng.fork(`mills`);[J.millA,J.millB,J.millC].forEach((i,a)=>{let o=new Q,s=new n4(e,o,r),c=6.2+a*.5,l=[`#efe3cc`,`#e3cdb0`,`#dfd6c2`][a];o.within(Z(i.x,i.y,i.z,0,Math.atan2(-i.x,-i.z)),()=>{o.add(`stone`,Y([[2,-1.5],[2,.5],[1.85,.6],[1.85,.7],[0,.7]],16),Z(),$.stone),o.add(`plaster`,Y([[1.75,.6],[1.12,c]],16,{crease:.1}),Z(),l);for(let e of[2.4,4.4])o.add(`wood`,u2(q(1.75,1.12,(e-.6)/(c-.6))+.02,.06,24,5),Z(0,e,0),$.timber);for(let e=0;e<8;e++){let t=e/8*K,n=[1.2,3,4.9][e%3],r=q(1.75,1.12,(n+.3-.6)/(c-.6));e&&s.window(Z(Math.sin(t)*r,n,Math.cos(t)*r,-.1,t),.36,.55,{arched:!0})}s.door(Z(0,.7,1.74),.55,1.05,{color:$.navy,steps:4}),o.cyl(`wood`,2.35,2.35,.1,0,2.7,0,`#8f6c4b`,24),s.railing(m2(2.25,14).map(([e,t])=>[e,2.76,t]),{h:.5,gap:.25,closed:!0,key:`wood`,color:$.timber});for(let e=0;e<10;e++){let t=e/10*K;o.beam(`wood`,[Math.cos(t)*2.2,2.66,Math.sin(t)*2.2],[Math.cos(t)*1.5,1.7,Math.sin(t)*1.5],.08,.1,$.timberDark)}s.barrel(1.9,0,1.6,.5),s.crate(-2.1,0,1.3,.45,.4)}),t.add(o.build(n,{name:`mill`}));let u=new H,d=new Q;new n4(e,d,r),u.position.set(i.x,i.y+c,i.z),d.add(`wood`,Y([[1.3,-.1],[1.3,.12],[1.2,.12]],18),Z(),$.timber),d.add(`verdigris`,Y([[1.28,.1],[1.22,.5],[.95,1],[.5,1.35],[.1,1.5],[0,1.5]],16,{crease:.6}),Z(),$.verdigris),d.add(`iron`,X(.16,.16,1.5,12),Z(0,.55,1.1,u6),$.iron),d.ball(`brass`,.08,0,1.6,0,$.brass,8);for(let e of[-1,1])d.beam(`wood`,[e*.4,.9,-.9],[0,.2,-2.9],.07,.07,$.timber);for(let e=0;e<6;e++)d.box(`paint`,.04,.7,.16,0,.55+.05*e,-2-e*.17,`#a8402f`);u.add(d.build(n,{name:`mill-cap`}));let f=new H,p=new Q,m=a===2?5:4,h=4.3;p.add(`brass`,l2(.3,14,9),Z(0,0,.1),$.brass);for(let e=0;e<m;e++)p.within(Z(0,0,0,0,0,e/m*K),()=>{p.beam(`wood`,[0,0,0],[0,h,0],.14,.12,$.timberDark);let e=e=>q(.42,.14,e/h),t=(t,n)=>[t*Math.cos(e(n)),n,-t*Math.sin(e(n))+.02],n=new s2;for(let e=0;e<8;e++){let r=q(.8,h,e/8),i=q(.8,h,(e+1)/8);p.rod(`wood`,t(-.08,i),t(.85,i),.022,$.timber,5),n.quad(t(.06,r),t(.8,r),t(.8,i),t(.06,i),[0,0,1])}for(let e of[.44,.85])p.add(`wood`,d2(Array.from({length:7},(n,r)=>t(e,q(.8,h,r/6))),.022,5),Z(),$.timber);p.add(`fabric`,n.build(),Z(0,0,-.03),[`#f1e6cc`,`#e9c9a0`,`#d7dfd4`][a])});f.add(p.build(n,{name:`sails`})),f.position.set(0,.55,1.85),u.add(f),t.add(u);let g={w:.5,a:r.range(0,6),yaw:0};e.onUpdate((e,t)=>{let n=Math.atan2(-Math.cos(t.windAngle),-Math.sin(t.windAngle)),r=mv(g.yaw,n);g.yaw+=lv(r,-.12,.12)*(1-Math.exp(-e*.9))*2;let i=t.windSpeed*(.82+a*.1)*Math.max(0,Math.cos(r));g.w=pv(g.w,i*1.15,.35,e),g.a+=g.w*e,u.rotation.y=g.yaw,f.rotation.z=-g.a}),a===0&&e.select({id:`mill`,title:`West Rim Mills`,kicker:`Grain, then rope, then rumour`,objects:[u],text:`Each cap turns itself into the wind. When the sails slow, the bakers start kneading by hand and everyone hears about it by evening.`,facts:e=>[[`Wind`,`${(e.windSpeed*6.5).toFixed(1)} m/s`],[`Sails`,`${(g.w*60/K).toFixed(1)} rpm`]],proxy:[{c:[i.x,i.y+5,i.z],s:[5,12,5]}],view:{target:[i.x,i.y+5,i.z],yaw:-.9,pitch:.1,dist:20}})})}function f6(e){let{root:t,mats:n}=e,r=J.blossom,i=new Q,a=new n4(e,i,e.rng.fork(`blossom`)),o=a.rng;i.within(Z(r.x,r.y,r.z),()=>{i.add(`stone`,Y([[0,-1.2],[5.2,-1.2],[5.2,.12],[4.9,.12],[4.9,.3],[4.5,.3],[4.5,.48],[0,.48]],48),Z(),$.stone),i.add(`stone`,Y([[2.9,.4],[3.05,.5],[2.95,.95],[3.1,1.05],[2.75,1.05],[2.7,.5]],40),Z(),$.trim),i.add(`bark`,Y([[2.72,.85],[0,.95]],30),Z(),`#4b3a28`),i.add(`brass`,u2(3,.07,56,7),Z(0,1.07,0),$.brass),i.add(`bark`,d2([[0,.8,0],[.12,1.6,.05],[-.1,2.5,.1],[.05,3.4,0]],.2,8,{radius:e=>1-e*.6}),Z(),`#6b4f38`);for(let e=0;e<9;e++){let t=e/9*K,n=o.range(.7,1.2),r=o.range(3.2,4.4);i.add(`bark`,d2([[0,o.range(2.2,3),0],[Math.cos(t)*n*.5,r-.4,Math.sin(t)*n*.5],[Math.cos(t)*n,r,Math.sin(t)*n]],.05,5),Z(),`#6b4f38`);for(let e=0;e<26;e++){let e=new s2,a=.16;e.quad([-.16,0,0],[0,.03,a*.5],[a,0,0],[0,.03,-.08],[0,1,0]),i.add(`leaf`,e.build(),Z(Math.cos(t)*n+o.gauss()*.34,r+o.gauss()*.26,Math.sin(t)*n+o.gauss()*.34,o.gauss(),o.next()*6,o.gauss()),o.pick([`#f5c6c0`,`#f0aeb0`,`#fbe3d6`,`#e6919a`]))}}i.add(`lamp`,l2(.14,10,7),Z(0,2.7,.3),`#ffb45a`,[.02,0]),a.lampAt(0,2.5,0,1.6,8);for(let e=0;e<8;e++){let t=(e+.5)/8*K;a.bench(Math.cos(t)*4.1,.48,Math.sin(t)*4.1,-t+u6)}}),t.add(i.build(n,{name:`blossom-base`}));let s=[],c=(()=>{let e=new Q,t=(e,t)=>{let n=1.42*Math.sin(Math.PI*(.16+.8*t))**.8,r=e*n,i=Math.sin(t*Math.PI*.95)*1.15-t*t*2.2,a=-e*e*n*.28;return[r,t*5.2,i+a]},r=new s2;for(let e=0;e<12;e++)for(let n=0;n<6;n++)r.quad(t(-1+2*n/6,e/12),t(-1+2*(n+1)/6,e/12),t(-1+2*(n+1)/6,(e+1)/12),t(-1+2*n/6,(e+1)/12),[0,0,1]);e.add(`glass`,r.build(),Z(),`#bfe3d4`);for(let n of[-1,-.5,0,.5,1])e.add(`brass`,d2(Array.from({length:15},(e,r)=>t(n,r/14)),Math.abs(n)===1||!n?.06:.03,6),Z(),$.brass);for(let n of[.02,.2,.4,.6,.8])e.add(`copper`,d2(Array.from({length:9},(e,r)=>t(-1+r/4,n)),.032,5),Z(),$.copper);return e.add(`brass`,X(.13,.13,1.5,12),Z(0,0,0,0,0,u6),$.brass),e.ball(`brass`,.1,...t(0,1),$.brass,8),e.build(n,{name:`petal`})})(),l=new H;l.position.set(r.x,r.y+1.15,r.z),t.add(l);for(let e=0;e<8;e++){let t=new H,n=e?c.clone():c;t.rotation.y=e/8*K,n.position.z=2.85,t.add(n),l.add(t),s.push({p:n,s:new hv(.2,.16+e%3*.012,.42)})}e.onUpdate((e,t)=>{let n=t.weather,r=lv(1-n.rain*1.4-n.snow*1.2-Math.max(0,n.overcast-.5)*.6)*(1-t.night*.82);s.forEach((n,i)=>{n.s.target=q(-.07,1.02,r),n.s.step(e),n.p.rotation.x=n.s.x+Math.sin(t.time*.8+i)*.008*t.windSpeed})}),e.select({id:`blossom`,title:`The Barometer House`,kicker:`Opens for fair weather`,objects:[l],text:`Eight glass petals on sprung hinges, trimmed by mercury columns in the wall. They fold over the last tree carried up from the ground whenever rain, snow or night comes near, and the town plans its washing accordingly.`,facts:e=>[[`Petals`,`${Math.round(lv(s[0].s.x/1.02)*100)}% open`],[`Forecast`,e.weather.rain>.2?`Wet`:e.weather.snow>.2?`Snow`:e.weather.overcast>.4?`Unsettled`:`Fair`]],proxy:[{c:[r.x,r.y+3,r.z],s:[10,7,10]}],view:{target:[r.x,r.y+2.6,r.z],yaw:.8,pitch:.3,dist:21}})}function p6(e){let{root:t,mats:n}=e,r=J.cistern,i=new Q,a=new n4(e,i,e.rng.fork(`cistern`));i.within(Z(r.x,r.y,r.z),()=>{i.add(`stone`,Y([[0,-1.3],[3.1,-1.3],[3.1,.3],[2.8,.3],[2.8,.45],[0,.45]],32),Z(),$.stone);for(let e=0;e<8;e++){let t=e/8*K,n=Math.cos(t)*2.2,r=Math.sin(t)*2.2;i.add(`stone`,Y([[.3,.4],[.3,.6],[.2,.75],[.19,2.8],[.32,3],[.32,3.2]],10),Z(n,0,r),$.trim)}i.add(`stone`,Y([[0,3.15],[2.65,3.15],[2.65,3.5],[2.45,3.6],[0,3.6]],32),Z(),$.stone),i.add(`copper`,Y([[2.3,3.6],[2.4,3.8],[2.4,6.6],[2.3,6.8],[1.9,7.2]],40,{crease:.4}),Z(),`#c98259`);for(let e of[3.95,4.8,5.65,6.5]){i.add(`brass`,Y([[2.38,e-.08],[2.47,e-.08],[2.47,e+.08],[2.38,e+.08]],40),Z(),$.brass);for(let t=0;t<28;t++){let n=t/28*K;i.rivet(`iron`,Math.cos(n)*2.48,e,Math.sin(n)*2.48,.035,$.iron)}}i.add(`verdigris`,Y([[.3,7.1],[1.9,7.25],[3.5,8.1],[3.6,8.2],[3.5,8.18],[1.9,7.4],[.3,7.25],[.3,7.1]],40,{crease:.8}),Z(),$.verdigris);for(let e=0;e<12;e++){let t=e/12*K;i.rod(`brass`,[Math.cos(t)*.4,7.28,Math.sin(t)*.4],[Math.cos(t)*3.5,8.2,Math.sin(t)*3.5],.035,$.brass,5),i.rod(`iron`,[Math.cos(t)*2.35,6.6,Math.sin(t)*2.35],[Math.cos(t)*3.1,7.8,Math.sin(t)*3.1],.035,$.iron,5)}i.box(`paint`,.62,3.1,.12,0,5.2,2.44,$.cream,{b:.03});for(let e=0;e<=10;e++)i.box(`iron`,e%5?.14:.26,.03,.03,-.12,3.8+e*.28,2.52,`#23252b`);i.rod(`brass`,[.16,3.7,2.56],[.16,6.7,2.56],.02,$.brass,6),a.pipeRun([[2.4,4,.4],[3,4,.4],[3,.4,.4],[3,-.8,.4]],.11),a.pipeRun([[-2.4,4,-.4],[-2.9,4,-.4],[-2.9,-.8,-.4]],.11),a.stairs([0,.45,2.7],[0,0,3.6],1.2,{rail:!1})}),t.add(i.build(n,{name:`cistern`}));let o=new Q;o.add(`paint`,p2([[-.1,0],[.12,.13],[.12,-.13]],.06),Z(),`#b02a1c`),o.ball(`copper`,.09,.16,0,0,$.copper,10);let s=o.build(n,{name:`gauge`});s.position.set(r.x,0,r.z+2.58),t.add(s),e.onUpdate((e,t)=>{s.position.y=r.y+3.8+2.8*t.weather.reservoir}),e.select({id:`cistern`,title:`The Rain Ledger`,kicker:`Everything drinks from the sky`,objects:[s],text:`Rain is the only water this city gets. The level on the board is real: rain and snowmelt fill it, the town and the river drain it, and when it runs high the falls at the rim run heavier.`,facts:e=>[[`Level`,`${(e.weather.reservoir*100).toFixed(1)}%`],[`Inflow`,e.weather.rain>.05?`Raining`:e.weather.cover>.1&&e.weather.snow<.5?`Snowmelt`:`None`],[`River flow`,`${Math.round((.65+e.weather.reservoir*.7)*100)}%`]],proxy:[{c:[r.x,r.y+4,r.z],s:[6,9,6],cyl:1}],view:{target:[r.x,r.y+4.4,r.z],yaw:.25,pitch:.12,dist:17}})}function m6(e){let{root:t,mats:n}=e,r=J.satellite,i=new H,a=e.rng.fork(`satellite`),o=e.layout.noise;i.position.set(r.x,r.y,r.z),i.name=`observatory-isle`;let s=(e,t)=>o.fbm2(e*.12+9,t*.12,3)*.7*uv(3,8,Math.hypot(e,t)),c=new gs(n2(e,{radius:11,depth:17,seed:31,top:s}).geometry,n.rock);c.castShadow=c.receiveShadow=!0,i.add(c);let l=new Q,u=new n4(e,l,a);u.lampAt=()=>{},l.within(Z(-3.2,0,-2.4),()=>{l.add(`stone`,Y([[3.4,-1],[3.4,.4],[3.15,.5],[3.15,.6],[0,.6]],32),Z(),$.stone),l.add(`plaster`,Y([[2.75,.5],[2.7,3.6]],32),Z(),`#eadfc8`),l.add(`stone`,Y([[2.7,3.5],[3,3.6],[3,3.85],[2.75,3.95],[0,3.95]],32),Z(),$.trim);for(let e=0;e<7;e++){let t=(e+1)/8*K+.8;u.window(Z(Math.sin(t)*2.73,1.2,Math.cos(t)*2.73,0,t),.55,1.5,{arched:!0,rows:4,data:[.03,0]})}u.door(Z(Math.sin(.8)*2.74,.6,Math.cos(.8)*2.74,0,.8),.7,1.4,{color:$.navy,steps:2});for(let e=0;e<16;e++){let t=e/16*K;l.box(`stone`,.18,.2,.2,Math.cos(t)*2.86,3.42,Math.sin(t)*2.86,$.stone,{ry:-t})}});for(let[e,t,n]of[[5.6,-5.4,.5],[7.2,2.6,1.4],[.6,8.2,2]])u.streetLamp(e,s(e,t),t,n,1.7);u.bench(2,0,7.6,2.9),u.crate(.4,0,-4.6,.5,.4);let d={shrub:[],pine:[],blossom:[]};for(let e=0;e<46;e++){let t=a.range(0,K),n=a.range(6.6,9.8),r=Math.cos(t)*n,i=Math.sin(t)*n;r>4.6&&i>-3&&i<5.4||Math.hypot(r-3.4,i-3.4)<4.1||Math.hypot(r+3.2,i+2.4)<3.9||d[e%9==0?`blossom`:e%5==0?`pine`:`shrub`].push([r,s(r,i)-.08,i])}for(let[e,t]of Object.entries(d))if(t.length){let r=o6(a.fork(e),c6[e]),o=new V,s=new U,c={shrub:1,pine:.62,blossom:.8}[e];for(let[a,l,u]of[[r.bark,n.bark,!0],[r.leaves,n.leaf,!1]]){let n=new tc(a,l,t.length);t.forEach((t,r)=>{let i=c*(.8+r*.37%1*.5);n.setMatrixAt(r,o.copy(Z(t[0],t[1],t[2],0,r*2.4,0,i))),n.setColorAt(r,s.set(u?`#6b4f38`:c6[e].tints[r%c6[e].tints.length]))}),n.castShadow=n.receiveShadow=!0,n.name=`isle:${e}`,i.add(n)}}for(let e=0;e<13;e++)l.box(`wood`,.26,.09,3,6.75+e*.28,1.92,2.4,e%4?`#8f6c4b`:`#7c5b3e`);for(let e of[1.1,3.7]){l.beam(`paint`,[6.6,1.78,e],[10.3,1.78,e],.14,.2,`#33524f`);for(let t of[6.8,8.4,9.9])l.beam(`paint`,[t,s(t,e)-1.2,e],[t,1.75,e],.16,.16,`#33524f`)}u.railing([[6.65,1.97,3.85],[10.25,1.97,3.85],[10.25,1.97,.95],[8.1,1.97,.95]],{h:.62,gap:.3});for(let e=0;e<9;e++)l.box(`wood`,1.1,.07,.34,7.3,1.92-(e+1)*.2,.78-e*.3,`#8f6c4b`);for(let e of[6.78,7.82])l.beam(`paint`,[e,1.84,.95],[e,0,-1.95],.08,.2,`#33524f`);i.add(l.build(n,{name:`observatory`}));let f=new H;f.position.set(-3.2,3.95,-2.4);let p=new Q,m=.3,h=[];for(let e=0;e<=12;e++){let t=e/12*u6;h.push([Math.cos(t)*2.7,Math.sin(t)*2.7])}p.add(`verdigris`,Y(h,40,{start:m,length:K-m*2,crease:.9}),Z(),$.verdigris);for(let e=1;e<12;e++){let t=m+(K-m*2)*e/12;p.add(`brass`,d2(h.map(([e,n])=>[Math.cos(t)*e*1.01,n*1.01,Math.sin(t)*e*1.01]),.035,5),Z(),$.brass)}for(let e of[-1,1])p.add(`brass`,d2(h.map(([t,n])=>[Math.cos(m*e)*t*1.01,n*1.01,Math.sin(m*e)*t*1.01]),.07,6),Z(),$.brass);p.add(`brass`,u2(2.74,.09,48,7),Z(),$.brass),f.add(p.build(n,{name:`dome`}));let g=new H,_=new Q,v=h.map(([e,t])=>[e*1.03,t*1.03]);_.add(`copper`,Y(v,8,{start:-.345,length:m*2.3,crease:.9}),Z(),$.copper),g.add(_.build(n,{name:`shutter`})),f.add(g);let y=new H,b=new Q;b.add(`brass`,Y([[.3,-1.5],[.34,-1.4],[.34,1.1],[.46,1.3],[.46,2.3],[.5,2.35],[.5,2.5],[.4,2.5]],24,{crease:.5}),Z(0,0,0,0,0,-u6),$.brass),b.add(`copper`,u2(.36,.05,22,6),Z(-.4,0,0,0,0,u6),$.copper),b.add(`glass`,X(.4,.4,.04,22),Z(2.4,0,0,0,0,u6),`#cfe6ff`),b.rod(`iron`,[-1.5,0,0],[-1.95,.15,0],.1,$.iron,9),y.add(b.build(n,{name:`telescope`})),y.position.y=.6,f.add(y),i.add(f);let x=new H;x.position.set(3.4,.15,3.4),i.add(x);let S=new Q;S.add(`stone`,Y([[0,-.8],[3.6,-.8],[3.6,.05],[3.4,.1],[3.4,.2],[0,.2]],48),Z(),$.stone),S.add(`brass`,Y([[.5,.2],[.3,.35],[.14,.6],[.12,2.3],[.2,2.4],[0,2.5]],18),Z(),$.brass);for(let e=0;e<12;e++){let t=e/12*K;S.box(`brass`,.4,.03,.06,Math.cos(t)*3.1,.215,Math.sin(t)*3.1,$.brass,{ry:-t})}S.add(`brass`,u2(2.85,.03,72,5),Z(0,.21,0),$.brass),S.add(`glow`,l2(.42,20,13),Z(0,2.75,0),`#ffb24d`),x.add(S.build(n,{name:`orrery-base`}));let C=[[.95,.11,`#c98259`,1.1],[1.4,.17,`#e6cf9a`,1.3],[1.95,.19,`#4f93a8`,1.5],[2.6,.14,`#b5503a`,1.7],[3.3,.36,`#d9b48a`,1.95]].map(([e,t,r,i],a)=>{let o=new H,s=new Q;return r3(s,a%2?`brass`:`copper`,{N:40-a*4,m:.028,width:.05,bore:.1,spokes:5,color:a%2?$.brass:$.copper,m4:Z(0,i-.35,0,-u6)}),s.add(`brass`,d2([[.12,i-.35,0],[e*.7,i-.3,0],[e,i+.1,0],[e,2.62-t,0]],.028,6),Z(),$.brass),s.add(`paint`,l2(t,18,12),Z(e,2.75,0),r),a===4&&s.add(`brass`,Y([[t*1.35,-.015],[t*1.9,-.015],[t*1.9,.015],[t*1.35,.015]],36),Z(e,2.75,0,.4),$.brass),a===2&&s.ball(`plain`,.055,e+.32,2.85,0,`#dcdcd6`,8),o.add(s.build(n,{name:`planet`})),x.add(o),{h:o,w:(e/1.95)**-1.5,p:a*1.9}});t.add(i);let w={open:0,az:0,alt:.6};e.onUpdate((t,n)=>{i.position.y=r.y+Math.sin(n.time*.23+1)*.5,i.rotation.z=Math.sin(n.time*.17)*.006;let a=n.night*(1-n.weather.overcast);w.open=pv(w.open,+(a>.4),.5,t),g.rotation.y=w.open*.68;let o=n.night>.5?e.U.uMoonDir.value:e.U.uSunDir.value,s=Math.atan2(-o.z,o.x);w.az+=mv(w.az,s)*(1-Math.exp(-.25*t)),w.alt=pv(w.alt,lv(Math.asin(lv(o.y,.1,.95)),.2,1.3),.3,t),f.rotation.y=w.az,y.rotation.z=w.alt;for(let e of C)e.h.rotation.y=-(n.time*.16*e.w+e.p)});let T=new lp(`#ffb765`,0,24,1.8);T.position.set(3.4,4.2,3.4),i.add(T),e.onUpdate((e,t)=>{T.intensity=34*t.night}),e.select({id:`observatory`,title:`Quiet Hour Observatory`,kicker:`A smaller island that would not stay put`,objects:[i],text:`It drifted in one winter with nobody aboard and an orrery already running. The five arms keep Kepler’s third law exactly. The telescope follows the moon on clear nights; what it was built to watch for is not written down.`,facts:()=>[[`Dome`,w.open>.5?`Open`:`Shut`],[`Telescope`,`${Math.round(w.alt*180/Math.PI)}° altitude`],[`Orrery law`,`T² = a³`]],parent:i,proxy:[{c:[0,-2,0],s:[20,20,20]}],view:{target:[r.x+1,r.y+2.2,r.z+1],yaw:.75,pitch:.26,dist:24}})}function h6(e){let{root:t,mats:n,layout:r}=e,i=e.rng.fork(`edge`),a=[],o=new Q,s=new n4(e,o,i),c=J.wharf.angle,l=r.rim(c),u=r.groundAt(Math.cos(c)*(l-2.5),Math.sin(c)*(l-2.5)),d=Z(Math.cos(c)*l,0,Math.sin(c)*l,0,u6-c),f=[];o.within(d,()=>{let e=u+.35,t=(e,t,n,r,i)=>{for(let a=0;a<i/.28;a++)o.box(`wood`,r,.08,.25,e,t,n+a*.28,a%4?`#8f6c4b`:`#7c5b3e`);for(let a of[-1,1])o.beam(`iron`,[e+a*r*.42,t-.18,n],[e+a*r*.42,t-.18,n+i],.14,.26,$.iron)};t(0,e,-3.4,4.2,9.4),t(4,e-4.2,.6,3.6,4.6),t(-3.6,e-8.2,.4,3.4,4),s.stairs([2,e-4.16,4.6],[2,e,5.8-8.4+2.2],.9,{solid:!1,key:`wood`,color:`#7d5f44`});for(let[t,n,r]of[[1.9,e,5.6],[-1.9,e,5.6],[5.6,e-4.2,4.6],[2.5,e-4.2,4.6],[-5.1,e-8.2,3.8],[-2.1,e-8.2,3.8]])o.beam(`paint`,[t,n-.2,r-.2],[t*.7,n-5,-2.2],.2,.24,`#33524f`);s.railing([[-2,e+.04,.5],[-2,e+.04,5.9],[2,e+.04,5.9],[2,e+.04,2.6]],{h:.6,gap:.3}),s.railing([[5.7,e-4.16,.6],[5.7,e-4.16,5.1],[2.4,e-4.16,5.1]],{h:.6,gap:.3}),s.railing([[-5.2,e-8.16,.5],[-5.2,e-8.16,4.3],[-2,e-8.16,4.3],[-2,e-8.16,.5]],{h:.6,gap:.3}),o.box(`wood`,2.2,1.5,1.7,-.6,e+.78,-2.6,`#7a6a55`,{b:.02}),o.within(Z(-.6,0,-2.6,0,u6),()=>s.gable(1.7,2.2,e+1.52,.8,$.teal,{wall:`#7a6a55`,wallKey:`wood`})),s.window(Z(-.6,e+.6,-1.74),.7,.5,{data:[.05,0]}),s.streetLamp(1.6,e,5.2,2.4,1.7);for(let[t,n,r,i]of[[-1.5,e,4.8,-.5],[5.2,e-4.2,4,.7],[-4.7,e-8.2,3.2,-.6]])o.within(Z(t,n,r,0,i),()=>{o.cyl(`iron`,.28,.34,.5,0,.25,0,$.iron,14),o.beam(`wood`,[0,.4,0],[0,4.6,5],.17,.17,$.timber),o.rod(`iron`,[0,4.6,5],[0,2.8,-.9],.02,$.iron,4),o.rod(`wood`,[0,.4,0],[0,2.9,-.9],.07,$.timber,6),o.cyl(`brass`,.2,.2,.5,0,.75,-.35,$.brass,12);for(let e of[-1,1])o.beam(`wood`,[0,4.55,4.95],[e*1.5,4.4,5.6],.07,.07,$.timber);f.push(new V().multiplyMatrices(o.frame,Z(0,4.35,5.5)))});for(let t=0;t<7;t++)s.barrel(1.2+t%3*.36-(t>3),e+.04,-1.1+Math.floor(t/3)*.4,.46,t%2?`#5c7f86`:`#80593a`)});for(let r of f){let o=new Q,s=(e,t)=>[(e-.5)*3*(1-t*.35),-t*4.2,Math.sin(e*Math.PI)*Math.sin(t*2.4)*.9];for(let e=0;e<=10;e++)o.add(`fabric`,d2(Array.from({length:9},(t,n)=>s(e/10,n/8)),.018,4,{caps:!1}),Z(),`#d9d2b8`);for(let e=0;e<=12;e++)o.add(`fabric`,d2(Array.from({length:11},(t,n)=>s(n/10,e/12)),.018,4,{caps:!1}),Z(),`#d9d2b8`);for(let e=0;e<=5;e++)o.ball(`copper`,.07,...s(e/5,1),$.copper,7);o.rod(`wood`,s(0,0),s(1,0),.04,$.timber,6);let c=o.build(n,{name:`net`}),l=new H;l.applyMatrix4(r),l.add(c),t.add(l),a.push(l);let u=i.range(0,9);e.onUpdate((e,t)=>{c.rotation.x=Math.sin(t.time*.9+u)*.05*t.windSpeed+.1,c.rotation.z=Math.sin(t.time*.6+u*2)*.04*t.windSpeed,c.position.y=-.9*(.5+.5*Math.sin(t.time*.16+u))})}let p=o.build(n,{name:`wharf`});t.add(p),o=new Q,s=new n4(e,o,i);let m=new B(0,u,2).applyMatrix4(d);e.select({id:`wharf`,title:`Cloud-Fishers’ Wharf`,kicker:`South rim`,objects:[p,...a],text:`Fine mesh combs fog into barrels, a trade older than the river. The catch is sold by altitude: high cloud for tea, low cloud for laundry.`,facts:e=>[[`Nets out`,`3`],[`Catch today`,e.weather.mist>.3?`Heavy`:e.weather.overcast>.4?`Fair`:`Thin`]],proxy:[{c:[m.x,u-2,m.z],s:[11,12,10]}],view:{target:[m.x,u-1,m.z],yaw:.35,pitch:.08,dist:24}});let h=J.workshopCave,g=49.5,_=Z(Math.cos(h.angle)*g,h.y-2.2,Math.sin(h.angle)*g,0,u6-h.angle);o.within(_,()=>{for(let e=0;e<22;e++)o.box(`wood`,6.6,.1,.3,0,0,-3.6+e*.32,e%3?`#7c5b3e`:`#8f6c4b`);for(let e of[-2.8,2.8])o.beam(`wood`,[e,-.1,3],[e*.8,-2.6,-.5],.18,.18,$.timberDark),o.beam(`wood`,[e,0,-3.2],[e,3.4,-3],.2,.2,$.timberDark);o.beam(`wood`,[-3,3.2,-3],[3,3.2,-3],.2,.24,$.timberDark),s.railing([[-3.2,.05,3.2],[-.9,.05,3.2]],{h:.6}),s.railing([[.9,.05,3.2],[3.2,.05,3.2]],{h:.6}),o.box(`wood`,2.6,.12,.8,-1.4,.95,-2.5,$.timber);for(let e of[-2.5,-.3])for(let t of[-2.8,-2.2])o.box(`wood`,.1,.9,.1,e,.48,t,$.timberDark);for(let e=0;e<3;e++)r3(o,e%2?`copper`:`brass`,{N:18+e*6,m:.035,width:.06,bore:.05,spokes:4,color:e%2?$.copper:$.brass,m4:Z(-2.3+e*.95,1.06,-2.5,u6,0,0)});for(let e=0;e<3;e++){o.box(`wood`,2.2,.06,.35,1.9,1+e*.7,-3.1,$.timber);for(let t=0;t<7;t++)i.chance(.6)?o.cyl(i.pick([`copper`,`brass`,`glass`]),.09,.09,i.range(.18,.4),1+t*.3,1.2+e*.7,-3.1,i.pick([$.copper,$.brass,`#9fd0c0`]),9):o.box(`paint`,.1,.34,.24,1+t*.3,1.2+e*.7,-3.1,i.pick($.cloth))}o.add(`lamp`,l2(.15,10,7),Z(-1.2,2.6,-1.6),`#ffb45a`,[0,0]),o.rod(`iron`,[-1.2,2.7,-1.6],[-1.2,3.8,-1.8],.015,$.iron,4),o.add(`glow`,l2(.12,10,7),Z(-1.2,2.6,-1.6),`#ffb45a`),o.box(`paint`,1.5,1.1,.04,-1.5,2.2,-3.25,`#2d4560`);for(let e=0;e<4;e++)o.add(`plain`,u2(.12+e*.1,.008,24,4),Z(-1.5,2.2,-3.2,u6),`#cfe0ec`);s.crate(2.5,.05,1.5,.6,.3),s.barrel(-2.8,.05,1.8,.6),o.rod(`iron`,[0,.05,1],[0,1.1,1],.08,$.iron,8)});let v=new H,y=new Q;v.applyMatrix4(_),y.add(`copper`,Y([[0,-1.3],[.12,-1.1],[.34,-.4],[.4,.2],[.3,.75],[.14,1.05],[.17,1.25],[.1,1.45],[0,1.6]],16,{crease:.9}),Z(0,1.4,1,u6),$.copper),y.add(`brass`,p2([[0,0],[.5,-.5],[.2,-.85],[0,-.7],[-.2,-.85],[-.5,-.5]],.03),Z(0,1.42,-.1,u6),$.brass);for(let e=0;e<5;e++)y.add(`brass`,u2([.2,.34,.4,.36,.24][e],.02,20,5),Z(0,1.4,.35+e*.35,u6),$.brass);v.add(y.build(n,{name:`bird`}));let b=[-1,1].map(e=>{let t=new Q;for(let n=0;n<9;n++){let r=n/8,i=.3+r*1.9,a=q(1.1,.45,r);t.add(n<6?`brass`:`iron`,p2([[-.1,0],[.1,0],[.07,-a],[-.07,-a]],.015),Z(e*i,0,.1,u6,0,0),n<6?$.brass:$.iron)}t.rod(`iron`,[0,0,0],[e*2.2,.05,.1],.035,$.iron,6);let r=t.build(n,{name:`wing`}),i=new H;return i.position.set(e*.3,1.5,1.25),i.add(r),v.add(i),{h:i,s:e}});t.add(v);let x=new lp(`#ff9d4d`,55,16,1.7);x.position.copy(new B(-.6,2.4,-.4).applyMatrix4(_)),t.add(x),e.onUpdate((e,t)=>{let n=Math.max(0,Math.sin(t.time*.35))**3;for(let e of b)e.h.rotation.z=e.s*(.12+.4*n*Math.sin(t.time*3.2));x.intensity=40+16*t.night+2*Math.sin(t.time*7.3)*Math.sin(t.time*3.1)});let S=new B(0,1.8,0).applyMatrix4(_);e.select({id:`workshop`,secret:!0,title:`The Unlisted Workshop`,kicker:`You were not meant to find this`,objects:[v],text:`A room in the cliff that appears on no survey. Someone is building a swallow big enough to carry one person down through the clouds, to see whether there is still a ground. Every so often it tries its wings.`,facts:()=>[[`Wing feathers`,`12 of 18`],[`Builder`,`Declines to say`]],proxy:[{c:[S.x,S.y,S.z],s:[6,5,6]}],view:{target:[S.x,S.y-.2,S.z],yaw:h.angle-u6<0?u6-h.angle:.4,pitch:.04,dist:13}});let C=2.42,[w,T]=[r.rock(C,.42)[0]-3,r.rock(C,.46)[1]+2.5],E=new H;E.position.set(Math.cos(C)*w,T,Math.sin(C)*w);let D=new Q,O=Array.from({length:24},(e,t)=>{let n=t/24*K;return[Math.cos(n)*.62,Math.sin(n)*.62+Math.sign(Math.sin(n))*.55,0]});D.add(`bronze`,d2(O,.21,9,{closed:!0}),Z(),`#8a6a45`),D.box(`bronze`,.16,1.1,.2,0,0,0,`#8a6a45`);let k=D.build(n,{name:`link`}),A=[],ee=E;for(let e=0;e<17;e++){let t=new H;t.position.y=e?-1.95:0;let r=e?k.clone():k;if(r.position.y=-1,r.rotation.y=e%2?u6:0,t.add(r),e===16){r.visible=!1;let e=new Q;e.add(`bronze`,d2(O.slice(2,17),.21,9),Z(0,-1,0,0,0,.4),`#8a6a45`),t.add(e.build(n,{name:`broken-link`}))}ee.add(t),A.push(t),ee=t}let j=new Q;j.add(`iron`,Y([[0,2.6],[1.9,2.6],[1.9,.9],[1.3,.5],[.8,0],[0,0]],20),Z(),$.iron);for(let e=0;e<8;e++){let t=e/8*K;j.rivet(`brass`,Math.cos(t)*1.7,.9,Math.sin(t)*1.7,.14,$.brass)}E.add(j.build(n,{name:`anchor-plate`})),t.add(E),e.onUpdate((e,t)=>{A.forEach((e,n)=>{e.rotation.x=Math.sin(t.time*.42-n*.16)*.006*(1+t.windSpeed*1.5),e.rotation.z=Math.sin(t.time*.31-n*.13+1)*.005*(1+t.windSpeed*1.5)})}),e.select({id:`chain`,title:`The Founders’ Anchor`,kicker:`Snapped, year zero`,objects:[E],text:`Aurelane was once moored to a hill. The last link was cut from above, not below. The city celebrates the day, and never discusses the tool marks.`,facts:()=>[[`Links remaining`,`17`],[`Once reached`,`the ground`]],parent:E,proxy:[{c:[0,-16,0],s:[4,36,4]}],view:{target:[E.position.x,T-14,E.position.z],yaw:-.5,pitch:.02,dist:38}});let M=J.lift,N=r.groundAt(M.x,M.z)+.1,te=e.galleryY;o.within(Z(M.x,N,M.z,0,.35),()=>{o.box(`stone`,3.2,1.2,3.2,0,-.5,0,$.stone,{b:.05});for(let e of[-1,1])for(let t of[-1,1])o.add(`iron`,Y([[.14,.1],[.09,.3],[.07,2.5],[.16,2.7]],10),Z(e*1.1,0,t*1.1),$.iron);for(let e of[0,u6,Math.PI,-u6])o.within(Z(0,0,0,0,e),()=>{o.box(`iron`,2.4,.18,.12,0,2.6,1.1,$.iron),e&&s.railing([[-1.05,.1,1.1],[1.05,.1,1.1]],{h:.8,gap:.16}),o.box(`paint`,1.7,.36,.06,0,2.95,1.16,$.navy);for(let e=0;e<6;e++)o.box(`brass`,.12,.16,.03,-.6+e*.24,2.95,1.2,$.brass)});s.turret(1.6,2.75,1.7,{sides:8,ogee:1}),o.add(`brass`,u2(.5,.06,26,6),Z(0,2.5,0,0,0,u6),$.brass),s.wallLantern(Z(1.1,1.9,1.15))});for(let e of[-.85,.85])for(let t of[-.85,.85])o.beam(`iron`,[M.x+e,te,M.z+t],[M.x+e,-7,M.z+t],.12,.12,$.iron);for(let e=te;e<-8.5;e+=1.5)for(let t of[-.85,.85])o.rod(`iron`,[M.x-.85,e,M.z+t],[M.x+.85,e+1.5,M.z+t],.03,$.iron,4),o.rod(`iron`,[M.x+.85,e,M.z+t],[M.x-.85,e+1.5,M.z+t],.03,$.iron,4);let P=new Q,ne=new n4(e,P,i);P.box(`wood`,1.4,.1,1.4,0,.05,0,`#7c5b3e`),P.box(`verdigris`,1.5,.1,1.5,0,2,0,$.verdigris);for(let e of[-.66,.66])for(let t of[-.66,.66])P.box(`brass`,.07,1.9,.07,e,1.02,t,$.brass);ne.railing([[-.66,.1,-.66],[.66,.1,-.66],[.66,.1,.66],[-.66,.1,.66]],{h:.7,gap:.16,closed:!0}),P.add(`lamp`,l2(.1,9,6),Z(0,1.85,0),`#ffc070`,[0,0]),P.rod(`iron`,[0,2,0],[0,4,0],.03,$.iron,5);let F=P.build(n,{name:`engine-lift`});F.position.set(M.x,N,M.z),t.add(F);let re=0;e.onUpdate(e=>{re=(re+e/46)%1;let t=e=>e*e*e*(e*(e*6-15)+10),n=re<.12?0:re<.5?t((re-.12)/.38):re<.62?1:1-t((re-.62)/.38);F.position.y=q(N,te+.05,n)}),t.add(o.build(n,{name:`edgeworks`}))}var g6=e=>(e.attributes.color||e.setAttribute(`color`,new W(new Float32Array(e.attributes.position.count*3).fill(1),3)),e),_6=(e,t,n)=>{let r=new Q;return t(r),r.build({...e.mats},{name:n}).children[0].geometry};function v6(e){let t=e.tiles,n=new tc(g6(r4()),e.mats.tile,t.length),r=new V,i=new B;t.forEach((e,t)=>{r.compose(e.p,e.q,i.set(e.s,e.s,e.s)),n.setMatrixAt(t,r),n.setColorAt(t,e.c)}),n.castShadow=!1,n.receiveShadow=!0,n.name=`roof-tiles`,n.frustumCulled=!1,e.root.add(n),e.tileCount=t.length,e.tiles=[]}function y6(e){let t=J.tower.y;for(let n=0;n<4;n++){let r=n/4*K+.785;e.flags.push({p:new B(Math.cos(r)*6.36,t+11.9,Math.sin(r)*6.36),w:1.5,h:.7,color:$.cloth[n%2?1:0]})}let n=[],r=[],i=[];for(let e=0;e<=5;e++)for(let t=0;t<=14;t++)if(n.push(t/14,-e/5,0),r.push(t/14,e/5),t<14&&e<5){let n=e*15+t;i.push(n,n+14+1,n+1,n+1,n+14+1,n+14+2)}let a=new yo;a.setAttribute(`position`,new W(n,3)),a.setAttribute(`normal`,new W(n.map((e,t)=>+(t%3==2)),3)),a.setIndex(i),g6(a);let o=new Float32Array(e.flags.length*3);e.flags.forEach((e,t)=>o.set([e.w,e.h,t*1.7],t*3)),a.setAttribute(`aSize`,new bs(o,3));let s=Ev(e.U,`fabric`,{side:2},{vertexHead:`uniform vec3 uWind; attribute vec3 aSize;`,vertexBody:`{ float s = length(uWind.xz) + .001; vec2 d = uWind.xz / s; float lift = smoothstep(.1, 1.1, s), x = position.x * aSize.x, ph = aSize.z;
    float wv = sin(x * 5.2 - uTime * (4. + s * 3.2) + ph) * .5 + sin(x * 2.9 - uTime * (2.6 + s * 2.) + ph * 2. + position.y * 1.4) * .5;
    float amp = (.05 + .09 * lift) * smoothstep(0., .35, position.x) * aSize.x; vec3 side = vec3(-d.y, 0., d.x);
    float run = x * mix(.28, .97, lift), drop = x * mix(.92, .12, lift);
    transformed = vec3(d.x, 0., d.y) * run + side * wv * amp; transformed.y = position.y * aSize.y - drop + wv * amp * .25;
    float sl = cos(x * 5.2 - uTime * (4. + s * 3.2) + ph) * amp * 3.; vNormal = normalize(normalMatrix * (side - vec3(d.x, 0., d.y) * sl)); }`,fragment:`float bd_ = step(.12, vOPos.x) * step(vOPos.x, .24); col = mix(col, vec3(.80, .70, .48), bd_); vec2 e_ = (vec2(vOPos.x, -vOPos.y) - vec2(.6, .5)) * vec2(1.7, 1.); float r_ = length(e_); col = mix(col, vec3(.85, .66, .30), smoothstep(.03, .0, abs(r_ - .27)) + smoothstep(.10, .07, r_));`});s.onBeforeCompile=(t=>(n,r)=>{t(n,r),n.uniforms.uWind=e.U.uWind})(s.onBeforeCompile);let c=new tc(a,s,e.flags.length),l=new V,u=new U;e.flags.forEach((e,t)=>{c.setMatrixAt(t,l.makeTranslation(e.p)),c.setColorAt(t,u.set(e.color))}),c.frustumCulled=!1,c.castShadow=!1,c.name=`flags`,e.root.add(c)}var b6=class{constructor(e,t=150){this.ctx=e,this.N=t;let n=this.rng=e.rng.fork(`people`),{layout:r}=e,i=[`#a8402f`,`#2d4560`,`#3f6b54`,`#7a4a6a`,`#c98f3a`,`#5b6b7a`,`#8a5a38`,`#d8c8a8`,`#3c7a78`],a=_6(e,e=>{let t=(t,n)=>{e.data=[t,0],n()};t(0,()=>{e.add(`plain`,Y([[.085,.3],[.1,.36],[.085,.62],[.1,.7],[.04,.745],[0,.745]],9,{crease:.9}),Z(),`#ffffff`),e.add(`plain`,Y([[.125,.22],[.085,.5]],9),Z(),`#ffffff`)}),t(0,()=>{e.ball(`plain`,.066,0,.81,0,`#e8b898`,9),e.add(`plain`,Y([[.105,.845],[.07,.86],[.064,.935],[0,.95]],9),Z(),`#3a3230`)});for(let n of[-1,1])t(n,()=>{e.box(`plain`,.055,.28,.06,n*.042,.14,0,`#4a4038`),e.box(`plain`,.06,.045,.1,n*.042,.022,.018,`#2a2420`)}),t(-n*.8,()=>{e.box(`plain`,.042,.3,.05,n*.125,.54,0,`#f0f0f0`),e.ball(`plain`,.026,n*.125,.375,0,`#e8b898`,5)})},`person`);this.walk=new bs(new Float32Array(t*2),2),this.walk.setUsage(_t),a.setAttribute(`aWalk`,this.walk),this.mesh=new tc(a,Ev(e.U,`plain`,{roughness:.85},{vertexHead:`attribute vec2 aWalk;`,vertexBody:`{ float piv = position.y > .34 ? .68 : .29; float sw = adata.x * sin(aWalk.x) * .62 * aWalk.y; float c = cos(sw), s = sin(sw); vec2 q = vec2(position.y - piv, position.z); if (adata.x != 0.) { transformed.y = piv + q.x * c - q.y * s; transformed.z = q.x * s + q.y * c; } transformed.y += abs(cos(aWalk.x)) * .022 * aWalk.y; }`}),t),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.name=`people`;let o=_6(e,e=>{let t=[[.34,0]];for(let e=1;e<=6;e++){let n=e/6*(Math.PI/2);t.push([Math.cos(n)*.34,Math.sin(n)*.14])}e.add(`plain`,Y(t,8),Z(0,1.06,0),`#fff`),e.rod(`plain`,[.1,.5,.04],[0,1.2,0],.01,`#4a3a2a`,4)},`umbrella`);this.umb=new tc(o,Ev(e.U,`plain`,{roughness:.6,side:2}),t),this.umb.frustumCulled=!1,this.umb.castShadow=!0,this.umb.name=`umbrellas`;let s=_6(e,e=>{e.data=[.05,0],e.ball(`plain`,.05,.16,.36,.1,`#ffb25a`,7)},`lantern`);this.lan=new tc(s,e.mats.lamp,t),this.lan.frustumCulled=!1,this.lan.name=`hand-lanterns`;let c=new U;this.p=[];let l=r.streets.filter(e=>e.path.length>8);for(let e=0;e<t;e++){this.mesh.setColorAt(e,c.set(n.pick(i)).lerp(new U(`#ffffff`),.12)),this.umb.setColorAt(e,c.set(n.pick($.cloth)));let r={scale:n.range(.82,1.08)*(n.chance(.14)?.68:1),v:n.range(.55,1.05),ph:n.range(0,9),state:`walk`,t:n.range(1,12),side:n.range(-.6,.6),dir:n.chance(.5)?1:-1,yaw:0,sp:0,home:n.next(),inside:0,x:0,y:0,z:0};if(e<t*.74){let e=n.pick(l);r.path=e.path,r.w=e.w,r.s=n.range(0,e.path.length)}else e<t*.9?(r.ring=n.range(6.2,9.4),r.s=n.range(0,K),r.v*=.7):(r.gallery=!0,r.s=n.range(0,K),r.v*=.6,r.home=0);this.p.push(r)}e.root.add(this.mesh,this.umb,this.lan),this.M=new V,this.q=new vn,this.Y=new B(0,1,0),this.v=new B,this.s=new B,this.limit=t,e.onPreset(e=>{this.limit=Math.round(t*(.5+.5*e.detail)),this.mesh.count=this.umb.count=this.lan.count=this.limit})}update(e,t){let{layout:n}=this.ctx,r=t.weather.rain,i=lv(t.night*.72+r*.45+t.weather.snow*.2);for(let a=0;a<this.limit;a++){let o=this.p[a];o.t-=e;let s=!o.gallery&&o.home<i,c;if(o.inside=pv(o.inside,+!!s,1.4,e),o.t<0&&(o.state===`walk`&&this.rng.chance(.6)?(o.state=`idle`,o.t=this.rng.range(1.5,7),o.look=o.yaw+this.rng.range(-1.6,1.6)):(o.state=`walk`,o.t=this.rng.range(5,22),this.rng.chance(.3)&&(o.dir*=-1))),o.sp=pv(o.sp,o.state===`walk`&&o.inside<.5?o.v*(1+r*.35):0,4,e),o.path){o.s+=o.dir*o.sp*e,o.s>o.path.length-.6&&(o.s=o.path.length-.6,o.dir=-1),o.s<.6&&(o.s=.6,o.dir=1);let t=o.path.at(o.s),r=o.path.tangent(o.s),i=Math.hypot(r[0],r[2]),a=o.side*(o.w-.25)+o.dir*.18;o.x=t[0]+-r[2]/i*a,o.z=t[2]+r[0]/i*a,o.y=n.walkHeight(o.x,o.z),c=Math.atan2(r[0]*o.dir,r[2]*o.dir)}else{let t=o.gallery?this.ctx.galleryRadius+o.side*.5:o.ring;o.s+=o.dir*o.sp*e/t,o.x=Math.cos(o.s)*t,o.z=Math.sin(o.s)*t,o.y=o.gallery?this.ctx.galleryY+.03:J.tower.y,c=Math.atan2(-Math.sin(o.s)*o.dir,Math.cos(o.s)*o.dir)}o.state===`idle`&&(c=o.look),o.yaw+=mv(o.yaw,c)*(1-Math.exp(-6*e)),o.ph+=o.sp*e*6.4;let l=o.scale*(1-o.inside);this.M.compose(this.v.set(o.x,o.y,o.z),this.q.setFromAxisAngle(this.Y,o.yaw),this.s.setScalar(Math.max(1e-4,l))),this.mesh.setMatrixAt(a,this.M),this.walk.setXY(a,o.ph,lv(o.sp*1.4));let u=o.gallery?0:uv(.12+o.home*.25,.4+o.home*.25,r);this.M.compose(this.v,this.q,this.s.set(Math.max(1e-4,l*u),Math.max(1e-4,l*(.6+.4*u)),Math.max(1e-4,l*u))),this.umb.setMatrixAt(a,this.M),this.M.compose(this.v,this.q,this.s.setScalar(Math.max(1e-4,l*(o.home>.8||o.gallery?uv(.3,.6,t.night+ +!!o.gallery):0)))),this.lan.setMatrixAt(a,this.M)}this.mesh.instanceMatrix.needsUpdate=this.umb.instanceMatrix.needsUpdate=this.lan.instanceMatrix.needsUpdate=this.walk.needsUpdate=!0,this.umb.visible=r>.1}},x6=class{constructor(e,t=54){this.ctx=e,this.N=t;let n=this.rng=e.rng.fork(`birds`),r=new s2;r.tri([0,0,.34],[-.07,0,-.1],[.07,0,-.1],[0,1,0]).tri([0,0,.34],[-.07,0,-.1],[0,-.07,0],[-1,-1,0]).tri([0,0,.34],[.07,0,-.1],[0,-.07,0],[1,-1,0]).tri([0,0,-.08],[-.1,0,-.34],[0,0,-.2],[0,1,0]).tri([0,0,-.08],[.1,0,-.34],[0,0,-.2],[0,1,0]);for(let e of[-1,1])r.quad([e*.05,0,.14],[e*.36,0,.16],[e*.32,0,-.02],[e*.05,0,-.06],[0,1,0]),r.tri([e*.36,0,.16],[e*.78,0,-.14],[e*.32,0,-.02],[0,1,0]);let i=g6(r.build());this.flap=new bs(new Float32Array(t*2),2),i.setAttribute(`aFlap`,this.flap),this.mesh=new tc(i,Ev(e.U,`plain`,{side:2,roughness:.9},{vertexHead:`attribute vec2 aFlap;`,vertexBody:`{ float w = abs(position.x); float a = sin(aFlap.x - w * 1.6) * aFlap.y; transformed.y += a * w * .9; transformed.x *= 1. - .35 * a * a - (1. - smoothstep(0., .12, aFlap.y)) * .82; }`,defines:{NO_WEATHER:1}}),t),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.name=`birds`,e.root.add(this.mesh),this.p=Array.from({length:t},(e,t)=>({f:t%3,x:n.range(-30,30),y:n.range(24,40),z:n.range(-30,30),vx:n.gauss()*4,vy:0,vz:n.gauss()*4,ph:n.range(0,9),perch:t,rest:0})),this.col=new U,this.p.forEach((e,t)=>this.mesh.setColorAt(t,this.col.set([`#f1ece0`,`#2c3444`,`#f1ece0`][e.f]))),this.M=new V,this.a=new B,this.b=new B,this.o=new pi}update(e,t){e=Math.min(e,.05);let n=t.night>.55||t.weather.rain>.45,r=t.time,i=this.ctx.ships;for(let[t,a]of this.p.entries()){let o=r*(.11+a.f*.03)+a.f*2.1,s=34+a.f*14,c=Math.cos(o)*s,l=Math.sin(o)*s,u=30+a.f*7+Math.sin(r*.2+a.f)*6,d=0,f=0,p=0;if(n){let t=a.perch/this.N*K,n=a.perch%2,r=Math.cos(t)*(n?5.3:3.1),i=Math.sin(t)*(n?5.3:3.1),o=Math.max(Math.abs(Math.cos(t)),Math.abs(Math.sin(t))),s=r/(n?5.3:3.1)/o*(n?4.14:4.1),c=i/(n?5.3:3.1)/o*(n?4.14:4.1),l=J.tower.y+(n?15.95:28.86),u=s-a.x,m=l-a.y,h=c-a.z,g=Math.hypot(u,m,h);if(g<.5||a.rest>.5)a.rest=pv(a.rest,1,5,e),a.x=pv(a.x,s,8,e),a.y=pv(a.y,l,8,e),a.z=pv(a.z,c,8,e),a.vx*=.8,a.vy*=.8,a.vz*=.8;else{let e=Math.min(8,1.5+g*.9);d=(u/g*e-a.vx)*2,f=(m/g*e-a.vy)*2,p=(h/g*e-a.vz)*2}}else{a.rest=pv(a.rest,0,4,e);let t=0,n=0,r=0,o=0,s=0,m=0,h=0;for(let e=0;e<this.N;e++){let i=this.p[e];if(i===a||i.f!==a.f)continue;let c=i.x-a.x,l=i.y-a.y,u=i.z-a.z,g=c*c+l*l+u*u;if(!(g>260)&&(t+=c,n+=l,r+=u,o+=i.vx,s+=i.vy,m+=i.vz,h++,g<4.5)){let e=5/(g+.2);d-=c*e,f-=l*e,p-=u*e}}h&&(d+=t/h*.35+(o/h-a.vx)*.7,f+=n/h*.35+(s/h-a.vy)*.7,p+=r/h*.35+(m/h-a.vz)*.7),d+=(c-a.x)*.16,f+=(u-a.y)*.22,p+=(l-a.z)*.16;for(let e of i){let t=e.g.position,n=a.x-t.x,r=a.y-t.y,i=a.z-t.z,o=Math.hypot(n,r,i);if(o<e.L*.9){let t=(e.L*.9-o)*2.2;d+=n/o*t,f+=r/o*t,p+=i/o*t}}let g=Math.hypot(a.x,a.z);g<8&&a.y<68&&(d+=a.x/(g+.1)*14,p+=a.z/(g+.1)*14)}a.vx+=d*e,a.vy+=f*e,a.vz+=p*e;let m=Math.hypot(a.vx,a.vy,a.vz),h=8.5;m>h&&(a.vx*=h/m,a.vy*=h/m,a.vz*=h/m),a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,a.ph+=e*(9+5*lv(a.vy*.3+.4));let g=.35+.65*uv(-.6,.8,a.vy+Math.sin(r*.7+t)*1.2);this.flap.setXY(t,a.ph,g*(1-a.rest)),this.o.position.set(a.x,a.y,a.z),m>.4&&a.rest<.5?this.o.lookAt(a.x+a.vx,a.y+a.vy,a.z+a.vz):this.o.rotation.set(0,t*2.4,0),this.o.scale.setScalar(1.05-a.rest*.3),this.o.updateMatrix(),this.mesh.setMatrixAt(t,this.o.matrix)}this.mesh.instanceMatrix.needsUpdate=!0,this.flap.needsUpdate=!0}};function S6(e){let{scene:t,U:n}=e,r=new H;r.name=`whale`;let i=e=>5.4*Math.sin(Math.PI*e**.62)**.9*(1-.35*e)+.25,a=[],o=[],s=[],c=new U(`#35505c`),l=new U(`#c9c4b2`);for(let e=0;e<=46;e++)for(let t=0;t<=26;t++){let n=e/46,r=t/26*K,u=i(n),d=Math.sin(r)>0?.78:.95;a.push(Math.cos(r)*u,Math.sin(r)*u*d,(.42-n)*44);let f=uv(.1,-.5,Math.sin(r))*(1-n*.5),p=Math.sin(r)<-.2&&n<.5?.78+.22*Math.abs(Math.sin(r*26)):1,m=c.clone().lerp(l,f).multiplyScalar(p);if(o.push(m.r,m.g,m.b),e<46&&t<26){let n=e*27+t;s.push(n,n+26+1,n+1,n+1,n+26+1,n+26+2)}}let u=new yo;u.setAttribute(`position`,new W(a,3)),u.setAttribute(`color`,new W(o,3)),u.setIndex(s),u.computeVertexNormals();let d=`{ float k = smoothstep(6., -26., position.z); transformed.y += sin(uTime * .85 + position.z * .085) * (0.5 + 4.6 * k * k); }`,f=Ev(n,`bark`,{roughness:.7},{vertexBody:d,defines:{NO_WEATHER:1,NO_LAMPS:1},fragment:`rough = .62; float b_ = smoothstep(.62, .72, nB(vOPos * .12)); col = mix(col, vec3(.55, .52, .44), b_ * .5);`}),p=Ev(n,`brass`,{metalness:1},{vertexBody:d,defines:{NO_WEATHER:1,NO_LAMPS:1}}),m=Ev(n,`glow`,{},{vertexBody:d,defines:{NO_WEATHER:1,NO_LAMPS:1},noShadow:!0});r.add(new gs(u,f));let h=new Q;for(let e of[.2,.34,.5,.66]){let t=i(e);h.add(`brass`,d2(Array.from({length:22},(n,r)=>{let i=q(-.35,Math.PI+.35,r/21);return[Math.cos(i)*t*1.02,Math.sin(i)*t*.79+(Math.sin(i)<0?-.1:.05),(.42-e)*44]}),.2,7),Z(),$.brass);for(let n=0;n<7;n++){let r=q(.1,Math.PI-.1,n/6);h.ball(`brass`,.28,Math.cos(r)*t*1.03,Math.sin(r)*t*.82,(.42-e)*44,$.brass,8)}}for(let e of[-1,1]){h.ball(`glow`,.34,e*i(.13)*.97,.1,12.76,`#ffc070`,10),h.add(`brass`,u2(.46,.1,18,6),Z(e*i(.13)*.96,.1,12.76,0,0,Math.PI/2),$.brass);for(let t=0;t<7;t++){let n=.26+t*.06;h.ball(`glow`,.12,e*i(n)*.98,-.5,(.42-n)*44,`#7fe0d0`,6)}}h.add(`brass`,Y([[.9,0],[.7,.5],[.5,.6],[.5,.2]],14),Z(0,i(.22)*.76,(.42-.22)*44),$.brass),h.add(`skin`,p2([[-.4,0],[1.2,.3],[4.6,-2.2],[7.4,-4.2],[6.9,-2.6],[3.4,.6],[.4,1.3],[-.4,1.2],[-7.4,-4.2],[-6.9,-2.6],[-3.4,.6]].slice(0,7),.5),Z(.1,.2,-24.42,-Math.PI/2,0,0),`#35505c`),h.add(`skin`,p2([[.4,0],[.4,1.3],[-.4,1.3],[-3.4,.6],[-6.9,-2.6],[-7.4,-4.2],[-4.6,-2.2],[-1.2,.3]].reverse(),.5),Z(-.1,.2,-24.42,-Math.PI/2,0,0),`#35505c`),h.add(`skin`,p2([[-1.6,0],[1.4,0],[-1.2,2],[-2,2.2]],.35),Z(0,i(.66)*.72,(.42-.66)*44,0,-Math.PI/2),`#35505c`),r.add(h.build({brass:p,glow:m,skin:f},{name:`whale-plates`,receive:!1}));let g=[-1,1].map(e=>{let t=new Q;t.add(`skin`,p2([[0,1.1],[2.8,.7],[7.6,-2.4],[8.6,-4],[7.2,-3.4],[3,-1.2],[0,-1.2]].map(([t,n])=>[e*t,n])[e>0?`slice`:`reverse`](),.5),Z(0,0,0,-Math.PI/2),`#3c5a66`);let i=new H;return i.position.set(e*4.4,-1.8,7.04),i.add(t.build({skin:Ev(n,`bark`,{},{defines:{NO_WEATHER:1,NO_LAMPS:1}})},{name:`fin`})),r.add(i),{h:i,s:e}});r.traverse(e=>{e.frustumCulled=!1,e.isMesh&&(e.castShadow=!1)}),t.add(r);let _={t:18,on:!1,a:.6,dir:1,blow:0};e.whale={group:r,st:_,call(){_.on||(_.t=0)}};let v=(t,n)=>{let r=_.a+_.dir*q(-.42,.42,t);return n.set(Math.cos(r)*150,-86+64*Math.sin(Math.PI*t)**.9-e.sim.altitude.x*.8,Math.sin(r)*150)},y=new B,b=new B;e.onUpdate((t,n)=>{if(_.t-=t,!_.on&&_.t<=0?(_.on=!0,_.t=46,_.dir=e.rngLive.chance(.5)?1:-1,_.a=e.whaleAngle??e.rngLive.range(0,K),e.whaleAngle=null):_.on&&_.t<=0&&(_.on=!1,_.t=e.rngLive.range(50,95)),r.visible=_.on,!_.on)return;let i=1-_.t/46;v(i,y),v(Math.min(1,i+.01),b),r.position.copy(y),r.up.set(0,1,0),r.lookAt(b);for(let e of g)e.h.rotation.z=e.s*(Math.sin(n.time*.85)*.28-.12);if(_.blow-=t,i>.36&&i<.6&&_.blow<=0){_.blow=.12;let t=new B(0,5.2,8.8).applyMatrix4(r.matrixWorld);e.trail.emit(n.time,t.x,t.y,t.z,e.rngLive.gauss(),7.5,e.rngLive.gauss(),3.2,.5,3.6,[1,1,1],.4)}i>.4&&!_.sung&&(_.sung=!0,e.emit(`whale`,r.position)),i<.1&&(_.sung=!1)}),e.select({id:`whale`,title:`The Old Passenger`,kicker:`Seen most often near dusk`,objects:[r],text:`It wears riveted bands that no living smith remembers fitting, and eleven lamps that somebody keeps lit. It has followed the city for as long as there has been a city.`,facts:()=>[[`Sightings`,`logged, never explained`],[`Length`,`44 m`]],parent:r,proxy:[{c:[0,0,-4],s:[12,12,44]}],view:{follow:r,yaw:1.2,pitch:.16,dist:62}})}function C6(e){let t=e.rng.fork(`lanterns`),n=(t,n,r,i,a)=>{let o=t,s=new Float32Array(n*4);for(let e=0;e<n;e++)s.set(r(e),e*4);o.setAttribute(`aSeed`,new bs(s,4));let c={uRite:{value:0}},l=Ev(e.U,`plain`,{},{vertexHead:`attribute vec4 aSeed; uniform float uRite, uNight; uniform vec3 uWind;`,vertexBody:i,uniforms:c,fragment:a,defines:{NO_WEATHER:1,NO_LAMPS:1},noShadow:!0}),u=l.onBeforeCompile;l.onBeforeCompile=(t,n)=>{u(t,n),t.uniforms.uWind=e.U.uWind};let d=new tc(o,l,n),f=new V;for(let e=0;e<n;e++)d.setMatrixAt(e,f);return d.frustumCulled=!1,{mesh:d,u:c}},r=n(_6(e,e=>{e.add(`plain`,Y([[.12,0],[.2,.12],[.22,.34],[.13,.46],[0,.48]],10,{crease:.9}),Z(),`#ffffff`)},`paper-lantern`),130,()=>{let e=t.range(0,K),n=4.8+t.next()*4;return[Math.cos(e)*n,Math.sin(e)*n,t.next()*.62,t.next()]},`{ float t = clamp((uRite - aSeed.z) / .38, 0., 1.), h = t * (2. - t * .4); vec3 base = vec3(aSeed.x, ${(J.tower.y+1).toFixed(1)}, aSeed.y); base += vec3(uWind.x, 0., uWind.z) * 15. * t * t + vec3(sin(uTime * .5 + aSeed.w * 40.), 0., cos(uTime * .43 + aSeed.w * 31.)) * (.4 + 3. * t); base.xz *= 1. + t * 1.6; base.y += h * 34.; transformed = transformed * smoothstep(0., .04, t) * smoothstep(1., .82, t) * 1.5 + base; }`,`emit += vec3(1., .48, .14) * (2.6 - 4. * clamp(vOPos.y, 0., .45)); col = vec3(.2);`);r.mesh.name=`lantern-rite`,e.root.add(r.mesh);let i=g6(l2(.035,6,4).clone());i.deleteAttribute(`uv`);let{layout:a}=e,o=[];for(let e=0;e<4e3&&o.length<220;e++){let e=t.range(0,K),n=Math.sqrt(t.next())*56,r=Math.cos(e)*n,i=Math.sin(e)*n;(a.lakeQ(r,i)<1.5||a.noise.fbm2(r*.06+50,i*.06,3)>.12)&&a.groundAt(r,i)<11&&a.riverDistance(r,i)>0&&o.push([r,i,a.groundAt(r,i),t.next()])}let s=n(i,o.length,e=>o[e],`{ float s = aSeed.w; vec3 b = vec3(aSeed.x, aSeed.z + .5 + .5 * sin(uTime * .5 + s * 30.), aSeed.y) + vec3(sin(uTime * .37 + s * 50.), 0., cos(uTime * .31 + s * 70.)) * 1.1; float bl = smoothstep(.1, .7, sin(uTime * (1.1 + s) + s * 90.)); transformed = transformed * bl * smoothstep(.45, .8, uNight) * (1. - uRite) + b; }`,`emit += vec3(.75, 1., .28) * 4.;`);s.mesh.name=`fireflies`,s.mesh.layers.set(3),e.root.add(s.mesh),e.onUpdate((e,t)=>{let n=lv((t.hour-18.9)/2.6)*(1-uv(.3,.6,t.weather.rain));r.u.uRite.value=n>.999?0:n,r.mesh.visible=n>0&&n<.999,s.u.uRite.value=Math.max(t.weather.rain,t.weather.snow),s.mesh.visible=t.night>.4})}var w6=(e=0,t=0,n=0)=>new B(e,t,n),T6={orbit:{target:[0,5,0],yaw:.66,pitch:.16,dist:172},aerial:{target:[0,4,0],yaw:.4,pitch:1.02,dist:135},underside:{target:[0,-20,0],yaw:.75,pitch:-.5,dist:88},engine:{target:[3,-24,0],yaw:.62,pitch:-.16,dist:40}},E6=class{constructor(e,t,n){Object.assign(this,{camera:e,dom:t,ctx:n}),this.mode=`orbit`,this.cur={target:w6(...T6.orbit.target),yaw:.66,pitch:.16,dist:172},this.goal={target:this.cur.target.clone(),yaw:.66,pitch:.16,dist:172},this.walk={pos:w6(5,0,30),yaw:Math.PI,pitch:.02,vel:w6(),bob:0},this.follow=null,this.flight=null,this.keys=new Set,this.pointers=new Map,this.fov=34,this.idle=0,this.onUser=()=>{},this.history=[],this.#e()}#e(){let e=this.dom;e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,t=>{e.setPointerCapture(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY,b:t.button,sh:t.shiftKey}),this.moved=0}),e.addEventListener(`pointermove`,e=>{let t=this.pointers.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y,i=[...this.pointers.values()],a=0;if(i.length===2){let n=i[0]===t?i[1]:i[0];a=Math.hypot(e.clientX-n.x,e.clientY-n.y)-Math.hypot(t.x-n.x,t.y-n.y)}t.x=e.clientX,t.y=e.clientY,this.moved+=Math.abs(n)+Math.abs(r),this.moved<4||(this.#t(),i.length===2?(this.zoom(-a*.006),this.pan(n/2,r/2)):t.b===2||t.b===1||t.sh?this.pan(n,r):this.rotate(n,r))});let t=e=>this.pointers.delete(e.pointerId);e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.#t(),this.zoom(lv(e.deltaY,-120,120)*.0011)},{passive:!1}),addEventListener(`blur`,()=>this.keys.clear())}#t(){this.idle=0,this.mode===`tour`?this.onUser():this.flight&&=null}rotate(e,t){this.mode===`ground`?(this.walk.yaw-=e*.0032,this.walk.pitch=lv(this.walk.pitch-t*.0028,-1.2,1.3)):(this.goal.yaw-=e*.0052,this.goal.pitch=lv(this.goal.pitch+t*.0046,-1.45,1.48))}zoom(e){this.mode===`ground`?this.fov=lv(this.fov*Math.exp(e),20,62):this.goal.dist=lv(this.goal.dist*Math.exp(e),this.follow?4:5,420)}pan(e,t){if(this.mode===`ground`)return this.rotate(e,t);this.follow=null;let n=this.cur.dist*Math.tan(this.camera.fov*Math.PI/360)*2/innerHeight,r=this.camera.matrixWorld.elements;this.goal.target.addScaledVector(w6(r[0],r[1],r[2]),-e*n).addScaledVector(w6(r[4],r[5],r[6]),t*n);let i=Math.hypot(this.goal.target.x,this.goal.target.z);i>130&&(this.goal.target.x*=130/i,this.goal.target.z*=130/i),this.goal.target.y=lv(this.goal.target.y,-62,80)}push(){this.history.push({mode:this.mode===`tour`?`orbit`:this.mode,follow:this.follow,goal:{target:this.goal.target.clone(),yaw:this.goal.yaw,pitch:this.goal.pitch,dist:this.goal.dist},walk:{pos:this.walk.pos.clone(),yaw:this.walk.yaw,pitch:this.walk.pitch}}),this.history.length>12&&this.history.shift()}back(){let e=this.history.pop();return e?(e.mode===`ground`?(this.mode=`ground`,this.walk.pos.copy(e.walk.pos),this.walk.yaw=e.walk.yaw,this.walk.pitch=e.walk.pitch,this.#r(2.2)):(this.mode=e.mode,this.flyTo({...e.goal,target:e.goal.target.toArray(),followRef:e.follow},2.4)),!0):!1}setMode(e,t=3){if(this.follow=null,this.mode=e,e===`ground`){let e=this.ctx.layout,n=this.goal.target,r=[5,27.5];if(Math.hypot(n.x,n.z)>4&&e.inside(n.x,n.z,3)&&n.y>-5){let t=1e9;for(let i of e.streets){let e=i.path.nearest(n.x,n.z);e.d<t&&(t=e.d,r=[e.p[0],e.p[2]])}}this.walk.pos.set(r[0],0,r[1]),this.walk.yaw=Math.atan2(r[0],r[1]),this.walk.pitch=.16,this.fov=52,this.#r(t)}else this.fov=34,T6[e]&&this.flyTo(T6[e],t)}flyTo(e,t=2.8){this.follow=e.followRef??(e.follow?{obj:e.follow,yaw:0}:null),this.goal.target.set(...e.target??[0,0,0]),this.goal.pitch=e.pitch,this.goal.dist=e.dist*(this.camera.aspect<1.2?1.2/Math.max(.45,this.camera.aspect):1);let n=this.follow&&e.follow?e.yaw+this.#n(e.follow):e.yaw;this.goal.yaw=this.cur.yaw+mv(this.cur.yaw,n),this.follow&&e.follow?.getWorldPosition(this.goal.target),this.cur.target.copy(this.goal.target),this.cur.yaw=this.goal.yaw,this.cur.pitch=this.goal.pitch,this.cur.dist=this.goal.dist,this.#r(t)}#n(e){let t=w6(0,0,1).transformDirection(e.matrixWorld);return Math.atan2(t.x,t.z)}#r(e){this.flight={t:0,time:e,p:this.camera.position.clone(),q:this.camera.quaternion.clone(),fov:this.camera.fov}}#i(e,t){let n=this.cur,r=Math.cos(n.pitch);e.set(n.target.x+Math.sin(n.yaw)*r*n.dist,n.target.y+Math.sin(n.pitch)*n.dist,n.target.z+Math.cos(n.yaw)*r*n.dist),this.#a(e);let i=new V().lookAt(e,n.target,w6(0,1,0));t.setFromRotationMatrix(i)}#a(e){let t=this.ctx.layout,n=Math.hypot(e.x,e.z);if(n<72){let r=t.inside(e.x,e.z)?t.groundAt(e.x,e.z):-99;if(t.isSolid(e.x,e.y,e.z,1.1)){let i=Math.atan2(e.z,e.x),a=n<29?-10.5:t.rockBottom(i,n)-1.5;e.y=e.y>(r+a)/2?r+1.15:a}else e.y>-3&&e.y<r+1.1&&(e.y=r+1.1)}if(e.y>0&&e.y<63){let t=e.y<15.5?6.6:e.y<24?5.2:e.y<42?5.6:4.6;n<t&&n>.001&&(e.x*=t/n,e.z*=t/n)}}#o(e,t,n){let r=this.walk,i=this.keys,a=this.ctx.layout,o=(i.has(`w`)||i.has(`arrowup`)?1:0)-(i.has(`s`)||i.has(`arrowdown`)?1:0),s=(i.has(`d`)||i.has(`arrowright`)?1:0)-(i.has(`a`)||i.has(`arrowleft`)?1:0),c=(i.has(`shift`)?5.4:2.7)/Math.max(1,Math.hypot(o,s)),l=Math.sin(r.yaw),u=Math.cos(r.yaw);r.vel.x=pv(r.vel.x,(-l*o+u*s)*c,9,e),r.vel.z=pv(r.vel.z,(-u*o-l*s)*c,9,e);let d=(e,t)=>{if(!a.inside(e,t,1.1))return!1;let n=a.walkHeight(e,t);if(n<=a.groundAt(e,t)+.02&&(a.riverDistance(e,t)<.05||a.lakeQ(e,t)<1)||n-a.walkHeight(r.pos.x,r.pos.z)>.55||Math.abs(e)<4.95&&Math.abs(t)<4.95)return!1;for(let n of this.ctx.occupied)if((n.x-e)**2+(n.z-t)**2<(n.r*.82)**2)return(n.x-r.pos.x)**2+(n.z-r.pos.z)**2<(n.r*.82)**2;return!0},f=r.pos.x+r.vel.x*e,p=r.pos.z+r.vel.z*e;d(f,r.pos.z)?r.pos.x=f:r.vel.x=0,d(r.pos.x,p)?r.pos.z=p:r.vel.z=0;let m=Math.hypot(r.vel.x,r.vel.z);r.bob+=m*e*3.4;let h=a.walkHeight(r.pos.x,r.pos.z)+.95;r.pos.y=Math.abs(r.pos.y-h)>3?h:pv(r.pos.y,h,10,e),t.copy(r.pos),t.y+=Math.sin(r.bob*2)*.018*Math.min(1,m)+this.ctx.root.position.y,n.setFromEuler(new Cr(r.pitch,r.yaw,0,`YXZ`))}update(e){let t=this.cur,n=this.goal,r=w6(),i=new vn,a=this.keys;if(this.idle+=e,this.mode===`tour`)return;if(this.mode===`ground`)this.#o(e,r,i);else{let o=(a.has(`d`)||a.has(`arrowright`)?1:0)-(a.has(`a`)||a.has(`arrowleft`)?1:0),s=(a.has(`w`)||a.has(`arrowup`)?1:0)-(a.has(`s`)||a.has(`arrowdown`)?1:0);o||s?(this.idle=0,n.yaw+=o*e*.9,n.pitch=lv(n.pitch+s*e*.7,-1.45,1.48)):this.idle>14&&!this.flight&&(n.yaw+=e*.022*lv((this.idle-14)/6)),this.follow&&(this.follow.obj.getWorldPosition(n.target),t.target.copy(n.target));for(let r of[`x`,`y`,`z`])t.target[r]=pv(t.target[r],n.target[r],7,e);t.yaw=pv(t.yaw,n.yaw,7,e),t.pitch=pv(t.pitch,n.pitch,7,e),t.dist=pv(t.dist,n.dist,6,e),this.#i(r,i)}let o=this.mode===`ground`?this.fov:34,s=this.flight;if(s){s.t=Math.min(1,s.t+e/s.time);let t=dv(s.t),n=s.p.clone().add(r).multiplyScalar(.5),a=Math.hypot(n.x,n.z),c=s.p.distanceTo(r),l=s.p.y>0!=r.y>0,u=l?96:Math.min(60,c*.22)+a;if(l&&a<u){let e=a>8?Math.atan2(n.z,n.x):Math.atan2(r.z+s.p.z+.01,r.x+s.p.x);n.x=Math.cos(e)*u*1.25,n.z=Math.sin(e)*u*1.25}else l||(n.y+=Math.min(14,c*.1)*(r.y>0?1:-.5));let d=1-t;if(r.set(d*d*s.p.x+2*d*t*n.x+t*t*r.x,d*d*s.p.y+2*d*t*n.y+t*t*r.y,d*d*s.p.z+2*d*t*n.z+t*t*r.z),l){let e=new V().lookAt(r,w6(0,q(s.p.y>0?5:-18,this.goal.target.y,t),0),w6(0,1,0)),n=new vn().setFromRotationMatrix(e),a=Math.max(0,Math.sin(t*Math.PI))**.8;i.slerpQuaternions(s.q,i,t).slerp(n,a)}else i.slerpQuaternions(s.q,i,t);o=q(s.fov,o,t),s.t>=1&&(this.flight=null)}this.apply(r,i,o),this.focus=this.mode===`ground`?14:t.dist}apply(e,t,n){let r=this.camera;r.position.copy(e),r.quaternion.copy(t);let i=r.aspect<1&&this.mode!==`ground`?Math.min(60,n/Math.max(.55,r.aspect*.9)):n;Math.abs(r.fov-i)>.001&&(r.fov=i,r.updateProjectionMatrix()),r.updateMatrixWorld()}},eb=e=>new ll(e.map(e=>new B(...e)),!1,`centripetal`),tb=e=>{let t=.22;return(e=lv(e))<t?e*e/(2*t*.78):e>.78?1-(1-e)*(1-e)/(2*t*.78):(e-t/2)/.78},nb=class{constructor(e,t,n){Object.assign(this,{rig:e,ctx:t,app:n}),this.active=!1,this.t=0,this.i=0,this.fade=0,this.onCaption=()=>{},this.onEnd=()=>{};let r=t.layout,i=r.streets[0].path,a=[];for(let e=i.length-1;e>1;e-=4){let t=i.at(e),n=r.railDistance(t[0],t[2]);a.push([t[0],Math.max(r.walkHeight(t[0],t[2])+3.3,q(14.2,0,uv(4,9.5,n))),t[2]])}let o=a.map((e,t)=>{let n=a[Math.min(a.length-1,t+2)];return[n[0],n[1]-.3+t*.35,n[2]]});o[o.length-1]=[0,23,0],o[o.length-2]=[.5,17,3],this.shots=[{title:`Above the weather`,text:`A city that left the ground, and never wrote home.`,dur:15,hour:[5.9,6.7],pos:[[150,-69,178],[138,-50,160],[118,-8,138],[92,32,116]],look:[[0,-30,0],[0,-14,0],[0,4,0],[0,12,0]],fov:[38,32]},{title:`The Meridian`,text:`With no horizon to agree on, they built a noon of their own.`,dur:14,hour:[6.7,7.6],pos:[[44,22,20],[42,30,32],[26,37,45],[4,40,50]],look:[[0,24,0],[0,31,0],[0,34,0],[0,33,0]],fov:[36,30]},{title:`Lantern Street`,text:`Over the line, past the bakers, across the river, up to the bell.`,dur:21,hour:[9.4,10.2],pos:a,look:o,fov:[50,46]},{title:`Aboard the Halcyon`,text:`She leaves exactly late.`,dur:15,hour:[15.4,16.2],ship:`halcyon`,fov:[36,32]},{title:`The Undersong`,text:`Six pistons, two shafts, one slow wheel. Everything above hangs from this.`,dur:18,hour:[16.6,17.1],pos:[[96,6,66],[82,-32,58],[48,-56,38],[25,-43,24],[20.5,-28.5,15.5]],look:[[0,0,0],[0,-14,0],[0,-24,0],[6,-25,0],[9,-23.5,0]],fov:[38,42],engine:!0},{title:`Taken apart`,text:`Thirteen assemblies, each of them necessary.`,dur:20,hour:[17.1,17.5],pos:[[46,-50,40],[52,-52,30],[56,-50,14],[54,-46,-4]],look:[[0,-28,0],[0,-34,0],[0,-35,0],[0,-28,0]],fov:[46,44],explode:!0,engine:!0},{title:`The Old Passenger`,text:`It has followed the city for as long as there has been a city.`,dur:17,hour:[18.1,18.7],pos:[[34,26,66],[40,22,72],[48,17,78]],look:`whale`,fov:[32,28],whale:!0},{title:`Lamps`,text:`One lantern for everyone who stayed below.`,dur:20,hour:[19.6,20.9],pos:[[18,17,30],[34,24,52],[62,34,86],[88,44,118]],look:[[0,18,0],[0,19,0],[0,14,0],[0,10,0]],fov:[42,33]}].map(e=>({...e,posC:e.pos&&eb(e.pos),lookC:Array.isArray(e.look)?eb(e.look):null}))}start(){this.saved={hour:this.app.world.hour,explode:this.ctx.engine.state.target,mode:this.rig.mode===`tour`?`orbit`:this.rig.mode},this.rig.push(),this.rig.mode=`tour`,this.rig.flight=null,this.active=!0,this.i=0,this.t=0,this.fade=1,this.#e()}stop(e=!1){if(!this.active)return;this.active=!1,this.fade=0,this.ctx.engine.state.target=this.saved.explode,this.onCaption(null);let t=this.rig.camera,n=new B(0,0,-1).applyQuaternion(t.quaternion),r=t.position,i=lv(this.rig.focus??60,8,140),a=r.clone().addScaledVector(n,i),o=this.rig.goal,s=this.rig.cur;for(let e of[o,s])e.target.copy(a),e.dist=i,e.pitch=Math.asin(lv(-n.y,-.99,.99)),e.yaw=Math.atan2(-n.x,-n.z);this.rig.mode=`orbit`,this.rig.history.pop(),this.rig.idle=0,e&&this.rig.setMode(`orbit`,5),this.onEnd(e)}next(e=1){this.active&&(this.i=(this.i+e+this.shots.length)%this.shots.length,this.t=0,this.fade=1,this.#e())}#e(){let e=this.shots[this.i];if(this.ctx.engine.state.target=0,e.explode||(this.ctx.engine.state.explode=Math.min(this.ctx.engine.state.explode,0)),e.whale){this.ctx.whaleAngle=.95;let e=this.ctx.whale.st;e.on=!0,e.t=33.12,e.a=.95,e.dir=-1,e.sung=!1}this.onCaption({...e,n:this.i+1,of:this.shots.length})}update(e){if(!this.active)return;let t=this.shots[this.i];if(this.t+=e/t.dur,this.t>=1)return this.i===this.shots.length-1?this.stop(!0):(this.next(),this.update(0));let n=this.t,r=tb(n),i=new B,a=new B,o=.75/t.dur;if(this.fade=1-uv(0,o,n)*uv(1,1-o,n),this.app.world.hour=q(t.hour[0],t.hour[1],r),t.ship){let o=this.ctx.ships.find(e=>e.id===t.ship),s=o.st;n<e*2&&s.docked&&(s.docked=!1,s.s=60,s.v=o.v);let c=o.g.rotation.y+q(2.5,1.05,r),l=q(30,24,Math.sin(r*Math.PI)*.5+.5);a.copy(o.g.position),a.y-=1.2,i.set(a.x+Math.sin(c)*l,a.y+q(7,2.5,r),a.z+Math.cos(c)*l)}else t.posC.getPointAt(r,i),t.look===`whale`?(this.ctx.whale.group.getWorldPosition(a),a.y+=4,this.lw=n<.02||!this.lw?a.clone():this.lw.lerp(a,1-Math.exp(-2*e)),a.copy(this.lw)):t.lookC.getPoint(r,a);t.explode&&(this.ctx.engine.state.target=+(n>.06&&n<.62)),this.rig.focus=i.distanceTo(a),this.rig.apply(i,new vn().setFromRotationMatrix(new V().lookAt(i,a,new B(0,1,0))),q(t.fov[0],t.fov[1],r))}},rb=class{constructor(e,t,n){Object.assign(this,{ctx:e,camera:t,pipeline:n}),this.items=e.selectables,this.ray=new tm,this.current=null,this.hover=null,this.level=0,this.found=new Set,this.parent=new V;let r=new is({side:2}),i=new Tc,a=new Ec(.5,.5,1,28),o=new Ec(.5,.5,1,36,1,!0);for(let e of this.items)e.meshes=e.proxy.map(e=>{let t=new gs(e.ring?o:e.cyl?a:i,r);return t.position.set(...e.c),t.scale.set(...e.s),t.updateMatrix(),t})}pick(e,t){this.ray.setFromCamera({x:e,y:t},this.camera);let n=null,r=1e9;for(let e of this.items){if(e.id===`whale`&&!e.parent.visible)continue;let t=(e.parent??this.ctx.root).matrixWorld;for(let i of e.meshes){i.matrixWorld.multiplyMatrices(t,i.matrix);let a=this.ray.intersectObject(i,!1);a.length&&a[0].distance<r&&(r=a[0].distance,n=e)}}if(!n)return null;let{origin:i,direction:a}=this.ray.ray,o=this.ctx.root.position.y;for(let e=.5;e<r-1;e+=.6)if(this.ctx.layout.isSolid(i.x+a.x*e,i.y+a.y*e-o,i.z+a.z*e,0))return null;return n}select(e){this.current=e,this.pipeline.selection=e?e.objects:[],e&&this.found.add(e.id),this.level=0}update(e){this.level+=(+!!this.current-this.level)*(1-Math.exp(-4*e)),this.pipeline.selectionAmount=this.level}},ib=class{constructor(e){this.ctx=e,this.volume=.6,this.muted=!1,this.ac=null,this.birdT=2,this.tick=0}start(){if(this.ac){this.ac.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ac=new e;this.master=t.createGain(),this.master.gain.value=0;let n=t.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=3,this.master.connect(n).connect(t.destination);let r=t.sampleRate*3,i=(this.noise=t.createBuffer(1,r,t.sampleRate)).getChannelData(0),a=0,o=0,s=0;for(let e=0;e<r;e++){let t=Math.random()*2-1;a=.997*a+t*.03,o=.96*o+t*.08,s=.6*s+t*.2,i[e]=(a+o+s)*.9}for(let e=0;e<4e3;e++){let t=e/4e3;i[e]=i[e]*t+i[r-4e3+e]*(1-t)}let c=t.createBuffer(2,t.sampleRate*2.8,t.sampleRate);for(let e=0;e<2;e++){let t=c.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3.2}this.rev=t.createConvolver(),this.rev.buffer=c;let l=t.createGain();l.gain.value=.35,this.rev.connect(l).connect(this.master),this.wind=this.#t(`bandpass`,380,.5),this.gust=this.#t(`bandpass`,900,1.4),this.rain=this.#t(`highpass`,2600,.3),this.rainLow=this.#t(`bandpass`,700,.4);let u=this.ctx.layout,d=u.outflow.at(u.outflow.length-3);this.fall=this.#t(`bandpass`,620,.35,this.#e(d[0],d[1]-5,d[2],16)),this.brook=this.#t(`bandpass`,1500,.8,this.#e(4,4.4,20.5,7)),this.fall2=this.#t(`bandpass`,560,.35,this.#e(-58,4,-36,14)),this.engPan=this.#e(0,-24,0,22),this.hum=[38,57.2,76.4,114.5].map((e,n)=>{let r=t.createOscillator(),i=t.createGain();return r.type=n?`sine`:`triangle`,r.frequency.value=e,i.gain.value=0,r.connect(i).connect(this.engPan),r.start(),{o:r,g:i,hz:e,k:[.5,.3,.16,.08][n]}}),this.steam=this.#t(`bandpass`,1900,.9,this.engPan),this.shipPans=this.ctx.ships.map((e,n)=>{let r=this.#e(0,0,0,13),i=t.createOscillator(),a=t.createOscillator(),o=t.createGain(),s=t.createBiquadFilter();return i.type=`sawtooth`,a.type=`sawtooth`,i.frequency.value=46+n*17,a.frequency.value=(46+n*17)*1.012,s.type=`lowpass`,s.frequency.value=260,o.gain.value=0,i.connect(s),a.connect(s),s.connect(o).connect(r),i.start(),a.start(),{p:r,g:o,o:i,o2:a,hz:46+n*17}}),this.bellPan=this.#e(0,40,0,40),this.#n()}#e(e,t,n,r){let i=this.ac.createPanner();return i.panningModel=`equalpower`,i.distanceModel=`inverse`,i.refDistance=r,i.rolloffFactor=1.3,i.positionX.value=e,i.positionY.value=t,i.positionZ.value=n,i.connect(this.master),i}#t(e,t,n,r=this.master){let i=this.ac.createBufferSource(),a=this.ac.createBiquadFilter(),o=this.ac.createGain();return i.buffer=this.noise,i.loop=!0,i.playbackRate.value=.9+Math.random()*.2,a.type=e,a.frequency.value=t,a.Q.value=n,o.gain.value=0,i.connect(a).connect(o).connect(r),i.start(0,Math.random()*2),{f:a,g:o}}#n(){this.master.gain.setTargetAtTime(this.muted?0:this.volume*this.volume,this.ac.currentTime,.25)}setVolume(e){this.volume=e,this.ac&&this.#n()}setMuted(e){this.muted=e,this.ac&&this.#n()}#r(e,t,n,r){let i=this.ac.currentTime;e.gain.setValueAtTime(0,i),e.gain.linearRampToValueAtTime(t,i+n),e.gain.exponentialRampToValueAtTime(1e-4,i+n+r)}event(e,t){let n=this.ac;if(!n||this.muted)return;let r=n.currentTime;if(e===`bell`)for(let[e,t,i]of[[.5,.2,7],[1,.3,5],[1.19,.16,3.6],[1.56,.1,2.6],[2,.16,2.2],[2.66,.07,1.4],[3.76,.04,.8]]){let a=n.createOscillator(),o=n.createGain();a.frequency.value=196*e,this.#r(o,t*.5,.004,i),a.connect(o),o.connect(this.bellPan),o.connect(this.rev),a.start(r),a.stop(r+i+.2)}if(e===`whistle`){let e=this.#e(t.x,t.y,t.z,11);for(let t of[587,740,880]){let i=n.createOscillator(),a=n.createGain();i.type=`triangle`,i.frequency.setValueAtTime(t*.97,r),i.frequency.linearRampToValueAtTime(t,r+.12),a.gain.setValueAtTime(0,r),a.gain.linearRampToValueAtTime(.05,r+.06),a.gain.setValueAtTime(.05,r+.5),a.gain.linearRampToValueAtTime(0,r+.85),i.connect(a).connect(e),a.connect(this.rev),i.start(r),i.stop(r+1)}}if(e===`whale`){let e=this.#e(t.x,t.y,t.z,60),i=n.createOscillator(),a=n.createGain();i.type=`sine`,i.frequency.setValueAtTime(92,r),i.frequency.exponentialRampToValueAtTime(168,r+1.8),i.frequency.exponentialRampToValueAtTime(70,r+4.6),a.gain.setValueAtTime(0,r),a.gain.linearRampToValueAtTime(.35,r+1),a.gain.linearRampToValueAtTime(0,r+5),i.connect(a),a.connect(e),a.connect(this.rev),i.start(r),i.stop(r+5.2)}if(e===`select`){let e=n.createOscillator(),t=n.createGain();e.frequency.value=880,this.#r(t,.045,.004,.35),e.connect(t).connect(this.master),t.connect(this.rev),e.start(r),e.stop(r+.5)}}#i(e,t,n){let r=this.ac,i=r.currentTime,a=this.#e(e,t,n,12),o=2+Math.floor(Math.random()*4),s=2300+Math.random()*1500;for(let e=0;e<o;e++){let t=r.createOscillator(),n=r.createGain(),o=i+e*.13;t.frequency.setValueAtTime(s*(1+Math.random()*.2),o),t.frequency.exponentialRampToValueAtTime(s*(.72+Math.random()*.4),o+.09),n.gain.setValueAtTime(0,o),n.gain.linearRampToValueAtTime(.06,o+.015),n.gain.linearRampToValueAtTime(0,o+.1),t.connect(n).connect(a),n.connect(this.rev),t.start(o),t.stop(o+.14)}}update(e,t,n){let r=this.ac;if(!r||r.state!==`running`)return;let i=r.listener,a=n.position,o=n.matrixWorld.elements,s=r.currentTime,c=(e,t)=>e.setTargetAtTime(t,s,.15);i.positionX?(c(i.positionX,a.x),c(i.positionY,a.y),c(i.positionZ,a.z),c(i.forwardX,-o[8]),c(i.forwardY,-o[9]),c(i.forwardZ,-o[10]),c(i.upX,o[4]),c(i.upY,o[5]),c(i.upZ,o[6])):(i.setPosition(a.x,a.y,a.z),i.setOrientation(-o[8],-o[9],-o[10],o[4],o[5],o[6]));let l=t.windSpeed,u=uv(0,60,Math.abs(a.y)),d=uv(0,-20,a.y);c(this.wind.g.gain,.05+.1*l*(.5+u*.5)),c(this.wind.f.frequency,260+190*l+70*Math.sin(t.time*.31)),c(this.gust.g.gain,.02*l*l*(.6+.4*Math.sin(t.time*.53)*Math.sin(t.time*.21))),c(this.rain.g.gain,.16*t.weather.rain*(1-d*.6)),c(this.rainLow.g.gain,.1*t.weather.rain);let f=.65+t.weather.reservoir*.7;c(this.fall.g.gain,.5*f),c(this.fall2.g.gain,.35*f),c(this.brook.g.gain,.3*f);let p=t.engine.speed;for(let e of this.hum)c(e.o.frequency,e.hz*(.6+.4*p)),c(e.g.gain,e.k*.55*lv(p));let m=t.engine.angle(`crankE`)*6/(Math.PI*2),h=Math.floor(m);if(h!==this.tick&&p>.03&&(this.tick=h,this.steam.g.gain.cancelScheduledValues(s),this.steam.g.gain.setValueAtTime(.12*Math.min(1,p),s),this.steam.g.gain.exponentialRampToValueAtTime(.003,s+.2)),this.ctx.ships.forEach((e,t)=>{let n=this.shipPans[t],r=e.g.position;c(n.p.positionX,r.x),c(n.p.positionY,r.y),c(n.p.positionZ,r.z),c(n.g.gain,.1+.14*lv(e.st.v/e.v));let i=.8+.25*lv(e.st.v/e.v);c(n.o.frequency,n.hz*i),c(n.o2.frequency,n.hz*i*1.012)}),this.birdT-=e,this.birdT<0&&(this.birdT=1.5+Math.random()*6,t.night<.4&&t.weather.rain<.3&&t.weather.snow<.4)){let e=Math.random()*6.28,t=15+Math.random()*35;this.#i(Math.cos(e)*t,12,Math.sin(e)*t)}}dispose(){this.ac?.close(),this.ac=null}},ab={hour:16.9,cycling:!0,daySpeed:.04,weather:`clear`,wind:.6,engine:1,timeScale:1,ambience:1,quality:`cinematic`,volume:.6,muted:!1,explode:0,adaptive:!0},ob=class{constructor(e,{seed:t=1887,quality:n}={}){this.canvas=e,this.seed=t,this.settings={...ab,...n?{quality:n}:{}},this.listeners=new Set,this.disposables=[],this.running=!1;let r=this.renderer=new cv({canvas:e,antialias:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1,stencil:!1,depth:!1});r.outputColorSpace=ft,r.toneMapping=0,r.shadowMap.enabled=!0,r.shadowMap.type=1,r.shadowMap.autoUpdate=!1,r.info.autoReset=!1,this.scene=new xi,this.camera=new sp(34,innerWidth/innerHeight,.35,4200),this.world={hour:this.settings.hour,time:0},this.stats={fps:0,ms:0,cpu:0,calls:0,tris:0},this.acc={n:0,t:0,cpu:0},this.times=[]}on(e){return this.listeners.add(e),()=>this.listeners.delete(e)}set(e,t){if(this.settings[e]!==t){this.settings[e]=t,e===`weather`&&this.ctx.weather.set(t),e===`engine`&&(this.ctx.sim.target=t),e===`explode`&&(this.ctx.engine.state.target=t),e===`quality`&&this.applyPreset(t),e===`volume`&&this.sound.setVolume(t),e===`muted`&&this.sound.setMuted(t),e===`adaptive`&&!t&&this.pipeline.setScale(1);for(let n of this.listeners)n(e,t)}}async build(e){let{scene:t,renderer:n,seed:r}=this,i=new H;i.name=`island`,t.add(i);let a=this.ctx={scene:t,root:i,seed:r,rng:new gv(r),rngLive:new gv(r^0x5bd1e995),lamps:[],tiles:[],smoke:[],mist:[],flags:[],occupied:[],selectables:[],updates:[],presetHooks:[],weather:new yy,sim:new e3,onUpdate:e=>a.updates.push(e),onPreset:e=>a.presetHooks.push(e),select:e=>a.selectables.push(e),emit:(e,t)=>this.sound?.event(e,t),own:e=>(this.disposables.push(e),e)},o=[[`Surveying the rock`,()=>{a.layout=new yv(r),a.noiseTex=a.own(bv(r)),a.U=wv(a.noiseTex),a.mats=ey(a.U),this.pipeline=new uy(n,t,this.camera,a.U),a.fxUniforms={tDepth:this.pipeline.cam.tDepth,uNF:this.pipeline.cam.uNF,uFxRes:{value:this.pipeline.size}}}],[`Raising the island`,()=>{e2(a),t2(a)}],[`Filling the river`,()=>{this.water=new i2(a)}],[`Setting the clock`,()=>h3(a)],[`Building the town`,()=>c4(a)],[`Lighting the boilers`,()=>b3(a)],[`Laying track`,()=>{w3(a),function(e){r6(e),i6(e)}(a)}],[`Opening the observatory`,()=>{d6(a),f6(a),p6(a),m6(a),h6(a)}],[`Planting the orchards`,()=>l6(a)],[`Waking everyone up`,()=>{v6(a),y6(a),C6(a),this.people=new b6(a),this.birds=new x6(a),r2(a);for(let e of this.water.fallBases)a.mist.push({x:e.x,y:e.y+8,z:e.z,sx:5,sy:4,n:30,vy:1.6,life:7,s0:4,s1:15,alpha:.16,color:[1,1,1],wind:.5}),a.mist.push({x:e.top[0],y:e.top[1]-3,z:e.top[2],sx:e.w*.6,sy:2,n:14,vy:.2,life:3,s0:.5,s1:3,alpha:.13,color:[1,1,1],wind:.4});let e=new Sy(a,[...a.smoke,...a.mist]);i.add(e.mesh),a.trail=new Sy(a,[],260),t.add(a.trail.mesh),this.precip=new Cy(a),S6(a),this.#e(),this.sky=new oy(n,t,a.U),this.day=new _y,this.sound=new ib(a),this.rig=new E6(this.camera,this.canvas,a),this.tour=new nb(this.rig,a,this),this.picker=new rb(a,this.camera,this.pipeline),this.rig.onUser=()=>this.tour.stop()}],[`Warming the lamps`,async()=>{this.applyPreset(this.settings.quality),this.step(.016),this.rig.update(0),await n.compileAsync(t,this.camera),this.render(.016),this.render(.016)}]];for(let t=0;t<o.length;t++){e?.(t/o.length,o[t][0]),await new Promise(e=>setTimeout(e,16));let n=performance.now();await o[t][1](),(this.buildTimes??=[]).push([o[t][0],Math.round(performance.now()-n)])}e?.(1,`Ready`),addEventListener(`resize`,this.onResize=()=>{this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.pipeline.resize(),this.ctx.fxUniforms.uFxRes.value=this.pipeline.size})}#e(){let e=this.sun=new fp(`#fff`,1);e.castShadow=!0;let t=e.shadow.camera;t.left=-78,t.right=78,t.top=78,t.bottom=-78,t.near=40,t.far=360,e.shadow.bias=-4e-4,e.shadow.normalBias=.09,this.ctx.root.add(e,e.target),e.target.position.set(0,-2,0),this.hemi=new Sf(`#fff`,`#888`,.2),this.scene.add(this.hemi)}applyPreset(e){let t=sy[e];this.pipeline.setPreset(e),this.ctx.fxUniforms.uFxRes.value=this.pipeline.size,this.sun.shadow.mapSize.x!==t.shadow&&(this.sun.shadow.mapSize.set(t.shadow,t.shadow),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null);for(let e of this.ctx.presetHooks)e(t);this.renderer.shadowMap.needsUpdate=!0,this.adapt={bad:0,good:0,cap:1}}step(e){let{ctx:t,settings:n,world:r}=this,i=e*n.timeScale,a=t.U;r.time+=i,n.cycling&&!this.tour?.active&&(r.hour=fv(r.hour+i*n.daySpeed,24));let o=t.weather.step(i),s=this.day.evaluate(r.hour,o,n.ambience),c=r.time,l=.35+Math.sin(c*.013)*.5+Math.sin(c*.031+2)*.22,u=1+.16*Math.sin(c*.37)+.1*Math.sin(c*.83+1),d=n.wind*1.6*o.wind*u;t.sim.step(i,Math.sin(c*.43)*.012*d);let f=Math.floor(r.hour),p=Math.floor(r.hour%1*60),m=this.state={time:c,dt:i,hour:r.hour,clock:`${String(f).padStart(2,`0`)}:${String(p).padStart(2,`0`)}`,stage:my(r.hour),night:s.night,weather:o,windAngle:l,windSpeed:d,engine:t.sim,cycling:n.cycling||this.tour?.active,daySpeed:n.daySpeed,engineLight:1};a.uTime.value=c,a.uWind.value.set(Math.cos(l)*d,0,Math.sin(l)*d),a.uDrift.value.x+=Math.cos(l)*d*i*2.2,a.uDrift.value.y+=Math.sin(l)*d*i*2.2,a.uSnow.value=o.cover,a.uWet.value=o.wet*(1-o.cover),a.uNight.value=Math.max(s.night,o.overcast*o.rain*.42),a.uLate.value=r.hour>12?uv(21.6,24.6,r.hour):uv(5.2,4,r.hour)*(.7+.3*uv(0,2,r.hour)),a.uSunDir.value.copy(s.sun),a.uMoonDir.value.copy(s.moon),a.uLightDir.value.copy(s.light),a.uLightColor.value.copy(s.lightColor).multiplyScalar(s.lightPower),a.uZenith.value.copy(s.c.zenith),a.uMid.value.copy(s.c.mid),a.uHorizon.value.copy(s.c.horizon),a.uGlow.value.copy(s.c.glow),a.uSunDisc.value.copy(s.c.sun),a.uCloudLit.value.copy(s.c.lit),a.uCloudAmb.value.copy(s.c.amb),a.uCloudDeep.value.copy(s.c.deep),a.uOvercast.value=o.overcast,a.uStars.value=s.stars,a.uFogDensity.value=s.fog,a.uCoverage.value=o.coverage,a.uEngineGlow.value=.35+.65*Math.min(1.5,t.sim.speed),a.uAltitude.value=t.sim.altitude.x,this.sun.position.copy(s.light).multiplyScalar(200).add(this.sun.target.position),this.sun.color.copy(s.lightColor),this.sun.intensity=s.lightPower*1.3,this.hemi.color.copy(s.c.mid),this.hemi.groundColor.copy(s.c.lit).lerp(s.c.deep,.35),this.hemi.intensity=.22*n.ambience,this.scene.environmentIntensity=.72*s.env;let h=t.root;h.position.y=Math.sin(c*.31)*.28+Math.sin(c*.17+1)*.2+t.sim.altitude.v*.35,h.rotation.z=Math.sin(c*.21)*.0016*(1+d),h.rotation.x=Math.sin(c*.26+2)*.0014*(1+d),h.updateMatrixWorld();for(let e of t.updates)e(i,m);this.people.update(i,m),this.birds.update(i,m),this.water.update(i,o),this.precip.update(i,o,a.uWind.value,this.camera,(1-s.night)*(1-o.overcast)*.8)}render(e){let{renderer:t,ctx:n,pipeline:r}=this;t.info.reset(),this.frames=(this.frames??0)+1,this.sky.update(e,this.world.hour,n.weather),(this.frames%r.preset.shadowEvery===0||this.frames<4)&&(t.shadowMap.needsUpdate=!0),this.camera.updateMatrixWorld(),this.water.renderReflection(t,this.scene,this.camera),r.focus=pv(r.focus,this.rig.focus??60,5,e),r.dofAmount=this.rig.mode===`ground`?.5:1;let i=n.U,a=lv(1-Math.abs(i.uLightDir.value.y)*1.5),o=1+.35*uv(-4,-22,this.camera.position.y)*(1-this.day.night*.3);this.exposure=pv(this.exposure??this.day.exposure,this.day.exposure*o,2.5,e||1),r.render(e,{exposure:this.exposure,shaftColor:i.uLightColor.value,shaftAmount:(.035+.12*a)*(1-n.weather.overcast*.85)*(this.day.night>.6?.25:1),fade:this.tour.fade}),this.stats.calls=t.info.render.calls,this.stats.tris=t.info.render.triangles,this.stats.geometries=t.info.memory.geometries,this.stats.textures=t.info.memory.textures}start(){this.running=!0;let e=performance.now(),t=n=>{if(!this.running)return;this.raf=requestAnimationFrame(t);let r=(n-e)/1e3;if(e=n,r<=0)return;let i=Math.min(r,.1),a=performance.now();if(this.step(i),this.rig.update(i),this.tour.update(i),this.picker.update(i),this.render(i),this.sound.update(i,this.state,this.camera),this.onFrame?.(i),this.shot){let e=this.shot;this.shot=null,this.canvas.toBlob(e,`image/png`)}let o=this.acc;o.n++,o.t+=r,o.cpu+=performance.now()-a,this.times.push(r*1e3),this.times.length>600&&this.times.shift(),o.t>=.5&&(this.stats.fps=o.n/o.t,this.stats.ms=o.t/o.n*1e3,this.stats.cpu=o.cpu/o.n,this.acc={n:0,t:0,cpu:0},this.#t())};this.raf=requestAnimationFrame(t)}#t(){if(!this.settings.adaptive||document.hidden)return;let e=this.adapt,t=this.stats.ms,n=this.pipeline,r=n.presetId===`performance`?.6:.62;t>19.5?(e.good=0,++e.bad>=3&&n.scale>r&&(e.cap=n.scale,n.setScale(Math.max(r,n.scale*.88)),e.bad=0)):(e.bad=0,t<17.4&&++e.good>=24&&n.scale<Math.min(1,e.cap*.97)&&(n.setScale(Math.min(1,n.scale*1.06)),e.good=0)),this.ctx.fxUniforms.uFxRes.value=n.size}screenshot(){return new Promise(e=>this.shot=e)}reset(){this.tour.stop(),this.picker.select(null),this.rig.history.length=0;for(let[e,t]of Object.entries(ab))this.set(e,t);this.world.hour=ab.hour,this.rig.setMode(`orbit`,2.6)}dispose(){this.running=!1,cancelAnimationFrame(this.raf),removeEventListener(`resize`,this.onResize),this.sound.dispose(),this.sky.dispose(),this.water.dispose(),this.pipeline.dispose();let e=new Set;this.scene.traverse(t=>{t.geometry?.dispose(),t.material&&[t.material].flat().forEach(t=>e.add(t)),t.isInstancedMesh&&t.dispose()}),e.forEach(e=>e.dispose()),this.disposables.forEach(e=>e.dispose()),this.sun.shadow.map?.dispose(),this.renderer.dispose()}},sb={"The City Above the Clouds":`云上之城`,"city-above-the-clouds":`云上之城`,"A living clockwork city, held above the weather by its engine.":`一座活着的发条之城，由引擎托举在风云之上。`,"The floating city. Drag to look around.":`浮空城。拖动可环顾四周。`,"Surveying the rock":`正在勘测岩体`,"Raising the island":`正在托起浮岛`,"Filling the river":`正在注满河流`,"Setting the clock":`正在校准大钟`,"Building the town":`正在建造城镇`,"Lighting the boilers":`正在点燃锅炉`,"Laying track":`正在铺设铁轨`,"Opening the observatory":`正在开启天文台`,"Planting the orchards":`正在栽种果园`,"Waking everyone up":`正在唤醒居民`,"Warming the lamps":`正在预热灯火`,Ready:`准备就绪`,"This browser cannot draw the city":`此浏览器无法绘制这座城市`,"It needs WebGL 2. Update the browser, or turn on hardware acceleration in its settings.":`需要 WebGL 2。请更新浏览器，或在浏览器设置中开启硬件加速。`,"The lamps went out":`灯火熄灭了`,"The graphics driver stopped the picture. Reload the page to light them again.":`显卡驱动中断了画面。重新加载页面即可再次点亮。`,"Something jammed":`有零件卡住了`,"The city could not be built:":`城市未能建成：`,Tools:`工具`,"Grand tour":`全景巡游`,"Leave tour":`结束巡游`,Previous:`上一幕`,Next:`下一幕`,"Mute sound":`静音`,Mute:`静音`,"Save a picture":`保存画面`,"Full screen":`全屏`,"Keyboard shortcuts":`键盘快捷键`,Shortcuts:`快捷键`,"Hide the interface":`隐藏界面`,"Show interface":`显示界面`,Instruments:`控制面板`,Camera:`镜头`,Orbit:`环绕`,Aerial:`俯瞰`,Street:`街道`,Underside:`岛底`,Engine:`引擎`,Airship:`飞艇`,"Pause the day":`暂停昼夜`,"Resume the day":`继续昼夜`,"Pause or resume the day":`暂停或继续昼夜`,"Time of day":`一天中的时刻`,Space:`空格`,Shift:`Shift`,Esc:`Esc`,"Camera modes":`切换镜头`,"Start or stop the tour":`开始或结束巡游`,"Previous or next tour shot":`巡游的上一幕或下一幕`,"Half an hour back or forward":`后退或前进半小时`,"Change the weather":`切换天气`,"Take the engine apart, or rebuild it":`拆解或重新组装引擎`,"Walk in Street view, orbit elsewhere":`街道镜头中行走，其他镜头中环绕`,"Walk faster":`加快步伐`,"Return to the previous view":`返回上一视角`,"Reset the camera":`重置镜头`,Measurements:`性能数据`,"Switch between English and Chinese":`切换中文与英文`,"Drag to look, right-drag to pan, scroll to approach. Click a landmark or a part of the engine to visit it.":`拖动可环顾，按住右键拖动可平移，滚动滚轮可拉近或拉远。点击地标或引擎部件即可前往参观。`,Close:`关闭`,Sky:`天空`,Weather:`天气`,Clear:`晴`,Overcast:`阴`,Rain:`雨`,Snow:`雪`,Thawing:`融雪`,Wind:`风力`,Calm:`无风`,"Length of a day":`一天的时长`,"Environment light":`环境光`,Machine:`机械`,"Engine throttle":`引擎油门`,"Exploded view":`分解视图`,Assembled:`已组装`,Apart:`已拆开`,"Animation speed":`动画速度`,Frozen:`静止`,"Picture and sound":`画面与声音`,Quality:`画质`,Performance:`流畅`,Balanced:`均衡`,Cinematic:`电影级`,"Hold frame rate by lowering resolution":`降低分辨率以稳定帧率`,"Sound volume":`音量`,"Show measurements":`显示性能数据`,"World seed":`世界种子`,Rebuild:`重建`,"Reset camera":`重置镜头`,"Reset everything":`全部重置`,"Frames per second":`每秒帧数`,"Frame time":`帧时间`,"Script time":`脚本时间`,"Draw calls":`绘制调用`,Triangles:`三角形`,"Active objects":`活动对象`,Geometries:`几何体`,Textures:`纹理`,Resolution:`分辨率`,Preset:`画质预设`,"Drag to look. Click a landmark to visit it.":`拖动可环顾四周，点击地标即可前往参观。`,"Weather: clear":`天气：晴`,"Weather: overcast":`天气：阴`,"Weather: rain":`天气：雨`,"Weather: snow":`天气：雪`,"This browser blocked full screen":`浏览器阻止了全屏`,"Everything is back to its first setting":`所有设置已恢复初始状态`,"W A S D to walk, drag to look":`按 W A S D 行走，拖动环顾`,"Press H to bring the interface back":`按 H 键重新显示界面`,"The picture could not be saved":`画面未能保存`,"Picture saved to your downloads":`画面已保存到下载文件夹`,"A light, where there should be rock":`本该是岩石的地方，有一点光`,Midnight:`午夜`,"Moonlit night":`月夜`,"Early dawn":`破晓`,"Golden sunrise":`金色日出`,"Bright morning":`明媚清晨`,Midday:`正午`,"Late afternoon":`午后`,"Golden hour":`黄金时刻`,Sunset:`日落`,"Blue hour":`蓝调时刻`,"Above the weather":`风云之上`,"A city that left the ground, and never wrote home.":`一座离开大地的城市，从未寄过一封家书。`,"The Meridian":`子午塔`,"With no horizon to agree on, they built a noon of their own.":`没有地平线可以参照，他们便造出了自己的正午。`,"Lantern Street":`灯笼街`,"Over the line, past the bakers, across the river, up to the bell.":`越过铁道，经过面包房，跨过河流，直抵钟楼。`,"Aboard the Halcyon":`登上翠鸟号`,"She leaves exactly late.":`她总是分秒不差地晚点。`,"The Undersong":`沉吟引擎`,"Six pistons, two shafts, one slow wheel. Everything above hangs from this.":`六个活塞，两根曲轴，一只缓缓转动的巨轮。上方的一切，全系于此。`,"Taken apart":`拆解`,"Thirteen assemblies, each of them necessary.":`十三组部件，缺一不可。`,"The Old Passenger":`老乘客`,"It has followed the city for as long as there has been a city.":`自从有了这座城，它便一直相随。`,Lamps:`灯火`,"One lantern for everyone who stayed below.":`为每一个留在下方的人，点一盏灯。`,Return:`返回`,"The Meridian Tower":`子午塔`,"Clock, bell and pilot light":`时钟、大钟与引航灯`,"West Rim Mills":`西缘风车`,"Grain, then rope, then rumour":`先磨谷，再搓绳，然后传闲话`,"The Barometer House":`晴雨花房`,"Opens for fair weather":`天气晴好时绽放`,"The Rain Ledger":`雨水账簿`,"Everything drinks from the sky":`万物皆饮天上水`,"Quiet Hour Observatory":`静时天文台`,"A smaller island that would not stay put":`一座不肯安分的小岛`,"Cloud-Fishers’ Wharf":`捕云人码头`,"South rim":`南缘`,"The Unlisted Workshop":`未登记的工坊`,"You were not meant to find this":`你本不该发现这里`,"The Founders’ Anchor":`建城者之锚`,"Snapped, year zero":`断于元年`,"Seen most often near dusk":`多在黄昏时分现身`,"The Orbital Express":`环岛快车`,"One loop, three stops":`一条环线，三个车站`,"The Halcyon":`翠鸟号`,"Passenger liner":`客运飞艇`,"The Barnacle":`藤壶号`,"Cargo hauler":`货运飞艇`,"The Wren":`鹪鹩号`,"Mail courier":`邮政飞艇`,"Harbour Mast":`港口系泊塔`,"East pier":`东码头`,"Suspension frame":`悬挂框架`,"Great wheel":`主齿轮`,"Pressure chambers":`压力锅炉`,"Steam mains":`蒸汽主管`,"Twin cylinder banks":`双列气缸`,"Pistons and connecting rods":`活塞与连杆`,"Crankshafts and flywheels":`曲轴与飞轮`,"Lift shafts and turbines":`升力轴与涡轮`,"Bevel transfer":`锥齿轮传动`,"Engine bed":`引擎底座`,"Main lift rotor":`主升力旋翼`,"Dynamo train":`发电机轮系`,"Pump train":`水泵轮系`,"Local time":`本地时间`,"Pendulum beat":`钟摆节拍`,"Motion work":`走针传动比`,Height:`高度`,Sails:`风帆`,Petals:`花瓣`,Forecast:`预报`,Level:`水位`,Inflow:`来水`,"River flow":`河水流量`,Dome:`穹顶`,Telescope:`望远镜`,"Orrery law":`星象仪定律`,"Nets out":`张开的网`,"Catch today":`今日收成`,"Wing feathers":`翼羽`,Builder:`建造者`,"Links remaining":`剩余链环`,"Once reached":`曾经通往`,Sightings:`目击记录`,Length:`体长`,"Next stop":`下一站`,Speed:`速度`,State:`状态`,Line:`线路全长`,Airspeed:`空速`,Altitude:`海拔`,"Next arrival":`下一班到港`,Teeth:`齿数`,"Pitch radius":`节圆半径`,Pinions:`小齿轮`,Pressure:`压力`,Chambers:`锅炉数`,Bore:`缸径`,"Firing interval":`做功间隔`,Stroke:`行程`,"Rod length":`连杆长度`,"Cylinder 1 at":`一号缸位置`,Throttle:`油门`,"Ratio to main":`与主轴转速比`,Output:`输出`,Lift:`升力`,Stages:`级数`,Dynamo:`发电机`,Train:`轮系`,"Governor arms":`调速器摆臂`,Pump:`水泵`,Cistern:`蓄水塔`,Span:`跨度`,Pedestals:`轴承座`,Springs:`弹簧`,Deflection:`形变量`,"Foundry Halt":`铸造厂站`,"Old Quarter":`老城站`,Lakeside:`湖畔站`,"At platform":`停靠站台`,"Under way":`行进中`,Moored:`已系泊`,"The Halcyon, moored":`翠鸟号，已系泊`,"The Halcyon, inbound":`翠鸟号，正在进港`,"Forecast|Wet":`有雨`,"Forecast|Snow":`有雪`,"Forecast|Unsettled":`多变`,"Forecast|Fair":`晴好`,"Catch today|Heavy":`丰收`,"Catch today|Fair":`尚可`,"Catch today|Thin":`稀少`,"Inflow|Raining":`正在下雨`,"Inflow|Snowmelt":`融雪`,"Inflow|None":`无`,"Dome|Open":`开启`,"Dome|Shut":`关闭`,"Wing feathers|12 of 18":`18 片中已装 12 片`,"Declines to say":`不愿透露`,"the ground":`大地`,"logged, never explained":`有记录，从无解释`,"3 turbine, 1 rotor":`3 级涡轮，1 级旋翼`},cb=`(-?[\\d.,]+)`,lb=[...[[`m`,`米`],[`mm`,`毫米`],[`ms`,`毫秒`],[`s`,`秒`],[`min`,`分钟`],[`m/s`,`米/秒`],[`km/h`,`公里/时`],[`rpm`,`转/分`],[`bar`,`巴`]].map(([e,t])=>[RegExp(`^${cb} ${e}$`),`$1 ${t}`]),[/^(\d+)% open$/,`张开 $1%`],[/^(\d+)% full$/,`蓄水 $1%`],[/^(-?\d+)% of stroke$/,`行程的 $1%`],[/^(\d+)% of weight$/,`自重的 $1%`],[/^(-?\d+)° altitude$/,`仰角 $1°`],[/^(\d+) of (\d+)$/,`第 $1 幕，共 $2 幕`],[/^(.+) \((.+)\)$/,(e,t)=>`${t(e[1])} (${t(e[2])})`]],ub={tower:`升空后的第一年便建起此塔，好让一座没有地平线的城市能对“正午”达成共识。大厅里的主轴直接从引擎通上来；经过表盘下方敞开机室中 15:45 与 12:48 两组齿轮，分针每转十二圈，时针才走完一圈。`,mill:`每座塔帽都会自行转向迎风。风帆一慢下来，面包师就得动手揉面，不到傍晚，全城便都知道了。`,blossom:`八片玻璃花瓣装在弹簧铰链上，由墙内的水银柱调节开合。每当雨、雪或夜色将近，它们便会合拢，护住从大地带上来的最后一棵树，镇上的人也据此安排晾晒衣物。`,cistern:`雨水是这座城市唯一的水源。标尺上的水位是真实的：雨水和融雪将它注满，城镇与河流将它耗去；水位高时，岛缘的瀑布也会更加汹涌。`,observatory:`某个冬天，它独自漂来，岛上空无一人，一台星象仪却已在运转。五根悬臂严格遵循开普勒第三定律。晴朗的夜里，望远镜会追随月亮；至于它当初为守望什么而建，没有任何记载。`,wharf:`细密的网将雾气梳理成水，收进木桶，这门手艺比河流还要古老。收成按海拔出售：高处的云用来沏茶，低处的云用来洗衣。`,workshop:`悬崖中的一间屋子，任何测绘图上都找不到。有人正在建造一只大燕子，大到足以载一个人穿过云层，去看看大地是否还在。每隔一阵，它便会试着扇动翅膀。`,chain:`奥瑞兰曾被锚定在一座山丘上。最后一节链环是从上方而非下方切断的。全城年年庆祝这一天，却从不谈论那些工具留下的痕迹。`,whale:`它身上箍着铆接的铁带，在世的铁匠没有一个记得是谁装上的；还有十一盏灯，总有人让它们一直亮着。自从有了这座城，它便一直相随。`,train:`三号鞍式水箱机车牵引着车厢，沿六十多座石拱环岛而行，穿过山岩，再从弓弦桁架桥上越过湖水的出口。从来没有人需要第二份时刻表。`,halcyon:`她每绕一圈便停靠港口系泊塔，停留的时间刚好够喝一杯茶，然后分秒不差地晚点离开。吊舱里至今还装着压舱板，上面印着地面上某座港口的名字。`,barnacle:`从漂流的礁岩运来云石。它又慢又满身凹痕，却是唯一一艘从未缺席过任何冬天的飞艇。`,wren:`它绕着钟塔盘旋，直到钟声响起，然后降落在邮政局长恰好站着的地方。`,dock:`码头故意造短了一掌宽。旅客要跨过那道缝隙，而这座城市把这一步算作每段旅程的开始。`,"engine-frame":`一圈桁架环，由八根螺旋弹簧悬挂在岩体之下。它承载着整台机器，并把震颤隔绝在上方的街道之外。`,"engine-wheel":`七十二个渐开线轮齿带动三个十八齿的小齿轮，因此主齿轮每转一圈，每根升力轴便反向转动四圈。`,"engine-boilers":`四座铆接锅炉以云石加热，这种矿物在变干时会释放热量。压力随油门变化，但略有滞后，与真实的锅炉一样。`,"engine-steam":`铜制主管将压力从锅炉输送到气缸盖。明亮的脉冲显示出蒸汽流动的方向与快慢。`,"engine-cylinders":`两列气缸，每列三个，缸体两侧均已剖开。每个缸盖在做功冲程时亮起，比相邻的气缸晚 120 度。`,"engine-pistons":`真实的曲柄滑块运动：连杆是刚性的，因此每个活塞在行程底部停留的时间都比在顶部略长。`,"engine-cranks":`两根曲轴转向相反，抵消了大部分振动。飞轮储存的能量，足以让油门的变化在数秒内平稳过渡。`,"engine-lift":`三根带导管的轴。涡轮级将空气沿空腔向下吸入，下方的旋翼再将其推出。升力随转速的平方增长。`,"engine-bevel":`一个四十八齿的冠状锥齿轮与两侧各一个十六齿的小齿轮啮合，以三比一的比例将水平旋转转为竖直旋转。`,"engine-bed":`双箱梁结构，带有轴承座。所有转动的部件都以这一整块铸件为基准对齐。`,"engine-rotor":`最慢也最大的旋翼，与主齿轮固定在同一根轴上。`,"engine-east":`东侧曲轴引出的复合轮系带动发电机，点亮全城；旁边的飞球调速器则由皮带驱动。`,"engine-west":`西侧曲轴带动一根摇梁，把湖水提升到蓄水塔；另有一台皮带驱动的风扇，使空腔内不积蒸汽。`},db=new Set,fb=new Set,pb=document.documentElement.lang.startsWith(`zh`),mb=()=>pb;function hb(e){if(!pb)return e;let t=String(e);if(Object.hasOwn(sb,t))return sb[t];for(let[e,n]of lb){let r=e.exec(t);if(r)return typeof n==`function`?n(r,hb):t.replace(e,n)}return/[A-Za-z]{2,}/.test(t)&&fb.add(t),t}var gb=(e,t)=>pb&&Object.hasOwn(sb,`${e}|${t}`)?sb[`${e}|${t}`]:hb(t);function _b(e,t){return pb?Object.hasOwn(ub,e)?ub[e]:(fb.add(`text:${e}`),t):t}var vb=e=>(db.add(e),()=>db.delete(e));function yb(e){pb=e===`zh`;try{localStorage.setItem(`city-language`,e)}catch{}let t=new URL(location.href);t.searchParams.has(`lang`)&&(t.searchParams.set(`lang`,e),history.replaceState(null,``,t)),bb();for(let t of db)t(e)}function bb(){document.documentElement.lang=pb?`zh-CN`:`en`,document.title=hb(`The City Above the Clouds`),document.querySelector(`meta[name=description]`).content=hb(`A living clockwork city, held above the weather by its engine.`),document.getElementById(`view`).setAttribute(`aria-label`,hb(`The floating city. Drag to look around.`))}var xb=(e,t=document)=>t.querySelector(e),Sb=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.innerHTML=n),r},Cb=e=>`${Math.round(e*100)}%`,wb=e=>`${String(Math.floor(e)).padStart(2,`0`)}:${String(Math.floor(e%1*60)).padStart(2,`0`)}`,Tb={play:`<path d="M6 4.5v11l9-5.5z"/>`,pause:`<path d="M6 4.5h2.8v11H6zM11.2 4.5H14v11h-2.8z"/>`,sound:`<path d="M3 8h3l4-3.5v11L6 12H3z"/><path class="ln" d="M12.6 7.4a4 4 0 0 1 0 5.2M14.8 5.4a7 7 0 0 1 0 9.2"/>`,mute:`<path d="M3 8h3l4-3.5v11L6 12H3z"/><path class="ln" d="m13 8 4 4m0-4-4 4"/>`,full:`<path class="ln" d="M4 7.5V4h3.5M12.5 4H16v3.5M16 12.5V16h-3.5M7.5 16H4v-3.5"/>`,shot:`<path class="ln" d="M3.5 6.5h3L7.7 4.7h4.6l1.2 1.8h3v9h-13z"/><circle class="ln" cx="10" cy="10.7" r="2.6"/>`,hide:`<path class="ln" d="M2.5 10S5.2 5.5 10 5.5 17.5 10 17.5 10 14.8 14.5 10 14.5 2.5 10 2.5 10zM4 16 16 4"/>`,dials:`<path class="ln" d="M3 6h6m4 0h4M3 14h3m4 0h7"/><circle class="ln" cx="11" cy="6" r="1.9"/><circle class="ln" cx="8" cy="14" r="1.9"/>`,help:`<path class="ln" d="M7.6 7.7a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.2.9-1.2 1.8"/><circle cx="10" cy="14.3" r=".9"/>`},Eb=e=>`<svg viewBox="0 0 20 20" aria-hidden="true">${Tb[e]}</svg>`,e8=[[`orbit`,`Orbit`,`1`],[`aerial`,`Aerial`,`2`],[`ground`,`Street`,`3`],[`underside`,`Underside`,`4`],[`engine`,`Engine`,`5`],[`airship`,`Airship`,`6`]],t8=[[`1 – 6`,`Camera modes`],[`T`,`Start or stop the tour`],[`← →`,`Previous or next tour shot`],[`Space`,`Pause or resume the day`],[`[ ]`,`Half an hour back or forward`],[`C`,`Change the weather`],[`X`,`Take the engine apart, or rebuild it`],[`W A S D`,`Walk in Street view, orbit elsewhere`],[`Shift`,`Walk faster`],[`Esc`,`Return to the previous view`],[`R`,`Reset the camera`],[`M`,`Mute`],[`P`,`Save a picture`],[`F`,`Full screen`],[`H`,`Hide the interface`],["`",`Measurements`],[`L`,`Switch between English and Chinese`]],n8=class{constructor(e,t){Object.assign(this,{app:e,host:t}),this.ctx=e.ctx,this.bind=new Map,this.hidden=!1,this.t=0,this.v=new B,this.#e(),this.#n(),e.on(e=>this.sync(e)),e.tour.onCaption=e=>this.caption(e),e.tour.onEnd=()=>this.modeChanged(),e.onFrame=e=>this.frame(e),vb(()=>this.relabel()),this.relabel()}#e(){let e=this.host;e.innerHTML=`
      <header class="mark"><h1>The City Above the Clouds</h1><p><b data-clock></b><span data-stage></span><span data-sky></span></p></header>
      <nav class="tools" aria-label="Tools">
        <button data-act="tour" class="wide"></button><button data-act="lang" class="lang"></button>
        <button data-act="mute" aria-label="Mute sound" title="Mute (M)"></button><button data-act="shot" aria-label="Save a picture" title="Save a picture (P)">${Eb(`shot`)}</button><button data-act="full" aria-label="Full screen" title="Full screen (F)">${Eb(`full`)}</button>
        <button data-act="help" aria-label="Keyboard shortcuts" title="Shortcuts (?)">${Eb(`help`)}</button><button data-act="hide" aria-label="Hide the interface" title="Hide the interface (H)">${Eb(`hide`)}</button><button data-act="panel" aria-label="Instruments" title="Instruments" aria-expanded="false">${Eb(`dials`)}</button>
      </nav>
      <section class="panel" aria-label="Instruments" hidden></section>
      <aside class="info" aria-live="polite" hidden></aside>
      <div class="foot">
        <div class="modes" role="radiogroup" aria-label="Camera"></div>
        <div class="day"><button data-act="cycle" aria-label="Pause the day" title="Pause or resume the day (Space)"></button><div class="track"><canvas width="480" height="1"></canvas><input type="range" min="0" max="24" step="0.01" data-hour aria-label="Time of day"><div class="ticks"><i>00</i><i>06</i><i>12</i><i>18</i><i>24</i></div></div></div>
      </div>
      <div class="caption" hidden><small></small><h2></h2><p></p><span class="cnav"><button data-act="prev">Previous</button><button data-act="next">Next</button><button data-act="stop">Leave tour</button></span></div>
      <div class="labels" aria-hidden="true"></div><div class="stats" hidden></div><div class="hint" hidden></div>
      <dialog class="keys"><h2>Shortcuts</h2><dl>${t8.map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join(``)}</dl><p>Drag to look, right-drag to pan, scroll to approach. Click a landmark or a part of the engine to visit it.</p><button data-act="closehelp">Close</button></dialog>`;let t=xb(`.modes`,e);for(let[e,n,r]of e8){let i=Sb(`button`,``,n);i.dataset.mode=e,i.setAttribute(`role`,`radio`),i.title=`${n} (${r})`,t.append(i)}let n=xb(`.panel`,e),r=e=>{let t=Sb(`div`,`grp`,`<h3>${e}</h3>`);return n.append(t),t},i=(e,t,n,r,i,a,o)=>{let s=Sb(`label`,`row`,`<span>${n}</span><output></output><input type="range" min="${r}" max="${i}" step="${a}">`),c=xb(`input`,s),l=xb(`output`,s);c.dataset.key=t,c.addEventListener(`input`,()=>this.app.set(t,+c.value)),this.bind.set(t,()=>{let e=this.app.settings[t];(document.activeElement!==c||Math.abs(+c.value-e)>a)&&(c.value=e),l.textContent=o(e),c.style.setProperty(`--f`,(lv((e-r)/(i-r))*100).toFixed(1)+`%`)}),e.append(s)},a=(e,t,n,r)=>{let i=Sb(`div`,`row seg`,`<span>${n}</span><div role="radiogroup" aria-label="${n}"></div>`),a=xb(`div`,i);for(let[e,n]of r){let r=Sb(`button`,``,n);r.dataset[t]=e,r.setAttribute(`role`,`radio`),r.onclick=()=>this.app.set(t,e),a.append(r)}this.bind.set(t,()=>{for(let e of a.children)e.setAttribute(`aria-checked`,e.dataset[t]===String(this.app.settings[t]))}),e.append(i)},o=(e,t,n)=>{let r=Sb(`label`,`row tog`,`<span>${n}</span><input type="checkbox" role="switch">`),i=xb(`input`,r);i.dataset.key=t,i.onchange=()=>this.app.set(t,i.checked),this.bind.set(t,()=>{i.checked=!!this.app.settings[t]}),e.append(r)},s=r(`Sky`);a(s,`weather`,`Weather`,[[`clear`,`Clear`],[`overcast`,`Overcast`],[`rain`,`Rain`],[`snow`,`Snow`]]),i(s,`wind`,`Wind`,0,1.6,.01,e=>hb(e<.05?`Calm`:`${(e*1.6*6.5).toFixed(1)} m/s`)),i(s,`daySpeed`,`Length of a day`,.01,1,.01,e=>{let t=24/e;return hb(t>=90?`${(t/60).toFixed(+(t<600))} min`:`${t.toFixed(0)} s`)}),i(s,`ambience`,`Environment light`,.3,1.7,.01,Cb),s=r(`Machine`),i(s,`engine`,`Engine throttle`,0,1.6,.01,Cb),i(s,`explode`,`Exploded view`,0,1,.01,e=>hb(e===0?`Assembled`:e===1?`Apart`:Cb(e))),i(s,`timeScale`,`Animation speed`,0,3,.05,e=>hb(e===0?`Frozen`:`${e.toFixed(2)}×`)),s=r(`Picture and sound`),a(s,`quality`,`Quality`,Object.entries(sy).map(([e,t])=>[e,t.label])),o(s,`adaptive`,`Hold frame rate by lowering resolution`),i(s,`volume`,`Sound volume`,0,1,.01,Cb);let c=Sb(`label`,`row tog`,`<span>Show measurements</span><input type="checkbox" role="switch" data-stats>`);xb(`input`,c).onchange=e=>this.showStats(e.target.checked),s.append(c);let l=Sb(`form`,`row seed`,`<span>World seed</span><input type="number" min="1" max="999999" value="${this.app.seed}" aria-label="World seed"><button>Rebuild</button>`);l.onsubmit=e=>{e.preventDefault();let t=new URL(location.href);t.searchParams.set(`seed`,Math.max(1,Math.floor(+xb(`input`,l).value||1887))),location.href=t},s.append(l);let u=Sb(`div`,`ends`,`<button data-act="resetview">Reset camera</button><button data-act="reset">Reset everything</button>`);n.append(u);let d=xb(`.track canvas`,e).getContext(`2d`),f=new _y,p=new yy;for(let e=0;e<480;e++)f.evaluate(e/480*24,p),d.fillStyle=f.c.horizon.clone().lerp(f.c.mid,.45).multiplyScalar(.9*f.exposure).getStyle(),d.fillRect(e,0,1,1);let m=xb(`.labels`,e);this.labels=this.ctx.engine.labels.map(e=>{let t=Sb(`span`,``,v3[e.id].title);return m.append(t),{...e,e:t}}),this.hour=xb(`[data-hour]`,e),this.hour.addEventListener(`input`,()=>{this.app.tour.active&&this.app.tour.stop(),this.app.world.hour=fv(+this.hour.value,23.999)}),this.#t()}#t(){this.fixed=[];let e=document.createTreeWalker(this.host,NodeFilter.SHOW_TEXT);for(;e.nextNode();){let t=e.currentNode,n=t.data.trim();/[A-Za-z]/.test(n)&&this.fixed.push([n,e=>{t.data=e}])}for(let e of this.host.querySelectorAll(`[title], [aria-label]`))for(let t of[`title`,`aria-label`]){let n=e.getAttribute(t);n&&this.fixed.push([n,n=>e.setAttribute(t,n)])}}relabel(){let e=this.host,t=xb(`[data-act=lang]`,e),n=this.app.picker.current;for(let[e,t]of this.fixed)t(hb(e));t.textContent=mb()?`EN`:`中文`,t.lang=mb()?`en`:`zh-CN`,t.title=mb()?`Switch to English (L)`:`切换到中文 (L)`,t.setAttribute(`aria-label`,t.title),this.restore&&(this.restore.textContent=hb(`Show interface`)),this.message&&(xb(`.hint`,e).textContent=hb(this.message)),this.hover(null),xb(`.stats`,e).textContent=``,this.lastClock=this.lastSky=this.facts=null,this.statT=0,n&&this.#r(n),this.shown&&this.#i(this.shown),this.sync(),this.modeChanged(),this.app.state&&this.frame(1)}#n(){let e=this.app,t=this.host,n=e.canvas;t.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(t.dataset.mode?this.mode(t.dataset.mode):t.dataset.act&&this.act(t.dataset.act))});let r=()=>{e.sound.start(),xb(`.hint`,t).classList.add(`gone`)};addEventListener(`pointerdown`,r,{once:!0}),addEventListener(`keydown`,r,{once:!0});let i=null;n.addEventListener(`pointerdown`,e=>{i=[e.clientX,e.clientY,e.button],document.activeElement!==document.body&&document.activeElement.blur()}),n.addEventListener(`pointerup`,t=>{if(!i||i[2]!==0||Math.hypot(t.clientX-i[0],t.clientY-i[1])>5)return;if(e.tour.active)return e.tour.stop();let n=e.picker.pick(t.clientX/innerWidth*2-1,1-t.clientY/innerHeight*2);n?this.visit(n):e.picker.current&&this.close()});let a=0;n.addEventListener(`pointermove`,t=>{let r=performance.now();if(t.buttons||r-a<90||e.tour.active||t.pointerType===`touch`)return;a=r;let i=e.picker.pick(t.clientX/innerWidth*2-1,1-t.clientY/innerHeight*2);n.style.cursor=i?`pointer`:``,n.title=``,this.hover(i,t.clientX,t.clientY)}),n.addEventListener(`pointerleave`,()=>this.hover(null)),addEventListener(`keydown`,e=>this.key(e)),addEventListener(`keyup`,t=>e.rig.keys.delete(t.key.toLowerCase())),document.addEventListener(`fullscreenchange`,()=>xb(`[data-act=full]`,t).setAttribute(`aria-pressed`,!!document.fullscreenElement)),xb(`.keys`,t).addEventListener(`click`,e=>{e.target===e.currentTarget&&e.currentTarget.close()})}key(e){let t=e.key.toLowerCase(),n=this.app,r=document.activeElement;if(r?.type===`number`||e.ctrlKey||e.metaKey||e.altKey||xb(`.keys`,this.host).open)return;let i=r?.type===`range`;if(n.tour.active&&(t===`arrowright`||t===`arrowleft`)){n.tour.next(t===`arrowright`?1:-1),e.preventDefault();return}if([`w`,`a`,`s`,`d`,`shift`].includes(t)||t.startsWith(`arrow`)&&!i){n.tour.active&&t!==`shift`&&n.tour.stop(),n.rig.keys.add(t),t.startsWith(`arrow`)&&e.preventDefault();return}if(e.repeat&&t!==`[`&&t!==`]`||t===` `&&r?.tagName===`BUTTON`)return;let a=e8.find(e=>e[2]===t);if(a)return this.mode(a[0]);let o={t:`tour`," ":`cycle`,c:`weather`,x:`explode`,escape:`back`,r:`resetview`,m:`mute`,p:`shot`,f:`full`,h:`hide`,"`":`stats`,l:`lang`,"?":`help`,"/":`help`}[t];o?(e.preventDefault(),this.act(o)):(t===`[`||t===`]`)&&(n.tour.active&&n.tour.stop(),n.world.hour=fv(n.world.hour+(t===`]`?.5:-.5),24))}act(e){let t=this.app,n=this.host,r=t.settings;switch(e){case`tour`:t.tour.active?t.tour.stop():(this.close(!1),t.tour.start()),this.modeChanged();break;case`stop`:t.tour.stop();break;case`next`:t.tour.next(1);break;case`prev`:t.tour.next(-1);break;case`cycle`:t.set(`cycling`,!r.cycling);break;case`weather`:{let e=[`clear`,`overcast`,`rain`,`snow`];t.set(`weather`,e[(e.indexOf(r.weather)+1)%4]),this.toast(`Weather: ${r.weather}`);break}case`explode`:{let e=r.explode<.5;t.tour.active&&t.tour.stop(),t.set(`explode`,+!!e),e&&t.camera.position.y>-6&&this.mode(`engine`),e&&t.rig.flyTo({target:[0,-33,0],yaw:.62,pitch:-.1,dist:92},3.4);break}case`lang`:yb(mb()?`en`:`zh`);break;case`mute`:t.set(`muted`,!r.muted);break;case`shot`:this.shoot();break;case`full`:document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>this.toast(`This browser blocked full screen`));break;case`hide`:this.hide(!this.hidden);break;case`stats`:this.showStats(xb(`.stats`,n).hidden);break;case`panel`:{let e=xb(`.panel`,n);e.hidden=!e.hidden,xb(`[data-act=panel]`,n).setAttribute(`aria-expanded`,!e.hidden),n.classList.toggle(`open`,!e.hidden);break}case`help`:xb(`.keys`,n).showModal();break;case`closehelp`:xb(`.keys`,n).close();break;case`back`:t.tour.active?t.tour.stop():t.picker.current?this.close():t.rig.back(),this.modeChanged();break;case`resetview`:t.tour.active&&t.tour.stop(),this.close(!1),this.mode(`orbit`);break;case`reset`:this.close(!1),t.reset(),this.modeChanged(),this.toast(`Everything is back to its first setting`)}}mode(e){let t=this.app;t.tour.active&&t.tour.stop(),this.close(!1),t.rig.history.length=0,e===`airship`?(t.rig.mode=`airship`,t.rig.flyTo({follow:this.ctx.ships[0].g,yaw:2.5,pitch:.14,dist:34},3.2)):t.rig.setMode(e),this.modeChanged(),e===`ground`&&this.toast(`W A S D to walk, drag to look`)}modeChanged(){let e=this.app.tour.active;for(let t of this.host.querySelectorAll(`[data-mode]`))t.setAttribute(`aria-checked`,!e&&t.dataset.mode===this.app.rig.mode);xb(`[data-act=tour]`,this.host).textContent=hb(e?`Leave tour`:`Grand tour`),this.host.classList.toggle(`touring`,e)}visit(e){let t=this.app,n=xb(`.info`,this.host),r=e.view;t.picker.current||t.rig.push(),t.picker.select(e),this.ctx.emit(`select`),this.hover(null);let i=r.follow?null:[...r.target];if(e.engine){let t=this.ctx.engine.asm[e.engine].group.position;i[0]+=t.x,i[1]+=t.y,i[2]+=t.z}t.rig.mode===`ground`&&(t.rig.mode=`orbit`),t.rig.flyTo({...r,target:i},2.6),this.#r(e),n.hidden=!1,this.frame(1),this.modeChanged()}#r(e){let t=xb(`.info`,this.host);t.innerHTML=`<small>${hb(e.kicker)}</small><h2>${hb(e.title)}</h2><p>${_b(e.id,e.text)}</p><dl></dl><button data-close>${hb(`Return`)}</button>`,xb(`[data-close]`,t).onclick=()=>this.close(),this.facts=null}close(e=!0){let t=this.app;t.picker.current&&(t.picker.select(null),xb(`.info`,this.host).hidden=!0,e&&t.rig.back(),this.modeChanged())}hover(e,t,n){this.tip??=this.host.appendChild(Sb(`div`,`tip`)),!e||this.app.picker.current===e||this.hidden?(this.tip.hidden=!0,this.tip.textContent=``):(this.tip.hidden=!1,this.tip.textContent=hb(e.secret&&!this.app.picker.found.has(e.id)?`A light, where there should be rock`:e.title),this.tip.style.transform=`translate(${Math.min(t+14,innerWidth-220)}px, ${n+16}px)`)}caption(e){let t=xb(`.caption`,this.host);this.shown=e,t.hidden=!e,e&&(this.#i(e),t.classList.remove(`in`),t.offsetWidth,t.classList.add(`in`))}#i(e){let t=xb(`.caption`,this.host);xb(`small`,t).textContent=hb(`${e.n} of ${e.of}`),xb(`h2`,t).textContent=hb(e.title),xb(`p`,t).textContent=hb(e.text)}toast(e){let t=xb(`.hint`,this.host);this.message=e,t.textContent=hb(e),t.hidden=!1,t.classList.remove(`gone`),clearTimeout(this.tt),this.tt=setTimeout(()=>t.classList.add(`gone`),3200)}hide(e){this.hidden=e,this.host.classList.toggle(`hide`,e),e&&this.toast(`Press H to bring the interface back`),this.restore??=this.host.parentElement.appendChild(Sb(`button`,`restore`,hb(`Show interface`))),this.restore.hidden=!e,this.restore.onclick=()=>this.hide(!1)}showStats(e){xb(`.stats`,this.host).hidden=!e,xb(`[data-stats]`,this.host).checked=e,this.statT=0}async shoot(){let e=await this.app.screenshot();if(!e)return this.toast(`The picture could not be saved`);let t=Sb(`a`);t.href=URL.createObjectURL(e),t.download=`${hb(`city-above-the-clouds`)}-${wb(this.app.world.hour).replace(`:`,``)}.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),4e3),this.toast(`Picture saved to your downloads`)}sync(e){for(let[t,n]of this.bind)e&&t!==e||n();let t=this.app.settings;if(!e||e===`cycling`){let e=xb(`[data-act=cycle]`,this.host);e.innerHTML=Eb(t.cycling?`pause`:`play`),e.setAttribute(`aria-label`,hb(t.cycling?`Pause the day`:`Resume the day`))}if(!e||e===`muted`){let e=xb(`[data-act=mute]`,this.host);e.innerHTML=Eb(t.muted?`mute`:`sound`),e.setAttribute(`aria-pressed`,t.muted)}}frame(e){this.t+=e;let t=this.app,n=this.host;if(this.#a(),this.t<.1)return;this.t=0;let r=t.state,i=t.world.hour,a=wb(i);if(a!==this.lastClock){this.lastClock=a,xb(`[data-clock]`,n).textContent=a;let e=hb(my(i));xb(`[data-stage]`,n).textContent=e,this.hour.value=i,this.hour.setAttribute(`aria-valuetext`,`${a}, ${e}`)}let o=r.weather,s=o.rain>.25?`Rain`:o.snow>.25?`Snow`:o.overcast>.45?`Overcast`:o.cover>.3?`Thawing`:`Clear`;s!==this.lastSky&&(this.lastSky=s,xb(`[data-sky]`,n).textContent=hb(s));let c=t.picker.current;if(c){let e=(c.facts?.(r)??[]).map(([e,t])=>`<div><dt>${hb(e)}</dt><dd>${gb(e,t)}</dd></div>`).join(``);e!==this.facts&&(xb(`.info dl`,n).innerHTML=this.facts=e)}let l=xb(`.stats`,n);if(!l.hidden&&(this.statT=(this.statT??0)-.1)<=0){this.statT=.5;let e=t.stats,n=t.pipeline,r=0;t.scene.traverseVisible(e=>{(e.isMesh||e.isPoints||e.isLine)&&(r+=e.isInstancedMesh?e.count:1)}),l.innerHTML=[[`Frames per second`,e.fps.toFixed(1)],[`Frame time`,`${e.ms.toFixed(1)} ms`],[`Script time`,`${e.cpu.toFixed(1)} ms`],[`Draw calls`,e.calls],[`Triangles`,e.tris.toLocaleString(`en`)],[`Active objects`,r.toLocaleString(`en`)],[`Geometries`,e.geometries],[`Textures`,e.textures],[`Resolution`,`${n.size.x} × ${n.size.y}`],[`Preset`,n.preset.label]].map(([e,t])=>`<div><span>${hb(e)}</span><b>${hb(t)}</b></div>`).join(``)}}#a(){let e=this.app,t=this.ctx.engine,n=t.state.explode>.6&&!e.picker.current&&!this.hidden&&e.camera.position.y<10;if(this.host.querySelector(`.labels`).classList.toggle(`on`,n),!n)return;let r=[];for(let n of this.labels){let i=this.v.copy(n.p).add(t.asm[n.id].group.position);i.applyMatrix4(t.group.matrixWorld).project(e.camera);let a=i.z<1&&Math.abs(i.x)<.92&&i.y<.86&&(i.y+1)*innerHeight>(e.tour.active?470:190);if(n.e.style.opacity=+!!a,!a)continue;let o=(.5-i.y/2)*innerHeight,s=(i.x/2+.5)*innerWidth;for(let e of r)Math.abs(e[0]-s)<150&&Math.abs(e[1]-o)<22&&(o=e[1]+22);r.push([s,o]),n.e.style.transform=`translate(${s.toFixed(1)}px, ${o.toFixed(1)}px) translate(-50%, -50%)`}}},r8=new URLSearchParams(location.search),i8=document.getElementById(`load`),a8=i8.querySelector(`p`),o8=i8.querySelector(`i`),s8=(e,t)=>{i8.classList.remove(`done`),i8.querySelector(`h1`).textContent=hb(e),a8.textContent=hb(t),o8.parentElement.hidden=!0};(async function(){bb();let e=document.createElement(`canvas`).getContext(`webgl2`);if(!e)return s8(`This browser cannot draw the city`,`It needs WebGL 2. Update the browser, or turn on hardware acceleration in its settings.`);e.getExtension(`WEBGL_lose_context`)?.loseContext();let t=new ob(document.getElementById(`view`),{seed:Math.max(1,Math.floor(+r8.get(`seed`)||1887)),quality:sy[r8.get(`quality`)]?r8.get(`quality`):void 0});window.__city=t,await t.build((e,t)=>{o8.style.width=`${e*100}%`,a8.textContent=hb(t)});let n=document.getElementById(`ui`),r=t.ui=new n8(t,n);t.canvas.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),t.running=!1,s8(`The lamps went out`,`The graphics driver stopped the picture. Reload the page to light them again.`)}),t.start(),i8.classList.add(`done`),n.style.opacity=``,r.toast(`Drag to look. Click a landmark to visit it.`),t.ready=!0})().catch(e=>{console.error(e),s8(`Something jammed`,``),a8.textContent=`${hb(`The city could not be built:`)} ${e.message}`});