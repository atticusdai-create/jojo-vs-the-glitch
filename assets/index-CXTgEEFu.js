(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,ee=1031,te=1033,ne=33776,j=33777,re=33778,M=33779,ie=35840,ae=35841,oe=35842,se=35843,ce=36196,le=37492,ue=37496,N=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,De=37821,Oe=36492,ke=36494,Ae=36495,je=36283,Me=36284,Ne=36285,Pe=36286,Fe=2300,P=2301,Ie=2302,Le=2303,Re=2400,F=2401,ze=2402,I=2500,Be=3200,Ve=3201,He=`srgb`,Ue=`srgb-linear`,We=`linear`,Ge=`srgb`,Ke=7680,qe=35044,Je=2e3;function Ye(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Xe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ze(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Qe(){let e=Ze(`canvas`);return e.style.display=`block`,e}var $e={};function et(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nt(...e){let t=e.join(` `);t in $e||($e[t]=!0,L(...e))}function rt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var it={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},at=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ot=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),st=1234567,ct=Math.PI/180,lt=180/Math.PI;function ut(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ot[e&255]+ot[e>>8&255]+ot[e>>16&255]+ot[e>>24&255]+`-`+ot[t&255]+ot[t>>8&255]+`-`+ot[t>>16&15|64]+ot[t>>24&255]+`-`+ot[n&63|128]+ot[n>>8&255]+`-`+ot[n>>16&255]+ot[n>>24&255]+ot[r&255]+ot[r>>8&255]+ot[r>>16&255]+ot[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function dt(e,t){return(e%t+t)%t}function ft(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function pt(e,t,n){return e===t?0:(n-e)/(t-e)}function mt(e,t,n){return(1-n)*e+n*t}function ht(e,t,n,r){return mt(e,t,1-Math.exp(-n*r))}function gt(e,t=1){return t-Math.abs(dt(e,t*2)-t)}function _t(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function vt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function yt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function bt(e,t){return e+Math.random()*(t-e)}function xt(e){return e*(.5-Math.random())}function St(e){e!==void 0&&(st=e);let t=st+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ct(e){return e*ct}function wt(e){return e*lt}function Tt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Et(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Dt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ot(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function kt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function At(e,t){if(t.constructor===Float32Array)return e;let n=kt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function jt(e,t){if(t.constructor===Float32Array)return e;let n=kt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Mt={DEG2RAD:ct,RAD2DEG:lt,generateUUID:ut,clamp:z,euclideanModulo:dt,mapLinear:ft,inverseLerp:pt,lerp:mt,damp:ht,pingpong:gt,smoothstep:_t,smootherstep:vt,randInt:yt,randFloat:bt,randFloatSpread:xt,seededRandom:St,degToRad:Ct,radToDeg:wt,isPowerOfTwo:Tt,ceilPowerOfTwo:Et,floorPowerOfTwo:Dt,setQuaternionFromProperEuler:Ot,normalize:jt,denormalize:At},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ft.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ft.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pt.copy(this).projectOnVector(e),this.sub(Pt)}reflect(e){return this.sub(Pt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pt=new V,Ft=new Nt,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(It.makeScale(e,t)),this}rotate(e){return nt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(It.makeRotation(-e)),this}translate(e,t){return nt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(It.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},It=new H,Lt=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rt=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zt(){let e={enabled:!0,workingColorSpace:Ue,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Vt(e.r),e.g=Vt(e.g),e.b=Vt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ht(e.r),e.g=Ht(e.g),e.b=Ht(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?We:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ue]:{primaries:t,whitePoint:r,transfer:We,toXYZ:Lt,fromXYZ:Rt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:r,transfer:Ge,toXYZ:Lt,fromXYZ:Rt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),e}var Bt=zt();function Vt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ht(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ut,Wt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ut===void 0&&(Ut=Ze(`canvas`)),Ut.width=e.width,Ut.height=e.height;let t=Ut.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ut}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ze(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Vt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Vt(t[e]/255)*255):t[e]=Vt(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Gt=0,Kt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gt++}),this.uuid=ut(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(qt(r[t].image)):e.push(qt(r[t]))}else e=qt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function qt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Wt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var Jt=0,Yt=new V,Xt=class e extends at{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jt++}),this.uuid=ut(),this.name=``,this.source=new Kt(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yt).x}get height(){return this.source.getSize(Yt).y}get depth(){return this.source.getSize(Yt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null,Xt.DEFAULT_MAPPING=300,Xt.DEFAULT_ANISOTROPY=1;var Zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qt=class extends at{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Xt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Kt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},$t=class extends Qt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},en=class extends Xt{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},tn=class extends Xt{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},U=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/nn.setFromMatrixColumn(e,0).length(),i=1/nn.setFromMatrixColumn(e,1).length(),a=1/nn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(an,e,on)}lookAt(e,t,n){let r=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),sn.crossVectors(n,ln),sn.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),sn.crossVectors(n,ln)),sn.normalize(),cn.crossVectors(ln,sn),r[0]=sn.x,r[4]=cn.x,r[8]=ln.x,r[1]=sn.y,r[5]=cn.y,r[9]=ln.y,r[2]=sn.z,r[6]=cn.z,r[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],ne=r[3],j=r[7],re=r[11],M=r[15];return i[0]=a*x+o*T+s*k+c*ne,i[4]=a*S+o*E+s*A+c*j,i[8]=a*C+o*D+s*ee+c*re,i[12]=a*w+o*O+s*te+c*M,i[1]=l*x+u*T+d*k+f*ne,i[5]=l*S+u*E+d*A+f*j,i[9]=l*C+u*D+d*ee+f*re,i[13]=l*w+u*O+d*te+f*M,i[2]=p*x+m*T+h*k+g*ne,i[6]=p*S+m*E+h*A+g*j,i[10]=p*C+m*D+h*ee+g*re,i[14]=p*w+m*O+h*te+g*M,i[3]=_*x+v*T+y*k+b*ne,i[7]=_*S+v*E+y*A+b*j,i[11]=_*C+v*D+y*ee+b*re,i[15]=_*w+v*O+y*te+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=nn.set(r[0],r[1],r[2]).length(),o=nn.set(r[4],r[5],r[6]).length(),s=nn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),rn.copy(this);let c=1/a,l=1/o,u=1/s;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=l,rn.elements[5]*=l,rn.elements[6]*=l,rn.elements[8]*=u,rn.elements[9]*=u,rn.elements[10]*=u,t.setFromRotationMatrix(rn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Je,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Je,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nn=new V,rn=new U,an=new V(0,0,0),on=new V(1,1,1),sn=new V,cn=new V,ln=new V,un=new U,dn=new Nt,fn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return un.makeRotationFromQuaternion(e),this.setFromRotationMatrix(un,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dn.setFromEuler(this),this.setFromQuaternion(dn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER=`XYZ`;var pn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},mn=0,hn=new V,gn=new Nt,_n=new U,vn=new V,yn=new V,bn=new V,xn=new Nt,Sn=new V(1,0,0),Cn=new V(0,1,0),wn=new V(0,0,1),Tn={type:`added`},En={type:`removed`},Dn={type:`childadded`,child:null},On={type:`childremoved`,child:null},kn=class e extends at{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mn++}),this.uuid=ut(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new fn,r=new Nt,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new H}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gn.setFromAxisAngle(e,t),this.quaternion.multiply(gn),this}rotateOnWorldAxis(e,t){return gn.setFromAxisAngle(e,t),this.quaternion.premultiply(gn),this}rotateX(e){return this.rotateOnAxis(Sn,e)}rotateY(e){return this.rotateOnAxis(Cn,e)}rotateZ(e){return this.rotateOnAxis(wn,e)}translateOnAxis(e,t){return hn.copy(e).applyQuaternion(this.quaternion),this.position.add(hn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sn,e)}translateY(e){return this.translateOnAxis(Cn,e)}translateZ(e){return this.translateOnAxis(wn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vn.copy(e):vn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),yn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(yn,vn,this.up):_n.lookAt(vn,yn,this.up),this.quaternion.setFromRotationMatrix(_n),r&&(_n.extractRotation(r.matrixWorld),gn.setFromRotationMatrix(_n),this.quaternion.premultiply(gn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tn),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(En),On.child=e,this.dispatchEvent(On),On.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_n.multiply(e.parent.matrixWorld)),e.applyMatrix4(_n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tn),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yn,e,bn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yn,xn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};kn.DEFAULT_UP=new V(0,1,0),kn.DEFAULT_MATRIX_AUTO_UPDATE=!0,kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var W=class extends kn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},An={type:`move`},jn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new W,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new W,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new W,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(An)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new W;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Nn={h:0,s:0,l:0},Pn={h:0,s:0,l:0};function Fn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=He){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Bt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Bt.workingColorSpace){if(e=dt(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Fn(i,r,e+1/3),this.g=Fn(i,r,e),this.b=Fn(i,r,e-1/3)}return Bt.colorSpaceToWorking(this,r),this}setStyle(e,t=He){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=He){let n=Mn[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vt(e.r),this.g=Vt(e.g),this.b=Vt(e.b),this}copyLinearToSRGB(e){return this.r=Ht(e.r),this.g=Ht(e.g),this.b=Ht(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=He){return Bt.workingToColorSpace(In.copy(this),e),Math.round(z(In.r*255,0,255))*65536+Math.round(z(In.g*255,0,255))*256+Math.round(z(In.b*255,0,255))}getHexString(e=He){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.workingToColorSpace(In.copy(this),t);let n=In.r,r=In.g,i=In.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Bt.workingColorSpace){return Bt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=He){Bt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,r=In.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(Pn);let n=mt(Nn.h,Pn.h,t),r=mt(Nn.s,Pn.s,t),i=mt(Nn.l,Pn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new G;G.NAMES=Mn;var Ln=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new G(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Rn=class extends kn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new V,Bn=new V,Vn=new V,Hn=new V,Un=new V,Wn=new V,Gn=new V,Kn=new V,qn=new V,Jn=new V,Yn=new Zt,Xn=new Zt,Zn=new Zt,Qn=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),zn.subVectors(e,t),r.cross(zn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){zn.subVectors(r,t),Bn.subVectors(n,t),Vn.subVectors(e,t);let a=zn.dot(zn),o=zn.dot(Bn),s=zn.dot(Vn),c=Bn.dot(Bn),l=Bn.dot(Vn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Hn)!==null&&Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Hn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Hn.x),s.addScaledVector(a,Hn.y),s.addScaledVector(o,Hn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Yn.setScalar(0),Xn.setScalar(0),Zn.setScalar(0),Yn.fromBufferAttribute(e,t),Xn.fromBufferAttribute(e,n),Zn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Yn,i.x),a.addScaledVector(Xn,i.y),a.addScaledVector(Zn,i.z),a}static isFrontFacing(e,t,n,r){return zn.subVectors(n,t),Bn.subVectors(e,t),zn.cross(Bn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),zn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Un.subVectors(r,n),Wn.subVectors(i,n),Kn.subVectors(e,n);let s=Un.dot(Kn),c=Wn.dot(Kn);if(s<=0&&c<=0)return t.copy(n);qn.subVectors(e,r);let l=Un.dot(qn),u=Wn.dot(qn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Un,a);Jn.subVectors(e,i);let f=Un.dot(Jn),p=Wn.dot(Jn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Wn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Gn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Gn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Un,a).addScaledVector(Wn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$n=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,tr):tr.fromBufferAttribute(r,t),tr.applyMatrix4(e.matrixWorld),this.expandByPoint(tr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),nr.copy(e.boundingBox)),nr.applyMatrix4(e.matrixWorld),this.union(nr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tr),tr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),ur.subVectors(this.max,lr),rr.subVectors(e.a,lr),ir.subVectors(e.b,lr),ar.subVectors(e.c,lr),or.subVectors(ir,rr),sr.subVectors(ar,ir),cr.subVectors(rr,ar);let t=[0,-or.z,or.y,0,-sr.z,sr.y,0,-cr.z,cr.y,or.z,0,-or.x,sr.z,0,-sr.x,cr.z,0,-cr.x,-or.y,or.x,0,-sr.y,sr.x,0,-cr.y,cr.x,0];return!pr(t,rr,ir,ar,ur)||(t=[1,0,0,0,1,0,0,0,1],!pr(t,rr,ir,ar,ur))?!1:(dr.crossVectors(or,sr),t=[dr.x,dr.y,dr.z],pr(t,rr,ir,ar,ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},er=[new V,new V,new V,new V,new V,new V,new V,new V],tr=new V,nr=new $n,rr=new V,ir=new V,ar=new V,or=new V,sr=new V,cr=new V,lr=new V,ur=new V,dr=new V,fr=new V;function pr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fr.fromArray(e,a);let o=i.x*Math.abs(fr.x)+i.y*Math.abs(fr.y)+i.z*Math.abs(fr.z),s=t.dot(fr),c=n.dot(fr),l=r.dot(fr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var mr=new V,hr=new B,gr=0,_r=class extends at{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=qe,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:kt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix3(e),this.setXY(t,hr.x,hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix4(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyNormalMatrix(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.transformDirection(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?At(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?jt(e,this.array):Math.round(e*t)}},vr=class extends _r{constructor(e,t,n){super(new Uint16Array(e),t,n)}},yr=class extends _r{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends _r{constructor(e,t,n){super(new Float32Array(e),t,n)}},br=new $n,xr=new V,Sr=new V,Cr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?br.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(Sr)),this.expandByPoint(xr.copy(e.center).sub(Sr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wr=0,Tr=new U,Er=new kn,Dr=new V,Or=new $n,kr=new $n,Ar=new V,jr=class e extends at{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=ut(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ye(e)?yr:vr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tr.makeRotationFromQuaternion(e),this.applyMatrix4(Tr),this}rotateX(e){return Tr.makeRotationX(e),this.applyMatrix4(Tr),this}rotateY(e){return Tr.makeRotationY(e),this.applyMatrix4(Tr),this}rotateZ(e){return Tr.makeRotationZ(e),this.applyMatrix4(Tr),this}translate(e,t,n){return Tr.makeTranslation(e,t,n),this.applyMatrix4(Tr),this}scale(e,t,n){return Tr.makeScale(e,t,n),this.applyMatrix4(Tr),this}lookAt(e){return Er.lookAt(e),Er.updateMatrix(),this.applyMatrix4(Er.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Or.setFromBufferAttribute(n),this.morphTargetsRelative?(Ar.addVectors(this.boundingBox.min,Or.min),this.boundingBox.expandByPoint(Ar),Ar.addVectors(this.boundingBox.max,Or.max),this.boundingBox.expandByPoint(Ar)):(this.boundingBox.expandByPoint(Or.min),this.boundingBox.expandByPoint(Or.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(Or.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];kr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ar.addVectors(Or.min,kr.min),Or.expandByPoint(Ar),Ar.addVectors(Or.max,kr.max),Or.expandByPoint(Ar)):(Or.expandByPoint(kr.min),Or.expandByPoint(kr.max))}Or.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ar.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ar));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ar.fromBufferAttribute(a,t),o&&(Dr.fromBufferAttribute(e,t),Ar.add(Dr)),r=Math.max(r,n.distanceToSquared(Ar))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new _r(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new _r(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ar.fromBufferAttribute(e,t),Ar.normalize(),e.setXYZ(t,Ar.x,Ar.y,Ar.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new _r(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=qe,this.updateRanges=[],this.version=0,this.uuid=ut()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Nr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ut()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Pr=new V,Fr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:kt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix4(e),this.setXYZ(t,Pr.x,Pr.y,Pr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyNormalMatrix(e),this.setXYZ(t,Pr.x,Pr.y,Pr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.transformDirection(e),this.setXYZ(t,Pr.x,Pr.y,Pr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){et(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new _r(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){et(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?At(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?jt(e,this.data.array):Math.round(e*t)}},Ir=new V,Lr=new V,Rr=new H,zr=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ir.subVectors(n,t).cross(Lr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ir),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rr.getNormalMatrix(e),r=this.coplanarPoint(Ir).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Br=0,Vr=class extends at{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Br++}),this.uuid=ut(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ke,this.stencilZFail=Ke,this.stencilZPass=Ke,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new zr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Hr=new V,Ur=new V,Wr=new V,Gr=new V,Kr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hr.copy(this.origin).addScaledVector(this.direction,t),Hr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ur.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(Ur);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Wr),o=Gr.dot(this.direction),s=-Gr.dot(Wr),c=Gr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ur).addScaledVector(Wr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Hr.subVectors(e.center,this.origin);let n=Hr.dot(this.direction),r=Hr.dot(Hr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Hr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,ne;if(y>=b&&y>=x?(w=s,D=u,A=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let j=S/w,re=C/w,M=1/w,ie=T-j*D,ae=E-re*D,oe=O-j*A,se=k-re*A,ce=ee-j*ne,le=te-re*ne,ue=ce*se-le*oe,N=ie*le-ae*ce,de=oe*ae-se*ie;if(r){if(ue<0||N<0||de<0)return null}else if((ue<0||N<0||de<0)&&(ue>0||N>0||de>0))return null;let fe=ue+N+de;if(fe===0)return null;let pe=M*(ue*D+N*A+de*ne);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qr=class extends Vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jr=new U,Yr=new Kr,Xr=new Cr,Zr=new V,Qr=new V,$r=new V,ei=new V,ti=new V,ni=new V,ri=new V,ii=new V,q=class extends kn{constructor(e=new jr,t=new qr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ni.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ti.fromBufferAttribute(s,e),a?ni.addScaledVector(ti,r):ni.addScaledVector(ti.sub(t),r))}t.add(ni)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Yr.copy(e.ray).recast(e.near),Xr.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(Xr,Zr)===null||Yr.origin.distanceToSquared(Zr)>(e.far-e.near)**2)||(Jr.copy(i).invert(),Yr.copy(e.ray).applyMatrix4(Jr),(n.boundingBox===null||Yr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Yr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=oi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=oi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=oi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=oi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ai(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ii.copy(s),ii.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ii);return l<n.near||l>n.far?null:{distance:l,point:ii.clone(),object:e}}function oi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Qr),e.getVertexPosition(c,$r),e.getVertexPosition(l,ei);let u=ai(e,t,n,r,Qr,$r,ei,ri);if(u){let e=new V;Qn.getBarycoord(ri,Qr,$r,ei,e),i&&(u.uv=Qn.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=Qn.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=Qn.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};Qn.getNormal(Qr,$r,ei,t.normal),u.face=t,u.barycoord=e}return u}var si=new Zt,ci=new Zt,li=new Zt,ui=new Zt,di=new U,fi=new V,pi=new Cr,mi=new U,hi=new Kr,gi=class extends q{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new U,this.bindMatrixInverse=new U,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $n),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,fi),this.boundingBox.expandByPoint(fi)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,fi),this.boundingSphere.expandByPoint(fi)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pi.copy(this.boundingSphere),pi.applyMatrix4(r),e.ray.intersectsSphere(pi)!==!1&&(mi.copy(r).invert(),hi.copy(e.ray).applyMatrix4(mi),(this.boundingBox===null||hi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,hi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Zt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ci.fromBufferAttribute(r.attributes.skinIndex,e),li.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(si.copy(t),t.set(0,0,0,0)):(si.set(t.x,t.y,t.z,1),t.set(0,0,0)),si.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=li.getComponent(e);if(r!==0){let i=ci.getComponent(e);di.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(ui.copy(si).applyMatrix4(di),r)}}return t.isVector4&&(t.w=si.w),t.applyMatrix4(this.bindMatrixInverse)}},_i=class extends kn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},vi=class extends Xt{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yi=new U,bi=new U,xi=class e{constructor(e=[],t=[]){this.uuid=ut(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new U)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new U;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:bi;yi.multiplyMatrices(i,t[r]),yi.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vi(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new _i),this.bones.push(i),this.boneInverses.push(new U().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Si=class extends _r{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ci=new U,wi=new U,Ti=[],Ei=new $n,Di=new U,Oi=new q,ki=new Cr,Ai=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Di)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),Ei.copy(e.boundingBox).applyMatrix4(Ci),this.boundingBox.union(Ei)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),ki.copy(e.boundingSphere).applyMatrix4(Ci),this.boundingSphere.union(ki)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Oi.geometry=this.geometry,Oi.material=this.material,Oi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ki.copy(this.boundingSphere),ki.applyMatrix4(n),e.ray.intersectsSphere(ki)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ci),wi.multiplyMatrices(n,Ci),Oi.matrixWorld=wi,Oi.raycast(e,Ti);for(let e=0,n=Ti.length;e<n;e++){let n=Ti[e];n.instanceId=i,n.object=this,t.push(n)}Ti.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vi(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ji=new Cr,Mi=new B(.5,.5),Ni=new V,Pi=class{constructor(e=new zr,t=new zr,n=new zr,r=new zr,i=new zr,a=new zr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Je,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){return ji.center.set(0,0,0),ji.radius=.7071067811865476+Mi.distanceTo(e.center),ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ni.x=r.normal.x>0?e.max.x:e.min.x,Ni.y=r.normal.y>0?e.max.y:e.min.y,Ni.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ni)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fi=new U,Ii=class e{constructor(){this.coordinateSystem=Je,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Fi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Pi),n[e].setFromProjectionMatrix(Fi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Pi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Li=class extends Vr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ri=new V,zi=new V,Bi=new U,Vi=new Kr,Hi=new Cr,Ui=new V,Wi=new V,Gi=class extends kn{constructor(e=new jr,t=new Li){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ri.fromBufferAttribute(t,e-1),zi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ri.distanceTo(zi);e.setAttribute(`lineDistance`,new K(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hi.copy(n.boundingSphere),Hi.applyMatrix4(r),Hi.radius+=i,e.ray.intersectsSphere(Hi)===!1)return;Bi.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(Bi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ki(this,e,Vi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ki(this,e,Vi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ki(this,e,Vi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ki(this,e,Vi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ki(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ri.fromBufferAttribute(s,i),zi.fromBufferAttribute(s,a),n.distanceSqToSegment(Ri,zi,Ui,Wi)>r)return;Ui.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ui);if(!(c<t.near||c>t.far))return{distance:c,point:Wi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var qi=new V,Ji=new V,Yi=class extends Gi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)qi.fromBufferAttribute(t,e),Ji.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+qi.distanceTo(Ji);e.setAttribute(`lineDistance`,new K(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Xi=class extends Gi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Zi=class extends Vr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qi=new U,$i=new Kr,ea=new Cr,ta=new V,na=class extends kn{constructor(e=new jr,t=new Zi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),ea.radius+=i,e.ray.intersectsSphere(ea)===!1)return;Qi.copy(r).invert(),$i.copy(e.ray).applyMatrix4(Qi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ta.fromBufferAttribute(l,n),ra(ta,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ta.fromBufferAttribute(l,a),ra(ta,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ra(e,t,n,r,i,a,o){let s=$i.distanceSqToPoint(e);if(s<n){let n=new V;$i.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ia=class extends Xt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},aa=class extends Xt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},oa=class extends Xt{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sa=class extends oa{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ca=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},la=class e extends jr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ua=class e extends jr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new K(o,3)),this.setAttribute(`normal`,new K(s,3)),this.setAttribute(`uv`,new K(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},da=class e extends jr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},J=class e extends jr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fa=class e extends J{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pa=class e extends jr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ma=new V,ha=new V,ga=new V,_a=new Qn,va=class extends jr{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(ct*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=_a;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),_a.getNormal(ga),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=_a[c[e]],o=_a[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(ga.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:ga.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;ma.fromBufferAttribute(a,t),ha.fromBufferAttribute(a,n),d.push(ma.x,ma.y,ma.z),d.push(ha.x,ha.y,ha.z)}this.setAttribute(`position`,new K(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ya=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new B:new V);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new U;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(z(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(z(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ba=class extends ya{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xa=class extends ba{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Sa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ca=new V,wa=new V,Ta=new Sa,Ea=new Sa,Da=new Sa,Oa=class extends ya{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(wa.subVectors(r[0],r[1]).add(r[0]),c=wa);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ca.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ca),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ta.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ea.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Da.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ta.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ea.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Da.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ta.calc(s),Ea.calc(s),Da.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ka(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Aa(e,t){let n=1-e;return n*n*t}function ja(e,t){return 2*(1-e)*e*t}function Ma(e,t){return e*e*t}function Na(e,t,n,r){return Aa(e,t)+ja(e,n)+Ma(e,r)}function Pa(e,t){let n=1-e;return n*n*n*t}function Fa(e,t){let n=1-e;return 3*n*n*e*t}function Ia(e,t){return 3*(1-e)*e*e*t}function La(e,t){return e*e*e*t}function Ra(e,t,n,r,i){return Pa(e,t)+Fa(e,n)+Ia(e,r)+La(e,i)}var za=class extends ya{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ra(e,r.x,i.x,a.x,o.x),Ra(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ba=class extends ya{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ra(e,r.x,i.x,a.x,o.x),Ra(e,r.y,i.y,a.y,o.y),Ra(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends ya{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends ya{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends ya{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Na(e,r.x,i.x,a.x),Na(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends ya{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Na(e,r.x,i.x,a.x),Na(e,r.y,i.y,a.y),Na(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends ya{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ka(o,s.x,c.x,l.x,u.x),ka(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},Ka=Object.freeze({__proto__:null,ArcCurve:xa,CatmullRomCurve3:Oa,CubicBezierCurve:za,CubicBezierCurve3:Ba,EllipseCurve:ba,LineCurve:Va,LineCurve3:Ha,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Wa,SplineCurve:Ga}),qa=class extends ya{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Ka[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Ka[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ja=class extends qa{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Va(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Ua(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new za(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ga([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ba(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ya=class extends Ja{constructor(e){super(e),this.uuid=ut(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Ja().fromJSON(n))}return this}};function Xa(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Za(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=io(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return $a(a,o,n,s,c,l,0),o}function Za(e,t,n,r,i){let a;if(i===ko(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Eo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Eo(i/r|0,e[i],e[i+1],a);return a&&vo(a,a.next)&&(Do(a),a=a.next),a}function Qa(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(vo(n,n.next)||_o(n.prev,n,n.next)===0)){if(Do(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function $a(e,t,n,r,i,a,o){if(!e)return;!o&&a&&lo(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?to(e,r,i,a):eo(e))t.push(c.i,e.i,l.i),Do(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=no(Qa(e),t),$a(e,t,n,r,i,a,2)):o===2&&ro(e,t,n,r,i,a):$a(Qa(e),t,n,r,i,a,1);break}}}function eo(e){let t=e.prev,n=e,r=e.next;if(_o(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&ho(i,s,a,c,o,l,m.x,m.y)&&_o(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function to(e,t,n,r){let i=e.prev,a=e,o=e.next;if(_o(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=fo(p,m,t,n,r),v=fo(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ho(s,u,c,d,l,f,y.x,y.y)&&_o(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ho(s,u,c,d,l,f,b.x,b.y)&&_o(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ho(s,u,c,d,l,f,y.x,y.y)&&_o(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ho(s,u,c,d,l,f,b.x,b.y)&&_o(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function no(e,t){let n=e;do{let r=n.prev,i=n.next.next;!vo(r,i)&&yo(r,n,n.next,i)&&Co(r,i)&&Co(i,r)&&(t.push(r.i,n.i,i.i),Do(n),Do(n.next),n=e=i),n=n.next}while(n!==e);return Qa(n)}function ro(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&go(o,e)){let s=To(o,e);o=Qa(o,o.next),s=Qa(s,s.next),$a(o,t,n,r,i,a,0),$a(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function io(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Za(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(po(o))}i.sort(ao);for(let e=0;e<i.length;e++)n=oo(i[e],n);return n}function ao(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function oo(e,t){let n=so(e,t);if(!n)return t;let r=To(n,e);return Qa(r,r.next),Qa(n,n.next)}function so(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(vo(e,n))return n;do{if(vo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&mo(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Co(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&co(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function co(e,t){return _o(e.prev,e,t.prev)<0&&_o(t.next,e,e.next)<0}function lo(e,t,n,r){let i=e;do i.z===0&&(i.z=fo(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,uo(i)}function uo(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function fo(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function po(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function mo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ho(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&mo(e,t,n,r,i,a,o,s)}function go(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!So(e,t)&&(Co(e,t)&&Co(t,e)&&wo(e,t)&&(_o(e.prev,e,t.prev)||_o(e,t.prev,t))||vo(e,t)&&_o(e.prev,e,e.next)>0&&_o(t.prev,t,t.next)>0)}function _o(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function vo(e,t){return e.x===t.x&&e.y===t.y}function yo(e,t,n,r){let i=xo(_o(e,t,n)),a=xo(_o(e,t,r)),o=xo(_o(n,r,e)),s=xo(_o(n,r,t));return!!(i!==a&&o!==s||i===0&&bo(e,n,t)||a===0&&bo(e,r,t)||o===0&&bo(n,e,r)||s===0&&bo(n,t,r))}function bo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function xo(e){return e>0?1:e<0?-1:0}function So(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&yo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Co(e,t){return _o(e.prev,e,e.next)<0?_o(e,t,e.next)>=0&&_o(e,e.prev,t)>=0:_o(e,t,e.prev)<0||_o(e,e.next,t)<0}function wo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function To(e,t){let n=Oo(e.i,e.x,e.y),r=Oo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Eo(e,t,n,r){let i=Oo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Do(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Oo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ko(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Ao=class{static triangulate(e,t,n=2){return Xa(e,t,n)}},jo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Mo(e),No(n,e);let a=e.length;t.forEach(Mo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,No(n,t[e]);let o=Ao.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Mo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function No(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Po=class e extends jr{constructor(e=new Ya([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new K(r,3)),this.setAttribute(`uv`,new K(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Fo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!jo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];jo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||R(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let te=[],ne,j=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];ne=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),ne[e]=A(t[e],t[r],t[i]);te.push(ne),j=j.concat(ne)}let re;if(p===0)re=jo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);ce(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];ne=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],ne[e],a);ce(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}re=jo.triangulateShape(e,t)}let M=re.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],j[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ce(x.x,x.y,x.z)):ce(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],j[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ce(x.x,x.y,x.z)):ce(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);ce(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];ne=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],ne[e],r);_?ce(i.x,i.y+g[s-1].y,g[s-1].x+n):ce(i.x,i.y,c+n)}}}ae(),oe();function ae(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<M;e++){let n=re[e];le(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<M;e++){let n=re[e];le(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<M;e++){let t=re[e];le(t[2],t[1],t[0])}for(let e=0;e<M;e++){let t=re[e];le(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function oe(){let e=r.length/3,t=0;se(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];se(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function se(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ue(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ce(e,t,n){a.push(e),a.push(t),a.push(n)}function le(e,t,i){N(e),N(t),N(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);de(o[0]),de(o[1]),de(o[2])}function ue(e,t,i,a){N(e),N(t),N(a),N(t),N(i),N(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);de(s[0]),de(s[1]),de(s[3]),de(s[1]),de(s[2]),de(s[3])}function N(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function de(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Io(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ka[i.type]().fromJSON(i)),new e(r,t.options)}},Fo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}};function Io(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Lo=class e extends pa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ro=class e extends jr{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=z(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`uv`,new K(o,2)),this.setAttribute(`normal`,new K(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},zo=class e extends pa{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Bo=class e extends jr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Vo=class e extends jr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new K(s,3)),this.setAttribute(`normal`,new K(c,3)),this.setAttribute(`uv`,new K(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ho=class e extends jr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Uo=class e extends jr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Wo=class e extends jr{constructor(e=new Wa(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new B,l=new V,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Ka[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Go(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(qo(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(qo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ko(e){let t={};for(let n=0;n<e.length;n++){let r=Go(e[n]);for(let e in r)t[e]=r[e]}return t}function qo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Jo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Yo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Bt.workingColorSpace}var Xo={clone:Go,merge:Ko},Zo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$o=class extends Vr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zo,this.fragmentShader=Qo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Go(e.uniforms),this.uniformsGroups=Jo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Zt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new U().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},es=class extends $o{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ts=class extends Vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ns=class extends ts{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return z(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new G(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new G(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new G(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return nt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){nt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},rs=class extends Vr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new G(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},is=class extends Vr{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type=`MeshNormalMaterial`,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},as=class extends Vr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},os=class extends Vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Be,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ss=class extends Vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cs(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ls(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function us(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function ds(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function fs(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var ps=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ms=class extends ps{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Re,endingEnd:Re}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case F:i=e,o=2*t-n;break;case ze:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case F:a=e,s=2*n-t;break;case ze:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},hs=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},gs=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_s=class extends ps{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=bs(n,t,g,y,r);i[p]=vs(x,o,_,b,m)}return i}};function vs(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ys(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function bs(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=vs(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ys(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var xs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ls(e.settings)&&(n.settings={inTangents:cs(e.settings.inTangents,Array),outTangents:cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ms(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _s(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fe:t=this.InterpolantFactoryMethodDiscrete;break;case P:t=this.InterpolantFactoryMethodLinear;break;case Ie:t=this.InterpolantFactoryMethodSmooth;break;case Le:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fe;case this.InterpolantFactoryMethodLinear:return P;case this.InterpolantFactoryMethodSmooth:return Ie;case this.InterpolantFactoryMethodBezier:return Le}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ls(this.settings)&&(Ss(this.settings.inTangents,e),Ss(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ls(this.settings)&&(Cs(this.settings.inTangents,e),Cs(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Xe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ie,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ls(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ss(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Cs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}xs.prototype.ValueTypeName=``,xs.prototype.TimeBufferType=Float32Array,xs.prototype.ValueBufferType=Float32Array,xs.prototype.DefaultInterpolation=P;var ws=class extends xs{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName=`bool`,ws.prototype.ValueBufferType=Array,ws.prototype.DefaultInterpolation=Fe,ws.prototype.InterpolantFactoryMethodLinear=void 0,ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends xs{constructor(e,t,n,r){super(e,t,n,r)}};Ts.prototype.ValueTypeName=`color`;var Es=class extends xs{constructor(e,t,n,r){super(e,t,n,r)}};Es.prototype.ValueTypeName=`number`;var Ds=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Nt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Os=class extends xs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ds(this.times,this.values,this.getValueSize(),e)}};Os.prototype.ValueTypeName=`quaternion`,Os.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends xs{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName=`string`,ks.prototype.ValueBufferType=Array,ks.prototype.DefaultInterpolation=Fe,ks.prototype.InterpolantFactoryMethodLinear=void 0,ks.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends xs{constructor(e,t,n,r){super(e,t,n,r)}};As.prototype.ValueTypeName=`vector`;var js=class{constructor(e=``,t=-1,n=[],r=I){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ut(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Ns(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(xs.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=us(o);o=ds(o,1,c),s=ds(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Es(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ms(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Es;case`vector`:case`vector2`:case`vector3`:case`vector4`:return As;case`color`:return Ts;case`quaternion`:return Os;case`bool`:case`boolean`:return ws;case`string`:return ks}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function Ns(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=Ms(e.type);if(e.times===void 0){let t=[],n=[];fs(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),ls(e.settings)&&(n.settings={inTangents:cs(e.settings.inTangents,Float32Array),outTangents:cs(e.settings.outTangents,Float32Array)}),n}var Ps={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Fs(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Fs(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Fs(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Is=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Ls=class{constructor(e){this.manager=e===void 0?Is:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ls.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Rs={},zs=class extends Error{constructor(e,t){super(e),this.response=t}},Bs=class extends Ls{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Ps.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Rs[e]!==void 0){Rs[e].push({onLoad:t,onProgress:n,onError:r});return}Rs[e]=[],Rs[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&L(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Rs[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new zs(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Ps.add(`file:${e}`,t);let n=Rs[e];delete Rs[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Rs[e];if(n===void 0)throw this.manager.itemError(e),t;delete Rs[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Vs=new WeakMap,Hs=class extends Ls{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ps.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Vs.get(a);e===void 0&&(e=[],Vs.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Ze(`img`);function s(){l(),t&&t(this);let n=Vs.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Vs.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Ps.remove(`image:${e}`);let n=Vs.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Vs.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ps.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Us=class extends Ls{constructor(e){super(e)}load(e,t,n,r){let i=new Xt,a=new Hs(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Ws=class extends kn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Gs=class extends Ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ks=new U,qs=new V,Js=new V,Ys=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qs.setFromMatrixPosition(e.matrixWorld),t.position.copy(qs),Js.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Js),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ks.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ks,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ks)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xs=new V,Zs=new Nt,Qs=new V,$s=class extends kn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=Je,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xs,Zs,Qs),Qs.x===1&&Qs.y===1&&Qs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xs,Zs,Qs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Xs,Zs,Qs),Qs.x===1&&Qs.y===1&&Qs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xs,Zs,Qs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ec=new V,tc=new B,nc=new B,rc=class extends $s{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ct*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lt*2*Math.atan(Math.tan(ct*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ec.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ec.x,ec.y).multiplyScalar(-e/ec.z),ec.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ec.x,ec.y).multiplyScalar(-e/ec.z)}getViewSize(e,t){return this.getViewBounds(e,tc,nc),t.subVectors(nc,tc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ct*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ic=class extends Ys{constructor(){super(new rc(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=lt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ac=class extends Ws{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ic}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},oc=class extends Ys{constructor(){super(new rc(90,1,.5,500)),this.isPointLightShadow=!0}},sc=class extends Ws{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new oc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},cc=class extends $s{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lc=class extends Ys{constructor(){super(new cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},uc=class extends Ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new lc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},dc=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},fc=new WeakMap,pc=class extends Ls{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&L(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&L(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ps.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{fc.has(a)===!0?(r&&r(fc.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Ps.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),fc.set(s,t),Ps.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Ps.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},mc=-90,hc=1,gc=class extends kn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rc(mc,hc,e,t);r.layers=this.layers,this.add(r);let i=new rc(mc,hc,e,t);i.layers=this.layers,this.add(i);let a=new rc(mc,hc,e,t);a.layers=this.layers,this.add(a);let o=new rc(mc,hc,e,t);o.layers=this.layers,this.add(o);let s=new rc(mc,hc,e,t);s.layers=this.layers,this.add(s);let c=new rc(mc,hc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_c=class extends rc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=yc.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function yc(){this._document.hidden===!1&&this.reset()}var bc=`\\[\\]\\.:\\/`,xc=RegExp(`[\\[\\]\\.:\\/]`,`g`),Sc=`[^\\[\\]\\.:\\/]`,Cc=`[^`+bc.replace(`\\.`,``)+`]`,wc=`((?:WC+[\\/:])*)`.replace(`WC`,Sc),Tc=`(WCOD+)?`.replace(`WCOD`,Cc),Ec=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Sc),Dc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Sc),Oc=RegExp(`^`+wc+Tc+Ec+Dc+`$`),kc=[`material`,`materials`,`bones`,`map`],Ac=class{constructor(e,t,n){let r=n||jc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(xc,``)}static parseTrackName(e){let t=Oc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);kc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jc.Composite=Ac,jc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},jc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},jc.prototype.GetterByBindingType=[jc.prototype._getValue_direct,jc.prototype._getValue_array,jc.prototype._getValue_arrayElement,jc.prototype._getValue_toArray],jc.prototype.SetterByBindingTypeAndVersioning=[[jc.prototype._setValue_direct,jc.prototype._setValue_direct_setNeedsUpdate,jc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jc.prototype._setValue_array,jc.prototype._setValue_array_setNeedsUpdate,jc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jc.prototype._setValue_arrayElement,jc.prototype._setValue_arrayElement_setNeedsUpdate,jc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jc.prototype._setValue_fromArray,jc.prototype._setValue_fromArray_setNeedsUpdate,jc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mc=new U,Nc=class{constructor(e,t,n=0,r=1/0){this.ray=new Kr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new pn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):R(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Mc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mc),this}intersectObject(e,t=!0,n=[]){return Fc(e,this,n,t),n.sort(Pc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Fc(e[r],this,n,t);return n.sort(Pc),n}};function Pc(e,t){return e.distance-t.distance}function Fc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Fc(r[e],t,n,!0)}}var Ic=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,L(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Lc(e,t,n,r){let i=Rc(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case ee:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case ne:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case se:return Math.max(e,16)*Math.max(t,8)/4;case ie:case oe:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case N:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case De:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Oe:case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*16;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ne:case Pe:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Rc(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function zc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Bc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Vc={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Y={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},Hc={basic:{uniforms:Ko([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:Vc.meshbasic_vert,fragmentShader:Vc.meshbasic_frag},lambert:{uniforms:Ko([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:Vc.meshlambert_vert,fragmentShader:Vc.meshlambert_frag},phong:{uniforms:Ko([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vc.meshphong_vert,fragmentShader:Vc.meshphong_frag},standard:{uniforms:Ko([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vc.meshphysical_vert,fragmentShader:Vc.meshphysical_frag},toon:{uniforms:Ko([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new G(0)}}]),vertexShader:Vc.meshtoon_vert,fragmentShader:Vc.meshtoon_frag},matcap:{uniforms:Ko([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:Vc.meshmatcap_vert,fragmentShader:Vc.meshmatcap_frag},points:{uniforms:Ko([Y.points,Y.fog]),vertexShader:Vc.points_vert,fragmentShader:Vc.points_frag},dashed:{uniforms:Ko([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vc.linedashed_vert,fragmentShader:Vc.linedashed_frag},depth:{uniforms:Ko([Y.common,Y.displacementmap]),vertexShader:Vc.depth_vert,fragmentShader:Vc.depth_frag},normal:{uniforms:Ko([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:Vc.meshnormal_vert,fragmentShader:Vc.meshnormal_frag},sprite:{uniforms:Ko([Y.sprite,Y.fog]),vertexShader:Vc.sprite_vert,fragmentShader:Vc.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vc.background_vert,fragmentShader:Vc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:Vc.backgroundCube_vert,fragmentShader:Vc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vc.cube_vert,fragmentShader:Vc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vc.equirect_vert,fragmentShader:Vc.equirect_frag},distance:{uniforms:Ko([Y.common,Y.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vc.distance_vert,fragmentShader:Vc.distance_frag},shadow:{uniforms:Ko([Y.lights,Y.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:Vc.shadow_vert,fragmentShader:Vc.shadow_frag}};Hc.physical={uniforms:Ko([Hc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:Vc.meshphysical_vert,fragmentShader:Vc.meshphysical_frag};var Uc={r:0,b:0,g:0},Wc=new U,Gc=new H;Gc.set(-1,0,0,0,1,0,0,0,1);function Kc(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new la(1,1,1),new $o({name:`BackgroundCubeMaterial`,uniforms:Go(Hc.backgroundCube.uniforms),vertexShader:Hc.backgroundCube.vertexShader,fragmentShader:Hc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Wc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Gc),l.material.toneMapped=Bt.getTransfer(i.colorSpace)!==Ge,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new Bo(2,2),new $o({name:`BackgroundMaterial`,uniforms:Go(Hc.background.uniforms),vertexShader:Hc.background.vertexShader,fragmentShader:Hc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Bt.getTransfer(i.colorSpace)!==Ge,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Uc,Yo(e)),n.buffers.color.setClear(Uc.r,Uc.g,Uc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function qc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Jc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Yc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(L(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Xc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new zr,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Zc=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ia(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new la(5,5,5),i=new $o({name:`CubemapFromEquirect`,uniforms:Go(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new gc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Qc=256,$c=3,el=20,tl=256,nl=16,rl=3,il=new V,al=new G,ol=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gc(1,10,null),this._boxMesh=new q(new la(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=il}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(al));let h=new gc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qc,Dt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Qc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sl(e,!1,!1),n=Math.log2(e)-$c;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ll(),this._integrationMaterial=ul());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/nl);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-rl)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(tl*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dl());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function sl(e,t,n){return new Zc(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:Ue,depthBuffer:n})}function cl(e,t,n){return new $o({name:e,uniforms:t,vertexShader:Vc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ll(){return cl(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tl}u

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
	`)}function ul(){return cl(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nl}},`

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
	`)}function dl(){return cl(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${el}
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
	`)}function fl(){return cl(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function pl(){return cl(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ml(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Zc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ol(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ol(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function hl(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?yr:vr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function _l(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function vl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function yl(e,t,n){let r=new WeakMap,i=new Zt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new en(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new B(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function bl(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var xl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Sl(e,t,n,r,i,a){let o=new $t(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new jr;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new es({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new cc(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new $t(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new $t(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new oa(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Bt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=xl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Cl=new Xt,wl=new oa(1,1),Tl=new sa(1),El=new en,Dl=new tn,Ol=new ia,kl=[],Al=[],jl=new Float32Array(16),Ml=new Float32Array(9),Nl=new Float32Array(4);function Pl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=kl[i];if(a===void 0&&(a=new Float32Array(i),kl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Fl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Il(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ll(e,t){let n=Al[t];n===void 0&&(n=new Int32Array(t),Al[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Rl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function zl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fl(n,t))return;e.uniform2fv(this.addr,t),Il(n,t)}}function Bl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Fl(n,t))return;e.uniform3fv(this.addr,t),Il(n,t)}}function Vl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fl(n,t))return;e.uniform4fv(this.addr,t),Il(n,t)}}function Hl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Il(n,t)}else{if(Fl(n,r))return;Nl.set(r),e.uniformMatrix2fv(this.addr,!1,Nl),Il(n,r)}}function Ul(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Il(n,t)}else{if(Fl(n,r))return;Ml.set(r),e.uniformMatrix3fv(this.addr,!1,Ml),Il(n,r)}}function Wl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Il(n,t)}else{if(Fl(n,r))return;jl.set(r),e.uniformMatrix4fv(this.addr,!1,jl),Il(n,r)}}function Gl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Kl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fl(n,t))return;e.uniform2iv(this.addr,t),Il(n,t)}}function ql(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Fl(n,t))return;e.uniform3iv(this.addr,t),Il(n,t)}}function Jl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fl(n,t))return;e.uniform4iv(this.addr,t),Il(n,t)}}function Yl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fl(n,t))return;e.uniform2uiv(this.addr,t),Il(n,t)}}function Zl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Fl(n,t))return;e.uniform3uiv(this.addr,t),Il(n,t)}}function Ql(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fl(n,t))return;e.uniform4uiv(this.addr,t),Il(n,t)}}function $l(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function eu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?$l(wl):Cl,n.setTexture2D(t||a,i)}function tu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Dl,i)}function nu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?$l(Tl):Ol,n.setTextureCube(t||a,i)}function ru(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||El,i)}function iu(e){switch(e){case 5126:return Rl;case 35664:return zl;case 35665:return Bl;case 35666:return Vl;case 35674:return Hl;case 35675:return Ul;case 35676:return Wl;case 5124:case 35670:return Gl;case 35667:case 35671:return Kl;case 35668:case 35672:return ql;case 35669:case 35673:return Jl;case 5125:return Yl;case 36294:return Xl;case 36295:return Zl;case 36296:return Ql;case 35678:case 36198:case 36298:case 36306:case 35682:return eu;case 35679:case 36299:case 36307:return tu;case 35680:case 36300:case 36308:case 36293:return nu;case 36289:case 36303:case 36311:case 36292:return ru}}function au(e,t){e.uniform1fv(this.addr,t)}function ou(e,t){let n=Pl(t,this.size,2);e.uniform2fv(this.addr,n)}function su(e,t){let n=Pl(t,this.size,3);e.uniform3fv(this.addr,n)}function cu(e,t){let n=Pl(t,this.size,4);e.uniform4fv(this.addr,n)}function lu(e,t){let n=Pl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function uu(e,t){let n=Pl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function du(e,t){let n=Pl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fu(e,t){e.uniform1iv(this.addr,t)}function pu(e,t){e.uniform2iv(this.addr,t)}function mu(e,t){e.uniform3iv(this.addr,t)}function hu(e,t){e.uniform4iv(this.addr,t)}function gu(e,t){e.uniform1uiv(this.addr,t)}function _u(e,t){e.uniform2uiv(this.addr,t)}function vu(e,t){e.uniform3uiv(this.addr,t)}function yu(e,t){e.uniform4uiv(this.addr,t)}function bu(e,t,n){let r=this.cache,i=t.length,a=Ll(n,i);Fl(r,a)||(e.uniform1iv(this.addr,a),Il(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?$l(wl):Cl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function xu(e,t,n){let r=this.cache,i=t.length,a=Ll(n,i);Fl(r,a)||(e.uniform1iv(this.addr,a),Il(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Dl,a[e])}function Su(e,t,n){let r=this.cache,i=t.length,a=Ll(n,i);Fl(r,a)||(e.uniform1iv(this.addr,a),Il(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?$l(Tl):Ol;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Cu(e,t,n){let r=this.cache,i=t.length,a=Ll(n,i);Fl(r,a)||(e.uniform1iv(this.addr,a),Il(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||El,a[e])}function wu(e){switch(e){case 5126:return au;case 35664:return ou;case 35665:return su;case 35666:return cu;case 35674:return lu;case 35675:return uu;case 35676:return du;case 5124:case 35670:return fu;case 35667:case 35671:return pu;case 35668:case 35672:return mu;case 35669:case 35673:return hu;case 5125:return gu;case 36294:return _u;case 36295:return vu;case 36296:return yu;case 35678:case 36198:case 36298:case 36306:case 35682:return bu;case 35679:case 36299:case 36307:return xu;case 35680:case 36300:case 36308:case 36293:return Su;case 36289:case 36303:case 36311:case 36292:return Cu}}var Tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=iu(t.type)}},Eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wu(t.type)}},Du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ou=/(\w+)(\])?(\[|\.)?/g;function ku(e,t){e.seq.push(t),e.map[t.id]=t}function Au(e,t,n){let r=e.name,i=r.length;for(Ou.lastIndex=0;;){let a=Ou.exec(r),o=Ou.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ku(n,l===void 0?new Tu(s,e,t):new Eu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Du(s),ku(n,e)),n=e}}}var ju=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Au(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Mu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Nu=37297,Pu=0;function Fu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Iu=new H;function Lu(e){Bt._getMatrix(Iu,Bt.workingColorSpace,e);let t=`mat3( ${Iu.elements.map(e=>e.toFixed(4))} )`;switch(Bt.getTransfer(e)){case We:return[t,`LinearTransferOETF`];case Ge:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ru(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Fu(e.getShaderSource(t),r)}return i}function zu(e,t){let n=Lu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Bu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Vu(e,t){let n=Bu[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Hu=new V;function Uu(){return Bt.getLuminanceCoefficients(Hu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Hu.x.toFixed(4)}, ${Hu.y.toFixed(4)}, ${Hu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Wu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(qu).join(`
`)}function Gu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ku(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function qu(e){return e!==``}function Ju(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(e){return e.replace(Xu,Qu)}function Qu(e,t){let n=Vc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Zu(n)}var $u=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(e){return e.replace($u,td)}function td(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function nd(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var rd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function id(e){return rd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var ad={302:`ENVMAP_MODE_REFRACTION`};function od(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ad[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var sd={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function cd(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:sd[e.combine]||`ENVMAP_BLENDING_NONE`}function ld(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=id(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=od(n),d=cd(n),f=Wu(n),p=Gu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(qu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(qu).join(`
`),g.length>0&&(g+=`
`)):(h=[nd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(qu).join(`
`),g=[nd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Vc.tonemapping_pars_fragment,n.toneMapping===0?``:Vu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Vc.colorspace_pars_fragment,zu(`linearToOutputTexel`,n.outputColorSpace),Uu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(qu).join(`
`)),o=Zu(o),o=Ju(o,n),o=Yu(o,n),s=Zu(s),s=Ju(s,n),s=Yu(s,n),o=ed(o),s=ed(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Mu(i,i.VERTEX_SHADER,v),x=Mu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ru(i,b,`vertex`),n=Ru(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ju(i,m),w=Ku(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Nu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Pu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ud=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fd(e),t.set(e,n)),n}},fd=class{constructor(e){this.id=ud++,this.code=e,this.usedTimes=0}};function pd(e){return e===1030||e===37490||e===36285}function md(e,t,n,r,i,a){let o=new pn,s=new dd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Hc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,ne=m.isBatchedMesh===!0,j=!!i.map,re=!!i.matcap,M=!!b,ie=M&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,N=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,De=ve&&!!i.sheenColorMap,Oe=ve&&!!i.sheenRoughnessMap,ke=!!i.specularMap,Ae=!!i.specularColorMap,je=!!i.specularIntensityMap,Me=ye&&!!i.transmissionMap,Ne=ye&&!!i.thicknessMap,Pe=!!i.gradientMap,Fe=!!i.alphaMap,P=i.alphaTest>0,Ie=!!i.alphaHash,Le=!!i.extensions,Re=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=e.toneMapping);let F=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ze={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ne,batchingColor:ne&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:j,matcap:re,envMap:M,envMapMode:M&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?F.length-1:null,envMapSize:ie?F[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&pd(i.normalMap.format),metalnessMap:N,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:ye,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Fe,alphaTest:P,alphaHash:Ie,combine:i.combine,mapUv:j&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:N&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&p(i.sheenRoughnessMap.channel),specularMapUv:ke&&p(i.specularMap.channel),specularColorMapUv:Ae&&p(i.specularColorMap.channel),specularIntensityMapUv:je&&p(i.specularIntensityMap.channel),transmissionMapUv:Me&&p(i.transmissionMap.channel),thicknessMapUv:Ne&&p(i.thicknessMap.channel),alphaMapUv:Fe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(j||Fe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,decodeVideoTexture:j&&i.map.isVideoTexture===!0&&Bt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Le&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Le&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Hc[t];n=Xo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new ld(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function hd(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function gd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _d(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vd(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||gd),r.length>1&&r.sort(t||_d),i.length>1&&i.sort(t||_d)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function yd(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new vd,e.set(t,[i])):n>=r.length?(i=new vd,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function bd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new G};break;case`SpotLight`:n={position:new V,direction:new V,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function xd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Sd=0;function Cd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function wd(e){let t=new bd,n=xd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new U,o=new U;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Cd);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Sd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Td(e){let t=new wd(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Ed(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Td(e),t.set(n,[a])):r>=i.length?(a=new Td(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Dd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Od=`uniform sampler2D shadow_pass;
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
}`,kd=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Ad=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],jd=new U,Md=new V,Nd=new V;function Pd(e,t,n){let r=new Pi,a=new B,o=new B,c=new Zt,l=new os,u=new ss,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new $o({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:Dd,fragmentShader:Od}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new jr;y.setAttribute(`position`,new _r(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new q(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new $t(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new oa(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new Zc(a.x),p.map.depthTexture=new sa(a.x,h)):(p.map=new $t(a.x,a.y),p.map.depthTexture=new oa(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Md.setFromMatrixPosition(d.matrixWorld),e.position.copy(Md),Nd.copy(e.position),Nd.add(kd[t]),e.up.copy(Ad[t]),e.lookAt(Nd),e.updateMatrixWorld(),n.makeTranslation(-Md.x,-Md.y,-Md.z),jd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(jd,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new $t(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Fd(e,t){function n(){let t=!1,n=new Zt,r=null,i=new Zt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=it[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,j=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),ne=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(re)[1]),ne=j>=1);let M=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new Zt().fromArray(ae),ce=new Zt().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),N(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),N(e.CULL_FACE),_e(0);function N(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(N(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):N(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(N(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(ne&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(N(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?N(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+te-1),M!==t&&(e.activeTexture(t),M=t)}function Te(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+te-1:M);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function Ee(){let t=ie[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function P(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ie(t){return d[t]===void 0?e.getParameter(t):d[t]}function Le(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Re(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function F(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function ze(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function I(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},M=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:N,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Fe,texImage3D:P,pixelStorei:Le,getParameter:Ie,updateUBOMapping:ze,uniformBlockBinding:I,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:Re,viewport:F,reset:Be}}function Id(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new B,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Ze(`canvas`)}function O(e,t,n){let r=1,i=Me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&(s=u.get(`EXT_texture_norm16`),s||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?We:Bt.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function ne(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function M(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ie(e){oe(e.target)}function ae(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),M(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),M(e),ue(e)}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ue(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&oe(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let N=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,n){let r=f.get(t);if(t.isVideoTexture&&Ae(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function pe(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?Se(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let me={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},he={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,me[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,me[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,me[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,he[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,he[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,ge[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),re(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=de(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=ye(r.start,n.width,4),c=ye(t.start,n.width,4);r.start<=i+1&&s===c&&ye(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function xe(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ve(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Bt.getPrimaries(Bt.workingColorSpace),r=n.colorSpace===``?null:Bt.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=O(n.image,!1,p.maxTextureSize);t=je(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=te(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);_e(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=j(n,t);if(n.isDepthTexture)u=ne(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&be(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=Lc(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=Lc(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Me(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Me(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Se(t,n,r){if(n.image.length!==6)return;let i=ve(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Bt.getPrimaries(Bt.workingColorSpace),s=n.colorSpace===``?null:Bt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=je(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=te(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=j(n,h);_e(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=ne(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Me(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Ce(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=te(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),ke(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Oe(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ne(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ke(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=te(a.internalFormat,o,s,a.normalized,a.colorSpace);ke(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?pe(n.depthTexture,0):fe(n.depthTexture,0);let s=a.__webglTexture,c=Oe(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)ke(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)ke(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Te(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(n.__webglFramebuffer[0],t,0):Te(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),we(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),we(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let De=[];function Oe(e){return Math.min(p.maxSamples,e.samples)}function ke(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ae(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function je(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Bt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=N;return e>=p.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?xe(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?xe(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=pe,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&Ce(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,ae),re(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&ke(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=te(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),we(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),_e(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Ce(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else Ce(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),_e(s,i),Ce(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),_e(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Ce(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else Ce(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ke(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(De.length=0,De.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&De.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ke,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}C.clear(),b.clear()}}function Ld(e,t){function n(n,r=``){let i,a=Bt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Rd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zd=`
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

}`,Bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $o({vertexShader:Rd,fragmentShader:zd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new Bo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vd=class extends at{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new Bd,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new B,k=null,A=null,ee=new rc;ee.viewport=new Zt;let te=new rc;te.viewport=new Zt;let ne=[ee,te],j=new _c,re=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new jn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new jn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new jn,C[e]=t),t.getHandSpace()};function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}re=null,M=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new $t(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new oa(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new $t(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=te.near=ee.near=t,j.far=te.far=ee.far=n,(re!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,M=j.far),j.layers.mask=e.layers.mask|6,ee.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=lt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let le=null;function ue(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new rc,o.layers.enable(n),o.viewport=new Zt,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ca,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let N=new zc;N.setAnimationLoop(ue),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},Hd=new U,Ud=new H;Ud.set(-1,0,0,0,1,0,0,0,1);function Wd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Yo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Hd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ud),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Gd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Kd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qd=null;function Jd(){return qd===null&&(qd=new vi(Kd,16,16,A,_),qd.name=`DFG_LUT`,qd.minFilter=s,qd.magFilter=s,qd.wrapS=n,qd.wrapT=n,qd.generateMipmaps=!1,qd.needsUpdate=!0),qd}var Yd=class{constructor(e={}){let{canvas:t=Qe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([te,ee,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,A=null,ne=[],j=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,ie=!1,ae=null,oe=null,se=null,ce=null;this._outputColorSpace=He;let le=0,ue=0,N=null,de=-1,fe=null,pe=new Zt,me=new Zt,he=null,ge=new G(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new Zt(0,0,ve,ye),we=new Zt(0,0,ve,ye),Te=!1,Ee=new Pi,De=new Ii,Oe=!1,ke=!1,Ae=new U,je=new V,Me=new Zt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return N===null?be:1}let P=n;function Ie(e,n){return t.getContext(e,n)}let Le,Re,F,ze,I,Be,Ve,Ue,We,Ge,Ke,qe,Ye,Xe,Ze,$e,tt,nt,it,at,ot,st,ct;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,z,!1),t.addEventListener(`webglcontextrestored`,dt,!1),t.addEventListener(`webglcontextcreationerror`,ft,!1),P===null){let t=`webgl2`;if(P=Ie(t,e),P===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}lt()}catch(e){throw t.removeEventListener(`webglcontextlost`,z,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),R(`WebGLRenderer: `+e.message),e}function lt(){Le=new hl(P),Le.init(),ot=new Ld(P,Le),Re=new Yc(P,Le,e,ot),F=new Fd(P,Le),Re.reversedDepthBuffer&&m&&F.buffers.depth.setReversed(!0),oe=P.createFramebuffer(),se=P.createFramebuffer(),ce=P.createFramebuffer(),ze=new vl(P),I=new hd,Be=new Id(P,Le,F,I,Re,ot,ze),Ve=new ml(M),Ue=new Bc(P),st=new qc(P,Ue),We=new gl(P,Ue,ze,st),Ge=new bl(P,We,Ue,st,ze),nt=new yl(P,Re,Be),Ze=new Xc(I),Ke=new md(M,Ve,Le,Re,st,Ze),qe=new Wd(M,I),Ye=new yd,Xe=new Ed(Le),tt=new Kc(M,Ve,F,Ge,x,s),$e=new Pd(M,Ge,Re),ct=new Gd(P,ze,Re,F),it=new Jc(P,Le,ze),at=new _l(P,Le,ze),ze.programs=Ke.programs,M.capabilities=Re,M.extensions=Le,M.properties=I,M.renderLists=Ye,M.shadowMap=$e,M.state=F,M.info=ze}S!==1009&&(re=new Sl(S,t.width,t.height,o,r,i));let ut=new Vd(M,P);this.xr=ut,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){ut.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(Fe()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=C.has(t)}if(e){let e=N.texture.type,t=w.has(e),n=tt.getClearColor(),r=tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,z,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),tt.dispose(),Ye.dispose(),Xe.dispose(),Be.dispose(),I.dispose(),Ve.dispose(),Ge.dispose(),We.dispose(),st.dispose(),ct.dispose(),Ke.dispose(),ut.dispose(),ut.removeEventListener(`sessionstart`,yt),ut.removeEventListener(`sessionend`,bt),xt.stop()};function z(e){e.preventDefault(),et(`WebGLRenderer: Context Lost.`),ie=!0}function dt(){et(`WebGLRenderer: Context Restored.`),ie=!1;let e=ze.autoReset,t=$e.enabled,n=$e.autoUpdate,r=$e.needsUpdate,i=$e.type;lt(),ze.autoReset=e,$e.enabled=t,$e.autoUpdate=n,$e.needsUpdate=r,$e.type=i}function ft(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pt(e){let t=e.target;t.removeEventListener(`dispose`,pt),mt(t)}function mt(e){ht(e),I.remove(e)}function ht(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Ke.releaseProgram(e)}),e.isShaderMaterial&&Ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Mt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=We.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;st.setup(i,r,s,n,c);let h,g=it;if(c!==null&&(h=Ue.get(c),g=at,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ue.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),Oe===!0&&Ze.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ot(e,t,r),e.side=0,e.needsUpdate=!0,Ot(e,t,r),e.side=2):Ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),A=Xe.get(n),A.init(t),j.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ae!==null&&ae.updateLights(A.state.lightsArray),ke=this.localClippingEnabled,Oe=Ze.init(this.clippingPlanes,ke),Oe===!0&&Ze.setGlobalState(this.clippingPlanes,t),ae!==null&&$e.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gt(o,n,t,e),r.add(o)}else gt(i,n,t,e),r.add(i)}}),A=j.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function vt(e){_t&&_t(e)}function yt(){xt.stop()}function bt(){xt.start()}let xt=new zc;xt.setAnimationLoop(vt),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){_t=e,ut.setAnimationLoop(e),e===null?xt.stop():xt.start()},ut.addEventListener(`sessionstart`,yt),ut.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=ut.enabled===!0&&ut.isPresenting===!0,r=re!==null&&(N===null||n)&&re.begin(M,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(t),t=ut.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,N),A=Xe.get(e,j.length),A.init(t),A.state.textureUnits=Be.getTextureUnits(),j.push(A),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?De.setFromArrayCamera(t):Ee.setFromProjectionMatrix(Ae,Je,t.reversedDepth),ke=this.localClippingEnabled,Oe=Ze.init(this.clippingPlanes,ke),O=Ye.get(e,ne.length),O.init(),ne.push(O),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,M.sortObjects)}St(e,t,0,M.sortObjects),O.finish(),ae!==null&&ae.updateLights(A.state.lightsArray),M.sortObjects===!0&&O.sort(xe,Se),Pe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Pe&&tt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&Ze.beginShadows();let i=A.state.shadowsArray;if($e.render(i,e,t),Oe===!0&&Ze.endShadows(),(r&&re.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);Pe&&tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(O,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Pe&&tt.render(e),Ct(O,e,t)}N!==null&&ue===0&&(Be.updateMultisampleRenderTarget(N),Be.updateRenderTargetMipmap(N)),r&&re.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),st.resetDefaultState(),de=-1,fe=null,j.pop(),j.length>0?(A=j[j.length-1],Be.setTextureUnits(A.state.textureUnits),Oe===!0&&Ze.setGlobalState(M.clippingPlanes,A.state.camera)):A=null,ne.pop(),O=ne.length>0?ne[ne.length-1]:null,ae!==null&&ae.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let i=Ge.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ge.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Me.z,s,t)}}else a.visible&&O.push(e,i,a,n,Me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Oe===!0&&Ze.setGlobalState(M.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new $t(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,Re.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ge),_e=M.getClearAlpha(),_e<1&&M.setClearColor(0xffffff,.5),M.clear(),Pe&&tt.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),Oe===!0&&Ze.setGlobalState(M.clippingPlanes,r),Tt(e,n,r),Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,d),M.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),M.toneMapping=f}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ot(e,t,n){t.isScene!==!0&&(t=Ne);let r=I.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=Ke.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=Ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return jt(e,s),d}else s.uniforms=Ke.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,M),d=Ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ze.uniform),jt(e,s),r.needsLights=Nt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Dt(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function kt(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function At(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ju.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function jt(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Mt(e,t,n,r,i){t.isScene!==!0&&(t=Ne),Be.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Bt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),y=A.state.lights;if(Oe===!0&&(ke===!0||e!==fe)){let t=e===fe&&r.id===de;Ze.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ze.numPlanes||v.numIntersection!==Ze.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Dt(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?kt(r,t,i,s,h):Ot(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,je.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,Be),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,Be),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,Be),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,Be)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,Be))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,Be),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,Be),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,Be));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&nt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Jd()),w){if(E.setValue(P,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&B(O,T),a&&r.fog===!0&&qe.refreshFogUniforms(O,a),qe.refreshMaterialUniforms(O,r,be,ye,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}ju.upload(P,At(v),O,Be)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ju.upload(P,At(v),O,Be),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ct.update(n,S),ct.bind(n,S)}}return S}function B(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Nt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)Be.setupRenderTarget(e);else if(o.__hasExternalTextures)Be.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Be.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Be.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).floor(),me.copy(we).multiplyScalar(be).floor(),he=Te;if(n!==0&&(r=oe),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function Pt(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Re.textureFormatReadable(e.format),t.__typeReadable=Re.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=Pt(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,ot.convert(c),ot.convert(l),a)}finally{let e=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=Pt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,ot.convert(l),ot.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await rt(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Be.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ot.convert(t.format),_=ot.convert(t.type),v;t.isData3DTexture?(Be.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Be.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(Be.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,se),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&Be.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Be.setTextureCube(e,0):e.isData3DTexture?Be.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Be.setTexture2DArray(e,0):Be.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){le=0,ue=0,N=null,F.reset(),st.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Je}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}},X={player:{runSpeed:9.5,acceleration:105,airAcceleration:52,friction:95,jumpHeight:3.3,doubleJumpHeight:2.6,gravity:40,fallGravityMultiplier:1.35,maxFallSpeed:32,coyoteTime:.12,jumpBuffer:.13,jumpCutMultiplier:.45,groundPoundSpeed:34,groundPoundHang:.2,groundPoundRadius:3.2,stompBounce:2.6,spinTime:.36,spinRadius:2,spinMaxLoops:4,spinHop:.9,turnSpeed:24,hoverTime:0,hoverFallSpeed:.6,radius:.45,height:1.6,maxHearts:3,livesPerLevel:3,invincibleTime:1.4},camera:{fov:50,distance:11.5,minDistance:2.2,pitch:.43,minPitch:-.15,maxPitch:1.15,followSharpness:10,keySpeed:2.4,stickSpeed:3,mouseSensitivity:.005,autoFollow:!0,autoFollowStrength:.9},kicksModel:{url:`models/fierce-kicks.glb`,turn:0},rocket:{fuel:2.6,thrust:62,maxRiseSpeed:9,airSpeedBonus:1.35},kick:{ballSpeed:34,ballLift:4,reach:2},dunk:{jumpHeight:7.5,slamRadius:5,ringBoost:18},build:{maxBlocks:6,blockLife:7,blockSize:2},enemies:{blobSpeed:2.4,blobChaseSpeed:4.6,chaseRange:7},colors:{skin:`#ffe0cb`,hair:`#16141c`,hairShine:`#a9b6dd`,jersey:`#1f7cff`,jerseyTrim:`#ffffff`,number:`#ffd23f`,shorts:`#14254f`,socks:`#ffffff`,sneakers:`#7cff3a`,sneakerSole:`#ffffff`},jerseyNumber:`9`,jerseyName:`JOJO`,graphics:{quality:`auto`,style:`toy`,ambientOcclusion:!0,maxPixelRatio:1.5,shadows:!0,shadowMapSize:2048,bloomStrength:.5,bloomRadius:.5,bloomThreshold:1.05,saturation:1.18,contrast:1.06,vignette:.32,exposure:.95},audio:{musicVolume:.32,sfxVolume:.6},cheats:{unlockAllWorlds:!1,infiniteRocket:!1,godMode:!1,showColliders:!1}},Xd=typeof window<`u`&&(window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform)),Zd=null;try{Zd=localStorage.getItem(`jojo-graphics`)}catch{}var Qd=Zd||X.graphics.quality,$d=Qd===`high`||Qd!==`low`&&!Xd,ef=typeof window<`u`&&window.devicePixelRatio||1,tf={high:$d,mode:$d?`high`:`low`,style:X.graphics.style||`toy`,physical:$d,ao:$d&&X.graphics.ambientOcclusion,shadows:$d&&X.graphics.shadows,shadowMapSize:X.graphics.shadowMapSize,bloom:$d,extraLights:$d,msaa:$d?4:0,pixelRatio:Math.min(ef,$d?X.graphics.maxPixelRatio:1),maxPixelRatio:Math.min(ef,$d?2:1.5),minPixelRatio:$d?.85:.55};function nf(e){try{localStorage.setItem(`jojo-graphics`,e)}catch{}location.reload()}var rf=class extends Rn{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new la;e.deleteAttribute(`uv`);let t=new ts({side:1}),n=new ts,r=new sc(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new q(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new Ai(e,n,6),o=new kn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new q(e,af(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new q(e,af(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new q(e,af(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new q(e,af(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new q(e,af(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new q(e,af(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function af(e){return new as({color:0,emissive:0xffffff,emissiveIntensity:e})}var of=e=>document.getElementById(e),sf=56,cf=(e,t)=>{try{e.setPointerCapture(t)}catch{}},lf=class{constructor(e){this.input=e,this.move={x:0,y:0},this.buttons={jump:!1,pound:!1,action:!1,spin:!1,pause:!1},this.lookDX=0,this.lookDY=0,this.skip=!1,this.used=!1,this.stickId=null,this.lookId=null,this.base=of(`stick-base`),this.knob=of(`stick-knob`);let t=of(`stick-zone`);t.addEventListener(`pointerdown`,e=>{this.stickId===null&&(this.touched(e),this.stickId=e.pointerId,this.origin={x:e.clientX,y:e.clientY},cf(t,e.pointerId),this.base.style.left=`${e.clientX}px`,this.base.style.top=`${e.clientY}px`,this.base.classList.add(`active`),this.updateStick(e))}),t.addEventListener(`pointermove`,e=>{e.pointerId===this.stickId&&this.updateStick(e)});let n=e=>{e.pointerId===this.stickId&&(this.stickId=null,this.move.x=0,this.move.y=0,this.knob.style.transform=``,this.base.style.left=``,this.base.style.top=``,this.base.classList.remove(`active`))};t.addEventListener(`pointerup`,n),t.addEventListener(`pointercancel`,n);let r=of(`look-zone`);r.addEventListener(`pointerdown`,e=>{this.lookId===null&&(this.touched(e),this.lookId=e.pointerId,this.last={x:e.clientX,y:e.clientY},cf(r,e.pointerId))}),r.addEventListener(`pointermove`,e=>{e.pointerId===this.lookId&&(this.lookDX+=e.clientX-this.last.x,this.lookDY+=e.clientY-this.last.y,this.last={x:e.clientX,y:e.clientY})});let i=e=>{e.pointerId===this.lookId&&(this.lookId=null)};r.addEventListener(`pointerup`,i),r.addEventListener(`pointercancel`,i);let a=(e,t)=>{e.addEventListener(`pointerdown`,n=>{this.touched(n),n.preventDefault(),cf(e,n.pointerId),this.buttons[t]=!0,e.classList.add(`down`);try{navigator.vibrate&&navigator.userActivation&&navigator.userActivation.hasBeenActive&&navigator.vibrate(8)}catch{}});let n=()=>{this.buttons[t]=!1,e.classList.remove(`down`)};e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`lostpointercapture`,n)};a(of(`tb-jump`),`jump`),a(of(`tb-pound`),`pound`),a(of(`tb-action`),`action`),a(of(`tb-spin`),`spin`),a(of(`tb-pause`),`pause`);let o=of(`skip-hint`);o.addEventListener(`pointerdown`,e=>{this.skip=!0,cf(o,e.pointerId)});let s=()=>{this.skip=!1};o.addEventListener(`pointerup`,s),o.addEventListener(`pointercancel`,s)}updateStick(e){let t=e.clientX-this.origin.x,n=e.clientY-this.origin.y,r=Math.hypot(t,n);r>sf&&(t*=sf/r,n*=sf/r),this.knob.style.transform=`translate(${t}px, ${n}px)`;let i=Math.min(1,Math.max(0,(Math.hypot(t,n)/sf-.12)/.8)),a=Math.atan2(n,t);this.move.x=Math.cos(a)*i,this.move.y=-Math.sin(a)*i}touched(e){e.pointerType!==`mouse`&&(this.used=!0,this.input.lastDevice=`touch`,document.body.classList.add(`touch`))}takeLook(){let e={x:this.lookDX,y:this.lookDY};return this.lookDX=0,this.lookDY=0,e}},uf={jump:{keys:[`Space`],pad:[0]},pound:{keys:[`ShiftLeft`,`ShiftRight`],pad:[1,6]},action:{keys:[`KeyE`],pad:[2,7,5]},spin:{keys:[`KeyF`,`KeyQ`],pad:[3,4]},pause:{keys:[`Escape`,`KeyP`],pad:[9]},confirm:{keys:[`Enter`,`Space`,`KeyE`],pad:[0]},back:{keys:[`Escape`,`Backspace`],pad:[1]},up:{keys:[`ArrowUp`,`KeyW`],pad:[12]},down:{keys:[`ArrowDown`,`KeyS`],pad:[13]},left:{keys:[`ArrowLeft`,`KeyA`],pad:[14]},right:{keys:[`ArrowRight`,`KeyD`],pad:[15]}},df=.2,ff={jump:`jump`,pound:`pound`,action:`action`,spin:`spin`,pause:`pause`},pf=class{constructor(e){this.keys=new Set,this.state={},this.prev={},this.move={x:0,y:0},this.look={x:0,y:0},this.mouseDX=0,this.mouseDY=0,this.mouseDragging=!1,this.lastDevice=`keyboard`,this.gamepadIndex=null,this.stickNav={up:!1,down:!1,left:!1,right:!1},window.addEventListener(`keydown`,e=>{[`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Tab`].includes(e.code)&&e.preventDefault(),this.keys.add(e.code),this.lastDevice=`keyboard`,document.body.classList.remove(`touch`)}),window.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>this.keys.clear()),e.addEventListener(`mousedown`,()=>{this.mouseDragging=!0}),window.addEventListener(`mouseup`,()=>{this.mouseDragging=!1}),window.addEventListener(`mousemove`,e=>{this.mouseDragging&&(this.mouseDX+=e.movementX||0,this.mouseDY+=e.movementY||0)}),this.touch=typeof document<`u`&&document.getElementById(`touch`)?new lf(this):null,window.addEventListener(`gamepadconnected`,e=>{this.gamepadIndex=e.gamepad.index,this.lastDevice=`gamepad`}),window.addEventListener(`gamepaddisconnected`,e=>{this.gamepadIndex===e.gamepad.index&&(this.gamepadIndex=null)})}getPad(){let e=navigator.getGamepads?navigator.getGamepads():[];if(this.gamepadIndex!==null&&e[this.gamepadIndex])return e[this.gamepadIndex];for(let t of e)if(t&&t.connected)return this.gamepadIndex=t.index,t;return null}update(e){let t=this.getPad();for(let e in uf){this.prev[e]=this.state[e]||!1;let n=uf[e],r=n.keys.some(e=>this.keys.has(e));if(t)for(let e of n.pad)t.buttons[e]&&(t.buttons[e].pressed||t.buttons[e].value>.5)&&(r=!0,this.lastDevice=`gamepad`);this.touch&&(ff[e]&&this.touch.buttons[ff[e]]&&(r=!0),e===`confirm`&&this.touch.skip&&(r=!0)),this.state[e]=r}let n=0,r=0;this.keys.has(`KeyA`)&&--n,this.keys.has(`KeyD`)&&(n+=1),this.keys.has(`KeyW`)&&(r+=1),this.keys.has(`KeyS`)&&--r;let i=0,a=0,o=0,s=0;t&&(i=mf(t.axes[0]||0),a=mf(t.axes[1]||0),o=mf(t.axes[2]||0),s=mf(t.axes[3]||0),Math.abs(i)+Math.abs(a)+Math.abs(o)+Math.abs(s)>0&&(this.lastDevice=`gamepad`)),(Math.abs(i)>0||Math.abs(a)>0)&&(n=i,r=-a),this.touch&&(this.touch.move.x||this.touch.move.y)&&(n=this.touch.move.x,r=this.touch.move.y);let c=Math.hypot(n,r);c>1&&(n/=c,r/=c),this.move.x=n,this.move.y=r;let l=0,u=0;if(this.keys.has(`ArrowLeft`)&&--l,this.keys.has(`ArrowRight`)&&(l+=1),this.keys.has(`ArrowUp`)&&--u,this.keys.has(`ArrowDown`)&&(u+=1),this.look.keyX=l,this.look.keyY=u,this.look.stickX=o,this.look.stickY=s,this.look.mouseX=this.mouseDX,this.look.mouseY=this.mouseDY,this.mouseDX=0,this.mouseDY=0,this.touch){let e=this.touch.takeLook();this.look.mouseX+=e.x*1.5,this.look.mouseY+=e.y*1.1}let d={up:a<-.6,down:a>.6,left:i<-.6,right:i>.6};this.stickPressed={};for(let e in d)this.stickPressed[e]=d[e]&&!this.stickNav[e],this.stickNav[e]=d[e]}down(e){return!!this.state[e]}pressed(e){let t=!!this.state[e]&&!this.prev[e];return this.stickPressed&&this.stickPressed[e]?!0:t}released(e){return!this.state[e]&&!!this.prev[e]}rumble(e=.5,t=120){if(this.lastDevice===`touch`&&this.touch&&this.touch.used&&e>=.4&&navigator.vibrate)try{(!navigator.userActivation||navigator.userActivation.hasBeenActive)&&navigator.vibrate(Math.round(t*e))}catch{}let n=this.getPad(),r=n&&n.vibrationActuator;r&&r.playEffect&&r.playEffect(`dual-rumble`,{duration:t,strongMagnitude:e,weakMagnitude:e*.6}).catch(()=>{})}label(e){let t={jump:`Space`,pound:`Shift`,action:`E`,spin:`F`,pause:`Esc`,confirm:`Enter`},n={jump:`A`,pound:`B`,action:`X`,spin:`Y`,pause:`Start`,confirm:`A`},r={jump:`JUMP`,pound:`SLAM`,action:this.actionLabel||`GO`,spin:`SPIN`,pause:`II`,confirm:`Tap`};return this.lastDevice===`touch`?r[e]:this.lastDevice===`gamepad`?n[e]:t[e]}};function mf(e){return Math.abs(e)<df?0:Math.sign(e)*(Math.abs(e)-df)/.8}var hf=e=>440*2**((e-69)/12),gf=class{constructor(){this.ctx=null,this.musicOn=!0,this.sfxOn=!0,this.currentTrack=null,this.step=0,this.nextStepTime=0,this.loops={},this.coinCombo=0,this.coinComboTimer=0}init(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.9;let t=this.ctx.createDynamicsCompressor();t.threshold.value=-12,t.knee.value=8,t.ratio.value=6,t.attack.value=.004,t.release.value=.2,this.master.connect(t).connect(this.ctx.destination),this.reverb=this.ctx.createConvolver(),this.reverb.buffer=this.makeImpulse(2.4,2.8);let n=this.ctx.createGain();n.gain.value=.9,this.reverb.connect(n).connect(this.master),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicOn?X.audio.musicVolume:0,this.musicDuck=this.ctx.createGain(),this.musicGain.connect(this.musicDuck).connect(this.master);let r=this.ctx.createGain();r.gain.value=.32,this.musicDuck.connect(r).connect(this.reverb),this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.sfxOn?X.audio.sfxVolume:0,this.sfxGain.connect(this.master);let i=this.ctx.createGain();i.gain.value=.16,this.sfxGain.connect(i).connect(this.reverb);let a=this.ctx.sampleRate;this.noiseBuffer=this.ctx.createBuffer(1,a,this.ctx.sampleRate);let o=this.noiseBuffer.getChannelData(0);for(let e=0;e<a;e++)o[e]=Math.random()*2-1;setInterval(()=>this.scheduler(),25)}makeImpulse(e,t){let n=this.ctx.sampleRate,r=Math.floor(n*e),i=this.ctx.createBuffer(2,r,n);for(let e=0;e<2;e++){let a=i.getChannelData(e);for(let e=0;e<r;e++){let i=e/r;a[e]=(e<n*.012?0:Math.random()*2-1)*(1-i)**t}}return i}duck(e){this.ctx&&this.musicDuck.gain.setTargetAtTime(e?.55:1,this.ctx.currentTime,e?.08:.4)}setMusic(e){this.musicOn=e,this.musicGain&&this.musicGain.gain.setTargetAtTime(e?X.audio.musicVolume:0,this.ctx.currentTime,.1)}setSfx(e){this.sfxOn=e,this.sfxGain&&this.sfxGain.gain.setTargetAtTime(e?X.audio.sfxVolume:0,this.ctx.currentTime,.05)}tone({freq:e=440,endFreq:t=null,type:n=`square`,dur:r=.15,vol:i=.3,attack:a=.005,when:o=0,out:s=null,filter:c=null,detune:l=0,vibrato:u=0}){if(!this.ctx)return;let d=this.ctx.currentTime+o,f=this.ctx.createOscillator();if(f.type=n,f.frequency.setValueAtTime(e,d),f.detune.value=l,u&&r>.18){let e=this.ctx.createOscillator(),t=this.ctx.createGain();e.frequency.value=5.5,t.gain.setValueAtTime(0,d),t.gain.linearRampToValueAtTime(u,d+Math.min(.25,r*.6)),e.connect(t).connect(f.detune),e.start(d),e.stop(d+r+.05)}t&&f.frequency.exponentialRampToValueAtTime(Math.max(20,t),d+r);let p=this.ctx.createGain();p.gain.setValueAtTime(1e-4,d),p.gain.exponentialRampToValueAtTime(i,d+a),p.gain.exponentialRampToValueAtTime(1e-4,d+r);let m=f;if(c){let e=this.ctx.createBiquadFilter();e.type=c.type||`lowpass`,e.frequency.value=c.freq||2e3,e.Q.value=c.q||1,m.connect(e),m=e}m.connect(p).connect(s||this.sfxGain),f.start(d),f.stop(d+r+.05)}noise({dur:e=.2,vol:t=.3,freq:n=1e3,endFreq:r=null,type:i=`lowpass`,q:a=1,when:o=0,out:s=null,attack:c=.003}){if(!this.ctx)return;let l=this.ctx.currentTime+o,u=this.ctx.createBufferSource();u.buffer=this.noiseBuffer;let d=this.ctx.createBiquadFilter();d.type=i,d.frequency.setValueAtTime(n,l),r&&d.frequency.exponentialRampToValueAtTime(Math.max(20,r),l+e),d.Q.value=a;let f=this.ctx.createGain();f.gain.setValueAtTime(1e-4,l),f.gain.exponentialRampToValueAtTime(t,l+c),f.gain.exponentialRampToValueAtTime(1e-4,l+e),u.connect(d).connect(f).connect(s||this.sfxGain),u.start(l,Math.random()*.5),u.stop(l+e+.05)}play(e,t={}){if(!this.ctx||!this.sfxOn)return;let n=_f[e];n&&n(this,t)}coin(){if(!this.ctx)return;this.coinCombo=this.coinComboTimer>0?Math.min(this.coinCombo+1,12):0,this.coinComboTimer=.6;let e=hf(84+[0,2,4,5,7,9,11,12,14,16,17,19,21][this.coinCombo]);this.tone({freq:e,type:`square`,dur:.07,vol:.12,filter:{freq:5e3}}),this.tone({freq:e*1.5,type:`square`,dur:.22,vol:.12,when:.06,filter:{freq:5e3}}),this.tone({freq:e*2,type:`sine`,dur:.3,vol:.08,when:.06})}loop(e,t){if(this.ctx){if(t&&!this.loops[e]){let t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer,t.loop=!0;let n=this.ctx.createBiquadFilter();n.type=`bandpass`,n.frequency.value=700,n.Q.value=.8;let r=this.ctx.createGain();r.gain.value=1e-4,r.gain.setTargetAtTime(this.sfxOn?.22:0,this.ctx.currentTime,.04);let i=this.ctx.createOscillator();i.type=`sawtooth`,i.frequency.value=70;let a=this.ctx.createGain();a.gain.value=.12;let o=this.ctx.createBiquadFilter();o.type=`lowpass`,o.frequency.value=300,i.connect(o).connect(a).connect(r),t.connect(n).connect(r).connect(this.sfxGain),t.start(),i.start(),this.loops[e]={src:t,osc:i,g:r,f:n}}else if(!t&&this.loops[e]){let t=this.loops[e];t.g.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.05),setTimeout(()=>{try{t.src.stop(),t.osc.stop()}catch{}},300),delete this.loops[e]}}}loopPitch(e,t){let n=this.loops[e];n&&(n.f.frequency.value=500+t*900,n.osc.frequency.value=60+t*40)}update(e){this.coinComboTimer>0&&(this.coinComboTimer-=e)}playMusic(e){if(!this.ctx){this.pendingTrack=e;return}if(this.currentTrack&&this.currentTrack.name===e)return;let t=vf[e];t?(this.currentTrack={name:e,...t,pattern:Sf(t)},this.step=0,this.nextStepTime=this.ctx.currentTime+.1):this.currentTrack=null}stopMusic(){this.currentTrack=null}scheduler(){if(!this.ctx||!this.currentTrack)return;let e=this.currentTrack,t=60/e.bpm/4;for(;this.nextStepTime<this.ctx.currentTime+.12;)this.playStep(e,this.step,this.nextStepTime),this.nextStepTime+=t,this.step=(this.step+1)%e.pattern.length}playStep(e,t,n){let r=e.pattern[t],i=n-this.ctx.currentTime,a=this.musicGain,o=60/e.bpm/4;if(r.kick&&(this.tone({freq:160,endFreq:42,type:`sine`,dur:.26,vol:.6,when:i,out:a}),this.noise({dur:.02,vol:.12,freq:3e3,type:`highpass`,when:i,out:a})),r.snare&&(this.noise({dur:.16,vol:.2,freq:1900,type:`bandpass`,q:.6,when:i,out:a}),this.noise({dur:.08,vol:.1,freq:6e3,type:`highpass`,when:i,out:a}),this.tone({freq:210,endFreq:150,type:`triangle`,dur:.09,vol:.12,when:i,out:a})),r.hat&&this.noise({dur:.035,vol:.045,freq:9e3,type:`highpass`,when:i,out:a}),r.bass&&(this.tone({freq:hf(r.bass),type:e.bassWave||`triangle`,dur:o*1.8,vol:.26,when:i,out:a,filter:{freq:800}}),this.tone({freq:hf(r.bass-12),type:`sine`,dur:o*1.8,vol:.18,when:i,out:a})),r.lead){let t=hf(r.lead),n=o*(r.leadLen||1.6),s=e.leadWave||`square`,c=e.leadFilter||2600;this.tone({freq:t,type:s,dur:n,vol:.06,attack:.012,when:i,out:a,filter:{freq:c},detune:-7,vibrato:5}),this.tone({freq:t,type:s,dur:n,vol:.06,attack:.012,when:i,out:a,filter:{freq:c},detune:7,vibrato:5}),this.tone({freq:t*2,type:`sine`,dur:n*.8,vol:.02,when:i,out:a}),e.leadEcho&&this.tone({freq:t,type:`triangle`,dur:o*1.2,vol:.035,when:i+o*3,out:a,filter:{freq:1800}})}if(r.pad)for(let e of r.pad)this.tone({freq:hf(e),type:`sawtooth`,dur:o*15,vol:.022,attack:.25,when:i,out:a,filter:{freq:1100},detune:Math.random()*10-5});r.arp&&this.tone({freq:hf(r.arp),type:`triangle`,dur:o*.9,vol:.07,when:i,out:a})}},_f={jump:e=>e.tone({freq:300,endFreq:640,type:`square`,dur:.14,vol:.13,filter:{freq:2500}}),doubleJump:e=>{e.tone({freq:500,endFreq:1100,type:`square`,dur:.13,vol:.11,filter:{freq:3e3}}),e.noise({dur:.18,vol:.08,freq:3e3,endFreq:800,type:`bandpass`})},land:(e,t)=>e.noise({dur:.1,vol:.12*(t.strength||1),freq:500,endFreq:120}),step:e=>e.noise({dur:.04,vol:.035,freq:900,type:`bandpass`}),poundStart:e=>e.noise({dur:.25,vol:.13,freq:800,endFreq:3e3,type:`bandpass`,q:2}),pound:e=>{e.tone({freq:140,endFreq:35,type:`sine`,dur:.4,vol:.6}),e.noise({dur:.35,vol:.35,freq:900,endFreq:80})},stomp:e=>{e.tone({freq:700,endFreq:180,type:`square`,dur:.15,vol:.14,filter:{freq:2400}}),e.noise({dur:.12,vol:.15,freq:1400,endFreq:300})},enemyPop:e=>{for(let t=0;t<4;t++)e.tone({freq:200+Math.random()*1200,type:`square`,dur:.04,vol:.06,when:t*.03});e.tone({freq:900,endFreq:1800,type:`sine`,dur:.12,vol:.12,when:.12})},hurt:e=>{e.tone({freq:520,endFreq:140,type:`sawtooth`,dur:.35,vol:.16,filter:{freq:1600}}),e.noise({dur:.25,vol:.12,freq:2200,type:`bandpass`,q:3})},bounce:e=>e.tone({freq:180,endFreq:760,type:`sine`,dur:.32,vol:.32}),checkpoint:e=>{[72,76,79,84].forEach((t,n)=>e.tone({freq:hf(t),type:`triangle`,dur:.3,vol:.16,when:n*.08}))},heart:e=>[76,81].forEach((t,n)=>e.tone({freq:hf(t),type:`sine`,dur:.25,vol:.2,when:n*.1})),powerup:e=>{[60,64,67,72,76,79,84].forEach((t,n)=>e.tone({freq:hf(t),type:`square`,dur:.12,vol:.09,when:n*.05,filter:{freq:4e3}}))},figurine:e=>{[[72,0],[72,.12],[72,.24],[76,.36],[79,.6],[84,.84]].forEach(([t,n])=>{e.tone({freq:hf(t),type:`square`,dur:.2,vol:.1,when:n,filter:{freq:3500}}),e.tone({freq:hf(t-12),type:`triangle`,dur:.2,vol:.12,when:n})}),e.tone({freq:hf(88),type:`sine`,dur:.8,vol:.08,when:.84})},victory:e=>{[[67,0],[72,.15],[76,.3],[79,.45],[76,.65],[79,.8],[84,1]].forEach(([t,n])=>{e.tone({freq:hf(t),type:`square`,dur:.25,vol:.11,when:n,filter:{freq:3500}}),e.tone({freq:hf(t-24),type:`triangle`,dur:.25,vol:.18,when:n})}),[84,88,91].forEach(t=>e.tone({freq:hf(t),type:`sawtooth`,dur:1.3,vol:.04,when:1,filter:{freq:2500}}))},portal:e=>{e.tone({freq:200,endFreq:1600,type:`sine`,dur:.8,vol:.18}),e.noise({dur:.8,vol:.12,freq:400,endFreq:6e3,type:`bandpass`,q:4})},menuMove:e=>e.tone({freq:880,type:`square`,dur:.05,vol:.07,filter:{freq:3e3}}),menuSelect:e=>{e.tone({freq:660,type:`square`,dur:.06,vol:.09}),e.tone({freq:1320,type:`square`,dur:.12,vol:.09,when:.06})},menuBack:e=>e.tone({freq:500,endFreq:300,type:`square`,dur:.1,vol:.08}),glitch:e=>{for(let t=0;t<8;t++)e.tone({freq:80+Math.random()*2e3,type:Math.random()>.5?`square`:`sawtooth`,dur:.05,vol:.07,when:t*.035});e.noise({dur:.35,vol:.12,freq:3e3,type:`bandpass`,q:6})},kick:e=>{e.tone({freq:220,endFreq:60,type:`sine`,dur:.18,vol:.5}),e.noise({dur:.08,vol:.25,freq:2500,endFreq:600})},ballBounce:(e,t)=>e.tone({freq:160,endFreq:90,type:`sine`,dur:.12,vol:.25*(t.strength||1)}),goal:e=>{e.noise({dur:1.6,vol:.18,freq:1200,type:`bandpass`,q:.4,attack:.2}),[72,76,79,84,79,84].forEach((t,n)=>e.tone({freq:hf(t),type:`square`,dur:.15,vol:.1,when:n*.1,filter:{freq:3500}}))},whistle:e=>{e.tone({freq:2400,type:`sine`,dur:.15,vol:.12}),e.tone({freq:2600,type:`sine`,dur:.45,vol:.12,when:.18})},breakWall:e=>{e.noise({dur:.5,vol:.4,freq:1500,endFreq:100}),e.tone({freq:120,endFreq:40,type:`sine`,dur:.4,vol:.4})},switchOn:e=>{e.tone({freq:440,type:`square`,dur:.08,vol:.1}),e.tone({freq:880,type:`square`,dur:.2,vol:.1,when:.08})},dunkCharge:e=>e.tone({freq:200,endFreq:900,type:`sawtooth`,dur:.3,vol:.08,filter:{freq:1500}}),dunk:e=>{e.tone({freq:90,endFreq:30,type:`sine`,dur:.6,vol:.7}),e.noise({dur:.5,vol:.4,freq:1200,endFreq:60}),e.tone({freq:1200,endFreq:300,type:`square`,dur:.2,vol:.06})},ring:e=>{e.tone({freq:600,endFreq:1400,type:`sine`,dur:.3,vol:.2}),e.tone({freq:1200,type:`triangle`,dur:.3,vol:.1,when:.08})},place:e=>{e.tone({freq:330,type:`square`,dur:.05,vol:.1,filter:{freq:1500}}),e.noise({dur:.06,vol:.12,freq:2e3,type:`bandpass`})},crumble:e=>e.noise({dur:.3,vol:.12,freq:900,endFreq:200,type:`bandpass`}),bossHit:e=>{_f.glitch(e),e.tone({freq:300,endFreq:60,type:`sawtooth`,dur:.5,vol:.2,filter:{freq:1200}})},bossRoar:e=>{for(let t=0;t<14;t++)e.tone({freq:60+Math.random()*300,type:`sawtooth`,dur:.1,vol:.08,when:t*.05,filter:{freq:900}});e.noise({dur:.9,vol:.2,freq:400,endFreq:1500,type:`bandpass`,q:2})},laser:e=>e.tone({freq:1500,endFreq:200,type:`sawtooth`,dur:.3,vol:.06,filter:{freq:3e3}}),crowd:e=>e.noise({dur:2.5,vol:.1,freq:900,type:`bandpass`,q:.3,attack:.5}),talk:(e,t)=>{let n=t.pitch||1,r=(420+Math.random()*160)*n;e.tone({freq:r,endFreq:r*(.9+Math.random()*.25),type:t.wave||`square`,dur:.05,vol:.05,filter:{freq:2400}})},zap:e=>{e.tone({freq:1800,endFreq:120,type:`sawtooth`,dur:.45,vol:.1,filter:{freq:4e3}}),e.noise({dur:.4,vol:.12,freq:3e3,endFreq:500,type:`bandpass`,q:3})},pop:e=>{e.tone({freq:300,endFreq:1200,type:`sine`,dur:.12,vol:.2}),e.noise({dur:.08,vol:.1,freq:3e3,type:`highpass`})},whoosh:e=>e.noise({dur:.6,vol:.14,freq:300,endFreq:3e3,type:`bandpass`,q:1.5,attack:.15}),spin:e=>{e.noise({dur:.3,vol:.16,freq:600,endFreq:2600,type:`bandpass`,q:2.5,attack:.02}),e.tone({freq:420,endFreq:980,type:`triangle`,dur:.22,vol:.07,vibrato:18})},squeak:(e,t)=>{let n=t.pitch||1;e.tone({freq:900*n,endFreq:1500*n,type:`sine`,dur:.09,vol:.16}),e.tone({freq:1400*n,endFreq:800*n,type:`sine`,dur:.14,vol:.14,when:.09})},combo:(e,t)=>{let n=72+[0,0,0,4,7,12,16,19,24][Math.min(8,Math.max(2,t.n||2))];[0,4,7].forEach((t,r)=>e.tone({freq:hf(n+t),type:`square`,dur:.1,vol:.08,when:r*.045,filter:{freq:4200}})),e.tone({freq:hf(n+12),type:`sine`,dur:.35,vol:.1,when:.13})},sting:e=>{[[55,0],[54,.28],[50,.56]].forEach(([t,n])=>{e.tone({freq:440*2**((t-69)/12),type:`sawtooth`,dur:n===.56?1.1:.25,vol:.14,when:n,filter:{freq:1400}}),e.tone({freq:440*2**((t-81)/12),type:`square`,dur:n===.56?1.1:.25,vol:.1,when:n,filter:{freq:900}})})}},vf={title:{bpm:112,chords:[60,67,69,65],quality:[`M`,`M`,`m`,`M`],seed:7,drums:`pop`,leadWave:`square`,density:.55,pad:!0},hub:{bpm:96,chords:[65,69,70,72],quality:[`M`,`m`,`M`,`M`],seed:3,drums:`chill`,leadWave:`triangle`,density:.42,pad:!0,leadEcho:!0},nugget:{bpm:132,chords:[62,67,69,67],quality:[`M`,`M`,`M`,`M`],seed:11,drums:`bouncy`,leadWave:`square`,density:.6},stadium:{bpm:124,chords:[64,69,71,69],quality:[`M`,`M`,`M`,`M`],seed:19,drums:`stomp`,leadWave:`sawtooth`,density:.5,leadFilter:2200},hoop:{bpm:98,chords:[62,59,55,57],quality:[`m`,`m`,`M`,`M`],seed:23,drums:`hiphop`,leadWave:`triangle`,density:.45,bassWave:`sawtooth`,leadEcho:!0},block:{bpm:120,chords:[60,57,65,67],quality:[`M`,`m`,`M`,`M`],seed:31,drums:`pop`,leadWave:`square`,density:.65,arp:!0},core:{bpm:140,chords:[57,53,55,52],quality:[`m`,`M`,`M`,`m`],seed:41,drums:`drive`,leadWave:`sawtooth`,density:.55,leadFilter:2600,arp:!0},boss:{bpm:158,chords:[57,58,57,56],quality:[`m`,`M`,`m`,`M`],seed:53,drums:`drive`,leadWave:`square`,density:.7,arp:!0},story:{bpm:84,chords:[60,57,65,67],quality:[`M`,`m`,`M`,`M`],seed:61,drums:`chill`,leadWave:`triangle`,density:.35,pad:!0,leadEcho:!0},danger:{bpm:150,chords:[57,58,57,56],quality:[`m`,`M`,`m`,`M`],seed:71,drums:`drive`,leadWave:`sawtooth`,density:.3,arp:!0,leadFilter:1800},credits:{bpm:100,chords:[60,64,65,67],quality:[`M`,`m`,`M`,`M`],seed:5,drums:`chill`,leadWave:`triangle`,density:.5,pad:!0,leadEcho:!0}};function yf(e){let t=e*9301+49297;return()=>(t=(t*9301+49297)%233280,t/233280)}var bf={pop:{kick:`x...x...x...x...`,snare:`....x.......x...`,hat:`x.x.x.x.x.x.x.x.`},chill:{kick:`x.......x.x.....`,snare:`....x.......x...`,hat:`..x...x...x...x.`},bouncy:{kick:`x..x..x.x..x..x.`,snare:`....x.......x..x`,hat:`xxxxxxxxxxxxxxxx`},stomp:{kick:`x...x...x...x...`,snare:`....x..x....x...`,hat:`..x...x...x...x.`},hiphop:{kick:`x......x..x.....`,snare:`....x.......x...`,hat:`x.x.x.xxx.x.x.x.`},drive:{kick:`x...x...x...x.x.`,snare:`....x.......x...`,hat:`x.xxx.xxx.xxx.xx`}};function xf(e,t){return t===`m`?[e,e+3,e+7]:[e,e+4,e+7]}function Sf(e){let t=yf(e.seed),n=bf[e.drums]||bf.pop,r=e.chords.length*2,i=[],a=[];for(let n=0;n<16;n++)a.push(t()<e.density&&(n%2==0||t()<.3));a[0]=!0;for(let o=0;o<r;o++){let r=o%e.chords.length,s=e.chords[r],c=xf(s,e.quality[r]),l=e.quality[r]===`m`?[0,3,5,7,10]:[0,2,4,7,9],u=c[0]+12;for(let r=0;r<16;r++){let d={};if(n.kick[r]===`x`&&(d.kick=!0),n.snare[r]===`x`&&(d.snare=!0),n.hat[r]===`x`&&(d.hat=!0),r%4==0&&(d.bass=s-24+(r===8&&t()<.5?7:0)),r%8==6&&t()<.5&&(d.bass=s-24+12),o>=e.chords.length?a[r]!==t()<.15:a[r]){let e;if(r%4==0)e=c[Math.floor(t()*3)]+12;else{let n=l[Math.floor(t()*l.length)];e=s+12+n,Math.abs(e-u)>7&&(e-=12*Math.sign(e-u))}e<64&&(e+=12),e>86&&(e-=12),d.lead=e,u=e,d.leadLen=a[(r+1)%16]?1.2:2.4}e.pad&&r===0&&(d.pad=c.map(e=>e)),e.arp&&r%2==1&&(d.arp=c[(r>>1)%3]+24),i.push(d)}}return i}var Cf=class{constructor(e,t,n,{additive:r=!1}={}){let i=new qr({color:0xffffff,transparent:r,blending:r?2:1,depthWrite:!r});this.mesh=new Ai(t,i,n),this.mesh.frustumCulled=!1,this.mesh.raycast=()=>{},this.max=n,this.items=[];let a=new G;for(let e=0;e<n;e++)this.items.push({alive:!1,pos:new V,vel:new V,life:0,maxLife:1,size:1,color:new G,gravity:0,drag:0,spin:0,rot:0,grow:0}),this.mesh.setColorAt(e,a);this.cursor=0,this.dummy=new kn,this.zero=new U().makeScale(0,0,0);for(let e=0;e<n;e++)this.mesh.setMatrixAt(e,this.zero);e.add(this.mesh)}spawn(e){let t=this.items[this.cursor];this.cursor=(this.cursor+1)%this.max,t.alive=!0,t.pos.copy(e.pos),t.vel.copy(e.vel),t.life=t.maxLife=e.life,t.size=e.size,t.color.copy(e.color),t.gravity=e.gravity||0,t.drag=e.drag||0,t.spin=e.spin||0,t.rot=Math.random()*6,t.grow=e.grow||0,t.shrink=e.shrink!==!1}update(e){let t=this.dummy;for(let n=0;n<this.max;n++){let r=this.items[n];if(!r.alive)continue;if(r.life-=e,r.life<=0){r.alive=!1,this.mesh.setMatrixAt(n,this.zero);continue}r.vel.y-=r.gravity*e,r.vel.multiplyScalar(Math.max(0,1-r.drag*e)),r.pos.addScaledVector(r.vel,e),r.rot+=r.spin*e;let i=r.life/r.maxLife,a=r.size*(r.shrink?Math.min(1,i*2.2):1)*(1+r.grow*(1-i));t.position.copy(r.pos),t.rotation.set(r.rot,r.rot*.7,0),t.scale.setScalar(a),t.updateMatrix(),this.mesh.setMatrixAt(n,t.matrix),this.mesh.setColorAt(n,r.color)}this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},wf=new G,Tf=(e,t)=>e+Math.random()*(t-e),Ef=class{constructor(e){this.puffs=new Cf(e,new Lo(.5,1),500),this.bits=new Cf(e,new zo(.5,0),500),this.cubes=new Cf(e,new la(.5,.5,.5),400),this.rings=[],this.scene=e,this.ringGeo=new Uo(1,.12,6,32)}update(e){this.puffs.update(e),this.bits.update(e),this.cubes.update(e);for(let t=this.rings.length-1;t>=0;t--){let n=this.rings[t];n.t+=e;let r=n.t/n.life;n.mesh.scale.setScalar(.5+r*n.radius),n.mesh.material.opacity=1-r,r>=1&&(this.scene.remove(n.mesh),n.mesh.material.dispose(),this.rings.splice(t,1))}}dust(e,t=2,n=`#e9dcc8`){for(let r=0;r<t;r++)this.puffs.spawn({pos:Af(e.x+Tf(-.2,.2),e.y+.1,e.z+Tf(-.2,.2)),vel:jf(Tf(-1,1),Tf(.5,1.6),Tf(-1,1)),life:Tf(.3,.55),size:Tf(.25,.45),color:wf.set(n),drag:3,grow:.8})}landing(e,t=1,n=`#efe4d2`){let r=Math.floor(8+t*10);for(let i=0;i<r;i++){let a=i/r*Math.PI*2,o=Tf(3,5)*t;this.puffs.spawn({pos:Af(e.x+Math.cos(a)*.4,e.y+.15,e.z+Math.sin(a)*.4),vel:jf(Math.cos(a)*o,Tf(.3,1.2),Math.sin(a)*o),life:Tf(.35,.6),size:Tf(.3,.55)*Math.min(1.6,t),color:wf.set(n),drag:5,grow:1})}}shockwave(e,t=4,n=`#ffffff`){let r=new qr({color:n,transparent:!0,depthWrite:!1}),i=new q(this.ringGeo,r);i.rotation.x=Math.PI/2,i.position.copy(e).y+=.15,i.raycast=()=>{},this.scene.add(i),this.rings.push({mesh:i,t:0,life:.4,radius:t})}sparkle(e,t=`#ffd23f`,n=14,r=5){for(let i=0;i<n;i++){let n=Mf();wf.set(t).multiplyScalar(Tf(1.5,3)),this.bits.spawn({pos:Af(e.x,e.y,e.z),vel:jf(n.x*r*Tf(.5,1),n.y*r*Tf(.5,1)+2,n.z*r*Tf(.5,1)),life:Tf(.4,.8),size:Tf(.15,.3),color:wf,gravity:9,drag:2.5,spin:Tf(5,12)})}}confetti(e,t=40){let n=[`#ff3d9a`,`#ffd23f`,`#29f0ff`,`#7cff3a`,`#ff8a1f`,`#b44bff`];for(let r=0;r<t;r++){let t=Mf();this.cubes.spawn({pos:Af(e.x,e.y,e.z),vel:jf(t.x*7,Math.abs(t.y)*9+4,t.z*7),life:Tf(1.2,2),size:Tf(.15,.3),color:wf.set(n[r%n.length]),gravity:9,drag:1.5,spin:Tf(4,10),shrink:!0})}}glitch(e,t=18,n=1){let r=[`#ff2e9a`,`#29f0ff`,`#b44bff`,`#ffffff`,`#3dff8a`];for(let i=0;i<t;i++){let t=Mf();wf.set(r[i%r.length]).multiplyScalar(1.6),this.cubes.spawn({pos:Af(e.x+t.x*.3,e.y+t.y*.3,e.z+t.z*.3),vel:jf(t.x*6,t.y*6+3,t.z*6),life:Tf(.4,.9),size:Tf(.15,.4)*n,color:wf,gravity:12,drag:2,spin:0})}}flame(e,t){let n=[`#ffe27a`,`#ff9d2e`,`#ff4d1f`];for(let r=0;r<2;r++)wf.set(n[Math.floor(Math.random()*3)]).multiplyScalar(2.2),this.puffs.spawn({pos:Af(e.x+Tf(-.08,.08),e.y,e.z+Tf(-.08,.08)),vel:jf(t.x*6+Tf(-.8,.8),t.y*6,t.z*6+Tf(-.8,.8)),life:Tf(.15,.3),size:Tf(.18,.3),color:wf,drag:2,grow:.6})}debris(e,t=`#c8a070`,n=16,r=1){for(let i=0;i<n;i++){let n=Mf();this.cubes.spawn({pos:Af(e.x+n.x,e.y+n.y,e.z+n.z),vel:jf(n.x*8,Math.abs(n.y)*8+4,n.z*8),life:Tf(.6,1.1),size:Tf(.3,.7)*r,color:wf.set(t),gravity:25,drag:.5,spin:Tf(3,8),shrink:!0})}}speck(e,t,n,r=1,i=.12){wf.set(n).multiplyScalar(2),this.bits.spawn({pos:e,vel:t,life:r,size:i,color:wf,drag:.5,spin:4})}},Df=new V,Of=new V,kf=new V;function Af(e,t,n){return Df.set(e,t,n)}function jf(e,t,n){return Of.set(e,t,n)}function Mf(){let e=Math.random()*2-1,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e*e);return kf.set(n*Math.cos(t),e,n*Math.sin(t))}var Nf=null;function Pf(){if(Nf)return Nf;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.35,`rgba(255,255,255,0.6)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),Nf=new aa(e),Nf}var Ff=class{constructor(e,t={}){let n={colors:[`#ffffff`],count:160,spread:30,rise:.3,drift:.4,size:.12,square:!1,glow:1.4,...t};this.o=n;let r=new Float32Array(n.count*3),i=new Float32Array(n.count*3);this.phase=new Float32Array(n.count);let a=new G;for(let e=0;e<n.count;e++)r[e*3]=(Math.random()-.5)*n.spread,r[e*3+1]=(Math.random()-.5)*n.spread*.5,r[e*3+2]=(Math.random()-.5)*n.spread,a.set(n.colors[e%n.colors.length]).multiplyScalar(n.glow),i.set([a.r,a.g,a.b],e*3),this.phase[e]=Math.random()*100;let o=new jr;o.setAttribute(`position`,new _r(r,3)),o.setAttribute(`color`,new _r(i,3)),this.mat=new Zi({size:n.size,vertexColors:!0,transparent:!0,depthWrite:!1,map:n.square?null:Pf(),opacity:.85,sizeAttenuation:!0,blending:n.square?1:2}),this.points=new na(o,this.mat),this.points.frustumCulled=!1,this.points.raycast=()=>{},e.add(this.points),this.center=new V}update(e,t,n){let r=this.o,i=this.points.geometry.attributes.position,a=i.array,o=r.spread/2,s=r.spread*.25;for(let i=0;i<r.count;i++){let c=this.phase[i];a[i*3]+=Math.sin(t*.6+c)*r.drift*e,a[i*3+1]+=r.rise*e*(.6+c%1),a[i*3+2]+=Math.cos(t*.5+c)*r.drift*e;for(let e=0;e<3;e++){let t=e===1?s:o,r=a[i*3+e]-n.getComponent(e);r>t?a[i*3+e]-=t*2:r<-t&&(a[i*3+e]+=t*2)}}i.needsUpdate=!0}},If={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},Lf=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Rf=new cc(-1,1,1,-1,0,1),zf=new class extends jr{constructor(){super(),this.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new K([0,2,0,0,2,0],2))}},Bf=class{constructor(e){this._mesh=new q(zf,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Rf)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Vf=class extends Lf{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof $o?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Xo.clone(e.uniforms),this.material=new $o({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Bf(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Hf=class extends Lf{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Uf=class extends Lf{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Wf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new $t(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vf(If),this.copyPass.material.blending=0,this.timer=new vc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Hf!==void 0&&(r instanceof Hf?n=!0:r instanceof Uf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Gf=class extends Lf{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new G}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Kf={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new G(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},qf=class e extends Lf{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new G(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new $t(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new $t(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new $t(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Kf;this.highPassUniforms=Xo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $o({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xo.clone(If.uniforms),this.blendMaterial=new $o({uniforms:this.copyUniforms,vertexShader:If.vertexShader,fragmentShader:If.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new G,this._oldClearAlpha=1,this._basic=new qr,this._fsQuad=new Bf(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new $o({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new $o({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};qf.BlurDirectionX=new B(1,0),qf.BlurDirectionY=new B(0,1);var Jf={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Yf=class extends Lf{constructor(){super(),this.isOutputPass=!0,this.uniforms=Xo.clone(Jf.uniforms),this.material=new es({name:Jf.name,uniforms:this.uniforms,vertexShader:Jf.vertexShader,fragmentShader:Jf.fragmentShader}),this._fsQuad=new Bf(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Bt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Xf={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new B},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new U},cameraProjectionMatrixInverse:{value:new U},cameraWorldMatrix:{value:new U},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new V(-1,-1,-1)},sceneBoxMax:{value:new V(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Zf={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Qf={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function $f(e=5){let n=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),r=ep(n),i=r.length,a=new Uint8Array(i*4);for(let e=0;e<i;++e){let t=r[e],n=2*Math.PI*t/i,o=new V(Math.cos(n),Math.sin(n),0).normalize();a[e*4]=(o.x*.5+.5)*255,a[e*4+1]=(o.y*.5+.5)*255,a[e*4+2]=127,a[e*4+3]=255}let o=new vi(a,n,n);return o.wrapS=t,o.wrapT=t,o.needsUpdate=!0,o}function ep(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var tp={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:np(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new B},cameraProjectionMatrixInverse:{value:new U},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function np(e,t,n){let r=rp(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function rp(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new V(Math.cos(a),Math.sin(a),o))}return r}var ip=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,ee=g-1+3*d,te=_-1+3*d,ne=v-1+3*d,j=c&255,re=l&255,M=u&255,ie=this.perm[j+this.perm[re+this.perm[M]]]%12,ae=this.perm[j+y+this.perm[re+b+this.perm[M+x]]]%12,oe=this.perm[j+S+this.perm[re+C+this.perm[M+w]]]%12,se=this.perm[j+1+this.perm[re+1+this.perm[M+1]]]%12,ce=.6-g*g-_*_-v*v;ce<0?r=0:(ce*=ce,r=ce*ce*this._dot3(this.grad3[ie],g,_,v));let le=.6-T*T-E*E-D*D;le<0?i=0:(le*=le,i=le*le*this._dot3(this.grad3[ae],T,E,D));let ue=.6-O*O-k*k-A*A;ue<0?a=0:(ue*=ue,a=ue*ue*this._dot3(this.grad3[oe],O,k,A));let N=.6-ee*ee-te*te-ne*ne;return N<0?o=0:(N*=N,o=N*N*this._dot3(this.grad3[se],ee,te,ne)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,ee=w>D?4:0,te=T>D?2:0,ne=+(E>D),j=O+k+A+ee+te+ne,re=+(a[j][0]>=3),M=+(a[j][1]>=3),ie=+(a[j][2]>=3),ae=+(a[j][3]>=3),oe=+(a[j][0]>=2),se=+(a[j][1]>=2),ce=+(a[j][2]>=2),le=+(a[j][3]>=2),ue=+(a[j][0]>=1),N=+(a[j][1]>=1),de=+(a[j][2]>=1),fe=+(a[j][3]>=1),pe=w-re+c,me=T-M+c,he=E-ie+c,ge=D-ae+c,_e=w-oe+2*c,ve=T-se+2*c,ye=E-ce+2*c,be=D-le+2*c,xe=w-ue+3*c,Se=T-N+3*c,Ce=E-de+3*c,we=D-fe+3*c,Te=w-1+4*c,Ee=T-1+4*c,De=E-1+4*c,Oe=D-1+4*c,ke=h&255,Ae=g&255,je=_&255,Me=v&255,Ne=o[ke+o[Ae+o[je+o[Me]]]]%32,Pe=o[ke+re+o[Ae+M+o[je+ie+o[Me+ae]]]]%32,Fe=o[ke+oe+o[Ae+se+o[je+ce+o[Me+le]]]]%32,P=o[ke+ue+o[Ae+N+o[je+de+o[Me+fe]]]]%32,Ie=o[ke+1+o[Ae+1+o[je+1+o[Me+1]]]]%32,Le=.6-w*w-T*T-E*E-D*D;Le<0?l=0:(Le*=Le,l=Le*Le*this._dot4(i[Ne],w,T,E,D));let Re=.6-pe*pe-me*me-he*he-ge*ge;Re<0?u=0:(Re*=Re,u=Re*Re*this._dot4(i[Pe],pe,me,he,ge));let F=.6-_e*_e-ve*ve-ye*ye-be*be;F<0?d=0:(F*=F,d=F*F*this._dot4(i[Fe],_e,ve,ye,be));let ze=.6-xe*xe-Se*Se-Ce*Ce-we*we;ze<0?f=0:(ze*=ze,f=ze*ze*this._dot4(i[P],xe,Se,Ce,we));let I=.6-Te*Te-Ee*Ee-De*De-Oe*Oe;return I<0?p=0:(I*=I,p=I*I*this._dot4(i[Ie],Te,Ee,De,Oe)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},ap=class e extends Lf{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=$f(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new $t(this.width,this.height,{type:_,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new $o({defines:Object.assign({},Xf.defines),uniforms:Xo.clone(Xf.uniforms),vertexShader:Xf.vertexShader,fragmentShader:Xf.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new is,this.normalMaterial.blending=0,this.pdMaterial=new $o({defines:Object.assign({},tp.defines),uniforms:Xo.clone(tp.uniforms),vertexShader:tp.vertexShader,fragmentShader:tp.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new $o({defines:Object.assign({},Zf.defines),uniforms:Xo.clone(Zf.uniforms),vertexShader:Zf.vertexShader,fragmentShader:Zf.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new $o({uniforms:Xo.clone(If.uniforms),vertexShader:If.vertexShader,fragmentShader:If.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new $o({uniforms:Xo.clone(Qf.uniforms),vertexShader:Qf.vertexShader,fragmentShader:Qf.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new Bf(null),this._originalClearColor=new G,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new oa;e.format=D,e.type=b,this.normalRenderTarget=new $t(this.width,this.height,{minFilter:i,magFilter:i,type:_,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=np(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,0xffffff,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,0xffffff,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let n=new ip,r=e*e*4,i=new Uint8Array(r);for(let t=0;t<e;t++)for(let r=0;r<e;r++){let a=t,o=r;i[(t*e+r)*4]=(n.noise(a,o)*.5+.5)*255,i[(t*e+r)*4+1]=(n.noise(a+e,o)*.5+.5)*255,i[(t*e+r)*4+2]=(n.noise(a,o+e)*.5+.5)*255,i[(t*e+r)*4+3]=(n.noise(a+e,o+e)*.5+.5)*255}let a=new vi(i,e,e,T,u);return a.wrapS=t,a.wrapT=t,a.needsUpdate=!0,a}};ap.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var op={name:`BokehShader`,defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`},sp=class extends Lf{constructor(e,t,n){super(),this.scene=e,this.camera=t;let r=n.focus===void 0?1:n.focus,a=n.aperture===void 0?.025:n.aperture,o=n.maxblur===void 0?1:n.maxblur;this._renderTargetDepth=new $t(1,1,{minFilter:i,magFilter:i,type:_}),this._renderTargetDepth.texture.name=`BokehPass.depth`,this._materialDepth=new os,this._materialDepth.depthPacking=Ve,this._materialDepth.blending=0;let s=Xo.clone(op.uniforms);s.tDepth.value=this._renderTargetDepth.texture,s.focus.value=r,s.aspect.value=t.aspect,s.aperture.value=a,s.maxblur.value=o,s.nearClip.value=t.near,s.farClip.value=t.far,this.materialBokeh=new $o({defines:Object.assign({},op.defines),uniforms:s,vertexShader:op.vertexShader,fragmentShader:op.fragmentShader}),this.uniforms=s,this._fsQuad=new Bf(this.materialBokeh),this._oldClearColor=new G}render(e,t,n){this.scene.overrideMaterial=this._materialDepth,e.getClearColor(this._oldClearColor);let r=e.getClearAlpha(),i=e.autoClear;e.autoClear=!1,e.setClearColor(0xffffff),e.setClearAlpha(1),e.setRenderTarget(this._renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this._fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(r),e.autoClear=i}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this._renderTargetDepth.setSize(e,t)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}},cp={uniforms:{tDiffuse:{value:null},saturation:{value:1.15},contrast:{value:1.05},vignette:{value:.3},glitch:{value:0},time:{value:0},tint:{value:new G(1,1,1)},texel:{value:new B(1/1280,1/720)},sharpen:{value:.35},shadowTint:{value:new G(.95,.98,1.06)},highlightTint:{value:new G(1.04,1,.95)}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float saturation, contrast, vignette, glitch, time, sharpen;
    uniform vec2 texel;
    uniform vec3 tint, shadowTint, highlightTint;
    varying vec2 vUv;

    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

    void main() {
      vec2 uv = vUv;

      // GLITCH: shift horizontal stripes sideways and split the colors
      if (glitch > 0.0) {
        float band = floor(uv.y * 24.0 + floor(time * 18.0) * 3.0);
        float r = hash(vec2(band, floor(time * 20.0)));
        if (r < 0.35 * glitch) uv.x += (hash(vec2(band, 3.1)) - 0.5) * 0.12 * glitch;
      }
      vec3 col;
      float split = 0.006 * glitch;
      col.r = texture2D(tDiffuse, uv + vec2(split, 0.0)).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - vec2(split, 0.0)).b;

      // SHARPEN: make edges crisper by comparing each pixel with its 4
      // neighbors (and never going brighter/darker than them, so no halos)
      if (sharpen > 0.0) {
        vec3 n1 = texture2D(tDiffuse, uv + vec2(texel.x, 0.0)).rgb;
        vec3 n2 = texture2D(tDiffuse, uv - vec2(texel.x, 0.0)).rgb;
        vec3 n3 = texture2D(tDiffuse, uv + vec2(0.0, texel.y)).rgb;
        vec3 n4 = texture2D(tDiffuse, uv - vec2(0.0, texel.y)).rgb;
        vec3 mn = min(col, min(min(n1, n2), min(n3, n4)));
        vec3 mx = max(col, max(max(n1, n2), max(n3, n4)));
        col = clamp(col + (col - (n1 + n2 + n3 + n4) * 0.25) * sharpen * 1.6, mn, mx);
      }

      // Saturation: mix between gray and the real color (more than 1 = extra colorful)
      float gray = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(gray), col, saturation);
      // Contrast: push colors away from the middle
      col = (col - 0.18) * contrast + 0.18;
      col = max(col, 0.0) * tint;
      // split toning (cool shadows, warm highlights)
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col *= mix(shadowTint, highlightTint, smoothstep(0.02, 0.5, lum));

      // Vignette: darken the corners to focus on the middle of the screen
      vec2 d = vUv - 0.5;
      float v = smoothstep(0.85, 0.25, length(d * vec2(1.1, 1.0)));
      col *= mix(1.0, v, vignette);

      // Glitch scanlines
      if (glitch > 0.0) col *= 1.0 - glitch * 0.15 * step(0.5, fract(vUv.y * 180.0));

      gl_FragColor = vec4(col, 1.0);
    }`};function lp(e,t,n){let r=e.getSize(new B),i=new Wf(e,new $t(r.x,r.y,{type:_,samples:tf.msaa})),a=new Gf(t,n);i.addPass(a);let o=null;if(tf.ao){o=new ap(t,n,r.x,r.y),o.output=ap.OUTPUT.Default,o.blendIntensity=.85,o.updateGtaoMaterial({radius:.6,distanceExponent:1.4,thickness:1.5,scale:1,samples:12}),o.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),i.addPass(o);let e=o.render.bind(o),a=[];o.render=(...n)=>{for(t.traverse(e=>{e.userData.noAO&&e.visible&&(e.visible=!1,a.push(e))}),e(...n);a.length;)a.pop().visible=!0}}let s=null;tf.high&&(s=new sp(t,n,{focus:8,aperture:0,maxblur:.006}),s.enabled=!1,i.addPass(s));let c=0,l=X.graphics,u=new qf(new B(r.x,r.y),l.bloomStrength,l.bloomRadius,l.bloomThreshold);tf.bloom&&i.addPass(u);let d=new Vf(cp);d.uniforms.saturation.value=l.saturation,d.uniforms.contrast.value=l.contrast,d.uniforms.vignette.value=l.vignette,d.uniforms.sharpen.value=tf.high?.4:.3;let f=r.x,p=r.y,m=e.getPixelRatio(),h=()=>d.uniforms.texel.value.set(1/(f*m),1/(p*m));h(),i.addPass(d),i.addPass(new Yf);let g=0,v=0,y=.1,b=0;return{composer:i,bloom:u,grade:d,setSize(e,t){i.setSize(e,t),o&&o.setSize(e,t),f=e,p=t,h()},setPixelRatio(e){i.setPixelRatio(e),m=e,h()},calm:!1,glitch(e=.3,t=1){this.calm&&(t*=.2),g=Math.max(g,e),b=Math.max(b*+(g>0),t)},flash(e=.1){this.calm||(v=y=e)},setBaseGlitch(e){this.baseGlitch=e},setDOF(e,t){if(!s||(c+=(+!!e-c)*Math.min(1,t*4),s.enabled=c>.02,!s.enabled))return;let n=s.uniforms;e&&(n.focus.value+=(e-n.focus.value)*Math.min(1,t*8)),n.aperture.value=c*Math.min(.001,.028/(n.focus.value*n.focus.value))},baseGlitch:0,render(e,t){g>0?g-=e:b=0,d.uniforms.glitch.value=Math.max(this.baseGlitch,g>0?b:0),d.uniforms.time.value=t,v>0&&(v=Math.max(0,v-e));let n=v>0?v/y:0;d.uniforms.tint.value.setRGB(1+n*1.4,1+n*1.4,1+n*1.4),i.render(e)}}}var up=null;function dp(){if(up)return up;let e=new Uint8Array([125,185,232,255]);return up=new vi(e,e.length,1,O),up.minFilter=i,up.magFilter=i,up.generateMipmaps=!1,up.needsUpdate=!0,up}function fp(e,t=.26,n=!1){return e.onBeforeCompile=e=>{e.uniforms.rimStrength={value:t};let r=e.fragmentShader.replace(`void main() {`,`uniform float rimStrength;
`+(n?pp:``)+`void main() {`).replace(`#include <opaque_fragment>`,`
        // how much is this pixel facing AWAY from the camera? (1 = edge)
        float rimEdge = 1.0 - max(dot(normalize(normal), normalize(vViewPosition)), 0.0);
        outgoingLight += vec3(1.0, 0.96, 0.9) * pow(rimEdge, 3.0) * rimStrength;
        #include <opaque_fragment>`);n&&(e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec3 vMdPos;
void main() {`).replace(`#include <project_vertex>`,`#include <project_vertex>
          vec4 mdW = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            mdW = instanceMatrix * mdW;
          #endif
          vMdPos = (modelMatrix * mdW).xyz;`),r=r.replace(`#include <color_fragment>`,`#include <color_fragment>
          float mdBig = mdNoise(vMdPos * 0.9);
          diffuseColor.rgb *= 0.955 + 0.09 * mdBig;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
          float mdFine = mdNoise(vMdPos * 4.3);
          roughnessFactor = clamp(roughnessFactor * (0.78 + 0.44 * mdFine), 0.05, 1.0);`)),e.fragmentShader=r},e.customProgramCacheKey=()=>n?`toon-rim-detail`:`toon-rim`,e}var pp=`
  varying vec3 vMdPos;
  float mdHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float mdNoise(vec3 x) {
    vec3 i = floor(x), f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(mdHash(i), mdHash(i + vec3(1,0,0)), f.x), mix(mdHash(i + vec3(0,1,0)), mdHash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(mdHash(i + vec3(0,0,1)), mdHash(i + vec3(1,0,1)), f.x), mix(mdHash(i + vec3(0,1,1)), mdHash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
`,mp=new Map,hp={plastic:{roughness:.42,clearcoat:.45,clearcoatRoughness:.28,envMapIntensity:.8},skin:{roughness:.58,clearcoat:.12,clearcoatRoughness:.45,sheen:.45,sheenRoughness:.5,sheenColor:new G(`#ffc7a8`),envMapIntensity:.35,emissive:new G(`#ff7f5c`),emissiveIntensity:.09},hair:{roughness:.55,clearcoat:.85,clearcoatRoughness:.09,envMapIntensity:.12},matte:{roughness:.85,clearcoat:0,clearcoatRoughness:1,envMapIntensity:.35},fabric:{roughness:.95,clearcoat:0,clearcoatRoughness:1,sheen:1,sheenRoughness:.45,sheenColor:new G(`#ffffff`),envMapIntensity:.2}};function gp(e={},t=`plastic`){if(tf.style===`toon`){let{kind:t,...n}=e;return fp(new rs({...n,gradientMap:dp()}))}let n=hp[t]||hp.plastic,r;if(tf.physical)r=new ns({metalness:0,...n,...e});else{let{clearcoat:t,clearcoatRoughness:i,sheen:a,sheenRoughness:o,sheenColor:s,...c}=n;r=new ts({metalness:0,...c,roughness:Math.min(.9,c.roughness+.05),...e})}return fp(r,.14,tf.high&&(t===`plastic`||t===`matte`))}function Z(e,t={}){let n=e+JSON.stringify(t,(e,t)=>t&&t.isTexture?t.uuid:t);if(!t.map&&mp.has(n))return mp.get(n);let{kind:r=`plastic`,emissive:i,...a}=t,o=gp({color:new G(e),...a,...i?{emissive:new G(i)}:{}},r);return t.map||mp.set(n,o),o}function _p(e,t=1){let n=`glow`+e+t;if(mp.has(n))return mp.get(n);let r=new qr({color:new G(e).multiplyScalar(t),toneMapped:!0});return mp.set(n,r),r}var vp=new Map;function yp(e,t){let n=e+t;if(vp.has(n))return vp.get(n);let r=new $o({uniforms:{thickness:{value:e},color:{value:new G(t)}},vertexShader:`
      uniform float thickness;
      void main() {
        vec3 p = position + normal * thickness;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform vec3 color;
      void main() { gl_FragColor = vec4(color, 1.0); }`,side:1});return vp.set(n,r),r}function bp(e,t=.03,n=`#1a1030`){if(tf.style!==`toon`)return e;let r=[];e.traverse(e=>{e.isMesh&&!e.userData.noOutline&&!e.userData.isOutline&&r.push(e)});for(let e of r){let r=new q(e.geometry,yp(t,n));r.userData.isOutline=!0,r.castShadow=!1,r.receiveShadow=!1,r.raycast=()=>{},e.add(r)}return e}function xp(e,n,r,{repeat:a=null,nearest:o=!1}={}){let s=document.createElement(`canvas`);s.width=e,s.height=n,r(s.getContext(`2d`),e,n);let c=new aa(s);return c.colorSpace=He,c.anisotropy=4,o&&(c.magFilter=i,c.minFilter=i,c.generateMipmaps=!1),a&&(c.wrapS=c.wrapT=t,c.repeat.set(a[0],a[1])),c}var Sp=new Map;function Q(e,t,n,r=.2,i=3){r=Math.max(.001,Math.min(r,e/2-.001,t/2-.001,n/2-.001));let a=`${e.toFixed(3)}|${t.toFixed(3)}|${n.toFixed(3)}|${r.toFixed(3)}|${i}`,o=Sp.get(a);if(o&&o.attributes.position)return o;let s=i*2+1,c=new la(1,1,1,s,s,s),l=c.attributes.position,u=c.attributes.normal,d=c.attributes.uv,f=.5/s,p=new V(e/2-r,t/2-r,n/2-r),m=new V,h=new V,g=new V,_=new V;for(let i=0;i<l.count;i++){m.fromBufferAttribute(l,i),_.fromBufferAttribute(u,i),h.set(m.x-Math.sign(m.x)*f,m.y-Math.sign(m.y)*f,m.z-Math.sign(m.z)*f),h.x=Math.abs(h.x)<1e-6?0:h.x,h.y=Math.abs(h.y)<1e-6?0:h.y,h.z=Math.abs(h.z)<1e-6?0:h.z,h.normalize(),g.set(Math.sign(m.x)*p.x+h.x*r,Math.sign(m.y)*p.y+h.y*r,Math.sign(m.z)*p.z+h.z*r),l.setXYZ(i,g.x,g.y,g.z),u.setXYZ(i,h.x,h.y,h.z);let a=Math.abs(_.x)>.5?0:Math.abs(_.y)>.5?1:2,o,s;a===0?(o=.5-Math.sign(_.x)*g.z/n,s=.5+g.y/t):a===1?(o=.5+g.x/e,s=.5-Math.sign(_.y)*g.z/n):(o=.5+Math.sign(_.z)*g.x/e,s=.5+g.y/t),d.setXY(i,o,s)}return c.userData.shared=!0,Sp.set(a,c),Sp.size>600&&Sp.delete(Sp.keys().next().value),c}function Cp(e,t,n,r=.12,i=32){let a=Math.max(.01,Math.min(r,n/2-.001,e*.5,t*.5)),o=n/2,s=[new B(0,-o)],c=(e,t,n,r)=>{for(let i=0;i<=4;i++){let o=n+(r-n)*(i/4);s.push(new B(e+Math.cos(o)*a,t+Math.sin(o)*a))}};c(t-a,-o+a,-Math.PI/2,0),c(e-a,o-a,0,Math.PI/2),s.push(new B(0,o));let l=new Ro(s,i);return l.computeVertexNormals(),l}function wp(e,t,n,r=900,i={}){let a=new $o({side:1,depthWrite:!1,fog:!1,uniforms:{top:{value:new G(e)},middle:{value:new G(t)},bottom:{value:new G(n)},sunDir:{value:new V(...i.sunDir||[.5,1,.35]).normalize()},sunColor:{value:new G(i.sunColor||`#fff4dc`)},sunSize:{value:i.sunSize??1},cloudAmount:{value:i.clouds??.5},cloudColor:{value:new G(i.cloudColor||`#ffffff`)},stars:{value:i.stars??0},time:{value:0}},vertexShader:`
      varying vec3 vPos;
      void main() { vPos = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform vec3 top; uniform vec3 middle; uniform vec3 bottom;
      uniform vec3 sunDir; uniform vec3 sunColor; uniform float sunSize;
      uniform float cloudAmount; uniform vec3 cloudColor; uniform float stars; uniform float time;
      varying vec3 vPos;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
        return v;
      }
      void main() {
        vec3 dir = normalize(vPos);
        float h = dir.y;
        vec3 c = h > 0.0 ? mix(middle, top, smoothstep(0.0, 0.6, h)) : mix(middle, bottom, smoothstep(0.0, -0.4, h));
        // a bright band of haze right at the horizon
        c = mix(c, mix(middle, vec3(1.0), 0.25), (1.0 - smoothstep(0.0, 0.12, abs(h))) * 0.35);
        // SUN: a soft wide glow + a bright disc
        float sd = max(dot(dir, sunDir), 0.0);
        c += sunColor * (pow(sd, 8.0) * 0.35 + pow(sd, 64.0) * 0.6) * sunSize;
        c = mix(c, sunColor * 1.6, smoothstep(0.9985 - 0.0006 * sunSize, 0.9993, sd));
        // STARS (for night skies)
        if (stars > 0.0 && h > 0.0) {
          vec2 sp = dir.xz / (h + 0.3) * 160.0;
          float s = step(0.996, hash(floor(sp))) * (0.6 + 0.4 * sin(time * 2.0 + hash(floor(sp) + 3.0) * 30.0));
          c += vec3(s) * stars * smoothstep(0.05, 0.4, h);
        }
        // CLOUDS: puffy noise painted on a flat "ceiling" far above
        if (cloudAmount > 0.0 && h > 0.0) {
          vec2 uv = dir.xz / (h + 0.18) * 1.4 + vec2(time * 0.006, time * 0.002);
          float n = fbm(uv);
          float cov = smoothstep(0.62 - cloudAmount * 0.25, 0.86 - cloudAmount * 0.2, n);
          float lit = 0.75 + 0.25 * smoothstep(0.3, 0.9, fbm(uv + sunDir.xz * 0.08));
          vec3 cc = cloudColor * lit + sunColor * pow(sd, 6.0) * 0.4;
          c = mix(c, cc, cov * smoothstep(0.02, 0.25, h) * 0.85);
        }
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),o=new q(new Ho(r,48,24),a);return o.renderOrder=50,o.frustumCulled=!1,o.raycast=()=>{},o}function Tp(e,{top:t,middle:n,bottom:r,ground:i,sun:a,sunDir:o}){let s=new Rn,c=wp(t,n,r,50,{sunDir:o,sunColor:a,clouds:0,sunSize:0});s.add(c);let l=new qr({color:new G(i).multiplyScalar(.8),side:2}),u=new q(new da(48,32),l);u.rotation.x=-Math.PI/2,u.position.y=-6,s.add(u);let d=new V(...o||[.5,1,.35]).normalize(),f=new q(new Ho(3.5,16,8),new qr({color:new G(a).multiplyScalar(14)}));f.position.copy(d).multiplyScalar(40),s.add(f);let p=new qr({color:new G(3.2,3.1,3),side:2}),m=new q(new Bo(30,10),p);m.position.set(-d.x*30,18,-d.z*30),m.lookAt(0,0,0),s.add(m);let h=new q(new Bo(14,26),new qr({color:new G(n).multiplyScalar(2.2),side:2}));h.position.set(d.z*34,10,-d.x*34),h.lookAt(0,0,0),s.add(h);let g=new ol(e),_=g.fromScene(s,.035,.1,100).texture;return g.dispose(),s.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()}),_}function Ep(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,Op(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>Op(e,c,l));return h.setIndex(u),h}function Dp(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function Op(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}function kp(e){let t=new Map,n=new Map,r=e.clone();return Ap(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Ap(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Ap(e.children[r],t.children[r],n)}var jp=class extends Ls{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Rp(e)}),this.register(function(e){return new zp(e)}),this.register(function(e){return new Bp(e)}),this.register(function(e){return new Yp(e)}),this.register(function(e){return new Xp(e)}),this.register(function(e){return new Zp(e)}),this.register(function(e){return new Hp(e)}),this.register(function(e){return new Up(e)}),this.register(function(e){return new Wp(e)}),this.register(function(e){return new Gp(e)}),this.register(function(e){return new Lp(e)}),this.register(function(e){return new Kp(e)}),this.register(function(e){return new Vp(e)}),this.register(function(e){return new Jp(e)}),this.register(function(e){return new qp(e)}),this.register(function(e){return new Fp(e)}),this.register(function(e){return new Qp(e,Pp.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Qp(e,Pp.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new $p(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=dc.extractUrlBase(e);a=dc.resolveURL(t,this.path)}else a=dc.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Bs(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===em){try{a[Pp.KHR_BINARY_GLTF]=new rm(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Pp.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new km(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Pp.KHR_MATERIALS_UNLIT:a[t]=new Ip;break;case Pp.KHR_DRACO_MESH_COMPRESSION:a[t]=new im(i,this.dracoLoader);break;case Pp.KHR_TEXTURE_TRANSFORM:a[t]=new am;break;case Pp.KHR_MESH_QUANTIZATION:a[t]=new om;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Mp(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Np(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Pp={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Fp=class{constructor(e){this.parser=e,this.name=Pp.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new G(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],Ue);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new uc(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new sc(s),o.distance=c;break;case`spot`:o=new ac(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),xm(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Ip=class{constructor(){this.name=Pp.KHR_MATERIALS_UNLIT}getMaterialType(){return qr}extendParams(e,t,n){let r=[];e.color=new G(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],Ue),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,He))}return Promise.all(r)}},Lp=class{constructor(e){this.parser=e,this.name=Pp.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Np(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Rp=class{constructor(e){this.parser=e,this.name=Pp.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Np(this.parser,e,this.name)===null?null:ns}extendMaterialParams(e,t){let n=Np(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new B(e,e)}return Promise.all(r)}},zp=class{constructor(e){this.parser=e,this.name=Pp.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Np(this.parser,e,this.name)===null?null:ns}extendMaterialParams(e,t){let n=Np(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Bp=class{constructor(e){this.parser=e,this.name=Pp.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Np(this.parser,e,this.name)===null?null:ns}extendMaterialParams(e,t){let n=Np(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Vp=class{constructor(e){this.parser=e,this.name=Pp.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Np(this.parser,e,this.name)===null?null:ns}extendMaterialParams(e,t){let n=Np(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Hp=class{constructor(e){this.parser=e,this.name=Pp.KHR_MATERIALS_SHEEN}getMaterialType(e){return Np(this.parser,e,this.name)===null?null:ns}extendMaterialParams(e,t){let n=Np(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new G(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],Ue)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,He)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Up=class{constructor(e){this.parser=e,this.name=Pp.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Np(this.parser,e,this.name)===null?null:ns}extendMaterialParams(e,t){let n=Np(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Wp=class{constructor(e){this.parser=e,this.name=Pp.KHR_MATERIALS_VOLUME}getMaterialType(e){return Np(this.parser,e,this.name)===null?null:ns}extendMaterialParams(e,t){let n=Np(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new G().setRGB(i[0],i[1],i[2],Ue),Promise.all(r)}},Gp=class{constructor(e){this.parser=e,this.name=Pp.KHR_MATERIALS_IOR}getMaterialType(e){return Np(this.parser,e,this.name)===null?null:ns}extendMaterialParams(e,t){let n=Np(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Kp=class{constructor(e){this.parser=e,this.name=Pp.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Np(this.parser,e,this.name)===null?null:ns}extendMaterialParams(e,t){let n=Np(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new G().setRGB(i[0],i[1],i[2],Ue),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,He)),Promise.all(r)}},qp=class{constructor(e){this.parser=e,this.name=Pp.EXT_MATERIALS_BUMP}getMaterialType(e){return Np(this.parser,e,this.name)===null?null:ns}extendMaterialParams(e,t){let n=Np(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Jp=class{constructor(e){this.parser=e,this.name=Pp.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Np(this.parser,e,this.name)===null?null:ns}extendMaterialParams(e,t){let n=Np(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Yp=class{constructor(e){this.parser=e,this.name=Pp.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Xp=class{constructor(e){this.parser=e,this.name=Pp.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Zp=class{constructor(e){this.parser=e,this.name=Pp.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Qp=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},$p=class{constructor(e){this.name=Pp.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==um.TRIANGLES&&e.mode!==um.TRIANGLE_STRIP&&e.mode!==um.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new U,n=new V,a=new Nt,s=new V(1,1,1),c=new Ai(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Si(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new jr,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Si(t.array,t.itemSize,t.normalized))}kn.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},em=`glTF`,tm=12,nm={JSON:0x4e4f534a,BIN:5130562},rm=class{constructor(e){this.name=Pp.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,tm),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==em)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-tm,i=new DataView(e,tm),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===nm.JSON){let r=new Uint8Array(e,tm+a,t);this.content=n.decode(r)}else if(r===nm.BIN){let n=tm+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},im=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Pp.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=hm[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=hm[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=dm[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,Ue,n)})})}},am=class{constructor(){this.name=Pp.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},om=class{constructor(){this.name=Pp.KHR_MESH_QUANTIZATION}},sm=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},cm=new Nt,lm=class extends sm{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return cm.fromArray(i).normalize().toArray(i),i}},um={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},dm={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},fm={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},pm={33071:n,33648:r,10497:t},mm={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hm={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},gm={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},_m={CUBICSPLINE:void 0,LINEAR:P,STEP:Fe},vm={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function ym(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ts({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function bm(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function xm(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Sm(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Cm(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function wm(e){let t,n=e.extensions&&e.extensions[Pp.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Tm(n.attributes):e.indices+`:`+Tm(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Tm(e.targets[n]);return t}function Tm(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Em(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Dm(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var Om=new U,km=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Mp,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new Us(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new pc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Bs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return bm(i,a,r),xm(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Pp.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(dc.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=mm[r.type],t=dm[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new _r(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=mm[r.type],o=dm[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Mr(f,u/s),t.cache.add(n,c)),p=new Fr(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new _r(f,a,d);if(r.sparse!==void 0){let t=mm.SCALAR,n=dm[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new _r(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=fm[n.magFilter]||1006,t.minFilter=fm[n.minFilter]||1008,t.wrapS=pm[n.wrapS]||1e3,t.wrapT=pm[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Xt(e);t.needsUpdate=!0,n(t)}),t.load(dc.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),xm(e,a),e.userData.mimeType=a.mimeType||Dm(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Pp.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Pp.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Pp.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Zi,Vr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Li,Vr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return ts}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Pp.KHR_MATERIALS_UNLIT]){let e=r[Pp.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new G(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],Ue),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,He)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||vm.OPAQUE;if(l===vm.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===vm.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==qr&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new B(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==qr&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==qr){let e=i.emissiveFactor;o.emissive=new G().setRGB(e[0],e[1],e[2],Ue)}return i.emissiveTexture!==void 0&&a!==qr&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,He)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),xm(n,i),t.associations.set(n,{materials:e}),i.extensions&&bm(r,n,i),n})}createUniqueName(e){let t=jc.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Pp.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return jm(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=wm(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Pp.KHR_DRACO_MESH_COMPRESSION]?i(o):jm(new jr,o,t),o.mode===um.TRIANGLE_STRIP?e=e.then(e=>Dp(e,1)):o.mode===um.TRIANGLE_FAN&&(e=e.then(e=>Dp(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?ym(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===um.TRIANGLES||u.mode===um.TRIANGLE_STRIP||u.mode===um.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new gi(l,f):new q(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===um.LINES)d=new Yi(l,f);else if(u.mode===um.LINE_STRIP)d=new Gi(l,f);else if(u.mode===um.LINE_LOOP)d=new Xi(l,f);else if(u.mode===um.POINTS)d=new na(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&Cm(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),xm(d,i),u.extensions&&bm(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&bm(r,c[0],i),c[0];let l=new W;i.extensions&&bm(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new rc(Mt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new cc(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xm(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new U;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new xi(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new js(i,void 0,l);return xm(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Om)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new V().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new _i:t.length>1?new W:t.length===1?t[0]:new kn,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),xm(o,i),i.extensions&&bm(n,o,i),i.matrix!==void 0){let e=new U;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new W;n.name&&(i.name=r.createUniqueName(n.name)),xm(i,n),n.extensions&&bm(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(kp(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Vr||e instanceof Xt)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}gm[i.path]===gm.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(gm[i.path]){case gm.weights:l=Es;break;case gm.rotation:l=Os;break;case gm.translation:case gm.scale:l=As;break;default:l=n.itemSize===1?Es:As}let u=r.interpolation===void 0?P:_m[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+gm[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Em(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Os?lm:sm)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Am(e,t,n){let r=t.attributes,i=new $n;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new V(t[0],t[1],t[2]),new V(a[0],a[1],a[2])),e.normalized){let t=Em(dm[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new V,t=new V;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Em(dm[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Cr;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function jm(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=hm[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Bt.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Bt.workingColorSpace}" not supported.`),xm(e,t),Am(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Sm(e,t.targets,n)})}var Mm=[[0,`#2a1690`],[.32,`#4a30d2`],[.55,`#3b7fe9`],[.74,`#25d6e8`],[1,`#90f5f7`]];function Nm(e,t){e=Mt.clamp(e,0,1);for(let n=1;n<Mm.length;n++)if(e<=Mm[n][0]){let r=(e-Mm[n-1][0])/(Mm[n][0]-Mm[n-1][0]);return t.set(Mm[n-1][1]).lerp(new G(Mm[n][1]),r)}return t.set(Mm[Mm.length-1][1])}var Pm=-.26,Fm=.53,Im=-.035,Lm=.235,Rm=(e,t)=>(e-Pm)/Fm*.95-(t-Im)/Lm*.6+.3,zm=null;function Bm(){if(zm)return zm;let e=new Ya;e.moveTo(-.2,0),e.lineTo(.19,0),e.quadraticCurveTo(.245,0,.238,.045),e.quadraticCurveTo(.23,.08,.18,.088),e.quadraticCurveTo(.08,.1,.03,.125),e.quadraticCurveTo(-.02,.15,-.05,.152),e.quadraticCurveTo(-.11,.13,-.16,.158),e.quadraticCurveTo(-.215,.168,-.228,.1),e.quadraticCurveTo(-.235,.02,-.2,0);let t=new Po(e,{depth:.115,bevelEnabled:!0,bevelThickness:.034,bevelSize:.026,bevelSegments:5,curveSegments:18});t.translate(0,0,-.0575),t.rotateY(-Math.PI/2);let r=t.attributes.position,i=new Float32Array(r.count*3),a=new G;for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e),o=r.getZ(e);t*=1-Mt.smoothstep(o,.06,.25)*.3,t*=1-Mt.smoothstep(n,.1,.17)*.25,r.setX(e,t),Nm(Rm(o,n),a),i[e*3]=a.r,i[e*3+1]=a.g,i[e*3+2]=a.b}t.setAttribute(`color`,new _r(i,3)),t.computeVertexNormals();let o=document.createElement(`canvas`);o.width=512,o.height=256;let s=o.getContext(`2d`),c=s.createImageData(512,256);for(let e=0;e<256;e++)for(let t=0;t<512;t++){Nm(Rm(Pm+t/512*Fm,Im+(1-e/256)*Lm),a),a.convertLinearToSRGB();let n=(e*512+t)*4;c.data[n]=a.r*255,c.data[n+1]=a.g*255,c.data[n+2]=a.b*255,c.data[n+3]=255}s.putImageData(c,0,0);let l=e=>(e-Pm)/Fm*512,u=e=>(1-(e-Im)/Lm)*256;s.fillStyle=`rgba(28,10,110,0.55)`,s.beginPath(),s.moveTo(l(-.26),u(0)),s.lineTo(l(-.16),u(0)),s.quadraticCurveTo(l(-.13),u(.1),l(-.17),u(.2)),s.lineTo(l(-.26),u(.2)),s.fill(),s.fillStyle=`#ffffff`,s.beginPath(),s.moveTo(l(.15),u(.062)),s.quadraticCurveTo(l(.02),u(0),l(-.12),u(.045)),s.quadraticCurveTo(l(-.16),u(.065),l(-.17),u(.098)),s.quadraticCurveTo(l(-.1),u(.05),l(0),u(.04)),s.quadraticCurveTo(l(.09),u(.04),l(.15),u(.062)),s.fill(),s.fillStyle=`rgba(20,60,120,0.35)`;for(let e=0;e<14;e++)s.beginPath(),s.arc(l(.12+e%7*.012),u(.07+Math.floor(e/7)*.012),2.2,0,Math.PI*2),s.fill();s.fillStyle=`#ffffff`,s.font=`900 34px "Lilita One", sans-serif`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillText(`9`,l(-.2),u(.1));let d=new aa(o);d.colorSpace=He,d.anisotropy=8,d.repeat.set(1/Fm,1/Lm),d.offset.set(.26/Fm,.035/Lm),d.wrapS=d.wrapT=n,zm={upper:t,sideMat:gp({color:`#ffffff`,map:d,roughness:.32},`plastic`),wallMat:gp({color:`#ffffff`,vertexColors:!0,roughness:.32},`plastic`),sole:Q(.178,.036,.49,.016,2),soleMat:Z(`#f4f6fb`,{roughness:.55}),tread:Q(.17,.014,.47,.006,1),treadMat:Z(`#2a1680`,{kind:`matte`}),collar:new Uo(.06,.022,8,20),collarMat:Z(`#24106e`,{kind:`matte`}),tongue:Q(.075,.05,.03,.012,1),lace:Q(.085,.014,.02,.006,1)};for(let e of Object.values(zm))e&&e.isBufferGeometry&&(e.userData.shared=!0);return zm}var Vm=null,Hm=!1,Um=new Set;typeof window<`u`&&new jp().load(X.kicksModel&&X.kicksModel.url||`models/fierce-kicks.glb`,e=>{let t=e.scene;t.rotation.y=(X.kicksModel&&X.kicksModel.turn||0)*Math.PI/180;let n=new W;n.add(t),n.updateMatrixWorld(!0);let r=new $n().setFromObject(n),i=r.getSize(new V);i.x>i.z&&(t.rotation.y+=Math.PI/2,n.updateMatrixWorld(!0),r=new $n().setFromObject(n),i=r.getSize(new V));let a=.5/Math.max(i.z,1e-4),o=r.getCenter(new V);t.position.set(-o.x,-r.min.y,-o.z);let s=new W;n.scale.setScalar(a),n.position.set(0,0,0),t.position.multiplyScalar(1),s.add(n),s.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.raycast=()=>{})}),Vm=s;for(let e of Um)e.clear(),e.add(Vm.clone(!0));Um.clear(),Hm=!0},void 0,()=>{Um.clear(),Hm=!0});function Wm(){if(Vm){let e=new W;return e.add(Vm.clone(!0)),e}let e=Bm(),t=new W,n=new q(e.upper,[e.sideMat,e.wallMat]);n.position.y=.064,t.add(n);let r=new q(e.sole,e.soleMat);r.position.set(0,.035,.008),t.add(r);let i=new q(e.tread,e.treadMat);i.position.set(0,.01,.008),t.add(i);let a=new q(e.collar,e.collarMat);a.rotation.x=Math.PI/2+.12,a.scale.set(1,1.35,1),a.position.set(0,.235,-.105),t.add(a);let o=new q(e.tongue,e.collarMat);o.position.set(0,.24,-.03),o.rotation.x=-.5,t.add(o);for(let n=0;n<3;n++){let r=new q(e.lace,e.collarMat);r.position.set(0,.214-n*.017,0+n*.042),r.rotation.x=.3,t.add(r)}return t.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.raycast=()=>{})}),Hm||Um.add(t),t}function Gm(e,t){for(let n of[e.rig.legL,e.rig.legR]){if(n.children.forEach(e=>{e.userData.shoePart&&(e.visible=!t)}),t&&!n.userData.kick){let e=Wm();e.scale.setScalar(1.1),e.position.set(0,-.42,.04),n.add(e),n.userData.kick=e;let t=new W,r=Z(`#f4f6fb`,{kind:`fabric`}),i=new q(new J(.087,.095,.085,18),r);i.position.y=-.205;let a=new q(new Uo(.087,.014,8,20),r);a.rotation.x=Math.PI/2,a.position.y=-.163,t.add(i,a),t.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.raycast=()=>{})}),n.add(t),n.userData.ankle=t}n.userData.kick&&(n.userData.kick.visible=t),n.userData.ankle&&(n.userData.ankle.visible=t)}}var Km=class{constructor(e,t){this.world=e,this.pos=t,this.group=new W,this.group.position.copy(t);let n=new q(Cp(.85,1,.3,.08,32),Z(`#ffffff`));n.position.y=.15;let r=new q(new Uo(.92,.06,8,40),_p(`#5a3ad8`,2.2));r.rotation.x=Math.PI/2,r.position.y=.31;let i=new q(new Uo(.72,.04,8,40),_p(`#25d6e8`,2.2));i.rotation.x=Math.PI/2,i.position.y=.32,this.group.add(n,r,i),this.pair=new W;let a=Wm();a.position.set(-.17,0,0),a.rotation.y=.15;let o=Wm();o.position.set(.17,.04,.06),o.rotation.y=-.1,this.pair.add(a,o),this.pair.scale.setScalar(1.35),this.pair.position.y=.75,this.group.add(this.pair);let s=new q(new J(.5,.9,6,20,1,!0),new qr({color:`#7f6bff`,transparent:!0,opacity:.12,depthWrite:!1,side:2}));s.position.y=3.2,s.raycast=()=>{},this.group.add(s),this.beam=s,e.group.add(this.group)}update(e,t){this.pair.rotation.y+=e*1.6,this.pair.position.y=.75+Math.sin(t*2.4)*.1;let n=this.world.player,r=n.kicks;this.pair.visible=!r,this.beam.visible=!r,r||Math.hypot(n.pos.x-this.pos.x,n.pos.z-this.pos.z)<1.3&&n.pos.y>this.pos.y-.5&&n.pos.y<this.pos.y+3&&this.world.game.giveKicks(this.pair.getWorldPosition(new V))}};function qm(){let e=new W,t=Z(`#f2f4fa`),n=Z(`#1f6fff`),r=Z(`#ffc62e`),i=Z(`#23263a`,{kind:`matte`}),a=(e,t,n,r,i,a)=>{let o=new q(t,n);return o.position.set(r,i,a),e.add(o),o},o=[];for(let s of[-1,1]){let c=new W;c.position.set(s*.42,.95,0),a(c,Q(.34,.5,.36,.1,2),i,0,-.22,0),a(c,new Ho(.2,16,12),n,0,-.5,.02),a(c,Q(.36,.4,.38,.1,2),t,0,-.68,0);let l=a(c,Q(.52,.24,.78,.1,2),n,0,-.84,.1);a(c,Q(.5,.06,.74,.03,1),r,0,-.94,.1),e.add(c),o.push({hip:c,foot:l})}let s=new W;e.add(s),a(s,Q(1.35,.8,1.05,.3,3),t,0,1.3,0),a(s,Q(1.38,.18,1.08,.08,2),n,0,1.68,0);let c=a(s,Q(.7,.42,.1,.08,2),r,0,1.28,.53),l=document.createElement(`canvas`);l.width=128,l.height=128;let u=l.getContext(`2d`);u.fillStyle=`#ffc62e`,u.fillRect(0,0,128,128),u.fillStyle=`#1f3f9a`,u.font=`900 100px "Lilita One", sans-serif`,u.textAlign=`center`,u.textBaseline=`middle`,u.fillText(`9`,64,70);let d=new aa(l);d.colorSpace=He;let f=new q(new Bo(.34,.34),Z(`#ffffff`,{map:d}));f.position.set(0,1.28,.587),s.add(f);for(let e of[-1,1])a(s,new Ho(.09,12,10),_p(`#bff8ff`,2.5),e*.5,1.45,.52);let p=[];for(let e of[-1,1]){a(s,Cp(.17,.2,.5,.05,16),i,e*.36,1.25,-.58);let t=a(s,new fa(.15,.6,12),_p(`#7ff1ff`,2.4),e*.36,.75,-.58);t.rotation.x=Math.PI,p.push(t)}let m=a(s,new Uo(.5,.06,8,24,Math.PI),n,0,1.72,-.38),h=a(s,new J(.02,.02,.5,6),i,.42,2.25,-.4);a(s,new Ho(.07,10,8),_p(`#ff3d6e`,2.5),.42,2.52,-.4);let g=[];for(let e of[-1,1]){let t=new W;t.position.set(e*.86,1.48,0),a(t,new Ho(.24,16,12),n,0,0,0),a(t,Q(.28,.5,.3,.1,2),i,e*.05,-.32,0);let o=a(t,Q(.5,.48,.5,.16,3),r,e*.06,-.72,.06);s.add(t),g.push({sh:t,fist:o,side:e})}return e.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.raycast=()=>{})}),p.forEach(e=>{e.castShadow=!1}),{root:e,body:s,legs:o,arms:g,jets:p,plate:c,bar:m,ant:h}}var Jm=class{constructor(e,t=null){this.game=e,this.type=`mech`,this.prevType=t,this.battery=30,this.maxAirJumps=2,this.noSpin=!0,this.noHover=!0,this.hoverFuel=2.2,this.cool=0,this.punchT=0,this.punchSide=1,this.stepPhase=0,this.lastStep=0,this.model=qm()}attach(e){e.root.add(this.model.root),e.rig.squash.position.y=.92,e.rig.legL.visible=e.rig.legR.visible=!1,this.game.cameraRig.fovExtra=7,this.model.root.scale.setScalar(.01),this.grow=0}detach(e){e.root.remove(this.model.root),e.rig.squash.position.y=0,e.rig.legL.visible=e.rig.legR.visible=!0,this.game.cameraRig.fovExtra=0,this.game.audio.loop(`rocket`,!1)}hud(){return{label:`MEGA MECH`,fill:Math.max(0,this.battery/30)}}speedScale(){return .88}gravityScale(e){return this.hovering&&!e.grounded?.12:1.2}jumpScale(e,t){return t?1.35:1.3}onAirJump(e){let t=this.game;for(let e of this.model.jets){let n=e.getWorldPosition(new V);for(let e=0;e<4;e++)t.particles.flame(n,new V(0,-1,0))}t.particles.shockwave(e.pos.clone(),1.6,`#7ff1ff`),t.particles.dust(e.pos,6),t.audio.play(`doubleJump`),t.audio.play(`whoosh`),t.cameraRig.shake(.08),this.hoverFuel=2.2}poundRadius(){return 6}pose(){return{armLz:.5,armRz:-.5}}eject(e,t){let n=this.game;n.particles.debris(e.pos.clone().add(new V(0,1.2,0)),`#f2f4fa`,22,1.2),n.particles.sparkle(e.pos.clone().add(new V(0,1.4,0)),`#7ff1ff`,24,6),n.audio.play(`breakWall`),n.cameraRig.shake(.35),e.vel.y=9,e.grounded=!1,n.ui.toast(t===`hit`?`The MECH took the hit for you! 🤖💥`:`Mech battery empty! 🔋`,2.5);let r=this.prevType||n.world.defaultPower||null;e.setPower(null),r&&n.player.setPower(n.makePower(r))}onHurt(e){return!this.ejected&&(this.ejected=!0,e.invincible=1.5,this.eject(e,`hit`),!0)}update(e,t,n,r){let i=this.model,a=this.game;if(this.grow<1){this.grow=Math.min(1,this.grow+n*4);let e=this.grow;i.root.scale.setScalar(Math.max(.01,e+Math.sin(e*Math.PI)*.2))}if(r&&(this.battery-=n),this.battery<=0&&!this.ejected){this.ejected=!0,this.eject(e,`battery`);return}if(e.grounded&&(this.hoverFuel=2.2),this.hovering=r&&!e.grounded&&t.down(`jump`)&&e.vel.y<1&&this.hoverFuel>0,this.hovering){this.hoverFuel-=n,e.vel.y<-2&&(e.vel.y+=60*n);for(let e of i.jets)a.particles.flame(e.getWorldPosition(new V),new V(0,-1,0))}a.audio.loop(`rocket`,this.hovering);for(let t of i.jets)t.visible=this.hovering||!e.grounded,t.scale.y=.7+Math.random()*.6;this.cool>0&&(this.cool-=n),r&&this.cool<=0&&t.pressed(`action`)&&(this.cool=.32,this.punchT=1,this.punchSide=-this.punchSide,this.punch(e)),this.punchT>0&&(this.punchT=Math.max(0,this.punchT-n*4));let o=Math.hypot(e.vel.x,e.vel.z);e.grounded&&o>.5&&(this.stepPhase+=n*(4+o*.55));let s=Math.sin(this.stepPhase)*Math.min(1,o/6)*.6;i.legs[0].hip.rotation.x=e.grounded?s:.3,i.legs[1].hip.rotation.x=e.grounded?-s:-.2;let c=Math.floor(this.stepPhase/Math.PI);e.grounded&&o>1&&c!==this.lastStep&&(this.lastStep=c,a.audio.play(`land`,{strength:.55}),a.cameraRig.shake(.05),a.particles.dust(e.pos,3,e.world.dustColor)),i.body.position.y=e.grounded?Math.abs(Math.cos(this.stepPhase))*.06*Math.min(1,o/4):0;for(let e of i.arms){let t=this.punchT>0&&e.side===this.punchSide?Math.sin(this.punchT*Math.PI):0;e.sh.rotation.x=-s*.6*e.side-t*1.5,e.fist.position.z=.06+t*.55}i.ant.rotation.z=Math.sin(performance.now()/160)*.15}punch(e){let t=this.game,n=t.world,r=new V(Math.sin(e.yaw),0,Math.cos(e.yaw)),i=e.pos.clone().addScaledVector(r,1.7).add(new V(0,1.1,0)),a=!1;t.audio.play(`poundStart`);for(let e of n.enemies)e.dead||e.pos.distanceTo(i)<2.2&&(e.defeat(!0),a=!0);for(let t of[...n.colliders]){if(!t.isCrate||!t.smash)continue;let n=(t.min.x+t.max.x)/2,o=(t.min.z+t.max.z)/2,s=Math.max(t.min.x-i.x,0,i.x-t.max.x),c=Math.max(t.min.z-i.z,0,i.z-t.max.z),l=Math.max(t.min.y-i.y,0,i.y-t.max.y);Math.hypot(s,l,c)<1.3&&(n-e.pos.x)*r.x+(o-e.pos.z)*r.z>-.5&&(t.smash(),a=!0)}for(let t of n.toys)t.pos.distanceTo(i)<2.2&&(t.launch(e.pos,1.3),a=!0);for(let e of n.balls)e.pos.distanceTo(i)<2&&(e.kickToward(r,n.kickTargets||[]),a=!0);a?(t.feedback(`medium`),t.particles.shockwave(i.clone().setY(e.pos.y+.1),2.2),t.particles.sparkle(i,`#ffc62e`,14,7)):t.particles.dust(i.clone().setY(e.pos.y),3)}onLand(e){e.lastFallSpeed>12&&(this.game.cameraRig.shake(.2),this.game.particles.landing(e.pos,1.4))}};function Ym(){let e=qm();e.root.scale.setScalar(.62),e.root.position.y=-.85;let t=new W;return t.add(e.root),t}var Xm=.42,Zm=1024,Qm=512,$m=Zm/(Math.PI*2);function eh(e,t){let n=X.colors,r=Zm,i=Qm,a=r*.25,o=i*.5;e.fillStyle=n.skin,e.fillRect(0,0,r,i);let s=e.createRadialGradient(a,o-.45*$m,4,a,o-.45*$m,120);s.addColorStop(0,`rgba(255,255,255,0.18)`),s.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=s,e.fillRect(0,0,r,i);let c=o+.12*$m,l=.37*$m,u=o-.16*$m,d=o+.52*$m,f=`#2a1812`;e.lineCap=`round`,e.lineJoin=`round`;for(let n of[-1,1]){let r=a+n*l;t===`determined`?(e.fillStyle=f,e.beginPath(),e.ellipse(r,c-1,9,9,0,0,Math.PI*2),e.fill(),e.fillStyle=`#ffffff`,e.beginPath(),e.arc(r+3,c-4,2.6,0,Math.PI*2),e.fill(),e.fillStyle=X.colors.skin,e.beginPath(),e.moveTo(r-16,c-16),e.lineTo(r+16,c-16),e.lineTo(r+16,c-(n>0?9:2)),e.lineTo(r-16,c-(n>0?2:9)),e.fill(),e.strokeStyle=f,e.lineWidth=4,e.beginPath(),e.moveTo(r-13,c-(n>0?2:8)),e.lineTo(r+13,c-(n>0?8:2)),e.stroke()):t===`happy`?(e.fillStyle=f,e.beginPath(),e.moveTo(r-n*25,c+3),e.quadraticCurveTo(r,c-13,r+n*26,c-3),e.quadraticCurveTo(r,c-1,r-n*25,c+3),e.fill(),e.strokeStyle=`rgba(190,110,90,0.28)`,e.lineWidth=3,e.beginPath(),e.moveTo(r-18,c+11),e.quadraticCurveTo(r,c+17,r+18,c+11),e.stroke()):t===`surprised`?(e.fillStyle=f,e.beginPath(),e.ellipse(r,c-3,9,12,0,0,Math.PI*2),e.fill(),e.fillStyle=`#ffffff`,e.beginPath(),e.arc(r+3,c-7,3.2,0,Math.PI*2),e.fill()):t===`hurt`&&(e.strokeStyle=f,e.lineWidth=6,e.beginPath(),e.moveTo(r-n*14,c-10),e.lineTo(r+n*10,c-1),e.lineTo(r-n*14,c+8),e.stroke())}e.strokeStyle=`rgba(70,45,35,0.55)`,e.lineWidth=5;for(let n of[-1,1]){let r=a+n*l;e.beginPath(),t===`determined`?(e.lineWidth=7,e.strokeStyle=`rgba(50,32,26,0.8)`,e.moveTo(r+n*22,u-4),e.lineTo(r-n*20,u+12)):t===`surprised`?(e.moveTo(r-22,u-4),e.quadraticCurveTo(r,u-18,r+22,u-4)):t===`hurt`?(e.moveTo(r+n*22,u+6),e.lineTo(r-n*18,u-8)):(e.moveTo(r-23,u+2),e.quadraticCurveTo(r,u-7,r+23,u+2)),e.stroke()}e.fillStyle=`rgba(150,80,60,0.35)`;for(let t of[-1,1])e.beginPath(),e.ellipse(a+t*8,o+.29*$m,4,2.5,0,0,Math.PI*2),e.fill();let p=a,m=d;if(t===`happy`){let t=()=>{e.beginPath(),e.moveTo(196,m-10),e.quadraticCurveTo(p,m+2,316,m-10),e.quadraticCurveTo(308.8,m+34,p,m+38),e.quadraticCurveTo(p-52.8,m+34,196,m-10),e.closePath()};t(),e.fillStyle=`#4a1018`,e.fill(),e.save(),t(),e.clip(),e.fillStyle=`#e0606e`,e.beginPath(),e.ellipse(p,m+40,34,16,0,0,Math.PI*2),e.fill();let n=[[-43,11,14],[-30,12,17],[-17,13,21],[-3,15,24],[12,15,24],[26,13,21],[39,12,17]];e.fillStyle=`#ffffff`;for(let[t,r,i]of n)e.beginPath(),th(e,p+t-r/2+4,m-14,r,i,4),e.fill();e.restore(),e.strokeStyle=`#c86a6a`,e.lineWidth=5,e.beginPath(),e.moveTo(p-51,m+8),e.quadraticCurveTo(p,m+46,307,m+8),e.stroke(),e.strokeStyle=`#8a3a3a`,e.lineWidth=3,t(),e.stroke(),e.strokeStyle=`rgba(170,90,70,0.5)`,e.lineWidth=3;for(let t of[-1,1])e.beginPath(),e.arc(p+t*65,m-8,8,t>0?-.5:Math.PI-1,t>0?1:Math.PI+.5),e.stroke()}else t===`surprised`||t===`hurt`?(e.fillStyle=`#4a1018`,e.beginPath(),e.ellipse(p,m+6,t===`hurt`?14:18,t===`hurt`?10:22,0,0,Math.PI*2),e.fill(),e.fillStyle=`#e0606e`,e.beginPath(),e.ellipse(p,m+(t===`hurt`?11:18),10,6,0,0,Math.PI*2),e.fill()):t===`determined`&&(e.fillStyle=`#4a1018`,e.beginPath(),e.moveTo(216,m-2),e.quadraticCurveTo(p,m+20,302,m-10),e.quadraticCurveTo(p,m+8,216,m-2),e.fill(),e.fillStyle=`#ffffff`,e.beginPath(),e.moveTo(226,m+1),e.quadraticCurveTo(p,m+9,292,m-6),e.quadraticCurveTo(p,m+13,226,m+1),e.fill());e.fillStyle=`rgba(80,45,32,0.75)`,e.beginPath(),e.arc(a-.6*$m,o+.24*$m,3.4,0,Math.PI*2),e.fill()}function th(e,t,n,r,i,a){e.moveTo(t+a,n),e.arcTo(t+r,n,t+r,n+i,a),e.arcTo(t+r,n+i,t,n+i,a),e.arcTo(t,n+i,t,n,a),e.arcTo(t,n,t+r,n,a),e.closePath()}function nh(){let e={};for(let t of[`happy`,`hurt`,`surprised`,`determined`])e[t]=xp(Zm,Qm,e=>eh(e,t));return e}function rh(e){let t=Math.abs(e),n=Mt.smoothstep,r;return r=t<.95?.62-.2*n(t,0,.95):t<1.65?.42-.48*n(t,.95,1.65):-.06-.82*n(t,1.65,3),e>0&&t<1.7&&(r-=.09*Math.sin(t/1.7*Math.PI)),r}function ih(){let e=new Ho(Xm,72,48),t=e.attributes.position,n=new V;for(let e=0;e<t.count;e++){n.fromBufferAttribute(t,e);let r=Math.max(0,n.y/Xm);sh(n,n),n.multiplyScalar(1.06+.02*r),t.setXYZ(e,n.x,n.y,n.z)}return e.computeVertexNormals(),e}function ah(){let e=X.colors;return xp(1024,512,(t,n,r)=>{t.fillStyle=e.hair,t.fillRect(0,0,n,r);let i=11,a=()=>(i=i*16807%0x7fffffff,i/0x7fffffff),o=(e,i,a,o=.05)=>{t.strokeStyle=i,t.lineWidth=a,t.beginPath();let s=e*n;t.moveTo(s,r*.62),t.bezierCurveTo(s+o*n*.3,r*.4,s+o*n*.8,r*.2,s+o*n,0),t.stroke()};for(let e=0;e<420;e++)o(a(),`rgba(55,58,76,${.1+a()*.14})`,1+a()*1.5,.14);for(let e=0;e<3;e++){let t=.17+e*.07;for(let e=0;e<40;e++)o(t+(a()-.5)*.05,`rgba(150,160,190,${.05+a()*.12})`,2+a()*4,.16)}for(let e=0;e<14;e++)o(.16+a()*.2,`rgba(215,224,245,${.18+a()*.25})`,1+a()*1.1,.16);let s=t.createLinearGradient(0,0,0,r*.18);s.addColorStop(0,e.hair),s.addColorStop(1,`rgba(22,20,28,0)`),t.fillStyle=s,t.fillRect(0,0,n,r*.18);let c=t.getImageData(0,0,n,r);for(let e=0;e<r;e++){let t=Math.PI/2-(e+.5)/r*Math.PI;for(let r=0;r<n;r++){let i=(r+.5)/n*Math.PI*2-Math.PI/2;i>Math.PI&&(i-=Math.PI*2);let a=(t-rh(i))*$m,o=Math.max(0,Math.min(1,a+.5));c.data[(e*n+r)*4+3]=o*255}}t.putImageData(c,0,0)})}function oh(e=X.colors){let t={...X.colors,...e};return xp(1024,256,(e,n,r)=>{e.fillStyle=t.jersey,e.fillRect(0,0,n,r),e.fillStyle=`rgba(255,255,255,0.08)`;for(let t=0;t<n;t+=64)e.fillRect(t,0,28,r);e.fillStyle=t.jerseyTrim,e.fillRect(0,0,26,r),e.fillRect(n-26,0,26,r),e.fillRect(n/2-26,0,52,r),e.fillRect(0,r-18,n,18);let i=(n,r,i,a)=>{e.textAlign=`center`,e.textBaseline=`middle`,a&&(e.font=`900 46px "Lilita One", "Arial Black", sans-serif`,e.lineWidth=8,e.strokeStyle=`#0b1a44`,e.strokeText(X.jerseyName,n,40),e.fillStyle=`#ffffff`,e.fillText(X.jerseyName,n,40)),e.font=`900 ${i}px "Lilita One", "Arial Black", sans-serif`,e.lineWidth=i*.12,e.strokeStyle=`#0b1a44`,e.strokeText(X.jerseyNumber,n,r),e.fillStyle=t.number,e.fillText(X.jerseyNumber,n,r)};i(n*.25,150,150,!0),i(n*.75,110,84,!1)})}function sh(e,t=new V){let n=e.clone().normalize();return t.copy(n).multiplyScalar(Xm),t.x*=1.03+.07*Math.exp(-((n.y+.22)**2)/.45),t.z*=.95+.08*Math.max(0,n.z)*Math.exp(-((n.y+.3)**2)/.35),t.y*=1+.035*Math.max(0,n.y),n.z<0&&(t.z*=1+.06*Math.min(1,-n.z)*Math.exp(-((n.y-.05)**2)/.4)),t}function ch(){let e=new Ho(Xm,96,64),t=e.attributes.position,n=new V;for(let e=0;e<t.count;e++)n.fromBufferAttribute(t,e),sh(n,n),t.setXYZ(e,n.x,n.y,n.z);return e.computeVertexNormals(),e}function lh(){let e=.555,t=new Ro(new Ga([new B(0,e),new B(.29,e),new B(.312,.5850000000000001),new B(.322,.68),new B(.318,.8),new B(.302,.9),new B(.278,.975),new B(.235,1.035),new B(.17,1.075),new B(.12,1.09),new B(0,1.095)]).getPoints(28),40,Math.PI/2,Math.PI*2),n=t.attributes.position,r=t.attributes.uv;for(let t=0;t<n.count;t++)r.setY(t,Mt.clamp((n.getY(t)-e)/.435,.004,.996));return t.computeVertexNormals(),t}function uh(){let e=X.colors,t=Z(e.skin,{kind:`skin`});Z(e.hair,{kind:`hair`});let n=gp({color:`#ffffff`,map:oh()},`matte`),r=gp({color:new G(e.jersey)},`matte`),i=Z(e.jerseyTrim),a=gp({color:new G(e.shorts)},`matte`),o=Z(e.socks,{kind:`matte`}),s=gp({color:new G(e.sneakers)}),c=Z(e.sneakerSole),l=new W;l.name=`Jojo`;let u=new W;l.add(u);let d=new W;d.position.y=.85,u.add(d);let f=new W;f.position.y=-.85,d.add(f);let p=new q(lh(),n);f.add(p);let m=new q(new Uo(.14,.035,8,24),i);m.rotation.x=Math.PI/2,m.position.y=1.07,f.add(m);let h=new q(Cp(.305,.335,.22,.05,32),a);h.position.y=.47,f.add(h);let g=e=>{let n=new W;n.position.set(e*.14,.42,0);let r=new q(new ua(.085,.12,4,12),t);r.position.y=-.12,n.add(r);let i=new q(new J(.09,.088,.12,14),o);i.position.y=-.25,n.add(i);let a=new q(new ua(.11,.14,4,14),s);a.rotation.x=Math.PI/2,a.scale.set(1,1,.7),a.position.set(0,-.33,.05),n.add(a);let l=new q(Q(.21,.06,.37,.025,2),c);l.position.set(0,-.395,.05),n.add(l);let u=new q(new la(.1,.02,.12),c);u.position.set(0,-.255,.1),u.rotation.x=-.35,n.add(u);for(let e of[i,a,l,u])e.userData.shoePart=!0;return f.add(n),n},_=g(1),v=g(-1),y=e=>{let n=new W;n.position.set(e*.31,.93,0);let a=new q(Cp(.105,.12,.17,.035,18),r);a.position.y=-.04,n.add(a);let o=new q(new Uo(.11,.018,6,16),i);o.rotation.x=Math.PI/2,o.position.y=-.115,n.add(o);let s=new q(new ua(.072,.16,4,10),t);s.position.y=-.2,n.add(s);let c=new q(new Ho(.09,18,14),t);c.scale.set(.95,1.05,.9),c.position.y=-.33,n.add(c);let l=new q(new Ho(.04,12,8),t);return l.scale.set(1,1.3,1),l.position.set(-e*.045,-.3,.06),l.rotation.z=e*.5,n.add(l),n.rotation.z=e*.18,f.add(n),n},b=y(1),x=y(-1),S=new W;S.position.y=1.06,f.add(S);let C=new W;C.position.y=.33,S.add(C);let w=nh(),T=gp({color:`#ffffff`,map:w.happy},`skin`),E=new q(ch(),T);C.add(E);let D=new q(new Ho(.05,14,10),Z(`#fbcdb0`,{kind:`skin`}));D.scale.set(1.35,.95,.85),sh(new V(0,-.25,1),D.position),D.userData.noOutline=!0,C.add(D);for(let e of[-1,1]){let n=new q(new Ho(.11,14,10),t);n.scale.set(.45,.85,.6),sh(new V(e,-.17,-.06),n.position).multiplyScalar(1),C.add(n)}let O=new q(ih(),gp({color:`#ffffff`,map:ah(),alphaTest:.5},`hair`));O.userData.noOutline=!0,C.add(O);let k=new W;k.position.set(0,.8,-.3),f.add(k);let A=new W;return A.position.y=-.36,x.add(A),l.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!1)}),bp(f,.018,`#140c26`),{root:l,rig:{squash:u,spin:d,body:f,torso:p,head:S,headInner:C,armL:b,armR:x,legL:_,legR:v,back:k,handSlot:A,face:E,faceMat:T,faces:w,outfit:{jerseyMat:n,jerseyPlain:r,shorts:a,sneaker:s}}}}var dh=new Map;function fh(e,t){let n=e+t;if(dh.has(n))return dh.get(n);let r=xp(512,256,(n,r,i)=>{n.fillStyle=e,n.fillRect(0,0,r,i);let a=r/(Math.PI*2),o=r*.25,s=i*.5,c=`#21141a`;t===`pet`&&(n.fillStyle=`#fff3e0`,n.beginPath(),n.ellipse(o,s+.32*a,.3*a,.22*a,0,0,Math.PI*2),n.fill(),n.fillStyle=c,n.beginPath(),n.ellipse(o,s+.2*a,9,6,0,0,Math.PI*2),n.fill(),n.strokeStyle=c,n.lineWidth=3,n.beginPath(),n.moveTo(o-10,s+.36*a),n.quadraticCurveTo(o,s+.44*a,o+10,s+.36*a),n.stroke());for(let e of[-1,1]){let r=o+e*.3*a,i=s+.02*a;n.fillStyle=c,n.beginPath(),n.ellipse(r,i,6,8,0,0,Math.PI*2),n.fill(),n.fillStyle=`#ffffff`,n.beginPath(),n.arc(r+2,i-3,2.2,0,Math.PI*2),n.fill(),t!==`pet`&&(n.strokeStyle=`rgba(60,40,30,0.6)`,n.lineWidth=3,n.beginPath(),n.moveTo(r-9,i-15),n.quadraticCurveTo(r,i-19,r+9,i-15),n.stroke())}t!==`pet`&&(n.fillStyle=`#5a1620`,n.beginPath(),n.moveTo(o-.2*a,s+.3*a),n.quadraticCurveTo(o,s+.34*a,o+.2*a,s+.3*a),n.quadraticCurveTo(o,s+.6*a,o-.2*a,s+.3*a),n.fill(),n.fillStyle=`#ffffff`,n.fillRect(o-.15*a,s+.31*a,.3*a,5))});return dh.set(n,r),r}function ph(e,t=1){let n=new W,r=t,i=e.skin||`#f3c6a1`,a=Z(i,{kind:`skin`}),o=e.style===`pet`,s=Z(e.shirt),c=Z(e.pants||`#33415c`),l=Z(e.shoes||`#2a2a36`),u=new q(new J(.32*r,.36*r,.1*r,20),Z(`#ffd23f`));if(u.position.y=.05*r,n.add(u),o){let t=new q(new ua(.15*r,.22*r,6,14),Z(e.shirt));t.rotation.x=Math.PI/2,t.position.y=.3*r,n.add(t);for(let[t,i]of[[-.09,.12],[.09,.12],[-.09,-.12],[.09,-.12]]){let a=new q(new ua(.045*r,.1*r,4,8),Z(e.shirt));a.position.set(t*r,.16*r,i*r),n.add(a)}let i=new q(new ua(.03*r,.14*r,4,8),Z(e.hair||e.shirt));i.position.set(0,.4*r,-.27*r),i.rotation.x=-.8,n.add(i)}else{for(let e of[-1,1]){let t=new q(new ua(.058*r,.1*r,4,10),c);t.position.set(e*.075*r,.17*r,0),n.add(t);let i=new q(new ua(.055*r,.06*r,4,10),l);i.rotation.x=Math.PI/2,i.scale.set(1,1,.75),i.position.set(e*.075*r,.09*r,.03*r),n.add(i)}let e=new q(new J(.14*r,.17*r,.26*r,18),s);e.position.y=.36*r,n.add(e);let t=new q(new Ho(.14*r,18,10,0,Math.PI*2,0,Math.PI/2),s);t.scale.y=.55,t.position.y=.49*r,n.add(t);let i=new q(new J(.172*r,.172*r,.05*r,18),c);i.position.y=.245*r,n.add(i);for(let e of[-1,1]){let t=new W;t.position.set(e*.16*r,.47*r,0),t.rotation.z=e*.18;let i=new q(new ua(.05*r,.1*r,4,8),s);i.position.y=-.07*r;let o=new q(new Ho(.048*r,10,8),a);o.position.y=-.18*r,t.add(i,o),n.add(t)}}let d=new q(new Ho(.21*r,24,18),Z(`#ffffff`,{map:fh(i,o?`pet`:`person`),kind:`skin`}));d.position.y=(o?.55:.66)*r,o&&(d.position.z=.16*r),n.add(d);for(let e of[-1,1]){if(o)continue;let t=new q(new Ho(.045*r,8,6),a);t.scale.set(.5,.9,.6),t.position.set(e*.21*r,.65*r,0),n.add(t)}let f=Z(e.hair||`#2a1c14`);if(e.style===`long`){let t=new q(new Ho(.235*r,18,12,0,Math.PI*2,0,Math.PI*.62),f);t.position.y=.67*r,t.rotation.x=-.85,n.add(t);let i=new q(new J(.2*r,.17*r,.32*r,14,1,!0,Math.PI*.6,Math.PI*.8),Z(e.hair||`#2a1c14`,{side:2}));i.position.set(0,.55*r,-.02*r),n.add(i)}else if(e.style===`bun`){let e=new q(new Ho(.225*r,18,12,0,Math.PI*2,0,Math.PI*.45),f);e.position.y=.67*r,e.rotation.x=-.5,n.add(e);let t=new q(new Ho(.1*r,12,10),f);t.position.set(0,.9*r,-.08*r),n.add(t)}else if(e.style===`cap`){let t=new q(new Ho(.225*r,18,12,0,Math.PI*2,0,Math.PI*.45),Z(e.accent||`#e53935`));t.position.y=.68*r,n.add(t);let i=new q(new J(.14*r,.14*r,.025*r,16,1,!1,-Math.PI/2,Math.PI),Z(e.accent||`#e53935`));i.position.set(0,.76*r,.14*r),n.add(i)}else if(e.style===`bald`){let e=new q(new Uo(.19*r,.05*r,6,18),f);e.rotation.x=Math.PI/2,e.position.y=.64*r,n.add(e)}else if(e.style===`pet`)for(let e of[-1,1]){let t=new q(new fa(.07*r,.16*r,8),f);t.position.set(e*.13*r,.75*r,.14*r),t.rotation.z=-e*.4,n.add(t)}else{let e=new q(new Ho(.225*r,18,12,0,Math.PI*2,0,Math.PI*.5),f);e.position.y=.67*r,e.rotation.x=-.62,n.add(e)}if(e.glasses){let e=Z(`#222222`);for(let t of[-1,1]){let i=new q(new Uo(.05*r,.01*r,6,14),e);i.position.set(t*.063*r,.66*r,.205*r),i.userData.noOutline=!0,n.add(i)}}return n.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),bp(n,.012*r),n}var mh=1;function hh(e,t,n={}){return{id:mh++,type:`box`,min:new V(e.x-t.x/2,e.y-t.y/2,e.z-t.z/2),max:new V(e.x+t.x/2,e.y+t.y/2,e.z+t.z/2),delta:new V,enabled:!0,...n}}function gh(e,t,n,r,i,a={}){return{id:mh++,type:`cyl`,x:e,z:t,r:n,min:new V(e-n,r,t-n),max:new V(e+n,i,t+n),delta:new V,enabled:!0,...a}}function _h(e,t,n,r){e.min.x+=t,e.max.x+=t,e.min.y+=n,e.max.y+=n,e.min.z+=r,e.max.z+=r,e.type===`cyl`&&(e.x+=t,e.z+=r),e.delta.x+=t,e.delta.y+=n,e.delta.z+=r,e.moves=!0}function vh(e,t,n,r){if(r.type===`cyl`){let i=e-r.x,a=t-r.z,o=n+r.r;return i*i+a*a<o*o}let i=Math.max(r.min.x,Math.min(e,r.max.x)),a=Math.max(r.min.z,Math.min(t,r.max.z)),o=e-i,s=t-a;return o*o+s*s<n*n}function yh(e,t,n){if(n.type===`cyl`){let r=e.x-n.x,i=e.z-n.z,a=Math.hypot(r,i),o=t+n.r;return a>=o?!1:a<1e-5?(e.x+=o,!0):(e.x=n.x+r/a*o,e.z=n.z+i/a*o,!0)}let r=Math.max(n.min.x,Math.min(e.x,n.max.x)),i=Math.max(n.min.z,Math.min(e.z,n.max.z)),a=e.x-r,o=e.z-i,s=a*a+o*o;if(s>=t*t)return!1;if(s>1e-8){let n=Math.sqrt(s);e.x=r+a/n*t,e.z=i+o/n*t}else{let r=e.x-n.min.x,i=n.max.x-e.x,a=e.z-n.min.z,o=n.max.z-e.z,s=Math.min(r,i,a,o);s===r?e.x=n.min.x-t:s===i?e.x=n.max.x+t:e.z=s===a?n.min.z-t:n.max.z+t}return!0}function bh(e,t,n,r,i=.1){let a=null;for(let o of e)o.enabled&&!o.noFloor&&(o.max.y>n+.05||vh(t,r,i,o)&&(!a||o.max.y>a.y)&&(a={y:o.max.y,collider:o}));return a}function xh(e=1,t=.2){let n=new q(Q(t,e,t,t*.25,1),Z(`#ffcf4a`));return n.castShadow=!0,n}function Sh(e=1){let t=new W,n=new q(new J(.32*e,.22*e,.5*e,4,1),Z(`#e8282b`));n.rotation.y=Math.PI/4,n.scale.z=.6,t.add(n);let r=new q(new J(.325*e,.3*e,.1*e,4,1),Z(`#ffd23f`));r.rotation.y=Math.PI/4,r.scale.z=.6,r.position.y=.12*e,t.add(r);for(let[n,r,i,a]of[[-.12,.42,0,.1],[0,.5,.02,-.05],[.12,.4,-.01,-.12],[-.05,.36,-.03,.2],[.07,.44,.03,.05]]){let o=xh(.7*e,.1*e);o.position.set(n*e,r*e,i*e),o.rotation.z=a,t.add(o)}for(let n of[-.12,.12]){let r=new q(new J(.06*e,.09*e,.14*e,10),Z(`#555b70`));r.position.set(n*e,-.3*e,0),t.add(r)}return t.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),bp(t,.02*e),t}var Ch=null;function wh(){if(Ch)return Ch;let e=new Lo(1,0).attributes.position,t=[];for(let n=0;n<e.count;n++){let r=new V().fromBufferAttribute(e,n).normalize();t.some(e=>e.distanceTo(r)<.01)||t.push(r)}return Ch=xp(512,256,(e,n,r)=>{e.fillStyle=`#ffffff`,e.fillRect(0,0,n,r),e.fillStyle=`#1b1b24`;for(let i of t){let t=Math.atan2(i.z,-i.x),a=Math.asin(i.y),o=(t/(Math.PI*2)+1)%1,s=.5-a/Math.PI,c=1/Math.max(.25,Math.cos(a));for(let t of[-1,0,1]){e.beginPath();for(let i=0;i<5;i++){let a=i/5*Math.PI*2-Math.PI/2,l=(o+t)*n+Math.cos(a)*26*c,u=s*r+Math.sin(a)*26;i===0?e.moveTo(l,u):e.lineTo(l,u)}e.closePath(),e.fill()}}e.strokeStyle=`rgba(0,0,0,0.15)`,e.lineWidth=2;for(let t=0;t<r;t+=32)e.beginPath(),e.moveTo(0,t),e.lineTo(n,t),e.stroke()}),Ch}function Th(e=.7){let t=new q(new Ho(e,24,16),Z(`#ffffff`,{map:wh()}));return t.castShadow=!0,bp(t,.03),t}var Eh=null;function Dh(e=.6){if(!Eh){let e=1024,t=document.createElement(`canvas`);t.width=e,t.height=512;let n=t.getContext(`2d`),r=n.createImageData(e,512);for(let t=0;t<512;t++){let n=(t+.5)/512*Math.PI;for(let i=0;i<e;i++){let a=(i+.5)/e*Math.PI*2,o=-Math.cos(a)*Math.sin(n),s=Math.cos(n),c=Math.sin(a)*Math.sin(n),l=Math.min(Math.abs(s),Math.abs(c),Math.abs(Math.abs(o)-.7)*.9),u=1-Math.min(1,Math.max(0,(l-.022)/.008)),d=.93+Math.random()*.1,f=226*d,p=104*d,m=38*d,h=(t*e+i)*4;r.data[h]=f*(1-u)+34*u,r.data[h+1]=p*(1-u)+16*u,r.data[h+2]=m*(1-u)+8*u,r.data[h+3]=255}}n.putImageData(r,0,0),Eh=new aa(t),Eh.colorSpace=He,Eh.anisotropy=8}let t=new q(new Ho(e,40,28),Z(`#ffffff`,{map:Eh,roughness:.62}));return t.castShadow=!0,bp(t,.03),t}var Oh=[`#ff4d4d`,`#ffd23f`,`#3dd8ff`,`#7cff3a`,`#ff8a1f`,`#b44bff`];function kh(e=2,t=`#ff4d4d`){let n=new W,r=Z(t),i=new q(Q(e,e,e,.12,2),r);n.add(i);let a=new J(e*.15,e*.15,e*.12,14);for(let t of[-1,1])for(let i of[-1,1]){let o=new q(a,r);o.position.set(t*e*.25,e/2+e*.06,i*e*.25),n.add(o)}return n.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),n}function Ah(e){if(e===`rocket`)return Sh(1.6);if(e===`kick`){let e=new W,t=Th(.6);e.add(t);let n=new q(new fa(.4,1.2,10),_p(`#ff8a1f`,1.8));return n.rotation.z=Math.PI/2,n.position.x=-.9,e.add(n),e}if(e===`dunk`){let e=new W;e.add(Dh(.6));let t=new q(new Uo(.85,.06,8,24),_p(`#ff5a1f`,2));return t.rotation.x=Math.PI/2,t.position.y=.2,e.add(t),e}if(e===`build`){let e=new W,t=kh(.7,`#ff4d4d`);t.position.set(-.38,-.35,0);let n=kh(.7,`#3dd8ff`);n.position.set(.38,-.35,0);let r=kh(.7,`#ffd23f`);return r.position.set(0,.42,0),e.add(t,n,r),bp(e,.025),e}return e===`mech`?Ym():new W}var jh={rocket:{name:`FRY ROCKET`,color:`#ff8a1f`,tip:e=>`Hold <span class="key">${e.label(`action`)}</span> in the air to FLY!`},kick:{name:`POWER KICK`,color:`#7cff3a`,tip:e=>`Press <span class="key">${e.label(`action`)}</span> to KICK soccer balls!`},dunk:{name:`SUPER DUNK`,color:`#ff7a3d`,tip:e=>`<span class="key">${e.label(`action`)}</span> on the ground = SUPER JUMP · in the air = SLAM!`},build:{name:`BUILD MODE`,color:`#3dd8ff`,tip:e=>`Press <span class="key">${e.label(`action`)}</span> to place a block (even in mid-air!)`},mech:{name:`MEGA MECH`,color:`#ffc62e`,tip:e=>`<span class="key">${e.label(`action`)}</span> = PUNCH crates &amp; walls · hold <span class="key">${e.label(`jump`)}</span> in the air = JETS`}},Mh=class{constructor(e,t,n){this.world=e,this.type=t,this.pos=n,this.group=new W,this.group.position.copy(n);let r=new q(new J(1.3,1.5,.4,24),Z(`#ffffff`));r.position.y=.2,r.castShadow=!0,this.group.add(r);let i=new q(new Uo(1.35,.08,8,40),_p(jh[t].color,2.2));i.rotation.x=Math.PI/2,i.position.y=.42,this.group.add(i),this.icon=Ah(t),this.icon.position.y=1.8,this.group.add(this.icon);let a=new q(new Ho(1.15,24,16),new qr({color:jh[t].color,transparent:!0,opacity:.16,depthWrite:!1}));a.position.y=1.8,a.raycast=()=>{},this.group.add(a),this.bubble=a,this.group.scale.setScalar(.8),e.group.add(this.group),this.cooldown=0}update(e,t){this.icon.rotation.y+=e*1.8,this.icon.position.y=1.8+Math.sin(t*2.5)*.15,this.bubble.scale.setScalar(1+Math.sin(t*3)*.04);let n=this.world.player,r=n.power&&n.power.type===this.type;if(this.bubble.visible=!r,this.cooldown>0){this.cooldown-=e;return}let i=Math.hypot(n.pos.x-this.pos.x,n.pos.z-this.pos.z);!r&&i<1.6&&n.pos.y>this.pos.y-.5&&n.pos.y<this.pos.y+3.5&&(this.cooldown=1,this.world.game.givePower(this.type,this.icon.getWorldPosition(new V)))}};function Nh(e,t,n=null){return e===`mech`?new Jm(t,n):e===`rocket`?new Ph(t):e===`kick`?new Fh(t):e===`dunk`?new Lh(t):e===`build`?new Rh(t):null}var Ph=class{constructor(e){this.game=e,this.type=`rocket`,this.fuel=X.rocket.fuel,this.thrusting=!1,this.model=Sh(.9),this.model.rotation.x=.15}attach(e){e.rig.back.add(this.model)}detach(e){e.rig.back.remove(this.model),this.game.audio.loop(`rocket`,!1),this.game.cameraRig.fovExtra=0}hud(){return{label:`FRY ROCKET`,fill:this.fuel/X.rocket.fuel}}update(e,t,n,r){let i=X.rocket,a=r&&t.down(`action`)&&(this.fuel>0||X.cheats.infiniteRocket);if(a&&e.grounded&&(e.vel.y=6,e.grounded=!1),this.thrusting=a&&!e.grounded,this.thrusting){X.cheats.infiniteRocket||(this.fuel=Math.max(0,this.fuel-n)),e.vel.y<i.maxRiseSpeed&&(e.vel.y=Math.min(i.maxRiseSpeed,e.vel.y+i.thrust*n+(e.vel.y<0?-e.vel.y*8*n:0))),e.jumpCuttable=!1;let t=this.game.particles,r=new V;for(let e of[-.11,.11])r.set(e,-.3,0),this.model.localToWorld(r),t.flame(r,new V(0,-1,0));(e.state===`poundHang`||e.state===`pound`)&&e.setState(`normal`)}this.game.audio.loop(`rocket`,this.thrusting),this.game.audio.loopPitch(`rocket`,e.vel.y/i.maxRiseSpeed),this.game.cameraRig.fovExtra=this.thrusting?6:0,this.model.position.x=this.thrusting?(Math.random()-.5)*.03:0}speedScale(e){return this.thrusting?X.rocket.airSpeedBonus:1}onLand(){this.fuel<X.rocket.fuel&&this.game.audio.play(`checkpoint`),this.fuel=X.rocket.fuel}pose(e){return this.thrusting?{armLz:1,armRz:-1,legL:.25,legR:.25}:null}},Fh=class{constructor(e){this.game=e,this.type=`kick`,this.cool=0,this.glowMat=_p(`#ffb12e`,1.6),this.boots=[]}attach(e){for(let t of[e.rig.legL,e.rig.legR]){let e=new q(new Uo(.13,.03,6,14),this.glowMat);e.rotation.x=Math.PI/2,e.position.y=-.2,t.add(e),this.boots.push({leg:t,ring:e})}}detach(){for(let e of this.boots)e.leg.remove(e.ring);this.boots=[]}hud(){return null}update(e,t,n,r){if(this.cool>0&&(this.cool-=n),!r||this.cool>0||!t.pressed(`action`))return;this.cool=.3,e.anim.kick=1;let i=this.game.world,a=new V(Math.sin(e.yaw),0,Math.cos(e.yaw)),o=e.pos.clone().addScaledVector(a,.9);o.y+=.5;let s=null,c=X.kick.reach+.9;for(let e of i.balls){let t=e.pos.distanceTo(o);t<c&&(s=e,c=t)}s?(this.game.audio.play(`kick`),s.kickToward(a,i.kickTargets||[]),this.game.hitStop(.05),this.game.cameraRig.shake(.15),this.game.particles.sparkle(s.pos,`#ffffff`,10,6),this.game.input.rumble(.4,80)):this.game.audio.play(`poundStart`);for(let t of i.enemies)!t.dead&&t.pos.distanceTo(e.pos)<2.2&&t.pos.clone().sub(e.pos).setY(0).normalize().dot(a)>.3&&t.defeat(!0)}},Ih=class{constructor(e,t,n={}){this.world=e,this.game=e.game,this.r=n.radius||.7,this.home=t.clone(),this.pos=t.clone(),this.vel=new V,this.mesh=n.mesh||Th(this.r),this.mesh.position.copy(t),e.group.add(this.mesh),this.opts=n,this.grounded=!1,this.lastKick=0,this.alive=!0}kickToward(e,t){let n=X.kick,r=null,i=.82;for(let n of t){if(n.done)continue;let t=n.pos.clone().sub(this.pos),a=new V(t.x,0,t.z),o=a.length();if(o>45||o<1)continue;let s=a.normalize().dot(e);s>i&&(i=s,r=n)}if(r){let e=r.pos.clone().sub(this.pos),t=Math.hypot(e.x,e.z),i=n.ballSpeed,a=t/i;this.vel.set(e.x/t*i,(e.y+11*a*a)/a,e.z/t*i)}else this.vel.set(e.x*n.ballSpeed,n.ballLift+3,e.z*n.ballSpeed);this.lastKick=0,this.kicked=!0}update(e){if(!this.alive)return;this.lastKick+=e;let t=Math.max(1,Math.ceil(e/(1/120))),n=e/t,r=this.world.colliders;for(let e=0;e<t;e++){this.vel.y-=22*n,this.pos.x+=this.vel.x*n,this.pos.z+=this.vel.z*n;for(let e of r){if(!e.enabled||e.trigger||e.noBall||this.pos.y-this.r>=e.max.y-.1||this.pos.y+this.r<=e.min.y)continue;let t=this.pos.x,n=this.pos.z;if(yh(this.pos,this.r,e)){let r=new V(this.pos.x-t,0,this.pos.z-n).normalize(),i=this.vel.dot(r);i<0&&this.vel.addScaledVector(r,-1.6*i),e.onBallHit&&e.onBallHit(this),Math.abs(i)>4&&this.game.audio.play(`ballBounce`,{strength:Math.min(1,Math.abs(i)/20)})}}let e=this.pos.y-this.r;this.pos.y+=this.vel.y*n,this.grounded=!1;for(let t of r)!t.enabled||t.trigger||t.noBall||vh(this.pos.x,this.pos.z,this.r*.6,t)&&(this.vel.y<=0&&e>=t.max.y-.25&&this.pos.y-this.r<t.max.y?(this.pos.y=t.max.y+this.r,this.vel.y<-4?(this.game.audio.play(`ballBounce`,{strength:Math.min(1,-this.vel.y/20)}),this.vel.y*=this.opts.bouncy?-.78:-.55):this.vel.y=0,this.grounded=!0,this.kicked=!1):this.vel.y>0&&e+this.r*2<=t.min.y+.1&&this.pos.y+this.r>t.min.y&&(this.pos.y=t.min.y-this.r,this.vel.y*=-.3))}if(this.grounded){let t=Math.exp(-1.6*e);this.vel.x*=t,this.vel.z*=t}let i=this.world.player,a=this.pos.x-i.pos.x,o=this.pos.z-i.pos.z,s=Math.hypot(a,o);if(s<this.r+.45&&Math.abs(i.pos.y+.5-this.pos.y)<this.r+.6&&s>.001){let e=Math.max(Math.hypot(i.vel.x,i.vel.z)*1.15,2);this.vel.x=a/s*e,this.vel.z=o/s*e;let t=this.r+.45-s;this.pos.x+=a/s*t,this.pos.z+=o/s*t}let c=this.vel.length();if(c>8)for(let e of this.world.enemies)!e.dead&&e.pos.distanceTo(this.pos)<this.r+(e.radius||.6)+.3&&e.defeat(!0);this.world.onBall&&this.world.onBall(this,c);let l=Math.hypot(this.vel.x,this.vel.z);if(l>.01){let t=new V(this.vel.z,0,-this.vel.x).normalize();this.mesh.rotateOnWorldAxis(t,l*e/this.r)}this.mesh.position.copy(this.pos),this.pos.y<this.world.killY&&this.respawn()}respawn(){this.opts.noRespawn?(this.alive=!1,this.world.group.remove(this.mesh)):(this.pos.copy(this.home),this.vel.set(0,0,0),this.game.particles.sparkle(this.pos,`#ffffff`,10,3))}dispose(){this.world.group.remove(this.mesh)}},Lh=class{constructor(e){this.game=e,this.type=`dunk`,this.ball=Dh(.26),this.dunking=!1,this.superJumping=!1}attach(e){e.rig.handSlot.add(this.ball),this.ball.position.set(0,-.15,.05)}detach(e){e.rig.handSlot.remove(this.ball)}hud(){return null}update(e,t,n,r){this.ball.rotation.y+=n*4,r&&t.pressed(`action`)&&(e.grounded||e.coyote>0?(e.vel.y=Wh(X.dunk.jumpHeight,X.player.gravity),e.grounded=!1,e.coyote=0,e.airJumps=1,e.anim.flip=0,e.anim.sy=1.5,this.superJumping=!0,this.game.audio.play(`dunkCharge`),this.game.particles.landing(e.pos,.8,`#ffb070`)):e.state===`normal`&&(this.dunking=!0,e.setState(`poundHang`),e.vel.set(0,0,0),this.game.audio.play(`poundStart`)))}poundRadius(e){return this.dunking?X.dunk.slamRadius:X.player.groundPoundRadius}onRespawn(){this.dunking=!1,this.superJumping=!1}onLand(e){if(this.superJumping=!1,this.dunking){this.dunking=!1;let t=this.game;t.audio.play(`dunk`),t.cameraRig.shake(.85),t.particles.shockwave(e.pos,X.dunk.slamRadius*1.6,`#ffb070`),t.particles.sparkle(e.pos.clone().add(new V(0,.5,0)),`#ff8a1f`,24,9),t.world.onDunk&&t.world.onDunk(e.pos,X.dunk.slamRadius)}}pose(e){return this.superJumping&&e.vel.y>0?{armLz:.3,armRz:-3}:null}},Rh=class{constructor(e){this.game=e,this.type=`build`,this.colorIndex=0;let t=X.build;this.ghost=new q(new la(t.blockSize,t.blockSize,t.blockSize),new qr({color:`#7ff6ff`,transparent:!0,opacity:.25,depthWrite:!1})),this.ghost.raycast=()=>{},this.ghostEdges=new Yi(new va(this.ghost.geometry),new Li({color:`#ffffff`})),this.ghost.add(this.ghostEdges),this.wand=new q(new la(.18,.18,.18),_p(`#3dd8ff`,2))}attach(e){this.game.scene.add(this.ghost),e.rig.handSlot.add(this.wand)}detach(e){this.game.scene.remove(this.ghost),e.rig.handSlot.remove(this.wand)}hud(){let e=this.game.world.blocks.length;return{label:`BLOCKS ${X.build.maxBlocks-e}/${X.build.maxBlocks}`,fill:1-e/X.build.maxBlocks}}spot(e){let t=X.build.blockSize,n=new V;if(e.grounded){let r=Math.sin(e.yaw),i=Math.cos(e.yaw);Math.abs(r)>Math.abs(i)?(r=Math.sign(r),i=0):(i=Math.sign(i),r=0),n.set(Math.round(e.pos.x/t)*t,e.pos.y+t/2,Math.round(e.pos.z/t)*t);let a=.45+t/2;if(Math.abs(n.x-e.pos.x)<a&&Math.abs(n.z-e.pos.z)<a&&(n.x+=r*t,n.z+=i*t),n.y=e.pos.y-t/2,this.cellFree(n))return n;if(n.y=e.pos.y+t/2,this.under=!this.cellFree(n),this.under){let a=Math.round(e.pos.x/t)*t,o=Math.round(e.pos.z/t)*t;n.set(a,e.pos.y+t/2,o),this.cellFree(n)||n.set(a-r*t,e.pos.y+t/2,o-i*t)}return n}return n.set(e.pos.x,e.pos.y-t/2-.05,e.pos.z),n.x=Math.round(n.x/t)*t,n.z=Math.round(n.z/t)*t,e.grounded||(n.y=Math.floor((e.pos.y-.05)/t)*t-t/2+(this.game.world.gridOffsetY||0)),n}cellFree(e){let t=X.build.blockSize/2-.08;for(let n of this.game.world.colliders)if(n.enabled&&!n.trigger&&e.x+t>n.min.x&&e.x-t<n.max.x&&e.y+t>n.min.y&&e.y-t<n.max.y&&e.z+t>n.min.z&&e.z-t<n.max.z)return!1;return!0}update(e,t,n,r){let i=this.game.world;this.under=!1;let a=this.spot(e);if(this.ghost.position.copy(a),this.ghost.visible=r,this.wand.rotation.set(n+this.wand.rotation.x+n*3,this.wand.rotation.y+n*2,0),!r||!t.pressed(`action`))return;i.blocks.length>=X.build.maxBlocks&&i.blocks[0].crumble(!0);for(let e of i.blocks)if(e.pos.distanceTo(a)<.5)return;let o=Oh[this.colorIndex++%Oh.length],s=new zh(i,a,o);i.blocks.push(s),this.game.audio.play(`place`),this.game.particles.sparkle(a,o,8,3),this.under&&e.grounded&&(e.pos.x=a.x,e.pos.z=a.z,e.pos.y=s.col.max.y,e.vel.y=0,e.anim.sy=1.3),!e.grounded&&e.pos.y>=s.col.max.y-.4&&(e.pos.y=s.col.max.y,e.vel.y=0)}},zh=class{constructor(e,t,n){this.world=e,this.pos=t.clone();let r=X.build.blockSize;this.mesh=kh(r,n),this.mesh.position.copy(t),this.mesh.scale.setScalar(.01),e.group.add(this.mesh),bp(this.mesh,.03),this.col=hh(t,new V(r,r,r),{mesh:this.mesh}),e.colliders.push(this.col),this.life=X.build.blockLife,this.t=0,this.dead=!1}update(e){this.t+=e,this.life-=e;let t=Math.min(1,this.t*8),n=1+Math.sin(t*Math.PI)*.2;return this.mesh.scale.setScalar(t*n),this.life<1.5&&(this.mesh.visible=Math.floor(this.life*10)%2==0),this.life<=0&&!this.dead&&this.crumble(),this.dead}crumble(e=!1){if(this.dead)return;this.dead=!0,this.world.removeCollider(this.col),this.world.group.remove(this.mesh);let t=this.world.game;e||t.audio.play(`crumble`),t.particles.debris(this.pos,`#ffffff`,8,.6);let n=this.world.blocks.indexOf(this);n>=0&&this.world.blocks.splice(n,1)}dispose(){this.world.group.remove(this.mesh)}},Bh=.32,Vh=Mt.lerp;function Hh(e){for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function Uh(e,t,n,r){return e+Hh(t-e)*(1-Math.exp(-n*r))}var Wh=(e,t)=>Math.sqrt(2*t*e),Gh=class{constructor(e){this.game=e;let{root:t,rig:n}=uh();this.root=t,this.rig=n,e.scene.add(t),this.pos=t.position,this.vel=new V,this.yaw=0,this.wish=new V,this.grounded=!1,this.ground=null,this.groundY=0,this.coyote=0,this.jumpBuffer=0,this.airJumps=0,this.jumpCuttable=!1,this.state=`normal`,this.stateTime=0,this.locked=!1,this.maxHearts=X.player.maxHearts,this.hearts=this.maxHearts,this.invincible=0,this.power=null,this.anim={runPhase:0,flip:-1,twirl:0,sy:1,svy:0,lean:0,legL:0,legR:0,armLx:0,armRx:0,armLz:.18,armRz:-.18,bodyY:0,headX:0,headZ:0,dustTimer:0,cheer:0,kick:0};let r=new aa(Jh());this.blob=new q(new Bo(1.3,1.3),new qr({map:r,transparent:!0,depthWrite:!1,opacity:.6})),this.blob.rotation.x=-Math.PI/2,this.blob.renderOrder=2,this.blob.raycast=()=>{},e.scene.add(this.blob),this.swoosh=qh(X.player.spinRadius),e.scene.add(this.swoosh)}get world(){return this.game.world}reset(e,t=0){this.pos.copy(e),this.vel.set(0,0,0),this.yaw=t,this.root.rotation.y=t,this.state=`normal`,this.grounded=!1,this.ground=null,this.groundY=e.y,this.airJumps=0,this.anim.flip=-1,this.ringFlight=0,this.root.visible=!0}setState(e){this.state=e,this.stateTime=0}setExpression(e,t=0){let n=this.rig.faces[e]||this.rig.faces.happy;this.rig.faceMat.map!==n&&(this.rig.faceMat.map=n,this.rig.faceMat.needsUpdate=!0),this.expressionTimer=t}setPose(e){this.pose=e,this.poseTime=0}setKicks(e){!!e!=!!this.kicks&&(this.kicks=!!e,Gm(this,this.kicks))}setPower(e){this.power&&this.power.detach&&this.power.detach(this),this.power=e,e&&e.attach&&e.attach(this)}update(e){let t=X.player,n=this.game.input,r=this.world;if(!r)return;this.stateTime+=e,this.invincible>0&&(this.invincible-=e),this.expressionTimer>0&&(this.expressionTimer-=e,this.expressionTimer<=0&&this.setExpression(`happy`)),this.grounded&&this.ground&&this.ground.enabled&&this.pos.add(this.ground.delta);let i=!this.locked&&(this.state===`normal`||this.state===`cheer`),a=this.game.cameraRig.yaw,o=-Math.sin(a),s=-Math.cos(a),c=Math.cos(a),l=-Math.sin(a),u=i?n.move.x:0,d=i?n.move.y:0;this.wish.set(o*d+c*u,0,s*d+l*u);let f=Math.min(1,this.wish.length()),p=this.power,m=p&&p.speedScale?p.speedScale(this):1,h=t.runSpeed*m*(this.kicks?1.3:1),g=this.grounded?f>.05?t.acceleration:t.friction:t.airAcceleration;if(!this.grounded){let t=Math.hypot(this.vel.x,this.vel.z);h=Math.max(h,t-8*e),f<.05&&(g*=.35)}this.ringFlight>0&&(this.ringFlight-=e,g=0),this.state===`hurt`&&(g=4);let _=this.wish.x*h,v=this.wish.z*h,y=_-this.vel.x,b=v-this.vel.z,x=Math.hypot(y,b),S=g*e;if((this.state===`normal`||this.state===`cheer`||this.state===`hurt`)&&(x<=S?(this.vel.x=_,this.vel.z=v):(this.vel.x+=y/x*S,this.vel.z+=b/x*S)),f>.1&&i){let n=Math.atan2(this.wish.x,this.wish.z);this.yaw=Uh(this.yaw,n,t.turnSpeed,e)}if(i&&n.pressed(`jump`)?this.jumpBuffer=t.jumpBuffer:this.jumpBuffer-=e,this.grounded?(this.coyote=t.coyoteTime,this.airJumps=0):this.coyote-=e,this.jumpBuffer>0&&i){if(this.coyote>0)this.doJump(t.jumpHeight),this.airJumps=1;else if(this.airJumps<(this.kicks&&!(p&&p.maxAirJumps)?3:p&&p.maxAirJumps||2)&&!(p&&p.blocksDoubleJump)){let e=this.airJumps>=2;this.doJump(e?t.doubleJumpHeight*1.2:t.doubleJumpHeight,!0),this.airJumps++,e&&(this.anim.twirl=0,this.game.particles.shockwave(this.pos.clone(),1.6,`#7a5cff`),this.game.particles.sparkle(this.pos.clone(),`#25d6e8`,16,5),this.game.audio.play(`powerup`))}}if(this.jumpCuttable&&!n.down(`jump`)&&this.vel.y>0&&(this.vel.y*=t.jumpCutMultiplier,this.jumpCuttable=!1),this.vel.y<=0&&(this.jumpCuttable=!1),i&&!this.grounded&&n.pressed(`pound`)&&!(p&&p.overridesPound)&&(this.setState(`poundHang`),this.setExpression(`determined`,.6),this.vel.set(0,0,0),this.anim.twirl=0,this.game.audio.play(`poundStart`)),this.spinCool=(this.spinCool||0)-e,this.grounded&&(this.airSpun=!1),i&&n.pressed(`spin`)&&this.spinCool<=0&&this.state===`normal`&&!(p&&p.noSpin)&&this.startSpin(),this.spinT>0&&(this.spinT-=e,this.state===`normal`?(this.spinHit(e),this.spinT<=0&&i&&n.down(`spin`)&&this.spinLoops<t.spinMaxLoops&&(this.spinT+=t.spinTime,this.spinLoops++,this.spinHits=new Set,this.spinCool=t.spinTime+.08,this.game.audio.play(`spin`))):(this.spinT=0,this.spinLoops=0)),p&&p.update&&p.update(this,n,e,i),this.state===`poundHang`)this.vel.set(0,0,0),this.stateTime>t.groundPoundHang&&(this.setState(`pound`),this.vel.y=-t.groundPoundSpeed);else if(this.state===`pound`)this.vel.x=0,this.vel.z=0,this.vel.y=-t.groundPoundSpeed;else if(!this.frozenGravity){let n=t.gravity*(this.vel.y<0?t.fallGravityMultiplier:1)*(p&&p.gravityScale?p.gravityScale(this):1);this.vel.y-=n*e,this.vel.y<-t.maxFallSpeed&&(this.vel.y=-t.maxFallSpeed)}if(this.grounded&&(this.hoverFuel=t.hoverTime),i&&!this.grounded&&this.state===`normal`&&n.down(`jump`)&&this.vel.y<=.5&&this.hoverFuel>0&&!(p&&(p.noHover||p.thrusting))?(this.hoverFuel-=e,this.vel.y=Math.max(this.vel.y,-t.hoverFallSpeed)*.9,this.hovering=!0,this.hoverFx(e)):this.hovering&&(this.hovering=!1,p&&p.type===`rocket`||this.game.audio.loop(`rocket`,!1)),this.kicks){this.kickTrail=(this.kickTrail||0)-e;let t=Math.hypot(this.vel.x,this.vel.z);if(this.kickTrail<=0&&(t>4||!this.grounded)){this.kickTrail=.035;let e=Math.random()<.5?this.rig.legL:this.rig.legR,t=new V(0,-.36,0);e.localToWorld(t),this.game.particles.speck(t,new V((Math.random()-.5)*.6,.6+Math.random(),(Math.random()-.5)*.6),Math.random()<.5?`#7a5cff`:`#25d6e8`,.45,.11)}}this.state===`poundLand`&&this.stateTime>.22&&this.setState(`normal`),this.state===`hurt`&&this.stateTime>.45&&this.setState(`normal`),this.state===`cheer`&&this.stateTime>.7&&this.setState(`normal`);let C=this.grounded,w=-this.vel.y,T=Math.max(1,Math.ceil(e/(1/120))),E=null;for(let t=0;t<T;t++){let t=this.moveAndCollide(e/T);t&&(E=t)}this.grounded&&(this.groundY=this.pos.y),!C&&this.grounded&&this.onLand(E||this.ground,w),C&&!this.grounded&&this.vel.y<=0&&(this.airJumps=1),this.pos.y<r.killY&&this.state!==`dead`&&this.fallOut(),this.root.rotation.y=this.yaw}moveAndCollide(e){let t=X.player,n=t.radius,r=t.height,i=this.pos,a=this.world.colliders;i.x+=this.vel.x*e,i.z+=this.vel.z*e;for(let e of a)e.enabled&&!e.trigger&&(i.y>=e.max.y-Bh||i.y+r<=e.min.y||yh(i,n,e)&&(e.hazard&&this.hurt(e.center||null),e.onTouch&&e.onTouch(this)));let o=i.y;i.y+=this.vel.y*e;let s=null;this.grounded=!1;for(let e of a){if(!e.enabled||e.trigger||!vh(i.x,i.z,n*.85,e))continue;let t=e.max.y;this.vel.y<=0&&o>=t-Bh-.001&&i.y<=t?(!s||t>s.max.y)&&(s=e):this.vel.y>0&&o+r<=e.min.y+.05&&i.y+r>e.min.y&&(i.y=e.min.y-r,this.vel.y=0,e.onBonk&&e.onBonk(this))}if(s){if(s.bounce&&this.vel.y<-1)return i.y=s.max.y,this.bounceOff(s),null;i.y=s.max.y,this.vel.y=0,this.grounded=!0,this.ground=s,s.hazard&&this.hurt(null)}else this.ground=null;return s}startSpin(){let e=X.player;this.spinT=e.spinTime,this.spinLoops=1,this.spinCool=e.spinTime+.08,this.spinHits=new Set,this.game.audio.play(`spin`),!this.grounded&&!this.airSpun&&(this.airSpun=!0,this.vel.y=Math.max(this.vel.y,Wh(e.spinHop,e.gravity)),this.anim.flip=-1),this.anim.sy=.86}spinHit(e){let t=X.player,n=this.world,r=this.game.particles,i=t.spinRadius,a=this.pos;for(let e of[this.rig.armL,this.rig.armR]){let t=new V(0,-.5,0);e.localToWorld(t);let n=t.clone().sub(a).setY(0).normalize().multiplyScalar(2.5);r.speck(t,n.setY(.4),Math.random()<.5?`#9ffff0`:`#ffffff`,.25,.1)}let o=this.spinHits,s=(e,t=0,n=-.7,r=2.3)=>Math.hypot(e.x-a.x,e.z-a.z)<i+t&&e.y>a.y+n&&e.y<a.y+r,c=e=>{let t=new V(e.x-a.x,0,e.z-a.z),n=t.length()||1;return t.divideScalar(n)};for(let e of n.enemies)if(!(e.dead||o.has(e)||e.opts.noSpin||!s(e.pos,(e.radius||.6)*.6,-1,2.6))){if(o.add(e),e.opts.spiky){let t=c(e.pos);this.vel.x=-t.x*7,this.vel.z=-t.z*7,r.sparkle(e.pos.clone().add(new V(0,.6,0)),`#ffffff`,8,3),this.game.audio.play(`zap`),n.spikySpinWarned||(n.spikySpinWarned=!0,this.game.ui.toast(`Too spiky to spin! <b>SLAM</b> it (<span class="key">${this.game.input.label(`pound`)}</span> in the air) or use your power!`,3.5))}else{e.defeat(!1);let t=e.pos.clone().add(new V(0,.6,0));r.sparkle(t,`#ffffff`,10,6),r.sparkle(t,`#9ffff0`,8,4)}}for(let e of n.toys)!o.has(e)&&s(e.pos,e.r)&&(o.add(e),e.smack(a,1),r.sparkle(e.pos.clone(),`#ffffff`,4,3),this.game.cameraRig.shake(.06));for(let e of n.balls){if(o.has(e)||!e.alive||!s(e.pos,e.r))continue;o.add(e);let t=c(e.pos);e.vel.set(t.x*3.6,2.6,t.z*3.6),this.game.audio.play(`ballBounce`,{strength:.5})}for(let e of[...n.colliders]){if(!e.isCrate||e.isWall||e.broken||o.has(e)||!e.smash)continue;let t=(e.min.x+e.max.x)/2,n=(e.min.z+e.max.z)/2,r=Math.max(e.max.x-e.min.x,e.max.z-e.min.z)/2;Math.hypot(t-a.x,n-a.z)>i+r*.8||a.y>e.max.y+.6||a.y+1.6<e.min.y||(o.add(e),e.smash())}for(let e of n.clutter)e.blast(a,i+.6,1.1);n.onSpin&&n.onSpin(a,i,o)}hoverFx(e){let t=this.game.particles;this.hoverSpark=(this.hoverSpark||0)-e;let n=this.kicks;if(this.hoverSpark<=0){this.hoverSpark=.025;for(let e of[this.rig.legL,this.rig.legR]){let r=new V(0,-.42,.05);e.localToWorld(r),t.speck(r,new V((Math.random()-.5)*.6,-9-Math.random()*3,(Math.random()-.5)*.6),n?Math.random()<.5?`#7a5cff`:`#3de0f0`:Math.random()<.5?`#7af5ff`:`#ffffff`,.18,.12)}}(this.power===null||this.power&&this.power.type!==`rocket`)&&(this.game.audio.loop(`rocket`,!0),this.game.audio.loopPitch(`rocket`,1.6));for(let e of this.world.enemies){if(e.dead)continue;let t=e.pos.x-this.pos.x,n=e.pos.z-this.pos.z,r=this.pos.y-e.pos.y;t*t+n*n<.8&&r>0&&r<4.5&&e.defeat(!0)}}doJump(e,t=!1){let n=X.player;this.kicks&&(e*=1.18);let r=this.power;r&&r.jumpScale&&(e*=r.jumpScale(this,t));let i=r&&r.gravityScale?r.gravityScale(this):1;this.vel.y=Wh(e,n.gravity*i),this.grounded=!1,this.coyote=0,this.jumpBuffer=0,this.jumpCuttable=!0,this.anim.sy=1.35,this.anim.svy=0;let a=this.game.particles;t&&r&&r.onAirJump?r.onAirJump(this):t?(this.anim.flip=0,this.game.audio.play(`doubleJump`),a.sparkle(this.pos.clone().add(new V(0,.3,0)),`#ffffff`,8,3)):(this.game.audio.play(`jump`),a.dust(this.pos,5))}bounce(e,t=!1){this.vel.y=Wh(e,X.player.gravity),this.grounded=!1,this.airJumps=1,this.jumpCuttable=t,this.anim.sy=1.3,this.anim.flip=-1,(this.state===`pound`||this.state===`poundHang`)&&this.setState(`normal`)}bounceOff(e){let t=this.state===`pound`,n=e.bounce*(t?1.45:1);this.setState(`normal`),this.bounce(n,!1),this.anim.flip=0,this.game.audio.play(`bounce`),this.game.particles.sparkle(this.pos.clone(),e.color||`#ffffff`,10,4),e.onBounce&&e.onBounce(this)}onLand(e,t){this.lastFallSpeed=t;let n=this.game.particles,r=Mt.clamp(t/22,.2,1.6);if(this.anim.flip=-1,this.anim.sy=1-.32*Math.min(1,r),this.anim.svy=0,this.state===`pound`){this.setState(`poundLand`),this.game.audio.play(`pound`),this.game.feedback(`medium`),this.game.cameraRig.shake(.25),n.landing(this.pos,1.6);let t=this.power&&this.power.poundRadius?this.power.poundRadius(this):X.player.groundPoundRadius;n.shockwave(this.pos,t*1.4),this.anim.sy=.55,this.world.onGroundPound(this.pos,t,e),e&&e.onPound&&e.onPound(this)}else this.game.audio.play(`land`,{strength:r}),r>.45&&n.landing(this.pos,r*.8);this.power&&this.power.onLand&&this.power.onLand(this),e&&e.onLand&&e.onLand(this),e&&this.world.bumpPlatform&&this.world.bumpPlatform(e,this.state===`poundLand`?1.2:Math.min(.7,r*.5))}hurt(e,t=1){if(this.invincible>0||this.state===`dead`||this.state===`victory`||this.locked||this.power&&this.power.onHurt&&this.power.onHurt(this,e))return;X.cheats.godMode||(this.hearts-=t),this.invincible=X.player.invincibleTime,this.setState(`hurt`),this.setExpression(`hurt`,.9);let n=-Math.sin(this.yaw),r=-Math.cos(this.yaw);if(e){n=this.pos.x-e.x,r=this.pos.z-e.z;let t=Math.hypot(n,r)||1;n/=t,r/=t}this.vel.set(n*9,9,r*9),this.grounded=!1,this.game.audio.play(`hurt`),this.game.cameraRig.shake(.35),this.game.post.glitch(.25,.7),this.game.input.rumble(.6,150),this.game.ui.setHearts(this.hearts,this.maxHearts,!0),this.hearts<=0&&this.die()}heal(e=1){this.hearts=Math.min(this.maxHearts,this.hearts+e),this.game.ui.setHearts(this.hearts,this.maxHearts,!0)}die(){this.setState(`dead`),this.game.audio.play(`glitch`),this.game.particles.glitch(this.pos.clone().add(new V(0,.8,0)),30),this.root.visible=!1,this.game.post.glitch(.6,1);let e=this.world;setTimeout(()=>{this.game.world===e&&this.state===`dead`&&this.game.respawnPlayer(!0)},900)}fallOut(){this.game.audio.play(`hurt`),this.setState(`dead`),this.vel.set(0,0,0),this.game.post.glitch(.4,.6);let e=this.world;setTimeout(()=>{this.game.world===e&&this.state===`dead`&&this.game.respawnPlayer(!0)},500)}cheer(){this.anim.cheer=1}animate(e,t){let n=this.anim,r=this.rig,i=Math.hypot(this.vel.x,this.vel.z),a=Math.min(1,i/X.player.runSpeed),o=t=>1-Math.exp(-t*e),s=0,c=0,l=0,u=0,d=.18,f=-.18,p=0,m=0,h=0,g=0,_=0,v=0,y=null,b=this.grounded&&i<.3&&this.state===`normal`&&!this.pose;this.idleTime=b?(this.idleTime||0)+e:0;let x=this.state;if(x===`victory`){let e=this.stateTime,t=Math.sin(e*9);p=Math.abs(Math.sin(e*9))*.18,d=2.6+t*.3,f=-2.6+t*.3,l=-.2,u=-.2,s=t*.4,c=-t*.4,g=t*.15,_=e>1.2&&e<1.9?(e-1.2)/.7*Math.PI*2:0}else if(x===`poundHang`||x===`pound`||x===`poundLand`)x===`poundHang`?(n.twirl=Math.min(1,this.stateTime/X.player.groundPoundHang),s=c=-1.4,l=u=-1.2,p=.15):x===`pound`?(s=c=.1,d=2.8,f=-2.8):(s=-.6,c=.6,d=1.4,f=-1.4,p=-.12);else if(x===`dead`)d=2,f=-2;else if(this.grounded){if(i>.6){n.runPhase+=e*(6+i*1.05);let t=Math.sin(n.runPhase);s=+t*a,c=+-t*a,l=-t*1.1*a,u=t*1.1*a,d=.3,f=-.3,p=Math.abs(Math.cos(n.runPhase))*.09*a,m=.22*a,h=-.08*a,n.dustTimer-=e,n.dustTimer<=0&&a>.5&&(n.dustTimer=.14,this.game.particles.dust(this.pos,1,this.world.dustColor),this.game.audio.play(`step`))}else{let e=t;if(p=Math.sin(e*3)*.02,d=.2+Math.sin(e*3)*.04,f=-.2-Math.sin(e*3)*.04,g=Math.sin(e*.9)*.08,h=Math.sin(e*.6)*.04,this.idleTime>2.5&&this.idleTime<5.5&&this.game.state!==`title`&&(v=Math.sin((this.idleTime-2.5)*2.1)*.7),this.idleTime>6&&!this.locked){let e=Math.max(0,Math.sin((this.idleTime-6)*5));p+=e*.035,d=.25+e*.1,f=-.25-e*.1}if(this.idleTime>9&&!this.locked&&!this.power&&this.game.state===`playing`){let e=(this.idleTime-9)*1.6,t=Math.floor(e)%2?1:-1;y={k:e,foot:t};let n=Math.max(0,1-Math.abs(Math.sin(e*Math.PI))*3);t>0?c=-.55*n:s=-.55*n,h=.22,v=0,d=.5,f=-.5}}}else this.vel.y>0?(s=-.9,c=.3,d=1.2,f=-2.2,l=-.3):(s=.2,c=-.3,d=1.6,f=-1.6),m=.15*a;if(this.pose){this.poseTime=(this.poseTime||0)+e;let t=this.poseTime;if(s=c=0,m=0,_=0,l=u=0,d=.18,f=-.18,p=0,h=0,g=0,this.pose===`sit`)s=c=-1.45,p=-.36,l=u=-1,d=.35,f=-.35,p+=Math.abs(Math.sin(t*6))*.03,g=Math.sin(t*2)*.06;else if(this.pose===`shock`)d=1.3,f=-1.3,l=u=-.4,m=-.2,h=-.15;else if(this.pose===`fist`){let e=Math.min(1,t*4);f=-.3-2.2*e,u=-.8*e,d=.45,l=-.5,m=.08,p=Math.abs(Math.sin(Math.min(t,.4)*Math.PI*2.5))*.12}else this.pose===`wave`?(f=-2.5+Math.sin(t*10)*.35,d=.25):this.pose===`point`&&(u=-1.55,f=-.1,m=.05)}if(n.cheer>0){n.cheer-=e*1.4;let t=Math.min(1,n.cheer*2);d=Vh(d,2.7,t),f=Vh(f,-2.7,t),p+=Math.sin((1-n.cheer)*Math.PI)*.15}if(this.spinT>0){let e=Mt.clamp(1-this.spinT/X.player.spinTime,0,1);_+=(this.spinLoops>1?e:Kh(e))*Math.PI*2,d=1.5,f=-1.5,l=u=0,s=-.25,c=.25}if(n.kick>0){n.kick-=e*4;let t=Math.sin(Math.max(0,n.kick)*Math.PI);c=Vh(c,-1.8,t),l=Vh(l,-.8,t),m=Vh(m,-.25,t)}if(this.hovering&&(s=.05,c=-.05,d=1.15+Math.sin(t*30)*.05,f=-1.15-Math.sin(t*30)*.05,m=.05),this.power&&this.power.pose){let e=this.power.pose(this);e&&(e.armLz!==void 0&&(d=e.armLz),e.armRz!==void 0&&(f=e.armRz),e.legL!==void 0&&(s=e.legL,c=e.legR))}if(n.legL=Vh(n.legL,s,o(18)),n.legR=Vh(n.legR,c,o(18)),n.armLx=Vh(n.armLx,l,o(18)),n.armRx=Vh(n.armRx,u,o(18)),n.armLz=Vh(n.armLz,d,o(18)),n.armRz=Vh(n.armRz,f,o(18)),n.bodyY=Vh(n.bodyY,p,o(20)),n.lean=Vh(n.lean,m,o(10)),n.headX=Vh(n.headX,h,o(8)),n.headZ=Vh(n.headZ,g,o(8)),r.legL.rotation.x=n.legL,r.legR.rotation.x=n.legR,r.armL.rotation.x=n.armLx,r.armR.rotation.x=n.armRx,r.armL.rotation.z=n.armLz,r.armR.rotation.z=n.armRz,r.body.position.y=-.85+n.bodyY,r.head.rotation.x=n.headX,r.head.rotation.z=n.headZ,n.headYaw=Vh(n.headYaw||0,v,o(5)),r.head.rotation.y=n.headYaw,y){this.keepyBall||(this.keepyBall=Th(.13),this.keepyBall.castShadow=!0),this.keepyBall.parent||(this.root.add(this.keepyBall),this.game.particles.sparkle(this.pos.clone().add(new V(0,.6,.4)),`#ffffff`,6,2));let t=Math.abs(Math.sin(y.k*Math.PI));this.keepyBall.position.set(y.foot*.12,.22+t*.75,.32),this.keepyBall.rotation.x+=e*9,t<.08&&!this.keepyTap&&(this.keepyTap=!0,this.game.audio.play(`ballBounce`,{strength:.35})),t>.3&&(this.keepyTap=!1)}else this.keepyBall&&this.keepyBall.parent&&this.root.remove(this.keepyBall);n.svy+=(1-n.sy)*260*e,n.svy*=Math.exp(-14*e),n.sy+=n.svy*e,n.sy=Mt.clamp(n.sy,.45,1.6);let S=1/Math.sqrt(n.sy);r.squash.scale.set(S,n.sy,S),n.flip>=0&&(n.flip+=e/.42,n.flip>=1&&(n.flip=-1));let C=n.flip>=0?Kh(n.flip)*Math.PI*2:0;r.spin.rotation.x=C+n.lean;let w=e>0?Hh(this.yaw-(n.prevYaw??this.yaw))/e:0;n.prevYaw=this.yaw,n.bank=Vh(n.bank||0,Mt.clamp(-w*.05*a,-.3,.3),o(10)),r.spin.rotation.z=this.grounded?n.bank:n.bank*.4,r.spin.rotation.y=(x===`poundHang`?Kh(n.twirl)*Math.PI*2:0)+_;let T=this.swoosh;n.swoosh=this.spinT>0?1:Math.max(0,(n.swoosh||0)-e*8),T.visible=n.swoosh>0&&!this.hidden&&x!==`dead`,T.visible&&(T.position.set(this.pos.x,this.pos.y+.78+n.bodyY,this.pos.z),T.rotation.y=this.yaw+_,T.material.opacity=.9*n.swoosh,T.scale.setScalar(.85+.15*n.swoosh)),x!==`dead`&&(this.root.visible=this.invincible>0?Math.floor(this.invincible*14)%2==0:!0),this.hidden&&(this.root.visible=!1);let E=tf.ao?null:bh(this.world.colliders,this.pos.x,this.pos.y+.05,this.pos.z,.05);if(E&&x!==`dead`&&!this.hidden){let e=this.pos.y-E.y;this.blob.visible=!0,this.blob.position.set(this.pos.x,E.y+.03,this.pos.z);let t=Mt.clamp(1-e*.06,.45,1);this.blob.scale.setScalar(t),this.blob.material.opacity=.55*t}else this.blob.visible=!1}};function Kh(e){return 1-(1-e)**3}function qh(e){let t=Math.PI*.75,n=.45,r=e,i=[],a=[],o=[],s=new G(`#0096ff`),c=new G(`#5ff0ff`);for(let e=0;e<2;e++){let l=i.length/3;for(let u=0;u<=28;u++){let d=u/28,f=e*Math.PI-t+d*t,p=Math.cos(f),m=-Math.sin(f),h=n+(r-n)*.35*(1-d);i.push(p*h,0,m*h,p*r,0,m*r);let g=d**1.6;if(a.push(s.r,s.g,s.b,g*.7,c.r,c.g,c.b,g),u<28){let e=l+u*2;o.push(e,e+1,e+2,e+1,e+3,e+2)}}}let l=new jr;l.setAttribute(`position`,new K(i,3)),l.setAttribute(`color`,new K(a,4)),l.setIndex(o);let u=new q(l,new qr({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,toneMapped:!1}));return u.visible=!1,u.renderOrder=3,u.raycast=()=>{},u.frustumCulled=!1,u.userData.noAO=!0,u}function Jh(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,4,32,32,31);return n.addColorStop(0,`rgba(0,0,0,0.9)`),n.addColorStop(.6,`rgba(0,0,0,0.5)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),e}var Yh=Mt.lerp;function Xh(e){for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}var Zh=class{constructor(e,t){this.camera=e,this.game=t;let n=X.camera;this.yaw=0,this.pitch=n.pitch,this.distance=n.distance,this.currentDistance=n.distance,this.focus=new V,this.mode=`follow`,this.trauma=0,this.idleLook=0,this.raycaster=new Nc,this.fovExtra=0,this.cine={pos:new V,look:new V,curLook:new V},this.orbitCenter=new V,this.orbitRadius=14,this.orbitHeight=5,this.tmp=new V,this.desired=new V}snap(e=null){let t=this.game.player;e!==null&&(this.yaw=e),this.focus.copy(t.pos).y+=1.3,this.groundFocusY=this.focus.y,this.lead&&this.lead.set(0,0,0),this.currentDistance=this.distance,this.mode=`follow`,this.update(0)}shake(e){this.game.save&&this.game.save.data.settings.shake===!1||(this.trauma=Math.min(1,this.trauma+e))}setOrbit(e,t,n){this.mode=`orbit`,this.orbitCenter.copy(e),this.orbitRadius=t,this.orbitHeight=n}setCinematic(e,t,n=!1){this.mode=`cinematic`,this.cine.pos.copy(e),this.cine.look.copy(t),n?(this.camera.position.copy(e),this.cine.curLook.copy(t)):this.cineStarted||this.cine.curLook.copy(this.focus),this.cineStarted=!0}follow(){this.mode=`follow`,this.cineStarted=!1}setShot(e,t,n=null){this.mode=`shot`,this.shotFocus=e.distanceTo(t),this.camera.position.copy(e),this.camera.lookAt(t),n&&Math.abs(this.camera.fov-n)>.01&&(this.camera.fov=n,this.camera.updateProjectionMatrix())}update(e){let t=X.camera,n=this.camera,r=this.game.input,i=this.game.player,a=t=>1-Math.exp(-t*e);if(this.mode===`orbit`){this.yaw+=e*.12,n.position.set(this.orbitCenter.x+Math.sin(this.yaw)*this.orbitRadius,this.orbitCenter.y+this.orbitHeight,this.orbitCenter.z+Math.cos(this.yaw)*this.orbitRadius),n.lookAt(this.orbitCenter),this.applyShake(e);return}if(this.mode===`shot`){this.applyShake(e);return}if(this.mode===`cinematic`){n.position.lerp(this.cine.pos,a(3)),this.cine.curLook.lerp(this.cine.look,a(4)),n.lookAt(this.cine.curLook),this.applyShake(e);return}let o=r.look,s=!1;if(!this.game.paused&&this.game.state===`playing`){let n=(o.keyX*t.keySpeed+o.stickX*t.stickSpeed)*e+o.mouseX*t.mouseSensitivity,r=(o.keyY*t.keySpeed*.6+o.stickY*t.stickSpeed*.6)*e+o.mouseY*t.mouseSensitivity;this.yaw-=n,this.pitch=Mt.clamp(this.pitch+r,t.minPitch,t.maxPitch),s=Math.abs(n)+Math.abs(r)>1e-4}Number.isFinite(this.yaw)||(this.yaw=0),Number.isFinite(this.pitch)||(this.pitch=t.pitch),this.idleLook=s?0:this.idleLook+e;let c=Math.hypot(i.vel.x,i.vel.z),l=this.game.isTouch;if(t.autoFollow&&this.idleLook>(l?.35:1)&&c>2&&e>0){let n=Xh(i.yaw+Math.PI-this.yaw);Math.abs(n)<2.3&&(this.yaw+=n*Math.min(1,t.autoFollowStrength*(l?1.5:.6)*(c/X.player.runSpeed)*e))}let u=this.tmp.copy(i.pos);u.y+=1.3,this.lead||=new V;let d=i.grounded||i.vel.y>-8?.22:.1,f=new V(i.vel.x*d,0,i.vel.z*d);f.length()>2.4&&f.setLength(2.4),this.lead.lerp(f,a(2.2)),e===0&&this.lead.set(0,0,0),u.add(this.lead),i.grounded||i.state===`dead`?this.groundFocusY=u.y:(u.y>this.groundFocusY+3.2&&(this.groundFocusY=u.y-3.2),u.y<this.groundFocusY-.5&&(this.groundFocusY=u.y+.5)),u.y=this.groundFocusY,this.focus.x=Yh(this.focus.x,u.x,a(t.followSharpness)),this.focus.z=Yh(this.focus.z,u.z,a(t.followSharpness)),this.focus.y=Yh(this.focus.y,u.y,a(i.grounded?7:4)),e===0&&this.focus.copy(u);let p=Math.cos(this.pitch),m=new V(Math.sin(this.yaw)*p,Math.sin(this.pitch),Math.cos(this.yaw)*p),h=this.camera.aspect<1,g=this.distance*(this.game.world&&this.game.world.cameraDistanceScale||1)*(h?1.3:1),_=this.game.world?this.game.world.cameraBlockers:[];if(_.length){this.raycaster.set(this.focus,m),this.raycaster.far=g+.5;let e=this.raycaster.intersectObjects(_,!1);e.length&&(g=Math.max(t.minDistance,e[0].distance-.6))}this.currentDistance=Yh(this.currentDistance,g,a(g<this.currentDistance?18:2.5)),e===0&&(this.currentDistance=g),n.position.copy(this.focus).addScaledVector(m,this.currentDistance),n.lookAt(this.focus);let v=t.fov+this.fovExtra+(h?14:0);Math.abs(n.fov-v)>.01&&(n.fov=Yh(n.fov,v,a(4)),n.updateProjectionMatrix()),this.applyShake(e)}applyShake(e){if(this.trauma<=0)return;this.trauma=Math.max(0,this.trauma-e*1.6);let t=this.trauma*this.trauma,n=performance.now()/1e3;this.camera.position.x+=Math.sin(n*47.3)*t*.45,this.camera.position.y+=Math.sin(n*53.1+1.3)*t*.45,this.camera.position.z+=Math.sin(n*41.7+2.1)*t*.45,this.camera.rotation.z+=Math.sin(n*37.1)*t*.04}},Qh={teddy:{name:`Theo`,animal:`bear`,color:`#b07a4e`,belly:`#f1d3b0`,inner:`#f1c2a0`,nose:`#3a2224`},bunbun:{name:`Lily`,animal:`bunny`,color:`#ffd1e3`,belly:`#ffffff`,inner:`#ff8fb8`,nose:`#ff6f9a`},ellie:{name:`Ellie`,animal:`elephant`,color:`#9fb4d6`,belly:`#c9d6ee`,nose:`#5a6a88`},rex:{name:`Rex`,animal:`dino`,color:`#6fcf5a`,belly:`#d8f5b8`,accent:`#ff8a1f`,nose:`#2d5a22`},waddles:{name:`Oscar`,animal:`penguin`,color:`#2a3550`,belly:`#ffffff`,accent:`#2a3550`},leo:{name:`Leo`,animal:`lion`,color:`#f2b85a`,belly:`#fff0cf`,accent:`#c46a24`,nose:`#5a3020`},bananas:{name:`Milo`,animal:`monkey`,color:`#8a5a3a`,belly:`#f1cfa8`,nose:`#3a2224`},hoot:{name:`Oliver`,animal:`owl`,color:`#a07850`,belly:`#f3e2c4`,accent:`#7a5636`},biscuit:{name:`Charlie`,animal:`puppy`,color:`#f3dcc0`,belly:`#ffffff`,accent:`#8a5a3a`,nose:`#2a1a14`},whiskers:{name:`Chloe`,animal:`kitty`,color:`#ff9f43`,belly:`#fff3e0`,nose:`#ff6f9a`},quackers:{name:`Daisy`,animal:`duck`,color:`#ffe066`,belly:`#fff8cc`},hopper:{name:`Finn`,animal:`frog`,color:`#5bd45b`,belly:`#c8f5b0`,nose:`#2d6a22`},sparkle:{name:`Luna`,animal:`unicorn`,color:`#ffffff`,belly:`#ffe8f5`,nose:`#ff8fb8`},bao:{name:`Sam`,animal:`panda`,color:`#ffffff`,belly:`#ffffff`,accent:`#1d1a22`,nose:`#1d1a22`},chomp:{name:`Jack`,animal:`shark`,color:`#6f93c8`,belly:`#eef4ff`,nose:`#2a3550`}},$h=[{id:`nugget`,par:150,name:`Nugget & Fry Planet`,short:`Nugget Planet`,power:`Fry Rocket`,music:`nugget`,figurines:[`teddy`,`bunbun`,`ellie`],color:`#ffb02e`,blurb:`Crispy nuggets, golden fries and a KETCHUP RIVER. Ride the Fry Rocket!`},{id:`stadium`,par:180,name:`Golden Boot Stadium`,short:`Stadium`,power:`Power Kick`,music:`stadium`,figurines:[`rex`,`waddles`,`leo`],color:`#5bd45b`,blurb:`A giant soccer playground. Kick balls into switches and goal-doors!`},{id:`hoop`,par:150,name:`Hoop City`,short:`Hoop City`,power:`Super Dunk`,music:`hoop`,figurines:[`bananas`,`hoot`,`biscuit`],color:`#ff7a3d`,blurb:`Rooftop courts in the sky. Bounce through hoops and SLAM DUNK!`},{id:`block`,par:180,name:`Block Zone`,short:`Block Zone`,power:`Build Mode`,music:`block`,figurines:[`whiskers`,`quackers`,`hopper`],color:`#3dd8ff`,blurb:`A world made of toy bricks. Build your own bridges and stairs!`},{id:`core`,par:240,name:`The Glitch Core`,short:`Glitch Core`,power:`Everything!`,music:`core`,figurines:[`sparkle`,`bao`,`chomp`],color:`#ff3d9a`,blurb:`The heart of the Glitch. Use every power. Beat THE GLITCH!`}],eg=e=>$h.find(t=>t.id===e),tg={play:`<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>`,plus:`<path d="M12 5v14M5 12h14"/>`,sparkle:`<path d="M12 3l2.2 6.3L20.5 12l-6.3 2.2L12 20.5l-2.2-6.3L3.5 12l6.3-2.7z" fill="currentColor" stroke="none"/>`,bear:`<circle cx="12" cy="13" r="6.5"/><circle cx="6.5" cy="6.8" r="2.4"/><circle cx="17.5" cy="6.8" r="2.4"/><circle cx="9.7" cy="12" r=".9" fill="currentColor"/><circle cx="14.3" cy="12" r=".9" fill="currentColor"/><path d="M10.5 15.3c.9.8 2.1.8 3 0"/>`,shirt:`<path d="M8.5 4L4 6.5l2 4 2-1V20h8V9.5l2 1 2-4L15.5 4c-.6 1.6-1.9 2.5-3.5 2.5S9.1 5.6 8.5 4z"/>`,pad:`<path d="M7 8h10a4 4 0 014 4v1.5a3.5 3.5 0 01-6.3 2.1L13.8 14h-3.6l-.9 1.6A3.5 3.5 0 013 13.5V12a4 4 0 014-4z"/><path d="M8 10.5v3M6.5 12h3"/><circle cx="16" cy="11" r=".8" fill="currentColor"/><circle cx="17.5" cy="13" r=".8" fill="currentColor"/>`,gear:`<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M4.2 7.5l2 1.2M17.8 15.3l2 1.2M4.2 16.5l2-1.2M17.8 8.7l2-1.2"/><circle cx="12" cy="12" r="6.6"/>`,phone:`<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M12 8v6M9.5 11.5L12 14l2.5-2.5"/>`,star:`<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z" fill="currentColor" stroke="none"/>`,restart:`<path d="M5 12a7 7 0 107-7H9"/><path d="M10 2.5L7.5 5 10 7.5"/>`,home:`<path d="M4 11l8-6.5 8 6.5"/><path d="M6.5 9.5V19h11V9.5"/><path d="M10.5 19v-4.5h3V19"/>`,exit:`<path d="M14 5H6v14h8"/><path d="M11 12h9M17 9l3 3-3 3"/>`,back:`<path d="M15 5l-7 7 7 7"/>`,globe:`<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2.2 3.5 5 3.5 8s-1 5.8-3.5 8c-2.5-2.2-3.5-5-3.5-8s1-5.8 3.5-8z"/>`,music:`<path d="M9 17V6l10-2v11"/><circle cx="7" cy="17" r="2.5"/><circle cx="17" cy="15" r="2.5"/>`,sound:`<path d="M5 9.5h3l4.5-4v13L8 14.5H5z"/><path d="M16 9a4 4 0 010 6M18.5 6.5a7.5 7.5 0 010 11"/>`,shake:`<rect x="7" y="6" width="10" height="12" rx="2"/><path d="M3.5 9v6M20.5 9v6"/>`,eye:`<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>`,check:`<path d="M5 12.5l4.5 4.5L19 7.5"/>`,lock:`<rect x="5.5" y="10.5" width="13" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5"/>`,clock:`<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>`,nugget:`<path d="M6 9.5c1-3 4.5-4.5 7.5-3.5s5 3.4 4.5 6.6-3.6 5-7 4.6S4.8 14 6 9.5z" fill="currentColor" stroke="none"/>`,x:`<path d="M6 6l12 12M18 6L6 18"/>`};function ng(e){return`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${tg[e]||tg.play}</svg>`}function rg(e){let t=e.toLowerCase();for(let[e,n]of[[/continue|start!|resume|play/,`play`],[/new game|start fresh/,`sparkle`],[/collection|stuffed/,`bear`],[/wardrobe|jersey|kit/,`shirt`],[/controls/,`pad`],[/options|settings/,`gear`],[/get the app|install/,`phone`],[/credits/,`star`],[/restart|try again/,`restart`],[/bedroom|home/,`home`],[/title screen|quit/,`exit`],[/^back|cancel|no, go back/,`back`],[/music/,`music`],[/sound/,`sound`],[/shake|flash/,`shake`],[/graphics/,`eye`]])if(e.test(t))return n;return null}var ig=e=>document.getElementById(e),ag=class{constructor(e){this.game=e,this.mode=null,this.items=[],this.selected=0,this.menuStack=[],this.el={hud:ig(`hud`),hearts:ig(`hearts`),nuggetNum:ig(`nugget-num`),nuggetBox:ig(`nugget-count`),figSlots:ig(`figurine-slots`),worldName:ig(`world-name`),power:ig(`power-meter`),powerLabel:ig(`power-label`),powerFill:ig(`power-fill`),prompt:ig(`prompt`),toasts:ig(`toast-area`),banner:ig(`banner`),title:ig(`screen-title`),titleMenu:ig(`title-menu`),menu:ig(`screen-menu`),menuTitle:ig(`menu-title`),menuSub:ig(`menu-sub`),menuItems:ig(`menu-items`),story:ig(`screen-story`),storyArt:ig(`story-art`),storyText:ig(`story-text`),results:ig(`screen-results`),resultsTitle:ig(`results-title`),resultsBody:ig(`results-body`),credits:ig(`screen-credits`),creditsRoll:ig(`credits-roll`),fade:ig(`fade`),loading:ig(`loading`),bossBar:ig(`boss-bar`),bossFill:ig(`boss-fill`),bossLabel:ig(`boss-label`),dialog:ig(`dialog`),dialogName:ig(`dialog-name`),dialogText:ig(`dialog-text`),titlecard:ig(`titlecard`),skip:ig(`skip-hint`),skipRing:ig(`skip-ring`),skipLabel:ig(`skip-label`)},this.typing=null,this.tapped=!1;for(let e of[`screen-results`,`screen-story`,`screen-credits`])ig(e).addEventListener(`pointerdown`,()=>{this.tapped=!0});this.rotateHint=ig(`rotate-hint`),this.rotateHint.addEventListener(`pointerdown`,()=>{this.rotateDismissed=!0,this.rotateHint.classList.add(`hidden`)}),this.lastPrompt=null,this.bannerTimer=0}showHUD(e){this.el.hud.classList.toggle(`hidden`,!e),this.pokeHUD()}pokeHUD(e=4){this.hudTimer=e,this.el.hud.classList.remove(`idle`)}setHearts(e,t,n=!1){let r=``;for(let i=0;i<t;i++)r+=`<div class="heart ${i<e?``:`empty`} ${n&&i===e?`pop`:``}"></div>`;this.el.hearts.innerHTML=r,this.pokeHUD(e<t?6:4)}setLives(e,t,n=!1){let r=document.getElementById(`lives`);if(!r||(r.classList.toggle(`hidden`,e===null),e===null))return;let i=`<span class="lives-label">LIVES</span>`;for(let r=0;r<t;r++)i+=`<div class="life ${r<e?``:`lost`} ${n&&r===e?`pop`:``}">9</div>`;r.innerHTML=i,this.pokeHUD(6)}setNuggets(e,t=!0){this.el.nuggetNum.textContent=e,this.pokeHUD(),t&&(this.el.nuggetBox.classList.remove(`bump`),this.el.nuggetBox.offsetWidth,this.el.nuggetBox.classList.add(`bump`))}flyNugget(e){if((this.flying||0)>6)return;let t=e.clone().project(this.game.camera);if(t.z>1)return;let n=(t.x+1)/2*window.innerWidth,r=(1-t.y)/2*window.innerHeight,i=this.el.nuggetBox.querySelector(`.nugget-icon`).getBoundingClientRect(),a=document.createElement(`div`);a.className=`nugget-icon nugget-fly`,a.style.left=`${n-17}px`,a.style.top=`${r-14}px`,document.getElementById(`ui`).appendChild(a),this.flying=(this.flying||0)+1,requestAnimationFrame(()=>requestAnimationFrame(()=>{a.style.transform=`translate(${i.left-n+17}px, ${i.top-r+14}px) scale(.7)`,a.style.opacity=`0.6`})),setTimeout(()=>{a.remove(),this.flying--,this.el.nuggetBox.classList.remove(`bump`),this.el.nuggetBox.offsetWidth,this.el.nuggetBox.classList.add(`bump`)},520)}setFigurines(e){let t=$h.find(t=>t.id===e);t?this.el.figSlots.innerHTML=t.figurines.map(e=>{let t=this.game.save.hasFigurine(e);return`<div class="fig-slot ${t?`found`:``}" title="${Qh[e].name}">${t?`★`:`?`}</div>`}).join(``):this.el.figSlots.innerHTML=this.hubFigurineCount()}hubFigurineCount(){return`<div class="fig-slot found" style="width:auto;padding:0 10px">★ ${this.game.save.data.figurines.length}/15</div>`}setWorldName(e){this.el.worldName.textContent=e}setPowerHUD(e){e?(this.el.power.classList.remove(`hidden`),this.el.powerLabel.textContent=e.label,this.el.powerFill.style.transform=`scaleX(${Math.max(0,Math.min(1,e.fill)).toFixed(3)})`):this.el.power.classList.add(`hidden`)}setBoss(e,t){t===null?this.el.bossBar.classList.add(`hidden`):(this.el.bossBar.classList.remove(`hidden`),this.el.bossLabel.textContent=e,this.el.bossFill.style.transform=`scaleX(${Math.max(0,Math.min(1,t)).toFixed(3)})`)}setActionButton(e,t){let n=`${e}|${t}`;if(n===this.lastActionKey)return;this.lastActionKey=n;let r=document.getElementById(`tb-action`);r&&(r.textContent=e,r.classList.toggle(`dim`,!t),r.style.fontSize=e.length>4?`13px`:``)}prompt(e){e!==this.lastPrompt&&(this.lastPrompt=e,this.el.prompt.classList.toggle(`hidden`,!e),e&&(this.el.prompt.innerHTML=e))}toast(e,t=2.4){let n=document.createElement(`div`);for(n.className=`toast`,n.innerHTML=e,n.style.setProperty(`--life`,`${t}s`),this.el.toasts.appendChild(n),setTimeout(()=>n.remove(),(t+.5)*1e3);this.el.toasts.children.length>3;)this.el.toasts.firstChild.remove()}banner(e,t=2){let n=this.el.banner;n.innerHTML=e,n.classList.remove(`hidden`),n.style.animation=`none`,n.offsetWidth,n.style.animation=``,this.bannerTimer=t}cinema(e){document.body.classList.toggle(`cinema`,e)}dialog(e,t,n={}){let r=this.el.dialog;t?(e&&this.game.audio.duck(!0),r.classList.remove(`hidden`),r.classList.toggle(`narrator`,!e),this.el.dialogName.textContent=e||``,this.el.dialogName.style.background=n.color||``,this.el.dialogName.style.color=n.text||``,r.style.animation=`none`,r.offsetWidth,r.style.animation=``,this.typing={full:t,shown:0,voice:n,who:e,blip:0},this.el.dialogText.innerHTML=``):(r.classList.add(`hidden`),this.typing=null,this.game.audio.duck(!1))}titleCard(e){let t=this.el.titlecard;e?(t.innerHTML=`<div><div class="tc-main ${e.glitch?`tc-glitch`:``}">${e.main}</div>${e.sub?`<div class="tc-sub">${e.sub}</div>`:``}</div>`,t.classList.remove(`hidden`)):t.classList.add(`hidden`)}skipHint(e,t=0,n=null){this.el.skip.classList.toggle(`hidden`,!e),this.el.skipRing.style.setProperty(`--p`,t),n&&(this.el.skipLabel.textContent=n)}updateTyping(e){let t=this.typing;if(!t||t.shown>=t.full.length)return;let n=Math.floor(t.shown);t.shown=Math.min(t.full.length,t.shown+e*48);let r=Math.floor(t.shown);if(r===n)return;let i=r,a=t.full.lastIndexOf(`<`,i-1);if(a>t.full.lastIndexOf(`>`,i-1)){let e=t.full.indexOf(`>`,a);e>=0&&(i=e+1,t.shown=i)}this.el.dialogText.innerHTML=t.full.slice(0,i),t.blip+=r-n;let o=t.full[i-1];t.blip>=2&&o&&/[a-z0-9!?]/i.test(o)&&(t.blip=0,this.game.audio.play(`talk`,{pitch:t.voice.pitch,wave:t.voice.wave}))}fadeOut(e=!1){return this.el.fade.style.transitionDuration=e?`0.22s`:`0.5s`,this.el.fade.classList.remove(`open`),og(e?230:520)}fadeIn(e=!1){return this.el.fade.style.transitionDuration=e?`0.3s`:`0.6s`,this.el.fade.classList.add(`open`),og(e?300:600)}hideLoading(){this.el.loading.classList.add(`hidden`)}showTitle(e,t=``){this.el.title.classList.remove(`hidden`),this.mode=`title`,ig(`title-progress`).innerHTML=t,this.setItems(e,this.el.titleMenu),this.updateHints()}updateHints(){let e=this.game.input.lastDevice,t=(t,n)=>e===`gamepad`?`<span class="kc pad">${t}</span>`:`<span class="kc">${n}</span>`,n=e===`touch`?``:this.mode===`map`?`<span>${t(`↔`,`← →`)} Choose</span><span>${t(`A`,`Enter`)} Play</span><span>${t(`B`,`Esc`)} Back</span>`:`<span>${t(`A`,`Enter`)} Select</span><span>${t(`B`,`Esc`)} Back</span><span>${t(`↕`,`↑↓`)} Move</span>`;document.querySelectorAll(`.hint-bar`).forEach(e=>{e.innerHTML=n})}hideTitle(){this.el.title.classList.add(`hidden`),this.mode===`title`&&(this.mode=null)}openMenu({title:e,sub:t=``,items:n,onBack:r=null,keepStack:i=!1}){i||(this.menuStack=[]),this.menuStack.push({title:e,sub:t,items:n,onBack:r}),this.renderMenu()}backMenu(){this.menuStack.pop(),this.menuStack.length?this.renderMenu():this.closeMenu()}renderMenu(){let e=this.menuStack[this.menuStack.length-1];this.el.menu.classList.remove(`hidden`),this.el.menuTitle.textContent=e.title,this.el.menuSub.innerHTML=e.sub;let t=this.el.menu.querySelector(`.panel`);t.classList.toggle(`wide`,/collection-grid|controls-table/.test(e.sub)),t.style.animation=`none`,t.offsetWidth,t.style.animation=``,this.menuMemory=this.menuMemory||{},this.lastMenuTitle&&this.mode===`menu`&&(this.menuMemory[this.lastMenuTitle]={i:this.selected,t:performance.now()});let n=this.menuMemory[e.title],r=n&&performance.now()-n.t<400?n.i:null;this.lastMenuTitle=e.title,this.mode=`menu`,this.setItems(e.items,this.el.menuItems),r!==null&&e.items[r]&&!e.items[r].disabled&&(this.selected=r,this.highlight()),this.updateHints()}closeMenu(){this.lastMenuTitle=null,this.el.menu.classList.add(`hidden`),this.menuStack=[],this.mode===`menu`&&(this.mode=null)}setItems(e,t){this.justOpened=!0,this.items=e,this.container=t,this.selected=Math.max(0,e.findIndex(e=>!e.disabled)),t.innerHTML=``,e.forEach((e,n)=>{let r=document.createElement(`div`);r.className=`menu-item`+(e.disabled?` disabled`:``),e.accent&&r.style.setProperty(`--accent`,e.accent);let i=e.label,a=null,o=/^(.*?):\s*(ON|OFF|PRETTY|FAST)$/.exec(i);o&&(i=o[1],a=o[2]),i=i.replace(/^(\p{Extended_Pictographic}\uFE0F?\s*)+/u,``);let s=i.replace(/<[^>]+>/g,``),c=e.icon||rg(s);r.innerHTML=(e.swatch?`<span class="mi-icon swatch" style="--sw:${e.swatch}"></span>`:e.disabled&&(c||e.num)?`<span class="mi-icon">${ng(`lock`)}</span>`:c?`<span class="mi-icon">${ng(c)}</span>`:e.num?`<span class="mi-icon num">${e.num}</span>`:``)+`<span class="mi-text"><span class="mi-label">${i}</span>${e.sub?`<span class="sub">${e.sub}</span>`:``}</span>`+(a?`<span class="mi-val ${a===`ON`||a===`PRETTY`?`on`:`off`}">${a}</span>`:``)+(e.badge?`<span class="mi-badge">${e.badge}</span>`:``)+`<span class="mi-chev">`+ng(`play`)+`</span>`,r.addEventListener(`mouseenter`,()=>{!e.disabled&&this.selected!==n&&(this.selected=n,this.highlight(),this.game.audio.play(`menuMove`))}),r.addEventListener(`click`,()=>{this.game.audio.init(),e.disabled||(this.selected=n,this.choose())}),r.style.setProperty(`--i`,n),t.appendChild(r)}),this.highlight()}highlight(){[...this.container.children].forEach((e,t)=>e.classList.toggle(`selected`,t===this.selected));let e=this.container.children[this.selected];e&&e.scrollIntoView&&e.scrollIntoView({block:`nearest`})}move(e){if(!this.items.length)return;let t=this.selected;for(let n=0;n<this.items.length&&(t=(t+e+this.items.length)%this.items.length,this.items[t].disabled);n++);t!==this.selected&&(this.selected=t,this.highlight(),this.game.audio.play(`menuMove`))}choose(){let e=this.items[this.selected];e&&!e.disabled&&(this.game.audio.play(`menuSelect`),e.action&&e.action())}story(e,t){this.justOpened=!0,this.storyCards=e,this.storyIndex=0,this.storyDone=t,this.el.story.classList.remove(`hidden`),this.mode=`story`,this.showCard()}showCard(){let e=this.storyCards[this.storyIndex];this.el.storyArt.textContent=e.art,this.el.storyText.innerHTML=e.text;let t=this.el.story.querySelector(`.story-card`);t.classList.remove(`shake`),t.offsetWidth,e.glitch&&(t.classList.add(`shake`),this.game.audio.play(`glitch`),this.game.post.glitch(.6,1))}nextCard(){if(this.storyIndex++,this.storyIndex>=this.storyCards.length){this.el.story.classList.add(`hidden`),this.mode=null;let e=this.storyDone;this.storyDone=null,e&&e()}else this.game.audio.play(`menuMove`),this.showCard()}results(e,t,n){this.el.resultsTitle.textContent=e,this.el.resultsBody.innerHTML=t,this.el.results.classList.remove(`hidden`),this.mode=`results`,this.resultsDone=n,this.resultsDelay=.8}credits(e){let t=Object.values(Qh).map(e=>e.name).join(`<br>`);this.el.creditsRoll.innerHTML=`
      <h1>JOJO vs. THE GLITCH</h1>
      <h2>Starring</h2>
      <div class="star">JOJO</div>
      <div style="font-size:60px">⚽ 9 ⚽</div>
      <h2>and featuring</h2>
      <div>${t}</div>
      <h2>Villain</h2>
      <div>THE GLITCH<br><small>(it's sorry now)</small></div>
      <h2>Game Design</h2>
      <div>Jojo &amp; Family</div>
      <h2>Worlds</h2>
      <div>${$h.map(e=>e.name).join(`<br>`)}</div>
      <h2>Made With</h2>
      <div>Three.js · Vite · Web Audio<br>and a LOT of chicken nuggets</div>
      <h2>Special Thanks</h2>
      <div>Everyone who played!<br>You helped fix the game.</div>
      <div style="height:30vh"></div>
      <div class="star" style="font-size:54px">THANKS FOR PLAYING!</div>
      <div style="height:40vh"></div>`,this.el.credits.classList.remove(`hidden`),this.mode=`credits`,this.creditsY=window.innerHeight,this.creditsDone=e}endCredits(){this.el.credits.classList.add(`hidden`),this.mode=null;let e=this.creditsDone;this.creditsDone=null,e&&e()}update(e,t){if(this.updateTyping(e),document.body.classList.toggle(`menu-open`,[`menu`,`title`,`results`,`story`,`credits`,`map`].includes(this.mode)),this.game.isTouch&&!this.rotateDismissed){let t=window.innerWidth<window.innerHeight;this.rotateHint.classList.toggle(`hidden`,!t),t&&(this.rotateTime=(this.rotateTime||0)+e,this.rotateTime>3.5&&(this.rotateDismissed=!0,this.rotateHint.classList.add(`hidden`)))}let n=this.tapped;if(this.tapped=!1,this.hudTimer>0&&(this.hudTimer-=e,this.hudTimer<=0&&this.mode!==`menu`&&this.el.hud.classList.add(`idle`)),this.mode===`menu`&&this.el.hud.classList.remove(`idle`),this.bannerTimer>0&&(this.bannerTimer-=e,this.bannerTimer<=0&&this.el.banner.classList.add(`hidden`)),this.justOpened)this.justOpened=!1;else if(this.mode===`title`||this.mode===`menu`){if(t.pressed(`up`)&&this.move(-1),t.pressed(`down`)&&this.move(1),t.pressed(`confirm`))this.choose();else if(this.mode===`menu`&&t.pressed(`back`)){let e=this.menuStack[this.menuStack.length-1];this.game.audio.play(`menuBack`),e&&e.onBack?e.onBack():this.backMenu()}}else if(this.mode===`story`)(t.pressed(`confirm`)||t.pressed(`jump`)||n)&&this.nextCard();else if(this.mode===`results`){if(this.resultsDelay-=e,this.resultsDelay<=0&&(t.pressed(`confirm`)||t.pressed(`jump`)||n)){this.el.results.classList.add(`hidden`),this.mode=null,this.game.audio.play(`menuSelect`);let e=this.resultsDone;this.resultsDone=null,e&&e()}}else if(this.mode===`credits`){let r=t.down(`confirm`)||t.down(`jump`)?260:60;this.creditsY-=r*e,this.el.creditsRoll.style.top=`${this.creditsY}px`,(t.pressed(`back`)||n||this.creditsY<-this.el.creditsRoll.offsetHeight)&&this.endCredits()}}};function og(e){return new Promise(t=>setTimeout(t,e))}var sg=`jojo-vs-the-glitch-save-v1`;function cg(){return{figurines:[],completed:[],bestNuggets:{},bestTimes:{},medals:{},totalNuggets:0,seenIntro:!1,outfit:`classic`,seenIntros:[],beatGame:!1,settings:{music:!0,sfx:!0,shake:!0}}}var lg=class{constructor(){this.data=cg();try{let e=localStorage.getItem(sg);e&&(this.data={...cg(),...JSON.parse(e)}),this.data.figurines=this.data.figurines.filter(e=>Qh[e])}catch{}}write(){try{localStorage.setItem(sg,JSON.stringify(this.data))}catch{}}reset(){this.data=cg(),this.write()}hasProgress(){return this.data.seenIntro}hasFigurine(e){return this.data.figurines.includes(e)}addFigurine(e){this.hasFigurine(e)||(this.data.figurines.push(e),this.write())}isCompleted(e){return this.data.completed.includes(e)}complete(e,t){this.isCompleted(e)||this.data.completed.push(e),this.data.bestNuggets[e]=Math.max(this.data.bestNuggets[e]||0,t),this.data.totalNuggets=Object.values(this.data.bestNuggets).reduce((e,t)=>e+t,0),this.write()}isUnlocked(e){if(X.cheats.unlockAllWorlds)return!0;let t=$h.findIndex(t=>t.id===e);return t<=0||this.isCompleted($h[t-1].id)}figurinesIn(e){let t=$h.find(t=>t.id===e);return t?t.figurines.filter(e=>this.hasFigurine(e)).length:0}},ug=new Map;function dg(e){return ug.has(e)||ug.set(e,gp({color:new G(e)},`fabric`)),ug.get(e)}var fg=new Ho(1,20,14),pg=new fa(1,1,14),mg=new ua(1,1,6,12);function hg(e,t,n,r,i=null){let a=new q(fg,t);return a.position.set(...n),a.scale.set(...r),i&&a.rotation.set(...i),e.add(a),a}function gg(e,t,n,r,i,a=[0,0,0]){let o=new q(pg,t);return o.position.set(...n),o.scale.set(r,i,r),o.rotation.set(...a),e.add(o),o}function _g(e,t,n,r,i,a=[0,0,0]){let o=new q(mg,t);return o.position.set(...n),o.scale.set(r,i,r),o.rotation.set(...a),e.add(o),o}function vg(e,t=1){let n=new W,r=new W;r.scale.setScalar(t),n.add(r);let i=dg(e.color),a=dg(e.belly||`#fff3e6`),o=dg(e.accent||`#3a2a20`),s=Z(`#15101a`),c=Z(`#ffffff`),l=dg(e.nose||`#3a2224`),u=e.animal,d=hg(r,i,[0,.3,0],[.3,.29,.26]);hg(r,a,[0,.28,.17],[.19,.19,.11]);let f=hg(r,i,[0,.7,.02],[.27,.25,.25]);if(u!==`penguin`&&u!==`shark`&&u!==`duck`)for(let e of[-1,1])hg(r,i,[e*.27,.36,.06],[.09,.11,.09]);for(let e of[-1,1])hg(r,u===`panda`?o:i,[e*.13,.06,.08],[.1,.07,.12]);[`bear`,`puppy`,`monkey`,`lion`,`kitty`,`bunny`,`panda`].includes(u)&&hg(r,a,[0,.64,.22],[.12,.08,.06]);let p=u===`frog`?.92:.73,m=u===`owl`?.1:.09;for(let e of[-1,1]){(u===`owl`||u===`frog`)&&hg(r,c,[e*m,p,u===`frog`?.08:.21],[.075,.075,.05]),u===`panda`&&hg(r,o,[e*.09,.72,.2],[.07,.06,.04],[0,0,e*.4]);let t=hg(r,s,[e*m,p,u===`frog`?.13:.24],[.034,.038,.02]);hg(r,c,[e*m+.012,p+.014,t.position.z+.015],[.01,.01,.006])}[`duck`,`owl`,`penguin`,`shark`,`frog`,`elephant`].includes(u)||hg(r,l,[0,.665,.275],[.034,.026,.02]);let h=new q(new Uo(.045,.008,6,14,Math.PI),l);h.rotation.z=Math.PI,h.position.set(0,u===`frog`?.66:.63,u===`frog`?.25:.27),u===`frog`&&h.scale.set(2.2,1,1),[`duck`,`owl`,`penguin`].includes(u)||r.add(h);let g=dg(e.inner||`#ffb3c6`);switch(u){case`bear`:for(let e of[-1,1])hg(r,i,[e*.18,.9,0],[.08,.08,.05]),hg(r,g,[e*.18,.9,.03],[.045,.045,.03]);break;case`bunny`:for(let e of[-1,1])_g(r,i,[e*.09,1.05,-.02],.055,.22,[0,0,-e*.15]),_g(r,g,[e*.09,1.05,.02],.03,.18,[0,0,-e*.15]);hg(r,a,[0,.25,-.26],[.08,.08,.08]);break;case`elephant`:for(let e of[-1,1])hg(r,i,[e*.28,.72,-.03],[.04,.17,.15]);_g(r,i,[0,.55,.3],.05,.12,[.6,0,0]);break;case`dino`:f.scale.set(.25,.23,.3);for(let e=0;e<5;e++)gg(r,o,[0,.95-e*.16,-.08-e*.06],.045,.12,[-.6-e*.3,0,0]);gg(r,i,[0,.18,-.36],.1,.3,[-1.9,0,0]);break;case`penguin`:d.material=o,f.material=o,hg(r,a,[0,.62,.13],[.18,.16,.14]),gg(r,dg(`#ff9d1f`),[0,.66,.29],.04,.1,[Math.PI/2,0,0]);for(let e of[-1,1])hg(r,o,[e*.3,.34,0],[.04,.16,.08],[0,0,e*.3]);break;case`lion`:{let e=new q(new Uo(.25,.09,10,24),o);e.position.set(0,.7,-.03),r.add(e);for(let e of[-1,1])hg(r,i,[e*.17,.9,.02],[.06,.06,.04]);_g(r,i,[0,.2,-.32],.025,.2,[1.2,0,0]);break}case`monkey`:for(let e of[-1,1])hg(r,i,[e*.28,.72,0],[.08,.09,.04]),hg(r,a,[e*.29,.72,.02],[.05,.06,.03]);hg(r,a,[0,.74,.17],[.17,.15,.08]),_g(r,i,[.05,.25,-.32],.025,.25,[1,0,.4]);break;case`owl`:for(let e of[-1,1])gg(r,i,[e*.15,.95,0],.05,.12,[0,0,-e*.4]);gg(r,dg(`#ffb02e`),[0,.65,.26],.03,.07,[Math.PI,0,0]);for(let e of[-1,1])hg(r,o,[e*.29,.34,-.02],[.05,.16,.12]);break;case`puppy`:for(let e of[-1,1])hg(r,o,[e*.25,.68,0],[.06,.15,.08],[0,0,e*.25]);hg(r,o,[.1,.78,.2],[.07,.06,.04]);break;case`kitty`:for(let e of[-1,1])gg(r,i,[e*.15,.95,0],.07,.14,[0,0,-e*.25]);for(let e of[-1,1])for(let t of[-1,1]){let n=_g(r,s,[e*.12,.645+t*.012,.25],.004,.06,[0,0,Math.PI/2+t*.12]);n.position.x=e*.13}_g(r,i,[.1,.3,-.32],.03,.2,[.9,0,.5]);break;case`duck`:hg(r,dg(`#ff9d1f`),[0,.64,.27],[.1,.035,.08]),gg(r,i,[0,.96,0],.04,.1,[.3,0,0]);for(let e of[-1,1])hg(r,i,[e*.29,.34,-.02],[.05,.13,.12],[0,0,e*.3]);break;case`frog`:f.scale.set(.28,.22,.25);for(let e of[-1,1])hg(r,i,[e*.1,.88,.04],[.08,.08,.08]);break;case`unicorn`:gg(r,dg(`#ffd23f`),[0,1,.12],.04,.22,[.35,0,0]);for(let e of[-1,1])gg(r,i,[e*.14,.93,0],.045,.1,[0,0,-e*.3]);[`#ff7ac8`,`#b48cff`,`#7ad7ff`].forEach((e,t)=>hg(r,dg(e),[0,.88-t*.12,-.2-t*.03],[.08,.08,.07]));break;case`panda`:for(let e of[-1,1])hg(r,o,[e*.18,.9,0],[.075,.075,.05]),hg(r,o,[e*.27,.36,.06],[.095,.115,.095]);break;case`shark`:f.scale.set(.27,.24,.3),hg(r,a,[0,.6,.18],[.17,.12,.1]),gg(r,i,[0,1,-.06],.1,.22,[-.25,0,0]),gg(r,i,[0,.25,-.36],.12,.28,[-1.8,0,0]);for(let e of[-1,1])hg(r,i,[e*.3,.38,0],[.04,.12,.1],[0,0,e*.6]);for(let e=-2;e<=2;e++)gg(r,c,[e*.022,.615,.27],.012,.025,[Math.PI,0,0])}return n.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),bp(n,.012*t),n}function yg(e=.4,t=.18,n=1,r=3){let i=new Lo(e,r);i.deleteAttribute(`normal`),i.deleteAttribute(`uv`),i=Ep(i);let a=i.attributes.position,o=new V,s=(e,t,r)=>Math.sin(e*9.1+n)*Math.cos(t*7.3+n*2)*Math.sin(r*8.7+n*3);for(let n=0;n<a.count;n++){o.fromBufferAttribute(a,n);let r=o.clone().normalize(),i=1+s(r.x,r.y,r.z)*t+s(r.x*3.1,r.y*3.3,r.z*2.9)*t*.18;o.copy(r).multiplyScalar(e*i),o.y*=.72,a.setXYZ(n,o.x,o.y,o.z)}return i.computeVertexNormals(),i}var bg=null,xg=null;function Sg(){return bg||(bg=yg(.34,.16,2,2),xg=Z(`#e8a514`,{emissive:`#ff9a00`,emissiveIntensity:.25,roughness:.55,envMapIntensity:.35})),{geo:bg,mat:xg}}var Cg=.85;function wg(e,t){let n=e.player.pos,r=n.x-t.x,i=n.y+Cg-t.y,a=n.z-t.z;return Math.sqrt(r*r+i*i+a*a)}var Tg=class{constructor(e,t,n=!1){this.world=e,this.pos=t;let{geo:r,mat:i}=Sg();this.mesh=new q(r,i),this.mesh.position.copy(t),this.mesh.castShadow=!0,this.mesh.rotation.y=Math.random()*6,e.group.add(this.mesh),this.phase=Math.random()*6,this.collected=!1,this.flyT=0,this.hidden=n,this.mesh.visible=!n,this.popVel=null}reveal(e){this.hidden=!1,this.mesh.visible=!0,this.popVel=e.clone(),this.popT=0}update(e,t){if(this.hidden)return;if(this.popVel&&(this.popT+=e,this.popVel.y-=25*e,this.pos.addScaledVector(this.popVel,e),this.popT>.45&&(this.popVel=null),this.mesh.position.x=this.pos.x,this.mesh.position.z=this.pos.z),this.collected){this.flyT+=e,this.mesh.position.y+=e*6,this.mesh.rotation.y+=e*25,this.mesh.scale.setScalar(Math.max(0,1-this.flyT*3.5)),this.flyT>.3&&(this.world.group.remove(this.mesh),this.removed=!0);return}this.mesh.rotation.y+=e*2.5;let n=wg(this.world,this.mesh.position);if(n<2.8&&this.world.player.state!==`dead`){this.pull=(this.pull||0)+e*30;let t=this.world.player.pos.clone().add(new V(0,.85,0));this.mesh.position.lerp(t,Math.min(1,this.pull*e*.6))}else this.pull=0,this.mesh.position.set(this.pos.x,this.pos.y+Math.sin(t*3+this.phase)*.12,this.pos.z);n<1&&this.world.player.state!==`dead`&&this.collect()}collect(){this.collected=!0;let e=this.world.game;this.world.nuggets++,e.onNuggetCollected(this.world),this.world.isHub||e.ui.flyNugget(this.mesh.position),e.audio.coin(),e.particles.sparkle(this.mesh.position,`#ffcf3a`,10,4)}},Eg=class{constructor(e,t,n){if(this.world=e,this.id=t,this.pos=n,this.def=Qh[t],this.alreadyFound=e.game.save.hasFigurine(t),this.group=new W,this.group.position.copy(n),e.group.add(this.group),this.figure=vg(this.def,1.4),this.figure.position.y=-.1,this.alreadyFound){let e=new qr({color:`#8ff3ff`,transparent:!0,opacity:.35,depthWrite:!1});this.figure.traverse(t=>{t.isMesh&&(t.material=e,t.castShadow=!1)})}this.group.add(this.figure),this.cage=new q(new la(1.6,1.9,1.6),new qr({color:new G(`#ff3dd8`).multiplyScalar(1.6),wireframe:!0})),this.cage.position.y=.85,this.group.add(this.cage);let r=new q(new Uo(1,.06,6,32),_p(`#29f0ff`,2));r.rotation.x=Math.PI/2,r.position.y=-.05,this.group.add(r),this.ring=r;let i=new q(new J(.5,.9,14,16,1,!0),new qr({color:`#7ff6ff`,transparent:!0,opacity:.12,depthWrite:!1,side:2}));i.position.y=7,i.raycast=()=>{},this.group.add(i),this.collected=!1}update(e,t){if(this.collected)return;this.figure.rotation.y+=e*1.2,this.figure.position.y=-.1+Math.sin(t*2)*.1,this.cage.rotation.y=Math.sin(t*.7)*.3;let n=Math.sin(t*37)>.7;this.cage.material.color.set(n?`#29f0ff`:`#ff3dd8`).multiplyScalar(1.6),this.cage.position.x=n?(Math.random()-.5)*.15:0,this.ring.scale.setScalar(1+Math.sin(t*4)*.08),wg(this.world,this.group.position.clone().add(new V(0,.6,0)))<1.6&&this.world.player.state!==`dead`&&(this.collected=!0,this.world.game.particles.glitch(this.group.position.clone().add(new V(0,1,0)),30),this.world.group.remove(this.group),this.removed=!0,this.world.game.onFigurineRescued(this.id,this.alreadyFound,this.group.position.clone()))}};function Dg(e){return xp(256,160,(t,n,r)=>{if(e)t.fillStyle=`#1f7cff`,t.fillRect(0,0,n,r),t.fillStyle=`#ffffff`,t.fillRect(0,r-22,n,10),t.font=`900 110px "Lilita One", "Arial Black", sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.lineWidth=12,t.strokeStyle=`#0b1a44`,t.strokeText(`9`,n/2,r/2-4),t.fillStyle=`#ffd23f`,t.fillText(`9`,n/2,r/2-4);else for(let e=0;e<r;e+=16)for(let r=0;r<n;r+=16)t.fillStyle=[`#ff2e9a`,`#3a1a5a`,`#29f0ff`,`#6a2a9a`][(r*7+e*13)%4==0?0:(r+e)/16%4|0],t.fillRect(r,e,16,16)})}var Og=null,kg=class{constructor(e,t,n){this.world=e,this.pos=t,this.yaw=n,Og||={off:Dg(!1),on:Dg(!0)},this.group=new W,this.group.position.copy(t);let r=new q(new J(.6,.75,.3,16),Z(`#ffffff`));r.position.y=.15;let i=new q(new J(.07,.07,3.6,8),Z(`#e8e8f0`));i.position.y=1.9;let a=new q(new Ho(.16,12,8),Z(`#ffd23f`));a.position.y=3.75,this.flagMat=gp({map:Og.off,side:2},`matte`),this.flagGeo=new Bo(1.6,1,10,4),this.flagGeo.translate(.8,0,0),this.flagBase=this.flagGeo.attributes.position.array.slice(),this.flag=new q(this.flagGeo,this.flagMat),this.flag.position.set(.05,1.7,0),this.group.add(r,i,a,this.flag),this.group.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),bp(r,.03),bp(i,.02),e.group.add(this.group),this.active=!1,this.raise=0}update(e,t){let n=this.flagGeo.attributes.position.array;for(let e=0;e<n.length;e+=3){let r=this.flagBase[e];n[e+2]=Math.sin(r*3-t*(this.active?7:3))*.12*r,n[e+1]=this.flagBase[e+1]+(this.active?0:Math.sin(t*20+r*9)*.03)}if(this.flagGeo.attributes.position.needsUpdate=!0,this.active&&this.raise<1&&(this.raise=Math.min(1,this.raise+e*2.5),this.flag.position.y=1.7+this.raise*1.4),!this.active){let e=this.world.player.pos;Math.hypot(e.x-this.pos.x,e.z-this.pos.z)<1.8&&Math.abs(e.y-this.pos.y)<3&&this.activate()}}activate(){this.active=!0,this.flagMat.map=Og.on,this.flagMat.needsUpdate=!0;let e=this.world;e.checkpointPos=this.pos.clone().add(new V(0,.05,0)),e.checkpointYaw=this.yaw;let t=e.game;t.audio.play(`checkpoint`),t.particles.sparkle(this.pos.clone().add(new V(0,2.5,0)),`#29f0ff`,22,6),t.ui.toast(`Checkpoint!`),e.player.heal(e.player.maxHearts)}},Ag=null;function jg(){if(Ag)return Ag;let e=new Ya;return e.moveTo(0,-.5),e.bezierCurveTo(-.15,-.35,-.6,-.1,-.55,.2),e.bezierCurveTo(-.5,.5,-.1,.55,0,.25),e.bezierCurveTo(.1,.55,.5,.5,.55,.2),e.bezierCurveTo(.6,-.1,.15,-.35,0,-.5),Ag=new Po(e,{depth:.22,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:3,curveSegments:16}),Ag.center(),Ag}var Mg=class{constructor(e,t){this.world=e,this.pos=t,this.mesh=new q(jg(),Z(`#ff2e63`,{emissive:`#ff2e63`,emissiveIntensity:.4})),this.mesh.position.copy(t),this.mesh.castShadow=!0,bp(this.mesh,.03),e.group.add(this.mesh)}update(e,t){this.mesh.rotation.y+=e*2,this.mesh.position.y=this.pos.y+Math.sin(t*2.5)*.15;let n=1+Math.sin(t*8)*.06;if(this.mesh.scale.setScalar(n),wg(this.world,this.mesh.position)<1.3){let e=this.world.game;this.world.player.heal(1),e.audio.play(`heart`),e.particles.sparkle(this.mesh.position,`#ff5f8f`,14,4),this.world.group.remove(this.mesh),this.removed=!0}}},Ng=class{constructor(e,t,n){this.world=e,this.pos=t,this.group=new W,this.group.position.copy(t);let r=new q(new J(1.6,1.9,.6,24),Z(`#ffffff`));r.position.y=.3,r.castShadow=!0,this.group.add(r);let i=new q(new Uo(1.7,.08,8,40),_p(`#ffd23f`,2.5));i.rotation.x=Math.PI/2,i.position.y=.62,this.group.add(i),this.model=n,n.position.y=2.2,this.group.add(n);let a=new q(new J(1.2,1.6,40,20,1,!0),new qr({color:`#ffe680`,transparent:!0,opacity:.15,depthWrite:!1,side:2}));a.position.y=20,a.raycast=()=>{},this.group.add(a),e.group.add(this.group),this.done=!1}update(e,t){if(this.model.rotation.y+=e*1.2,this.model.position.y=2.2+Math.sin(t*2)*.2,Math.random()<.3){let e=Math.random()*Math.PI*2;this.world.game.particles.speck(this.pos.clone().add(new V(Math.cos(e)*1.6,.8,Math.sin(e)*1.6)),new V(0,2+Math.random()*2,0),`#ffd23f`,1.2,.12)}let n=this.world.game.player;!this.done&&n.state!==`dead`&&wg(this.world,this.group.position.clone().add(new V(0,1.4,0)))<2.4&&(this.done=!0,this.world.game.completeWorld(this))}},Pg=.85,Fg=null;function Ig(){return Fg||(Fg={bodyGeo:new Ho(.62,20,14),eyeGeo:new la(.2,.24,.08),pupilGeo:new la(.1,.12,.05),pixelGeo:new la(.16,.16,.16),white:Z(`#ffffff`),black:Z(`#16091f`),wingGeo:new la(.7,.06,.4)},Fg)}var Lg=class{constructor(e,t,n){this.world=e,this.game=e.game,this.home=t.clone(),this.pos=t.clone(),this.opts=n,this.radius=.62,this.dead=!1,this.deadT=0,this.group=new W,this.group.position.copy(t),e.group.add(this.group),this.glitchT=Math.random()*3}checkPlayer(e){let t=this.world.player;if(t.state===`dead`)return;let n=t.pos.x-this.pos.x,r=t.pos.z-this.pos.z,i=Math.hypot(n,r),a=t.pos.y+Pg;if(i>this.radius+.5||Math.abs(a-e)>this.radius+.9)return;let o=t.vel.y<.5&&t.pos.y>e-.1;t.state===`pound`||t.state===`poundHang`?this.defeat(!0):o&&this.opts.spiky?(t.hurt(this.pos),t.vel.y=10,this.world.spikyWarned||(this.world.spikyWarned=!0,this.game.ui.toast(`Ouch, spikes! <b>SLAM</b> it (<span class="key">${this.game.input.label(`pound`)}</span> in the air) or use your power!`,4))):o?(this.defeat(!1),t.bounce(X.player.stompBounce,!0),this.game.audio.play(`stomp`)):this.opts.harmless!==!0&&t.hurt(this.pos)}defeat(e=!1){if(this.dead)return;this.dead=!0,this.deadT=0;let t=this.game;t.audio.play(`enemyPop`),t.particles.glitch(this.pos.clone().add(new V(0,.6,0)),e?26:18),t.feedback(`medium`),this.opts.onDefeat&&this.opts.onDefeat(this),this.world.onEnemyDefeated&&this.world.onEnemyDefeated(this),t.fun&&t.fun.enemyDefeated(this.pos)}updateDead(e){this.deadT+=e,this.mat&&this.mat.emissive&&(this.mat.emissive.set(`#ffffff`),this.mat.emissiveIntensity=2.5*Math.max(0,1-this.deadT/.12));let t=Math.max(0,1-this.deadT*4);this.group.scale.set(1+this.deadT*3,t*.4,1+this.deadT*3),this.deadT>.25&&(this.world.group.remove(this.group),this.removed=!0)}glitchFlicker(e,t,n){return this.glitchT-=e,this.glitchT<0&&(this.glitchT=1.2+Math.random()*2.5,this.flickerFor=.15),this.flickerFor>0?(this.flickerFor-=e,t.color.set(Math.random()>.5?`#29f0ff`:`#ffffff`),this.group.position.x+=(Math.random()-.5)*.3,!0):(t.color.set(n),!1)}},Rg=class extends Lg{constructor(e,t,n={}){super(e,t,n);let r=Ig();this.color=n.color||`#b44bff`,this.mat=gp({color:this.color,emissive:new G(`#ff2e9a`),emissiveIntensity:.15}),this.body=new W,this.group.add(this.body);let i=new q(r.bodyGeo,this.mat);i.position.y=.55,i.scale.set(1,.85,1),this.body.add(i);for(let e of[-1,1]){let t=new q(r.eyeGeo,r.white);t.position.set(e*.2,.68,.52),t.userData.noOutline=!0;let n=new q(r.pupilGeo,r.black);n.position.set(e*-.02,-.03,.03),n.userData.noOutline=!0,t.add(n),this.body.add(t)}this.bits=[];for(let e=0;e<3;e++){let t=new q(r.pixelGeo,e%2?Z(`#29f0ff`):Z(`#ff2e9a`));t.position.set((e-1)*.3,1.2,0),this.body.add(t),this.bits.push(t)}if(n.spiky){this.color=n.color||`#ff3d6e`,this.mat.color.set(this.color);let e=Z(`#fff0f4`,{emissive:`#ff2e63`,emissiveIntensity:.6}),t=new fa(.11,.42,8);for(let n=0;n<7;n++){let r=n/7*Math.PI*2,i=new q(t,e),a=n===0?0:.32;i.position.set(Math.cos(r)*a,n===0?1.1:.98,Math.sin(r)*a),i.rotation.set(Math.sin(r)*a*1.4,0,-Math.cos(r)*a*1.4),this.body.add(i)}this.bits.forEach(e=>{e.visible=!1})}this.group.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),bp(i,.035),this.state=`wander`,this.target=this.home.clone(),this.wanderTimer=0,this.speed=n.speed||X.enemies.blobSpeed,this.chaseSpeed=n.chaseSpeed||X.enemies.blobChaseSpeed,this.range=n.range??3,this.chases=n.chase!==!1,this.hop=Math.random()*6,this.facing=0,this.patrol=n.patrol?[new V(...n.patrol[0]),new V(...n.patrol[1])]:null,this.patrolIndex=1}update(e,t){if(this.dead)return this.updateDead(e);let n=this.world.player,r=new V(n.pos.x-this.pos.x,0,n.pos.z-this.pos.z).length(),i=Math.abs(n.pos.y-this.pos.y)<2.5;this.chases&&r<X.enemies.chaseRange&&i&&n.state!==`dead`?this.state=`chase`:this.state===`chase`&&(this.state=`wander`);let a=this.speed;if(this.state===`chase`)this.target.set(n.pos.x,this.home.y,n.pos.z),a=this.chaseSpeed;else if(this.patrol)this.target.copy(this.patrol[this.patrolIndex]),Math.hypot(this.target.x-this.pos.x,this.target.z-this.pos.z)<.3&&(this.patrolIndex=1-this.patrolIndex);else if(this.wanderTimer-=e,this.wanderTimer<=0){this.wanderTimer=1.5+Math.random()*2;let e=Math.random()*Math.PI*2,t=Math.random()*this.range;this.target.set(this.home.x+Math.cos(e)*t,this.home.y,this.home.z+Math.sin(e)*t)}let o=this.patrol?999:this.range+1,s=new V(this.target.x-this.home.x,0,this.target.z-this.home.z);s.length()>o&&(s.setLength(o),this.target.set(this.home.x+s.x,this.home.y,this.home.z+s.z));let c=new V(this.target.x-this.pos.x,0,this.target.z-this.pos.z),l=c.length();if(l>.1){c.normalize();let t=Math.min(l,a*e);this.pos.x+=c.x*t,this.pos.z+=c.z*t;let n=Math.atan2(c.x,c.z)-this.facing;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;this.facing+=n*Math.min(1,e*8)}this.opts.moveY&&(this.pos.y=this.home.y+this.opts.moveY(t)),this.hop+=e*(this.state===`chase`?12:7);let u=Math.abs(Math.sin(this.hop));this.group.position.set(this.pos.x,this.pos.y+u*.25,this.pos.z),this.group.rotation.y=this.facing,this.body.scale.set(1+(1-u)*.15,.85+u*.25,1+(1-u)*.15),this.bits.forEach((e,n)=>{e.position.y=1.15+Math.sin(t*4+n*2)*.12,e.rotation.set(t*(1+n),t*1.3,0)}),this.glitchFlicker(e,this.mat,this.state===`chase`?`#ff3d7a`:this.color),this.opts.spiky&&!this.world.spikyHinted&&r<9&&i&&(this.world.spikyHinted=!0,this.game.ui.toast(`⚠️ <b>Spiky Glitch!</b> Don't stomp it — <b>SLAM</b> it (<span class="key">${this.game.input.label(`pound`)}</span> in the air) or use your power!`,4.5)),this.checkPlayer(this.pos.y+.55)}},zg=class extends Lg{constructor(e,t,n={}){super(e,t,n);let r=Ig();this.radius=.55,this.color=n.color||`#ff3d9a`,this.mat=gp({color:this.color});let i=new q(new zo(.55,1),this.mat);this.group.add(i);for(let e of[-1,1]){let t=new q(r.eyeGeo,r.white);t.position.set(e*.17,.08,.42),t.userData.noOutline=!0;let n=new q(r.pupilGeo,r.black);n.position.set(0,-.03,.03),t.add(n),i.add(t)}this.wings=[];for(let e of[-1,1]){let t=new W;t.position.x=e*.4;let n=new q(r.wingGeo,Z(`#29f0ff`));n.position.x=e*.35,t.add(n),this.group.add(t),this.wings.push({pivot:t,side:e})}this.group.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),bp(i,.035),this.pathRadius=n.pathRadius??3,this.pathSpeed=n.pathSpeed??.8,this.line=n.line?[new V(...n.line[0]),new V(...n.line[1])]:null,this.t=Math.random()*10}update(e,t){if(this.dead)return this.updateDead(e);this.t+=e*this.pathSpeed;let n=this.pos.clone();if(this.line){let e=.5-.5*Math.cos(this.t);this.pos.lerpVectors(this.line[0],this.line[1],e)}else this.pos.set(this.home.x+Math.cos(this.t)*this.pathRadius,this.home.y,this.home.z+Math.sin(this.t)*this.pathRadius);this.pos.y+=Math.sin(t*3)*.3;let r=this.pos.x-n.x,i=this.pos.z-n.z;Math.abs(r)+Math.abs(i)>1e-4&&(this.group.rotation.y=Math.atan2(r,i)),this.group.position.copy(this.pos);for(let e of this.wings)e.pivot.rotation.z=e.side*Math.sin(t*18)*.7;this.glitchFlicker(e,this.mat,this.color),this.checkPlayer(this.pos.y)}};function Bg(e=5){let t=[],n=[],r=[];for(let i=0;i<e;i++){let a=i/e*Math.PI*2+Math.random()*.6,o=.12+Math.random()*.22,s=.75+Math.random()*.5,c=.07+Math.random()*.04,l=.05+Math.random()*.14,u=Math.cos(a)*l,d=Math.sin(a)*l,f=Math.cos(a),p=Math.sin(a),m=-p,h=f,g=t.length/3;for(let e=0;e<=3;e++){let r=e/3,i=r*s,a=o*r*r,l=u+f*a,g=d+p*a,_=c*(1-r*.92);e<3?(t.push(l-m*_,i,g-h*_,l+m*_,i,g+h*_),n.push(r,0,0,r,0,0)):(t.push(l,i,g),n.push(1,0,0))}for(let e=0;e<2;e++){let t=g+e*2;r.push(t,t+1,t+2,t+1,t+3,t+2)}let _=g+4;r.push(_,_+1,_+2)}let i=new jr;i.setAttribute(`position`,new K(t,3)),i.setAttribute(`height`,new K(n.filter((e,t)=>t%3==0),1));let a=new Float32Array(t.length);for(let e=0;e<a.length;e+=3)a[e+1]=1;return i.setAttribute(`normal`,new _r(a,3)),i.setIndex(r),i}var Vg={time:{value:0},fadeFar:{value:40},playerPos:{value:new V(0,-999,0)}},Hg=new Set;function Ug(e){for(let t of Hg){let n=t;for(;n&&n!==e;)n=n.parent;n===e&&Hg.delete(t)}}function Wg(e,t,n){Vg.time.value=e,n&&Vg.playerPos.value.copy(n);let r=Vg.fadeFar.value+8;for(let e of Hg)e.parent?e.visible=e.userData.center.distanceTo(t)<r:Hg.delete(e)}function Gg(e,t){let n=new as({color:`#ffffff`,side:2});return n.onBeforeCompile=n=>{n.uniforms.time=Vg.time,n.uniforms.fadeFar=Vg.fadeFar,n.uniforms.playerPos=Vg.playerPos,n.uniforms.baseCol={value:new G(e)},n.uniforms.tipCol={value:new G(t)},n.vertexShader=n.vertexShader.replace(`void main() {`,`attribute float height;
        uniform float time; uniform float fadeFar; uniform vec3 playerPos;
        varying float vH;
        void main() {
          vH = height;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        // where is this clump in the world? (instanceMatrix holds its spot)
        vec3 wp = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        // shrink grass far from the camera so we don't draw tiny far-away blades
        float camDist = distance(wp, cameraPosition);
        float fade = 1.0 - smoothstep(fadeFar * 0.7, fadeFar, camDist);
        transformed *= fade;
        // WIND: a big slow wave + a small fast flutter, stronger at the tip
        float wave = sin(time * 1.6 + wp.x * 0.35 + wp.z * 0.22) * 0.5 + 0.5;
        float flutter = sin(time * 6.0 + wp.x * 3.1 + wp.z * 2.3) * 0.25;
        float push = (wave * 0.9 + flutter) * height * height * 0.28;
        // the wind always blows the same way across the whole field, so turn
        // that direction into this clump's own (randomly spun) directions
        vec3 lw = transpose(mat3(instanceMatrix)) * normalize(vec3(1.0, 0.0, 0.45));
        transformed.xz += normalize(lw.xz + 1e-5) * push;
        // JOJO walks through the grass and it bends out of his way!
        vec3 bladeWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        vec2 away = bladeWorld.xz - playerPos.xz;
        float pd = length(away);
        float bendR = 1.15;
        float onGround = 1.0 - smoothstep(0.4, 1.4, abs(playerPos.y - wp.y));
        float bend = (1.0 - smoothstep(0.0, bendR, pd)) * onGround * height;
        if (bend > 0.0) {
          vec3 la = transpose(mat3(instanceMatrix)) * vec3(away.x / max(pd, 0.001), 0.0, away.y / max(pd, 0.001));
          transformed.xz += normalize(la.xz + 1e-5) * bend * 0.55;
          transformed.y *= 1.0 - bend * 0.55;
        }
        transformed.y -= push * push * 0.6;`),n.fragmentShader=n.fragmentShader.replace(`void main() {`,`uniform vec3 baseCol; uniform vec3 tipCol; varying float vH;
        void main() {`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
        normal = normalize( vNormal );`).replace(`vec4 diffuseColor = vec4( diffuse, opacity );`,`vec4 diffuseColor = vec4( mix(baseCol, tipCol, smoothstep(0.0, 1.0, vH)), opacity );`).replace(`#include <opaque_fragment>`,`outgoingLight += tipCol * pow(vH, 3.0) * 0.18;
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>`grass-`+e+t,n}function Kg(e,t,n,r,i,a={}){let o=new W,s=(a.density??1.6)*(tf.high?1:.35),c=a.height??.5;Vg.fadeFar.value=tf.high?34:20;let l=Bg(tf.high?7:5),u=Gg(a.base||`#2f8f3a`,a.tip||`#9be35a`),d=new kn;for(let f=-r/2;f<r/2;f+=8)for(let p=-i/2;p<i/2;p+=8){let m=Math.min(8,r/2-f),h=Math.min(8,i/2-p),g=Math.floor(m*h*s);if(g<=0)continue;let _=new Ai(l,u,g),v=0;for(let r=0;r<g;r++){let r=e+f+Math.random()*m,i=n+p+Math.random()*h;if(a.avoid&&a.avoid(r,i))continue;d.position.set(r,t,i),d.rotation.set(0,Math.random()*Math.PI*2,0);let o=c*(.6+Math.random()*.8);d.scale.set(o*1.1,o,o*1.1),d.updateMatrix(),_.setMatrixAt(v++,d.matrix)}_.count=v,_.receiveShadow=!0,_.castShadow=!1,_.raycast=()=>{},_.layers.set(2),_.computeBoundingSphere(),_.userData.center=new V(e+f+m/2,t,n+p+h/2),Hg.add(_),o.add(_)}return o}var qg={};function Jg(e,t){return qg[e]||(qg[e]=t())}var Yg={block(e){return{mesh:new q(Jg(`block`,()=>Q(.5,.5,.5,.08,2)),Z(e)),r:.25,h:.25}},marble(e){return{mesh:new q(Jg(`marble`,()=>new Ho(.18,16,12)),Z(e,{roughness:.15})),r:.18,h:.18,roll:!0}},miniBall(e){let t=Jg(`miniBall`,()=>new Ho(.3,18,12)),n=new W;n.add(new q(t,Z(`#ffffff`)));let r=new q(Jg(`band`,()=>new Uo(.3,.05,6,20)),Z(e));return n.add(r),{mesh:n,r:.3,h:.3,roll:!0}},basketball(){return{mesh:Dh(.28),r:.28,h:.28,roll:!0}},cone(){let e=new W,t=new q(Jg(`cone`,()=>new fa(.22,.6,16)),Z(`#ff7a1a`));t.position.y=.04;let n=new q(Jg(`coneBand`,()=>new J(.12,.15,.1,16)),Z(`#ffffff`));n.position.y=.02;let r=new q(Jg(`coneBase`,()=>Q(.5,.06,.5,.02,1)),Z(`#ff7a1a`));return r.position.y=-.27,e.add(t,n,r),{mesh:e,r:.3,h:.3}},ketchupCup(){let e=new W,t=new q(Jg(`cup`,()=>Cp(.22,.17,.26,.03,18)),Z(`#ffffff`)),n=new q(Jg(`sauce`,()=>new J(.2,.2,.04,18)),Z(`#c8140c`,{roughness:.2}));return n.position.y=.1,e.add(t,n),{mesh:e,r:.22,h:.13}},miniNugget(){return{mesh:new q(Jg(`miniNug`,()=>yg(.24,.16,7,2)),Z(`#d9952a`,{roughness:.7})),r:.22,h:.18}},fry(){return{mesh:new q(Jg(`fry`,()=>Q(.12,.6,.12,.03,1)),Z(`#ffcf4a`)),r:.2,h:.3}},can(e){let t=new W,n=new q(Jg(`can`,()=>Cp(.13,.13,.4,.03,16)),Z(e,{roughness:.25})),r=new q(Jg(`canTop`,()=>new J(.11,.11,.02,16)),Z(`#d8dde6`,{roughness:.2}));return r.position.y=.2,t.add(n,r),{mesh:t,r:.2,h:.2}},miniBrick(e){let t=new W;t.add(new q(Jg(`mbrick`,()=>Q(.6,.36,.6,.05,2)),Z(e)));let n=Jg(`mstud`,()=>Cp(.12,.12,.08,.02,12));for(let[r,i]of[[-.15,-.15],[.15,-.15],[-.15,.15],[.15,.15]]){let a=new q(n,Z(e));a.position.set(r,.21,i),t.add(a)}return{mesh:t,r:.3,h:.18}},glitchCube(e){return{mesh:new q(Jg(`gcube`,()=>Q(.45,.45,.45,.04,1)),_p(e,1.4)),r:.23,h:.23}}},Xg={bedroom:[[`block`,`#ff4d4d`],[`block`,`#1f7cff`],[`block`,`#ffd23f`],[`block`,`#5bd45b`],[`marble`,`#3dd8ff`],[`marble`,`#ff7ac8`]],nugget:[[`ketchupCup`],[`miniNugget`],[`miniNugget`],[`fry`]],stadium:[[`cone`],[`miniBall`,`#1f7cff`],[`miniBall`,`#ff3d3d`],[`cone`]],hoop:[[`basketball`],[`can`,`#ff3d3d`],[`can`,`#1f7cff`],[`can`,`#7cff3a`]],block:[[`miniBrick`,`#ff4d4d`],[`miniBrick`,`#ffd23f`],[`miniBrick`,`#3dd8ff`],[`miniBrick`,`#7cff3a`],[`miniBrick`,`#b44bff`]],core:[[`glitchCube`,`#ff2e9a`],[`glitchCube`,`#29f0ff`],[`glitchCube`,`#b44bff`]]},Zg=new Nt,Qg=new Nt,$g=new fn,e_=new V,t_=class{constructor(e,t,n,r){this.world=e,this.game=e.game;let i=Yg[n](r);this.mesh=i.mesh,this.r=i.r,this.h=i.h||i.r,this.roll=!!i.roll,this.mesh.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0,e.raycast=()=>{})}),this.home=t.clone(),this.pos=t.clone(),this.vel=new V,this.spin=new V,this.mesh.position.copy(t),this.mesh.rotation.y=Math.random()*Math.PI*2,e.group.add(this.mesh),this.asleep=!1,this.settle=0,this.hitCooldown=0}launch(e,t=1){let n=new V(this.pos.x-e.x,0,this.pos.z-e.z),r=n.length()||1;n.divideScalar(r),this.vel.set(n.x*3*t,(6+Math.random()*3)*t,n.z*3*t),this.spin.set((Math.random()-.5)*16,(Math.random()-.5)*8,(Math.random()-.5)*16),this.asleep=!1}smack(e,t=1){let n=new V(this.pos.x-e.x,0,this.pos.z-e.z),r=n.length()||1;n.divideScalar(r),this.vel.set(n.x*8*t,(4+Math.random()*2)*t,n.z*8*t),this.spin.set((Math.random()-.5)*20,(Math.random()-.5)*12,(Math.random()-.5)*20),this.asleep=!1,this.game.audio.play(`ballBounce`,{strength:.45})}update(e){let t=this.world.player,n=this.pos.x-t.pos.x,r=this.pos.z-t.pos.z,i=Math.hypot(n,r);if(this.hitCooldown-=e,this.asleep){if(i>this.r+.8)return;this.asleep=!1}if(i<this.r+.42&&t.pos.y<this.pos.y+this.h&&t.pos.y+1.4>this.pos.y-this.h&&i>.001){let e=Math.hypot(t.vel.x,t.vel.z),a=Math.min(9,Math.max(e*1.05,2.5));this.vel.x=n/i*a+t.vel.x*.2,this.vel.z=r/i*a+t.vel.z*.2,this.vel.y=Math.max(this.vel.y,2.2+e*.32),this.spin.set((Math.random()-.5)*14,(Math.random()-.5)*6,(Math.random()-.5)*14);let o=this.r+.42-i;this.pos.x+=n/i*o,this.pos.z+=r/i*o,this.hitCooldown<=0&&(this.game.audio.play(`ballBounce`,{strength:.25+Math.min(.4,e/25)}),this.hitCooldown=.15)}let a=this.world.colliders,o=Math.max(1,Math.ceil(e/(1/90))),s=e/o,c=!1;for(let e=0;e<o;e++){this.vel.y-=24*s,this.pos.x+=this.vel.x*s,this.pos.z+=this.vel.z*s;for(let e of a){if(!e.enabled||e.trigger||e.noBall||this.pos.y-this.h>=e.max.y-.1||this.pos.y+this.h<=e.min.y)continue;let t=this.pos.x,n=this.pos.z;if(yh(this.pos,this.r,e)){let e=this.pos.x-t,r=this.pos.z-n,i=Math.hypot(e,r)||1,a=(this.vel.x*e+this.vel.z*r)/i;a<0&&(this.vel.x-=1.5*a*e/i,this.vel.z-=1.5*a*r/i)}}let e=this.pos.y-this.h;this.pos.y+=this.vel.y*s;for(let t of a)!t.enabled||t.trigger||t.noBall||vh(this.pos.x,this.pos.z,this.r*.5,t)&&this.vel.y<=0&&e>=t.max.y-.25&&this.pos.y-this.h<t.max.y&&(this.pos.y=t.max.y+this.h,this.vel.y<-3.5?(this.vel.y*=-.4,this.spin.multiplyScalar(.6),this.hitCooldown<=0&&(this.game.audio.play(`ballBounce`,{strength:Math.min(.35,-this.vel.y/25)}),this.hitCooldown=.12)):this.vel.y=0,c=!0,t.delta&&(this.pos.x+=t.delta.x/o,this.pos.z+=t.delta.z/o))}if(c){let t=Math.exp(-(this.roll?1.2:5)*e);this.vel.x*=t,this.vel.z*=t}let l=Math.hypot(this.vel.x,this.vel.z);this.roll?l>.01&&(e_.set(this.vel.z,0,-this.vel.x).normalize(),this.mesh.rotateOnWorldAxis(e_,l*e/this.r)):c?($g.setFromQuaternion(this.mesh.quaternion,`YXZ`),Qg.setFromEuler($g.set(0,$g.y,0,`YXZ`)),this.mesh.quaternion.slerp(Qg,1-Math.exp(-14*e)),this.spin.multiplyScalar(Math.exp(-8*e))):($g.set(this.spin.x*e,this.spin.y*e,this.spin.z*e),Zg.setFromEuler($g),this.mesh.quaternion.premultiply(Zg)),this.mesh.position.copy(this.pos),this.pos.y<this.world.killY&&(this.pos.copy(this.home),this.vel.set(0,0,0),this.mesh.position.copy(this.pos)),c&&l<.06&&Math.abs(this.vel.y)<.01?this.settle+=e:this.settle=0,this.settle>.6&&i>this.r+1.2&&(this.asleep=!0)}dispose(){this.world.group.remove(this.mesh)}},n_={bedroom:[`candy`,.1,[`#ff4d4d`,`#ffd23f`,`#3dd8ff`,`#7cff3a`,`#ff7ac8`,`#b44bff`]],nugget:[`fry`,.1,[`#ffcf3a`,`#f2b632`,`#ffe08a`]],stadium:[`candy`,.17,[`#ffffff`,`#1f7cff`,`#ff3d3d`,`#ffd23f`]],hoop:[`candy`,.14,[`#ff8a1f`,`#f07010`,`#ffffff`]],block:[`brick`,.12,[`#ff4d4d`,`#ffd23f`,`#3dd8ff`,`#7cff3a`,`#b44bff`]],core:[`pixel`,.11,[`#ff2e9a`,`#29f0ff`,`#b44bff`]]},r_={candy:()=>new Ho(1,10,8),fry:()=>Q(.5,.5,3.2,.12,1),brick:()=>Q(2,1.2,1.4,.2,1),pixel:()=>new la(1.4,1.4,1.4)},i_=new U,a_=new Nt;new fn;var o_=new V;new V;var s_=class{constructor(e,t,n,r,i,a=1.2,o=40){this.world=e,this.game=e.game;let[s,c,l]=n_[t]||n_.bedroom;this.size=c;let u=Jg(`clutter-`+s,r_[s]),d=t===`core`?_p(`#ffffff`,1.3):Z(`#ffffff`,{roughness:s===`candy`?.2:.5});this.mesh=new Ai(u,d,o),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.raycast=()=>{},this.mesh.frustumCulled=!1,this.pieces=[];let f=new G;for(let e=0;e<o;e++){let t=Math.random()*Math.PI*2,o=Math.sqrt(Math.random())*a,s=(1-o/a)*c*2.5,u={pos:new V(n+Math.cos(t)*o,r+c+Math.random()*s,i+Math.sin(t)*o),vel:new V,rot:new fn(Math.random()*6,Math.random()*6,Math.random()*6),spin:new V,floor:r,moving:!1,s:c*(.8+Math.random()*.4)};u.home=u.pos.clone(),this.pieces.push(u),this.mesh.setColorAt(e,f.set(l[e%l.length]))}this.center=new V(n,r,i),this.radius=a,this.awake=0,this.writeAll(),e.group.add(this.mesh)}writeAll(){this.pieces.forEach((e,t)=>this.write(e,t)),this.mesh.instanceMatrix.needsUpdate=!0}write(e,t){a_.setFromEuler(e.rot),o_.setScalar(e.s),i_.compose(e.pos,a_,o_),this.mesh.setMatrixAt(t,i_)}blast(e,t,n=1){if(Math.hypot(e.x-this.center.x,e.z-this.center.z)>t+this.radius+3)return;let r=!1;for(let i of this.pieces){let a=i.pos.x-e.x,o=i.pos.z-e.z,s=Math.hypot(a,o);if(s>t||Math.abs(i.pos.y-e.y)>2.5)continue;let c=(1-s/t)*.6+.4,l=s>.01?a/s:Math.random()-.5,u=s>.01?o/s:Math.random()-.5;i.vel.set(l*(4+Math.random()*4)*c*n,(4+Math.random()*4)*c*n,u*(4+Math.random()*4)*c*n),this.kickSpin(i),r=!0}r&&(this.awake=1.5,this.game.audio.play(`crumble`))}kickSpin(e){e.moving=!0,e.spin.set((Math.random()-.5)*24,(Math.random()-.5)*24,(Math.random()-.5)*24)}update(e){let t=this.world.player;if(!(Math.hypot(t.pos.x-this.center.x,t.pos.z-this.center.z)<this.radius+6)&&this.awake<=0)return;this.awake-=e;let n=this.world.colliders,r=Math.hypot(t.vel.x,t.vel.z),i=!1,a=0;for(let o of this.pieces){let s=o.pos.x-t.pos.x,c=o.pos.z-t.pos.z,l=Math.hypot(s,c);if(l<.55&&o.pos.y>t.pos.y-.4&&o.pos.y<t.pos.y+.9&&t.state!==`dead`){let e=1.5+r*.75,n=l>.01?s/l:1,i=l>.01?c/l:0;o.vel.x=n*e+t.vel.x*.35,o.vel.z=i*e+t.vel.z*.35,o.vel.y=Math.max(o.vel.y,1.5+r*.3),this.kickSpin(o),this.awake=1.5,Math.random()<.3&&a++}if(!o.moving)continue;i=!0,o.vel.y-=22*e,o.pos.addScaledVector(o.vel,e),o.rot.x+=o.spin.x*e,o.rot.y+=o.spin.y*e,o.rot.z+=o.spin.z*e;for(let e of n){if(!e.enabled||e.trigger||e.noBall||o.pos.y-o.s>=e.max.y-.05||o.pos.y+o.s<=e.min.y)continue;let t=o.pos.x,n=o.pos.z;if(yh(o.pos,o.s,e)){let e=o.pos.x-t,r=o.pos.z-n,i=Math.hypot(e,r)||1,a=(o.vel.x*e+o.vel.z*r)/i;a<0&&(o.vel.x-=1.6*a*e/i,o.vel.z-=1.6*a*r/i)}}let u=bh(n,o.pos.x,o.pos.y+.3,o.pos.z,.02);o.floor=u?u.y:-1e9,o.pos.y-o.s<o.floor&&(o.pos.y=o.floor+o.s,o.vel.y<-2?(o.vel.y*=-.35,o.spin.multiplyScalar(.7),o.vel.y>2&&a++):o.vel.y=0,o.vel.x*=Math.exp(-6*e),o.vel.z*=Math.exp(-6*e),o.spin.multiplyScalar(Math.exp(-6*e)),Math.hypot(o.vel.x,o.vel.z)<.08&&Math.abs(o.vel.y)<.01&&(o.moving=!1)),o.pos.y<this.world.killY&&(o.pos.copy(o.home),o.vel.set(0,0,0),o.moving=!1)}i&&this.writeAll(),a&&this.game.audio.play(`ballBounce`,{strength:Math.min(.25,.08*a)})}dispose(){this.world.group.remove(this.mesh)}};function c_(e){let t=new W,n=Z(e,{kind:`matte`,emissive:e,emissiveIntensity:.3}),r=new q(Jg(`birdBody`,()=>new Ho(.35,10,8)),n);r.scale.set(.8,.7,1.3),t.add(r);let i=new q(Jg(`beak`,()=>new fa(.08,.22,6)),Z(`#ffb02e`));i.rotation.x=Math.PI/2,i.position.z=.5,t.add(i);let a=Jg(`wing`,()=>{let e=new la(.9,.05,.45);return e.translate(.45,0,0),e}),o=[];for(let e of[-1,1]){let r=new W;r.scale.x=e;let i=new q(a,n);r.add(i),r.position.set(e*.2,.1,0),t.add(r),o.push(r)}return t.userData.wings=o,t}function l_(e,t,n,r,i=20,a=8,o=`#ffffff`){let s=[];for(let t=0;t<a;t++){let t=c_(o);t.scale.setScalar(1.4+Math.random()*.6),t.userData.phase=Math.random()*Math.PI*2,t.userData.offset=new V((Math.random()-.5)*6,(Math.random()-.5)*3,(Math.random()-.5)*6),t.userData.flap=9+Math.random()*4,t.traverse(e=>{e.isMesh&&(e.raycast=()=>{})}),e.add(t),s.push(t)}let c=new V;return{update(e,a){let o=6/i*a;for(let e of s){let s=e.userData,l=o+s.phase*.12;c.copy(e.position),e.position.set(t+Math.cos(l)*i+s.offset.x,n+Math.sin(a*.7+s.phase)*1.5+s.offset.y,r+Math.sin(l)*i+s.offset.z),e.lookAt(e.position.x*2-c.x,e.position.y*2-c.y,e.position.z*2-c.z);let u=Math.sin(a*.5+s.phase)>.6?.15:Math.sin(a*s.flap+s.phase)*.7;s.wings[0].rotation.z=u,s.wings[1].rotation.z=u}}}}function u_(e,t,n,r,i=60,a=`GO JOJO!`){let o=new W,s=new q(new Ho(4,32,20),Z(`#f4f6fb`));s.scale.set(1,1,2.4),o.add(s);let c=document.createElement(`canvas`);c.width=512,c.height=128;let l=c.getContext(`2d`);l.fillStyle=`#1f7cff`,l.fillRect(0,0,512,128),l.fillStyle=`#ffd23f`,l.font=`900 76px "Lilita One", sans-serif`,l.textAlign=`center`,l.textBaseline=`middle`,l.fillText(a,256,68);let u=new aa(c);u.colorSpace=He;for(let e of[-1,1]){let t=new q(new Bo(10,2.5),Z(`#ffffff`,{map:u,emissive:`#222222`}));t.position.set(e*4.05,0,0),t.rotation.y=e*Math.PI/2,o.add(t)}let d=Z(`#ff3d3d`);for(let e=0;e<4;e++){let t=new q(Q(.3,3,2.4,.12,2),d);t.position.z=-8.6,t.rotation.z=e*Math.PI/2,t.translateY(2),o.add(t)}let f=new q(Q(1.6,1,3.2,.35,2),Z(`#2a3550`));return f.position.set(0,-4.2,.5),o.add(f),o.traverse(e=>{e.isMesh&&(e.castShadow=!1,e.raycast=()=>{})}),e.add(o),{update(e,a){let s=a*.035;o.position.set(t+Math.cos(s)*i,n+Math.sin(a*.3)*1.2,r+Math.sin(s)*i),o.rotation.y=-s,o.rotation.z=Math.sin(a*.4)*.04}}}var d_=class e{constructor(e,t={}){this.game=e,this.def=t,this.id=t.id||`world`,this.group=new W,e.scene.add(this.group),this.colliders=[],this.cameraBlockers=[],this.objects=[],this.enemies=[],this.pickups=[],this.balls=[],this.kickTargets=[],this.blocks=[],this.toys=[],this.clutter=[],this.killY=-25,this.spawn=new V(0,0,0),this.spawnYaw=0,this.checkpointPos=null,this.checkpointYaw=0,this.dustColor=`#efe4d2`,this.isHub=!1,this.nuggetsTotal=0,this.nuggets=0,this.figurinesHere=[],this.time=0}build(){}onEnter(){}onUpdate(e,t){}get player(){return this.game.player}setupEnvironment({skyTop:e,skyMid:t,skyBottom:n,fog:r,fogNear:i=60,fogFar:a=260,sun:o=`#fff4dc`,sunIntensity:s=1.5,hemiSky:c=`#cfe8ff`,hemiGround:l=`#8a6a50`,hemiIntensity:u=.9,sunDir:d=[.5,1,.35],clouds:f=.5,cloudColor:p=`#ffffff`,stars:m=0,sunSize:h=1,envMap:g=`world`,envIntensity:_=.45,rim:v=null,rimIntensity:y=.7}){let b=this.game.scene;this.sky=wp(e,t,n,900,{sunDir:d,sunColor:o,clouds:f,cloudColor:p,stars:m,sunSize:h}),this.group.add(this.sky),b.fog=new Ln(r||t,i,a),b.background=new G(t);let x=tf.style!==`toon`,S=new Gs(c,l,u*(x?.6:1));this.group.add(S),x&&g===`world`?(this.envTex=Tp(this.game.renderer,{top:e,middle:t,bottom:n,ground:l,sun:o,sunDir:d}),b.environment=this.envTex,b.environmentIntensity=_):x&&(b.environment=this.game.roomEnv,b.environmentIntensity=.45);let C=new uc(o,s*(x?1.15:1));C.castShadow=tf.shadows;let w=C.shadow;if(w.mapSize.set(tf.shadowMapSize,tf.shadowMapSize),w.camera.left=-28,w.camera.right=28,w.camera.top=28,w.camera.bottom=-28,w.camera.near=1,w.camera.far=140,w.bias=-4e-4,w.normalBias=.03,w.radius=3,this.sunOffset=new V(...d).normalize().multiplyScalar(60),this.group.add(C),this.group.add(C.target),this.sun=C,this.hemi=S,v!==!1){let t=new uc(v||e,y);t.position.set(-d[0],.3,-d[2]).normalize().multiplyScalar(50),this.group.add(t),this.group.add(t.target),this.rimLight=t}}box(e,t,n={}){let[r,i,a]=t,o=n.mat||Z(n.color||`#cccccc`,n.kind?{kind:n.kind}:{}),s=Math.min(r,i,a),c=n.rounded===!1?0:n.rounded||Math.min(.16,s*.22),l=new q(n.geo||(c>.02&&s>.12?Q(r,i,a,c,2):new la(r,i,a)),o);l.position.set(e[0],e[1]-i/2,e[2]),l.castShadow=n.cast!==!1,l.receiveShadow=!0,(n.parent||this.group).add(l);let u=null;return n.collide!==!1&&(u=hh(l.position,new V(r,i,a),n.extra||{}),u.mesh=l,n.bounce&&(u.bounce=n.bounce),n.hazard&&(u.hazard=!0),this.colliders.push(u)),(n.camBlock===void 0?Math.max(r,i,a)>5&&Math.min(r,i,a)>.6:n.camBlock)&&this.cameraBlockers.push(l),n.outline&&bp(l,n.outline),l.userData.collider=u,l}cyl(e,t,n,r={}){let i=r.mat||Z(r.color||`#cccccc`,r.kind?{kind:r.kind}:{}),a=r.radiusTop||t,o=r.rounded===!1?0:r.rounded||Math.min(.16,n*.22,Math.min(a,t)*.3),s=new q(r.geo||(o>.02?Cp(a,t,n,o,r.segments||36):new J(a,t,n,r.segments||28)),i);s.position.set(e[0],e[1]-n/2,e[2]),s.castShadow=r.cast!==!1,s.receiveShadow=!0,(r.parent||this.group).add(s);let c=null;return r.collide!==!1&&(c=gh(e[0],e[2],r.colRadius||t,e[1]-n,e[1],r.extra||{}),c.mesh=s,r.bounce&&(c.bounce=r.bounce),r.hazard&&(c.hazard=!0),this.colliders.push(c)),(r.camBlock===void 0?t>3&&n>2:r.camBlock)&&this.cameraBlockers.push(s),s.userData.collider=c,s}invisibleWall(e,t,n={}){let r=hh(new V(e[0],e[1]-t[1]/2,e[2]),new V(...t),n);return this.colliders.push(r),r}deco(e,t=0,n=0,r=0){return e.position.set(t,n,r),e.traverse(e=>{e.isMesh&&(e.castShadow=e.castShadow!==!1,e.receiveShadow=!0)}),this.group.add(e),e}ambient(e){tf.high||(e={...e,count:Math.floor((e.count||160)*.45)});let t=new Ff(this.group,e);return this.addObject({update:(e,n)=>t.update(e,n,this.game.cameraRig.focus)}),t}scatterToys(e,t,n,r,i=3,a=6,o=1){let s=Xg[e]||Xg.bedroom;tf.high||(a=Math.ceil(a*.6));let c=o*9301+49297,l=()=>(c=(c*9301+49297)%233280)/233280;for(let e=0;e<a;e++){let a=l()*Math.PI*2,o=Math.sqrt(l())*i,[c,u]=s[e%s.length],d=new t_(this,new V(t+Math.cos(a)*o,n+.6,r+Math.sin(a)*o),c,u);this.toys.push(d)}}pile(e,t,n,r,i=1.2,a=40){tf.high||(a=Math.ceil(a*.6));let o=new s_(this,e,t,n,r,i,a);return this.clutter.push(o),o}flock(e,t,n,r,i,a){return this.addObject(l_(this.group,e,t,n,r,tf.high?i:Math.ceil(i/2),a))}blimp(e,t,n,r,i){return this.addObject(u_(this.group,e,t,n,r,i))}grass(e,t,n,r,i,a={}){let o=Kg(e,t,n,r,i,a);return this.group.add(o),this.hasGrass||(this.hasGrass=!0,this.addObject({update:(e,t)=>Wg(t,this.game.camera.position,this.player.pos)})),o}addObject(e){return this.objects.push(e),e}mover(e,t,n,r,i=4,a=0){let o=new V(...n),s=new V(...r),c=e.position.clone().sub(new V(n[0],n[1],n[2])),l={update:(n,r)=>{let l=.5-.5*Math.cos((r/i+a)*Math.PI*2),u=o.clone().lerp(s,l).add(c),d=u.x-e.position.x,f=u.y-e.position.y,p=u.z-e.position.z;e.position.copy(u),t&&_h(t,d,f,p)}};return l.update(0,0),t&&t.delta.set(0,0,0),this.addObject(l)}nugget(e,t,n){let r=new Tg(this,new V(e,t,n));return this.pickups.push(r),this.nuggetsTotal++,r}nuggetLine(e,t,n){for(let r=0;r<n;r++){let i=n===1?.5:r/(n-1);this.nugget(e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i,e[2]+(t[2]-e[2])*i)}}nuggetRing(e,t,n,r=!1){for(let i=0;i<n;i++){let a=i/n*Math.PI*2;r?this.nugget(e[0]+Math.cos(a)*t,e[1]+Math.sin(a)*t,e[2]):this.nugget(e[0]+Math.cos(a)*t,e[1],e[2]+Math.sin(a)*t)}}nuggetArc(e,t,n,r){for(let i=0;i<r;i++){let a=(i+.5)/r,o=e[1]+(t[1]-e[1])*a+Math.sin(a*Math.PI)*n;this.nugget(e[0]+(t[0]-e[0])*a,o,e[2]+(t[2]-e[2])*a)}}figurine(e,t,n,r){let i=new Eg(this,e,new V(t,n,r));return this.pickups.push(i),this.figurinesHere.push(e),i}checkpoint(e,t,n,r=0){let i=new kg(this,new V(e,t,n),r);return this.pickups.push(i),i}crate(t,n,r,i=5,a=2.2){e.crateTex||(e.crateTex=xp(64,64,e=>{let t=[`#ff2e9a`,`#3a1a5a`,`#29f0ff`,`#6a2a9a`,`#b44bff`];for(let n=0;n<8;n++)for(let r=0;r<8;r++)e.fillStyle=t[(r*3+n*5+r*n)%t.length],e.fillRect(r*8,n*8,8,8);e.strokeStyle=`#ffffff`,e.lineWidth=4,e.strokeRect(2,2,60,60),e.fillStyle=`#ffffff`,e.font=`bold 40px sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`?`,32,34)},{nearest:!0}),e.crateTex.userData={keep:!0});let o=Z(`#ffffff`,{map:e.crateTex,emissive:`#ff2e9a`,emissiveIntensity:.25});o.userData.keep=!0;let s=this.box([t,n+a,r],[a,a,a],{mat:o,rounded:.15,camBlock:!1});bp(s,.04);let c=[];for(let e=0;e<i;e++){let e=new Tg(this,new V(t,n+a/2,r),!0);this.pickups.push(e),this.nuggetsTotal++,c.push(e)}let l=s.userData.collider,u=()=>{if(l.broken)return;l.broken=!0,this.removeCollider(l),this.group.remove(s);let e=this.game;e.audio.play(`breakWall`),e.particles.debris(s.position,`#ff2e9a`,12,.7),e.particles.glitch(s.position,14),e.cameraRig.shake(.2),c.forEach((e,t)=>{let n=t/c.length*Math.PI*2;e.reveal(new V(Math.cos(n)*4,9,Math.sin(n)*4))})};return l.onPound=u,l.onBallHit=u,l.smash=u,l.isCrate=!0,l}ball(e,t,n,r={}){let i=new Ih(this,new V(e,t,n),r);return this.balls.push(i),i}glitchWall(n,r,i=null){e.glitchTex||=xp(64,64,e=>{let t=[`#ff2e9a`,`#5a1a8a`,`#29f0ff`,`#2a0a4a`,`#b44bff`,`#ff2e9a`];for(let n=0;n<16;n++)for(let r=0;r<16;r++)e.fillStyle=t[(r*7+n*3+((r^n)&3))%t.length],e.fillRect(r*4,n*4,4,4)},{nearest:!0,repeat:[1,1]});let a=e.glitchTex.clone();a.wrapS=a.wrapT=t,a.repeat.set(Math.max(1,r[0]/3),Math.max(1,r[1]/3)),a.needsUpdate=!0;let o=gp({map:a,emissive:new G(`#ff2e9a`),emissiveIntensity:.35}),s=this.box(n,r,{mat:o,camBlock:!1}),c=s.userData.collider,l={pos:s.position.clone(),done:!1};this.kickTargets.push(l);let u={mesh:s,col:c,broken:!1,mat:o},d=()=>{if(u.broken)return;u.broken=!0,l.done=!0,this.removeCollider(c),this.group.remove(s);let e=this.game;e.audio.play(`breakWall`),e.cameraRig.shake(.4),e.hitStop(.06);for(let t=0;t<4;t++)e.particles.glitch(s.position.clone().add(new V((Math.random()-.5)*r[0],(Math.random()-.5)*r[1],0)),14,1.4);i&&i()};return c.onBallHit=e=>{(e.vel.length()>5||e.kicked)&&d()},c.isCrate=!0,c.isWall=!0,c.smash=d,this.addObject({update:(e,t)=>{a.offset.x=Math.floor(t*8)*.13,o.emissiveIntensity=.3+Math.sin(t*9)*.1}}),u}ballSwitch(e,t,n,r,i){let a=new W,o=new q(new Uo(1.5,.3,10,32),Z(`#ffffff`)),s=new q(new J(1.25,1.25,.5,32),Z(`#ff3d3d`,{emissive:`#ff3d3d`,emissiveIntensity:.5}));s.rotation.x=Math.PI/2,a.add(o,s);let c=new q(new da(.5,24),new qr({color:`#ffffff`}));c.position.z=.27,a.add(c),bp(o,.05),a.position.set(e,t,n),a.lookAt(e+r[0],t+r[1],n+r[2]),this.group.add(a);let l={pos:new V(e,t,n),done:!1};this.kickTargets.push(l);let u={on:!1,group:a,pad:s},d=new V(...r),f=new V(Math.abs(d.x)>.5?1:3.2,Math.abs(d.y)>.5?1:3.2,Math.abs(d.z)>.5?1:3.2),p=hh(new V(e,t,n).addScaledVector(d,-.2),f);return p.onBallHit=()=>{if(u.on)return;u.on=!0,l.done=!0,s.material=Z(`#7cff3a`,{emissive:`#7cff3a`,emissiveIntensity:.7}),s.position.z=-.15;let e=this.game;e.audio.play(`switchOn`),e.particles.sparkle(l.pos,`#7cff3a`,24,7),e.cameraRig.shake(.15),i&&i()},this.colliders.push(p),u}heart(e,t,n){let r=new Mg(this,new V(e,t,n));return this.pickups.push(r),r}goal(e,t,n,r){let i=new Ng(this,new V(e,t,n),r);return this.pickups.push(i),i}kicks(e,t,n){let r=new Km(this,new V(e,t,n));return this.addObject(r),r}power(e,t,n,r){let i=new Mh(this,e,new V(t,n,r));return this.pickups.push(i),i}blob(e,t,n,r={}){let i=new Rg(this,new V(e,t,n),r);return this.enemies.push(i),i}flyer(e,t,n,r={}){let i=new zg(this,new V(e,t,n),r);return this.enemies.push(i),i}sign(e,t,n,r,i=0){this.game.isTouch&&(r=r.replace(`SPACE = JUMP`,`Tap JUMP`).replace(/SPACE/g,`JUMP`).replace(/SHIFT/g,`SLAM`).replace(/\(or X\) /g,``).replace(/\bE\b/g,`ACT`));let a=new W,o=Z(`#b9814a`),s=new q(new J(.12,.14,1.6,8),o);s.position.y=.8,a.add(s);let c=xp(512,256,(e,t,n)=>{e.fillStyle=`#fff6e0`,e.fillRect(0,0,t,n),e.strokeStyle=`#8a5a2b`,e.lineWidth=16,e.strokeRect(8,8,t-16,n-16),e.fillStyle=`#3a2410`,e.textAlign=`center`,e.textBaseline=`middle`;let i=r.split(`
`),a=i.length>2?44:54;e.font=`900 ${a}px "Lilita One", "Arial Black", sans-serif`,i.forEach((r,o)=>e.fillText(r,t/2,n/2+(o-(i.length-1)/2)*a*1.15))}),l=new q(new la(2.6,1.3,.14),[o,o,o,o,Z(`#ffffff`,{map:c}),o]);return l.position.y=1.9,l.castShadow=!0,a.add(l),a.rotation.y=i,a.scale.setScalar(.74),(this.keepClear=this.keepClear||[]).push(new V(e,t,n)),bp(a,.03),this.deco(a,e,t,n)}update(e,t){this.time=t;for(let e of this.colliders)e.delta.set(0,0,0);for(let n of this.objects)n.update(e,t);if(this.updateBumps(Math.min(e,1/30)),this.onUpdate(e,t),this.sun){let e=this.shadowFocus||this.player.pos;this.sun.target.position.set(Math.round(e.x),Math.round(e.y),Math.round(e.z)),this.sun.position.copy(this.sun.target.position).add(this.sunOffset)}this.sky&&(this.sky.position.copy(this.game.camera.position),this.sky.material.uniforms.time.value=t)}lateUpdate(e,t){for(let n=this.enemies.length-1;n>=0;n--){let r=this.enemies[n];r.update(e,t),r.removed&&this.enemies.splice(n,1)}for(let n=this.pickups.length-1;n>=0;n--){let r=this.pickups[n];r.update(e,t),r.removed&&this.pickups.splice(n,1)}for(let n of this.balls)n.update(e,t);for(let t of this.toys)t.update(e);for(let t of this.clutter)t.update(e);for(let t of[...this.blocks])t.update(e)}bumpPlatform(e,t){let n=e&&e.mesh;if(!n||e.moves||e.noBump||!n.visible)return;let r=Math.max(e.max.x-e.min.x,e.max.z-e.min.z);if(r>16)return;let i=t*Mt.clamp(5/r,.35,1.3);this.bumps=this.bumps||new Map;let a=this.bumps.get(n)||{off:0,vel:0,applied:0};a.vel-=i*4.2,this.bumps.set(n,a)}updateBumps(e){if(this.bumps&&this.bumps.size!==0)for(let[t,n]of this.bumps)n.vel+=(-220*n.off-13*n.vel)*e,n.off+=n.vel*e,n.off=Math.max(n.off,-.18),t.position.y+=n.off-n.applied,n.applied=n.off,Math.abs(n.off)<5e-4&&Math.abs(n.vel)<.01&&(t.position.y-=n.applied,this.bumps.delete(t))}onGroundPound(e,t,n){for(let n of this.balls){let r=Math.hypot(n.pos.x-e.x,n.pos.z-e.z);if(r<t+1.5&&Math.abs(n.pos.y-e.y)<2.5){let i=new V(n.pos.x-e.x,0,n.pos.z-e.z).normalize();n.vel.set(i.x*5,9+(t-Math.min(r,t))*1.5,i.z*5)}}for(let n of this.clutter)n.blast(e,t+1.5,1.3);for(let n of this.toys){let r=Math.hypot(n.pos.x-e.x,n.pos.z-e.z);r<t+3&&Math.abs(n.pos.y-e.y)<2.5&&n.launch(e,Mt.clamp(1.3-r/(t+3),.5,1.2))}for(let n of this.enemies)n.dead||Math.hypot(n.pos.x-e.x,n.pos.z-e.z)<t+(n.radius||.6)&&Math.abs(n.pos.y-e.y)<2.5&&n.defeat(!0);if(t>4)for(let n of[...this.colliders])n.isCrate&&Math.hypot((n.min.x+n.max.x)/2-e.x,(n.min.z+n.max.z)/2-e.z)<t&&n.smash();this.onPound&&this.onPound(e,t,n)}removeCollider(e){let t=this.colliders.indexOf(e);if(t>=0&&this.colliders.splice(t,1),e&&e.mesh){let t=this.cameraBlockers.indexOf(e.mesh);t>=0&&this.cameraBlockers.splice(t,1)}}respawnPoint(){return{pos:(this.checkpointPos||this.spawn).clone(),yaw:this.checkpointPos?this.checkpointYaw:this.spawnYaw}}drawColliders(){let e=new qr({color:65416,wireframe:!0});for(let t of this.colliders){let n=t.max.clone().sub(t.min),r=new q(t.type===`cyl`?new J(t.r,t.r,n.y,16):new la(n.x,n.y,n.z),e);r.position.copy(t.min).add(t.max).multiplyScalar(.5),this.group.add(r)}}dispose(){this.game.scene.remove(this.group),this.hasGrass&&Ug(this.group);for(let e of this.balls)e.dispose&&e.dispose();for(let e of this.blocks)e.dispose&&e.dispose();let e=new Set,t=new Set;this.group.traverse(n=>{n.geometry&&e.add(n.geometry),n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(e=>t.add(e))}),e.forEach(e=>e.dispose()),t.forEach(e=>{e.map&&e.map.dispose&&!e.userData.keep&&e.map.dispose()}),this.game.scene.fog=null,this.envTex&&(this.game.scene.environment===this.envTex&&(this.game.scene.environment=this.game.roomEnv),this.envTex.dispose())}};function f_(e,t){return new $o({transparent:!0,side:2,depthWrite:!1,uniforms:{time:{value:0},colorA:{value:new G(e)},colorB:{value:new G(t)},locked:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform float time, locked;
      uniform vec3 colorA, colorB;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv - 0.5;
        float r = length(p) * 2.0;           // 0 at the center, 1 at the edge
        float a = atan(p.y, p.x);            // angle around the center
        float s = sin(a * 5.0 + r * 12.0 - time * 4.0);   // the spiral!
        vec3 c = mix(colorA, colorB, 0.5 + 0.5 * s);
        c *= 0.75 + (1.0 - r) * 0.9;         // brighter in the middle (glows with bloom)
        if (locked > 0.5) c = vec3(dot(c, vec3(0.3)) * 0.5);
        float alpha = smoothstep(1.0, 0.92, r) * 0.95;
        gl_FragColor = vec4(c, alpha);
      }`})}function p_(e,t,n){return xp(512,192,(r,i,a)=>{r.fillStyle=`rgba(22,16,58,0.92)`,m_(r,6,6,i-12,a-12,40),r.fill(),r.lineWidth=10,r.strokeStyle=n,r.stroke(),r.textAlign=`center`,r.textBaseline=`middle`,r.fillStyle=`#ffffff`,r.font=`900 54px "Lilita One", "Arial Black", sans-serif`,r.fillText(e,i/2,t?72:a/2),t&&(r.font=`700 34px "Nunito", "Arial", sans-serif`,r.fillStyle=`#ffe680`,r.fillText(t,i/2,136))})}function m_(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.arcTo(t+r,n,t+r,n+i,a),e.arcTo(t+r,n+i,t,n+i,a),e.arcTo(t,n+i,t,n,a),e.arcTo(t,n,t+r,n,a),e.closePath()}var h_=class{constructor(e,{pos:t,yaw:n=0,worldId:r,radius:i=2.4}){this.world=e,this.game=e.game,this.worldId=r,this.def=eg(r),this.pos=t.clone(),this.radius=i;let a=i/2.4,o=this.game.save;this.unlocked=o.isUnlocked(r);let s=o.isCompleted(r);this.group=new W,this.group.position.copy(t),this.group.rotation.y=n,e.group.add(this.group);let c=new q(new Uo(i,.28*a,12,48),this.unlocked?Z(this.def.color,{emissive:this.def.color,emissiveIntensity:.6}):Z(`#6b6b80`));c.position.y=i+.3*a,c.castShadow=!0,this.group.add(c),bp(c,.05*a),this.swirl=f_(this.def.color,`#`+new G(this.def.color).lerp(new G(`#ffffff`),.4).getHexString()),this.swirl.uniforms.locked.value=+!this.unlocked;let l=new q(new da(i,48),this.swirl);l.position.y=i+.3*a,l.raycast=()=>{},this.group.add(l),this.disc=l;let u=new q(new J(i*.9,i,.3*a,32),Z(`#dcdce8`));u.position.y=.15*a,u.scale.z=.45,u.castShadow=!0,this.group.add(u);let d=$h.findIndex(e=>e.id===r),f=o.figurinesIn(r),p=this.unlocked?`${s?`✔ `:``}★ ${f}/3`:`🔒 LOCKED`,m=new q(new Bo(4.2*Math.max(a,.32),1.575*Math.max(a,.32)),new qr({map:p_(`${d+1}. ${this.def.short}`,p,this.def.color),transparent:!0,side:2}));if(m.position.y=i*2+.35+1.2*Math.max(a,.32),this.signY=m.position.y,m.raycast=()=>{},this.group.add(m),this.sign=m,!this.unlocked){let e=new W,t=new q(new la(1.1,.9,.4),Z(`#ffcc33`)),n=new q(new Uo(.35,.09,8,16,Math.PI),Z(`#c0c4d0`));n.position.y=.45,e.add(t,n),e.position.set(0,i+.3*a,.3*a),e.scale.setScalar(a),bp(e,.04),this.group.add(e),this.lock=e}this.near=!1}update(e,t){this.swirl.uniforms.time.value=t,this.sign.lookAt(this.game.camera.position);let n=this.world.player.pos,r=Math.hypot(n.x-this.pos.x,n.z-this.pos.z)<this.radius+3.5||this.game.state===`title`;this.signShow=(this.signShow||0)+(r?e:-e)*5,this.signShow=Math.max(0,Math.min(1,this.signShow)),this.sign.visible=this.signShow>.01,this.sign.scale.setScalar(this.signShow),this.sign.position.y=this.signY+Math.sin(t*2)*.05,this.lock&&(this.lock.rotation.y=Math.sin(t*2)*.3);let i=this.world.player.pos,a=Math.hypot(i.x-this.pos.x,i.z-this.pos.z);if(this.near=a<this.radius+1&&Math.abs(i.y-this.pos.y)<2,this.unlocked&&Math.random()<.25){let e=Math.random()*Math.PI*2,t=new V(Math.cos(e)*this.radius*.9,this.radius*1.12+Math.sin(e)*this.radius*.9,0);this.group.localToWorld(t),this.game.particles.speck(t,new V(0,1.5,0),this.def.color,.8,.1)}if(!this.near||this.game.state!==`playing`)return null;let o=this.game.input;return this.unlocked?(o.pressed(`action`)&&!this.world.player.locked&&(this.game.audio.play(`portal`),this.game.post.glitch(.4,.6),this.game.loadWorld(this.worldId)),`<span class="key">${o.label(`action`)}</span> Enter <b>${this.def.name}</b>`):`🔒 Fix <b>${$h[$h.findIndex(e=>e.id===this.worldId)-1].name}</b> first!`}exitPoint(){let e=new V(Math.sin(this.group.rotation.y),0,Math.cos(this.group.rotation.y));return{pos:this.pos.clone().addScaledVector(e,this.radius+1.4),yaw:this.group.rotation.y+Math.PI}}},g_=[`Thanks for saving me!`,`Again! Again!`,`Hee hee, that tickles!`,`Jojo is the BEST!`,`Wheee!`,`Let's play!`,`Boop!`,`Go get the Glitch!`,`Spin me again!`,`Best day EVER!`,`Did you see me jump?`,`Group hug!`],__={elephant:.65,lion:.8,bear:.85,panda:.85,dino:.75,shark:.8,unicorn:1,monkey:1.05,puppy:1.1,kitty:1.2,bunny:1.25,penguin:1.15,owl:1.1,duck:1.3,frog:1.35},v_=new V,y_=(e,t,n)=>{let r=t-e;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return e+r*n},b_=class{constructor(e,t,n,r,i){this.world=e,this.game=e.game,this.def=t,this.bounds=i,this.root=new W,this.body=vg(t,.8),this.body.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.raycast=()=>{})}),this.root.add(this.body),e.group.add(this.root),this.pos=new V(n,0,r),this.vy=0,this.push=new V,this.yaw=Math.random()*Math.PI*2,this.state=`idle`,this.timer=.5+Math.random()*2,this.target=new V,this.hop=Math.random()*10,this.twirl=0,this.cool=0,this.squash=1,this.pitch=(__[t.animal]||1)*(.92+Math.random()*.16)}react(e,t=!1){if(this.cool>0)return;if(this.cool=t?.5:1.1,this.vy=t?7:4.6,this.twirl=1,this.squash=.6,e){v_.set(this.pos.x-e.x,0,this.pos.z-e.z);let n=v_.length()||1;this.push.copy(v_.divideScalar(n).multiplyScalar(t?4:2))}let n=this.game;if(n.audio.play(`squeak`,{pitch:this.pitch}),n.particles.sparkle(this.pos.clone().add(v_.set(0,.9,0)),`#ff7ac8`,8,3),!this.lineCool||this.lineCool<=0){this.lineCool=2.5;let e=g_[Math.floor(Math.random()*g_.length)];n.fun.pop(this.pos.clone().add(v_.set(0,2.1,0)),`<b>${this.def.name}:</b> ${e}`,{cls:`bubble`,color:this.def.color,life:2,rise:30})}this.state=`idle`,this.timer=1+Math.random()}jump(e=4){this.pos.y>.01||(this.vy=e,this.squash=.75)}pickTarget(){let e=this.world.player.pos,t=this.bounds;if(Math.random()<.45&&this.game.state===`playing`&&Math.hypot(e.x-this.pos.x,e.z-this.pos.z)<7){let t=Math.random()*Math.PI*2;this.target.set(e.x+Math.cos(t)*1.4,0,e.z+Math.sin(t)*1.4)}else this.target.set((Math.random()*2-1)*t.x,0,(Math.random()*2-1)*t.z);this.target.x=Mt.clamp(this.target.x,-t.x,t.x),this.target.z=Mt.clamp(this.target.z,-t.z,t.z),this.state=`walk`,this.timer=6}update(e,t){let n=this.world.player,r=this.game.state===`playing`;this.cool-=e,this.lineCool=(this.lineCool||0)-e,this.timer-=e;let i=n.pos.x-this.pos.x,a=n.pos.z-this.pos.z,o=Math.hypot(i,a);r&&o<.75&&n.pos.y<this.pos.y+.9&&n.state!==`dead`&&(n.vel.y<-2&&n.pos.y>this.pos.y+.5?(n.bounce(1.6,!0),this.react(n.pos,!0)):Math.hypot(n.vel.x,n.vel.z)>2&&this.react(n.pos,!1),o>.01&&(this.pos.x-=i/o*(.75-o)*.5,this.pos.z-=a/o*(.75-o)*.5));let s=this.yaw,c=!1;if(this.state===`idle`)r&&o<3.5&&(s=Math.atan2(i,a)),this.timer<=0&&this.pickTarget();else if(this.state===`walk`){let t=this.target.x-this.pos.x,n=this.target.z-this.pos.z,r=Math.hypot(t,n);if(r<.3||this.timer<=0)this.state=`idle`,this.timer=1.5+Math.random()*3;else{let i=1.4;this.pos.x+=t/r*i*e,this.pos.z+=n/r*i*e,s=Math.atan2(t,n),c=!0}}this.pos.addScaledVector(this.push,e),this.push.multiplyScalar(Math.exp(-4*e));for(let e of this.world.colliders)!e.enabled||e.trigger||e.max.y<.25||e.min.y>this.pos.y+.6||yh(this.pos,.3,e);let l=this.bounds;this.pos.x=Mt.clamp(this.pos.x,-l.x-.4,l.x+.4),this.pos.z=Mt.clamp(this.pos.z,-l.z-.4,l.z+.4),this.vy-=20*e,this.pos.y+=this.vy*e,this.pos.y<=0&&(this.vy<-3&&(this.squash=.7),this.pos.y=0,this.vy=0),this.hop+=e*(c?11:0);let u=c&&this.pos.y===0?Math.abs(Math.sin(this.hop))*.14:0;this.squash+=(1-this.squash)*Math.min(1,e*9),this.twirl>0&&(this.twirl=Math.max(0,this.twirl-e*1.6)),this.yaw=y_(this.yaw,s,Math.min(1,e*7)),this.root.position.set(this.pos.x,this.pos.y+u,this.pos.z),this.root.rotation.y=this.yaw+(this.twirl>0?x_(1-this.twirl)*Math.PI*2:0);let d=this.squash,f=1/Math.sqrt(d);this.body.scale.set(f,d,f),this.body.rotation.z=c?Math.sin(this.hop)*.12:Math.sin(t*2+this.pitch*9)*.05}dispose(){this.world.group.remove(this.root)}};function x_(e){return 1-(1-e)**3}var S_=14,C_=11,w_=5.5,T_=(e,t,n)=>new V(e,t,n),E_=class extends d_{constructor(e,t){super(e,{...t,id:`bedroom`,name:`Jojo's Bedroom`,music:`hub`}),this.isHub=!0,this.killY=-10,this.dustColor=`#d9c2a0`,this.portals=[],this.cameraDistanceScale=.72}wall(e,t,n,r,i){let a=new q(new Bo(e,t),i);a.position.copy(n),a.rotation.y=r,a.receiveShadow=!0,this.group.add(a);let o=new q(new Bo(e,.22),Z(`#fff4e4`));return o.position.copy(n).setY(.11),o.rotation.y=r,o.position.add(new V(Math.sin(r)*.01,0,Math.cos(r)*.01)),this.group.add(o),a}build(){this.setupEnvironment({skyTop:`#1a1440`,skyMid:`#2a2060`,skyBottom:`#120c2a`,fog:`#2a2060`,fogNear:200,fogFar:600,sun:`#ffe7c4`,sunIntensity:1.6,hemiSky:`#fff1dc`,hemiGround:`#8a6650`,hemiIntensity:.9,sunDir:[.5,1,.6],envMap:`room`,clouds:0,stars:1,sunSize:0,rim:`#9fb6ff`,rimIntensity:.45});let e=this.sun.shadow.camera;e.left=-10,e.right=10,e.top=10,e.bottom=-10,e.updateProjectionMatrix(),this.ambient({colors:[`#fff2cc`,`#ffe0a8`],count:110,spread:13,rise:.05,drift:.12,size:.05,glow:1.2});let t=xp(512,512,(e,t,n)=>{for(let n=0;n<8;n++){let r=196+n*37%26;e.fillStyle=`rgb(${r}, ${Math.round(r*.7)}, ${Math.round(r*.46)})`,e.fillRect(0,n*64,t,64),e.fillStyle=`rgba(90,45,15,0.3)`,e.fillRect(0,n*64,t,2),e.fillRect(n*173%t,n*64,2,64),e.strokeStyle=`rgba(120,70,30,0.12)`;for(let r=0;r<4;r++)e.beginPath(),e.moveTo(0,n*64+14+r*12),e.bezierCurveTo(t*.3,n*64+10+r*12,t*.6,n*64+22+r*12,t,n*64+14+r*12),e.stroke()}},{repeat:[3,2.4]});this.box([0,0,0],[S_,1,C_],{mat:Z(`#ffffff`,{map:t}),camBlock:!1});let n=Z(`#ffffff`,{map:xp(256,256,(e,t,n)=>{e.fillStyle=`#8cbcff`,e.fillRect(0,0,t,n),e.fillStyle=`rgba(255,255,255,0.13)`;for(let r=0;r<t;r+=32)e.fillRect(r,0,14,n);e.fillStyle=`rgba(255,240,150,0.6)`;let r=(t,n,r)=>{e.beginPath();for(let i=0;i<10;i++){let a=i/10*Math.PI*2-Math.PI/2,o=i%2?r*.45:r;e.lineTo(t+Math.cos(a)*o,n+Math.sin(a)*o)}e.fill()};r(64,64,12),r(192,160,9),r(140,40,5),r(40,200,7)},{repeat:[5,2]}),kind:`matte`});this.wall(S_,w_,T_(0,w_/2,-5.5),0,n),this.wall(S_,w_,T_(0,w_/2,C_/2),Math.PI,n),this.wall(C_,w_,T_(-7,w_/2,0),Math.PI/2,n),this.wall(C_,w_,T_(S_/2,w_/2,0),-Math.PI/2,n),this.invisibleWall([0,20,-6],[16,20,1]),this.invisibleWall([0,20,6],[16,20,1]),this.invisibleWall([-7.5,20,0],[1,20,13]),this.invisibleWall([7.5,20,0],[1,20,13]);let r=new q(new Bo(S_,C_),Z(`#f6efff`,{kind:`matte`}));r.rotation.x=Math.PI/2,r.position.y=w_,this.group.add(r);let i=new q(new J(.9,1.1,.18,32),_p(`#fff3c4`,1.5));i.position.set(0,5.41,0),this.group.add(i);let a=new sc(`#ffe4b8`,6,14,1.6);a.position.set(0,4.9,0),this.group.add(a);let o=xp(512,512,e=>{let t=[`#ff6b6b`,`#ffd23f`,`#5bd45b`,`#3dd8ff`,`#b44bff`,`#ff8a1f`,`#f6e6c8`];for(let n=0;n<7;n++)e.fillStyle=t[n],e.beginPath(),e.arc(256,256,256-n*36,0,Math.PI*2),e.fill()}),s=new q(new da(3.2,64),Z(`#ffffff`,{map:o,kind:`matte`}));s.rotation.x=-Math.PI/2,s.position.set(0,.02,.4),s.receiveShadow=!0,this.group.add(s),this.buildTV(),this.buildBed(),this.buildDesk(),this.buildShelf(),this.buildToys(),this.buildPosters(),this.portalById={};let c=(e,t,n,r)=>{let i=new h_(this,{pos:t,yaw:n,worldId:e,radius:r});this.portals.push(i),this.portalById[e]=i};c(`nugget`,T_(6,1.25,-2.6),-Math.PI/2,.62),c(`stadium`,T_(-5,0,2.4),Math.PI/2+.3,.8),c(`hoop`,T_(-5.5,1,-1.6),Math.PI/2,.62),c(`block`,T_(5.2,0,2.6),-Math.PI/2-.3,.8),c(`core`,T_(3.3,0,-4.4),-.25,.85),this.buildCozy(),this.spawn.set(0,0,2.2),this.spawnYaw=Math.PI,this.scatterToys(`bedroom`,1.5,0,1.9,.8,6,11),this.scatterToys(`bedroom`,-1.6,0,-.2,.6,3,12),this.pile(`bedroom`,-1.6,0,-.2,.7,40),this.pile(`bedroom`,1.5,0,1.9,.55,22),this.kicks(-2.9,0,3.7);let l=[[-2.6,1.2],[2.4,.4],[-1,3.6],[3,3.2],[-3.6,-1.2]];this.friends=(this.friendIds||[]).map((e,t)=>new b_(this,Qh[e],l[t][0],l[t][1],{x:5.9,z:4.4})),this.anchors={seat:T_(0,.02,-.4),tv:T_(0,1.95,-5.1),console:T_(0,.45,-3.35)}}getSpawn(e){return e.from===`console`?{pos:T_(0,0,-1.9),yaw:0}:e.from&&this.portalById[e.from]?this.portalById[e.from].exitPoint():null}buildTV(){this.box([0,.9,-4.95],[4.2,.9,1],{color:`#7a5490`,rounded:.08,camBlock:!0});for(let e of[-1.35,0,1.35])this.box([e,.75,-4.44],[1.2,.5,.04],{color:`#956bab`,collide:!1,cast:!1}),this.box([e,.52,-4.41],[.36,.06,.06],{color:`#ffd23f`,collide:!1,cast:!1});this.box([0,3.02,-5.27],[3.6,2.1,.16],{color:`#17161f`,rounded:.05,camBlock:!0});let e=this.game.save.data.beatGame,t=xp(64,36,t=>{if(t.fillStyle=e?`#1f7cff`:`#1a0b2e`,t.fillRect(0,0,64,36),e){t.fillStyle=`#ffd23f`,t.font=`bold 30px sans-serif`,t.textAlign=`center`,t.fillText(`9`,32,30);return}t.fillStyle=`#ff3dd8`;let n=(e,n,r=1,i=1)=>t.fillRect(e,n,r,i);n(20,8,6,6),n(38,8,6,6),t.fillStyle=`#29f0ff`,n(22,10,2,2),n(40,10,2,2),t.fillStyle=`#ff3dd8`,n(18,22,28,2),n(16,20,2,2),n(46,20,2,2);for(let e=0;e<6;e++)n(20+e*4,24,2,3)},{nearest:!0});this.tvMat=new $o({uniforms:{map:{value:t},time:{value:0},calm:{value:+!!e}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
        uniform sampler2D map; uniform float time, calm; varying vec2 vUv;
        float h(float n){ return fract(sin(n)*43758.5453); }
        void main(){
          vec2 uv = vUv;
          float band = floor(uv.y * 30.0);
          if (calm < 0.5 && h(band + floor(time * 12.0)) > 0.85) uv.x += (h(band * 7.0 + time) - 0.5) * 0.15;
          vec3 c = texture2D(map, uv).rgb * (0.85 + 0.15 * sin(vUv.y * 300.0 + time * 10.0));
          c += vec3(0.25, 0.05, 0.35) * (1.0 - calm) * step(0.97, h(band + floor(time * 30.0)));
          gl_FragColor = vec4(c * 1.6, 1.0);
        }`});let n=new q(new Bo(3.3,1.85),this.tvMat);n.position.set(0,1.95,-5.18),this.group.add(n),this.tvLight=new sc(`#b44bff`,6,9,1.5),this.tvLight.position.set(0,1.9,-4.2),tf.extraLights&&this.group.add(this.tvLight),this.box([0,.32,-3.35],[1.5,.32,.95],{color:`#2b2f45`,rounded:.08});let r=new q(new la(1.36,.05,.02),_p(`#29f0ff`,2.2));r.position.set(0,.17,-2.87),this.group.add(r),this.padRing=new q(new Uo(.34,.035,8,40),_p(`#29f0ff`,2.4)),this.padRing.rotation.x=Math.PI/2,this.padRing.position.set(0,.335,-3.35),this.group.add(this.padRing);let i=new q(new J(.06,.06,.03,16),_p(`#7cff3a`,2));i.position.set(.58,.335,-3.05),this.group.add(i);let a=new q(new Wo(new Oa([T_(0,.15,-3.85),T_(.3,.03,-4.2),T_(-.2,.03,-4.4),T_(0,.1,-4.44)]),20,.035,6),Z(`#20202a`));this.group.add(a);let o=new W,s=new q(Q(.55,.09,.3,.04,2),Z(`#3a3f5c`));o.add(s),[`#ff4d4d`,`#ffd23f`,`#3dd8ff`,`#7cff3a`].forEach((e,t)=>{let n=new q(new J(.025,.025,.03,10),Z(e));n.position.set(.15+t%2*.05,.05,t<2?-.04:.04),o.add(n)}),o.rotation.y=.5,this.deco(o,-1.3,.06,.9)}buildBed(){this.box([-5.6,.55,-2.9],[2.6,.55,4.8],{color:`#b07a4e`,rounded:.06,camBlock:!0});let e=xp(256,256,(e,t,n)=>{e.fillStyle=`#2f7de1`,e.fillRect(0,0,t,n),e.fillStyle=`#ffffff`;for(let r=0;r<n;r+=64)for(let n=r/64%2*32;n<t;n+=64)e.beginPath(),e.arc(n+16,r+16,8,0,Math.PI*2),e.fill();e.fillStyle=`#ffd23f`,e.font=`bold 44px sans-serif`,e.fillText(`9`,96,150)},{repeat:[2,2]}),t=this.box([-5.6,1,-2.9],[2.5,.45,4.7],{mat:Z(`#ffffff`,{map:e}),rounded:.15}).userData.collider;t.bounce=3.2,t.color=`#3d8bff`,this.box([-5.6,1.28,-4.75],[1.9,.28,.75],{color:`#fff6e8`,rounded:.13,collide:!1}),this.box([-5.6,2,-5.38],[2.7,2,.16],{color:`#8f5c3c`,rounded:.06,camBlock:!0});let n=new q(new la(.06,.8,1.1),Z(`#ffffff`));n.position.set(-6.95,3.15,-1.6),this.group.add(n);let r=new q(new la(.07,.3,.42),Z(`#ff3d3d`));r.position.set(-6.93,3.05,-1.6),this.group.add(r);let i=new q(new Uo(.24,.022,8,24),Z(`#ff5a1f`));i.rotation.x=Math.PI/2,i.position.set(-6.65,2.85,-1.6),this.group.add(i);let a=new q(new J(.24,.16,.3,12,2,!0),new qr({color:`#ffffff`,wireframe:!0}));a.position.set(-6.65,2.7,-1.6),this.group.add(a),this.box([-6.65,2.4,.4],[.7,.08,1.4],{color:`#ffffff`,camBlock:!1}),this.nuggetLine([-6.6,2.75,0],[-6.6,2.75,.8],2)}buildDesk(){this.box([5.9,1.25,-1.6],[2,.12,4],{color:`#cf9458`,rounded:.04,camBlock:!0});for(let[e,t]of[[5.05,-3.45],[6.75,-3.45],[5.05,.25],[6.75,.25]])this.box([e,1.13,t],[.12,1.13,.12],{color:`#a8724a`});this.box([4.2,.72,-1.6],[.95,.1,.95],{color:`#ff6b6b`,rounded:.04}),this.box([3.76,1.55,-1.6],[.1,.85,.95],{color:`#ff6b6b`,rounded:.04});for(let[e,t]of[[3.8,-2],[4.6,-2],[3.8,-1.2],[4.6,-1.2]])this.box([e,.67,t],[.07,.67,.07],{color:`#b03a3a`});let e=new W,t=new q(Q(.6,.48,.45,.04,2),Z(`#e8282b`));t.position.y=.24;let n=new q(new la(.61,.09,.46),Z(`#ffd23f`));n.position.y=.33,e.add(t,n);let r=yg(.11,.18,4,2);for(let t=0;t<5;t++){let n=new q(r,Z(`#e0a03a`));n.position.set(-.2+t*.1,.5+t%2*.04,(t%3-1)*.08),n.rotation.set(t,t*2,0),e.add(n)}this.deco(e,6.3,1.25,-1.2);let i=new W,a=new q(new J(.18,.2,.05,20),Z(`#3dd8ff`)),o=new q(new J(.025,.025,.8,8),Z(`#3dd8ff`));o.position.set(0,.4,0),o.rotation.z=.3;let s=new q(new fa(.22,.25,20,1,!0),Z(`#3dd8ff`,{side:2}));s.position.set(-.15,.8,0),s.rotation.z=.5;let c=new q(new Ho(.07,12,8),_p(`#fff3c4`,2.5));if(c.position.set(-.19,.72,0),i.add(a,o,s,c),this.deco(i,6.45,1.25,-3.2),tf.extraLights){let e=new sc(`#ffd9a0`,4,6,1.5);e.position.set(6.1,1.9,-3.1),this.group.add(e)}this.box([5.6,1.27,-.4],[.55,.02,.42],{color:`#fff7c2`,collide:!1});let l=new q(new J(.11,.1,.3,16),Z(`#ff8a1f`));l.position.set(6.5,1.4,0),this.group.add(l);let u=xp(256,256,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#0d0a3a`),r.addColorStop(1,`#4a2a7a`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#fff6c2`,e.beginPath(),e.arc(70,70,30,0,Math.PI*2),e.fill(),e.fillStyle=`#0d0a3a`,e.beginPath(),e.arc(82,62,26,0,Math.PI*2),e.fill(),e.fillStyle=`#ffffff`;for(let r=0;r<40;r++)e.fillRect(r*97%t,r*61%n,2,2)}),d=new q(new Bo(2.6,1.8),new qr({map:u}));d.position.set(6.98,3.2,-1.6),d.rotation.y=-Math.PI/2,this.group.add(d);let f=Z(`#ffffff`);for(let[e,t]of[[4.13,.1],[2.27,.1]]){let n=new q(new la(.06,t,2.8),f);n.position.set(6.96,e,-1.6),this.group.add(n)}let p=new q(new la(.06,1.9,.08),f);p.position.set(6.96,3.2,-1.6),this.group.add(p),this.nugget(5.4,1.65,-2)}buildShelf(){let e=Object.keys(Qh),t=this.game.save,n=e.filter(e=>t.hasFigurine(e)).sort(()=>Math.random()-.5);this.friendIds=n.slice(0,5),this.box([4.55,2.5,-5.28],[4.1+.3,.07,.42],{color:`#ffffff`,collide:!1}),this.box([4.55,3.35,-5.28],[4.1+.3,.07,.42],{color:`#ffffff`,collide:!1}),e.forEach((e,n)=>{let r=n<8?0:1,i=r===0?n:n-8,a=r===0?8:7,o=2.65+i*3.8/(a-1),s=r===0?2.5:3.35;if(!this.friendIds.includes(e)){if(t.hasFigurine(e)){let t=vg(Qh[e],.5);t.rotation.y=(Math.random()-.5)*.4,this.deco(t,o,s,-5.25)}else{let e=xp(64,64,e=>{e.fillStyle=`rgba(60,40,120,0.7)`,e.fillRect(0,0,64,64),e.fillStyle=`#ffffff`,e.font=`bold 48px sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`?`,32,36)}),t=new q(new la(.3,.4,.3),new qr({map:e,transparent:!0,opacity:.75}));t.position.set(o,s+.24,-5.25),this.group.add(t)}}});let r=xp(512,96,(e,n,r)=>{e.fillStyle=`#ffd23f`,e.fillRect(0,0,n,r),e.fillStyle=`#1b1340`,e.font=`900 52px "Lilita One", sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`RESCUED: ${t.data.figurines.length} / 15`,n/2,r/2+2)}),i=new q(new Bo(2.4,.45),new qr({map:r}));i.position.set(4.55,4.05,-5.47),this.group.add(i)}buildToys(){this.ball(-4.6,.42,4,{radius:.42}),this.ball(-1.6,.3,3.4,{radius:.3,mesh:Dh(.3),bouncy:!0});let e=[`#ff4d4d`,`#ffd23f`,`#3dd8ff`,`#7cff3a`,`#b44bff`],t=0;for(let n=0;n<3;n++)for(let r=0;r<3-n;r++){let i=kh(.5,e[t++%e.length]);this.deco(i,5.3+r*.5+n*.25,.25+n*.5,4.4)}this.box([5.8,1.5,4.4],[1.5,1.5,.5],{collide:!0,cast:!1,camBlock:!1}).visible=!1,this.box([-3.4,.85,4.8],[1.6,.85,1],{color:`#ff8a1f`,rounded:.08}),this.box([-3.4,.9,4.8],[1.66,.08,1.06],{color:`#e6731a`,collide:!1}),this.nugget(-3.4,1.25,4.8)}buildPosters(){let e=(e,t,n,r,i,a,o)=>{let s=xp(256,Math.round(256*a/i),o),c=new q(new Bo(i,a),new qr({map:s}));c.position.set(e,t,n),c.rotation.y=r,this.group.add(c)};e(-2.6,3.4,-5.47,0,1.3,1.8,(e,t,n)=>{e.fillStyle=`#1b5e20`,e.fillRect(0,0,t,n),e.strokeStyle=`#ffffff`,e.lineWidth=4,e.strokeRect(14,14,t-28,n-28),e.beginPath(),e.arc(t/2,n*.62,40,0,Math.PI*2),e.stroke(),e.fillStyle=`#ffd23f`,e.font=`900 150px "Lilita One", sans-serif`,e.textAlign=`center`,e.fillText(`9`,t/2,n*.5),e.fillStyle=`#ffffff`,e.font=`900 38px "Lilita One", sans-serif`,e.fillText(`GOAL!`,t/2,n*.88)}),e(-6.98,3.4,2.6,Math.PI/2,1.4,1.8,(e,t,n)=>{e.fillStyle=`#1a1440`,e.fillRect(0,0,t,n),e.fillStyle=`#ffffff`;for(let r=0;r<40;r++)e.fillRect(r*53%t,r*31%n,2,2);e.fillStyle=`#ffb02e`,e.beginPath(),e.ellipse(t/2,n*.45,70,50,.3,0,Math.PI*2),e.fill(),e.fillStyle=`#ffd23f`,e.font=`900 34px "Lilita One", sans-serif`,e.textAlign=`center`,e.fillText(`NUGGET`,t/2,n*.78),e.fillText(`PLANET`,t/2,n*.9)})}buildCozy(){let e=.4;this.train={R:3,cx:0,cz:e,angle:0,cars:[],bumpCool:0,puff:0};let t=Z(`#b8bfd0`,{roughness:.3});for(let n of[2.89,3.11]){let r=new q(new Uo(n,.018,6,96),t);r.rotation.x=Math.PI/2,r.position.set(0,.05,e),r.receiveShadow=!0,this.group.add(r)}let n=new Ai(Q(.36,.03,.08,.01,1),Z(`#8a5a3a`,{kind:`matte`}),60),r=new U,i=new Nt;for(let t=0;t<60;t++){let a=t/60*Math.PI*2;i.setFromAxisAngle(new V(0,1,0),-a),r.compose(new V(0+Math.cos(a)*3,.035,e+Math.sin(a)*3),i,new V(1,1,1)),n.setMatrixAt(t,r)}n.receiveShadow=!0,this.group.add(n);let a=(e,t)=>{let n=new W,r=new q(Q(.55,.26,.34,.06,2),Z(t));r.position.y=.21,n.add(r);for(let e of[-.17,.17])for(let t of[-.18,.18]){let r=new q(Cp(.075,.075,.05,.015,14),Z(`#2a2a36`));r.rotation.x=Math.PI/2,r.position.set(e,.09,t),n.add(r)}if(e){let e=new q(Cp(.13,.13,.4,.03,16),Z(`#ff3d3d`));e.rotation.z=Math.PI/2,e.position.set(.12,.42,0),n.add(e);let t=new q(Q(.2,.26,.32,.05,2),Z(`#1f7cff`));t.position.set(-.16,.5,0),n.add(t);let r=new q(Cp(.05,.07,.16,.02,12),Z(`#2a2a36`));r.position.set(.24,.6,0),n.add(r);let i=new q(new Ho(.04,10,8),_p(`#fff2b0`,2.5));i.position.set(.33,.42,0),n.add(i),n.userData.chimney=r}else{let e=[`#ffd23f`,`#5bd45b`,`#3dd8ff`,`#ff7ac8`];for(let r=0;r<3;r++){let i=new q(Q(.14,.14,.14,.03,1),Z(e[(r+t.length)%4]));i.position.set(-.14+r*.14,.41+r%2*.05,r%2?.06:-.05),i.rotation.y=r*.5,n.add(i)}}return n.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),this.group.add(n),n};this.train.cars.push(a(!0));for(let e of[`#ffb21e`,`#7a5cff`,`#3fae49`])this.train.cars.push(a(!1,e));this.addObject({update:(e,t)=>this.updateTrain(e,t)});let o=new Ho(.06,10,8),s=[`#ffd23f`,`#ff7ac8`,`#7ad7ff`,`#9cff7a`,`#ffb36b`],c=[[T_(-6.9,4.9,-5.3),T_(6.9,4.9,-5.3)],[T_(-6.9,4.9,-5.3),T_(-6.9,4.9,4.5)],[T_(6.9,4.9,-5.3),T_(6.9,4.9,-3.2)]];this.bulbs=[];let l=Z(`#3a3550`,{kind:`matte`});for(let[e,t]of c){let n=e.distanceTo(t),r=Math.floor(n/.55),i=[];for(let a=0;a<=r;a++){let c=a/r,l=e.clone().lerp(t,c);l.y-=Math.sin(c*n/2.2%1*Math.PI)*.3,i.push(l);let u=_p(s[a%s.length],1.8).clone(),d=new q(o,u);d.position.copy(l).add(T_(0,-.07,0)),d.userData.base=u.color.clone(),d.userData.phase=Math.random()*6,this.group.add(d),this.bulbs.push(d)}let a=new q(new Wo(new Oa(i),i.length*4,.012,4,!1),l);this.group.add(a)}let u=new qr({color:`#7f95ff`,transparent:!0,opacity:.035,depthWrite:!1,blending:2,side:2}),d=new q(new J(1,1.9,6.2,24,1,!0),u),f=T_(6.9,3.2,-1.6),p=T_(2.8,0,.2);d.position.copy(f).add(p).multiplyScalar(.5),d.quaternion.setFromUnitVectors(T_(0,1,0),f.clone().sub(p).normalize()),d.raycast=()=>{},this.group.add(d),this.moonbeam=d;let m=new q(new da(1.8,32),new qr({color:`#7f95ff`,transparent:!0,opacity:.1,depthWrite:!1,blending:2}));m.rotation.x=-Math.PI/2,m.position.set(2.7,.03,.25),m.scale.set(1.3,.8,1),this.group.add(m)}updateTrain(e,t){let n=this.train;n.angle+=e*.32,n.bumpCool-=e,n.cars.forEach((e,r)=>{let i=n.angle-r*.21,a=n.cx+Math.cos(i)*n.R,o=n.cz+Math.sin(i)*n.R;e.position.set(a,Math.abs(Math.sin(t*9+r))*.01,o),e.rotation.y=-i-Math.PI/2;let s=this.player;if(n.bumpCool<=0&&s.pos.y<.6&&Math.hypot(s.pos.x-a,s.pos.z-o)<.55&&this.game.state===`playing`){n.bumpCool=.8;let e=new V(s.pos.x-a,0,s.pos.z-o).normalize();s.vel.x=e.x*6,s.vel.z=e.z*6,s.bounce(1.2),this.game.audio.play(`ballBounce`,{strength:.6}),n.toasted||(n.toasted=!0,this.game.ui.toast(`🚂 Choo choo!`,1.2))}for(let t of this.toys)Math.hypot(t.pos.x-a,t.pos.z-o)<.45&&t.pos.y<.8&&t.launch(e.position,.8);for(let e of this.friends)Math.hypot(e.pos.x-a,e.pos.z-o)<.5&&e.pos.y<.3&&(e.jump(4),e.push.set(e.pos.x-a,0,e.pos.z-o).setLength(2.5))}),n.puff-=e;let r=n.cars[0].userData.chimney;n.puff<=0&&r&&(n.puff=.35,this.game.particles.dust(r.getWorldPosition(new V).add(T_(0,.12,0)),1,`#f4f2ff`));for(let e of this.bulbs)e.material.color.copy(e.userData.base).multiplyScalar(.75+.35*Math.sin(t*2.2+e.userData.phase))}setupTitleCamera(){this.game.cameraRig.setOrbit(T_(0,1.1,-.5),6.5,2.6),this.game.player.reset(this.spawn,Math.PI*.1)}onEnter(e){if(this.game.state!==`playing`||e.ending)return;let t=this.game.save;if(e.from!==`console`&&(e.firstTime||t.data.completed.length===0)&&this.game.after(1.2,()=>this.game.ui.toast(`Hop on the <b>GAME CONSOLE</b> to pick a world — or walk to the glowing <b>NUGGET BOX</b> portal on the desk!`,5)),e.from&&e.from!==`console`){let n=$h.findIndex(t=>t.id===e.from),r=n>=0?$h[n+1]:null;r&&t.isUnlocked(r.id)&&this.game.after(.8,()=>this.game.ui.toast(`🔓 <b>${r.name}</b> is open!`,4))}}onSpin(e,t){for(let n of this.friends)Math.hypot(n.pos.x-e.x,n.pos.z-e.z)<t+.4&&Math.abs(n.pos.y-e.y)<1.5&&n.react(e,!0)}onPound(e,t){for(let n of this.friends){let r=Math.hypot(n.pos.x-e.x,n.pos.z-e.z);r<t+3&&n.jump(5.5-r*.5)}}onUpdate(e,t){for(let n of this.friends)n.update(e,t);this.tvMat.uniforms.time.value=t,this.tvLight.intensity=5+Math.sin(t*20)*1+(Math.random()<.05?4:0),this.padRing.scale.setScalar(1+Math.sin(t*3)*.06);let n=null;for(let r of this.portals){let i=r.update(e,t);i&&(n=i)}if(this.game.state!==`playing`){this.game.ui.prompt(null);return}let r=this.player.pos;Math.hypot(r.x,r.z+3.35)<1.3&&r.y<1.5&&(n=`<span class="key">${this.game.input.label(`action`)}</span> Choose a World`,this.game.input.pressed(`action`)&&!this.game.paused&&this.game.openWorldSelect()),this.game.ui.prompt(n)}};function D_(){let e=new W,t=[],n=3.2;for(let e=-3.2;e<=n;e+=.8)for(let r=-3.2;r<=n;r+=.8)for(let i=-3.2;i<=n;i+=.8){let a=Math.hypot(e,r*1.1,i);a<n&&a>1.9000000000000001&&t.push(new V(e,r,i))}let r=new Ai(new la(.78,.78,.78),gp({color:`#ffffff`}),t.length);r.castShadow=!0;let i=new G;t.forEach((e,t)=>r.setColorAt(t,i.setHSL(.8+Math.random()*.15,.9,.55))),e.add(r);let a=new W,o=Z(`#ffffff`),s=Z(`#120818`);for(let e of[-1,1]){let t=new q(new la(1.4,1.6,.4),o);t.position.set(e*1.1,.7,3.05);let n=new q(new la(.6,.7,.2),s);n.position.set(-e*.2,-.1,.25),t.add(n);let r=new q(new la(1.5,.35,.3),s);r.position.set(0,1,.1),r.rotation.z=e*.35,t.add(r),a.add(t)}let c=new q(new la(2.6,.9,.3),s);c.position.set(0,-1.1,3),a.add(c);for(let e=0;e<5;e++){let t=new q(new la(.35,.4,.2),o);t.position.set(-1+e*.5,-.85+e%2*-.4,3.15),a.add(t)}e.add(a);let l=new kn;return{group:e,body:r,face:a,pts:t,mouth:c,animate(e,n=0){let o=e*.15%1;for(let a=0;a<t.length;a++){let s=t[a],c=Math.sin(e*13+a*7.1)>.92-n*.3?.5+n:0;l.position.set(s.x+c*Math.sin(a),s.y+Math.sin(e*3+s.x)*.1,s.z),l.rotation.set(0,0,0),l.scale.setScalar(n>.5?.7+Math.random()*.6:1),l.updateMatrix(),r.setMatrixAt(a,l.matrix),(a+Math.floor(e*20))%9==0&&r.setColorAt(a,i.setHSL((o+Math.random()*.25)%1,.9,.55))}r.instanceMatrix.needsUpdate=!0,r.instanceColor.needsUpdate=!0,a.position.x=Math.sin(e*31)>.9?.3:0,c.scale.y=1+Math.max(0,Math.sin(e*18))*n*.8}}}var O_=class extends d_{constructor(e,t){super(e,t),this.killY=-999,this.isHub=!0,this.spins=[],this.shadowFocus=new V(0,0,-4)}build(){this.buildSpace(),this.buildPlanets()}makePlanet(e){return{nugget:()=>this.nuggetPlanet(),stadium:()=>this.soccerPlanet(),hoop:()=>this.hoopPlanet(),block:()=>this.blockPlanet(),core:()=>this.corePlanet()}[e]()}buildSpace(e=new V(3,12,-36)){this.glitchBaseY=e.y,this.setupEnvironment({skyTop:`#07031c`,skyMid:`#3b1a78`,skyBottom:`#12062e`,fog:`#2a1260`,fogNear:60,fogFar:220,sun:`#ffe9d6`,sunIntensity:1.7,hemiSky:`#c9b8ff`,hemiGround:`#3a1060`,hemiIntensity:.9,sunDir:[-.6,.8,.7],clouds:.55,cloudColor:`#8a4cff`,stars:1,sunSize:0,rim:`#ff3d9a`,rimIntensity:1.1,envIntensity:.6});let t=new uc(`#29f0ff`,.7);t.position.set(30,10,-40),this.group.add(t);let n=this.sun.shadow.camera;n.left=-24,n.right=24,n.top=18,n.bottom=-18,n.updateProjectionMatrix(),this.spawn.set(0,-60,80),this.invisibleWall([0,-60,80],[6,2,6]),this.glitch=D_(),this.glitch.group.scale.setScalar(2.3),this.glitch.group.position.copy(e),this.glitch.group.rotation.y=-.08,this.group.add(this.glitch.group);let r=new q(new Vo(9.5,10.6,64),_p(`#ff2e9a`,1.6));r.position.copy(e).add(new V(0,0,-2)),this.group.add(r),this.halo=r,this.nuggetStream(),this.glitchShards(),this.ambient({colors:[`#ff7ad9`,`#7ad7ff`,`#ffe08a`,`#ffffff`],count:220,spread:46,rise:.25,drift:.4,size:.16,glow:1.8})}buildPlanets(){let e=(e,t,n,r,i,a,o=1)=>{r.position.set(e,t,n),r.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),this.group.add(r),this.spins.push({obj:r,spin:i,base:t,phase:Math.random()*6}),a&&this.cage(a,e+o*4.2,t+2.6,n+1.5)};e(-4,4.2,-5,this.nuggetPlanet(),.12,`teddy`,-1),e(-1.5,-4,4,this.soccerPlanet(),-.18,`rex`,-1),e(11.5,6.2,-10,this.hoopPlanet(),.1,`bananas`,1),e(8,-3.6,3,this.blockPlanet(),.16,`whiskers`,1),e(16,-.5,-4,this.corePlanet(),-.2,`sparkle`,-1)}nuggetPlanet(){let e=new W;e.add(new q(yg(3,.12,3,4),Z(`#e3a43c`,{roughness:.7})));for(let t=0;t<7;t++){let n=xh(2.4,.35),r=new V(Math.cos(t*2.4),.6+Math.sin(t*1.7)*.5,Math.sin(t*2.4)).normalize();n.position.copy(r).multiplyScalar(2.6),n.quaternion.setFromUnitVectors(new V(0,1,0),r),e.add(n)}let t=new q(new Uo(4.4,.32,12,64),Z(`#d8140c`,{roughness:.15}));return t.rotation.set(Math.PI/2-.35,0,.2),e.add(t),e}soccerPlanet(){let e=new W;e.add(Th(2.6));let t=new q(new Uo(3.9,.5,6,64),Z(`#4cc257`,{kind:`matte`}));t.scale.z=.25,t.rotation.set(Math.PI/2+.3,0,-.2),e.add(t);let n=Z(`#ffffff`),r=new W;for(let e of[-.8,.8]){let t=new q(Q(.14,1,.14,.05,1),n);t.position.set(e,.5,0),r.add(t)}let i=new q(Q(1.74,.14,.14,.05,1),n);return i.position.y=1,r.add(i),r.position.y=2.5,e.add(r),e}hoopPlanet(){let e=new W;e.add(Dh(2.5));let t=[`#5b3fa0`,`#7a4fc8`,`#3d2a78`,`#ff7a5c`];for(let n=0;n<14;n++){let r=n/14*Math.PI*2,i=.8+n*37%10/6,a=new q(Q(.6,i,.6,.08,1),Z(t[n%t.length]));a.position.set(Math.cos(r)*2.35,0,Math.sin(r)*2.35),a.lookAt(0,0,0),a.rotateX(Math.PI/2),a.translateY(i/2-.1),e.add(a)}let n=new q(new Uo(.55,.06,8,24),Z(`#ff6a1a`));n.rotation.x=Math.PI/2,n.position.set(0,3.4,.5);let r=new q(Q(1.6,1.1,.12,.05,1),Z(`#ffffff`));r.position.set(0,3.9,-.1);let i=new q(new J(.08,.08,1.4,8),Z(`#cfd6e6`));return i.position.set(0,3,-.2),e.add(n,r,i),e}blockPlanet(){let e=new W,t=3.6;e.add(new q(Q(t,t,t,.25,2),Z(`#5bd45b`)));let n=Cp(.38,.38,.22,.06,16),r=Z(`#5bd45b`);for(let i=0;i<3;i++)for(let a=0;a<3;a++){let o=new q(n,r);o.position.set(-1.2+t/3*i,1.9000000000000001,-1.2+t/3*a),e.add(o)}let i=new q(Q(.4,.9,.4,.06,1),Z(`#8a5a3a`));i.position.set(.9,2.35,.6);let a=new q(Q(1.2,1.1,1.2,.15,2),Z(`#2f9a3a`));a.position.set(.9,3.3,.6),e.add(i,a);let o=[`#ff4d4d`,`#ffd23f`,`#3dd8ff`];for(let t=0;t<3;t++){let n=new q(Q(.8,.5,.8,.08,2),Z(o[t]));n.position.set(-2.8+t*.4,1.4-t*1.6,2.2-t*.6),n.rotation.set(t*.7,t*.5,t*.3),e.add(n)}return e.rotation.set(.35,.5,.15),e}corePlanet(){let e=new W,t=new q(new zo(2.6,0),Z(`#1d0b3a`,{emissive:`#ff2e9a`,emissiveIntensity:.35,roughness:.15}));t.scale.y=1.35,e.add(t);let n=new q(new zo(1.2,0),_p(`#29f0ff`,1.8));e.add(n);for(let t=0;t<2;t++){let n=new q(new Uo(3.6+t*.8,.07,6,64),_p(t?`#ff2e9a`:`#29f0ff`,1.6));n.rotation.set(Math.PI/2+(t?.5:-.4),0,t?.3:-.2),e.add(n)}return e}cage(e,t,n,r){let i=new W,a=vg(Qh[e],1.15);a.position.y=-.6,i.add(a);let o=new Yi(new va(new la(1.6,1.8,1.6)),new Li({color:new G(`#ff2e9a`).multiplyScalar(2)}));i.add(o);let s=new q(new la(1.6,1.8,1.6),new qr({color:`#ff2e9a`,transparent:!0,opacity:.12,depthWrite:!1}));i.add(s),i.position.set(t,n,r),this.group.add(i),this.spins.push({obj:i,spin:.35,base:n,phase:Math.random()*6,cage:o})}nuggetStream(){let e=tf.high?46:22,t=new Ai(yg(.42,.16,2,2),Z(`#e8a514`,{emissive:`#ff9a00`,emissiveIntensity:.3,roughness:.55}),e);t.castShadow=!0,this.group.add(t),this.stream={mesh:t,count:e,dummy:new kn}}glitchShards(){let e=tf.high?60:26,t=[_p(`#ff2e9a`,1.4),_p(`#29f0ff`,1.4),_p(`#b44bff`,1.3)];this.shards=[];for(let n=0;n<e;n++){let e=new q(Q(.5,.5,.5,.05,1),t[n%3]),r=.4+Math.random()*1.2;e.scale.setScalar(r),e.position.set((Math.random()-.5)*70,(Math.random()-.5)*34+3,-40+Math.random()*40),e.userData.v=new V((Math.random()-.5)*.4,.2+Math.random()*.5,0),e.userData.r=new V(Math.random(),Math.random(),0).multiplyScalar(1.2),this.group.add(e),this.shards.push(e)}}setupTitleCamera(){this.camT=0,this.placeCamera(0)}placeCamera(e){let t=new V(3+Math.sin(e*.07)*4,4+Math.sin(e*.11)*1.2,30+Math.sin(e*.05)*2),n=new V(4+Math.sin(e*.06)*1.5,2.5,-6),r=this.game.camera.aspect<1;r&&t.set(t.x+2,t.y+5,t.z+16),this.game.cameraRig.setShot(t,n,r?72:46)}onEnter(){this.game.player.hidden=!0}onUpdate(e,t){this.glitch.animate(t,.15+Math.max(0,Math.sin(t*.4))*.25),this.glitch.group.position.y=this.glitchBaseY+Math.sin(t*.5)*.6,this.halo.material.color.setHSL((.9+Math.sin(t*.3)*.05)%1,1,.5+Math.sin(t*2)*.05).multiplyScalar(1.6);for(let n of this.spins)n.obj.rotation.y+=n.spin*e,n.obj.position.y=n.base+Math.sin(t*.6+n.phase)*.5,n.cage&&n.cage.material.color.setHSL(.92+Math.sin(t*3+n.phase)*.03,1,.55).multiplyScalar(2);let{mesh:n,count:r,dummy:i}=this.stream;for(let e=0;e<r;e++){let a=(t*.018+e/r)%1,o=-40+a*80;i.position.set(o,-6+Math.sin(a*Math.PI*2+1)*4+Math.sin(e*12.9)*1.2,6+Math.cos(a*Math.PI*1.5)*6+Math.sin(e*7.3)*2),i.rotation.set(t*.8+e,t*1.1+e*2,0),i.scale.setScalar(.8+e%5*.12),i.updateMatrix(),n.setMatrixAt(e,i.matrix)}n.instanceMatrix.needsUpdate=!0;for(let t of this.shards)t.position.addScaledVector(t.userData.v,e),t.rotation.x+=t.userData.r.x*e,t.rotation.y+=t.userData.r.y*e,t.position.y>22&&(t.position.y=-16);this.game.state===`title`&&this.game.cameraRig.mode===`shot`&&(this.camT=(this.camT||0)+e,this.placeCamera(this.camT))}dispose(){super.dispose(),this.game.player.hidden=!1}},k_=15,A_=class extends O_{build(){this.buildSpace(new V(74,14,-42));let e=this.game.save;this.planets=$h.map((t,n)=>{let r=new V(n*k_,Math.sin(n*1.4)*2.2,-Math.abs(n-2)*2.5),i=new W;i.position.copy(r),this.group.add(i);let a=this.makePlanet(t.id);a.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),i.add(a);let o=e.isUnlocked(t.id),s=new q(new Uo(5.2,.05,6,80),_p(t.color,1.6));s.rotation.x=Math.PI/2,s.position.y=-3.2,i.add(s);let c=null;o||(c=new Yi(new va(new Lo(4.6,1)),new Li({color:new G(`#ff2e9a`).multiplyScalar(2)})),i.add(c),a.traverse(e=>{e.isMesh&&e.material&&e.material.color&&!Array.isArray(e.material)&&(e.material=e.material.clone(),e.material.color.multiplyScalar(.35))}));let l=new W;return i.add(l),t.figurines.forEach((t,n)=>{let r=new W,i=e.hasFigurine(t),a=vg(Qh[t],1.1);a.position.y=-.55,r.add(a),i||(r.add(new Yi(new va(new la(1.4,1.5,1.4)),new Li({color:new G(`#ff2e9a`).multiplyScalar(2)}))),a.traverse(e=>{e.isMesh&&e.material&&e.material.color&&!Array.isArray(e.material)&&(e.material=e.material.clone(),e.material.color.multiplyScalar(.3))}));let o=n/3*Math.PI*2;r.position.set(Math.cos(o)*5.2,-1.6+Math.sin(o*2)*.6,Math.sin(o)*5.2),r.userData.found=i,l.add(r)}),this.spins.push({obj:a,spin:.15+n*.02,base:0,phase:n}),{w:t,i:n,holder:i,planet:a,ring:s,cage:c,orbit:l,open:o,base:r}});let t=[];for(let e=0;e<this.planets.length-1;e++){let n=this.planets[e].base,r=this.planets[e+1].base;for(let e=.22;e<.8;e+=.07)t.push(n.clone().lerp(r,e).add(new V(0,Math.sin(e*Math.PI)*1.5-1,0)))}let n=new Ai(new Ho(.12,8,6),_p(`#ffe08a`,1.6),t.length),r=new U;t.forEach((e,t)=>n.setMatrixAt(t,r.makeTranslation(e.x,e.y,e.z))),this.group.add(n);let i=0;$h.forEach((t,n)=>{e.isUnlocked(t.id)&&(i=n)});let a=$h.findIndex(t=>e.isUnlocked(t.id)&&!e.isCompleted(t.id));a>=0&&(i=a),this.sel=i,this.camPos=new V,this.camLook=new V,this.snapCam=!0}onEnter(){super.onEnter(),this.game.ui.mode=`map`,this.ui=document.getElementById(`map-ui`),this.ui.classList.remove(`hidden`);let e=(e,t)=>{document.getElementById(e).onclick=e=>{e.currentTarget.blur(),t()}};e(`map-prev`,()=>this.step(-1)),e(`map-next`,()=>this.step(1)),e(`map-play`,()=>this.play()),e(`map-back`,()=>this.back()),this.game.ui.updateHints(),this.renderCard()}step(e){let t=Mt.clamp(this.sel+e,0,this.planets.length-1);t===this.sel?this.game.audio.play(`menuBack`):(this.sel=t,this.game.audio.play(`menuMove`),this.game.audio.play(`whoosh`),this.renderCard())}play(){let e=this.planets[this.sel];e.open?this.leaving||(this.leaving=!0,this.game.audio.play(`portal`),this.game.loadWorld(e.w.id)):(this.game.audio.play(`menuBack`),this.game.ui.toast(`🔒 Fix ${$h[this.sel-1].name} first!`,2))}back(){this.leaving||(this.leaving=!0,this.game.audio.play(`menuBack`),this.game.loadWorld(`bedroom`,{from:`console`}))}renderCard(){let e=this.planets[this.sel],t=e.w,n=this.game.save,r=n.data.medals[t.id],i=n.data.bestTimes[t.id],a=t.figurines.map(e=>`<span class="map-plush ${n.hasFigurine(e)?`found`:``}" title="${n.hasFigurine(e)?Qh[e].name:`???`}">${ng(`bear`)}</span>`).join(``),o=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`;document.getElementById(`map-card`).innerHTML=`
      <div class="map-num" style="--accent:${t.color}">${this.sel+1}</div>
      <div class="map-info">
        <div class="map-name" style="--accent:${t.color}">${t.name}</div>
        <div class="map-blurb">${e.open?t.blurb:`Locked — fix <b>${$h[this.sel-1].name}</b> to open it!`}</div>
        <div class="chips">
          <span class="chip map-plushes">${a}</span>
          <span class="chip">${ng(`sparkle`)} ${t.power}</span>
          ${r?`<span class="chip">${ng(`star`)} ${r.toUpperCase()} · ${o(i)}</span>`:n.isCompleted(t.id)?`<span class="chip">${ng(`check`)} Cleared</span>`:``}
        </div>
      </div>`;let s=document.getElementById(`map-play`);s.classList.toggle(`locked`,!e.open),s.innerHTML=e.open?`${ng(`play`)} PLAY`:`${ng(`lock`)} LOCKED`,document.getElementById(`map-prev`).classList.toggle(`off`,this.sel===0),document.getElementById(`map-next`).classList.toggle(`off`,this.sel===this.planets.length-1)}onUpdate(e,t){super.onUpdate(e,t);let n=this.game;for(let n of this.planets){let r=n.i===this.sel,i=n.holder.scale.x+((r?1.08:.92)-n.holder.scale.x)*Math.min(1,e*6);n.holder.scale.setScalar(i),n.holder.position.y=n.base.y+Math.sin(t*.7+n.i)*.4,n.orbit.rotation.y+=e*(r?.5:.2),n.orbit.children.forEach((e,r)=>{e.rotation.y=-n.orbit.rotation.y+Math.sin(t*3+r)*.2,e.userData.found&&(e.position.y=-1.6+Math.abs(Math.sin(t*3+r))*.5)}),n.ring.material.color.set(n.w.color).multiplyScalar(r?2.2+Math.sin(t*4)*.4:.9),n.cage&&(n.cage.rotation.y+=e*.3,n.cage.rotation.x=Math.sin(t*.5)*.2)}let r=this.planets[this.sel].base,i=n.camera.aspect<1,a=r.clone().add(new V(-1.5,3.2,i?24:15.5)),o=r.clone().add(new V(0,i?-2.2:-.6,0));this.snapCam&&=(this.camPos.copy(a),this.camLook.copy(o),!1);let s=1-Math.exp(-e*3.2);if(this.camPos.lerp(a,s),this.camLook.lerp(o,s),n.cameraRig.setShot(this.camPos,this.camLook,i?62:48),n.state!==`map`||this.leaving)return;let c=n.input;c.pressed(`left`)&&this.step(-1),c.pressed(`right`)&&this.step(1),c.pressed(`confirm`)||c.pressed(`jump`)?this.play():(c.pressed(`back`)||c.pressed(`pause`))&&this.back()}dispose(){super.dispose(),this.ui&&this.ui.classList.add(`hidden`),this.game.ui.mode===`map`&&(this.game.ui.mode=null)}},j_=`modulepreload`,M_=function(e,t){return new URL(e,t).href},N_={},P_={},F_=function(e){return e.pathname.endsWith(`.css`)},I_=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},L_=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=M_(t,n);let r=s(t),i=F_(r);return I_(N_,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?P_[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:j_,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete P_[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(P_[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},R_={title:async()=>O_,map:async()=>A_,bedroom:async()=>E_,nugget:()=>L_(()=>import(`./nuggetPlanet-D3DCpVAZ.js`).then(e=>e.NuggetPlanet),[],import.meta.url),stadium:()=>L_(()=>import(`./stadium-0b2gEGyx.js`).then(e=>e.Stadium),[],import.meta.url),hoop:()=>L_(()=>import(`./hoopCity-Bc01JScl.js`).then(e=>e.HoopCity),[],import.meta.url),block:()=>L_(()=>import(`./blockZone-BuvpN1ib.js`).then(e=>e.BlockZone),[],import.meta.url),core:()=>L_(()=>import(`./glitchCore-BuM2eIWc.js`).then(e=>e.GlitchCore),[],import.meta.url)};function z_(){for(let e of Object.values(R_))e().catch(()=>{})}var B_={Jojo:{pitch:1.35,color:`#1f7cff`,text:`#ffffff`},"THE GLITCH":{pitch:.55,wave:`sawtooth`,color:`#ff2e9a`,text:`#ffffff`},"GLITCH KEEPER":{pitch:.65,wave:`sawtooth`,color:`#b44bff`,text:`#ffffff`},Mom:{pitch:1.15,color:`#ff5fa2`,text:`#ffffff`},Dad:{pitch:.85,color:`#3aa0ff`,text:`#ffffff`},default:{pitch:1,color:`#ffd23f`,text:`#1b1340`}},V_={linear:e=>e,inOut:e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,out:e=>1-(1-e)**3,in:e=>e*e*e},H_=(e,t)=>(typeof e==`function`&&(e=e(t)),e.isVector3?e.clone():new V(e[0],e[1],e[2])),U_=class{constructor(e,{shots:t,onEnd:n=null,skippable:r=!0,music:i=null,keepLocked:a=!1}){this.game=e,this.shots=t,this.onEnd=n,this.skippable=r,this.music=i,this.keepLocked=a,this.actors=[],this.vars={},this.index=-1,this.t=0,this.skipHold=0,this.done=!1}start(){let e=this.game;return this.prevState=e.state===`cutscene`?`playing`:e.state,e.state=`cutscene`,e.player.locked=!0,e.player.vel.x=0,e.player.vel.z=0,e.ui.cinema(!0),e.ui.prompt(null),this.music&&e.audio.playMusic(this.music),this.skippable&&e.ui.skipHint(!0,0,e.input.lastDevice===`gamepad`?`Hold A to skip`:`Hold Enter to skip`),this.next(),this}next(){let e=this.shots[this.index];if(e&&e.exit&&e.exit(this),this.index++,this.t=0,this.index>=this.shots.length)return this.finish();let t=this.shots[this.index];if(t.cam){let e=t.cam.from||t.cam.to,n=t.cam.to||t.cam.from;this.camFrom=[H_(e[0],this),H_(e[1],this)],this.camTo=[H_(n[0],this),H_(n[1],this)]}t.enter&&t.enter(this);let n=this.game.ui;t.say?n.dialog(t.say.who||null,t.say.text,B_[t.say.who]||B_.default):t.narrate?n.dialog(null,t.narrate,B_.default):t.keepDialog||n.dialog(null,null),t.title?n.titleCard(t.title):t.keepTitle||n.titleCard(null),t.shake&&this.game.cameraRig.shake(t.shake)}update(e){if(this.done)return;let t=this.game,n=this.shots[this.index];this.t+=e;let r=Math.min(1,this.t/n.dur);if(n.update&&n.update(this,this.t,r,e),!this.done){if(this.camFrom){let e=V_[n.ease||`inOut`](r),i=this.camFrom[0].clone().lerp(this.camTo[0],e),a=this.camFrom[1].clone().lerp(this.camTo[1],e);t.cameraRig.setShot(i,a,n.fov||null)}if(this.skippable){let n=t.input.down(`confirm`)||t.input.down(`jump`);if(this.skipHold=n?this.skipHold+e:Math.max(0,this.skipHold-e*2),t.ui.skipHint(!0,Math.min(1,this.skipHold/.7)),this.skipHold>.7)return this.skip()}this.t>=n.dur&&this.next()}}skip(){for(let e=this.index;e<this.shots.length;e++){let t=this.shots[e];e>this.index&&t.enter&&t.runOnSkip&&t.enter(this),t.exit&&t.exit(this)}this.index=this.shots.length,this.finish(!0)}finish(e=!1){if(this.done)return;this.done=!0;let t=this.game;for(let e of this.actors)e.parent&&e.parent.remove(e);t.ui.dialog(null,null),t.ui.titleCard(null),t.ui.skipHint(!1),t.ui.cinema(!1),t.cutscene===this&&(t.cutscene=null),t.state=this.prevState===`title`?`title`:`playing`,t.player.setPose(null),t.player.setExpression(`happy`),this.keepLocked||(t.player.locked=!1),t.cameraRig.follow(),t.cameraRig.snap(t.player.yaw+Math.PI);let n=X.camera.fov+(t.cameraRig.fovExtra||0);t.camera.fov!==n&&(t.camera.fov=n,t.camera.updateProjectionMatrix()),this.onEnd&&this.onEnd(e)}figure(e,t,n,r,i=0,a=2.6){let o=ph(Qh[e],a);return o.position.set(t,n,r),o.rotation.y=i,this.game.world.group.add(o),this.actors.push(o),o}add(e){return this.game.world.group.add(e),this.actors.push(e),e}beam(e,t,n=`#ff2e9a`){let r=new q(new J(.12,.12,e.distanceTo(t),8,1,!0),new qr({color:new G(n).multiplyScalar(2.5),transparent:!0,opacity:.9}));return r.position.copy(e).lerp(t,.5),r.lookAt(t),r.rotateX(Math.PI/2),this.add(r)}};function W_(e,t,n,r){return()=>{let i=e.player,a=Math.sin(i.yaw),o=Math.cos(i.yaw);return new V(i.pos.x+t*o+r*a,i.pos.y+n,i.pos.z-t*a+r*o)}}var $=(e,t,n)=>new V(e,t,n);function G_(){let e=new W,t=new q(Q(.34,.08,.18,.04,2),Z(`#3a3f5c`));return e.add(t),[`#ff4d4d`,`#ffd23f`,`#3dd8ff`].forEach((t,n)=>{let r=new q(new J(.018,.018,.03,8),Z(t));r.position.set(.08+n*.03,.05,n%2*.03),e.add(r)}),e}function K_(e,t){let n=e.world,r=e.player,i=n.anchors,a=i.seat.clone(),o=i.tv.clone(),s=i.console.clone(),c=$(0,2.3,-2.6),l=null,u=G_(),d=n.portals||[],f=e=>d.forEach(t=>t.group.scale.setScalar(Math.max(.001,e)));return new U_(e,{shots:[{dur:5,cam:{from:[$(4.6,3.4,4.6),$(0,1,-2.4)],to:[$(2.8,2.6,3.4),$(0,.9,-2.4)]},narrate:`It was the <b>best</b> game night EVER in Jojo's room...`,enter:()=>{r.reset(a,Math.PI),r.setPose(`sit`),r.setExpression(`happy`),r.rig.handSlot.add(u),u.position.set(.18,-.05,.12),f(.001)}},{dur:3.6,cam:{from:[$(.8,1.05,-2.5),$(0,.85,-.4)],to:[$(.45,1,-2),$(0,.9,-.4)]},say:{who:`Jojo`,text:`One more level and I beat my <b>high score!</b>`}},{dur:3,cam:{from:[$(0,1.5,-1.8),$(0,1.9,-5.1)],to:[$(0,1.8,-3.2),$(0,1.95,-5.1)]},narrate:`Then... <b>ZZZT! KRRZZZT!</b>`,enter:()=>{e.audio.stopMusic(),e.audio.play(`glitch`),e.post.glitch(2.8,.8),n.tvLight&&(n.tvLight.intensity=20)},update:()=>{Math.random()<.08&&e.audio.play(`glitch`),n.tvMat&&(n.tvMat.uniforms.time.value+=.3)},shake:.25},{dur:4.8,cam:{from:[$(.55,.55,.7),$(0,2,-3.6)],to:[$(.8,.5,1.3),$(0,2.2,-3)]},say:{who:`THE GLITCH`,text:`HA-HA-HA! Your game is <b>MINE</b> now!`},enter:t=>{e.audio.playMusic(`danger`),e.audio.play(`bossRoar`),e.cameraRig.shake(.6),l=D_(),l.group.position.copy(o),l.group.scale.setScalar(.02),t.add(l.group),r.setPose(`shock`),r.setExpression(`surprised`)},update:(t,n)=>{let r=1-(1-Math.min(1,n/1.5))**3;l.group.position.lerpVectors(o,c,r),l.group.scale.setScalar(.02+r*.38),l.group.rotation.y=Math.sin(n*2)*.3,l.animate(e.time,.6),Math.random()<.05&&e.post.glitch(.2,.7)}},{dur:5.2,cam:{from:[$(4.8,4,4.6),$(0,1,-1)],to:[$(-4.2,4.2,4.8),$(0,1,-1)]},say:{who:`THE GLITCH`,text:`I'm smashing your game into pieces... and taking your <b>stuffed animals</b> with me!`},enter:e=>{e.vars.zapped=d.map(()=>!1)},update:(t,n)=>{l.animate(e.time,.8),l.group.position.y=c.y+Math.sin(n*3)*.12,d.forEach((r,i)=>{let a=.3+i*.6,o=r.pos.clone().add($(0,r.radius*1.1,0));if(n>a&&!t.vars.zapped[i]){t.vars.zapped[i]=!0;let n=t.beam(l.group.position.clone(),o);e.after(.25,()=>{n.parent&&n.parent.remove(n)}),e.audio.play(`zap`),e.particles.glitch(o,14),e.cameraRig.shake(.15)}if(t.vars.zapped[i]){let e=Math.min(1,(n-a)/.4);r.group.scale.setScalar(Math.max(.001,e*(1+Math.sin(e*Math.PI)*.3)))}})},exit:()=>f(1)},{dur:4,cam:{from:[$(2.6,1.5,-1),$(0,.6,-3.35)],to:[$(1.9,1.2,-1.6),$(0,.5,-3.35)]},narrate:`The Glitch dove into the console... and hid Jojo's stuffed animals in the broken worlds!`,update:(t,n)=>{l.animate(e.time,1);let r=Math.min(1,n/1.2);l.group.position.lerpVectors(c,s,r*r),l.group.scale.setScalar(.4*(1-r)+.01),l.group.rotation.y+=.4,r>=1&&l.group.visible&&(l.group.visible=!1,e.audio.play(`breakWall`),e.post.glitch(.8,1),e.cameraRig.shake(.5),e.particles.glitch(s.clone().add($(0,.4,0)),30,.6))}},{dur:4.4,cam:{from:[$(.25,1.3,-3),$(0,1.25,-.4)],to:[$(.12,1.3,-2.3),$(0,1.3,-.4)]},say:{who:`Jojo`,text:`Nobody takes <b>MY</b> stuffed animals. Let's <b>GO!</b>`},enter:()=>{r.rig.handSlot.remove(u),r.setPose(`fist`),r.setExpression(`determined`),e.audio.playMusic(`title`),e.audio.play(`powerup`)},exit:()=>{r.rig.handSlot.remove(u)}},{dur:3.2,cam:{from:[$(0,1.6,-3.6),$(0,1,-.4)],to:[$(0,2.3,-4.4),$(0,1.2,-.4)]},title:{main:`JOJO<br><span style="font-size:.45em">vs.</span><br><span class="tc-glitch">THE GLITCH</span>`},enter:()=>{e.audio.play(`sting`),e.particles.confetti(a.clone().add($(0,2.2,0)),60),r.setPose(`wave`),r.setExpression(`happy`)}}],music:`story`,onEnd:()=>{r.rig.handSlot.remove(u),f(1),n.tvLight&&(n.tvLight.intensity=5),r.reset(n.spawn,n.spawnYaw),t&&t()}})}function q_(e,t){let n=e.world,r=n.def,i=n.introTarget||(n.pickups.find(e=>e.constructor.name===`Goal`)||{}).pos||n.spawn.clone().add($(0,0,-100)),a=n.spawn.clone(),o=(r.figurines||[]).map(e=>Qh[e].name),s=o.length===3?`<b>${o[0]}</b>, <b>${o[1]}</b> and <b>${o[2]}</b>`:o.join(`, `),c=$(Math.sin(n.spawnYaw),0,Math.cos(n.spawnYaw)),l=a.clone().addScaledVector(c,-9).add($(0,4,0));return new U_(e,{shots:[{dur:5,ease:`linear`,cam:{from:[i.clone().add($(30,28,22)),i.clone().add($(0,0,8))],to:[i.clone().add($(-22,22,28)),i.clone().add($(0,1,10))]},title:{main:r.name,sub:`Power-up: ${r.power}`},narrate:`The Glitch trapped ${s} somewhere in this world!`,enter:()=>{e.audio.play(`whoosh`)}},{dur:3.8,cam:{from:[a.clone().lerp(i,.35).add($(10,26,0)),a.clone().lerp(i,.2)],to:[l,a.clone().add($(0,1.3,0))]},narrate:`Find all <b>3 stuffed animals</b>, then reach the <b>golden trophy</b>!`,enter:()=>{e.audio.play(`whoosh`),e.player.setPose(`wave`)}}],onEnd:()=>{e.player.setPose(null),t&&t()}})}function J_(e,t,n){let r=e.player,i=Qh[t],a=null;return new U_(e,{shots:[{dur:2.6,cam:{from:[W_(e,.5,1.6,4.4),W_(e,0,1.6,0)],to:[W_(e,.25,1.5,3.6),W_(e,0,1.7,0)]},narrate:`You rescued <b>${i.name}</b>!`,enter:t=>{r.vel.set(0,0,0),r.setState(`victory`),r.setExpression(`happy`),a=t.add(vg(i,1)),a.position.copy(r.pos).add($(0,2.1,0)),e.audio.play(`figurine`),e.ui.banner(`RESCUED!<small>${i.name} is safe!</small>`,2.6),e.particles.confetti(r.pos.clone().add($(0,2.4,0)),50)},update:(e,t)=>{let n=Math.min(1,t/.4);a.scale.setScalar(n*(1+Math.sin(n*Math.PI)*.4)),a.rotation.y+=.08,a.position.y=r.pos.y+2.1+Math.sin(t*4)*.08}},{dur:1.5,cam:{from:[W_(e,.25,1.5,3.6),W_(e,0,1.8,0)],to:[W_(e,.2,2,4.6),W_(e,0,4.5,0)]},narrate:`${i.name} beamed home to Jojo's shelf!`,enter:()=>{e.audio.play(`portal`)},update:(t,n)=>{a.position.y+=n*.3,a.rotation.y+=.3,Math.random()<.6&&e.particles.speck(a.position.clone().add($((Math.random()-.5)*.6,Math.random(),(Math.random()-.5)*.6)),$(0,4,0),`#29f0ff`,.8,.12)}}],onEnd:()=>{r.setState(`normal`),n&&n()}})}function Y_(e,t,n){let r=t.position.clone();return new U_(e,{shots:[{dur:3.4,cam:{from:[r.clone().add($(4,2,9)),r.clone().add($(0,2.5,0))],to:[r.clone().add($(1.5,2.6,6.5)),r.clone().add($(0,3,0))]},say:{who:`GLITCH KEEPER`,text:`NOTHING gets past the <b>GLITCH KEEPER!</b>`},enter:()=>{e.audio.play(`bossRoar`),e.cameraRig.shake(.3)}},{dur:2.6,cam:{from:[W_(e,-.6,1.5,3.4),W_(e,0,1.3,0)],to:[W_(e,-.3,1.4,2.8),W_(e,0,1.3,0)]},say:{who:`Jojo`,text:`Watch THIS. Number 9 never misses!`},enter:()=>{e.player.setPose(`point`),e.player.setExpression(`determined`)}}],onEnd:n})}function X_(e,t,n){let r=t.center.clone();return new U_(e,{shots:[{dur:4,cam:{from:[r.clone().add($(10,2,16)),r.clone().add($(0,7,0))],to:[r.clone().add($(4,1.5,11)),r.clone().add($(0,7.5,0))]},say:{who:`THE GLITCH`,text:`YOU?! You fixed ALL my broken worlds?!`},enter:()=>{e.audio.play(`bossRoar`),e.cameraRig.shake(.6),e.post.glitch(.6,1)}},{dur:3.2,cam:{from:[r.clone().add($(-3,9,9)),r.clone().add($(0,7,0))],to:[r.clone().add($(-2,8,7.5)),r.clone().add($(0,7,0))]},say:{who:`THE GLITCH`,text:`Time to <b>DELETE</b> you, Jojo! HA-HA-HA!`},enter:()=>{e.audio.play(`glitch`)}},{dur:2.6,cam:{from:[W_(e,.6,1.5,3.4),W_(e,0,1.3,0)],to:[W_(e,.3,1.4,2.8),W_(e,0,1.3,0)]},say:{who:`Jojo`,text:`Game ON. Give me back my stuffed animals!`},enter:()=>{e.player.setPose(`fist`),e.player.setExpression(`determined`)}}],onEnd:n})}function Z_(e,t){let n=e.player,r=$(0,.02,.6),i=null;return new U_(e,{shots:[{dur:4.8,cam:{from:[$(0,3.4,5.2),$(0,1.1,0)],to:[$(0,2.6,4.2),$(0,1.1,0)]},narrate:`With The Glitch gone, the game was fixed... and every stuffed animal was home safe!`,enter:()=>{n.reset(r,0),n.setExpression(`happy`),n.setPose(`wave`),e.audio.playMusic(`credits`);for(let t=0;t<8;t++)e.after(t*.3,()=>e.particles.sparkle($(2.6+Math.random()*3.8,2.6+Math.random()*.9,-5.1),`#ffd23f`,10,3))}},{dur:3.4,cam:{from:[W_(e,.3,1.4,3.2),W_(e,0,1.2,0)],to:[W_(e,.15,1.35,2.7),W_(e,0,1.25,0)]},say:{who:`Jojo`,text:`We did it! <b>All my buddies</b> are back!`},enter:()=>{n.setPose(`fist`),n.setExpression(`determined`)}},{dur:3.2,cam:{from:[W_(e,-.4,1.35,3),W_(e,0,1.3,0)],to:[W_(e,-.2,1.35,2.5),W_(e,0,1.3,0)]},say:{who:`Jojo`,text:`You know what this calls for...`},enter:()=>{n.setPose(`point`),n.setExpression(`happy`)}},{dur:5.2,ease:`linear`,cam:{from:[$(3.6,2.3,4),$(0,.8,1)],to:[$(-3.6,2.5,4),$(0,.8,1)]},say:{who:`Jojo`,text:`<b>NUGGET PARTY!!!</b>`},enter:t=>{n.setPose(null),n.setState(`victory`),i=new W;let r=new q(new J(.75,.62,.08,32),Z(`#ffffff`));i.add(r);let a=yg(.15,.15,3,2),o=Z(`#ffb21e`,{emissive:`#ff8a00`,emissiveIntensity:.3});for(let e=0;e<18;e++){let t=new q(a,o),n=e*2.4,r=e%6*.1;t.position.set(Math.cos(n)*r,.1+Math.floor(e/6)*.09,Math.sin(n)*r),t.rotation.set(e,e*2,0),i.add(t)}i.position.set(0,.06,2.1),t.add(i),e.audio.play(`victory`),e.particles.confetti($(0,3,1),120)},update:()=>{Math.random()<.08&&e.particles.confetti($((Math.random()-.5)*6,4,(Math.random()-.5)*4),12)}},{dur:3.6,cam:{from:[$(0,2.4,5),$(0,1.2,0)],to:[$(0,3.2,6),$(0,1.6,0)]},title:{main:`THE END`,sub:`Thanks for playing!`}}],onEnd:()=>{n.setState(`normal`),t&&t()},keepLocked:!0})}var Q_=null;function $_(){if(Q_)return Q_;Q_={};let e;try{e=new Yd({antialias:!0,alpha:!0,preserveDrawingBuffer:!0})}catch{return Q_}e.setSize(192,192),e.setPixelRatio(1),e.outputColorSpace=He,e.toneMapping=7;let t=new Rn,n=new ol(e);t.environment=n.fromScene(new rf,.04).texture,t.environmentIntensity=.5,t.add(new Gs(`#fff6e8`,`#8a7a9a`,1.2));let r=new uc(`#ffffff`,2.2);r.position.set(2,3,3),t.add(r);let i=new rc(30,1,.1,20);i.position.set(.5,.75,2.8),i.lookAt(0,.52,0);for(let n of Object.keys(Qh)){let r=vg(Qh[n],1);r.rotation.y=-.35,t.add(r),e.render(t,i),Q_[n]=e.domElement.toDataURL(`image/png`),t.remove(r)}return n.dispose(),e.dispose(),e.forceContextLoss(),Q_}function e1(e){let t=$_(),n=`<div class="collection-count">${e.data.figurines.length} / 15 rescued</div><div class="collection-grid">`;for(let r of $h)for(let i of r.figurines){let a=Qh[i],o=e.hasFigurine(i);n+=`<div class="plush-card ${o?`found`:`missing`}">
        ${t[i]?`<img src="${t[i]}" alt="${o?a.name:`Mystery stuffed animal`}">`:`<div class="plush-q">?</div>`}
        <div class="plush-name">${o?a.name:`???`}</div>
        <div class="plush-where">${r.short}</div>
      </div>`}return n+`</div>`}var t1=[{id:`classic`,name:`Classic Blue`,needs:0,jersey:`#1f7cff`,number:`#ffd23f`,shorts:`#14254f`,sneakers:`#7cff3a`},{id:`red`,name:`Red Rocket`,needs:20,jersey:`#e53935`,number:`#ffffff`,shorts:`#3a0e12`,sneakers:`#ffd23f`},{id:`pitch`,name:`Pitch Green`,needs:50,jersey:`#2e9e44`,number:`#ffffff`,shorts:`#0f3a1c`,sneakers:`#ff8a1f`},{id:`nugget`,name:`Nugget Fan`,needs:85,jersey:`#ff8a1f`,number:`#fff3c4`,shorts:`#7a3a1c`,sneakers:`#ffe066`},{id:`gold`,name:`Golden Boot`,needs:120,jersey:`#ffc629`,number:`#1b1340`,shorts:`#1b1340`,sneakers:`#ff3d9a`},{id:`glitch`,name:`Glitch Hunter`,needs:160,jersey:`#b44bff`,number:`#29f0ff`,shorts:`#1a0b2e`,sneakers:`#29f0ff`},{id:`night`,name:`Midnight`,needs:200,jersey:`#1b1340`,number:`#7cff3a`,shorts:`#0b0a1e`,sneakers:`#ffffff`}],n1=e=>t1.find(t=>t.id===e)||t1[0];function r1(e,t){let n=n1(t),r=e.rig.outfit;r.jerseyMat.map&&r.jerseyMat.map.dispose(),r.jerseyMat.map=oh({jersey:n.jersey,number:n.number}),r.jerseyMat.needsUpdate=!0,r.jerseyPlain.color.set(n.jersey),r.shorts.color.set(n.shorts),r.sneaker.color.set(n.sneakers)}var i1={},a1={fry:()=>Q(.12,.7,.12,.03,1),blob:()=>new Ho(.2,14,10),crumb:()=>new Lo(.09,0),crys:()=>new zo(.22,0),b1:()=>Q(.42,.26,.42,.04,1),b1stud:()=>Cp(.11,.11,.08,.02,10)},o1=(e,t)=>i1[e]||(i1[e]=(t||a1[e])()),s1=null,c1=()=>s1||=new as({color:`#ff3d3d`,side:2}),l1={nugget:[()=>[[o1(`fry`,()=>Q(.12,.7,.12,.03,1)),Z(`#ffcf4a`),0,.3,0,1,1,1,.25,.15]],()=>[[o1(`fry`,()=>Q(.12,.7,.12,.03,1)),Z(`#ffd65e`),.12,.25,.05,1,.8,1,-.2,-.3],[o1(`fry`,null),Z(`#ffcf4a`),-.1,.3,-.04,1,1,1,.1,.35]],()=>[[o1(`blob`,()=>new Ho(.2,14,10)),Z(`#d8140c`,{roughness:.15}),0,.02,0,1.2,.35,1,0,0]],()=>[[o1(`blob`,null),Z(`#ffc21a`,{roughness:.2}),0,.02,0,1,.3,.8,0,0]],()=>[[o1(`crumb`,()=>new Lo(.09,0)),Z(`#c98a2a`,{kind:`matte`}),0,.05,0,1,.8,1,.3,.2],[o1(`crumb`,null),Z(`#d99a3a`,{kind:`matte`}),.16,.04,.08,.8,.7,.8,.5,.1]]],stadium:[()=>u1(`#ffffff`,`#ffd23f`),()=>u1(`#ffd23f`,`#ff8a1f`),()=>u1(`#ff7ac8`,`#ffffff`),()=>[[o1(`stick`,()=>new J(.02,.02,.9,6)),Z(`#ffffff`),0,.45,0,1,1,1,0,0],[o1(`pennant`,()=>{let e=new jr;return e.setAttribute(`position`,new K([0,0,0,.32,-.1,0,0,-.22,0],3)),e.computeVertexNormals(),e}),c1(),0,.9,0,1,1,1,0,0]]],hoop:[()=>[[o1(`ac`,()=>Q(.7,.5,.5,.06,2)),Z(`#c9cede`),0,.25,0,1,1,1,0,0],[o1(`fan`,()=>new J(.16,.16,.04,14)),Z(`#4a4f66`,{kind:`matte`}),0,.51,0,1,1,1,0,0]],()=>[[o1(`vent`,()=>Cp(.12,.12,.45,.03,12)),Z(`#9aa1b8`),0,.22,0,1,1,1,0,0],[o1(`cap`,()=>new fa(.2,.15,12)),Z(`#9aa1b8`),0,.5,0,1,1,1,0,0]],()=>[[o1(`pot`,()=>Cp(.18,.14,.3,.04,14)),Z(`#ff7a5c`),0,.15,0,1,1,1,0,0],[o1(`bush`,()=>new Lo(.26,1)),Z(`#3fae49`,{kind:`matte`}),0,.45,0,1,.9,1,0,0]],()=>[[o1(`ant`,()=>new J(.02,.025,1.1,6)),Z(`#4a4f66`),0,.55,0,1,1,1,0,0],[o1(`bulb`,()=>new Ho(.06,8,6)),_p(`#ff3d6e`,2.2),0,1.12,0,1,1,1,0,0]]],block:[()=>d1(`#ff4d4d`),()=>d1(`#ffd23f`),()=>d1(`#b44bff`),()=>[[o1(`b1`,()=>Q(.42,.26,.42,.04,1)),Z(`#3dd8ff`),0,.13,0,1,1,1,0,0],[o1(`b1stud`,()=>Cp(.11,.11,.08,.02,10)),Z(`#3dd8ff`),0,.3,0,1,1,1,0,0]],()=>[[o1(`b1`,null),Z(`#ff8a1f`),0,.13,0,1,1,1,0,0],[o1(`b1stud`,null),Z(`#ff8a1f`),0,.3,0,1,1,1,0,0]]],core:[()=>[[o1(`crys`,()=>new zo(.22,0)),_p(`#ff2e9a`,1.5),0,.3,0,.7,1.6,.7,.2,.1],[o1(`crys`,null),_p(`#ff2e9a`,1.3),.15,.2,.08,.5,1.1,.5,-.3,-.4]],()=>[[o1(`crys`,null),_p(`#29f0ff`,1.5),0,.3,0,.7,1.6,.7,-.2,.15],[o1(`crys`,null),_p(`#29f0ff`,1.3),-.14,.18,.06,.45,1,.45,.3,.4]],()=>[[o1(`pin`,()=>new J(.03,.03,.6,6)),Z(`#2a1050`),0,.3,0,1,1,1,0,0],[o1(`pinTop`,()=>new Ho(.07,10,8)),_p(`#b44bff`,2.2),0,.62,0,1,1,1,0,0]]]};function u1(e,t){return[[o1(`stem`,()=>new J(.015,.02,.32,5)),Z(`#2f8f3a`,{kind:`matte`}),0,.16,0,1,1,1,0,0],[o1(`petals`,()=>new Ho(.1,10,6)),Z(e,{kind:`matte`}),0,.33,0,1.2,.35,1.2,0,0],[o1(`mid`,()=>new Ho(.045,8,6)),Z(t),0,.36,0,1,1,1,0,0]]}function d1(e){return[[o1(`bstem`,()=>Q(.06,.4,.06,.02,1)),Z(`#2f9a3a`),0,.2,0,1,1,1,0,0],[o1(`bleaf`,()=>Q(.2,.04,.1,.015,1)),Z(`#3fbf4a`),.08,.16,0,1,1,1,0,-.4],[o1(`bhead`,()=>Cp(.13,.13,.1,.03,12)),Z(e),0,.44,0,1,1,1,0,0],[o1(`bdot`,()=>Cp(.05,.05,.05,.015,10)),Z(`#ffe066`),0,.51,0,1,1,1,0,0]]}function f1(e,t,n={}){let r=l1[t];if(!r)return;let i=(n.density??.55)*(tf.high?1:.5),a=n.minSize??3.2,o=[e.spawn.clone()];for(let t of e.pickups)t.pos&&o.push(t.pos);for(let t of e.objects)t.pos&&t.pos.isVector3&&o.push(t.pos);for(let t of e.toys)o.push(t.home);for(let t of e.balls)o.push(t.home||t.pos);for(let t of e.enemies)t.pos&&o.push(t.pos.clone());for(let t of e.keepClear||[])o.push(t);let s=(e,t,n)=>o.some(r=>Math.abs(r.y-t)<3&&(r.x-e)**2+(r.z-n)**2<2.2*2.2),c=(t,n,r,i)=>e.colliders.some(e=>e!==i&&e.enabled!==!1&&!e.trigger&&e.min.y<n+1.5&&e.max.y>n+.05&&t>e.min.x-.25&&t<e.max.x+.25&&r>e.min.z-.25&&r<e.max.z+.25),l=12345+t.length*77,u=()=>(l=l*16807%0x7fffffff)/0x7fffffff,d=[],f=new U,p=new Nt,m=new fn,h=new V,g=new V;for(let t of e.colliders){if(!t.mesh||t.trigger||t.moves||t.isCrate||t.hazard||t.bounce||t.noDress||t.mesh.visible===!1||!t.mesh.parent)continue;let o=t.max.y;if(o<e.killY+2)continue;let l=[];if(t.type===`cyl`){if(t.r*2<a)continue;let e=Math.floor(Math.PI*2*t.r*i);for(let n=0;n<e;n++){let e=u()*Math.PI*2,n=t.r-.35-u()*.35;l.push([t.x+Math.cos(e)*n,t.z+Math.sin(e)*n])}}else{let e=t.max.x-t.min.x,n=t.max.z-t.min.z;if(Math.min(e,n)<a*.6||Math.max(e,n)<a)continue;let r=2*(e+n),o=Math.floor(r*i);for(let i=0;i<o;i++){let i=u()*r,a,o,s=.3+u()*.35;i<e?(a=t.min.x+i,o=t.min.z+s):(i-=e)<n?(a=t.max.x-s,o=t.min.z+i):(i-=n)<e?(a=t.max.x-i,o=t.max.z-s):(i-=e,a=t.min.x+s,o=t.max.z-i),a=Mt.clamp(a,t.min.x+.3,t.max.x-.3),o=Mt.clamp(o,t.min.z+.3,t.max.z-.3),l.push([a,o])}}for(let[e,i]of l){if(s(e,o,i)||c(e,o,i,t))continue;let a=Math.floor(u()*r.length),l=(.75+u()*.5)*(n.maxScale||1);p.setFromEuler(m.set(0,u()*Math.PI*2,0)),f.compose(g.set(e,o,i),p,h.set(l,l,l)),d.push({k:a,matrix:f.clone()})}}if(!d.length)return;let _=new Map,v=new U;for(let e of d){let t=r[e.k]();for(let[n,r,i,a,o,s,c,l,u,d]of t){let t=n.uuid+r.uuid;_.has(t)||_.set(t,{g:n,mat:r,list:[]}),p.setFromEuler(m.set(u,0,d)),v.compose(g.set(i,a,o),p,h.set(s,c,l)),_.get(t).list.push(e.matrix.clone().multiply(v))}}for(let{g:t,mat:n,list:r}of _.values()){let i=new Ai(t,n,r.length);r.forEach((e,t)=>i.setMatrixAt(t,e)),i.castShadow=tf.high,i.receiveShadow=!0,i.raycast=()=>{},i.computeBoundingSphere(),e.group.add(i)}return d.length}var p1=1.6,m1=[``,``,`NICE!`,`GREAT!`,`AWESOME!`,`AMAZING!`,`INCREDIBLE!`,`GLITCH-TASTIC!`],h1=[``,``,`#7cff3a`,`#3dd8ff`,`#ffd23f`,`#ff7ac8`,`#b44bff`,`#ff4d4d`],g1=new V,_1=class{constructor(e){this.game=e,this.pops=[],this.layer=document.createElement(`div`),this.layer.id=`pop-layer`,document.body.appendChild(this.layer),this.combo=0,this.lastHit=-99,this.landed=!0}pop(e,t,{color:n=`#ffffff`,size:r=1,life:i=1.1,rise:a=70,cls:o=``}={}){let s=document.createElement(`div`);s.className=o?`pop-text ${o}`:`pop-text`,s.innerHTML=t,s.style.setProperty(`--c`,n),s.style.fontSize=`${Math.round(42*r)}px`,this.layer.appendChild(s),this.pops.push({el:s,pos:e.clone(),t:0,life:i,rise:a}),this.pops.length>14&&this.pops.shift().el.remove()}enemyDefeated(e){let t=this.game,n=t.player,r=t.time,i=!this.landed||r-this.lastHit<p1;if(this.combo=i?this.combo+1:1,this.lastHit=r,this.landed=!1,this.combo<2)return;let a=Math.min(this.combo,m1.length-1);this.pop(e.clone().add(g1.set(0,1.6,0)),`<small>x${this.combo}</small> ${m1[a]}`,{color:h1[a],size:.9+a*.08}),t.audio.play(`combo`,{n:this.combo}),t.particles.sparkle(e.clone().add(g1.set(0,1,0)),h1[a],8+a*2,4),this.combo%3==0&&n.hearts<n.maxHearts&&t.world&&!t.world.isHub&&t.world.heart&&t.world.heart(e.x,Math.max(e.y,n.pos.y)+1.2,e.z)}update(e){let t=this.game,n=t.player;if(n&&n.grounded&&t.time-this.lastHit>.15&&(this.landed=!0),this.landed&&t.time-this.lastHit>p1&&(this.combo=0),!this.pops.length)return;let r=t.camera,i=window.innerWidth,a=window.innerHeight;for(let t=this.pops.length-1;t>=0;t--){let n=this.pops[t];n.t+=e;let o=n.t/n.life;if(o>=1){n.el.remove(),this.pops.splice(t,1);continue}if(g1.copy(n.pos).project(r),g1.z>1){n.el.style.opacity=`0`;continue}let s=(g1.x+1)/2*i,c=(1-g1.y)/2*a-v1(o)*n.rise,l=o<.15?.4+o/.15*.8:1.2-Math.min(.2,(o-.15)*1.2);n.el.style.opacity=String(o>.7?1-(o-.7)/.3:1),n.el.style.transform=`translate(${s}px, ${c}px) translate(-50%, -50%) scale(${l})`}}clear(){for(let e of this.pops)e.el.remove();this.pops=[],this.combo=0,this.landed=!0}};function v1(e){return 1-(1-e)**3}var y1=class{constructor(){let e=document.getElementById(`game`);this.renderer=new Yd({canvas:e,antialias:!1,powerPreference:`high-performance`}),this.renderer.setPixelRatio(tf.pixelRatio),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=He,this.renderer.toneMapping=7,this.renderer.toneMappingExposure=X.graphics.exposure,this.renderer.shadowMap.enabled=tf.shadows,this.renderer.shadowMap.type=1,this.scene=new Rn;let t=new ol(this.renderer);this.roomEnv=t.fromScene(new rf,.04).texture,this.scene.environment=this.roomEnv,this.scene.environmentIntensity=tf.style===`toon`?0:.45,this.isTouch=Xd,this.camera=new rc(X.camera.fov,window.innerWidth/window.innerHeight,.1,2e3),this.camera.layers.enable(2),this.input=new pf(e),this.audio=new gf,this.save=new lg,this.audio.musicOn=this.save.data.settings.music,this.audio.sfxOn=this.save.data.settings.sfx,this.particles=new Ef(this.scene),this.post=lp(this.renderer,this.scene,this.camera),this.post.setPixelRatio(this.renderer.getPixelRatio()),this.ui=new ag(this),this.fun=new _1(this),this.post.calm=this.save.data.settings.shake===!1,this.player=new Gh(this),r1(this.player,this.save.data.outfit),this.cameraRig=new Zh(this.camera,this),this.world=null,this.state=`boot`,this.paused=!1,this.hitStopTimer=0,this.time=0,this.worldTime=0,this.clock=new Ic,this.timers=[],this.cutscene=null,window.addEventListener(`resize`,()=>this.onResize());let n=()=>{this.audio.init(),this.audio.pendingTrack&&(this.audio.playMusic(this.audio.pendingTrack),this.audio.pendingTrack=null)};if(window.addEventListener(`keydown`,n),window.addEventListener(`pointerdown`,n),window.addEventListener(`touchend`,n),window.addEventListener(`gamepadconnected`,n),Xd){document.body.classList.add(`touch`),this.input.lastDevice=`touch`,document.querySelectorAll(`.story-next`).forEach(e=>{e.innerHTML=`Tap to continue`});let e=()=>{let t=document.documentElement;!document.fullscreenElement&&t.requestFullscreen&&t.requestFullscreen().catch(()=>{}),window.removeEventListener(`pointerdown`,e)};window.addEventListener(`pointerdown`,e)}this.installPrompt=null,window.addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),this.installPrompt=e,this.state===`title`&&this.showTitle()}),window.addEventListener(`appinstalled`,()=>{this.installPrompt=null,this.ui.toast(`📲 Installed! Find JOJO on your home screen.`,4)}),`serviceWorker`in navigator&&window.addEventListener(`load`,()=>navigator.serviceWorker.register(`sw.js`).catch(()=>{})),window.game=this}async start(){let e=new URLSearchParams(location.search);e.get(`unlock`)&&(X.cheats.unlockAllWorlds=!0);let t=e.get(`world`);await this.loadWorld(t?`bedroom`:`title`,{title:!t}),this.ui.hideLoading(),this.loop(),setTimeout(z_,4e3),t&&R_[t]?(this.save.data.seenIntro=!0,await this.loadWorld(t)):this.showTitle()}loop(){requestAnimationFrame(()=>this.loop());let e=this.clock.getDelta(),t=Math.min(e,1/15);this.frame(t),this.adaptResolution(e)}adaptResolution(e){if(this.state===`loading`||(this.frameTimes=this.frameTimes||[],this.frameTimes.push(e),this.resTimer=(this.resTimer||0)+e,this.resTimer<1))return;this.resTimer=0;let t=this.frameTimes.sort((e,t)=>e-t),n=t[Math.floor(t.length*.75)]||.016;if(this.frameTimes=[],e>.25)return;let r=this.renderer.getPixelRatio();if(n>1/48&&r>tf.minPixelRatio)r=Math.max(tf.minPixelRatio,r-.15);else if(n<1/57&&r<tf.maxPixelRatio)r=Math.min(tf.maxPixelRatio,r+.05);else return;this.renderer.setPixelRatio(r),this.post.setPixelRatio(r),this.onResize()}debugStep(e=60,t=1/60){for(let n=0;n<e;n++)this.frame(t)}frame(e){this.time+=e,this.input.update(e),this.state===`playing`&&!this.paused&&this.input.pressed(`pause`)&&this.openPause();let t=(this.state===`title`||this.state===`map`||this.state===`playing`||this.state===`cutscene`)&&!this.paused?e:0;if(this.hitStopTimer>0&&(this.hitStopTimer-=e,t=0),this.world&&!this.world.isHub&&this.state===`playing`&&!this.paused&&(this.runTime+=e),this.world&&t>0&&(this.worldTime+=t,this.runTimers(t),this.world.update(t,this.worldTime),this.player.update(t),this.world.lateUpdate(t,this.worldTime)),this.cutscene&&!this.paused&&this.cutscene.update(e),this.world&&this.player.animate(t,this.time),this.cameraRig.update(this.paused?0:e),this.fun.update(t),this.particles.update(t),this.audio.update(e),this.ui.update(e,this.input),this.state===`playing`){let e=this.player.power&&this.player.power.hud?this.player.power.hud():null;this.ui.setPowerHUD(e);let t=this.player.power,n=t?b1[t.type]||`USE`:`GO`;this.input.actionLabel=n,this.ui.setActionButton(n,!!t||!!this.ui.lastPrompt)}this.frameTitleShot();let n=this.cameraRig,r=null;n.mode===`shot`&&(this.cutscene||this.state===`title`)?r=n.shotFocus:n.mode===`orbit`&&this.state===`title`&&(r=this.camera.position.distanceTo(n.orbitCenter)),this.post.setDOF(r,e),this.post.render(e,this.time)}frameTitleShot(){let e=window.innerWidth,t=window.innerHeight,n=this.ui.mode===`title`&&e>t*1.15,r=n?`${e}x${t}`:``;r!==this.titleFrameKey&&(this.titleFrameKey=r,n?this.camera.setViewOffset(e,t,-e*.2,0,e,t):this.camera.clearViewOffset())}playCutscene(e){return this.cutscene&&this.cutscene.finish(),this.cutscene=e,e.start(),e}feedback(e){let t={small:{shake:.12,stop:0,rumble:.2},medium:{shake:.28,stop:.07,rumble:.45},large:{shake:.75,stop:.12,rumble:.9,flash:.12}}[e]||{shake:.12,stop:0,rumble:.2};this.cameraRig.shake(t.shake),t.stop&&this.hitStop(t.stop),this.input.rumble(t.rumble,90+t.rumble*120),t.flash&&this.post.flash(t.flash)}hitStop(e){this.hitStopTimer=Math.max(this.hitStopTimer,e)}after(e,t){this.timers.push({t:e,fn:t})}runTimers(e){for(let t=this.timers.length-1;t>=0;t--){let n=this.timers[t];n.t-=e,n.t<=0&&(this.timers.splice(t,1),n.fn())}}onResize(){let e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.post.setSize(e,t)}async loadWorld(e,t={}){let n=this.state;if(this.state=`loading`,this.paused=!1,this.player.locked=!0,n!==`boot`&&await this.ui.fadeOut(),this.audio.loop(`rocket`,!1),this.ui.prompt(null),this.ui.setBoss(null,null),this.ui.bannerTimer=0,this.ui.el.banner.classList.add(`hidden`),this.cutscene){let e=this.cutscene;this.cutscene=null,e.onEnd=null,e.finish()}this.world&&this.world.dispose(),this.fun.clear(),this.player.setPower(null),this.player.setKicks(!1),this.player.setPose(null),this.player.setExpression(`happy`),this.timers=[],this.worldTime=0,this.runTime=0,this.cameraRig.fovExtra=0;let r=await R_[e](),i=eg(e)||{id:e,name:`Jojo's Bedroom`,music:`hub`};this.world=new r(this,i),this.world.build(),this.world.dressTheme&&f1(this.world,this.world.dressTheme,this.world.dressOpts||{}),X.cheats.showColliders&&this.world.drawColliders(),this.worldDef=i;let a=this.world.spawn.clone(),o=this.world.spawnYaw;if(t.spawnAt&&(a=t.spawnAt.pos.clone(),o=t.spawnAt.yaw),this.world.getSpawn){let e=this.world.getSpawn(t);e&&(a=e.pos,o=e.yaw)}this.player.maxHearts=X.player.maxHearts,this.player.hearts=this.player.maxHearts,this.player.reset(a,o),this.cameraRig.distance=X.camera.distance,this.cameraRig.pitch=X.camera.pitch,this.cameraRig.snap(o+Math.PI),this.ui.setHearts(this.player.hearts,this.player.maxHearts),this.lives=X.player.livesPerLevel,this.ui.setLives(this.world.isHub||t.title||t.map?null:this.lives,X.player.livesPerLevel),this.ui.setNuggets(this.world.isHub?this.save.data.totalNuggets:0,!1),this.ui.setFigurines(e),this.ui.setWorldName(i.name),this.ui.setPowerHUD(null),this.audio.playMusic(t.title||t.map?`title`:i.music),this.renderer.compile(this.scene,this.camera),t.title?(this.state=`title`,this.ui.showHUD(!1),this.world.setupTitleCamera&&this.world.setupTitleCamera()):t.map?(this.state=`map`,this.ui.showHUD(!1)):(this.state=`playing`,this.player.locked=!1,this.ui.showHUD(!0)),this.world.onEnter(t),t.beforeFadeIn&&t.beforeFadeIn();let s=!t.title&&!this.world.isHub&&!this.save.data.seenIntros.includes(e);s&&(this.save.data.seenIntros.push(e),this.save.write(),this.playCutscene(q_(this))),await this.ui.fadeIn(),t.title||this.world.isHub||s||this.ui.banner(`${i.name}<small>Rescue the 3 stuffed animals · Reach the trophy!</small>`,2.6)}goHome(e=null){this.loadWorld(`bedroom`,{from:e})}showTitle(){this.state=`title`,this.ui.showHUD(!1),this.player.locked=!0,this.audio.playMusic(`title`),this.world.setupTitleCamera&&this.world.setupTitleCamera();let e=[];this.save.hasProgress()?(e.push({label:`Continue`,sub:`${this.save.data.figurines.length} of 15 stuffed animals rescued`,action:()=>this.startGame(!1)}),e.push({label:`New Game`,action:()=>this.confirmNewGame()})):e.push({label:`Start!`,action:()=>this.startGame(!0)}),this.save.data.figurines.length&&e.push({label:`Collection`,action:()=>this.openCollection(!0)}),e.push({label:`Controls`,action:()=>this.openControls(!0)}),this.isInstalledApp()||e.push({label:`Get the App`,sub:`Play like a real app, even offline`,action:()=>this.getTheApp()}),e.push({label:`Credits`,action:()=>{this.ui.hideTitle(),this.rollCredits(()=>this.showTitle())}});let t=this.save.data,n=this.save.hasProgress()?`<span class="chip">${ng(`bear`)} ${t.figurines.length}/15</span><span class="chip">${ng(`nugget`)} ${t.totalNuggets}</span><span class="chip">${ng(`check`)} ${t.completed.length}/5 worlds</span>`:``;this.ui.showTitle(e,n)}applySettings(){let e=this.save.data.settings;this.audio.setMusic(e.music),this.audio.setSfx(e.sfx),this.post.calm=e.shake===!1,r1(this.player,this.save.data.outfit)}isInstalledApp(){return window.matchMedia&&(window.matchMedia(`(display-mode: standalone)`).matches||window.matchMedia(`(display-mode: fullscreen)`).matches)||navigator.standalone===!0}getTheApp(){if(this.installPrompt){let e=this.installPrompt;this.installPrompt=null,e.prompt(),e.userChoice.finally(()=>this.showTitle());return}let e=/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform),t=/Android/i.test(navigator.userAgent),n;n=e?`<b>On iPhone / iPad (in Safari):</b><br>1. Tap the <b>Share</b> button (the square with an arrow ⬆️)<br>2. Scroll down and tap <b>Add to Home Screen</b><br>3. Tap <b>Add</b>. JOJO is now on your home screen! 🎉`:t?`<b>On Android (in Chrome):</b><br>1. Tap the <b>⋮</b> menu (top right)<br>2. Tap <b>Install app</b> (or <b>Add to Home screen</b>)<br>3. Tap <b>Install</b>. 🎉`:`<b>On a computer (Chrome or Edge):</b><br>Click the <b>install</b> icon at the right end of the address bar<br>(a little screen with a ⬇️), then <b>Install</b>. 🎉`,this.ui.hideTitle();let r=()=>{this.ui.closeMenu(),this.showTitle()};this.ui.openMenu({title:`Get the App`,sub:`<p style="line-height:1.6;margin:10px 0">${n}</p><p style="opacity:.75">It works without the internet after the first time you play.</p>`,items:[{label:`Got it!`,action:r}],onBack:r})}openWardrobe(e=!1){let t=this.save.data.totalNuggets,n=t1.map(e=>{let n=t>=e.needs,r=this.save.data.outfit===e.id;return{label:e.name,swatch:e.jersey,badge:r?`WEARING`:null,sub:n?r?`Looking good!`:`Wear this jersey`:`Collect ${e.needs} golden nuggets to unlock`,disabled:!n,action:()=>{this.save.data.outfit=e.id,this.save.write(),r1(this.player,e.id),this.audio.play(`powerup`),this.particles.sparkle(this.player.pos.clone().add(new V(0,1,0)),e.jersey,20,4),this.ui.backMenu(),this.openWardrobe(!0)}}});n.push({label:`Back`,action:()=>this.ui.backMenu()}),this.ui.openMenu({title:`Wardrobe`,sub:`<div class="chips"><span class="chip">${ng(`nugget`)} ${t} nuggets collected</span></div><p class="note">New jerseys unlock as you collect more nuggets!</p>`,items:n,keepStack:!0})}openCollection(e){e&&this.ui.hideTitle();let t=()=>{e?(this.ui.closeMenu(),this.showTitle()):this.ui.backMenu()};this.ui.openMenu({title:`Stuffed Animals`,sub:e1(this.save),items:[{label:`Back`,action:t}],onBack:t,keepStack:!e})}confirmNewGame(){this.ui.hideTitle(),this.ui.openMenu({title:`Start over?`,sub:`This erases all your rescued stuffed animals and nuggets.`,items:[{label:`No, go back`,action:()=>{this.ui.closeMenu(),this.showTitle()}},{label:`Yes, start fresh!`,action:()=>{this.save.reset(),this.applySettings(),this.ui.closeMenu(),this.startGame(!0)}}],onBack:()=>{this.ui.closeMenu(),this.showTitle()}})}startGame(e){this.audio.init(),this.ui.hideTitle(),this.world.id===`bedroom`?e?(this.state=`playing`,this.playCutscene(K_(this,()=>{this.save.data.seenIntro=!0,this.save.write(),this.ui.showHUD(!0),this.audio.playMusic(`hub`),this.world.onEnter({firstTime:!0})}))):(this.save.data.seenIntro=!0,this.save.write(),this.state=`playing`,this.player.locked=!1,this.ui.showHUD(!0),this.audio.playMusic(`hub`),this.cameraRig.snap(this.player.yaw+Math.PI),this.world.onEnter({firstTime:e})):this.loadWorld(`bedroom`,{title:!0,beforeFadeIn:()=>this.startGame(e)})}openPause(){this.paused=!0,this.audio.loop(`rocket`,!1),this.audio.play(`menuBack`);let e=this.world&&!this.world.isHub,t=[{label:`Resume`,action:()=>this.resume()},{label:`Collection`,action:()=>this.openCollection(!1)},{label:`Wardrobe`,action:()=>this.openWardrobe()},{label:`Controls`,action:()=>this.openControls(!1)},{label:`Options`,action:()=>this.openOptions()}];e&&(t.push({label:`Restart World`,action:()=>{this.resume(),this.loadWorld(this.world.id)}}),t.push({label:`Back to Bedroom`,action:()=>{this.resume(),this.goHome(this.world.id)}})),t.push({label:`Title Screen`,action:()=>{this.resume(),this.backToTitle()}});let n=e?this.save.figurinesIn(this.world.id):this.save.data.figurines.length,r=e?`<div class="sub-world" style="--accent:${this.worldDef.color}">${this.worldDef.name}</div><div class="chips"><span class="chip">${ng(`clock`)} ${x1(this.runTime)}</span><span class="chip">${ng(`nugget`)} ${this.world.nuggets}/${this.world.nuggetsTotal}</span><span class="chip">${ng(`bear`)} ${n}/3</span></div>`:`<div class="sub-world">Jojo's Bedroom</div><div class="chips"><span class="chip">${ng(`bear`)} ${n}/15</span><span class="chip">${ng(`nugget`)} ${this.save.data.totalNuggets}</span></div>`;this.ui.openMenu({title:`Paused`,sub:r,items:t,onBack:()=>this.resume()})}resume(){this.ui.closeMenu(),this.paused=!1}async backToTitle(){await this.loadWorld(`title`,{title:!0}),this.showTitle()}openControls(e){e&&this.ui.hideTitle();let t=this.input.lastDevice===`gamepad`,n=[[`Move`,`Left thumb (joystick)`],[`Camera`,`Swipe on the right side`],[`Jump (tap again = double jump)`,`JUMP`],[`Ground pound (in the air)`,`SLAM`],[`Power-up / Enter portal (it says FLY, KICK, DUNK, BUILD, PUNCH or GO)`,`Yellow button`],[`Spin attack (smack everything!)`,`SPIN`],[`Pause`,`II (top middle)`]];if(this.input.lastDevice===`touch`){let t=`<table class="controls-table">${n.map(e=>`<tr><td>${e[0]}</td><td><span class="key">${e[1]}</span></td></tr>`).join(``)}</table>
        <p style="opacity:.75;margin-top:14px">Tip: hold JUMP longer to jump higher!</p>`,r=()=>{e?(this.ui.closeMenu(),this.showTitle()):this.ui.backMenu()};this.ui.openMenu({title:`Controls`,sub:t,items:[{label:`Back`,action:r}],onBack:r,keepStack:!e});return}let r=`<table class="controls-table">${[[`Move`,`W A S D`,`Left stick`],[`Camera`,`Arrow keys / drag mouse`,`Right stick`],[`Jump (tap again to double jump)`,`Space`,`A`],[`Ground pound (in the air)`,`Shift`,`B / LT`],[`Power-up / Enter portal`,`E`,`X / RT`],[`Spin attack (smack everything!)`,`F or Q`,`Y / LB`],[`Pause`,`Esc / P`,`Start`]].map(e=>`<tr><td>${e[0]}</td><td><span class="key">${t?e[2]:e[1]}</span></td></tr>`).join(``)}</table>
      <p style="opacity:.75;margin-top:14px">Tip: hold jump longer to jump higher!</p>`,i=()=>{e?(this.ui.closeMenu(),this.showTitle()):this.ui.backMenu()};this.ui.openMenu({title:`Controls`,sub:r,items:[{label:`Back`,action:i}],onBack:i,keepStack:!e})}openOptions(){let e=this.save.data.settings;this.ui.openMenu({title:`Options`,items:[{label:`Music: ${e.music?`ON`:`OFF`}`,action:()=>{e.music=!e.music,this.audio.setMusic(e.music),this.save.write(),this.ui.backMenu(),this.openOptions()}},{label:`Sound FX: ${e.sfx?`ON`:`OFF`}`,action:()=>{e.sfx=!e.sfx,this.audio.setSfx(e.sfx),this.save.write(),this.ui.backMenu(),this.openOptions()}},{label:`Shake & Flashes: ${e.shake===!1?`OFF`:`ON`}`,sub:`Turn OFF if screen shaking or flashing bothers you`,action:()=>{e.shake=e.shake===!1,this.post.calm=e.shake===!1,this.save.write(),this.ui.backMenu(),this.openOptions()}},{label:`Graphics: ${tf.high?`PRETTY`:`FAST`}`,sub:tf.high?`Switch to FAST if the game feels slow`:`Switch to PRETTY for glow + shadows (slower)`,action:()=>nf(tf.high?`low`:`high`)},{label:`Back`,action:()=>this.ui.backMenu()}],keepStack:!0})}openWorldSelect(){this.state===`playing`&&(this.audio.play(`portal`),this.loadWorld(`map`,{map:!0}))}onNuggetCollected(e){e.isHub||(this.ui.setNuggets(e.nuggets),Math.random()<.25&&(this.player.anim.cheer=Math.max(this.player.anim.cheer,.4)))}onFigurineRescued(e,t,n){let r=Qh[e];if(t){this.audio.play(`checkpoint`),this.ui.toast(`${r.name} says hi again! 👋`),this.player.cheer();return}this.save.addFigurine(e),this.ui.setFigurines(this.world.id);let i=this.worldDef.figurines&&this.worldDef.figurines.every(e=>this.save.hasFigurine(e));this.playCutscene(J_(this,e,()=>{i&&(this.ui.banner(`ALL 3 RESCUED! 🎉<small>Every stuffed animal in this world is safe!</small>`,2.6),this.audio.play(`victory`),this.particles.confetti(this.player.pos.clone().add(new V(0,2.5,0)),90),this.feedback(`small`))}))}celebrate(e,t,n){let r=this.player;this.state=`cutscene`,r.locked=!0,r.vel.x=0,r.vel.z=0,r.setState(`victory`),this.audio.play(n),this.ui.banner(e,t),this.particles.confetti(r.pos.clone().add(new V(0,1.5,0)),50),this.post.glitch(.2,.4);let i=new V(Math.sin(r.yaw),0,Math.cos(r.yaw));this.cameraRig.setCinematic(r.pos.clone().addScaledVector(i,4.2).add(new V(0,1.6,0)),r.pos.clone().add(new V(0,1.1,0))),this.after(t,()=>{this.state===`cutscene`&&(r.setState(`normal`),r.locked=!1,this.state=`playing`,this.cameraRig.follow())})}makePower(e){return Nh(e,this)}giveKicks(e){this.player.setKicks(!0),this.audio.play(`powerup`),this.particles.sparkle(e||this.player.pos,`#7a5cff`,24,7),this.particles.sparkle(e||this.player.pos,`#25d6e8`,24,7),this.player.cheer(),this.ui.banner(`KOBE 9!`,1.6),this.ui.toast(`👟 Run FASTER · jump HIGHER · press jump 3 times for a TRIPLE JUMP!`,5)}givePower(e,t){let n=this.player.power&&this.player.power.type!==`mech`?this.player.power.type:this.player.power&&this.player.power.prevType||null,r=Nh(e,this,n);this.player.setPower(r),this.audio.play(`powerup`),this.particles.sparkle(t||this.player.pos,jh[e].color,30,7),this.player.cheer(),this.ui.banner(`${jh[e].name}!`,1.6),this.ui.toast(jh[e].tip(this.input),5)}completeWorld(e){let t=this.player,n=this.world;this.state=`cutscene`,t.locked=!0,t.vel.set(0,t.vel.y,0),t.setState(`victory`),this.audio.stopMusic(),this.audio.loop(`rocket`,!1),this.audio.play(`victory`),this.ui.banner(`WORLD FIXED!`,3),this.particles.confetti(t.pos.clone().add(new V(0,2,0)),80);let r=t.pos.clone().sub(e.pos).setY(0);r.lengthSq()<.01&&r.set(0,0,1),r.normalize(),t.yaw=Math.atan2(r.x,r.z),this.cameraRig.setCinematic(t.pos.clone().addScaledVector(r,5.5).add(new V(0,2.2,0)),t.pos.clone().add(new V(0,1.2,0))),this.after(3.6,()=>{let e=this.worldDef,t=e.figurines.map(e=>`${this.save.hasFigurine(e)?`★`:`☆`} ${Qh[e].name}`).join(`<br>`),r=this.save.data.bestNuggets[e.id]||0,i=n.nuggets>r?`<div style="color:#7cff3a">NEW NUGGET RECORD!</div>`:``;this.save.complete(e.id,n.nuggets);let a=this.runTime,o=e.par||180,s=a<=o?`gold`:a<=o*1.6?`silver`:`bronze`,c={gold:`🥇`,silver:`🥈`,bronze:`🥉`},l={bronze:1,silver:2,gold:3},u=this.save.data,d=u.bestTimes[e.id],f=!d||a<d;f&&(u.bestTimes[e.id]=a),(!u.medals[e.id]||l[s]>l[u.medals[e.id]])&&(u.medals[e.id]=s),this.save.write();let p=s===`gold`?`You got GOLD!`:`Gold: finish in ${x1(o)}`,m=e.figurines.every(e=>this.save.hasFigurine(e))&&s===`gold`;u.perfect=u.perfect||{},m&&(u.perfect[e.id]=!0,this.save.write());let h=m?`<div class="big" style="color:#7ff6ff;text-shadow:0 0 18px #29f0ff">⭐ PERFECT! ⭐</div>`:``,g=`<div class="big">${c[s]} ${x1(a)}</div>
        <div style="font-size:16px;opacity:.8">${[f&&d?`⚡ NEW BEST TIME!`:d?`Best: ${x1(d)}`:``,p].filter(Boolean).join(` · `)}</div>`;this.state=`results`;let _=$h.findIndex(t=>t.id===e.id)+1,v=_<$h.length?`<div style="margin-top:10px;color:#8fd3ff">🔓 ${$h[_].name} is open!</div>`:``;this.ui.results(`${e.name} — Fixed!`,`
        ${h}${g}
        <div class="big" style="margin-top:8px">🍗 ${n.nuggets} / ${n.nuggetsTotal} golden nuggets</div>${i}
        <div style="margin-top:12px">${t}</div>${v}`,()=>e.id===`core`?this.winGame():this.goHome(e.id))})}async respawnPlayer(e){if(this.respawning)return;this.respawning=!0;let t=!this.world.isHub&&this.state===`playing`&&!X.cheats.godMode;if(t&&(--this.lives,this.ui.setLives(Math.max(0,this.lives),X.player.livesPerLevel,!0),this.lives<=0)){this.respawning=!1,this.gameOver();return}await this.ui.fadeOut(!0);let n=this.world.respawnPoint();if(this.player.reset(n.pos,n.yaw),this.toDefaultJojo(),this.player.locked=this.state!==`playing`,this.player.hearts=this.player.maxHearts,this.player.invincible=1,this.ui.setHearts(this.player.hearts,this.player.maxHearts),this.cameraRig.snap(n.yaw+Math.PI),this.world.onRespawn&&this.world.onRespawn(),this.ui.fadeIn(!0),this.respawning=!1,t){let e=this.lives;this.after(.5,()=>this.ui.toast(e===1?`⚠️ <b>Last life!</b> Be careful!`:`<b>${e}</b> lives left!`,2.2))}}toDefaultJojo(){let e=this.player;if(e.power&&e.power.type===`mech`){let t=e.power.prevType||this.world.defaultPower||null;e.power.ejected=!0,e.setPower(null),t&&e.setPower(this.makePower(t)),this.ui.setPowerHUD(e.power?e.power.hud():null)}e.setKicks(!1),e.power&&e.power.onRespawn&&e.power.onRespawn(e)}gameOver(){this.state=`gameover`,this.paused=!1,this.player.locked=!0,this.audio.loop(`rocket`,!1),this.audio.play(`glitch`),this.post.glitch(.8,1.2);let e=this.world.id,t=()=>{this.ui.closeMenu(),this.loadWorld(e)},n=()=>{this.ui.closeMenu(),this.goHome(e)};setTimeout(()=>{this.state===`gameover`&&(this.ui.showHUD(!1),this.ui.el.toasts.innerHTML=``,this.ui.openMenu({title:`Game Over`,sub:`<div class="sub-world" style="--accent:${this.worldDef.color}">${this.worldDef.name}</div><div style="margin-top:6px">The Glitch got Jojo 3 times! Shake it off and try again.</div>`,items:[{label:`Try Again`,action:t},{label:`Back to Bedroom`,action:n}],onBack:t}))},900)}async winGame(){this.save.data.beatGame=!0,this.save.write(),await this.loadWorld(`bedroom`,{ending:!0,beforeFadeIn:()=>{this.ui.showHUD(!1),this.playCutscene(Z_(this,()=>this.rollCredits(()=>this.goHome(`core`))))}})}rollCredits(e){this.state=`credits`,this.ui.showHUD(!1),this.audio.playMusic(`credits`),this.ui.credits(()=>{e()})}},b1={rocket:`FLY`,kick:`KICK`,dunk:`DUNK`,build:`BUILD`,mech:`PUNCH`};function x1(e){let t=Math.floor(e/60),n=e-t*60;return`${t}:${n<10?`0`:``}${n.toFixed(1)}`}new y1().start();export{U as A,Ho as B,fa as C,Lo as D,_ as E,rc as F,V as H,Bo as I,t as L,qr as M,as as N,Ai as O,zo as P,Vo as R,G as S,W as T,$t as U,Uo as V,Cp as _,yg as a,X as b,xh as c,_h as d,bp as f,Q as g,gp as h,d_ as i,q as j,Mt as k,hh as l,_p as m,Y_ as n,Dh as o,xp as p,D_ as r,kh as s,X_ as t,gh as u,Z as v,J as w,la as x,tf as y,$o as z};