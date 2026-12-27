(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fl="180",Ni={ROTATE:0,DOLLY:1,PAN:2},gr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ld=0,Wl=1,cd=2,Th=1,hd=2,ni=3,_i=0,vn=1,In=2,pi=0,xr=1,Xl=2,$l=3,Yl=4,ud=5,Li=100,dd=101,fd=102,pd=103,md=104,gd=200,_d=201,vd=202,xd=203,fa=204,pa=205,yd=206,Md=207,Sd=208,bd=209,Ed=210,Td=211,wd=212,Ad=213,Cd=214,ma=0,ga=1,_a=2,Sr=3,va=4,xa=5,ya=6,Ma=7,pl=0,Rd=1,Pd=2,mi=0,Ld=1,Dd=2,Id=3,wh=4,Ud=5,Nd=6,Fd=7,Ah=300,br=301,Er=302,Sa=303,ba=304,mo=306,Ea=1e3,Ii=1001,Ta=1002,Rn=1003,Od=1004,ps=1005,Wn=1006,Ao=1007,Ui=1008,Yn=1009,Ch=1010,Rh=1011,Qr=1012,ml=1013,Fi=1014,Xn=1015,ls=1016,gl=1017,_l=1018,ts=1020,Ph=35902,Lh=35899,Dh=1021,Ih=1022,zn=1023,es=1026,ns=1027,vl=1028,xl=1029,Uh=1030,yl=1031,Ml=1033,to=33776,eo=33777,no=33778,io=33779,wa=35840,Aa=35841,Ca=35842,Ra=35843,Pa=36196,La=37492,Da=37496,Ia=37808,Ua=37809,Na=37810,Fa=37811,Oa=37812,Ba=37813,za=37814,ka=37815,Ha=37816,Va=37817,Ga=37818,Wa=37819,Xa=37820,$a=37821,Ya=36492,qa=36494,ja=36495,Za=36283,Ka=36284,Ja=36285,Qa=36286,Bd=3200,zd=3201,Sl=0,kd=1,fi="",Dn="srgb",Tr="srgb-linear",so="linear",Oe="srgb",Zi=7680,ql=519,Hd=512,Vd=513,Gd=514,Nh=515,Wd=516,Xd=517,$d=518,Yd=519,jl=35044,Zl="300 es",$n=2e3,oo=2001;class ki{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Kl=1234567;const yr=Math.PI/180,is=180/Math.PI;function Hi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function bl(i,t){return(i%t+t)%t}function qd(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function jd(i,t,e){return i!==t?(e-i)/(t-i):0}function qr(i,t,e){return(1-e)*i+e*t}function Zd(i,t,e,n){return qr(i,t,1-Math.exp(-e*n))}function Kd(i,t=1){return t-Math.abs(bl(i,t*2)-t)}function Jd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function tf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ef(i,t){return i+Math.random()*(t-i)}function nf(i){return i*(.5-Math.random())}function rf(i){i!==void 0&&(Kl=i);let t=Kl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sf(i){return i*yr}function of(i){return i*is}function af(i){return(i&i-1)===0&&i!==0}function lf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hf(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),v=o((n-t)/2);switch(r){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*v,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*v,a*c);break;case"ZYZ":i.set(l*v,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function pr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Fh={DEG2RAD:yr,RAD2DEG:is,generateUUID:Hi,clamp:ge,euclideanModulo:bl,mapLinear:qd,inverseLerp:jd,lerp:qr,damp:Zd,pingpong:Kd,smoothstep:Jd,smootherstep:Qd,randInt:tf,randFloat:ef,randFloatSpread:nf,seededRandom:rf,degToRad:sf,radToDeg:of,isPowerOfTwo:af,ceilPowerOfTwo:lf,floorPowerOfTwo:cf,setQuaternionFromProperEuler:hf,normalize:gn,denormalize:pr};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oi{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3];const d=s[o+0],f=s[o+1],v=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==v){let _=1-a;const g=l*d+c*f+h*v+u*x,L=g>=0?1:-1,C=1-g*g;if(C>Number.EPSILON){const N=Math.sqrt(C),U=Math.atan2(N,g*L);_=Math.sin(_*U)/N,a=Math.sin(a*U)/N}const M=a*L;if(l=l*_+d*M,c=c*_+f*M,h=h*_+v*M,u=u*_+x*M,_===1-a){const N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],d=s[o+1],f=s[o+2],v=s[o+3];return t[e]=a*v+h*u+l*f-c*d,t[e+1]=l*v+h*d+c*u-a*f,t[e+2]=c*v+h*f+a*d-l*u,t[e+3]=h*v-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),d=l(n/2),f=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"YZX":this._x=d*h*u+c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u-d*f*v;break;case"XZY":this._x=d*h*u-c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),h=2*(a*e-s*r),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Co.copy(this).projectOnVector(t),this.sub(Co)}reflect(t){return this.sub(Co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Co=new R,Jl=new Oi;class fe{constructor(t,e,n,r,s,o,a,l,c){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],v=n[8],x=r[0],_=r[3],g=r[6],L=r[1],C=r[4],M=r[7],N=r[2],U=r[5],B=r[8];return s[0]=o*x+a*L+l*N,s[3]=o*_+a*C+l*U,s[6]=o*g+a*M+l*B,s[1]=c*x+h*L+u*N,s[4]=c*_+h*C+u*U,s[7]=c*g+h*M+u*B,s[2]=d*x+f*L+v*N,s[5]=d*_+f*C+v*U,s[8]=d*g+f*M+v*B,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,v=e*u+n*d+r*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return t[0]=u*x,t[1]=(r*c-h*n)*x,t[2]=(a*n-r*o)*x,t[3]=d*x,t[4]=(h*e-r*l)*x,t[5]=(r*s-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ro.makeScale(t,e)),this}rotate(t){return this.premultiply(Ro.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ro.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ro=new fe;function Oh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uf(){const i=ao("canvas");return i.style.display="block",i}const Ql={};function rs(i){i in Ql||(Ql[i]=!0,console.warn(i))}function df(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const tc=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ec=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ff(){const i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Oe&&(r.r=si(r.r),r.g=si(r.g),r.b=si(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(r.r=Mr(r.r),r.g=Mr(r.g),r.b=Mr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===fi?so:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:t,whitePoint:n,transfer:so,toXYZ:tc,fromXYZ:ec,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:tc,fromXYZ:ec,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),i}const we=ff();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ki;class pf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ki===void 0&&(Ki=ao("canvas")),Ki.width=t.width,Ki.height=t.height;const r=Ki.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ao("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=si(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let mf=0;class El{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Po(r[o].image)):s.push(Po(r[o]))}else s=Po(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Po(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gf=0;const Lo=new R;class xn extends ki{constructor(t=xn.DEFAULT_IMAGE,e=xn.DEFAULT_MAPPING,n=Ii,r=Ii,s=Wn,o=Ui,a=zn,l=Yn,c=xn.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Hi(),this.name="",this.source=new El(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lo).x}get height(){return this.source.getSize(Lo).y}get depth(){return this.source.getSize(Lo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ea:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ea:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Ah;xn.DEFAULT_ANISOTROPY=1;class ze{constructor(t=0,e=0,n=0,r=1){ze.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],v=l[9],x=l[2],_=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(v-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(v+_)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const C=(c+1)/2,M=(f+1)/2,N=(g+1)/2,U=(h+d)/4,B=(u+x)/4,k=(v+_)/4;return C>M&&C>N?C<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(C),r=U/n,s=B/n):M>N?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=U/r,s=k/r):N<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),n=B/s,r=k/s),this.set(n,r,s,e),this}let L=Math.sqrt((_-v)*(_-v)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(L)<.001&&(L=1),this.x=(_-v)/L,this.y=(u-x)/L,this.z=(d-h)/L,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _f extends ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new xn(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new El(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bi extends _f{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Bh extends xn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vf extends xn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vi{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(s,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ms.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ms.copy(n.boundingBox)),ms.applyMatrix4(t.matrixWorld),this.union(ms)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),gs.subVectors(this.max,Or),Ji.subVectors(t.a,Or),Qi.subVectors(t.b,Or),tr.subVectors(t.c,Or),ai.subVectors(Qi,Ji),li.subVectors(tr,Qi),bi.subVectors(Ji,tr);let e=[0,-ai.z,ai.y,0,-li.z,li.y,0,-bi.z,bi.y,ai.z,0,-ai.x,li.z,0,-li.x,bi.z,0,-bi.x,-ai.y,ai.x,0,-li.y,li.x,0,-bi.y,bi.x,0];return!Do(e,Ji,Qi,tr,gs)||(e=[1,0,0,0,1,0,0,0,1],!Do(e,Ji,Qi,tr,gs))?!1:(_s.crossVectors(ai,li),e=[_s.x,_s.y,_s.z],Do(e,Ji,Qi,tr,gs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Kn=[new R,new R,new R,new R,new R,new R,new R,new R],Nn=new R,ms=new Vi,Ji=new R,Qi=new R,tr=new R,ai=new R,li=new R,bi=new R,Or=new R,gs=new R,_s=new R,Ei=new R;function Do(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ei.fromArray(i,s);const a=r.x*Math.abs(Ei.x)+r.y*Math.abs(Ei.y)+r.z*Math.abs(Ei.z),l=t.dot(Ei),c=e.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const xf=new Vi,Br=new R,Io=new R;class Gi{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):xf.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);const e=Br.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Br,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(Io)),this.expandByPoint(Br.copy(t.center).sub(Io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Jn=new R,Uo=new R,vs=new R,ci=new R,No=new R,xs=new R,Fo=new R;class cs{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Uo.copy(t).add(e).multiplyScalar(.5),vs.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(Uo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(vs),a=ci.dot(this.direction),l=-ci.dot(vs),c=ci.lengthSq(),h=Math.abs(1-o*o);let u,d,f,v;if(h>0)if(u=o*l-a,d=o*a-l,v=s*h,u>=0)if(d>=-v)if(d<=v){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Uo).addScaledVector(vs,d),f}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);const n=Jn.dot(this.direction),r=Jn.dot(Jn)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,r,s){No.subVectors(e,t),xs.subVectors(n,t),Fo.crossVectors(No,xs);let o=this.direction.dot(Fo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,t);const l=a*this.direction.dot(xs.crossVectors(ci,xs));if(l<0)return null;const c=a*this.direction.dot(No.cross(ci));if(c<0||l+c>o)return null;const h=-a*ci.dot(Fo);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae{constructor(t,e,n,r,s,o,a,l,c,h,u,d,f,v,x,_){Ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,h,u,d,f,v,x,_)}set(t,e,n,r,s,o,a,l,c,h,u,d,f,v,x,_){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=v,g[11]=x,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/er.setFromMatrixColumn(t,0).length(),s=1/er.setFromMatrixColumn(t,1).length(),o=1/er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,v=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+v*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=v+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,v=c*h,x=c*u;e[0]=d+x*a,e[4]=v*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-v,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,v=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=v+f*a,e[1]=f+v*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,v=a*h,x=a*u;e[0]=l*h,e[4]=v*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,v=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=v*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+v,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*c,v=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yf,t,Mf)}lookAt(t,e,n){const r=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),hi.crossVectors(n,Tn),hi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),hi.crossVectors(n,Tn)),hi.normalize(),ys.crossVectors(Tn,hi),r[0]=hi.x,r[4]=ys.x,r[8]=Tn.x,r[1]=hi.y,r[5]=ys.y,r[9]=Tn.y,r[2]=hi.z,r[6]=ys.z,r[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],v=n[2],x=n[6],_=n[10],g=n[14],L=n[3],C=n[7],M=n[11],N=n[15],U=r[0],B=r[4],k=r[8],E=r[12],T=r[1],I=r[5],W=r[9],q=r[13],j=r[2],K=r[6],Q=r[10],mt=r[14],nt=r[3],At=r[7],Ft=r[11],Xt=r[15];return s[0]=o*U+a*T+l*j+c*nt,s[4]=o*B+a*I+l*K+c*At,s[8]=o*k+a*W+l*Q+c*Ft,s[12]=o*E+a*q+l*mt+c*Xt,s[1]=h*U+u*T+d*j+f*nt,s[5]=h*B+u*I+d*K+f*At,s[9]=h*k+u*W+d*Q+f*Ft,s[13]=h*E+u*q+d*mt+f*Xt,s[2]=v*U+x*T+_*j+g*nt,s[6]=v*B+x*I+_*K+g*At,s[10]=v*k+x*W+_*Q+g*Ft,s[14]=v*E+x*q+_*mt+g*Xt,s[3]=L*U+C*T+M*j+N*nt,s[7]=L*B+C*I+M*K+N*At,s[11]=L*k+C*W+M*Q+N*Ft,s[15]=L*E+C*q+M*mt+N*Xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],x=t[7],_=t[11],g=t[15];return v*(+s*l*u-r*c*u-s*a*d+n*c*d+r*a*f-n*l*f)+x*(+e*l*f-e*c*d+s*o*d-r*o*f+r*c*h-s*l*h)+_*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+g*(-r*a*h-e*l*u+e*a*d+r*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],x=t[13],_=t[14],g=t[15],L=u*_*c-x*d*c+x*l*f-a*_*f-u*l*g+a*d*g,C=v*d*c-h*_*c-v*l*f+o*_*f+h*l*g-o*d*g,M=h*x*c-v*u*c+v*a*f-o*x*f-h*a*g+o*u*g,N=v*u*l-h*x*l-v*a*d+o*x*d+h*a*_-o*u*_,U=e*L+n*C+r*M+s*N;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/U;return t[0]=L*B,t[1]=(x*d*s-u*_*s-x*r*f+n*_*f+u*r*g-n*d*g)*B,t[2]=(a*_*s-x*l*s+x*r*c-n*_*c-a*r*g+n*l*g)*B,t[3]=(u*l*s-a*d*s-u*r*c+n*d*c+a*r*f-n*l*f)*B,t[4]=C*B,t[5]=(h*_*s-v*d*s+v*r*f-e*_*f-h*r*g+e*d*g)*B,t[6]=(v*l*s-o*_*s-v*r*c+e*_*c+o*r*g-e*l*g)*B,t[7]=(o*d*s-h*l*s+h*r*c-e*d*c-o*r*f+e*l*f)*B,t[8]=M*B,t[9]=(v*u*s-h*x*s-v*n*f+e*x*f+h*n*g-e*u*g)*B,t[10]=(o*x*s-v*a*s+v*n*c-e*x*c-o*n*g+e*a*g)*B,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*B,t[12]=N*B,t[13]=(h*x*r-v*u*r+v*n*d-e*x*d-h*n*_+e*u*_)*B,t[14]=(v*a*r-o*x*r-v*n*l+e*x*l+o*n*_-e*a*_)*B,t[15]=(o*u*r-h*a*r+h*n*l-e*u*l-o*n*d+e*a*d)*B,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,v=s*u,x=o*h,_=o*u,g=a*u,L=l*c,C=l*h,M=l*u,N=n.x,U=n.y,B=n.z;return r[0]=(1-(x+g))*N,r[1]=(f+M)*N,r[2]=(v-C)*N,r[3]=0,r[4]=(f-M)*U,r[5]=(1-(d+g))*U,r[6]=(_+L)*U,r[7]=0,r[8]=(v+C)*B,r[9]=(_-L)*B,r[10]=(1-(d+x))*B,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=er.set(r[0],r[1],r[2]).length();const o=er.set(r[4],r[5],r[6]).length(),a=er.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Fn.copy(this);const c=1/s,h=1/o,u=1/a;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,e.setFromRotationMatrix(Fn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=$n,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-r),d=(e+t)/(e-t),f=(n+r)/(n-r);let v,x;if(l)v=s/(o-s),x=o*s/(o-s);else if(a===$n)v=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===oo)v=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=$n,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-r),d=-(e+t)/(e-t),f=-(n+r)/(n-r);let v,x;if(l)v=1/(o-s),x=o/(o-s);else if(a===$n)v=-2/(o-s),x=-(o+s)/(o-s);else if(a===oo)v=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const er=new R,Fn=new Ae,yf=new R(0,0,0),Mf=new R(1,1,1),hi=new R,ys=new R,Tn=new R,nc=new Ae,ic=new Oi;class kn{constructor(t=0,e=0,n=0,r=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ic.setFromEuler(this),this.setFromQuaternion(ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class Tl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Sf=0;const rc=new R,nr=new Oi,Qn=new Ae,Ms=new R,zr=new R,bf=new R,Ef=new Oi,sc=new R(1,0,0),oc=new R(0,1,0),ac=new R(0,0,1),lc={type:"added"},Tf={type:"removed"},ir={type:"childadded",child:null},Oo={type:"childremoved",child:null};class Ze extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new R,e=new kn,n=new Oi,r=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ae},normalMatrix:{value:new fe}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=Ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(sc,t)}rotateY(t){return this.rotateOnAxis(oc,t)}rotateZ(t){return this.rotateOnAxis(ac,t)}translateOnAxis(t,e){return rc.copy(t).applyQuaternion(this.quaternion),this.position.add(rc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sc,t)}translateY(t){return this.translateOnAxis(oc,t)}translateZ(t){return this.translateOnAxis(ac,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ms.copy(t):Ms.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(zr,Ms,this.up):Qn.lookAt(Ms,zr,this.up),this.quaternion.setFromRotationMatrix(Qn),r&&(Qn.extractRotation(r.matrixWorld),nr.setFromRotationMatrix(Qn),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lc),ir.child=t,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tf),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lc),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,bf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Ef,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=r,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Ze.DEFAULT_UP=new R(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const On=new R,ti=new R,Bo=new R,ei=new R,rr=new R,sr=new R,cc=new R,zo=new R,ko=new R,Ho=new R,Vo=new ze,Go=new ze,Wo=new ze;class Un{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),On.subVectors(t,e),r.cross(On);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){On.subVectors(r,e),ti.subVectors(n,e),Bo.subVectors(t,e);const o=On.dot(On),a=On.dot(ti),l=On.dot(Bo),c=ti.dot(ti),h=ti.dot(Bo),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,v=(o*h-a*l)*d;return s.set(1-f-v,v,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ei.x),l.addScaledVector(o,ei.y),l.addScaledVector(a,ei.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return Vo.setScalar(0),Go.setScalar(0),Wo.setScalar(0),Vo.fromBufferAttribute(t,e),Go.fromBufferAttribute(t,n),Wo.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Vo,s.x),o.addScaledVector(Go,s.y),o.addScaledVector(Wo,s.z),o}static isFrontFacing(t,e,n,r){return On.subVectors(n,e),ti.subVectors(t,e),On.cross(ti).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),On.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Un.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;rr.subVectors(r,n),sr.subVectors(s,n),zo.subVectors(t,n);const l=rr.dot(zo),c=sr.dot(zo);if(l<=0&&c<=0)return e.copy(n);ko.subVectors(t,r);const h=rr.dot(ko),u=sr.dot(ko);if(h>=0&&u<=h)return e.copy(r);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(rr,o);Ho.subVectors(t,s);const f=rr.dot(Ho),v=sr.dot(Ho);if(v>=0&&f<=v)return e.copy(s);const x=f*c-l*v;if(x<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(sr,a);const _=h*v-f*u;if(_<=0&&u-h>=0&&f-v>=0)return cc.subVectors(s,r),a=(u-h)/(u-h+(f-v)),e.copy(r).addScaledVector(cc,a);const g=1/(_+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(rr,o).addScaledVector(sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Xo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class _e{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=we.workingColorSpace){if(t=bl(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Xo(o,s,t+1/3),this.g=Xo(o,s,t),this.b=Xo(o,s,t-1/3)}return we.colorSpaceToWorking(this,r),this}setStyle(t,e=Dn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Dn){const n=zh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return we.workingToColorSpace(pn.copy(this),t),Math.round(ge(pn.r*255,0,255))*65536+Math.round(ge(pn.g*255,0,255))*256+Math.round(ge(pn.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(pn.copy(this),e);const n=pn.r,r=pn.g,s=pn.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Dn){we.workingToColorSpace(pn.copy(this),t);const e=pn.r,n=pn.g,r=pn.b;return t!==Dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(Ss);const n=qr(ui.h,Ss.h,e),r=qr(ui.s,Ss.s,e),s=qr(ui.l,Ss.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new _e;_e.NAMES=zh;let wf=0;class xi extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=xr,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fa,this.blendDst=pa,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fa&&(n.blendSrc=this.blendSrc),this.blendDst!==pa&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class lo extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const je=new R,bs=new yt;let Af=0;class an{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Af++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jl,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bs.fromBufferAttribute(this,e),bs.applyMatrix3(t),this.setXY(e,bs.x,bs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=pr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=gn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pr(e,this.array)),e}setX(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pr(e,this.array)),e}setY(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pr(e,this.array)),e}setW(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),r=gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),r=gn(r,this.array),s=gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jl&&(t.usage=this.usage),t}}class kh extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Hh extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class hn extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Cf=0;const Ln=new Ae,$o=new Ze,or=new R,wn=new Vi,kr=new Vi,sn=new R;class be extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Oh(t)?Hh:kh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new fe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return $o.lookAt(t),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new hn(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];wn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];kr.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(wn.min,kr.min),wn.expandByPoint(sn),sn.addVectors(wn.max,kr.max),wn.expandByPoint(sn)):(wn.expandByPoint(kr.min),wn.expandByPoint(kr.max))}wn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)sn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(sn));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)sn.fromBufferAttribute(a,c),l&&(or.fromBufferAttribute(t,c),sn.add(or)),r=Math.max(r,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let k=0;k<n.count;k++)a[k]=new R,l[k]=new R;const c=new R,h=new R,u=new R,d=new yt,f=new yt,v=new yt,x=new R,_=new R;function g(k,E,T){c.fromBufferAttribute(n,k),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,T),d.fromBufferAttribute(s,k),f.fromBufferAttribute(s,E),v.fromBufferAttribute(s,T),h.sub(c),u.sub(c),f.sub(d),v.sub(d);const I=1/(f.x*v.y-v.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(I),_.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(I),a[k].add(x),a[E].add(x),a[T].add(x),l[k].add(_),l[E].add(_),l[T].add(_))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let k=0,E=L.length;k<E;++k){const T=L[k],I=T.start,W=T.count;for(let q=I,j=I+W;q<j;q+=3)g(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const C=new R,M=new R,N=new R,U=new R;function B(k){N.fromBufferAttribute(r,k),U.copy(N);const E=a[k];C.copy(E),C.sub(N.multiplyScalar(N.dot(E))).normalize(),M.crossVectors(U,E);const I=M.dot(l[k])<0?-1:1;o.setXYZW(k,C.x,C.y,C.z,I)}for(let k=0,E=L.length;k<E;++k){const T=L[k],I=T.start,W=T.count;for(let q=I,j=I+W;q<j;q+=3)B(t.getX(q+0)),B(t.getX(q+1)),B(t.getX(q+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new R,s=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),x=t.getX(d+1),_=t.getX(d+2);r.fromBufferAttribute(e,v),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,_),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,v=0;for(let x=0,_=l.length;x<_;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[v++]=c[f++]}return new an(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hc=new Ae,Ti=new cs,Es=new Gi,uc=new R,Ts=new R,ws=new R,As=new R,Yo=new R,Cs=new R,dc=new R,Rs=new R;class qe extends Ze{constructor(t=new be,e=new lo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Cs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Yo.fromBufferAttribute(u,t),o?Cs.addScaledVector(Yo,h):Cs.addScaledVector(Yo.sub(e),h))}e.add(Cs)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(s),Ti.copy(t.ray).recast(t.near),!(Es.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Es,uc)===null||Ti.origin.distanceToSquared(uc)>(t.far-t.near)**2))&&(hc.copy(s).invert(),Ti.copy(t.ray).applyMatrix4(hc),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=d.length;v<x;v++){const _=d[v],g=o[_.materialIndex],L=Math.max(_.start,f.start),C=Math.min(a.count,Math.min(_.start+_.count,f.start+f.count));for(let M=L,N=C;M<N;M+=3){const U=a.getX(M),B=a.getX(M+1),k=a.getX(M+2);r=Ps(this,g,t,n,c,h,u,U,B,k),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{const v=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let _=v,g=x;_<g;_+=3){const L=a.getX(_),C=a.getX(_+1),M=a.getX(_+2);r=Ps(this,o,t,n,c,h,u,L,C,M),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,x=d.length;v<x;v++){const _=d[v],g=o[_.materialIndex],L=Math.max(_.start,f.start),C=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let M=L,N=C;M<N;M+=3){const U=M,B=M+1,k=M+2;r=Ps(this,g,t,n,c,h,u,U,B,k),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{const v=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let _=v,g=x;_<g;_+=3){const L=_,C=_+1,M=_+2;r=Ps(this,o,t,n,c,h,u,L,C,M),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}}}function Rf(i,t,e,n,r,s,o,a){let l;if(t.side===vn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===_i,a),l===null)return null;Rs.copy(a),Rs.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Rs);return c<e.near||c>e.far?null:{distance:c,point:Rs.clone(),object:i}}function Ps(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,Ts),i.getVertexPosition(l,ws),i.getVertexPosition(c,As);const h=Rf(i,t,e,n,Ts,ws,As,dc);if(h){const u=new R;Un.getBarycoord(dc,Ts,ws,As,u),r&&(h.uv=Un.getInterpolatedAttribute(r,a,l,c,u,new yt)),s&&(h.uv1=Un.getInterpolatedAttribute(s,a,l,c,u,new yt)),o&&(h.normal=Un.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new R,materialIndex:0};Un.getNormal(Ts,ws,As,d.normal),h.face=d,h.barycoord=u}return h}class Rr extends be{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;v("z","y","x",-1,-1,n,e,t,o,s,0),v("z","y","x",1,-1,n,e,-t,o,s,1),v("x","z","y",1,1,t,n,e,r,o,2),v("x","z","y",1,-1,t,n,-e,r,o,3),v("x","y","z",1,-1,t,e,n,r,s,4),v("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new hn(c,3)),this.setAttribute("normal",new hn(h,3)),this.setAttribute("uv",new hn(u,2));function v(x,_,g,L,C,M,N,U,B,k,E){const T=M/B,I=N/k,W=M/2,q=N/2,j=U/2,K=B+1,Q=k+1;let mt=0,nt=0;const At=new R;for(let Ft=0;Ft<Q;Ft++){const Xt=Ft*I-q;for(let he=0;he<K;he++){const ye=he*T-W;At[x]=ye*L,At[_]=Xt*C,At[g]=j,c.push(At.x,At.y,At.z),At[x]=0,At[_]=0,At[g]=U>0?1:-1,h.push(At.x,At.y,At.z),u.push(he/B),u.push(1-Ft/k),mt+=1}}for(let Ft=0;Ft<k;Ft++)for(let Xt=0;Xt<B;Xt++){const he=d+Xt+K*Ft,ye=d+Xt+K*(Ft+1),Ce=d+(Xt+1)+K*(Ft+1),Me=d+(Xt+1)+K*Ft;l.push(he,ye,Me),l.push(ye,Ce,Me),nt+=6}a.addGroup(f,nt,E),f+=nt,d+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function wr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function _n(i){const t={};for(let e=0;e<i.length;e++){const n=wr(i[e]);for(const r in n)t[r]=n[r]}return t}function Pf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}const Lf={clone:wr,merge:_n};var Df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,If=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vi extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Df,this.fragmentShader=If,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wr(t.uniforms),this.uniformsGroups=Pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Gh extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new R,fc=new yt,pc=new yt;class Cn extends Gh{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return is*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,fc,pc),e.subVectors(pc,fc)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(yr*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ar=-90,lr=1;class Uf extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Cn(ar,lr,t,e);r.layers=this.layers,this.add(r);const s=new Cn(ar,lr,t,e);s.layers=this.layers,this.add(s);const o=new Cn(ar,lr,t,e);o.layers=this.layers,this.add(o);const a=new Cn(ar,lr,t,e);a.layers=this.layers,this.add(a);const l=new Cn(ar,lr,t,e);l.layers=this.layers,this.add(l);const c=new Cn(ar,lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Wh extends xn{constructor(t=[],e=br,n,r,s,o,a,l,c,h){super(t,e,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nf extends Bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Wh(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Rr(5,5,5),s=new vi({name:"CubemapFromEquirect",uniforms:wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:pi});s.uniforms.tEquirect.value=e;const o=new qe(r,s),a=e.minFilter;return e.minFilter===Ui&&(e.minFilter=Wn),new Uf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}class Ls extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ff={type:"move"};class qo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ls,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ls,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ls,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const _=e.getJointPose(x,n),g=this._getHandJoint(c,x);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ff)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ls;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Xh extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Of extends xn{constructor(t=null,e=1,n=1,r,s,o,a,l,c=Rn,h=Rn,u,d){super(null,o,a,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mc extends an{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const cr=new Ae,gc=new Ae,Ds=[],_c=new Vi,Bf=new Ae,Hr=new qe,Vr=new Gi;class zf extends qe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Bf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),_c.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(_c)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),Vr.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,cr),gc.multiplyMatrices(n,cr),Hr.matrixWorld=gc,Hr.raycast(t,Ds);for(let o=0,a=Ds.length;o<a;o++){const l=Ds[o];l.instanceId=s,l.object=this,e.push(l)}Ds.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Of(new Float32Array(r*this.count),r,this.count,vl,Xn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const jo=new R,kf=new R,Hf=new fe;class Vn{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=jo.subVectors(n,e).cross(kf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(jo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Hf.getNormalMatrix(t),r=this.coplanarPoint(jo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new Gi,Vf=new yt(.5,.5),Is=new R;class wl{constructor(t=new Vn,e=new Vn,n=new Vn,r=new Vn,s=new Vn,o=new Vn){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],v=s[8],x=s[9],_=s[10],g=s[11],L=s[12],C=s[13],M=s[14],N=s[15];if(r[0].setComponents(c-o,f-h,g-v,N-L).normalize(),r[1].setComponents(c+o,f+h,g+v,N+L).normalize(),r[2].setComponents(c+a,f+u,g+x,N+C).normalize(),r[3].setComponents(c-a,f-u,g-x,N-C).normalize(),n)r[4].setComponents(l,d,_,M).normalize(),r[5].setComponents(c-l,f-d,g-_,N-M).normalize();else if(r[4].setComponents(c-l,f-d,g-_,N-M).normalize(),e===$n)r[5].setComponents(c+l,f+d,g+_,N+M).normalize();else if(e===oo)r[5].setComponents(l,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){wi.center.set(0,0,0);const e=Vf.distanceTo(t.center);return wi.radius=.7071067811865476+e,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Is.x=r.normal.x>0?t.max.x:t.min.x,Is.y=r.normal.y>0?t.max.y:t.min.y,Is.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Is)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ri extends xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const co=new R,ho=new R,vc=new Ae,Gr=new cs,Us=new Gi,Zo=new R,xc=new R;class jr extends Ze{constructor(t=new be,e=new ri){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)co.fromBufferAttribute(e,r-1),ho.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=co.distanceTo(ho);t.setAttribute("lineDistance",new hn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Us.copy(n.boundingSphere),Us.applyMatrix4(r),Us.radius+=s,t.ray.intersectsSphere(Us)===!1)return;vc.copy(r).invert(),Gr.copy(t.ray).applyMatrix4(vc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let x=f,_=v-1;x<_;x+=c){const g=h.getX(x),L=h.getX(x+1),C=Ns(this,t,Gr,l,g,L,x);C&&e.push(C)}if(this.isLineLoop){const x=h.getX(v-1),_=h.getX(f),g=Ns(this,t,Gr,l,x,_,v-1);g&&e.push(g)}}else{const f=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let x=f,_=v-1;x<_;x+=c){const g=Ns(this,t,Gr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=Ns(this,t,Gr,l,v-1,f,v-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ns(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(co.fromBufferAttribute(a,r),ho.fromBufferAttribute(a,s),e.distanceSqToSegment(co,ho,Zo,xc)>n)return;Zo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Zo);if(!(c<t.near||c>t.far))return{distance:c,point:xc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const yc=new R,Mc=new R;class uo extends jr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)yc.fromBufferAttribute(e,r),Mc.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+yc.distanceTo(Mc);t.setAttribute("lineDistance",new hn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Gf extends jr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class tl extends xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Sc=new Ae,el=new cs,Fs=new Gi,Os=new R;class bc extends Ze{constructor(t=new be,e=new tl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere),Fs.applyMatrix4(r),Fs.radius+=s,t.ray.intersectsSphere(Fs)===!1)return;Sc.copy(r).invert(),el.copy(t.ray).applyMatrix4(Sc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let v=d,x=f;v<x;v++){const _=c.getX(v);Os.fromBufferAttribute(u,_),Ec(Os,_,l,r,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let v=d,x=f;v<x;v++)Os.fromBufferAttribute(u,v),Ec(Os,v,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ec(i,t,e,n,r,s,o){const a=el.distanceSqToPoint(i);if(a<e){const l=new R;el.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class $h extends xn{constructor(t,e,n=Fi,r,s,o,a=Rn,l=Rn,c,h=es,u=1){if(h!==es&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new El(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Yh extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Al extends be{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],d=[],f=[];let v=0;const x=[],_=n/2;let g=0;L(),o===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new hn(u,3)),this.setAttribute("normal",new hn(d,3)),this.setAttribute("uv",new hn(f,2));function L(){const M=new R,N=new R;let U=0;const B=(e-t)/n;for(let k=0;k<=s;k++){const E=[],T=k/s,I=T*(e-t)+t;for(let W=0;W<=r;W++){const q=W/r,j=q*l+a,K=Math.sin(j),Q=Math.cos(j);N.x=I*K,N.y=-T*n+_,N.z=I*Q,u.push(N.x,N.y,N.z),M.set(K,B,Q).normalize(),d.push(M.x,M.y,M.z),f.push(q,1-T),E.push(v++)}x.push(E)}for(let k=0;k<r;k++)for(let E=0;E<s;E++){const T=x[E][k],I=x[E+1][k],W=x[E+1][k+1],q=x[E][k+1];(t>0||E!==0)&&(h.push(T,I,q),U+=3),(e>0||E!==s-1)&&(h.push(I,W,q),U+=3)}c.addGroup(g,U,0),g+=U}function C(M){const N=v,U=new yt,B=new R;let k=0;const E=M===!0?t:e,T=M===!0?1:-1;for(let W=1;W<=r;W++)u.push(0,_*T,0),d.push(0,T,0),f.push(.5,.5),v++;const I=v;for(let W=0;W<=r;W++){const j=W/r*l+a,K=Math.cos(j),Q=Math.sin(j);B.x=E*Q,B.y=_*T,B.z=E*K,u.push(B.x,B.y,B.z),d.push(0,T,0),U.x=K*.5+.5,U.y=Q*.5*T+.5,f.push(U.x,U.y),v++}for(let W=0;W<r;W++){const q=N+W,j=I+W;M===!0?h.push(j,j+1,q):h.push(j+1,j,q),k+=3}c.addGroup(g,k,M===!0?1:2),g+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Al(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const Bs=new R,zs=new R,Ko=new R,ks=new Un;class Wf extends be{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const r=Math.pow(10,4),s=Math.cos(yr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let v=0;v<l;v+=3){o?(c[0]=o.getX(v),c[1]=o.getX(v+1),c[2]=o.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);const{a:x,b:_,c:g}=ks;if(x.fromBufferAttribute(a,c[0]),_.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),ks.getNormal(Ko),u[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,u[1]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let L=0;L<3;L++){const C=(L+1)%3,M=u[L],N=u[C],U=ks[h[L]],B=ks[h[C]],k=`${M}_${N}`,E=`${N}_${M}`;E in d&&d[E]?(Ko.dot(d[E].normal)<=s&&(f.push(U.x,U.y,U.z),f.push(B.x,B.y,B.z)),d[E]=null):k in d||(d[k]={index0:c[L],index1:c[C],normal:Ko.clone()})}}for(const v in d)if(d[v]){const{index0:x,index1:_}=d[v];Bs.fromBufferAttribute(a,x),zs.fromBufferAttribute(a,_),f.push(Bs.x,Bs.y,Bs.z),f.push(zs.x,zs.y,zs.z)}this.setAttribute("position",new hn(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const h=n[r],d=n[r+1]-h,f=(o-h)/d;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new yt:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new R,r=[],s=[],o=[],a=new R,l=new Ae;for(let f=0;f<=t;f++){const v=f/t;r[f]=this.getTangentAt(v,new R)}s[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(ge(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,v))}o[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(ge(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let v=1;v<=t;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],f*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Cl extends qn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Xf extends Cl{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Rl(){let i=0,t=0,e=0,n=0;function r(s,o,a,l){i=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,r(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const Hs=new R,Jo=new Rl,Qo=new Rl,ta=new Rl;class $f extends qn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new R){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(Hs.subVectors(r[0],r[1]).add(r[0]),c=Hs);const u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Hs.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Hs),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),v<1e-4&&(v=x),_<1e-4&&(_=x),Jo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,v,x,_),Qo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,v,x,_),ta.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,v,x,_)}else this.curveType==="catmullrom"&&(Jo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Qo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ta.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Jo.calc(l),Qo.calc(l),ta.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new R().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Tc(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*i+e}function Yf(i,t){const e=1-i;return e*e*t}function qf(i,t){return 2*(1-i)*i*t}function jf(i,t){return i*i*t}function Zr(i,t,e,n){return Yf(i,t)+qf(i,e)+jf(i,n)}function Zf(i,t){const e=1-i;return e*e*e*t}function Kf(i,t){const e=1-i;return 3*e*e*i*t}function Jf(i,t){return 3*(1-i)*i*i*t}function Qf(i,t){return i*i*i*t}function Kr(i,t,e,n,r){return Zf(i,t)+Kf(i,e)+Jf(i,n)+Qf(i,r)}class qh extends qn{constructor(t=new yt,e=new yt,n=new yt,r=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new yt){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Kr(t,r.x,s.x,o.x,a.x),Kr(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class tp extends qn{constructor(t=new R,e=new R,n=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new R){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Kr(t,r.x,s.x,o.x,a.x),Kr(t,r.y,s.y,o.y,a.y),Kr(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class jh extends qn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ep extends qn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zh extends qn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Zr(t,r.x,s.x,o.x),Zr(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class np extends qn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Zr(t,r.x,s.x,o.x),Zr(t,r.y,s.y,o.y),Zr(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kh extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Tc(a,l.x,c.x,h.x,u.x),Tc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new yt().fromArray(r))}return this}}var nl=Object.freeze({__proto__:null,ArcCurve:Xf,CatmullRomCurve3:$f,CubicBezierCurve:qh,CubicBezierCurve3:tp,EllipseCurve:Cl,LineCurve:jh,LineCurve3:ep,QuadraticBezierCurve:Zh,QuadraticBezierCurve3:np,SplineCurve:Kh});class ip extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new nl[r.type]().fromJSON(r))}return this}}class wc extends ip{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new jh(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new Zh(this.currentPoint.clone(),new yt(t,e),new yt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){const a=new qh(this.currentPoint.clone(),new yt(t,e),new yt(n,r),new yt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Kh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,o,a,l),this}absellipse(t,e,n,r,s,o,a,l){const c=new Cl(t,e,n,r,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Pl extends wc{constructor(t){super(t),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new wc().fromJSON(r))}return this}}function rp(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=Jh(i,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=cp(i,t,s,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<r;d+=e){const f=i[d],v=i[d+1];f<a&&(a=f),v<l&&(l=v),f>h&&(h=f),v>u&&(u=v)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ss(s,o,e,a,l,c,0),o}function Jh(i,t,e,n,r){let s;if(r===yp(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=Ac(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Ac(o/n|0,i[o],i[o+1],s);return s&&Ar(s,s.next)&&(as(s),s=s.next),s}function zi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ar(e,e.next)||$e(e.prev,e,e.next)===0)){if(as(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ss(i,t,e,n,r,s,o){if(!i)return;!o&&s&&pp(i,n,r,s);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?op(i,n,r,s):sp(i)){t.push(l.i,i.i,c.i),as(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ap(zi(i),t),ss(i,t,e,n,r,s,2)):o===2&&lp(i,t,e,n,r,s):ss(zi(i),t,e,n,r,s,1);break}}}function sp(i){const t=i.prev,e=i,n=i.next;if($e(t,e,n)>=0)return!1;const r=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(r,s,o),u=Math.min(a,l,c),d=Math.max(r,s,o),f=Math.max(a,l,c);let v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=d&&v.y>=u&&v.y<=f&&$r(r,a,s,l,o,c,v.x,v.y)&&$e(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function op(i,t,e,n){const r=i.prev,s=i,o=i.next;if($e(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,d=o.y,f=Math.min(a,l,c),v=Math.min(h,u,d),x=Math.max(a,l,c),_=Math.max(h,u,d),g=il(f,v,t,e,n),L=il(x,_,t,e,n);let C=i.prevZ,M=i.nextZ;for(;C&&C.z>=g&&M&&M.z<=L;){if(C.x>=f&&C.x<=x&&C.y>=v&&C.y<=_&&C!==r&&C!==o&&$r(a,h,l,u,c,d,C.x,C.y)&&$e(C.prev,C,C.next)>=0||(C=C.prevZ,M.x>=f&&M.x<=x&&M.y>=v&&M.y<=_&&M!==r&&M!==o&&$r(a,h,l,u,c,d,M.x,M.y)&&$e(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;C&&C.z>=g;){if(C.x>=f&&C.x<=x&&C.y>=v&&C.y<=_&&C!==r&&C!==o&&$r(a,h,l,u,c,d,C.x,C.y)&&$e(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;M&&M.z<=L;){if(M.x>=f&&M.x<=x&&M.y>=v&&M.y<=_&&M!==r&&M!==o&&$r(a,h,l,u,c,d,M.x,M.y)&&$e(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ap(i,t){let e=i;do{const n=e.prev,r=e.next.next;!Ar(n,r)&&tu(n,e,e.next,r)&&os(n,r)&&os(r,n)&&(t.push(n.i,e.i,r.i),as(e),as(e.next),e=i=r),e=e.next}while(e!==i);return zi(e)}function lp(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_p(o,a)){let l=eu(o,a);o=zi(o,o.next),l=zi(l,l.next),ss(o,t,e,n,r,s,0),ss(l,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function cp(i,t,e,n){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,l=s<o-1?t[s+1]*n:i.length,c=Jh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(gp(c))}r.sort(hp);for(let s=0;s<r.length;s++)e=up(r[s],e);return e}function hp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function up(i,t){const e=dp(i,t);if(!e)return t;const n=eu(e,i);return zi(n,n.next),zi(e,e.next)}function dp(i,t){let e=t;const n=i.x,r=i.y;let s=-1/0,o;if(Ar(i,e))return e;do{if(Ar(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Qh(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){const u=Math.abs(r-e.y)/(n-e.x);os(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&fp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function fp(i,t){return $e(i.prev,i,t.prev)<0&&$e(t.next,i,i.next)<0}function pp(i,t,e,n){let r=i;do r.z===0&&(r.z=il(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,mp(r)}function mp(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function il(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function gp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qh(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function $r(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&Qh(i,t,e,n,r,s,o,a)}function _p(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!vp(i,t)&&(os(i,t)&&os(t,i)&&xp(i,t)&&($e(i.prev,i,t.prev)||$e(i,t.prev,t))||Ar(i,t)&&$e(i.prev,i,i.next)>0&&$e(t.prev,t,t.next)>0)}function $e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ar(i,t){return i.x===t.x&&i.y===t.y}function tu(i,t,e,n){const r=Gs($e(i,t,e)),s=Gs($e(i,t,n)),o=Gs($e(e,n,i)),a=Gs($e(e,n,t));return!!(r!==s&&o!==a||r===0&&Vs(i,e,t)||s===0&&Vs(i,n,t)||o===0&&Vs(e,i,n)||a===0&&Vs(e,t,n))}function Vs(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Gs(i){return i>0?1:i<0?-1:0}function vp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&tu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function os(i,t){return $e(i.prev,i,i.next)<0?$e(i,t,i.next)>=0&&$e(i,i.prev,t)>=0:$e(i,t,i.prev)<0||$e(i,i.next,t)<0}function xp(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function eu(i,t){const e=rl(i.i,i.x,i.y),n=rl(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Ac(i,t,e,n){const r=rl(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function as(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yp(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Mp{static triangulate(t,e,n=2){return rp(t,e,n)}}class _r{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return _r.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];Cc(t),Rc(n,t);let o=t.length;e.forEach(Cc);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,Rc(n,e[l]);const a=Mp.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Cc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Rc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class go extends be{constructor(t=new Pl([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new hn(r,3)),this.setAttribute("uv",new hn(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,L=e.UVGenerator!==void 0?e.UVGenerator:Sp;let C,M=!1,N,U,B,k;g&&(C=g.getSpacedPoints(h),M=!0,d=!1,N=g.computeFrenetFrames(h,!1),U=new R,B=new R,k=new R),d||(_=0,f=0,v=0,x=0);const E=a.extractPoints(c);let T=E.shape;const I=E.holes;if(!_r.isClockWise(T)){T=T.reverse();for(let ut=0,ct=I.length;ut<ct;ut++){const ot=I[ut];_r.isClockWise(ot)&&(I[ut]=ot.reverse())}}function q(ut){const ot=10000000000000001e-36;let at=ut[0];for(let Pt=1;Pt<=ut.length;Pt++){const _t=Pt%ut.length,Ct=ut[_t],se=Ct.x-at.x,ie=Ct.y-at.y,A=se*se+ie*ie,y=Math.max(Math.abs(Ct.x),Math.abs(Ct.y),Math.abs(at.x),Math.abs(at.y)),Y=ot*y*y;if(A<=Y){ut.splice(_t,1),Pt--;continue}at=Ct}}q(T),I.forEach(q);const j=I.length,K=T;for(let ut=0;ut<j;ut++){const ct=I[ut];T=T.concat(ct)}function Q(ut,ct,ot){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(ct,ot)}const mt=T.length;function nt(ut,ct,ot){let at,Pt,_t;const Ct=ut.x-ct.x,se=ut.y-ct.y,ie=ot.x-ut.x,A=ot.y-ut.y,y=Ct*Ct+se*se,Y=Ct*A-se*ie;if(Math.abs(Y)>Number.EPSILON){const tt=Math.sqrt(y),lt=Math.sqrt(ie*ie+A*A),it=ct.x-se/tt,Lt=ct.y+Ct/tt,Tt=ot.x-A/lt,Mt=ot.y+ie/lt,jt=((Tt-it)*A-(Mt-Lt)*ie)/(Ct*A-se*ie);at=it+Ct*jt-ut.x,Pt=Lt+se*jt-ut.y;const dt=at*at+Pt*Pt;if(dt<=2)return new yt(at,Pt);_t=Math.sqrt(dt/2)}else{let tt=!1;Ct>Number.EPSILON?ie>Number.EPSILON&&(tt=!0):Ct<-Number.EPSILON?ie<-Number.EPSILON&&(tt=!0):Math.sign(se)===Math.sign(A)&&(tt=!0),tt?(at=-se,Pt=Ct,_t=Math.sqrt(y)):(at=Ct,Pt=se,_t=Math.sqrt(y/2))}return new yt(at/_t,Pt/_t)}const At=[];for(let ut=0,ct=K.length,ot=ct-1,at=ut+1;ut<ct;ut++,ot++,at++)ot===ct&&(ot=0),at===ct&&(at=0),At[ut]=nt(K[ut],K[ot],K[at]);const Ft=[];let Xt,he=At.concat();for(let ut=0,ct=j;ut<ct;ut++){const ot=I[ut];Xt=[];for(let at=0,Pt=ot.length,_t=Pt-1,Ct=at+1;at<Pt;at++,_t++,Ct++)_t===Pt&&(_t=0),Ct===Pt&&(Ct=0),Xt[at]=nt(ot[at],ot[_t],ot[Ct]);Ft.push(Xt),he=he.concat(Xt)}let ye;if(_===0)ye=_r.triangulateShape(K,I);else{const ut=[],ct=[];for(let ot=0;ot<_;ot++){const at=ot/_,Pt=f*Math.cos(at*Math.PI/2),_t=v*Math.sin(at*Math.PI/2)+x;for(let Ct=0,se=K.length;Ct<se;Ct++){const ie=Q(K[Ct],At[Ct],_t);Jt(ie.x,ie.y,-Pt),at===0&&ut.push(ie)}for(let Ct=0,se=j;Ct<se;Ct++){const ie=I[Ct];Xt=Ft[Ct];const A=[];for(let y=0,Y=ie.length;y<Y;y++){const tt=Q(ie[y],Xt[y],_t);Jt(tt.x,tt.y,-Pt),at===0&&A.push(tt)}at===0&&ct.push(A)}}ye=_r.triangulateShape(ut,ct)}const Ce=ye.length,Me=v+x;for(let ut=0;ut<mt;ut++){const ct=d?Q(T[ut],he[ut],Me):T[ut];M?(B.copy(N.normals[0]).multiplyScalar(ct.x),U.copy(N.binormals[0]).multiplyScalar(ct.y),k.copy(C[0]).add(B).add(U),Jt(k.x,k.y,k.z)):Jt(ct.x,ct.y,0)}for(let ut=1;ut<=h;ut++)for(let ct=0;ct<mt;ct++){const ot=d?Q(T[ct],he[ct],Me):T[ct];M?(B.copy(N.normals[ut]).multiplyScalar(ot.x),U.copy(N.binormals[ut]).multiplyScalar(ot.y),k.copy(C[ut]).add(B).add(U),Jt(k.x,k.y,k.z)):Jt(ot.x,ot.y,u/h*ut)}for(let ut=_-1;ut>=0;ut--){const ct=ut/_,ot=f*Math.cos(ct*Math.PI/2),at=v*Math.sin(ct*Math.PI/2)+x;for(let Pt=0,_t=K.length;Pt<_t;Pt++){const Ct=Q(K[Pt],At[Pt],at);Jt(Ct.x,Ct.y,u+ot)}for(let Pt=0,_t=I.length;Pt<_t;Pt++){const Ct=I[Pt];Xt=Ft[Pt];for(let se=0,ie=Ct.length;se<ie;se++){const A=Q(Ct[se],Xt[se],at);M?Jt(A.x,A.y+C[h-1].y,C[h-1].x+ot):Jt(A.x,A.y,u+ot)}}}st(),pt();function st(){const ut=r.length/3;if(d){let ct=0,ot=mt*ct;for(let at=0;at<Ce;at++){const Pt=ye[at];qt(Pt[2]+ot,Pt[1]+ot,Pt[0]+ot)}ct=h+_*2,ot=mt*ct;for(let at=0;at<Ce;at++){const Pt=ye[at];qt(Pt[0]+ot,Pt[1]+ot,Pt[2]+ot)}}else{for(let ct=0;ct<Ce;ct++){const ot=ye[ct];qt(ot[2],ot[1],ot[0])}for(let ct=0;ct<Ce;ct++){const ot=ye[ct];qt(ot[0]+mt*h,ot[1]+mt*h,ot[2]+mt*h)}}n.addGroup(ut,r.length/3-ut,0)}function pt(){const ut=r.length/3;let ct=0;Ht(K,ct),ct+=K.length;for(let ot=0,at=I.length;ot<at;ot++){const Pt=I[ot];Ht(Pt,ct),ct+=Pt.length}n.addGroup(ut,r.length/3-ut,1)}function Ht(ut,ct){let ot=ut.length;for(;--ot>=0;){const at=ot;let Pt=ot-1;Pt<0&&(Pt=ut.length-1);for(let _t=0,Ct=h+_*2;_t<Ct;_t++){const se=mt*_t,ie=mt*(_t+1),A=ct+at+se,y=ct+Pt+se,Y=ct+Pt+ie,tt=ct+at+ie;ve(A,y,Y,tt)}}}function Jt(ut,ct,ot){l.push(ut),l.push(ct),l.push(ot)}function qt(ut,ct,ot){Ne(ut),Ne(ct),Ne(ot);const at=r.length/3,Pt=L.generateTopUV(n,r,at-3,at-2,at-1);D(Pt[0]),D(Pt[1]),D(Pt[2])}function ve(ut,ct,ot,at){Ne(ut),Ne(ct),Ne(at),Ne(ct),Ne(ot),Ne(at);const Pt=r.length/3,_t=L.generateSideWallUV(n,r,Pt-6,Pt-3,Pt-2,Pt-1);D(_t[0]),D(_t[1]),D(_t[3]),D(_t[1]),D(_t[2]),D(_t[3])}function Ne(ut){r.push(l[ut*3+0]),r.push(l[ut*3+1]),r.push(l[ut*3+2])}function D(ut){s.push(ut.x),s.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bp(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new nl[r.type]().fromJSON(r)),new go(n,t.options)}}const Sp={generateTopUV:function(i,t,e,n,r){const s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new yt(s,o),new yt(a,l),new yt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[r*3],f=t[r*3+1],v=t[r*3+2],x=t[s*3],_=t[s*3+1],g=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new yt(o,1-l),new yt(c,1-u),new yt(d,1-v),new yt(x,1-g)]:[new yt(a,1-l),new yt(h,1-u),new yt(f,1-v),new yt(_,1-g)]}};function bp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class _o extends be{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=t/a,d=e/l,f=[],v=[],x=[],_=[];for(let g=0;g<h;g++){const L=g*d-o;for(let C=0;C<c;C++){const M=C*u-s;v.push(M,-L,0),x.push(0,0,1),_.push(C/a),_.push(1-g/l)}}for(let g=0;g<l;g++)for(let L=0;L<a;L++){const C=L+c*g,M=L+c*(g+1),N=L+1+c*(g+1),U=L+1+c*g;f.push(C,M,U),f.push(M,N,U)}this.setIndex(f),this.setAttribute("position",new hn(v,3)),this.setAttribute("normal",new hn(x,3)),this.setAttribute("uv",new hn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _o(t.width,t.height,t.widthSegments,t.heightSegments)}}class sl extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ep extends xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Tp extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wp extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ll extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ap extends Ll{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ea=new Ae,Pc=new R,Lc=new R;class nu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wl,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pc),Lc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lc),e.updateMatrixWorld(),ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ea,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ea)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Dc=new Ae,Wr=new R,na=new R;class Cp extends nu{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new ze(2,1,1,1),new ze(0,1,1,1),new ze(3,1,1,1),new ze(1,1,1,1),new ze(3,0,1,1),new ze(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Wr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Wr),na.copy(n.position),na.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(na),n.updateMatrixWorld(),r.makeTranslation(-Wr.x,-Wr.y,-Wr.z),Dc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc,n.coordinateSystem,n.reversedDepth)}}class Rp extends Ll{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Cp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Dl extends Gh{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Pp extends nu{constructor(){super(new Dl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ic extends Ll{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Pp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Lp extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Uc=new Ae;class Dp{constructor(t,e,n=0,r=1/0){this.ray=new cs(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Tl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Uc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uc),this}intersectObject(t,e=!0,n=[]){return ol(t,this,n,e),n.sort(Nc),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)ol(t[r],this,n,e);return n.sort(Nc),n}}function Nc(i,t){return i.distance-t.distance}function ol(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)ol(s[o],t,e,!0)}}class fo{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ip extends uo{constructor(t=10,e=10,n=4473924,r=8947848){n=new _e(n),r=new _e(r);const s=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,f=0,v=-a;d<=e;d++,v+=o){l.push(-a,0,v,a,0,v),l.push(v,0,-a,v,0,a);const x=d===s?n:r;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}const h=new be;h.setAttribute("position",new hn(l,3)),h.setAttribute("color",new hn(c,3));const u=new ri({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Up extends ki{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Fc(i,t,e,n){const r=Np(n);switch(e){case Dh:return i*t;case vl:return i*t/r.components*r.byteLength;case xl:return i*t/r.components*r.byteLength;case Uh:return i*t*2/r.components*r.byteLength;case yl:return i*t*2/r.components*r.byteLength;case Ih:return i*t*3/r.components*r.byteLength;case zn:return i*t*4/r.components*r.byteLength;case Ml:return i*t*4/r.components*r.byteLength;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Aa:case Ra:return Math.max(i,16)*Math.max(t,8)/4;case wa:case Ca:return Math.max(i,8)*Math.max(t,8)/2;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ya:case qa:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Za:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ja:case Qa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Np(i){switch(i){case Yn:case Ch:return{byteLength:1,components:1};case Qr:case Rh:case ls:return{byteLength:2,components:1};case gl:case _l:return{byteLength:2,components:4};case Fi:case ml:case Xn:return{byteLength:4,components:1};case Ph:case Lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function iu(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Fp(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){const v=u[d],x=u[f];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){const x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Kp=`#ifdef USE_BUMPMAP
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,om=`#define PI 3.141592653589793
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
} // validated`,am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lm=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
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
}`,Tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Um=`PhysicalMaterial material;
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
#endif`,Nm=`struct PhysicalMaterial {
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
}`,Fm=`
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$m=`#if defined( USE_POINTS_UV )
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
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sg=`#ifdef USE_NORMALMAP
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
#endif`,og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mg=`float getShadowMask() {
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
}`,Sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`#include <common>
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
}`,Gg=`#if DEPTH_PACKING == 3200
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
}`,Wg=`#define DISTANCE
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
}`,Xg=`#define DISTANCE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Jg=`#define LAMBERT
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
}`,Qg=`#define LAMBERT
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
}`,t_=`#define MATCAP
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
}`,e_=`#define MATCAP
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
}`,n_=`#define NORMAL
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
}`,i_=`#define NORMAL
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
}`,r_=`#define PHONG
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
}`,s_=`#define PHONG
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
}`,o_=`#define STANDARD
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
}`,a_=`#define STANDARD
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
}`,l_=`#define TOON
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
}`,c_=`#define TOON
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
}`,h_=`uniform float size;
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
}`,u_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,f_=`uniform vec3 color;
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
}`,p_=`uniform float rotation;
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
}`,m_=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Op,alphahash_pars_fragment:Bp,alphamap_fragment:zp,alphamap_pars_fragment:kp,alphatest_fragment:Hp,alphatest_pars_fragment:Vp,aomap_fragment:Gp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:$p,begin_vertex:Yp,beginnormal_vertex:qp,bsdfs:jp,iridescence_fragment:Zp,bumpmap_pars_fragment:Kp,clipping_planes_fragment:Jp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:tm,clipping_planes_vertex:em,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:rm,color_vertex:sm,common:om,cube_uv_reflection_fragment:am,defaultnormal_vertex:lm,displacementmap_pars_vertex:cm,displacementmap_vertex:hm,emissivemap_fragment:um,emissivemap_pars_fragment:dm,colorspace_fragment:fm,colorspace_pars_fragment:pm,envmap_fragment:mm,envmap_common_pars_fragment:gm,envmap_pars_fragment:_m,envmap_pars_vertex:vm,envmap_physical_pars_fragment:Rm,envmap_vertex:xm,fog_vertex:ym,fog_pars_vertex:Mm,fog_fragment:Sm,fog_pars_fragment:bm,gradientmap_pars_fragment:Em,lightmap_pars_fragment:Tm,lights_lambert_fragment:wm,lights_lambert_pars_fragment:Am,lights_pars_begin:Cm,lights_toon_fragment:Pm,lights_toon_pars_fragment:Lm,lights_phong_fragment:Dm,lights_phong_pars_fragment:Im,lights_physical_fragment:Um,lights_physical_pars_fragment:Nm,lights_fragment_begin:Fm,lights_fragment_maps:Om,lights_fragment_end:Bm,logdepthbuf_fragment:zm,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Hm,logdepthbuf_vertex:Vm,map_fragment:Gm,map_pars_fragment:Wm,map_particle_fragment:Xm,map_particle_pars_fragment:$m,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:qm,morphinstance_vertex:jm,morphcolor_vertex:Zm,morphnormal_vertex:Km,morphtarget_pars_vertex:Jm,morphtarget_vertex:Qm,normal_fragment_begin:tg,normal_fragment_maps:eg,normal_pars_fragment:ng,normal_pars_vertex:ig,normal_vertex:rg,normalmap_pars_fragment:sg,clearcoat_normal_fragment_begin:og,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:lg,iridescence_pars_fragment:cg,opaque_fragment:hg,packing:ug,premultiplied_alpha_fragment:dg,project_vertex:fg,dithering_fragment:pg,dithering_pars_fragment:mg,roughnessmap_fragment:gg,roughnessmap_pars_fragment:_g,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:xg,shadowmap_vertex:yg,shadowmask_pars_fragment:Mg,skinbase_vertex:Sg,skinning_pars_vertex:bg,skinning_vertex:Eg,skinnormal_vertex:Tg,specularmap_fragment:wg,specularmap_pars_fragment:Ag,tonemapping_fragment:Cg,tonemapping_pars_fragment:Rg,transmission_fragment:Pg,transmission_pars_fragment:Lg,uv_pars_fragment:Dg,uv_pars_vertex:Ig,uv_vertex:Ug,worldpos_vertex:Ng,background_vert:Fg,background_frag:Og,backgroundCube_vert:Bg,backgroundCube_frag:zg,cube_vert:kg,cube_frag:Hg,depth_vert:Vg,depth_frag:Gg,distanceRGBA_vert:Wg,distanceRGBA_frag:Xg,equirect_vert:$g,equirect_frag:Yg,linedashed_vert:qg,linedashed_frag:jg,meshbasic_vert:Zg,meshbasic_frag:Kg,meshlambert_vert:Jg,meshlambert_frag:Qg,meshmatcap_vert:t_,meshmatcap_frag:e_,meshnormal_vert:n_,meshnormal_frag:i_,meshphong_vert:r_,meshphong_frag:s_,meshphysical_vert:o_,meshphysical_frag:a_,meshtoon_vert:l_,meshtoon_frag:c_,points_vert:h_,points_frag:u_,shadow_vert:d_,shadow_frag:f_,sprite_vert:p_,sprite_frag:m_},Nt={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Gn={basic:{uniforms:_n([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:_n([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new _e(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:_n([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:_n([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:_n([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new _e(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:_n([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:_n([Nt.points,Nt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:_n([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:_n([Nt.common,Nt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:_n([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:_n([Nt.sprite,Nt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:_n([Nt.common,Nt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:_n([Nt.lights,Nt.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Gn.physical={uniforms:_n([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const Ws={r:0,b:0,g:0},Ai=new kn,g_=new Ae;function __(i,t,e,n,r,s,o){const a=new _e(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function v(C){let M=C.isScene===!0?C.background:null;return M&&M.isTexture&&(M=(C.backgroundBlurriness>0?e:t).get(M)),M}function x(C){let M=!1;const N=v(C);N===null?g(a,l):N&&N.isColor&&(g(N,1),M=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(C,M){const N=v(M);N&&(N.isCubeTexture||N.mapping===mo)?(h===void 0&&(h=new qe(new Rr(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:wr(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,B,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ai.copy(M.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),h.material.uniforms.envMap.value=N,h.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(Ai)),h.material.toneMapped=we.getTransfer(N.colorSpace)!==Oe,(u!==N||d!==N.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=N,d=N.version,f=i.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null)):N&&N.isTexture&&(c===void 0&&(c=new qe(new _o(2,2),new vi({name:"BackgroundMaterial",uniforms:wr(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=N,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=we.getTransfer(N.colorSpace)!==Oe,N.matrixAutoUpdate===!0&&N.updateMatrix(),c.material.uniforms.uvTransform.value.copy(N.matrix),(u!==N||d!==N.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=N,d=N.version,f=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function g(C,M){C.getRGB(Ws,Vh(i)),n.buffers.color.setClear(Ws.r,Ws.g,Ws.b,M,o)}function L(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(C,M=1){a.set(C),l=M,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,g(a,l)},render:x,addToRenderList:_,dispose:L}}function v_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,o=!1;function a(T,I,W,q,j){let K=!1;const Q=u(q,W,I);s!==Q&&(s=Q,c(s.object)),K=f(T,q,W,j),K&&v(T,q,W,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,M(T,I,W,q),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,I,W){const q=W.wireframe===!0;let j=n[T.id];j===void 0&&(j={},n[T.id]=j);let K=j[I.id];K===void 0&&(K={},j[I.id]=K);let Q=K[q];return Q===void 0&&(Q=d(l()),K[q]=Q),Q}function d(T){const I=[],W=[],q=[];for(let j=0;j<e;j++)I[j]=0,W[j]=0,q[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:W,attributeDivisors:q,object:T,attributes:{},index:null}}function f(T,I,W,q){const j=s.attributes,K=I.attributes;let Q=0;const mt=W.getAttributes();for(const nt in mt)if(mt[nt].location>=0){const Ft=j[nt];let Xt=K[nt];if(Xt===void 0&&(nt==="instanceMatrix"&&T.instanceMatrix&&(Xt=T.instanceMatrix),nt==="instanceColor"&&T.instanceColor&&(Xt=T.instanceColor)),Ft===void 0||Ft.attribute!==Xt||Xt&&Ft.data!==Xt.data)return!0;Q++}return s.attributesNum!==Q||s.index!==q}function v(T,I,W,q){const j={},K=I.attributes;let Q=0;const mt=W.getAttributes();for(const nt in mt)if(mt[nt].location>=0){let Ft=K[nt];Ft===void 0&&(nt==="instanceMatrix"&&T.instanceMatrix&&(Ft=T.instanceMatrix),nt==="instanceColor"&&T.instanceColor&&(Ft=T.instanceColor));const Xt={};Xt.attribute=Ft,Ft&&Ft.data&&(Xt.data=Ft.data),j[nt]=Xt,Q++}s.attributes=j,s.attributesNum=Q,s.index=q}function x(){const T=s.newAttributes;for(let I=0,W=T.length;I<W;I++)T[I]=0}function _(T){g(T,0)}function g(T,I){const W=s.newAttributes,q=s.enabledAttributes,j=s.attributeDivisors;W[T]=1,q[T]===0&&(i.enableVertexAttribArray(T),q[T]=1),j[T]!==I&&(i.vertexAttribDivisor(T,I),j[T]=I)}function L(){const T=s.newAttributes,I=s.enabledAttributes;for(let W=0,q=I.length;W<q;W++)I[W]!==T[W]&&(i.disableVertexAttribArray(W),I[W]=0)}function C(T,I,W,q,j,K,Q){Q===!0?i.vertexAttribIPointer(T,I,W,j,K):i.vertexAttribPointer(T,I,W,q,j,K)}function M(T,I,W,q){x();const j=q.attributes,K=W.getAttributes(),Q=I.defaultAttributeValues;for(const mt in K){const nt=K[mt];if(nt.location>=0){let At=j[mt];if(At===void 0&&(mt==="instanceMatrix"&&T.instanceMatrix&&(At=T.instanceMatrix),mt==="instanceColor"&&T.instanceColor&&(At=T.instanceColor)),At!==void 0){const Ft=At.normalized,Xt=At.itemSize,he=t.get(At);if(he===void 0)continue;const ye=he.buffer,Ce=he.type,Me=he.bytesPerElement,st=Ce===i.INT||Ce===i.UNSIGNED_INT||At.gpuType===ml;if(At.isInterleavedBufferAttribute){const pt=At.data,Ht=pt.stride,Jt=At.offset;if(pt.isInstancedInterleavedBuffer){for(let qt=0;qt<nt.locationSize;qt++)g(nt.location+qt,pt.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let qt=0;qt<nt.locationSize;qt++)_(nt.location+qt);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let qt=0;qt<nt.locationSize;qt++)C(nt.location+qt,Xt/nt.locationSize,Ce,Ft,Ht*Me,(Jt+Xt/nt.locationSize*qt)*Me,st)}else{if(At.isInstancedBufferAttribute){for(let pt=0;pt<nt.locationSize;pt++)g(nt.location+pt,At.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let pt=0;pt<nt.locationSize;pt++)_(nt.location+pt);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let pt=0;pt<nt.locationSize;pt++)C(nt.location+pt,Xt/nt.locationSize,Ce,Ft,Xt*Me,Xt/nt.locationSize*pt*Me,st)}}else if(Q!==void 0){const Ft=Q[mt];if(Ft!==void 0)switch(Ft.length){case 2:i.vertexAttrib2fv(nt.location,Ft);break;case 3:i.vertexAttrib3fv(nt.location,Ft);break;case 4:i.vertexAttrib4fv(nt.location,Ft);break;default:i.vertexAttrib1fv(nt.location,Ft)}}}}L()}function N(){k();for(const T in n){const I=n[T];for(const W in I){const q=I[W];for(const j in q)h(q[j].object),delete q[j];delete I[W]}delete n[T]}}function U(T){if(n[T.id]===void 0)return;const I=n[T.id];for(const W in I){const q=I[W];for(const j in q)h(q[j].object),delete q[j];delete I[W]}delete n[T.id]}function B(T){for(const I in n){const W=n[I];if(W[T.id]===void 0)continue;const q=W[T.id];for(const j in q)h(q[j].object),delete q[j];delete W[T.id]}}function k(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:k,resetDefaultState:E,dispose:N,releaseStatesOfGeometry:U,releaseStatesOfProgram:B,initAttributes:x,enableAttribute:_,disableUnusedAttributes:L}}function x_(i,t,e){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)o(c[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let v=0;for(let x=0;x<u;x++)v+=h[x]*d[x];e.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function y_(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const B=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(B){return!(B!==zn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){const k=B===ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==Yn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==Xn&&!k)}function l(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),L=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=v>0,U=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:L,maxVaryings:C,maxFragmentUniforms:M,vertexTextures:N,maxSamples:U}}function M_(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new Vn,a=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||r;return r=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const v=u.clippingPlanes,x=u.clipIntersection,_=u.clipShadows,g=i.get(u);if(!r||v===null||v.length===0||s&&!_)s?h(null):c();else{const L=s?0:n,C=L*4;let M=g.clippingState||null;l.value=M,M=h(v,d,C,f);for(let N=0;N!==C;++N)M[N]=e[N];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=L}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,v){const x=u!==null?u.length:0;let _=null;if(x!==0){if(_=l.value,v!==!0||_===null){const g=f+x*4,L=d.matrixWorldInverse;a.getNormalMatrix(L),(_===null||_.length<g)&&(_=new Float32Array(g));for(let C=0,M=f;C!==x;++C,M+=4)o.copy(u[C]).applyMatrix4(L,a),o.normal.toArray(_,M),_[M+3]=o.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,_}}function S_(i){let t=new WeakMap;function e(o,a){return a===Sa?o.mapping=br:a===ba&&(o.mapping=Er),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Sa||a===ba)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Nf(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const vr=4,Oc=[.125,.215,.35,.446,.526,.582],Di=20,ia=new Dl,Bc=new _e;let ra=null,sa=0,oa=0,aa=!1;const Pi=(1+Math.sqrt(5))/2,hr=1/Pi,zc=[new R(-Pi,hr,0),new R(Pi,hr,0),new R(-hr,0,Pi),new R(hr,0,Pi),new R(0,Pi,-hr),new R(0,Pi,hr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],b_=new R;class al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=b_}=s;ra=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ra,sa,oa),this._renderer.xr.enabled=aa,t.scissorTest=!1,Xs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===br||t.mapping===Er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ra=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:ls,format:zn,colorSpace:Tr,depthBuffer:!1},r=kc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E_(s)),this._blurMaterial=T_(s,t,e)}return r}_compileMaterial(t){const e=new qe(this._lodPlanes[0],t);this._renderer.compile(e,ia)}_sceneToCubeUV(t,e,n,r,s){const l=new Cn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Bc),u.toneMapping=mi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const x=new lo({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),_=new qe(new Rr,x);let g=!1;const L=t.background;L?L.isColor&&(x.color.copy(L),t.background=null,g=!0):(x.color.copy(Bc),g=!0);for(let C=0;C<6;C++){const M=C%3;M===0?(l.up.set(0,c[C],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[C],s.y,s.z)):M===1?(l.up.set(0,0,c[C]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[C],s.z)):(l.up.set(0,c[C],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[C]));const N=this._cubeSize;Xs(r,M*N,C>2?N:0,N,N),u.setRenderTarget(r),g&&u.render(_,l),u.render(t,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=L}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===br||t.mapping===Er;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hc());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new qe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Xs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ia)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=zc[(r-s-1)%zc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new qe(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Di-1),x=s/v,_=isFinite(s)?1+Math.floor(h*x):Di;_>Di&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Di}`);const g=[];let L=0;for(let B=0;B<Di;++B){const k=B/x,E=Math.exp(-k*k/2);g.push(E),B===0?L+=E:B<_&&(L+=2*E)}for(let B=0;B<g.length;B++)g[B]=g[B]/L;d.envMap.value=t.texture,d.samples.value=_,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:C}=this;d.dTheta.value=v,d.mipInt.value=C-n;const M=this._sizeLods[r],N=3*M*(r>C-vr?r-C+vr:0),U=4*(this._cubeSize-M);Xs(e,N,U,3*M,2*M),l.setRenderTarget(e),l.render(u,ia)}}function E_(i){const t=[],e=[],n=[];let r=i;const s=i-vr+1+Oc.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>i-vr?l=Oc[o-i+vr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,x=3,_=2,g=1,L=new Float32Array(x*v*f),C=new Float32Array(_*v*f),M=new Float32Array(g*v*f);for(let U=0;U<f;U++){const B=U%3*2/3-1,k=U>2?0:-1,E=[B,k,0,B+2/3,k,0,B+2/3,k+1,0,B,k,0,B+2/3,k+1,0,B,k+1,0];L.set(E,x*v*U),C.set(d,_*v*U);const T=[U,U,U,U,U,U];M.set(T,g*v*U)}const N=new be;N.setAttribute("position",new an(L,x)),N.setAttribute("uv",new an(C,_)),N.setAttribute("faceIndex",new an(M,g)),t.push(N),r>vr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function kc(i,t,e){const n=new Bi(i,t,e);return n.texture.mapping=mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xs(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function T_(i,t,e){const n=new Float32Array(Di),r=new R(0,1,0);return new vi({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Il(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Hc(){return new vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Il(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Vc(){return new vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Il(){return`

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
	`}function w_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Sa||l===ba,h=l===br||l===Er;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new al(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&r(f)?(e===null&&(e=new al(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function A_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&rs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function C_(i,t,e,n){const r={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete r[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,v=u.attributes.position;let x=0;if(f!==null){const L=f.array;x=f.version;for(let C=0,M=L.length;C<M;C+=3){const N=L[C+0],U=L[C+1],B=L[C+2];d.push(N,U,U,B,B,N)}}else if(v!==void 0){const L=v.array;x=v.version;for(let C=0,M=L.length/3-1;C<M;C+=3){const N=C+0,U=C+1,B=C+2;d.push(N,U,U,B,B,N)}}else return;const _=new(Oh(d)?Hh:kh)(d,1);_.version=x;const g=s.get(u);g&&t.remove(g),s.set(u,_)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function R_(i,t,e){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,v){v!==0&&(i.drawElementsInstanced(n,f,s,d*o,v),e.update(f,n,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,v);let _=0;for(let g=0;g<v;g++)_+=f[g];e.update(_,n,1)}function u(d,f,v,x){if(v===0)return;const _=t.get("WEBGL_multi_draw");if(_===null)for(let g=0;g<d.length;g++)c(d[g]/o,f[g],x[g]);else{_.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,v);let g=0;for(let L=0;L<v;L++)g+=f[L]*x[L];e.update(g,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function P_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function L_(i,t,e){const n=new WeakMap,r=new ze;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let E=function(){B.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],L=a.morphAttributes.color||[];let C=0;f===!0&&(C=1),v===!0&&(C=2),x===!0&&(C=3);let M=a.attributes.position.count*C,N=1;M>t.maxTextureSize&&(N=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const U=new Float32Array(M*N*4*u),B=new Bh(U,M,N,u);B.type=Xn,B.needsUpdate=!0;const k=C*4;for(let T=0;T<u;T++){const I=_[T],W=g[T],q=L[T],j=M*N*4*T;for(let K=0;K<I.count;K++){const Q=K*k;f===!0&&(r.fromBufferAttribute(I,K),U[j+Q+0]=r.x,U[j+Q+1]=r.y,U[j+Q+2]=r.z,U[j+Q+3]=0),v===!0&&(r.fromBufferAttribute(W,K),U[j+Q+4]=r.x,U[j+Q+5]=r.y,U[j+Q+6]=r.z,U[j+Q+7]=0),x===!0&&(r.fromBufferAttribute(q,K),U[j+Q+8]=r.x,U[j+Q+9]=r.y,U[j+Q+10]=r.z,U[j+Q+11]=q.itemSize===4?r.w:1)}}d={count:u,texture:B,size:new yt(M,N)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const v=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function D_(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const ru=new xn,Gc=new $h(1,1),su=new Bh,ou=new vf,au=new Wh,Wc=[],Xc=[],$c=new Float32Array(16),Yc=new Float32Array(9),qc=new Float32Array(4);function Pr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Wc[r];if(s===void 0&&(s=new Float32Array(r),Wc[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vo(i,t){let e=Xc[t];e===void 0&&(e=new Int32Array(t),Xc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function I_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function U_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function N_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function F_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function O_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;qc.set(n),i.uniformMatrix2fv(this.addr,!1,qc),tn(e,n)}}function B_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Yc.set(n),i.uniformMatrix3fv(this.addr,!1,Yc),tn(e,n)}}function z_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;$c.set(n),i.uniformMatrix4fv(this.addr,!1,$c),tn(e,n)}}function k_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function H_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function V_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function G_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function W_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function X_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function $_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function Y_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function q_(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Gc.compareFunction=Nh,s=Gc):s=ru,e.setTexture2D(t||s,r)}function j_(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||ou,r)}function Z_(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||au,r)}function K_(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||su,r)}function J_(i){switch(i){case 5126:return I_;case 35664:return U_;case 35665:return N_;case 35666:return F_;case 35674:return O_;case 35675:return B_;case 35676:return z_;case 5124:case 35670:return k_;case 35667:case 35671:return H_;case 35668:case 35672:return V_;case 35669:case 35673:return G_;case 5125:return W_;case 36294:return X_;case 36295:return $_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return K_}}function Q_(i,t){i.uniform1fv(this.addr,t)}function tv(i,t){const e=Pr(t,this.size,2);i.uniform2fv(this.addr,e)}function ev(i,t){const e=Pr(t,this.size,3);i.uniform3fv(this.addr,e)}function nv(i,t){const e=Pr(t,this.size,4);i.uniform4fv(this.addr,e)}function iv(i,t){const e=Pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rv(i,t){const e=Pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sv(i,t){const e=Pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ov(i,t){i.uniform1iv(this.addr,t)}function av(i,t){i.uniform2iv(this.addr,t)}function lv(i,t){i.uniform3iv(this.addr,t)}function cv(i,t){i.uniform4iv(this.addr,t)}function hv(i,t){i.uniform1uiv(this.addr,t)}function uv(i,t){i.uniform2uiv(this.addr,t)}function dv(i,t){i.uniform3uiv(this.addr,t)}function fv(i,t){i.uniform4uiv(this.addr,t)}function pv(i,t,e){const n=this.cache,r=t.length,s=vo(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||ru,s[o])}function mv(i,t,e){const n=this.cache,r=t.length,s=vo(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||ou,s[o])}function gv(i,t,e){const n=this.cache,r=t.length,s=vo(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||au,s[o])}function _v(i,t,e){const n=this.cache,r=t.length,s=vo(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||su,s[o])}function vv(i){switch(i){case 5126:return Q_;case 35664:return tv;case 35665:return ev;case 35666:return nv;case 35674:return iv;case 35675:return rv;case 35676:return sv;case 5124:case 35670:return ov;case 35667:case 35671:return av;case 35668:case 35672:return lv;case 35669:case 35673:return cv;case 5125:return hv;case 36294:return uv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return _v}}class xv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=J_(e.type)}}class yv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vv(e.type)}}class Mv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const la=/(\w+)(\])?(\[|\.)?/g;function jc(i,t){i.seq.push(t),i.map[t.id]=t}function Sv(i,t,e){const n=i.name,r=n.length;for(la.lastIndex=0;;){const s=la.exec(n),o=la.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){jc(e,c===void 0?new xv(a,i,t):new yv(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Mv(a),jc(e,u)),e=u}}}class ro{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Sv(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function Zc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const bv=37297;let Ev=0;function Tv(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Kc=new fe;function wv(i){we._getMatrix(Kc,we.workingColorSpace,i);const t=`mat3( ${Kc.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case so:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Tv(i.getShaderSource(t),a)}else return s}function Av(i,t){const e=wv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cv(i,t){let e;switch(t){case Ld:e="Linear";break;case Dd:e="Reinhard";break;case Id:e="Cineon";break;case wh:e="ACESFilmic";break;case Nd:e="AgX";break;case Fd:e="Neutral";break;case Ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const $s=new R;function Rv(){we.getLuminanceCoefficients($s);const i=$s.x.toFixed(4),t=$s.y.toFixed(4),e=$s.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function Lv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Yr(i){return i!==""}function Qc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function th(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(i){return i.replace(Iv,Nv)}const Uv=new Map;function Nv(i,t){let e=me[t];if(e===void 0){const n=Uv.get(t);if(n!==void 0)e=me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ll(e)}const Fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eh(i){return i.replace(Fv,Ov)}function Ov(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function nh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Bv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===hd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function zv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case br:case Er:t="ENVMAP_TYPE_CUBE";break;case mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Er:t="ENVMAP_MODE_REFRACTION";break}return t}function Hv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pl:t="ENVMAP_BLENDING_MULTIPLY";break;case Rd:t="ENVMAP_BLENDING_MIX";break;case Pd:t="ENVMAP_BLENDING_ADD";break}return t}function Vv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Gv(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Bv(e),c=zv(e),h=kv(e),u=Hv(e),d=Vv(e),f=Pv(e),v=Lv(s),x=r.createProgram();let _,g,L=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Yr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Yr).join(`
`),g.length>0&&(g+=`
`)):(_=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),g=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?me.tonemapping_pars_fragment:"",e.toneMapping!==mi?Cv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,Av("linearToOutputTexel",e.outputColorSpace),Rv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yr).join(`
`)),o=ll(o),o=Qc(o,e),o=th(o,e),a=ll(a),a=Qc(a,e),a=th(a,e),o=eh(o),a=eh(a),e.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const C=L+_+o,M=L+g+a,N=Zc(r,r.VERTEX_SHADER,C),U=Zc(r,r.FRAGMENT_SHADER,M);r.attachShader(x,N),r.attachShader(x,U),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function B(I){if(i.debug.checkShaderErrors){const W=r.getProgramInfoLog(x)||"",q=r.getShaderInfoLog(N)||"",j=r.getShaderInfoLog(U)||"",K=W.trim(),Q=q.trim(),mt=j.trim();let nt=!0,At=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,N,U);else{const Ft=Jc(r,N,"vertex"),Xt=Jc(r,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+K+`
`+Ft+`
`+Xt)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(Q===""||mt==="")&&(At=!1);At&&(I.diagnostics={runnable:nt,programLog:K,vertexShader:{log:Q,prefix:_},fragmentShader:{log:mt,prefix:g}})}r.deleteShader(N),r.deleteShader(U),k=new ro(r,x),E=Dv(r,x)}let k;this.getUniforms=function(){return k===void 0&&B(this),k};let E;this.getAttributes=function(){return E===void 0&&B(this),E};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(x,bv)),T},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ev++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=N,this.fragmentShader=U,this}let Wv=0;class Xv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new $v(t),e.set(t,n)),n}}class $v{constructor(t){this.id=Wv++,this.code=t,this.usedTimes=0}}function Yv(i,t,e,n,r,s,o){const a=new Tl,l=new Xv,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function _(E,T,I,W,q){const j=W.fog,K=q.geometry,Q=E.isMeshStandardMaterial?W.environment:null,mt=(E.isMeshStandardMaterial?e:t).get(E.envMap||Q),nt=mt&&mt.mapping===mo?mt.image.height:null,At=v[E.type];E.precision!==null&&(f=r.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const Ft=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Xt=Ft!==void 0?Ft.length:0;let he=0;K.morphAttributes.position!==void 0&&(he=1),K.morphAttributes.normal!==void 0&&(he=2),K.morphAttributes.color!==void 0&&(he=3);let ye,Ce,Me,st;if(At){const Ee=Gn[At];ye=Ee.vertexShader,Ce=Ee.fragmentShader}else ye=E.vertexShader,Ce=E.fragmentShader,l.update(E),Me=l.getVertexShaderID(E),st=l.getFragmentShaderID(E);const pt=i.getRenderTarget(),Ht=i.state.buffers.depth.getReversed(),Jt=q.isInstancedMesh===!0,qt=q.isBatchedMesh===!0,ve=!!E.map,Ne=!!E.matcap,D=!!mt,ut=!!E.aoMap,ct=!!E.lightMap,ot=!!E.bumpMap,at=!!E.normalMap,Pt=!!E.displacementMap,_t=!!E.emissiveMap,Ct=!!E.metalnessMap,se=!!E.roughnessMap,ie=E.anisotropy>0,A=E.clearcoat>0,y=E.dispersion>0,Y=E.iridescence>0,tt=E.sheen>0,lt=E.transmission>0,it=ie&&!!E.anisotropyMap,Lt=A&&!!E.clearcoatMap,Tt=A&&!!E.clearcoatNormalMap,Mt=A&&!!E.clearcoatRoughnessMap,jt=Y&&!!E.iridescenceMap,dt=Y&&!!E.iridescenceThicknessMap,Ot=tt&&!!E.sheenColorMap,re=tt&&!!E.sheenRoughnessMap,Kt=!!E.specularMap,It=!!E.specularColorMap,ce=!!E.specularIntensityMap,z=lt&&!!E.transmissionMap,bt=lt&&!!E.thicknessMap,Dt=!!E.gradientMap,Gt=!!E.alphaMap,vt=E.alphaTest>0,ht=!!E.alphaHash,$t=!!E.extensions;let le=mi;E.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(le=i.toneMapping);const Ie={shaderID:At,shaderType:E.type,shaderName:E.name,vertexShader:ye,fragmentShader:Ce,defines:E.defines,customVertexShaderID:Me,customFragmentShaderID:st,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:qt,batchingColor:qt&&q._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&q.instanceColor!==null,instancingMorph:Jt&&q.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Tr,alphaToCoverage:!!E.alphaToCoverage,map:ve,matcap:Ne,envMap:D,envMapMode:D&&mt.mapping,envMapCubeUVHeight:nt,aoMap:ut,lightMap:ct,bumpMap:ot,normalMap:at,displacementMap:d&&Pt,emissiveMap:_t,normalMapObjectSpace:at&&E.normalMapType===kd,normalMapTangentSpace:at&&E.normalMapType===Sl,metalnessMap:Ct,roughnessMap:se,anisotropy:ie,anisotropyMap:it,clearcoat:A,clearcoatMap:Lt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Mt,dispersion:y,iridescence:Y,iridescenceMap:jt,iridescenceThicknessMap:dt,sheen:tt,sheenColorMap:Ot,sheenRoughnessMap:re,specularMap:Kt,specularColorMap:It,specularIntensityMap:ce,transmission:lt,transmissionMap:z,thicknessMap:bt,gradientMap:Dt,opaque:E.transparent===!1&&E.blending===xr&&E.alphaToCoverage===!1,alphaMap:Gt,alphaTest:vt,alphaHash:ht,combine:E.combine,mapUv:ve&&x(E.map.channel),aoMapUv:ut&&x(E.aoMap.channel),lightMapUv:ct&&x(E.lightMap.channel),bumpMapUv:ot&&x(E.bumpMap.channel),normalMapUv:at&&x(E.normalMap.channel),displacementMapUv:Pt&&x(E.displacementMap.channel),emissiveMapUv:_t&&x(E.emissiveMap.channel),metalnessMapUv:Ct&&x(E.metalnessMap.channel),roughnessMapUv:se&&x(E.roughnessMap.channel),anisotropyMapUv:it&&x(E.anisotropyMap.channel),clearcoatMapUv:Lt&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:re&&x(E.sheenRoughnessMap.channel),specularMapUv:Kt&&x(E.specularMap.channel),specularColorMapUv:It&&x(E.specularColorMap.channel),specularIntensityMapUv:ce&&x(E.specularIntensityMap.channel),transmissionMapUv:z&&x(E.transmissionMap.channel),thicknessMapUv:bt&&x(E.thicknessMap.channel),alphaMapUv:Gt&&x(E.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(at||ie),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!K.attributes.uv&&(ve||Gt),fog:!!j,useFog:E.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ht,skinning:q.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Xt,morphTextureStride:he,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:ve&&E.map.isVideoTexture===!0&&we.getTransfer(E.map.colorSpace)===Oe,decodeVideoTextureEmissive:_t&&E.emissiveMap.isVideoTexture===!0&&we.getTransfer(E.emissiveMap.colorSpace)===Oe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===In,flipSided:E.side===vn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:$t&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&E.extensions.multiDraw===!0||qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function g(E){const T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(const I in E.defines)T.push(I),T.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(L(T,E),C(T,E),T.push(i.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function L(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function C(E,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){const T=v[E.type];let I;if(T){const W=Gn[T];I=Lf.clone(W.uniforms)}else I=E.uniforms;return I}function N(E,T){let I;for(let W=0,q=h.length;W<q;W++){const j=h[W];if(j.cacheKey===T){I=j,++I.usedTimes;break}}return I===void 0&&(I=new Gv(i,T,E,s),h.push(I)),I}function U(E){if(--E.usedTimes===0){const T=h.indexOf(E);h[T]=h[h.length-1],h.pop(),E.destroy()}}function B(E){l.remove(E)}function k(){l.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:M,acquireProgram:N,releaseProgram:U,releaseShaderCache:B,programs:h,dispose:k}}function qv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function jv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ih(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rh(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(u,d,f,v,x,_){let g=i[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:x,group:_},i[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=v,g.renderOrder=u.renderOrder,g.z=x,g.group=_),t++,g}function a(u,d,f,v,x,_){const g=o(u,d,f,v,x,_);f.transmission>0?n.push(g):f.transparent===!0?r.push(g):e.push(g)}function l(u,d,f,v,x,_){const g=o(u,d,f,v,x,_);f.transmission>0?n.unshift(g):f.transparent===!0?r.unshift(g):e.unshift(g)}function c(u,d){e.length>1&&e.sort(u||jv),n.length>1&&n.sort(d||ih),r.length>1&&r.sort(d||ih)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Zv(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new rh,i.set(n,[o])):r>=s.length?(o=new rh,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Kv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new _e};break;case"SpotLight":e={position:new R,direction:new R,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Jv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Qv=0;function t0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function e0(i){const t=new Kv,e=Jv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const r=new R,s=new Ae,o=new Ae;function a(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,v=0,x=0,_=0,g=0,L=0,C=0,M=0,N=0,U=0,B=0;c.sort(t0);for(let E=0,T=c.length;E<T;E++){const I=c[E],W=I.color,q=I.intensity,j=I.distance,K=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=W.r*q,u+=W.g*q,d+=W.b*q;else if(I.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(I.sh.coefficients[Q],q);B++}else if(I.isDirectionalLight){const Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const mt=I.shadow,nt=e.get(I);nt.shadowIntensity=mt.intensity,nt.shadowBias=mt.bias,nt.shadowNormalBias=mt.normalBias,nt.shadowRadius=mt.radius,nt.shadowMapSize=mt.mapSize,n.directionalShadow[f]=nt,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=I.shadow.matrix,L++}n.directional[f]=Q,f++}else if(I.isSpotLight){const Q=t.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(W).multiplyScalar(q),Q.distance=j,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,n.spot[x]=Q;const mt=I.shadow;if(I.map&&(n.spotLightMap[N]=I.map,N++,mt.updateMatrices(I),I.castShadow&&U++),n.spotLightMatrix[x]=mt.matrix,I.castShadow){const nt=e.get(I);nt.shadowIntensity=mt.intensity,nt.shadowBias=mt.bias,nt.shadowNormalBias=mt.normalBias,nt.shadowRadius=mt.radius,nt.shadowMapSize=mt.mapSize,n.spotShadow[x]=nt,n.spotShadowMap[x]=K,M++}x++}else if(I.isRectAreaLight){const Q=t.get(I);Q.color.copy(W).multiplyScalar(q),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),n.rectArea[_]=Q,_++}else if(I.isPointLight){const Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){const mt=I.shadow,nt=e.get(I);nt.shadowIntensity=mt.intensity,nt.shadowBias=mt.bias,nt.shadowNormalBias=mt.normalBias,nt.shadowRadius=mt.radius,nt.shadowMapSize=mt.mapSize,nt.shadowCameraNear=mt.camera.near,nt.shadowCameraFar=mt.camera.far,n.pointShadow[v]=nt,n.pointShadowMap[v]=K,n.pointShadowMatrix[v]=I.shadow.matrix,C++}n.point[v]=Q,v++}else if(I.isHemisphereLight){const Q=t.get(I);Q.skyColor.copy(I.color).multiplyScalar(q),Q.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[g]=Q,g++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const k=n.hash;(k.directionalLength!==f||k.pointLength!==v||k.spotLength!==x||k.rectAreaLength!==_||k.hemiLength!==g||k.numDirectionalShadows!==L||k.numPointShadows!==C||k.numSpotShadows!==M||k.numSpotMaps!==N||k.numLightProbes!==B)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=_,n.point.length=v,n.hemi.length=g,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=L,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=M+N-U,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=B,k.directionalLength=f,k.pointLength=v,k.spotLength=x,k.rectAreaLength=_,k.hemiLength=g,k.numDirectionalShadows=L,k.numPointShadows=C,k.numSpotShadows=M,k.numSpotMaps=N,k.numLightProbes=B,n.version=Qv++)}function l(c,h){let u=0,d=0,f=0,v=0,x=0;const _=h.matrixWorldInverse;for(let g=0,L=c.length;g<L;g++){const C=c[g];if(C.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(_),u++}else if(C.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(_),M.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(_),f++}else if(C.isRectAreaLight){const M=n.rectArea[v];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(_),o.identity(),s.copy(C.matrixWorld),s.premultiply(_),o.extractRotation(s),M.halfWidth.set(C.width*.5,0,0),M.halfHeight.set(0,C.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(C.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(_),d++}else if(C.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(C.matrixWorld),M.direction.transformDirection(_),x++}}}return{setup:a,setupView:l,state:n}}function sh(i){const t=new e0(i),e=[],n=[];function r(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function n0(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new sh(i),t.set(r,[a])):s>=o.length?(a=new sh(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const i0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r0=`uniform sampler2D shadow_pass;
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
}`;function s0(i,t,e){let n=new wl;const r=new yt,s=new yt,o=new ze,a=new Tp({depthPacking:zd}),l=new wp,c={},h=e.maxTextureSize,u={[_i]:vn,[vn]:_i,[In]:In},d=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:i0,fragmentShader:r0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new be;v.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new qe(v,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Th;let g=this.type;this.render=function(U,B,k){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||U.length===0)return;const E=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),W=i.state;W.setBlending(pi),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const q=g!==ni&&this.type===ni,j=g===ni&&this.type!==ni;for(let K=0,Q=U.length;K<Q;K++){const mt=U[K],nt=mt.shadow;if(nt===void 0){console.warn("THREE.WebGLShadowMap:",mt,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;r.copy(nt.mapSize);const At=nt.getFrameExtents();if(r.multiply(At),s.copy(nt.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/At.x),r.x=s.x*At.x,nt.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/At.y),r.y=s.y*At.y,nt.mapSize.y=s.y)),nt.map===null||q===!0||j===!0){const Xt=this.type!==ni?{minFilter:Rn,magFilter:Rn}:{};nt.map!==null&&nt.map.dispose(),nt.map=new Bi(r.x,r.y,Xt),nt.map.texture.name=mt.name+".shadowMap",nt.camera.updateProjectionMatrix()}i.setRenderTarget(nt.map),i.clear();const Ft=nt.getViewportCount();for(let Xt=0;Xt<Ft;Xt++){const he=nt.getViewport(Xt);o.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),W.viewport(o),nt.updateMatrices(mt,Xt),n=nt.getFrustum(),M(B,k,nt.camera,mt,this.type)}nt.isPointLightShadow!==!0&&this.type===ni&&L(nt,k),nt.needsUpdate=!1}g=this.type,_.needsUpdate=!1,i.setRenderTarget(E,T,I)};function L(U,B){const k=t.update(x);d.defines.VSM_SAMPLES!==U.blurSamples&&(d.defines.VSM_SAMPLES=U.blurSamples,f.defines.VSM_SAMPLES=U.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Bi(r.x,r.y)),d.uniforms.shadow_pass.value=U.map.texture,d.uniforms.resolution.value=U.mapSize,d.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(B,null,k,d,x,null),f.uniforms.shadow_pass.value=U.mapPass.texture,f.uniforms.resolution.value=U.mapSize,f.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(B,null,k,f,x,null)}function C(U,B,k,E){let T=null;const I=k.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(I!==void 0)T=I;else if(T=k.isPointLight===!0?l:a,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const W=T.uuid,q=B.uuid;let j=c[W];j===void 0&&(j={},c[W]=j);let K=j[q];K===void 0&&(K=T.clone(),j[q]=K,B.addEventListener("dispose",N)),T=K}if(T.visible=B.visible,T.wireframe=B.wireframe,E===ni?T.side=B.shadowSide!==null?B.shadowSide:B.side:T.side=B.shadowSide!==null?B.shadowSide:u[B.side],T.alphaMap=B.alphaMap,T.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,T.map=B.map,T.clipShadows=B.clipShadows,T.clippingPlanes=B.clippingPlanes,T.clipIntersection=B.clipIntersection,T.displacementMap=B.displacementMap,T.displacementScale=B.displacementScale,T.displacementBias=B.displacementBias,T.wireframeLinewidth=B.wireframeLinewidth,T.linewidth=B.linewidth,k.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const W=i.properties.get(T);W.light=k}return T}function M(U,B,k,E,T){if(U.visible===!1)return;if(U.layers.test(B.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&T===ni)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,U.matrixWorld);const q=t.update(U),j=U.material;if(Array.isArray(j)){const K=q.groups;for(let Q=0,mt=K.length;Q<mt;Q++){const nt=K[Q],At=j[nt.materialIndex];if(At&&At.visible){const Ft=C(U,At,E,T);U.onBeforeShadow(i,U,B,k,q,Ft,nt),i.renderBufferDirect(k,null,q,Ft,U,nt),U.onAfterShadow(i,U,B,k,q,Ft,nt)}}}else if(j.visible){const K=C(U,j,E,T);U.onBeforeShadow(i,U,B,k,q,K,null),i.renderBufferDirect(k,null,q,K,U,null),U.onAfterShadow(i,U,B,k,q,K,null)}}const W=U.children;for(let q=0,j=W.length;q<j;q++)M(W[q],B,k,E,T)}function N(U){U.target.removeEventListener("dispose",N);for(const k in c){const E=c[k],T=U.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}const o0={[ma]:ga,[_a]:ya,[va]:Ma,[Sr]:xa,[ga]:ma,[ya]:_a,[Ma]:va,[xa]:Sr};function a0(i,t){function e(){let z=!1;const bt=new ze;let Dt=null;const Gt=new ze(0,0,0,0);return{setMask:function(vt){Dt!==vt&&!z&&(i.colorMask(vt,vt,vt,vt),Dt=vt)},setLocked:function(vt){z=vt},setClear:function(vt,ht,$t,le,Ie){Ie===!0&&(vt*=le,ht*=le,$t*=le),bt.set(vt,ht,$t,le),Gt.equals(bt)===!1&&(i.clearColor(vt,ht,$t,le),Gt.copy(bt))},reset:function(){z=!1,Dt=null,Gt.set(-1,0,0,0)}}}function n(){let z=!1,bt=!1,Dt=null,Gt=null,vt=null;return{setReversed:function(ht){if(bt!==ht){const $t=t.get("EXT_clip_control");ht?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),bt=ht;const le=vt;vt=null,this.setClear(le)}},getReversed:function(){return bt},setTest:function(ht){ht?pt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(ht){Dt!==ht&&!z&&(i.depthMask(ht),Dt=ht)},setFunc:function(ht){if(bt&&(ht=o0[ht]),Gt!==ht){switch(ht){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case va:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Gt=ht}},setLocked:function(ht){z=ht},setClear:function(ht){vt!==ht&&(bt&&(ht=1-ht),i.clearDepth(ht),vt=ht)},reset:function(){z=!1,Dt=null,Gt=null,vt=null,bt=!1}}}function r(){let z=!1,bt=null,Dt=null,Gt=null,vt=null,ht=null,$t=null,le=null,Ie=null;return{setTest:function(Ee){z||(Ee?pt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(Ee){bt!==Ee&&!z&&(i.stencilMask(Ee),bt=Ee)},setFunc:function(Ee,mn,Pn){(Dt!==Ee||Gt!==mn||vt!==Pn)&&(i.stencilFunc(Ee,mn,Pn),Dt=Ee,Gt=mn,vt=Pn)},setOp:function(Ee,mn,Pn){(ht!==Ee||$t!==mn||le!==Pn)&&(i.stencilOp(Ee,mn,Pn),ht=Ee,$t=mn,le=Pn)},setLocked:function(Ee){z=Ee},setClear:function(Ee){Ie!==Ee&&(i.clearStencil(Ee),Ie=Ee)},reset:function(){z=!1,bt=null,Dt=null,Gt=null,vt=null,ht=null,$t=null,le=null,Ie=null}}}const s=new e,o=new n,a=new r,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],v=null,x=!1,_=null,g=null,L=null,C=null,M=null,N=null,U=null,B=new _e(0,0,0),k=0,E=!1,T=null,I=null,W=null,q=null,j=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,mt=0;const nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(nt)[1]),Q=mt>=1):nt.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),Q=mt>=2);let At=null,Ft={};const Xt=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),ye=new ze().fromArray(Xt),Ce=new ze().fromArray(he);function Me(z,bt,Dt,Gt){const vt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(z,ht),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<Dt;$t++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,Gt,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(bt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return ht}const st={};st[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(Sr),ot(!1),at(Wl),pt(i.CULL_FACE),ut(pi);function pt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Ht(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Jt(z,bt){return u[z]!==bt?(i.bindFramebuffer(z,bt),u[z]=bt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=bt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function qt(z,bt){let Dt=f,Gt=!1;if(z){Dt=d.get(bt),Dt===void 0&&(Dt=[],d.set(bt,Dt));const vt=z.textures;if(Dt.length!==vt.length||Dt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,$t=vt.length;ht<$t;ht++)Dt[ht]=i.COLOR_ATTACHMENT0+ht;Dt.length=vt.length,Gt=!0}}else Dt[0]!==i.BACK&&(Dt[0]=i.BACK,Gt=!0);Gt&&i.drawBuffers(Dt)}function ve(z){return v!==z?(i.useProgram(z),v=z,!0):!1}const Ne={[Li]:i.FUNC_ADD,[dd]:i.FUNC_SUBTRACT,[fd]:i.FUNC_REVERSE_SUBTRACT};Ne[pd]=i.MIN,Ne[md]=i.MAX;const D={[gd]:i.ZERO,[_d]:i.ONE,[vd]:i.SRC_COLOR,[fa]:i.SRC_ALPHA,[Ed]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[yd]:i.DST_ALPHA,[xd]:i.ONE_MINUS_SRC_COLOR,[pa]:i.ONE_MINUS_SRC_ALPHA,[bd]:i.ONE_MINUS_DST_COLOR,[Md]:i.ONE_MINUS_DST_ALPHA,[Td]:i.CONSTANT_COLOR,[wd]:i.ONE_MINUS_CONSTANT_COLOR,[Ad]:i.CONSTANT_ALPHA,[Cd]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(z,bt,Dt,Gt,vt,ht,$t,le,Ie,Ee){if(z===pi){x===!0&&(Ht(i.BLEND),x=!1);return}if(x===!1&&(pt(i.BLEND),x=!0),z!==ud){if(z!==_||Ee!==E){if((g!==Li||M!==Li)&&(i.blendEquation(i.FUNC_ADD),g=Li,M=Li),Ee)switch(z){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xl:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $l:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}L=null,C=null,N=null,U=null,B.set(0,0,0),k=0,_=z,E=Ee}return}vt=vt||bt,ht=ht||Dt,$t=$t||Gt,(bt!==g||vt!==M)&&(i.blendEquationSeparate(Ne[bt],Ne[vt]),g=bt,M=vt),(Dt!==L||Gt!==C||ht!==N||$t!==U)&&(i.blendFuncSeparate(D[Dt],D[Gt],D[ht],D[$t]),L=Dt,C=Gt,N=ht,U=$t),(le.equals(B)===!1||Ie!==k)&&(i.blendColor(le.r,le.g,le.b,Ie),B.copy(le),k=Ie),_=z,E=!1}function ct(z,bt){z.side===In?Ht(i.CULL_FACE):pt(i.CULL_FACE);let Dt=z.side===vn;bt&&(Dt=!Dt),ot(Dt),z.blending===xr&&z.transparent===!1?ut(pi):ut(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const Gt=z.stencilWrite;a.setTest(Gt),Gt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),_t(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(z){T!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),T=z)}function at(z){z!==ld?(pt(i.CULL_FACE),z!==I&&(z===Wl?i.cullFace(i.BACK):z===cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),I=z}function Pt(z){z!==W&&(Q&&i.lineWidth(z),W=z)}function _t(z,bt,Dt){z?(pt(i.POLYGON_OFFSET_FILL),(q!==bt||j!==Dt)&&(i.polygonOffset(bt,Dt),q=bt,j=Dt)):Ht(i.POLYGON_OFFSET_FILL)}function Ct(z){z?pt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function se(z){z===void 0&&(z=i.TEXTURE0+K-1),At!==z&&(i.activeTexture(z),At=z)}function ie(z,bt,Dt){Dt===void 0&&(At===null?Dt=i.TEXTURE0+K-1:Dt=At);let Gt=Ft[Dt];Gt===void 0&&(Gt={type:void 0,texture:void 0},Ft[Dt]=Gt),(Gt.type!==z||Gt.texture!==bt)&&(At!==Dt&&(i.activeTexture(Dt),At=Dt),i.bindTexture(z,bt||st[z]),Gt.type=z,Gt.texture=bt)}function A(){const z=Ft[At];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function jt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ot(z){ye.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ye.copy(z))}function re(z){Ce.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ce.copy(z))}function Kt(z,bt){let Dt=c.get(bt);Dt===void 0&&(Dt=new WeakMap,c.set(bt,Dt));let Gt=Dt.get(z);Gt===void 0&&(Gt=i.getUniformBlockIndex(bt,z.name),Dt.set(z,Gt))}function It(z,bt){const Gt=c.get(bt).get(z);l.get(bt)!==Gt&&(i.uniformBlockBinding(bt,Gt,z.__bindingPointIndex),l.set(bt,Gt))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},At=null,Ft={},u={},d=new WeakMap,f=[],v=null,x=!1,_=null,g=null,L=null,C=null,M=null,N=null,U=null,B=new _e(0,0,0),k=0,E=!1,T=null,I=null,W=null,q=null,j=null,ye.set(0,0,i.canvas.width,i.canvas.height),Ce.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pt,disable:Ht,bindFramebuffer:Jt,drawBuffers:qt,useProgram:ve,setBlending:ut,setMaterial:ct,setFlipSided:ot,setCullFace:at,setLineWidth:Pt,setPolygonOffset:_t,setScissorTest:Ct,activeTexture:se,bindTexture:ie,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:Y,texImage2D:jt,texImage3D:dt,updateUBOMapping:Kt,uniformBlockBinding:It,texStorage2D:Tt,texStorage3D:Mt,texSubImage2D:tt,texSubImage3D:lt,compressedTexSubImage2D:it,compressedTexSubImage3D:Lt,scissor:Ot,viewport:re,reset:ce}}function l0(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,y){return f?new OffscreenCanvas(A,y):ao("canvas")}function x(A,y,Y){let tt=1;const lt=ie(A);if((lt.width>Y||lt.height>Y)&&(tt=Y/Math.max(lt.width,lt.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const it=Math.floor(tt*lt.width),Lt=Math.floor(tt*lt.height);u===void 0&&(u=v(it,Lt));const Tt=y?v(it,Lt):u;return Tt.width=it,Tt.height=Lt,Tt.getContext("2d").drawImage(A,0,0,it,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+it+"x"+Lt+")."),Tt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),A;return A}function _(A){return A.generateMipmaps}function g(A){i.generateMipmap(A)}function L(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(A,y,Y,tt,lt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let it=y;if(y===i.RED&&(Y===i.FLOAT&&(it=i.R32F),Y===i.HALF_FLOAT&&(it=i.R16F),Y===i.UNSIGNED_BYTE&&(it=i.R8)),y===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.R8UI),Y===i.UNSIGNED_SHORT&&(it=i.R16UI),Y===i.UNSIGNED_INT&&(it=i.R32UI),Y===i.BYTE&&(it=i.R8I),Y===i.SHORT&&(it=i.R16I),Y===i.INT&&(it=i.R32I)),y===i.RG&&(Y===i.FLOAT&&(it=i.RG32F),Y===i.HALF_FLOAT&&(it=i.RG16F),Y===i.UNSIGNED_BYTE&&(it=i.RG8)),y===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RG8UI),Y===i.UNSIGNED_SHORT&&(it=i.RG16UI),Y===i.UNSIGNED_INT&&(it=i.RG32UI),Y===i.BYTE&&(it=i.RG8I),Y===i.SHORT&&(it=i.RG16I),Y===i.INT&&(it=i.RG32I)),y===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGB16UI),Y===i.UNSIGNED_INT&&(it=i.RGB32UI),Y===i.BYTE&&(it=i.RGB8I),Y===i.SHORT&&(it=i.RGB16I),Y===i.INT&&(it=i.RGB32I)),y===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),Y===i.UNSIGNED_INT&&(it=i.RGBA32UI),Y===i.BYTE&&(it=i.RGBA8I),Y===i.SHORT&&(it=i.RGBA16I),Y===i.INT&&(it=i.RGBA32I)),y===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),y===i.RGBA){const Lt=lt?so:we.getTransfer(tt);Y===i.FLOAT&&(it=i.RGBA32F),Y===i.HALF_FLOAT&&(it=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(it=Lt===Oe?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function M(A,y){let Y;return A?y===null||y===Fi||y===ts?Y=i.DEPTH24_STENCIL8:y===Xn?Y=i.DEPTH32F_STENCIL8:y===Qr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Fi||y===ts?Y=i.DEPTH_COMPONENT24:y===Xn?Y=i.DEPTH_COMPONENT32F:y===Qr&&(Y=i.DEPTH_COMPONENT16),Y}function N(A,y){return _(A)===!0||A.isFramebufferTexture&&A.minFilter!==Rn&&A.minFilter!==Wn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function U(A){const y=A.target;y.removeEventListener("dispose",U),k(y),y.isVideoTexture&&h.delete(y)}function B(A){const y=A.target;y.removeEventListener("dispose",B),T(y)}function k(A){const y=n.get(A);if(y.__webglInit===void 0)return;const Y=A.source,tt=d.get(Y);if(tt){const lt=tt[y.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&E(A),Object.keys(tt).length===0&&d.delete(Y)}n.remove(A)}function E(A){const y=n.get(A);i.deleteTexture(y.__webglTexture);const Y=A.source,tt=d.get(Y);delete tt[y.__cacheKey],o.memory.textures--}function T(A){const y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(y.__webglFramebuffer[tt]))for(let lt=0;lt<y.__webglFramebuffer[tt].length;lt++)i.deleteFramebuffer(y.__webglFramebuffer[tt][lt]);else i.deleteFramebuffer(y.__webglFramebuffer[tt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[tt])}else{if(Array.isArray(y.__webglFramebuffer))for(let tt=0;tt<y.__webglFramebuffer.length;tt++)i.deleteFramebuffer(y.__webglFramebuffer[tt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let tt=0;tt<y.__webglColorRenderbuffer.length;tt++)y.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[tt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const Y=A.textures;for(let tt=0,lt=Y.length;tt<lt;tt++){const it=n.get(Y[tt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(Y[tt])}n.remove(A)}let I=0;function W(){I=0}function q(){const A=I;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),I+=1,A}function j(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function K(A,y){const Y=n.get(A);if(A.isVideoTexture&&Ct(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&Y.__version!==A.version){const tt=A.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(Y,A,y);return}}else A.isExternalTexture&&(Y.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+y)}function Q(A,y){const Y=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){st(Y,A,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+y)}function mt(A,y){const Y=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){st(Y,A,y);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+y)}function nt(A,y){const Y=n.get(A);if(A.version>0&&Y.__version!==A.version){pt(Y,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+y)}const At={[Ea]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Ta]:i.MIRRORED_REPEAT},Ft={[Rn]:i.NEAREST,[Od]:i.NEAREST_MIPMAP_NEAREST,[ps]:i.NEAREST_MIPMAP_LINEAR,[Wn]:i.LINEAR,[Ao]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},Xt={[Hd]:i.NEVER,[Yd]:i.ALWAYS,[Vd]:i.LESS,[Nh]:i.LEQUAL,[Gd]:i.EQUAL,[$d]:i.GEQUAL,[Wd]:i.GREATER,[Xd]:i.NOTEQUAL};function he(A,y){if(y.type===Xn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Wn||y.magFilter===Ao||y.magFilter===ps||y.magFilter===Ui||y.minFilter===Wn||y.minFilter===Ao||y.minFilter===ps||y.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,At[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,At[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,At[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ft[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ft[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Xt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Rn||y.minFilter!==ps&&y.minFilter!==Ui||y.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ye(A,y){let Y=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",U));const tt=y.source;let lt=d.get(tt);lt===void 0&&(lt={},d.set(tt,lt));const it=j(y);if(it!==A.__cacheKey){lt[it]===void 0&&(lt[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),lt[it].usedTimes++;const Lt=lt[A.__cacheKey];Lt!==void 0&&(lt[A.__cacheKey].usedTimes--,Lt.usedTimes===0&&E(y)),A.__cacheKey=it,A.__webglTexture=lt[it].texture}return Y}function Ce(A,y,Y){return Math.floor(Math.floor(A/Y)/y)}function Me(A,y,Y,tt){const it=A.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,Y,tt,y.data);else{it.sort((dt,Ot)=>dt.start-Ot.start);let Lt=0;for(let dt=1;dt<it.length;dt++){const Ot=it[Lt],re=it[dt],Kt=Ot.start+Ot.count,It=Ce(re.start,y.width,4),ce=Ce(Ot.start,y.width,4);re.start<=Kt+1&&It===ce&&Ce(re.start+re.count-1,y.width,4)===It?Ot.count=Math.max(Ot.count,re.start+re.count-Ot.start):(++Lt,it[Lt]=re)}it.length=Lt+1;const Tt=i.getParameter(i.UNPACK_ROW_LENGTH),Mt=i.getParameter(i.UNPACK_SKIP_PIXELS),jt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let dt=0,Ot=it.length;dt<Ot;dt++){const re=it[dt],Kt=Math.floor(re.start/4),It=Math.ceil(re.count/4),ce=Kt%y.width,z=Math.floor(Kt/y.width),bt=It,Dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,ce,z,bt,Dt,Y,tt,y.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Tt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,jt)}}function st(A,y,Y){let tt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(tt=i.TEXTURE_3D);const lt=ye(A,y),it=y.source;e.bindTexture(tt,A.__webglTexture,i.TEXTURE0+Y);const Lt=n.get(it);if(it.version!==Lt.__version||lt===!0){e.activeTexture(i.TEXTURE0+Y);const Tt=we.getPrimaries(we.workingColorSpace),Mt=y.colorSpace===fi?null:we.getPrimaries(y.colorSpace),jt=y.colorSpace===fi||Tt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let dt=x(y.image,!1,r.maxTextureSize);dt=se(y,dt);const Ot=s.convert(y.format,y.colorSpace),re=s.convert(y.type);let Kt=C(y.internalFormat,Ot,re,y.colorSpace,y.isVideoTexture);he(tt,y);let It;const ce=y.mipmaps,z=y.isVideoTexture!==!0,bt=Lt.__version===void 0||lt===!0,Dt=it.dataReady,Gt=N(y,dt);if(y.isDepthTexture)Kt=M(y.format===ns,y.type),bt&&(z?e.texStorage2D(i.TEXTURE_2D,1,Kt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Kt,dt.width,dt.height,0,Ot,re,null));else if(y.isDataTexture)if(ce.length>0){z&&bt&&e.texStorage2D(i.TEXTURE_2D,Gt,Kt,ce[0].width,ce[0].height);for(let vt=0,ht=ce.length;vt<ht;vt++)It=ce[vt],z?Dt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,It.width,It.height,Ot,re,It.data):e.texImage2D(i.TEXTURE_2D,vt,Kt,It.width,It.height,0,Ot,re,It.data);y.generateMipmaps=!1}else z?(bt&&e.texStorage2D(i.TEXTURE_2D,Gt,Kt,dt.width,dt.height),Dt&&Me(y,dt,Ot,re)):e.texImage2D(i.TEXTURE_2D,0,Kt,dt.width,dt.height,0,Ot,re,dt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){z&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Kt,ce[0].width,ce[0].height,dt.depth);for(let vt=0,ht=ce.length;vt<ht;vt++)if(It=ce[vt],y.format!==zn)if(Ot!==null)if(z){if(Dt)if(y.layerUpdates.size>0){const $t=Fc(It.width,It.height,y.format,y.type);for(const le of y.layerUpdates){const Ie=It.data.subarray(le*$t/It.data.BYTES_PER_ELEMENT,(le+1)*$t/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,le,It.width,It.height,1,Ot,Ie)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,It.width,It.height,dt.depth,Ot,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,Kt,It.width,It.height,dt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,It.width,It.height,dt.depth,Ot,re,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,Kt,It.width,It.height,dt.depth,0,Ot,re,It.data)}else{z&&bt&&e.texStorage2D(i.TEXTURE_2D,Gt,Kt,ce[0].width,ce[0].height);for(let vt=0,ht=ce.length;vt<ht;vt++)It=ce[vt],y.format!==zn?Ot!==null?z?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,It.width,It.height,Ot,It.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,Kt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Dt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,It.width,It.height,Ot,re,It.data):e.texImage2D(i.TEXTURE_2D,vt,Kt,It.width,It.height,0,Ot,re,It.data)}else if(y.isDataArrayTexture)if(z){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Kt,dt.width,dt.height,dt.depth),Dt)if(y.layerUpdates.size>0){const vt=Fc(dt.width,dt.height,y.format,y.type);for(const ht of y.layerUpdates){const $t=dt.data.subarray(ht*vt/dt.data.BYTES_PER_ELEMENT,(ht+1)*vt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,dt.width,dt.height,1,Ot,re,$t)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Ot,re,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,dt.width,dt.height,dt.depth,0,Ot,re,dt.data);else if(y.isData3DTexture)z?(bt&&e.texStorage3D(i.TEXTURE_3D,Gt,Kt,dt.width,dt.height,dt.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Ot,re,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,dt.width,dt.height,dt.depth,0,Ot,re,dt.data);else if(y.isFramebufferTexture){if(bt)if(z)e.texStorage2D(i.TEXTURE_2D,Gt,Kt,dt.width,dt.height);else{let vt=dt.width,ht=dt.height;for(let $t=0;$t<Gt;$t++)e.texImage2D(i.TEXTURE_2D,$t,Kt,vt,ht,0,Ot,re,null),vt>>=1,ht>>=1}}else if(ce.length>0){if(z&&bt){const vt=ie(ce[0]);e.texStorage2D(i.TEXTURE_2D,Gt,Kt,vt.width,vt.height)}for(let vt=0,ht=ce.length;vt<ht;vt++)It=ce[vt],z?Dt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Ot,re,It):e.texImage2D(i.TEXTURE_2D,vt,Kt,Ot,re,It);y.generateMipmaps=!1}else if(z){if(bt){const vt=ie(dt);e.texStorage2D(i.TEXTURE_2D,Gt,Kt,vt.width,vt.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,re,dt)}else e.texImage2D(i.TEXTURE_2D,0,Kt,Ot,re,dt);_(y)&&g(tt),Lt.__version=it.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function pt(A,y,Y){if(y.image.length!==6)return;const tt=ye(A,y),lt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+Y);const it=n.get(lt);if(lt.version!==it.__version||tt===!0){e.activeTexture(i.TEXTURE0+Y);const Lt=we.getPrimaries(we.workingColorSpace),Tt=y.colorSpace===fi?null:we.getPrimaries(y.colorSpace),Mt=y.colorSpace===fi||Lt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const jt=y.isCompressedTexture||y.image[0].isCompressedTexture,dt=y.image[0]&&y.image[0].isDataTexture,Ot=[];for(let ht=0;ht<6;ht++)!jt&&!dt?Ot[ht]=x(y.image[ht],!0,r.maxCubemapSize):Ot[ht]=dt?y.image[ht].image:y.image[ht],Ot[ht]=se(y,Ot[ht]);const re=Ot[0],Kt=s.convert(y.format,y.colorSpace),It=s.convert(y.type),ce=C(y.internalFormat,Kt,It,y.colorSpace),z=y.isVideoTexture!==!0,bt=it.__version===void 0||tt===!0,Dt=lt.dataReady;let Gt=N(y,re);he(i.TEXTURE_CUBE_MAP,y);let vt;if(jt){z&&bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ce,re.width,re.height);for(let ht=0;ht<6;ht++){vt=Ot[ht].mipmaps;for(let $t=0;$t<vt.length;$t++){const le=vt[$t];y.format!==zn?Kt!==null?z?Dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,$t,0,0,le.width,le.height,Kt,le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,$t,ce,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,$t,0,0,le.width,le.height,Kt,It,le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,$t,ce,le.width,le.height,0,Kt,It,le.data)}}}else{if(vt=y.mipmaps,z&&bt){vt.length>0&&Gt++;const ht=ie(Ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ce,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(dt){z?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ot[ht].width,Ot[ht].height,Kt,It,Ot[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ce,Ot[ht].width,Ot[ht].height,0,Kt,It,Ot[ht].data);for(let $t=0;$t<vt.length;$t++){const Ie=vt[$t].image[ht].image;z?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,$t+1,0,0,Ie.width,Ie.height,Kt,It,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,$t+1,ce,Ie.width,Ie.height,0,Kt,It,Ie.data)}}else{z?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Kt,It,Ot[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ce,Kt,It,Ot[ht]);for(let $t=0;$t<vt.length;$t++){const le=vt[$t];z?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,$t+1,0,0,Kt,It,le.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,$t+1,ce,Kt,It,le.image[ht])}}}_(y)&&g(i.TEXTURE_CUBE_MAP),it.__version=lt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Ht(A,y,Y,tt,lt,it){const Lt=s.convert(Y.format,Y.colorSpace),Tt=s.convert(Y.type),Mt=C(Y.internalFormat,Lt,Tt,Y.colorSpace),jt=n.get(y),dt=n.get(Y);if(dt.__renderTarget=y,!jt.__hasExternalTextures){const Ot=Math.max(1,y.width>>it),re=Math.max(1,y.height>>it);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,it,Mt,Ot,re,y.depth,0,Lt,Tt,null):e.texImage2D(lt,it,Mt,Ot,re,0,Lt,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),_t(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,lt,dt.__webglTexture,0,Pt(y)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,lt,dt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(A,y,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){const tt=y.depthTexture,lt=tt&&tt.isDepthTexture?tt.type:null,it=M(y.stencilBuffer,lt),Lt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=Pt(y);_t(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,it,y.width,y.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,it,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,it,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,A)}else{const tt=y.textures;for(let lt=0;lt<tt.length;lt++){const it=tt[lt],Lt=s.convert(it.format,it.colorSpace),Tt=s.convert(it.type),Mt=C(it.internalFormat,Lt,Tt,it.colorSpace),jt=Pt(y);Y&&_t(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,Mt,y.width,y.height):_t(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,Mt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(y.depthTexture);tt.__renderTarget=y,(!tt.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);const lt=tt.__webglTexture,it=Pt(y);if(y.depthTexture.format===es)_t(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(y.depthTexture.format===ns)_t(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function ve(A){const y=n.get(A),Y=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const tt=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),tt){const lt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,tt.removeEventListener("dispose",lt)};tt.addEventListener("dispose",lt),y.__depthDisposeCallback=lt}y.__boundDepthTexture=tt}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const tt=A.texture.mipmaps;tt&&tt.length>0?qt(y.__webglFramebuffer[0],A):qt(y.__webglFramebuffer,A)}else if(Y){y.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[tt]),y.__webglDepthbuffer[tt]===void 0)y.__webglDepthbuffer[tt]=i.createRenderbuffer(),Jt(y.__webglDepthbuffer[tt],A,!1);else{const lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=y.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,it)}}else{const tt=A.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Jt(y.__webglDepthbuffer,A,!1);else{const lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,it)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(A,y,Y){const tt=n.get(A);y!==void 0&&Ht(tt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ve(A)}function D(A){const y=A.texture,Y=n.get(A),tt=n.get(y);A.addEventListener("dispose",B);const lt=A.textures,it=A.isWebGLCubeRenderTarget===!0,Lt=lt.length>1;if(Lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=y.version,o.memory.textures++),it){Y.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(y.mipmaps&&y.mipmaps.length>0){Y.__webglFramebuffer[Tt]=[];for(let Mt=0;Mt<y.mipmaps.length;Mt++)Y.__webglFramebuffer[Tt][Mt]=i.createFramebuffer()}else Y.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Tt=0;Tt<y.mipmaps.length;Tt++)Y.__webglFramebuffer[Tt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let Tt=0,Mt=lt.length;Tt<Mt;Tt++){const jt=n.get(lt[Tt]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&_t(A)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Tt=0;Tt<lt.length;Tt++){const Mt=lt[Tt];Y.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Tt]);const jt=s.convert(Mt.format,Mt.colorSpace),dt=s.convert(Mt.type),Ot=C(Mt.internalFormat,jt,dt,Mt.colorSpace,A.isXRRenderTarget===!0),re=Pt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Ot,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt(Y.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),he(i.TEXTURE_CUBE_MAP,y);for(let Tt=0;Tt<6;Tt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Mt=0;Mt<y.mipmaps.length;Mt++)Ht(Y.__webglFramebuffer[Tt][Mt],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Mt);else Ht(Y.__webglFramebuffer[Tt],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);_(y)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let Tt=0,Mt=lt.length;Tt<Mt;Tt++){const jt=lt[Tt],dt=n.get(jt);let Ot=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Ot=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ot,dt.__webglTexture),he(Ot,jt),Ht(Y.__webglFramebuffer,A,jt,i.COLOR_ATTACHMENT0+Tt,Ot,0),_(jt)&&g(Ot)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Tt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,tt.__webglTexture),he(Tt,y),y.mipmaps&&y.mipmaps.length>0)for(let Mt=0;Mt<y.mipmaps.length;Mt++)Ht(Y.__webglFramebuffer[Mt],A,y,i.COLOR_ATTACHMENT0,Tt,Mt);else Ht(Y.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,Tt,0);_(y)&&g(Tt),e.unbindTexture()}A.depthBuffer&&ve(A)}function ut(A){const y=A.textures;for(let Y=0,tt=y.length;Y<tt;Y++){const lt=y[Y];if(_(lt)){const it=L(A),Lt=n.get(lt).__webglTexture;e.bindTexture(it,Lt),g(it),e.unbindTexture()}}}const ct=[],ot=[];function at(A){if(A.samples>0){if(_t(A)===!1){const y=A.textures,Y=A.width,tt=A.height;let lt=i.COLOR_BUFFER_BIT;const it=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(A),Tt=y.length>1;if(Tt)for(let jt=0;jt<y.length;jt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+jt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+jt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);const Mt=A.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let jt=0;jt<y.length;jt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[jt]);const dt=n.get(y[jt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,Y,tt,0,0,Y,tt,lt,i.NEAREST),l===!0&&(ct.length=0,ot.length=0,ct.push(i.COLOR_ATTACHMENT0+jt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ct.push(it),ot.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let jt=0;jt<y.length;jt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+jt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[jt]);const dt=n.get(y[jt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+jt,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Pt(A){return Math.min(r.maxSamples,A.samples)}function _t(A){const y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ct(A){const y=o.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function se(A,y){const Y=A.colorSpace,tt=A.format,lt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||Y!==Tr&&Y!==fi&&(we.getTransfer(Y)===Oe?(tt!==zn||lt!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),y}function ie(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=W,this.setTexture2D=K,this.setTexture2DArray=Q,this.setTexture3D=mt,this.setTextureCube=nt,this.rebindTextures=Ne,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=_t}function c0(i,t){function e(n,r=fi){let s;const o=we.getTransfer(r);if(n===Yn)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ch)return i.BYTE;if(n===Rh)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===ls)return i.HALF_FLOAT;if(n===Dh)return i.ALPHA;if(n===Ih)return i.RGB;if(n===zn)return i.RGBA;if(n===es)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===Uh)return i.RG;if(n===yl)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(o===Oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===to)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===to)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wa||n===Aa||n===Ca||n===Ra)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===wa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===La||n===Da)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Pa||n===La)return o===Oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Da)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ia||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Ha||n===Va||n===Ga||n===Wa||n===Xa||n===$a)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ia)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===za)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ka)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ha)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Va)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ga)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$a)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===qa||n===ja)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ya)return o===Oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Za||n===Ka||n===Ja||n===Qa)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Za)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ka)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const h0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u0=`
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

}`;class d0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Yh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new vi({vertexShader:h0,fragmentShader:u0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qe(new _o(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f0 extends ki{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,v=null;const x=typeof XRWebGLBinding<"u",_=new d0,g={},L=e.getContextAttributes();let C=null,M=null;const N=[],U=[],B=new yt;let k=null;const E=new Cn;E.viewport=new ze;const T=new Cn;T.viewport=new ze;const I=[E,T],W=new Lp;let q=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let pt=N[st];return pt===void 0&&(pt=new qo,N[st]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(st){let pt=N[st];return pt===void 0&&(pt=new qo,N[st]=pt),pt.getGripSpace()},this.getHand=function(st){let pt=N[st];return pt===void 0&&(pt=new qo,N[st]=pt),pt.getHandSpace()};function K(st){const pt=U.indexOf(st.inputSource);if(pt===-1)return;const Ht=N[pt];Ht!==void 0&&(Ht.update(st.inputSource,st.frame,c||o),Ht.dispatchEvent({type:st.type,data:st.inputSource}))}function Q(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",Q),r.removeEventListener("inputsourceschange",mt);for(let st=0;st<N.length;st++){const pt=U[st];pt!==null&&(U[st]=null,N[st].disconnect(pt))}q=null,j=null,_.reset();for(const st in g)delete g[st];t.setRenderTarget(C),f=null,d=null,u=null,r=null,M=null,Me.stop(),n.isPresenting=!1,t.setPixelRatio(k),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){s=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(st){if(r=st,r!==null){if(C=t.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",Q),r.addEventListener("inputsourceschange",mt),L.xrCompatible!==!0&&await e.makeXRCompatible(),k=t.getPixelRatio(),t.getSize(B),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ht=null,Jt=null,qt=null;L.depth&&(qt=L.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ht=L.stencil?ns:es,Jt=L.stencil?ts:Fi);const ve={colorFormat:e.RGBA8,depthFormat:qt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(ve),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Bi(d.textureWidth,d.textureHeight,{format:zn,type:Yn,depthTexture:new $h(d.textureWidth,d.textureHeight,Jt,void 0,void 0,void 0,void 0,void 0,void 0,Ht),stencilBuffer:L.stencil,colorSpace:t.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Ht={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,Ht),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Bi(f.framebufferWidth,f.framebufferHeight,{format:zn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Me.setContext(r),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function mt(st){for(let pt=0;pt<st.removed.length;pt++){const Ht=st.removed[pt],Jt=U.indexOf(Ht);Jt>=0&&(U[Jt]=null,N[Jt].disconnect(Ht))}for(let pt=0;pt<st.added.length;pt++){const Ht=st.added[pt];let Jt=U.indexOf(Ht);if(Jt===-1){for(let ve=0;ve<N.length;ve++)if(ve>=U.length){U.push(Ht),Jt=ve;break}else if(U[ve]===null){U[ve]=Ht,Jt=ve;break}if(Jt===-1)break}const qt=N[Jt];qt&&qt.connect(Ht)}}const nt=new R,At=new R;function Ft(st,pt,Ht){nt.setFromMatrixPosition(pt.matrixWorld),At.setFromMatrixPosition(Ht.matrixWorld);const Jt=nt.distanceTo(At),qt=pt.projectionMatrix.elements,ve=Ht.projectionMatrix.elements,Ne=qt[14]/(qt[10]-1),D=qt[14]/(qt[10]+1),ut=(qt[9]+1)/qt[5],ct=(qt[9]-1)/qt[5],ot=(qt[8]-1)/qt[0],at=(ve[8]+1)/ve[0],Pt=Ne*ot,_t=Ne*at,Ct=Jt/(-ot+at),se=Ct*-ot;if(pt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(se),st.translateZ(Ct),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),qt[10]===-1)st.projectionMatrix.copy(pt.projectionMatrix),st.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{const ie=Ne+Ct,A=D+Ct,y=Pt-se,Y=_t+(Jt-se),tt=ut*D/A*ie,lt=ct*D/A*ie;st.projectionMatrix.makePerspective(y,Y,tt,lt,ie,A),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function Xt(st,pt){pt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(pt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(r===null)return;let pt=st.near,Ht=st.far;_.texture!==null&&(_.depthNear>0&&(pt=_.depthNear),_.depthFar>0&&(Ht=_.depthFar)),W.near=T.near=E.near=pt,W.far=T.far=E.far=Ht,(q!==W.near||j!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),q=W.near,j=W.far),W.layers.mask=st.layers.mask|6,E.layers.mask=W.layers.mask&3,T.layers.mask=W.layers.mask&5;const Jt=st.parent,qt=W.cameras;Xt(W,Jt);for(let ve=0;ve<qt.length;ve++)Xt(qt[ve],Jt);qt.length===2?Ft(W,E,T):W.projectionMatrix.copy(E.projectionMatrix),he(st,W,Jt)};function he(st,pt,Ht){Ht===null?st.matrix.copy(pt.matrixWorld):(st.matrix.copy(Ht.matrixWorld),st.matrix.invert(),st.matrix.multiply(pt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(pt.projectionMatrix),st.projectionMatrixInverse.copy(pt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=is*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(st){l=st,d!==null&&(d.fixedFoveation=st),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=st)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(W)},this.getCameraTexture=function(st){return g[st]};let ye=null;function Ce(st,pt){if(h=pt.getViewerPose(c||o),v=pt,h!==null){const Ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Jt=!1;Ht.length!==W.cameras.length&&(W.cameras.length=0,Jt=!0);for(let D=0;D<Ht.length;D++){const ut=Ht[D];let ct=null;if(f!==null)ct=f.getViewport(ut);else{const at=u.getViewSubImage(d,ut);ct=at.viewport,D===0&&(t.setRenderTargetTextures(M,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(M))}let ot=I[D];ot===void 0&&(ot=new Cn,ot.layers.enable(D),ot.viewport=new ze,I[D]=ot),ot.matrix.fromArray(ut.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(ut.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ct.x,ct.y,ct.width,ct.height),D===0&&(W.matrix.copy(ot.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Jt===!0&&W.cameras.push(ot)}const qt=r.enabledFeatures;if(qt&&qt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const D=u.getDepthInformation(Ht[0]);D&&D.isValid&&D.texture&&_.init(D,r.renderState)}if(qt&&qt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<Ht.length;D++){const ut=Ht[D].camera;if(ut){let ct=g[ut];ct||(ct=new Yh,g[ut]=ct);const ot=u.getCameraImage(ut);ct.sourceTexture=ot}}}}for(let Ht=0;Ht<N.length;Ht++){const Jt=U[Ht],qt=N[Ht];Jt!==null&&qt!==void 0&&qt.update(Jt,pt,c||o)}ye&&ye(st,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),v=null}const Me=new iu;Me.setAnimationLoop(Ce),this.setAnimationLoop=function(st){ye=st},this.dispose=function(){}}}const Ci=new kn,p0=new Ae;function m0(i,t){function e(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function n(_,g){g.color.getRGB(_.fogColor.value,Vh(i)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function r(_,g,L,C,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(_,g):g.isMeshToonMaterial?(s(_,g),u(_,g)):g.isMeshPhongMaterial?(s(_,g),h(_,g)):g.isMeshStandardMaterial?(s(_,g),d(_,g),g.isMeshPhysicalMaterial&&f(_,g,M)):g.isMeshMatcapMaterial?(s(_,g),v(_,g)):g.isMeshDepthMaterial?s(_,g):g.isMeshDistanceMaterial?(s(_,g),x(_,g)):g.isMeshNormalMaterial?s(_,g):g.isLineBasicMaterial?(o(_,g),g.isLineDashedMaterial&&a(_,g)):g.isPointsMaterial?l(_,g,L,C):g.isSpriteMaterial?c(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,e(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===vn&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,e(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===vn&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,e(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,e(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);const L=t.get(g),C=L.envMap,M=L.envMapRotation;C&&(_.envMap.value=C,Ci.copy(M),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),_.envMapRotation.value.setFromMatrix4(p0.makeRotationFromEuler(Ci)),_.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,_.aoMapTransform))}function o(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform))}function a(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function l(_,g,L,C){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*L,_.scale.value=C*.5,g.map&&(_.map.value=g.map,e(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function c(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function h(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function u(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function d(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function f(_,g,L){_.ior.value=g.ior,g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=L.texture,_.transmissionSamplerSize.value.set(L.width,L.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,_.specularIntensityMapTransform))}function v(_,g){g.matcap&&(_.matcap.value=g.matcap)}function x(_,g){const L=t.get(g).light;_.referencePosition.value.setFromMatrixPosition(L.matrixWorld),_.nearDistance.value=L.shadow.camera.near,_.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function g0(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(L,C){const M=C.program;n.uniformBlockBinding(L,M)}function c(L,C){let M=r[L.id];M===void 0&&(v(L),M=h(L),r[L.id]=M,L.addEventListener("dispose",_));const N=C.program;n.updateUBOMapping(L,N);const U=t.render.frame;s[L.id]!==U&&(d(L),s[L.id]=U)}function h(L){const C=u();L.__bindingPointIndex=C;const M=i.createBuffer(),N=L.__size,U=L.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,N,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,M),M}function u(){for(let L=0;L<a;L++)if(o.indexOf(L)===-1)return o.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(L){const C=r[L.id],M=L.uniforms,N=L.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let U=0,B=M.length;U<B;U++){const k=Array.isArray(M[U])?M[U]:[M[U]];for(let E=0,T=k.length;E<T;E++){const I=k[E];if(f(I,U,E,N)===!0){const W=I.__offset,q=Array.isArray(I.value)?I.value:[I.value];let j=0;for(let K=0;K<q.length;K++){const Q=q[K],mt=x(Q);typeof Q=="number"||typeof Q=="boolean"?(I.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,W+j,I.__data)):Q.isMatrix3?(I.__data[0]=Q.elements[0],I.__data[1]=Q.elements[1],I.__data[2]=Q.elements[2],I.__data[3]=0,I.__data[4]=Q.elements[3],I.__data[5]=Q.elements[4],I.__data[6]=Q.elements[5],I.__data[7]=0,I.__data[8]=Q.elements[6],I.__data[9]=Q.elements[7],I.__data[10]=Q.elements[8],I.__data[11]=0):(Q.toArray(I.__data,j),j+=mt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(L,C,M,N){const U=L.value,B=C+"_"+M;if(N[B]===void 0)return typeof U=="number"||typeof U=="boolean"?N[B]=U:N[B]=U.clone(),!0;{const k=N[B];if(typeof U=="number"||typeof U=="boolean"){if(k!==U)return N[B]=U,!0}else if(k.equals(U)===!1)return k.copy(U),!0}return!1}function v(L){const C=L.uniforms;let M=0;const N=16;for(let B=0,k=C.length;B<k;B++){const E=Array.isArray(C[B])?C[B]:[C[B]];for(let T=0,I=E.length;T<I;T++){const W=E[T],q=Array.isArray(W.value)?W.value:[W.value];for(let j=0,K=q.length;j<K;j++){const Q=q[j],mt=x(Q),nt=M%N,At=nt%mt.boundary,Ft=nt+At;M+=At,Ft!==0&&N-Ft<mt.storage&&(M+=N-Ft),W.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=mt.storage}}}const U=M%N;return U>0&&(M+=N-U),L.__size=M,L.__cache={},this}function x(L){const C={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(C.boundary=4,C.storage=4):L.isVector2?(C.boundary=8,C.storage=8):L.isVector3||L.isColor?(C.boundary=16,C.storage=12):L.isVector4?(C.boundary=16,C.storage=16):L.isMatrix3?(C.boundary=48,C.storage=48):L.isMatrix4?(C.boundary=64,C.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),C}function _(L){const C=L.target;C.removeEventListener("dispose",_);const M=o.indexOf(C.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function g(){for(const L in r)i.deleteBuffer(r[L]);o=[],r={},s={}}return{bind:l,update:c,dispose:g}}class _0{constructor(t={}){const{canvas:e=uf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const v=new Uint32Array(4),x=new Int32Array(4);let _=null,g=null;const L=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let N=!1;this._outputColorSpace=Dn;let U=0,B=0,k=null,E=-1,T=null;const I=new ze,W=new ze;let q=null;const j=new _e(0);let K=0,Q=e.width,mt=e.height,nt=1,At=null,Ft=null;const Xt=new ze(0,0,Q,mt),he=new ze(0,0,Q,mt);let ye=!1;const Ce=new wl;let Me=!1,st=!1;const pt=new Ae,Ht=new R,Jt=new ze,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ve=!1;function Ne(){return k===null?nt:1}let D=n;function ut(b,V){return e.getContext(b,V)}try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fl}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),D===null){const V="webgl2";if(D=ut(V,b),D===null)throw ut(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ct,ot,at,Pt,_t,Ct,se,ie,A,y,Y,tt,lt,it,Lt,Tt,Mt,jt,dt,Ot,re,Kt,It,ce;function z(){ct=new A_(D),ct.init(),Kt=new c0(D,ct),ot=new y_(D,ct,t,Kt),at=new a0(D,ct),ot.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),Pt=new P_(D),_t=new qv,Ct=new l0(D,ct,at,_t,ot,Kt,Pt),se=new S_(M),ie=new w_(M),A=new Fp(D),It=new v_(D,A),y=new C_(D,A,Pt,It),Y=new D_(D,y,A,Pt),dt=new L_(D,ot,Ct),Tt=new M_(_t),tt=new Yv(M,se,ie,ct,ot,It,Tt),lt=new m0(M,_t),it=new Zv,Lt=new n0(ct),jt=new __(M,se,ie,at,Y,f,l),Mt=new s0(M,Y,ot),ce=new g0(D,Pt,ot,at),Ot=new x_(D,ct,Pt),re=new R_(D,ct,Pt),Pt.programs=tt.programs,M.capabilities=ot,M.extensions=ct,M.properties=_t,M.renderLists=it,M.shadowMap=Mt,M.state=at,M.info=Pt}z();const bt=new f0(M,D);this.xr=bt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const b=ct.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ct.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(b){b!==void 0&&(nt=b,this.setSize(Q,mt,!1))},this.getSize=function(b){return b.set(Q,mt)},this.setSize=function(b,V,Z=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=b,mt=V,e.width=Math.floor(b*nt),e.height=Math.floor(V*nt),Z===!0&&(e.style.width=b+"px",e.style.height=V+"px"),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(Q*nt,mt*nt).floor()},this.setDrawingBufferSize=function(b,V,Z){Q=b,mt=V,nt=Z,e.width=Math.floor(b*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,b,V)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(Xt)},this.setViewport=function(b,V,Z,J){b.isVector4?Xt.set(b.x,b.y,b.z,b.w):Xt.set(b,V,Z,J),at.viewport(I.copy(Xt).multiplyScalar(nt).round())},this.getScissor=function(b){return b.copy(he)},this.setScissor=function(b,V,Z,J){b.isVector4?he.set(b.x,b.y,b.z,b.w):he.set(b,V,Z,J),at.scissor(W.copy(he).multiplyScalar(nt).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(b){at.setScissorTest(ye=b)},this.setOpaqueSort=function(b){At=b},this.setTransparentSort=function(b){Ft=b},this.getClearColor=function(b){return b.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(b=!0,V=!0,Z=!0){let J=0;if(b){let H=!1;if(k!==null){const St=k.texture.format;H=St===Ml||St===yl||St===xl}if(H){const St=k.texture.type,Ut=St===Yn||St===Fi||St===Qr||St===ts||St===gl||St===_l,Wt=jt.getClearColor(),Vt=jt.getClearAlpha(),ee=Wt.r,oe=Wt.g,te=Wt.b;Ut?(v[0]=ee,v[1]=oe,v[2]=te,v[3]=Vt,D.clearBufferuiv(D.COLOR,0,v)):(x[0]=ee,x[1]=oe,x[2]=te,x[3]=Vt,D.clearBufferiv(D.COLOR,0,x))}else J|=D.COLOR_BUFFER_BIT}V&&(J|=D.DEPTH_BUFFER_BIT),Z&&(J|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),jt.dispose(),it.dispose(),Lt.dispose(),_t.dispose(),se.dispose(),ie.dispose(),Y.dispose(),It.dispose(),ce.dispose(),tt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Pn),bt.removeEventListener("sessionend",hs),jn.stop()};function Dt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const b=Pt.autoReset,V=Mt.enabled,Z=Mt.autoUpdate,J=Mt.needsUpdate,H=Mt.type;z(),Pt.autoReset=b,Mt.enabled=V,Mt.autoUpdate=Z,Mt.needsUpdate=J,Mt.type=H}function vt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ht(b){const V=b.target;V.removeEventListener("dispose",ht),$t(V)}function $t(b){le(b),_t.remove(b)}function le(b){const V=_t.get(b).programs;V!==void 0&&(V.forEach(function(Z){tt.releaseProgram(Z)}),b.isShaderMaterial&&tt.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,Z,J,H,St){V===null&&(V=qt);const Ut=H.isMesh&&H.matrixWorld.determinant()<0,Wt=xo(b,V,Z,J,H);at.setMaterial(J,Ut);let Vt=Z.index,ee=1;if(J.wireframe===!0){if(Vt=y.getWireframeAttribute(Z),Vt===void 0)return;ee=2}const oe=Z.drawRange,te=Z.attributes.position;let xe=oe.start*ee,Te=(oe.start+oe.count)*ee;St!==null&&(xe=Math.max(xe,St.start*ee),Te=Math.min(Te,(St.start+St.count)*ee)),Vt!==null?(xe=Math.max(xe,0),Te=Math.min(Te,Vt.count)):te!=null&&(xe=Math.max(xe,0),Te=Math.min(Te,te.count));const We=Te-xe;if(We<0||We===1/0)return;It.setup(H,J,Wt,Z,Vt);let Fe,Ue=Ot;if(Vt!==null&&(Fe=A.get(Vt),Ue=re,Ue.setIndex(Fe)),H.isMesh)J.wireframe===!0?(at.setLineWidth(J.wireframeLinewidth*Ne()),Ue.setMode(D.LINES)):Ue.setMode(D.TRIANGLES);else if(H.isLine){let ne=J.linewidth;ne===void 0&&(ne=1),at.setLineWidth(ne*Ne()),H.isLineSegments?Ue.setMode(D.LINES):H.isLineLoop?Ue.setMode(D.LINE_LOOP):Ue.setMode(D.LINE_STRIP)}else H.isPoints?Ue.setMode(D.POINTS):H.isSprite&&Ue.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))Ue.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const ne=H._multiDrawStarts,Ve=H._multiDrawCounts,pe=H._multiDrawCount,ln=Vt?A.get(Vt).bytesPerElement:1,ke=_t.get(J).currentProgram.getUniforms();for(let un=0;un<pe;un++)ke.setValue(D,"_gl_DrawID",un),Ue.render(ne[un]/ln,Ve[un])}else if(H.isInstancedMesh)Ue.renderInstances(xe,We,H.count);else if(Z.isInstancedBufferGeometry){const ne=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ve=Math.min(Z.instanceCount,ne);Ue.renderInstances(xe,We,Ve)}else Ue.render(xe,We)};function Ie(b,V,Z){b.transparent===!0&&b.side===In&&b.forceSinglePass===!1?(b.side=vn,b.needsUpdate=!0,Yi(b,V,Z),b.side=_i,b.needsUpdate=!0,Yi(b,V,Z),b.side=In):Yi(b,V,Z)}this.compile=function(b,V,Z=null){Z===null&&(Z=b),g=Lt.get(Z),g.init(V),C.push(g),Z.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),b!==Z&&b.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),g.setupLights();const J=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const St=H.material;if(St)if(Array.isArray(St))for(let Ut=0;Ut<St.length;Ut++){const Wt=St[Ut];Ie(Wt,Z,H),J.add(Wt)}else Ie(St,Z,H),J.add(St)}),g=C.pop(),J},this.compileAsync=function(b,V,Z=null){const J=this.compile(b,V,Z);return new Promise(H=>{function St(){if(J.forEach(function(Ut){_t.get(Ut).currentProgram.isReady()&&J.delete(Ut)}),J.size===0){H(b);return}setTimeout(St,10)}ct.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Ee=null;function mn(b){Ee&&Ee(b)}function Pn(){jn.stop()}function hs(){jn.start()}const jn=new iu;jn.setAnimationLoop(mn),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(b){Ee=b,bt.setAnimationLoop(b),b===null?jn.stop():jn.start()},bt.addEventListener("sessionstart",Pn),bt.addEventListener("sessionend",hs),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(V),V=bt.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,V,k),g=Lt.get(b,C.length),g.init(V),C.push(g),pt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Ce.setFromProjectionMatrix(pt,$n,V.reversedDepth),st=this.localClippingEnabled,Me=Tt.init(this.clippingPlanes,st),_=it.get(b,L.length),_.init(),L.push(_),bt.enabled===!0&&bt.isPresenting===!0){const St=M.xr.getDepthSensingMesh();St!==null&&Lr(St,V,-1/0,M.sortObjects)}Lr(b,V,0,M.sortObjects),_.finish(),M.sortObjects===!0&&_.sort(At,Ft),ve=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,ve&&jt.addToRenderList(_,b),this.info.render.frame++,Me===!0&&Tt.beginShadows();const Z=g.state.shadowsArray;Mt.render(Z,b,V),Me===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=_.opaque,H=_.transmissive;if(g.setupLights(),V.isArrayCamera){const St=V.cameras;if(H.length>0)for(let Ut=0,Wt=St.length;Ut<Wt;Ut++){const Vt=St[Ut];Xi(J,H,b,Vt)}ve&&jt.render(b);for(let Ut=0,Wt=St.length;Ut<Wt;Ut++){const Vt=St[Ut];Wi(_,b,Vt,Vt.viewport)}}else H.length>0&&Xi(J,H,b,V),ve&&jt.render(b),Wi(_,b,V);k!==null&&B===0&&(Ct.updateMultisampleRenderTarget(k),Ct.updateRenderTargetMipmap(k)),b.isScene===!0&&b.onAfterRender(M,b,V),It.resetDefaultState(),E=-1,T=null,C.pop(),C.length>0?(g=C[C.length-1],Me===!0&&Tt.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,L.pop(),L.length>0?_=L[L.length-1]:_=null};function Lr(b,V,Z,J){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ce.intersectsSprite(b)){J&&Jt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(pt);const Ut=Y.update(b),Wt=b.material;Wt.visible&&_.push(b,Ut,Wt,Z,Jt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ce.intersectsObject(b))){const Ut=Y.update(b),Wt=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Jt.copy(b.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Jt.copy(Ut.boundingSphere.center)),Jt.applyMatrix4(b.matrixWorld).applyMatrix4(pt)),Array.isArray(Wt)){const Vt=Ut.groups;for(let ee=0,oe=Vt.length;ee<oe;ee++){const te=Vt[ee],xe=Wt[te.materialIndex];xe&&xe.visible&&_.push(b,Ut,xe,Z,Jt.z,te)}}else Wt.visible&&_.push(b,Ut,Wt,Z,Jt.z,null)}}const St=b.children;for(let Ut=0,Wt=St.length;Ut<Wt;Ut++)Lr(St[Ut],V,Z,J)}function Wi(b,V,Z,J){const H=b.opaque,St=b.transmissive,Ut=b.transparent;g.setupLightsView(Z),Me===!0&&Tt.setGlobalState(M.clippingPlanes,Z),J&&at.viewport(I.copy(J)),H.length>0&&$i(H,V,Z),St.length>0&&$i(St,V,Z),Ut.length>0&&$i(Ut,V,Z),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Xi(b,V,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[J.id]===void 0&&(g.state.transmissionRenderTarget[J.id]=new Bi(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?ls:Yn,minFilter:Ui,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const St=g.state.transmissionRenderTarget[J.id],Ut=J.viewport||I;St.setSize(Ut.z*M.transmissionResolutionScale,Ut.w*M.transmissionResolutionScale);const Wt=M.getRenderTarget(),Vt=M.getActiveCubeFace(),ee=M.getActiveMipmapLevel();M.setRenderTarget(St),M.getClearColor(j),K=M.getClearAlpha(),K<1&&M.setClearColor(16777215,.5),M.clear(),ve&&jt.render(Z);const oe=M.toneMapping;M.toneMapping=mi;const te=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),g.setupLightsView(J),Me===!0&&Tt.setGlobalState(M.clippingPlanes,J),$i(b,Z,J),Ct.updateMultisampleRenderTarget(St),Ct.updateRenderTargetMipmap(St),ct.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Te=0,We=V.length;Te<We;Te++){const Fe=V[Te],Ue=Fe.object,ne=Fe.geometry,Ve=Fe.material,pe=Fe.group;if(Ve.side===In&&Ue.layers.test(J.layers)){const ln=Ve.side;Ve.side=vn,Ve.needsUpdate=!0,us(Ue,Z,J,ne,Ve,pe),Ve.side=ln,Ve.needsUpdate=!0,xe=!0}}xe===!0&&(Ct.updateMultisampleRenderTarget(St),Ct.updateRenderTargetMipmap(St))}M.setRenderTarget(Wt,Vt,ee),M.setClearColor(j,K),te!==void 0&&(J.viewport=te),M.toneMapping=oe}function $i(b,V,Z){const J=V.isScene===!0?V.overrideMaterial:null;for(let H=0,St=b.length;H<St;H++){const Ut=b[H],Wt=Ut.object,Vt=Ut.geometry,ee=Ut.group;let oe=Ut.material;oe.allowOverride===!0&&J!==null&&(oe=J),Wt.layers.test(Z.layers)&&us(Wt,V,Z,Vt,oe,ee)}}function us(b,V,Z,J,H,St){b.onBeforeRender(M,V,Z,J,H,St),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(M,V,Z,J,b,St),H.transparent===!0&&H.side===In&&H.forceSinglePass===!1?(H.side=vn,H.needsUpdate=!0,M.renderBufferDirect(Z,V,J,H,b,St),H.side=_i,H.needsUpdate=!0,M.renderBufferDirect(Z,V,J,H,b,St),H.side=In):M.renderBufferDirect(Z,V,J,H,b,St),b.onAfterRender(M,V,Z,J,H,St)}function Yi(b,V,Z){V.isScene!==!0&&(V=qt);const J=_t.get(b),H=g.state.lights,St=g.state.shadowsArray,Ut=H.state.version,Wt=tt.getParameters(b,H.state,St,V,Z),Vt=tt.getProgramCacheKey(Wt);let ee=J.programs;J.environment=b.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(b.isMeshStandardMaterial?ie:se).get(b.envMap||J.environment),J.envMapRotation=J.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,ee===void 0&&(b.addEventListener("dispose",ht),ee=new Map,J.programs=ee);let oe=ee.get(Vt);if(oe!==void 0){if(J.currentProgram===oe&&J.lightsStateVersion===Ut)return ds(b,Wt),oe}else Wt.uniforms=tt.getUniforms(b),b.onBeforeCompile(Wt,M),oe=tt.acquireProgram(Wt,Vt),ee.set(Vt,oe),J.uniforms=Wt.uniforms;const te=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(te.clippingPlanes=Tt.uniform),ds(b,Wt),J.needsLights=qi(b),J.lightsStateVersion=Ut,J.needsLights&&(te.ambientLightColor.value=H.state.ambient,te.lightProbe.value=H.state.probe,te.directionalLights.value=H.state.directional,te.directionalLightShadows.value=H.state.directionalShadow,te.spotLights.value=H.state.spot,te.spotLightShadows.value=H.state.spotShadow,te.rectAreaLights.value=H.state.rectArea,te.ltc_1.value=H.state.rectAreaLTC1,te.ltc_2.value=H.state.rectAreaLTC2,te.pointLights.value=H.state.point,te.pointLightShadows.value=H.state.pointShadow,te.hemisphereLights.value=H.state.hemi,te.directionalShadowMap.value=H.state.directionalShadowMap,te.directionalShadowMatrix.value=H.state.directionalShadowMatrix,te.spotShadowMap.value=H.state.spotShadowMap,te.spotLightMatrix.value=H.state.spotLightMatrix,te.spotLightMap.value=H.state.spotLightMap,te.pointShadowMap.value=H.state.pointShadowMap,te.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=oe,J.uniformsList=null,oe}function Dr(b){if(b.uniformsList===null){const V=b.currentProgram.getUniforms();b.uniformsList=ro.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function ds(b,V){const Z=_t.get(b);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function xo(b,V,Z,J,H){V.isScene!==!0&&(V=qt),Ct.resetTextureUnits();const St=V.fog,Ut=J.isMeshStandardMaterial?V.environment:null,Wt=k===null?M.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Tr,Vt=(J.isMeshStandardMaterial?ie:se).get(J.envMap||Ut),ee=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,oe=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),te=!!Z.morphAttributes.position,xe=!!Z.morphAttributes.normal,Te=!!Z.morphAttributes.color;let We=mi;J.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(We=M.toneMapping);const Fe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ue=Fe!==void 0?Fe.length:0,ne=_t.get(J),Ve=g.state.lights;if(Me===!0&&(st===!0||b!==T)){const en=b===T&&J.id===E;Tt.setState(J,b,en)}let pe=!1;J.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Ve.state.version||ne.outputColorSpace!==Wt||H.isBatchedMesh&&ne.batching===!1||!H.isBatchedMesh&&ne.batching===!0||H.isBatchedMesh&&ne.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ne.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ne.instancing===!1||!H.isInstancedMesh&&ne.instancing===!0||H.isSkinnedMesh&&ne.skinning===!1||!H.isSkinnedMesh&&ne.skinning===!0||H.isInstancedMesh&&ne.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ne.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ne.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ne.instancingMorph===!1&&H.morphTexture!==null||ne.envMap!==Vt||J.fog===!0&&ne.fog!==St||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Tt.numPlanes||ne.numIntersection!==Tt.numIntersection)||ne.vertexAlphas!==ee||ne.vertexTangents!==oe||ne.morphTargets!==te||ne.morphNormals!==xe||ne.morphColors!==Te||ne.toneMapping!==We||ne.morphTargetsCount!==Ue)&&(pe=!0):(pe=!0,ne.__version=J.version);let ln=ne.currentProgram;pe===!0&&(ln=Yi(J,V,H));let ke=!1,un=!1,yi=!1;const He=ln.getUniforms(),yn=ne.uniforms;if(at.useProgram(ln.program)&&(ke=!0,un=!0,yi=!0),J.id!==E&&(E=J.id,un=!0),ke||T!==b){at.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),He.setValue(D,"projectionMatrix",b.projectionMatrix),He.setValue(D,"viewMatrix",b.matrixWorldInverse);const dn=He.map.cameraPosition;dn!==void 0&&dn.setValue(D,Ht.setFromMatrixPosition(b.matrixWorld)),ot.logarithmicDepthBuffer&&He.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&He.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),T!==b&&(T=b,un=!0,yi=!0)}if(H.isSkinnedMesh){He.setOptional(D,H,"bindMatrix"),He.setOptional(D,H,"bindMatrixInverse");const en=H.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),He.setValue(D,"boneTexture",en.boneTexture,Ct))}H.isBatchedMesh&&(He.setOptional(D,H,"batchingTexture"),He.setValue(D,"batchingTexture",H._matricesTexture,Ct),He.setOptional(D,H,"batchingIdTexture"),He.setValue(D,"batchingIdTexture",H._indirectTexture,Ct),He.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&He.setValue(D,"batchingColorTexture",H._colorsTexture,Ct));const Mn=Z.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&dt.update(H,Z,ln),(un||ne.receiveShadow!==H.receiveShadow)&&(ne.receiveShadow=H.receiveShadow,He.setValue(D,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(yn.envMap.value=Vt,yn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(yn.envMapIntensity.value=V.environmentIntensity),un&&(He.setValue(D,"toneMappingExposure",M.toneMappingExposure),ne.needsLights&&yo(yn,yi),St&&J.fog===!0&&lt.refreshFogUniforms(yn,St),lt.refreshMaterialUniforms(yn,J,nt,mt,g.state.transmissionRenderTarget[b.id]),ro.upload(D,Dr(ne),yn,Ct)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ro.upload(D,Dr(ne),yn,Ct),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&He.setValue(D,"center",H.center),He.setValue(D,"modelViewMatrix",H.modelViewMatrix),He.setValue(D,"normalMatrix",H.normalMatrix),He.setValue(D,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const en=J.uniformsGroups;for(let dn=0,Ir=en.length;dn<Ir;dn++){const Zn=en[dn];ce.update(Zn,ln),ce.bind(Zn,ln)}}return ln}function yo(b,V){b.ambientLightColor.needsUpdate=V,b.lightProbe.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function qi(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(b,V,Z){const J=_t.get(b);J.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),_t.get(b.texture).__webglTexture=V,_t.get(b.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,V){const Z=_t.get(b);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};const Mo=D.createFramebuffer();this.setRenderTarget=function(b,V=0,Z=0){k=b,U=V,B=Z;let J=!0,H=null,St=!1,Ut=!1;if(b){const Vt=_t.get(b);if(Vt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(D.FRAMEBUFFER,null),J=!1;else if(Vt.__webglFramebuffer===void 0)Ct.setupRenderTarget(b);else if(Vt.__hasExternalTextures)Ct.rebindTextures(b,_t.get(b.texture).__webglTexture,_t.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const te=b.depthTexture;if(Vt.__boundDepthTexture!==te){if(te!==null&&_t.has(te)&&(b.width!==te.image.width||b.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ct.setupDepthRenderbuffer(b)}}const ee=b.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Ut=!0);const oe=_t.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(oe[V])?H=oe[V][Z]:H=oe[V],St=!0):b.samples>0&&Ct.useMultisampledRTT(b)===!1?H=_t.get(b).__webglMultisampledFramebuffer:Array.isArray(oe)?H=oe[Z]:H=oe,I.copy(b.viewport),W.copy(b.scissor),q=b.scissorTest}else I.copy(Xt).multiplyScalar(nt).floor(),W.copy(he).multiplyScalar(nt).floor(),q=ye;if(Z!==0&&(H=Mo),at.bindFramebuffer(D.FRAMEBUFFER,H)&&J&&at.drawBuffers(b,H),at.viewport(I),at.scissor(W),at.setScissorTest(q),St){const Vt=_t.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,Vt.__webglTexture,Z)}else if(Ut){const Vt=V;for(let ee=0;ee<b.textures.length;ee++){const oe=_t.get(b.textures[ee]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ee,oe.__webglTexture,Z,Vt)}}else if(b!==null&&Z!==0){const Vt=_t.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Vt.__webglTexture,Z)}E=-1},this.readRenderTargetPixels=function(b,V,Z,J,H,St,Ut,Wt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=_t.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ut!==void 0&&(Vt=Vt[Ut]),Vt){at.bindFramebuffer(D.FRAMEBUFFER,Vt);try{const ee=b.textures[Wt],oe=ee.format,te=ee.type;if(!ot.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-J&&Z>=0&&Z<=b.height-H&&(b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Wt),D.readPixels(V,Z,J,H,Kt.convert(oe),Kt.convert(te),St))}finally{const ee=k!==null?_t.get(k).__webglFramebuffer:null;at.bindFramebuffer(D.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(b,V,Z,J,H,St,Ut,Wt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=_t.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ut!==void 0&&(Vt=Vt[Ut]),Vt)if(V>=0&&V<=b.width-J&&Z>=0&&Z<=b.height-H){at.bindFramebuffer(D.FRAMEBUFFER,Vt);const ee=b.textures[Wt],oe=ee.format,te=ee.type;if(!ot.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,xe),D.bufferData(D.PIXEL_PACK_BUFFER,St.byteLength,D.STREAM_READ),b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Wt),D.readPixels(V,Z,J,H,Kt.convert(oe),Kt.convert(te),0);const Te=k!==null?_t.get(k).__webglFramebuffer:null;at.bindFramebuffer(D.FRAMEBUFFER,Te);const We=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await df(D,We,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,xe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,St),D.deleteBuffer(xe),D.deleteSync(We),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,V=null,Z=0){const J=Math.pow(2,-Z),H=Math.floor(b.image.width*J),St=Math.floor(b.image.height*J),Ut=V!==null?V.x:0,Wt=V!==null?V.y:0;Ct.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Ut,Wt,H,St),at.unbindTexture()};const So=D.createFramebuffer(),ji=D.createFramebuffer();this.copyTextureToTexture=function(b,V,Z=null,J=null,H=0,St=null){St===null&&(H!==0?(rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=H,H=0):St=0);let Ut,Wt,Vt,ee,oe,te,xe,Te,We;const Fe=b.isCompressedTexture?b.mipmaps[St]:b.image;if(Z!==null)Ut=Z.max.x-Z.min.x,Wt=Z.max.y-Z.min.y,Vt=Z.isBox3?Z.max.z-Z.min.z:1,ee=Z.min.x,oe=Z.min.y,te=Z.isBox3?Z.min.z:0;else{const Mn=Math.pow(2,-H);Ut=Math.floor(Fe.width*Mn),Wt=Math.floor(Fe.height*Mn),b.isDataArrayTexture?Vt=Fe.depth:b.isData3DTexture?Vt=Math.floor(Fe.depth*Mn):Vt=1,ee=0,oe=0,te=0}J!==null?(xe=J.x,Te=J.y,We=J.z):(xe=0,Te=0,We=0);const Ue=Kt.convert(V.format),ne=Kt.convert(V.type);let Ve;V.isData3DTexture?(Ct.setTexture3D(V,0),Ve=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ct.setTexture2DArray(V,0),Ve=D.TEXTURE_2D_ARRAY):(Ct.setTexture2D(V,0),Ve=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);const pe=D.getParameter(D.UNPACK_ROW_LENGTH),ln=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ke=D.getParameter(D.UNPACK_SKIP_PIXELS),un=D.getParameter(D.UNPACK_SKIP_ROWS),yi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Fe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Fe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ee),D.pixelStorei(D.UNPACK_SKIP_ROWS,oe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,te);const He=b.isDataArrayTexture||b.isData3DTexture,yn=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){const Mn=_t.get(b),en=_t.get(V),dn=_t.get(Mn.__renderTarget),Ir=_t.get(en.__renderTarget);at.bindFramebuffer(D.READ_FRAMEBUFFER,dn.__webglFramebuffer),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ir.__webglFramebuffer);for(let Zn=0;Zn<Vt;Zn++)He&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.get(b).__webglTexture,H,te+Zn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.get(V).__webglTexture,St,We+Zn)),D.blitFramebuffer(ee,oe,Ut,Wt,xe,Te,Ut,Wt,D.DEPTH_BUFFER_BIT,D.NEAREST);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||_t.has(b)){const Mn=_t.get(b),en=_t.get(V);at.bindFramebuffer(D.READ_FRAMEBUFFER,So),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,ji);for(let dn=0;dn<Vt;dn++)He?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mn.__webglTexture,H,te+dn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mn.__webglTexture,H),yn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,en.__webglTexture,St,We+dn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,en.__webglTexture,St),H!==0?D.blitFramebuffer(ee,oe,Ut,Wt,xe,Te,Ut,Wt,D.COLOR_BUFFER_BIT,D.NEAREST):yn?D.copyTexSubImage3D(Ve,St,xe,Te,We+dn,ee,oe,Ut,Wt):D.copyTexSubImage2D(Ve,St,xe,Te,ee,oe,Ut,Wt);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else yn?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Ve,St,xe,Te,We,Ut,Wt,Vt,Ue,ne,Fe.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(Ve,St,xe,Te,We,Ut,Wt,Vt,Ue,Fe.data):D.texSubImage3D(Ve,St,xe,Te,We,Ut,Wt,Vt,Ue,ne,Fe):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,St,xe,Te,Ut,Wt,Ue,ne,Fe.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,St,xe,Te,Fe.width,Fe.height,Ue,Fe.data):D.texSubImage2D(D.TEXTURE_2D,St,xe,Te,Ut,Wt,Ue,ne,Fe);D.pixelStorei(D.UNPACK_ROW_LENGTH,pe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ln),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ke),D.pixelStorei(D.UNPACK_SKIP_ROWS,un),D.pixelStorei(D.UNPACK_SKIP_IMAGES,yi),St===0&&V.generateMipmaps&&D.generateMipmap(Ve),at.unbindTexture()},this.initRenderTarget=function(b){_t.get(b).__webglFramebuffer===void 0&&Ct.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ct.setTextureCube(b,0):b.isData3DTexture?Ct.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ct.setTexture2DArray(b,0):Ct.setTexture2D(b,0),at.unbindTexture()},this.resetState=function(){U=0,B=0,k=null,at.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}function v0(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new be;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let v=0;v<f.count;++v)u.push(f.getX(v)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=oh(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);const v=oh(f);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function oh(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new an(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let v=0;v<e;v++){const x=h.getComponent(d,v);a.setComponent(d+u,v,x)}}else o.set(h.array,l);l+=h.count*e}return r!==void 0&&(a.gpuType=r),a}const ah={type:"change"},Ul={type:"start"},lu={type:"end"},Ys=new cs,lh=new Vn,x0=Math.cos(70*Fh.DEG2RAD),Je=new R,Sn=2*Math.PI,Be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ca=1e-6;class y0 extends Up{constructor(t,e=null){super(t,e),this.state=Be.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ni.ROTATE,MIDDLE:Ni.DOLLY,RIGHT:Ni.PAN},this.touches={ONE:gr.ROTATE,TWO:gr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Oi,this._lastTargetPosition=new R,this._quat=new Oi().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fo,this._sphericalDelta=new fo,this._scale=1,this._panOffset=new R,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new R,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=S0.bind(this),this._onPointerDown=M0.bind(this),this._onPointerUp=b0.bind(this),this._onContextMenu=P0.bind(this),this._onMouseWheel=w0.bind(this),this._onKeyDown=A0.bind(this),this._onTouchStart=C0.bind(this),this._onTouchMove=R0.bind(this),this._onMouseDown=E0.bind(this),this._onMouseMove=T0.bind(this),this._interceptControlDown=L0.bind(this),this._interceptControlUp=D0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ah),this.update(),this.state=Be.NONE}update(t=null){const e=this.object.position;Je.copy(e).sub(this.target),Je.applyQuaternion(this._quat),this._spherical.setFromVector3(Je),this.autoRotate&&this.state===Be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Sn:n>Math.PI&&(n-=Sn),r<-Math.PI?r+=Sn:r>Math.PI&&(r-=Sn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Je.setFromSpherical(this._spherical),Je.applyQuaternion(this._quatInverse),e.copy(this.target).add(Je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Je.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ys.origin.copy(this.object.position),Ys.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ys.direction))<x0?this.object.lookAt(this.target):(lh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ys.intersectPlane(lh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>ca||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ca||this._lastTargetPosition.distanceToSquared(this.target)>ca?(this.dispatchEvent(ah),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Sn/60*this.autoRotateSpeed*t:Sn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Je.setFromMatrixColumn(e,0),Je.multiplyScalar(-t),this._panOffset.add(Je)}_panUp(t,e){this.screenSpacePanning===!0?Je.setFromMatrixColumn(e,1):(Je.setFromMatrixColumn(e,0),Je.crossVectors(this.object.up,Je)),Je.multiplyScalar(t),this._panOffset.add(Je)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Je.copy(r).sub(this.target);let s=Je.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,o=n.width,a=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function M0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function S0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function b0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(lu),this.state=Be.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function E0(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ni.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Be.DOLLY;break;case Ni.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Be.ROTATE}break;case Ni.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Be.PAN}break;default:this.state=Be.NONE}this.state!==Be.NONE&&this.dispatchEvent(Ul)}function T0(i){switch(this.state){case Be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function w0(i){this.enabled===!1||this.enableZoom===!1||this.state!==Be.NONE||(i.preventDefault(),this.dispatchEvent(Ul),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(lu))}function A0(i){this.enabled!==!1&&this._handleKeyDown(i)}function C0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case gr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Be.TOUCH_ROTATE;break;case gr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Be.TOUCH_PAN;break;default:this.state=Be.NONE}break;case 2:switch(this.touches.TWO){case gr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Be.TOUCH_DOLLY_PAN;break;case gr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Be.TOUCH_DOLLY_ROTATE;break;default:this.state=Be.NONE}break;default:this.state=Be.NONE}this.state!==Be.NONE&&this.dispatchEvent(Ul)}function R0(i){switch(this._trackPointer(i),this.state){case Be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Be.NONE}}function P0(i){this.enabled!==!1&&i.preventDefault()}function L0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function D0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class I0 extends Xh{constructor(){super();const t=new Rr;t.deleteAttribute("uv");const e=new sl({side:vn}),n=new sl,r=new Rp(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new qe(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new zf(t,n,6),a=new Ze;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new qe(t,ur(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new qe(t,ur(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new qe(t,ur(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new qe(t,ur(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const d=new qe(t,ur(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new qe(t,ur(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ur(i){return new Ep({color:0,emissive:16777215,emissiveIntensity:i})}const U0={front:new R(0,.02,1),back:new R(0,.02,-1),left:new R(-1,.02,0),right:new R(1,.02,0),top:new R(0,1,1e-4),bottom:new R(0,-1,1e-4)};class N0{renderer;scene;perspCamera;orthoCamera;controls;raycaster=new Dp;camera;projection="persp";container;grid=null;groundPlane=new Vn(new R(0,1,0),0);frustumSize=.5;tween=null;lastFrame=performance.now();pendYaw=0;pendPitch=0;pendZoom=0;pendPanX=0;pendPanY=0;constructor(t){this.container=t,this.renderer=new _0({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t.clientWidth||window.innerWidth,t.clientHeight||window.innerHeight),this.renderer.toneMapping=wh,this.renderer.toneMappingExposure=1.05,t.appendChild(this.renderer.domElement),this.scene=new Xh,this.scene.background=new _e(15659251);const e=new al(this.renderer);this.scene.environment=e.fromScene(new I0,.04).texture,this.scene.environmentIntensity=.55;const n=new Ap(16777215,13620444,1.15);this.scene.add(n);const r=new Ic(16777215,2.05);r.position.set(7,13,9),this.scene.add(r);const s=new Ic(13228274,.42);s.position.set(-9,6,-7),this.scene.add(s);const o=new Ip(1.2,48,13488858,14672874),a=o.material;a.transparent=!0,a.opacity=.85,this.scene.add(o),this.grid=o;const l=new uo(new be().setFromPoints([new R(-.6,2e-6,0),new R(.6,2e-6,0)]),new ri({color:5017087,transparent:!0,opacity:.22}));this.scene.add(l),this.perspCamera=new Cn(42,1,.002,40),this.perspCamera.position.set(.24,.21,.32),this.perspCamera.lookAt(0,.04,0),this.orthoCamera=new Dl(-.2,.2,.2,-.2,.002,40),this.orthoCamera.position.copy(this.perspCamera.position),this.orthoCamera.lookAt(0,.04,0),this.camera=this.perspCamera,this.controls=new y0(this.camera,this.renderer.domElement),this.controls.target.set(0,.04,0),this.controls.enableDamping=!0,this.controls.dampingFactor=.1,this.controls.screenSpacePanning=!0,this.controls.minDistance=.05,this.controls.maxDistance=4,this.controls.zoomSpeed=.9,this.controls.update(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.renderer.setAnimationLoop(()=>this.frame())}setLeftDrag(t){const e=this.controls.mouseButtons;e.LEFT=t==="rotate"?Ni.ROTATE:null}setBackground(t){if(t===null){this.scene.background=null,this.renderer.setClearAlpha(0),this.setGridFor(null);return}this.renderer.setClearAlpha(1),this.scene.background=new _e(t),this.setGridFor(t)}setGridFor(t){if(!this.grid)return;const e=t===null?1:(t>>16&255)*.2126+(t>>8&255)*.7152+(t&255)*.0722;this.grid.visible=e>90}setFov(t){this.perspCamera.fov=Fh.clamp(t,15,90),this.perspCamera.updateProjectionMatrix()}setProjection(t){if(t===this.projection)return;const e=this.camera.position.clone(),n=this.controls.target.clone();if(this.projection=t,t==="ortho"){this.orthoCamera.position.copy(e);const s=2*Math.max(e.distanceTo(n),.05)*Math.tan(this.perspCamera.fov*Math.PI/360);this.orthoCamera.zoom=Math.min(40,Math.max(.2,this.frustumSize/s)),this.camera=this.orthoCamera}else this.perspCamera.position.copy(e),this.camera=this.perspCamera;this.controls.object=this.camera,this.camera.lookAt(n),this.resize(),this.controls.update()}setView(t){const e=Math.max(this.camera.position.distanceTo(this.controls.target),.3),n=this.controls.target.clone().add(U0[t].clone().normalize().multiplyScalar(e));this.tween={from:this.camera.position.clone(),to:n,t:0}}orbitPixels(t,e){const n=this.renderer.domElement.clientHeight||window.innerHeight||1,r=Math.PI*2/n;this.pendYaw-=t*r,this.pendPitch-=e*r}panPixels(t,e){this.pendPanX+=t,this.pendPanY+=e}zoomBy(t){!Number.isFinite(t)||t<=0||(this.pendZoom+=Math.log(t))}cameraState(){const t=this.camera.position.clone().sub(this.controls.target),e=new fo().setFromVector3(t);return{azimuth:e.theta,polar:e.phi,distance:e.radius,target:this.controls.target.toArray(),position:this.camera.position.toArray()}}rotateBy(t,e){const n=this.camera.position.clone().sub(this.controls.target),r=new fo().setFromVector3(n);r.theta+=t,r.phi=Math.min(Math.PI-.06,Math.max(.06,r.phi+e)),n.setFromSpherical(r),this.camera.position.copy(this.controls.target).add(n),this.camera.lookAt(this.controls.target)}dollyBy(t){if(this.projection==="ortho"){this.orthoCamera.zoom=Math.min(40,Math.max(.2,this.orthoCamera.zoom*t)),this.orthoCamera.updateProjectionMatrix();return}const e=this.camera.position.clone().sub(this.controls.target),n=Math.min(4,Math.max(.05,e.length()/t));e.setLength(n),this.camera.position.copy(this.controls.target).add(e)}panByPixels(t,e){const r=this.renderer.domElement.clientHeight||window.innerHeight||1;let s;if(this.projection==="ortho"){const c=this.orthoCamera;s=(c.top-c.bottom)/c.zoom/r}else s=2*this.camera.position.distanceTo(this.controls.target)*Math.tan(this.perspCamera.fov*Math.PI/360)/r;const o=new R().setFromMatrixColumn(this.camera.matrix,0),a=new R().setFromMatrixColumn(this.camera.matrix,1),l=o.multiplyScalar(-t*s).add(a.multiplyScalar(e*s));this.camera.position.add(l),this.controls.target.add(l),this.camera.lookAt(this.controls.target)}applyGestureCamera(t){if(!this.pendYaw&&!this.pendPitch&&!this.pendZoom&&!this.pendPanX&&!this.pendPanY)return;const e=1-Math.exp(-Math.max(t,0)/.055);if(this.pendYaw||this.pendPitch){const n=this.pendYaw*e,r=this.pendPitch*e;this.pendYaw-=n,this.pendPitch-=r,Math.abs(this.pendYaw)<1e-4&&(this.pendYaw=0),Math.abs(this.pendPitch)<1e-4&&(this.pendPitch=0),this.rotateBy(n,r)}if(this.pendZoom){const n=this.pendZoom*e;this.pendZoom-=n,Math.abs(this.pendZoom)<1e-4&&(this.pendZoom=0),this.dollyBy(Math.exp(n))}if(this.pendPanX||this.pendPanY){const n=this.pendPanX*e,r=this.pendPanY*e;this.pendPanX-=n,this.pendPanY-=r,Math.abs(this.pendPanX)<.05&&(this.pendPanX=0),Math.abs(this.pendPanY)<.05&&(this.pendPanY=0),this.panByPixels(n,r)}}get isTweening(){return this.tween!==null}groundPoint(t,e){const n=this.ray(t,e),r=new R;return n.ray.intersectPlane(this.groundPlane,r)?r:null}pointOnPlane(t,e,n,r){const s=new Vn().setFromNormalAndCoplanarPoint(r,n),o=this.ray(t,e),a=new R;return o.ray.intersectPlane(s,a)?a:null}pick(t,e,n){return this.ray(e,n).intersectObject(t,!1)}screenOf(t){const e=this.renderer.domElement.getBoundingClientRect(),n=t.clone().project(this.camera);return{x:e.left+(n.x+1)/2*e.width,y:e.top+(1-n.y)/2*e.height}}ray(t,e){const n=this.renderer.domElement.getBoundingClientRect(),r=new yt((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1);return this.raycaster.setFromCamera(r,this.camera),this.raycaster}resize(){const t=this.container.clientWidth||window.innerWidth,e=this.container.clientHeight||window.innerHeight;this.renderer.setSize(t,e,!1);const n=t/Math.max(e,1);this.perspCamera.aspect=n,this.perspCamera.updateProjectionMatrix(),this.orthoCamera.left=-this.frustumSize*n/2,this.orthoCamera.right=this.frustumSize*n/2,this.orthoCamera.top=this.frustumSize/2,this.orthoCamera.bottom=-this.frustumSize/2,this.orthoCamera.updateProjectionMatrix()}frame(){const t=performance.now(),e=Math.min((t-this.lastFrame)/1e3,.05);if(this.lastFrame=t,this.tween){this.tween.t+=e/.32;const n=Math.min(this.tween.t,1),r=1-Math.pow(1-n,3);this.camera.position.lerpVectors(this.tween.from,this.tween.to,r),this.camera.lookAt(this.controls.target),n>=1&&(this.tween=null)}this.controls.update(),this.applyGestureCamera(e),this.controls.update(),this.renderer.render(this.scene,this.camera)}}const cu=.001,zt=i=>i*cu,Se=i=>i/cu,on=i=>{const t=Math.abs(i);return t<.01?i.toFixed(3):t<1?i.toFixed(2):String(Math.round(i*100)/100)},De={weld:zt(.001),coplanarDot:1-1e-4,planeOffset:zt(.002),booleanOverlap:zt(.004),pickRadiusPx:9,snap:zt(.25),minVolume:zt(.1)**3},ha=i=>Math.round(i/De.weld),An=(i,t,e)=>`${ha(i)}|${ha(t)}|${ha(e)}`,mr=zt(.4),F0=zt(.2);function po(i){if(i.kind==="rect")return{kind:"rect",x0:Math.min(i.x0,i.x1),x1:Math.max(i.x0,i.x1),z0:Math.min(i.z0,i.z1),z1:Math.max(i.z0,i.z1)};if(i.kind==="polygon"){const t=i.pts.filter((e,n)=>{const r=i.pts[(n-1+i.pts.length)%i.pts.length];return Math.hypot(e.x-r.x,e.z-r.z)>De.weld});return{kind:"polygon",pts:t.length>=3?t:[]}}return{kind:"circle",cx:i.cx,cz:i.cz,r:Math.max(mr/2,i.r)}}function O0(i){if(i.kind==="rect")return Math.abs(i.x1-i.x0)>mr&&Math.abs(i.z1-i.z0)>mr;if(i.kind==="polygon"){if(i.pts.length<3)return!1;let t=0;for(let e=0;e<i.pts.length;e+=1){const n=i.pts[e],r=i.pts[(e+1)%i.pts.length];t+=n.x*r.z-r.x*n.z}return Math.abs(t/2)>mr*mr}return i.r>mr/2}function cl(i){let t=0;for(let e=0;e<i.length;e+=1){const n=i[e],r=i[(e+1)%i.length];t+=n.x*r.y-r.x*n.y}return t/2}function B0(i){const t=new Pl;if(i.kind==="rect"){const e=po(i);let n=[new yt(e.x0,-e.z0),new yt(e.x1,-e.z0),new yt(e.x1,-e.z1),new yt(e.x0,-e.z1)];cl(n)<0&&(n=n.reverse()),t.moveTo(n[0].x,n[0].y);for(let r=1;r<n.length;r+=1)t.lineTo(n[r].x,n[r].y);t.closePath()}else if(i.kind==="polygon"){let n=po(i).pts.map(r=>new yt(r.x,-r.z));cl(n)<0&&(n=n.reverse()),t.moveTo(n[0].x,n[0].y);for(let r=1;r<n.length;r+=1)t.lineTo(n[r].x,n[r].y);t.closePath()}else t.absarc(i.cx,-i.cz,i.r,0,Math.PI*2,!1);return t}function ch(i,t){const e=Math.max(F0,Math.abs(t)),n=new go(B0(po(i)),{depth:e,steps:1,bevelEnabled:!1,curveSegments:96});return n.rotateX(-Math.PI/2),n.deleteAttribute("uv"),n.computeVertexNormals(),n}function qs(i){const t=i.index?i.toNonIndexed():i.clone();for(const e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&t.deleteAttribute(e);return t.attributes.normal||t.computeVertexNormals(),t.morphAttributes={},t.clearGroups(),t}function hl(i,t,e){const n=t*9,r=i[n],s=i[n+1],o=i[n+2],a=i[n+3]-r,l=i[n+4]-s,c=i[n+5]-o,h=i[n+6]-r,u=i[n+7]-s,d=i[n+8]-o;let f=l*d-c*u,v=c*h-a*d,x=a*u-l*h;const _=Math.hypot(f,v,x);return _<1e-16?!1:(f/=_,v/=_,x/=_,e.nx=f,e.ny=v,e.nz=x,e.d=f*r+v*s+x*o,e.area=_/2,!0)}function Xr(i,t){const e=i.attributes.position,n=e.array,r=Math.floor(e.count/3);if(t<0||t>=r)return null;const s={nx:0,ny:0,nz:0,d:0,area:0};if(!hl(n,t,s))return null;const o={...s},a=new Array(r).fill(!1),l=new Map,c=new Map,h=new Map,u=new Map;let d=0;for(let I=0;I<r;I+=1){if(!hl(n,I,s)||s.nx*o.nx+s.ny*o.ny+s.nz*o.nz<De.coplanarDot||Math.abs(s.d-o.d)>De.planeOffset)continue;a[I]=!0,d+=s.area;const W=I*9,q=[];for(let j=0;j<3;j+=1){const K=W+j*3;q.push(An(n[K],n[K+1],n[K+2]))}for(let j=0;j<3;j+=1){const K=q[j],Q=q[(j+1)%3],mt=K<Q?`${K}~${Q}`:`${Q}~${K}`;h.set(mt,(h.get(mt)??0)+1),c.set(mt,[K,Q]),u.has(K)||u.set(K,new R(n[W+j*3],n[W+j*3+1],n[W+j*3+2]))}l.set(I,[0,1,2].map(j=>{const K=q[j],Q=q[(j+1)%3];return K<Q?`${K}~${Q}`:`${Q}~${K}`}))}if(!a[t])return null;const f=new Map;for(const[I,W]of l)for(const q of W){const j=f.get(q);j?j.push(I):f.set(q,[I])}const v=[],x=new Set([t]),_=[t];for(;_.length;){const I=_.pop();v.push(I);for(const W of l.get(I)??[])for(const q of f.get(W)??[])!x.has(q)&&a[q]&&(x.add(q),_.push(q))}const g=new Map,L=new Set;for(const I of v)for(const W of l.get(I)??[])if(h.get(W)===1){const q=c.get(W);g.set(q[0],q[1]),L.add(q[0])}let C=[];const M=new Set;for(const I of L){if(M.has(I))continue;const W=[I];M.add(I);let q=g.get(I),j=0;for(;q&&q!==I&&j<1e5;)W.push(q),M.add(q),q=g.get(q),j+=1;W.length>C.length&&(C=W)}if(C.length<3)return null;const N=C.map(I=>u.get(I).clone()),U=N[0].clone(),B=new R(o.nx,o.ny,o.nz),k=N[1].clone().sub(U);if(k.lengthSq()<1e-18)return null;k.normalize();const E=new R().crossVectors(B,k).normalize(),T=N.map(I=>{const W=I.clone().sub(U);return new yt(W.dot(k),W.dot(E))});return cl(T)<0&&N.reverse(),{normal:B,origin:U,u:k,v:E,loop:N,triIndices:v,area:d}}function hh(i,t){const e=De.booleanOverlap,n=Math.abs(t),r=i.loop.map(l=>{const c=l.clone().sub(i.origin);return new yt(c.dot(i.u),c.dot(i.v))}),s=new Pl(r),o=new go(s,{depth:n+e,steps:1,bevelEnabled:!1,curveSegments:1});o.translate(0,0,t>0?-e:-n);const a=new Ae().makeBasis(i.u,i.v,i.normal);return a.setPosition(i.origin),o.applyMatrix4(a),o.deleteAttribute("uv"),o.computeVertexNormals(),o}function uh(i,t){const e=i.attributes.position.array,n=Math.floor(e.length/9),r={nx:0,ny:0,nz:0,d:0,area:0},s=[];for(let o=0;o<n;o+=1){if(!hl(e,o,r)||Math.abs(r.nx*t.x+r.ny*t.y+r.nz*t.z)<De.coplanarDot)continue;const a=r.nx*t.x+r.ny*t.y+r.nz*t.z>0?r.d:-r.d;let l=!1;for(const c of s)if(Math.abs(c-a)<=De.planeOffset){l=!0;break}l||s.push(a)}return s.sort((o,a)=>o-a)}function Ri(i){const t=i.attributes.position.array,e=Math.floor(t.length/9),n=new Map,r=new Set;let s=0;for(let f=0;f<e;f+=1){const v=f*9;s+=(t[v]*(t[v+4]*t[v+8]-t[v+5]*t[v+7])-t[v+1]*(t[v+3]*t[v+8]-t[v+5]*t[v+6])+t[v+2]*(t[v+3]*t[v+7]-t[v+4]*t[v+6]))/6;for(let x=0;x<3;x+=1){const _=v+x*3,g=v+(x+1)%3*3,L=An(t[_],t[_+1],t[_+2]),C=An(t[g],t[g+1],t[g+2]);r.add(L);const M=L<C?`${L}~${C}`:`${C}~${L}`;n.set(M,(n.get(M)??0)+1)}}let o=0,a=0;for(const f of n.values())f===1?o+=1:f>2&&(a+=1);const l=r.size,c=n.size,h=e,u=h>0?Math.round((2-(l-c+h))/2):0,d=[];return a>0&&d.push(`${a} 条非流形边`),o>0&&d.push(`${o} 条开放边`),s<=0&&d.push("法线朝向/体积异常"),{triangles:e,vertices:l,edges:c,boundaryEdges:o,nonManifoldEdges:a,volumeMm3:s*1e9,genus:u,printable:d.length===0,reasons:d}}function z0(i,t=1e3){const e=i.attributes.position,n=e.array,r=Math.floor(e.count/3),s=new ArrayBuffer(84+r*50),o=new DataView(s),a="shapr-clone binary STL - manifold mesh kernel (not B-rep) units:mm",l=new Uint8Array(s,0,80);for(let h=0;h<Math.min(80,a.length);h+=1)l[h]=a.charCodeAt(h)&127;o.setUint32(80,r,!0);let c=84;for(let h=0;h<r;h+=1){const u=h*9,d=n[u],f=n[u+1],v=n[u+2],x=n[u+3]-d,_=n[u+4]-f,g=n[u+5]-v,L=n[u+6]-d,C=n[u+7]-f,M=n[u+8]-v;let N=_*M-g*C,U=g*L-x*M,B=x*C-_*L;const k=Math.hypot(N,U,B)||1;N/=k,U/=k,B/=k,o.setFloat32(c,N,!0),o.setFloat32(c+4,U,!0),o.setFloat32(c+8,B,!0);for(let E=0;E<9;E+=1)o.setFloat32(c+12+E*4,n[u+E]*t,!0);o.setUint16(c+48,0,!0),c+=50}return{buffer:s,triangles:r}}const k0="modulepreload",H0=function(i,t){return new URL(i,t).href},dh={},V0=function(t,e,n){let r=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");r=c(e.map(h=>{if(h=H0(h,n),h in dh)return;dh[h]=!0;const u=h.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(!!n)for(let x=o.length-1;x>=0;x--){const _=o[x];if(_.href===h&&(!u||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${d}`))return;const v=document.createElement("link");if(v.rel=u?"stylesheet":k0,u||(v.as="script"),v.crossOrigin="",v.href=h,l&&v.setAttribute("nonce",l),document.head.appendChild(v),u)return new Promise((x,_)=>{v.addEventListener("load",x),v.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return r.then(o=>{for(const a of o||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})};async function G0(i={}){var t,e=i,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){const{createRequire:p}=await V0(()=>import("./__vite-browser-external-BIHI7g3E.js"),[],import.meta.url);var o=p(import.meta.url)}var a=!1;e.setup=function(){if(a)return;a=!0,e.initTBB();function p(P,O,et=(gt=>gt)){if(O)for(let gt of O)P.push_back(et(gt));return P}function m(P=0){return typeof P!="object"&&(P={segments:P}),{...e._DefaultCircularQuality(),...P}}e.segmentsFor=function(P,O){return e._SegmentsFor(m(O),P)},e.forDivisions=function(P,O){return e._ForDivisions(P,O)};function S(P,O=(et=>et)){const et=[],gt=P.size();for(let Rt=0;Rt<gt;Rt++)et.push(O(P.get(Rt)));return et}function w(P,O,et){const gt={failed:!1,failure:void 0},Rt=Hl(P(gt),O);let Zt;try{Zt=et(Rt)}finally{Vl(Rt)}if(gt.failed)throw Zt.delete(),gt.failure;return Zt}function F(P){return P._IsEmpty()?P.status():"NoError"}function G(P){const O=F(P);if(O!=="NoError")throw new e.ManifoldError(O)}function $(P){for(const O of P){const et=F(O);if(et!=="NoError"){for(const gt of P)gt.delete();throw new e.ManifoldError(et)}}return P}function X(P){return $([P])[0]}function rt(P){return typeof P?.[0]=="number"||typeof P?.x=="number"}function ft(P){let O=Array.isArray(P)?P:[...P];if(O.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};rt(O[0])&&(O=[O]);const et=O.length;let gt=0,Rt=O!==P;for(let Ye=0;Ye<et;Ye++){let En=O[Ye];Array.isArray(En)||(Rt||(O=O.slice(),Rt=!0),En=[...En],O[Ye]=En),gt+=En.length}const Zt=new Float64Array(gt*2),Re=new Uint32Array(et+1);let de=0,Ge=0;for(let Ye=0;Ye<et;Ye++){const En=O[Ye],Xe=En.length;for(let Nr=0;Nr<Xe;Nr++){const Fr=En[Nr];Array.isArray(Fr)?(Zt[de++]=Fr[0],Zt[de++]=Fr[1]):(Zt[de++]=Fr.x,Zt[de++]=Fr.y)}Ge+=Xe,Re[Ye+1]=Ge}return{points:Zt,offsets:Re}}function xt(P){return P[0]instanceof Array?{x:P[0][0],y:P[0][1]}:typeof P[0]=="number"?{x:P[0],y:P[1]??0}:P[0]}function Et(P){return P[0]instanceof Array?{x:P[0][0],y:P[0][1],z:P[0][2]}:typeof P[0]=="number"?{x:P[0],y:P[1]??0,z:P[2]??0}:P[0]}function Bt(P){if(P==="Square")return 0;if(P==="Round")return 1;if(P==="Miter")return 2;if(P==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function kt(P,O){if(P.length!==O)throw new TypeError(`Expected matrix with ${O} elements`)}const Yt=e.CrossSection;function Qt(P,O){if(P instanceof Yt)return O(P);const et=new e.CrossSection(P);try{return O(et)}finally{et.delete()}}e.CrossSection.prototype.translate=function(...P){return this._Translate(xt(P))},e.CrossSection.prototype.scale=function(P){return typeof P=="number"?this._Scale({x:P,y:P}):this._Scale(xt([P]))},e.CrossSection.prototype.transform=function(P){return kt(P,9),this._Transform(P)},e.CrossSection.prototype.mirror=function(P){return this._Mirror(xt([P]))},e.CrossSection.prototype.warp=function(P){return w(O=>function(et){if(!O.failed)try{const gt=D(et,"double"),Rt=D(et+8,"double"),Zt=[gt,Rt];P(Zt),ut(et,Zt[0],"double"),ut(et+8,Zt[1],"double")}catch(gt){O.failed=!0,O.failure=gt}},"vi",O=>this._Warp(O))},e.CrossSection.prototype.warpBatch=function(P){return w(O=>function(et,gt){if(!O.failed)try{const Rt=e.HEAPF64??I;if(!Rt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");const Zt=new Float64Array(Rt.buffer,et,gt*2).slice();P(Zt,gt);const Re=e.HEAPF64??I;new Float64Array(Re.buffer,et,gt*2).set(Zt)}catch(Rt){O.failed=!0,O.failure=Rt}},"vii",O=>this._WarpBatch(O))},e.CrossSection.prototype.decompose=function(){const P=this._Decompose(),O=S(P);return P.delete(),O},e.CrossSection.prototype.bounds=function(){const P=this._Bounds();return{min:["x","y"].map(O=>P.min[O]),max:["x","y"].map(O=>P.max[O])}},e.CrossSection.prototype.windingNumber=function(P){const O=new e.Vector_vec2;for(const Rt of P)O.push_back(xt([Rt]));const et=this._WindingNumber(O);O.delete();const gt=S(et);return et.delete(),gt},e.CrossSection.prototype.offset=function(P,O="Round",et=2,gt=0){return this._Offset(P,Bt(O),et,m(gt))},e.CrossSection.prototype.simplify=function(P=0){return this._Simplify(P)},e.CrossSection.prototype.extrude=function(P,O=0,et=0,gt=[1,1],Rt=!1){typeof gt=="number"&&(gt=[gt,gt]),gt=xt([gt]);const Zt=this._ToPolygons(),Re=e._Extrude(Zt,P,O,et,gt);Zt.delete();const de=X(Re);if(!Rt)return de;const Ge=de._Translate({x:0,y:0,z:-P/2});return de.delete(),Ge},e.CrossSection.prototype.revolve=function(P=0,O=360){const et=this._ToPolygons(),gt=e._Revolve(et,m(P),O);return et.delete(),X(gt)},e.CrossSection.prototype.add=function(P){return Qt(P,O=>this._add(O))},e.CrossSection.prototype.subtract=function(P){return Qt(P,O=>this._subtract(O))},e.CrossSection.prototype.intersect=function(P){return Qt(P,O=>this._intersect(O))},e.CrossSection.prototype.toPolygons=function(){const{points:P,offsets:O}=this._ToPolygonsPacked(),et=O.length-1,gt=new Array(et);for(let Rt=0;Rt<et;Rt++){const Zt=O[Rt],Re=O[Rt+1],de=new Array(Re-Zt);for(let Ge=Zt,Ye=0;Ge<Re;Ge++,Ye++)de[Ye]=[P[Ge*2],P[Ge*2+1]];gt[Rt]=de}return gt},e.Manifold.prototype.warp=function(P){const O=w(et=>function(gt){if(!et.failed)try{const Rt=D(gt,"double"),Zt=D(gt+8,"double"),Re=D(gt+16,"double"),de=[Rt,Zt,Re];P(de),ut(gt,de[0],"double"),ut(gt+8,de[1],"double"),ut(gt+16,de[2],"double")}catch(Rt){et.failed=!0,et.failure=Rt}},"vi",et=>this._Warp(et));return X(O)},e.Manifold.prototype.warpBatch=function(P){const O=w(et=>function(gt,Rt){if(!et.failed)try{const Zt=e.HEAPF64??I;if(!Zt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");const Re=new Float64Array(Zt.buffer,gt,Rt*3).slice();P(Re,Rt);const de=e.HEAPF64??I;new Float64Array(de.buffer,gt,Rt*3).set(Re)}catch(Zt){et.failed=!0,et.failure=Zt}},"vii",et=>this._WarpBatch(et));return X(O)};for(const P of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){const O=e.Manifold.prototype["_"+P[0].toUpperCase()+P.slice(1)];e.Manifold.prototype[P]=function(...et){return X(O.apply(this,et))}}e.Manifold.prototype.asOriginal=function(P=-1){return X(this._AsOriginal(P))};for(const P of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){const O=e.Manifold.prototype["_"+P[0].toUpperCase()+P.slice(1)];e.Manifold.prototype[P]=function(...et){return G(this),O.apply(this,et)}}e.Manifold.prototype.getPrecision=function(){const P=this._GetPrecision();return G(this),P},e.Manifold.prototype.minGap=function(P,O){return G(this),G(P),this._MinGap(P,O)},e.Manifold.prototype.calculateNormals=function(P=52.5){return X(this._CalculateNormals(P))},e.Manifold.prototype.smoothByNormals=function(){return X(this._SmoothByNormals())},e.Manifold.prototype.setProperties=function(P,O){const et=this._NumProp(),gt=w(Rt=>function(Zt,Re,de){if(!Rt.failed)try{const Ge=[];for(let Xe=0;Xe<P;++Xe)Ge[Xe]=D(Zt+8*Xe,"double");const Ye=[];for(let Xe=0;Xe<3;++Xe)Ye[Xe]=D(Re+8*Xe,"double");const En=[];for(let Xe=0;Xe<et;++Xe)En[Xe]=D(de+8*Xe,"double");O(Ge,Ye,En);for(let Xe=0;Xe<P;++Xe)ut(Zt+8*Xe,Ge[Xe],"double")}catch(Ge){Rt.failed=!0,Rt.failure=Ge}},"viii",Rt=>this._SetProperties(P,Rt));return X(gt)},e.Manifold.prototype.translate=function(...P){return this._Translate(Et(P))},e.Manifold.prototype.rotate=function(P,O,et){return Array.isArray(P)?this._Rotate(...P):this._Rotate(P,O??0,et??0)},e.Manifold.prototype.scale=function(P){return typeof P=="number"?this._Scale({x:P,y:P,z:P}):this._Scale(Et([P]))},e.Manifold.prototype.transform=function(P){return kt(P,16),this._Transform(P)},e.Manifold.prototype.mirror=function(P){return this._Mirror(Et([P]))},e.Manifold.prototype.trimByPlane=function(P,O=0){return this._TrimByPlane(Et([P]),O)},e.Manifold.prototype.slice=function(P=0){G(this);const O=this._Slice(P),et=new Yt(O);return O.delete(),et},e.Manifold.prototype.project=function(){G(this);const P=this._Project(),O=new Yt(P);return P.delete(),O},e.Manifold.prototype.windingNumber=function(P){G(this);const O=new e.Vector_vec3;for(const Rt of P)O.push_back(Et([Rt]));const et=this._WindingNumber(O);O.delete();const gt=S(et);return et.delete(),gt},e.Manifold.prototype.rayCast=function(P,O){G(this);const et=this._RayCast(Et([P]),Et([O])),gt=S(et,Rt=>({originalID:Rt.originalID,faceID:Rt.faceID,distance:Rt.distance,position:["x","y","z"].map(Zt=>Rt.position[Zt]),normal:["x","y","z"].map(Zt=>Rt.normal[Zt]),crossing:Rt.crossing}));return et.delete(),gt},e.Manifold.prototype.split=function(P){const O=this._Split(P),et=S(O);return O.delete(),$(et)},e.Manifold.prototype.splitByPlane=function(P,O=0){const et=this._SplitByPlane(Et([P]),O),gt=S(et);return et.delete(),$(gt)},e.Manifold.prototype.decompose=function(){const P=this._Decompose(),O=S(P);return P.delete(),$(O)},e.Manifold.prototype.boundingBox=function(){G(this);const P=this._boundingBox();return{min:["x","y","z"].map(O=>P.min[O]),max:["x","y","z"].map(O=>P.max[O])}},e.Manifold.prototype.simplify=function(P=0){return X(this._Simplify(P))};class ae{constructor(O,{numProp:et=3,triVerts:gt=new Uint32Array,vertProperties:Rt=new O,mergeFromVert:Zt=new Uint32Array,mergeToVert:Re=new Uint32Array,runIndex:de=new Uint32Array,runOriginalID:Ge=new Uint32Array,faceID:Ye=new Uint32Array,halfedgeTangent:En=new O,runTransform:Xe=new O,runFlags:Nr=new Uint8Array}={}){this.numProp=et,this.triVerts=gt,this.vertProperties=Rt,this.mergeFromVert=Zt,this.mergeToVert=Re,this.runIndex=de,this.runOriginalID=Ge,this.faceID=Ye,this.halfedgeTangent=En,this.runTransform=Xe,this.runFlags=Nr}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(O){return this.triVerts.subarray(3*O,3*(O+1))}position(O){return this.vertProperties.subarray(this.numProp*O,this.numProp*O+3)}extras(O){return this.vertProperties.subarray(this.numProp*O+3,this.numProp*(O+1))}tangent(O){return this.halfedgeTangent.subarray(4*O,4*(O+1))}transform(O){const et=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(O>=0&&12*(O+1)<=(this.runTransform?.length??0)))return et;for(const gt of[0,1,2,3])for(const Rt of[0,1,2])et[4*gt+Rt]=this.runTransform[12*O+3*gt+Rt];return et}backside(O){return this.runFlags!=null&&O<this.runFlags.length&&(this.runFlags[O]&1)!==0}hasNormals(O){return this.runFlags!=null&&O<this.runFlags.length&&(this.runFlags[O]&2)!==0}}class ue extends ae{constructor(O){super(Float32Array,O)}merge(O=0){return new ue(e._Merge(this,O))}}class Pe extends ae{constructor(O){super(Float64Array,O)}merge(O=0){return new Pe(e._Merge64(this,O))}}const Le=Symbol.for("manifold-3d.Mesh64");Pe.prototype[Le]=!0,e.Mesh=ue,e.Mesh64=Pe,e.Manifold.prototype.getMesh=function(){return G(this),new ue(this._GetMeshJS())},e.Manifold.prototype.getMesh64=function(){return G(this),new Pe(this._GetMesh64JS())},e.ManifoldError=function(O,...et){const gt=e._ErrorMessage(e.status[O]?.value??-1),Rt=Error.apply(this,[gt,...et]);Rt.name=this.name="ManifoldError",this.message=Rt.message,this.stack=Rt.stack,this.code=O},e.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:e.ManifoldError,writable:!0,configurable:!0}}),e.CrossSection=function(P){const{points:O,offsets:et}=ft(P);return e._OfPolygonsPacked(O,et)},e.CrossSection.evenOdd=function(P){const{points:O,offsets:et}=ft(P);return e._EvenOdd(O,et)},e.CrossSection.nonZero=function(P){const{points:O,offsets:et}=ft(P);return e._NonZero(O,et)},e.CrossSection.square=function(...P){let O;P.length==0?O={x:1,y:1}:typeof P[0]=="number"?O={x:P[0],y:P[0]}:O=xt(P);const et=P[1]||!1;return e._Square(O,et)},e.CrossSection.circle=function(P,O=0){return e._Circle(P,m(O))};function nn(P){return function(...O){O.length==1&&(O=O[0]);const et=new e.Vector_crossSection;for(const Rt of O)Qt(Rt,Zt=>et.push_back(Zt));const gt=e["_crossSection"+P](et);return et.delete(),gt}}e.CrossSection.union=nn("UnionN"),e.CrossSection.difference=nn("DifferenceN"),e.CrossSection.intersection=nn("IntersectionN");function Ke(P,O){p(P,O,et=>et instanceof Array?{x:et[0],y:et[1]}:et)}e.CrossSection.hull=function(...P){P.length==1&&(P=P[0]);let O=new e.Vector_vec2;for(const gt of P)if(gt instanceof Yt)e._crossSectionCollectVertices(O,gt);else if(rt(gt))Ke(O,[gt]);else{const Rt=rt(gt[0])?[gt]:gt;for(const Zt of Rt)Ke(O,Zt)}const et=e._crossSectionHullPoints(O);return O.delete(),et},e.CrossSection.prototype=Object.create(Yt.prototype),Object.defineProperty(e.CrossSection,Symbol.hasInstance,{get:()=>P=>P instanceof Yt});const cn=e.Manifold;e.Manifold=function(P){return X(P?.[Le]?e._FromMesh64(P):e._FromMesh(P))},e.Manifold.tetrahedron=function(){return X(e._Tetrahedron())},e.Manifold.cube=function(...P){let O;P.length==0?O={x:1,y:1,z:1}:typeof P[0]=="number"?O={x:P[0],y:P[0],z:P[0]}:O=Et(P);const et=P[1]||!1;return X(e._Cube(O,et))},e.Manifold.cylinder=function(P,O,et=-1,gt=0,Rt=!1){return X(e._Cylinder(P,O,et,m(gt),Rt))},e.Manifold.sphere=function(P,O=0){return X(e._Sphere(P,m(O)))},e.Manifold.extrude=function(P,O,et=0,gt=0,Rt=[1,1],Zt=!1){return Qt(P,Re=>Re.extrude(O,et,gt,Rt,Zt))},e.Manifold.revolve=function(P,O=0,et=360){return Qt(P,gt=>gt.revolve(O,et))},e.Manifold.reserveIDs=function(P){return e._ReserveIDs(P)};function rn(P){return function(...O){O.length==1&&(O=O[0]);const et=new e.Vector_manifold;for(const Rt of O)et.push_back(Rt);const gt=e["_manifold"+P+"N"](et);return et.delete(),gt}}e.Manifold.union=rn("Union"),e.Manifold.difference=rn("Difference"),e.Manifold.intersection=rn("Intersection");function bn(P,O,et){return w(gt=>function(Rt){if(gt.failed)return O-1;try{const Zt=D(Rt,"double"),Re=D(Rt+8,"double"),de=D(Rt+16,"double");return P([Zt,Re,de])}catch(Zt){return gt.failed=!0,gt.failure=Zt,O-1}},"di",et)}e.Manifold.levelSet=function(P,O,et,gt=0,Rt=-1){const Zt={min:{x:O.min[0],y:O.min[1],z:O.min[2]},max:{x:O.max[0],y:O.max[1],z:O.max[2]}};return X(bn(P,gt,Re=>e._LevelSet(Re,Zt,et,gt,Rt)))},e.ExecutionContext.prototype.fromMesh=function(P){return X(P?.[Le]?this._FromMesh64(P):this._FromMesh(P))},e.ExecutionContext.prototype.levelSet=function(P,O,et,gt=0,Rt=-1){const Zt={min:{x:O.min[0],y:O.min[1],z:O.min[2]},max:{x:O.max[0],y:O.max[1],z:O.max[2]}};return X(bn(P,gt,Re=>this._LevelSet(Re,Zt,et,gt,Rt)))};function Hn(P,O){p(P,O,et=>et instanceof Array?{x:et[0],y:et[1],z:et[2]}:et)}e.Manifold.hull=function(...P){P.length==1&&(P=P[0]);const O=[],et=new e.Vector_vec3;for(const de of P)de instanceof cn?O.push(de):rt(de)?Hn(et,[de]):Hn(et,de);if(et.size()==0){const de=new e.Vector_manifold;p(de,O),et.delete();const Ge=e._manifoldHull(de);return de.delete(),X(Ge)}let gt=1/0;for(const de of O){const Ge=F(de);if(Ge!=="NoError")throw et.delete(),new e.ManifoldError(Ge);e._manifoldCollectVertices(et,de),de._IsEmpty()||(gt=Math.min(gt,de._GetPrecision()))}const Rt=e._manifoldHullPoints(et);if(et.delete(),!isFinite(gt)||gt==Rt._GetPrecision())return X(Rt);const Zt=Rt._WithPrecision(gt);Rt.delete();const Re=Zt._Hull();return Zt.delete(),X(Re)},e.Manifold.prototype=Object.create(cn.prototype),Object.defineProperty(e.Manifold,Symbol.hasInstance,{get:()=>P=>P instanceof cn}),e.triangulate=function(P,O=-1,et=!0){const{points:gt,offsets:Rt}=ft(P),Zt=e._Triangulate(gt,Rt,O,et),Re=Zt.length/3,de=new Array(Re);for(let Ge=0,Ye=0;Ge<Re;Ge++,Ye+=3)de[Ge]=[Zt[Ye],Zt[Ye+1],Zt[Ye+2]];return de},e.version=function(){const P=e._Version();return[P[0],P[1],P[2]]}};var l=import.meta.url,c="";function h(p){return e.locateFile?e.locateFile(p,c):c+p}var u,d;if(s){var f=o("node:fs");l.startsWith("file:")&&(c=o("node:path").dirname(o("node:url").fileURLToPath(l))+"/"),d=p=>{p=g(p)?new URL(p):p;var m=f.readFileSync(p);return m},u=async(p,m=!0)=>{p=g(p)?new URL(p):p;var S=f.readFileSync(p,m?void 0:"utf8");return S},process.argv.length>1&&process.argv[1].replace(/\\/g,"/"),process.argv.slice(2)}else if(n||r){try{c=new URL(".",l).href}catch{}r&&(d=p=>{var m=new XMLHttpRequest;return m.open("GET",p,!1),m.responseType="arraybuffer",m.send(null),new Uint8Array(m.response)}),u=async p=>{if(g(p))return new Promise((S,w)=>{var F=new XMLHttpRequest;F.open("GET",p,!0),F.responseType="arraybuffer",F.onload=()=>{if(F.status==200||F.status==0&&F.response){S(F.response);return}w(F.status)},F.onerror=w,F.send(null)});var m=await fetch(p,{credentials:"same-origin"});if(m.ok)return m.arrayBuffer();throw new Error(m.status+" : "+m.url)}}console.log.bind(console);var v=console.error.bind(console),x,_=!1,g=p=>p.startsWith("file://"),L,C,M,N,U,B,k,E,T,I,W,q,j=!1;function K(){var p=fs.buffer;M=new Int8Array(p),U=new Int16Array(p),N=new Uint8Array(p),B=new Uint16Array(p),k=new Int32Array(p),E=new Uint32Array(p),T=new Float32Array(p),I=new Float64Array(p),W=new BigInt64Array(p),q=new BigUint64Array(p)}function Q(){if(e.preRun)for(typeof e.preRun=="function"&&(e.preRun=[e.preRun]);e.preRun.length;)Ne(e.preRun.shift());Ht(ve)}function mt(){j=!0,Si.K()}function nt(){if(e.postRun)for(typeof e.postRun=="function"&&(e.postRun=[e.postRun]);e.postRun.length;)qt(e.postRun.shift());Ht(Jt)}function At(p){e.onAbort?.(p),p="Aborted("+p+")",v(p),_=!0,p+=". Build with -sASSERTIONS for more info.";var m=new WebAssembly.RuntimeError(p);throw C?.(m),m}var Ft;function Xt(){return e.locateFile?h("manifold.wasm"):new URL(""+new URL("manifold-BjgfFrW-.wasm",import.meta.url).href,import.meta.url).href}function he(p){if(p==Ft&&x)return new Uint8Array(x);if(d)return d(p);throw"both async and sync fetching of the wasm failed"}async function ye(p){if(!x)try{var m=await u(p);return new Uint8Array(m)}catch{}return he(p)}async function Ce(p,m){try{var S=await ye(p),w=await WebAssembly.instantiate(S,m);return w}catch(F){v(`failed to asynchronously prepare wasm: ${F}`),At(F)}}async function Me(p,m,S){if(!p&&!g(m)&&!s)try{var w=fetch(m,{credentials:"same-origin"}),F=await WebAssembly.instantiateStreaming(w,S);return F}catch(G){v(`wasm streaming compile failed: ${G}`),v("falling back to ArrayBuffer instantiation")}return Ce(m,S)}function st(){var p={a:sd};return p}async function pt(){function p(G,$){return Si=G.exports,Si=od(Si),rd(Si),K(),Si}function m(G){return p(G.instance)}var S=st();if(e.instantiateWasm)return new Promise((G,$)=>{e.instantiateWasm(S,(X,rt)=>{G(p(X))})});Ft??=Xt();var w=await Me(x,Ft,S),F=m(w);return F}var Ht=p=>{for(;p.length>0;)p.shift()(e)},Jt=[],qt=p=>Jt.push(p),ve=[],Ne=p=>ve.push(p);function D(p,m="i8"){switch(m.endsWith("*")&&(m="*"),m){case"i1":return M[p>>>0];case"i8":return M[p>>>0];case"i16":return U[p>>>1>>>0];case"i32":return k[p>>>2>>>0];case"i64":return W[p>>>3>>>0];case"float":return T[p>>>2>>>0];case"double":return I[p>>>3>>>0];case"*":return E[p>>>2>>>0];default:At(`invalid type for getValue: ${m}`)}}function ut(p,m,S="i8"){switch(S.endsWith("*")&&(S="*"),S){case"i1":M[p>>>0]=m;break;case"i8":M[p>>>0]=m;break;case"i16":U[p>>>1>>>0]=m;break;case"i32":k[p>>>2>>>0]=m;break;case"i64":W[p>>>3>>>0]=BigInt(m);break;case"float":T[p>>>2>>>0]=m;break;case"double":I[p>>>3>>>0]=m;break;case"*":E[p>>>2>>>0]=m;break;default:At(`invalid type for setValue: ${S}`)}}class ct{constructor(m){this.excPtr=m,this.ptr=m-24}set_type(m){E[this.ptr+4>>>2>>>0]=m}get_type(){return E[this.ptr+4>>>2>>>0]}set_destructor(m){E[this.ptr+8>>>2>>>0]=m}get_destructor(){return E[this.ptr+8>>>2>>>0]}set_caught(m){m=m?1:0,M[this.ptr+12>>>0]=m}get_caught(){return M[this.ptr+12>>>0]!=0}set_rethrown(m){m=m?1:0,M[this.ptr+13>>>0]=m}get_rethrown(){return M[this.ptr+13>>>0]!=0}init(m,S){this.set_adjusted_ptr(0),this.set_type(m),this.set_destructor(S)}set_adjusted_ptr(m){E[this.ptr+16>>>2>>>0]=m}get_adjusted_ptr(){return E[this.ptr+16>>>2>>>0]}}var ot=0;function at(p,m,S){p>>>=0,m>>>=0,S>>>=0;var w=new ct(p);throw w.init(m,S),ot=p,ot}var Pt=()=>At(""),_t={},Ct=p=>{for(;p.length;){var m=p.pop(),S=p.pop();S(m)}};function se(p){return this.fromWireType(E[p>>>2>>>0])}var ie={},A={},y={},Y=class extends Error{constructor(m){super(m),this.name="InternalError"}},tt=p=>{throw new Y(p)},lt=(p,m,S)=>{p.forEach(X=>y[X]=m);function w(X){var rt=S(X);rt.length!==p.length&&tt("Mismatched type converter count");for(var ft=0;ft<p.length;++ft)dt(p[ft],rt[ft])}var F=new Array(m.length),G=[],$=0;for(let[X,rt]of m.entries())A.hasOwnProperty(rt)?F[X]=A[rt]:(G.push(rt),ie.hasOwnProperty(rt)||(ie[rt]=[]),ie[rt].push(()=>{F[X]=A[rt],++$,$===G.length&&w(F)}));G.length===0&&w(F)},it=function(p){p>>>=0;var m=_t[p];delete _t[p];var S=m.rawConstructor,w=m.rawDestructor,F=m.fields,G=F.map($=>$.getterReturnType).concat(F.map($=>$.setterArgumentType));lt([p],G,$=>{var X={};for(var[rt,ft]of F.entries()){const xt=$[rt],Et=ft.getter,Bt=ft.getterContext,kt=$[rt+F.length],Yt=ft.setter,Qt=ft.setterContext;X[ft.fieldName]={read:ae=>xt.fromWireType(Et(Bt,ae)),write:(ae,ue)=>{var Pe=[];Yt(Qt,ae,kt.toWireType(Pe,ue)),Ct(Pe)},optional:xt.optional}}return[{name:m.name,fromWireType:xt=>{var Et={};for(var Bt in X)Et[Bt]=X[Bt].read(xt);return w(xt),Et},toWireType:(xt,Et)=>{for(var Bt in X)if(!(Bt in Et)&&!X[Bt].optional)throw new TypeError(`Missing field: "${Bt}"`);var kt=S();for(Bt in X)X[Bt].write(kt,Et[Bt]);return xt!==null&&xt.push(w,kt),kt},readValueFromPointer:se,destructorFunction:w}]})},Lt=p=>{p>>>=0;for(var m="";;){var S=N[p++>>>0];if(!S)return m;m+=String.fromCharCode(S)}},Tt=class extends Error{constructor(m){super(m),this.name="BindingError"}},Mt=p=>{throw new Tt(p)};function jt(p,m,S={}){var w=m.name;if(p||Mt(`type "${w}" must have a positive integer typeid pointer`),A.hasOwnProperty(p)){if(S.ignoreDuplicateRegistrations)return;Mt(`Cannot register type '${w}' twice`)}if(A[p]=m,delete y[p],ie.hasOwnProperty(p)){var F=ie[p];delete ie[p],F.forEach(G=>G())}}function dt(p,m,S={}){return jt(p,m,S)}var Ot=(p,m,S)=>{switch(m){case 1:return S?w=>M[w>>>0]:w=>N[w>>>0];case 2:return S?w=>U[w>>>1>>>0]:w=>B[w>>>1>>>0];case 4:return S?w=>k[w>>>2>>>0]:w=>E[w>>>2>>>0];case 8:return S?w=>W[w>>>3>>>0]:w=>q[w>>>3>>>0];default:throw new TypeError(`invalid integer width (${m}): ${p}`)}},re=function(p,m,S,w,F){p>>>=0,m>>>=0,S>>>=0,m=Lt(m);const G=w===0n;let $=X=>X;if(G){const X=S*8;$=rt=>BigInt.asUintN(X,rt),F=$(F)}dt(p,{name:m,fromWireType:$,toWireType:(X,rt)=>(typeof rt=="number"&&(rt=BigInt(rt)),rt),readValueFromPointer:Ot(m,S,!G),destructorFunction:null})};function Kt(p,m,S,w){p>>>=0,m>>>=0,m=Lt(m),dt(p,{name:m,fromWireType:function(F){return!!F},toWireType:function(F,G){return G?S:w},readValueFromPointer:function(F){return this.fromWireType(N[F>>>0])},destructorFunction:null})}var It=p=>({count:p.count,deleteScheduled:p.deleteScheduled,preservePointerOnDelete:p.preservePointerOnDelete,ptr:p.ptr,ptrType:p.ptrType,smartPtr:p.smartPtr,smartPtrType:p.smartPtrType}),ce=p=>{function m(S){return S.$$.ptrType.registeredClass.name}Mt(m(p)+" instance already deleted")},z=!1,bt=p=>{},Dt=p=>{p.smartPtr?p.smartPtrType.rawDestructor(p.smartPtr):p.ptrType.registeredClass.rawDestructor(p.ptr)},Gt=p=>{p.count.value-=1;var m=p.count.value===0;m&&Dt(p)},vt=p=>globalThis.FinalizationRegistry?(z=new FinalizationRegistry(m=>{Gt(m.$$)}),vt=m=>{var S=m.$$,w=!!S.smartPtr;if(w){var F={$$:S};z.register(m,F,m)}return m},bt=m=>z.unregister(m),vt(p)):(vt=m=>m,p),ht=()=>{let p=$t.prototype;Object.assign(p,{isAliasOf(S){if(!(this instanceof $t)||!(S instanceof $t))return!1;var w=this.$$.ptrType.registeredClass,F=this.$$.ptr;S.$$=S.$$;for(var G=S.$$.ptrType.registeredClass,$=S.$$.ptr;w.baseClass;)F=w.upcast(F),w=w.baseClass;for(;G.baseClass;)$=G.upcast($),G=G.baseClass;return w===G&&F===$},clone(){if(this.$$.ptr||ce(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var S=vt(Object.create(Object.getPrototypeOf(this),{$$:{value:It(this.$$)}}));return S.$$.count.value+=1,S.$$.deleteScheduled=!1,S},delete(){this.$$.ptr||ce(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Mt("Object already scheduled for deletion"),bt(this),Gt(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||ce(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Mt("Object already scheduled for deletion"),this.$$.deleteScheduled=!0,this}});const m=Symbol.dispose;m&&(p[m]=p.delete)};function $t(){}var le=(p,m)=>Object.defineProperty(m,"name",{value:p}),Ie={},Ee=(p,m,S)=>{if(p[m].overloadTable===void 0){var w=p[m];p[m]=function(...F){return p[m].overloadTable.hasOwnProperty(F.length)||Mt(`Function '${S}' called with an invalid number of arguments (${F.length}) - expects one of (${p[m].overloadTable})!`),p[m].overloadTable[F.length].apply(this,F)},p[m].overloadTable=[],p[m].overloadTable[w.argCount]=w}},mn=(p,m,S)=>{e.hasOwnProperty(p)?((S===void 0||e[p].overloadTable!==void 0&&e[p].overloadTable[S]!==void 0)&&Mt(`Cannot register public name '${p}' twice`),Ee(e,p,p),e[p].overloadTable.hasOwnProperty(S)&&Mt(`Cannot register multiple overloads of a function with the same number of arguments (${S})!`),e[p].overloadTable[S]=m):(e[p]=m,e[p].argCount=S)},Pn=48,hs=57,jn=p=>{p=p.replace(/[^a-zA-Z0-9_]/g,"$");var m=p.charCodeAt(0);return m>=Pn&&m<=hs?`_${p}`:p};function Lr(p,m,S,w,F,G,$,X){this.name=p,this.constructor=m,this.instancePrototype=S,this.rawDestructor=w,this.baseClass=F,this.getActualType=G,this.upcast=$,this.downcast=X,this.pureVirtualFunctions=[]}var Wi=(p,m,S)=>{for(;m!==S;)m.upcast||Mt(`Expected null or instance of ${S.name}, got an instance of ${m.name}`),p=m.upcast(p),m=m.baseClass;return p},Xi=p=>{if(p===null)return"null";var m=typeof p;return m==="object"||m==="array"||m==="function"?p.toString():""+p};function $i(p,m){if(m===null)return this.isReference&&Mt(`null is not a valid ${this.name}`),0;m.$$||Mt(`Cannot pass "${Xi(m)}" as a ${this.name}`),m.$$.ptr||Mt(`Cannot pass deleted object as a pointer of type ${this.name}`);var S=m.$$.ptrType.registeredClass,w=Wi(m.$$.ptr,S,this.registeredClass);return w}function us(p,m){var S;if(m===null)return this.isReference&&Mt(`null is not a valid ${this.name}`),this.isSmartPointer?(S=this.rawConstructor(),p!==null&&p.push(this.rawDestructor,S),S):0;(!m||!m.$$)&&Mt(`Cannot pass "${Xi(m)}" as a ${this.name}`),m.$$.ptr||Mt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&m.$$.ptrType.isConst&&Mt(`Cannot convert argument of type ${m.$$.smartPtrType?m.$$.smartPtrType.name:m.$$.ptrType.name} to parameter type ${this.name}`);var w=m.$$.ptrType.registeredClass;if(S=Wi(m.$$.ptr,w,this.registeredClass),this.isSmartPointer)switch(m.$$.smartPtr===void 0&&Mt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:m.$$.smartPtrType===this?S=m.$$.smartPtr:Mt(`Cannot convert argument of type ${m.$$.smartPtrType?m.$$.smartPtrType.name:m.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:S=m.$$.smartPtr;break;case 2:if(m.$$.smartPtrType===this)S=m.$$.smartPtr;else{var F=m.clone();S=this.rawShare(S,ke.toHandle(()=>F.delete())),p!==null&&p.push(this.rawDestructor,S)}break;default:Mt("Unsupported sharing policy")}return S}function Yi(p,m){if(m===null)return this.isReference&&Mt(`null is not a valid ${this.name}`),0;m.$$||Mt(`Cannot pass "${Xi(m)}" as a ${this.name}`),m.$$.ptr||Mt(`Cannot pass deleted object as a pointer of type ${this.name}`),m.$$.ptrType.isConst&&Mt(`Cannot convert argument of type ${m.$$.ptrType.name} to parameter type ${this.name}`);var S=m.$$.ptrType.registeredClass,w=Wi(m.$$.ptr,S,this.registeredClass);return w}var Dr=(p,m,S)=>{if(m===S)return p;if(S.baseClass===void 0)return null;var w=Dr(p,m,S.baseClass);return w===null?null:S.downcast(w)},ds={},xo=(p,m)=>{for(m===void 0&&Mt("ptr should not be undefined");p.baseClass;)m=p.upcast(m),p=p.baseClass;return m},yo=(p,m)=>(m=xo(p,m),ds[m]),qi=(p,m)=>{(!m.ptrType||!m.ptr)&&tt("makeClassHandle requires ptr and ptrType");var S=!!m.smartPtrType,w=!!m.smartPtr;return S!==w&&tt("Both smartPtrType and smartPtr must be specified"),m.count={value:1},vt(Object.create(p,{$$:{value:m,writable:!0}}))};function Mo(p){var m=this.getPointee(p);if(!m)return this.destructor(p),null;var S=yo(this.registeredClass,m);if(S!==void 0){if(S.$$.count.value===0)return S.$$.ptr=m,S.$$.smartPtr=p,S.clone();var w=S.clone();return this.destructor(p),w}function F(){return this.isSmartPointer?qi(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:m,smartPtrType:this,smartPtr:p}):qi(this.registeredClass.instancePrototype,{ptrType:this,ptr:p})}var G=this.registeredClass.getActualType(m),$=Ie[G];if(!$)return F.call(this);var X;this.isConst?X=$.constPointerType:X=$.pointerType;var rt=Dr(m,this.registeredClass,X.registeredClass);return rt===null?F.call(this):this.isSmartPointer?qi(X.registeredClass.instancePrototype,{ptrType:X,ptr:rt,smartPtrType:this,smartPtr:p}):qi(X.registeredClass.instancePrototype,{ptrType:X,ptr:rt})}var So=()=>{Object.assign(ji.prototype,{getPointee(p){return this.rawGetPointee&&(p=this.rawGetPointee(p)),p},destructor(p){this.rawDestructor?.(p)},readValueFromPointer:se,fromWireType:Mo})};function ji(p,m,S,w,F,G,$,X,rt,ft,xt){this.name=p,this.registeredClass=m,this.isReference=S,this.isConst=w,this.isSmartPointer=F,this.pointeeType=G,this.sharingPolicy=$,this.rawGetPointee=X,this.rawConstructor=rt,this.rawShare=ft,this.rawDestructor=xt,!F&&m.baseClass===void 0?w?(this.toWireType=$i,this.destructorFunction=null):(this.toWireType=Yi,this.destructorFunction=null):this.toWireType=us}var b=(p,m,S)=>{e.hasOwnProperty(p)||tt("Replacing nonexistent public symbol"),e[p].overloadTable!==void 0&&S!==void 0?e[p].overloadTable[S]=m:(e[p]=m,e[p].argCount=S)},V=p=>Ur.get(p),Z=(p,m,S=[],w=!1)=>{var F=V(m),G=F(...S);function $(X){return p[0]=="p"?X>>>0:X}return $(G)},J=(p,m,S=!1)=>(...w)=>Z(p,m,w,S),H=(p,m,S=!1)=>{p=Lt(p);function w(){if(p.includes("p"))return J(p,m,S);var G=V(m);return G}var F=w();return typeof F!="function"&&Mt(`unknown function pointer with signature ${p}: ${m}`),F};class St extends Error{}var Ut=p=>{var m=Gl(p),S=Lt(m);return oi(m),S},Wt=(p,m)=>{var S=[],w={};function F(G){if(!w[G]&&!A[G]){if(y[G]){y[G].forEach(F);return}S.push(G),w[G]=!0}}throw m.forEach(F),new St(`${p}: `+S.map(Ut).join([", "]))};function Vt(p,m,S,w,F,G,$,X,rt,ft,xt,Et,Bt){p>>>=0,m>>>=0,S>>>=0,w>>>=0,F>>>=0,G>>>=0,$>>>=0,X>>>=0,rt>>>=0,ft>>>=0,xt>>>=0,Et>>>=0,Bt>>>=0,xt=Lt(xt),G=H(F,G),X&&=H($,X),ft&&=H(rt,ft),Bt=H(Et,Bt);var kt=jn(xt);mn(kt,function(){Wt(`Cannot construct ${xt} due to unbound types`,[w])}),lt([p,m,S],w?[w]:[],Yt=>{Yt=Yt[0];var Qt,ae;w?(Qt=Yt.registeredClass,ae=Qt.instancePrototype):ae=$t.prototype;var ue=le(xt,function(...rn){if(Object.getPrototypeOf(this)!==Pe)throw new Tt(`Use 'new' to construct ${xt}`);if(Le.constructor_body===void 0)throw new Tt(`${xt} has no accessible constructor`);var bn=Le.constructor_body[rn.length];if(bn===void 0)throw new Tt(`Tried to invoke ctor of ${xt} with invalid number of parameters (${rn.length}) - expected (${Object.keys(Le.constructor_body).toString()}) parameters instead!`);return bn.apply(this,rn)}),Pe=Object.create(ae,{constructor:{value:ue}});ue.prototype=Pe;var Le=new Lr(xt,ue,Pe,Bt,Qt,G,X,ft);Le.baseClass&&(Le.baseClass.__derivedClasses??=[],Le.baseClass.__derivedClasses.push(Le));var nn=new ji(xt,Le,!0,!1,!1),Ke=new ji(xt+"*",Le,!1,!1,!1),cn=new ji(xt+" const*",Le,!1,!0,!1);return Ie[p]={pointerType:Ke,constPointerType:cn},b(kt,ue),[nn,Ke,cn]})}var ee=(p,m)=>{for(var S=[],w=0;w<p;w++)S.push(E[m+w*4>>>2>>>0]);return S};function oe(p){for(var m=1;m<p.length;++m)if(p[m]!==null&&p[m].destructorFunction===void 0)return!0;return!1}var te={ftfn:function(m,S,w,F,G,$,X,rt){return function(ft){var xt=rt(null,ft),Et=w(F,xt),Bt=$(Et);return Bt}},ftf:function(m,S,w,F,G,$,X){return function(){var rt=w(F),ft=$(rt);return ft}},tffn:function(m,S,w,F,G,$,X){return function(){var rt=X(null,this);w(F,rt)}},ttfn:function(m,S,w,F,G,$,X){return function(){var rt=X(null,this),ft=w(F,rt),xt=$(ft);return xt}},ttfnn:function(m,S,w,F,G,$,X,rt){return function(ft){var xt=X(null,this),Et=rt(null,ft),Bt=w(F,xt,Et),kt=$(Bt);return kt}},ttfnntnnn:function(m,S,w,F,G,$,X,rt,ft,xt,Et,Bt,kt){return function(Yt,Qt,ae,ue,Pe){var Le=X(null,this),nn=rt(null,Yt),Ke=ft(null,Qt),cn=xt(null,ae),rn=Et(null,ue),bn=Bt(null,Pe),Hn=w(F,Le,nn,Ke,cn,rn,bn);kt(Ke);var P=$(Hn);return P}},tffnt:function(m,S,w,F,G,$,X,rt,ft){return function(xt){var Et=X(null,this),Bt=rt(null,xt);w(F,Et,Bt),ft(Bt)}},tffnnt:function(m,S,w,F,G,$,X,rt,ft,xt){return function(Et,Bt){var kt=X(null,this),Yt=rt(null,Et),Qt=ft(null,Bt);w(F,kt,Yt,Qt),xt(Qt)}},ttfnnt:function(m,S,w,F,G,$,X,rt,ft,xt){return function(Et,Bt){var kt=X(null,this),Yt=rt(null,Et),Qt=ft(null,Bt),ae=w(F,kt,Yt,Qt);xt(Qt);var ue=$(ae);return ue}},tffnn:function(m,S,w,F,G,$,X,rt){return function(ft){var xt=X(null,this),Et=rt(null,ft);w(F,xt,Et)}},tffnnn:function(m,S,w,F,G,$,X,rt,ft){return function(xt,Et){var Bt=X(null,this),kt=rt(null,xt),Yt=ft(null,Et);w(F,Bt,kt,Yt)}},ttfnnn:function(m,S,w,F,G,$,X,rt,ft){return function(xt,Et){var Bt=X(null,this),kt=rt(null,xt),Yt=ft(null,Et),Qt=w(F,Bt,kt,Yt),ae=$(Qt);return ae}},ttfnt:function(m,S,w,F,G,$,X,rt,ft){return function(xt){var Et=X(null,this),Bt=rt(null,xt),kt=w(F,Et,Bt);ft(Bt);var Yt=$(kt);return Yt}},ttfnnnnt:function(m,S,w,F,G,$,X,rt,ft,xt,Et,Bt){return function(kt,Yt,Qt,ae){var ue=X(null,this),Pe=rt(null,kt),Le=ft(null,Yt),nn=xt(null,Qt),Ke=Et(null,ae),cn=w(F,ue,Pe,Le,nn,Ke);Bt(Ke);var rn=$(cn);return rn}},ftfnn:function(m,S,w,F,G,$,X,rt,ft){return function(xt,Et){var Bt=rt(null,xt),kt=ft(null,Et),Yt=w(F,Bt,kt),Qt=$(Yt);return Qt}},ftftn:function(m,S,w,F,G,$,X,rt,ft,xt){return function(Et,Bt){var kt=rt(null,Et),Yt=ft(null,Bt),Qt=w(F,kt,Yt);xt(kt);var ae=$(Qt);return ae}},ftfnt:function(m,S,w,F,G,$,X,rt,ft,xt){return function(Et,Bt){var kt=rt(null,Et),Yt=ft(null,Bt),Qt=w(F,kt,Yt);xt(Yt);var ae=$(Qt);return ae}},fffnn:function(m,S,w,F,G,$,X,rt,ft){return function(xt,Et){var Bt=rt(null,xt),kt=ft(null,Et);w(F,Bt,kt)}},ttfntn:function(m,S,w,F,G,$,X,rt,ft,xt){return function(Et,Bt){var kt=X(null,this),Yt=rt(null,Et),Qt=ft(null,Bt),ae=w(F,kt,Yt,Qt);xt(Yt);var ue=$(ae);return ue}},ttfnnnn:function(m,S,w,F,G,$,X,rt,ft,xt){return function(Et,Bt,kt){var Yt=X(null,this),Qt=rt(null,Et),ae=ft(null,Bt),ue=xt(null,kt),Pe=w(F,Yt,Qt,ae,ue),Le=$(Pe);return Le}},ttfntt:function(m,S,w,F,G,$,X,rt,ft,xt,Et){return function(Bt,kt){var Yt=X(null,this),Qt=rt(null,Bt),ae=ft(null,kt),ue=w(F,Yt,Qt,ae);xt(Qt),Et(ae);var Pe=$(ue);return Pe}},ftfnnntn:function(m,S,w,F,G,$,X,rt,ft,xt,Et,Bt,kt){return function(Yt,Qt,ae,ue,Pe){var Le=rt(null,Yt),nn=ft(null,Qt),Ke=xt(null,ae),cn=Et(null,ue),rn=Bt(null,Pe),bn=w(F,Le,nn,Ke,cn,rn);kt(cn);var Hn=$(bn);return Hn}},ftfnnnnt:function(m,S,w,F,G,$,X,rt,ft,xt,Et,Bt,kt){return function(Yt,Qt,ae,ue,Pe){var Le=rt(null,Yt),nn=ft(null,Qt),Ke=xt(null,ae),cn=Et(null,ue),rn=Bt(null,Pe),bn=w(F,Le,nn,Ke,cn,rn);kt(rn);var Hn=$(bn);return Hn}},ftfnnnn:function(m,S,w,F,G,$,X,rt,ft,xt,Et){return function(Bt,kt,Yt,Qt){var ae=rt(null,Bt),ue=ft(null,kt),Pe=xt(null,Yt),Le=Et(null,Qt),nn=w(F,ae,ue,Pe,Le),Ke=$(nn);return Ke}},ftfntn:function(m,S,w,F,G,$,X,rt,ft,xt,Et){return function(Bt,kt,Yt){var Qt=rt(null,Bt),ae=ft(null,kt),ue=xt(null,Yt),Pe=w(F,Qt,ae,ue);Et(ae);var Le=$(Pe);return Le}},ftfntnnn:function(m,S,w,F,G,$,X,rt,ft,xt,Et,Bt,kt){return function(Yt,Qt,ae,ue,Pe){var Le=rt(null,Yt),nn=ft(null,Qt),Ke=xt(null,ae),cn=Et(null,ue),rn=Bt(null,Pe),bn=w(F,Le,nn,Ke,cn,rn);kt(nn);var Hn=$(bn);return Hn}},fff:function(m,S,w,F,G,$,X){return function(){w(F)}}};function xe(p,m,S,w){const F=[m?"t":"f",S?"t":"f",w?"t":"f"];for(let G=m?1:2;G<p.length;++G){const $=p[G];let X="";$.destructorFunction===void 0?X="u":$.destructorFunction===null?X="n":X="t",F.push(X)}return F.join("")}function Te(p,m,S,w,F,G){var $=m.length;$<2&&Mt("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var X=m[1]!==null&&S!==null,rt=oe(m),ft=!m[0].isVoid,xt=m[0],Et=m[1],Bt=[p,Mt,w,F,Ct,xt.fromWireType.bind(xt),Et?.toWireType.bind(Et)],kt=2;kt<$;++kt){var Yt=m[kt];Bt.push(Yt.toWireType.bind(Yt))}if(!rt)for(var kt=X?1:2;kt<m.length;++kt)m[kt].destructorFunction!==null&&Bt.push(m[kt].destructorFunction);var Qt=xe(m,X,ft,G),ae=te[Qt](...Bt);return le(p,ae)}var We=function(p,m,S,w,F,G){p>>>=0,S>>>=0,w>>>=0,F>>>=0,G>>>=0;var $=ee(m,S);F=H(w,F),lt([],[p],X=>{X=X[0];var rt=`constructor ${X.name}`;if(X.registeredClass.constructor_body===void 0&&(X.registeredClass.constructor_body=[]),X.registeredClass.constructor_body[m-1]!==void 0)throw new Tt(`Cannot register multiple constructors with identical number of parameters (${m-1}) for class '${X.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return X.registeredClass.constructor_body[m-1]=()=>{Wt(`Cannot construct ${X.name} due to unbound types`,$)},lt([],$,ft=>(ft.splice(1,0,null),X.registeredClass.constructor_body[m-1]=Te(rt,ft,null,F,G),[])),[]})},Fe=p=>{p=p.trim();const m=p.indexOf("(");return m===-1?p:p.slice(0,m)},Ue=function(p,m,S,w,F,G,$,X,rt,ft){p>>>=0,m>>>=0,w>>>=0,F>>>=0,G>>>=0,$>>>=0;var xt=ee(S,w);m=Lt(m),m=Fe(m),G=H(F,G,rt),lt([],[p],Et=>{Et=Et[0];var Bt=`${Et.name}.${m}`;m.startsWith("@@")&&(m=Symbol[m.substring(2)]),X&&Et.registeredClass.pureVirtualFunctions.push(m);function kt(){Wt(`Cannot call ${Bt} due to unbound types`,xt)}var Yt=Et.registeredClass.instancePrototype,Qt=Yt[m];return Qt===void 0||Qt.overloadTable===void 0&&Qt.className!==Et.name&&Qt.argCount===S-2?(kt.argCount=S-2,kt.className=Et.name,Yt[m]=kt):(Ee(Yt,m,Bt),Yt[m].overloadTable[S-2]=kt),lt([],xt,ae=>{var ue=Te(Bt,ae,Et,G,$,rt);return Yt[m].overloadTable===void 0?(ue.argCount=S-2,Yt[m]=ue):Yt[m].overloadTable[S-2]=ue,[]}),[]})},ne=function(p,m,S){p>>>=0,m>>>=0,p=Lt(p),lt([],[m],w=>(w=w[0],e[p]=w.fromWireType(S),[]))},Ve=[],pe=[0,1,,1,null,1,!0,1,!1,1];function ln(p){p>>>=0,p>9&&--pe[p+1]===0&&(pe[p]=void 0,Ve.push(p))}var ke={toValue:p=>(p||Mt(`Cannot use deleted val. handle = ${p}`),pe[p]),toHandle:p=>{switch(p){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{const m=Ve.pop()||pe.length;return pe[m]=p,pe[m+1]=1,m}}}},un={name:"emscripten::val",fromWireType:p=>{var m=ke.toValue(p);return ln(p),m},toWireType:(p,m)=>ke.toHandle(m),readValueFromPointer:se,destructorFunction:null};function yi(p){return p>>>=0,dt(p,un)}var He=(p,m,S)=>{switch(m){case 1:return S?function(w){return this.fromWireType(M[w>>>0])}:function(w){return this.fromWireType(N[w>>>0])};case 2:return S?function(w){return this.fromWireType(U[w>>>1>>>0])}:function(w){return this.fromWireType(B[w>>>1>>>0])};case 4:return S?function(w){return this.fromWireType(k[w>>>2>>>0])}:function(w){return this.fromWireType(E[w>>>2>>>0])};default:throw new TypeError(`invalid integer width (${m}): ${p}`)}};function yn(p){return p===0?"object":p===1?"number":"string"}function Mn(p,m,S,w,F){p>>>=0,m>>>=0,S>>>=0,m=Lt(m);const G=yn(F);switch(G){case"object":{let ft=function(){};ft.values={},dt(p,{name:m,constructor:ft,valueType:G,fromWireType:function(xt){return this.constructor.values[xt]},toWireType:(xt,Et)=>Et.value,readValueFromPointer:He(m,S,w),destructorFunction:null}),mn(m,ft);break}case"number":{var $={};dt(p,{name:m,keysMap:$,valueType:G,fromWireType:ft=>ft,toWireType:(ft,xt)=>xt,readValueFromPointer:He(m,S,w),destructorFunction:null}),mn(m,$),delete e[m].argCount;break}case"string":{var X={},rt={},$={};dt(p,{name:m,valuesMap:X,reverseMap:rt,keysMap:$,valueType:G,fromWireType:function(xt){return this.reverseMap[xt]},toWireType:function(xt,Et){return this.valuesMap[Et]},readValueFromPointer:He(m,S,w),destructorFunction:null}),mn(m,$),delete e[m].argCount;break}}}var en=(p,m)=>{var S=A[p];return S===void 0&&Mt(`${m} has unknown type ${Ut(p)}`),S};function dn(p,m,S){p>>>=0,m>>>=0;var w=en(p,"enum");switch(m=Lt(m),w.valueType){case"object":{var F=w.constructor,G=Object.create(w.constructor.prototype,{value:{value:S},constructor:{value:le(`${w.name}_${m}`,function(){})}});F.values[S]=G,F[m]=G;break}case"number":{w.keysMap[m]=S;break}case"string":{w.valuesMap[m]=S,w.reverseMap[S]=m,w.keysMap[m]=m;break}}}var Ir=(p,m)=>{switch(m){case 4:return function(S){return this.fromWireType(T[S>>>2>>>0])};case 8:return function(S){return this.fromWireType(I[S>>>3>>>0])};default:throw new TypeError(`invalid float width (${m}): ${p}`)}},Zn=function(p,m,S){p>>>=0,m>>>=0,S>>>=0,m=Lt(m),dt(p,{name:m,fromWireType:w=>w,toWireType:(w,F)=>F,readValueFromPointer:Ir(m,S),destructorFunction:null})};function du(p,m,S,w,F,G,$,X){p>>>=0,S>>>=0,w>>>=0,F>>>=0,G>>>=0;var rt=ee(m,S);p=Lt(p),p=Fe(p),F=H(w,F,$),mn(p,function(){Wt(`Cannot call ${p} due to unbound types`,rt)},m-1),lt([],rt,ft=>{var xt=[ft[0],null].concat(ft.slice(1));return b(p,Te(p,xt,null,F,G,$),m-1),[]})}var fu=function(p,m,S,w,F){p>>>=0,m>>>=0,S>>>=0,m=Lt(m);const G=w===0;let $=rt=>rt;if(G){var X=32-8*S;$=rt=>rt<<X>>>X,F=$(F)}dt(p,{name:m,fromWireType:$,toWireType:(rt,ft)=>ft,readValueFromPointer:Ot(m,S,w!==0),destructorFunction:null})},pu=(p,m,S)=>{const w=(F,G)=>{let $=0;return{next(){if($>=F)return{done:!0};const X=$;return $++,{value:G(X),done:!1}},[Symbol.iterator](){return this}}};p[Symbol.iterator]||(p[Symbol.iterator]=function(){const F=this[m]();return w(F,G=>this[S](G))})},mu=function(p,m,S,w){p>>>=0,m>>>=0,S>>>=0,w>>>=0,S=Lt(S),w=Lt(w),lt([],[p,m],F=>{const G=F[0];return pu(G.registeredClass.instancePrototype,S,w),[]})};function gu(p,m,S){p>>>=0,S>>>=0;var w=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],F=w[m];function G($){var X=E[$>>>2>>>0],rt=E[$+4>>>2>>>0];return new F(M.buffer,rt,X)}S=Lt(S),dt(p,{name:S,fromWireType:G,readValueFromPointer:G},{ignoreDuplicateRegistrations:!0})}var _u=Object.assign({optional:!0},un);function vu(p,m){p>>>=0,dt(p,_u)}var xu=(p,m,S,w)=>{if(S>>>=0,!(w>0))return 0;for(var F=S,G=S+w-1,$=0;$<p.length;++$){var X=p.codePointAt($);if(X<=127){if(S>=G)break;m[S++>>>0]=X}else if(X<=2047){if(S+1>=G)break;m[S++>>>0]=192|X>>6,m[S++>>>0]=128|X&63}else if(X<=65535){if(S+2>=G)break;m[S++>>>0]=224|X>>12,m[S++>>>0]=128|X>>6&63,m[S++>>>0]=128|X&63}else{if(S+3>=G)break;m[S++>>>0]=240|X>>18,m[S++>>>0]=128|X>>12&63,m[S++>>>0]=128|X>>6&63,m[S++>>>0]=128|X&63,$++}}return m[S>>>0]=0,S-F},yu=(p,m,S)=>xu(p,N,m,S),Mu=p=>{for(var m=0,S=0;S<p.length;++S){var w=p.charCodeAt(S);w<=127?m++:w<=2047?m+=2:w>=55296&&w<=57343?(m+=4,++S):m+=3}return m},Nl=globalThis.TextDecoder&&new TextDecoder,Fl=(p,m,S,w)=>{var F=m+S;if(w)return F;for(;p[m]&&!(m>=F);)++m;return m},Su=(p,m=0,S,w)=>{m>>>=0;var F=Fl(p,m,S,w);if(F-m>16&&p.buffer&&Nl)return Nl.decode(p.subarray(m,F));for(var G="";m<F;){var $=p[m++];if(!($&128)){G+=String.fromCharCode($);continue}var X=p[m++]&63;if(($&224)==192){G+=String.fromCharCode(($&31)<<6|X);continue}var rt=p[m++]&63;if(($&240)==224?$=($&15)<<12|X<<6|rt:$=($&7)<<18|X<<12|rt<<6|p[m++]&63,$<65536)G+=String.fromCharCode($);else{var ft=$-65536;G+=String.fromCharCode(55296|ft>>10,56320|ft&1023)}}return G},bu=(p,m,S)=>(p>>>=0,p?Su(N,p,m,S):"");function Eu(p,m){p>>>=0,m>>>=0,m=Lt(m),dt(p,{name:m,fromWireType(S){var w=E[S>>>2>>>0],F=S+4,G;return G=bu(F,w,!0),oi(S),G},toWireType(S,w){w instanceof ArrayBuffer&&(w=new Uint8Array(w));var F,G=typeof w=="string";G||ArrayBuffer.isView(w)&&w.BYTES_PER_ELEMENT==1||Mt("Cannot pass non-string to std::string"),G?F=Mu(w):F=w.length;var $=wo(4+F+1),X=$+4;return E[$>>>2>>>0]=F,G?yu(w,X,F+1):N.set(w,X>>>0),S!==null&&S.push(oi,$),$},readValueFromPointer:se,destructorFunction(S){oi(S)}})}var Ol=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Tu=(p,m,S)=>{var w=p>>>1,F=Fl(B,w,m/2,S);if(F-w>16&&Ol)return Ol.decode(B.subarray(w>>>0,F>>>0));for(var G="",$=w;$<F;++$){var X=B[$>>>0];G+=String.fromCharCode(X)}return G},wu=(p,m,S)=>{if(S??=2147483647,S<2)return 0;S-=2;for(var w=m,F=S<p.length*2?S/2:p.length,G=0;G<F;++G){var $=p.charCodeAt(G);U[m>>>1>>>0]=$,m+=2}return U[m>>>1>>>0]=0,m-w},Au=p=>p.length*2,Cu=(p,m,S)=>{for(var w="",F=p>>>2,G=0;!(G>=m/4);G++){var $=E[F+G>>>0];if(!$&&!S)break;w+=String.fromCodePoint($)}return w},Ru=(p,m,S)=>{if(m>>>=0,S??=2147483647,S<4)return 0;for(var w=m,F=w+S-4,G=0;G<p.length;++G){var $=p.codePointAt(G);if($>65535&&G++,k[m>>>2>>>0]=$,m+=4,m+4>F)break}return k[m>>>2>>>0]=0,m-w},Pu=p=>{for(var m=0,S=0;S<p.length;++S){var w=p.codePointAt(S);w>65535&&S++,m+=4}return m};function Lu(p,m,S){p>>>=0,m>>>=0,S>>>=0,S=Lt(S);var w,F,G;m===2?(w=Tu,F=wu,G=Au):(w=Cu,F=Ru,G=Pu),dt(p,{name:S,fromWireType:$=>{var X=E[$>>>2>>>0],rt=w($+4,X*m,!0);return oi($),rt},toWireType:($,X)=>{typeof X!="string"&&Mt(`Cannot pass non-string to C++ string type ${S}`);var rt=G(X),ft=wo(4+rt+m);return E[ft>>>2>>>0]=rt/m,F(X,ft+4,rt+m),$!==null&&$.push(oi,ft),ft},readValueFromPointer:se,destructorFunction($){oi($)}})}function Du(p,m,S,w,F,G){p>>>=0,m>>>=0,S>>>=0,w>>>=0,F>>>=0,G>>>=0,_t[p]={name:Lt(m),rawConstructor:H(S,w),rawDestructor:H(F,G),fields:[]}}function Iu(p,m,S,w,F,G,$,X,rt,ft){p>>>=0,m>>>=0,S>>>=0,w>>>=0,F>>>=0,G>>>=0,$>>>=0,X>>>=0,rt>>>=0,ft>>>=0,_t[p].fields.push({fieldName:Lt(m),getterReturnType:S,getter:H(w,F),getterContext:G,setterArgumentType:$,setter:H(X,rt),setterContext:ft})}var Uu=function(p,m){p>>>=0,m>>>=0,m=Lt(m),dt(p,{isVoid:!0,name:m,fromWireType:()=>{},toWireType:(S,w)=>{}})};function Nu(p,m){p>>>=0,m>>>=0,p=ke.toValue(p),m=ke.toValue(m),p.set(m)}var bo=[],Fu=p=>{var m=bo.length;return bo.push(p),m},Ou=(p,m)=>{for(var S=new Array(p),w=0;w<p;++w)S[w]=en(E[m+w*4>>>2>>>0],`parameter ${w}`);return S},Bu=(p,m,S)=>{var w=[],F=p(w,S);return w.length&&(E[m>>>2>>>0]=ke.toHandle(w)),F},zu={},Bl=p=>{var m=zu[p];return m===void 0?Lt(p):m},ku=function(p,m,S){m>>>=0;var w=8,[F,...G]=Ou(p,m),$=F.toWireType.bind(F),X=G.map(Et=>Et.readValueFromPointer.bind(Et));p--;var rt=new Array(p),ft=(Et,Bt,kt,Yt)=>{for(var Qt=0,ae=0;ae<p;++ae)rt[ae]=X[ae](Yt+Qt),Qt+=w;var ue;switch(S){case 0:ue=ke.toValue(Et).apply(null,rt);break;case 2:ue=Reflect.construct(ke.toValue(Et),rt);break;case 3:ue=rt[0];break;case 1:ue=ke.toValue(Et)[Bl(Bt)](...rt);break}return Bu($,kt,ue)},xt=`methodCaller<(${G.map(Et=>Et.name)}) => ${F.name}>`;return Fu(le(xt,ft))};function Hu(p,m){return p>>>=0,m>>>=0,p=ke.toValue(p),m=ke.toValue(m),p==m}function Vu(p,m){return p>>>=0,m>>>=0,p=ke.toValue(p),m=ke.toValue(m),ke.toHandle(p[m])}function Gu(p){p>>>=0,p>9&&(pe[p+1]+=1)}function Wu(p,m,S,w,F){return p>>>=0,m>>>=0,S>>>=0,w>>>=0,F>>>=0,bo[p](m,S,w,F)}function Xu(p){return p>>>=0,ke.toHandle(Bl(p))}function $u(){return ke.toHandle({})}function Yu(p){p>>>=0;var m=ke.toValue(p);Ct(m),ln(p)}function qu(p,m,S){p>>>=0,m>>>=0,S>>>=0,p=ke.toValue(p),m=ke.toValue(m),S=ke.toValue(S),p[m]=S}var ju=()=>4294901760,Zu=(p,m)=>Math.ceil(p/m)*m,Ku=p=>{var m=fs.buffer.byteLength,S=(p-m+65535)/65536|0;try{return fs.grow(S),K(),1}catch{}};function Ju(p){p>>>=0;var m=N.length,S=ju();if(p>S)return!1;for(var w=1;w<=4;w*=2){var F=m*(1+.2/w);F=Math.min(F,p+100663296);var G=Math.min(S,Zu(Math.max(p,F),65536)),$=Ku(G);if($)return!0}return!1}var Qu=(p,m)=>{if(Mi)for(var S=p;S<p+m;S++){var w=V(S);w&&Mi.set(w,S)}},Mi,td=p=>(Mi||(Mi=new WeakMap,Qu(0,Ur.length)),Mi.get(p)||0),Eo=[],ed=()=>Eo.length?Eo.pop():Ur.grow(1),To=(p,m)=>Ur.set(p,m),zl=p=>{const m=p.length;return[m%128|128,m>>7,...p]},nd={i:127,p:127,j:126,f:125,d:124,e:111},kl=p=>zl(Array.from(p,m=>{var S=nd[m];return S})),id=(p,m)=>{var S=Uint8Array.of(0,97,115,109,1,0,0,0,1,...zl([1,96,...kl(m.slice(1)),...kl(m[0]==="v"?"":m[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),w=new WebAssembly.Module(S),F=new WebAssembly.Instance(w,{e:{f:p}}),G=F.exports.f;return G},Hl=(p,m)=>{var S=td(p);if(S)return S;var w=ed();try{To(w,p)}catch(G){if(!(G instanceof TypeError))throw G;var F=id(p,m);To(w,F)}return Mi.set(p,w),w},Vl=p=>{Mi.delete(V(p)),To(p,null),Eo.push(p)};if(ht(),So(),e.noExitRuntime&&e.noExitRuntime,e.print&&e.print,e.printErr&&(v=e.printErr),e.wasmBinary&&(x=e.wasmBinary),e.arguments&&e.arguments,e.thisProgram&&e.thisProgram,e.preInit)for(typeof e.preInit=="function"&&(e.preInit=[e.preInit]);e.preInit.length>0;)e.preInit.shift()();e.addFunction=Hl,e.removeFunction=Vl;var Gl,wo,oi,fs,Ur;function rd(p){Gl=p.L,wo=p.N,oi=p.O,fs=p.J,Ur=p.M}var sd={q:at,C:Pt,l:it,x:re,F:Kt,i:Vt,k:We,a:Ue,I:ne,D:yi,A:Mn,z:dn,w:Zn,c:du,j:fu,n:mu,d:gu,o:vu,E:Eu,s:Lu,m:Du,h:Iu,G:Uu,r:Nu,g:ku,b:ln,p:Hu,H:Vu,y:Gu,f:Wu,t:Xu,u:$u,e:Yu,v:qu,B:Ju};function od(p){p=Object.assign({},p);var m=w=>F=>w(F)>>>0,S=w=>()=>w()>>>0;return p.L=m(p.L),p.N=m(p.N),p._emscripten_stack_alloc=m(p._emscripten_stack_alloc),p.emscripten_stack_get_current=S(p.emscripten_stack_get_current),p}function ad(){Q();function p(){e.calledRun=!0,!_&&(mt(),L?.(e),e.onRuntimeInitialized?.(),nt())}e.setStatus?(e.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>e.setStatus(""),1),p()},1)):p()}var Si;return Si=await pt(),ad(),j?t=e:t=new Promise((p,m)=>{L=p,C=m}),t}const W0=""+new URL("manifold-BjgfFrW-.wasm",import.meta.url).href;let Cr=null;async function X0(){if(Cr)return;const i=await G0({locateFile:()=>W0});i.setup(),Cr=i}function ua(){if(!Cr)return"manifold-3d (未就绪)";const i=Cr.version();return`manifold-3d ${i[0]}.${i[1]}.${i[2]}`}function fh(i){const t=Cr,e=i.attributes.position.array,n=new Uint32Array(Math.floor(e.length/3));for(let o=0;o<n.length;o+=1)n[o]=o;const s=new t.Mesh({numProp:3,vertProperties:Float32Array.from(e),triVerts:n}).merge();return new t.Manifold(s)}function $0(i){const t=i.getMesh(),e=t.numProp,n=t.vertProperties,r=t.triVerts,s=new Float32Array(r.length*3);for(let a=0;a<r.length;a+=1){const l=r[a]*e;s[a*3]=n[l],s[a*3+1]=n[l+1],s[a*3+2]=n[l+2]}const o=new be;return o.setAttribute("position",new an(s,3)),o.computeVertexNormals(),o}function dr(i,t,e){if(!Cr)return console.error("[kernel] not initialised"),null;let n=null,r=null,s=null;try{if(n=fh(i),r=fh(t),s=e==="union"?n.add(r):n.subtract(r),s.status()!=="NoError")return console.error("[kernel] status",s.status()),null;const o=s.volume(),a=s.numTri();return{geometry:$0(s),triangles:a,volume:o}}catch(o){return console.error("[kernel] boolean failed",o),null}finally{s?.delete(),r?.delete(),n?.delete()}}const js=i=>Math.round(i*1e3)/1e3;function Y0(i){let t=2166136261;for(let e=0;e<i.length;e+=1)t=Math.imul(t^i.charCodeAt(e),16777619);return(t>>>0).toString(16).padStart(8,"0")}function ph(i){if(!i)return"empty";const t=i.attributes.position.array;let e=2166136261;for(let n=0;n<t.length;n+=1)e=Math.imul(e^Math.round(t[n]*1e4),16777619);return(e>>>0).toString(16).padStart(8,"0")}function mh(i,t){return Y0(`face|${js(i.x)}|${js(i.y)}|${js(i.z)}|${js(t)}`)}function q0(i){const t=i.attributes.position.array,e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength);let n="";const r=32768;for(let s=0;s<e.length;s+=r)n+=String.fromCharCode(...e.subarray(s,s+r));return btoa(n)}function j0(i){const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n+=1)e[n]=t.charCodeAt(n);return new Float32Array(e.buffer)}function Z0(i,t,e,n){const r=i?Math.floor(i.attributes.position.count/3):0;return{format:"shapr-clone-project",version:1,kernel:n,note:"mesh + CSG approximation, not a B-rep parametric kernel",scene:{objects:i?[{id:"body-1",type:"mesh-body",transform:{position:[0,0,0],rotation:[0,0,0,1],scale:[1,1,1]},animationTracks:[],mesh:{encoding:"base64-float32-xyz",triangles:r,position:q0(i)}}]:[]},operations:t,health:e}}const gh=160,K0=.01;class J0{constructor(t,e,n){this.vp=e,this.delegate=n,t.addEventListener("pointerdown",this.onDown),t.addEventListener("pointermove",this.onMove),t.addEventListener("pointerup",this.onUp),t.addEventListener("pointercancel",this.onUp),this.vp.controls.touches={ONE:null,TWO:null}}points=new Map;downAt=new Map;mode="idle";lastMid={x:0,y:0};lastSpan=0;maxFingers=0;moved=!1;lastTap=null;get touchCount(){return this.points.size}get gestureMode(){return this.mode}onDown=t=>{if(t.pointerType!=="touch"){this.mode="tool",this.delegate.pointerDown(t);return}this.points.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.downAt.set(t.pointerId,{x:t.clientX,y:t.clientY,t:performance.now()}),this.mode=this.points.size===1?"orbit":"camera",this.maxFingers=Math.max(this.maxFingers,this.points.size),this.points.size===1&&(this.moved=!1),this.reanchor()};onMove=t=>{if(t.pointerType!=="touch"){this.delegate.pointerMove(t);return}const e=this.points.get(t.pointerId);if(!e)return;e.x=t.clientX,e.y=t.clientY;const n=this.downAt.get(t.pointerId);if(n&&Math.hypot(e.x-n.x,e.y-n.y)>10&&(this.moved=!0),this.points.size===1){const l=Zs(e.x-this.lastMid.x),c=Zs(e.y-this.lastMid.y);this.lastMid={x:e.x,y:e.y},(l||c)&&this.vp.orbitPixels(l,c);return}const{mid:r,span:s}=this.measure(),o=Zs(r.x-this.lastMid.x),a=Zs(r.y-this.lastMid.y);if((o||a)&&this.vp.panPixels(o,a),this.lastSpan>0&&s>0){const l=s/this.lastSpan;Math.abs(l-1)>K0&&(this.vp.zoomBy(Math.max(.25,Math.min(4,l))),this.lastSpan=s)}this.lastMid=r};onUp=t=>{if(t.pointerType!=="touch"){this.delegate.pointerUp(t);return}const e=this.downAt.get(t.pointerId);if(this.downAt.delete(t.pointerId),this.points.delete(t.pointerId),this.points.size===0){const n=e?performance.now()-e.t<320:!1;e&&n&&!this.moved&&this.registerTap(e.x,e.y,Math.max(this.maxFingers,1)),this.mode="idle",this.lastSpan=0,this.maxFingers=0,this.moved=!1;return}this.mode=this.points.size===1?"orbit":"camera",this.reanchor()};registerTap(t,e,n){const r=performance.now(),s=this.lastTap;if(s&&s.fingers===n&&r-s.t<420&&Math.hypot(s.x-t,s.y-e)<48){this.lastTap=null,this.delegate.doubleTap(t,e,n);return}this.lastTap={x:t,y:e,t:r,fingers:n}}reanchor(){const{mid:t,span:e}=this.measure();this.lastMid=t,this.lastSpan=e}measure(){const t=[...this.points.values()];if(t.length<2){const r=t[0]??{x:0,y:0};return{mid:{x:r.x,y:r.y},span:0}}const e=t[0],n=t[1];return{mid:{x:(e.x+n.x)/2,y:(e.y+n.y)/2},span:Math.hypot(e.x-n.x,e.y-n.y)}}}const Zs=i=>Math.max(-gh,Math.min(gh,i)),_h=()=>({segments:[],circles:[]}),vh=zt(.3)**2,gi=De.weld*10,Bn=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),Ks=(i,t)=>Bn(i,t)<=De.weld;function ul(i,t,e){return Bn(t,e)<gi||i.segments.some(r=>Ks(r.a,t)&&Ks(r.b,e)||Ks(r.a,e)&&Ks(r.b,t))?!1:(i.segments.push({a:{x:t.x,z:t.z},b:{x:e.x,z:e.z}}),!0)}function Q0(i,t,e){const n=Math.min(t.x,e.x),r=Math.max(t.x,e.x),s=Math.min(t.z,e.z),o=Math.max(t.z,e.z);if(r-n<gi||o-s<gi)return 0;const a=[{x:n,z:s},{x:r,z:s},{x:r,z:o},{x:n,z:o}];let l=0;for(let c=0;c<4;c+=1)ul(i,a[c],a[(c+1)%4])&&(l+=1);return l}function tx(i,t,e){return e<gi?!1:(i.circles.push({c:{x:t.x,z:t.z},r:e}),!0)}function xh(i,t,e=96,n=0){const r=[];for(let s=0;s<e;s+=1){const o=s/e*Math.PI*2;r.push({x:i.x+Math.cos(o)*t,y:n,z:i.z+Math.sin(o)*t})}return r}function yh(i,t,e){const n=Math.max(e.worldPerPx,1e-9),r=(e.endpointPx??12)*n,s=(e.axisPx??7)*n,o={p:null};let a=r;const l=h=>{const u=Bn(h,t);u<a&&(a=u,o.p={x:h.x,z:h.z})};for(const h of i.segments)l(h.a),l(h.b);for(const h of i.circles)l(h.c);const c=o.p;if(c)return{p:{...c},kind:"endpoint",hint:"端点",target:{...c}};if(e.directional!==!1&&e.anchor){const h=e.anchor,u=t.x-h.x,d=t.z-h.z;if(Math.abs(d)<=s&&Math.abs(u)>gi)return{p:{x:t.x,z:h.z},kind:"axis",hint:"水平"};if(Math.abs(u)<=s&&Math.abs(d)>gi)return{p:{x:h.x,z:t.z},kind:"axis",hint:"竖直"};const f=(e.angleStepDeg??15)*Math.PI/180,v=(e.angleTolDeg??3)*Math.PI/180,x=Math.hypot(u,d);if(x>gi){const _=Math.atan2(d,u),g=Math.round(_/f)*f;if(Math.abs(ex(_-g))<=v){const L=(Math.round(g*180/Math.PI)+360)%360;return{p:{x:h.x+Math.cos(g)*x,z:h.z+Math.sin(g)*x},kind:"angle",hint:`${L}°`}}}}return{p:{x:t.x,z:t.z},kind:"free",hint:""}}const ex=i=>Math.atan2(Math.sin(i),Math.cos(i)),Mh=i=>`${Math.round(i.x/De.weld)}|${Math.round(i.z/De.weld)}`,nx=i=>{let t=0;for(let e=0;e<i.length;e+=1){const n=i[e],r=i[(e+1)%i.length];t+=n.x*r.z-r.x*n.z}return t/2};function ix(i){const t=[];for(const l of i.circles){if(l.r<gi)continue;const c=Math.PI*l.r*l.r;c<vh||t.push({kind:"circle",c:{...l.c},r:l.r,area:c})}const e=new Map,n=new Map,r=(l,c)=>{e.has(l)||e.set(l,{x:c.x,z:c.z}),n.has(l)||n.set(l,new Set)};for(const l of i.segments){const c=Mh(l.a),h=Mh(l.b);c!==h&&(r(c,l.a),r(h,l.b),n.get(c).add(h),n.get(h).add(c))}let s=!0;for(;s;){s=!1;for(const[l,c]of[...n])if(c.size<=1){for(const h of c)n.get(h)?.delete(l);n.delete(l),e.delete(l),s=!0}}const o=new Map;for(const[l,c]of n){const h=e.get(l);o.set(l,[...c].sort((u,d)=>{const f=e.get(u),v=e.get(d);return Math.atan2(f.z-h.z,f.x-h.x)-Math.atan2(v.z-h.z,v.x-h.x)}))}const a=new Set;for(const[l,c]of o)for(const h of c){if(a.has(`${l}>${h}`))continue;const u=[];let d=l,f=h,v=!1;for(let _=0;_<2e4;_+=1){const g=`${d}>${f}`;if(a.has(g))break;a.add(g),u.push(e.get(d));const L=o.get(f);if(!L||L.length===0)break;const C=L.indexOf(d);if(C<0)break;const M=L[(C-1+L.length)%L.length];if(d=f,f=M,d===l&&f===h){v=!0;break}}if(!v||u.length<3)continue;const x=nx(u);x<vh||t.push({kind:"polygon",pts:u,area:x})}return t}const Jr=new Map;window.__huskSaveResult=(i,t,e)=>{const n=Jr.get(i);n&&(Jr.delete(i),e?n.reject(new Error(e)):n.resolve(t))};function rx(){const i=window.HuskNative;if(i&&typeof i.saveFile=="function")return(e,n,r)=>i.saveFile(e,n,r);const t=window.webkit?.messageHandlers?.huskNative;return t&&typeof t.postMessage=="function"?(e,n,r)=>t.postMessage({id:e,name:n,base64:r}):null}function sx(i){let t="";for(let n=0;n<i.length;n+=32768)t+=String.fromCharCode(...i.subarray(n,n+32768));return btoa(t)}async function ox(i,t){const e=rx();if(!e)return null;const n=new Uint8Array(await new Blob([t]).arrayBuffer()),r=`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;return new Promise((s,o)=>{const a=window.setTimeout(()=>{Jr.delete(r),o(new Error("原生保存超时"))},3e4);Jr.set(r,{resolve:l=>{window.clearTimeout(a),s(l)},reject:l=>{window.clearTimeout(a),o(l)}});try{e(r,i,sx(n))}catch(l){window.clearTimeout(a),Jr.delete(r),o(l instanceof Error?l:new Error(String(l)))}})}const dl={id:"default",name:"默认深灰",finish:"雾面",group:"自定义",color:4672338,roughness:.44,metalness:.14},hu=[{name:"塑料",items:[{id:"abs-gloss",name:"ABS",finish:"光面",group:"塑料",color:11871007,roughness:.18,metalness:.05},{id:"abs-matte",name:"ABS",finish:"雾面",group:"塑料",color:11348516,roughness:.62,metalness:.03},{id:"pvc-matte",name:"PVC",finish:"雾面",group:"塑料",color:12488492,roughness:.58,metalness:.05},{id:"melamine-gloss",name:"三聚氰胺",finish:"光面",group:"塑料",color:8002852,roughness:.16,metalness:.04},{id:"piano-deco",name:"钢琴装饰黑",finish:"光面",group:"塑料",color:2237995,roughness:.08,metalness:.2},{id:"piano-black",name:"钢琴黑",finish:"光面",group:"塑料",color:855826,roughness:.06,metalness:.24},{id:"pla-blue",name:"彩色 PLA",finish:"标准",group:"塑料",color:2574760,roughness:.5,metalness:.03},{id:"silicone",name:"硅胶",finish:"雾面",group:"塑料",color:4308402,roughness:.7,metalness:.02},{id:"rubber",name:"橡胶轮胎",finish:"标准",group:"塑料",color:1513756,roughness:.85,metalness:.01},{id:"carbon-gloss",name:"碳纤维",finish:"光面",group:"塑料",color:1645599,roughness:.22,metalness:.3},{id:"carbon-matte",name:"碳纤维",finish:"雾面",group:"塑料",color:1777185,roughness:.55,metalness:.22}]},{name:"金属",items:[{id:"aluminium",name:"阳极氧化铝",finish:"雾面",group:"金属",color:11975101,roughness:.38,metalness:.92},{id:"steel",name:"不锈钢",finish:"光面",group:"金属",color:13028047,roughness:.18,metalness:.95},{id:"brass",name:"黄铜",finish:"光面",group:"金属",color:11569724,roughness:.24,metalness:.9}]},{name:"木材",items:[{id:"oak",name:"漆面橡木贴皮",finish:"磨砂",group:"木材",color:9067051,roughness:.62,metalness:.02},{id:"ash-board",name:"漆面白蜡木板",finish:"磨砂",group:"木材",color:12160341,roughness:.66,metalness:.02},{id:"ash-veneer",name:"漆面白蜡木贴皮",finish:"透明涂层",group:"木材",color:12819300,roughness:.34,metalness:.03}]}];[...hu.flatMap(i=>i.items)];const Sh=[{id:"studio",name:"默认",hex:15659251,preview:"radial-gradient(circle at 50% 42%, #ffffff 0%, #e8eaee 62%, #d9dce2 100%)"},{id:"transparent",name:"透明",hex:null,preview:"conic-gradient(#e9ebee 0 25%, #ffffff 0 50%, #e9ebee 0 75%, #ffffff 0) 0 0/12px 12px, radial-gradient(circle at 50% 42%, #ffffffcc 0%, #00000000 70%)"},{id:"tinted",name:"有色",hex:14276046,preview:"linear-gradient(160deg, #e4e0d9 0%, #d9d5ce 60%, #cdc8c0 100%)"},{id:"gradient",name:"迷幻渐变",hex:15921906,preview:"linear-gradient(150deg, #f7f7f7 0%, #ebe9ee 45%, #ded9e4 100%)"},{id:"dark-studio",name:"深色工作室",hex:1776929,preview:"radial-gradient(circle at 50% 42%, #3a3e45 0%, #22252a 58%, #121417 100%)"}],ax={fov:42},bh=()=>({origin:new R,u:new R(1,0,0),v:new R(0,0,-1),normal:new R(0,1,0),tilted:!1,label:"底面 y=0"}),Js=5017087,Qs=16752451,fr=new be,da=new R(0,1,0),Eh=.18,ii=(i,t,e)=>Math.min(e,Math.max(t,i)),wt=i=>{const t=document.getElementById(i);if(!t)throw new Error(`missing #${i}`);return t},lx=(i,t,e,n,r,s)=>{const o=r-e,a=s-n,l=o*o+a*a;if(l<1e-9)return Math.hypot(i-e,t-n);const c=ii(((i-e)*o+(t-n)*a)/l,0,1);return Math.hypot(i-(e+o*c),t-(n+a*c))};class cx{vp;gestures;bodyMesh;edges;sketchLines;sketchPreview;snapMarker;planeFrame;hoverSet;selectSet;bodyGeo=null;tool="select";sketch=_h();sketchKind=null;lastSketchKind=null;anchor=null;cursor=null;snapInfo=null;downAt=null;numeric=null;extrudeState=null;pullState=null;hoverPick=null;selectedPick=null;drag="none";dragStartY=0;dragBaseHeight=0;pullStartY=0;hoverAt=0;plane=bh();planeBaseOrigin=new R;planeNudge=0;booleanMode="union";bodySelected=!1;lastDoubleTap=null;chamferState=null;history=[{mesh:null,ops:[]}];historyIndex=0;ops=[];regionCache=new Map;featureEdges=new Map;featureVertices=new Set;lastSTL=null;lastProject=null;hud=wt("hud-value");hudLabel=wt("hud-label");hudInput=wt("hud-input");chip=wt("chip");selCount=wt("sel-count");dragHandle=wt("drag-handle");dragValue=wt("drag-value");toastEl=wt("toast");assetPanel=wt("asset-panel");assetApplied=wt("asset-applied");assetAppliedName=wt("asset-applied-name");featurePanel=wt("feature-panel");featureTitle=wt("feature-title");featureProfiles=wt("feature-profiles");featureDistance=wt("feature-distance");layerDrawer=wt("layer-drawer");layerList=wt("layer-list");material=dl;environment=Sh[0];sketchVisible=!0;hudUnit=wt("hud-unit");sketchDock=wt("sketch-dock");sketchHint=wt("sketch-hint");hoverChip=wt("hover-chip");hoverChipText=wt("hover-chip-text");toolChip=wt("tool-chip");toolChipLabel=wt("tool-chip-label");toolChipKey=wt("tool-chip-key");actionBar=wt("action-bar");actionName=wt("action-name");actionGlyph=wt("action-glyph");actionNumber=wt("action-number");actionUnit=wt("action-unit");boolUnion=wt("bool-union");boolSubtract=wt("bool-subtract");boolUnionText=wt("bool-union-text");boolSubtractText=wt("bool-subtract-text");boolToggle=wt("bool-toggle");cube=wt("viewcube");actionMode=null;pointer={x:0,y:0};cubeRotation="";cubeView;hudHandlers={};hudTyped=!1;toastTimer=0;constructor(t){this.vp=new N0(t);const e=new sl({color:4672338,roughness:.44,metalness:.14,side:In,envMapIntensity:.35});this.bodyMesh=new qe(fr,e),this.bodyMesh.visible=!1,this.vp.scene.add(this.bodyMesh),this.edges=new uo(fr,new ri({color:2303531,transparent:!0,opacity:.55})),this.edges.visible=!1,this.vp.scene.add(this.edges),this.sketchLines=new uo(fr,new ri({color:4025343,transparent:!0,opacity:1})),this.sketchLines.visible=!1,this.vp.scene.add(this.sketchLines),this.sketchPreview=new jr(new be,new ri({color:3364351,transparent:!0,opacity:1})),this.sketchPreview.visible=!1,this.vp.scene.add(this.sketchPreview),this.snapMarker=new bc(new be,new tl({color:16761963,size:8,sizeAttenuation:!1,depthTest:!1})),this.snapMarker.renderOrder=8,this.snapMarker.visible=!1,this.vp.scene.add(this.snapMarker),this.planeFrame=new jr(new be,new ri({color:7305868,transparent:!0,opacity:.55})),this.planeFrame.visible=!1,this.vp.scene.add(this.planeFrame),this.hoverSet=this.createHighlightSet(.4,4,10338544,4031720),this.selectSet=this.createHighlightSet(.55,6,9417962,2056144),this.gestures=new J0(this.vp.renderer.domElement,this.vp,{pointerDown:r=>this.onPointerDown(r),pointerMove:r=>this.onPointerMove(r),pointerUp:r=>this.onPointerUp(r),cancelDrag:()=>this.cancelPending(),doubleTap:(r,s,o)=>this.onDoubleTap(r,s,o)}),this.bindUI(),this.initPanels(),this.refreshToolbar(),this.refreshHistory(),this.vp.setLeftDrag("rotate"),this.toast(`内核 ${ua()} · 内部单位 m / 显示 mm`,"info");const n=()=>{this.syncViewCube(),requestAnimationFrame(n)};requestAnimationFrame(n)}createHighlightSet(t,e,n,r){const s=new qe(fr,new lo({color:n,transparent:!0,opacity:t,depthWrite:!1,side:In}));s.renderOrder=4,s.visible=!1,this.vp.scene.add(s);const o=new jr(new be,new ri({color:r}));o.renderOrder=6,o.visible=!1,this.vp.scene.add(o);const a=new Gf(new be,new ri({color:r,transparent:!0,opacity:.95}));a.renderOrder=7,a.visible=!1,this.vp.scene.add(a);const l=new bc(new be,new tl({color:r,size:e,sizeAttenuation:!1,depthTest:!1}));return l.renderOrder=7,l.visible=!1,this.vp.scene.add(l),{face:s,edge:o,outline:a,point:l}}regionGeometry(t,e){const r=this.bodyGeo.attributes.position.array,s=new Float32Array(t.triIndices.length*9);let o=0;for(const l of t.triIndices){const c=l*9;for(let h=0;h<9;h+=3)s[o]=r[c+h]+t.normal.x*e,s[o+1]=r[c+h+1]+t.normal.y*e,s[o+2]=r[c+h+2]+t.normal.z*e,o+=3}const a=new be;return a.setAttribute("position",new an(s,3)),a}applyPickVisual(t,e,n){if(e.face.visible=!1,e.edge.visible=!1,e.outline.visible=!1,e.point.visible=!1,!!t)if(t.kind==="face")e.face.geometry.dispose(),e.face.geometry=this.regionGeometry(t.region,n),e.face.visible=!0,e.outline.geometry.dispose(),e.outline.geometry=new be().setFromPoints(t.region.loop.map(r=>r.clone().addScaledVector(t.region.normal,n*1.4))),e.outline.visible=!0;else if(t.kind==="edge")e.edge.geometry.dispose(),e.edge.geometry=new be().setFromPoints([t.a,t.b]),e.edge.visible=!0;else{const r=t.point.clone().addScaledVector(da,2e-5);e.point.geometry.dispose(),e.point.geometry=new be().setFromPoints([r]),e.point.visible=!0}}pickLabel(t){return t.kind==="vertex"?"顶点":t.kind==="edge"?`边 ${on(Se(t.a.distanceTo(t.b)))}mm`:`面 ${(t.region.area*1e6).toFixed(2)}mm² · ${t.region.triIndices.length} 三角合并`}setHover(t){this.hoverPick=t,this.applyPickVisual(t,this.hoverSet,4e-5),this.updateChip(),this.updateHoverChip(t)}updateHoverChip(t){if(!t){this.hoverChip.classList.add("hidden");return}this.hoverChipText.textContent=t.kind==="face"?`面 · ${(t.region.area*1e6).toFixed(1)} mm²`:t.kind==="edge"?`边 · ${on(Se(t.a.distanceTo(t.b)))} mm`:"顶点",this.hoverChip.classList.remove("hidden"),this.placeHoverChip()}placeHoverChip(){if(this.hoverChip.classList.contains("hidden"))return;const t=this.hoverChip.getBoundingClientRect(),e=ii(this.pointer.x+18,8,window.innerWidth-t.width-8),n=ii(this.pointer.y-t.height-12,8,window.innerHeight-t.height-8);this.hoverChip.style.left=`${e}px`,this.hoverChip.style.top=`${n}px`}setSelection(t){this.selectedPick=t,t&&this.clearBodySelection(),this.applyPickVisual(t,this.selectSet,6e-5),this.updateChip()}updateChip(){if(this.updateSelCount(),this.bodySelected){this.chip.textContent="选中 实体（双指双击）",this.chip.classList.remove("hidden");return}const t=this.selectedPick??this.hoverPick;if(!t){this.chip.classList.add("hidden");return}this.chip.textContent=`${this.selectedPick?"选中":"悬停"} ${this.pickLabel(t)}`,this.chip.classList.remove("hidden")}updateSelCount(){if(this.bodySelected){this.selCount.textContent="1 实体",this.selCount.classList.remove("hidden");return}if(!this.selectedPick){this.selCount.classList.add("hidden");return}const t=this.selectedPick.kind==="vertex"?"顶点":this.selectedPick.kind==="edge"?"边":"面";this.selCount.textContent=`1 ${t}`,this.selCount.classList.remove("hidden")}syncDragHandle(){const t=this.actionMode!==null;if(this.dragHandle.classList.toggle("hidden",!t),!t)return;this.dragValue.textContent=this.hudInput.value||this.actionNumber.textContent||"0";const e=ii(this.pointer.x+14,8,window.innerWidth-46),n=ii(this.pointer.y-26,8,window.innerHeight-62);this.dragHandle.style.left=`${e}px`,this.dragHandle.style.top=`${n}px`}bindUI(){wt("tool-select").addEventListener("click",()=>this.setTool("select")),wt("tool-line").addEventListener("click",()=>this.setTool("line")),wt("tool-rect").addEventListener("click",()=>this.setTool("rect")),wt("tool-circle").addEventListener("click",()=>this.setTool("circle")),wt("tool-extrude").addEventListener("click",()=>this.setTool("extrude")),wt("tool-pushpull").addEventListener("click",()=>this.setTool("pushpull")),wt("sketch-done").addEventListener("click",()=>this.finishSketch()),wt("sketch-cancel").addEventListener("click",()=>this.cancelSketch()),wt("tool-delete").addEventListener("click",()=>this.deleteBody()),wt("tool-chamfer").addEventListener("click",()=>this.setTool("chamfer")),wt("tool-plane").addEventListener("click",()=>this.setTool("plane")),wt("bool-union").addEventListener("click",()=>this.onActionBoolean("union")),wt("bool-subtract").addEventListener("click",()=>this.onActionBoolean("subtract")),wt("tool-undo").addEventListener("click",()=>this.undo()),wt("tool-redo").addEventListener("click",()=>this.redo()),wt("action-done").addEventListener("click",()=>this.hudHandlers.commit?.()),wt("action-cancel").addEventListener("click",()=>this.hudHandlers.cancel?.()),wt("action-plus").addEventListener("click",()=>this.nudgeAction(1)),wt("action-minus").addEventListener("click",()=>this.nudgeAction(-1)),wt("action-value").addEventListener("click",()=>this.focusHud()),wt("btn-export").addEventListener("click",()=>void this.exportSTL()),wt("btn-save").addEventListener("click",()=>void this.saveProject()),wt("btn-open").addEventListener("click",()=>wt("file-input").click()),wt("file-input").addEventListener("change",t=>{const e=t.target,n=e.files?.[0];n&&this.loadProject(n),e.value=""}),wt("btn-projection").addEventListener("click",()=>{const t=this.vp.projection==="persp"?"ortho":"persp";this.vp.setProjection(t),wt("btn-projection").textContent=t==="persp"?"透视":"正交"}),document.querySelectorAll(".face[data-view]").forEach(t=>{t.addEventListener("click",()=>this.vp.setView(t.dataset.view))}),this.vp.renderer.domElement.addEventListener("pointerleave",()=>{this.setHover(null)}),this.vp.controls.addEventListener("change",()=>this.syncViewCube()),this.hudInput.addEventListener("input",()=>{this.hudTyped=!0,this.hudHandlers.input?.(this.hudInput.value)}),this.hudInput.addEventListener("keydown",t=>{t.stopPropagation(),t.key==="Enter"?(t.preventDefault(),this.hudHandlers.commit?.()):t.key==="Escape"&&(t.preventDefault(),this.hudHandlers.cancel?.())}),window.addEventListener("keydown",t=>{const e=t.target?.tagName;if(e==="INPUT"||e==="TEXTAREA")return;if((t.metaKey||t.ctrlKey)&&t.key.toLowerCase()==="z"){t.preventDefault(),t.shiftKey?this.redo():this.undo();return}switch(t.key.toLowerCase()){case"v":this.setTool("select");break;case"l":this.setTool("line");break;case"r":this.setTool("rect");break;case"c":this.setTool("circle");break;case"e":this.setTool("extrude");break;case"p":this.setTool("pushpull");break;case"k":this.setTool("chamfer");break;case"b":this.setTool("plane");break;case"enter":this.isSketchTool()&&(t.preventDefault(),this.finishSketch());break;case"delete":case"backspace":t.preventDefault(),this.deleteBody();break;case"escape":t.preventDefault(),this.cancelPending(),this.cancelSketch(),this.setSelection(null);break}})}initPanels(){wt("rail-materials").addEventListener("click",()=>this.toggleAsset("material")),wt("rail-camera").addEventListener("click",()=>this.toggleAsset("camera")),wt("rail-layers").addEventListener("click",()=>this.toggleLayers()),wt("feature-plus").addEventListener("click",()=>this.nudgeAction(1)),wt("feature-minus").addEventListener("click",()=>this.nudgeAction(-1)),document.querySelectorAll(".asset-tab").forEach(l=>{l.addEventListener("click",()=>this.showAssetTab(l.dataset.tab))}),wt("asset-search-input").addEventListener("input",l=>{this.filterMaterials(l.target.value.trim().toLowerCase())}),[["auto","result-auto"],["add","result-add"],["cut","result-cut"]].forEach(([l,c])=>{wt(c).addEventListener("click",()=>this.setResultMode(l))}),this.buildMaterialCards(),this.buildEnvCards(),this.buildLayerRows();const e=wt("cam-fov"),n=wt("cam-fov-value");e.value=String(ax.fov),e.addEventListener("input",()=>{n.textContent=`${e.value}°`,this.vp.setFov(Number(e.value))});const r=wt("cam-aperture"),s=wt("cam-aperture-value");r.addEventListener("input",()=>{s.textContent=`ƒ${r.value}`});const o=wt("cam-blur"),a=wt("cam-blur-value");o.addEventListener("input",()=>{a.textContent=Number(o.value).toFixed(1)}),this.refreshMaterialSelection(),this.assetAppliedName.textContent=this.material.name}toggleAsset(t){if(!this.assetPanel.classList.contains("hidden")){this.closeAssetPanel();return}this.assetPanel.classList.remove("hidden"),document.body.classList.add("asset-open"),this.showAssetTab(t)}closeAssetPanel(){this.assetPanel.classList.add("hidden"),document.body.classList.remove("asset-open")}showAssetTab(t){document.querySelectorAll(".asset-tab").forEach(e=>{e.classList.toggle("active",e.dataset.tab===t)}),wt("asset-material").classList.toggle("hidden",t!=="material"),wt("asset-env").classList.toggle("hidden",t!=="env"),wt("asset-camera").classList.toggle("hidden",t!=="camera"),wt("asset-search").classList.toggle("hidden",t==="camera"),this.assetApplied.classList.toggle("hidden",!this.bodyGeo)}sphereStyle(t){const e=(r,s)=>{const o=Math.round((t>>16&255)*(1-s)+r*s),a=Math.round((t>>8&255)*(1-s)+r*s),l=Math.round((t&255)*(1-s)+r*s);return`rgb(${o}, ${a}, ${l})`};return`background: ${`radial-gradient(circle at 34% 26%, ${e(255,.62)} 0%, ${e(255,.24)} 16%, ${e(0,.02)} 52%, ${e(0,.55)} 100%)`}; background-color: #fff;`}buildMaterialCards(){wt("asset-custom").appendChild(this.matCard(dl));const e=wt("asset-groups");hu.forEach(n=>{const r=document.createElement("div");r.className="mat-group-title",r.innerHTML=`<span>${n.name}</span><span>⌄</span>`;const s=document.createElement("div");s.className="mat-grid",n.items.forEach(o=>s.appendChild(this.matCard(o))),e.appendChild(r),e.appendChild(s)})}matCard(t){const e=document.createElement("button");return e.className="mat-card",e.dataset.material=t.id,e.dataset.search=`${t.finish}${t.name}${t.group}`.toLowerCase(),e.innerHTML=`
      <span class="mat-sphere" style="${this.sphereStyle(t.color)}"></span>
      <span class="mat-meta">
        <span class="mat-finish">${t.finish}</span>
        <span class="mat-name">${t.name}</span>
      </span>`,e.addEventListener("click",()=>this.applyMaterial(t)),e}filterMaterials(t){document.querySelectorAll(".mat-card").forEach(e=>{const n=!t||(e.dataset.search??"").includes(t);e.style.display=n?"":"none"})}refreshMaterialSelection(){document.querySelectorAll(".mat-card").forEach(t=>{t.classList.toggle("selected",t.dataset.material===this.material.id)})}applyMaterial(t){this.material=t,this.applyBodySelectionVisual(),this.refreshMaterialSelection(),this.assetAppliedName.textContent=t.name,this.assetApplied.classList.toggle("hidden",this.assetPanel.classList.contains("hidden")),this.toast(`已应用材质：${t.finish} ${t.name}`,"info")}buildEnvCards(){const t=wt("asset-env-list");Sh.forEach(e=>{const n=document.createElement("button");n.className="env-card",n.dataset.env=e.id;const r=e.hex===null?"#FFFFFF · 透明":`#${e.hex.toString(16).toUpperCase().padStart(6,"0")}`;n.innerHTML=`
        <span class="env-art" style="position:absolute;inset:0;background:${e.preview};background-size:cover;"></span>
        <span class="env-card-label">${e.name}<span class="env-card-hex">${r}</span></span>
        <span class="env-card-gear" aria-hidden="true">⚙</span>`,n.addEventListener("click",()=>this.applyEnvironment(e)),t.appendChild(n)}),this.refreshEnvSelection()}refreshEnvSelection(){document.querySelectorAll(".env-card").forEach(t=>{t.classList.toggle("selected",t.dataset.env===this.environment.id)})}applyEnvironment(t){this.environment=t,this.vp.setBackground(t.hex),this.refreshEnvSelection(),this.toast(`已切换环境：${t.name}`,"info")}buildLayerRows(){[{name:"实体 01",kind:"body",icon:'<path d="M4.4 8 12 4l7.6 4v8L12 20l-7.6-4V8Z" /><path d="M4.4 8 12 12l7.6-4M12 12v8" />'},{name:"绘制草图 01",kind:"sketch",icon:'<path d="M4.5 19.5 19 5" /><circle cx="4.6" cy="19.4" r="1.4" /><circle cx="18.9" cy="5.1" r="1.4" />'}].forEach(e=>{const n=document.createElement("div");n.className="layer-row",n.innerHTML=`
        <svg viewBox="0 0 24 24">${e.icon}</svg>
        <span>${e.name}</span>
        <button class="layer-eye" data-kind="${e.kind}" aria-label="切换可见性">
          <svg viewBox="0 0 24 24"><path d="M2.8 12s3.4-5.6 9.2-5.6S21.2 12 21.2 12s-3.4 5.6-9.2 5.6S2.8 12 2.8 12Z" /><circle cx="12" cy="12" r="2.4" /></svg>
        </button>`,n.querySelector(".layer-eye").addEventListener("click",r=>{const s=r.currentTarget.closest(".layer-row");if(r.currentTarget.dataset.kind==="sketch")this.sketchVisible=!this.sketchVisible,this.redrawSketch(),s.classList.toggle("hidden-layer",!this.sketchVisible),this.toast(this.sketchVisible?"显示草图":"隐藏草图","info");else{const a=this.bodyMesh.visible;this.bodyMesh.visible=!a,this.edges.visible=!a&&this.bodyGeo!==null,this.bodyMesh.userData.hidden=a,s.classList.toggle("hidden-layer",a),this.toast(a?"隐藏实体":"显示实体","info")}}),this.layerList.appendChild(n)})}toggleLayers(){const t=this.layerDrawer.classList.toggle("hidden");wt("rail-layers").style.color=t?"":"var(--accent)"}setResultMode(t){const e={auto:"union",add:"union",cut:"subtract"};this.setBooleanMode(e[t]),["auto","add","cut"].forEach(n=>{wt(n==="auto"?"result-auto":n==="add"?"result-add":"result-cut").classList.toggle("active",n===t)})}syncFeaturePanel(){const t=this.actionMode==="extrude"||this.actionMode==="pull";if(this.featurePanel.classList.toggle("hidden",!t),!t)return;const e=this.actionMode==="extrude";this.featureTitle.textContent=e?"拉伸":"推拉面";const n=e?this.extrudeState?.profiles.length??0:this.pullState?1:0;this.featureProfiles.textContent=`${n} 个面 ×`,this.featureDistance.textContent=`${this.hudInput.value||"0"} 毫米`}refreshToolbar(){document.querySelectorAll(".tool[data-tool]").forEach(t=>{t.classList.toggle("active",t.dataset.tool===this.tool)}),wt("tool-delete").disabled=!this.bodyGeo}updateToolChip(){const e={line:{label:"直线",key:"L"},rect:{label:"矩形",key:"R"},circle:{label:"圆",key:"C"},plane:{label:"草图平面",key:"B"},extrude:{label:"拉伸",key:"E"},pushpull:{label:"推拉面",key:"P"},chamfer:{label:"倒角",key:"K"}}[this.tool];if(!e){this.toolChip.classList.add("hidden");return}this.toolChipLabel.textContent=e.label,this.toolChipKey.textContent=e.key,this.toolChip.classList.remove("hidden")}setTool(t){if(t===this.tool){this.isSketchTool()&&(this.anchor=null,this.cursor=null,this.numeric=null,this.hideHud(),this.redrawSketch());return}this.abortPending(),this.setSelection(null),this.setHover(null),this.tool=t,this.sketchKind=this.isSketchTool()?t:null,this.anchor=null,this.cursor=null,this.snapInfo=null,this.numeric=null,this.hideHud(),this.refreshToolbar(),this.updateToolChip(),this.vp.setLeftDrag(t==="select"?"rotate":"none"),this.vp.renderer.domElement.style.cursor=t==="select"?"default":"crosshair",this.redrawSketch(),this.refreshPlaneFrame(),this.refreshSketchDock(),t==="extrude"&&this.finishSketch(),t==="plane"&&this.toast("点一个实体面作为草图基准面（点空白回到 y=0）","info"),t==="chamfer"&&this.toast("点一条特征边，再输倒角距离","info")}isSketchTool(){return this.tool==="line"||this.tool==="rect"||this.tool==="circle"}loops(){return ix(this.sketch)}refreshSketchDock(){const t=this.sketch.segments.length>0||this.sketch.circles.length>0,e=this.actionMode===null&&(this.isSketchTool()||t);if(this.sketchDock.classList.toggle("hidden",!e),!e)return;const n=this.loops().length;this.sketchHint.textContent=n?`已闭合 ${n} 个轮廓 · 可拉伸`:t?"草图 · 需要闭合轮廓":"草图 · 点两点或拖拽"}showAction(t){this.actionMode=t;const e={extrude:{name:"拉伸",tool:"extrude"},pull:{name:"推拉面",tool:"pushpull"},chamfer:{name:"倒角",tool:"chamfer"}}[t];this.actionName.textContent=e.name;const n=document.querySelector(`.tool[data-tool="${e.tool}"] svg`);this.actionGlyph.innerHTML=n?n.outerHTML:"",this.boolToggle.classList.toggle("hidden",t==="chamfer"),t==="pull"?(this.boolUnionText.textContent="加料",this.boolSubtractText.textContent="挖料"):(this.boolUnionText.textContent="相加",this.boolSubtractText.textContent="减少"),this.actionBar.classList.remove("hidden"),this.syncActionDistance(),this.syncActionBoolean(),this.refreshSketchDock(),this.syncFeaturePanel(),this.syncDragHandle()}hideAction(){this.actionMode!==null&&(this.actionMode=null,this.actionBar.classList.add("hidden"),this.featurePanel.classList.add("hidden"),this.refreshSketchDock(),this.syncDragHandle())}syncActionDistance(){this.actionMode!==null&&(this.actionNumber.textContent=this.hudInput.value||"0",this.actionUnit.textContent=this.hudUnit.textContent||"mm",this.featureDistance.textContent=`${this.hudInput.value||"0"} 毫米`,this.syncDragHandle())}syncActionBoolean(){if(this.actionMode===null)return;const t=this.actionMode==="pull"?(this.pullState?.distance??0)<0:this.booleanMode==="subtract";this.boolUnion.classList.toggle("active",!t),this.boolSubtract.classList.toggle("active",t)}onActionBoolean(t){if(this.actionMode==="pull"){const e=this.pullState;if(!e)return;const n=Math.abs(e.distance)||zt(5);this.setPullDistance(t==="union"?n:-n,!1);return}this.setBooleanMode(t)}nudgeAction(t){if(this.actionMode===null)return;const e=Number.parseFloat(this.hudInput.value),n=Number.isFinite(e)?e:0,r=Math.round((n+t)*100)/100;this.hudInput.value=String(r),this.hudTyped=!1,this.hudHandlers.input?.(String(r)),this.syncActionDistance()}syncViewCube(){const t=this.vp.cameraState(),e=t.polar*180/Math.PI-90,n=-t.azimuth*180/Math.PI,r=`rotateX(${e.toFixed(1)}deg) rotateY(${n.toFixed(1)}deg)`;r!==this.cubeRotation&&(this.cubeRotation=r,this.cube.style.transform=r);let s=null;if(t.polar<.12)s="top";else if(t.polar>Math.PI-.12)s="bottom";else{const o=(t.azimuth*180/Math.PI+360)%360;o<8||o>352?s="front":Math.abs(o-180)<8?s="back":Math.abs(o-90)<8?s="right":Math.abs(o-270)<8&&(s="left")}s!==this.cubeView&&(this.cubeView=s,document.querySelectorAll(".face[data-view]").forEach(o=>{o.classList.toggle("active",o.dataset.view===s)}))}makeProjector(){const t=this.vp.camera;t.updateMatrixWorld();const e=this.vp.renderer.domElement.getBoundingClientRect(),n=new Ae().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),r=new R;return(s,o,a)=>(r.set(s,o,a).applyMatrix4(n),{x:e.left+(r.x+1)/2*e.width,y:e.top+(1-r.y)/2*e.height})}nearestVertexInRegion(t,e,n){const r=this.bodyGeo?.attributes.position.array;if(!r)return null;const s=this.makeProjector(),o=new Set;let a=null,l=De.pickRadiusPx;for(const c of n.triIndices)for(let h=0;h<3;h+=1){const u=c*9+h*3,d=An(r[u],r[u+1],r[u+2]);if(o.has(d)||!this.featureVertices.has(d))continue;o.add(d);const f=s(r[u],r[u+1],r[u+2]),v=Math.hypot(f.x-t,f.y-e);v<l&&(l=v,a=new R(r[u],r[u+1],r[u+2]))}return a}nearestFeatureEdge(t,e,n){const r=this.bodyGeo?.attributes.position.array;if(!r)return null;const s=this.makeProjector(),o=new Set;let a=null,l=De.pickRadiusPx;for(const c of n.triIndices)for(let h=0;h<3;h+=1){const u=c*9+h*3,d=c*9+(h+1)%3*3,f=An(r[u],r[u+1],r[u+2]),v=An(r[d],r[d+1],r[d+2]),x=f<v?`${f}~${v}`:`${v}~${f}`;if(o.has(x))continue;o.add(x);const _=this.featureEdges.get(x);if(!_)continue;const g=s(_.a.x,_.a.y,_.a.z),L=s(_.b.x,_.b.y,_.b.z),C=lx(t,e,g.x,g.y,L.x,L.y);C<l&&(l=C,a=_)}return a}pickEntity(t,e){const n=this.pickFace(t,e);if(!n)return null;const r=this.nearestVertexInRegion(t,e,n);if(r)return{kind:"vertex",point:r};const s=this.nearestFeatureEdge(t,e,n);return s?{kind:"edge",a:s.a,b:s.b}:{kind:"face",region:n}}pickFace(t,e){if(!this.bodyGeo)return null;const n=this.vp.pick(this.bodyMesh,t,e);if(!n.length)return null;const r=n[0].faceIndex??-1;if(r<0)return null;let s=this.regionCache.get(r);return s===void 0&&(s=Xr(this.bodyGeo,r),this.regionCache.set(r,s)),s}onPointerDown(t){if(t.button!==0)return;this.pointer={x:t.clientX,y:t.clientY};const e=this.vp.renderer.domElement;if(this.isSketchTool()){const n=this.rayToPlane(t.clientX,t.clientY);if(!n)return;const r=this.snapSketch(n);if(this.cursor=r.p,this.snapInfo=r,this.anchor){this.commitSketchEntity();return}this.downAt={x:t.clientX,y:t.clientY},this.drag="sketch",this.vp.controls.enabled=!1,e.setPointerCapture(t.pointerId),this.anchor={...r.p},this.numeric=null,this.redrawSketch(),this.showSketchHud();return}if(this.tool==="plane"){const n=this.pickFace(t.clientX,t.clientY);if(!n){this.plane=bh(),this.clearSketch(),this.refreshPlaneFrame(),this.hideHud(),this.toast("基准面：默认底面 y=0","info");return}this.setPlaneFromRegion(n);return}if(this.tool==="chamfer"){const n=this.selectedPick?.kind==="edge"?this.selectedPick:this.pickEntity(t.clientX,t.clientY);if(!n||n.kind!=="edge"){this.toast("倒角需要一条特征边：先点边（顶点 > 边 > 面 优先级）","warn");return}this.setSelection(n),this.beginChamfer(n.a,n.b);return}if(this.tool==="extrude"){if(!this.extrudeState)return;this.drag="height",this.dragStartY=t.clientY,this.dragBaseHeight=this.extrudeState.height,e.setPointerCapture(t.pointerId);return}if(this.tool==="pushpull"){const n=this.pickEntity(t.clientX,t.clientY);if(!n){this.setSelection(null);return}if(n.kind!=="face"){this.setSelection(n),this.toast("顶点 / 边暂不支持推拉（首版仅面，见 README）","warn");return}this.beginPull(n.region),this.drag="pull",this.pullStartY=t.clientY,e.setPointerCapture(t.pointerId);return}this.setSelection(this.pickEntity(t.clientX,t.clientY))}onPointerMove(t){if(this.pointer={x:t.clientX,y:t.clientY},this.placeHoverChip(),this.syncDragHandle(),this.drag==="sketch"&&this.anchor){const n=this.rayToPlane(t.clientX,t.clientY);if(!n)return;const r=this.snapSketch(n);this.cursor=r.p,this.snapInfo=r,this.redrawSketch(),this.syncSketchHud();return}if(this.drag==="height"&&this.extrudeState){this.setExtrudeHeight(this.dragBaseHeight+zt((this.dragStartY-t.clientY)*Eh),!0);return}if(this.drag==="pull"&&this.pullState){this.setPullDistance(zt((this.pullStartY-t.clientY)*Eh),!0);return}if(this.isSketchTool()&&this.anchor&&this.drag==="none"){const n=performance.now();if(n-this.hoverAt<16)return;this.hoverAt=n;const r=this.rayToPlane(t.clientX,t.clientY);if(!r)return;const s=this.snapSketch(r);this.cursor=s.p,this.snapInfo=s,this.redrawSketch(),this.syncSketchHud();return}if(this.tool==="extrude")return;const e=performance.now();e-this.hoverAt<45||(this.hoverAt=e,this.setHover(this.pickEntity(t.clientX,t.clientY)))}onPointerUp(t){if(this.drag==="sketch"){this.vp.controls.enabled=!0,this.drag="none";const e=this.downAt;this.downAt=null,(e?Math.abs(t.clientX-e.x)+Math.abs(t.clientY-e.y)>4:!1)&&this.commitSketchEntity();return}if(this.drag==="height"){this.drag="none",this.commitExtrude();return}this.drag==="pull"&&(this.drag="none",this.commitPull())}onDoubleTap(t,e,n){if(this.lastDoubleTap={x:t,y:e,fingers:n},n>=2){this.selectBody();return}this.clearBodySelection();const r=this.pickEntity(t,e);this.setSelection(r),this.toast(r?`已选中 ${this.pickLabel(r)}`:"这里没有可选对象",r?"info":"warn")}worldPerPx(){const t=this.vp.renderer.domElement.clientHeight||window.innerHeight||1;if(this.vp.projection==="ortho"){const n=this.vp.camera;return(n.top-n.bottom)/n.zoom/t}return 2*this.vp.camera.position.distanceTo(this.vp.controls.target)*Math.tan(this.vp.perspCamera.fov*Math.PI/360)/t}snapSketch(t){const e=this.sketchKind;return yh(this.sketch,t,{anchor:this.anchor,worldPerPx:this.worldPerPx(),directional:e==="line",endpointPx:12,axisPx:7,angleStepDeg:15,angleTolDeg:3})}planePoint(t,e=2e-5){return this.plane.origin.clone().addScaledVector(this.plane.u,t.x).addScaledVector(this.plane.v,t.z).addScaledVector(this.plane.normal,e)}planeLocal(t){const e=t.clone().sub(this.plane.origin);return{x:e.dot(this.plane.u),z:e.dot(this.plane.v)}}rayToPlane(t,e){const n=this.vp.pointOnPlane(t,e,this.plane.origin,this.plane.normal);return n?this.planeLocal(n):null}planeMatrix(){const t=new Ae().makeBasis(this.plane.u,this.plane.normal,this.plane.v.clone().negate());return t.setPosition(this.plane.origin),t}prismOnPlane(t,e,n){const r=t.kind==="rect"?{kind:"rect",x0:t.x0,x1:t.x1,z0:-t.z1,z1:-t.z0}:t.kind==="circle"?{kind:"circle",cx:t.cx,cz:-t.cz,r:t.r}:{kind:"polygon",pts:t.pts.map(o=>({x:o.x,z:-o.z}))},s=ch(r,e);return n<0&&s.translate(0,-Math.abs(e),0),s.applyMatrix4(this.planeMatrix()),s}effectivePoint(){const t=this.anchor,e=this.cursor;if(!t)return null;const n=this.numeric;if(!n)return e??{...t};if(this.sketchKind==="line"){const r=e?{x:e.x-t.x,z:e.z-t.z}:{x:1,z:0},s=Math.hypot(r.x,r.z)||1,o=n.len??s;return{x:t.x+r.x/s*o,z:t.z+r.z/s*o}}if(this.sketchKind==="rect"){const r=e&&e.x<t.x?-1:1,s=e&&e.z<t.z?-1:1,o=n.w??(e?Math.abs(e.x-t.x):0),a=n.h??(e?Math.abs(e.z-t.z):o);return{x:t.x+r*o,z:t.z+s*a}}if(this.sketchKind==="circle"){const r=n.d??(e?Bn(e,t):0);return{x:t.x+r,z:t.z}}return e}redrawSketch(){const t=[];for(const s of this.sketch.segments)t.push(this.planePoint(s.a),this.planePoint(s.b));for(const s of this.sketch.circles){const o=xh(s.c,s.r,96);for(let a=0;a<o.length;a+=1){const l=o[a],c=o[(a+1)%o.length];t.push(this.planePoint({x:l.x,z:l.z}),this.planePoint({x:c.x,z:c.z}))}}this.sketchLines.geometry.dispose(),this.sketchLines.geometry=new be().setFromPoints(t),this.sketchLines.visible=this.sketchVisible&&t.length>0;const e=[],n=this.anchor,r=this.effectivePoint();if(n&&r&&this.sketchKind){const s=this.sketchKind==="line"?[n,r]:this.sketchKind==="rect"?[{x:n.x,z:n.z},{x:r.x,z:n.z},{x:r.x,z:r.z},{x:n.x,z:r.z},{x:n.x,z:n.z}]:[...xh(n,Math.max(Bn(n,r),De.weld),96).map(o=>({x:o.x,z:o.z})),{x:n.x+Math.max(Bn(n,r),De.weld),z:n.z}];for(const o of s)e.push(this.planePoint(o))}this.sketchPreview.geometry.dispose(),this.sketchPreview.geometry=new be().setFromPoints(e),this.sketchPreview.visible=e.length>1,this.snapInfo&&this.snapInfo.kind!=="free"&&this.cursor?(this.snapMarker.geometry.dispose(),this.snapMarker.geometry=new be().setFromPoints([this.planePoint(this.snapInfo.p,3e-5)]),this.snapMarker.visible=!0):this.snapMarker.visible=!1}showSketchHud(){const t=this.sketchKind,e=this.effectivePoint(),n=this.anchor;if(!(!t||!n||!e)){if(t==="line"){const r=Bn(n,e);this.showHud({label:"长度",value:on(Se(r)),unit:"mm",onInput:s=>this.setNumericLength(s),onCommit:()=>this.commitSketchEntity(),onCancel:()=>this.dropAnchor()})}else if(t==="rect"){const r=Math.abs(e.x-n.x),s=Math.abs(e.z-n.z);this.showHud({label:"宽 × 高",value:`${on(Se(r))}×${on(Se(s))}`,unit:"mm",numeric:!1,onInput:o=>this.setNumericRect(o),onCommit:()=>this.commitSketchEntity(),onCancel:()=>this.dropAnchor()})}else{const r=Bn(n,e)*2;this.showHud({label:"直径",value:on(Se(r)),unit:"mm",onInput:s=>this.setNumericCircle(s),onCommit:()=>this.commitSketchEntity(),onCancel:()=>this.dropAnchor()})}this.focusHud()}}syncSketchHud(){if(this.hud.classList.contains("hidden")||this.hudTyped)return;const t=this.anchor,e=this.effectivePoint();!t||!e||(this.sketchKind==="line"?this.hudInput.value=on(Se(Bn(t,e))):this.sketchKind==="rect"?this.hudInput.value=`${on(Se(Math.abs(e.x-t.x)))}×${on(Se(Math.abs(e.z-t.z)))}`:this.hudInput.value=on(Se(Bn(t,e)*2)))}setNumericLength(t){const e=Number.parseFloat(t);!Number.isFinite(e)||e<=0||(this.numeric={len:zt(e)},this.redrawSketch())}setNumericRect(t){const e=t.trim().match(/^(\d+(?:\.\d+)?)\s*(?:[x×*,]\s*(\d+(?:\.\d+)?))?$/i);if(!e)return;const n=zt(Number.parseFloat(e[1])),r=e[2]?zt(Number.parseFloat(e[2])):n;!(n>0)||!(r>0)||(this.numeric={w:n,h:r},this.redrawSketch())}setNumericCircle(t){const e=t.trim(),n=e.match(/^[rR]\s*(\d+(?:\.\d+)?)$/),r=e.match(/^[ØødD]?\s*(\d+(?:\.\d+)?)$/);let s=null;n?s=zt(Number.parseFloat(n[1])):r&&(s=zt(Number.parseFloat(r[1]))/2),!(s===null||!(s>0))&&(this.numeric={d:s},this.redrawSketch())}dropAnchor(){this.anchor=null,this.cursor=null,this.numeric=null,this.snapInfo=null,this.hideHud(),this.redrawSketch()}commitSketchEntity(){const t=this.sketchKind,e=this.anchor,n=this.effectivePoint();if(this.numeric=null,!t||!e||!n)return;let r=0;if(t==="line"?(r=ul(this.sketch,e,n)?1:0,r&&(this.lastSketchKind="line",this.anchor={...n},this.cursor={...n})):t==="rect"?(r=Q0(this.sketch,e,n),r&&(this.lastSketchKind="rect",this.anchor=null,this.cursor=null)):tx(this.sketch,e,Bn(e,n))&&(r=1,this.lastSketchKind="circle",this.anchor=null,this.cursor=null),!r){this.toast("图元太小或重复","warn"),this.dropAnchor();return}this.snapInfo=null,this.redrawSketch(),this.refreshSketchDock();const s=this.loops();if(s.length===1){this.finishSketch();return}this.anchor?this.showSketchHud():(this.hideHud(),s.length>1&&this.toast(`已有 ${s.length} 个闭合轮廓 · Enter 或「完成」拉伸`,"info"))}finishSketch(){const t=this.loops();if(!t.length){this.toast("需要闭合轮廓才能拉伸（直线要首尾相接）","warn");return}this.beginExtrude(t.map(e=>this.loopProfile(e)))}loopProfile(t){return t.kind==="circle"?{kind:"circle",cx:t.c.x,cz:t.c.z,r:t.r}:{kind:"polygon",pts:t.pts.map(e=>({x:e.x,z:e.z}))}}cancelSketch(){this.abortPending(),this.clearSketch()}beginExtrude(t){if(!t.length)return;const e=t.map(r=>po(r)).filter(r=>O0(r));if(e.length===0){this.toast("轮廓太小","warn");return}this.extrudeState&&this.disposeGhost(this.extrudeState.ghost),this.pullState&&(this.disposeGhost(this.pullState.ghost),this.pullState=null),this.drag="none",this.anchor=null,this.cursor=null,this.numeric=null,this.snapInfo=null;const n=this.makeGhost(Js);this.extrudeState={profiles:e,height:zt(20),ghost:n},this.tool="extrude",this.sketchKind=null,this.refreshToolbar(),this.updateToolChip(),this.showAction("extrude"),this.refreshSketchDock(),this.vp.setLeftDrag("none"),this.redrawSketch(),this.updateExtrudeGhost(),this.showHud({label:"偏移",value:on(Se(zt(20))),unit:"mm",onInput:r=>{const s=Number.parseFloat(r);Number.isFinite(s)&&this.setExtrudeHeight(zt(s),!1)},onCommit:()=>this.commitExtrude(),onCancel:()=>this.cancelPending()}),this.focusHud()}snapExtrude(t){const e=this.bodyGeo;if(!e||t<=0)return t;const n=this.plane.normal.dot(this.plane.origin);let r=t,s=De.snap;for(const o of uh(e,this.plane.normal)){const a=o-n;if(a<=De.planeOffset)continue;const l=Math.abs(a-t);l<s&&(s=l,r=a)}return r}setExtrudeHeight(t,e){const n=this.extrudeState;if(!n)return;const r=e?this.snapExtrude(t):t;n.height=ii(r,zt(.5),zt(200)),this.hudInput.value=on(Se(n.height)),this.syncActionDistance(),this.updateExtrudeGhost()}updateExtrudeGhost(){const t=this.extrudeState;if(!t)return;t.ghost.geometry.dispose();const e=this.booleanMode==="subtract"?-1:1,n=t.profiles.map(r=>this.prismOnPlane(r,t.height,e));if(n.length===1)t.ghost.geometry=n[0];else{const r=v0(n);for(const s of n)s.dispose();t.ghost.geometry=r??this.prismOnPlane(t.profiles[0],t.height,e)}t.ghost.material.color.setHex(this.booleanMode==="subtract"?Qs:Js),t.ghost.visible=!0,this.redrawSketch()}commitExtrude(){const t=this.extrudeState;if(!t)return;const e=t.height,n=this.booleanMode==="subtract",r=n?-1:1,s=!!this.bodyGeo;if(n&&!s){this.toast("减少模式需要已有实体：先建一个体再挖","warn");return}const o=t.profiles.map(h=>qs(this.prismOnPlane(h,e,r)));this.finishPending();let a=null,l="none";if(o.length===1)a=o[0];else for(const h of o){if(!a){a=h;continue}const u=dr(a,h,"union");if(a.dispose(),h.dispose(),u&&u.triangles>=4)a=u.geometry,l="union";else{a=null;break}}if(!a){this.toast("拉伸失败：轮廓无法闭合成体","error");return}let c=a;if(s&&this.bodyGeo){const h=dr(this.bodyGeo,a,n?"subtract":"union");if(a.dispose(),h){const u=Ri(h.geometry);if(h.volume<De.minVolume||h.triangles<4){h.geometry.dispose(),this.recordOp("extrude",null,null,e,"subtract",null),this.setBody(null,!0),this.toast("减少后实体消失（退化保护），已删除，可撤销","warn");return}u.boundaryEdges===0&&u.nonManifoldEdges===0?(c=h.geometry,l=n?"subtract":"union"):h.geometry.dispose()}if(c===a){if(n){a.dispose(),this.toast("减少失败：该轮廓与实体无有效相交","error");return}c=qs(this.prismOnPlane(t.profiles[0],e,1))}}this.recordOp("extrude",null,null,e,l,c),this.setBody(c,!0),this.setTool("select"),this.toast(`${n?"减少":"拉伸"} ${on(Se(e))} mm · ${Math.floor(c.attributes.position.count/3)} 面`,"info")}setPlaneFromRegion(t){this.plane={origin:t.origin.clone(),u:t.u.clone(),v:t.v.clone(),normal:t.normal.clone(),tilted:t.normal.dot(da)<.999,label:`所选面（法线 ${t.normal.toArray().map(e=>e.toFixed(2)).join(",")}）`},this.clearSketch(),this.planeBaseOrigin.copy(this.plane.origin),this.refreshPlaneFrame(),this.planeNudge=0,this.showHud({label:"基准面偏移",value:"0",unit:"mm",onInput:e=>{const n=Number.parseFloat(e);Number.isFinite(n)&&this.offsetPlane(zt(n))},onCommit:()=>{this.hideHud(),this.setTool("rect")},onCancel:()=>this.hideHud()}),this.focusHud(),this.toast(`基准面：${this.plane.label} · 可输入偏移(mm)，回车后开始画`,"info")}offsetPlane(t){this.planeNudge=ii(t,zt(-50),zt(50)),this.plane.origin.copy(this.planeBaseOrigin).addScaledVector(this.plane.normal,this.planeNudge),this.refreshPlaneFrame(),this.redrawSketch()}refreshPlaneFrame(){const t=this.plane.tilted||this.tool==="plane";if(this.planeFrame.visible=t,!t)return;const e=zt(60),n=[{x:-e/2,z:-e/2},{x:e/2,z:-e/2},{x:e/2,z:e/2},{x:-e/2,z:e/2},{x:-e/2,z:-e/2}].map(r=>this.planePoint(r,1e-5));this.planeFrame.geometry.dispose(),this.planeFrame.geometry=new be().setFromPoints(n)}setBooleanMode(t){this.booleanMode=t,this.boolUnion.classList.toggle("active",t==="union"),this.boolSubtract.classList.toggle("active",t==="subtract"),this.actionMode==="extrude"&&this.syncActionBoolean(),this.toast(t==="union"?"拉伸布尔：相加（并）":"拉伸布尔：减少（差 / 挖料）","info")}selectBody(){if(!this.bodyGeo){this.toast("当前没有实体","warn");return}this.bodySelected=!0,this.setSelection(null),this.applyBodySelectionVisual(),this.updateChip()}clearBodySelection(){this.bodySelected&&(this.bodySelected=!1,this.applyBodySelectionVisual())}applyBodySelectionVisual(){const t=this.bodyMesh.material,e=this.material.color;t.color.setHex(this.bodySelected?9416924:e),t.emissive.setHex(this.bodySelected?1783136:0),t.emissiveIntensity=this.bodySelected?.45:0,t.roughness=this.material.roughness,t.metalness=this.material.metalness}beginChamfer(t,e){this.abortPending(),this.chamferState={a:t.clone(),b:e.clone(),distance:zt(1),ghost:this.makeGhost(Qs)},this.setChamferDistance(zt(1)),this.showAction("chamfer"),this.showHud({label:"倒角距离",value:on(1),unit:"mm",onInput:n=>{const r=Number.parseFloat(n);Number.isFinite(r)&&this.setChamferDistance(zt(r))},onCommit:()=>this.commitChamfer(),onCancel:()=>this.cancelPending()}),this.focusHud()}setChamferDistance(t){const e=this.chamferState;if(!e)return;e.distance=ii(t,zt(.05),zt(20)),this.hudInput.value=on(Se(e.distance)),this.syncActionDistance();const n=this.chamferWedge(e.a,e.b,e.distance);if(e.ghost.geometry.dispose(),!n){e.ghost.visible=!1;return}e.ghost.geometry=n,e.ghost.visible=!0}adjacentRegions(t,e){const n=this.bodyGeo;if(!n)return[];const r=n.attributes.position.array,s=An(t.x,t.y,t.z),o=An(e.x,e.y,e.z),a=[],l=Math.floor(r.length/9);for(let c=0;c<l;c+=1){const h=c*9;let u=!1,d=!1;for(let v=0;v<3;v+=1){const x=An(r[h+v*3],r[h+v*3+1],r[h+v*3+2]);x===s?u=!0:x===o&&(d=!0)}if(!u||!d)continue;const f=this.regionCache.get(c)??Xr(n,c)??void 0;if(f&&this.regionCache.set(c,f),!!f&&!a.some(v=>v.normal.dot(f.normal)>De.coplanarDot)&&(a.push(f),a.length===2))break}return a}inFaceDirection(t,e,n){const r=n.clone().sub(e).normalize(),s=new R().crossVectors(t.normal,r);if(s.lengthSq()<1e-18)return null;s.normalize();const o=new R;for(const l of t.loop)o.add(l);o.divideScalar(Math.max(t.loop.length,1));const a=o.clone().sub(e);return a.addScaledVector(r,-a.dot(r)),a.lengthSq()<1e-18?null:(s.dot(a)<0&&s.negate(),s)}chamferWedge(t,e,n){const r=this.adjacentRegions(t,e);if(r.length<2)return null;const s=e.clone().sub(t);if(s.lengthSq()<1e-16)return null;s.normalize();const o=this.inFaceDirection(r[0],t,e),a=this.inFaceDirection(r[1],t,e);if(!o||!a)return null;const l=n+De.booleanOverlap*10,c=t.clone().addScaledVector(s,-l),h=e.clone().addScaledVector(s,l),u=c.clone().addScaledVector(o,n),d=c.clone().addScaledVector(a,n),f=h.clone().addScaledVector(o,n),v=h.clone().addScaledVector(a,n),x=[[c,u,d],[h,v,f],[c,h,f],[c,f,u],[c,d,v],[c,v,h],[u,f,v],[u,v,d]];let _=0;for(const M of x)_+=M[0].dot(new R().crossVectors(M[1],M[2]))/6;if(_<0)for(const M of x)M.reverse();const g=new Float32Array(x.length*9);let L=0;for(const M of x)for(const N of M)g[L]=N.x,g[L+1]=N.y,g[L+2]=N.z,L+=3;const C=new be;return C.setAttribute("position",new an(g,3)),C.computeVertexNormals(),C}commitChamfer(){const t=this.chamferState;if(!t||!this.bodyGeo){this.cancelPending();return}const e=this.chamferWedge(t.a,t.b,t.distance);if(!e){this.toast("该边不支持倒角（找不到两个相邻面）","error");return}const n=dr(this.bodyGeo,e,"subtract");if(e.dispose(),!n){this.toast("该边不支持倒角（布尔失败）","error");return}const r=Ri(n.geometry);if(n.volume<De.minVolume||n.triangles<4||r.boundaryEdges>0||r.nonManifoldEdges>0){n.geometry.dispose(),this.toast("该边不支持倒角（结果会破面，已放弃）","error");return}const s=`${An(t.a.x,t.a.y,t.a.z)}~${An(t.b.x,t.b.y,t.b.z)}`;this.finishPending(),this.recordOp("chamfer",s,null,t.distance,"subtract",n.geometry),this.setBody(n.geometry,!0),this.toast(`倒角 ${on(Se(t.distance))} mm · ${n.triangles} 面`,"info"),this.setTool("select")}beginPull(t){this.cancelPending(),this.pullState={region:t,distance:0,ghost:this.makeGhost(Js)},this.showAction("pull"),this.showHud({label:"偏移",value:"0",unit:"mm",onInput:e=>{const n=Number.parseFloat(e);Number.isFinite(n)&&this.setPullDistance(zt(n),!1)},onCommit:()=>this.commitPull(),onCancel:()=>this.cancelPending()}),this.focusHud()}snapPull(t,e){const n=this.bodyGeo;if(!n)return e;const r=t.normal.dot(t.origin);let s=e,o=De.snap;for(const a of uh(n,t.normal)){const l=a-r;if(Math.abs(l)<=De.planeOffset)continue;const c=Math.abs(l-e);c<o&&(o=c,s=l)}return s}setPullDistance(t,e){const n=this.pullState;if(!n)return;const r=e?this.snapPull(n.region,t):t;n.distance=ii(r,-zt(80),zt(80)),this.hudInput.value=on(Se(n.distance)),this.syncActionDistance(),this.syncActionBoolean(),n.ghost.material.color.setHex(n.distance<0?Qs:Js),n.ghost.geometry.dispose(),n.ghost.geometry=hh(n.region,n.distance===0?zt(.02):n.distance),n.ghost.visible=Math.abs(n.distance)>zt(.02)}commitPull(){const t=this.pullState;if(!t||!this.bodyGeo){this.cancelPending();return}const e=t.distance;if(Math.abs(e)<De.weld){this.cancelPending();return}this.applyPushPull(t.region,e)}applyPushPull(t,e){const n=this.bodyGeo;if(!n)return!1;const r=mh(t.normal,t.normal.dot(t.origin)),s=t.area,o=e>0?"union":"subtract",a=hh(t,e),l=dr(n,a,o);return a.dispose(),l?(this.finishPending(),l.volume<De.minVolume||l.triangles<4?(this.recordOp("pushpull",r,s,e,o,null),this.setBody(null,!0),this.toast("推拉后实体消失（退化保护），已删除，可撤销","warn"),!0):(this.recordOp("pushpull",r,s,e,o,l.geometry),this.setBody(l.geometry,!0),this.toast(`${e>0?"加料":"挖料"} ${on(Se(Math.abs(e)))} mm · ${l.triangles} 面`,"info"),!0)):(this.cancelPending(),this.toast("布尔运算失败","error"),!1)}setBody(t,e){const n=this.bodyGeo;if(this.bodyGeo=t,this.bodyMesh.geometry=t??fr,this.bodyMesh.visible=!!t,this.edges.visible=!!t,t){this.edges.geometry.dispose();const r=new Wf(t,24);this.edges.geometry=r,this.rebuildFeatureIndex(r)}else this.featureEdges.clear(),this.featureVertices.clear();this.regionCache.clear(),this.setHover(null),this.setSelection(null),this.refreshToolbar(),n?.dispose(),e&&this.pushHistory()}rebuildFeatureIndex(t){this.featureEdges.clear(),this.featureVertices.clear();const e=t.attributes.position.array;for(let n=0;n+5<e.length;n+=6){const r=new R(e[n],e[n+1],e[n+2]),s=new R(e[n+3],e[n+4],e[n+5]),o=An(r.x,r.y,r.z),a=An(s.x,s.y,s.z),l=o<a?`${o}~${a}`:`${a}~${o}`;this.featureEdges.set(l,{a:r,b:s}),this.featureVertices.add(o),this.featureVertices.add(a)}}recordOp(t,e,n,r,s,o){this.ops.push({index:this.ops.length+1,at:Date.now(),tool:t,faceId:e,faceArea:n,offset:r,boolean:s,resultTriangles:o?Math.floor(o.attributes.position.count/3):0,meshHash:ph(o)})}pushHistory(){const t=this.bodyGeo?{pos:Float32Array.from(this.bodyGeo.attributes.position.array),nrm:Float32Array.from(this.bodyGeo.attributes.normal.array)}:null;this.history.splice(this.historyIndex+1),this.history.push({mesh:t,ops:this.ops.slice()}),this.history.length>40&&this.history.shift(),this.historyIndex=this.history.length-1,this.refreshHistory()}restore(t){this.finishPending();let e=null;t.mesh&&(e=new be,e.setAttribute("position",new an(t.mesh.pos.slice(),3)),e.setAttribute("normal",new an(t.mesh.nrm.slice(),3))),this.ops=t.ops.slice(),this.setBody(e,!1)}undo(){this.historyIndex<=0||(this.historyIndex-=1,this.restore(this.history[this.historyIndex]),this.refreshHistory())}redo(){this.historyIndex>=this.history.length-1||(this.historyIndex+=1,this.restore(this.history[this.historyIndex]),this.refreshHistory())}refreshHistory(){wt("tool-undo").disabled=this.historyIndex<=0,wt("tool-redo").disabled=this.historyIndex>=this.history.length-1}deleteBody(){this.cancelPending(),this.bodyGeo&&(this.recordOp("delete",null,null,0,"none",null),this.setBody(null,!0),this.toast("已删除实体","info"))}async download(t,e,n){const r=await ox(e,new Blob([t],{type:n}));if(r)return r;const s=URL.createObjectURL(new Blob([t],{type:n})),o=document.createElement("a");return o.href=s,o.download=e,o.click(),window.setTimeout(()=>URL.revokeObjectURL(s),1500),null}async exportSTL(){const t=this.bodyGeo;if(!t){this.toast("没有实体可导出","warn");return}const e=Ri(t);if(!e.printable){this.toast(`不适合打印：${e.reasons.join("、")}`,"error");return}const{buffer:n,triangles:r}=z0(t,1e3),s=new Uint8Array(n);let o="";const a=32768;for(let l=0;l<s.length;l+=a)o+=String.fromCharCode(...s.subarray(l,l+a));this.lastSTL={base64:btoa(o),triangles:r,health:e};try{const l=await this.download(n,"shapr-clone.stl","model/stl");this.toast(l?`已导出 STL · ${r} 三角面 → ${l}`:`已导出 STL · ${r} 三角面 · 水密 · mm`,"info")}catch(l){this.toast(`STL 保存失败：${l instanceof Error?l.message:String(l)}`,"error")}}async saveProject(){const t=this.bodyGeo;if(!t){this.toast("没有实体可保存","warn");return}const e=Z0(t,this.ops,Ri(t),ua()),n=JSON.stringify(e,null,2);this.lastProject=n;try{const r=await this.download(n,"shapr-clone.shapr.json","application/json");this.toast(r?`已保存工程 · ${this.ops.length} 条操作 → ${r}`:`已保存工程 · ${this.ops.length} 条操作`,"info")}catch(r){this.toast(`工程保存失败：${r instanceof Error?r.message:String(r)}`,"error")}}async loadProject(t){try{const e=JSON.parse(await t.text());if(e.format!=="shapr-clone-project")throw new Error("格式不匹配");const n=e.scene?.objects?.[0];if(n){const r=new be;r.setAttribute("position",new an(j0(n.mesh.position),3)),r.computeVertexNormals(),this.ops=e.operations??[],this.setBody(r,!0)}else this.ops=[],this.setBody(null,!0);this.setTool("select"),this.toast(`已载入工程 · ${this.ops.length} 条操作`,"info")}catch(e){console.error(e),this.toast("工程文件解析失败","error")}}makeGhost(t){const e=new qe(fr,new lo({color:t,transparent:!0,opacity:.24,depthWrite:!1,side:In}));return e.renderOrder=5,e.visible=!1,this.vp.scene.add(e),e}disposeGhost(t){t.geometry.dispose(),t.material.dispose(),this.vp.scene.remove(t)}abortPending(){this.extrudeState&&this.disposeGhost(this.extrudeState.ghost),this.pullState&&this.disposeGhost(this.pullState.ghost),this.chamferState&&this.disposeGhost(this.chamferState.ghost),this.extrudeState=null,this.pullState=null,this.chamferState=null,this.drag="none",this.vp.controls.enabled=!0,this.setHover(null),this.hideHud(),this.hideAction()}clearSketch(){this.sketch=_h(),this.lastSketchKind=null,this.anchor=null,this.cursor=null,this.snapInfo=null,this.numeric=null,this.drag="none",this.redrawSketch(),this.refreshSketchDock()}finishPending(){this.abortPending(),this.clearSketch()}cancelPending(){this.drag="none",this.vp.controls.enabled=!0,this.finishPending()}showHud(t){this.hudLabel.textContent=t.label,this.hudUnit.textContent=t.unit??"mm",this.hudInput.inputMode=t.numeric===!1?"text":"decimal",this.hudInput.value!==t.value&&(this.hudInput.value=t.value),this.hudTyped=!1,this.hudHandlers={input:t.onInput,commit:t.onCommit,cancel:t.onCancel},this.hud.classList.remove("hidden"),this.syncActionDistance()}hideHud(){this.hud.classList.add("hidden"),this.hudHandlers={}}focusHud(){window.setTimeout(()=>{this.hud.classList.contains("hidden")||(this.hudInput.focus({preventScroll:!0}),this.hudInput.select())},0)}toast(t,e){this.toastEl.textContent=t,this.toastEl.style.background=e==="info"?"rgba(255,255,255,0.97)":"rgba(255,244,233,0.98)",this.toastEl.style.borderColor=e==="info"?"rgba(20,22,28,0.09)":"rgba(200,121,42,0.4)",this.toastEl.style.color=e==="info"?"#1b1d22":"#8a4d16",this.toastEl.classList.remove("hidden"),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.add("hidden"),e==="info"?2400:3600)}testBox(t,e,n){const r={kind:"rect",x0:-zt(t)/2,x1:zt(t)/2,z0:-zt(e)/2,z1:zt(e)/2},s=qs(ch(r,zt(n)));this.finishPending(),this.recordOp("extrude",null,null,zt(n),"none",s),this.setBody(s,!0),this.setTool("select")}testPushFace(t,e){const n=this.bodyGeo;if(!n)return!1;const r=new R(t[0],t[1],t[2]).normalize(),s=n.attributes.position.array,o=Math.floor(s.length/9);for(let a=0;a<o;a+=1){const l=a*9,c=new R(s[l],s[l+1],s[l+2]),h=new R(s[l+3],s[l+4],s[l+5]),u=new R(s[l+6],s[l+7],s[l+8]),d=new R().crossVectors(h.clone().sub(c),u.clone().sub(c));if(d.lengthSq()<1e-20||(d.normalize(),d.dot(r)<De.coplanarDot))continue;const f=Xr(n,a);if(f)return this.applyPushPull(f,zt(e))}return!1}testCutHole(t,e){const n=this.bodyGeo;if(!n)return!1;n.computeBoundingBox();const r=n.boundingBox,s=r.getCenter(new R),o=zt(e),a=new Al(zt(t),zt(t),o+De.booleanOverlap,48,1,!1);a.translate(s.x,r.max.y-o/2+De.booleanOverlap/2,s.z);const l=dr(n,qs(a),"subtract");return a.dispose(),l?(this.recordOp("pushpull",mh(da,r.max.y),Math.PI*zt(t)**2,-o,"subtract",l.geometry),this.setBody(l.geometry,!0),!0):!1}debugApi(){return{ready:!0,kernel:()=>ua(),state:()=>({tool:this.tool,hasBody:!!this.bodyGeo,triangles:this.bodyGeo?Math.floor(this.bodyGeo.attributes.position.count/3):0,sketch:this.lastSketchKind,sketchKind:this.sketchKind,extruding:!!this.extrudeState,pulling:!!this.pullState,hudVisible:!this.hud.classList.contains("hidden"),hover:this.hoverPick?.kind??null,selected:this.selectedPick?.kind??null,historyIndex:this.historyIndex,historyLength:this.history.length,ops:this.ops.length,booleanMode:this.booleanMode,planeTilted:this.plane.tilted,planeLabel:this.plane.label,material:this.material.id,environment:this.environment.id,cameraFov:this.vp.perspCamera.fov,assetOpen:!this.assetPanel.classList.contains("hidden"),featureOpen:!this.featurePanel.classList.contains("hidden"),layerOpen:!this.layerDrawer.classList.contains("hidden"),sketchVisible:this.sketchLines.visible,bodyVisible:this.bodyMesh.visible}),bodyBox:()=>{if(!this.bodyGeo)return null;this.bodyGeo.computeBoundingBox();const t=this.bodyGeo.boundingBox,e=n=>n.toArray().map(r=>Se(r));return{min:e(t.min),max:e(t.max),center:e(t.getCenter(new R))}},selectionInfo:()=>{const t=this.selectedPick;return t?t.kind==="face"?{kind:"face",triangles:t.region.triIndices.length,area:t.region.area*1e6,normal:t.region.normal.toArray(),boundaryPoints:t.region.loop.length}:t.kind==="edge"?{kind:"edge",length:Se(t.a.distanceTo(t.b))}:{kind:"vertex"}:null},health:()=>this.bodyGeo?Ri(this.bodyGeo):null,ops:()=>this.ops,lastExport:()=>this.lastSTL,lastProject:()=>this.lastProject,screenOf:(t,e,n)=>{const r=this.vp.screenOf(new R(zt(t),zt(e),zt(n))),s=this.vp.renderer.domElement.getBoundingClientRect();return{...r,inCanvas:r.x>s.left&&r.x<s.right&&r.y>s.top&&r.y<s.bottom}},touches:()=>this.gestures.touchCount,gestureMode:()=>this.gestures.gestureMode,camera:()=>({...this.vp.cameraState(),projection:this.vp.projection}),sketchInfo:()=>{const t=this.loops();return{segments:this.sketch.segments.length,circles:this.sketch.circles.length,segmentsMm:this.sketch.segments.map(e=>({a:[Se(e.a.x),Se(e.a.z)],b:[Se(e.b.x),Se(e.b.z)]})),circlesMm:this.sketch.circles.map(e=>({c:[Se(e.c.x),Se(e.c.z)],r:Se(e.r)})),anchor:this.anchor?[Se(this.anchor.x),Se(this.anchor.z)]:null,cursor:this.cursor?[Se(this.cursor.x),Se(this.cursor.z)]:null,snap:this.snapInfo?{kind:this.snapInfo.kind,hint:this.snapInfo.hint}:null,loops:t.map(e=>({kind:e.kind,area:e.area*1e6})),canExtrude:t.length>0}},booleanMode:()=>this.booleanMode,planeInfo:()=>({originMm:this.plane.origin.toArray().map(t=>Se(t)),normal:this.plane.normal.toArray(),tilted:this.plane.tilted,label:this.plane.label,visibleFrame:this.planeFrame.visible}),selection:()=>({body:this.bodySelected,pick:this.selectedPick?.kind??null}),lastDoubleTap:()=>this.lastDoubleTap,setProjection:t=>this.vp.setProjection(t),test:{makeBox:(t,e,n)=>this.testBox(t,e,n),pushFace:(t,e)=>this.testPushFace(t,e),cutHole:(t,e)=>this.testCutHole(t,e),hash:()=>ph(this.bodyGeo),undo:()=>this.undo(),redo:()=>this.redo(),health:()=>this.bodyGeo?Ri(this.bodyGeo):null,clear:()=>this.setBody(null,!0),snapExtrudeMm:t=>Se(this.snapExtrude(zt(t))),setBoolean:t=>this.setBooleanMode(t),snapProbe:(t,e,n,r,s=!0)=>{const o=yh(this.sketch,{x:zt(n),z:zt(r)},{anchor:{x:zt(t),z:zt(e)},worldPerPx:this.worldPerPx(),directional:s,endpointPx:12,axisPx:7,angleStepDeg:15,angleTolDeg:3});return{kind:o.kind,hint:o.hint,p:[Se(o.p.x),Se(o.p.z)]}},addSegmentsMm:t=>{let e=0;for(const n of t)ul(this.sketch,{x:zt(n[0]),z:zt(n[1])},{x:zt(n[2]),z:zt(n[3])})&&(e+=1);return this.redrawSketch(),this.refreshSketchDock(),e},loopAreasMm2:()=>this.loops().map(t=>t.area*1e6),setPlaneFromTop:()=>{if(!this.bodyGeo)return!1;const t=this.bodyGeo;t.computeBoundingBox();const e=t.boundingBox,n=t.attributes.position.array;for(let r=0;r<n.length/9;r+=1){const s=r*9,o=new R(n[s],n[s+1],n[s+2]),a=new R(n[s+3],n[s+4],n[s+5]),l=new R(n[s+6],n[s+7],n[s+8]),c=new R().crossVectors(a.clone().sub(o),l.clone().sub(o));if(c.lengthSq()<1e-20||(c.normalize(),c.y<.99))continue;const h=Xr(t,r);if(h&&Math.abs(h.origin.y-e.max.y)<1e-6)return this.setPlaneFromRegion(h),!0}return!1},chamferTopEdge:t=>{const e=this.bodyGeo;if(!e)return"no-body";e.computeBoundingBox();const n=e.boundingBox.max.y;for(const[,r]of this.featureEdges){if(Math.abs(r.a.y-n)>1e-6||Math.abs(r.b.y-n)>1e-6)continue;this.chamferState={a:r.a.clone(),b:r.b.clone(),distance:zt(t),ghost:this.makeGhost(Qs)};const s=this.chamferWedge(r.a,r.b,zt(t));if(!s)return this.abortPending(),"unsupported";const o=dr(e,s,"subtract");if(s.dispose(),!o)return this.abortPending(),"boolean-failed";const a=Ri(o.geometry);return o.volume<De.minVolume||a.boundaryEdges>0||a.nonManifoldEdges>0?(o.geometry.dispose(),this.abortPending(),"broken"):(this.chamferState.distance=zt(t),this.finishPending(),this.recordOp("chamfer",null,null,zt(t),"subtract",o.geometry),this.setBody(o.geometry,!0),"ok")}return"no-edge"},chamferEdge:(t,e,n,r,s,o,a)=>{const l=new R(zt(t),zt(e),zt(n)),c=new R(zt(r),zt(s),zt(o)),h=this.chamferWedge(l,c,zt(a));return h?(h.dispose(),"ok"):"unsupported"},snapPullMm:(t,e)=>{const n=this.bodyGeo;if(!n)return e;const r=new R(t[0],t[1],t[2]).normalize(),s=n.attributes.position.array;for(let o=0;o<s.length/9;o+=1){const a=o*9,l=new R(s[a],s[a+1],s[a+2]),c=new R(s[a+3],s[a+4],s[a+5]),h=new R(s[a+6],s[a+7],s[a+8]),u=new R().crossVectors(c.clone().sub(l),h.clone().sub(l));if(u.lengthSq()<1e-20||(u.normalize(),u.dot(r)<De.coplanarDot))continue;const d=Xr(n,o);if(d)return Se(this.snapPull(d,zt(e)))}return e}}}}}const uu=document.getElementById("viewport");if(!uu)throw new Error("#viewport missing");X0().then(()=>{const i=new cx(uu);window.__shapr=i.debugApi()}).catch(i=>{console.error("[boot] kernel failed",i);const t=document.createElement("pre");t.style.cssText="color:#ff9d9d;padding:24px;font-size:13px;white-space:pre-wrap",t.textContent=`内核加载失败：${String(i)}`,document.body.appendChild(t)});
