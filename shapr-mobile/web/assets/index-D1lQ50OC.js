(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fl="180",Ni={ROTATE:0,DOLLY:1,PAN:2},pr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nf=0,Vl=1,rf=2,Mh=1,sf=2,ni=3,gi=0,_n=1,In=2,di=0,_r=1,Gl=2,Wl=3,Xl=4,of=5,Di=100,af=101,lf=102,cf=103,hf=104,uf=200,ff=201,df=202,pf=203,fa=204,da=205,mf=206,gf=207,_f=208,vf=209,xf=210,yf=211,Mf=212,Sf=213,Ef=214,pa=0,ma=1,ga=2,xr=3,_a=4,va=5,xa=6,ya=7,dl=0,bf=1,Tf=2,pi=0,wf=1,Af=2,Cf=3,Sh=4,Rf=5,Pf=6,Df=7,Eh=300,yr=301,Mr=302,Ma=303,Sa=304,fo=306,Ea=1e3,Ii=1001,ba=1002,Rn=1003,Lf=1004,fs=1005,Wn=1006,To=1007,Ui=1008,Yn=1009,bh=1010,Th=1011,Jr=1012,pl=1013,Fi=1014,Xn=1015,os=1016,ml=1017,gl=1018,Qr=1020,wh=35902,Ah=35899,Ch=1021,Rh=1022,zn=1023,ts=1026,es=1027,_l=1028,vl=1029,Ph=1030,xl=1031,yl=1033,Zs=33776,Js=33777,Qs=33778,to=33779,Ta=35840,wa=35841,Aa=35842,Ca=35843,Ra=36196,Pa=37492,Da=37496,La=37808,Ia=37809,Ua=37810,Na=37811,Fa=37812,Oa=37813,Ba=37814,za=37815,ka=37816,Ha=37817,Va=37818,Ga=37819,Wa=37820,Xa=37821,$a=36492,Ya=36494,qa=36495,ja=36283,Ka=36284,Za=36285,Ja=36286,If=3200,Uf=3201,Ml=0,Nf=1,ui="",Ln="srgb",Sr="srgb-linear",io="linear",Oe="srgb",ji=7680,$l=519,Ff=512,Of=513,Bf=514,Dh=515,zf=516,kf=517,Hf=518,Vf=519,Yl=35044,ql="300 es",$n=2e3,ro=2001;class ki{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qr=Math.PI/180,Qa=180/Math.PI;function wr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function Gf(i,t){return(i%t+t)%t}function wo(i,t,e){return(1-e)*i+e*t}function Nr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Wf={DEG2RAD:qr};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oi{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3];const f=s[o+0],d=s[o+1],v=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=v,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==v){let _=1-a;const g=l*f+c*d+h*v+u*x,D=g>=0?1:-1,C=1-g*g;if(C>Number.EPSILON){const N=Math.sqrt(C),U=Math.atan2(N,g*D);_=Math.sin(_*U)/N,a=Math.sin(a*U)/N}const M=a*D;if(l=l*_+f*M,c=c*_+d*M,h=h*_+v*M,u=u*_+x*M,_===1-a){const N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],v=s[o+3];return t[e]=a*v+h*u+l*d-c*f,t[e+1]=l*v+h*f+c*u-a*d,t[e+2]=c*v+h*d+a*f-l*u,t[e+3]=h*v-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),f=l(n/2),d=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"YXZ":this._x=f*h*u+c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"ZXY":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u-f*d*v;break;case"ZYX":this._x=f*h*u-c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u+f*d*v;break;case"YZX":this._x=f*h*u+c*d*v,this._y=c*d*u+f*h*v,this._z=c*h*v-f*d*u,this._w=c*h*u-f*d*v;break;case"XZY":this._x=f*h*u-c*d*v,this._y=c*d*u-f*h*v,this._z=c*h*v+f*d*u,this._w=c*h*u+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),h=2*(a*e-s*r),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ao.copy(this).projectOnVector(t),this.sub(Ao)}reflect(t){return this.sub(Ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ao=new R,jl=new Oi;class fe{constructor(t,e,n,r,s,o,a,l,c){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],v=n[8],x=r[0],_=r[3],g=r[6],D=r[1],C=r[4],M=r[7],N=r[2],U=r[5],B=r[8];return s[0]=o*x+a*D+l*N,s[3]=o*_+a*C+l*U,s[6]=o*g+a*M+l*B,s[1]=c*x+h*D+u*N,s[4]=c*_+h*C+u*U,s[7]=c*g+h*M+u*B,s[2]=f*x+d*D+v*N,s[5]=f*_+d*C+v*U,s[8]=f*g+d*M+v*B,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,v=e*u+n*f+r*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return t[0]=u*x,t[1]=(r*c-h*n)*x,t[2]=(a*n-r*o)*x,t[3]=f*x,t[4]=(h*e-r*l)*x,t[5]=(r*s-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Co.makeScale(t,e)),this}rotate(t){return this.premultiply(Co.makeRotation(-t)),this}translate(t,e){return this.premultiply(Co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Co=new fe;function Lh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function so(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xf(){const i=so("canvas");return i.style.display="block",i}const Kl={};function ns(i){i in Kl||(Kl[i]=!0,console.warn(i))}function $f(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Zl=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yf(){const i={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Oe&&(r.r=ii(r.r),r.g=ii(r.g),r.b=ii(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(r.r=vr(r.r),r.g=vr(r.g),r.b=vr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ui?io:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sr]:{primaries:t,whitePoint:n,transfer:io,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),i}const we=Yf();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ki;class qf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ki===void 0&&(Ki=so("canvas")),Ki.width=t.width,Ki.height=t.height;const r=Ki.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=so("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ii(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let jf=0;class Sl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ro(r[o].image)):s.push(Ro(r[o]))}else s=Ro(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kf=0;const Po=new R;class vn extends ki{constructor(t=vn.DEFAULT_IMAGE,e=vn.DEFAULT_MAPPING,n=Ii,r=Ii,s=Wn,o=Ui,a=zn,l=Yn,c=vn.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=wr(),this.name="",this.source=new Sl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Po).x}get height(){return this.source.getSize(Po).y}get depth(){return this.source.getSize(Po).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ea:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ea:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Eh;vn.DEFAULT_ANISOTROPY=1;class ze{constructor(t=0,e=0,n=0,r=1){ze.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],v=l[9],x=l[2],_=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(v-_)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(v+_)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const C=(c+1)/2,M=(d+1)/2,N=(g+1)/2,U=(h+f)/4,B=(u+x)/4,k=(v+_)/4;return C>M&&C>N?C<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(C),r=U/n,s=B/n):M>N?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=U/r,s=k/r):N<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),n=B/s,r=k/s),this.set(n,r,s,e),this}let D=Math.sqrt((_-v)*(_-v)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(D)<.001&&(D=1),this.x=(_-v)/D,this.y=(u-x)/D,this.z=(f-h)/D,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zf extends ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new vn(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Sl(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bi extends Zf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ih extends vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jf extends vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hi{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(s,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ds.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ds.copy(n.boundingBox)),ds.applyMatrix4(t.matrixWorld),this.union(ds)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),ps.subVectors(this.max,Fr),Zi.subVectors(t.a,Fr),Ji.subVectors(t.b,Fr),Qi.subVectors(t.c,Fr),si.subVectors(Ji,Zi),oi.subVectors(Qi,Ji),Si.subVectors(Zi,Qi);let e=[0,-si.z,si.y,0,-oi.z,oi.y,0,-Si.z,Si.y,si.z,0,-si.x,oi.z,0,-oi.x,Si.z,0,-Si.x,-si.y,si.x,0,-oi.y,oi.x,0,-Si.y,Si.x,0];return!Do(e,Zi,Ji,Qi,ps)||(e=[1,0,0,0,1,0,0,0,1],!Do(e,Zi,Ji,Qi,ps))?!1:(ms.crossVectors(si,oi),e=[ms.x,ms.y,ms.z],Do(e,Zi,Ji,Qi,ps))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Zn=[new R,new R,new R,new R,new R,new R,new R,new R],Nn=new R,ds=new Hi,Zi=new R,Ji=new R,Qi=new R,si=new R,oi=new R,Si=new R,Fr=new R,ps=new R,ms=new R,Ei=new R;function Do(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ei.fromArray(i,s);const a=r.x*Math.abs(Ei.x)+r.y*Math.abs(Ei.y)+r.z*Math.abs(Ei.z),l=t.dot(Ei),c=e.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Qf=new Hi,Or=new R,Lo=new R;class Vi{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Qf.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);const e=Or.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Or,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Lo)),this.expandByPoint(Or.copy(t.center).sub(Lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Jn=new R,Io=new R,gs=new R,ai=new R,Uo=new R,_s=new R,No=new R;class as{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Io.copy(t).add(e).multiplyScalar(.5),gs.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(Io);const s=t.distanceTo(e)*.5,o=-this.direction.dot(gs),a=ai.dot(this.direction),l=-ai.dot(gs),c=ai.lengthSq(),h=Math.abs(1-o*o);let u,f,d,v;if(h>0)if(u=o*l-a,f=o*a-l,v=s*h,u>=0)if(f>=-v)if(f<=v){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Io).addScaledVector(gs,f),d}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);const n=Jn.dot(this.direction),r=Jn.dot(Jn)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,r,s){Uo.subVectors(e,t),_s.subVectors(n,t),No.crossVectors(Uo,_s);let o=this.direction.dot(No),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ai.subVectors(this.origin,t);const l=a*this.direction.dot(_s.crossVectors(ai,_s));if(l<0)return null;const c=a*this.direction.dot(Uo.cross(ai));if(c<0||l+c>o)return null;const h=-a*ai.dot(No);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae{constructor(t,e,n,r,s,o,a,l,c,h,u,f,d,v,x,_){Ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,h,u,f,d,v,x,_)}set(t,e,n,r,s,o,a,l,c,h,u,f,d,v,x,_){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=v,g[11]=x,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/tr.setFromMatrixColumn(t,0).length(),s=1/tr.setFromMatrixColumn(t,1).length(),o=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,v=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+v*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=v+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,v=c*h,x=c*u;e[0]=f+x*a,e[4]=v*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-v,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,v=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=v+d*a,e[1]=d+v*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,v=a*h,x=a*u;e[0]=l*h,e[4]=v*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,v=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=v*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+v,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*l,d=o*c,v=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-v,e[2]=v*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(td,t,ed)}lookAt(t,e,n){const r=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),li.crossVectors(n,Tn),li.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),li.crossVectors(n,Tn)),li.normalize(),vs.crossVectors(Tn,li),r[0]=li.x,r[4]=vs.x,r[8]=Tn.x,r[1]=li.y,r[5]=vs.y,r[9]=Tn.y,r[2]=li.z,r[6]=vs.z,r[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],v=n[2],x=n[6],_=n[10],g=n[14],D=n[3],C=n[7],M=n[11],N=n[15],U=r[0],B=r[4],k=r[8],b=r[12],T=r[1],I=r[5],W=r[9],q=r[13],j=r[2],Z=r[6],Q=r[10],mt=r[14],nt=r[3],wt=r[7],Nt=r[11],Wt=r[15];return s[0]=o*U+a*T+l*j+c*nt,s[4]=o*B+a*I+l*Z+c*wt,s[8]=o*k+a*W+l*Q+c*Nt,s[12]=o*b+a*q+l*mt+c*Wt,s[1]=h*U+u*T+f*j+d*nt,s[5]=h*B+u*I+f*Z+d*wt,s[9]=h*k+u*W+f*Q+d*Nt,s[13]=h*b+u*q+f*mt+d*Wt,s[2]=v*U+x*T+_*j+g*nt,s[6]=v*B+x*I+_*Z+g*wt,s[10]=v*k+x*W+_*Q+g*Nt,s[14]=v*b+x*q+_*mt+g*Wt,s[3]=D*U+C*T+M*j+N*nt,s[7]=D*B+C*I+M*Z+N*wt,s[11]=D*k+C*W+M*Q+N*Nt,s[15]=D*b+C*q+M*mt+N*Wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],v=t[3],x=t[7],_=t[11],g=t[15];return v*(+s*l*u-r*c*u-s*a*f+n*c*f+r*a*d-n*l*d)+x*(+e*l*d-e*c*f+s*o*f-r*o*d+r*c*h-s*l*h)+_*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+g*(-r*a*h-e*l*u+e*a*f+r*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],v=t[12],x=t[13],_=t[14],g=t[15],D=u*_*c-x*f*c+x*l*d-a*_*d-u*l*g+a*f*g,C=v*f*c-h*_*c-v*l*d+o*_*d+h*l*g-o*f*g,M=h*x*c-v*u*c+v*a*d-o*x*d-h*a*g+o*u*g,N=v*u*l-h*x*l-v*a*f+o*x*f+h*a*_-o*u*_,U=e*D+n*C+r*M+s*N;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/U;return t[0]=D*B,t[1]=(x*f*s-u*_*s-x*r*d+n*_*d+u*r*g-n*f*g)*B,t[2]=(a*_*s-x*l*s+x*r*c-n*_*c-a*r*g+n*l*g)*B,t[3]=(u*l*s-a*f*s-u*r*c+n*f*c+a*r*d-n*l*d)*B,t[4]=C*B,t[5]=(h*_*s-v*f*s+v*r*d-e*_*d-h*r*g+e*f*g)*B,t[6]=(v*l*s-o*_*s-v*r*c+e*_*c+o*r*g-e*l*g)*B,t[7]=(o*f*s-h*l*s+h*r*c-e*f*c-o*r*d+e*l*d)*B,t[8]=M*B,t[9]=(v*u*s-h*x*s-v*n*d+e*x*d+h*n*g-e*u*g)*B,t[10]=(o*x*s-v*a*s+v*n*c-e*x*c-o*n*g+e*a*g)*B,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*B,t[12]=N*B,t[13]=(h*x*r-v*u*r+v*n*f-e*x*f-h*n*_+e*u*_)*B,t[14]=(v*a*r-o*x*r-v*n*l+e*x*l+o*n*_-e*a*_)*B,t[15]=(o*u*r-h*a*r+h*n*l-e*u*l-o*n*f+e*a*f)*B,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,v=s*u,x=o*h,_=o*u,g=a*u,D=l*c,C=l*h,M=l*u,N=n.x,U=n.y,B=n.z;return r[0]=(1-(x+g))*N,r[1]=(d+M)*N,r[2]=(v-C)*N,r[3]=0,r[4]=(d-M)*U,r[5]=(1-(f+g))*U,r[6]=(_+D)*U,r[7]=0,r[8]=(v+C)*B,r[9]=(_-D)*B,r[10]=(1-(f+x))*B,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=tr.set(r[0],r[1],r[2]).length();const o=tr.set(r[4],r[5],r[6]).length(),a=tr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Fn.copy(this);const c=1/s,h=1/o,u=1/a;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,e.setFromRotationMatrix(Fn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=$n,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),d=(n+r)/(n-r);let v,x;if(l)v=s/(o-s),x=o*s/(o-s);else if(a===$n)v=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ro)v=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=$n,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-r),f=-(e+t)/(e-t),d=-(n+r)/(n-r);let v,x;if(l)v=1/(o-s),x=o/(o-s);else if(a===$n)v=-2/(o-s),x=-(o+s)/(o-s);else if(a===ro)v=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const tr=new R,Fn=new Ae,td=new R(0,0,0),ed=new R(1,1,1),li=new R,vs=new R,Tn=new R,Ql=new Ae,tc=new Oi;class kn{constructor(t=0,e=0,n=0,r=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ql.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ql,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tc.setFromEuler(this),this.setFromQuaternion(tc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class El{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let nd=0;const ec=new R,er=new Oi,Qn=new Ae,xs=new R,Br=new R,id=new R,rd=new Oi,nc=new R(1,0,0),ic=new R(0,1,0),rc=new R(0,0,1),sc={type:"added"},sd={type:"removed"},nr={type:"childadded",child:null},Fo={type:"childremoved",child:null};class Ke extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new R,e=new kn,n=new Oi,r=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ae},normalMatrix:{value:new fe}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new El,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(nc,t)}rotateY(t){return this.rotateOnAxis(ic,t)}rotateZ(t){return this.rotateOnAxis(rc,t)}translateOnAxis(t,e){return ec.copy(t).applyQuaternion(this.quaternion),this.position.add(ec.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nc,t)}translateY(t){return this.translateOnAxis(ic,t)}translateZ(t){return this.translateOnAxis(rc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xs.copy(t):xs.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Br,xs,this.up):Qn.lookAt(xs,Br,this.up),this.quaternion.setFromRotationMatrix(Qn),r&&(Qn.extractRotation(r.matrixWorld),er.setFromRotationMatrix(Qn),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sc),nr.child=t,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sd),Fo.child=t,this.dispatchEvent(Fo),Fo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sc),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=r,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Ke.DEFAULT_UP=new R(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const On=new R,ti=new R,Oo=new R,ei=new R,ir=new R,rr=new R,oc=new R,Bo=new R,zo=new R,ko=new R,Ho=new ze,Vo=new ze,Go=new ze;class Un{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),On.subVectors(t,e),r.cross(On);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){On.subVectors(r,e),ti.subVectors(n,e),Oo.subVectors(t,e);const o=On.dot(On),a=On.dot(ti),l=On.dot(Oo),c=ti.dot(ti),h=ti.dot(Oo),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,v=(o*h-a*l)*f;return s.set(1-d-v,v,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ei.x),l.addScaledVector(o,ei.y),l.addScaledVector(a,ei.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return Ho.setScalar(0),Vo.setScalar(0),Go.setScalar(0),Ho.fromBufferAttribute(t,e),Vo.fromBufferAttribute(t,n),Go.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Ho,s.x),o.addScaledVector(Vo,s.y),o.addScaledVector(Go,s.z),o}static isFrontFacing(t,e,n,r){return On.subVectors(n,e),ti.subVectors(t,e),On.cross(ti).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),On.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Un.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;ir.subVectors(r,n),rr.subVectors(s,n),Bo.subVectors(t,n);const l=ir.dot(Bo),c=rr.dot(Bo);if(l<=0&&c<=0)return e.copy(n);zo.subVectors(t,r);const h=ir.dot(zo),u=rr.dot(zo);if(h>=0&&u<=h)return e.copy(r);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ir,o);ko.subVectors(t,s);const d=ir.dot(ko),v=rr.dot(ko);if(v>=0&&d<=v)return e.copy(s);const x=d*c-l*v;if(x<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(rr,a);const _=h*v-d*u;if(_<=0&&u-h>=0&&d-v>=0)return oc.subVectors(s,r),a=(u-h)/(u-h+(d-v)),e.copy(r).addScaledVector(oc,a);const g=1/(_+x+f);return o=x*g,a=f*g,e.copy(n).addScaledVector(ir,o).addScaledVector(rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},ys={h:0,s:0,l:0};function Wo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class _e{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=we.workingColorSpace){if(t=Gf(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Wo(o,s,t+1/3),this.g=Wo(o,s,t),this.b=Wo(o,s,t-1/3)}return we.colorSpaceToWorking(this,r),this}setStyle(t,e=Ln){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){const n=Uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return we.workingToColorSpace(pn.copy(this),t),Math.round(ge(pn.r*255,0,255))*65536+Math.round(ge(pn.g*255,0,255))*256+Math.round(ge(pn.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(pn.copy(this),e);const n=pn.r,r=pn.g,s=pn.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Ln){we.workingToColorSpace(pn.copy(this),t);const e=pn.r,n=pn.g,r=pn.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(ys);const n=wo(ci.h,ys.h,e),r=wo(ci.s,ys.s,e),s=wo(ci.l,ys.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new _e;_e.NAMES=Uh;let od=0;class vi extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=_r,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fa,this.blendDst=da,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fa&&(n.blendSrc=this.blendSrc),this.blendDst!==da&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class oo extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const je=new R,Ms=new yt;let ad=0;class on{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ad++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yl,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ms.fromBufferAttribute(this,e),Ms.applyMatrix3(t),this.setXY(e,Ms.x,Ms.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Nr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),r=Mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),r=Mn(r,this.array),s=Mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yl&&(t.usage=this.usage),t}}class Nh extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Fh extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class hn extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ld=0;const Dn=new Ae,Xo=new Ke,sr=new R,wn=new Hi,zr=new Hi,sn=new R;class Te extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lh(t)?Fh:Nh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new fe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return Xo.lookAt(t),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new hn(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];wn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(wn.min,zr.min),wn.expandByPoint(sn),sn.addVectors(wn.max,zr.max),wn.expandByPoint(sn)):(wn.expandByPoint(zr.min),wn.expandByPoint(zr.max))}wn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)sn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(sn));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)sn.fromBufferAttribute(a,c),l&&(sr.fromBufferAttribute(t,c),sn.add(sr)),r=Math.max(r,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let k=0;k<n.count;k++)a[k]=new R,l[k]=new R;const c=new R,h=new R,u=new R,f=new yt,d=new yt,v=new yt,x=new R,_=new R;function g(k,b,T){c.fromBufferAttribute(n,k),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,T),f.fromBufferAttribute(s,k),d.fromBufferAttribute(s,b),v.fromBufferAttribute(s,T),h.sub(c),u.sub(c),d.sub(f),v.sub(f);const I=1/(d.x*v.y-v.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(I),_.copy(u).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(I),a[k].add(x),a[b].add(x),a[T].add(x),l[k].add(_),l[b].add(_),l[T].add(_))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let k=0,b=D.length;k<b;++k){const T=D[k],I=T.start,W=T.count;for(let q=I,j=I+W;q<j;q+=3)g(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const C=new R,M=new R,N=new R,U=new R;function B(k){N.fromBufferAttribute(r,k),U.copy(N);const b=a[k];C.copy(b),C.sub(N.multiplyScalar(N.dot(b))).normalize(),M.crossVectors(U,b);const I=M.dot(l[k])<0?-1:1;o.setXYZW(k,C.x,C.y,C.z,I)}for(let k=0,b=D.length;k<b;++k){const T=D[k],I=T.start,W=T.count;for(let q=I,j=I+W;q<j;q+=3)B(t.getX(q+0)),B(t.getX(q+1)),B(t.getX(q+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const r=new R,s=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){const v=t.getX(f+0),x=t.getX(f+1),_=t.getX(f+2);r.fromBufferAttribute(e,v),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,_),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,v=0;for(let x=0,_=l.length;x<_;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)f[v++]=c[d++]}return new on(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ac=new Ae,bi=new as,Ss=new Vi,lc=new R,Es=new R,bs=new R,Ts=new R,$o=new R,ws=new R,cc=new R,As=new R;class qe extends Ke{constructor(t=new Te,e=new oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){ws.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&($o.fromBufferAttribute(u,t),o?ws.addScaledVector($o,h):ws.addScaledVector($o.sub(e),h))}e.add(ws)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere),Ss.applyMatrix4(s),bi.copy(t.ray).recast(t.near),!(Ss.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Ss,lc)===null||bi.origin.distanceToSquared(lc)>(t.far-t.near)**2))&&(ac.copy(s).invert(),bi.copy(t.ray).applyMatrix4(ac),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){const _=f[v],g=o[_.materialIndex],D=Math.max(_.start,d.start),C=Math.min(a.count,Math.min(_.start+_.count,d.start+d.count));for(let M=D,N=C;M<N;M+=3){const U=a.getX(M),B=a.getX(M+1),k=a.getX(M+2);r=Cs(this,g,t,n,c,h,u,U,B,k),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{const v=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let _=v,g=x;_<g;_+=3){const D=a.getX(_),C=a.getX(_+1),M=a.getX(_+2);r=Cs(this,o,t,n,c,h,u,D,C,M),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){const _=f[v],g=o[_.materialIndex],D=Math.max(_.start,d.start),C=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let M=D,N=C;M<N;M+=3){const U=M,B=M+1,k=M+2;r=Cs(this,g,t,n,c,h,u,U,B,k),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{const v=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let _=v,g=x;_<g;_+=3){const D=_,C=_+1,M=_+2;r=Cs(this,o,t,n,c,h,u,D,C,M),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}}}function cd(i,t,e,n,r,s,o,a){let l;if(t.side===_n?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===gi,a),l===null)return null;As.copy(a),As.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(As);return c<e.near||c>e.far?null:{distance:c,point:As.clone(),object:i}}function Cs(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,Es),i.getVertexPosition(l,bs),i.getVertexPosition(c,Ts);const h=cd(i,t,e,n,Es,bs,Ts,cc);if(h){const u=new R;Un.getBarycoord(cc,Es,bs,Ts,u),r&&(h.uv=Un.getInterpolatedAttribute(r,a,l,c,u,new yt)),s&&(h.uv1=Un.getInterpolatedAttribute(s,a,l,c,u,new yt)),o&&(h.normal=Un.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new R,materialIndex:0};Un.getNormal(Es,bs,Ts,f.normal),h.face=f,h.barycoord=u}return h}class Ar extends Te{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;v("z","y","x",-1,-1,n,e,t,o,s,0),v("z","y","x",1,-1,n,e,-t,o,s,1),v("x","z","y",1,1,t,n,e,r,o,2),v("x","z","y",1,-1,t,n,-e,r,o,3),v("x","y","z",1,-1,t,e,n,r,s,4),v("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new hn(c,3)),this.setAttribute("normal",new hn(h,3)),this.setAttribute("uv",new hn(u,2));function v(x,_,g,D,C,M,N,U,B,k,b){const T=M/B,I=N/k,W=M/2,q=N/2,j=U/2,Z=B+1,Q=k+1;let mt=0,nt=0;const wt=new R;for(let Nt=0;Nt<Q;Nt++){const Wt=Nt*I-q;for(let ce=0;ce<Z;ce++){const xe=ce*T-W;wt[x]=xe*D,wt[_]=Wt*C,wt[g]=j,c.push(wt.x,wt.y,wt.z),wt[x]=0,wt[_]=0,wt[g]=U>0?1:-1,h.push(wt.x,wt.y,wt.z),u.push(ce/B),u.push(1-Nt/k),mt+=1}}for(let Nt=0;Nt<k;Nt++)for(let Wt=0;Wt<B;Wt++){const ce=f+Wt+Z*Nt,xe=f+Wt+Z*(Nt+1),Ce=f+(Wt+1)+Z*(Nt+1),ye=f+(Wt+1)+Z*Nt;l.push(ce,xe,ye),l.push(xe,Ce,ye),nt+=6}a.addGroup(d,nt,b),d+=nt,f+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Er(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function gn(i){const t={};for(let e=0;e<i.length;e++){const n=Er(i[e]);for(const r in n)t[r]=n[r]}return t}function hd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Oh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}const ud={clone:Er,merge:gn};var fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _i extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Er(t.uniforms),this.uniformsGroups=hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Bh extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hi=new R,hc=new yt,uc=new yt;class Cn extends Bh{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qa*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,hc,uc),e.subVectors(uc,hc)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(qr*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const or=-90,ar=1;class pd extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Cn(or,ar,t,e);r.layers=this.layers,this.add(r);const s=new Cn(or,ar,t,e);s.layers=this.layers,this.add(s);const o=new Cn(or,ar,t,e);o.layers=this.layers,this.add(o);const a=new Cn(or,ar,t,e);a.layers=this.layers,this.add(a);const l=new Cn(or,ar,t,e);l.layers=this.layers,this.add(l);const c=new Cn(or,ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class zh extends vn{constructor(t=[],e=yr,n,r,s,o,a,l,c,h){super(t,e,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class md extends Bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new zh(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ar(5,5,5),s=new _i({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:di});s.uniforms.tEquirect.value=e;const o=new qe(r,s),a=e.minFilter;return e.minFilter===Ui&&(e.minFilter=Wn),new pd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}class Rs extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gd={type:"move"};class Yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const _=e.getJointPose(x,n),g=this._getHandJoint(c,x);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gd)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Rs;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class kh extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class _d extends vn{constructor(t=null,e=1,n=1,r,s,o,a,l,c=Rn,h=Rn,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fc extends on{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const lr=new Ae,dc=new Ae,Ps=[],pc=new Hi,vd=new Ae,kr=new qe,Hr=new Vi;class xd extends qe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,vd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),pc.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union(pc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),Hr.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),t.ray.intersectsSphere(Hr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,lr),dc.multiplyMatrices(n,lr),kr.matrixWorld=dc,kr.raycast(t,Ps);for(let o=0,a=Ps.length;o<a;o++){const l=Ps[o];l.instanceId=s,l.object=this,e.push(l)}Ps.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _d(new Float32Array(r*this.count),r,this.count,_l,Xn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qo=new R,yd=new R,Md=new fe;class Vn{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=qo.subVectors(n,e).cross(yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(qo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Md.getNormalMatrix(t),r=this.coplanarPoint(qo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ti=new Vi,Sd=new yt(.5,.5),Ds=new R;class bl{constructor(t=new Vn,e=new Vn,n=new Vn,r=new Vn,s=new Vn,o=new Vn){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],v=s[8],x=s[9],_=s[10],g=s[11],D=s[12],C=s[13],M=s[14],N=s[15];if(r[0].setComponents(c-o,d-h,g-v,N-D).normalize(),r[1].setComponents(c+o,d+h,g+v,N+D).normalize(),r[2].setComponents(c+a,d+u,g+x,N+C).normalize(),r[3].setComponents(c-a,d-u,g-x,N-C).normalize(),n)r[4].setComponents(l,f,_,M).normalize(),r[5].setComponents(c-l,d-f,g-_,N-M).normalize();else if(r[4].setComponents(c-l,d-f,g-_,N-M).normalize(),e===$n)r[5].setComponents(c+l,d+f,g+_,N+M).normalize();else if(e===ro)r[5].setComponents(l,f,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){Ti.center.set(0,0,0);const e=Sd.distanceTo(t.center);return Ti.radius=.7071067811865476+e,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Ds.x=r.normal.x>0?t.max.x:t.min.x,Ds.y=r.normal.y>0?t.max.y:t.min.y,Ds.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ds)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fi extends vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ao=new R,lo=new R,mc=new Ae,Vr=new as,Ls=new Vi,jo=new R,gc=new R;class eo extends Ke{constructor(t=new Te,e=new fi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)ao.fromBufferAttribute(e,r-1),lo.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=ao.distanceTo(lo);t.setAttribute("lineDistance",new hn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(r),Ls.radius+=s,t.ray.intersectsSphere(Ls)===!1)return;mc.copy(r).invert(),Vr.copy(t.ray).applyMatrix4(mc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let x=d,_=v-1;x<_;x+=c){const g=h.getX(x),D=h.getX(x+1),C=Is(this,t,Vr,l,g,D,x);C&&e.push(C)}if(this.isLineLoop){const x=h.getX(v-1),_=h.getX(d),g=Is(this,t,Vr,l,x,_,v-1);g&&e.push(g)}}else{const d=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let x=d,_=v-1;x<_;x+=c){const g=Is(this,t,Vr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=Is(this,t,Vr,l,v-1,d,v-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Is(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(ao.fromBufferAttribute(a,r),lo.fromBufferAttribute(a,s),e.distanceSqToSegment(ao,lo,jo,gc)>n)return;jo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(jo);if(!(c<t.near||c>t.far))return{distance:c,point:gc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const _c=new R,vc=new R;class co extends eo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)_c.fromBufferAttribute(e,r),vc.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+_c.distanceTo(vc);t.setAttribute("lineDistance",new hn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class tl extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const xc=new Ae,el=new as,Us=new Vi,Ns=new R;class yc extends Ke{constructor(t=new Te,e=new tl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Us.copy(n.boundingSphere),Us.applyMatrix4(r),Us.radius+=s,t.ray.intersectsSphere(Us)===!1)return;xc.copy(r).invert(),el.copy(t.ray).applyMatrix4(xc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let v=f,x=d;v<x;v++){const _=c.getX(v);Ns.fromBufferAttribute(u,_),Mc(Ns,_,l,r,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let v=f,x=d;v<x;v++)Ns.fromBufferAttribute(u,v),Mc(Ns,v,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Mc(i,t,e,n,r,s,o){const a=el.distanceSqToPoint(i);if(a<e){const l=new R;el.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Hh extends vn{constructor(t,e,n=Fi,r,s,o,a=Rn,l=Rn,c,h=ts,u=1){if(h!==ts&&h!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Vh extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Tl extends Te{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],f=[],d=[];let v=0;const x=[],_=n/2;let g=0;D(),o===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new hn(u,3)),this.setAttribute("normal",new hn(f,3)),this.setAttribute("uv",new hn(d,2));function D(){const M=new R,N=new R;let U=0;const B=(e-t)/n;for(let k=0;k<=s;k++){const b=[],T=k/s,I=T*(e-t)+t;for(let W=0;W<=r;W++){const q=W/r,j=q*l+a,Z=Math.sin(j),Q=Math.cos(j);N.x=I*Z,N.y=-T*n+_,N.z=I*Q,u.push(N.x,N.y,N.z),M.set(Z,B,Q).normalize(),f.push(M.x,M.y,M.z),d.push(q,1-T),b.push(v++)}x.push(b)}for(let k=0;k<r;k++)for(let b=0;b<s;b++){const T=x[b][k],I=x[b+1][k],W=x[b+1][k+1],q=x[b][k+1];(t>0||b!==0)&&(h.push(T,I,q),U+=3),(e>0||b!==s-1)&&(h.push(I,W,q),U+=3)}c.addGroup(g,U,0),g+=U}function C(M){const N=v,U=new yt,B=new R;let k=0;const b=M===!0?t:e,T=M===!0?1:-1;for(let W=1;W<=r;W++)u.push(0,_*T,0),f.push(0,T,0),d.push(.5,.5),v++;const I=v;for(let W=0;W<=r;W++){const j=W/r*l+a,Z=Math.cos(j),Q=Math.sin(j);B.x=b*Q,B.y=_*T,B.z=b*Z,u.push(B.x,B.y,B.z),f.push(0,T,0),U.x=Z*.5+.5,U.y=Q*.5*T+.5,d.push(U.x,U.y),v++}for(let W=0;W<r;W++){const q=N+W,j=I+W;M===!0?h.push(j,j+1,q):h.push(j+1,j,q),k+=3}c.addGroup(g,k,M===!0?1:2),g+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const Fs=new R,Os=new R,Ko=new R,Bs=new Un;class Ed extends Te{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const r=Math.pow(10,4),s=Math.cos(qr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let v=0;v<l;v+=3){o?(c[0]=o.getX(v),c[1]=o.getX(v+1),c[2]=o.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);const{a:x,b:_,c:g}=Bs;if(x.fromBufferAttribute(a,c[0]),_.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),Bs.getNormal(Ko),u[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,u[1]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let D=0;D<3;D++){const C=(D+1)%3,M=u[D],N=u[C],U=Bs[h[D]],B=Bs[h[C]],k=`${M}_${N}`,b=`${N}_${M}`;b in f&&f[b]?(Ko.dot(f[b].normal)<=s&&(d.push(U.x,U.y,U.z),d.push(B.x,B.y,B.z)),f[b]=null):k in f||(f[k]={index0:c[D],index1:c[C],normal:Ko.clone()})}}for(const v in f)if(f[v]){const{index0:x,index1:_}=f[v];Fs.fromBufferAttribute(a,x),Os.fromBufferAttribute(a,_),d.push(Fs.x,Fs.y,Fs.z),d.push(Os.x,Os.y,Os.z)}this.setAttribute("position",new hn(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const h=n[r],f=n[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new yt:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new R,r=[],s=[],o=[],a=new R,l=new Ae;for(let d=0;d<=t;d++){const v=d/t;r[d]=this.getTangentAt(v,new R)}s[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(ge(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,v))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(ge(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let v=1;v<=t;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],d*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class wl extends qn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class bd extends wl{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Al(){let i=0,t=0,e=0,n=0;function r(s,o,a,l){i=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const zs=new R,Zo=new Al,Jo=new Al,Qo=new Al;class Td extends qn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new R){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(zs.subVectors(r[0],r[1]).add(r[0]),c=zs);const u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(zs.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=zs),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),v<1e-4&&(v=x),_<1e-4&&(_=x),Zo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,v,x,_),Jo.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,v,x,_),Qo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,v,x,_)}else this.curveType==="catmullrom"&&(Zo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Jo.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Qo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Zo.calc(l),Jo.calc(l),Qo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new R().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Sc(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*i+e}function wd(i,t){const e=1-i;return e*e*t}function Ad(i,t){return 2*(1-i)*i*t}function Cd(i,t){return i*i*t}function jr(i,t,e,n){return wd(i,t)+Ad(i,e)+Cd(i,n)}function Rd(i,t){const e=1-i;return e*e*e*t}function Pd(i,t){const e=1-i;return 3*e*e*i*t}function Dd(i,t){return 3*(1-i)*i*i*t}function Ld(i,t){return i*i*i*t}function Kr(i,t,e,n,r){return Rd(i,t)+Pd(i,e)+Dd(i,n)+Ld(i,r)}class Gh extends qn{constructor(t=new yt,e=new yt,n=new yt,r=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new yt){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Kr(t,r.x,s.x,o.x,a.x),Kr(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Id extends qn{constructor(t=new R,e=new R,n=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new R){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Kr(t,r.x,s.x,o.x,a.x),Kr(t,r.y,s.y,o.y,a.y),Kr(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wh extends qn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ud extends qn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xh extends qn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(jr(t,r.x,s.x,o.x),jr(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nd extends qn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(jr(t,r.x,s.x,o.x),jr(t,r.y,s.y,o.y),jr(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $h extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Sc(a,l.x,c.x,h.x,u.x),Sc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new yt().fromArray(r))}return this}}var nl=Object.freeze({__proto__:null,ArcCurve:bd,CatmullRomCurve3:Td,CubicBezierCurve:Gh,CubicBezierCurve3:Id,EllipseCurve:wl,LineCurve:Wh,LineCurve3:Ud,QuadraticBezierCurve:Xh,QuadraticBezierCurve3:Nd,SplineCurve:$h});class Fd extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new nl[r.type]().fromJSON(r))}return this}}class Ec extends Fd{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Wh(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new Xh(this.currentPoint.clone(),new yt(t,e),new yt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){const a=new Gh(this.currentPoint.clone(),new yt(t,e),new yt(n,r),new yt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new $h(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,o,a,l),this}absellipse(t,e,n,r,s,o,a,l){const c=new wl(t,e,n,r,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Cl extends Ec{constructor(t){super(t),this.uuid=wr(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new Ec().fromJSON(r))}return this}}function Od(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=Yh(i,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Vd(i,t,s,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<r;f+=e){const d=i[f],v=i[f+1];d<a&&(a=d),v<l&&(l=v),d>h&&(h=d),v>u&&(u=v)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return is(s,o,e,a,l,c,0),o}function Yh(i,t,e,n,r){let s;if(r===Qd(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=bc(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=bc(o/n|0,i[o],i[o+1],s);return s&&br(s,s.next)&&(ss(s),s=s.next),s}function zi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(br(e,e.next)||$e(e.prev,e,e.next)===0)){if(ss(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function is(i,t,e,n,r,s,o){if(!i)return;!o&&s&&Yd(i,n,r,s);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?zd(i,n,r,s):Bd(i)){t.push(l.i,i.i,c.i),ss(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=kd(zi(i),t),is(i,t,e,n,r,s,2)):o===2&&Hd(i,t,e,n,r,s):is(zi(i),t,e,n,r,s,1);break}}}function Bd(i){const t=i.prev,e=i,n=i.next;if($e(t,e,n)>=0)return!1;const r=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(r,s,o),u=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c);let v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=f&&v.y>=u&&v.y<=d&&Xr(r,a,s,l,o,c,v.x,v.y)&&$e(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function zd(i,t,e,n){const r=i.prev,s=i,o=i.next;if($e(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,l,c),v=Math.min(h,u,f),x=Math.max(a,l,c),_=Math.max(h,u,f),g=il(d,v,t,e,n),D=il(x,_,t,e,n);let C=i.prevZ,M=i.nextZ;for(;C&&C.z>=g&&M&&M.z<=D;){if(C.x>=d&&C.x<=x&&C.y>=v&&C.y<=_&&C!==r&&C!==o&&Xr(a,h,l,u,c,f,C.x,C.y)&&$e(C.prev,C,C.next)>=0||(C=C.prevZ,M.x>=d&&M.x<=x&&M.y>=v&&M.y<=_&&M!==r&&M!==o&&Xr(a,h,l,u,c,f,M.x,M.y)&&$e(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;C&&C.z>=g;){if(C.x>=d&&C.x<=x&&C.y>=v&&C.y<=_&&C!==r&&C!==o&&Xr(a,h,l,u,c,f,C.x,C.y)&&$e(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;M&&M.z<=D;){if(M.x>=d&&M.x<=x&&M.y>=v&&M.y<=_&&M!==r&&M!==o&&Xr(a,h,l,u,c,f,M.x,M.y)&&$e(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function kd(i,t){let e=i;do{const n=e.prev,r=e.next.next;!br(n,r)&&jh(n,e,e.next,r)&&rs(n,r)&&rs(r,n)&&(t.push(n.i,e.i,r.i),ss(e),ss(e.next),e=i=r),e=e.next}while(e!==i);return zi(e)}function Hd(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kd(o,a)){let l=Kh(o,a);o=zi(o,o.next),l=zi(l,l.next),is(o,t,e,n,r,s,0),is(l,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Vd(i,t,e,n){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,l=s<o-1?t[s+1]*n:i.length,c=Yh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(jd(c))}r.sort(Gd);for(let s=0;s<r.length;s++)e=Wd(r[s],e);return e}function Gd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Wd(i,t){const e=Xd(i,t);if(!e)return t;const n=Kh(e,i);return zi(n,n.next),zi(e,e.next)}function Xd(i,t){let e=t;const n=i.x,r=i.y;let s=-1/0,o;if(br(i,e))return e;do{if(br(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&qh(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){const u=Math.abs(r-e.y)/(n-e.x);rs(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&$d(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function $d(i,t){return $e(i.prev,i,t.prev)<0&&$e(t.next,i,i.next)<0}function Yd(i,t,e,n){let r=i;do r.z===0&&(r.z=il(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,qd(r)}function qd(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function il(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function jd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qh(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function Xr(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&qh(i,t,e,n,r,s,o,a)}function Kd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Zd(i,t)&&(rs(i,t)&&rs(t,i)&&Jd(i,t)&&($e(i.prev,i,t.prev)||$e(i,t.prev,t))||br(i,t)&&$e(i.prev,i,i.next)>0&&$e(t.prev,t,t.next)>0)}function $e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function br(i,t){return i.x===t.x&&i.y===t.y}function jh(i,t,e,n){const r=Hs($e(i,t,e)),s=Hs($e(i,t,n)),o=Hs($e(e,n,i)),a=Hs($e(e,n,t));return!!(r!==s&&o!==a||r===0&&ks(i,e,t)||s===0&&ks(i,n,t)||o===0&&ks(e,i,n)||a===0&&ks(e,t,n))}function ks(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Hs(i){return i>0?1:i<0?-1:0}function Zd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&jh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function rs(i,t){return $e(i.prev,i,i.next)<0?$e(i,t,i.next)>=0&&$e(i,i.prev,t)>=0:$e(i,t,i.prev)<0||$e(i,i.next,t)<0}function Jd(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Kh(i,t){const e=rl(i.i,i.x,i.y),n=rl(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function bc(i,t,e,n){const r=rl(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ss(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qd(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class tp{static triangulate(t,e,n=2){return Od(t,e,n)}}class mr{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return mr.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];Tc(t),wc(n,t);let o=t.length;e.forEach(Tc);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,wc(n,e[l]);const a=tp.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Tc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function wc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class po extends Te{constructor(t=new Cl([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new hn(r,3)),this.setAttribute("uv",new hn(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,D=e.UVGenerator!==void 0?e.UVGenerator:ep;let C,M=!1,N,U,B,k;g&&(C=g.getSpacedPoints(h),M=!0,f=!1,N=g.computeFrenetFrames(h,!1),U=new R,B=new R,k=new R),f||(_=0,d=0,v=0,x=0);const b=a.extractPoints(c);let T=b.shape;const I=b.holes;if(!mr.isClockWise(T)){T=T.reverse();for(let ut=0,ct=I.length;ut<ct;ut++){const ot=I[ut];mr.isClockWise(ot)&&(I[ut]=ot.reverse())}}function q(ut){const ot=10000000000000001e-36;let at=ut[0];for(let Rt=1;Rt<=ut.length;Rt++){const _t=Rt%ut.length,At=ut[_t],re=At.x-at.x,ne=At.y-at.y,A=re*re+ne*ne,y=Math.max(Math.abs(At.x),Math.abs(At.y),Math.abs(at.x),Math.abs(at.y)),Y=ot*y*y;if(A<=Y){ut.splice(_t,1),Rt--;continue}at=At}}q(T),I.forEach(q);const j=I.length,Z=T;for(let ut=0;ut<j;ut++){const ct=I[ut];T=T.concat(ct)}function Q(ut,ct,ot){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(ct,ot)}const mt=T.length;function nt(ut,ct,ot){let at,Rt,_t;const At=ut.x-ct.x,re=ut.y-ct.y,ne=ot.x-ut.x,A=ot.y-ut.y,y=At*At+re*re,Y=At*A-re*ne;if(Math.abs(Y)>Number.EPSILON){const tt=Math.sqrt(y),lt=Math.sqrt(ne*ne+A*A),it=ct.x-re/tt,Pt=ct.y+At/tt,Tt=ot.x-A/lt,Mt=ot.y+ne/lt,qt=((Tt-it)*A-(Mt-Pt)*ne)/(At*A-re*ne);at=it+At*qt-ut.x,Rt=Pt+re*qt-ut.y;const ft=at*at+Rt*Rt;if(ft<=2)return new yt(at,Rt);_t=Math.sqrt(ft/2)}else{let tt=!1;At>Number.EPSILON?ne>Number.EPSILON&&(tt=!0):At<-Number.EPSILON?ne<-Number.EPSILON&&(tt=!0):Math.sign(re)===Math.sign(A)&&(tt=!0),tt?(at=-re,Rt=At,_t=Math.sqrt(y)):(at=At,Rt=re,_t=Math.sqrt(y/2))}return new yt(at/_t,Rt/_t)}const wt=[];for(let ut=0,ct=Z.length,ot=ct-1,at=ut+1;ut<ct;ut++,ot++,at++)ot===ct&&(ot=0),at===ct&&(at=0),wt[ut]=nt(Z[ut],Z[ot],Z[at]);const Nt=[];let Wt,ce=wt.concat();for(let ut=0,ct=j;ut<ct;ut++){const ot=I[ut];Wt=[];for(let at=0,Rt=ot.length,_t=Rt-1,At=at+1;at<Rt;at++,_t++,At++)_t===Rt&&(_t=0),At===Rt&&(At=0),Wt[at]=nt(ot[at],ot[_t],ot[At]);Nt.push(Wt),ce=ce.concat(Wt)}let xe;if(_===0)xe=mr.triangulateShape(Z,I);else{const ut=[],ct=[];for(let ot=0;ot<_;ot++){const at=ot/_,Rt=d*Math.cos(at*Math.PI/2),_t=v*Math.sin(at*Math.PI/2)+x;for(let At=0,re=Z.length;At<re;At++){const ne=Q(Z[At],wt[At],_t);Zt(ne.x,ne.y,-Rt),at===0&&ut.push(ne)}for(let At=0,re=j;At<re;At++){const ne=I[At];Wt=Nt[At];const A=[];for(let y=0,Y=ne.length;y<Y;y++){const tt=Q(ne[y],Wt[y],_t);Zt(tt.x,tt.y,-Rt),at===0&&A.push(tt)}at===0&&ct.push(A)}}xe=mr.triangulateShape(ut,ct)}const Ce=xe.length,ye=v+x;for(let ut=0;ut<mt;ut++){const ct=f?Q(T[ut],ce[ut],ye):T[ut];M?(B.copy(N.normals[0]).multiplyScalar(ct.x),U.copy(N.binormals[0]).multiplyScalar(ct.y),k.copy(C[0]).add(B).add(U),Zt(k.x,k.y,k.z)):Zt(ct.x,ct.y,0)}for(let ut=1;ut<=h;ut++)for(let ct=0;ct<mt;ct++){const ot=f?Q(T[ct],ce[ct],ye):T[ct];M?(B.copy(N.normals[ut]).multiplyScalar(ot.x),U.copy(N.binormals[ut]).multiplyScalar(ot.y),k.copy(C[ut]).add(B).add(U),Zt(k.x,k.y,k.z)):Zt(ot.x,ot.y,u/h*ut)}for(let ut=_-1;ut>=0;ut--){const ct=ut/_,ot=d*Math.cos(ct*Math.PI/2),at=v*Math.sin(ct*Math.PI/2)+x;for(let Rt=0,_t=Z.length;Rt<_t;Rt++){const At=Q(Z[Rt],wt[Rt],at);Zt(At.x,At.y,u+ot)}for(let Rt=0,_t=I.length;Rt<_t;Rt++){const At=I[Rt];Wt=Nt[Rt];for(let re=0,ne=At.length;re<ne;re++){const A=Q(At[re],Wt[re],at);M?Zt(A.x,A.y+C[h-1].y,C[h-1].x+ot):Zt(A.x,A.y,u+ot)}}}st(),pt();function st(){const ut=r.length/3;if(f){let ct=0,ot=mt*ct;for(let at=0;at<Ce;at++){const Rt=xe[at];Yt(Rt[2]+ot,Rt[1]+ot,Rt[0]+ot)}ct=h+_*2,ot=mt*ct;for(let at=0;at<Ce;at++){const Rt=xe[at];Yt(Rt[0]+ot,Rt[1]+ot,Rt[2]+ot)}}else{for(let ct=0;ct<Ce;ct++){const ot=xe[ct];Yt(ot[2],ot[1],ot[0])}for(let ct=0;ct<Ce;ct++){const ot=xe[ct];Yt(ot[0]+mt*h,ot[1]+mt*h,ot[2]+mt*h)}}n.addGroup(ut,r.length/3-ut,0)}function pt(){const ut=r.length/3;let ct=0;kt(Z,ct),ct+=Z.length;for(let ot=0,at=I.length;ot<at;ot++){const Rt=I[ot];kt(Rt,ct),ct+=Rt.length}n.addGroup(ut,r.length/3-ut,1)}function kt(ut,ct){let ot=ut.length;for(;--ot>=0;){const at=ot;let Rt=ot-1;Rt<0&&(Rt=ut.length-1);for(let _t=0,At=h+_*2;_t<At;_t++){const re=mt*_t,ne=mt*(_t+1),A=ct+at+re,y=ct+Rt+re,Y=ct+Rt+ne,tt=ct+at+ne;me(A,y,Y,tt)}}}function Zt(ut,ct,ot){l.push(ut),l.push(ct),l.push(ot)}function Yt(ut,ct,ot){Ne(ut),Ne(ct),Ne(ot);const at=r.length/3,Rt=D.generateTopUV(n,r,at-3,at-2,at-1);L(Rt[0]),L(Rt[1]),L(Rt[2])}function me(ut,ct,ot,at){Ne(ut),Ne(ct),Ne(at),Ne(ct),Ne(ot),Ne(at);const Rt=r.length/3,_t=D.generateSideWallUV(n,r,Rt-6,Rt-3,Rt-2,Rt-1);L(_t[0]),L(_t[1]),L(_t[3]),L(_t[1]),L(_t[2]),L(_t[3])}function Ne(ut){r.push(l[ut*3+0]),r.push(l[ut*3+1]),r.push(l[ut*3+2])}function L(ut){s.push(ut.x),s.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return np(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new nl[r.type]().fromJSON(r)),new po(n,t.options)}}const ep={generateTopUV:function(i,t,e,n,r){const s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new yt(s,o),new yt(a,l),new yt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[r*3],d=t[r*3+1],v=t[r*3+2],x=t[s*3],_=t[s*3+1],g=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new yt(o,1-l),new yt(c,1-u),new yt(f,1-v),new yt(x,1-g)]:[new yt(a,1-l),new yt(h,1-u),new yt(d,1-v),new yt(_,1-g)]}};function np(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class mo extends Te{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=e/l,d=[],v=[],x=[],_=[];for(let g=0;g<h;g++){const D=g*f-o;for(let C=0;C<c;C++){const M=C*u-s;v.push(M,-D,0),x.push(0,0,1),_.push(C/a),_.push(1-g/l)}}for(let g=0;g<l;g++)for(let D=0;D<a;D++){const C=D+c*g,M=D+c*(g+1),N=D+1+c*(g+1),U=D+1+c*g;d.push(C,M,U),d.push(M,N,U)}this.setIndex(d),this.setAttribute("position",new hn(v,3)),this.setAttribute("normal",new hn(x,3)),this.setAttribute("uv",new hn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mo(t.width,t.height,t.widthSegments,t.heightSegments)}}class sl extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ip extends vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class rp extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class sp extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Rl extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class op extends Rl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ta=new Ae,Ac=new R,Cc=new R;class Zh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bl,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ac.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ac),Cc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cc),e.updateMatrixWorld(),ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ta,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ta)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Rc=new Ae,Gr=new R,ea=new R;class ap extends Zh{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new ze(2,1,1,1),new ze(0,1,1,1),new ze(3,1,1,1),new ze(1,1,1,1),new ze(3,0,1,1),new ze(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Gr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gr),ea.copy(n.position),ea.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ea),n.updateMatrixWorld(),r.makeTranslation(-Gr.x,-Gr.y,-Gr.z),Rc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc,n.coordinateSystem,n.reversedDepth)}}class lp extends Rl{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new ap}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Pl extends Bh{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class cp extends Zh{constructor(){super(new Pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pc extends Rl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new cp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class hp extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Dc=new Ae;class up{constructor(t,e,n=0,r=1/0){this.ray=new as(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new El,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dc),this}intersectObject(t,e=!0,n=[]){return ol(t,this,n,e),n.sort(Lc),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)ol(t[r],this,n,e);return n.sort(Lc),n}}function Lc(i,t){return i.distance-t.distance}function ol(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)ol(s[o],t,e,!0)}}class ho{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class fp extends co{constructor(t=10,e=10,n=4473924,r=8947848){n=new _e(n),r=new _e(r);const s=e/2,o=t/e,a=t/2,l=[],c=[];for(let f=0,d=0,v=-a;f<=e;f++,v+=o){l.push(-a,0,v,a,0,v),l.push(v,0,-a,v,0,a);const x=f===s?n:r;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}const h=new Te;h.setAttribute("position",new hn(l,3)),h.setAttribute("color",new hn(c,3));const u=new fi({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class dp extends ki{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Ic(i,t,e,n){const r=pp(n);switch(e){case Ch:return i*t;case _l:return i*t/r.components*r.byteLength;case vl:return i*t/r.components*r.byteLength;case Ph:return i*t*2/r.components*r.byteLength;case xl:return i*t*2/r.components*r.byteLength;case Rh:return i*t*3/r.components*r.byteLength;case zn:return i*t*4/r.components*r.byteLength;case yl:return i*t*4/r.components*r.byteLength;case Zs:case Js:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qs:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:case Ca:return Math.max(i,16)*Math.max(t,8)/4;case Ta:case Aa:return Math.max(i,8)*Math.max(t,8)/2;case Ra:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $a:case Ya:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ja:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Za:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pp(i){switch(i){case Yn:case bh:return{byteLength:1,components:1};case Jr:case Th:case os:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case Fi:case pl:case Xn:return{byteLength:4,components:1};case wh:case Ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jh(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function mp(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<u.length;d++){const v=u[f],x=u[d];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,v=u.length;d<v;d++){const x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,kp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hp=`vec3 transformedNormal = objectNormal;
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
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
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
#endif`,pm=`struct PhysicalMaterial {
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
}`,mm=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tg=`float getShadowMask() {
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
}`,eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gg=`uniform sampler2D t2D;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,Eg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Dg=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Ug=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,Og=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,kg=`#define STANDARD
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
}`,Hg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Gg=`uniform float size;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,$g=`uniform vec3 color;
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
}`,Yg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:gp,alphahash_pars_fragment:_p,alphamap_fragment:vp,alphamap_pars_fragment:xp,alphatest_fragment:yp,alphatest_pars_fragment:Mp,aomap_fragment:Sp,aomap_pars_fragment:Ep,batching_pars_vertex:bp,batching_vertex:Tp,begin_vertex:wp,beginnormal_vertex:Ap,bsdfs:Cp,iridescence_fragment:Rp,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Ip,clipping_planes_vertex:Up,color_fragment:Np,color_pars_fragment:Fp,color_pars_vertex:Op,color_vertex:Bp,common:zp,cube_uv_reflection_fragment:kp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Gp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:$p,colorspace_pars_fragment:Yp,envmap_fragment:qp,envmap_common_pars_fragment:jp,envmap_pars_fragment:Kp,envmap_pars_vertex:Zp,envmap_physical_pars_fragment:lm,envmap_vertex:Jp,fog_vertex:Qp,fog_pars_vertex:tm,fog_fragment:em,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_pars_fragment:rm,lights_lambert_fragment:sm,lights_lambert_pars_fragment:om,lights_pars_begin:am,lights_toon_fragment:cm,lights_toon_pars_fragment:hm,lights_phong_fragment:um,lights_phong_pars_fragment:fm,lights_physical_fragment:dm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:_m,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:Mm,map_fragment:Sm,map_pars_fragment:Em,map_particle_fragment:bm,map_particle_pars_fragment:Tm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Am,morphinstance_vertex:Cm,morphcolor_vertex:Rm,morphnormal_vertex:Pm,morphtarget_pars_vertex:Dm,morphtarget_vertex:Lm,normal_fragment_begin:Im,normal_fragment_maps:Um,normal_pars_fragment:Nm,normal_pars_vertex:Fm,normal_vertex:Om,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Vm,opaque_fragment:Gm,packing:Wm,premultiplied_alpha_fragment:Xm,project_vertex:$m,dithering_fragment:Ym,dithering_pars_fragment:qm,roughnessmap_fragment:jm,roughnessmap_pars_fragment:Km,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:Jm,shadowmap_vertex:Qm,shadowmask_pars_fragment:tg,skinbase_vertex:eg,skinning_pars_vertex:ng,skinning_vertex:ig,skinnormal_vertex:rg,specularmap_fragment:sg,specularmap_pars_fragment:og,tonemapping_fragment:ag,tonemapping_pars_fragment:lg,transmission_fragment:cg,transmission_pars_fragment:hg,uv_pars_fragment:ug,uv_pars_vertex:fg,uv_vertex:dg,worldpos_vertex:pg,background_vert:mg,background_frag:gg,backgroundCube_vert:_g,backgroundCube_frag:vg,cube_vert:xg,cube_frag:yg,depth_vert:Mg,depth_frag:Sg,distanceRGBA_vert:Eg,distanceRGBA_frag:bg,equirect_vert:Tg,equirect_frag:wg,linedashed_vert:Ag,linedashed_frag:Cg,meshbasic_vert:Rg,meshbasic_frag:Pg,meshlambert_vert:Dg,meshlambert_frag:Lg,meshmatcap_vert:Ig,meshmatcap_frag:Ug,meshnormal_vert:Ng,meshnormal_frag:Fg,meshphong_vert:Og,meshphong_frag:Bg,meshphysical_vert:zg,meshphysical_frag:kg,meshtoon_vert:Hg,meshtoon_frag:Vg,points_vert:Gg,points_frag:Wg,shadow_vert:Xg,shadow_frag:$g,sprite_vert:Yg,sprite_frag:qg},Ut={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Gn={basic:{uniforms:gn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:gn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new _e(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:gn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:gn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:gn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new _e(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:gn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:gn([Ut.points,Ut.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:gn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:gn([Ut.common,Ut.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:gn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:gn([Ut.sprite,Ut.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:gn([Ut.common,Ut.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:gn([Ut.lights,Ut.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Gn.physical={uniforms:gn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const Vs={r:0,b:0,g:0},wi=new kn,jg=new Ae;function Kg(i,t,e,n,r,s,o){const a=new _e(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function v(C){let M=C.isScene===!0?C.background:null;return M&&M.isTexture&&(M=(C.backgroundBlurriness>0?e:t).get(M)),M}function x(C){let M=!1;const N=v(C);N===null?g(a,l):N&&N.isColor&&(g(N,1),M=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(C,M){const N=v(M);N&&(N.isCubeTexture||N.mapping===fo)?(h===void 0&&(h=new qe(new Ar(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Er(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,B,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),wi.copy(M.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=N,h.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jg.makeRotationFromEuler(wi)),h.material.toneMapped=we.getTransfer(N.colorSpace)!==Oe,(u!==N||f!==N.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=N,f=N.version,d=i.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null)):N&&N.isTexture&&(c===void 0&&(c=new qe(new mo(2,2),new _i({name:"BackgroundMaterial",uniforms:Er(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=N,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=we.getTransfer(N.colorSpace)!==Oe,N.matrixAutoUpdate===!0&&N.updateMatrix(),c.material.uniforms.uvTransform.value.copy(N.matrix),(u!==N||f!==N.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=N,f=N.version,d=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function g(C,M){C.getRGB(Vs,Oh(i)),n.buffers.color.setClear(Vs.r,Vs.g,Vs.b,M,o)}function D(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(C,M=1){a.set(C),l=M,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,g(a,l)},render:x,addToRenderList:_,dispose:D}}function Zg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(T,I,W,q,j){let Z=!1;const Q=u(q,W,I);s!==Q&&(s=Q,c(s.object)),Z=d(T,q,W,j),Z&&v(T,q,W,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,M(T,I,W,q),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,I,W){const q=W.wireframe===!0;let j=n[T.id];j===void 0&&(j={},n[T.id]=j);let Z=j[I.id];Z===void 0&&(Z={},j[I.id]=Z);let Q=Z[q];return Q===void 0&&(Q=f(l()),Z[q]=Q),Q}function f(T){const I=[],W=[],q=[];for(let j=0;j<e;j++)I[j]=0,W[j]=0,q[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:W,attributeDivisors:q,object:T,attributes:{},index:null}}function d(T,I,W,q){const j=s.attributes,Z=I.attributes;let Q=0;const mt=W.getAttributes();for(const nt in mt)if(mt[nt].location>=0){const Nt=j[nt];let Wt=Z[nt];if(Wt===void 0&&(nt==="instanceMatrix"&&T.instanceMatrix&&(Wt=T.instanceMatrix),nt==="instanceColor"&&T.instanceColor&&(Wt=T.instanceColor)),Nt===void 0||Nt.attribute!==Wt||Wt&&Nt.data!==Wt.data)return!0;Q++}return s.attributesNum!==Q||s.index!==q}function v(T,I,W,q){const j={},Z=I.attributes;let Q=0;const mt=W.getAttributes();for(const nt in mt)if(mt[nt].location>=0){let Nt=Z[nt];Nt===void 0&&(nt==="instanceMatrix"&&T.instanceMatrix&&(Nt=T.instanceMatrix),nt==="instanceColor"&&T.instanceColor&&(Nt=T.instanceColor));const Wt={};Wt.attribute=Nt,Nt&&Nt.data&&(Wt.data=Nt.data),j[nt]=Wt,Q++}s.attributes=j,s.attributesNum=Q,s.index=q}function x(){const T=s.newAttributes;for(let I=0,W=T.length;I<W;I++)T[I]=0}function _(T){g(T,0)}function g(T,I){const W=s.newAttributes,q=s.enabledAttributes,j=s.attributeDivisors;W[T]=1,q[T]===0&&(i.enableVertexAttribArray(T),q[T]=1),j[T]!==I&&(i.vertexAttribDivisor(T,I),j[T]=I)}function D(){const T=s.newAttributes,I=s.enabledAttributes;for(let W=0,q=I.length;W<q;W++)I[W]!==T[W]&&(i.disableVertexAttribArray(W),I[W]=0)}function C(T,I,W,q,j,Z,Q){Q===!0?i.vertexAttribIPointer(T,I,W,j,Z):i.vertexAttribPointer(T,I,W,q,j,Z)}function M(T,I,W,q){x();const j=q.attributes,Z=W.getAttributes(),Q=I.defaultAttributeValues;for(const mt in Z){const nt=Z[mt];if(nt.location>=0){let wt=j[mt];if(wt===void 0&&(mt==="instanceMatrix"&&T.instanceMatrix&&(wt=T.instanceMatrix),mt==="instanceColor"&&T.instanceColor&&(wt=T.instanceColor)),wt!==void 0){const Nt=wt.normalized,Wt=wt.itemSize,ce=t.get(wt);if(ce===void 0)continue;const xe=ce.buffer,Ce=ce.type,ye=ce.bytesPerElement,st=Ce===i.INT||Ce===i.UNSIGNED_INT||wt.gpuType===pl;if(wt.isInterleavedBufferAttribute){const pt=wt.data,kt=pt.stride,Zt=wt.offset;if(pt.isInstancedInterleavedBuffer){for(let Yt=0;Yt<nt.locationSize;Yt++)g(nt.location+Yt,pt.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Yt=0;Yt<nt.locationSize;Yt++)_(nt.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let Yt=0;Yt<nt.locationSize;Yt++)C(nt.location+Yt,Wt/nt.locationSize,Ce,Nt,kt*ye,(Zt+Wt/nt.locationSize*Yt)*ye,st)}else{if(wt.isInstancedBufferAttribute){for(let pt=0;pt<nt.locationSize;pt++)g(nt.location+pt,wt.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let pt=0;pt<nt.locationSize;pt++)_(nt.location+pt);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let pt=0;pt<nt.locationSize;pt++)C(nt.location+pt,Wt/nt.locationSize,Ce,Nt,Wt*ye,Wt/nt.locationSize*pt*ye,st)}}else if(Q!==void 0){const Nt=Q[mt];if(Nt!==void 0)switch(Nt.length){case 2:i.vertexAttrib2fv(nt.location,Nt);break;case 3:i.vertexAttrib3fv(nt.location,Nt);break;case 4:i.vertexAttrib4fv(nt.location,Nt);break;default:i.vertexAttrib1fv(nt.location,Nt)}}}}D()}function N(){k();for(const T in n){const I=n[T];for(const W in I){const q=I[W];for(const j in q)h(q[j].object),delete q[j];delete I[W]}delete n[T]}}function U(T){if(n[T.id]===void 0)return;const I=n[T.id];for(const W in I){const q=I[W];for(const j in q)h(q[j].object),delete q[j];delete I[W]}delete n[T.id]}function B(T){for(const I in n){const W=n[I];if(W[T.id]===void 0)continue;const q=W[T.id];for(const j in q)h(q[j].object),delete q[j];delete W[T.id]}}function k(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:k,resetDefaultState:b,dispose:N,releaseStatesOfGeometry:U,releaseStatesOfProgram:B,initAttributes:x,enableAttribute:_,disableUnusedAttributes:D}}function Jg(i,t,e){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let v=0;v<u;v++)d+=h[v];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<c.length;v++)o(c[v],h[v],f[v]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let v=0;for(let x=0;x<u;x++)v+=h[x]*f[x];e.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Qg(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const B=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(B){return!(B!==zn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){const k=B===os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==Yn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==Xn&&!k)}function l(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),D=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=v>0,U=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:D,maxVaryings:C,maxFragmentUniforms:M,vertexTextures:N,maxSamples:U}}function t_(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new Vn,a=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const v=u.clippingPlanes,x=u.clipIntersection,_=u.clipShadows,g=i.get(u);if(!r||v===null||v.length===0||s&&!_)s?h(null):c();else{const D=s?0:n,C=D*4;let M=g.clippingState||null;l.value=M,M=h(v,f,C,d);for(let N=0;N!==C;++N)M[N]=e[N];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=D}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,v){const x=u!==null?u.length:0;let _=null;if(x!==0){if(_=l.value,v!==!0||_===null){const g=d+x*4,D=f.matrixWorldInverse;a.getNormalMatrix(D),(_===null||_.length<g)&&(_=new Float32Array(g));for(let C=0,M=d;C!==x;++C,M+=4)o.copy(u[C]).applyMatrix4(D,a),o.normal.toArray(_,M),_[M+3]=o.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,_}}function e_(i){let t=new WeakMap;function e(o,a){return a===Ma?o.mapping=yr:a===Sa&&(o.mapping=Mr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ma||a===Sa)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new md(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const gr=4,Uc=[.125,.215,.35,.446,.526,.582],Li=20,na=new Pl,Nc=new _e;let ia=null,ra=0,sa=0,oa=!1;const Pi=(1+Math.sqrt(5))/2,cr=1/Pi,Fc=[new R(-Pi,cr,0),new R(Pi,cr,0),new R(-cr,0,Pi),new R(cr,0,Pi),new R(0,Pi,-cr),new R(0,Pi,cr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],n_=new R;class al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=n_}=s;ia=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ia,ra,sa),this._renderer.xr.enabled=oa,t.scissorTest=!1,Gs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yr||t.mapping===Mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ia=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:os,format:zn,colorSpace:Sr,depthBuffer:!1},r=Oc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i_(s)),this._blurMaterial=r_(s,t,e)}return r}_compileMaterial(t){const e=new qe(this._lodPlanes[0],t);this._renderer.compile(e,na)}_sceneToCubeUV(t,e,n,r,s){const l=new Cn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Nc),u.toneMapping=pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const x=new oo({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),_=new qe(new Ar,x);let g=!1;const D=t.background;D?D.isColor&&(x.color.copy(D),t.background=null,g=!0):(x.color.copy(Nc),g=!0);for(let C=0;C<6;C++){const M=C%3;M===0?(l.up.set(0,c[C],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[C],s.y,s.z)):M===1?(l.up.set(0,0,c[C]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[C],s.z)):(l.up.set(0,c[C],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[C]));const N=this._cubeSize;Gs(r,M*N,C>2?N:0,N,N),u.setRenderTarget(r),g&&u.render(_,l),u.render(t,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=D}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===yr||t.mapping===Mr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bc());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new qe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Gs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,na)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Fc[(r-s-1)%Fc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new qe(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Li-1),x=s/v,_=isFinite(s)?1+Math.floor(h*x):Li;_>Li&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Li}`);const g=[];let D=0;for(let B=0;B<Li;++B){const k=B/x,b=Math.exp(-k*k/2);g.push(b),B===0?D+=b:B<_&&(D+=2*b)}for(let B=0;B<g.length;B++)g[B]=g[B]/D;f.envMap.value=t.texture,f.samples.value=_,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:C}=this;f.dTheta.value=v,f.mipInt.value=C-n;const M=this._sizeLods[r],N=3*M*(r>C-gr?r-C+gr:0),U=4*(this._cubeSize-M);Gs(e,N,U,3*M,2*M),l.setRenderTarget(e),l.render(u,na)}}function i_(i){const t=[],e=[],n=[];let r=i;const s=i-gr+1+Uc.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>i-gr?l=Uc[o-i+gr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,v=6,x=3,_=2,g=1,D=new Float32Array(x*v*d),C=new Float32Array(_*v*d),M=new Float32Array(g*v*d);for(let U=0;U<d;U++){const B=U%3*2/3-1,k=U>2?0:-1,b=[B,k,0,B+2/3,k,0,B+2/3,k+1,0,B,k,0,B+2/3,k+1,0,B,k+1,0];D.set(b,x*v*U),C.set(f,_*v*U);const T=[U,U,U,U,U,U];M.set(T,g*v*U)}const N=new Te;N.setAttribute("position",new on(D,x)),N.setAttribute("uv",new on(C,_)),N.setAttribute("faceIndex",new on(M,g)),t.push(N),r>gr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Oc(i,t,e){const n=new Bi(i,t,e);return n.texture.mapping=fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gs(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function r_(i,t,e){const n=new Float32Array(Li),r=new R(0,1,0);return new _i({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Bc(){return new _i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function zc(){return new _i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Dl(){return`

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
	`}function s_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ma||l===Sa,h=l===yr||l===Mr;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new al(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(e===null&&(e=new al(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function o_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&ns("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function a_(i,t,e,n){const r={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,v=u.attributes.position;let x=0;if(d!==null){const D=d.array;x=d.version;for(let C=0,M=D.length;C<M;C+=3){const N=D[C+0],U=D[C+1],B=D[C+2];f.push(N,U,U,B,B,N)}}else if(v!==void 0){const D=v.array;x=v.version;for(let C=0,M=D.length/3-1;C<M;C+=3){const N=C+0,U=C+1,B=C+2;f.push(N,U,U,B,B,N)}}else return;const _=new(Lh(f)?Fh:Nh)(f,1);_.version=x;const g=s.get(u);g&&t.remove(g),s.set(u,_)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function l_(i,t,e){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,v){v!==0&&(i.drawElementsInstanced(n,d,s,f*o,v),e.update(d,n,v))}function h(f,d,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,v);let _=0;for(let g=0;g<v;g++)_+=d[g];e.update(_,n,1)}function u(f,d,v,x){if(v===0)return;const _=t.get("WEBGL_multi_draw");if(_===null)for(let g=0;g<f.length;g++)c(f[g]/o,d[g],x[g]);else{_.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,v);let g=0;for(let D=0;D<v;D++)g+=d[D]*x[D];e.update(g,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function c_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function h_(i,t,e){const n=new WeakMap,r=new ze;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let b=function(){B.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],D=a.morphAttributes.color||[];let C=0;d===!0&&(C=1),v===!0&&(C=2),x===!0&&(C=3);let M=a.attributes.position.count*C,N=1;M>t.maxTextureSize&&(N=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const U=new Float32Array(M*N*4*u),B=new Ih(U,M,N,u);B.type=Xn,B.needsUpdate=!0;const k=C*4;for(let T=0;T<u;T++){const I=_[T],W=g[T],q=D[T],j=M*N*4*T;for(let Z=0;Z<I.count;Z++){const Q=Z*k;d===!0&&(r.fromBufferAttribute(I,Z),U[j+Q+0]=r.x,U[j+Q+1]=r.y,U[j+Q+2]=r.z,U[j+Q+3]=0),v===!0&&(r.fromBufferAttribute(W,Z),U[j+Q+4]=r.x,U[j+Q+5]=r.y,U[j+Q+6]=r.z,U[j+Q+7]=0),x===!0&&(r.fromBufferAttribute(q,Z),U[j+Q+8]=r.x,U[j+Q+9]=r.y,U[j+Q+10]=r.z,U[j+Q+11]=q.itemSize===4?r.w:1)}}f={count:u,texture:B,size:new yt(M,N)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const v=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function u_(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const Qh=new vn,kc=new Hh(1,1),tu=new Ih,eu=new Jf,nu=new zh,Hc=[],Vc=[],Gc=new Float32Array(16),Wc=new Float32Array(9),Xc=new Float32Array(4);function Cr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Hc[r];if(s===void 0&&(s=new Float32Array(r),Hc[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function go(i,t){let e=Vc[t];e===void 0&&(e=new Int32Array(t),Vc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function f_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function d_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function p_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function m_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function g_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Xc.set(n),i.uniformMatrix2fv(this.addr,!1,Xc),tn(e,n)}}function __(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Wc.set(n),i.uniformMatrix3fv(this.addr,!1,Wc),tn(e,n)}}function v_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Gc.set(n),i.uniformMatrix4fv(this.addr,!1,Gc),tn(e,n)}}function x_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function y_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function M_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function S_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function E_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function b_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function T_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function w_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function A_(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(kc.compareFunction=Dh,s=kc):s=Qh,e.setTexture2D(t||s,r)}function C_(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||eu,r)}function R_(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||nu,r)}function P_(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||tu,r)}function D_(i){switch(i){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return __;case 35676:return v_;case 5124:case 35670:return x_;case 35667:case 35671:return y_;case 35668:case 35672:return M_;case 35669:case 35673:return S_;case 5125:return E_;case 36294:return b_;case 36295:return T_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return P_}}function L_(i,t){i.uniform1fv(this.addr,t)}function I_(i,t){const e=Cr(t,this.size,2);i.uniform2fv(this.addr,e)}function U_(i,t){const e=Cr(t,this.size,3);i.uniform3fv(this.addr,e)}function N_(i,t){const e=Cr(t,this.size,4);i.uniform4fv(this.addr,e)}function F_(i,t){const e=Cr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function O_(i,t){const e=Cr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function B_(i,t){const e=Cr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function z_(i,t){i.uniform1iv(this.addr,t)}function k_(i,t){i.uniform2iv(this.addr,t)}function H_(i,t){i.uniform3iv(this.addr,t)}function V_(i,t){i.uniform4iv(this.addr,t)}function G_(i,t){i.uniform1uiv(this.addr,t)}function W_(i,t){i.uniform2uiv(this.addr,t)}function X_(i,t){i.uniform3uiv(this.addr,t)}function $_(i,t){i.uniform4uiv(this.addr,t)}function Y_(i,t,e){const n=this.cache,r=t.length,s=go(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Qh,s[o])}function q_(i,t,e){const n=this.cache,r=t.length,s=go(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||eu,s[o])}function j_(i,t,e){const n=this.cache,r=t.length,s=go(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||nu,s[o])}function K_(i,t,e){const n=this.cache,r=t.length,s=go(e,r);Qe(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||tu,s[o])}function Z_(i){switch(i){case 5126:return L_;case 35664:return I_;case 35665:return U_;case 35666:return N_;case 35674:return F_;case 35675:return O_;case 35676:return B_;case 5124:case 35670:return z_;case 35667:case 35671:return k_;case 35668:case 35672:return H_;case 35669:case 35673:return V_;case 5125:return G_;case 36294:return W_;case 36295:return X_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return K_}}class J_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=D_(e.type)}}class Q_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z_(e.type)}}class tv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const aa=/(\w+)(\])?(\[|\.)?/g;function $c(i,t){i.seq.push(t),i.map[t.id]=t}function ev(i,t,e){const n=i.name,r=n.length;for(aa.lastIndex=0;;){const s=aa.exec(n),o=aa.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){$c(e,c===void 0?new J_(a,i,t):new Q_(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new tv(a),$c(e,u)),e=u}}}class no{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);ev(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function Yc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const nv=37297;let iv=0;function rv(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const qc=new fe;function sv(i){we._getMatrix(qc,we.workingColorSpace,i);const t=`mat3( ${qc.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case io:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+rv(i.getShaderSource(t),a)}else return s}function ov(i,t){const e=sv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function av(i,t){let e;switch(t){case wf:e="Linear";break;case Af:e="Reinhard";break;case Cf:e="Cineon";break;case Sh:e="ACESFilmic";break;case Pf:e="AgX";break;case Df:e="Neutral";break;case Rf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ws=new R;function lv(){we.getLuminanceCoefficients(Ws);const i=Ws.x.toFixed(4),t=Ws.y.toFixed(4),e=Ws.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function hv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function uv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function $r(i){return i!==""}function Kc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(i){return i.replace(fv,pv)}const dv=new Map;function pv(i,t){let e=pe[t];if(e===void 0){const n=dv.get(t);if(n!==void 0)e=pe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ll(e)}const mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jc(i){return i.replace(mv,gv)}function gv(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Qc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function _v(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function vv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yr:case Mr:t="ENVMAP_TYPE_CUBE";break;case fo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Mr:t="ENVMAP_MODE_REFRACTION";break}return t}function yv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dl:t="ENVMAP_BLENDING_MULTIPLY";break;case bf:t="ENVMAP_BLENDING_MIX";break;case Tf:t="ENVMAP_BLENDING_ADD";break}return t}function Mv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Sv(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=_v(e),c=vv(e),h=xv(e),u=yv(e),f=Mv(e),d=cv(e),v=hv(s),x=r.createProgram();let _,g,D=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter($r).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter($r).join(`
`),g.length>0&&(g+=`
`)):(_=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),g=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?pe.tonemapping_pars_fragment:"",e.toneMapping!==pi?av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,ov("linearToOutputTexel",e.outputColorSpace),lv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),o=ll(o),o=Kc(o,e),o=Zc(o,e),a=ll(a),a=Kc(a,e),a=Zc(a,e),o=Jc(o),a=Jc(a),e.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const C=D+_+o,M=D+g+a,N=Yc(r,r.VERTEX_SHADER,C),U=Yc(r,r.FRAGMENT_SHADER,M);r.attachShader(x,N),r.attachShader(x,U),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function B(I){if(i.debug.checkShaderErrors){const W=r.getProgramInfoLog(x)||"",q=r.getShaderInfoLog(N)||"",j=r.getShaderInfoLog(U)||"",Z=W.trim(),Q=q.trim(),mt=j.trim();let nt=!0,wt=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,N,U);else{const Nt=jc(r,N,"vertex"),Wt=jc(r,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Z+`
`+Nt+`
`+Wt)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(Q===""||mt==="")&&(wt=!1);wt&&(I.diagnostics={runnable:nt,programLog:Z,vertexShader:{log:Q,prefix:_},fragmentShader:{log:mt,prefix:g}})}r.deleteShader(N),r.deleteShader(U),k=new no(r,x),b=uv(r,x)}let k;this.getUniforms=function(){return k===void 0&&B(this),k};let b;this.getAttributes=function(){return b===void 0&&B(this),b};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(x,nv)),T},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=N,this.fragmentShader=U,this}let Ev=0;class bv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Tv(t),e.set(t,n)),n}}class Tv{constructor(t){this.id=Ev++,this.code=t,this.usedTimes=0}}function wv(i,t,e,n,r,s,o){const a=new El,l=new bv,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function _(b,T,I,W,q){const j=W.fog,Z=q.geometry,Q=b.isMeshStandardMaterial?W.environment:null,mt=(b.isMeshStandardMaterial?e:t).get(b.envMap||Q),nt=mt&&mt.mapping===fo?mt.image.height:null,wt=v[b.type];b.precision!==null&&(d=r.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const Nt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Wt=Nt!==void 0?Nt.length:0;let ce=0;Z.morphAttributes.position!==void 0&&(ce=1),Z.morphAttributes.normal!==void 0&&(ce=2),Z.morphAttributes.color!==void 0&&(ce=3);let xe,Ce,ye,st;if(wt){const Se=Gn[wt];xe=Se.vertexShader,Ce=Se.fragmentShader}else xe=b.vertexShader,Ce=b.fragmentShader,l.update(b),ye=l.getVertexShaderID(b),st=l.getFragmentShaderID(b);const pt=i.getRenderTarget(),kt=i.state.buffers.depth.getReversed(),Zt=q.isInstancedMesh===!0,Yt=q.isBatchedMesh===!0,me=!!b.map,Ne=!!b.matcap,L=!!mt,ut=!!b.aoMap,ct=!!b.lightMap,ot=!!b.bumpMap,at=!!b.normalMap,Rt=!!b.displacementMap,_t=!!b.emissiveMap,At=!!b.metalnessMap,re=!!b.roughnessMap,ne=b.anisotropy>0,A=b.clearcoat>0,y=b.dispersion>0,Y=b.iridescence>0,tt=b.sheen>0,lt=b.transmission>0,it=ne&&!!b.anisotropyMap,Pt=A&&!!b.clearcoatMap,Tt=A&&!!b.clearcoatNormalMap,Mt=A&&!!b.clearcoatRoughnessMap,qt=Y&&!!b.iridescenceMap,ft=Y&&!!b.iridescenceThicknessMap,Ft=tt&&!!b.sheenColorMap,ie=tt&&!!b.sheenRoughnessMap,Kt=!!b.specularMap,Lt=!!b.specularColorMap,le=!!b.specularIntensityMap,z=lt&&!!b.transmissionMap,Et=lt&&!!b.thicknessMap,Dt=!!b.gradientMap,Vt=!!b.alphaMap,vt=b.alphaTest>0,ht=!!b.alphaHash,Xt=!!b.extensions;let ae=pi;b.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(ae=i.toneMapping);const Ie={shaderID:wt,shaderType:b.type,shaderName:b.name,vertexShader:xe,fragmentShader:Ce,defines:b.defines,customVertexShaderID:ye,customFragmentShaderID:st,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Yt,batchingColor:Yt&&q._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&q.instanceColor!==null,instancingMorph:Zt&&q.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Sr,alphaToCoverage:!!b.alphaToCoverage,map:me,matcap:Ne,envMap:L,envMapMode:L&&mt.mapping,envMapCubeUVHeight:nt,aoMap:ut,lightMap:ct,bumpMap:ot,normalMap:at,displacementMap:f&&Rt,emissiveMap:_t,normalMapObjectSpace:at&&b.normalMapType===Nf,normalMapTangentSpace:at&&b.normalMapType===Ml,metalnessMap:At,roughnessMap:re,anisotropy:ne,anisotropyMap:it,clearcoat:A,clearcoatMap:Pt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Mt,dispersion:y,iridescence:Y,iridescenceMap:qt,iridescenceThicknessMap:ft,sheen:tt,sheenColorMap:Ft,sheenRoughnessMap:ie,specularMap:Kt,specularColorMap:Lt,specularIntensityMap:le,transmission:lt,transmissionMap:z,thicknessMap:Et,gradientMap:Dt,opaque:b.transparent===!1&&b.blending===_r&&b.alphaToCoverage===!1,alphaMap:Vt,alphaTest:vt,alphaHash:ht,combine:b.combine,mapUv:me&&x(b.map.channel),aoMapUv:ut&&x(b.aoMap.channel),lightMapUv:ct&&x(b.lightMap.channel),bumpMapUv:ot&&x(b.bumpMap.channel),normalMapUv:at&&x(b.normalMap.channel),displacementMapUv:Rt&&x(b.displacementMap.channel),emissiveMapUv:_t&&x(b.emissiveMap.channel),metalnessMapUv:At&&x(b.metalnessMap.channel),roughnessMapUv:re&&x(b.roughnessMap.channel),anisotropyMapUv:it&&x(b.anisotropyMap.channel),clearcoatMapUv:Pt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ie&&x(b.sheenRoughnessMap.channel),specularMapUv:Kt&&x(b.specularMap.channel),specularColorMapUv:Lt&&x(b.specularColorMap.channel),specularIntensityMapUv:le&&x(b.specularIntensityMap.channel),transmissionMapUv:z&&x(b.transmissionMap.channel),thicknessMapUv:Et&&x(b.thicknessMap.channel),alphaMapUv:Vt&&x(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(at||ne),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!Z.attributes.uv&&(me||Vt),fog:!!j,useFog:b.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:kt,skinning:q.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Wt,morphTextureStride:ce,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:me&&b.map.isVideoTexture===!0&&we.getTransfer(b.map.colorSpace)===Oe,decodeVideoTextureEmissive:_t&&b.emissiveMap.isVideoTexture===!0&&we.getTransfer(b.emissiveMap.colorSpace)===Oe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===In,flipSided:b.side===_n,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&b.extensions.multiDraw===!0||Yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function g(b){const T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)T.push(I),T.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(D(T,b),C(T,b),T.push(i.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function D(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function C(b,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){const T=v[b.type];let I;if(T){const W=Gn[T];I=ud.clone(W.uniforms)}else I=b.uniforms;return I}function N(b,T){let I;for(let W=0,q=h.length;W<q;W++){const j=h[W];if(j.cacheKey===T){I=j,++I.usedTimes;break}}return I===void 0&&(I=new Sv(i,T,b,s),h.push(I)),I}function U(b){if(--b.usedTimes===0){const T=h.indexOf(b);h[T]=h[h.length-1],h.pop(),b.destroy()}}function B(b){l.remove(b)}function k(){l.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:M,acquireProgram:N,releaseProgram:U,releaseShaderCache:B,programs:h,dispose:k}}function Av(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Cv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function th(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function eh(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(u,f,d,v,x,_){let g=i[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:v,renderOrder:u.renderOrder,z:x,group:_},i[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=v,g.renderOrder=u.renderOrder,g.z=x,g.group=_),t++,g}function a(u,f,d,v,x,_){const g=o(u,f,d,v,x,_);d.transmission>0?n.push(g):d.transparent===!0?r.push(g):e.push(g)}function l(u,f,d,v,x,_){const g=o(u,f,d,v,x,_);d.transmission>0?n.unshift(g):d.transparent===!0?r.unshift(g):e.unshift(g)}function c(u,f){e.length>1&&e.sort(u||Cv),n.length>1&&n.sort(f||th),r.length>1&&r.sort(f||th)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Rv(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new eh,i.set(n,[o])):r>=s.length?(o=new eh,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new _e};break;case"SpotLight":e={position:new R,direction:new R,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Dv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Lv=0;function Iv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Uv(i){const t=new Pv,e=Dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const r=new R,s=new Ae,o=new Ae;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,v=0,x=0,_=0,g=0,D=0,C=0,M=0,N=0,U=0,B=0;c.sort(Iv);for(let b=0,T=c.length;b<T;b++){const I=c[b],W=I.color,q=I.intensity,j=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=W.r*q,u+=W.g*q,f+=W.b*q;else if(I.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(I.sh.coefficients[Q],q);B++}else if(I.isDirectionalLight){const Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const mt=I.shadow,nt=e.get(I);nt.shadowIntensity=mt.intensity,nt.shadowBias=mt.bias,nt.shadowNormalBias=mt.normalBias,nt.shadowRadius=mt.radius,nt.shadowMapSize=mt.mapSize,n.directionalShadow[d]=nt,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=I.shadow.matrix,D++}n.directional[d]=Q,d++}else if(I.isSpotLight){const Q=t.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(W).multiplyScalar(q),Q.distance=j,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,n.spot[x]=Q;const mt=I.shadow;if(I.map&&(n.spotLightMap[N]=I.map,N++,mt.updateMatrices(I),I.castShadow&&U++),n.spotLightMatrix[x]=mt.matrix,I.castShadow){const nt=e.get(I);nt.shadowIntensity=mt.intensity,nt.shadowBias=mt.bias,nt.shadowNormalBias=mt.normalBias,nt.shadowRadius=mt.radius,nt.shadowMapSize=mt.mapSize,n.spotShadow[x]=nt,n.spotShadowMap[x]=Z,M++}x++}else if(I.isRectAreaLight){const Q=t.get(I);Q.color.copy(W).multiplyScalar(q),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),n.rectArea[_]=Q,_++}else if(I.isPointLight){const Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){const mt=I.shadow,nt=e.get(I);nt.shadowIntensity=mt.intensity,nt.shadowBias=mt.bias,nt.shadowNormalBias=mt.normalBias,nt.shadowRadius=mt.radius,nt.shadowMapSize=mt.mapSize,nt.shadowCameraNear=mt.camera.near,nt.shadowCameraFar=mt.camera.far,n.pointShadow[v]=nt,n.pointShadowMap[v]=Z,n.pointShadowMatrix[v]=I.shadow.matrix,C++}n.point[v]=Q,v++}else if(I.isHemisphereLight){const Q=t.get(I);Q.skyColor.copy(I.color).multiplyScalar(q),Q.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[g]=Q,g++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const k=n.hash;(k.directionalLength!==d||k.pointLength!==v||k.spotLength!==x||k.rectAreaLength!==_||k.hemiLength!==g||k.numDirectionalShadows!==D||k.numPointShadows!==C||k.numSpotShadows!==M||k.numSpotMaps!==N||k.numLightProbes!==B)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=_,n.point.length=v,n.hemi.length=g,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=D,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=M+N-U,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=B,k.directionalLength=d,k.pointLength=v,k.spotLength=x,k.rectAreaLength=_,k.hemiLength=g,k.numDirectionalShadows=D,k.numPointShadows=C,k.numSpotShadows=M,k.numSpotMaps=N,k.numLightProbes=B,n.version=Lv++)}function l(c,h){let u=0,f=0,d=0,v=0,x=0;const _=h.matrixWorldInverse;for(let g=0,D=c.length;g<D;g++){const C=c[g];if(C.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(_),u++}else if(C.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(_),M.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(_),d++}else if(C.isRectAreaLight){const M=n.rectArea[v];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(_),o.identity(),s.copy(C.matrixWorld),s.premultiply(_),o.extractRotation(s),M.halfWidth.set(C.width*.5,0,0),M.halfHeight.set(0,C.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(C.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(_),f++}else if(C.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(C.matrixWorld),M.direction.transformDirection(_),x++}}}return{setup:a,setupView:l,state:n}}function nh(i){const t=new Uv(i),e=[],n=[];function r(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Nv(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new nh(i),t.set(r,[a])):s>=o.length?(a=new nh(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ov=`uniform sampler2D shadow_pass;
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
}`;function Bv(i,t,e){let n=new bl;const r=new yt,s=new yt,o=new ze,a=new rp({depthPacking:Uf}),l=new sp,c={},h=e.maxTextureSize,u={[gi]:_n,[_n]:gi,[In]:In},f=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Fv,fragmentShader:Ov}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const v=new Te;v.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new qe(v,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mh;let g=this.type;this.render=function(U,B,k){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||U.length===0)return;const b=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),W=i.state;W.setBlending(di),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const q=g!==ni&&this.type===ni,j=g===ni&&this.type!==ni;for(let Z=0,Q=U.length;Z<Q;Z++){const mt=U[Z],nt=mt.shadow;if(nt===void 0){console.warn("THREE.WebGLShadowMap:",mt,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;r.copy(nt.mapSize);const wt=nt.getFrameExtents();if(r.multiply(wt),s.copy(nt.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/wt.x),r.x=s.x*wt.x,nt.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/wt.y),r.y=s.y*wt.y,nt.mapSize.y=s.y)),nt.map===null||q===!0||j===!0){const Wt=this.type!==ni?{minFilter:Rn,magFilter:Rn}:{};nt.map!==null&&nt.map.dispose(),nt.map=new Bi(r.x,r.y,Wt),nt.map.texture.name=mt.name+".shadowMap",nt.camera.updateProjectionMatrix()}i.setRenderTarget(nt.map),i.clear();const Nt=nt.getViewportCount();for(let Wt=0;Wt<Nt;Wt++){const ce=nt.getViewport(Wt);o.set(s.x*ce.x,s.y*ce.y,s.x*ce.z,s.y*ce.w),W.viewport(o),nt.updateMatrices(mt,Wt),n=nt.getFrustum(),M(B,k,nt.camera,mt,this.type)}nt.isPointLightShadow!==!0&&this.type===ni&&D(nt,k),nt.needsUpdate=!1}g=this.type,_.needsUpdate=!1,i.setRenderTarget(b,T,I)};function D(U,B){const k=t.update(x);f.defines.VSM_SAMPLES!==U.blurSamples&&(f.defines.VSM_SAMPLES=U.blurSamples,d.defines.VSM_SAMPLES=U.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Bi(r.x,r.y)),f.uniforms.shadow_pass.value=U.map.texture,f.uniforms.resolution.value=U.mapSize,f.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(B,null,k,f,x,null),d.uniforms.shadow_pass.value=U.mapPass.texture,d.uniforms.resolution.value=U.mapSize,d.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(B,null,k,d,x,null)}function C(U,B,k,b){let T=null;const I=k.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(I!==void 0)T=I;else if(T=k.isPointLight===!0?l:a,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const W=T.uuid,q=B.uuid;let j=c[W];j===void 0&&(j={},c[W]=j);let Z=j[q];Z===void 0&&(Z=T.clone(),j[q]=Z,B.addEventListener("dispose",N)),T=Z}if(T.visible=B.visible,T.wireframe=B.wireframe,b===ni?T.side=B.shadowSide!==null?B.shadowSide:B.side:T.side=B.shadowSide!==null?B.shadowSide:u[B.side],T.alphaMap=B.alphaMap,T.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,T.map=B.map,T.clipShadows=B.clipShadows,T.clippingPlanes=B.clippingPlanes,T.clipIntersection=B.clipIntersection,T.displacementMap=B.displacementMap,T.displacementScale=B.displacementScale,T.displacementBias=B.displacementBias,T.wireframeLinewidth=B.wireframeLinewidth,T.linewidth=B.linewidth,k.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const W=i.properties.get(T);W.light=k}return T}function M(U,B,k,b,T){if(U.visible===!1)return;if(U.layers.test(B.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&T===ni)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,U.matrixWorld);const q=t.update(U),j=U.material;if(Array.isArray(j)){const Z=q.groups;for(let Q=0,mt=Z.length;Q<mt;Q++){const nt=Z[Q],wt=j[nt.materialIndex];if(wt&&wt.visible){const Nt=C(U,wt,b,T);U.onBeforeShadow(i,U,B,k,q,Nt,nt),i.renderBufferDirect(k,null,q,Nt,U,nt),U.onAfterShadow(i,U,B,k,q,Nt,nt)}}}else if(j.visible){const Z=C(U,j,b,T);U.onBeforeShadow(i,U,B,k,q,Z,null),i.renderBufferDirect(k,null,q,Z,U,null),U.onAfterShadow(i,U,B,k,q,Z,null)}}const W=U.children;for(let q=0,j=W.length;q<j;q++)M(W[q],B,k,b,T)}function N(U){U.target.removeEventListener("dispose",N);for(const k in c){const b=c[k],T=U.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}const zv={[pa]:ma,[ga]:xa,[_a]:ya,[xr]:va,[ma]:pa,[xa]:ga,[ya]:_a,[va]:xr};function kv(i,t){function e(){let z=!1;const Et=new ze;let Dt=null;const Vt=new ze(0,0,0,0);return{setMask:function(vt){Dt!==vt&&!z&&(i.colorMask(vt,vt,vt,vt),Dt=vt)},setLocked:function(vt){z=vt},setClear:function(vt,ht,Xt,ae,Ie){Ie===!0&&(vt*=ae,ht*=ae,Xt*=ae),Et.set(vt,ht,Xt,ae),Vt.equals(Et)===!1&&(i.clearColor(vt,ht,Xt,ae),Vt.copy(Et))},reset:function(){z=!1,Dt=null,Vt.set(-1,0,0,0)}}}function n(){let z=!1,Et=!1,Dt=null,Vt=null,vt=null;return{setReversed:function(ht){if(Et!==ht){const Xt=t.get("EXT_clip_control");ht?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),Et=ht;const ae=vt;vt=null,this.setClear(ae)}},getReversed:function(){return Et},setTest:function(ht){ht?pt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(ht){Dt!==ht&&!z&&(i.depthMask(ht),Dt=ht)},setFunc:function(ht){if(Et&&(ht=zv[ht]),Vt!==ht){switch(ht){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Vt=ht}},setLocked:function(ht){z=ht},setClear:function(ht){vt!==ht&&(Et&&(ht=1-ht),i.clearDepth(ht),vt=ht)},reset:function(){z=!1,Dt=null,Vt=null,vt=null,Et=!1}}}function r(){let z=!1,Et=null,Dt=null,Vt=null,vt=null,ht=null,Xt=null,ae=null,Ie=null;return{setTest:function(Se){z||(Se?pt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Se){Et!==Se&&!z&&(i.stencilMask(Se),Et=Se)},setFunc:function(Se,mn,Pn){(Dt!==Se||Vt!==mn||vt!==Pn)&&(i.stencilFunc(Se,mn,Pn),Dt=Se,Vt=mn,vt=Pn)},setOp:function(Se,mn,Pn){(ht!==Se||Xt!==mn||ae!==Pn)&&(i.stencilOp(Se,mn,Pn),ht=Se,Xt=mn,ae=Pn)},setLocked:function(Se){z=Se},setClear:function(Se){Ie!==Se&&(i.clearStencil(Se),Ie=Se)},reset:function(){z=!1,Et=null,Dt=null,Vt=null,vt=null,ht=null,Xt=null,ae=null,Ie=null}}}const s=new e,o=new n,a=new r,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],v=null,x=!1,_=null,g=null,D=null,C=null,M=null,N=null,U=null,B=new _e(0,0,0),k=0,b=!1,T=null,I=null,W=null,q=null,j=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,mt=0;const nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(nt)[1]),Q=mt>=1):nt.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),Q=mt>=2);let wt=null,Nt={};const Wt=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),xe=new ze().fromArray(Wt),Ce=new ze().fromArray(ce);function ye(z,Et,Dt,Vt){const vt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(z,ht),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<Dt;Xt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(Et+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return ht}const st={};st[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(xr),ot(!1),at(Vl),pt(i.CULL_FACE),ut(di);function pt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function kt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Zt(z,Et){return u[z]!==Et?(i.bindFramebuffer(z,Et),u[z]=Et,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Et),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function Yt(z,Et){let Dt=d,Vt=!1;if(z){Dt=f.get(Et),Dt===void 0&&(Dt=[],f.set(Et,Dt));const vt=z.textures;if(Dt.length!==vt.length||Dt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Xt=vt.length;ht<Xt;ht++)Dt[ht]=i.COLOR_ATTACHMENT0+ht;Dt.length=vt.length,Vt=!0}}else Dt[0]!==i.BACK&&(Dt[0]=i.BACK,Vt=!0);Vt&&i.drawBuffers(Dt)}function me(z){return v!==z?(i.useProgram(z),v=z,!0):!1}const Ne={[Di]:i.FUNC_ADD,[af]:i.FUNC_SUBTRACT,[lf]:i.FUNC_REVERSE_SUBTRACT};Ne[cf]=i.MIN,Ne[hf]=i.MAX;const L={[uf]:i.ZERO,[ff]:i.ONE,[df]:i.SRC_COLOR,[fa]:i.SRC_ALPHA,[xf]:i.SRC_ALPHA_SATURATE,[_f]:i.DST_COLOR,[mf]:i.DST_ALPHA,[pf]:i.ONE_MINUS_SRC_COLOR,[da]:i.ONE_MINUS_SRC_ALPHA,[vf]:i.ONE_MINUS_DST_COLOR,[gf]:i.ONE_MINUS_DST_ALPHA,[yf]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[Ef]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(z,Et,Dt,Vt,vt,ht,Xt,ae,Ie,Se){if(z===di){x===!0&&(kt(i.BLEND),x=!1);return}if(x===!1&&(pt(i.BLEND),x=!0),z!==of){if(z!==_||Se!==b){if((g!==Di||M!==Di)&&(i.blendEquation(i.FUNC_ADD),g=Di,M=Di),Se)switch(z){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gl:i.blendFunc(i.ONE,i.ONE);break;case Wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}D=null,C=null,N=null,U=null,B.set(0,0,0),k=0,_=z,b=Se}return}vt=vt||Et,ht=ht||Dt,Xt=Xt||Vt,(Et!==g||vt!==M)&&(i.blendEquationSeparate(Ne[Et],Ne[vt]),g=Et,M=vt),(Dt!==D||Vt!==C||ht!==N||Xt!==U)&&(i.blendFuncSeparate(L[Dt],L[Vt],L[ht],L[Xt]),D=Dt,C=Vt,N=ht,U=Xt),(ae.equals(B)===!1||Ie!==k)&&(i.blendColor(ae.r,ae.g,ae.b,Ie),B.copy(ae),k=Ie),_=z,b=!1}function ct(z,Et){z.side===In?kt(i.CULL_FACE):pt(i.CULL_FACE);let Dt=z.side===_n;Et&&(Dt=!Dt),ot(Dt),z.blending===_r&&z.transparent===!1?ut(di):ut(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const Vt=z.stencilWrite;a.setTest(Vt),Vt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),_t(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(z){T!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),T=z)}function at(z){z!==nf?(pt(i.CULL_FACE),z!==I&&(z===Vl?i.cullFace(i.BACK):z===rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),I=z}function Rt(z){z!==W&&(Q&&i.lineWidth(z),W=z)}function _t(z,Et,Dt){z?(pt(i.POLYGON_OFFSET_FILL),(q!==Et||j!==Dt)&&(i.polygonOffset(Et,Dt),q=Et,j=Dt)):kt(i.POLYGON_OFFSET_FILL)}function At(z){z?pt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function re(z){z===void 0&&(z=i.TEXTURE0+Z-1),wt!==z&&(i.activeTexture(z),wt=z)}function ne(z,Et,Dt){Dt===void 0&&(wt===null?Dt=i.TEXTURE0+Z-1:Dt=wt);let Vt=Nt[Dt];Vt===void 0&&(Vt={type:void 0,texture:void 0},Nt[Dt]=Vt),(Vt.type!==z||Vt.texture!==Et)&&(wt!==Dt&&(i.activeTexture(Dt),wt=Dt),i.bindTexture(z,Et||st[z]),Vt.type=z,Vt.texture=Et)}function A(){const z=Nt[wt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function qt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(z){xe.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),xe.copy(z))}function ie(z){Ce.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ce.copy(z))}function Kt(z,Et){let Dt=c.get(Et);Dt===void 0&&(Dt=new WeakMap,c.set(Et,Dt));let Vt=Dt.get(z);Vt===void 0&&(Vt=i.getUniformBlockIndex(Et,z.name),Dt.set(z,Vt))}function Lt(z,Et){const Vt=c.get(Et).get(z);l.get(Et)!==Vt&&(i.uniformBlockBinding(Et,Vt,z.__bindingPointIndex),l.set(Et,Vt))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},wt=null,Nt={},u={},f=new WeakMap,d=[],v=null,x=!1,_=null,g=null,D=null,C=null,M=null,N=null,U=null,B=new _e(0,0,0),k=0,b=!1,T=null,I=null,W=null,q=null,j=null,xe.set(0,0,i.canvas.width,i.canvas.height),Ce.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pt,disable:kt,bindFramebuffer:Zt,drawBuffers:Yt,useProgram:me,setBlending:ut,setMaterial:ct,setFlipSided:ot,setCullFace:at,setLineWidth:Rt,setPolygonOffset:_t,setScissorTest:At,activeTexture:re,bindTexture:ne,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:Y,texImage2D:qt,texImage3D:ft,updateUBOMapping:Kt,uniformBlockBinding:Lt,texStorage2D:Tt,texStorage3D:Mt,texSubImage2D:tt,texSubImage3D:lt,compressedTexSubImage2D:it,compressedTexSubImage3D:Pt,scissor:Ft,viewport:ie,reset:le}}function Hv(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,y){return d?new OffscreenCanvas(A,y):so("canvas")}function x(A,y,Y){let tt=1;const lt=ne(A);if((lt.width>Y||lt.height>Y)&&(tt=Y/Math.max(lt.width,lt.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const it=Math.floor(tt*lt.width),Pt=Math.floor(tt*lt.height);u===void 0&&(u=v(it,Pt));const Tt=y?v(it,Pt):u;return Tt.width=it,Tt.height=Pt,Tt.getContext("2d").drawImage(A,0,0,it,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+it+"x"+Pt+")."),Tt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),A;return A}function _(A){return A.generateMipmaps}function g(A){i.generateMipmap(A)}function D(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(A,y,Y,tt,lt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let it=y;if(y===i.RED&&(Y===i.FLOAT&&(it=i.R32F),Y===i.HALF_FLOAT&&(it=i.R16F),Y===i.UNSIGNED_BYTE&&(it=i.R8)),y===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.R8UI),Y===i.UNSIGNED_SHORT&&(it=i.R16UI),Y===i.UNSIGNED_INT&&(it=i.R32UI),Y===i.BYTE&&(it=i.R8I),Y===i.SHORT&&(it=i.R16I),Y===i.INT&&(it=i.R32I)),y===i.RG&&(Y===i.FLOAT&&(it=i.RG32F),Y===i.HALF_FLOAT&&(it=i.RG16F),Y===i.UNSIGNED_BYTE&&(it=i.RG8)),y===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RG8UI),Y===i.UNSIGNED_SHORT&&(it=i.RG16UI),Y===i.UNSIGNED_INT&&(it=i.RG32UI),Y===i.BYTE&&(it=i.RG8I),Y===i.SHORT&&(it=i.RG16I),Y===i.INT&&(it=i.RG32I)),y===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGB16UI),Y===i.UNSIGNED_INT&&(it=i.RGB32UI),Y===i.BYTE&&(it=i.RGB8I),Y===i.SHORT&&(it=i.RGB16I),Y===i.INT&&(it=i.RGB32I)),y===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),Y===i.UNSIGNED_INT&&(it=i.RGBA32UI),Y===i.BYTE&&(it=i.RGBA8I),Y===i.SHORT&&(it=i.RGBA16I),Y===i.INT&&(it=i.RGBA32I)),y===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),y===i.RGBA){const Pt=lt?io:we.getTransfer(tt);Y===i.FLOAT&&(it=i.RGBA32F),Y===i.HALF_FLOAT&&(it=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(it=Pt===Oe?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function M(A,y){let Y;return A?y===null||y===Fi||y===Qr?Y=i.DEPTH24_STENCIL8:y===Xn?Y=i.DEPTH32F_STENCIL8:y===Jr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Fi||y===Qr?Y=i.DEPTH_COMPONENT24:y===Xn?Y=i.DEPTH_COMPONENT32F:y===Jr&&(Y=i.DEPTH_COMPONENT16),Y}function N(A,y){return _(A)===!0||A.isFramebufferTexture&&A.minFilter!==Rn&&A.minFilter!==Wn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function U(A){const y=A.target;y.removeEventListener("dispose",U),k(y),y.isVideoTexture&&h.delete(y)}function B(A){const y=A.target;y.removeEventListener("dispose",B),T(y)}function k(A){const y=n.get(A);if(y.__webglInit===void 0)return;const Y=A.source,tt=f.get(Y);if(tt){const lt=tt[y.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&b(A),Object.keys(tt).length===0&&f.delete(Y)}n.remove(A)}function b(A){const y=n.get(A);i.deleteTexture(y.__webglTexture);const Y=A.source,tt=f.get(Y);delete tt[y.__cacheKey],o.memory.textures--}function T(A){const y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(y.__webglFramebuffer[tt]))for(let lt=0;lt<y.__webglFramebuffer[tt].length;lt++)i.deleteFramebuffer(y.__webglFramebuffer[tt][lt]);else i.deleteFramebuffer(y.__webglFramebuffer[tt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[tt])}else{if(Array.isArray(y.__webglFramebuffer))for(let tt=0;tt<y.__webglFramebuffer.length;tt++)i.deleteFramebuffer(y.__webglFramebuffer[tt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let tt=0;tt<y.__webglColorRenderbuffer.length;tt++)y.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[tt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const Y=A.textures;for(let tt=0,lt=Y.length;tt<lt;tt++){const it=n.get(Y[tt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(Y[tt])}n.remove(A)}let I=0;function W(){I=0}function q(){const A=I;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),I+=1,A}function j(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function Z(A,y){const Y=n.get(A);if(A.isVideoTexture&&At(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&Y.__version!==A.version){const tt=A.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(Y,A,y);return}}else A.isExternalTexture&&(Y.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+y)}function Q(A,y){const Y=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){st(Y,A,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+y)}function mt(A,y){const Y=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){st(Y,A,y);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+y)}function nt(A,y){const Y=n.get(A);if(A.version>0&&Y.__version!==A.version){pt(Y,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+y)}const wt={[Ea]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},Nt={[Rn]:i.NEAREST,[Lf]:i.NEAREST_MIPMAP_NEAREST,[fs]:i.NEAREST_MIPMAP_LINEAR,[Wn]:i.LINEAR,[To]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},Wt={[Ff]:i.NEVER,[Vf]:i.ALWAYS,[Of]:i.LESS,[Dh]:i.LEQUAL,[Bf]:i.EQUAL,[Hf]:i.GEQUAL,[zf]:i.GREATER,[kf]:i.NOTEQUAL};function ce(A,y){if(y.type===Xn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Wn||y.magFilter===To||y.magFilter===fs||y.magFilter===Ui||y.minFilter===Wn||y.minFilter===To||y.minFilter===fs||y.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,wt[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,wt[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,wt[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Nt[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Nt[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Wt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Rn||y.minFilter!==fs&&y.minFilter!==Ui||y.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function xe(A,y){let Y=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",U));const tt=y.source;let lt=f.get(tt);lt===void 0&&(lt={},f.set(tt,lt));const it=j(y);if(it!==A.__cacheKey){lt[it]===void 0&&(lt[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),lt[it].usedTimes++;const Pt=lt[A.__cacheKey];Pt!==void 0&&(lt[A.__cacheKey].usedTimes--,Pt.usedTimes===0&&b(y)),A.__cacheKey=it,A.__webglTexture=lt[it].texture}return Y}function Ce(A,y,Y){return Math.floor(Math.floor(A/Y)/y)}function ye(A,y,Y,tt){const it=A.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,Y,tt,y.data);else{it.sort((ft,Ft)=>ft.start-Ft.start);let Pt=0;for(let ft=1;ft<it.length;ft++){const Ft=it[Pt],ie=it[ft],Kt=Ft.start+Ft.count,Lt=Ce(ie.start,y.width,4),le=Ce(Ft.start,y.width,4);ie.start<=Kt+1&&Lt===le&&Ce(ie.start+ie.count-1,y.width,4)===Lt?Ft.count=Math.max(Ft.count,ie.start+ie.count-Ft.start):(++Pt,it[Pt]=ie)}it.length=Pt+1;const Tt=i.getParameter(i.UNPACK_ROW_LENGTH),Mt=i.getParameter(i.UNPACK_SKIP_PIXELS),qt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ft=0,Ft=it.length;ft<Ft;ft++){const ie=it[ft],Kt=Math.floor(ie.start/4),Lt=Math.ceil(ie.count/4),le=Kt%y.width,z=Math.floor(Kt/y.width),Et=Lt,Dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,le),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,le,z,Et,Dt,Y,tt,y.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Tt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,qt)}}function st(A,y,Y){let tt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(tt=i.TEXTURE_3D);const lt=xe(A,y),it=y.source;e.bindTexture(tt,A.__webglTexture,i.TEXTURE0+Y);const Pt=n.get(it);if(it.version!==Pt.__version||lt===!0){e.activeTexture(i.TEXTURE0+Y);const Tt=we.getPrimaries(we.workingColorSpace),Mt=y.colorSpace===ui?null:we.getPrimaries(y.colorSpace),qt=y.colorSpace===ui||Tt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let ft=x(y.image,!1,r.maxTextureSize);ft=re(y,ft);const Ft=s.convert(y.format,y.colorSpace),ie=s.convert(y.type);let Kt=C(y.internalFormat,Ft,ie,y.colorSpace,y.isVideoTexture);ce(tt,y);let Lt;const le=y.mipmaps,z=y.isVideoTexture!==!0,Et=Pt.__version===void 0||lt===!0,Dt=it.dataReady,Vt=N(y,ft);if(y.isDepthTexture)Kt=M(y.format===es,y.type),Et&&(z?e.texStorage2D(i.TEXTURE_2D,1,Kt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Kt,ft.width,ft.height,0,Ft,ie,null));else if(y.isDataTexture)if(le.length>0){z&&Et&&e.texStorage2D(i.TEXTURE_2D,Vt,Kt,le[0].width,le[0].height);for(let vt=0,ht=le.length;vt<ht;vt++)Lt=le[vt],z?Dt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Lt.width,Lt.height,Ft,ie,Lt.data):e.texImage2D(i.TEXTURE_2D,vt,Kt,Lt.width,Lt.height,0,Ft,ie,Lt.data);y.generateMipmaps=!1}else z?(Et&&e.texStorage2D(i.TEXTURE_2D,Vt,Kt,ft.width,ft.height),Dt&&ye(y,ft,Ft,ie)):e.texImage2D(i.TEXTURE_2D,0,Kt,ft.width,ft.height,0,Ft,ie,ft.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){z&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,Kt,le[0].width,le[0].height,ft.depth);for(let vt=0,ht=le.length;vt<ht;vt++)if(Lt=le[vt],y.format!==zn)if(Ft!==null)if(z){if(Dt)if(y.layerUpdates.size>0){const Xt=Ic(Lt.width,Lt.height,y.format,y.type);for(const ae of y.layerUpdates){const Ie=Lt.data.subarray(ae*Xt/Lt.data.BYTES_PER_ELEMENT,(ae+1)*Xt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,ae,Lt.width,Lt.height,1,Ft,Ie)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Lt.width,Lt.height,ft.depth,Ft,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,Kt,Lt.width,Lt.height,ft.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Lt.width,Lt.height,ft.depth,Ft,ie,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,Kt,Lt.width,Lt.height,ft.depth,0,Ft,ie,Lt.data)}else{z&&Et&&e.texStorage2D(i.TEXTURE_2D,Vt,Kt,le[0].width,le[0].height);for(let vt=0,ht=le.length;vt<ht;vt++)Lt=le[vt],y.format!==zn?Ft!==null?z?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,Lt.width,Lt.height,Ft,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,Kt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Dt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Lt.width,Lt.height,Ft,ie,Lt.data):e.texImage2D(i.TEXTURE_2D,vt,Kt,Lt.width,Lt.height,0,Ft,ie,Lt.data)}else if(y.isDataArrayTexture)if(z){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,Kt,ft.width,ft.height,ft.depth),Dt)if(y.layerUpdates.size>0){const vt=Ic(ft.width,ft.height,y.format,y.type);for(const ht of y.layerUpdates){const Xt=ft.data.subarray(ht*vt/ft.data.BYTES_PER_ELEMENT,(ht+1)*vt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,ft.width,ft.height,1,Ft,ie,Xt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Ft,ie,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,ft.width,ft.height,ft.depth,0,Ft,ie,ft.data);else if(y.isData3DTexture)z?(Et&&e.texStorage3D(i.TEXTURE_3D,Vt,Kt,ft.width,ft.height,ft.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Ft,ie,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,ft.width,ft.height,ft.depth,0,Ft,ie,ft.data);else if(y.isFramebufferTexture){if(Et)if(z)e.texStorage2D(i.TEXTURE_2D,Vt,Kt,ft.width,ft.height);else{let vt=ft.width,ht=ft.height;for(let Xt=0;Xt<Vt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,Kt,vt,ht,0,Ft,ie,null),vt>>=1,ht>>=1}}else if(le.length>0){if(z&&Et){const vt=ne(le[0]);e.texStorage2D(i.TEXTURE_2D,Vt,Kt,vt.width,vt.height)}for(let vt=0,ht=le.length;vt<ht;vt++)Lt=le[vt],z?Dt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Ft,ie,Lt):e.texImage2D(i.TEXTURE_2D,vt,Kt,Ft,ie,Lt);y.generateMipmaps=!1}else if(z){if(Et){const vt=ne(ft);e.texStorage2D(i.TEXTURE_2D,Vt,Kt,vt.width,vt.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,ie,ft)}else e.texImage2D(i.TEXTURE_2D,0,Kt,Ft,ie,ft);_(y)&&g(tt),Pt.__version=it.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function pt(A,y,Y){if(y.image.length!==6)return;const tt=xe(A,y),lt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+Y);const it=n.get(lt);if(lt.version!==it.__version||tt===!0){e.activeTexture(i.TEXTURE0+Y);const Pt=we.getPrimaries(we.workingColorSpace),Tt=y.colorSpace===ui?null:we.getPrimaries(y.colorSpace),Mt=y.colorSpace===ui||Pt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const qt=y.isCompressedTexture||y.image[0].isCompressedTexture,ft=y.image[0]&&y.image[0].isDataTexture,Ft=[];for(let ht=0;ht<6;ht++)!qt&&!ft?Ft[ht]=x(y.image[ht],!0,r.maxCubemapSize):Ft[ht]=ft?y.image[ht].image:y.image[ht],Ft[ht]=re(y,Ft[ht]);const ie=Ft[0],Kt=s.convert(y.format,y.colorSpace),Lt=s.convert(y.type),le=C(y.internalFormat,Kt,Lt,y.colorSpace),z=y.isVideoTexture!==!0,Et=it.__version===void 0||tt===!0,Dt=lt.dataReady;let Vt=N(y,ie);ce(i.TEXTURE_CUBE_MAP,y);let vt;if(qt){z&&Et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,le,ie.width,ie.height);for(let ht=0;ht<6;ht++){vt=Ft[ht].mipmaps;for(let Xt=0;Xt<vt.length;Xt++){const ae=vt[Xt];y.format!==zn?Kt!==null?z?Dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Xt,0,0,ae.width,ae.height,Kt,ae.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Xt,le,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Xt,0,0,ae.width,ae.height,Kt,Lt,ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Xt,le,ae.width,ae.height,0,Kt,Lt,ae.data)}}}else{if(vt=y.mipmaps,z&&Et){vt.length>0&&Vt++;const ht=ne(Ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,le,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(ft){z?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ft[ht].width,Ft[ht].height,Kt,Lt,Ft[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,le,Ft[ht].width,Ft[ht].height,0,Kt,Lt,Ft[ht].data);for(let Xt=0;Xt<vt.length;Xt++){const Ie=vt[Xt].image[ht].image;z?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Xt+1,0,0,Ie.width,Ie.height,Kt,Lt,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Xt+1,le,Ie.width,Ie.height,0,Kt,Lt,Ie.data)}}else{z?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Kt,Lt,Ft[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,le,Kt,Lt,Ft[ht]);for(let Xt=0;Xt<vt.length;Xt++){const ae=vt[Xt];z?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Xt+1,0,0,Kt,Lt,ae.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Xt+1,le,Kt,Lt,ae.image[ht])}}}_(y)&&g(i.TEXTURE_CUBE_MAP),it.__version=lt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function kt(A,y,Y,tt,lt,it){const Pt=s.convert(Y.format,Y.colorSpace),Tt=s.convert(Y.type),Mt=C(Y.internalFormat,Pt,Tt,Y.colorSpace),qt=n.get(y),ft=n.get(Y);if(ft.__renderTarget=y,!qt.__hasExternalTextures){const Ft=Math.max(1,y.width>>it),ie=Math.max(1,y.height>>it);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,it,Mt,Ft,ie,y.depth,0,Pt,Tt,null):e.texImage2D(lt,it,Mt,Ft,ie,0,Pt,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),_t(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,lt,ft.__webglTexture,0,Rt(y)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,lt,ft.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(A,y,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){const tt=y.depthTexture,lt=tt&&tt.isDepthTexture?tt.type:null,it=M(y.stencilBuffer,lt),Pt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=Rt(y);_t(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,it,y.width,y.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,it,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,it,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,A)}else{const tt=y.textures;for(let lt=0;lt<tt.length;lt++){const it=tt[lt],Pt=s.convert(it.format,it.colorSpace),Tt=s.convert(it.type),Mt=C(it.internalFormat,Pt,Tt,it.colorSpace),qt=Rt(y);Y&&_t(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Mt,y.width,y.height):_t(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,Mt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yt(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(y.depthTexture);tt.__renderTarget=y,(!tt.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Z(y.depthTexture,0);const lt=tt.__webglTexture,it=Rt(y);if(y.depthTexture.format===ts)_t(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(y.depthTexture.format===es)_t(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function me(A){const y=n.get(A),Y=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const tt=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),tt){const lt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,tt.removeEventListener("dispose",lt)};tt.addEventListener("dispose",lt),y.__depthDisposeCallback=lt}y.__boundDepthTexture=tt}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const tt=A.texture.mipmaps;tt&&tt.length>0?Yt(y.__webglFramebuffer[0],A):Yt(y.__webglFramebuffer,A)}else if(Y){y.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[tt]),y.__webglDepthbuffer[tt]===void 0)y.__webglDepthbuffer[tt]=i.createRenderbuffer(),Zt(y.__webglDepthbuffer[tt],A,!1);else{const lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=y.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,it)}}else{const tt=A.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Zt(y.__webglDepthbuffer,A,!1);else{const lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,it)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(A,y,Y){const tt=n.get(A);y!==void 0&&kt(tt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&me(A)}function L(A){const y=A.texture,Y=n.get(A),tt=n.get(y);A.addEventListener("dispose",B);const lt=A.textures,it=A.isWebGLCubeRenderTarget===!0,Pt=lt.length>1;if(Pt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=y.version,o.memory.textures++),it){Y.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(y.mipmaps&&y.mipmaps.length>0){Y.__webglFramebuffer[Tt]=[];for(let Mt=0;Mt<y.mipmaps.length;Mt++)Y.__webglFramebuffer[Tt][Mt]=i.createFramebuffer()}else Y.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Tt=0;Tt<y.mipmaps.length;Tt++)Y.__webglFramebuffer[Tt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let Tt=0,Mt=lt.length;Tt<Mt;Tt++){const qt=n.get(lt[Tt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&_t(A)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Tt=0;Tt<lt.length;Tt++){const Mt=lt[Tt];Y.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Tt]);const qt=s.convert(Mt.format,Mt.colorSpace),ft=s.convert(Mt.type),Ft=C(Mt.internalFormat,qt,ft,Mt.colorSpace,A.isXRRenderTarget===!0),ie=Rt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,Ft,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(Y.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),ce(i.TEXTURE_CUBE_MAP,y);for(let Tt=0;Tt<6;Tt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Mt=0;Mt<y.mipmaps.length;Mt++)kt(Y.__webglFramebuffer[Tt][Mt],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Mt);else kt(Y.__webglFramebuffer[Tt],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);_(y)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let Tt=0,Mt=lt.length;Tt<Mt;Tt++){const qt=lt[Tt],ft=n.get(qt);let Ft=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Ft=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ft,ft.__webglTexture),ce(Ft,qt),kt(Y.__webglFramebuffer,A,qt,i.COLOR_ATTACHMENT0+Tt,Ft,0),_(qt)&&g(Ft)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Tt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,tt.__webglTexture),ce(Tt,y),y.mipmaps&&y.mipmaps.length>0)for(let Mt=0;Mt<y.mipmaps.length;Mt++)kt(Y.__webglFramebuffer[Mt],A,y,i.COLOR_ATTACHMENT0,Tt,Mt);else kt(Y.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,Tt,0);_(y)&&g(Tt),e.unbindTexture()}A.depthBuffer&&me(A)}function ut(A){const y=A.textures;for(let Y=0,tt=y.length;Y<tt;Y++){const lt=y[Y];if(_(lt)){const it=D(A),Pt=n.get(lt).__webglTexture;e.bindTexture(it,Pt),g(it),e.unbindTexture()}}}const ct=[],ot=[];function at(A){if(A.samples>0){if(_t(A)===!1){const y=A.textures,Y=A.width,tt=A.height;let lt=i.COLOR_BUFFER_BIT;const it=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(A),Tt=y.length>1;if(Tt)for(let qt=0;qt<y.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const Mt=A.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let qt=0;qt<y.length;qt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[qt]);const ft=n.get(y[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,Y,tt,0,0,Y,tt,lt,i.NEAREST),l===!0&&(ct.length=0,ot.length=0,ct.push(i.COLOR_ATTACHMENT0+qt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ct.push(it),ot.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let qt=0;qt<y.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[qt]);const ft=n.get(y[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Rt(A){return Math.min(r.maxSamples,A.samples)}function _t(A){const y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function At(A){const y=o.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function re(A,y){const Y=A.colorSpace,tt=A.format,lt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||Y!==Sr&&Y!==ui&&(we.getTransfer(Y)===Oe?(tt!==zn||lt!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),y}function ne(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=W,this.setTexture2D=Z,this.setTexture2DArray=Q,this.setTexture3D=mt,this.setTextureCube=nt,this.rebindTextures=Ne,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=_t}function Vv(i,t){function e(n,r=ui){let s;const o=we.getTransfer(r);if(n===Yn)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return i.BYTE;if(n===Th)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===os)return i.HALF_FLOAT;if(n===Ch)return i.ALPHA;if(n===Rh)return i.RGB;if(n===zn)return i.RGBA;if(n===ts)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===_l)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===Ph)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===Zs||n===Js||n===Qs||n===to)if(o===Oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Zs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Zs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Js)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===wa||n===Aa||n===Ca)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ta)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Aa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ra||n===Pa||n===Da)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ra||n===Pa)return o===Oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Da)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===La||n===Ia||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Ha||n===Va||n===Ga||n===Wa||n===Xa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===La)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ia)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ua)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Na)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fa)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oa)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ba)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===za)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ka)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ha)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ga)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wa)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xa)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===Ya||n===qa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===$a)return o===Oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ya)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ja||n===Ka||n===Za||n===Ja)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ja)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ka)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wv=`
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

}`;class Xv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Vh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new _i({vertexShader:Gv,fragmentShader:Wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qe(new mo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $v extends ki{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,v=null;const x=typeof XRWebGLBinding<"u",_=new Xv,g={},D=e.getContextAttributes();let C=null,M=null;const N=[],U=[],B=new yt;let k=null;const b=new Cn;b.viewport=new ze;const T=new Cn;T.viewport=new ze;const I=[b,T],W=new hp;let q=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let pt=N[st];return pt===void 0&&(pt=new Yo,N[st]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(st){let pt=N[st];return pt===void 0&&(pt=new Yo,N[st]=pt),pt.getGripSpace()},this.getHand=function(st){let pt=N[st];return pt===void 0&&(pt=new Yo,N[st]=pt),pt.getHandSpace()};function Z(st){const pt=U.indexOf(st.inputSource);if(pt===-1)return;const kt=N[pt];kt!==void 0&&(kt.update(st.inputSource,st.frame,c||o),kt.dispatchEvent({type:st.type,data:st.inputSource}))}function Q(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",Q),r.removeEventListener("inputsourceschange",mt);for(let st=0;st<N.length;st++){const pt=U[st];pt!==null&&(U[st]=null,N[st].disconnect(pt))}q=null,j=null,_.reset();for(const st in g)delete g[st];t.setRenderTarget(C),d=null,f=null,u=null,r=null,M=null,ye.stop(),n.isPresenting=!1,t.setPixelRatio(k),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){s=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(st){if(r=st,r!==null){if(C=t.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",Q),r.addEventListener("inputsourceschange",mt),D.xrCompatible!==!0&&await e.makeXRCompatible(),k=t.getPixelRatio(),t.getSize(B),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let kt=null,Zt=null,Yt=null;D.depth&&(Yt=D.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,kt=D.stencil?es:ts,Zt=D.stencil?Qr:Fi);const me={colorFormat:e.RGBA8,depthFormat:Yt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(me),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Bi(f.textureWidth,f.textureHeight,{format:zn,type:Yn,depthTexture:new Hh(f.textureWidth,f.textureHeight,Zt,void 0,void 0,void 0,void 0,void 0,void 0,kt),stencilBuffer:D.stencil,colorSpace:t.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const kt={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,kt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Bi(d.framebufferWidth,d.framebufferHeight,{format:zn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ye.setContext(r),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function mt(st){for(let pt=0;pt<st.removed.length;pt++){const kt=st.removed[pt],Zt=U.indexOf(kt);Zt>=0&&(U[Zt]=null,N[Zt].disconnect(kt))}for(let pt=0;pt<st.added.length;pt++){const kt=st.added[pt];let Zt=U.indexOf(kt);if(Zt===-1){for(let me=0;me<N.length;me++)if(me>=U.length){U.push(kt),Zt=me;break}else if(U[me]===null){U[me]=kt,Zt=me;break}if(Zt===-1)break}const Yt=N[Zt];Yt&&Yt.connect(kt)}}const nt=new R,wt=new R;function Nt(st,pt,kt){nt.setFromMatrixPosition(pt.matrixWorld),wt.setFromMatrixPosition(kt.matrixWorld);const Zt=nt.distanceTo(wt),Yt=pt.projectionMatrix.elements,me=kt.projectionMatrix.elements,Ne=Yt[14]/(Yt[10]-1),L=Yt[14]/(Yt[10]+1),ut=(Yt[9]+1)/Yt[5],ct=(Yt[9]-1)/Yt[5],ot=(Yt[8]-1)/Yt[0],at=(me[8]+1)/me[0],Rt=Ne*ot,_t=Ne*at,At=Zt/(-ot+at),re=At*-ot;if(pt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(re),st.translateZ(At),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),Yt[10]===-1)st.projectionMatrix.copy(pt.projectionMatrix),st.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{const ne=Ne+At,A=L+At,y=Rt-re,Y=_t+(Zt-re),tt=ut*L/A*ne,lt=ct*L/A*ne;st.projectionMatrix.makePerspective(y,Y,tt,lt,ne,A),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function Wt(st,pt){pt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(pt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(r===null)return;let pt=st.near,kt=st.far;_.texture!==null&&(_.depthNear>0&&(pt=_.depthNear),_.depthFar>0&&(kt=_.depthFar)),W.near=T.near=b.near=pt,W.far=T.far=b.far=kt,(q!==W.near||j!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),q=W.near,j=W.far),W.layers.mask=st.layers.mask|6,b.layers.mask=W.layers.mask&3,T.layers.mask=W.layers.mask&5;const Zt=st.parent,Yt=W.cameras;Wt(W,Zt);for(let me=0;me<Yt.length;me++)Wt(Yt[me],Zt);Yt.length===2?Nt(W,b,T):W.projectionMatrix.copy(b.projectionMatrix),ce(st,W,Zt)};function ce(st,pt,kt){kt===null?st.matrix.copy(pt.matrixWorld):(st.matrix.copy(kt.matrixWorld),st.matrix.invert(),st.matrix.multiply(pt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(pt.projectionMatrix),st.projectionMatrixInverse.copy(pt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Qa*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(st){l=st,f!==null&&(f.fixedFoveation=st),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=st)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(W)},this.getCameraTexture=function(st){return g[st]};let xe=null;function Ce(st,pt){if(h=pt.getViewerPose(c||o),v=pt,h!==null){const kt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Zt=!1;kt.length!==W.cameras.length&&(W.cameras.length=0,Zt=!0);for(let L=0;L<kt.length;L++){const ut=kt[L];let ct=null;if(d!==null)ct=d.getViewport(ut);else{const at=u.getViewSubImage(f,ut);ct=at.viewport,L===0&&(t.setRenderTargetTextures(M,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(M))}let ot=I[L];ot===void 0&&(ot=new Cn,ot.layers.enable(L),ot.viewport=new ze,I[L]=ot),ot.matrix.fromArray(ut.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(ut.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ct.x,ct.y,ct.width,ct.height),L===0&&(W.matrix.copy(ot.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Zt===!0&&W.cameras.push(ot)}const Yt=r.enabledFeatures;if(Yt&&Yt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const L=u.getDepthInformation(kt[0]);L&&L.isValid&&L.texture&&_.init(L,r.renderState)}if(Yt&&Yt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<kt.length;L++){const ut=kt[L].camera;if(ut){let ct=g[ut];ct||(ct=new Vh,g[ut]=ct);const ot=u.getCameraImage(ut);ct.sourceTexture=ot}}}}for(let kt=0;kt<N.length;kt++){const Zt=U[kt],Yt=N[kt];Zt!==null&&Yt!==void 0&&Yt.update(Zt,pt,c||o)}xe&&xe(st,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),v=null}const ye=new Jh;ye.setAnimationLoop(Ce),this.setAnimationLoop=function(st){xe=st},this.dispose=function(){}}}const Ai=new kn,Yv=new Ae;function qv(i,t){function e(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function n(_,g){g.color.getRGB(_.fogColor.value,Oh(i)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function r(_,g,D,C,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(_,g):g.isMeshToonMaterial?(s(_,g),u(_,g)):g.isMeshPhongMaterial?(s(_,g),h(_,g)):g.isMeshStandardMaterial?(s(_,g),f(_,g),g.isMeshPhysicalMaterial&&d(_,g,M)):g.isMeshMatcapMaterial?(s(_,g),v(_,g)):g.isMeshDepthMaterial?s(_,g):g.isMeshDistanceMaterial?(s(_,g),x(_,g)):g.isMeshNormalMaterial?s(_,g):g.isLineBasicMaterial?(o(_,g),g.isLineDashedMaterial&&a(_,g)):g.isPointsMaterial?l(_,g,D,C):g.isSpriteMaterial?c(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,e(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===_n&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,e(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===_n&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,e(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,e(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);const D=t.get(g),C=D.envMap,M=D.envMapRotation;C&&(_.envMap.value=C,Ai.copy(M),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),_.envMapRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(Ai)),_.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,_.aoMapTransform))}function o(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform))}function a(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function l(_,g,D,C){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*D,_.scale.value=C*.5,g.map&&(_.map.value=g.map,e(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function c(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function h(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function u(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function f(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function d(_,g,D){_.ior.value=g.ior,g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=D.texture,_.transmissionSamplerSize.value.set(D.width,D.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,_.specularIntensityMapTransform))}function v(_,g){g.matcap&&(_.matcap.value=g.matcap)}function x(_,g){const D=t.get(g).light;_.referencePosition.value.setFromMatrixPosition(D.matrixWorld),_.nearDistance.value=D.shadow.camera.near,_.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function jv(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(D,C){const M=C.program;n.uniformBlockBinding(D,M)}function c(D,C){let M=r[D.id];M===void 0&&(v(D),M=h(D),r[D.id]=M,D.addEventListener("dispose",_));const N=C.program;n.updateUBOMapping(D,N);const U=t.render.frame;s[D.id]!==U&&(f(D),s[D.id]=U)}function h(D){const C=u();D.__bindingPointIndex=C;const M=i.createBuffer(),N=D.__size,U=D.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,N,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,M),M}function u(){for(let D=0;D<a;D++)if(o.indexOf(D)===-1)return o.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(D){const C=r[D.id],M=D.uniforms,N=D.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let U=0,B=M.length;U<B;U++){const k=Array.isArray(M[U])?M[U]:[M[U]];for(let b=0,T=k.length;b<T;b++){const I=k[b];if(d(I,U,b,N)===!0){const W=I.__offset,q=Array.isArray(I.value)?I.value:[I.value];let j=0;for(let Z=0;Z<q.length;Z++){const Q=q[Z],mt=x(Q);typeof Q=="number"||typeof Q=="boolean"?(I.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,W+j,I.__data)):Q.isMatrix3?(I.__data[0]=Q.elements[0],I.__data[1]=Q.elements[1],I.__data[2]=Q.elements[2],I.__data[3]=0,I.__data[4]=Q.elements[3],I.__data[5]=Q.elements[4],I.__data[6]=Q.elements[5],I.__data[7]=0,I.__data[8]=Q.elements[6],I.__data[9]=Q.elements[7],I.__data[10]=Q.elements[8],I.__data[11]=0):(Q.toArray(I.__data,j),j+=mt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(D,C,M,N){const U=D.value,B=C+"_"+M;if(N[B]===void 0)return typeof U=="number"||typeof U=="boolean"?N[B]=U:N[B]=U.clone(),!0;{const k=N[B];if(typeof U=="number"||typeof U=="boolean"){if(k!==U)return N[B]=U,!0}else if(k.equals(U)===!1)return k.copy(U),!0}return!1}function v(D){const C=D.uniforms;let M=0;const N=16;for(let B=0,k=C.length;B<k;B++){const b=Array.isArray(C[B])?C[B]:[C[B]];for(let T=0,I=b.length;T<I;T++){const W=b[T],q=Array.isArray(W.value)?W.value:[W.value];for(let j=0,Z=q.length;j<Z;j++){const Q=q[j],mt=x(Q),nt=M%N,wt=nt%mt.boundary,Nt=nt+wt;M+=wt,Nt!==0&&N-Nt<mt.storage&&(M+=N-Nt),W.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=mt.storage}}}const U=M%N;return U>0&&(M+=N-U),D.__size=M,D.__cache={},this}function x(D){const C={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(C.boundary=4,C.storage=4):D.isVector2?(C.boundary=8,C.storage=8):D.isVector3||D.isColor?(C.boundary=16,C.storage=12):D.isVector4?(C.boundary=16,C.storage=16):D.isMatrix3?(C.boundary=48,C.storage=48):D.isMatrix4?(C.boundary=64,C.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),C}function _(D){const C=D.target;C.removeEventListener("dispose",_);const M=o.indexOf(C.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function g(){for(const D in r)i.deleteBuffer(r[D]);o=[],r={},s={}}return{bind:l,update:c,dispose:g}}class Kv{constructor(t={}){const{canvas:e=Xf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const v=new Uint32Array(4),x=new Int32Array(4);let _=null,g=null;const D=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let N=!1;this._outputColorSpace=Ln;let U=0,B=0,k=null,b=-1,T=null;const I=new ze,W=new ze;let q=null;const j=new _e(0);let Z=0,Q=e.width,mt=e.height,nt=1,wt=null,Nt=null;const Wt=new ze(0,0,Q,mt),ce=new ze(0,0,Q,mt);let xe=!1;const Ce=new bl;let ye=!1,st=!1;const pt=new Ae,kt=new R,Zt=new ze,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let me=!1;function Ne(){return k===null?nt:1}let L=n;function ut(E,V){return e.getContext(E,V)}try{const E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fl}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),L===null){const V="webgl2";if(L=ut(V,E),L===null)throw ut(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ct,ot,at,Rt,_t,At,re,ne,A,y,Y,tt,lt,it,Pt,Tt,Mt,qt,ft,Ft,ie,Kt,Lt,le;function z(){ct=new o_(L),ct.init(),Kt=new Vv(L,ct),ot=new Qg(L,ct,t,Kt),at=new kv(L,ct),ot.reversedDepthBuffer&&f&&at.buffers.depth.setReversed(!0),Rt=new c_(L),_t=new Av,At=new Hv(L,ct,at,_t,ot,Kt,Rt),re=new e_(M),ne=new s_(M),A=new mp(L),Lt=new Zg(L,A),y=new a_(L,A,Rt,Lt),Y=new u_(L,y,A,Rt),ft=new h_(L,ot,At),Tt=new t_(_t),tt=new wv(M,re,ne,ct,ot,Lt,Tt),lt=new qv(M,_t),it=new Rv,Pt=new Nv(ct),qt=new Kg(M,re,ne,at,Y,d,l),Mt=new Bv(M,Y,ot),le=new jv(L,Rt,ot,at),Ft=new Jg(L,ct,Rt),ie=new l_(L,ct,Rt),Rt.programs=tt.programs,M.capabilities=ot,M.extensions=ct,M.properties=_t,M.renderLists=it,M.shadowMap=Mt,M.state=at,M.info=Rt}z();const Et=new $v(M,L);this.xr=Et,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=ct.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ct.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(E){E!==void 0&&(nt=E,this.setSize(Q,mt,!1))},this.getSize=function(E){return E.set(Q,mt)},this.setSize=function(E,V,K=!0){if(Et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=E,mt=V,e.width=Math.floor(E*nt),e.height=Math.floor(V*nt),K===!0&&(e.style.width=E+"px",e.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(Q*nt,mt*nt).floor()},this.setDrawingBufferSize=function(E,V,K){Q=E,mt=V,nt=K,e.width=Math.floor(E*K),e.height=Math.floor(V*K),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(Wt)},this.setViewport=function(E,V,K,J){E.isVector4?Wt.set(E.x,E.y,E.z,E.w):Wt.set(E,V,K,J),at.viewport(I.copy(Wt).multiplyScalar(nt).round())},this.getScissor=function(E){return E.copy(ce)},this.setScissor=function(E,V,K,J){E.isVector4?ce.set(E.x,E.y,E.z,E.w):ce.set(E,V,K,J),at.scissor(W.copy(ce).multiplyScalar(nt).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(E){at.setScissorTest(xe=E)},this.setOpaqueSort=function(E){wt=E},this.setTransparentSort=function(E){Nt=E},this.getClearColor=function(E){return E.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,K=!0){let J=0;if(E){let H=!1;if(k!==null){const St=k.texture.format;H=St===yl||St===xl||St===vl}if(H){const St=k.texture.type,It=St===Yn||St===Fi||St===Jr||St===Qr||St===ml||St===gl,Gt=qt.getClearColor(),Ht=qt.getClearAlpha(),te=Gt.r,se=Gt.g,Qt=Gt.b;It?(v[0]=te,v[1]=se,v[2]=Qt,v[3]=Ht,L.clearBufferuiv(L.COLOR,0,v)):(x[0]=te,x[1]=se,x[2]=Qt,x[3]=Ht,L.clearBufferiv(L.COLOR,0,x))}else J|=L.COLOR_BUFFER_BIT}V&&(J|=L.DEPTH_BUFFER_BIT),K&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),qt.dispose(),it.dispose(),Pt.dispose(),_t.dispose(),re.dispose(),ne.dispose(),Y.dispose(),Lt.dispose(),le.dispose(),tt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Pn),Et.removeEventListener("sessionend",ls),jn.stop()};function Dt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const E=Rt.autoReset,V=Mt.enabled,K=Mt.autoUpdate,J=Mt.needsUpdate,H=Mt.type;z(),Rt.autoReset=E,Mt.enabled=V,Mt.autoUpdate=K,Mt.needsUpdate=J,Mt.type=H}function vt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ht(E){const V=E.target;V.removeEventListener("dispose",ht),Xt(V)}function Xt(E){ae(E),_t.remove(E)}function ae(E){const V=_t.get(E).programs;V!==void 0&&(V.forEach(function(K){tt.releaseProgram(K)}),E.isShaderMaterial&&tt.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,K,J,H,St){V===null&&(V=Yt);const It=H.isMesh&&H.matrixWorld.determinant()<0,Gt=_o(E,V,K,J,H);at.setMaterial(J,It);let Ht=K.index,te=1;if(J.wireframe===!0){if(Ht=y.getWireframeAttribute(K),Ht===void 0)return;te=2}const se=K.drawRange,Qt=K.attributes.position;let ve=se.start*te,be=(se.start+se.count)*te;St!==null&&(ve=Math.max(ve,St.start*te),be=Math.min(be,(St.start+St.count)*te)),Ht!==null?(ve=Math.max(ve,0),be=Math.min(be,Ht.count)):Qt!=null&&(ve=Math.max(ve,0),be=Math.min(be,Qt.count));const We=be-ve;if(We<0||We===1/0)return;Lt.setup(H,J,Gt,K,Ht);let Fe,Ue=Ft;if(Ht!==null&&(Fe=A.get(Ht),Ue=ie,Ue.setIndex(Fe)),H.isMesh)J.wireframe===!0?(at.setLineWidth(J.wireframeLinewidth*Ne()),Ue.setMode(L.LINES)):Ue.setMode(L.TRIANGLES);else if(H.isLine){let ee=J.linewidth;ee===void 0&&(ee=1),at.setLineWidth(ee*Ne()),H.isLineSegments?Ue.setMode(L.LINES):H.isLineLoop?Ue.setMode(L.LINE_LOOP):Ue.setMode(L.LINE_STRIP)}else H.isPoints?Ue.setMode(L.POINTS):H.isSprite&&Ue.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))Ue.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const ee=H._multiDrawStarts,Ve=H._multiDrawCounts,de=H._multiDrawCount,an=Ht?A.get(Ht).bytesPerElement:1,ke=_t.get(J).currentProgram.getUniforms();for(let un=0;un<de;un++)ke.setValue(L,"_gl_DrawID",un),Ue.render(ee[un]/an,Ve[un])}else if(H.isInstancedMesh)Ue.renderInstances(ve,We,H.count);else if(K.isInstancedBufferGeometry){const ee=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ve=Math.min(K.instanceCount,ee);Ue.renderInstances(ve,We,Ve)}else Ue.render(ve,We)};function Ie(E,V,K){E.transparent===!0&&E.side===In&&E.forceSinglePass===!1?(E.side=_n,E.needsUpdate=!0,$i(E,V,K),E.side=gi,E.needsUpdate=!0,$i(E,V,K),E.side=In):$i(E,V,K)}this.compile=function(E,V,K=null){K===null&&(K=E),g=Pt.get(K),g.init(V),C.push(g),K.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),E!==K&&E.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),g.setupLights();const J=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const St=H.material;if(St)if(Array.isArray(St))for(let It=0;It<St.length;It++){const Gt=St[It];Ie(Gt,K,H),J.add(Gt)}else Ie(St,K,H),J.add(St)}),g=C.pop(),J},this.compileAsync=function(E,V,K=null){const J=this.compile(E,V,K);return new Promise(H=>{function St(){if(J.forEach(function(It){_t.get(It).currentProgram.isReady()&&J.delete(It)}),J.size===0){H(E);return}setTimeout(St,10)}ct.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Se=null;function mn(E){Se&&Se(E)}function Pn(){jn.stop()}function ls(){jn.start()}const jn=new Jh;jn.setAnimationLoop(mn),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(E){Se=E,Et.setAnimationLoop(E),E===null?jn.stop():jn.start()},Et.addEventListener("sessionstart",Pn),Et.addEventListener("sessionend",ls),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(V),V=Et.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,V,k),g=Pt.get(E,C.length),g.init(V),C.push(g),pt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Ce.setFromProjectionMatrix(pt,$n,V.reversedDepth),st=this.localClippingEnabled,ye=Tt.init(this.clippingPlanes,st),_=it.get(E,D.length),_.init(),D.push(_),Et.enabled===!0&&Et.isPresenting===!0){const St=M.xr.getDepthSensingMesh();St!==null&&Rr(St,V,-1/0,M.sortObjects)}Rr(E,V,0,M.sortObjects),_.finish(),M.sortObjects===!0&&_.sort(wt,Nt),me=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,me&&qt.addToRenderList(_,E),this.info.render.frame++,ye===!0&&Tt.beginShadows();const K=g.state.shadowsArray;Mt.render(K,E,V),ye===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=_.opaque,H=_.transmissive;if(g.setupLights(),V.isArrayCamera){const St=V.cameras;if(H.length>0)for(let It=0,Gt=St.length;It<Gt;It++){const Ht=St[It];Wi(J,H,E,Ht)}me&&qt.render(E);for(let It=0,Gt=St.length;It<Gt;It++){const Ht=St[It];Gi(_,E,Ht,Ht.viewport)}}else H.length>0&&Wi(J,H,E,V),me&&qt.render(E),Gi(_,E,V);k!==null&&B===0&&(At.updateMultisampleRenderTarget(k),At.updateRenderTargetMipmap(k)),E.isScene===!0&&E.onAfterRender(M,E,V),Lt.resetDefaultState(),b=-1,T=null,C.pop(),C.length>0?(g=C[C.length-1],ye===!0&&Tt.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,D.pop(),D.length>0?_=D[D.length-1]:_=null};function Rr(E,V,K,J){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ce.intersectsSprite(E)){J&&Zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pt);const It=Y.update(E),Gt=E.material;Gt.visible&&_.push(E,It,Gt,K,Zt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ce.intersectsObject(E))){const It=Y.update(E),Gt=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Zt.copy(E.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Zt.copy(It.boundingSphere.center)),Zt.applyMatrix4(E.matrixWorld).applyMatrix4(pt)),Array.isArray(Gt)){const Ht=It.groups;for(let te=0,se=Ht.length;te<se;te++){const Qt=Ht[te],ve=Gt[Qt.materialIndex];ve&&ve.visible&&_.push(E,It,ve,K,Zt.z,Qt)}}else Gt.visible&&_.push(E,It,Gt,K,Zt.z,null)}}const St=E.children;for(let It=0,Gt=St.length;It<Gt;It++)Rr(St[It],V,K,J)}function Gi(E,V,K,J){const H=E.opaque,St=E.transmissive,It=E.transparent;g.setupLightsView(K),ye===!0&&Tt.setGlobalState(M.clippingPlanes,K),J&&at.viewport(I.copy(J)),H.length>0&&Xi(H,V,K),St.length>0&&Xi(St,V,K),It.length>0&&Xi(It,V,K),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Wi(E,V,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[J.id]===void 0&&(g.state.transmissionRenderTarget[J.id]=new Bi(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?os:Yn,minFilter:Ui,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const St=g.state.transmissionRenderTarget[J.id],It=J.viewport||I;St.setSize(It.z*M.transmissionResolutionScale,It.w*M.transmissionResolutionScale);const Gt=M.getRenderTarget(),Ht=M.getActiveCubeFace(),te=M.getActiveMipmapLevel();M.setRenderTarget(St),M.getClearColor(j),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),me&&qt.render(K);const se=M.toneMapping;M.toneMapping=pi;const Qt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),g.setupLightsView(J),ye===!0&&Tt.setGlobalState(M.clippingPlanes,J),Xi(E,K,J),At.updateMultisampleRenderTarget(St),At.updateRenderTargetMipmap(St),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let be=0,We=V.length;be<We;be++){const Fe=V[be],Ue=Fe.object,ee=Fe.geometry,Ve=Fe.material,de=Fe.group;if(Ve.side===In&&Ue.layers.test(J.layers)){const an=Ve.side;Ve.side=_n,Ve.needsUpdate=!0,cs(Ue,K,J,ee,Ve,de),Ve.side=an,Ve.needsUpdate=!0,ve=!0}}ve===!0&&(At.updateMultisampleRenderTarget(St),At.updateRenderTargetMipmap(St))}M.setRenderTarget(Gt,Ht,te),M.setClearColor(j,Z),Qt!==void 0&&(J.viewport=Qt),M.toneMapping=se}function Xi(E,V,K){const J=V.isScene===!0?V.overrideMaterial:null;for(let H=0,St=E.length;H<St;H++){const It=E[H],Gt=It.object,Ht=It.geometry,te=It.group;let se=It.material;se.allowOverride===!0&&J!==null&&(se=J),Gt.layers.test(K.layers)&&cs(Gt,V,K,Ht,se,te)}}function cs(E,V,K,J,H,St){E.onBeforeRender(M,V,K,J,H,St),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(M,V,K,J,E,St),H.transparent===!0&&H.side===In&&H.forceSinglePass===!1?(H.side=_n,H.needsUpdate=!0,M.renderBufferDirect(K,V,J,H,E,St),H.side=gi,H.needsUpdate=!0,M.renderBufferDirect(K,V,J,H,E,St),H.side=In):M.renderBufferDirect(K,V,J,H,E,St),E.onAfterRender(M,V,K,J,H,St)}function $i(E,V,K){V.isScene!==!0&&(V=Yt);const J=_t.get(E),H=g.state.lights,St=g.state.shadowsArray,It=H.state.version,Gt=tt.getParameters(E,H.state,St,V,K),Ht=tt.getProgramCacheKey(Gt);let te=J.programs;J.environment=E.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(E.isMeshStandardMaterial?ne:re).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,te===void 0&&(E.addEventListener("dispose",ht),te=new Map,J.programs=te);let se=te.get(Ht);if(se!==void 0){if(J.currentProgram===se&&J.lightsStateVersion===It)return hs(E,Gt),se}else Gt.uniforms=tt.getUniforms(E),E.onBeforeCompile(Gt,M),se=tt.acquireProgram(Gt,Ht),te.set(Ht,se),J.uniforms=Gt.uniforms;const Qt=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Qt.clippingPlanes=Tt.uniform),hs(E,Gt),J.needsLights=Yi(E),J.lightsStateVersion=It,J.needsLights&&(Qt.ambientLightColor.value=H.state.ambient,Qt.lightProbe.value=H.state.probe,Qt.directionalLights.value=H.state.directional,Qt.directionalLightShadows.value=H.state.directionalShadow,Qt.spotLights.value=H.state.spot,Qt.spotLightShadows.value=H.state.spotShadow,Qt.rectAreaLights.value=H.state.rectArea,Qt.ltc_1.value=H.state.rectAreaLTC1,Qt.ltc_2.value=H.state.rectAreaLTC2,Qt.pointLights.value=H.state.point,Qt.pointLightShadows.value=H.state.pointShadow,Qt.hemisphereLights.value=H.state.hemi,Qt.directionalShadowMap.value=H.state.directionalShadowMap,Qt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Qt.spotShadowMap.value=H.state.spotShadowMap,Qt.spotLightMatrix.value=H.state.spotLightMatrix,Qt.spotLightMap.value=H.state.spotLightMap,Qt.pointShadowMap.value=H.state.pointShadowMap,Qt.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=se,J.uniformsList=null,se}function Pr(E){if(E.uniformsList===null){const V=E.currentProgram.getUniforms();E.uniformsList=no.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function hs(E,V){const K=_t.get(E);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function _o(E,V,K,J,H){V.isScene!==!0&&(V=Yt),At.resetTextureUnits();const St=V.fog,It=J.isMeshStandardMaterial?V.environment:null,Gt=k===null?M.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Sr,Ht=(J.isMeshStandardMaterial?ne:re).get(J.envMap||It),te=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,se=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Qt=!!K.morphAttributes.position,ve=!!K.morphAttributes.normal,be=!!K.morphAttributes.color;let We=pi;J.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(We=M.toneMapping);const Fe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ue=Fe!==void 0?Fe.length:0,ee=_t.get(J),Ve=g.state.lights;if(ye===!0&&(st===!0||E!==T)){const en=E===T&&J.id===b;Tt.setState(J,E,en)}let de=!1;J.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Ve.state.version||ee.outputColorSpace!==Gt||H.isBatchedMesh&&ee.batching===!1||!H.isBatchedMesh&&ee.batching===!0||H.isBatchedMesh&&ee.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&ee.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&ee.instancing===!1||!H.isInstancedMesh&&ee.instancing===!0||H.isSkinnedMesh&&ee.skinning===!1||!H.isSkinnedMesh&&ee.skinning===!0||H.isInstancedMesh&&ee.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ee.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ee.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ee.instancingMorph===!1&&H.morphTexture!==null||ee.envMap!==Ht||J.fog===!0&&ee.fog!==St||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Tt.numPlanes||ee.numIntersection!==Tt.numIntersection)||ee.vertexAlphas!==te||ee.vertexTangents!==se||ee.morphTargets!==Qt||ee.morphNormals!==ve||ee.morphColors!==be||ee.toneMapping!==We||ee.morphTargetsCount!==Ue)&&(de=!0):(de=!0,ee.__version=J.version);let an=ee.currentProgram;de===!0&&(an=$i(J,V,H));let ke=!1,un=!1,xi=!1;const He=an.getUniforms(),xn=ee.uniforms;if(at.useProgram(an.program)&&(ke=!0,un=!0,xi=!0),J.id!==b&&(b=J.id,un=!0),ke||T!==E){at.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),He.setValue(L,"projectionMatrix",E.projectionMatrix),He.setValue(L,"viewMatrix",E.matrixWorldInverse);const fn=He.map.cameraPosition;fn!==void 0&&fn.setValue(L,kt.setFromMatrixPosition(E.matrixWorld)),ot.logarithmicDepthBuffer&&He.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&He.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),T!==E&&(T=E,un=!0,xi=!0)}if(H.isSkinnedMesh){He.setOptional(L,H,"bindMatrix"),He.setOptional(L,H,"bindMatrixInverse");const en=H.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),He.setValue(L,"boneTexture",en.boneTexture,At))}H.isBatchedMesh&&(He.setOptional(L,H,"batchingTexture"),He.setValue(L,"batchingTexture",H._matricesTexture,At),He.setOptional(L,H,"batchingIdTexture"),He.setValue(L,"batchingIdTexture",H._indirectTexture,At),He.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&He.setValue(L,"batchingColorTexture",H._colorsTexture,At));const yn=K.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&ft.update(H,K,an),(un||ee.receiveShadow!==H.receiveShadow)&&(ee.receiveShadow=H.receiveShadow,He.setValue(L,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(xn.envMap.value=Ht,xn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(xn.envMapIntensity.value=V.environmentIntensity),un&&(He.setValue(L,"toneMappingExposure",M.toneMappingExposure),ee.needsLights&&vo(xn,xi),St&&J.fog===!0&&lt.refreshFogUniforms(xn,St),lt.refreshMaterialUniforms(xn,J,nt,mt,g.state.transmissionRenderTarget[E.id]),no.upload(L,Pr(ee),xn,At)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(no.upload(L,Pr(ee),xn,At),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&He.setValue(L,"center",H.center),He.setValue(L,"modelViewMatrix",H.modelViewMatrix),He.setValue(L,"normalMatrix",H.normalMatrix),He.setValue(L,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const en=J.uniformsGroups;for(let fn=0,Dr=en.length;fn<Dr;fn++){const Kn=en[fn];le.update(Kn,an),le.bind(Kn,an)}}return an}function vo(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function Yi(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(E,V,K){const J=_t.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),_t.get(E.texture).__webglTexture=V,_t.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:K,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){const K=_t.get(E);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0};const xo=L.createFramebuffer();this.setRenderTarget=function(E,V=0,K=0){k=E,U=V,B=K;let J=!0,H=null,St=!1,It=!1;if(E){const Ht=_t.get(E);if(Ht.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(L.FRAMEBUFFER,null),J=!1;else if(Ht.__webglFramebuffer===void 0)At.setupRenderTarget(E);else if(Ht.__hasExternalTextures)At.rebindTextures(E,_t.get(E.texture).__webglTexture,_t.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Qt=E.depthTexture;if(Ht.__boundDepthTexture!==Qt){if(Qt!==null&&_t.has(Qt)&&(E.width!==Qt.image.width||E.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(E)}}const te=E.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(It=!0);const se=_t.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(se[V])?H=se[V][K]:H=se[V],St=!0):E.samples>0&&At.useMultisampledRTT(E)===!1?H=_t.get(E).__webglMultisampledFramebuffer:Array.isArray(se)?H=se[K]:H=se,I.copy(E.viewport),W.copy(E.scissor),q=E.scissorTest}else I.copy(Wt).multiplyScalar(nt).floor(),W.copy(ce).multiplyScalar(nt).floor(),q=xe;if(K!==0&&(H=xo),at.bindFramebuffer(L.FRAMEBUFFER,H)&&J&&at.drawBuffers(E,H),at.viewport(I),at.scissor(W),at.setScissorTest(q),St){const Ht=_t.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ht.__webglTexture,K)}else if(It){const Ht=V;for(let te=0;te<E.textures.length;te++){const se=_t.get(E.textures[te]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+te,se.__webglTexture,K,Ht)}}else if(E!==null&&K!==0){const Ht=_t.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ht.__webglTexture,K)}b=-1},this.readRenderTargetPixels=function(E,V,K,J,H,St,It,Gt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=_t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(Ht=Ht[It]),Ht){at.bindFramebuffer(L.FRAMEBUFFER,Ht);try{const te=E.textures[Gt],se=te.format,Qt=te.type;if(!ot.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-J&&K>=0&&K<=E.height-H&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Gt),L.readPixels(V,K,J,H,Kt.convert(se),Kt.convert(Qt),St))}finally{const te=k!==null?_t.get(k).__webglFramebuffer:null;at.bindFramebuffer(L.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(E,V,K,J,H,St,It,Gt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=_t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(Ht=Ht[It]),Ht)if(V>=0&&V<=E.width-J&&K>=0&&K<=E.height-H){at.bindFramebuffer(L.FRAMEBUFFER,Ht);const te=E.textures[Gt],se=te.format,Qt=te.type;if(!ot.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ve=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ve),L.bufferData(L.PIXEL_PACK_BUFFER,St.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Gt),L.readPixels(V,K,J,H,Kt.convert(se),Kt.convert(Qt),0);const be=k!==null?_t.get(k).__webglFramebuffer:null;at.bindFramebuffer(L.FRAMEBUFFER,be);const We=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await $f(L,We,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ve),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,St),L.deleteBuffer(ve),L.deleteSync(We),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,K=0){const J=Math.pow(2,-K),H=Math.floor(E.image.width*J),St=Math.floor(E.image.height*J),It=V!==null?V.x:0,Gt=V!==null?V.y:0;At.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,It,Gt,H,St),at.unbindTexture()};const yo=L.createFramebuffer(),qi=L.createFramebuffer();this.copyTextureToTexture=function(E,V,K=null,J=null,H=0,St=null){St===null&&(H!==0?(ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=H,H=0):St=0);let It,Gt,Ht,te,se,Qt,ve,be,We;const Fe=E.isCompressedTexture?E.mipmaps[St]:E.image;if(K!==null)It=K.max.x-K.min.x,Gt=K.max.y-K.min.y,Ht=K.isBox3?K.max.z-K.min.z:1,te=K.min.x,se=K.min.y,Qt=K.isBox3?K.min.z:0;else{const yn=Math.pow(2,-H);It=Math.floor(Fe.width*yn),Gt=Math.floor(Fe.height*yn),E.isDataArrayTexture?Ht=Fe.depth:E.isData3DTexture?Ht=Math.floor(Fe.depth*yn):Ht=1,te=0,se=0,Qt=0}J!==null?(ve=J.x,be=J.y,We=J.z):(ve=0,be=0,We=0);const Ue=Kt.convert(V.format),ee=Kt.convert(V.type);let Ve;V.isData3DTexture?(At.setTexture3D(V,0),Ve=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(At.setTexture2DArray(V,0),Ve=L.TEXTURE_2D_ARRAY):(At.setTexture2D(V,0),Ve=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);const de=L.getParameter(L.UNPACK_ROW_LENGTH),an=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ke=L.getParameter(L.UNPACK_SKIP_PIXELS),un=L.getParameter(L.UNPACK_SKIP_ROWS),xi=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Fe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Fe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,te),L.pixelStorei(L.UNPACK_SKIP_ROWS,se),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Qt);const He=E.isDataArrayTexture||E.isData3DTexture,xn=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){const yn=_t.get(E),en=_t.get(V),fn=_t.get(yn.__renderTarget),Dr=_t.get(en.__renderTarget);at.bindFramebuffer(L.READ_FRAMEBUFFER,fn.__webglFramebuffer),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,Dr.__webglFramebuffer);for(let Kn=0;Kn<Ht;Kn++)He&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_t.get(E).__webglTexture,H,Qt+Kn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_t.get(V).__webglTexture,St,We+Kn)),L.blitFramebuffer(te,se,It,Gt,ve,be,It,Gt,L.DEPTH_BUFFER_BIT,L.NEAREST);at.bindFramebuffer(L.READ_FRAMEBUFFER,null),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||_t.has(E)){const yn=_t.get(E),en=_t.get(V);at.bindFramebuffer(L.READ_FRAMEBUFFER,yo),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,qi);for(let fn=0;fn<Ht;fn++)He?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yn.__webglTexture,H,Qt+fn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,yn.__webglTexture,H),xn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,en.__webglTexture,St,We+fn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,en.__webglTexture,St),H!==0?L.blitFramebuffer(te,se,It,Gt,ve,be,It,Gt,L.COLOR_BUFFER_BIT,L.NEAREST):xn?L.copyTexSubImage3D(Ve,St,ve,be,We+fn,te,se,It,Gt):L.copyTexSubImage2D(Ve,St,ve,be,te,se,It,Gt);at.bindFramebuffer(L.READ_FRAMEBUFFER,null),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else xn?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Ve,St,ve,be,We,It,Gt,Ht,Ue,ee,Fe.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(Ve,St,ve,be,We,It,Gt,Ht,Ue,Fe.data):L.texSubImage3D(Ve,St,ve,be,We,It,Gt,Ht,Ue,ee,Fe):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,St,ve,be,It,Gt,Ue,ee,Fe.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,St,ve,be,Fe.width,Fe.height,Ue,Fe.data):L.texSubImage2D(L.TEXTURE_2D,St,ve,be,It,Gt,Ue,ee,Fe);L.pixelStorei(L.UNPACK_ROW_LENGTH,de),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,an),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ke),L.pixelStorei(L.UNPACK_SKIP_ROWS,un),L.pixelStorei(L.UNPACK_SKIP_IMAGES,xi),St===0&&V.generateMipmaps&&L.generateMipmap(Ve),at.unbindTexture()},this.initRenderTarget=function(E){_t.get(E).__webglFramebuffer===void 0&&At.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?At.setTextureCube(E,0):E.isData3DTexture?At.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?At.setTexture2DArray(E,0):At.setTexture2D(E,0),at.unbindTexture()},this.resetState=function(){U=0,B=0,k=null,at.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}function Zv(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Te;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let v=0;v<d.count;++v)u.push(d.getX(v)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in s){const u=ih(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);const v=ih(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function ih(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new on(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let v=0;v<e;v++){const x=h.getComponent(f,v);a.setComponent(f+u,v,x)}}else o.set(h.array,l);l+=h.count*e}return r!==void 0&&(a.gpuType=r),a}const rh={type:"change"},Ll={type:"start"},iu={type:"end"},Xs=new as,sh=new Vn,Jv=Math.cos(70*Wf.DEG2RAD),Je=new R,Sn=2*Math.PI,Be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},la=1e-6;class Qv extends dp{constructor(t,e=null){super(t,e),this.state=Be.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ni.ROTATE,MIDDLE:Ni.DOLLY,RIGHT:Ni.PAN},this.touches={ONE:pr.ROTATE,TWO:pr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Oi,this._lastTargetPosition=new R,this._quat=new Oi().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ho,this._sphericalDelta=new ho,this._scale=1,this._panOffset=new R,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new R,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=e0.bind(this),this._onPointerDown=t0.bind(this),this._onPointerUp=n0.bind(this),this._onContextMenu=c0.bind(this),this._onMouseWheel=s0.bind(this),this._onKeyDown=o0.bind(this),this._onTouchStart=a0.bind(this),this._onTouchMove=l0.bind(this),this._onMouseDown=i0.bind(this),this._onMouseMove=r0.bind(this),this._interceptControlDown=h0.bind(this),this._interceptControlUp=u0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(rh),this.update(),this.state=Be.NONE}update(t=null){const e=this.object.position;Je.copy(e).sub(this.target),Je.applyQuaternion(this._quat),this._spherical.setFromVector3(Je),this.autoRotate&&this.state===Be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Sn:n>Math.PI&&(n-=Sn),r<-Math.PI?r+=Sn:r>Math.PI&&(r-=Sn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Je.setFromSpherical(this._spherical),Je.applyQuaternion(this._quatInverse),e.copy(this.target).add(Je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Je.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Xs.origin.copy(this.object.position),Xs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xs.direction))<Jv?this.object.lookAt(this.target):(sh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xs.intersectPlane(sh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>la||8*(1-this._lastQuaternion.dot(this.object.quaternion))>la||this._lastTargetPosition.distanceToSquared(this.target)>la?(this.dispatchEvent(rh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Sn/60*this.autoRotateSpeed*t:Sn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Je.setFromMatrixColumn(e,0),Je.multiplyScalar(-t),this._panOffset.add(Je)}_panUp(t,e){this.screenSpacePanning===!0?Je.setFromMatrixColumn(e,1):(Je.setFromMatrixColumn(e,0),Je.crossVectors(this.object.up,Je)),Je.multiplyScalar(t),this._panOffset.add(Je)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Je.copy(r).sub(this.target);let s=Je.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,o=n.width,a=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function t0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function e0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function n0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(iu),this.state=Be.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function i0(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ni.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Be.DOLLY;break;case Ni.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Be.ROTATE}break;case Ni.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Be.PAN}break;default:this.state=Be.NONE}this.state!==Be.NONE&&this.dispatchEvent(Ll)}function r0(i){switch(this.state){case Be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function s0(i){this.enabled===!1||this.enableZoom===!1||this.state!==Be.NONE||(i.preventDefault(),this.dispatchEvent(Ll),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(iu))}function o0(i){this.enabled!==!1&&this._handleKeyDown(i)}function a0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case pr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Be.TOUCH_ROTATE;break;case pr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Be.TOUCH_PAN;break;default:this.state=Be.NONE}break;case 2:switch(this.touches.TWO){case pr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Be.TOUCH_DOLLY_PAN;break;case pr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Be.TOUCH_DOLLY_ROTATE;break;default:this.state=Be.NONE}break;default:this.state=Be.NONE}this.state!==Be.NONE&&this.dispatchEvent(Ll)}function l0(i){switch(this._trackPointer(i),this.state){case Be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Be.NONE}}function c0(i){this.enabled!==!1&&i.preventDefault()}function h0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function u0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class f0 extends kh{constructor(){super();const t=new Ar;t.deleteAttribute("uv");const e=new sl({side:_n}),n=new sl,r=new lp(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new qe(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new xd(t,n,6),a=new Ke;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new qe(t,hr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new qe(t,hr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new qe(t,hr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new qe(t,hr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const f=new qe(t,hr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new qe(t,hr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function hr(i){return new ip({color:0,emissive:16777215,emissiveIntensity:i})}const d0={front:new R(0,.02,1),back:new R(0,.02,-1),left:new R(-1,.02,0),right:new R(1,.02,0),top:new R(0,1,1e-4),bottom:new R(0,-1,1e-4)};class p0{renderer;scene;perspCamera;orthoCamera;controls;raycaster=new up;camera;projection="persp";container;groundPlane=new Vn(new R(0,1,0),0);frustumSize=16;tween=null;lastFrame=performance.now();pendYaw=0;pendPitch=0;pendZoom=0;pendPanX=0;pendPanY=0;constructor(t){this.container=t,this.renderer=new Kv({antialias:!0,alpha:!1,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t.clientWidth||window.innerWidth,t.clientHeight||window.innerHeight),this.renderer.toneMapping=Sh,this.renderer.toneMappingExposure=1.05,t.appendChild(this.renderer.domElement),this.scene=new kh,this.scene.background=new _e(1184535);const e=new al(this.renderer);this.scene.environment=e.fromScene(new f0,.04).texture,this.scene.environmentIntensity=.35;const n=new op(14673909,855826,1.1);this.scene.add(n);const r=new Pc(16777215,2.1);r.position.set(7,13,9),this.scene.add(r);const s=new Pc(10336767,.55);s.position.set(-9,6,-7),this.scene.add(s);const o=new fp(1.2,48,4014925,2369324),a=o.material;a.transparent=!0,a.opacity=.85,this.scene.add(o);const l=new co(new Te().setFromPoints([new R(-.6,2e-6,0),new R(.6,2e-6,0)]),new fi({color:5017087,transparent:!0,opacity:.22}));this.scene.add(l),this.perspCamera=new Cn(42,1,.002,40),this.perspCamera.position.set(.24,.21,.32),this.perspCamera.lookAt(0,.04,0),this.orthoCamera=new Pl(-.2,.2,.2,-.2,.002,40),this.orthoCamera.position.copy(this.perspCamera.position),this.orthoCamera.lookAt(0,.04,0),this.camera=this.perspCamera,this.controls=new Qv(this.camera,this.renderer.domElement),this.controls.target.set(0,.04,0),this.controls.enableDamping=!0,this.controls.dampingFactor=.1,this.controls.screenSpacePanning=!0,this.controls.minDistance=.05,this.controls.maxDistance=4,this.controls.zoomSpeed=.9,this.controls.update(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.renderer.setAnimationLoop(()=>this.frame())}setLeftDrag(t){const e=this.controls.mouseButtons;e.LEFT=t==="rotate"?Ni.ROTATE:null}setProjection(t){if(t===this.projection)return;const e=this.camera.position.clone(),n=this.controls.target.clone();this.projection=t,t==="ortho"?(this.orthoCamera.position.copy(e),this.orthoCamera.zoom=1,this.camera=this.orthoCamera):(this.perspCamera.position.copy(e),this.camera=this.perspCamera),this.controls.object=this.camera,this.camera.lookAt(n),this.resize(),this.controls.update()}setView(t){const e=Math.max(this.camera.position.distanceTo(this.controls.target),.3),n=this.controls.target.clone().add(d0[t].clone().normalize().multiplyScalar(e));this.tween={from:this.camera.position.clone(),to:n,t:0}}orbitPixels(t,e){const n=this.renderer.domElement.clientHeight||window.innerHeight||1,r=Math.PI*2/n;this.pendYaw-=t*r,this.pendPitch-=e*r}panPixels(t,e){this.pendPanX+=t,this.pendPanY+=e}zoomBy(t){!Number.isFinite(t)||t<=0||(this.pendZoom+=Math.log(t))}cameraState(){const t=this.camera.position.clone().sub(this.controls.target),e=new ho().setFromVector3(t);return{azimuth:e.theta,polar:e.phi,distance:e.radius,target:this.controls.target.toArray(),position:this.camera.position.toArray()}}rotateBy(t,e){const n=this.camera.position.clone().sub(this.controls.target),r=new ho().setFromVector3(n);r.theta+=t,r.phi=Math.min(Math.PI-.06,Math.max(.06,r.phi+e)),n.setFromSpherical(r),this.camera.position.copy(this.controls.target).add(n),this.camera.lookAt(this.controls.target)}dollyBy(t){if(this.projection==="ortho"){this.orthoCamera.zoom=Math.min(8,Math.max(.2,this.orthoCamera.zoom*t)),this.orthoCamera.updateProjectionMatrix();return}const e=this.camera.position.clone().sub(this.controls.target),n=Math.min(4,Math.max(.05,e.length()/t));e.setLength(n),this.camera.position.copy(this.controls.target).add(e)}panByPixels(t,e){const r=this.renderer.domElement.clientHeight||window.innerHeight||1;let s;if(this.projection==="ortho"){const c=this.orthoCamera;s=(c.top-c.bottom)/c.zoom/r}else s=2*this.camera.position.distanceTo(this.controls.target)*Math.tan(this.perspCamera.fov*Math.PI/360)/r;const o=new R().setFromMatrixColumn(this.camera.matrix,0),a=new R().setFromMatrixColumn(this.camera.matrix,1),l=o.multiplyScalar(-t*s).add(a.multiplyScalar(e*s));this.camera.position.add(l),this.controls.target.add(l),this.camera.lookAt(this.controls.target)}applyGestureCamera(t){if(!this.pendYaw&&!this.pendPitch&&!this.pendZoom&&!this.pendPanX&&!this.pendPanY)return;const e=1-Math.exp(-Math.max(t,0)/.055);if(this.pendYaw||this.pendPitch){const n=this.pendYaw*e,r=this.pendPitch*e;this.pendYaw-=n,this.pendPitch-=r,Math.abs(this.pendYaw)<1e-4&&(this.pendYaw=0),Math.abs(this.pendPitch)<1e-4&&(this.pendPitch=0),this.rotateBy(n,r)}if(this.pendZoom){const n=this.pendZoom*e;this.pendZoom-=n,Math.abs(this.pendZoom)<1e-4&&(this.pendZoom=0),this.dollyBy(Math.exp(n))}if(this.pendPanX||this.pendPanY){const n=this.pendPanX*e,r=this.pendPanY*e;this.pendPanX-=n,this.pendPanY-=r,Math.abs(this.pendPanX)<.05&&(this.pendPanX=0),Math.abs(this.pendPanY)<.05&&(this.pendPanY=0),this.panByPixels(n,r)}}get isTweening(){return this.tween!==null}groundPoint(t,e){const n=this.ray(t,e),r=new R;return n.ray.intersectPlane(this.groundPlane,r)?r:null}pointOnPlane(t,e,n,r){const s=new Vn().setFromNormalAndCoplanarPoint(r,n),o=this.ray(t,e),a=new R;return o.ray.intersectPlane(s,a)?a:null}pick(t,e,n){return this.ray(e,n).intersectObject(t,!1)}screenOf(t){const e=this.renderer.domElement.getBoundingClientRect(),n=t.clone().project(this.camera);return{x:e.left+(n.x+1)/2*e.width,y:e.top+(1-n.y)/2*e.height}}ray(t,e){const n=this.renderer.domElement.getBoundingClientRect(),r=new yt((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1);return this.raycaster.setFromCamera(r,this.camera),this.raycaster}resize(){const t=this.container.clientWidth||window.innerWidth,e=this.container.clientHeight||window.innerHeight;this.renderer.setSize(t,e,!1);const n=t/Math.max(e,1);this.perspCamera.aspect=n,this.perspCamera.updateProjectionMatrix(),this.orthoCamera.left=-this.frustumSize*n/2,this.orthoCamera.right=this.frustumSize*n/2,this.orthoCamera.top=this.frustumSize/2,this.orthoCamera.bottom=-this.frustumSize/2,this.orthoCamera.updateProjectionMatrix()}frame(){const t=performance.now(),e=Math.min((t-this.lastFrame)/1e3,.05);if(this.lastFrame=t,this.tween){this.tween.t+=e/.32;const n=Math.min(this.tween.t,1),r=1-Math.pow(1-n,3);this.camera.position.lerpVectors(this.tween.from,this.tween.to,r),this.camera.lookAt(this.controls.target),n>=1&&(this.tween=null)}this.controls.update(),this.applyGestureCamera(e),this.controls.update(),this.renderer.render(this.scene,this.camera)}}const ru=.001,Bt=i=>i*ru,Me=i=>i/ru,cn=i=>{const t=Math.abs(i);return t<.01?i.toFixed(3):t<1?i.toFixed(2):String(Math.round(i*100)/100)},Le={weld:Bt(.001),coplanarDot:1-1e-4,planeOffset:Bt(.002),booleanOverlap:Bt(.004),pickRadiusPx:9,snap:Bt(.25),minVolume:Bt(.1)**3},ca=i=>Math.round(i/Le.weld),An=(i,t,e)=>`${ca(i)}|${ca(t)}|${ca(e)}`,dr=Bt(.4),m0=Bt(.2);function uo(i){if(i.kind==="rect")return{kind:"rect",x0:Math.min(i.x0,i.x1),x1:Math.max(i.x0,i.x1),z0:Math.min(i.z0,i.z1),z1:Math.max(i.z0,i.z1)};if(i.kind==="polygon"){const t=i.pts.filter((e,n)=>{const r=i.pts[(n-1+i.pts.length)%i.pts.length];return Math.hypot(e.x-r.x,e.z-r.z)>Le.weld});return{kind:"polygon",pts:t.length>=3?t:[]}}return{kind:"circle",cx:i.cx,cz:i.cz,r:Math.max(dr/2,i.r)}}function g0(i){if(i.kind==="rect")return Math.abs(i.x1-i.x0)>dr&&Math.abs(i.z1-i.z0)>dr;if(i.kind==="polygon"){if(i.pts.length<3)return!1;let t=0;for(let e=0;e<i.pts.length;e+=1){const n=i.pts[e],r=i.pts[(e+1)%i.pts.length];t+=n.x*r.z-r.x*n.z}return Math.abs(t/2)>dr*dr}return i.r>dr/2}function cl(i){let t=0;for(let e=0;e<i.length;e+=1){const n=i[e],r=i[(e+1)%i.length];t+=n.x*r.y-r.x*n.y}return t/2}function _0(i){const t=new Cl;if(i.kind==="rect"){const e=uo(i);let n=[new yt(e.x0,-e.z0),new yt(e.x1,-e.z0),new yt(e.x1,-e.z1),new yt(e.x0,-e.z1)];cl(n)<0&&(n=n.reverse()),t.moveTo(n[0].x,n[0].y);for(let r=1;r<n.length;r+=1)t.lineTo(n[r].x,n[r].y);t.closePath()}else if(i.kind==="polygon"){let n=uo(i).pts.map(r=>new yt(r.x,-r.z));cl(n)<0&&(n=n.reverse()),t.moveTo(n[0].x,n[0].y);for(let r=1;r<n.length;r+=1)t.lineTo(n[r].x,n[r].y);t.closePath()}else t.absarc(i.cx,-i.cz,i.r,0,Math.PI*2,!1);return t}function oh(i,t){const e=Math.max(m0,Math.abs(t)),n=new po(_0(uo(i)),{depth:e,steps:1,bevelEnabled:!1,curveSegments:96});return n.rotateX(-Math.PI/2),n.deleteAttribute("uv"),n.computeVertexNormals(),n}function $s(i){const t=i.index?i.toNonIndexed():i.clone();for(const e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&t.deleteAttribute(e);return t.attributes.normal||t.computeVertexNormals(),t.morphAttributes={},t.clearGroups(),t}function hl(i,t,e){const n=t*9,r=i[n],s=i[n+1],o=i[n+2],a=i[n+3]-r,l=i[n+4]-s,c=i[n+5]-o,h=i[n+6]-r,u=i[n+7]-s,f=i[n+8]-o;let d=l*f-c*u,v=c*h-a*f,x=a*u-l*h;const _=Math.hypot(d,v,x);return _<1e-16?!1:(d/=_,v/=_,x/=_,e.nx=d,e.ny=v,e.nz=x,e.d=d*r+v*s+x*o,e.area=_/2,!0)}function Wr(i,t){const e=i.attributes.position,n=e.array,r=Math.floor(e.count/3);if(t<0||t>=r)return null;const s={nx:0,ny:0,nz:0,d:0,area:0};if(!hl(n,t,s))return null;const o={...s},a=new Array(r).fill(!1),l=new Map,c=new Map,h=new Map,u=new Map;let f=0;for(let I=0;I<r;I+=1){if(!hl(n,I,s)||s.nx*o.nx+s.ny*o.ny+s.nz*o.nz<Le.coplanarDot||Math.abs(s.d-o.d)>Le.planeOffset)continue;a[I]=!0,f+=s.area;const W=I*9,q=[];for(let j=0;j<3;j+=1){const Z=W+j*3;q.push(An(n[Z],n[Z+1],n[Z+2]))}for(let j=0;j<3;j+=1){const Z=q[j],Q=q[(j+1)%3],mt=Z<Q?`${Z}~${Q}`:`${Q}~${Z}`;h.set(mt,(h.get(mt)??0)+1),c.set(mt,[Z,Q]),u.has(Z)||u.set(Z,new R(n[W+j*3],n[W+j*3+1],n[W+j*3+2]))}l.set(I,[0,1,2].map(j=>{const Z=q[j],Q=q[(j+1)%3];return Z<Q?`${Z}~${Q}`:`${Q}~${Z}`}))}if(!a[t])return null;const d=new Map;for(const[I,W]of l)for(const q of W){const j=d.get(q);j?j.push(I):d.set(q,[I])}const v=[],x=new Set([t]),_=[t];for(;_.length;){const I=_.pop();v.push(I);for(const W of l.get(I)??[])for(const q of d.get(W)??[])!x.has(q)&&a[q]&&(x.add(q),_.push(q))}const g=new Map,D=new Set;for(const I of v)for(const W of l.get(I)??[])if(h.get(W)===1){const q=c.get(W);g.set(q[0],q[1]),D.add(q[0])}let C=[];const M=new Set;for(const I of D){if(M.has(I))continue;const W=[I];M.add(I);let q=g.get(I),j=0;for(;q&&q!==I&&j<1e5;)W.push(q),M.add(q),q=g.get(q),j+=1;W.length>C.length&&(C=W)}if(C.length<3)return null;const N=C.map(I=>u.get(I).clone()),U=N[0].clone(),B=new R(o.nx,o.ny,o.nz),k=N[1].clone().sub(U);if(k.lengthSq()<1e-18)return null;k.normalize();const b=new R().crossVectors(B,k).normalize(),T=N.map(I=>{const W=I.clone().sub(U);return new yt(W.dot(k),W.dot(b))});return cl(T)<0&&N.reverse(),{normal:B,origin:U,u:k,v:b,loop:N,triIndices:v,area:f}}function ah(i,t){const e=Le.booleanOverlap,n=Math.abs(t),r=i.loop.map(l=>{const c=l.clone().sub(i.origin);return new yt(c.dot(i.u),c.dot(i.v))}),s=new Cl(r),o=new po(s,{depth:n+e,steps:1,bevelEnabled:!1,curveSegments:1});o.translate(0,0,t>0?-e:-n);const a=new Ae().makeBasis(i.u,i.v,i.normal);return a.setPosition(i.origin),o.applyMatrix4(a),o.deleteAttribute("uv"),o.computeVertexNormals(),o}function lh(i,t){const e=i.attributes.position.array,n=Math.floor(e.length/9),r={nx:0,ny:0,nz:0,d:0,area:0},s=[];for(let o=0;o<n;o+=1){if(!hl(e,o,r)||Math.abs(r.nx*t.x+r.ny*t.y+r.nz*t.z)<Le.coplanarDot)continue;const a=r.nx*t.x+r.ny*t.y+r.nz*t.z>0?r.d:-r.d;let l=!1;for(const c of s)if(Math.abs(c-a)<=Le.planeOffset){l=!0;break}l||s.push(a)}return s.sort((o,a)=>o-a)}function Ci(i){const t=i.attributes.position.array,e=Math.floor(t.length/9),n=new Map,r=new Set;let s=0;for(let d=0;d<e;d+=1){const v=d*9;s+=(t[v]*(t[v+4]*t[v+8]-t[v+5]*t[v+7])-t[v+1]*(t[v+3]*t[v+8]-t[v+5]*t[v+6])+t[v+2]*(t[v+3]*t[v+7]-t[v+4]*t[v+6]))/6;for(let x=0;x<3;x+=1){const _=v+x*3,g=v+(x+1)%3*3,D=An(t[_],t[_+1],t[_+2]),C=An(t[g],t[g+1],t[g+2]);r.add(D);const M=D<C?`${D}~${C}`:`${C}~${D}`;n.set(M,(n.get(M)??0)+1)}}let o=0,a=0;for(const d of n.values())d===1?o+=1:d>2&&(a+=1);const l=r.size,c=n.size,h=e,u=h>0?Math.round((2-(l-c+h))/2):0,f=[];return a>0&&f.push(`${a} 条非流形边`),o>0&&f.push(`${o} 条开放边`),s<=0&&f.push("法线朝向/体积异常"),{triangles:e,vertices:l,edges:c,boundaryEdges:o,nonManifoldEdges:a,volumeMm3:s*1e9,genus:u,printable:f.length===0,reasons:f}}function v0(i,t=1e3){const e=i.attributes.position,n=e.array,r=Math.floor(e.count/3),s=new ArrayBuffer(84+r*50),o=new DataView(s),a="shapr-clone binary STL - manifold mesh kernel (not B-rep) units:mm",l=new Uint8Array(s,0,80);for(let h=0;h<Math.min(80,a.length);h+=1)l[h]=a.charCodeAt(h)&127;o.setUint32(80,r,!0);let c=84;for(let h=0;h<r;h+=1){const u=h*9,f=n[u],d=n[u+1],v=n[u+2],x=n[u+3]-f,_=n[u+4]-d,g=n[u+5]-v,D=n[u+6]-f,C=n[u+7]-d,M=n[u+8]-v;let N=_*M-g*C,U=g*D-x*M,B=x*C-_*D;const k=Math.hypot(N,U,B)||1;N/=k,U/=k,B/=k,o.setFloat32(c,N,!0),o.setFloat32(c+4,U,!0),o.setFloat32(c+8,B,!0);for(let b=0;b<9;b+=1)o.setFloat32(c+12+b*4,n[u+b]*t,!0);o.setUint16(c+48,0,!0),c+=50}return{buffer:s,triangles:r}}const x0="modulepreload",y0=function(i,t){return new URL(i,t).href},ch={},M0=function(t,e,n){let r=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");r=c(e.map(h=>{if(h=y0(h,n),h in ch)return;ch[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(!!n)for(let x=o.length-1;x>=0;x--){const _=o[x];if(_.href===h&&(!u||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const v=document.createElement("link");if(v.rel=u?"stylesheet":x0,u||(v.as="script"),v.crossOrigin="",v.href=h,l&&v.setAttribute("nonce",l),document.head.appendChild(v),u)return new Promise((x,_)=>{v.addEventListener("load",x),v.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return r.then(o=>{for(const a of o||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})};async function S0(i={}){var t,e=i,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){const{createRequire:p}=await M0(()=>import("./__vite-browser-external-BIHI7g3E.js"),[],import.meta.url);var o=p(import.meta.url)}var a=!1;e.setup=function(){if(a)return;a=!0,e.initTBB();function p(P,O,et=(gt=>gt)){if(O)for(let gt of O)P.push_back(et(gt));return P}function m(P=0){return typeof P!="object"&&(P={segments:P}),{...e._DefaultCircularQuality(),...P}}e.segmentsFor=function(P,O){return e._SegmentsFor(m(O),P)},e.forDivisions=function(P,O){return e._ForDivisions(P,O)};function S(P,O=(et=>et)){const et=[],gt=P.size();for(let Ct=0;Ct<gt;Ct++)et.push(O(P.get(Ct)));return et}function w(P,O,et){const gt={failed:!1,failure:void 0},Ct=zl(P(gt),O);let jt;try{jt=et(Ct)}finally{kl(Ct)}if(gt.failed)throw jt.delete(),gt.failure;return jt}function F(P){return P._IsEmpty()?P.status():"NoError"}function G(P){const O=F(P);if(O!=="NoError")throw new e.ManifoldError(O)}function $(P){for(const O of P){const et=F(O);if(et!=="NoError"){for(const gt of P)gt.delete();throw new e.ManifoldError(et)}}return P}function X(P){return $([P])[0]}function rt(P){return typeof P?.[0]=="number"||typeof P?.x=="number"}function dt(P){let O=Array.isArray(P)?P:[...P];if(O.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};rt(O[0])&&(O=[O]);const et=O.length;let gt=0,Ct=O!==P;for(let Ye=0;Ye<et;Ye++){let bn=O[Ye];Array.isArray(bn)||(Ct||(O=O.slice(),Ct=!0),bn=[...bn],O[Ye]=bn),gt+=bn.length}const jt=new Float64Array(gt*2),Re=new Uint32Array(et+1);let ue=0,Ge=0;for(let Ye=0;Ye<et;Ye++){const bn=O[Ye],Xe=bn.length;for(let Ir=0;Ir<Xe;Ir++){const Ur=bn[Ir];Array.isArray(Ur)?(jt[ue++]=Ur[0],jt[ue++]=Ur[1]):(jt[ue++]=Ur.x,jt[ue++]=Ur.y)}Ge+=Xe,Re[Ye+1]=Ge}return{points:jt,offsets:Re}}function xt(P){return P[0]instanceof Array?{x:P[0][0],y:P[0][1]}:typeof P[0]=="number"?{x:P[0],y:P[1]??0}:P[0]}function bt(P){return P[0]instanceof Array?{x:P[0][0],y:P[0][1],z:P[0][2]}:typeof P[0]=="number"?{x:P[0],y:P[1]??0,z:P[2]??0}:P[0]}function Ot(P){if(P==="Square")return 0;if(P==="Round")return 1;if(P==="Miter")return 2;if(P==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function zt(P,O){if(P.length!==O)throw new TypeError(`Expected matrix with ${O} elements`)}const $t=e.CrossSection;function Jt(P,O){if(P instanceof $t)return O(P);const et=new e.CrossSection(P);try{return O(et)}finally{et.delete()}}e.CrossSection.prototype.translate=function(...P){return this._Translate(xt(P))},e.CrossSection.prototype.scale=function(P){return typeof P=="number"?this._Scale({x:P,y:P}):this._Scale(xt([P]))},e.CrossSection.prototype.transform=function(P){return zt(P,9),this._Transform(P)},e.CrossSection.prototype.mirror=function(P){return this._Mirror(xt([P]))},e.CrossSection.prototype.warp=function(P){return w(O=>function(et){if(!O.failed)try{const gt=L(et,"double"),Ct=L(et+8,"double"),jt=[gt,Ct];P(jt),ut(et,jt[0],"double"),ut(et+8,jt[1],"double")}catch(gt){O.failed=!0,O.failure=gt}},"vi",O=>this._Warp(O))},e.CrossSection.prototype.warpBatch=function(P){return w(O=>function(et,gt){if(!O.failed)try{const Ct=e.HEAPF64??I;if(!Ct)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");const jt=new Float64Array(Ct.buffer,et,gt*2).slice();P(jt,gt);const Re=e.HEAPF64??I;new Float64Array(Re.buffer,et,gt*2).set(jt)}catch(Ct){O.failed=!0,O.failure=Ct}},"vii",O=>this._WarpBatch(O))},e.CrossSection.prototype.decompose=function(){const P=this._Decompose(),O=S(P);return P.delete(),O},e.CrossSection.prototype.bounds=function(){const P=this._Bounds();return{min:["x","y"].map(O=>P.min[O]),max:["x","y"].map(O=>P.max[O])}},e.CrossSection.prototype.windingNumber=function(P){const O=new e.Vector_vec2;for(const Ct of P)O.push_back(xt([Ct]));const et=this._WindingNumber(O);O.delete();const gt=S(et);return et.delete(),gt},e.CrossSection.prototype.offset=function(P,O="Round",et=2,gt=0){return this._Offset(P,Ot(O),et,m(gt))},e.CrossSection.prototype.simplify=function(P=0){return this._Simplify(P)},e.CrossSection.prototype.extrude=function(P,O=0,et=0,gt=[1,1],Ct=!1){typeof gt=="number"&&(gt=[gt,gt]),gt=xt([gt]);const jt=this._ToPolygons(),Re=e._Extrude(jt,P,O,et,gt);jt.delete();const ue=X(Re);if(!Ct)return ue;const Ge=ue._Translate({x:0,y:0,z:-P/2});return ue.delete(),Ge},e.CrossSection.prototype.revolve=function(P=0,O=360){const et=this._ToPolygons(),gt=e._Revolve(et,m(P),O);return et.delete(),X(gt)},e.CrossSection.prototype.add=function(P){return Jt(P,O=>this._add(O))},e.CrossSection.prototype.subtract=function(P){return Jt(P,O=>this._subtract(O))},e.CrossSection.prototype.intersect=function(P){return Jt(P,O=>this._intersect(O))},e.CrossSection.prototype.toPolygons=function(){const{points:P,offsets:O}=this._ToPolygonsPacked(),et=O.length-1,gt=new Array(et);for(let Ct=0;Ct<et;Ct++){const jt=O[Ct],Re=O[Ct+1],ue=new Array(Re-jt);for(let Ge=jt,Ye=0;Ge<Re;Ge++,Ye++)ue[Ye]=[P[Ge*2],P[Ge*2+1]];gt[Ct]=ue}return gt},e.Manifold.prototype.warp=function(P){const O=w(et=>function(gt){if(!et.failed)try{const Ct=L(gt,"double"),jt=L(gt+8,"double"),Re=L(gt+16,"double"),ue=[Ct,jt,Re];P(ue),ut(gt,ue[0],"double"),ut(gt+8,ue[1],"double"),ut(gt+16,ue[2],"double")}catch(Ct){et.failed=!0,et.failure=Ct}},"vi",et=>this._Warp(et));return X(O)},e.Manifold.prototype.warpBatch=function(P){const O=w(et=>function(gt,Ct){if(!et.failed)try{const jt=e.HEAPF64??I;if(!jt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");const Re=new Float64Array(jt.buffer,gt,Ct*3).slice();P(Re,Ct);const ue=e.HEAPF64??I;new Float64Array(ue.buffer,gt,Ct*3).set(Re)}catch(jt){et.failed=!0,et.failure=jt}},"vii",et=>this._WarpBatch(et));return X(O)};for(const P of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){const O=e.Manifold.prototype["_"+P[0].toUpperCase()+P.slice(1)];e.Manifold.prototype[P]=function(...et){return X(O.apply(this,et))}}e.Manifold.prototype.asOriginal=function(P=-1){return X(this._AsOriginal(P))};for(const P of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){const O=e.Manifold.prototype["_"+P[0].toUpperCase()+P.slice(1)];e.Manifold.prototype[P]=function(...et){return G(this),O.apply(this,et)}}e.Manifold.prototype.getPrecision=function(){const P=this._GetPrecision();return G(this),P},e.Manifold.prototype.minGap=function(P,O){return G(this),G(P),this._MinGap(P,O)},e.Manifold.prototype.calculateNormals=function(P=52.5){return X(this._CalculateNormals(P))},e.Manifold.prototype.smoothByNormals=function(){return X(this._SmoothByNormals())},e.Manifold.prototype.setProperties=function(P,O){const et=this._NumProp(),gt=w(Ct=>function(jt,Re,ue){if(!Ct.failed)try{const Ge=[];for(let Xe=0;Xe<P;++Xe)Ge[Xe]=L(jt+8*Xe,"double");const Ye=[];for(let Xe=0;Xe<3;++Xe)Ye[Xe]=L(Re+8*Xe,"double");const bn=[];for(let Xe=0;Xe<et;++Xe)bn[Xe]=L(ue+8*Xe,"double");O(Ge,Ye,bn);for(let Xe=0;Xe<P;++Xe)ut(jt+8*Xe,Ge[Xe],"double")}catch(Ge){Ct.failed=!0,Ct.failure=Ge}},"viii",Ct=>this._SetProperties(P,Ct));return X(gt)},e.Manifold.prototype.translate=function(...P){return this._Translate(bt(P))},e.Manifold.prototype.rotate=function(P,O,et){return Array.isArray(P)?this._Rotate(...P):this._Rotate(P,O??0,et??0)},e.Manifold.prototype.scale=function(P){return typeof P=="number"?this._Scale({x:P,y:P,z:P}):this._Scale(bt([P]))},e.Manifold.prototype.transform=function(P){return zt(P,16),this._Transform(P)},e.Manifold.prototype.mirror=function(P){return this._Mirror(bt([P]))},e.Manifold.prototype.trimByPlane=function(P,O=0){return this._TrimByPlane(bt([P]),O)},e.Manifold.prototype.slice=function(P=0){G(this);const O=this._Slice(P),et=new $t(O);return O.delete(),et},e.Manifold.prototype.project=function(){G(this);const P=this._Project(),O=new $t(P);return P.delete(),O},e.Manifold.prototype.windingNumber=function(P){G(this);const O=new e.Vector_vec3;for(const Ct of P)O.push_back(bt([Ct]));const et=this._WindingNumber(O);O.delete();const gt=S(et);return et.delete(),gt},e.Manifold.prototype.rayCast=function(P,O){G(this);const et=this._RayCast(bt([P]),bt([O])),gt=S(et,Ct=>({originalID:Ct.originalID,faceID:Ct.faceID,distance:Ct.distance,position:["x","y","z"].map(jt=>Ct.position[jt]),normal:["x","y","z"].map(jt=>Ct.normal[jt]),crossing:Ct.crossing}));return et.delete(),gt},e.Manifold.prototype.split=function(P){const O=this._Split(P),et=S(O);return O.delete(),$(et)},e.Manifold.prototype.splitByPlane=function(P,O=0){const et=this._SplitByPlane(bt([P]),O),gt=S(et);return et.delete(),$(gt)},e.Manifold.prototype.decompose=function(){const P=this._Decompose(),O=S(P);return P.delete(),$(O)},e.Manifold.prototype.boundingBox=function(){G(this);const P=this._boundingBox();return{min:["x","y","z"].map(O=>P.min[O]),max:["x","y","z"].map(O=>P.max[O])}},e.Manifold.prototype.simplify=function(P=0){return X(this._Simplify(P))};class oe{constructor(O,{numProp:et=3,triVerts:gt=new Uint32Array,vertProperties:Ct=new O,mergeFromVert:jt=new Uint32Array,mergeToVert:Re=new Uint32Array,runIndex:ue=new Uint32Array,runOriginalID:Ge=new Uint32Array,faceID:Ye=new Uint32Array,halfedgeTangent:bn=new O,runTransform:Xe=new O,runFlags:Ir=new Uint8Array}={}){this.numProp=et,this.triVerts=gt,this.vertProperties=Ct,this.mergeFromVert=jt,this.mergeToVert=Re,this.runIndex=ue,this.runOriginalID=Ge,this.faceID=Ye,this.halfedgeTangent=bn,this.runTransform=Xe,this.runFlags=Ir}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(O){return this.triVerts.subarray(3*O,3*(O+1))}position(O){return this.vertProperties.subarray(this.numProp*O,this.numProp*O+3)}extras(O){return this.vertProperties.subarray(this.numProp*O+3,this.numProp*(O+1))}tangent(O){return this.halfedgeTangent.subarray(4*O,4*(O+1))}transform(O){const et=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(O>=0&&12*(O+1)<=(this.runTransform?.length??0)))return et;for(const gt of[0,1,2,3])for(const Ct of[0,1,2])et[4*gt+Ct]=this.runTransform[12*O+3*gt+Ct];return et}backside(O){return this.runFlags!=null&&O<this.runFlags.length&&(this.runFlags[O]&1)!==0}hasNormals(O){return this.runFlags!=null&&O<this.runFlags.length&&(this.runFlags[O]&2)!==0}}class he extends oe{constructor(O){super(Float32Array,O)}merge(O=0){return new he(e._Merge(this,O))}}class Pe extends oe{constructor(O){super(Float64Array,O)}merge(O=0){return new Pe(e._Merge64(this,O))}}const De=Symbol.for("manifold-3d.Mesh64");Pe.prototype[De]=!0,e.Mesh=he,e.Mesh64=Pe,e.Manifold.prototype.getMesh=function(){return G(this),new he(this._GetMeshJS())},e.Manifold.prototype.getMesh64=function(){return G(this),new Pe(this._GetMesh64JS())},e.ManifoldError=function(O,...et){const gt=e._ErrorMessage(e.status[O]?.value??-1),Ct=Error.apply(this,[gt,...et]);Ct.name=this.name="ManifoldError",this.message=Ct.message,this.stack=Ct.stack,this.code=O},e.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:e.ManifoldError,writable:!0,configurable:!0}}),e.CrossSection=function(P){const{points:O,offsets:et}=dt(P);return e._OfPolygonsPacked(O,et)},e.CrossSection.evenOdd=function(P){const{points:O,offsets:et}=dt(P);return e._EvenOdd(O,et)},e.CrossSection.nonZero=function(P){const{points:O,offsets:et}=dt(P);return e._NonZero(O,et)},e.CrossSection.square=function(...P){let O;P.length==0?O={x:1,y:1}:typeof P[0]=="number"?O={x:P[0],y:P[0]}:O=xt(P);const et=P[1]||!1;return e._Square(O,et)},e.CrossSection.circle=function(P,O=0){return e._Circle(P,m(O))};function nn(P){return function(...O){O.length==1&&(O=O[0]);const et=new e.Vector_crossSection;for(const Ct of O)Jt(Ct,jt=>et.push_back(jt));const gt=e["_crossSection"+P](et);return et.delete(),gt}}e.CrossSection.union=nn("UnionN"),e.CrossSection.difference=nn("DifferenceN"),e.CrossSection.intersection=nn("IntersectionN");function Ze(P,O){p(P,O,et=>et instanceof Array?{x:et[0],y:et[1]}:et)}e.CrossSection.hull=function(...P){P.length==1&&(P=P[0]);let O=new e.Vector_vec2;for(const gt of P)if(gt instanceof $t)e._crossSectionCollectVertices(O,gt);else if(rt(gt))Ze(O,[gt]);else{const Ct=rt(gt[0])?[gt]:gt;for(const jt of Ct)Ze(O,jt)}const et=e._crossSectionHullPoints(O);return O.delete(),et},e.CrossSection.prototype=Object.create($t.prototype),Object.defineProperty(e.CrossSection,Symbol.hasInstance,{get:()=>P=>P instanceof $t});const ln=e.Manifold;e.Manifold=function(P){return X(P?.[De]?e._FromMesh64(P):e._FromMesh(P))},e.Manifold.tetrahedron=function(){return X(e._Tetrahedron())},e.Manifold.cube=function(...P){let O;P.length==0?O={x:1,y:1,z:1}:typeof P[0]=="number"?O={x:P[0],y:P[0],z:P[0]}:O=bt(P);const et=P[1]||!1;return X(e._Cube(O,et))},e.Manifold.cylinder=function(P,O,et=-1,gt=0,Ct=!1){return X(e._Cylinder(P,O,et,m(gt),Ct))},e.Manifold.sphere=function(P,O=0){return X(e._Sphere(P,m(O)))},e.Manifold.extrude=function(P,O,et=0,gt=0,Ct=[1,1],jt=!1){return Jt(P,Re=>Re.extrude(O,et,gt,Ct,jt))},e.Manifold.revolve=function(P,O=0,et=360){return Jt(P,gt=>gt.revolve(O,et))},e.Manifold.reserveIDs=function(P){return e._ReserveIDs(P)};function rn(P){return function(...O){O.length==1&&(O=O[0]);const et=new e.Vector_manifold;for(const Ct of O)et.push_back(Ct);const gt=e["_manifold"+P+"N"](et);return et.delete(),gt}}e.Manifold.union=rn("Union"),e.Manifold.difference=rn("Difference"),e.Manifold.intersection=rn("Intersection");function En(P,O,et){return w(gt=>function(Ct){if(gt.failed)return O-1;try{const jt=L(Ct,"double"),Re=L(Ct+8,"double"),ue=L(Ct+16,"double");return P([jt,Re,ue])}catch(jt){return gt.failed=!0,gt.failure=jt,O-1}},"di",et)}e.Manifold.levelSet=function(P,O,et,gt=0,Ct=-1){const jt={min:{x:O.min[0],y:O.min[1],z:O.min[2]},max:{x:O.max[0],y:O.max[1],z:O.max[2]}};return X(En(P,gt,Re=>e._LevelSet(Re,jt,et,gt,Ct)))},e.ExecutionContext.prototype.fromMesh=function(P){return X(P?.[De]?this._FromMesh64(P):this._FromMesh(P))},e.ExecutionContext.prototype.levelSet=function(P,O,et,gt=0,Ct=-1){const jt={min:{x:O.min[0],y:O.min[1],z:O.min[2]},max:{x:O.max[0],y:O.max[1],z:O.max[2]}};return X(En(P,gt,Re=>this._LevelSet(Re,jt,et,gt,Ct)))};function Hn(P,O){p(P,O,et=>et instanceof Array?{x:et[0],y:et[1],z:et[2]}:et)}e.Manifold.hull=function(...P){P.length==1&&(P=P[0]);const O=[],et=new e.Vector_vec3;for(const ue of P)ue instanceof ln?O.push(ue):rt(ue)?Hn(et,[ue]):Hn(et,ue);if(et.size()==0){const ue=new e.Vector_manifold;p(ue,O),et.delete();const Ge=e._manifoldHull(ue);return ue.delete(),X(Ge)}let gt=1/0;for(const ue of O){const Ge=F(ue);if(Ge!=="NoError")throw et.delete(),new e.ManifoldError(Ge);e._manifoldCollectVertices(et,ue),ue._IsEmpty()||(gt=Math.min(gt,ue._GetPrecision()))}const Ct=e._manifoldHullPoints(et);if(et.delete(),!isFinite(gt)||gt==Ct._GetPrecision())return X(Ct);const jt=Ct._WithPrecision(gt);Ct.delete();const Re=jt._Hull();return jt.delete(),X(Re)},e.Manifold.prototype=Object.create(ln.prototype),Object.defineProperty(e.Manifold,Symbol.hasInstance,{get:()=>P=>P instanceof ln}),e.triangulate=function(P,O=-1,et=!0){const{points:gt,offsets:Ct}=dt(P),jt=e._Triangulate(gt,Ct,O,et),Re=jt.length/3,ue=new Array(Re);for(let Ge=0,Ye=0;Ge<Re;Ge++,Ye+=3)ue[Ge]=[jt[Ye],jt[Ye+1],jt[Ye+2]];return ue},e.version=function(){const P=e._Version();return[P[0],P[1],P[2]]}};var l=import.meta.url,c="";function h(p){return e.locateFile?e.locateFile(p,c):c+p}var u,f;if(s){var d=o("node:fs");l.startsWith("file:")&&(c=o("node:path").dirname(o("node:url").fileURLToPath(l))+"/"),f=p=>{p=g(p)?new URL(p):p;var m=d.readFileSync(p);return m},u=async(p,m=!0)=>{p=g(p)?new URL(p):p;var S=d.readFileSync(p,m?void 0:"utf8");return S},process.argv.length>1&&process.argv[1].replace(/\\/g,"/"),process.argv.slice(2)}else if(n||r){try{c=new URL(".",l).href}catch{}r&&(f=p=>{var m=new XMLHttpRequest;return m.open("GET",p,!1),m.responseType="arraybuffer",m.send(null),new Uint8Array(m.response)}),u=async p=>{if(g(p))return new Promise((S,w)=>{var F=new XMLHttpRequest;F.open("GET",p,!0),F.responseType="arraybuffer",F.onload=()=>{if(F.status==200||F.status==0&&F.response){S(F.response);return}w(F.status)},F.onerror=w,F.send(null)});var m=await fetch(p,{credentials:"same-origin"});if(m.ok)return m.arrayBuffer();throw new Error(m.status+" : "+m.url)}}console.log.bind(console);var v=console.error.bind(console),x,_=!1,g=p=>p.startsWith("file://"),D,C,M,N,U,B,k,b,T,I,W,q,j=!1;function Z(){var p=us.buffer;M=new Int8Array(p),U=new Int16Array(p),N=new Uint8Array(p),B=new Uint16Array(p),k=new Int32Array(p),b=new Uint32Array(p),T=new Float32Array(p),I=new Float64Array(p),W=new BigInt64Array(p),q=new BigUint64Array(p)}function Q(){if(e.preRun)for(typeof e.preRun=="function"&&(e.preRun=[e.preRun]);e.preRun.length;)Ne(e.preRun.shift());kt(me)}function mt(){j=!0,Mi.K()}function nt(){if(e.postRun)for(typeof e.postRun=="function"&&(e.postRun=[e.postRun]);e.postRun.length;)Yt(e.postRun.shift());kt(Zt)}function wt(p){e.onAbort?.(p),p="Aborted("+p+")",v(p),_=!0,p+=". Build with -sASSERTIONS for more info.";var m=new WebAssembly.RuntimeError(p);throw C?.(m),m}var Nt;function Wt(){return e.locateFile?h("manifold.wasm"):new URL(""+new URL("manifold-BjgfFrW-.wasm",import.meta.url).href,import.meta.url).href}function ce(p){if(p==Nt&&x)return new Uint8Array(x);if(f)return f(p);throw"both async and sync fetching of the wasm failed"}async function xe(p){if(!x)try{var m=await u(p);return new Uint8Array(m)}catch{}return ce(p)}async function Ce(p,m){try{var S=await xe(p),w=await WebAssembly.instantiate(S,m);return w}catch(F){v(`failed to asynchronously prepare wasm: ${F}`),wt(F)}}async function ye(p,m,S){if(!p&&!g(m)&&!s)try{var w=fetch(m,{credentials:"same-origin"}),F=await WebAssembly.instantiateStreaming(w,S);return F}catch(G){v(`wasm streaming compile failed: ${G}`),v("falling back to ArrayBuffer instantiation")}return Ce(m,S)}function st(){var p={a:Qu};return p}async function pt(){function p(G,$){return Mi=G.exports,Mi=tf(Mi),Ju(Mi),Z(),Mi}function m(G){return p(G.instance)}var S=st();if(e.instantiateWasm)return new Promise((G,$)=>{e.instantiateWasm(S,(X,rt)=>{G(p(X))})});Nt??=Wt();var w=await ye(x,Nt,S),F=m(w);return F}var kt=p=>{for(;p.length>0;)p.shift()(e)},Zt=[],Yt=p=>Zt.push(p),me=[],Ne=p=>me.push(p);function L(p,m="i8"){switch(m.endsWith("*")&&(m="*"),m){case"i1":return M[p>>>0];case"i8":return M[p>>>0];case"i16":return U[p>>>1>>>0];case"i32":return k[p>>>2>>>0];case"i64":return W[p>>>3>>>0];case"float":return T[p>>>2>>>0];case"double":return I[p>>>3>>>0];case"*":return b[p>>>2>>>0];default:wt(`invalid type for getValue: ${m}`)}}function ut(p,m,S="i8"){switch(S.endsWith("*")&&(S="*"),S){case"i1":M[p>>>0]=m;break;case"i8":M[p>>>0]=m;break;case"i16":U[p>>>1>>>0]=m;break;case"i32":k[p>>>2>>>0]=m;break;case"i64":W[p>>>3>>>0]=BigInt(m);break;case"float":T[p>>>2>>>0]=m;break;case"double":I[p>>>3>>>0]=m;break;case"*":b[p>>>2>>>0]=m;break;default:wt(`invalid type for setValue: ${S}`)}}class ct{constructor(m){this.excPtr=m,this.ptr=m-24}set_type(m){b[this.ptr+4>>>2>>>0]=m}get_type(){return b[this.ptr+4>>>2>>>0]}set_destructor(m){b[this.ptr+8>>>2>>>0]=m}get_destructor(){return b[this.ptr+8>>>2>>>0]}set_caught(m){m=m?1:0,M[this.ptr+12>>>0]=m}get_caught(){return M[this.ptr+12>>>0]!=0}set_rethrown(m){m=m?1:0,M[this.ptr+13>>>0]=m}get_rethrown(){return M[this.ptr+13>>>0]!=0}init(m,S){this.set_adjusted_ptr(0),this.set_type(m),this.set_destructor(S)}set_adjusted_ptr(m){b[this.ptr+16>>>2>>>0]=m}get_adjusted_ptr(){return b[this.ptr+16>>>2>>>0]}}var ot=0;function at(p,m,S){p>>>=0,m>>>=0,S>>>=0;var w=new ct(p);throw w.init(m,S),ot=p,ot}var Rt=()=>wt(""),_t={},At=p=>{for(;p.length;){var m=p.pop(),S=p.pop();S(m)}};function re(p){return this.fromWireType(b[p>>>2>>>0])}var ne={},A={},y={},Y=class extends Error{constructor(m){super(m),this.name="InternalError"}},tt=p=>{throw new Y(p)},lt=(p,m,S)=>{p.forEach(X=>y[X]=m);function w(X){var rt=S(X);rt.length!==p.length&&tt("Mismatched type converter count");for(var dt=0;dt<p.length;++dt)ft(p[dt],rt[dt])}var F=new Array(m.length),G=[],$=0;for(let[X,rt]of m.entries())A.hasOwnProperty(rt)?F[X]=A[rt]:(G.push(rt),ne.hasOwnProperty(rt)||(ne[rt]=[]),ne[rt].push(()=>{F[X]=A[rt],++$,$===G.length&&w(F)}));G.length===0&&w(F)},it=function(p){p>>>=0;var m=_t[p];delete _t[p];var S=m.rawConstructor,w=m.rawDestructor,F=m.fields,G=F.map($=>$.getterReturnType).concat(F.map($=>$.setterArgumentType));lt([p],G,$=>{var X={};for(var[rt,dt]of F.entries()){const xt=$[rt],bt=dt.getter,Ot=dt.getterContext,zt=$[rt+F.length],$t=dt.setter,Jt=dt.setterContext;X[dt.fieldName]={read:oe=>xt.fromWireType(bt(Ot,oe)),write:(oe,he)=>{var Pe=[];$t(Jt,oe,zt.toWireType(Pe,he)),At(Pe)},optional:xt.optional}}return[{name:m.name,fromWireType:xt=>{var bt={};for(var Ot in X)bt[Ot]=X[Ot].read(xt);return w(xt),bt},toWireType:(xt,bt)=>{for(var Ot in X)if(!(Ot in bt)&&!X[Ot].optional)throw new TypeError(`Missing field: "${Ot}"`);var zt=S();for(Ot in X)X[Ot].write(zt,bt[Ot]);return xt!==null&&xt.push(w,zt),zt},readValueFromPointer:re,destructorFunction:w}]})},Pt=p=>{p>>>=0;for(var m="";;){var S=N[p++>>>0];if(!S)return m;m+=String.fromCharCode(S)}},Tt=class extends Error{constructor(m){super(m),this.name="BindingError"}},Mt=p=>{throw new Tt(p)};function qt(p,m,S={}){var w=m.name;if(p||Mt(`type "${w}" must have a positive integer typeid pointer`),A.hasOwnProperty(p)){if(S.ignoreDuplicateRegistrations)return;Mt(`Cannot register type '${w}' twice`)}if(A[p]=m,delete y[p],ne.hasOwnProperty(p)){var F=ne[p];delete ne[p],F.forEach(G=>G())}}function ft(p,m,S={}){return qt(p,m,S)}var Ft=(p,m,S)=>{switch(m){case 1:return S?w=>M[w>>>0]:w=>N[w>>>0];case 2:return S?w=>U[w>>>1>>>0]:w=>B[w>>>1>>>0];case 4:return S?w=>k[w>>>2>>>0]:w=>b[w>>>2>>>0];case 8:return S?w=>W[w>>>3>>>0]:w=>q[w>>>3>>>0];default:throw new TypeError(`invalid integer width (${m}): ${p}`)}},ie=function(p,m,S,w,F){p>>>=0,m>>>=0,S>>>=0,m=Pt(m);const G=w===0n;let $=X=>X;if(G){const X=S*8;$=rt=>BigInt.asUintN(X,rt),F=$(F)}ft(p,{name:m,fromWireType:$,toWireType:(X,rt)=>(typeof rt=="number"&&(rt=BigInt(rt)),rt),readValueFromPointer:Ft(m,S,!G),destructorFunction:null})};function Kt(p,m,S,w){p>>>=0,m>>>=0,m=Pt(m),ft(p,{name:m,fromWireType:function(F){return!!F},toWireType:function(F,G){return G?S:w},readValueFromPointer:function(F){return this.fromWireType(N[F>>>0])},destructorFunction:null})}var Lt=p=>({count:p.count,deleteScheduled:p.deleteScheduled,preservePointerOnDelete:p.preservePointerOnDelete,ptr:p.ptr,ptrType:p.ptrType,smartPtr:p.smartPtr,smartPtrType:p.smartPtrType}),le=p=>{function m(S){return S.$$.ptrType.registeredClass.name}Mt(m(p)+" instance already deleted")},z=!1,Et=p=>{},Dt=p=>{p.smartPtr?p.smartPtrType.rawDestructor(p.smartPtr):p.ptrType.registeredClass.rawDestructor(p.ptr)},Vt=p=>{p.count.value-=1;var m=p.count.value===0;m&&Dt(p)},vt=p=>globalThis.FinalizationRegistry?(z=new FinalizationRegistry(m=>{Vt(m.$$)}),vt=m=>{var S=m.$$,w=!!S.smartPtr;if(w){var F={$$:S};z.register(m,F,m)}return m},Et=m=>z.unregister(m),vt(p)):(vt=m=>m,p),ht=()=>{let p=Xt.prototype;Object.assign(p,{isAliasOf(S){if(!(this instanceof Xt)||!(S instanceof Xt))return!1;var w=this.$$.ptrType.registeredClass,F=this.$$.ptr;S.$$=S.$$;for(var G=S.$$.ptrType.registeredClass,$=S.$$.ptr;w.baseClass;)F=w.upcast(F),w=w.baseClass;for(;G.baseClass;)$=G.upcast($),G=G.baseClass;return w===G&&F===$},clone(){if(this.$$.ptr||le(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var S=vt(Object.create(Object.getPrototypeOf(this),{$$:{value:Lt(this.$$)}}));return S.$$.count.value+=1,S.$$.deleteScheduled=!1,S},delete(){this.$$.ptr||le(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Mt("Object already scheduled for deletion"),Et(this),Vt(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||le(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Mt("Object already scheduled for deletion"),this.$$.deleteScheduled=!0,this}});const m=Symbol.dispose;m&&(p[m]=p.delete)};function Xt(){}var ae=(p,m)=>Object.defineProperty(m,"name",{value:p}),Ie={},Se=(p,m,S)=>{if(p[m].overloadTable===void 0){var w=p[m];p[m]=function(...F){return p[m].overloadTable.hasOwnProperty(F.length)||Mt(`Function '${S}' called with an invalid number of arguments (${F.length}) - expects one of (${p[m].overloadTable})!`),p[m].overloadTable[F.length].apply(this,F)},p[m].overloadTable=[],p[m].overloadTable[w.argCount]=w}},mn=(p,m,S)=>{e.hasOwnProperty(p)?((S===void 0||e[p].overloadTable!==void 0&&e[p].overloadTable[S]!==void 0)&&Mt(`Cannot register public name '${p}' twice`),Se(e,p,p),e[p].overloadTable.hasOwnProperty(S)&&Mt(`Cannot register multiple overloads of a function with the same number of arguments (${S})!`),e[p].overloadTable[S]=m):(e[p]=m,e[p].argCount=S)},Pn=48,ls=57,jn=p=>{p=p.replace(/[^a-zA-Z0-9_]/g,"$");var m=p.charCodeAt(0);return m>=Pn&&m<=ls?`_${p}`:p};function Rr(p,m,S,w,F,G,$,X){this.name=p,this.constructor=m,this.instancePrototype=S,this.rawDestructor=w,this.baseClass=F,this.getActualType=G,this.upcast=$,this.downcast=X,this.pureVirtualFunctions=[]}var Gi=(p,m,S)=>{for(;m!==S;)m.upcast||Mt(`Expected null or instance of ${S.name}, got an instance of ${m.name}`),p=m.upcast(p),m=m.baseClass;return p},Wi=p=>{if(p===null)return"null";var m=typeof p;return m==="object"||m==="array"||m==="function"?p.toString():""+p};function Xi(p,m){if(m===null)return this.isReference&&Mt(`null is not a valid ${this.name}`),0;m.$$||Mt(`Cannot pass "${Wi(m)}" as a ${this.name}`),m.$$.ptr||Mt(`Cannot pass deleted object as a pointer of type ${this.name}`);var S=m.$$.ptrType.registeredClass,w=Gi(m.$$.ptr,S,this.registeredClass);return w}function cs(p,m){var S;if(m===null)return this.isReference&&Mt(`null is not a valid ${this.name}`),this.isSmartPointer?(S=this.rawConstructor(),p!==null&&p.push(this.rawDestructor,S),S):0;(!m||!m.$$)&&Mt(`Cannot pass "${Wi(m)}" as a ${this.name}`),m.$$.ptr||Mt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&m.$$.ptrType.isConst&&Mt(`Cannot convert argument of type ${m.$$.smartPtrType?m.$$.smartPtrType.name:m.$$.ptrType.name} to parameter type ${this.name}`);var w=m.$$.ptrType.registeredClass;if(S=Gi(m.$$.ptr,w,this.registeredClass),this.isSmartPointer)switch(m.$$.smartPtr===void 0&&Mt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:m.$$.smartPtrType===this?S=m.$$.smartPtr:Mt(`Cannot convert argument of type ${m.$$.smartPtrType?m.$$.smartPtrType.name:m.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:S=m.$$.smartPtr;break;case 2:if(m.$$.smartPtrType===this)S=m.$$.smartPtr;else{var F=m.clone();S=this.rawShare(S,ke.toHandle(()=>F.delete())),p!==null&&p.push(this.rawDestructor,S)}break;default:Mt("Unsupported sharing policy")}return S}function $i(p,m){if(m===null)return this.isReference&&Mt(`null is not a valid ${this.name}`),0;m.$$||Mt(`Cannot pass "${Wi(m)}" as a ${this.name}`),m.$$.ptr||Mt(`Cannot pass deleted object as a pointer of type ${this.name}`),m.$$.ptrType.isConst&&Mt(`Cannot convert argument of type ${m.$$.ptrType.name} to parameter type ${this.name}`);var S=m.$$.ptrType.registeredClass,w=Gi(m.$$.ptr,S,this.registeredClass);return w}var Pr=(p,m,S)=>{if(m===S)return p;if(S.baseClass===void 0)return null;var w=Pr(p,m,S.baseClass);return w===null?null:S.downcast(w)},hs={},_o=(p,m)=>{for(m===void 0&&Mt("ptr should not be undefined");p.baseClass;)m=p.upcast(m),p=p.baseClass;return m},vo=(p,m)=>(m=_o(p,m),hs[m]),Yi=(p,m)=>{(!m.ptrType||!m.ptr)&&tt("makeClassHandle requires ptr and ptrType");var S=!!m.smartPtrType,w=!!m.smartPtr;return S!==w&&tt("Both smartPtrType and smartPtr must be specified"),m.count={value:1},vt(Object.create(p,{$$:{value:m,writable:!0}}))};function xo(p){var m=this.getPointee(p);if(!m)return this.destructor(p),null;var S=vo(this.registeredClass,m);if(S!==void 0){if(S.$$.count.value===0)return S.$$.ptr=m,S.$$.smartPtr=p,S.clone();var w=S.clone();return this.destructor(p),w}function F(){return this.isSmartPointer?Yi(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:m,smartPtrType:this,smartPtr:p}):Yi(this.registeredClass.instancePrototype,{ptrType:this,ptr:p})}var G=this.registeredClass.getActualType(m),$=Ie[G];if(!$)return F.call(this);var X;this.isConst?X=$.constPointerType:X=$.pointerType;var rt=Pr(m,this.registeredClass,X.registeredClass);return rt===null?F.call(this):this.isSmartPointer?Yi(X.registeredClass.instancePrototype,{ptrType:X,ptr:rt,smartPtrType:this,smartPtr:p}):Yi(X.registeredClass.instancePrototype,{ptrType:X,ptr:rt})}var yo=()=>{Object.assign(qi.prototype,{getPointee(p){return this.rawGetPointee&&(p=this.rawGetPointee(p)),p},destructor(p){this.rawDestructor?.(p)},readValueFromPointer:re,fromWireType:xo})};function qi(p,m,S,w,F,G,$,X,rt,dt,xt){this.name=p,this.registeredClass=m,this.isReference=S,this.isConst=w,this.isSmartPointer=F,this.pointeeType=G,this.sharingPolicy=$,this.rawGetPointee=X,this.rawConstructor=rt,this.rawShare=dt,this.rawDestructor=xt,!F&&m.baseClass===void 0?w?(this.toWireType=Xi,this.destructorFunction=null):(this.toWireType=$i,this.destructorFunction=null):this.toWireType=cs}var E=(p,m,S)=>{e.hasOwnProperty(p)||tt("Replacing nonexistent public symbol"),e[p].overloadTable!==void 0&&S!==void 0?e[p].overloadTable[S]=m:(e[p]=m,e[p].argCount=S)},V=p=>Lr.get(p),K=(p,m,S=[],w=!1)=>{var F=V(m),G=F(...S);function $(X){return p[0]=="p"?X>>>0:X}return $(G)},J=(p,m,S=!1)=>(...w)=>K(p,m,w,S),H=(p,m,S=!1)=>{p=Pt(p);function w(){if(p.includes("p"))return J(p,m,S);var G=V(m);return G}var F=w();return typeof F!="function"&&Mt(`unknown function pointer with signature ${p}: ${m}`),F};class St extends Error{}var It=p=>{var m=Hl(p),S=Pt(m);return ri(m),S},Gt=(p,m)=>{var S=[],w={};function F(G){if(!w[G]&&!A[G]){if(y[G]){y[G].forEach(F);return}S.push(G),w[G]=!0}}throw m.forEach(F),new St(`${p}: `+S.map(It).join([", "]))};function Ht(p,m,S,w,F,G,$,X,rt,dt,xt,bt,Ot){p>>>=0,m>>>=0,S>>>=0,w>>>=0,F>>>=0,G>>>=0,$>>>=0,X>>>=0,rt>>>=0,dt>>>=0,xt>>>=0,bt>>>=0,Ot>>>=0,xt=Pt(xt),G=H(F,G),X&&=H($,X),dt&&=H(rt,dt),Ot=H(bt,Ot);var zt=jn(xt);mn(zt,function(){Gt(`Cannot construct ${xt} due to unbound types`,[w])}),lt([p,m,S],w?[w]:[],$t=>{$t=$t[0];var Jt,oe;w?(Jt=$t.registeredClass,oe=Jt.instancePrototype):oe=Xt.prototype;var he=ae(xt,function(...rn){if(Object.getPrototypeOf(this)!==Pe)throw new Tt(`Use 'new' to construct ${xt}`);if(De.constructor_body===void 0)throw new Tt(`${xt} has no accessible constructor`);var En=De.constructor_body[rn.length];if(En===void 0)throw new Tt(`Tried to invoke ctor of ${xt} with invalid number of parameters (${rn.length}) - expected (${Object.keys(De.constructor_body).toString()}) parameters instead!`);return En.apply(this,rn)}),Pe=Object.create(oe,{constructor:{value:he}});he.prototype=Pe;var De=new Rr(xt,he,Pe,Ot,Jt,G,X,dt);De.baseClass&&(De.baseClass.__derivedClasses??=[],De.baseClass.__derivedClasses.push(De));var nn=new qi(xt,De,!0,!1,!1),Ze=new qi(xt+"*",De,!1,!1,!1),ln=new qi(xt+" const*",De,!1,!0,!1);return Ie[p]={pointerType:Ze,constPointerType:ln},E(zt,he),[nn,Ze,ln]})}var te=(p,m)=>{for(var S=[],w=0;w<p;w++)S.push(b[m+w*4>>>2>>>0]);return S};function se(p){for(var m=1;m<p.length;++m)if(p[m]!==null&&p[m].destructorFunction===void 0)return!0;return!1}var Qt={ftfn:function(m,S,w,F,G,$,X,rt){return function(dt){var xt=rt(null,dt),bt=w(F,xt),Ot=$(bt);return Ot}},ftf:function(m,S,w,F,G,$,X){return function(){var rt=w(F),dt=$(rt);return dt}},tffn:function(m,S,w,F,G,$,X){return function(){var rt=X(null,this);w(F,rt)}},ttfn:function(m,S,w,F,G,$,X){return function(){var rt=X(null,this),dt=w(F,rt),xt=$(dt);return xt}},ttfnn:function(m,S,w,F,G,$,X,rt){return function(dt){var xt=X(null,this),bt=rt(null,dt),Ot=w(F,xt,bt),zt=$(Ot);return zt}},ttfnntnnn:function(m,S,w,F,G,$,X,rt,dt,xt,bt,Ot,zt){return function($t,Jt,oe,he,Pe){var De=X(null,this),nn=rt(null,$t),Ze=dt(null,Jt),ln=xt(null,oe),rn=bt(null,he),En=Ot(null,Pe),Hn=w(F,De,nn,Ze,ln,rn,En);zt(Ze);var P=$(Hn);return P}},tffnt:function(m,S,w,F,G,$,X,rt,dt){return function(xt){var bt=X(null,this),Ot=rt(null,xt);w(F,bt,Ot),dt(Ot)}},tffnnt:function(m,S,w,F,G,$,X,rt,dt,xt){return function(bt,Ot){var zt=X(null,this),$t=rt(null,bt),Jt=dt(null,Ot);w(F,zt,$t,Jt),xt(Jt)}},ttfnnt:function(m,S,w,F,G,$,X,rt,dt,xt){return function(bt,Ot){var zt=X(null,this),$t=rt(null,bt),Jt=dt(null,Ot),oe=w(F,zt,$t,Jt);xt(Jt);var he=$(oe);return he}},tffnn:function(m,S,w,F,G,$,X,rt){return function(dt){var xt=X(null,this),bt=rt(null,dt);w(F,xt,bt)}},tffnnn:function(m,S,w,F,G,$,X,rt,dt){return function(xt,bt){var Ot=X(null,this),zt=rt(null,xt),$t=dt(null,bt);w(F,Ot,zt,$t)}},ttfnnn:function(m,S,w,F,G,$,X,rt,dt){return function(xt,bt){var Ot=X(null,this),zt=rt(null,xt),$t=dt(null,bt),Jt=w(F,Ot,zt,$t),oe=$(Jt);return oe}},ttfnt:function(m,S,w,F,G,$,X,rt,dt){return function(xt){var bt=X(null,this),Ot=rt(null,xt),zt=w(F,bt,Ot);dt(Ot);var $t=$(zt);return $t}},ttfnnnnt:function(m,S,w,F,G,$,X,rt,dt,xt,bt,Ot){return function(zt,$t,Jt,oe){var he=X(null,this),Pe=rt(null,zt),De=dt(null,$t),nn=xt(null,Jt),Ze=bt(null,oe),ln=w(F,he,Pe,De,nn,Ze);Ot(Ze);var rn=$(ln);return rn}},ftfnn:function(m,S,w,F,G,$,X,rt,dt){return function(xt,bt){var Ot=rt(null,xt),zt=dt(null,bt),$t=w(F,Ot,zt),Jt=$($t);return Jt}},ftftn:function(m,S,w,F,G,$,X,rt,dt,xt){return function(bt,Ot){var zt=rt(null,bt),$t=dt(null,Ot),Jt=w(F,zt,$t);xt(zt);var oe=$(Jt);return oe}},ftfnt:function(m,S,w,F,G,$,X,rt,dt,xt){return function(bt,Ot){var zt=rt(null,bt),$t=dt(null,Ot),Jt=w(F,zt,$t);xt($t);var oe=$(Jt);return oe}},fffnn:function(m,S,w,F,G,$,X,rt,dt){return function(xt,bt){var Ot=rt(null,xt),zt=dt(null,bt);w(F,Ot,zt)}},ttfntn:function(m,S,w,F,G,$,X,rt,dt,xt){return function(bt,Ot){var zt=X(null,this),$t=rt(null,bt),Jt=dt(null,Ot),oe=w(F,zt,$t,Jt);xt($t);var he=$(oe);return he}},ttfnnnn:function(m,S,w,F,G,$,X,rt,dt,xt){return function(bt,Ot,zt){var $t=X(null,this),Jt=rt(null,bt),oe=dt(null,Ot),he=xt(null,zt),Pe=w(F,$t,Jt,oe,he),De=$(Pe);return De}},ttfntt:function(m,S,w,F,G,$,X,rt,dt,xt,bt){return function(Ot,zt){var $t=X(null,this),Jt=rt(null,Ot),oe=dt(null,zt),he=w(F,$t,Jt,oe);xt(Jt),bt(oe);var Pe=$(he);return Pe}},ftfnnntn:function(m,S,w,F,G,$,X,rt,dt,xt,bt,Ot,zt){return function($t,Jt,oe,he,Pe){var De=rt(null,$t),nn=dt(null,Jt),Ze=xt(null,oe),ln=bt(null,he),rn=Ot(null,Pe),En=w(F,De,nn,Ze,ln,rn);zt(ln);var Hn=$(En);return Hn}},ftfnnnnt:function(m,S,w,F,G,$,X,rt,dt,xt,bt,Ot,zt){return function($t,Jt,oe,he,Pe){var De=rt(null,$t),nn=dt(null,Jt),Ze=xt(null,oe),ln=bt(null,he),rn=Ot(null,Pe),En=w(F,De,nn,Ze,ln,rn);zt(rn);var Hn=$(En);return Hn}},ftfnnnn:function(m,S,w,F,G,$,X,rt,dt,xt,bt){return function(Ot,zt,$t,Jt){var oe=rt(null,Ot),he=dt(null,zt),Pe=xt(null,$t),De=bt(null,Jt),nn=w(F,oe,he,Pe,De),Ze=$(nn);return Ze}},ftfntn:function(m,S,w,F,G,$,X,rt,dt,xt,bt){return function(Ot,zt,$t){var Jt=rt(null,Ot),oe=dt(null,zt),he=xt(null,$t),Pe=w(F,Jt,oe,he);bt(oe);var De=$(Pe);return De}},ftfntnnn:function(m,S,w,F,G,$,X,rt,dt,xt,bt,Ot,zt){return function($t,Jt,oe,he,Pe){var De=rt(null,$t),nn=dt(null,Jt),Ze=xt(null,oe),ln=bt(null,he),rn=Ot(null,Pe),En=w(F,De,nn,Ze,ln,rn);zt(nn);var Hn=$(En);return Hn}},fff:function(m,S,w,F,G,$,X){return function(){w(F)}}};function ve(p,m,S,w){const F=[m?"t":"f",S?"t":"f",w?"t":"f"];for(let G=m?1:2;G<p.length;++G){const $=p[G];let X="";$.destructorFunction===void 0?X="u":$.destructorFunction===null?X="n":X="t",F.push(X)}return F.join("")}function be(p,m,S,w,F,G){var $=m.length;$<2&&Mt("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var X=m[1]!==null&&S!==null,rt=se(m),dt=!m[0].isVoid,xt=m[0],bt=m[1],Ot=[p,Mt,w,F,At,xt.fromWireType.bind(xt),bt?.toWireType.bind(bt)],zt=2;zt<$;++zt){var $t=m[zt];Ot.push($t.toWireType.bind($t))}if(!rt)for(var zt=X?1:2;zt<m.length;++zt)m[zt].destructorFunction!==null&&Ot.push(m[zt].destructorFunction);var Jt=ve(m,X,dt,G),oe=Qt[Jt](...Ot);return ae(p,oe)}var We=function(p,m,S,w,F,G){p>>>=0,S>>>=0,w>>>=0,F>>>=0,G>>>=0;var $=te(m,S);F=H(w,F),lt([],[p],X=>{X=X[0];var rt=`constructor ${X.name}`;if(X.registeredClass.constructor_body===void 0&&(X.registeredClass.constructor_body=[]),X.registeredClass.constructor_body[m-1]!==void 0)throw new Tt(`Cannot register multiple constructors with identical number of parameters (${m-1}) for class '${X.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return X.registeredClass.constructor_body[m-1]=()=>{Gt(`Cannot construct ${X.name} due to unbound types`,$)},lt([],$,dt=>(dt.splice(1,0,null),X.registeredClass.constructor_body[m-1]=be(rt,dt,null,F,G),[])),[]})},Fe=p=>{p=p.trim();const m=p.indexOf("(");return m===-1?p:p.slice(0,m)},Ue=function(p,m,S,w,F,G,$,X,rt,dt){p>>>=0,m>>>=0,w>>>=0,F>>>=0,G>>>=0,$>>>=0;var xt=te(S,w);m=Pt(m),m=Fe(m),G=H(F,G,rt),lt([],[p],bt=>{bt=bt[0];var Ot=`${bt.name}.${m}`;m.startsWith("@@")&&(m=Symbol[m.substring(2)]),X&&bt.registeredClass.pureVirtualFunctions.push(m);function zt(){Gt(`Cannot call ${Ot} due to unbound types`,xt)}var $t=bt.registeredClass.instancePrototype,Jt=$t[m];return Jt===void 0||Jt.overloadTable===void 0&&Jt.className!==bt.name&&Jt.argCount===S-2?(zt.argCount=S-2,zt.className=bt.name,$t[m]=zt):(Se($t,m,Ot),$t[m].overloadTable[S-2]=zt),lt([],xt,oe=>{var he=be(Ot,oe,bt,G,$,rt);return $t[m].overloadTable===void 0?(he.argCount=S-2,$t[m]=he):$t[m].overloadTable[S-2]=he,[]}),[]})},ee=function(p,m,S){p>>>=0,m>>>=0,p=Pt(p),lt([],[m],w=>(w=w[0],e[p]=w.fromWireType(S),[]))},Ve=[],de=[0,1,,1,null,1,!0,1,!1,1];function an(p){p>>>=0,p>9&&--de[p+1]===0&&(de[p]=void 0,Ve.push(p))}var ke={toValue:p=>(p||Mt(`Cannot use deleted val. handle = ${p}`),de[p]),toHandle:p=>{switch(p){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{const m=Ve.pop()||de.length;return de[m]=p,de[m+1]=1,m}}}},un={name:"emscripten::val",fromWireType:p=>{var m=ke.toValue(p);return an(p),m},toWireType:(p,m)=>ke.toHandle(m),readValueFromPointer:re,destructorFunction:null};function xi(p){return p>>>=0,ft(p,un)}var He=(p,m,S)=>{switch(m){case 1:return S?function(w){return this.fromWireType(M[w>>>0])}:function(w){return this.fromWireType(N[w>>>0])};case 2:return S?function(w){return this.fromWireType(U[w>>>1>>>0])}:function(w){return this.fromWireType(B[w>>>1>>>0])};case 4:return S?function(w){return this.fromWireType(k[w>>>2>>>0])}:function(w){return this.fromWireType(b[w>>>2>>>0])};default:throw new TypeError(`invalid integer width (${m}): ${p}`)}};function xn(p){return p===0?"object":p===1?"number":"string"}function yn(p,m,S,w,F){p>>>=0,m>>>=0,S>>>=0,m=Pt(m);const G=xn(F);switch(G){case"object":{let dt=function(){};dt.values={},ft(p,{name:m,constructor:dt,valueType:G,fromWireType:function(xt){return this.constructor.values[xt]},toWireType:(xt,bt)=>bt.value,readValueFromPointer:He(m,S,w),destructorFunction:null}),mn(m,dt);break}case"number":{var $={};ft(p,{name:m,keysMap:$,valueType:G,fromWireType:dt=>dt,toWireType:(dt,xt)=>xt,readValueFromPointer:He(m,S,w),destructorFunction:null}),mn(m,$),delete e[m].argCount;break}case"string":{var X={},rt={},$={};ft(p,{name:m,valuesMap:X,reverseMap:rt,keysMap:$,valueType:G,fromWireType:function(xt){return this.reverseMap[xt]},toWireType:function(xt,bt){return this.valuesMap[bt]},readValueFromPointer:He(m,S,w),destructorFunction:null}),mn(m,$),delete e[m].argCount;break}}}var en=(p,m)=>{var S=A[p];return S===void 0&&Mt(`${m} has unknown type ${It(p)}`),S};function fn(p,m,S){p>>>=0,m>>>=0;var w=en(p,"enum");switch(m=Pt(m),w.valueType){case"object":{var F=w.constructor,G=Object.create(w.constructor.prototype,{value:{value:S},constructor:{value:ae(`${w.name}_${m}`,function(){})}});F.values[S]=G,F[m]=G;break}case"number":{w.keysMap[m]=S;break}case"string":{w.valuesMap[m]=S,w.reverseMap[S]=m,w.keysMap[m]=m;break}}}var Dr=(p,m)=>{switch(m){case 4:return function(S){return this.fromWireType(T[S>>>2>>>0])};case 8:return function(S){return this.fromWireType(I[S>>>3>>>0])};default:throw new TypeError(`invalid float width (${m}): ${p}`)}},Kn=function(p,m,S){p>>>=0,m>>>=0,S>>>=0,m=Pt(m),ft(p,{name:m,fromWireType:w=>w,toWireType:(w,F)=>F,readValueFromPointer:Dr(m,S),destructorFunction:null})};function ou(p,m,S,w,F,G,$,X){p>>>=0,S>>>=0,w>>>=0,F>>>=0,G>>>=0;var rt=te(m,S);p=Pt(p),p=Fe(p),F=H(w,F,$),mn(p,function(){Gt(`Cannot call ${p} due to unbound types`,rt)},m-1),lt([],rt,dt=>{var xt=[dt[0],null].concat(dt.slice(1));return E(p,be(p,xt,null,F,G,$),m-1),[]})}var au=function(p,m,S,w,F){p>>>=0,m>>>=0,S>>>=0,m=Pt(m);const G=w===0;let $=rt=>rt;if(G){var X=32-8*S;$=rt=>rt<<X>>>X,F=$(F)}ft(p,{name:m,fromWireType:$,toWireType:(rt,dt)=>dt,readValueFromPointer:Ft(m,S,w!==0),destructorFunction:null})},lu=(p,m,S)=>{const w=(F,G)=>{let $=0;return{next(){if($>=F)return{done:!0};const X=$;return $++,{value:G(X),done:!1}},[Symbol.iterator](){return this}}};p[Symbol.iterator]||(p[Symbol.iterator]=function(){const F=this[m]();return w(F,G=>this[S](G))})},cu=function(p,m,S,w){p>>>=0,m>>>=0,S>>>=0,w>>>=0,S=Pt(S),w=Pt(w),lt([],[p,m],F=>{const G=F[0];return lu(G.registeredClass.instancePrototype,S,w),[]})};function hu(p,m,S){p>>>=0,S>>>=0;var w=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],F=w[m];function G($){var X=b[$>>>2>>>0],rt=b[$+4>>>2>>>0];return new F(M.buffer,rt,X)}S=Pt(S),ft(p,{name:S,fromWireType:G,readValueFromPointer:G},{ignoreDuplicateRegistrations:!0})}var uu=Object.assign({optional:!0},un);function fu(p,m){p>>>=0,ft(p,uu)}var du=(p,m,S,w)=>{if(S>>>=0,!(w>0))return 0;for(var F=S,G=S+w-1,$=0;$<p.length;++$){var X=p.codePointAt($);if(X<=127){if(S>=G)break;m[S++>>>0]=X}else if(X<=2047){if(S+1>=G)break;m[S++>>>0]=192|X>>6,m[S++>>>0]=128|X&63}else if(X<=65535){if(S+2>=G)break;m[S++>>>0]=224|X>>12,m[S++>>>0]=128|X>>6&63,m[S++>>>0]=128|X&63}else{if(S+3>=G)break;m[S++>>>0]=240|X>>18,m[S++>>>0]=128|X>>12&63,m[S++>>>0]=128|X>>6&63,m[S++>>>0]=128|X&63,$++}}return m[S>>>0]=0,S-F},pu=(p,m,S)=>du(p,N,m,S),mu=p=>{for(var m=0,S=0;S<p.length;++S){var w=p.charCodeAt(S);w<=127?m++:w<=2047?m+=2:w>=55296&&w<=57343?(m+=4,++S):m+=3}return m},Il=globalThis.TextDecoder&&new TextDecoder,Ul=(p,m,S,w)=>{var F=m+S;if(w)return F;for(;p[m]&&!(m>=F);)++m;return m},gu=(p,m=0,S,w)=>{m>>>=0;var F=Ul(p,m,S,w);if(F-m>16&&p.buffer&&Il)return Il.decode(p.subarray(m,F));for(var G="";m<F;){var $=p[m++];if(!($&128)){G+=String.fromCharCode($);continue}var X=p[m++]&63;if(($&224)==192){G+=String.fromCharCode(($&31)<<6|X);continue}var rt=p[m++]&63;if(($&240)==224?$=($&15)<<12|X<<6|rt:$=($&7)<<18|X<<12|rt<<6|p[m++]&63,$<65536)G+=String.fromCharCode($);else{var dt=$-65536;G+=String.fromCharCode(55296|dt>>10,56320|dt&1023)}}return G},_u=(p,m,S)=>(p>>>=0,p?gu(N,p,m,S):"");function vu(p,m){p>>>=0,m>>>=0,m=Pt(m),ft(p,{name:m,fromWireType(S){var w=b[S>>>2>>>0],F=S+4,G;return G=_u(F,w,!0),ri(S),G},toWireType(S,w){w instanceof ArrayBuffer&&(w=new Uint8Array(w));var F,G=typeof w=="string";G||ArrayBuffer.isView(w)&&w.BYTES_PER_ELEMENT==1||Mt("Cannot pass non-string to std::string"),G?F=mu(w):F=w.length;var $=bo(4+F+1),X=$+4;return b[$>>>2>>>0]=F,G?pu(w,X,F+1):N.set(w,X>>>0),S!==null&&S.push(ri,$),$},readValueFromPointer:re,destructorFunction(S){ri(S)}})}var Nl=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,xu=(p,m,S)=>{var w=p>>>1,F=Ul(B,w,m/2,S);if(F-w>16&&Nl)return Nl.decode(B.subarray(w>>>0,F>>>0));for(var G="",$=w;$<F;++$){var X=B[$>>>0];G+=String.fromCharCode(X)}return G},yu=(p,m,S)=>{if(S??=2147483647,S<2)return 0;S-=2;for(var w=m,F=S<p.length*2?S/2:p.length,G=0;G<F;++G){var $=p.charCodeAt(G);U[m>>>1>>>0]=$,m+=2}return U[m>>>1>>>0]=0,m-w},Mu=p=>p.length*2,Su=(p,m,S)=>{for(var w="",F=p>>>2,G=0;!(G>=m/4);G++){var $=b[F+G>>>0];if(!$&&!S)break;w+=String.fromCodePoint($)}return w},Eu=(p,m,S)=>{if(m>>>=0,S??=2147483647,S<4)return 0;for(var w=m,F=w+S-4,G=0;G<p.length;++G){var $=p.codePointAt(G);if($>65535&&G++,k[m>>>2>>>0]=$,m+=4,m+4>F)break}return k[m>>>2>>>0]=0,m-w},bu=p=>{for(var m=0,S=0;S<p.length;++S){var w=p.codePointAt(S);w>65535&&S++,m+=4}return m};function Tu(p,m,S){p>>>=0,m>>>=0,S>>>=0,S=Pt(S);var w,F,G;m===2?(w=xu,F=yu,G=Mu):(w=Su,F=Eu,G=bu),ft(p,{name:S,fromWireType:$=>{var X=b[$>>>2>>>0],rt=w($+4,X*m,!0);return ri($),rt},toWireType:($,X)=>{typeof X!="string"&&Mt(`Cannot pass non-string to C++ string type ${S}`);var rt=G(X),dt=bo(4+rt+m);return b[dt>>>2>>>0]=rt/m,F(X,dt+4,rt+m),$!==null&&$.push(ri,dt),dt},readValueFromPointer:re,destructorFunction($){ri($)}})}function wu(p,m,S,w,F,G){p>>>=0,m>>>=0,S>>>=0,w>>>=0,F>>>=0,G>>>=0,_t[p]={name:Pt(m),rawConstructor:H(S,w),rawDestructor:H(F,G),fields:[]}}function Au(p,m,S,w,F,G,$,X,rt,dt){p>>>=0,m>>>=0,S>>>=0,w>>>=0,F>>>=0,G>>>=0,$>>>=0,X>>>=0,rt>>>=0,dt>>>=0,_t[p].fields.push({fieldName:Pt(m),getterReturnType:S,getter:H(w,F),getterContext:G,setterArgumentType:$,setter:H(X,rt),setterContext:dt})}var Cu=function(p,m){p>>>=0,m>>>=0,m=Pt(m),ft(p,{isVoid:!0,name:m,fromWireType:()=>{},toWireType:(S,w)=>{}})};function Ru(p,m){p>>>=0,m>>>=0,p=ke.toValue(p),m=ke.toValue(m),p.set(m)}var Mo=[],Pu=p=>{var m=Mo.length;return Mo.push(p),m},Du=(p,m)=>{for(var S=new Array(p),w=0;w<p;++w)S[w]=en(b[m+w*4>>>2>>>0],`parameter ${w}`);return S},Lu=(p,m,S)=>{var w=[],F=p(w,S);return w.length&&(b[m>>>2>>>0]=ke.toHandle(w)),F},Iu={},Fl=p=>{var m=Iu[p];return m===void 0?Pt(p):m},Uu=function(p,m,S){m>>>=0;var w=8,[F,...G]=Du(p,m),$=F.toWireType.bind(F),X=G.map(bt=>bt.readValueFromPointer.bind(bt));p--;var rt=new Array(p),dt=(bt,Ot,zt,$t)=>{for(var Jt=0,oe=0;oe<p;++oe)rt[oe]=X[oe]($t+Jt),Jt+=w;var he;switch(S){case 0:he=ke.toValue(bt).apply(null,rt);break;case 2:he=Reflect.construct(ke.toValue(bt),rt);break;case 3:he=rt[0];break;case 1:he=ke.toValue(bt)[Fl(Ot)](...rt);break}return Lu($,zt,he)},xt=`methodCaller<(${G.map(bt=>bt.name)}) => ${F.name}>`;return Pu(ae(xt,dt))};function Nu(p,m){return p>>>=0,m>>>=0,p=ke.toValue(p),m=ke.toValue(m),p==m}function Fu(p,m){return p>>>=0,m>>>=0,p=ke.toValue(p),m=ke.toValue(m),ke.toHandle(p[m])}function Ou(p){p>>>=0,p>9&&(de[p+1]+=1)}function Bu(p,m,S,w,F){return p>>>=0,m>>>=0,S>>>=0,w>>>=0,F>>>=0,Mo[p](m,S,w,F)}function zu(p){return p>>>=0,ke.toHandle(Fl(p))}function ku(){return ke.toHandle({})}function Hu(p){p>>>=0;var m=ke.toValue(p);At(m),an(p)}function Vu(p,m,S){p>>>=0,m>>>=0,S>>>=0,p=ke.toValue(p),m=ke.toValue(m),S=ke.toValue(S),p[m]=S}var Gu=()=>4294901760,Wu=(p,m)=>Math.ceil(p/m)*m,Xu=p=>{var m=us.buffer.byteLength,S=(p-m+65535)/65536|0;try{return us.grow(S),Z(),1}catch{}};function $u(p){p>>>=0;var m=N.length,S=Gu();if(p>S)return!1;for(var w=1;w<=4;w*=2){var F=m*(1+.2/w);F=Math.min(F,p+100663296);var G=Math.min(S,Wu(Math.max(p,F),65536)),$=Xu(G);if($)return!0}return!1}var Yu=(p,m)=>{if(yi)for(var S=p;S<p+m;S++){var w=V(S);w&&yi.set(w,S)}},yi,qu=p=>(yi||(yi=new WeakMap,Yu(0,Lr.length)),yi.get(p)||0),So=[],ju=()=>So.length?So.pop():Lr.grow(1),Eo=(p,m)=>Lr.set(p,m),Ol=p=>{const m=p.length;return[m%128|128,m>>7,...p]},Ku={i:127,p:127,j:126,f:125,d:124,e:111},Bl=p=>Ol(Array.from(p,m=>{var S=Ku[m];return S})),Zu=(p,m)=>{var S=Uint8Array.of(0,97,115,109,1,0,0,0,1,...Ol([1,96,...Bl(m.slice(1)),...Bl(m[0]==="v"?"":m[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),w=new WebAssembly.Module(S),F=new WebAssembly.Instance(w,{e:{f:p}}),G=F.exports.f;return G},zl=(p,m)=>{var S=qu(p);if(S)return S;var w=ju();try{Eo(w,p)}catch(G){if(!(G instanceof TypeError))throw G;var F=Zu(p,m);Eo(w,F)}return yi.set(p,w),w},kl=p=>{yi.delete(V(p)),Eo(p,null),So.push(p)};if(ht(),yo(),e.noExitRuntime&&e.noExitRuntime,e.print&&e.print,e.printErr&&(v=e.printErr),e.wasmBinary&&(x=e.wasmBinary),e.arguments&&e.arguments,e.thisProgram&&e.thisProgram,e.preInit)for(typeof e.preInit=="function"&&(e.preInit=[e.preInit]);e.preInit.length>0;)e.preInit.shift()();e.addFunction=zl,e.removeFunction=kl;var Hl,bo,ri,us,Lr;function Ju(p){Hl=p.L,bo=p.N,ri=p.O,us=p.J,Lr=p.M}var Qu={q:at,C:Rt,l:it,x:ie,F:Kt,i:Ht,k:We,a:Ue,I:ee,D:xi,A:yn,z:fn,w:Kn,c:ou,j:au,n:cu,d:hu,o:fu,E:vu,s:Tu,m:wu,h:Au,G:Cu,r:Ru,g:Uu,b:an,p:Nu,H:Fu,y:Ou,f:Bu,t:zu,u:ku,e:Hu,v:Vu,B:$u};function tf(p){p=Object.assign({},p);var m=w=>F=>w(F)>>>0,S=w=>()=>w()>>>0;return p.L=m(p.L),p.N=m(p.N),p._emscripten_stack_alloc=m(p._emscripten_stack_alloc),p.emscripten_stack_get_current=S(p.emscripten_stack_get_current),p}function ef(){Q();function p(){e.calledRun=!0,!_&&(mt(),D?.(e),e.onRuntimeInitialized?.(),nt())}e.setStatus?(e.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>e.setStatus(""),1),p()},1)):p()}var Mi;return Mi=await pt(),ef(),j?t=e:t=new Promise((p,m)=>{D=p,C=m}),t}const E0=""+new URL("manifold-BjgfFrW-.wasm",import.meta.url).href;let Tr=null;async function b0(){if(Tr)return;const i=await S0({locateFile:()=>E0});i.setup(),Tr=i}function ha(){if(!Tr)return"manifold-3d (未就绪)";const i=Tr.version();return`manifold-3d ${i[0]}.${i[1]}.${i[2]}`}function hh(i){const t=Tr,e=i.attributes.position.array,n=new Uint32Array(Math.floor(e.length/3));for(let o=0;o<n.length;o+=1)n[o]=o;const s=new t.Mesh({numProp:3,vertProperties:Float32Array.from(e),triVerts:n}).merge();return new t.Manifold(s)}function T0(i){const t=i.getMesh(),e=t.numProp,n=t.vertProperties,r=t.triVerts,s=new Float32Array(r.length*3);for(let a=0;a<r.length;a+=1){const l=r[a]*e;s[a*3]=n[l],s[a*3+1]=n[l+1],s[a*3+2]=n[l+2]}const o=new Te;return o.setAttribute("position",new on(s,3)),o.computeVertexNormals(),o}function ur(i,t,e){if(!Tr)return console.error("[kernel] not initialised"),null;let n=null,r=null,s=null;try{if(n=hh(i),r=hh(t),s=e==="union"?n.add(r):n.subtract(r),s.status()!=="NoError")return console.error("[kernel] status",s.status()),null;const o=s.volume(),a=s.numTri();return{geometry:T0(s),triangles:a,volume:o}}catch(o){return console.error("[kernel] boolean failed",o),null}finally{s?.delete(),r?.delete(),n?.delete()}}const Ys=i=>Math.round(i*1e3)/1e3;function w0(i){let t=2166136261;for(let e=0;e<i.length;e+=1)t=Math.imul(t^i.charCodeAt(e),16777619);return(t>>>0).toString(16).padStart(8,"0")}function uh(i){if(!i)return"empty";const t=i.attributes.position.array;let e=2166136261;for(let n=0;n<t.length;n+=1)e=Math.imul(e^Math.round(t[n]*1e4),16777619);return(e>>>0).toString(16).padStart(8,"0")}function fh(i,t){return w0(`face|${Ys(i.x)}|${Ys(i.y)}|${Ys(i.z)}|${Ys(t)}`)}function A0(i){const t=i.attributes.position.array,e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength);let n="";const r=32768;for(let s=0;s<e.length;s+=r)n+=String.fromCharCode(...e.subarray(s,s+r));return btoa(n)}function C0(i){const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n+=1)e[n]=t.charCodeAt(n);return new Float32Array(e.buffer)}function R0(i,t,e,n){const r=i?Math.floor(i.attributes.position.count/3):0;return{format:"shapr-clone-project",version:1,kernel:n,note:"mesh + CSG approximation, not a B-rep parametric kernel",scene:{objects:i?[{id:"body-1",type:"mesh-body",transform:{position:[0,0,0],rotation:[0,0,0,1],scale:[1,1,1]},animationTracks:[],mesh:{encoding:"base64-float32-xyz",triangles:r,position:A0(i)}}]:[]},operations:t,health:e}}const dh=160,P0=.01;class D0{constructor(t,e,n){this.vp=e,this.delegate=n,t.addEventListener("pointerdown",this.onDown),t.addEventListener("pointermove",this.onMove),t.addEventListener("pointerup",this.onUp),t.addEventListener("pointercancel",this.onUp),this.vp.controls.touches={ONE:null,TWO:null}}points=new Map;downAt=new Map;mode="idle";lastMid={x:0,y:0};lastSpan=0;maxFingers=0;moved=!1;lastTap=null;get touchCount(){return this.points.size}get gestureMode(){return this.mode}onDown=t=>{if(t.pointerType!=="touch"){this.mode="tool",this.delegate.pointerDown(t);return}this.points.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.downAt.set(t.pointerId,{x:t.clientX,y:t.clientY,t:performance.now()}),this.mode=this.points.size===1?"orbit":"camera",this.maxFingers=Math.max(this.maxFingers,this.points.size),this.points.size===1&&(this.moved=!1),this.reanchor()};onMove=t=>{if(t.pointerType!=="touch"){this.delegate.pointerMove(t);return}const e=this.points.get(t.pointerId);if(!e)return;e.x=t.clientX,e.y=t.clientY;const n=this.downAt.get(t.pointerId);if(n&&Math.hypot(e.x-n.x,e.y-n.y)>10&&(this.moved=!0),this.points.size===1){const l=qs(e.x-this.lastMid.x),c=qs(e.y-this.lastMid.y);this.lastMid={x:e.x,y:e.y},(l||c)&&this.vp.orbitPixels(l,c);return}const{mid:r,span:s}=this.measure(),o=qs(r.x-this.lastMid.x),a=qs(r.y-this.lastMid.y);if((o||a)&&this.vp.panPixels(o,a),this.lastSpan>0&&s>0){const l=s/this.lastSpan;Math.abs(l-1)>P0&&(this.vp.zoomBy(Math.max(.25,Math.min(4,l))),this.lastSpan=s)}this.lastMid=r};onUp=t=>{if(t.pointerType!=="touch"){this.delegate.pointerUp(t);return}const e=this.downAt.get(t.pointerId);if(this.downAt.delete(t.pointerId),this.points.delete(t.pointerId),this.points.size===0){const n=e?performance.now()-e.t<320:!1;e&&n&&!this.moved&&this.registerTap(e.x,e.y,Math.max(this.maxFingers,1)),this.mode="idle",this.lastSpan=0,this.maxFingers=0,this.moved=!1;return}this.mode=this.points.size===1?"orbit":"camera",this.reanchor()};registerTap(t,e,n){const r=performance.now(),s=this.lastTap;if(s&&s.fingers===n&&r-s.t<420&&Math.hypot(s.x-t,s.y-e)<48){this.lastTap=null,this.delegate.doubleTap(t,e,n);return}this.lastTap={x:t,y:e,t:r,fingers:n}}reanchor(){const{mid:t,span:e}=this.measure();this.lastMid=t,this.lastSpan=e}measure(){const t=[...this.points.values()];if(t.length<2){const r=t[0]??{x:0,y:0};return{mid:{x:r.x,y:r.y},span:0}}const e=t[0],n=t[1];return{mid:{x:(e.x+n.x)/2,y:(e.y+n.y)/2},span:Math.hypot(e.x-n.x,e.y-n.y)}}}const qs=i=>Math.max(-dh,Math.min(dh,i)),ph=()=>({segments:[],circles:[]}),mh=Bt(.3)**2,mi=Le.weld*10,Bn=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),js=(i,t)=>Bn(i,t)<=Le.weld;function ul(i,t,e){return Bn(t,e)<mi||i.segments.some(r=>js(r.a,t)&&js(r.b,e)||js(r.a,e)&&js(r.b,t))?!1:(i.segments.push({a:{x:t.x,z:t.z},b:{x:e.x,z:e.z}}),!0)}function L0(i,t,e){const n=Math.min(t.x,e.x),r=Math.max(t.x,e.x),s=Math.min(t.z,e.z),o=Math.max(t.z,e.z);if(r-n<mi||o-s<mi)return 0;const a=[{x:n,z:s},{x:r,z:s},{x:r,z:o},{x:n,z:o}];let l=0;for(let c=0;c<4;c+=1)ul(i,a[c],a[(c+1)%4])&&(l+=1);return l}function I0(i,t,e){return e<mi?!1:(i.circles.push({c:{x:t.x,z:t.z},r:e}),!0)}function gh(i,t,e=96,n=0){const r=[];for(let s=0;s<e;s+=1){const o=s/e*Math.PI*2;r.push({x:i.x+Math.cos(o)*t,y:n,z:i.z+Math.sin(o)*t})}return r}function _h(i,t,e){const n=Math.max(e.worldPerPx,1e-9),r=(e.endpointPx??12)*n,s=(e.axisPx??7)*n,o={p:null};let a=r;const l=h=>{const u=Bn(h,t);u<a&&(a=u,o.p={x:h.x,z:h.z})};for(const h of i.segments)l(h.a),l(h.b);for(const h of i.circles)l(h.c);const c=o.p;if(c)return{p:{...c},kind:"endpoint",hint:"端点",target:{...c}};if(e.directional!==!1&&e.anchor){const h=e.anchor,u=t.x-h.x,f=t.z-h.z;if(Math.abs(f)<=s&&Math.abs(u)>mi)return{p:{x:t.x,z:h.z},kind:"axis",hint:"水平"};if(Math.abs(u)<=s&&Math.abs(f)>mi)return{p:{x:h.x,z:t.z},kind:"axis",hint:"竖直"};const d=(e.angleStepDeg??15)*Math.PI/180,v=(e.angleTolDeg??3)*Math.PI/180,x=Math.hypot(u,f);if(x>mi){const _=Math.atan2(f,u),g=Math.round(_/d)*d;if(Math.abs(U0(_-g))<=v){const D=(Math.round(g*180/Math.PI)+360)%360;return{p:{x:h.x+Math.cos(g)*x,z:h.z+Math.sin(g)*x},kind:"angle",hint:`${D}°`}}}}return{p:{x:t.x,z:t.z},kind:"free",hint:""}}const U0=i=>Math.atan2(Math.sin(i),Math.cos(i)),vh=i=>`${Math.round(i.x/Le.weld)}|${Math.round(i.z/Le.weld)}`,N0=i=>{let t=0;for(let e=0;e<i.length;e+=1){const n=i[e],r=i[(e+1)%i.length];t+=n.x*r.z-r.x*n.z}return t/2};function F0(i){const t=[];for(const l of i.circles){if(l.r<mi)continue;const c=Math.PI*l.r*l.r;c<mh||t.push({kind:"circle",c:{...l.c},r:l.r,area:c})}const e=new Map,n=new Map,r=(l,c)=>{e.has(l)||e.set(l,{x:c.x,z:c.z}),n.has(l)||n.set(l,new Set)};for(const l of i.segments){const c=vh(l.a),h=vh(l.b);c!==h&&(r(c,l.a),r(h,l.b),n.get(c).add(h),n.get(h).add(c))}let s=!0;for(;s;){s=!1;for(const[l,c]of[...n])if(c.size<=1){for(const h of c)n.get(h)?.delete(l);n.delete(l),e.delete(l),s=!0}}const o=new Map;for(const[l,c]of n){const h=e.get(l);o.set(l,[...c].sort((u,f)=>{const d=e.get(u),v=e.get(f);return Math.atan2(d.z-h.z,d.x-h.x)-Math.atan2(v.z-h.z,v.x-h.x)}))}const a=new Set;for(const[l,c]of o)for(const h of c){if(a.has(`${l}>${h}`))continue;const u=[];let f=l,d=h,v=!1;for(let _=0;_<2e4;_+=1){const g=`${f}>${d}`;if(a.has(g))break;a.add(g),u.push(e.get(f));const D=o.get(d);if(!D||D.length===0)break;const C=D.indexOf(f);if(C<0)break;const M=D[(C-1+D.length)%D.length];if(f=d,d=M,f===l&&d===h){v=!0;break}}if(!v||u.length<3)continue;const x=N0(u);x<mh||t.push({kind:"polygon",pts:u,area:x})}return t}const Zr=new Map;window.__huskSaveResult=(i,t,e)=>{const n=Zr.get(i);n&&(Zr.delete(i),e?n.reject(new Error(e)):n.resolve(t))};function O0(){const i=window.HuskNative;if(i&&typeof i.saveFile=="function")return(e,n,r)=>i.saveFile(e,n,r);const t=window.webkit?.messageHandlers?.huskNative;return t&&typeof t.postMessage=="function"?(e,n,r)=>t.postMessage({id:e,name:n,base64:r}):null}function B0(i){let t="";for(let n=0;n<i.length;n+=32768)t+=String.fromCharCode(...i.subarray(n,n+32768));return btoa(t)}async function z0(i,t){const e=O0();if(!e)return null;const n=new Uint8Array(await new Blob([t]).arrayBuffer()),r=`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;return new Promise((s,o)=>{const a=window.setTimeout(()=>{Zr.delete(r),o(new Error("原生保存超时"))},3e4);Zr.set(r,{resolve:l=>{window.clearTimeout(a),s(l)},reject:l=>{window.clearTimeout(a),o(l)}});try{e(r,i,B0(n))}catch(l){window.clearTimeout(a),Zr.delete(r),o(l instanceof Error?l:new Error(String(l)))}})}const xh=()=>({origin:new R,u:new R(1,0,0),v:new R(0,0,-1),normal:new R(0,1,0),tilted:!1,label:"底面 y=0"}),Ri=5017087,Ks=16752451,fr=new Te,ua=new R(0,1,0),yh=.18,Yr=(i,t,e)=>Math.min(e,Math.max(t,i)),Ee=i=>{const t=document.getElementById(i);if(!t)throw new Error(`missing #${i}`);return t},k0=(i,t,e,n,r,s)=>{const o=r-e,a=s-n,l=o*o+a*a;if(l<1e-9)return Math.hypot(i-e,t-n);const c=Yr(((i-e)*o+(t-n)*a)/l,0,1);return Math.hypot(i-(e+o*c),t-(n+a*c))};class H0{vp;gestures;bodyMesh;edges;sketchLines;sketchPreview;snapMarker;planeFrame;hoverSet;selectSet;bodyGeo=null;tool="select";sketch=ph();sketchKind=null;lastSketchKind=null;anchor=null;cursor=null;snapInfo=null;downAt=null;numeric=null;extrudeState=null;pullState=null;hoverPick=null;selectedPick=null;drag="none";dragStartY=0;dragBaseHeight=0;pullStartY=0;hoverAt=0;plane=xh();planeBaseOrigin=new R;planeNudge=0;booleanMode="union";bodySelected=!1;lastDoubleTap=null;chamferState=null;history=[{mesh:null,ops:[]}];historyIndex=0;ops=[];regionCache=new Map;featureEdges=new Map;featureVertices=new Set;lastSTL=null;lastProject=null;hud=Ee("hud-value");hudLabel=Ee("hud-label");hudInput=Ee("hud-input");chip=Ee("chip");toastEl=Ee("toast");hudUnit=Ee("hud-unit");sketchDock=Ee("sketch-dock");hudHandlers={};hudTyped=!1;toastTimer=0;constructor(t){this.vp=new p0(t);const e=new sl({color:13094100,roughness:.42,metalness:.06,side:In,envMapIntensity:.7});this.bodyMesh=new qe(fr,e),this.bodyMesh.visible=!1,this.vp.scene.add(this.bodyMesh),this.edges=new co(fr,new fi({color:855826,transparent:!0,opacity:.55})),this.edges.visible=!1,this.vp.scene.add(this.edges),this.sketchLines=new co(fr,new fi({color:Ri,transparent:!0,opacity:.95})),this.sketchLines.visible=!1,this.vp.scene.add(this.sketchLines),this.sketchPreview=new eo(new Te,new fi({color:10338559,transparent:!0,opacity:.75})),this.sketchPreview.visible=!1,this.vp.scene.add(this.sketchPreview),this.snapMarker=new yc(new Te,new tl({color:16761963,size:8,sizeAttenuation:!1,depthTest:!1})),this.snapMarker.renderOrder=8,this.snapMarker.visible=!1,this.vp.scene.add(this.snapMarker),this.planeFrame=new eo(new Te,new fi({color:7305868,transparent:!0,opacity:.55})),this.planeFrame.visible=!1,this.vp.scene.add(this.planeFrame),this.hoverSet=this.createHighlightSet(.12,4),this.selectSet=this.createHighlightSet(.32,6),this.gestures=new D0(this.vp.renderer.domElement,this.vp,{pointerDown:n=>this.onPointerDown(n),pointerMove:n=>this.onPointerMove(n),pointerUp:n=>this.onPointerUp(n),cancelDrag:()=>this.cancelPending(),doubleTap:(n,r,s)=>this.onDoubleTap(n,r,s)}),this.bindUI(),this.refreshToolbar(),this.refreshHistory(),this.vp.setLeftDrag("rotate"),this.toast(`内核 ${ha()} · 内部单位 m / 显示 mm`,"info")}createHighlightSet(t,e){const n=new qe(fr,new oo({color:Ri,transparent:!0,opacity:t,depthWrite:!1,side:In}));n.renderOrder=4,n.visible=!1,this.vp.scene.add(n);const r=new eo(new Te,new fi({color:Ri}));r.renderOrder=6,r.visible=!1,this.vp.scene.add(r);const s=new yc(new Te,new tl({color:16777215,size:e,sizeAttenuation:!1,depthTest:!1}));return s.renderOrder=7,s.visible=!1,this.vp.scene.add(s),{face:n,edge:r,point:s}}regionGeometry(t,e){const r=this.bodyGeo.attributes.position.array,s=new Float32Array(t.triIndices.length*9);let o=0;for(const l of t.triIndices){const c=l*9;for(let h=0;h<9;h+=3)s[o]=r[c+h]+t.normal.x*e,s[o+1]=r[c+h+1]+t.normal.y*e,s[o+2]=r[c+h+2]+t.normal.z*e,o+=3}const a=new Te;return a.setAttribute("position",new on(s,3)),a}applyPickVisual(t,e,n){if(e.face.visible=!1,e.edge.visible=!1,e.point.visible=!1,!!t)if(t.kind==="face")e.face.geometry.dispose(),e.face.geometry=this.regionGeometry(t.region,n),e.face.visible=!0;else if(t.kind==="edge")e.edge.geometry.dispose(),e.edge.geometry=new Te().setFromPoints([t.a,t.b]),e.edge.visible=!0;else{const r=t.point.clone().addScaledVector(ua,2e-5);e.point.geometry.dispose(),e.point.geometry=new Te().setFromPoints([r]),e.point.visible=!0}}pickLabel(t){return t.kind==="vertex"?"顶点":t.kind==="edge"?`边 ${cn(Me(t.a.distanceTo(t.b)))}mm`:`面 ${(t.region.area*1e6).toFixed(2)}mm² · ${t.region.triIndices.length} 三角合并`}setHover(t){this.hoverPick=t,this.applyPickVisual(t,this.hoverSet,4e-5),this.updateChip()}setSelection(t){this.selectedPick=t,t&&this.clearBodySelection(),this.applyPickVisual(t,this.selectSet,6e-5),this.updateChip()}updateChip(){const t=[];if(this.hoverPick&&t.push(`悬停 ${this.pickLabel(this.hoverPick)}`),this.selectedPick&&t.push(`选中 ${this.pickLabel(this.selectedPick)}`),this.bodySelected&&t.push("选中 实体（双指双击）"),!t.length){this.chip.classList.add("hidden");return}this.chip.textContent=t.join("  ·  "),this.chip.classList.remove("hidden")}bindUI(){Ee("tool-select").addEventListener("click",()=>this.setTool("select")),Ee("tool-line").addEventListener("click",()=>this.setTool("line")),Ee("tool-rect").addEventListener("click",()=>this.setTool("rect")),Ee("tool-circle").addEventListener("click",()=>this.setTool("circle")),Ee("tool-extrude").addEventListener("click",()=>this.setTool("extrude")),Ee("tool-pushpull").addEventListener("click",()=>this.setTool("pushpull")),Ee("sketch-done").addEventListener("click",()=>this.finishSketch()),Ee("sketch-cancel").addEventListener("click",()=>this.cancelSketch()),Ee("tool-delete").addEventListener("click",()=>this.deleteBody()),Ee("tool-chamfer").addEventListener("click",()=>this.setTool("chamfer")),Ee("tool-plane").addEventListener("click",()=>this.setTool("plane")),Ee("bool-union").addEventListener("click",()=>this.setBooleanMode("union")),Ee("bool-subtract").addEventListener("click",()=>this.setBooleanMode("subtract")),Ee("tool-undo").addEventListener("click",()=>this.undo()),Ee("tool-redo").addEventListener("click",()=>this.redo()),Ee("btn-export").addEventListener("click",()=>void this.exportSTL()),Ee("btn-save").addEventListener("click",()=>void this.saveProject()),Ee("btn-open").addEventListener("click",()=>Ee("file-input").click()),Ee("file-input").addEventListener("change",t=>{const e=t.target,n=e.files?.[0];n&&this.loadProject(n),e.value=""}),Ee("btn-projection").addEventListener("click",()=>{const t=this.vp.projection==="persp"?"ortho":"persp";this.vp.setProjection(t),Ee("btn-projection").textContent=t==="persp"?"透视":"正交"}),document.querySelectorAll(".face[data-view]").forEach(t=>{t.addEventListener("click",()=>this.vp.setView(t.dataset.view))}),this.hudInput.addEventListener("input",()=>{this.hudTyped=!0,this.hudHandlers.input?.(this.hudInput.value)}),this.hudInput.addEventListener("keydown",t=>{t.stopPropagation(),t.key==="Enter"?(t.preventDefault(),this.hudHandlers.commit?.()):t.key==="Escape"&&(t.preventDefault(),this.hudHandlers.cancel?.())}),window.addEventListener("keydown",t=>{const e=t.target?.tagName;if(e==="INPUT"||e==="TEXTAREA")return;if((t.metaKey||t.ctrlKey)&&t.key.toLowerCase()==="z"){t.preventDefault(),t.shiftKey?this.redo():this.undo();return}switch(t.key.toLowerCase()){case"v":this.setTool("select");break;case"l":this.setTool("line");break;case"r":this.setTool("rect");break;case"c":this.setTool("circle");break;case"e":this.setTool("extrude");break;case"p":this.setTool("pushpull");break;case"k":this.setTool("chamfer");break;case"b":this.setTool("plane");break;case"enter":this.isSketchTool()&&(t.preventDefault(),this.finishSketch());break;case"delete":case"backspace":t.preventDefault(),this.deleteBody();break;case"escape":t.preventDefault(),this.cancelPending(),this.cancelSketch(),this.setSelection(null);break}})}refreshToolbar(){document.querySelectorAll(".tool[data-tool]").forEach(t=>{t.classList.toggle("active",t.dataset.tool===this.tool)})}setTool(t){if(t===this.tool){this.isSketchTool()&&(this.anchor=null,this.cursor=null,this.numeric=null,this.hideHud(),this.redrawSketch());return}this.abortPending(),this.setSelection(null),this.setHover(null),this.tool=t,this.sketchKind=this.isSketchTool()?t:null,this.anchor=null,this.cursor=null,this.snapInfo=null,this.numeric=null,this.hideHud(),this.refreshToolbar(),this.vp.setLeftDrag(t==="select"?"rotate":"none"),this.vp.renderer.domElement.style.cursor=t==="select"?"default":"crosshair",this.redrawSketch(),this.refreshPlaneFrame(),this.refreshSketchDock(),t==="extrude"&&this.finishSketch(),t==="plane"&&this.toast("点一个实体面作为草图基准面（点空白回到 y=0）","info"),t==="chamfer"&&this.toast("点一条特征边，再输倒角距离","info")}isSketchTool(){return this.tool==="line"||this.tool==="rect"||this.tool==="circle"}loops(){return F0(this.sketch)}refreshSketchDock(){const t=this.isSketchTool()||this.sketch.segments.length>0||this.sketch.circles.length>0;this.sketchDock.classList.toggle("hidden",!t)}makeProjector(){const t=this.vp.camera;t.updateMatrixWorld();const e=this.vp.renderer.domElement.getBoundingClientRect(),n=new Ae().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),r=new R;return(s,o,a)=>(r.set(s,o,a).applyMatrix4(n),{x:e.left+(r.x+1)/2*e.width,y:e.top+(1-r.y)/2*e.height})}nearestVertexInRegion(t,e,n){const r=this.bodyGeo?.attributes.position.array;if(!r)return null;const s=this.makeProjector(),o=new Set;let a=null,l=Le.pickRadiusPx;for(const c of n.triIndices)for(let h=0;h<3;h+=1){const u=c*9+h*3,f=An(r[u],r[u+1],r[u+2]);if(o.has(f)||!this.featureVertices.has(f))continue;o.add(f);const d=s(r[u],r[u+1],r[u+2]),v=Math.hypot(d.x-t,d.y-e);v<l&&(l=v,a=new R(r[u],r[u+1],r[u+2]))}return a}nearestFeatureEdge(t,e,n){const r=this.bodyGeo?.attributes.position.array;if(!r)return null;const s=this.makeProjector(),o=new Set;let a=null,l=Le.pickRadiusPx;for(const c of n.triIndices)for(let h=0;h<3;h+=1){const u=c*9+h*3,f=c*9+(h+1)%3*3,d=An(r[u],r[u+1],r[u+2]),v=An(r[f],r[f+1],r[f+2]),x=d<v?`${d}~${v}`:`${v}~${d}`;if(o.has(x))continue;o.add(x);const _=this.featureEdges.get(x);if(!_)continue;const g=s(_.a.x,_.a.y,_.a.z),D=s(_.b.x,_.b.y,_.b.z),C=k0(t,e,g.x,g.y,D.x,D.y);C<l&&(l=C,a=_)}return a}pickEntity(t,e){const n=this.pickFace(t,e);if(!n)return null;const r=this.nearestVertexInRegion(t,e,n);if(r)return{kind:"vertex",point:r};const s=this.nearestFeatureEdge(t,e,n);return s?{kind:"edge",a:s.a,b:s.b}:{kind:"face",region:n}}pickFace(t,e){if(!this.bodyGeo)return null;const n=this.vp.pick(this.bodyMesh,t,e);if(!n.length)return null;const r=n[0].faceIndex??-1;if(r<0)return null;let s=this.regionCache.get(r);return s===void 0&&(s=Wr(this.bodyGeo,r),this.regionCache.set(r,s)),s}onPointerDown(t){if(t.button!==0)return;const e=this.vp.renderer.domElement;if(this.isSketchTool()){const n=this.rayToPlane(t.clientX,t.clientY);if(!n)return;const r=this.snapSketch(n);if(this.cursor=r.p,this.snapInfo=r,this.anchor){this.commitSketchEntity();return}this.downAt={x:t.clientX,y:t.clientY},this.drag="sketch",this.vp.controls.enabled=!1,e.setPointerCapture(t.pointerId),this.anchor={...r.p},this.numeric=null,this.redrawSketch(),this.showSketchHud();return}if(this.tool==="plane"){const n=this.pickFace(t.clientX,t.clientY);if(!n){this.plane=xh(),this.clearSketch(),this.refreshPlaneFrame(),this.hideHud(),this.toast("基准面：默认底面 y=0","info");return}this.setPlaneFromRegion(n);return}if(this.tool==="chamfer"){const n=this.selectedPick?.kind==="edge"?this.selectedPick:this.pickEntity(t.clientX,t.clientY);if(!n||n.kind!=="edge"){this.toast("倒角需要一条特征边：先点边（顶点 > 边 > 面 优先级）","warn");return}this.setSelection(n),this.beginChamfer(n.a,n.b);return}if(this.tool==="extrude"){if(!this.extrudeState)return;this.drag="height",this.dragStartY=t.clientY,this.dragBaseHeight=this.extrudeState.height,e.setPointerCapture(t.pointerId);return}if(this.tool==="pushpull"){const n=this.pickEntity(t.clientX,t.clientY);if(!n){this.setSelection(null);return}if(n.kind!=="face"){this.setSelection(n),this.toast("顶点 / 边暂不支持推拉（首版仅面，见 README）","warn");return}this.beginPull(n.region),this.drag="pull",this.pullStartY=t.clientY,e.setPointerCapture(t.pointerId);return}this.setSelection(this.pickEntity(t.clientX,t.clientY))}onPointerMove(t){if(this.drag==="sketch"&&this.anchor){const n=this.rayToPlane(t.clientX,t.clientY);if(!n)return;const r=this.snapSketch(n);this.cursor=r.p,this.snapInfo=r,this.redrawSketch(),this.syncSketchHud();return}if(this.drag==="height"&&this.extrudeState){this.setExtrudeHeight(this.dragBaseHeight+Bt((this.dragStartY-t.clientY)*yh),!0);return}if(this.drag==="pull"&&this.pullState){this.setPullDistance(Bt((this.pullStartY-t.clientY)*yh),!0);return}if(this.isSketchTool()&&this.anchor&&this.drag==="none"){const n=performance.now();if(n-this.hoverAt<16)return;this.hoverAt=n;const r=this.rayToPlane(t.clientX,t.clientY);if(!r)return;const s=this.snapSketch(r);this.cursor=s.p,this.snapInfo=s,this.redrawSketch(),this.syncSketchHud();return}if(this.tool==="extrude")return;const e=performance.now();e-this.hoverAt<45||(this.hoverAt=e,this.setHover(this.pickEntity(t.clientX,t.clientY)))}onPointerUp(t){if(this.drag==="sketch"){this.vp.controls.enabled=!0,this.drag="none";const e=this.downAt;this.downAt=null,(e?Math.abs(t.clientX-e.x)+Math.abs(t.clientY-e.y)>4:!1)&&this.commitSketchEntity();return}if(this.drag==="height"){this.drag="none",this.commitExtrude();return}this.drag==="pull"&&(this.drag="none",this.commitPull())}onDoubleTap(t,e,n){if(this.lastDoubleTap={x:t,y:e,fingers:n},n>=2){this.selectBody();return}this.clearBodySelection();const r=this.pickEntity(t,e);this.setSelection(r),this.toast(r?`已选中 ${this.pickLabel(r)}`:"这里没有可选对象",r?"info":"warn")}worldPerPx(){const t=this.vp.renderer.domElement.clientHeight||window.innerHeight||1;if(this.vp.projection==="ortho"){const n=this.vp.camera;return(n.top-n.bottom)/n.zoom/t}return 2*this.vp.camera.position.distanceTo(this.vp.controls.target)*Math.tan(this.vp.perspCamera.fov*Math.PI/360)/t}snapSketch(t){const e=this.sketchKind;return _h(this.sketch,t,{anchor:this.anchor,worldPerPx:this.worldPerPx(),directional:e==="line",endpointPx:12,axisPx:7,angleStepDeg:15,angleTolDeg:3})}planePoint(t,e=2e-5){return this.plane.origin.clone().addScaledVector(this.plane.u,t.x).addScaledVector(this.plane.v,t.z).addScaledVector(this.plane.normal,e)}planeLocal(t){const e=t.clone().sub(this.plane.origin);return{x:e.dot(this.plane.u),z:e.dot(this.plane.v)}}rayToPlane(t,e){const n=this.vp.pointOnPlane(t,e,this.plane.origin,this.plane.normal);return n?this.planeLocal(n):null}planeMatrix(){const t=new Ae().makeBasis(this.plane.u,this.plane.normal,this.plane.v.clone().negate());return t.setPosition(this.plane.origin),t}prismOnPlane(t,e,n){const r=t.kind==="rect"?{kind:"rect",x0:t.x0,x1:t.x1,z0:-t.z1,z1:-t.z0}:t.kind==="circle"?{kind:"circle",cx:t.cx,cz:-t.cz,r:t.r}:{kind:"polygon",pts:t.pts.map(o=>({x:o.x,z:-o.z}))},s=oh(r,e);return n<0&&s.translate(0,-Math.abs(e),0),s.applyMatrix4(this.planeMatrix()),s}effectivePoint(){const t=this.anchor,e=this.cursor;if(!t)return null;const n=this.numeric;if(!n)return e??{...t};if(this.sketchKind==="line"){const r=e?{x:e.x-t.x,z:e.z-t.z}:{x:1,z:0},s=Math.hypot(r.x,r.z)||1,o=n.len??s;return{x:t.x+r.x/s*o,z:t.z+r.z/s*o}}if(this.sketchKind==="rect"){const r=e&&e.x<t.x?-1:1,s=e&&e.z<t.z?-1:1,o=n.w??(e?Math.abs(e.x-t.x):0),a=n.h??(e?Math.abs(e.z-t.z):o);return{x:t.x+r*o,z:t.z+s*a}}if(this.sketchKind==="circle"){const r=n.d??(e?Bn(e,t):0);return{x:t.x+r,z:t.z}}return e}redrawSketch(){const t=[];for(const s of this.sketch.segments)t.push(this.planePoint(s.a),this.planePoint(s.b));for(const s of this.sketch.circles){const o=gh(s.c,s.r,96);for(let a=0;a<o.length;a+=1){const l=o[a],c=o[(a+1)%o.length];t.push(this.planePoint({x:l.x,z:l.z}),this.planePoint({x:c.x,z:c.z}))}}this.sketchLines.geometry.dispose(),this.sketchLines.geometry=new Te().setFromPoints(t),this.sketchLines.visible=t.length>0;const e=[],n=this.anchor,r=this.effectivePoint();if(n&&r&&this.sketchKind){const s=this.sketchKind==="line"?[n,r]:this.sketchKind==="rect"?[{x:n.x,z:n.z},{x:r.x,z:n.z},{x:r.x,z:r.z},{x:n.x,z:r.z},{x:n.x,z:n.z}]:[...gh(n,Math.max(Bn(n,r),Le.weld),96).map(o=>({x:o.x,z:o.z})),{x:n.x+Math.max(Bn(n,r),Le.weld),z:n.z}];for(const o of s)e.push(this.planePoint(o))}this.sketchPreview.geometry.dispose(),this.sketchPreview.geometry=new Te().setFromPoints(e),this.sketchPreview.visible=e.length>1,this.snapInfo&&this.snapInfo.kind!=="free"&&this.cursor?(this.snapMarker.geometry.dispose(),this.snapMarker.geometry=new Te().setFromPoints([this.planePoint(this.snapInfo.p,3e-5)]),this.snapMarker.visible=!0):this.snapMarker.visible=!1}showSketchHud(){const t=this.sketchKind,e=this.effectivePoint(),n=this.anchor;if(!(!t||!n||!e)){if(t==="line"){const r=Bn(n,e);this.showHud({label:"长度",value:cn(Me(r)),unit:"mm",onInput:s=>this.setNumericLength(s),onCommit:()=>this.commitSketchEntity(),onCancel:()=>this.dropAnchor()})}else if(t==="rect"){const r=Math.abs(e.x-n.x),s=Math.abs(e.z-n.z);this.showHud({label:"宽 × 高",value:`${cn(Me(r))}×${cn(Me(s))}`,unit:"mm",numeric:!1,onInput:o=>this.setNumericRect(o),onCommit:()=>this.commitSketchEntity(),onCancel:()=>this.dropAnchor()})}else{const r=Bn(n,e)*2;this.showHud({label:"直径",value:cn(Me(r)),unit:"mm",onInput:s=>this.setNumericCircle(s),onCommit:()=>this.commitSketchEntity(),onCancel:()=>this.dropAnchor()})}this.focusHud()}}syncSketchHud(){if(this.hud.classList.contains("hidden")||this.hudTyped)return;const t=this.anchor,e=this.effectivePoint();!t||!e||(this.sketchKind==="line"?this.hudInput.value=cn(Me(Bn(t,e))):this.sketchKind==="rect"?this.hudInput.value=`${cn(Me(Math.abs(e.x-t.x)))}×${cn(Me(Math.abs(e.z-t.z)))}`:this.hudInput.value=cn(Me(Bn(t,e)*2)))}setNumericLength(t){const e=Number.parseFloat(t);!Number.isFinite(e)||e<=0||(this.numeric={len:Bt(e)},this.redrawSketch())}setNumericRect(t){const e=t.trim().match(/^(\d+(?:\.\d+)?)\s*(?:[x×*,]\s*(\d+(?:\.\d+)?))?$/i);if(!e)return;const n=Bt(Number.parseFloat(e[1])),r=e[2]?Bt(Number.parseFloat(e[2])):n;!(n>0)||!(r>0)||(this.numeric={w:n,h:r},this.redrawSketch())}setNumericCircle(t){const e=t.trim(),n=e.match(/^[rR]\s*(\d+(?:\.\d+)?)$/),r=e.match(/^[ØødD]?\s*(\d+(?:\.\d+)?)$/);let s=null;n?s=Bt(Number.parseFloat(n[1])):r&&(s=Bt(Number.parseFloat(r[1]))/2),!(s===null||!(s>0))&&(this.numeric={d:s},this.redrawSketch())}dropAnchor(){this.anchor=null,this.cursor=null,this.numeric=null,this.snapInfo=null,this.hideHud(),this.redrawSketch()}commitSketchEntity(){const t=this.sketchKind,e=this.anchor,n=this.effectivePoint();if(this.numeric=null,!t||!e||!n)return;let r=0;if(t==="line"?(r=ul(this.sketch,e,n)?1:0,r&&(this.lastSketchKind="line",this.anchor={...n},this.cursor={...n})):t==="rect"?(r=L0(this.sketch,e,n),r&&(this.lastSketchKind="rect",this.anchor=null,this.cursor=null)):I0(this.sketch,e,Bn(e,n))&&(r=1,this.lastSketchKind="circle",this.anchor=null,this.cursor=null),!r){this.toast("图元太小或重复","warn"),this.dropAnchor();return}this.snapInfo=null,this.redrawSketch(),this.refreshSketchDock();const s=this.loops();if(s.length===1){this.finishSketch();return}this.anchor?this.showSketchHud():(this.hideHud(),s.length>1&&this.toast(`已有 ${s.length} 个闭合轮廓 · Enter 或「完成」拉伸`,"info"))}finishSketch(){const t=this.loops();if(!t.length){this.toast("需要闭合轮廓才能拉伸（直线要首尾相接）","warn");return}this.beginExtrude(t.map(e=>this.loopProfile(e)))}loopProfile(t){return t.kind==="circle"?{kind:"circle",cx:t.c.x,cz:t.c.z,r:t.r}:{kind:"polygon",pts:t.pts.map(e=>({x:e.x,z:e.z}))}}cancelSketch(){this.abortPending(),this.clearSketch()}beginExtrude(t){if(!t.length)return;const e=t.map(r=>uo(r)).filter(r=>g0(r));if(e.length===0){this.toast("轮廓太小","warn");return}this.extrudeState&&this.disposeGhost(this.extrudeState.ghost),this.pullState&&(this.disposeGhost(this.pullState.ghost),this.pullState=null),this.drag="none",this.anchor=null,this.cursor=null,this.numeric=null,this.snapInfo=null;const n=this.makeGhost(Ri);this.extrudeState={profiles:e,height:Bt(20),ghost:n},this.tool="extrude",this.sketchKind=null,this.refreshToolbar(),this.refreshSketchDock(),this.vp.setLeftDrag("none"),this.redrawSketch(),this.updateExtrudeGhost(),this.showHud({label:"偏移",value:cn(Me(Bt(20))),unit:"mm",onInput:r=>{const s=Number.parseFloat(r);Number.isFinite(s)&&this.setExtrudeHeight(Bt(s),!1)},onCommit:()=>this.commitExtrude(),onCancel:()=>this.cancelPending()}),this.focusHud()}snapExtrude(t){const e=this.bodyGeo;if(!e||t<=0)return t;const n=this.plane.normal.dot(this.plane.origin);let r=t,s=Le.snap;for(const o of lh(e,this.plane.normal)){const a=o-n;if(a<=Le.planeOffset)continue;const l=Math.abs(a-t);l<s&&(s=l,r=a)}return r}setExtrudeHeight(t,e){const n=this.extrudeState;if(!n)return;const r=e?this.snapExtrude(t):t;n.height=Yr(r,Bt(.5),Bt(200)),this.hudInput.value=cn(Me(n.height)),this.updateExtrudeGhost()}updateExtrudeGhost(){const t=this.extrudeState;if(!t)return;t.ghost.geometry.dispose();const e=this.booleanMode==="subtract"?-1:1,n=t.profiles.map(r=>this.prismOnPlane(r,t.height,e));if(n.length===1)t.ghost.geometry=n[0];else{const r=Zv(n);for(const s of n)s.dispose();t.ghost.geometry=r??this.prismOnPlane(t.profiles[0],t.height,e)}t.ghost.material.color.setHex(this.booleanMode==="subtract"?Ks:Ri),t.ghost.visible=!0,this.redrawSketch()}commitExtrude(){const t=this.extrudeState;if(!t)return;const e=t.height,n=this.booleanMode==="subtract",r=n?-1:1,s=!!this.bodyGeo;if(n&&!s){this.toast("减少模式需要已有实体：先建一个体再挖","warn");return}const o=t.profiles.map(h=>$s(this.prismOnPlane(h,e,r)));this.finishPending();let a=null,l="none";if(o.length===1)a=o[0];else for(const h of o){if(!a){a=h;continue}const u=ur(a,h,"union");if(a.dispose(),h.dispose(),u&&u.triangles>=4)a=u.geometry,l="union";else{a=null;break}}if(!a){this.toast("拉伸失败：轮廓无法闭合成体","error");return}let c=a;if(s&&this.bodyGeo){const h=ur(this.bodyGeo,a,n?"subtract":"union");if(a.dispose(),h){const u=Ci(h.geometry);if(h.volume<Le.minVolume||h.triangles<4){h.geometry.dispose(),this.recordOp("extrude",null,null,e,"subtract",null),this.setBody(null,!0),this.toast("减少后实体消失（退化保护），已删除，可撤销","warn");return}u.boundaryEdges===0&&u.nonManifoldEdges===0?(c=h.geometry,l=n?"subtract":"union"):h.geometry.dispose()}if(c===a){if(n){a.dispose(),this.toast("减少失败：该轮廓与实体无有效相交","error");return}c=$s(this.prismOnPlane(t.profiles[0],e,1))}}this.recordOp("extrude",null,null,e,l,c),this.setBody(c,!0),this.setTool("select"),this.toast(`${n?"减少":"拉伸"} ${cn(Me(e))} mm · ${Math.floor(c.attributes.position.count/3)} 面`,"info")}setPlaneFromRegion(t){this.plane={origin:t.origin.clone(),u:t.u.clone(),v:t.v.clone(),normal:t.normal.clone(),tilted:t.normal.dot(ua)<.999,label:`所选面（法线 ${t.normal.toArray().map(e=>e.toFixed(2)).join(",")}）`},this.clearSketch(),this.planeBaseOrigin.copy(this.plane.origin),this.refreshPlaneFrame(),this.planeNudge=0,this.showHud({label:"基准面偏移",value:"0",unit:"mm",onInput:e=>{const n=Number.parseFloat(e);Number.isFinite(n)&&this.offsetPlane(Bt(n))},onCommit:()=>{this.hideHud(),this.setTool("rect")},onCancel:()=>this.hideHud()}),this.focusHud(),this.toast(`基准面：${this.plane.label} · 可输入偏移(mm)，回车后开始画`,"info")}offsetPlane(t){this.planeNudge=Yr(t,Bt(-50),Bt(50)),this.plane.origin.copy(this.planeBaseOrigin).addScaledVector(this.plane.normal,this.planeNudge),this.refreshPlaneFrame(),this.redrawSketch()}refreshPlaneFrame(){const t=this.plane.tilted||this.tool==="plane";if(this.planeFrame.visible=t,!t)return;const e=Bt(60),n=[{x:-e/2,z:-e/2},{x:e/2,z:-e/2},{x:e/2,z:e/2},{x:-e/2,z:e/2},{x:-e/2,z:-e/2}].map(r=>this.planePoint(r,1e-5));this.planeFrame.geometry.dispose(),this.planeFrame.geometry=new Te().setFromPoints(n)}setBooleanMode(t){this.booleanMode=t,Ee("bool-union").classList.toggle("active",t==="union"),Ee("bool-subtract").classList.toggle("active",t==="subtract"),this.toast(t==="union"?"拉伸布尔：相加（并）":"拉伸布尔：减少（差 / 挖料）","info")}selectBody(){if(!this.bodyGeo){this.toast("当前没有实体","warn");return}this.bodySelected=!0,this.setSelection(null),this.applyBodySelectionVisual(),this.updateChip()}clearBodySelection(){this.bodySelected&&(this.bodySelected=!1,this.applyBodySelectionVisual())}applyBodySelectionVisual(){const t=this.bodyMesh.material;t.color.setHex(this.bodySelected?9418495:13094100),t.emissive.setHex(this.bodySelected?1784427:0),t.emissiveIntensity=this.bodySelected?.8:0}beginChamfer(t,e){this.abortPending(),this.chamferState={a:t.clone(),b:e.clone(),distance:Bt(1),ghost:this.makeGhost(Ks)},this.setChamferDistance(Bt(1)),this.showHud({label:"倒角距离",value:cn(1),unit:"mm",onInput:n=>{const r=Number.parseFloat(n);Number.isFinite(r)&&this.setChamferDistance(Bt(r))},onCommit:()=>this.commitChamfer(),onCancel:()=>this.cancelPending()}),this.focusHud()}setChamferDistance(t){const e=this.chamferState;if(!e)return;e.distance=Yr(t,Bt(.05),Bt(20)),this.hudInput.value=cn(Me(e.distance));const n=this.chamferWedge(e.a,e.b,e.distance);if(e.ghost.geometry.dispose(),!n){e.ghost.visible=!1;return}e.ghost.geometry=n,e.ghost.visible=!0}adjacentRegions(t,e){const n=this.bodyGeo;if(!n)return[];const r=n.attributes.position.array,s=An(t.x,t.y,t.z),o=An(e.x,e.y,e.z),a=[],l=Math.floor(r.length/9);for(let c=0;c<l;c+=1){const h=c*9;let u=!1,f=!1;for(let v=0;v<3;v+=1){const x=An(r[h+v*3],r[h+v*3+1],r[h+v*3+2]);x===s?u=!0:x===o&&(f=!0)}if(!u||!f)continue;const d=this.regionCache.get(c)??Wr(n,c)??void 0;if(d&&this.regionCache.set(c,d),!!d&&!a.some(v=>v.normal.dot(d.normal)>Le.coplanarDot)&&(a.push(d),a.length===2))break}return a}inFaceDirection(t,e,n){const r=n.clone().sub(e).normalize(),s=new R().crossVectors(t.normal,r);if(s.lengthSq()<1e-18)return null;s.normalize();const o=new R;for(const l of t.loop)o.add(l);o.divideScalar(Math.max(t.loop.length,1));const a=o.clone().sub(e);return a.addScaledVector(r,-a.dot(r)),a.lengthSq()<1e-18?null:(s.dot(a)<0&&s.negate(),s)}chamferWedge(t,e,n){const r=this.adjacentRegions(t,e);if(r.length<2)return null;const s=e.clone().sub(t);if(s.lengthSq()<1e-16)return null;s.normalize();const o=this.inFaceDirection(r[0],t,e),a=this.inFaceDirection(r[1],t,e);if(!o||!a)return null;const l=n+Le.booleanOverlap*10,c=t.clone().addScaledVector(s,-l),h=e.clone().addScaledVector(s,l),u=c.clone().addScaledVector(o,n),f=c.clone().addScaledVector(a,n),d=h.clone().addScaledVector(o,n),v=h.clone().addScaledVector(a,n),x=[[c,u,f],[h,v,d],[c,h,d],[c,d,u],[c,f,v],[c,v,h],[u,d,v],[u,v,f]];let _=0;for(const M of x)_+=M[0].dot(new R().crossVectors(M[1],M[2]))/6;if(_<0)for(const M of x)M.reverse();const g=new Float32Array(x.length*9);let D=0;for(const M of x)for(const N of M)g[D]=N.x,g[D+1]=N.y,g[D+2]=N.z,D+=3;const C=new Te;return C.setAttribute("position",new on(g,3)),C.computeVertexNormals(),C}commitChamfer(){const t=this.chamferState;if(!t||!this.bodyGeo){this.cancelPending();return}const e=this.chamferWedge(t.a,t.b,t.distance);if(!e){this.toast("该边不支持倒角（找不到两个相邻面）","error");return}const n=ur(this.bodyGeo,e,"subtract");if(e.dispose(),!n){this.toast("该边不支持倒角（布尔失败）","error");return}const r=Ci(n.geometry);if(n.volume<Le.minVolume||n.triangles<4||r.boundaryEdges>0||r.nonManifoldEdges>0){n.geometry.dispose(),this.toast("该边不支持倒角（结果会破面，已放弃）","error");return}const s=`${An(t.a.x,t.a.y,t.a.z)}~${An(t.b.x,t.b.y,t.b.z)}`;this.finishPending(),this.recordOp("chamfer",s,null,t.distance,"subtract",n.geometry),this.setBody(n.geometry,!0),this.toast(`倒角 ${cn(Me(t.distance))} mm · ${n.triangles} 面`,"info"),this.setTool("select")}beginPull(t){this.cancelPending(),this.pullState={region:t,distance:0,ghost:this.makeGhost(Ri)},this.showHud({label:"偏移",value:"0",unit:"mm",onInput:e=>{const n=Number.parseFloat(e);Number.isFinite(n)&&this.setPullDistance(Bt(n),!1)},onCommit:()=>this.commitPull(),onCancel:()=>this.cancelPending()}),this.focusHud()}snapPull(t,e){const n=this.bodyGeo;if(!n)return e;const r=t.normal.dot(t.origin);let s=e,o=Le.snap;for(const a of lh(n,t.normal)){const l=a-r;if(Math.abs(l)<=Le.planeOffset)continue;const c=Math.abs(l-e);c<o&&(o=c,s=l)}return s}setPullDistance(t,e){const n=this.pullState;if(!n)return;const r=e?this.snapPull(n.region,t):t;n.distance=Yr(r,-Bt(80),Bt(80)),this.hudInput.value=cn(Me(n.distance)),n.ghost.material.color.setHex(n.distance<0?Ks:Ri),n.ghost.geometry.dispose(),n.ghost.geometry=ah(n.region,n.distance===0?Bt(.02):n.distance),n.ghost.visible=Math.abs(n.distance)>Bt(.02)}commitPull(){const t=this.pullState;if(!t||!this.bodyGeo){this.cancelPending();return}const e=t.distance;if(Math.abs(e)<Le.weld){this.cancelPending();return}this.applyPushPull(t.region,e)}applyPushPull(t,e){const n=this.bodyGeo;if(!n)return!1;const r=fh(t.normal,t.normal.dot(t.origin)),s=t.area,o=e>0?"union":"subtract",a=ah(t,e),l=ur(n,a,o);return a.dispose(),l?(this.finishPending(),l.volume<Le.minVolume||l.triangles<4?(this.recordOp("pushpull",r,s,e,o,null),this.setBody(null,!0),this.toast("推拉后实体消失（退化保护），已删除，可撤销","warn"),!0):(this.recordOp("pushpull",r,s,e,o,l.geometry),this.setBody(l.geometry,!0),this.toast(`${e>0?"加料":"挖料"} ${cn(Me(Math.abs(e)))} mm · ${l.triangles} 面`,"info"),!0)):(this.cancelPending(),this.toast("布尔运算失败","error"),!1)}setBody(t,e){const n=this.bodyGeo;if(this.bodyGeo=t,this.bodyMesh.geometry=t??fr,this.bodyMesh.visible=!!t,this.edges.visible=!!t,t){this.edges.geometry.dispose();const r=new Ed(t,24);this.edges.geometry=r,this.rebuildFeatureIndex(r)}else this.featureEdges.clear(),this.featureVertices.clear();this.regionCache.clear(),this.setHover(null),this.setSelection(null),n?.dispose(),e&&this.pushHistory()}rebuildFeatureIndex(t){this.featureEdges.clear(),this.featureVertices.clear();const e=t.attributes.position.array;for(let n=0;n+5<e.length;n+=6){const r=new R(e[n],e[n+1],e[n+2]),s=new R(e[n+3],e[n+4],e[n+5]),o=An(r.x,r.y,r.z),a=An(s.x,s.y,s.z),l=o<a?`${o}~${a}`:`${a}~${o}`;this.featureEdges.set(l,{a:r,b:s}),this.featureVertices.add(o),this.featureVertices.add(a)}}recordOp(t,e,n,r,s,o){this.ops.push({index:this.ops.length+1,at:Date.now(),tool:t,faceId:e,faceArea:n,offset:r,boolean:s,resultTriangles:o?Math.floor(o.attributes.position.count/3):0,meshHash:uh(o)})}pushHistory(){const t=this.bodyGeo?{pos:Float32Array.from(this.bodyGeo.attributes.position.array),nrm:Float32Array.from(this.bodyGeo.attributes.normal.array)}:null;this.history.splice(this.historyIndex+1),this.history.push({mesh:t,ops:this.ops.slice()}),this.history.length>40&&this.history.shift(),this.historyIndex=this.history.length-1,this.refreshHistory()}restore(t){this.finishPending();let e=null;t.mesh&&(e=new Te,e.setAttribute("position",new on(t.mesh.pos.slice(),3)),e.setAttribute("normal",new on(t.mesh.nrm.slice(),3))),this.ops=t.ops.slice(),this.setBody(e,!1)}undo(){this.historyIndex<=0||(this.historyIndex-=1,this.restore(this.history[this.historyIndex]),this.refreshHistory())}redo(){this.historyIndex>=this.history.length-1||(this.historyIndex+=1,this.restore(this.history[this.historyIndex]),this.refreshHistory())}refreshHistory(){Ee("tool-undo").disabled=this.historyIndex<=0,Ee("tool-redo").disabled=this.historyIndex>=this.history.length-1}deleteBody(){this.cancelPending(),this.bodyGeo&&(this.recordOp("delete",null,null,0,"none",null),this.setBody(null,!0),this.toast("已删除实体","info"))}async download(t,e,n){const r=await z0(e,new Blob([t],{type:n}));if(r)return r;const s=URL.createObjectURL(new Blob([t],{type:n})),o=document.createElement("a");return o.href=s,o.download=e,o.click(),window.setTimeout(()=>URL.revokeObjectURL(s),1500),null}async exportSTL(){const t=this.bodyGeo;if(!t){this.toast("没有实体可导出","warn");return}const e=Ci(t);if(!e.printable){this.toast(`不适合打印：${e.reasons.join("、")}`,"error");return}const{buffer:n,triangles:r}=v0(t,1e3),s=new Uint8Array(n);let o="";const a=32768;for(let l=0;l<s.length;l+=a)o+=String.fromCharCode(...s.subarray(l,l+a));this.lastSTL={base64:btoa(o),triangles:r,health:e};try{const l=await this.download(n,"shapr-clone.stl","model/stl");this.toast(l?`已导出 STL · ${r} 三角面 → ${l}`:`已导出 STL · ${r} 三角面 · 水密 · mm`,"info")}catch(l){this.toast(`STL 保存失败：${l instanceof Error?l.message:String(l)}`,"error")}}async saveProject(){const t=this.bodyGeo;if(!t){this.toast("没有实体可保存","warn");return}const e=R0(t,this.ops,Ci(t),ha()),n=JSON.stringify(e,null,2);this.lastProject=n;try{const r=await this.download(n,"shapr-clone.shapr.json","application/json");this.toast(r?`已保存工程 · ${this.ops.length} 条操作 → ${r}`:`已保存工程 · ${this.ops.length} 条操作`,"info")}catch(r){this.toast(`工程保存失败：${r instanceof Error?r.message:String(r)}`,"error")}}async loadProject(t){try{const e=JSON.parse(await t.text());if(e.format!=="shapr-clone-project")throw new Error("格式不匹配");const n=e.scene?.objects?.[0];if(n){const r=new Te;r.setAttribute("position",new on(C0(n.mesh.position),3)),r.computeVertexNormals(),this.ops=e.operations??[],this.setBody(r,!0)}else this.ops=[],this.setBody(null,!0);this.setTool("select"),this.toast(`已载入工程 · ${this.ops.length} 条操作`,"info")}catch(e){console.error(e),this.toast("工程文件解析失败","error")}}makeGhost(t){const e=new qe(fr,new oo({color:t,transparent:!0,opacity:.24,depthWrite:!1,side:In}));return e.renderOrder=5,e.visible=!1,this.vp.scene.add(e),e}disposeGhost(t){t.geometry.dispose(),t.material.dispose(),this.vp.scene.remove(t)}abortPending(){this.extrudeState&&this.disposeGhost(this.extrudeState.ghost),this.pullState&&this.disposeGhost(this.pullState.ghost),this.chamferState&&this.disposeGhost(this.chamferState.ghost),this.extrudeState=null,this.pullState=null,this.chamferState=null,this.drag="none",this.vp.controls.enabled=!0,this.setHover(null),this.hideHud()}clearSketch(){this.sketch=ph(),this.lastSketchKind=null,this.anchor=null,this.cursor=null,this.snapInfo=null,this.numeric=null,this.drag="none",this.redrawSketch(),this.refreshSketchDock()}finishPending(){this.abortPending(),this.clearSketch()}cancelPending(){this.drag="none",this.vp.controls.enabled=!0,this.finishPending()}showHud(t){this.hudLabel.textContent=t.label,this.hudUnit.textContent=t.unit??"mm",this.hudInput.inputMode=t.numeric===!1?"text":"decimal",this.hudInput.value!==t.value&&(this.hudInput.value=t.value),this.hudTyped=!1,this.hudHandlers={input:t.onInput,commit:t.onCommit,cancel:t.onCancel},this.hud.classList.remove("hidden")}hideHud(){this.hud.classList.add("hidden"),this.hudHandlers={}}focusHud(){window.setTimeout(()=>{this.hud.classList.contains("hidden")||(this.hudInput.focus({preventScroll:!0}),this.hudInput.select())},0)}toast(t,e){this.toastEl.textContent=t,this.toastEl.style.background=e==="info"?"rgba(30,34,41,0.94)":"rgba(90,46,32,0.94)",this.toastEl.style.borderColor=e==="info"?"rgba(255,255,255,0.12)":"rgba(255,159,67,0.4)",this.toastEl.style.color=e==="info"?"#d4d8de":"#ffd9bd",this.toastEl.classList.remove("hidden"),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.add("hidden"),e==="info"?2400:3600)}testBox(t,e,n){const r={kind:"rect",x0:-Bt(t)/2,x1:Bt(t)/2,z0:-Bt(e)/2,z1:Bt(e)/2},s=$s(oh(r,Bt(n)));this.finishPending(),this.recordOp("extrude",null,null,Bt(n),"none",s),this.setBody(s,!0),this.setTool("select")}testPushFace(t,e){const n=this.bodyGeo;if(!n)return!1;const r=new R(t[0],t[1],t[2]).normalize(),s=n.attributes.position.array,o=Math.floor(s.length/9);for(let a=0;a<o;a+=1){const l=a*9,c=new R(s[l],s[l+1],s[l+2]),h=new R(s[l+3],s[l+4],s[l+5]),u=new R(s[l+6],s[l+7],s[l+8]),f=new R().crossVectors(h.clone().sub(c),u.clone().sub(c));if(f.lengthSq()<1e-20||(f.normalize(),f.dot(r)<Le.coplanarDot))continue;const d=Wr(n,a);if(d)return this.applyPushPull(d,Bt(e))}return!1}testCutHole(t,e){const n=this.bodyGeo;if(!n)return!1;n.computeBoundingBox();const r=n.boundingBox,s=r.getCenter(new R),o=Bt(e),a=new Tl(Bt(t),Bt(t),o+Le.booleanOverlap,48,1,!1);a.translate(s.x,r.max.y-o/2+Le.booleanOverlap/2,s.z);const l=ur(n,$s(a),"subtract");return a.dispose(),l?(this.recordOp("pushpull",fh(ua,r.max.y),Math.PI*Bt(t)**2,-o,"subtract",l.geometry),this.setBody(l.geometry,!0),!0):!1}debugApi(){return{ready:!0,kernel:()=>ha(),state:()=>({tool:this.tool,hasBody:!!this.bodyGeo,triangles:this.bodyGeo?Math.floor(this.bodyGeo.attributes.position.count/3):0,sketch:this.lastSketchKind,sketchKind:this.sketchKind,extruding:!!this.extrudeState,pulling:!!this.pullState,hudVisible:!this.hud.classList.contains("hidden"),hover:this.hoverPick?.kind??null,selected:this.selectedPick?.kind??null,historyIndex:this.historyIndex,historyLength:this.history.length,ops:this.ops.length,booleanMode:this.booleanMode,planeTilted:this.plane.tilted,planeLabel:this.plane.label}),bodyBox:()=>{if(!this.bodyGeo)return null;this.bodyGeo.computeBoundingBox();const t=this.bodyGeo.boundingBox,e=n=>n.toArray().map(r=>Me(r));return{min:e(t.min),max:e(t.max),center:e(t.getCenter(new R))}},selectionInfo:()=>{const t=this.selectedPick;return t?t.kind==="face"?{kind:"face",triangles:t.region.triIndices.length,area:t.region.area*1e6,normal:t.region.normal.toArray(),boundaryPoints:t.region.loop.length}:t.kind==="edge"?{kind:"edge",length:Me(t.a.distanceTo(t.b))}:{kind:"vertex"}:null},health:()=>this.bodyGeo?Ci(this.bodyGeo):null,ops:()=>this.ops,lastExport:()=>this.lastSTL,lastProject:()=>this.lastProject,screenOf:(t,e,n)=>{const r=this.vp.screenOf(new R(Bt(t),Bt(e),Bt(n))),s=this.vp.renderer.domElement.getBoundingClientRect();return{...r,inCanvas:r.x>s.left&&r.x<s.right&&r.y>s.top&&r.y<s.bottom}},touches:()=>this.gestures.touchCount,gestureMode:()=>this.gestures.gestureMode,camera:()=>({...this.vp.cameraState(),projection:this.vp.projection}),sketchInfo:()=>{const t=this.loops();return{segments:this.sketch.segments.length,circles:this.sketch.circles.length,segmentsMm:this.sketch.segments.map(e=>({a:[Me(e.a.x),Me(e.a.z)],b:[Me(e.b.x),Me(e.b.z)]})),circlesMm:this.sketch.circles.map(e=>({c:[Me(e.c.x),Me(e.c.z)],r:Me(e.r)})),anchor:this.anchor?[Me(this.anchor.x),Me(this.anchor.z)]:null,cursor:this.cursor?[Me(this.cursor.x),Me(this.cursor.z)]:null,snap:this.snapInfo?{kind:this.snapInfo.kind,hint:this.snapInfo.hint}:null,loops:t.map(e=>({kind:e.kind,area:e.area*1e6})),canExtrude:t.length>0}},booleanMode:()=>this.booleanMode,planeInfo:()=>({originMm:this.plane.origin.toArray().map(t=>Me(t)),normal:this.plane.normal.toArray(),tilted:this.plane.tilted,label:this.plane.label,visibleFrame:this.planeFrame.visible}),selection:()=>({body:this.bodySelected,pick:this.selectedPick?.kind??null}),lastDoubleTap:()=>this.lastDoubleTap,setProjection:t=>this.vp.setProjection(t),test:{makeBox:(t,e,n)=>this.testBox(t,e,n),pushFace:(t,e)=>this.testPushFace(t,e),cutHole:(t,e)=>this.testCutHole(t,e),hash:()=>uh(this.bodyGeo),undo:()=>this.undo(),redo:()=>this.redo(),health:()=>this.bodyGeo?Ci(this.bodyGeo):null,clear:()=>this.setBody(null,!0),snapExtrudeMm:t=>Me(this.snapExtrude(Bt(t))),setBoolean:t=>this.setBooleanMode(t),snapProbe:(t,e,n,r,s=!0)=>{const o=_h(this.sketch,{x:Bt(n),z:Bt(r)},{anchor:{x:Bt(t),z:Bt(e)},worldPerPx:this.worldPerPx(),directional:s,endpointPx:12,axisPx:7,angleStepDeg:15,angleTolDeg:3});return{kind:o.kind,hint:o.hint,p:[Me(o.p.x),Me(o.p.z)]}},addSegmentsMm:t=>{let e=0;for(const n of t)ul(this.sketch,{x:Bt(n[0]),z:Bt(n[1])},{x:Bt(n[2]),z:Bt(n[3])})&&(e+=1);return this.redrawSketch(),this.refreshSketchDock(),e},loopAreasMm2:()=>this.loops().map(t=>t.area*1e6),setPlaneFromTop:()=>{if(!this.bodyGeo)return!1;const t=this.bodyGeo;t.computeBoundingBox();const e=t.boundingBox,n=t.attributes.position.array;for(let r=0;r<n.length/9;r+=1){const s=r*9,o=new R(n[s],n[s+1],n[s+2]),a=new R(n[s+3],n[s+4],n[s+5]),l=new R(n[s+6],n[s+7],n[s+8]),c=new R().crossVectors(a.clone().sub(o),l.clone().sub(o));if(c.lengthSq()<1e-20||(c.normalize(),c.y<.99))continue;const h=Wr(t,r);if(h&&Math.abs(h.origin.y-e.max.y)<1e-6)return this.setPlaneFromRegion(h),!0}return!1},chamferTopEdge:t=>{const e=this.bodyGeo;if(!e)return"no-body";e.computeBoundingBox();const n=e.boundingBox.max.y;for(const[,r]of this.featureEdges){if(Math.abs(r.a.y-n)>1e-6||Math.abs(r.b.y-n)>1e-6)continue;this.chamferState={a:r.a.clone(),b:r.b.clone(),distance:Bt(t),ghost:this.makeGhost(Ks)};const s=this.chamferWedge(r.a,r.b,Bt(t));if(!s)return this.abortPending(),"unsupported";const o=ur(e,s,"subtract");if(s.dispose(),!o)return this.abortPending(),"boolean-failed";const a=Ci(o.geometry);return o.volume<Le.minVolume||a.boundaryEdges>0||a.nonManifoldEdges>0?(o.geometry.dispose(),this.abortPending(),"broken"):(this.chamferState.distance=Bt(t),this.finishPending(),this.recordOp("chamfer",null,null,Bt(t),"subtract",o.geometry),this.setBody(o.geometry,!0),"ok")}return"no-edge"},chamferEdge:(t,e,n,r,s,o,a)=>{const l=new R(Bt(t),Bt(e),Bt(n)),c=new R(Bt(r),Bt(s),Bt(o)),h=this.chamferWedge(l,c,Bt(a));return h?(h.dispose(),"ok"):"unsupported"},snapPullMm:(t,e)=>{const n=this.bodyGeo;if(!n)return e;const r=new R(t[0],t[1],t[2]).normalize(),s=n.attributes.position.array;for(let o=0;o<s.length/9;o+=1){const a=o*9,l=new R(s[a],s[a+1],s[a+2]),c=new R(s[a+3],s[a+4],s[a+5]),h=new R(s[a+6],s[a+7],s[a+8]),u=new R().crossVectors(c.clone().sub(l),h.clone().sub(l));if(u.lengthSq()<1e-20||(u.normalize(),u.dot(r)<Le.coplanarDot))continue;const f=Wr(n,o);if(f)return Me(this.snapPull(f,Bt(e)))}return e}}}}}const su=document.getElementById("viewport");if(!su)throw new Error("#viewport missing");b0().then(()=>{const i=new H0(su);window.__shapr=i.debugApi()}).catch(i=>{console.error("[boot] kernel failed",i);const t=document.createElement("pre");t.style.cssText="color:#ff9d9d;padding:24px;font-size:13px;white-space:pre-wrap",t.textContent=`内核加载失败：${String(i)}`,document.body.appendChild(t)});
