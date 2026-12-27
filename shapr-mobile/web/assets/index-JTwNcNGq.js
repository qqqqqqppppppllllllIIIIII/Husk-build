(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const il="180",Ri={ROTATE:0,DOLLY:1,PAN:2},ar={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hu=0,Nl=1,Vu=2,rh=1,Gu=2,Jn=3,fi=0,mn=1,Pn=2,hi=0,hr=1,Fl=2,Ol=3,Bl=4,Wu=5,Ti=100,Xu=101,$u=102,Yu=103,qu=104,ju=200,Zu=201,Ku=202,Ju=203,ra=204,sa=205,Qu=206,tf=207,ef=208,nf=209,rf=210,sf=211,of=212,af=213,lf=214,oa=0,aa=1,la=2,dr=3,ca=4,ha=5,ua=6,fa=7,rl=0,cf=1,hf=2,ui=0,uf=1,ff=2,df=3,sh=4,pf=5,mf=6,gf=7,oh=300,pr=301,mr=302,da=303,pa=304,to=306,ma=1e3,Ai=1001,ga=1002,wn=1003,_f=1004,os=1005,kn=1006,fo=1007,Ci=1008,Gn=1009,ah=1010,lh=1011,Xr=1012,sl=1013,Pi=1014,Hn=1015,ts=1016,ol=1017,al=1018,$r=1020,ch=35902,hh=35899,uh=1021,fh=1022,Nn=1023,Yr=1026,qr=1027,ll=1028,cl=1029,dh=1030,hl=1031,ul=1033,Vs=33776,Gs=33777,Ws=33778,Xs=33779,_a=35840,va=35841,xa=35842,ya=35843,Ma=36196,Sa=37492,Ea=37496,ba=37808,Ta=37809,wa=37810,Aa=37811,Ca=37812,Ra=37813,Pa=37814,Da=37815,La=37816,Ia=37817,Ua=37818,Na=37819,Fa=37820,Oa=37821,Ba=36492,za=36494,ka=36495,Ha=36283,Va=36284,Ga=36285,Wa=36286,vf=3200,xf=3201,fl=0,yf=1,li="",Rn="srgb",gr="srgb-linear",qs="linear",Ie="srgb",Gi=7680,zl=519,Mf=512,Sf=513,Ef=514,ph=515,bf=516,Tf=517,wf=518,Af=519,kl=35044,Hl="300 es",Vn=2e3,js=2001;class Ui{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hr=Math.PI/180,Xa=180/Math.PI;function yr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function Cf(i,t){return(i%t+t)%t}function po(i,t,e){return(1-e)*i+e*t}function Rr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Rf={DEG2RAD:Hr};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Di{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3];const p=s[o+0],g=s[o+1],v=s[o+2],y=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=g,t[e+2]=v,t[e+3]=y;return}if(u!==y||l!==p||c!==g||h!==v){let _=1-a;const m=l*p+c*g+h*v+u*y,I=m>=0?1:-1,C=1-m*m;if(C>Number.EPSILON){const F=Math.sqrt(C),U=Math.atan2(F,m*I);_=Math.sin(_*U)/F,a=Math.sin(a*U)/F}const E=a*I;if(l=l*_+p*E,c=c*_+g*E,h=h*_+v*E,u=u*_+y*E,_===1-a){const F=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=F,c*=F,h*=F,u*=F}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],p=s[o+1],g=s[o+2],v=s[o+3];return t[e]=a*v+h*u+l*g-c*p,t[e+1]=l*v+h*p+c*u-a*g,t[e+2]=c*v+h*g+a*p-l*u,t[e+3]=h*v-a*u-l*p-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),p=l(n/2),g=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=p*h*u+c*g*v,this._y=c*g*u-p*h*v,this._z=c*h*v+p*g*u,this._w=c*h*u-p*g*v;break;case"YXZ":this._x=p*h*u+c*g*v,this._y=c*g*u-p*h*v,this._z=c*h*v-p*g*u,this._w=c*h*u+p*g*v;break;case"ZXY":this._x=p*h*u-c*g*v,this._y=c*g*u+p*h*v,this._z=c*h*v+p*g*u,this._w=c*h*u-p*g*v;break;case"ZYX":this._x=p*h*u-c*g*v,this._y=c*g*u+p*h*v,this._z=c*h*v-p*g*u,this._w=c*h*u+p*g*v;break;case"YZX":this._x=p*h*u+c*g*v,this._y=c*g*u+p*h*v,this._z=c*h*v-p*g*u,this._w=c*h*u-p*g*v;break;case"XZY":this._x=p*h*u-c*g*v,this._y=c*g*u-p*h*v,this._z=c*h*v+p*g*u,this._w=c*h*u+p*g*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){const g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(h-l)*g,this._y=(s-c)*g,this._z=(o-r)*g}else if(n>a&&n>u){const g=2*Math.sqrt(1+n-a-u);this._w=(h-l)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+c)/g}else if(a>u){const g=2*Math.sqrt(1+a-n-u);this._w=(s-c)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(l+h)/g}else{const g=2*Math.sqrt(1+u-n-a);this._w=(o-r)/g,this._x=(s+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const g=1-e;return this._w=g*o+e*this._w,this._x=g*n+e*this._x,this._y=g*r+e*this._y,this._z=g*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=r*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),h=2*(a*e-s*r),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mo.copy(this).projectOnVector(t),this.sub(mo)}reflect(t){return this.sub(mo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mo=new P,Vl=new Di;class ue{constructor(t,e,n,r,s,o,a,l,c){ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],g=n[5],v=n[8],y=r[0],_=r[3],m=r[6],I=r[1],C=r[4],E=r[7],F=r[2],U=r[5],B=r[8];return s[0]=o*y+a*I+l*F,s[3]=o*_+a*C+l*U,s[6]=o*m+a*E+l*B,s[1]=c*y+h*I+u*F,s[4]=c*_+h*C+u*U,s[7]=c*m+h*E+u*B,s[2]=p*y+g*I+v*F,s[5]=p*_+g*C+v*U,s[8]=p*m+g*E+v*B,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*s,g=c*s-o*l,v=e*u+n*p+r*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return t[0]=u*y,t[1]=(r*c-h*n)*y,t[2]=(a*n-r*o)*y,t[3]=p*y,t[4]=(h*e-r*l)*y,t[5]=(r*s-a*e)*y,t[6]=g*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*s)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(go.makeScale(t,e)),this}rotate(t){return this.premultiply(go.makeRotation(-t)),this}translate(t,e){return this.premultiply(go.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const go=new ue;function mh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pf(){const i=Zs("canvas");return i.style.display="block",i}const Gl={};function jr(i){i in Gl||(Gl[i]=!0,console.warn(i))}function Df(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Wl=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lf(){const i={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ie&&(r.r=ti(r.r),r.g=ti(r.g),r.b=ti(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(r.r=ur(r.r),r.g=ur(r.g),r.b=ur(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===li?qs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return jr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return jr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gr]:{primaries:t,whitePoint:n,transfer:qs,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),i}const Ee=Lf();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Wi;class If{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Wi===void 0&&(Wi=Zs("canvas")),Wi.width=t.width,Wi.height=t.height;const r=Wi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Wi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Zs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ti(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Uf=0;class dl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(_o(r[o].image)):s.push(_o(r[o]))}else s=_o(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function _o(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?If.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nf=0;const vo=new P;class gn extends Ui{constructor(t=gn.DEFAULT_IMAGE,e=gn.DEFAULT_MAPPING,n=Ai,r=Ai,s=kn,o=Ci,a=Nn,l=Gn,c=gn.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=yr(),this.name="",this.source=new dl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vo).x}get height(){return this.source.getSize(vo).y}get depth(){return this.source.getSize(vo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ma:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ma:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=oh;gn.DEFAULT_ANISOTROPY=1;class Ne{constructor(t=0,e=0,n=0,r=1){Ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],g=l[5],v=l[9],y=l[2],_=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-y)<.01&&Math.abs(v-_)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+y)<.1&&Math.abs(v+_)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const C=(c+1)/2,E=(g+1)/2,F=(m+1)/2,U=(h+p)/4,B=(u+y)/4,k=(v+_)/4;return C>E&&C>F?C<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(C),r=U/n,s=B/n):E>F?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=U/r,s=k/r):F<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(F),n=B/s,r=k/s),this.set(n,r,s,e),this}let I=Math.sqrt((_-v)*(_-v)+(u-y)*(u-y)+(p-h)*(p-h));return Math.abs(I)<.001&&(I=1),this.x=(_-v)/I,this.y=(u-y)/I,this.z=(p-h)/I,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ff extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new gn(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new dl(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends Ff{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class gh extends gn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Of extends gn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ni{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ln):Ln.fromBufferAttribute(s,o),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),as.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),as.copy(n.boundingBox)),as.applyMatrix4(t.matrixWorld),this.union(as)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pr),ls.subVectors(this.max,Pr),Xi.subVectors(t.a,Pr),$i.subVectors(t.b,Pr),Yi.subVectors(t.c,Pr),ni.subVectors($i,Xi),ii.subVectors(Yi,$i),vi.subVectors(Xi,Yi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-vi.z,vi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,vi.z,0,-vi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-vi.y,vi.x,0];return!xo(e,Xi,$i,Yi,ls)||(e=[1,0,0,0,1,0,0,0,1],!xo(e,Xi,$i,Yi,ls))?!1:(cs.crossVectors(ni,ii),e=[cs.x,cs.y,cs.z],xo(e,Xi,$i,Yi,ls))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Yn=[new P,new P,new P,new P,new P,new P,new P,new P],Ln=new P,as=new Ni,Xi=new P,$i=new P,Yi=new P,ni=new P,ii=new P,vi=new P,Pr=new P,ls=new P,cs=new P,xi=new P;function xo(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){xi.fromArray(i,s);const a=r.x*Math.abs(xi.x)+r.y*Math.abs(xi.y)+r.z*Math.abs(xi.z),l=t.dot(xi),c=e.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Bf=new Ni,Dr=new P,yo=new P;class Fi{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Bf.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);const e=Dr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Dr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(yo)),this.expandByPoint(Dr.copy(t.center).sub(yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const qn=new P,Mo=new P,hs=new P,ri=new P,So=new P,us=new P,Eo=new P;class es{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Mo.copy(t).add(e).multiplyScalar(.5),hs.copy(e).sub(t).normalize(),ri.copy(this.origin).sub(Mo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(hs),a=ri.dot(this.direction),l=-ri.dot(hs),c=ri.lengthSq(),h=Math.abs(1-o*o);let u,p,g,v;if(h>0)if(u=o*l-a,p=o*a-l,v=s*h,u>=0)if(p>=-v)if(p<=v){const y=1/h;u*=y,p*=y,g=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=s,u=Math.max(0,-(o*p+a)),g=-u*u+p*(p+2*l)+c;else p=-s,u=Math.max(0,-(o*p+a)),g=-u*u+p*(p+2*l)+c;else p<=-v?(u=Math.max(0,-(-o*s+a)),p=u>0?-s:Math.min(Math.max(-s,-l),s),g=-u*u+p*(p+2*l)+c):p<=v?(u=0,p=Math.min(Math.max(-s,-l),s),g=p*(p+2*l)+c):(u=Math.max(0,-(o*s+a)),p=u>0?s:Math.min(Math.max(-s,-l),s),g=-u*u+p*(p+2*l)+c);else p=o>0?-s:s,u=Math.max(0,-(o*p+a)),g=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Mo).addScaledVector(hs,p),g}intersectSphere(t,e){qn.subVectors(t.center,this.origin);const n=qn.dot(this.direction),r=qn.dot(qn)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,r=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,r=(t.min.x-p.x)*c),h>=0?(s=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,r,s){So.subVectors(e,t),us.subVectors(n,t),Eo.crossVectors(So,us);let o=this.direction.dot(Eo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ri.subVectors(this.origin,t);const l=a*this.direction.dot(us.crossVectors(ri,us));if(l<0)return null;const c=a*this.direction.dot(So.cross(ri));if(c<0||l+c>o)return null;const h=-a*ri.dot(Eo);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we{constructor(t,e,n,r,s,o,a,l,c,h,u,p,g,v,y,_){we.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,h,u,p,g,v,y,_)}set(t,e,n,r,s,o,a,l,c,h,u,p,g,v,y,_){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=g,m[7]=v,m[11]=y,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new we().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/qi.setFromMatrixColumn(t,0).length(),s=1/qi.setFromMatrixColumn(t,1).length(),o=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const p=o*h,g=o*u,v=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=g+v*c,e[5]=p-y*c,e[9]=-a*l,e[2]=y-p*c,e[6]=v+g*c,e[10]=o*l}else if(t.order==="YXZ"){const p=l*h,g=l*u,v=c*h,y=c*u;e[0]=p+y*a,e[4]=v*a-g,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=g*a-v,e[6]=y+p*a,e[10]=o*l}else if(t.order==="ZXY"){const p=l*h,g=l*u,v=c*h,y=c*u;e[0]=p-y*a,e[4]=-o*u,e[8]=v+g*a,e[1]=g+v*a,e[5]=o*h,e[9]=y-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const p=o*h,g=o*u,v=a*h,y=a*u;e[0]=l*h,e[4]=v*c-g,e[8]=p*c+y,e[1]=l*u,e[5]=y*c+p,e[9]=g*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const p=o*l,g=o*c,v=a*l,y=a*c;e[0]=l*h,e[4]=y-p*u,e[8]=v*u+g,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=g*u+v,e[10]=p-y*u}else if(t.order==="XZY"){const p=o*l,g=o*c,v=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+y,e[5]=o*h,e[9]=g*u-v,e[2]=v*u-g,e[6]=a*h,e[10]=y*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zf,t,kf)}lookAt(t,e,n){const r=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),si.crossVectors(n,En),si.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),si.crossVectors(n,En)),si.normalize(),fs.crossVectors(En,si),r[0]=si.x,r[4]=fs.x,r[8]=En.x,r[1]=si.y,r[5]=fs.y,r[9]=En.y,r[2]=si.z,r[6]=fs.z,r[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],g=n[13],v=n[2],y=n[6],_=n[10],m=n[14],I=n[3],C=n[7],E=n[11],F=n[15],U=r[0],B=r[4],k=r[8],b=r[12],T=r[1],L=r[5],W=r[9],q=r[13],j=r[2],K=r[6],Q=r[10],mt=r[14],nt=r[3],wt=r[7],Nt=r[11],Gt=r[15];return s[0]=o*U+a*T+l*j+c*nt,s[4]=o*B+a*L+l*K+c*wt,s[8]=o*k+a*W+l*Q+c*Nt,s[12]=o*b+a*q+l*mt+c*Gt,s[1]=h*U+u*T+p*j+g*nt,s[5]=h*B+u*L+p*K+g*wt,s[9]=h*k+u*W+p*Q+g*Nt,s[13]=h*b+u*q+p*mt+g*Gt,s[2]=v*U+y*T+_*j+m*nt,s[6]=v*B+y*L+_*K+m*wt,s[10]=v*k+y*W+_*Q+m*Nt,s[14]=v*b+y*q+_*mt+m*Gt,s[3]=I*U+C*T+E*j+F*nt,s[7]=I*B+C*L+E*K+F*wt,s[11]=I*k+C*W+E*Q+F*Nt,s[15]=I*b+C*q+E*mt+F*Gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],g=t[14],v=t[3],y=t[7],_=t[11],m=t[15];return v*(+s*l*u-r*c*u-s*a*p+n*c*p+r*a*g-n*l*g)+y*(+e*l*g-e*c*p+s*o*p-r*o*g+r*c*h-s*l*h)+_*(+e*c*u-e*a*g-s*o*u+n*o*g+s*a*h-n*c*h)+m*(-r*a*h-e*l*u+e*a*p+r*o*u-n*o*p+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],g=t[11],v=t[12],y=t[13],_=t[14],m=t[15],I=u*_*c-y*p*c+y*l*g-a*_*g-u*l*m+a*p*m,C=v*p*c-h*_*c-v*l*g+o*_*g+h*l*m-o*p*m,E=h*y*c-v*u*c+v*a*g-o*y*g-h*a*m+o*u*m,F=v*u*l-h*y*l-v*a*p+o*y*p+h*a*_-o*u*_,U=e*I+n*C+r*E+s*F;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/U;return t[0]=I*B,t[1]=(y*p*s-u*_*s-y*r*g+n*_*g+u*r*m-n*p*m)*B,t[2]=(a*_*s-y*l*s+y*r*c-n*_*c-a*r*m+n*l*m)*B,t[3]=(u*l*s-a*p*s-u*r*c+n*p*c+a*r*g-n*l*g)*B,t[4]=C*B,t[5]=(h*_*s-v*p*s+v*r*g-e*_*g-h*r*m+e*p*m)*B,t[6]=(v*l*s-o*_*s-v*r*c+e*_*c+o*r*m-e*l*m)*B,t[7]=(o*p*s-h*l*s+h*r*c-e*p*c-o*r*g+e*l*g)*B,t[8]=E*B,t[9]=(v*u*s-h*y*s-v*n*g+e*y*g+h*n*m-e*u*m)*B,t[10]=(o*y*s-v*a*s+v*n*c-e*y*c-o*n*m+e*a*m)*B,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*g-e*a*g)*B,t[12]=F*B,t[13]=(h*y*r-v*u*r+v*n*p-e*y*p-h*n*_+e*u*_)*B,t[14]=(v*a*r-o*y*r-v*n*l+e*y*l+o*n*_-e*a*_)*B,t[15]=(o*u*r-h*a*r+h*n*l-e*u*l-o*n*p+e*a*p)*B,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,p=s*c,g=s*h,v=s*u,y=o*h,_=o*u,m=a*u,I=l*c,C=l*h,E=l*u,F=n.x,U=n.y,B=n.z;return r[0]=(1-(y+m))*F,r[1]=(g+E)*F,r[2]=(v-C)*F,r[3]=0,r[4]=(g-E)*U,r[5]=(1-(p+m))*U,r[6]=(_+I)*U,r[7]=0,r[8]=(v+C)*B,r[9]=(_-I)*B,r[10]=(1-(p+y))*B,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=qi.set(r[0],r[1],r[2]).length();const o=qi.set(r[4],r[5],r[6]).length(),a=qi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],In.copy(this);const c=1/s,h=1/o,u=1/a;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,e.setFromRotationMatrix(In),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=Vn,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-r),p=(e+t)/(e-t),g=(n+r)/(n-r);let v,y;if(l)v=s/(o-s),y=o*s/(o-s);else if(a===Vn)v=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===js)v=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Vn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-r),p=-(e+t)/(e-t),g=-(n+r)/(n-r);let v,y;if(l)v=1/(o-s),y=o/(o-s);else if(a===Vn)v=-2/(o-s),y=-(o+s)/(o-s);else if(a===js)v=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const qi=new P,In=new we,zf=new P(0,0,0),kf=new P(1,1,1),si=new P,fs=new P,En=new P,$l=new we,Yl=new Di;class Fn{constructor(t=0,e=0,n=0,r=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],p=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(me(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $l.makeRotationFromQuaternion(t),this.setFromRotationMatrix($l,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yl.setFromEuler(this),this.setFromQuaternion(Yl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class pl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Hf=0;const ql=new P,ji=new Di,jn=new we,ds=new P,Lr=new P,Vf=new P,Gf=new Di,jl=new P(1,0,0),Zl=new P(0,1,0),Kl=new P(0,0,1),Jl={type:"added"},Wf={type:"removed"},Zi={type:"childadded",child:null},bo={type:"childremoved",child:null};class qe extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qe.DEFAULT_UP.clone();const t=new P,e=new Fn,n=new Di,r=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new we},normalMatrix:{value:new ue}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=qe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(jl,t)}rotateY(t){return this.rotateOnAxis(Zl,t)}rotateZ(t){return this.rotateOnAxis(Kl,t)}translateOnAxis(t,e){return ql.copy(t).applyQuaternion(this.quaternion),this.position.add(ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jl,t)}translateY(t){return this.translateOnAxis(Zl,t)}translateZ(t){return this.translateOnAxis(Kl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ds.copy(t):ds.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Lr,ds,this.up):jn.lookAt(ds,Lr,this.up),this.quaternion.setFromRotationMatrix(jn),r&&(jn.extractRotation(r.matrixWorld),ji.setFromRotationMatrix(jn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jl),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wf),bo.child=t,this.dispatchEvent(bo),bo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jl),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,Vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),g=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),v.length>0&&(n.nodes=v)}return n.object=r,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}qe.DEFAULT_UP=new P(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Un=new P,Zn=new P,To=new P,Kn=new P,Ki=new P,Ji=new P,Ql=new P,wo=new P,Ao=new P,Co=new P,Ro=new Ne,Po=new Ne,Do=new Ne;class Dn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Un.subVectors(t,e),r.cross(Un);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Un.subVectors(r,e),Zn.subVectors(n,e),To.subVectors(t,e);const o=Un.dot(Un),a=Un.dot(Zn),l=Un.dot(To),c=Zn.dot(Zn),h=Zn.dot(To),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const p=1/u,g=(c*l-a*h)*p,v=(o*h-a*l)*p;return s.set(1-g-v,v,g)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return Ro.setScalar(0),Po.setScalar(0),Do.setScalar(0),Ro.fromBufferAttribute(t,e),Po.fromBufferAttribute(t,n),Do.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Ro,s.x),o.addScaledVector(Po,s.y),o.addScaledVector(Do,s.z),o}static isFrontFacing(t,e,n,r){return Un.subVectors(n,e),Zn.subVectors(t,e),Un.cross(Zn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Un.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Dn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;Ki.subVectors(r,n),Ji.subVectors(s,n),wo.subVectors(t,n);const l=Ki.dot(wo),c=Ji.dot(wo);if(l<=0&&c<=0)return e.copy(n);Ao.subVectors(t,r);const h=Ki.dot(Ao),u=Ji.dot(Ao);if(h>=0&&u<=h)return e.copy(r);const p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ki,o);Co.subVectors(t,s);const g=Ki.dot(Co),v=Ji.dot(Co);if(v>=0&&g<=v)return e.copy(s);const y=g*c-l*v;if(y<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(Ji,a);const _=h*v-g*u;if(_<=0&&u-h>=0&&g-v>=0)return Ql.subVectors(s,r),a=(u-h)/(u-h+(g-v)),e.copy(r).addScaledVector(Ql,a);const m=1/(_+y+p);return o=y*m,a=p*m,e.copy(n).addScaledVector(Ki,o).addScaledVector(Ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},ps={h:0,s:0,l:0};function Lo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ge{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Ee.workingColorSpace){if(t=Cf(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Lo(o,s,t+1/3),this.g=Lo(o,s,t),this.b=Lo(o,s,t-1/3)}return Ee.colorSpaceToWorking(this,r),this}setStyle(t,e=Rn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){const n=_h[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return Ee.workingToColorSpace(un.copy(this),t),Math.round(me(un.r*255,0,255))*65536+Math.round(me(un.g*255,0,255))*256+Math.round(me(un.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(un.copy(this),e);const n=un.r,r=un.g,s=un.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Rn){Ee.workingToColorSpace(un.copy(this),t);const e=un.r,n=un.g,r=un.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(ps);const n=po(oi.h,ps.h,e),r=po(oi.s,ps.s,e),s=po(oi.l,ps.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new ge;ge.NAMES=_h;let Xf=0;class pi extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=hr,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ra,this.blendDst=sa,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ra&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ks extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ye=new P,ms=new yt;let $f=0;class fn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$f++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kl,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ms.fromBufferAttribute(this,e),ms.applyMatrix3(t),this.setXY(e,ms.x,ms.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rr(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rr(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rr(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),r=xn(r,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kl&&(t.usage=this.usage),t}}class vh extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xh extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class an extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Yf=0;const Cn=new we,Io=new qe,Qi=new P,bn=new Ni,Ir=new Ni,nn=new P;class ke extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mh(t)?xh:vh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ue().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return Io.lookAt(t),Io.updateMatrix(),this.applyMatrix4(Io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new an(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(bn.min,Ir.min),bn.expandByPoint(nn),nn.addVectors(bn.max,Ir.max),bn.expandByPoint(nn)):(bn.expandByPoint(Ir.min),bn.expandByPoint(Ir.max))}bn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)nn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(nn));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)nn.fromBufferAttribute(a,c),l&&(Qi.fromBufferAttribute(t,c),nn.add(Qi)),r=Math.max(r,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let k=0;k<n.count;k++)a[k]=new P,l[k]=new P;const c=new P,h=new P,u=new P,p=new yt,g=new yt,v=new yt,y=new P,_=new P;function m(k,b,T){c.fromBufferAttribute(n,k),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,T),p.fromBufferAttribute(s,k),g.fromBufferAttribute(s,b),v.fromBufferAttribute(s,T),h.sub(c),u.sub(c),g.sub(p),v.sub(p);const L=1/(g.x*v.y-v.x*g.y);isFinite(L)&&(y.copy(h).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(L),_.copy(u).multiplyScalar(g.x).addScaledVector(h,-v.x).multiplyScalar(L),a[k].add(y),a[b].add(y),a[T].add(y),l[k].add(_),l[b].add(_),l[T].add(_))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let k=0,b=I.length;k<b;++k){const T=I[k],L=T.start,W=T.count;for(let q=L,j=L+W;q<j;q+=3)m(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const C=new P,E=new P,F=new P,U=new P;function B(k){F.fromBufferAttribute(r,k),U.copy(F);const b=a[k];C.copy(b),C.sub(F.multiplyScalar(F.dot(b))).normalize(),E.crossVectors(U,b);const L=E.dot(l[k])<0?-1:1;o.setXYZW(k,C.x,C.y,C.z,L)}for(let k=0,b=I.length;k<b;++k){const T=I[k],L=T.start,W=T.count;for(let q=L,j=L+W;q<j;q+=3)B(t.getX(q+0)),B(t.getX(q+1)),B(t.getX(q+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);const r=new P,s=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let p=0,g=t.count;p<g;p+=3){const v=t.getX(p+0),y=t.getX(p+1),_=t.getX(p+2);r.fromBufferAttribute(e,v),s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,_),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,_),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let p=0,g=e.count;p<g;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h);let g=0,v=0;for(let y=0,_=l.length;y<_;y++){a.isInterleavedBufferAttribute?g=l[y]*a.data.stride+a.offset:g=l[y]*h;for(let m=0;m<h;m++)p[v++]=c[g++]}return new fn(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const p=c[h],g=t(p,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){const g=c[u];h.push(g.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let p=0,g=u.length;p<g;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tc=new we,yi=new es,gs=new Fi,ec=new P,_s=new P,vs=new P,xs=new P,Uo=new P,ys=new P,nc=new P,Ms=new P;class $e extends qe{constructor(t=new ke,e=new Ks){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){ys.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Uo.fromBufferAttribute(u,t),o?ys.addScaledVector(Uo,h):ys.addScaledVector(Uo.sub(e),h))}e.add(ys)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gs.copy(n.boundingSphere),gs.applyMatrix4(s),yi.copy(t.ray).recast(t.near),!(gs.containsPoint(yi.origin)===!1&&(yi.intersectSphere(gs,ec)===null||yi.origin.distanceToSquared(ec)>(t.far-t.near)**2))&&(tc.copy(s).invert(),yi.copy(t.ray).applyMatrix4(tc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,y=p.length;v<y;v++){const _=p[v],m=o[_.materialIndex],I=Math.max(_.start,g.start),C=Math.min(a.count,Math.min(_.start+_.count,g.start+g.count));for(let E=I,F=C;E<F;E+=3){const U=a.getX(E),B=a.getX(E+1),k=a.getX(E+2);r=Ss(this,m,t,n,c,h,u,U,B,k),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{const v=Math.max(0,g.start),y=Math.min(a.count,g.start+g.count);for(let _=v,m=y;_<m;_+=3){const I=a.getX(_),C=a.getX(_+1),E=a.getX(_+2);r=Ss(this,o,t,n,c,h,u,I,C,E),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,y=p.length;v<y;v++){const _=p[v],m=o[_.materialIndex],I=Math.max(_.start,g.start),C=Math.min(l.count,Math.min(_.start+_.count,g.start+g.count));for(let E=I,F=C;E<F;E+=3){const U=E,B=E+1,k=E+2;r=Ss(this,m,t,n,c,h,u,U,B,k),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{const v=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let _=v,m=y;_<m;_+=3){const I=_,C=_+1,E=_+2;r=Ss(this,o,t,n,c,h,u,I,C,E),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}}}function qf(i,t,e,n,r,s,o,a){let l;if(t.side===mn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===fi,a),l===null)return null;Ms.copy(a),Ms.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ms);return c<e.near||c>e.far?null:{distance:c,point:Ms.clone(),object:i}}function Ss(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,_s),i.getVertexPosition(l,vs),i.getVertexPosition(c,xs);const h=qf(i,t,e,n,_s,vs,xs,nc);if(h){const u=new P;Dn.getBarycoord(nc,_s,vs,xs,u),r&&(h.uv=Dn.getInterpolatedAttribute(r,a,l,c,u,new yt)),s&&(h.uv1=Dn.getInterpolatedAttribute(s,a,l,c,u,new yt)),o&&(h.normal=Dn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new P,materialIndex:0};Dn.getNormal(_s,vs,xs,p.normal),h.face=p,h.barycoord=u}return h}class Mr extends ke{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let p=0,g=0;v("z","y","x",-1,-1,n,e,t,o,s,0),v("z","y","x",1,-1,n,e,-t,o,s,1),v("x","z","y",1,1,t,n,e,r,o,2),v("x","z","y",1,-1,t,n,-e,r,o,3),v("x","y","z",1,-1,t,e,n,r,s,4),v("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new an(c,3)),this.setAttribute("normal",new an(h,3)),this.setAttribute("uv",new an(u,2));function v(y,_,m,I,C,E,F,U,B,k,b){const T=E/B,L=F/k,W=E/2,q=F/2,j=U/2,K=B+1,Q=k+1;let mt=0,nt=0;const wt=new P;for(let Nt=0;Nt<Q;Nt++){const Gt=Nt*L-q;for(let le=0;le<K;le++){const ve=le*T-W;wt[y]=ve*I,wt[_]=Gt*C,wt[m]=j,c.push(wt.x,wt.y,wt.z),wt[y]=0,wt[_]=0,wt[m]=U>0?1:-1,h.push(wt.x,wt.y,wt.z),u.push(le/B),u.push(1-Nt/k),mt+=1}}for(let Nt=0;Nt<k;Nt++)for(let Gt=0;Gt<B;Gt++){const le=p+Gt+K*Nt,ve=p+Gt+K*(Nt+1),be=p+(Gt+1)+K*(Nt+1),xe=p+(Gt+1)+K*Nt;l.push(le,ve,xe),l.push(ve,be,xe),nt+=6}a.addGroup(g,nt,b),g+=nt,p+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function _r(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function pn(i){const t={};for(let e=0;e<i.length;e++){const n=_r(i[e]);for(const r in n)t[r]=n[r]}return t}function jf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const Zf={clone:_r,merge:pn};var Kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kf,this.fragmentShader=Jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Mh extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new P,ic=new yt,rc=new yt;class Tn extends Mh{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,ic,rc),e.subVectors(rc,ic)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Hr*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const tr=-90,er=1;class Qf extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Tn(tr,er,t,e);r.layers=this.layers,this.add(r);const s=new Tn(tr,er,t,e);s.layers=this.layers,this.add(s);const o=new Tn(tr,er,t,e);o.layers=this.layers,this.add(o);const a=new Tn(tr,er,t,e);a.layers=this.layers,this.add(a);const l=new Tn(tr,er,t,e);l.layers=this.layers,this.add(l);const c=new Tn(tr,er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(u,p,g),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Sh extends gn{constructor(t=[],e=pr,n,r,s,o,a,l,c,h){super(t,e,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class td extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Sh(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Mr(5,5,5),s=new di({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:hi});s.uniforms.tEquirect.value=e;const o=new $e(r,s),a=e.minFilter;return e.minFilter===Ci&&(e.minFilter=kn),new Qf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}class Es extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ed={type:"move"};class No{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Es,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Es,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Es,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const y of t.hand.values()){const _=e.getJointPose(y,n),m=this._getHandJoint(c,y);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),g=.02,v=.005;c.inputState.pinching&&p>g+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=g-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ed)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Es;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Eh extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class nd extends gn{constructor(t=null,e=1,n=1,r,s,o,a,l,c=wn,h=wn,u,p){super(null,o,a,l,c,h,r,s,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sc extends fn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const nr=new we,oc=new we,bs=[],ac=new Ni,id=new we,Ur=new $e,Nr=new Fi;class rd extends $e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,id)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),ac.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(ac)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),Nr.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),t.ray.intersectsSphere(Nr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,nr),oc.multiplyMatrices(n,nr),Ur.matrixWorld=oc,Ur.raycast(t,bs);for(let o=0,a=bs.length;o<a;o++){const l=bs[o];l.instanceId=s,l.object=this,e.push(l)}bs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new nd(new Float32Array(r*this.count),r,this.count,ll,Hn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Fo=new P,sd=new P,od=new ue;class Qn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Fo.subVectors(n,e).cross(sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Fo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||od.getNormalMatrix(t),r=this.coplanarPoint(Fo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new Fi,ad=new yt(.5,.5),Ts=new P;class ml{constructor(t=new Qn,e=new Qn,n=new Qn,r=new Qn,s=new Qn,o=new Qn){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],p=s[6],g=s[7],v=s[8],y=s[9],_=s[10],m=s[11],I=s[12],C=s[13],E=s[14],F=s[15];if(r[0].setComponents(c-o,g-h,m-v,F-I).normalize(),r[1].setComponents(c+o,g+h,m+v,F+I).normalize(),r[2].setComponents(c+a,g+u,m+y,F+C).normalize(),r[3].setComponents(c-a,g-u,m-y,F-C).normalize(),n)r[4].setComponents(l,p,_,E).normalize(),r[5].setComponents(c-l,g-p,m-_,F-E).normalize();else if(r[4].setComponents(c-l,g-p,m-_,F-E).normalize(),e===Vn)r[5].setComponents(c+l,g+p,m+_,F+E).normalize();else if(e===js)r[5].setComponents(l,p,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){Mi.center.set(0,0,0);const e=ad.distanceTo(t.center);return Mi.radius=.7071067811865476+e,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Ts.x=r.normal.x>0?t.max.x:t.min.x,Ts.y=r.normal.y>0?t.max.y:t.min.y,Ts.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ts)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fr extends pi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Js=new P,Qs=new P,lc=new we,Fr=new es,ws=new Fi,Oo=new P,cc=new P;class gl extends qe{constructor(t=new ke,e=new fr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Js.fromBufferAttribute(e,r-1),Qs.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Js.distanceTo(Qs);t.setAttribute("lineDistance",new an(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(r),ws.radius+=s,t.ray.intersectsSphere(ws)===!1)return;lc.copy(r).invert(),Fr.copy(t.ray).applyMatrix4(lc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){const g=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let y=g,_=v-1;y<_;y+=c){const m=h.getX(y),I=h.getX(y+1),C=As(this,t,Fr,l,m,I,y);C&&e.push(C)}if(this.isLineLoop){const y=h.getX(v-1),_=h.getX(g),m=As(this,t,Fr,l,y,_,v-1);m&&e.push(m)}}else{const g=Math.max(0,o.start),v=Math.min(p.count,o.start+o.count);for(let y=g,_=v-1;y<_;y+=c){const m=As(this,t,Fr,l,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){const y=As(this,t,Fr,l,v-1,g,v-1);y&&e.push(y)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function As(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(Js.fromBufferAttribute(a,r),Qs.fromBufferAttribute(a,s),e.distanceSqToSegment(Js,Qs,Oo,cc)>n)return;Oo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Oo);if(!(c<t.near||c>t.far))return{distance:c,point:cc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const hc=new P,uc=new P;class _l extends gl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)hc.fromBufferAttribute(e,r),uc.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+hc.distanceTo(uc);t.setAttribute("lineDistance",new an(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ld extends gl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class bh extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const fc=new we,$a=new es,Cs=new Fi,Rs=new P;class cd extends qe{constructor(t=new ke,e=new bh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(r),Cs.radius+=s,t.ray.intersectsSphere(Cs)===!1)return;fc.copy(r).invert(),$a.copy(t.ray).applyMatrix4(fc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const p=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let v=p,y=g;v<y;v++){const _=c.getX(v);Rs.fromBufferAttribute(u,_),dc(Rs,_,l,r,t,e,this)}}else{const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=p,y=g;v<y;v++)Rs.fromBufferAttribute(u,v),dc(Rs,v,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function dc(i,t,e,n,r,s,o){const a=$a.distanceSqToPoint(i);if(a<e){const l=new P;$a.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Th extends gn{constructor(t,e,n=Pi,r,s,o,a=wn,l=wn,c,h=Yr,u=1){if(h!==Yr&&h!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:u};super(p,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class wh extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class vl extends ke{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],p=[],g=[];let v=0;const y=[],_=n/2;let m=0;I(),o===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new an(u,3)),this.setAttribute("normal",new an(p,3)),this.setAttribute("uv",new an(g,2));function I(){const E=new P,F=new P;let U=0;const B=(e-t)/n;for(let k=0;k<=s;k++){const b=[],T=k/s,L=T*(e-t)+t;for(let W=0;W<=r;W++){const q=W/r,j=q*l+a,K=Math.sin(j),Q=Math.cos(j);F.x=L*K,F.y=-T*n+_,F.z=L*Q,u.push(F.x,F.y,F.z),E.set(K,B,Q).normalize(),p.push(E.x,E.y,E.z),g.push(q,1-T),b.push(v++)}y.push(b)}for(let k=0;k<r;k++)for(let b=0;b<s;b++){const T=y[b][k],L=y[b+1][k],W=y[b+1][k+1],q=y[b][k+1];(t>0||b!==0)&&(h.push(T,L,q),U+=3),(e>0||b!==s-1)&&(h.push(L,W,q),U+=3)}c.addGroup(m,U,0),m+=U}function C(E){const F=v,U=new yt,B=new P;let k=0;const b=E===!0?t:e,T=E===!0?1:-1;for(let W=1;W<=r;W++)u.push(0,_*T,0),p.push(0,T,0),g.push(.5,.5),v++;const L=v;for(let W=0;W<=r;W++){const j=W/r*l+a,K=Math.cos(j),Q=Math.sin(j);B.x=b*Q,B.y=_*T,B.z=b*K,u.push(B.x,B.y,B.z),p.push(0,T,0),U.x=K*.5+.5,U.y=Q*.5*T+.5,g.push(U.x,U.y),v++}for(let W=0;W<r;W++){const q=F+W,j=L+W;E===!0?h.push(j,j+1,q):h.push(j+1,j,q),k+=3}c.addGroup(m,k,E===!0?1:2),m+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const Ps=new P,Ds=new P,Bo=new P,Ls=new Dn;class hd extends ke{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const r=Math.pow(10,4),s=Math.cos(Hr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p={},g=[];for(let v=0;v<l;v+=3){o?(c[0]=o.getX(v),c[1]=o.getX(v+1),c[2]=o.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);const{a:y,b:_,c:m}=Ls;if(y.fromBufferAttribute(a,c[0]),_.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),Ls.getNormal(Bo),u[0]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,u[1]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,u[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let I=0;I<3;I++){const C=(I+1)%3,E=u[I],F=u[C],U=Ls[h[I]],B=Ls[h[C]],k=`${E}_${F}`,b=`${F}_${E}`;b in p&&p[b]?(Bo.dot(p[b].normal)<=s&&(g.push(U.x,U.y,U.z),g.push(B.x,B.y,B.z)),p[b]=null):k in p||(p[k]={index0:c[I],index1:c[C],normal:Bo.clone()})}}for(const v in p)if(p[v]){const{index0:y,index1:_}=p[v];Ps.fromBufferAttribute(a,y),Ds.fromBufferAttribute(a,_),g.push(Ps.x,Ps.y,Ps.z),g.push(Ds.x,Ds.y,Ds.z)}this.setAttribute("position",new an(g,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const h=n[r],p=n[r+1]-h,g=(o-h)/p;return(r+g)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new yt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,r=[],s=[],o=[],a=new P,l=new we;for(let g=0;g<=t;g++){const v=g/t;r[g]=this.getTangentAt(v,new P)}s[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let g=1;g<=t;g++){if(s[g]=s[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(r[g-1],r[g]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(me(r[g-1].dot(r[g]),-1,1));s[g].applyMatrix4(l.makeRotationAxis(a,v))}o[g].crossVectors(r[g],s[g])}if(e===!0){let g=Math.acos(me(s[0].dot(s[t]),-1,1));g/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(g=-g);for(let v=1;v<=t;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],g*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class xl extends Wn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,g=c-this.aY;l=p*h-g*u+this.aX,c=p*u+g*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ud extends xl{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function yl(){let i=0,t=0,e=0,n=0;function r(s,o,a,l){i=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let p=(o-s)/c-(a-s)/(c+h)+(a-o)/h,g=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,g*=h,r(o,a,p,g)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const Is=new P,zo=new yl,ko=new yl,Ho=new yl;class fd extends Wn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new P){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(Is.subVectors(r[0],r[1]).add(r[0]),c=Is);const u=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Is.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Is),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),g),y=Math.pow(u.distanceToSquared(p),g),_=Math.pow(p.distanceToSquared(h),g);y<1e-4&&(y=1),v<1e-4&&(v=y),_<1e-4&&(_=y),zo.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,v,y,_),ko.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,v,y,_),Ho.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,v,y,_)}else this.curveType==="catmullrom"&&(zo.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),ko.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Ho.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(zo.calc(l),ko.calc(l),Ho.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new P().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function pc(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*i+e}function dd(i,t){const e=1-i;return e*e*t}function pd(i,t){return 2*(1-i)*i*t}function md(i,t){return i*i*t}function Vr(i,t,e,n){return dd(i,t)+pd(i,e)+md(i,n)}function gd(i,t){const e=1-i;return e*e*e*t}function _d(i,t){const e=1-i;return 3*e*e*i*t}function vd(i,t){return 3*(1-i)*i*i*t}function xd(i,t){return i*i*i*t}function Gr(i,t,e,n,r){return gd(i,t)+_d(i,e)+vd(i,n)+xd(i,r)}class Ah extends Wn{constructor(t=new yt,e=new yt,n=new yt,r=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new yt){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,r.x,s.x,o.x,a.x),Gr(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yd extends Wn{constructor(t=new P,e=new P,n=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new P){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,r.x,s.x,o.x,a.x),Gr(t,r.y,s.y,o.y,a.y),Gr(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ch extends Wn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Md extends Wn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rh extends Wn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Vr(t,r.x,s.x,o.x),Vr(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sd extends Wn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Vr(t,r.x,s.x,o.x),Vr(t,r.y,s.y,o.y),Vr(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ph extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(pc(a,l.x,c.x,h.x,u.x),pc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new yt().fromArray(r))}return this}}var Ya=Object.freeze({__proto__:null,ArcCurve:ud,CatmullRomCurve3:fd,CubicBezierCurve:Ah,CubicBezierCurve3:yd,EllipseCurve:xl,LineCurve:Ch,LineCurve3:Md,QuadraticBezierCurve:Rh,QuadraticBezierCurve3:Sd,SplineCurve:Ph});class Ed extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ya[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new Ya[r.type]().fromJSON(r))}return this}}class mc extends Ed{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ch(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new Rh(this.currentPoint.clone(),new yt(t,e),new yt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){const a=new Ah(this.currentPoint.clone(),new yt(t,e),new yt(n,r),new yt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ph(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,o,a,l),this}absellipse(t,e,n,r,s,o,a,l){const c=new xl(t,e,n,r,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ml extends mc{constructor(t){super(t),this.uuid=yr(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new mc().fromJSON(r))}return this}}function bd(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=Dh(i,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Rd(i,t,s,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let p=e;p<r;p+=e){const g=i[p],v=i[p+1];g<a&&(a=g),v<l&&(l=v),g>h&&(h=g),v>u&&(u=v)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Zr(s,o,e,a,l,c,0),o}function Dh(i,t,e,n,r){let s;if(r===kd(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=gc(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=gc(o/n|0,i[o],i[o+1],s);return s&&vr(s,s.next)&&(Jr(s),s=s.next),s}function Ii(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(vr(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zr(i,t,e,n,r,s,o){if(!i)return;!o&&s&&Ud(i,n,r,s);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?wd(i,n,r,s):Td(i)){t.push(l.i,i.i,c.i),Jr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ad(Ii(i),t),Zr(i,t,e,n,r,s,2)):o===2&&Cd(i,t,e,n,r,s):Zr(Ii(i),t,e,n,r,s,1);break}}}function Td(i){const t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;const r=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(r,s,o),u=Math.min(a,l,c),p=Math.max(r,s,o),g=Math.max(a,l,c);let v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=p&&v.y>=u&&v.y<=g&&zr(r,a,s,l,o,c,v.x,v.y)&&Ge(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function wd(i,t,e,n){const r=i.prev,s=i,o=i.next;if(Ge(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,p=o.y,g=Math.min(a,l,c),v=Math.min(h,u,p),y=Math.max(a,l,c),_=Math.max(h,u,p),m=qa(g,v,t,e,n),I=qa(y,_,t,e,n);let C=i.prevZ,E=i.nextZ;for(;C&&C.z>=m&&E&&E.z<=I;){if(C.x>=g&&C.x<=y&&C.y>=v&&C.y<=_&&C!==r&&C!==o&&zr(a,h,l,u,c,p,C.x,C.y)&&Ge(C.prev,C,C.next)>=0||(C=C.prevZ,E.x>=g&&E.x<=y&&E.y>=v&&E.y<=_&&E!==r&&E!==o&&zr(a,h,l,u,c,p,E.x,E.y)&&Ge(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;C&&C.z>=m;){if(C.x>=g&&C.x<=y&&C.y>=v&&C.y<=_&&C!==r&&C!==o&&zr(a,h,l,u,c,p,C.x,C.y)&&Ge(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;E&&E.z<=I;){if(E.x>=g&&E.x<=y&&E.y>=v&&E.y<=_&&E!==r&&E!==o&&zr(a,h,l,u,c,p,E.x,E.y)&&Ge(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Ad(i,t){let e=i;do{const n=e.prev,r=e.next.next;!vr(n,r)&&Ih(n,e,e.next,r)&&Kr(n,r)&&Kr(r,n)&&(t.push(n.i,e.i,r.i),Jr(e),Jr(e.next),e=i=r),e=e.next}while(e!==i);return Ii(e)}function Cd(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Od(o,a)){let l=Uh(o,a);o=Ii(o,o.next),l=Ii(l,l.next),Zr(o,t,e,n,r,s,0),Zr(l,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Rd(i,t,e,n){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,l=s<o-1?t[s+1]*n:i.length,c=Dh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Fd(c))}r.sort(Pd);for(let s=0;s<r.length;s++)e=Dd(r[s],e);return e}function Pd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Dd(i,t){const e=Ld(i,t);if(!e)return t;const n=Uh(e,i);return Ii(n,n.next),Ii(e,e.next)}function Ld(i,t){let e=t;const n=i.x,r=i.y;let s=-1/0,o;if(vr(i,e))return e;do{if(vr(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Lh(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){const u=Math.abs(r-e.y)/(n-e.x);Kr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Id(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Id(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function Ud(i,t,e,n){let r=i;do r.z===0&&(r.z=qa(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Nd(r)}function Nd(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function qa(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Fd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Lh(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function zr(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&Lh(i,t,e,n,r,s,o,a)}function Od(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Bd(i,t)&&(Kr(i,t)&&Kr(t,i)&&zd(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||vr(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function vr(i,t){return i.x===t.x&&i.y===t.y}function Ih(i,t,e,n){const r=Ns(Ge(i,t,e)),s=Ns(Ge(i,t,n)),o=Ns(Ge(e,n,i)),a=Ns(Ge(e,n,t));return!!(r!==s&&o!==a||r===0&&Us(i,e,t)||s===0&&Us(i,n,t)||o===0&&Us(e,i,n)||a===0&&Us(e,t,n))}function Us(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ns(i){return i>0?1:i<0?-1:0}function Bd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ih(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Kr(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function zd(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Uh(i,t){const e=ja(i.i,i.x,i.y),n=ja(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function gc(i,t,e,n){const r=ja(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ja(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kd(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Hd{static triangulate(t,e,n=2){return bd(t,e,n)}}class lr{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return lr.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];_c(t),vc(n,t);let o=t.length;e.forEach(_c);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,vc(n,e[l]);const a=Hd.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function _c(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class eo extends ke{constructor(t=new Ml([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new an(r,3)),this.setAttribute("uv",new an(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:g-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,I=e.UVGenerator!==void 0?e.UVGenerator:Vd;let C,E=!1,F,U,B,k;m&&(C=m.getSpacedPoints(h),E=!0,p=!1,F=m.computeFrenetFrames(h,!1),U=new P,B=new P,k=new P),p||(_=0,g=0,v=0,y=0);const b=a.extractPoints(c);let T=b.shape;const L=b.holes;if(!lr.isClockWise(T)){T=T.reverse();for(let ut=0,ct=L.length;ut<ct;ut++){const ot=L[ut];lr.isClockWise(ot)&&(L[ut]=ot.reverse())}}function q(ut){const ot=10000000000000001e-36;let at=ut[0];for(let Rt=1;Rt<=ut.length;Rt++){const _t=Rt%ut.length,At=ut[_t],ie=At.x-at.x,ee=At.y-at.y,A=ie*ie+ee*ee,x=Math.max(Math.abs(At.x),Math.abs(At.y),Math.abs(at.x),Math.abs(at.y)),Y=ot*x*x;if(A<=Y){ut.splice(_t,1),Rt--;continue}at=At}}q(T),L.forEach(q);const j=L.length,K=T;for(let ut=0;ut<j;ut++){const ct=L[ut];T=T.concat(ct)}function Q(ut,ct,ot){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(ct,ot)}const mt=T.length;function nt(ut,ct,ot){let at,Rt,_t;const At=ut.x-ct.x,ie=ut.y-ct.y,ee=ot.x-ut.x,A=ot.y-ut.y,x=At*At+ie*ie,Y=At*A-ie*ee;if(Math.abs(Y)>Number.EPSILON){const tt=Math.sqrt(x),lt=Math.sqrt(ee*ee+A*A),it=ct.x-ie/tt,Pt=ct.y+At/tt,Tt=ot.x-A/lt,Mt=ot.y+ee/lt,Yt=((Tt-it)*A-(Mt-Pt)*ee)/(At*A-ie*ee);at=it+At*Yt-ut.x,Rt=Pt+ie*Yt-ut.y;const ft=at*at+Rt*Rt;if(ft<=2)return new yt(at,Rt);_t=Math.sqrt(ft/2)}else{let tt=!1;At>Number.EPSILON?ee>Number.EPSILON&&(tt=!0):At<-Number.EPSILON?ee<-Number.EPSILON&&(tt=!0):Math.sign(ie)===Math.sign(A)&&(tt=!0),tt?(at=-ie,Rt=At,_t=Math.sqrt(x)):(at=At,Rt=ie,_t=Math.sqrt(x/2))}return new yt(at/_t,Rt/_t)}const wt=[];for(let ut=0,ct=K.length,ot=ct-1,at=ut+1;ut<ct;ut++,ot++,at++)ot===ct&&(ot=0),at===ct&&(at=0),wt[ut]=nt(K[ut],K[ot],K[at]);const Nt=[];let Gt,le=wt.concat();for(let ut=0,ct=j;ut<ct;ut++){const ot=L[ut];Gt=[];for(let at=0,Rt=ot.length,_t=Rt-1,At=at+1;at<Rt;at++,_t++,At++)_t===Rt&&(_t=0),At===Rt&&(At=0),Gt[at]=nt(ot[at],ot[_t],ot[At]);Nt.push(Gt),le=le.concat(Gt)}let ve;if(_===0)ve=lr.triangulateShape(K,L);else{const ut=[],ct=[];for(let ot=0;ot<_;ot++){const at=ot/_,Rt=g*Math.cos(at*Math.PI/2),_t=v*Math.sin(at*Math.PI/2)+y;for(let At=0,ie=K.length;At<ie;At++){const ee=Q(K[At],wt[At],_t);Zt(ee.x,ee.y,-Rt),at===0&&ut.push(ee)}for(let At=0,ie=j;At<ie;At++){const ee=L[At];Gt=Nt[At];const A=[];for(let x=0,Y=ee.length;x<Y;x++){const tt=Q(ee[x],Gt[x],_t);Zt(tt.x,tt.y,-Rt),at===0&&A.push(tt)}at===0&&ct.push(A)}}ve=lr.triangulateShape(ut,ct)}const be=ve.length,xe=v+y;for(let ut=0;ut<mt;ut++){const ct=p?Q(T[ut],le[ut],xe):T[ut];E?(B.copy(F.normals[0]).multiplyScalar(ct.x),U.copy(F.binormals[0]).multiplyScalar(ct.y),k.copy(C[0]).add(B).add(U),Zt(k.x,k.y,k.z)):Zt(ct.x,ct.y,0)}for(let ut=1;ut<=h;ut++)for(let ct=0;ct<mt;ct++){const ot=p?Q(T[ct],le[ct],xe):T[ct];E?(B.copy(F.normals[ut]).multiplyScalar(ot.x),U.copy(F.binormals[ut]).multiplyScalar(ot.y),k.copy(C[ut]).add(B).add(U),Zt(k.x,k.y,k.z)):Zt(ot.x,ot.y,u/h*ut)}for(let ut=_-1;ut>=0;ut--){const ct=ut/_,ot=g*Math.cos(ct*Math.PI/2),at=v*Math.sin(ct*Math.PI/2)+y;for(let Rt=0,_t=K.length;Rt<_t;Rt++){const At=Q(K[Rt],wt[Rt],at);Zt(At.x,At.y,u+ot)}for(let Rt=0,_t=L.length;Rt<_t;Rt++){const At=L[Rt];Gt=Nt[Rt];for(let ie=0,ee=At.length;ie<ee;ie++){const A=Q(At[ie],Gt[ie],at);E?Zt(A.x,A.y+C[h-1].y,C[h-1].x+ot):Zt(A.x,A.y,u+ot)}}}st(),pt();function st(){const ut=r.length/3;if(p){let ct=0,ot=mt*ct;for(let at=0;at<be;at++){const Rt=ve[at];$t(Rt[2]+ot,Rt[1]+ot,Rt[0]+ot)}ct=h+_*2,ot=mt*ct;for(let at=0;at<be;at++){const Rt=ve[at];$t(Rt[0]+ot,Rt[1]+ot,Rt[2]+ot)}}else{for(let ct=0;ct<be;ct++){const ot=ve[ct];$t(ot[2],ot[1],ot[0])}for(let ct=0;ct<be;ct++){const ot=ve[ct];$t(ot[0]+mt*h,ot[1]+mt*h,ot[2]+mt*h)}}n.addGroup(ut,r.length/3-ut,0)}function pt(){const ut=r.length/3;let ct=0;zt(K,ct),ct+=K.length;for(let ot=0,at=L.length;ot<at;ot++){const Rt=L[ot];zt(Rt,ct),ct+=Rt.length}n.addGroup(ut,r.length/3-ut,1)}function zt(ut,ct){let ot=ut.length;for(;--ot>=0;){const at=ot;let Rt=ot-1;Rt<0&&(Rt=ut.length-1);for(let _t=0,At=h+_*2;_t<At;_t++){const ie=mt*_t,ee=mt*(_t+1),A=ct+at+ie,x=ct+Rt+ie,Y=ct+Rt+ee,tt=ct+at+ee;pe(A,x,Y,tt)}}}function Zt(ut,ct,ot){l.push(ut),l.push(ct),l.push(ot)}function $t(ut,ct,ot){De(ut),De(ct),De(ot);const at=r.length/3,Rt=I.generateTopUV(n,r,at-3,at-2,at-1);D(Rt[0]),D(Rt[1]),D(Rt[2])}function pe(ut,ct,ot,at){De(ut),De(ct),De(at),De(ct),De(ot),De(at);const Rt=r.length/3,_t=I.generateSideWallUV(n,r,Rt-6,Rt-3,Rt-2,Rt-1);D(_t[0]),D(_t[1]),D(_t[3]),D(_t[1]),D(_t[2]),D(_t[3])}function De(ut){r.push(l[ut*3+0]),r.push(l[ut*3+1]),r.push(l[ut*3+2])}function D(ut){s.push(ut.x),s.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Gd(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Ya[r.type]().fromJSON(r)),new eo(n,t.options)}}const Vd={generateTopUV:function(i,t,e,n,r){const s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new yt(s,o),new yt(a,l),new yt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[r*3],g=t[r*3+1],v=t[r*3+2],y=t[s*3],_=t[s*3+1],m=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new yt(o,1-l),new yt(c,1-u),new yt(p,1-v),new yt(y,1-m)]:[new yt(a,1-l),new yt(h,1-u),new yt(g,1-v),new yt(_,1-m)]}};function Gd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class no extends ke{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=t/a,p=e/l,g=[],v=[],y=[],_=[];for(let m=0;m<h;m++){const I=m*p-o;for(let C=0;C<c;C++){const E=C*u-s;v.push(E,-I,0),y.push(0,0,1),_.push(C/a),_.push(1-m/l)}}for(let m=0;m<l;m++)for(let I=0;I<a;I++){const C=I+c*m,E=I+c*(m+1),F=I+1+c*(m+1),U=I+1+c*m;g.push(C,E,U),g.push(E,F,U)}this.setIndex(g),this.setAttribute("position",new an(v,3)),this.setAttribute("normal",new an(y,3)),this.setAttribute("uv",new an(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new no(t.width,t.height,t.widthSegments,t.heightSegments)}}class Za extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wd extends pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xd extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $d extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Sl extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Yd extends Sl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Vo=new we,xc=new P,yc=new P;class Nh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ml,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;xc.setFromMatrixPosition(t.matrixWorld),e.position.copy(xc),yc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yc),e.updateMatrixWorld(),Vo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Mc=new we,Or=new P,Go=new P;class qd extends Nh{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new Ne(2,1,1,1),new Ne(0,1,1,1),new Ne(3,1,1,1),new Ne(1,1,1,1),new Ne(3,0,1,1),new Ne(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Or.setFromMatrixPosition(t.matrixWorld),n.position.copy(Or),Go.copy(n.position),Go.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Go),n.updateMatrixWorld(),r.makeTranslation(-Or.x,-Or.y,-Or.z),Mc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc,n.coordinateSystem,n.reversedDepth)}}class jd extends Sl{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new qd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class El extends Mh{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Zd extends Nh{constructor(){super(new El(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sc extends Sl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Zd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Kd extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Ec=new we;class Jd{constructor(t,e,n=0,r=1/0){this.ray=new es(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new pl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ec.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ec),this}intersectObject(t,e=!0,n=[]){return Ka(t,this,n,e),n.sort(bc),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Ka(t[r],this,n,e);return n.sort(bc),n}}function bc(i,t){return i.distance-t.distance}function Ka(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)Ka(s[o],t,e,!0)}}class Ja{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=me(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(me(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Qd extends _l{constructor(t=10,e=10,n=4473924,r=8947848){n=new ge(n),r=new ge(r);const s=e/2,o=t/e,a=t/2,l=[],c=[];for(let p=0,g=0,v=-a;p<=e;p++,v+=o){l.push(-a,0,v,a,0,v),l.push(v,0,-a,v,0,a);const y=p===s?n:r;y.toArray(c,g),g+=3,y.toArray(c,g),g+=3,y.toArray(c,g),g+=3,y.toArray(c,g),g+=3}const h=new ke;h.setAttribute("position",new an(l,3)),h.setAttribute("color",new an(c,3));const u=new fr({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class tp extends Ui{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Tc(i,t,e,n){const r=ep(n);switch(e){case uh:return i*t;case ll:return i*t/r.components*r.byteLength;case cl:return i*t/r.components*r.byteLength;case dh:return i*t*2/r.components*r.byteLength;case hl:return i*t*2/r.components*r.byteLength;case fh:return i*t*3/r.components*r.byteLength;case Nn:return i*t*4/r.components*r.byteLength;case ul:return i*t*4/r.components*r.byteLength;case Vs:case Gs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ws:case Xs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case va:case ya:return Math.max(i,16)*Math.max(t,8)/4;case _a:case xa:return Math.max(i,8)*Math.max(t,8)/2;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Na:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Oa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ba:case za:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ha:case Va:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ga:case Wa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ep(i){switch(i){case Gn:case ah:return{byteLength:1,components:1};case Xr:case lh:case ts:return{byteLength:2,components:1};case ol:case al:return{byteLength:2,components:4};case Pi:case sl:case Hn:return{byteLength:4,components:1};case ch:case hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=il);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fh(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function np(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((g,v)=>g.start-v.start);let p=0;for(let g=1;g<u.length;g++){const v=u[p],y=u[g];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++p,u[p]=y)}u.length=p+1;for(let g=0,v=u.length;g<v;g++){const y=u[g];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rp=`#ifdef USE_ALPHAHASH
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
#endif`,sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cp=`#ifdef USE_AOMAP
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
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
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
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gp=`#ifdef USE_IRIDESCENCE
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
#endif`,_p=`#ifdef USE_BUMPMAP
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wp=`#define PI 3.141592653589793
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
} // validated`,Ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cp=`vec3 transformedNormal = objectNormal;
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
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Np=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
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
}`,Xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qp=`uniform bool receiveShadow;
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
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tm=`PhysicalMaterial material;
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
#endif`,em=`struct PhysicalMaterial {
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
}`,nm=`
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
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
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hm=`float getShadowMask() {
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,$m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,hg=`#define DISTANCE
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
}`,ug=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,_g=`uniform vec3 diffuse;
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
}`,vg=`#define LAMBERT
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
}`,xg=`#define LAMBERT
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
}`,yg=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,Eg=`#define NORMAL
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
}`,bg=`#define PHONG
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
}`,Tg=`#define PHONG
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
}`,wg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Rg=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Ig=`uniform vec3 color;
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
}`,Ug=`uniform float rotation;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:ip,alphahash_pars_fragment:rp,alphamap_fragment:sp,alphamap_pars_fragment:op,alphatest_fragment:ap,alphatest_pars_fragment:lp,aomap_fragment:cp,aomap_pars_fragment:hp,batching_pars_vertex:up,batching_vertex:fp,begin_vertex:dp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:_p,clipping_planes_fragment:vp,clipping_planes_pars_fragment:xp,clipping_planes_pars_vertex:yp,clipping_planes_vertex:Mp,color_fragment:Sp,color_pars_fragment:Ep,color_pars_vertex:bp,color_vertex:Tp,common:wp,cube_uv_reflection_fragment:Ap,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Rp,displacementmap_vertex:Pp,emissivemap_fragment:Dp,emissivemap_pars_fragment:Lp,colorspace_fragment:Ip,colorspace_pars_fragment:Up,envmap_fragment:Np,envmap_common_pars_fragment:Fp,envmap_pars_fragment:Op,envmap_pars_vertex:Bp,envmap_physical_pars_fragment:jp,envmap_vertex:zp,fog_vertex:kp,fog_pars_vertex:Hp,fog_fragment:Vp,fog_pars_fragment:Gp,gradientmap_pars_fragment:Wp,lightmap_pars_fragment:Xp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Yp,lights_pars_begin:qp,lights_toon_fragment:Zp,lights_toon_pars_fragment:Kp,lights_phong_fragment:Jp,lights_phong_pars_fragment:Qp,lights_physical_fragment:tm,lights_physical_pars_fragment:em,lights_fragment_begin:nm,lights_fragment_maps:im,lights_fragment_end:rm,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:om,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:lm,map_fragment:cm,map_pars_fragment:hm,map_particle_fragment:um,map_particle_pars_fragment:fm,metalnessmap_fragment:dm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:_m,morphtarget_pars_vertex:vm,morphtarget_vertex:xm,normal_fragment_begin:ym,normal_fragment_maps:Mm,normal_pars_fragment:Sm,normal_pars_vertex:Em,normal_vertex:bm,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Rm,opaque_fragment:Pm,packing:Dm,premultiplied_alpha_fragment:Lm,project_vertex:Im,dithering_fragment:Um,dithering_pars_fragment:Nm,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Om,shadowmap_pars_fragment:Bm,shadowmap_pars_vertex:zm,shadowmap_vertex:km,shadowmask_pars_fragment:Hm,skinbase_vertex:Vm,skinning_pars_vertex:Gm,skinning_vertex:Wm,skinnormal_vertex:Xm,specularmap_fragment:$m,specularmap_pars_fragment:Ym,tonemapping_fragment:qm,tonemapping_pars_fragment:jm,transmission_fragment:Zm,transmission_pars_fragment:Km,uv_pars_fragment:Jm,uv_pars_vertex:Qm,uv_vertex:tg,worldpos_vertex:eg,background_vert:ng,background_frag:ig,backgroundCube_vert:rg,backgroundCube_frag:sg,cube_vert:og,cube_frag:ag,depth_vert:lg,depth_frag:cg,distanceRGBA_vert:hg,distanceRGBA_frag:ug,equirect_vert:fg,equirect_frag:dg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:_g,meshlambert_vert:vg,meshlambert_frag:xg,meshmatcap_vert:yg,meshmatcap_frag:Mg,meshnormal_vert:Sg,meshnormal_frag:Eg,meshphong_vert:bg,meshphong_frag:Tg,meshphysical_vert:wg,meshphysical_frag:Ag,meshtoon_vert:Cg,meshtoon_frag:Rg,points_vert:Pg,points_frag:Dg,shadow_vert:Lg,shadow_frag:Ig,sprite_vert:Ug,sprite_frag:Ng},Ut={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},zn={basic:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ge(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:pn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:pn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ge(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:pn([Ut.points,Ut.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:pn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:pn([Ut.common,Ut.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:pn([Ut.sprite,Ut.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:pn([Ut.common,Ut.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:pn([Ut.lights,Ut.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};zn.physical={uniforms:pn([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const Fs={r:0,b:0,g:0},Si=new Fn,Fg=new we;function Og(i,t,e,n,r,s,o){const a=new ge(0);let l=s===!0?0:1,c,h,u=null,p=0,g=null;function v(C){let E=C.isScene===!0?C.background:null;return E&&E.isTexture&&(E=(C.backgroundBlurriness>0?e:t).get(E)),E}function y(C){let E=!1;const F=v(C);F===null?m(a,l):F&&F.isColor&&(m(F,1),E=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(C,E){const F=v(E);F&&(F.isCubeTexture||F.mapping===to)?(h===void 0&&(h=new $e(new Mr(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:_r(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,B,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Si.copy(E.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=F,h.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(Si)),h.material.toneMapped=Ee.getTransfer(F.colorSpace)!==Ie,(u!==F||p!==F.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,u=F,p=F.version,g=i.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null)):F&&F.isTexture&&(c===void 0&&(c=new $e(new no(2,2),new di({name:"BackgroundMaterial",uniforms:_r(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=F,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(F.colorSpace)!==Ie,F.matrixAutoUpdate===!0&&F.updateMatrix(),c.material.uniforms.uvTransform.value.copy(F.matrix),(u!==F||p!==F.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,u=F,p=F.version,g=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function m(C,E){C.getRGB(Fs,yh(i)),n.buffers.color.setClear(Fs.r,Fs.g,Fs.b,E,o)}function I(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(C,E=1){a.set(C),l=E,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,m(a,l)},render:y,addToRenderList:_,dispose:I}}function Bg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null);let s=r,o=!1;function a(T,L,W,q,j){let K=!1;const Q=u(q,W,L);s!==Q&&(s=Q,c(s.object)),K=g(T,q,W,j),K&&v(T,q,W,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,E(T,L,W,q),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,L,W){const q=W.wireframe===!0;let j=n[T.id];j===void 0&&(j={},n[T.id]=j);let K=j[L.id];K===void 0&&(K={},j[L.id]=K);let Q=K[q];return Q===void 0&&(Q=p(l()),K[q]=Q),Q}function p(T){const L=[],W=[],q=[];for(let j=0;j<e;j++)L[j]=0,W[j]=0,q[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:W,attributeDivisors:q,object:T,attributes:{},index:null}}function g(T,L,W,q){const j=s.attributes,K=L.attributes;let Q=0;const mt=W.getAttributes();for(const nt in mt)if(mt[nt].location>=0){const Nt=j[nt];let Gt=K[nt];if(Gt===void 0&&(nt==="instanceMatrix"&&T.instanceMatrix&&(Gt=T.instanceMatrix),nt==="instanceColor"&&T.instanceColor&&(Gt=T.instanceColor)),Nt===void 0||Nt.attribute!==Gt||Gt&&Nt.data!==Gt.data)return!0;Q++}return s.attributesNum!==Q||s.index!==q}function v(T,L,W,q){const j={},K=L.attributes;let Q=0;const mt=W.getAttributes();for(const nt in mt)if(mt[nt].location>=0){let Nt=K[nt];Nt===void 0&&(nt==="instanceMatrix"&&T.instanceMatrix&&(Nt=T.instanceMatrix),nt==="instanceColor"&&T.instanceColor&&(Nt=T.instanceColor));const Gt={};Gt.attribute=Nt,Nt&&Nt.data&&(Gt.data=Nt.data),j[nt]=Gt,Q++}s.attributes=j,s.attributesNum=Q,s.index=q}function y(){const T=s.newAttributes;for(let L=0,W=T.length;L<W;L++)T[L]=0}function _(T){m(T,0)}function m(T,L){const W=s.newAttributes,q=s.enabledAttributes,j=s.attributeDivisors;W[T]=1,q[T]===0&&(i.enableVertexAttribArray(T),q[T]=1),j[T]!==L&&(i.vertexAttribDivisor(T,L),j[T]=L)}function I(){const T=s.newAttributes,L=s.enabledAttributes;for(let W=0,q=L.length;W<q;W++)L[W]!==T[W]&&(i.disableVertexAttribArray(W),L[W]=0)}function C(T,L,W,q,j,K,Q){Q===!0?i.vertexAttribIPointer(T,L,W,j,K):i.vertexAttribPointer(T,L,W,q,j,K)}function E(T,L,W,q){y();const j=q.attributes,K=W.getAttributes(),Q=L.defaultAttributeValues;for(const mt in K){const nt=K[mt];if(nt.location>=0){let wt=j[mt];if(wt===void 0&&(mt==="instanceMatrix"&&T.instanceMatrix&&(wt=T.instanceMatrix),mt==="instanceColor"&&T.instanceColor&&(wt=T.instanceColor)),wt!==void 0){const Nt=wt.normalized,Gt=wt.itemSize,le=t.get(wt);if(le===void 0)continue;const ve=le.buffer,be=le.type,xe=le.bytesPerElement,st=be===i.INT||be===i.UNSIGNED_INT||wt.gpuType===sl;if(wt.isInterleavedBufferAttribute){const pt=wt.data,zt=pt.stride,Zt=wt.offset;if(pt.isInstancedInterleavedBuffer){for(let $t=0;$t<nt.locationSize;$t++)m(nt.location+$t,pt.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let $t=0;$t<nt.locationSize;$t++)_(nt.location+$t);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let $t=0;$t<nt.locationSize;$t++)C(nt.location+$t,Gt/nt.locationSize,be,Nt,zt*xe,(Zt+Gt/nt.locationSize*$t)*xe,st)}else{if(wt.isInstancedBufferAttribute){for(let pt=0;pt<nt.locationSize;pt++)m(nt.location+pt,wt.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let pt=0;pt<nt.locationSize;pt++)_(nt.location+pt);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let pt=0;pt<nt.locationSize;pt++)C(nt.location+pt,Gt/nt.locationSize,be,Nt,Gt*xe,Gt/nt.locationSize*pt*xe,st)}}else if(Q!==void 0){const Nt=Q[mt];if(Nt!==void 0)switch(Nt.length){case 2:i.vertexAttrib2fv(nt.location,Nt);break;case 3:i.vertexAttrib3fv(nt.location,Nt);break;case 4:i.vertexAttrib4fv(nt.location,Nt);break;default:i.vertexAttrib1fv(nt.location,Nt)}}}}I()}function F(){k();for(const T in n){const L=n[T];for(const W in L){const q=L[W];for(const j in q)h(q[j].object),delete q[j];delete L[W]}delete n[T]}}function U(T){if(n[T.id]===void 0)return;const L=n[T.id];for(const W in L){const q=L[W];for(const j in q)h(q[j].object),delete q[j];delete L[W]}delete n[T.id]}function B(T){for(const L in n){const W=n[L];if(W[T.id]===void 0)continue;const q=W[T.id];for(const j in q)h(q[j].object),delete q[j];delete W[T.id]}}function k(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:k,resetDefaultState:b,dispose:F,releaseStatesOfGeometry:U,releaseStatesOfProgram:B,initAttributes:y,enableAttribute:_,disableUnusedAttributes:I}}function zg(i,t,e){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v];e.update(g,n,1)}function l(c,h,u,p){if(u===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let v=0;v<c.length;v++)o(c[v],h[v],p[v]);else{g.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let v=0;for(let y=0;y<u;y++)v+=h[y]*p[y];e.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function kg(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const B=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(B){return!(B!==Nn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){const k=B===ts&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==Gn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==Hn&&!k)}function l(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=v>0,U=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:I,maxVaryings:C,maxFragmentUniforms:E,vertexTextures:F,maxSamples:U}}function Hg(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new Qn,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const g=u.length!==0||p||n!==0||r;return r=p,n=u.length,g},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,g){const v=u.clippingPlanes,y=u.clipIntersection,_=u.clipShadows,m=i.get(u);if(!r||v===null||v.length===0||s&&!_)s?h(null):c();else{const I=s?0:n,C=I*4;let E=m.clippingState||null;l.value=E,E=h(v,p,C,g);for(let F=0;F!==C;++F)E[F]=e[F];m.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=I}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,g,v){const y=u!==null?u.length:0;let _=null;if(y!==0){if(_=l.value,v!==!0||_===null){const m=g+y*4,I=p.matrixWorldInverse;a.getNormalMatrix(I),(_===null||_.length<m)&&(_=new Float32Array(m));for(let C=0,E=g;C!==y;++C,E+=4)o.copy(u[C]).applyMatrix4(I,a),o.normal.toArray(_,E),_[E+3]=o.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,_}}function Vg(i){let t=new WeakMap;function e(o,a){return a===da?o.mapping=pr:a===pa&&(o.mapping=mr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===da||a===pa)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new td(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const cr=4,wc=[.125,.215,.35,.446,.526,.582],wi=20,Wo=new El,Ac=new ge;let Xo=null,$o=0,Yo=0,qo=!1;const bi=(1+Math.sqrt(5))/2,ir=1/bi,Cc=[new P(-bi,ir,0),new P(bi,ir,0),new P(-ir,0,bi),new P(ir,0,bi),new P(0,bi,-ir),new P(0,bi,ir),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Gg=new P;class Qa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=Gg}=s;Xo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Yo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xo,$o,Yo),this._renderer.xr.enabled=qo,t.scissorTest=!1,Os(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pr||t.mapping===mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Yo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:ts,format:Nn,colorSpace:gr,depthBuffer:!1},r=Rc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wg(s)),this._blurMaterial=Xg(s,t,e)}return r}_compileMaterial(t){const e=new $e(this._lodPlanes[0],t);this._renderer.compile(e,Wo)}_sceneToCubeUV(t,e,n,r,s){const l=new Tn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,g=u.toneMapping;u.getClearColor(Ac),u.toneMapping=ui,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const y=new Ks({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),_=new $e(new Mr,y);let m=!1;const I=t.background;I?I.isColor&&(y.color.copy(I),t.background=null,m=!0):(y.color.copy(Ac),m=!0);for(let C=0;C<6;C++){const E=C%3;E===0?(l.up.set(0,c[C],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[C],s.y,s.z)):E===1?(l.up.set(0,0,c[C]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[C],s.z)):(l.up.set(0,c[C],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[C]));const F=this._cubeSize;Os(r,E*F,C>2?F:0,F,F),u.setRenderTarget(r),m&&u.render(_,l),u.render(t,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=g,u.autoClear=p,t.background=I}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===pr||t.mapping===mr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pc());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Os(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Wo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Cc[(r-s-1)%Cc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new $e(this._lodPlanes[r],c),p=c.uniforms,g=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*wi-1),y=s/v,_=isFinite(s)?1+Math.floor(h*y):wi;_>wi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${wi}`);const m=[];let I=0;for(let B=0;B<wi;++B){const k=B/y,b=Math.exp(-k*k/2);m.push(b),B===0?I+=b:B<_&&(I+=2*b)}for(let B=0;B<m.length;B++)m[B]=m[B]/I;p.envMap.value=t.texture,p.samples.value=_,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:C}=this;p.dTheta.value=v,p.mipInt.value=C-n;const E=this._sizeLods[r],F=3*E*(r>C-cr?r-C+cr:0),U=4*(this._cubeSize-E);Os(e,F,U,3*E,2*E),l.setRenderTarget(e),l.render(u,Wo)}}function Wg(i){const t=[],e=[],n=[];let r=i;const s=i-cr+1+wc.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>i-cr?l=wc[o-i+cr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],g=6,v=6,y=3,_=2,m=1,I=new Float32Array(y*v*g),C=new Float32Array(_*v*g),E=new Float32Array(m*v*g);for(let U=0;U<g;U++){const B=U%3*2/3-1,k=U>2?0:-1,b=[B,k,0,B+2/3,k,0,B+2/3,k+1,0,B,k,0,B+2/3,k+1,0,B,k+1,0];I.set(b,y*v*U),C.set(p,_*v*U);const T=[U,U,U,U,U,U];E.set(T,m*v*U)}const F=new ke;F.setAttribute("position",new fn(I,y)),F.setAttribute("uv",new fn(C,_)),F.setAttribute("faceIndex",new fn(E,m)),t.push(F),r>cr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Rc(i,t,e){const n=new Li(i,t,e);return n.texture.mapping=to,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Os(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Xg(i,t,e){const n=new Float32Array(wi),r=new P(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:bl(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Pc(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bl(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Dc(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function bl(){return`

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
	`}function $g(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===da||l===pa,h=l===pr||l===mr;if(c||h){let u=t.get(a);const p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Qa(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const g=a.image;return c&&g&&g.height>0||h&&g&&r(g)?(e===null&&(e=new Qa(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Yg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&jr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function qg(i,t,e,n){const r={},s=new WeakMap;function o(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const v in p.attributes)t.remove(p.attributes[v]);p.removeEventListener("dispose",o),delete r[p.id];const g=s.get(p);g&&(t.remove(g),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,e.memory.geometries++),p}function l(u){const p=u.attributes;for(const g in p)t.update(p[g],i.ARRAY_BUFFER)}function c(u){const p=[],g=u.index,v=u.attributes.position;let y=0;if(g!==null){const I=g.array;y=g.version;for(let C=0,E=I.length;C<E;C+=3){const F=I[C+0],U=I[C+1],B=I[C+2];p.push(F,U,U,B,B,F)}}else if(v!==void 0){const I=v.array;y=v.version;for(let C=0,E=I.length/3-1;C<E;C+=3){const F=C+0,U=C+1,B=C+2;p.push(F,U,U,B,B,F)}}else return;const _=new(mh(p)?xh:vh)(p,1);_.version=y;const m=s.get(u);m&&t.remove(m),s.set(u,_)}function h(u){const p=s.get(u);if(p){const g=u.index;g!==null&&p.version<g.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function jg(i,t,e){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,g){i.drawElements(n,g,s,p*o),e.update(g,n,1)}function c(p,g,v){v!==0&&(i.drawElementsInstanced(n,g,s,p*o,v),e.update(g,n,v))}function h(p,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,s,p,0,v);let _=0;for(let m=0;m<v;m++)_+=g[m];e.update(_,n,1)}function u(p,g,v,y){if(v===0)return;const _=t.get("WEBGL_multi_draw");if(_===null)for(let m=0;m<p.length;m++)c(p[m]/o,g[m],y[m]);else{_.multiDrawElementsInstancedWEBGL(n,g,0,s,p,0,y,0,v);let m=0;for(let I=0;I<v;I++)m+=g[I]*y[I];e.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Zg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Kg(i,t,e){const n=new WeakMap,r=new Ne;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let p=n.get(a);if(p===void 0||p.count!==u){let b=function(){B.dispose(),n.delete(a),a.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],I=a.morphAttributes.color||[];let C=0;g===!0&&(C=1),v===!0&&(C=2),y===!0&&(C=3);let E=a.attributes.position.count*C,F=1;E>t.maxTextureSize&&(F=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const U=new Float32Array(E*F*4*u),B=new gh(U,E,F,u);B.type=Hn,B.needsUpdate=!0;const k=C*4;for(let T=0;T<u;T++){const L=_[T],W=m[T],q=I[T],j=E*F*4*T;for(let K=0;K<L.count;K++){const Q=K*k;g===!0&&(r.fromBufferAttribute(L,K),U[j+Q+0]=r.x,U[j+Q+1]=r.y,U[j+Q+2]=r.z,U[j+Q+3]=0),v===!0&&(r.fromBufferAttribute(W,K),U[j+Q+4]=r.x,U[j+Q+5]=r.y,U[j+Q+6]=r.z,U[j+Q+7]=0),y===!0&&(r.fromBufferAttribute(q,K),U[j+Q+8]=r.x,U[j+Q+9]=r.y,U[j+Q+10]=r.z,U[j+Q+11]=q.itemSize===4?r.w:1)}}p={count:u,texture:B,size:new yt(E,F)},n.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let y=0;y<c.length;y++)g+=c[y];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function Jg(i,t,e,n){let r=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return u}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const Oh=new gn,Lc=new Th(1,1),Bh=new gh,zh=new Of,kh=new Sh,Ic=[],Uc=[],Nc=new Float32Array(16),Fc=new Float32Array(9),Oc=new Float32Array(4);function Sr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Ic[r];if(s===void 0&&(s=new Float32Array(r),Ic[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function io(i,t){let e=Uc[t];e===void 0&&(e=new Int32Array(t),Uc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function t_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function e_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function n_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function i_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;Oc.set(n),i.uniformMatrix2fv(this.addr,!1,Oc),Je(e,n)}}function r_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;Fc.set(n),i.uniformMatrix3fv(this.addr,!1,Fc),Je(e,n)}}function s_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;Nc.set(n),i.uniformMatrix4fv(this.addr,!1,Nc),Je(e,n)}}function o_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function a_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function l_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function c_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function h_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function u_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function f_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function d_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function p_(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Lc.compareFunction=ph,s=Lc):s=Oh,e.setTexture2D(t||s,r)}function m_(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||zh,r)}function g_(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||kh,r)}function __(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Bh,r)}function v_(i){switch(i){case 5126:return Qg;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return r_;case 35676:return s_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return f_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return __}}function x_(i,t){i.uniform1fv(this.addr,t)}function y_(i,t){const e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}function M_(i,t){const e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}function S_(i,t){const e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}function E_(i,t){const e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function b_(i,t){const e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function T_(i,t){const e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function w_(i,t){i.uniform1iv(this.addr,t)}function A_(i,t){i.uniform2iv(this.addr,t)}function C_(i,t){i.uniform3iv(this.addr,t)}function R_(i,t){i.uniform4iv(this.addr,t)}function P_(i,t){i.uniform1uiv(this.addr,t)}function D_(i,t){i.uniform2uiv(this.addr,t)}function L_(i,t){i.uniform3uiv(this.addr,t)}function I_(i,t){i.uniform4uiv(this.addr,t)}function U_(i,t,e){const n=this.cache,r=t.length,s=io(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Oh,s[o])}function N_(i,t,e){const n=this.cache,r=t.length,s=io(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||zh,s[o])}function F_(i,t,e){const n=this.cache,r=t.length,s=io(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||kh,s[o])}function O_(i,t,e){const n=this.cache,r=t.length,s=io(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),Je(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Bh,s[o])}function B_(i){switch(i){case 5126:return x_;case 35664:return y_;case 35665:return M_;case 35666:return S_;case 35674:return E_;case 35675:return b_;case 35676:return T_;case 5124:case 35670:return w_;case 35667:case 35671:return A_;case 35668:case 35672:return C_;case 35669:case 35673:return R_;case 5125:return P_;case 36294:return D_;case 36295:return L_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}class z_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=v_(e.type)}}class k_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B_(e.type)}}class H_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const jo=/(\w+)(\])?(\[|\.)?/g;function Bc(i,t){i.seq.push(t),i.map[t.id]=t}function V_(i,t,e){const n=i.name,r=n.length;for(jo.lastIndex=0;;){const s=jo.exec(n),o=jo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Bc(e,c===void 0?new z_(a,i,t):new k_(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new H_(a),Bc(e,u)),e=u}}}class $s{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);V_(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function zc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const G_=37297;let W_=0;function X_(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const kc=new ue;function $_(i){Ee._getMatrix(kc,Ee.workingColorSpace,i);const t=`mat3( ${kc.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case qs:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+X_(i.getShaderSource(t),a)}else return s}function Y_(i,t){const e=$_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function q_(i,t){let e;switch(t){case uf:e="Linear";break;case ff:e="Reinhard";break;case df:e="Cineon";break;case sh:e="ACESFilmic";break;case mf:e="AgX";break;case gf:e="Neutral";break;case pf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Bs=new P;function j_(){Ee.getLuminanceCoefficients(Bs);const i=Bs.x.toFixed(4),t=Bs.y.toFixed(4),e=Bs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function K_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function J_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function kr(i){return i!==""}function Vc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(i){return i.replace(Q_,ev)}const tv=new Map;function ev(i,t){let e=de[t];if(e===void 0){const n=tv.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tl(e)}const nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(i){return i.replace(nv,iv)}function iv(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function rv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function sv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pr:case mr:t="ENVMAP_TYPE_CUBE";break;case to:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ov(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case mr:t="ENVMAP_MODE_REFRACTION";break}return t}function av(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rl:t="ENVMAP_BLENDING_MULTIPLY";break;case cf:t="ENVMAP_BLENDING_MIX";break;case hf:t="ENVMAP_BLENDING_ADD";break}return t}function lv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function cv(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=rv(e),c=sv(e),h=ov(e),u=av(e),p=lv(e),g=Z_(e),v=K_(s),y=r.createProgram();let _,m,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(kr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(kr).join(`
`),m.length>0&&(m+=`
`)):(_=[Xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),m=[Xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?de.tonemapping_pars_fragment:"",e.toneMapping!==ui?q_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Y_("linearToOutputTexel",e.outputColorSpace),j_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),o=tl(o),o=Vc(o,e),o=Gc(o,e),a=tl(a),a=Vc(a,e),a=Gc(a,e),o=Wc(o),a=Wc(a),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,_=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const C=I+_+o,E=I+m+a,F=zc(r,r.VERTEX_SHADER,C),U=zc(r,r.FRAGMENT_SHADER,E);r.attachShader(y,F),r.attachShader(y,U),e.index0AttributeName!==void 0?r.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function B(L){if(i.debug.checkShaderErrors){const W=r.getProgramInfoLog(y)||"",q=r.getShaderInfoLog(F)||"",j=r.getShaderInfoLog(U)||"",K=W.trim(),Q=q.trim(),mt=j.trim();let nt=!0,wt=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,F,U);else{const Nt=Hc(r,F,"vertex"),Gt=Hc(r,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+K+`
`+Nt+`
`+Gt)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(Q===""||mt==="")&&(wt=!1);wt&&(L.diagnostics={runnable:nt,programLog:K,vertexShader:{log:Q,prefix:_},fragmentShader:{log:mt,prefix:m}})}r.deleteShader(F),r.deleteShader(U),k=new $s(r,y),b=J_(r,y)}let k;this.getUniforms=function(){return k===void 0&&B(this),k};let b;this.getAttributes=function(){return b===void 0&&B(this),b};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(y,G_)),T},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W_++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=F,this.fragmentShader=U,this}let hv=0;class uv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new fv(t),e.set(t,n)),n}}class fv{constructor(t){this.id=hv++,this.code=t,this.usedTimes=0}}function dv(i,t,e,n,r,s,o){const a=new pl,l=new uv,c=new Set,h=[],u=r.logarithmicDepthBuffer,p=r.vertexTextures;let g=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return c.add(b),b===0?"uv":`uv${b}`}function _(b,T,L,W,q){const j=W.fog,K=q.geometry,Q=b.isMeshStandardMaterial?W.environment:null,mt=(b.isMeshStandardMaterial?e:t).get(b.envMap||Q),nt=mt&&mt.mapping===to?mt.image.height:null,wt=v[b.type];b.precision!==null&&(g=r.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));const Nt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Gt=Nt!==void 0?Nt.length:0;let le=0;K.morphAttributes.position!==void 0&&(le=1),K.morphAttributes.normal!==void 0&&(le=2),K.morphAttributes.color!==void 0&&(le=3);let ve,be,xe,st;if(wt){const Me=zn[wt];ve=Me.vertexShader,be=Me.fragmentShader}else ve=b.vertexShader,be=b.fragmentShader,l.update(b),xe=l.getVertexShaderID(b),st=l.getFragmentShaderID(b);const pt=i.getRenderTarget(),zt=i.state.buffers.depth.getReversed(),Zt=q.isInstancedMesh===!0,$t=q.isBatchedMesh===!0,pe=!!b.map,De=!!b.matcap,D=!!mt,ut=!!b.aoMap,ct=!!b.lightMap,ot=!!b.bumpMap,at=!!b.normalMap,Rt=!!b.displacementMap,_t=!!b.emissiveMap,At=!!b.metalnessMap,ie=!!b.roughnessMap,ee=b.anisotropy>0,A=b.clearcoat>0,x=b.dispersion>0,Y=b.iridescence>0,tt=b.sheen>0,lt=b.transmission>0,it=ee&&!!b.anisotropyMap,Pt=A&&!!b.clearcoatMap,Tt=A&&!!b.clearcoatNormalMap,Mt=A&&!!b.clearcoatRoughnessMap,Yt=Y&&!!b.iridescenceMap,ft=Y&&!!b.iridescenceThicknessMap,Ft=tt&&!!b.sheenColorMap,ne=tt&&!!b.sheenRoughnessMap,jt=!!b.specularMap,Lt=!!b.specularColorMap,ae=!!b.specularIntensityMap,z=lt&&!!b.transmissionMap,Et=lt&&!!b.thicknessMap,Dt=!!b.gradientMap,Ht=!!b.alphaMap,vt=b.alphaTest>0,ht=!!b.alphaHash,Wt=!!b.extensions;let oe=ui;b.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(oe=i.toneMapping);const Re={shaderID:wt,shaderType:b.type,shaderName:b.name,vertexShader:ve,fragmentShader:be,defines:b.defines,customVertexShaderID:xe,customFragmentShaderID:st,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:$t,batchingColor:$t&&q._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&q.instanceColor!==null,instancingMorph:Zt&&q.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:gr,alphaToCoverage:!!b.alphaToCoverage,map:pe,matcap:De,envMap:D,envMapMode:D&&mt.mapping,envMapCubeUVHeight:nt,aoMap:ut,lightMap:ct,bumpMap:ot,normalMap:at,displacementMap:p&&Rt,emissiveMap:_t,normalMapObjectSpace:at&&b.normalMapType===yf,normalMapTangentSpace:at&&b.normalMapType===fl,metalnessMap:At,roughnessMap:ie,anisotropy:ee,anisotropyMap:it,clearcoat:A,clearcoatMap:Pt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Mt,dispersion:x,iridescence:Y,iridescenceMap:Yt,iridescenceThicknessMap:ft,sheen:tt,sheenColorMap:Ft,sheenRoughnessMap:ne,specularMap:jt,specularColorMap:Lt,specularIntensityMap:ae,transmission:lt,transmissionMap:z,thicknessMap:Et,gradientMap:Dt,opaque:b.transparent===!1&&b.blending===hr&&b.alphaToCoverage===!1,alphaMap:Ht,alphaTest:vt,alphaHash:ht,combine:b.combine,mapUv:pe&&y(b.map.channel),aoMapUv:ut&&y(b.aoMap.channel),lightMapUv:ct&&y(b.lightMap.channel),bumpMapUv:ot&&y(b.bumpMap.channel),normalMapUv:at&&y(b.normalMap.channel),displacementMapUv:Rt&&y(b.displacementMap.channel),emissiveMapUv:_t&&y(b.emissiveMap.channel),metalnessMapUv:At&&y(b.metalnessMap.channel),roughnessMapUv:ie&&y(b.roughnessMap.channel),anisotropyMapUv:it&&y(b.anisotropyMap.channel),clearcoatMapUv:Pt&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:ne&&y(b.sheenRoughnessMap.channel),specularMapUv:jt&&y(b.specularMap.channel),specularColorMapUv:Lt&&y(b.specularColorMap.channel),specularIntensityMapUv:ae&&y(b.specularIntensityMap.channel),transmissionMapUv:z&&y(b.transmissionMap.channel),thicknessMapUv:Et&&y(b.thicknessMap.channel),alphaMapUv:Ht&&y(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(at||ee),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!K.attributes.uv&&(pe||Ht),fog:!!j,useFog:b.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:zt,skinning:q.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Gt,morphTextureStride:le,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:pe&&b.map.isVideoTexture===!0&&Ee.getTransfer(b.map.colorSpace)===Ie,decodeVideoTextureEmissive:_t&&b.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(b.emissiveMap.colorSpace)===Ie,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Pn,flipSided:b.side===mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Wt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&b.extensions.multiDraw===!0||$t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function m(b){const T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)T.push(L),T.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(I(T,b),C(T,b),T.push(i.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function I(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function C(b,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),b.push(a.mask)}function E(b){const T=v[b.type];let L;if(T){const W=zn[T];L=Zf.clone(W.uniforms)}else L=b.uniforms;return L}function F(b,T){let L;for(let W=0,q=h.length;W<q;W++){const j=h[W];if(j.cacheKey===T){L=j,++L.usedTimes;break}}return L===void 0&&(L=new cv(i,T,b,s),h.push(L)),L}function U(b){if(--b.usedTimes===0){const T=h.indexOf(b);h[T]=h[h.length-1],h.pop(),b.destroy()}}function B(b){l.remove(b)}function k(){l.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:E,acquireProgram:F,releaseProgram:U,releaseShaderCache:B,programs:h,dispose:k}}function pv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function mv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $c(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yc(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(u,p,g,v,y,_){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:p,material:g,groupOrder:v,renderOrder:u.renderOrder,z:y,group:_},i[t]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=g,m.groupOrder=v,m.renderOrder=u.renderOrder,m.z=y,m.group=_),t++,m}function a(u,p,g,v,y,_){const m=o(u,p,g,v,y,_);g.transmission>0?n.push(m):g.transparent===!0?r.push(m):e.push(m)}function l(u,p,g,v,y,_){const m=o(u,p,g,v,y,_);g.transmission>0?n.unshift(m):g.transparent===!0?r.unshift(m):e.unshift(m)}function c(u,p){e.length>1&&e.sort(u||mv),n.length>1&&n.sort(p||$c),r.length>1&&r.sort(p||$c)}function h(){for(let u=t,p=i.length;u<p;u++){const g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function gv(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new Yc,i.set(n,[o])):r>=s.length?(o=new Yc,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function _v(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new ge};break;case"SpotLight":e={position:new P,direction:new P,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function vv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let xv=0;function yv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mv(i){const t=new _v,e=vv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const r=new P,s=new we,o=new we;function a(c){let h=0,u=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let g=0,v=0,y=0,_=0,m=0,I=0,C=0,E=0,F=0,U=0,B=0;c.sort(yv);for(let b=0,T=c.length;b<T;b++){const L=c[b],W=L.color,q=L.intensity,j=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=W.r*q,u+=W.g*q,p+=W.b*q;else if(L.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(L.sh.coefficients[Q],q);B++}else if(L.isDirectionalLight){const Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const mt=L.shadow,nt=e.get(L);nt.shadowIntensity=mt.intensity,nt.shadowBias=mt.bias,nt.shadowNormalBias=mt.normalBias,nt.shadowRadius=mt.radius,nt.shadowMapSize=mt.mapSize,n.directionalShadow[g]=nt,n.directionalShadowMap[g]=K,n.directionalShadowMatrix[g]=L.shadow.matrix,I++}n.directional[g]=Q,g++}else if(L.isSpotLight){const Q=t.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(W).multiplyScalar(q),Q.distance=j,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[y]=Q;const mt=L.shadow;if(L.map&&(n.spotLightMap[F]=L.map,F++,mt.updateMatrices(L),L.castShadow&&U++),n.spotLightMatrix[y]=mt.matrix,L.castShadow){const nt=e.get(L);nt.shadowIntensity=mt.intensity,nt.shadowBias=mt.bias,nt.shadowNormalBias=mt.normalBias,nt.shadowRadius=mt.radius,nt.shadowMapSize=mt.mapSize,n.spotShadow[y]=nt,n.spotShadowMap[y]=K,E++}y++}else if(L.isRectAreaLight){const Q=t.get(L);Q.color.copy(W).multiplyScalar(q),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[_]=Q,_++}else if(L.isPointLight){const Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){const mt=L.shadow,nt=e.get(L);nt.shadowIntensity=mt.intensity,nt.shadowBias=mt.bias,nt.shadowNormalBias=mt.normalBias,nt.shadowRadius=mt.radius,nt.shadowMapSize=mt.mapSize,nt.shadowCameraNear=mt.camera.near,nt.shadowCameraFar=mt.camera.far,n.pointShadow[v]=nt,n.pointShadowMap[v]=K,n.pointShadowMatrix[v]=L.shadow.matrix,C++}n.point[v]=Q,v++}else if(L.isHemisphereLight){const Q=t.get(L);Q.skyColor.copy(L.color).multiplyScalar(q),Q.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[m]=Q,m++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;const k=n.hash;(k.directionalLength!==g||k.pointLength!==v||k.spotLength!==y||k.rectAreaLength!==_||k.hemiLength!==m||k.numDirectionalShadows!==I||k.numPointShadows!==C||k.numSpotShadows!==E||k.numSpotMaps!==F||k.numLightProbes!==B)&&(n.directional.length=g,n.spot.length=y,n.rectArea.length=_,n.point.length=v,n.hemi.length=m,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=E+F-U,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=B,k.directionalLength=g,k.pointLength=v,k.spotLength=y,k.rectAreaLength=_,k.hemiLength=m,k.numDirectionalShadows=I,k.numPointShadows=C,k.numSpotShadows=E,k.numSpotMaps=F,k.numLightProbes=B,n.version=xv++)}function l(c,h){let u=0,p=0,g=0,v=0,y=0;const _=h.matrixWorldInverse;for(let m=0,I=c.length;m<I;m++){const C=c[m];if(C.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(_),u++}else if(C.isSpotLight){const E=n.spot[g];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(_),g++}else if(C.isRectAreaLight){const E=n.rectArea[v];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(_),o.identity(),s.copy(C.matrixWorld),s.premultiply(_),o.extractRotation(s),E.halfWidth.set(C.width*.5,0,0),E.halfHeight.set(0,C.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(C.isPointLight){const E=n.point[p];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(_),p++}else if(C.isHemisphereLight){const E=n.hemi[y];E.direction.setFromMatrixPosition(C.matrixWorld),E.direction.transformDirection(_),y++}}}return{setup:a,setupView:l,state:n}}function qc(i){const t=new Mv(i),e=[],n=[];function r(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Sv(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new qc(i),t.set(r,[a])):s>=o.length?(a=new qc(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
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
}`;function Tv(i,t,e){let n=new ml;const r=new yt,s=new yt,o=new Ne,a=new Xd({depthPacking:xf}),l=new $d,c={},h=e.maxTextureSize,u={[fi]:mn,[mn]:fi,[Pn]:Pn},p=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Ev,fragmentShader:bv}),g=p.clone();g.defines.HORIZONTAL_PASS=1;const v=new ke;v.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new $e(v,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rh;let m=this.type;this.render=function(U,B,k){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||U.length===0)return;const b=i.getRenderTarget(),T=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),W=i.state;W.setBlending(hi),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const q=m!==Jn&&this.type===Jn,j=m===Jn&&this.type!==Jn;for(let K=0,Q=U.length;K<Q;K++){const mt=U[K],nt=mt.shadow;if(nt===void 0){console.warn("THREE.WebGLShadowMap:",mt,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;r.copy(nt.mapSize);const wt=nt.getFrameExtents();if(r.multiply(wt),s.copy(nt.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/wt.x),r.x=s.x*wt.x,nt.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/wt.y),r.y=s.y*wt.y,nt.mapSize.y=s.y)),nt.map===null||q===!0||j===!0){const Gt=this.type!==Jn?{minFilter:wn,magFilter:wn}:{};nt.map!==null&&nt.map.dispose(),nt.map=new Li(r.x,r.y,Gt),nt.map.texture.name=mt.name+".shadowMap",nt.camera.updateProjectionMatrix()}i.setRenderTarget(nt.map),i.clear();const Nt=nt.getViewportCount();for(let Gt=0;Gt<Nt;Gt++){const le=nt.getViewport(Gt);o.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),W.viewport(o),nt.updateMatrices(mt,Gt),n=nt.getFrustum(),E(B,k,nt.camera,mt,this.type)}nt.isPointLightShadow!==!0&&this.type===Jn&&I(nt,k),nt.needsUpdate=!1}m=this.type,_.needsUpdate=!1,i.setRenderTarget(b,T,L)};function I(U,B){const k=t.update(y);p.defines.VSM_SAMPLES!==U.blurSamples&&(p.defines.VSM_SAMPLES=U.blurSamples,g.defines.VSM_SAMPLES=U.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Li(r.x,r.y)),p.uniforms.shadow_pass.value=U.map.texture,p.uniforms.resolution.value=U.mapSize,p.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(B,null,k,p,y,null),g.uniforms.shadow_pass.value=U.mapPass.texture,g.uniforms.resolution.value=U.mapSize,g.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(B,null,k,g,y,null)}function C(U,B,k,b){let T=null;const L=k.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(L!==void 0)T=L;else if(T=k.isPointLight===!0?l:a,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const W=T.uuid,q=B.uuid;let j=c[W];j===void 0&&(j={},c[W]=j);let K=j[q];K===void 0&&(K=T.clone(),j[q]=K,B.addEventListener("dispose",F)),T=K}if(T.visible=B.visible,T.wireframe=B.wireframe,b===Jn?T.side=B.shadowSide!==null?B.shadowSide:B.side:T.side=B.shadowSide!==null?B.shadowSide:u[B.side],T.alphaMap=B.alphaMap,T.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,T.map=B.map,T.clipShadows=B.clipShadows,T.clippingPlanes=B.clippingPlanes,T.clipIntersection=B.clipIntersection,T.displacementMap=B.displacementMap,T.displacementScale=B.displacementScale,T.displacementBias=B.displacementBias,T.wireframeLinewidth=B.wireframeLinewidth,T.linewidth=B.linewidth,k.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const W=i.properties.get(T);W.light=k}return T}function E(U,B,k,b,T){if(U.visible===!1)return;if(U.layers.test(B.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&T===Jn)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,U.matrixWorld);const q=t.update(U),j=U.material;if(Array.isArray(j)){const K=q.groups;for(let Q=0,mt=K.length;Q<mt;Q++){const nt=K[Q],wt=j[nt.materialIndex];if(wt&&wt.visible){const Nt=C(U,wt,b,T);U.onBeforeShadow(i,U,B,k,q,Nt,nt),i.renderBufferDirect(k,null,q,Nt,U,nt),U.onAfterShadow(i,U,B,k,q,Nt,nt)}}}else if(j.visible){const K=C(U,j,b,T);U.onBeforeShadow(i,U,B,k,q,K,null),i.renderBufferDirect(k,null,q,K,U,null),U.onAfterShadow(i,U,B,k,q,K,null)}}const W=U.children;for(let q=0,j=W.length;q<j;q++)E(W[q],B,k,b,T)}function F(U){U.target.removeEventListener("dispose",F);for(const k in c){const b=c[k],T=U.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}const wv={[oa]:aa,[la]:ua,[ca]:fa,[dr]:ha,[aa]:oa,[ua]:la,[fa]:ca,[ha]:dr};function Av(i,t){function e(){let z=!1;const Et=new Ne;let Dt=null;const Ht=new Ne(0,0,0,0);return{setMask:function(vt){Dt!==vt&&!z&&(i.colorMask(vt,vt,vt,vt),Dt=vt)},setLocked:function(vt){z=vt},setClear:function(vt,ht,Wt,oe,Re){Re===!0&&(vt*=oe,ht*=oe,Wt*=oe),Et.set(vt,ht,Wt,oe),Ht.equals(Et)===!1&&(i.clearColor(vt,ht,Wt,oe),Ht.copy(Et))},reset:function(){z=!1,Dt=null,Ht.set(-1,0,0,0)}}}function n(){let z=!1,Et=!1,Dt=null,Ht=null,vt=null;return{setReversed:function(ht){if(Et!==ht){const Wt=t.get("EXT_clip_control");ht?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),Et=ht;const oe=vt;vt=null,this.setClear(oe)}},getReversed:function(){return Et},setTest:function(ht){ht?pt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(ht){Dt!==ht&&!z&&(i.depthMask(ht),Dt=ht)},setFunc:function(ht){if(Et&&(ht=wv[ht]),Ht!==ht){switch(ht){case oa:i.depthFunc(i.NEVER);break;case aa:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ht=ht}},setLocked:function(ht){z=ht},setClear:function(ht){vt!==ht&&(Et&&(ht=1-ht),i.clearDepth(ht),vt=ht)},reset:function(){z=!1,Dt=null,Ht=null,vt=null,Et=!1}}}function r(){let z=!1,Et=null,Dt=null,Ht=null,vt=null,ht=null,Wt=null,oe=null,Re=null;return{setTest:function(Me){z||(Me?pt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Me){Et!==Me&&!z&&(i.stencilMask(Me),Et=Me)},setFunc:function(Me,dn,An){(Dt!==Me||Ht!==dn||vt!==An)&&(i.stencilFunc(Me,dn,An),Dt=Me,Ht=dn,vt=An)},setOp:function(Me,dn,An){(ht!==Me||Wt!==dn||oe!==An)&&(i.stencilOp(Me,dn,An),ht=Me,Wt=dn,oe=An)},setLocked:function(Me){z=Me},setClear:function(Me){Re!==Me&&(i.clearStencil(Me),Re=Me)},reset:function(){z=!1,Et=null,Dt=null,Ht=null,vt=null,ht=null,Wt=null,oe=null,Re=null}}}const s=new e,o=new n,a=new r,l=new WeakMap,c=new WeakMap;let h={},u={},p=new WeakMap,g=[],v=null,y=!1,_=null,m=null,I=null,C=null,E=null,F=null,U=null,B=new ge(0,0,0),k=0,b=!1,T=null,L=null,W=null,q=null,j=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,mt=0;const nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(nt)[1]),Q=mt>=1):nt.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),Q=mt>=2);let wt=null,Nt={};const Gt=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),ve=new Ne().fromArray(Gt),be=new Ne().fromArray(le);function xe(z,Et,Dt,Ht){const vt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(z,ht),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<Dt;Wt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,Ht,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(Et+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return ht}const st={};st[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(dr),ot(!1),at(Nl),pt(i.CULL_FACE),ut(hi);function pt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function zt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Zt(z,Et){return u[z]!==Et?(i.bindFramebuffer(z,Et),u[z]=Et,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Et),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function $t(z,Et){let Dt=g,Ht=!1;if(z){Dt=p.get(Et),Dt===void 0&&(Dt=[],p.set(Et,Dt));const vt=z.textures;if(Dt.length!==vt.length||Dt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Wt=vt.length;ht<Wt;ht++)Dt[ht]=i.COLOR_ATTACHMENT0+ht;Dt.length=vt.length,Ht=!0}}else Dt[0]!==i.BACK&&(Dt[0]=i.BACK,Ht=!0);Ht&&i.drawBuffers(Dt)}function pe(z){return v!==z?(i.useProgram(z),v=z,!0):!1}const De={[Ti]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[$u]:i.FUNC_REVERSE_SUBTRACT};De[Yu]=i.MIN,De[qu]=i.MAX;const D={[ju]:i.ZERO,[Zu]:i.ONE,[Ku]:i.SRC_COLOR,[ra]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[ef]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[sa]:i.ONE_MINUS_SRC_ALPHA,[nf]:i.ONE_MINUS_DST_COLOR,[tf]:i.ONE_MINUS_DST_ALPHA,[sf]:i.CONSTANT_COLOR,[of]:i.ONE_MINUS_CONSTANT_COLOR,[af]:i.CONSTANT_ALPHA,[lf]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(z,Et,Dt,Ht,vt,ht,Wt,oe,Re,Me){if(z===hi){y===!0&&(zt(i.BLEND),y=!1);return}if(y===!1&&(pt(i.BLEND),y=!0),z!==Wu){if(z!==_||Me!==b){if((m!==Ti||E!==Ti)&&(i.blendEquation(i.FUNC_ADD),m=Ti,E=Ti),Me)switch(z){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fl:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}I=null,C=null,F=null,U=null,B.set(0,0,0),k=0,_=z,b=Me}return}vt=vt||Et,ht=ht||Dt,Wt=Wt||Ht,(Et!==m||vt!==E)&&(i.blendEquationSeparate(De[Et],De[vt]),m=Et,E=vt),(Dt!==I||Ht!==C||ht!==F||Wt!==U)&&(i.blendFuncSeparate(D[Dt],D[Ht],D[ht],D[Wt]),I=Dt,C=Ht,F=ht,U=Wt),(oe.equals(B)===!1||Re!==k)&&(i.blendColor(oe.r,oe.g,oe.b,Re),B.copy(oe),k=Re),_=z,b=!1}function ct(z,Et){z.side===Pn?zt(i.CULL_FACE):pt(i.CULL_FACE);let Dt=z.side===mn;Et&&(Dt=!Dt),ot(Dt),z.blending===hr&&z.transparent===!1?ut(hi):ut(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const Ht=z.stencilWrite;a.setTest(Ht),Ht&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),_t(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(z){T!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),T=z)}function at(z){z!==Hu?(pt(i.CULL_FACE),z!==L&&(z===Nl?i.cullFace(i.BACK):z===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),L=z}function Rt(z){z!==W&&(Q&&i.lineWidth(z),W=z)}function _t(z,Et,Dt){z?(pt(i.POLYGON_OFFSET_FILL),(q!==Et||j!==Dt)&&(i.polygonOffset(Et,Dt),q=Et,j=Dt)):zt(i.POLYGON_OFFSET_FILL)}function At(z){z?pt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function ie(z){z===void 0&&(z=i.TEXTURE0+K-1),wt!==z&&(i.activeTexture(z),wt=z)}function ee(z,Et,Dt){Dt===void 0&&(wt===null?Dt=i.TEXTURE0+K-1:Dt=wt);let Ht=Nt[Dt];Ht===void 0&&(Ht={type:void 0,texture:void 0},Nt[Dt]=Ht),(Ht.type!==z||Ht.texture!==Et)&&(wt!==Dt&&(i.activeTexture(Dt),wt=Dt),i.bindTexture(z,Et||st[z]),Ht.type=z,Ht.texture=Et)}function A(){const z=Nt[wt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Yt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(z){ve.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ve.copy(z))}function ne(z){be.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),be.copy(z))}function jt(z,Et){let Dt=c.get(Et);Dt===void 0&&(Dt=new WeakMap,c.set(Et,Dt));let Ht=Dt.get(z);Ht===void 0&&(Ht=i.getUniformBlockIndex(Et,z.name),Dt.set(z,Ht))}function Lt(z,Et){const Ht=c.get(Et).get(z);l.get(Et)!==Ht&&(i.uniformBlockBinding(Et,Ht,z.__bindingPointIndex),l.set(Et,Ht))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},wt=null,Nt={},u={},p=new WeakMap,g=[],v=null,y=!1,_=null,m=null,I=null,C=null,E=null,F=null,U=null,B=new ge(0,0,0),k=0,b=!1,T=null,L=null,W=null,q=null,j=null,ve.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pt,disable:zt,bindFramebuffer:Zt,drawBuffers:$t,useProgram:pe,setBlending:ut,setMaterial:ct,setFlipSided:ot,setCullFace:at,setLineWidth:Rt,setPolygonOffset:_t,setScissorTest:At,activeTexture:ie,bindTexture:ee,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:Y,texImage2D:Yt,texImage3D:ft,updateUBOMapping:jt,uniformBlockBinding:Lt,texStorage2D:Tt,texStorage3D:Mt,texSubImage2D:tt,texSubImage3D:lt,compressedTexSubImage2D:it,compressedTexSubImage3D:Pt,scissor:Ft,viewport:ne,reset:ae}}function Cv(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap;let u;const p=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,x){return g?new OffscreenCanvas(A,x):Zs("canvas")}function y(A,x,Y){let tt=1;const lt=ee(A);if((lt.width>Y||lt.height>Y)&&(tt=Y/Math.max(lt.width,lt.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const it=Math.floor(tt*lt.width),Pt=Math.floor(tt*lt.height);u===void 0&&(u=v(it,Pt));const Tt=x?v(it,Pt):u;return Tt.width=it,Tt.height=Pt,Tt.getContext("2d").drawImage(A,0,0,it,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+it+"x"+Pt+")."),Tt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),A;return A}function _(A){return A.generateMipmaps}function m(A){i.generateMipmap(A)}function I(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(A,x,Y,tt,lt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let it=x;if(x===i.RED&&(Y===i.FLOAT&&(it=i.R32F),Y===i.HALF_FLOAT&&(it=i.R16F),Y===i.UNSIGNED_BYTE&&(it=i.R8)),x===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.R8UI),Y===i.UNSIGNED_SHORT&&(it=i.R16UI),Y===i.UNSIGNED_INT&&(it=i.R32UI),Y===i.BYTE&&(it=i.R8I),Y===i.SHORT&&(it=i.R16I),Y===i.INT&&(it=i.R32I)),x===i.RG&&(Y===i.FLOAT&&(it=i.RG32F),Y===i.HALF_FLOAT&&(it=i.RG16F),Y===i.UNSIGNED_BYTE&&(it=i.RG8)),x===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RG8UI),Y===i.UNSIGNED_SHORT&&(it=i.RG16UI),Y===i.UNSIGNED_INT&&(it=i.RG32UI),Y===i.BYTE&&(it=i.RG8I),Y===i.SHORT&&(it=i.RG16I),Y===i.INT&&(it=i.RG32I)),x===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGB16UI),Y===i.UNSIGNED_INT&&(it=i.RGB32UI),Y===i.BYTE&&(it=i.RGB8I),Y===i.SHORT&&(it=i.RGB16I),Y===i.INT&&(it=i.RGB32I)),x===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),Y===i.UNSIGNED_INT&&(it=i.RGBA32UI),Y===i.BYTE&&(it=i.RGBA8I),Y===i.SHORT&&(it=i.RGBA16I),Y===i.INT&&(it=i.RGBA32I)),x===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),x===i.RGBA){const Pt=lt?qs:Ee.getTransfer(tt);Y===i.FLOAT&&(it=i.RGBA32F),Y===i.HALF_FLOAT&&(it=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(it=Pt===Ie?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function E(A,x){let Y;return A?x===null||x===Pi||x===$r?Y=i.DEPTH24_STENCIL8:x===Hn?Y=i.DEPTH32F_STENCIL8:x===Xr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Pi||x===$r?Y=i.DEPTH_COMPONENT24:x===Hn?Y=i.DEPTH_COMPONENT32F:x===Xr&&(Y=i.DEPTH_COMPONENT16),Y}function F(A,x){return _(A)===!0||A.isFramebufferTexture&&A.minFilter!==wn&&A.minFilter!==kn?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function U(A){const x=A.target;x.removeEventListener("dispose",U),k(x),x.isVideoTexture&&h.delete(x)}function B(A){const x=A.target;x.removeEventListener("dispose",B),T(x)}function k(A){const x=n.get(A);if(x.__webglInit===void 0)return;const Y=A.source,tt=p.get(Y);if(tt){const lt=tt[x.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&b(A),Object.keys(tt).length===0&&p.delete(Y)}n.remove(A)}function b(A){const x=n.get(A);i.deleteTexture(x.__webglTexture);const Y=A.source,tt=p.get(Y);delete tt[x.__cacheKey],o.memory.textures--}function T(A){const x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(x.__webglFramebuffer[tt]))for(let lt=0;lt<x.__webglFramebuffer[tt].length;lt++)i.deleteFramebuffer(x.__webglFramebuffer[tt][lt]);else i.deleteFramebuffer(x.__webglFramebuffer[tt]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[tt])}else{if(Array.isArray(x.__webglFramebuffer))for(let tt=0;tt<x.__webglFramebuffer.length;tt++)i.deleteFramebuffer(x.__webglFramebuffer[tt]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let tt=0;tt<x.__webglColorRenderbuffer.length;tt++)x.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[tt]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const Y=A.textures;for(let tt=0,lt=Y.length;tt<lt;tt++){const it=n.get(Y[tt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(Y[tt])}n.remove(A)}let L=0;function W(){L=0}function q(){const A=L;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),L+=1,A}function j(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function K(A,x){const Y=n.get(A);if(A.isVideoTexture&&At(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&Y.__version!==A.version){const tt=A.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(Y,A,x);return}}else A.isExternalTexture&&(Y.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+x)}function Q(A,x){const Y=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){st(Y,A,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+x)}function mt(A,x){const Y=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){st(Y,A,x);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+x)}function nt(A,x){const Y=n.get(A);if(A.version>0&&Y.__version!==A.version){pt(Y,A,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+x)}const wt={[ma]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[ga]:i.MIRRORED_REPEAT},Nt={[wn]:i.NEAREST,[_f]:i.NEAREST_MIPMAP_NEAREST,[os]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[fo]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},Gt={[Mf]:i.NEVER,[Af]:i.ALWAYS,[Sf]:i.LESS,[ph]:i.LEQUAL,[Ef]:i.EQUAL,[wf]:i.GEQUAL,[bf]:i.GREATER,[Tf]:i.NOTEQUAL};function le(A,x){if(x.type===Hn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===kn||x.magFilter===fo||x.magFilter===os||x.magFilter===Ci||x.minFilter===kn||x.minFilter===fo||x.minFilter===os||x.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,wt[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,wt[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,wt[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Nt[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Nt[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Gt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===wn||x.minFilter!==os&&x.minFilter!==Ci||x.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ve(A,x){let Y=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",U));const tt=x.source;let lt=p.get(tt);lt===void 0&&(lt={},p.set(tt,lt));const it=j(x);if(it!==A.__cacheKey){lt[it]===void 0&&(lt[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),lt[it].usedTimes++;const Pt=lt[A.__cacheKey];Pt!==void 0&&(lt[A.__cacheKey].usedTimes--,Pt.usedTimes===0&&b(x)),A.__cacheKey=it,A.__webglTexture=lt[it].texture}return Y}function be(A,x,Y){return Math.floor(Math.floor(A/Y)/x)}function xe(A,x,Y,tt){const it=A.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,Y,tt,x.data);else{it.sort((ft,Ft)=>ft.start-Ft.start);let Pt=0;for(let ft=1;ft<it.length;ft++){const Ft=it[Pt],ne=it[ft],jt=Ft.start+Ft.count,Lt=be(ne.start,x.width,4),ae=be(Ft.start,x.width,4);ne.start<=jt+1&&Lt===ae&&be(ne.start+ne.count-1,x.width,4)===Lt?Ft.count=Math.max(Ft.count,ne.start+ne.count-Ft.start):(++Pt,it[Pt]=ne)}it.length=Pt+1;const Tt=i.getParameter(i.UNPACK_ROW_LENGTH),Mt=i.getParameter(i.UNPACK_SKIP_PIXELS),Yt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ft=0,Ft=it.length;ft<Ft;ft++){const ne=it[ft],jt=Math.floor(ne.start/4),Lt=Math.ceil(ne.count/4),ae=jt%x.width,z=Math.floor(jt/x.width),Et=Lt,Dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,ae,z,Et,Dt,Y,tt,x.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Tt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Yt)}}function st(A,x,Y){let tt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(tt=i.TEXTURE_3D);const lt=ve(A,x),it=x.source;e.bindTexture(tt,A.__webglTexture,i.TEXTURE0+Y);const Pt=n.get(it);if(it.version!==Pt.__version||lt===!0){e.activeTexture(i.TEXTURE0+Y);const Tt=Ee.getPrimaries(Ee.workingColorSpace),Mt=x.colorSpace===li?null:Ee.getPrimaries(x.colorSpace),Yt=x.colorSpace===li||Tt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let ft=y(x.image,!1,r.maxTextureSize);ft=ie(x,ft);const Ft=s.convert(x.format,x.colorSpace),ne=s.convert(x.type);let jt=C(x.internalFormat,Ft,ne,x.colorSpace,x.isVideoTexture);le(tt,x);let Lt;const ae=x.mipmaps,z=x.isVideoTexture!==!0,Et=Pt.__version===void 0||lt===!0,Dt=it.dataReady,Ht=F(x,ft);if(x.isDepthTexture)jt=E(x.format===qr,x.type),Et&&(z?e.texStorage2D(i.TEXTURE_2D,1,jt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,jt,ft.width,ft.height,0,Ft,ne,null));else if(x.isDataTexture)if(ae.length>0){z&&Et&&e.texStorage2D(i.TEXTURE_2D,Ht,jt,ae[0].width,ae[0].height);for(let vt=0,ht=ae.length;vt<ht;vt++)Lt=ae[vt],z?Dt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Lt.width,Lt.height,Ft,ne,Lt.data):e.texImage2D(i.TEXTURE_2D,vt,jt,Lt.width,Lt.height,0,Ft,ne,Lt.data);x.generateMipmaps=!1}else z?(Et&&e.texStorage2D(i.TEXTURE_2D,Ht,jt,ft.width,ft.height),Dt&&xe(x,ft,Ft,ne)):e.texImage2D(i.TEXTURE_2D,0,jt,ft.width,ft.height,0,Ft,ne,ft.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){z&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,jt,ae[0].width,ae[0].height,ft.depth);for(let vt=0,ht=ae.length;vt<ht;vt++)if(Lt=ae[vt],x.format!==Nn)if(Ft!==null)if(z){if(Dt)if(x.layerUpdates.size>0){const Wt=Tc(Lt.width,Lt.height,x.format,x.type);for(const oe of x.layerUpdates){const Re=Lt.data.subarray(oe*Wt/Lt.data.BYTES_PER_ELEMENT,(oe+1)*Wt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,oe,Lt.width,Lt.height,1,Ft,Re)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Lt.width,Lt.height,ft.depth,Ft,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,jt,Lt.width,Lt.height,ft.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Lt.width,Lt.height,ft.depth,Ft,ne,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,jt,Lt.width,Lt.height,ft.depth,0,Ft,ne,Lt.data)}else{z&&Et&&e.texStorage2D(i.TEXTURE_2D,Ht,jt,ae[0].width,ae[0].height);for(let vt=0,ht=ae.length;vt<ht;vt++)Lt=ae[vt],x.format!==Nn?Ft!==null?z?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,Lt.width,Lt.height,Ft,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,jt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Dt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Lt.width,Lt.height,Ft,ne,Lt.data):e.texImage2D(i.TEXTURE_2D,vt,jt,Lt.width,Lt.height,0,Ft,ne,Lt.data)}else if(x.isDataArrayTexture)if(z){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,jt,ft.width,ft.height,ft.depth),Dt)if(x.layerUpdates.size>0){const vt=Tc(ft.width,ft.height,x.format,x.type);for(const ht of x.layerUpdates){const Wt=ft.data.subarray(ht*vt/ft.data.BYTES_PER_ELEMENT,(ht+1)*vt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,ft.width,ft.height,1,Ft,ne,Wt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Ft,ne,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,jt,ft.width,ft.height,ft.depth,0,Ft,ne,ft.data);else if(x.isData3DTexture)z?(Et&&e.texStorage3D(i.TEXTURE_3D,Ht,jt,ft.width,ft.height,ft.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Ft,ne,ft.data)):e.texImage3D(i.TEXTURE_3D,0,jt,ft.width,ft.height,ft.depth,0,Ft,ne,ft.data);else if(x.isFramebufferTexture){if(Et)if(z)e.texStorage2D(i.TEXTURE_2D,Ht,jt,ft.width,ft.height);else{let vt=ft.width,ht=ft.height;for(let Wt=0;Wt<Ht;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,jt,vt,ht,0,Ft,ne,null),vt>>=1,ht>>=1}}else if(ae.length>0){if(z&&Et){const vt=ee(ae[0]);e.texStorage2D(i.TEXTURE_2D,Ht,jt,vt.width,vt.height)}for(let vt=0,ht=ae.length;vt<ht;vt++)Lt=ae[vt],z?Dt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Ft,ne,Lt):e.texImage2D(i.TEXTURE_2D,vt,jt,Ft,ne,Lt);x.generateMipmaps=!1}else if(z){if(Et){const vt=ee(ft);e.texStorage2D(i.TEXTURE_2D,Ht,jt,vt.width,vt.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,ne,ft)}else e.texImage2D(i.TEXTURE_2D,0,jt,Ft,ne,ft);_(x)&&m(tt),Pt.__version=it.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function pt(A,x,Y){if(x.image.length!==6)return;const tt=ve(A,x),lt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+Y);const it=n.get(lt);if(lt.version!==it.__version||tt===!0){e.activeTexture(i.TEXTURE0+Y);const Pt=Ee.getPrimaries(Ee.workingColorSpace),Tt=x.colorSpace===li?null:Ee.getPrimaries(x.colorSpace),Mt=x.colorSpace===li||Pt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const Yt=x.isCompressedTexture||x.image[0].isCompressedTexture,ft=x.image[0]&&x.image[0].isDataTexture,Ft=[];for(let ht=0;ht<6;ht++)!Yt&&!ft?Ft[ht]=y(x.image[ht],!0,r.maxCubemapSize):Ft[ht]=ft?x.image[ht].image:x.image[ht],Ft[ht]=ie(x,Ft[ht]);const ne=Ft[0],jt=s.convert(x.format,x.colorSpace),Lt=s.convert(x.type),ae=C(x.internalFormat,jt,Lt,x.colorSpace),z=x.isVideoTexture!==!0,Et=it.__version===void 0||tt===!0,Dt=lt.dataReady;let Ht=F(x,ne);le(i.TEXTURE_CUBE_MAP,x);let vt;if(Yt){z&&Et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,ae,ne.width,ne.height);for(let ht=0;ht<6;ht++){vt=Ft[ht].mipmaps;for(let Wt=0;Wt<vt.length;Wt++){const oe=vt[Wt];x.format!==Nn?jt!==null?z?Dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Wt,0,0,oe.width,oe.height,jt,oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Wt,ae,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Wt,0,0,oe.width,oe.height,jt,Lt,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Wt,ae,oe.width,oe.height,0,jt,Lt,oe.data)}}}else{if(vt=x.mipmaps,z&&Et){vt.length>0&&Ht++;const ht=ee(Ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,ae,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(ft){z?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ft[ht].width,Ft[ht].height,jt,Lt,Ft[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ae,Ft[ht].width,Ft[ht].height,0,jt,Lt,Ft[ht].data);for(let Wt=0;Wt<vt.length;Wt++){const Re=vt[Wt].image[ht].image;z?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Wt+1,0,0,Re.width,Re.height,jt,Lt,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Wt+1,ae,Re.width,Re.height,0,jt,Lt,Re.data)}}else{z?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,jt,Lt,Ft[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ae,jt,Lt,Ft[ht]);for(let Wt=0;Wt<vt.length;Wt++){const oe=vt[Wt];z?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Wt+1,0,0,jt,Lt,oe.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Wt+1,ae,jt,Lt,oe.image[ht])}}}_(x)&&m(i.TEXTURE_CUBE_MAP),it.__version=lt.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function zt(A,x,Y,tt,lt,it){const Pt=s.convert(Y.format,Y.colorSpace),Tt=s.convert(Y.type),Mt=C(Y.internalFormat,Pt,Tt,Y.colorSpace),Yt=n.get(x),ft=n.get(Y);if(ft.__renderTarget=x,!Yt.__hasExternalTextures){const Ft=Math.max(1,x.width>>it),ne=Math.max(1,x.height>>it);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,it,Mt,Ft,ne,x.depth,0,Pt,Tt,null):e.texImage2D(lt,it,Mt,Ft,ne,0,Pt,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),_t(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,lt,ft.__webglTexture,0,Rt(x)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,lt,ft.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(A,x,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){const tt=x.depthTexture,lt=tt&&tt.isDepthTexture?tt.type:null,it=E(x.stencilBuffer,lt),Pt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=Rt(x);_t(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,it,x.width,x.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,A)}else{const tt=x.textures;for(let lt=0;lt<tt.length;lt++){const it=tt[lt],Pt=s.convert(it.format,it.colorSpace),Tt=s.convert(it.type),Mt=C(it.internalFormat,Pt,Tt,it.colorSpace),Yt=Rt(x);Y&&_t(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Mt,x.width,x.height):_t(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,Mt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $t(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(x.depthTexture);tt.__renderTarget=x,(!tt.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);const lt=tt.__webglTexture,it=Rt(x);if(x.depthTexture.format===Yr)_t(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(x.depthTexture.format===qr)_t(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function pe(A){const x=n.get(A),Y=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const tt=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),tt){const lt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,tt.removeEventListener("dispose",lt)};tt.addEventListener("dispose",lt),x.__depthDisposeCallback=lt}x.__boundDepthTexture=tt}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const tt=A.texture.mipmaps;tt&&tt.length>0?$t(x.__webglFramebuffer[0],A):$t(x.__webglFramebuffer,A)}else if(Y){x.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[tt]),x.__webglDepthbuffer[tt]===void 0)x.__webglDepthbuffer[tt]=i.createRenderbuffer(),Zt(x.__webglDepthbuffer[tt],A,!1);else{const lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,it)}}else{const tt=A.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Zt(x.__webglDepthbuffer,A,!1);else{const lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,it)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function De(A,x,Y){const tt=n.get(A);x!==void 0&&zt(tt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&pe(A)}function D(A){const x=A.texture,Y=n.get(A),tt=n.get(x);A.addEventListener("dispose",B);const lt=A.textures,it=A.isWebGLCubeRenderTarget===!0,Pt=lt.length>1;if(Pt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=x.version,o.memory.textures++),it){Y.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(x.mipmaps&&x.mipmaps.length>0){Y.__webglFramebuffer[Tt]=[];for(let Mt=0;Mt<x.mipmaps.length;Mt++)Y.__webglFramebuffer[Tt][Mt]=i.createFramebuffer()}else Y.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Tt=0;Tt<x.mipmaps.length;Tt++)Y.__webglFramebuffer[Tt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let Tt=0,Mt=lt.length;Tt<Mt;Tt++){const Yt=n.get(lt[Tt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&_t(A)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Tt=0;Tt<lt.length;Tt++){const Mt=lt[Tt];Y.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Tt]);const Yt=s.convert(Mt.format,Mt.colorSpace),ft=s.convert(Mt.type),Ft=C(Mt.internalFormat,Yt,ft,Mt.colorSpace,A.isXRRenderTarget===!0),ne=Rt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,Ft,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(Y.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),le(i.TEXTURE_CUBE_MAP,x);for(let Tt=0;Tt<6;Tt++)if(x.mipmaps&&x.mipmaps.length>0)for(let Mt=0;Mt<x.mipmaps.length;Mt++)zt(Y.__webglFramebuffer[Tt][Mt],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Mt);else zt(Y.__webglFramebuffer[Tt],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);_(x)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let Tt=0,Mt=lt.length;Tt<Mt;Tt++){const Yt=lt[Tt],ft=n.get(Yt);let Ft=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Ft=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ft,ft.__webglTexture),le(Ft,Yt),zt(Y.__webglFramebuffer,A,Yt,i.COLOR_ATTACHMENT0+Tt,Ft,0),_(Yt)&&m(Ft)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Tt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,tt.__webglTexture),le(Tt,x),x.mipmaps&&x.mipmaps.length>0)for(let Mt=0;Mt<x.mipmaps.length;Mt++)zt(Y.__webglFramebuffer[Mt],A,x,i.COLOR_ATTACHMENT0,Tt,Mt);else zt(Y.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,Tt,0);_(x)&&m(Tt),e.unbindTexture()}A.depthBuffer&&pe(A)}function ut(A){const x=A.textures;for(let Y=0,tt=x.length;Y<tt;Y++){const lt=x[Y];if(_(lt)){const it=I(A),Pt=n.get(lt).__webglTexture;e.bindTexture(it,Pt),m(it),e.unbindTexture()}}}const ct=[],ot=[];function at(A){if(A.samples>0){if(_t(A)===!1){const x=A.textures,Y=A.width,tt=A.height;let lt=i.COLOR_BUFFER_BIT;const it=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(A),Tt=x.length>1;if(Tt)for(let Yt=0;Yt<x.length;Yt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const Mt=A.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Yt=0;Yt<x.length;Yt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Yt]);const ft=n.get(x[Yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,Y,tt,0,0,Y,tt,lt,i.NEAREST),l===!0&&(ct.length=0,ot.length=0,ct.push(i.COLOR_ATTACHMENT0+Yt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ct.push(it),ot.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Yt=0;Yt<x.length;Yt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Yt]);const ft=n.get(x[Yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Rt(A){return Math.min(r.maxSamples,A.samples)}function _t(A){const x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function At(A){const x=o.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function ie(A,x){const Y=A.colorSpace,tt=A.format,lt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||Y!==gr&&Y!==li&&(Ee.getTransfer(Y)===Ie?(tt!==Nn||lt!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),x}function ee(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=W,this.setTexture2D=K,this.setTexture2DArray=Q,this.setTexture3D=mt,this.setTextureCube=nt,this.rebindTextures=De,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=_t}function Rv(i,t){function e(n,r=li){let s;const o=Ee.getTransfer(r);if(n===Gn)return i.UNSIGNED_BYTE;if(n===ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ah)return i.BYTE;if(n===lh)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===ts)return i.HALF_FLOAT;if(n===uh)return i.ALPHA;if(n===fh)return i.RGB;if(n===Nn)return i.RGBA;if(n===Yr)return i.DEPTH_COMPONENT;if(n===qr)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===dh)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===Vs||n===Gs||n===Ws||n===Xs)if(o===Ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Vs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Vs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ws)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_a||n===va||n===xa||n===ya)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===_a)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===va)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ya)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ma||n===Sa||n===Ea)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ma||n===Sa)return o===Ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ea)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ba||n===Ta||n===wa||n===Aa||n===Ca||n===Ra||n===Pa||n===Da||n===La||n===Ia||n===Ua||n===Na||n===Fa||n===Oa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ba)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wa)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Aa)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ca)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ra)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pa)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Da)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===La)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ia)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ua)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Na)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fa)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oa)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ba||n===za||n===ka)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ba)return o===Ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===za)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ka)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ha||n===Va||n===Ga||n===Wa)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ha)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Va)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ga)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dv=`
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

}`;class Lv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new wh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new di({vertexShader:Pv,fragmentShader:Dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $e(new no(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Iv extends Ui{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,g=null,v=null;const y=typeof XRWebGLBinding<"u",_=new Lv,m={},I=e.getContextAttributes();let C=null,E=null;const F=[],U=[],B=new yt;let k=null;const b=new Tn;b.viewport=new Ne;const T=new Tn;T.viewport=new Ne;const L=[b,T],W=new Kd;let q=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let pt=F[st];return pt===void 0&&(pt=new No,F[st]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(st){let pt=F[st];return pt===void 0&&(pt=new No,F[st]=pt),pt.getGripSpace()},this.getHand=function(st){let pt=F[st];return pt===void 0&&(pt=new No,F[st]=pt),pt.getHandSpace()};function K(st){const pt=U.indexOf(st.inputSource);if(pt===-1)return;const zt=F[pt];zt!==void 0&&(zt.update(st.inputSource,st.frame,c||o),zt.dispatchEvent({type:st.type,data:st.inputSource}))}function Q(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",Q),r.removeEventListener("inputsourceschange",mt);for(let st=0;st<F.length;st++){const pt=U[st];pt!==null&&(U[st]=null,F[st].disconnect(pt))}q=null,j=null,_.reset();for(const st in m)delete m[st];t.setRenderTarget(C),g=null,p=null,u=null,r=null,E=null,xe.stop(),n.isPresenting=!1,t.setPixelRatio(k),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){s=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(st){if(r=st,r!==null){if(C=t.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",Q),r.addEventListener("inputsourceschange",mt),I.xrCompatible!==!0&&await e.makeXRCompatible(),k=t.getPixelRatio(),t.getSize(B),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let zt=null,Zt=null,$t=null;I.depth&&($t=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,zt=I.stencil?qr:Yr,Zt=I.stencil?$r:Pi);const pe={colorFormat:e.RGBA8,depthFormat:$t,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(pe),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),E=new Li(p.textureWidth,p.textureHeight,{format:Nn,type:Gn,depthTexture:new Th(p.textureWidth,p.textureHeight,Zt,void 0,void 0,void 0,void 0,void 0,void 0,zt),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const zt={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,e,zt),r.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new Li(g.framebufferWidth,g.framebufferHeight,{format:Nn,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),xe.setContext(r),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function mt(st){for(let pt=0;pt<st.removed.length;pt++){const zt=st.removed[pt],Zt=U.indexOf(zt);Zt>=0&&(U[Zt]=null,F[Zt].disconnect(zt))}for(let pt=0;pt<st.added.length;pt++){const zt=st.added[pt];let Zt=U.indexOf(zt);if(Zt===-1){for(let pe=0;pe<F.length;pe++)if(pe>=U.length){U.push(zt),Zt=pe;break}else if(U[pe]===null){U[pe]=zt,Zt=pe;break}if(Zt===-1)break}const $t=F[Zt];$t&&$t.connect(zt)}}const nt=new P,wt=new P;function Nt(st,pt,zt){nt.setFromMatrixPosition(pt.matrixWorld),wt.setFromMatrixPosition(zt.matrixWorld);const Zt=nt.distanceTo(wt),$t=pt.projectionMatrix.elements,pe=zt.projectionMatrix.elements,De=$t[14]/($t[10]-1),D=$t[14]/($t[10]+1),ut=($t[9]+1)/$t[5],ct=($t[9]-1)/$t[5],ot=($t[8]-1)/$t[0],at=(pe[8]+1)/pe[0],Rt=De*ot,_t=De*at,At=Zt/(-ot+at),ie=At*-ot;if(pt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(ie),st.translateZ(At),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),$t[10]===-1)st.projectionMatrix.copy(pt.projectionMatrix),st.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{const ee=De+At,A=D+At,x=Rt-ie,Y=_t+(Zt-ie),tt=ut*D/A*ee,lt=ct*D/A*ee;st.projectionMatrix.makePerspective(x,Y,tt,lt,ee,A),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function Gt(st,pt){pt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(pt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(r===null)return;let pt=st.near,zt=st.far;_.texture!==null&&(_.depthNear>0&&(pt=_.depthNear),_.depthFar>0&&(zt=_.depthFar)),W.near=T.near=b.near=pt,W.far=T.far=b.far=zt,(q!==W.near||j!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),q=W.near,j=W.far),W.layers.mask=st.layers.mask|6,b.layers.mask=W.layers.mask&3,T.layers.mask=W.layers.mask&5;const Zt=st.parent,$t=W.cameras;Gt(W,Zt);for(let pe=0;pe<$t.length;pe++)Gt($t[pe],Zt);$t.length===2?Nt(W,b,T):W.projectionMatrix.copy(b.projectionMatrix),le(st,W,Zt)};function le(st,pt,zt){zt===null?st.matrix.copy(pt.matrixWorld):(st.matrix.copy(zt.matrixWorld),st.matrix.invert(),st.matrix.multiply(pt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(pt.projectionMatrix),st.projectionMatrixInverse.copy(pt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Xa*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(p===null&&g===null))return l},this.setFoveation=function(st){l=st,p!==null&&(p.fixedFoveation=st),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=st)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(W)},this.getCameraTexture=function(st){return m[st]};let ve=null;function be(st,pt){if(h=pt.getViewerPose(c||o),v=pt,h!==null){const zt=h.views;g!==null&&(t.setRenderTargetFramebuffer(E,g.framebuffer),t.setRenderTarget(E));let Zt=!1;zt.length!==W.cameras.length&&(W.cameras.length=0,Zt=!0);for(let D=0;D<zt.length;D++){const ut=zt[D];let ct=null;if(g!==null)ct=g.getViewport(ut);else{const at=u.getViewSubImage(p,ut);ct=at.viewport,D===0&&(t.setRenderTargetTextures(E,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(E))}let ot=L[D];ot===void 0&&(ot=new Tn,ot.layers.enable(D),ot.viewport=new Ne,L[D]=ot),ot.matrix.fromArray(ut.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(ut.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ct.x,ct.y,ct.width,ct.height),D===0&&(W.matrix.copy(ot.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Zt===!0&&W.cameras.push(ot)}const $t=r.enabledFeatures;if($t&&$t.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){u=n.getBinding();const D=u.getDepthInformation(zt[0]);D&&D.isValid&&D.texture&&_.init(D,r.renderState)}if($t&&$t.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<zt.length;D++){const ut=zt[D].camera;if(ut){let ct=m[ut];ct||(ct=new wh,m[ut]=ct);const ot=u.getCameraImage(ut);ct.sourceTexture=ot}}}}for(let zt=0;zt<F.length;zt++){const Zt=U[zt],$t=F[zt];Zt!==null&&$t!==void 0&&$t.update(Zt,pt,c||o)}ve&&ve(st,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),v=null}const xe=new Fh;xe.setAnimationLoop(be),this.setAnimationLoop=function(st){ve=st},this.dispose=function(){}}}const Ei=new Fn,Uv=new we;function Nv(i,t){function e(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function n(_,m){m.color.getRGB(_.fogColor.value,yh(i)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function r(_,m,I,C,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(_,m):m.isMeshToonMaterial?(s(_,m),u(_,m)):m.isMeshPhongMaterial?(s(_,m),h(_,m)):m.isMeshStandardMaterial?(s(_,m),p(_,m),m.isMeshPhysicalMaterial&&g(_,m,E)):m.isMeshMatcapMaterial?(s(_,m),v(_,m)):m.isMeshDepthMaterial?s(_,m):m.isMeshDistanceMaterial?(s(_,m),y(_,m)):m.isMeshNormalMaterial?s(_,m):m.isLineBasicMaterial?(o(_,m),m.isLineDashedMaterial&&a(_,m)):m.isPointsMaterial?l(_,m,I,C):m.isSpriteMaterial?c(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,e(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===mn&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,e(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===mn&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,e(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,e(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);const I=t.get(m),C=I.envMap,E=I.envMapRotation;C&&(_.envMap.value=C,Ei.copy(E),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),_.envMapRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(Ei)),_.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,_.aoMapTransform))}function o(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform))}function a(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function l(_,m,I,C){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*I,_.scale.value=C*.5,m.map&&(_.map.value=m.map,e(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function c(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function h(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function u(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function p(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function g(_,m,I){_.ior.value=m.ior,m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=I.texture,_.transmissionSamplerSize.value.set(I.width,I.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,_.specularIntensityMapTransform))}function v(_,m){m.matcap&&(_.matcap.value=m.matcap)}function y(_,m){const I=t.get(m).light;_.referencePosition.value.setFromMatrixPosition(I.matrixWorld),_.nearDistance.value=I.shadow.camera.near,_.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Fv(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(I,C){const E=C.program;n.uniformBlockBinding(I,E)}function c(I,C){let E=r[I.id];E===void 0&&(v(I),E=h(I),r[I.id]=E,I.addEventListener("dispose",_));const F=C.program;n.updateUBOMapping(I,F);const U=t.render.frame;s[I.id]!==U&&(p(I),s[I.id]=U)}function h(I){const C=u();I.__bindingPointIndex=C;const E=i.createBuffer(),F=I.__size,U=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,F,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,E),E}function u(){for(let I=0;I<a;I++)if(o.indexOf(I)===-1)return o.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(I){const C=r[I.id],E=I.uniforms,F=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let U=0,B=E.length;U<B;U++){const k=Array.isArray(E[U])?E[U]:[E[U]];for(let b=0,T=k.length;b<T;b++){const L=k[b];if(g(L,U,b,F)===!0){const W=L.__offset,q=Array.isArray(L.value)?L.value:[L.value];let j=0;for(let K=0;K<q.length;K++){const Q=q[K],mt=y(Q);typeof Q=="number"||typeof Q=="boolean"?(L.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,W+j,L.__data)):Q.isMatrix3?(L.__data[0]=Q.elements[0],L.__data[1]=Q.elements[1],L.__data[2]=Q.elements[2],L.__data[3]=0,L.__data[4]=Q.elements[3],L.__data[5]=Q.elements[4],L.__data[6]=Q.elements[5],L.__data[7]=0,L.__data[8]=Q.elements[6],L.__data[9]=Q.elements[7],L.__data[10]=Q.elements[8],L.__data[11]=0):(Q.toArray(L.__data,j),j+=mt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(I,C,E,F){const U=I.value,B=C+"_"+E;if(F[B]===void 0)return typeof U=="number"||typeof U=="boolean"?F[B]=U:F[B]=U.clone(),!0;{const k=F[B];if(typeof U=="number"||typeof U=="boolean"){if(k!==U)return F[B]=U,!0}else if(k.equals(U)===!1)return k.copy(U),!0}return!1}function v(I){const C=I.uniforms;let E=0;const F=16;for(let B=0,k=C.length;B<k;B++){const b=Array.isArray(C[B])?C[B]:[C[B]];for(let T=0,L=b.length;T<L;T++){const W=b[T],q=Array.isArray(W.value)?W.value:[W.value];for(let j=0,K=q.length;j<K;j++){const Q=q[j],mt=y(Q),nt=E%F,wt=nt%mt.boundary,Nt=nt+wt;E+=wt,Nt!==0&&F-Nt<mt.storage&&(E+=F-Nt),W.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=E,E+=mt.storage}}}const U=E%F;return U>0&&(E+=F-U),I.__size=E,I.__cache={},this}function y(I){const C={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(C.boundary=4,C.storage=4):I.isVector2?(C.boundary=8,C.storage=8):I.isVector3||I.isColor?(C.boundary=16,C.storage=12):I.isVector4?(C.boundary=16,C.storage=16):I.isMatrix3?(C.boundary=48,C.storage=48):I.isMatrix4?(C.boundary=64,C.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),C}function _(I){const C=I.target;C.removeEventListener("dispose",_);const E=o.indexOf(C.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function m(){for(const I in r)i.deleteBuffer(r[I]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}class Ov{constructor(t={}){const{canvas:e=Pf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const v=new Uint32Array(4),y=new Int32Array(4);let _=null,m=null;const I=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let F=!1;this._outputColorSpace=Rn;let U=0,B=0,k=null,b=-1,T=null;const L=new Ne,W=new Ne;let q=null;const j=new ge(0);let K=0,Q=e.width,mt=e.height,nt=1,wt=null,Nt=null;const Gt=new Ne(0,0,Q,mt),le=new Ne(0,0,Q,mt);let ve=!1;const be=new ml;let xe=!1,st=!1;const pt=new we,zt=new P,Zt=new Ne,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pe=!1;function De(){return k===null?nt:1}let D=n;function ut(S,V){return e.getContext(S,V)}try{const S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${il}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",vt,!1),D===null){const V="webgl2";if(D=ut(V,S),D===null)throw ut(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ct,ot,at,Rt,_t,At,ie,ee,A,x,Y,tt,lt,it,Pt,Tt,Mt,Yt,ft,Ft,ne,jt,Lt,ae;function z(){ct=new Yg(D),ct.init(),jt=new Rv(D,ct),ot=new kg(D,ct,t,jt),at=new Av(D,ct),ot.reversedDepthBuffer&&p&&at.buffers.depth.setReversed(!0),Rt=new Zg(D),_t=new pv,At=new Cv(D,ct,at,_t,ot,jt,Rt),ie=new Vg(E),ee=new $g(E),A=new np(D),Lt=new Bg(D,A),x=new qg(D,A,Rt,Lt),Y=new Jg(D,x,A,Rt),ft=new Kg(D,ot,At),Tt=new Hg(_t),tt=new dv(E,ie,ee,ct,ot,Lt,Tt),lt=new Nv(E,_t),it=new gv,Pt=new Sv(ct),Yt=new Og(E,ie,ee,at,Y,g,l),Mt=new Tv(E,Y,ot),ae=new Fv(D,Rt,ot,at),Ft=new zg(D,ct,Rt),ne=new jg(D,ct,Rt),Rt.programs=tt.programs,E.capabilities=ot,E.extensions=ct,E.properties=_t,E.renderLists=it,E.shadowMap=Mt,E.state=at,E.info=Rt}z();const Et=new Iv(E,D);this.xr=Et,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const S=ct.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ct.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(S){S!==void 0&&(nt=S,this.setSize(Q,mt,!1))},this.getSize=function(S){return S.set(Q,mt)},this.setSize=function(S,V,Z=!0){if(Et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=S,mt=V,e.width=Math.floor(S*nt),e.height=Math.floor(V*nt),Z===!0&&(e.style.width=S+"px",e.style.height=V+"px"),this.setViewport(0,0,S,V)},this.getDrawingBufferSize=function(S){return S.set(Q*nt,mt*nt).floor()},this.setDrawingBufferSize=function(S,V,Z){Q=S,mt=V,nt=Z,e.width=Math.floor(S*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,S,V)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(Gt)},this.setViewport=function(S,V,Z,J){S.isVector4?Gt.set(S.x,S.y,S.z,S.w):Gt.set(S,V,Z,J),at.viewport(L.copy(Gt).multiplyScalar(nt).round())},this.getScissor=function(S){return S.copy(le)},this.setScissor=function(S,V,Z,J){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,V,Z,J),at.scissor(W.copy(le).multiplyScalar(nt).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(S){at.setScissorTest(ve=S)},this.setOpaqueSort=function(S){wt=S},this.setTransparentSort=function(S){Nt=S},this.getClearColor=function(S){return S.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(S=!0,V=!0,Z=!0){let J=0;if(S){let H=!1;if(k!==null){const St=k.texture.format;H=St===ul||St===hl||St===cl}if(H){const St=k.texture.type,It=St===Gn||St===Pi||St===Xr||St===$r||St===ol||St===al,Vt=Yt.getClearColor(),kt=Yt.getClearAlpha(),Qt=Vt.r,re=Vt.g,Jt=Vt.b;It?(v[0]=Qt,v[1]=re,v[2]=Jt,v[3]=kt,D.clearBufferuiv(D.COLOR,0,v)):(y[0]=Qt,y[1]=re,y[2]=Jt,y[3]=kt,D.clearBufferiv(D.COLOR,0,y))}else J|=D.COLOR_BUFFER_BIT}V&&(J|=D.DEPTH_BUFFER_BIT),Z&&(J|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Yt.dispose(),it.dispose(),Pt.dispose(),_t.dispose(),ie.dispose(),ee.dispose(),Y.dispose(),Lt.dispose(),ae.dispose(),tt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",An),Et.removeEventListener("sessionend",ns),Xn.stop()};function Dt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const S=Rt.autoReset,V=Mt.enabled,Z=Mt.autoUpdate,J=Mt.needsUpdate,H=Mt.type;z(),Rt.autoReset=S,Mt.enabled=V,Mt.autoUpdate=Z,Mt.needsUpdate=J,Mt.type=H}function vt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ht(S){const V=S.target;V.removeEventListener("dispose",ht),Wt(V)}function Wt(S){oe(S),_t.remove(S)}function oe(S){const V=_t.get(S).programs;V!==void 0&&(V.forEach(function(Z){tt.releaseProgram(Z)}),S.isShaderMaterial&&tt.releaseShaderCache(S))}this.renderBufferDirect=function(S,V,Z,J,H,St){V===null&&(V=$t);const It=H.isMesh&&H.matrixWorld.determinant()<0,Vt=ro(S,V,Z,J,H);at.setMaterial(J,It);let kt=Z.index,Qt=1;if(J.wireframe===!0){if(kt=x.getWireframeAttribute(Z),kt===void 0)return;Qt=2}const re=Z.drawRange,Jt=Z.attributes.position;let _e=re.start*Qt,Se=(re.start+re.count)*Qt;St!==null&&(_e=Math.max(_e,St.start*Qt),Se=Math.min(Se,(St.start+St.count)*Qt)),kt!==null?(_e=Math.max(_e,0),Se=Math.min(Se,kt.count)):Jt!=null&&(_e=Math.max(_e,0),Se=Math.min(Se,Jt.count));const He=Se-_e;if(He<0||He===1/0)return;Lt.setup(H,J,Vt,Z,kt);let Le,Pe=Ft;if(kt!==null&&(Le=A.get(kt),Pe=ne,Pe.setIndex(Le)),H.isMesh)J.wireframe===!0?(at.setLineWidth(J.wireframeLinewidth*De()),Pe.setMode(D.LINES)):Pe.setMode(D.TRIANGLES);else if(H.isLine){let te=J.linewidth;te===void 0&&(te=1),at.setLineWidth(te*De()),H.isLineSegments?Pe.setMode(D.LINES):H.isLineLoop?Pe.setMode(D.LINE_LOOP):Pe.setMode(D.LINE_STRIP)}else H.isPoints?Pe.setMode(D.POINTS):H.isSprite&&Pe.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)jr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))Pe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const te=H._multiDrawStarts,Be=H._multiDrawCounts,fe=H._multiDrawCount,rn=kt?A.get(kt).bytesPerElement:1,Fe=_t.get(J).currentProgram.getUniforms();for(let ln=0;ln<fe;ln++)Fe.setValue(D,"_gl_DrawID",ln),Pe.render(te[ln]/rn,Be[ln])}else if(H.isInstancedMesh)Pe.renderInstances(_e,He,H.count);else if(Z.isInstancedBufferGeometry){const te=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Be=Math.min(Z.instanceCount,te);Pe.renderInstances(_e,He,Be)}else Pe.render(_e,He)};function Re(S,V,Z){S.transparent===!0&&S.side===Pn&&S.forceSinglePass===!1?(S.side=mn,S.needsUpdate=!0,ki(S,V,Z),S.side=fi,S.needsUpdate=!0,ki(S,V,Z),S.side=Pn):ki(S,V,Z)}this.compile=function(S,V,Z=null){Z===null&&(Z=S),m=Pt.get(Z),m.init(V),C.push(m),Z.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),S!==Z&&S.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();const J=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const St=H.material;if(St)if(Array.isArray(St))for(let It=0;It<St.length;It++){const Vt=St[It];Re(Vt,Z,H),J.add(Vt)}else Re(St,Z,H),J.add(St)}),m=C.pop(),J},this.compileAsync=function(S,V,Z=null){const J=this.compile(S,V,Z);return new Promise(H=>{function St(){if(J.forEach(function(It){_t.get(It).currentProgram.isReady()&&J.delete(It)}),J.size===0){H(S);return}setTimeout(St,10)}ct.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Me=null;function dn(S){Me&&Me(S)}function An(){Xn.stop()}function ns(){Xn.start()}const Xn=new Fh;Xn.setAnimationLoop(dn),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(S){Me=S,Et.setAnimationLoop(S),S===null?Xn.stop():Xn.start()},Et.addEventListener("sessionstart",An),Et.addEventListener("sessionend",ns),this.render=function(S,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(V),V=Et.getCamera()),S.isScene===!0&&S.onBeforeRender(E,S,V,k),m=Pt.get(S,C.length),m.init(V),C.push(m),pt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),be.setFromProjectionMatrix(pt,Vn,V.reversedDepth),st=this.localClippingEnabled,xe=Tt.init(this.clippingPlanes,st),_=it.get(S,I.length),_.init(),I.push(_),Et.enabled===!0&&Et.isPresenting===!0){const St=E.xr.getDepthSensingMesh();St!==null&&Er(St,V,-1/0,E.sortObjects)}Er(S,V,0,E.sortObjects),_.finish(),E.sortObjects===!0&&_.sort(wt,Nt),pe=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,pe&&Yt.addToRenderList(_,S),this.info.render.frame++,xe===!0&&Tt.beginShadows();const Z=m.state.shadowsArray;Mt.render(Z,S,V),xe===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=_.opaque,H=_.transmissive;if(m.setupLights(),V.isArrayCamera){const St=V.cameras;if(H.length>0)for(let It=0,Vt=St.length;It<Vt;It++){const kt=St[It];Bi(J,H,S,kt)}pe&&Yt.render(S);for(let It=0,Vt=St.length;It<Vt;It++){const kt=St[It];Oi(_,S,kt,kt.viewport)}}else H.length>0&&Bi(J,H,S,V),pe&&Yt.render(S),Oi(_,S,V);k!==null&&B===0&&(At.updateMultisampleRenderTarget(k),At.updateRenderTargetMipmap(k)),S.isScene===!0&&S.onAfterRender(E,S,V),Lt.resetDefaultState(),b=-1,T=null,C.pop(),C.length>0?(m=C[C.length-1],xe===!0&&Tt.setGlobalState(E.clippingPlanes,m.state.camera)):m=null,I.pop(),I.length>0?_=I[I.length-1]:_=null};function Er(S,V,Z,J){if(S.visible===!1)return;if(S.layers.test(V.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(V);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||be.intersectsSprite(S)){J&&Zt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(pt);const It=Y.update(S),Vt=S.material;Vt.visible&&_.push(S,It,Vt,Z,Zt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||be.intersectsObject(S))){const It=Y.update(S),Vt=S.material;if(J&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Zt.copy(S.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Zt.copy(It.boundingSphere.center)),Zt.applyMatrix4(S.matrixWorld).applyMatrix4(pt)),Array.isArray(Vt)){const kt=It.groups;for(let Qt=0,re=kt.length;Qt<re;Qt++){const Jt=kt[Qt],_e=Vt[Jt.materialIndex];_e&&_e.visible&&_.push(S,It,_e,Z,Zt.z,Jt)}}else Vt.visible&&_.push(S,It,Vt,Z,Zt.z,null)}}const St=S.children;for(let It=0,Vt=St.length;It<Vt;It++)Er(St[It],V,Z,J)}function Oi(S,V,Z,J){const H=S.opaque,St=S.transmissive,It=S.transparent;m.setupLightsView(Z),xe===!0&&Tt.setGlobalState(E.clippingPlanes,Z),J&&at.viewport(L.copy(J)),H.length>0&&zi(H,V,Z),St.length>0&&zi(St,V,Z),It.length>0&&zi(It,V,Z),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Bi(S,V,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new Li(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?ts:Gn,minFilter:Ci,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const St=m.state.transmissionRenderTarget[J.id],It=J.viewport||L;St.setSize(It.z*E.transmissionResolutionScale,It.w*E.transmissionResolutionScale);const Vt=E.getRenderTarget(),kt=E.getActiveCubeFace(),Qt=E.getActiveMipmapLevel();E.setRenderTarget(St),E.getClearColor(j),K=E.getClearAlpha(),K<1&&E.setClearColor(16777215,.5),E.clear(),pe&&Yt.render(Z);const re=E.toneMapping;E.toneMapping=ui;const Jt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),xe===!0&&Tt.setGlobalState(E.clippingPlanes,J),zi(S,Z,J),At.updateMultisampleRenderTarget(St),At.updateRenderTargetMipmap(St),ct.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let Se=0,He=V.length;Se<He;Se++){const Le=V[Se],Pe=Le.object,te=Le.geometry,Be=Le.material,fe=Le.group;if(Be.side===Pn&&Pe.layers.test(J.layers)){const rn=Be.side;Be.side=mn,Be.needsUpdate=!0,is(Pe,Z,J,te,Be,fe),Be.side=rn,Be.needsUpdate=!0,_e=!0}}_e===!0&&(At.updateMultisampleRenderTarget(St),At.updateRenderTargetMipmap(St))}E.setRenderTarget(Vt,kt,Qt),E.setClearColor(j,K),Jt!==void 0&&(J.viewport=Jt),E.toneMapping=re}function zi(S,V,Z){const J=V.isScene===!0?V.overrideMaterial:null;for(let H=0,St=S.length;H<St;H++){const It=S[H],Vt=It.object,kt=It.geometry,Qt=It.group;let re=It.material;re.allowOverride===!0&&J!==null&&(re=J),Vt.layers.test(Z.layers)&&is(Vt,V,Z,kt,re,Qt)}}function is(S,V,Z,J,H,St){S.onBeforeRender(E,V,Z,J,H,St),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(E,V,Z,J,S,St),H.transparent===!0&&H.side===Pn&&H.forceSinglePass===!1?(H.side=mn,H.needsUpdate=!0,E.renderBufferDirect(Z,V,J,H,S,St),H.side=fi,H.needsUpdate=!0,E.renderBufferDirect(Z,V,J,H,S,St),H.side=Pn):E.renderBufferDirect(Z,V,J,H,S,St),S.onAfterRender(E,V,Z,J,H,St)}function ki(S,V,Z){V.isScene!==!0&&(V=$t);const J=_t.get(S),H=m.state.lights,St=m.state.shadowsArray,It=H.state.version,Vt=tt.getParameters(S,H.state,St,V,Z),kt=tt.getProgramCacheKey(Vt);let Qt=J.programs;J.environment=S.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(S.isMeshStandardMaterial?ee:ie).get(S.envMap||J.environment),J.envMapRotation=J.environment!==null&&S.envMap===null?V.environmentRotation:S.envMapRotation,Qt===void 0&&(S.addEventListener("dispose",ht),Qt=new Map,J.programs=Qt);let re=Qt.get(kt);if(re!==void 0){if(J.currentProgram===re&&J.lightsStateVersion===It)return rs(S,Vt),re}else Vt.uniforms=tt.getUniforms(S),S.onBeforeCompile(Vt,E),re=tt.acquireProgram(Vt,kt),Qt.set(kt,re),J.uniforms=Vt.uniforms;const Jt=J.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Jt.clippingPlanes=Tt.uniform),rs(S,Vt),J.needsLights=Hi(S),J.lightsStateVersion=It,J.needsLights&&(Jt.ambientLightColor.value=H.state.ambient,Jt.lightProbe.value=H.state.probe,Jt.directionalLights.value=H.state.directional,Jt.directionalLightShadows.value=H.state.directionalShadow,Jt.spotLights.value=H.state.spot,Jt.spotLightShadows.value=H.state.spotShadow,Jt.rectAreaLights.value=H.state.rectArea,Jt.ltc_1.value=H.state.rectAreaLTC1,Jt.ltc_2.value=H.state.rectAreaLTC2,Jt.pointLights.value=H.state.point,Jt.pointLightShadows.value=H.state.pointShadow,Jt.hemisphereLights.value=H.state.hemi,Jt.directionalShadowMap.value=H.state.directionalShadowMap,Jt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Jt.spotShadowMap.value=H.state.spotShadowMap,Jt.spotLightMatrix.value=H.state.spotLightMatrix,Jt.spotLightMap.value=H.state.spotLightMap,Jt.pointShadowMap.value=H.state.pointShadowMap,Jt.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=re,J.uniformsList=null,re}function br(S){if(S.uniformsList===null){const V=S.currentProgram.getUniforms();S.uniformsList=$s.seqWithValue(V.seq,S.uniforms)}return S.uniformsList}function rs(S,V){const Z=_t.get(S);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function ro(S,V,Z,J,H){V.isScene!==!0&&(V=$t),At.resetTextureUnits();const St=V.fog,It=J.isMeshStandardMaterial?V.environment:null,Vt=k===null?E.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:gr,kt=(J.isMeshStandardMaterial?ee:ie).get(J.envMap||It),Qt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,re=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Jt=!!Z.morphAttributes.position,_e=!!Z.morphAttributes.normal,Se=!!Z.morphAttributes.color;let He=ui;J.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(He=E.toneMapping);const Le=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Pe=Le!==void 0?Le.length:0,te=_t.get(J),Be=m.state.lights;if(xe===!0&&(st===!0||S!==T)){const Qe=S===T&&J.id===b;Tt.setState(J,S,Qe)}let fe=!1;J.version===te.__version?(te.needsLights&&te.lightsStateVersion!==Be.state.version||te.outputColorSpace!==Vt||H.isBatchedMesh&&te.batching===!1||!H.isBatchedMesh&&te.batching===!0||H.isBatchedMesh&&te.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&te.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&te.instancing===!1||!H.isInstancedMesh&&te.instancing===!0||H.isSkinnedMesh&&te.skinning===!1||!H.isSkinnedMesh&&te.skinning===!0||H.isInstancedMesh&&te.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&te.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&te.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&te.instancingMorph===!1&&H.morphTexture!==null||te.envMap!==kt||J.fog===!0&&te.fog!==St||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==Tt.numPlanes||te.numIntersection!==Tt.numIntersection)||te.vertexAlphas!==Qt||te.vertexTangents!==re||te.morphTargets!==Jt||te.morphNormals!==_e||te.morphColors!==Se||te.toneMapping!==He||te.morphTargetsCount!==Pe)&&(fe=!0):(fe=!0,te.__version=J.version);let rn=te.currentProgram;fe===!0&&(rn=ki(J,V,H));let Fe=!1,ln=!1,mi=!1;const Oe=rn.getUniforms(),_n=te.uniforms;if(at.useProgram(rn.program)&&(Fe=!0,ln=!0,mi=!0),J.id!==b&&(b=J.id,ln=!0),Fe||T!==S){at.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Oe.setValue(D,"projectionMatrix",S.projectionMatrix),Oe.setValue(D,"viewMatrix",S.matrixWorldInverse);const cn=Oe.map.cameraPosition;cn!==void 0&&cn.setValue(D,zt.setFromMatrixPosition(S.matrixWorld)),ot.logarithmicDepthBuffer&&Oe.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Oe.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),T!==S&&(T=S,ln=!0,mi=!0)}if(H.isSkinnedMesh){Oe.setOptional(D,H,"bindMatrix"),Oe.setOptional(D,H,"bindMatrixInverse");const Qe=H.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Oe.setValue(D,"boneTexture",Qe.boneTexture,At))}H.isBatchedMesh&&(Oe.setOptional(D,H,"batchingTexture"),Oe.setValue(D,"batchingTexture",H._matricesTexture,At),Oe.setOptional(D,H,"batchingIdTexture"),Oe.setValue(D,"batchingIdTexture",H._indirectTexture,At),Oe.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Oe.setValue(D,"batchingColorTexture",H._colorsTexture,At));const vn=Z.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&ft.update(H,Z,rn),(ln||te.receiveShadow!==H.receiveShadow)&&(te.receiveShadow=H.receiveShadow,Oe.setValue(D,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(_n.envMap.value=kt,_n.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(_n.envMapIntensity.value=V.environmentIntensity),ln&&(Oe.setValue(D,"toneMappingExposure",E.toneMappingExposure),te.needsLights&&so(_n,mi),St&&J.fog===!0&&lt.refreshFogUniforms(_n,St),lt.refreshMaterialUniforms(_n,J,nt,mt,m.state.transmissionRenderTarget[S.id]),$s.upload(D,br(te),_n,At)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&($s.upload(D,br(te),_n,At),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Oe.setValue(D,"center",H.center),Oe.setValue(D,"modelViewMatrix",H.modelViewMatrix),Oe.setValue(D,"normalMatrix",H.normalMatrix),Oe.setValue(D,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Qe=J.uniformsGroups;for(let cn=0,Tr=Qe.length;cn<Tr;cn++){const $n=Qe[cn];ae.update($n,rn),ae.bind($n,rn)}}return rn}function so(S,V){S.ambientLightColor.needsUpdate=V,S.lightProbe.needsUpdate=V,S.directionalLights.needsUpdate=V,S.directionalLightShadows.needsUpdate=V,S.pointLights.needsUpdate=V,S.pointLightShadows.needsUpdate=V,S.spotLights.needsUpdate=V,S.spotLightShadows.needsUpdate=V,S.rectAreaLights.needsUpdate=V,S.hemisphereLights.needsUpdate=V}function Hi(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(S,V,Z){const J=_t.get(S);J.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),_t.get(S.texture).__webglTexture=V,_t.get(S.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,V){const Z=_t.get(S);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};const oo=D.createFramebuffer();this.setRenderTarget=function(S,V=0,Z=0){k=S,U=V,B=Z;let J=!0,H=null,St=!1,It=!1;if(S){const kt=_t.get(S);if(kt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(D.FRAMEBUFFER,null),J=!1;else if(kt.__webglFramebuffer===void 0)At.setupRenderTarget(S);else if(kt.__hasExternalTextures)At.rebindTextures(S,_t.get(S.texture).__webglTexture,_t.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Jt=S.depthTexture;if(kt.__boundDepthTexture!==Jt){if(Jt!==null&&_t.has(Jt)&&(S.width!==Jt.image.width||S.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(S)}}const Qt=S.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(It=!0);const re=_t.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(re[V])?H=re[V][Z]:H=re[V],St=!0):S.samples>0&&At.useMultisampledRTT(S)===!1?H=_t.get(S).__webglMultisampledFramebuffer:Array.isArray(re)?H=re[Z]:H=re,L.copy(S.viewport),W.copy(S.scissor),q=S.scissorTest}else L.copy(Gt).multiplyScalar(nt).floor(),W.copy(le).multiplyScalar(nt).floor(),q=ve;if(Z!==0&&(H=oo),at.bindFramebuffer(D.FRAMEBUFFER,H)&&J&&at.drawBuffers(S,H),at.viewport(L),at.scissor(W),at.setScissorTest(q),St){const kt=_t.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,kt.__webglTexture,Z)}else if(It){const kt=V;for(let Qt=0;Qt<S.textures.length;Qt++){const re=_t.get(S.textures[Qt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Qt,re.__webglTexture,Z,kt)}}else if(S!==null&&Z!==0){const kt=_t.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,kt.__webglTexture,Z)}b=-1},this.readRenderTargetPixels=function(S,V,Z,J,H,St,It,Vt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=_t.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt){at.bindFramebuffer(D.FRAMEBUFFER,kt);try{const Qt=S.textures[Vt],re=Qt.format,Jt=Qt.type;if(!ot.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=S.width-J&&Z>=0&&Z<=S.height-H&&(S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Vt),D.readPixels(V,Z,J,H,jt.convert(re),jt.convert(Jt),St))}finally{const Qt=k!==null?_t.get(k).__webglFramebuffer:null;at.bindFramebuffer(D.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(S,V,Z,J,H,St,It,Vt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=_t.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt)if(V>=0&&V<=S.width-J&&Z>=0&&Z<=S.height-H){at.bindFramebuffer(D.FRAMEBUFFER,kt);const Qt=S.textures[Vt],re=Qt.format,Jt=Qt.type;if(!ot.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _e=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,_e),D.bufferData(D.PIXEL_PACK_BUFFER,St.byteLength,D.STREAM_READ),S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Vt),D.readPixels(V,Z,J,H,jt.convert(re),jt.convert(Jt),0);const Se=k!==null?_t.get(k).__webglFramebuffer:null;at.bindFramebuffer(D.FRAMEBUFFER,Se);const He=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Df(D,He,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,_e),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,St),D.deleteBuffer(_e),D.deleteSync(He),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,V=null,Z=0){const J=Math.pow(2,-Z),H=Math.floor(S.image.width*J),St=Math.floor(S.image.height*J),It=V!==null?V.x:0,Vt=V!==null?V.y:0;At.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,It,Vt,H,St),at.unbindTexture()};const ao=D.createFramebuffer(),Vi=D.createFramebuffer();this.copyTextureToTexture=function(S,V,Z=null,J=null,H=0,St=null){St===null&&(H!==0?(jr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=H,H=0):St=0);let It,Vt,kt,Qt,re,Jt,_e,Se,He;const Le=S.isCompressedTexture?S.mipmaps[St]:S.image;if(Z!==null)It=Z.max.x-Z.min.x,Vt=Z.max.y-Z.min.y,kt=Z.isBox3?Z.max.z-Z.min.z:1,Qt=Z.min.x,re=Z.min.y,Jt=Z.isBox3?Z.min.z:0;else{const vn=Math.pow(2,-H);It=Math.floor(Le.width*vn),Vt=Math.floor(Le.height*vn),S.isDataArrayTexture?kt=Le.depth:S.isData3DTexture?kt=Math.floor(Le.depth*vn):kt=1,Qt=0,re=0,Jt=0}J!==null?(_e=J.x,Se=J.y,He=J.z):(_e=0,Se=0,He=0);const Pe=jt.convert(V.format),te=jt.convert(V.type);let Be;V.isData3DTexture?(At.setTexture3D(V,0),Be=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(At.setTexture2DArray(V,0),Be=D.TEXTURE_2D_ARRAY):(At.setTexture2D(V,0),Be=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);const fe=D.getParameter(D.UNPACK_ROW_LENGTH),rn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Fe=D.getParameter(D.UNPACK_SKIP_PIXELS),ln=D.getParameter(D.UNPACK_SKIP_ROWS),mi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Le.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Le.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Qt),D.pixelStorei(D.UNPACK_SKIP_ROWS,re),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Jt);const Oe=S.isDataArrayTexture||S.isData3DTexture,_n=V.isDataArrayTexture||V.isData3DTexture;if(S.isDepthTexture){const vn=_t.get(S),Qe=_t.get(V),cn=_t.get(vn.__renderTarget),Tr=_t.get(Qe.__renderTarget);at.bindFramebuffer(D.READ_FRAMEBUFFER,cn.__webglFramebuffer),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,Tr.__webglFramebuffer);for(let $n=0;$n<kt;$n++)Oe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.get(S).__webglTexture,H,Jt+$n),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.get(V).__webglTexture,St,He+$n)),D.blitFramebuffer(Qt,re,It,Vt,_e,Se,It,Vt,D.DEPTH_BUFFER_BIT,D.NEAREST);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||_t.has(S)){const vn=_t.get(S),Qe=_t.get(V);at.bindFramebuffer(D.READ_FRAMEBUFFER,ao),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vi);for(let cn=0;cn<kt;cn++)Oe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vn.__webglTexture,H,Jt+cn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vn.__webglTexture,H),_n?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qe.__webglTexture,St,He+cn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qe.__webglTexture,St),H!==0?D.blitFramebuffer(Qt,re,It,Vt,_e,Se,It,Vt,D.COLOR_BUFFER_BIT,D.NEAREST):_n?D.copyTexSubImage3D(Be,St,_e,Se,He+cn,Qt,re,It,Vt):D.copyTexSubImage2D(Be,St,_e,Se,Qt,re,It,Vt);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else _n?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(Be,St,_e,Se,He,It,Vt,kt,Pe,te,Le.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(Be,St,_e,Se,He,It,Vt,kt,Pe,Le.data):D.texSubImage3D(Be,St,_e,Se,He,It,Vt,kt,Pe,te,Le):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,St,_e,Se,It,Vt,Pe,te,Le.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,St,_e,Se,Le.width,Le.height,Pe,Le.data):D.texSubImage2D(D.TEXTURE_2D,St,_e,Se,It,Vt,Pe,te,Le);D.pixelStorei(D.UNPACK_ROW_LENGTH,fe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,rn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Fe),D.pixelStorei(D.UNPACK_SKIP_ROWS,ln),D.pixelStorei(D.UNPACK_SKIP_IMAGES,mi),St===0&&V.generateMipmaps&&D.generateMipmap(Be),at.unbindTexture()},this.initRenderTarget=function(S){_t.get(S).__webglFramebuffer===void 0&&At.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?At.setTextureCube(S,0):S.isData3DTexture?At.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?At.setTexture2DArray(S,0):At.setTexture2D(S,0),at.unbindTexture()},this.resetState=function(){U=0,B=0,k=null,at.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}const jc={type:"change"},Tl={type:"start"},Hh={type:"end"},zs=new es,Zc=new Qn,Bv=Math.cos(70*Rf.DEG2RAD),Ze=new P,yn=2*Math.PI,Ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zo=1e-6;class zv extends tp{constructor(t,e=null){super(t,e),this.state=Ue.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ri.ROTATE,MIDDLE:Ri.DOLLY,RIGHT:Ri.PAN},this.touches={ONE:ar.ROTATE,TWO:ar.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Di,this._lastTargetPosition=new P,this._quat=new Di().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ja,this._sphericalDelta=new Ja,this._scale=1,this._panOffset=new P,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new P,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Hv.bind(this),this._onPointerDown=kv.bind(this),this._onPointerUp=Vv.bind(this),this._onContextMenu=jv.bind(this),this._onMouseWheel=Xv.bind(this),this._onKeyDown=$v.bind(this),this._onTouchStart=Yv.bind(this),this._onTouchMove=qv.bind(this),this._onMouseDown=Gv.bind(this),this._onMouseMove=Wv.bind(this),this._interceptControlDown=Zv.bind(this),this._interceptControlUp=Kv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jc),this.update(),this.state=Ue.NONE}update(t=null){const e=this.object.position;Ze.copy(e).sub(this.target),Ze.applyQuaternion(this._quat),this._spherical.setFromVector3(Ze),this.autoRotate&&this.state===Ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=yn:n>Math.PI&&(n-=yn),r<-Math.PI?r+=yn:r>Math.PI&&(r-=yn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Ze.setFromSpherical(this._spherical),Ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Ze.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(zs.origin.copy(this.object.position),zs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zs.direction))<Bv?this.object.lookAt(this.target):(Zc.setFromNormalAndCoplanarPoint(this.object.up,this.target),zs.intersectPlane(Zc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Zo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zo||this._lastTargetPosition.distanceToSquared(this.target)>Zo?(this.dispatchEvent(jc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?yn/60*this.autoRotateSpeed*t:yn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ze.setFromMatrixColumn(e,0),Ze.multiplyScalar(-t),this._panOffset.add(Ze)}_panUp(t,e){this.screenSpacePanning===!0?Ze.setFromMatrixColumn(e,1):(Ze.setFromMatrixColumn(e,0),Ze.crossVectors(this.object.up,Ze)),Ze.multiplyScalar(t),this._panOffset.add(Ze)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Ze.copy(r).sub(this.target);let s=Ze.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,o=n.width,a=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function kv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Hv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Vv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hh),this.state=Ue.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Gv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ri.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ue.DOLLY;break;case Ri.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ue.ROTATE}break;case Ri.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ue.PAN}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(Tl)}function Wv(i){switch(this.state){case Ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Xv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ue.NONE||(i.preventDefault(),this.dispatchEvent(Tl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Hh))}function $v(i){this.enabled!==!1&&this._handleKeyDown(i)}function Yv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ar.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ue.TOUCH_ROTATE;break;case ar.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ue.TOUCH_PAN;break;default:this.state=Ue.NONE}break;case 2:switch(this.touches.TWO){case ar.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ue.TOUCH_DOLLY_PAN;break;case ar.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ue.TOUCH_DOLLY_ROTATE;break;default:this.state=Ue.NONE}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(Tl)}function qv(i){switch(this._trackPointer(i),this.state){case Ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ue.NONE}}function jv(i){this.enabled!==!1&&i.preventDefault()}function Zv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Kv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Jv extends Eh{constructor(){super();const t=new Mr;t.deleteAttribute("uv");const e=new Za({side:mn}),n=new Za,r=new jd(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new $e(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new rd(t,n,6),a=new qe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new $e(t,rr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new $e(t,rr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new $e(t,rr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new $e(t,rr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const p=new $e(t,rr(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const g=new $e(t,rr(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function rr(i){return new Wd({color:0,emissive:16777215,emissiveIntensity:i})}const Qv={front:new P(0,.02,1),back:new P(0,.02,-1),left:new P(-1,.02,0),right:new P(1,.02,0),top:new P(0,1,1e-4),bottom:new P(0,-1,1e-4)};class t0{renderer;scene;perspCamera;orthoCamera;controls;raycaster=new Jd;camera;projection="persp";container;groundPlane=new Qn(new P(0,1,0),0);frustumSize=16;tween=null;lastFrame=performance.now();constructor(t){this.container=t,this.renderer=new Ov({antialias:!0,alpha:!1,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t.clientWidth||window.innerWidth,t.clientHeight||window.innerHeight),this.renderer.toneMapping=sh,this.renderer.toneMappingExposure=1.05,t.appendChild(this.renderer.domElement),this.scene=new Eh,this.scene.background=new ge(1184535);const e=new Qa(this.renderer);this.scene.environment=e.fromScene(new Jv,.04).texture,this.scene.environmentIntensity=.35;const n=new Yd(14673909,855826,1.1);this.scene.add(n);const r=new Sc(16777215,2.1);r.position.set(7,13,9),this.scene.add(r);const s=new Sc(10336767,.55);s.position.set(-9,6,-7),this.scene.add(s);const o=new Qd(1.2,48,4014925,2369324),a=o.material;a.transparent=!0,a.opacity=.85,this.scene.add(o);const l=new _l(new ke().setFromPoints([new P(-.6,2e-6,0),new P(.6,2e-6,0)]),new fr({color:5017087,transparent:!0,opacity:.22}));this.scene.add(l),this.perspCamera=new Tn(42,1,.002,40),this.perspCamera.position.set(.24,.21,.32),this.perspCamera.lookAt(0,.04,0),this.orthoCamera=new El(-.2,.2,.2,-.2,.002,40),this.orthoCamera.position.copy(this.perspCamera.position),this.orthoCamera.lookAt(0,.04,0),this.camera=this.perspCamera,this.controls=new zv(this.camera,this.renderer.domElement),this.controls.target.set(0,.04,0),this.controls.enableDamping=!0,this.controls.dampingFactor=.1,this.controls.screenSpacePanning=!0,this.controls.minDistance=.05,this.controls.maxDistance=4,this.controls.zoomSpeed=.9,this.controls.update(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.renderer.setAnimationLoop(()=>this.frame())}setLeftDrag(t){const e=this.controls.mouseButtons;e.LEFT=t==="rotate"?Ri.ROTATE:null}setProjection(t){if(t===this.projection)return;const e=this.camera.position.clone(),n=this.controls.target.clone();this.projection=t,t==="ortho"?(this.orthoCamera.position.copy(e),this.orthoCamera.zoom=1,this.camera=this.orthoCamera):(this.perspCamera.position.copy(e),this.camera=this.perspCamera),this.controls.object=this.camera,this.camera.lookAt(n),this.resize(),this.controls.update()}setView(t){const e=Math.max(this.camera.position.distanceTo(this.controls.target),.3),n=this.controls.target.clone().add(Qv[t].clone().normalize().multiplyScalar(e));this.tween={from:this.camera.position.clone(),to:n,t:0}}orbit(t,e){const n=this.camera.position.clone().sub(this.controls.target),r=new Ja().setFromVector3(n);r.theta-=t,r.phi=Math.min(Math.PI-.06,Math.max(.06,r.phi-e)),n.setFromSpherical(r),this.camera.position.copy(this.controls.target).add(n),this.camera.lookAt(this.controls.target)}dolly(t){if(this.projection==="ortho"){this.orthoCamera.zoom=Math.min(8,Math.max(.2,this.orthoCamera.zoom*t)),this.orthoCamera.updateProjectionMatrix();return}const e=this.camera.position.clone().sub(this.controls.target);e.setLength(Math.min(4,Math.max(.05,e.length()*t))),this.camera.position.copy(this.controls.target).add(e)}pan(t,e){const n=this.camera.position.distanceTo(this.controls.target)*.0016,r=new P().setFromMatrixColumn(this.camera.matrix,0),s=new P().setFromMatrixColumn(this.camera.matrix,1),o=r.multiplyScalar(-t*n).add(s.multiplyScalar(e*n));this.camera.position.add(o),this.controls.target.add(o),this.camera.lookAt(this.controls.target)}get isTweening(){return this.tween!==null}groundPoint(t,e){const n=this.ray(t,e),r=new P;return n.ray.intersectPlane(this.groundPlane,r)?r:null}pick(t,e,n){return this.ray(e,n).intersectObject(t,!1)}screenOf(t){const e=this.renderer.domElement.getBoundingClientRect(),n=t.clone().project(this.camera);return{x:e.left+(n.x+1)/2*e.width,y:e.top+(1-n.y)/2*e.height}}ray(t,e){const n=this.renderer.domElement.getBoundingClientRect(),r=new yt((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1);return this.raycaster.setFromCamera(r,this.camera),this.raycaster}resize(){const t=this.container.clientWidth||window.innerWidth,e=this.container.clientHeight||window.innerHeight;this.renderer.setSize(t,e,!1);const n=t/Math.max(e,1);this.perspCamera.aspect=n,this.perspCamera.updateProjectionMatrix(),this.orthoCamera.left=-this.frustumSize*n/2,this.orthoCamera.right=this.frustumSize*n/2,this.orthoCamera.top=this.frustumSize/2,this.orthoCamera.bottom=-this.frustumSize/2,this.orthoCamera.updateProjectionMatrix()}frame(){const t=performance.now(),e=Math.min((t-this.lastFrame)/1e3,.05);if(this.lastFrame=t,this.tween){this.tween.t+=e/.32;const n=Math.min(this.tween.t,1),r=1-Math.pow(1-n,3);this.camera.position.lerpVectors(this.tween.from,this.tween.to,r),this.camera.lookAt(this.controls.target),n>=1&&(this.tween=null)}this.controls.update(),this.renderer.render(this.scene,this.camera)}}const Vh=.001,ye=i=>i*Vh,Bn=i=>i/Vh,sr=i=>{const t=Math.abs(i);return t<.01?i.toFixed(3):t<1?i.toFixed(2):String(Math.round(i*100)/100)},on={weld:ye(.001),coplanarDot:1-1e-4,planeOffset:ye(.002),booleanOverlap:ye(.004),pickRadiusPx:9,snap:ye(.25),minVolume:ye(.1)**3},Ko=i=>Math.round(i/on.weld),ci=(i,t,e)=>`${Ko(i)}|${Ko(t)}|${Ko(e)}`,Ys=ye(.4),e0=ye(.2);function Qr(i){return i.kind==="rect"?{kind:"rect",x0:Math.min(i.x0,i.x1),x1:Math.max(i.x0,i.x1),z0:Math.min(i.z0,i.z1),z1:Math.max(i.z0,i.z1)}:{kind:"circle",cx:i.cx,cz:i.cz,r:Math.max(Ys/2,i.r)}}function n0(i){return i.kind==="rect"?Math.abs(i.x1-i.x0)>Ys&&Math.abs(i.z1-i.z0)>Ys:i.r>Ys/2}function i0(i,t=0,e=96){if(i.kind==="rect"){const r=Qr(i);return[new P(r.x0,t,r.z0),new P(r.x1,t,r.z0),new P(r.x1,t,r.z1),new P(r.x0,t,r.z1)]}const n=[];for(let r=0;r<e;r+=1){const s=r/e*Math.PI*2;n.push(new P(i.cx+Math.cos(s)*i.r,t,i.cz+Math.sin(s)*i.r))}return n}function Gh(i){let t=0;for(let e=0;e<i.length;e+=1){const n=i[e],r=i[(e+1)%i.length];t+=n.x*r.y-r.x*n.y}return t/2}function r0(i){const t=new Ml;if(i.kind==="rect"){const e=Qr(i);let n=[new yt(e.x0,-e.z0),new yt(e.x1,-e.z0),new yt(e.x1,-e.z1),new yt(e.x0,-e.z1)];Gh(n)<0&&(n=n.reverse()),t.moveTo(n[0].x,n[0].y);for(let r=1;r<n.length;r+=1)t.lineTo(n[r].x,n[r].y);t.closePath()}else t.absarc(i.cx,-i.cz,i.r,0,Math.PI*2,!1);return t}function Jo(i,t){const e=Math.max(e0,Math.abs(t)),n=new eo(r0(Qr(i)),{depth:e,steps:1,bevelEnabled:!1,curveSegments:96});return n.rotateX(-Math.PI/2),n.deleteAttribute("uv"),n.computeVertexNormals(),n}function Qo(i){const t=i.index?i.toNonIndexed():i.clone();for(const e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&t.deleteAttribute(e);return t.attributes.normal||t.computeVertexNormals(),t.morphAttributes={},t.clearGroups(),t}function el(i,t,e){const n=t*9,r=i[n],s=i[n+1],o=i[n+2],a=i[n+3]-r,l=i[n+4]-s,c=i[n+5]-o,h=i[n+6]-r,u=i[n+7]-s,p=i[n+8]-o;let g=l*p-c*u,v=c*h-a*p,y=a*u-l*h;const _=Math.hypot(g,v,y);return _<1e-16?!1:(g/=_,v/=_,y/=_,e.nx=g,e.ny=v,e.nz=y,e.d=g*r+v*s+y*o,e.area=_/2,!0)}function ta(i,t){const e=i.attributes.position,n=e.array,r=Math.floor(e.count/3);if(t<0||t>=r)return null;const s={nx:0,ny:0,nz:0,d:0,area:0};if(!el(n,t,s))return null;const o={...s},a=new Array(r).fill(!1),l=new Map,c=new Map,h=new Map,u=new Map;let p=0;for(let L=0;L<r;L+=1){if(!el(n,L,s)||s.nx*o.nx+s.ny*o.ny+s.nz*o.nz<on.coplanarDot||Math.abs(s.d-o.d)>on.planeOffset)continue;a[L]=!0,p+=s.area;const W=L*9,q=[];for(let j=0;j<3;j+=1){const K=W+j*3;q.push(ci(n[K],n[K+1],n[K+2]))}for(let j=0;j<3;j+=1){const K=q[j],Q=q[(j+1)%3],mt=K<Q?`${K}~${Q}`:`${Q}~${K}`;h.set(mt,(h.get(mt)??0)+1),c.set(mt,[K,Q]),u.has(K)||u.set(K,new P(n[W+j*3],n[W+j*3+1],n[W+j*3+2]))}l.set(L,[0,1,2].map(j=>{const K=q[j],Q=q[(j+1)%3];return K<Q?`${K}~${Q}`:`${Q}~${K}`}))}if(!a[t])return null;const g=new Map;for(const[L,W]of l)for(const q of W){const j=g.get(q);j?j.push(L):g.set(q,[L])}const v=[],y=new Set([t]),_=[t];for(;_.length;){const L=_.pop();v.push(L);for(const W of l.get(L)??[])for(const q of g.get(W)??[])!y.has(q)&&a[q]&&(y.add(q),_.push(q))}const m=new Map,I=new Set;for(const L of v)for(const W of l.get(L)??[])if(h.get(W)===1){const q=c.get(W);m.set(q[0],q[1]),I.add(q[0])}let C=[];const E=new Set;for(const L of I){if(E.has(L))continue;const W=[L];E.add(L);let q=m.get(L),j=0;for(;q&&q!==L&&j<1e5;)W.push(q),E.add(q),q=m.get(q),j+=1;W.length>C.length&&(C=W)}if(C.length<3)return null;const F=C.map(L=>u.get(L).clone()),U=F[0].clone(),B=new P(o.nx,o.ny,o.nz),k=F[1].clone().sub(U);if(k.lengthSq()<1e-18)return null;k.normalize();const b=new P().crossVectors(B,k).normalize(),T=F.map(L=>{const W=L.clone().sub(U);return new yt(W.dot(k),W.dot(b))});return Gh(T)<0&&F.reverse(),{normal:B,origin:U,u:k,v:b,loop:F,triIndices:v,area:p}}function Kc(i,t){const e=on.booleanOverlap,n=Math.abs(t),r=i.loop.map(l=>{const c=l.clone().sub(i.origin);return new yt(c.dot(i.u),c.dot(i.v))}),s=new Ml(r),o=new eo(s,{depth:n+e,steps:1,bevelEnabled:!1,curveSegments:1});o.translate(0,0,t>0?-e:-n);const a=new we().makeBasis(i.u,i.v,i.normal);return a.setPosition(i.origin),o.applyMatrix4(a),o.deleteAttribute("uv"),o.computeVertexNormals(),o}function Jc(i,t){const e=i.attributes.position.array,n=Math.floor(e.length/9),r={nx:0,ny:0,nz:0,d:0,area:0},s=[];for(let o=0;o<n;o+=1){if(!el(e,o,r)||Math.abs(r.nx*t.x+r.ny*t.y+r.nz*t.z)<on.coplanarDot)continue;const a=r.nx*t.x+r.ny*t.y+r.nz*t.z>0?r.d:-r.d;let l=!1;for(const c of s)if(Math.abs(c-a)<=on.planeOffset){l=!0;break}l||s.push(a)}return s.sort((o,a)=>o-a)}function ks(i){const t=i.attributes.position.array,e=Math.floor(t.length/9),n=new Map,r=new Set;let s=0;for(let g=0;g<e;g+=1){const v=g*9;s+=(t[v]*(t[v+4]*t[v+8]-t[v+5]*t[v+7])-t[v+1]*(t[v+3]*t[v+8]-t[v+5]*t[v+6])+t[v+2]*(t[v+3]*t[v+7]-t[v+4]*t[v+6]))/6;for(let y=0;y<3;y+=1){const _=v+y*3,m=v+(y+1)%3*3,I=ci(t[_],t[_+1],t[_+2]),C=ci(t[m],t[m+1],t[m+2]);r.add(I);const E=I<C?`${I}~${C}`:`${C}~${I}`;n.set(E,(n.get(E)??0)+1)}}let o=0,a=0;for(const g of n.values())g===1?o+=1:g>2&&(a+=1);const l=r.size,c=n.size,h=e,u=h>0?Math.round((2-(l-c+h))/2):0,p=[];return a>0&&p.push(`${a} 条非流形边`),o>0&&p.push(`${o} 条开放边`),s<=0&&p.push("法线朝向/体积异常"),{triangles:e,vertices:l,edges:c,boundaryEdges:o,nonManifoldEdges:a,volumeMm3:s*1e9,genus:u,printable:p.length===0,reasons:p}}function s0(i,t=1e3){const e=i.attributes.position,n=e.array,r=Math.floor(e.count/3),s=new ArrayBuffer(84+r*50),o=new DataView(s),a="shapr-clone binary STL - manifold mesh kernel (not B-rep) units:mm",l=new Uint8Array(s,0,80);for(let h=0;h<Math.min(80,a.length);h+=1)l[h]=a.charCodeAt(h)&127;o.setUint32(80,r,!0);let c=84;for(let h=0;h<r;h+=1){const u=h*9,p=n[u],g=n[u+1],v=n[u+2],y=n[u+3]-p,_=n[u+4]-g,m=n[u+5]-v,I=n[u+6]-p,C=n[u+7]-g,E=n[u+8]-v;let F=_*E-m*C,U=m*I-y*E,B=y*C-_*I;const k=Math.hypot(F,U,B)||1;F/=k,U/=k,B/=k,o.setFloat32(c,F,!0),o.setFloat32(c+4,U,!0),o.setFloat32(c+8,B,!0);for(let b=0;b<9;b+=1)o.setFloat32(c+12+b*4,n[u+b]*t,!0);o.setUint16(c+48,0,!0),c+=50}return{buffer:s,triangles:r}}const o0="modulepreload",a0=function(i,t){return new URL(i,t).href},Qc={},l0=function(t,e,n){let r=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");r=c(e.map(h=>{if(h=a0(h,n),h in Qc)return;Qc[h]=!0;const u=h.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(!!n)for(let y=o.length-1;y>=0;y--){const _=o[y];if(_.href===h&&(!u||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${p}`))return;const v=document.createElement("link");if(v.rel=u?"stylesheet":o0,u||(v.as="script"),v.crossOrigin="",v.href=h,l&&v.setAttribute("nonce",l),document.head.appendChild(v),u)return new Promise((y,_)=>{v.addEventListener("load",y),v.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return r.then(o=>{for(const a of o||[])a.status==="rejected"&&s(a.reason);return t().catch(s)})};async function c0(i={}){var t,e=i,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){const{createRequire:f}=await l0(()=>import("./__vite-browser-external-BIHI7g3E.js"),[],import.meta.url);var o=f(import.meta.url)}var a=!1;e.setup=function(){if(a)return;a=!0,e.initTBB();function f(R,O,et=(gt=>gt)){if(O)for(let gt of O)R.push_back(et(gt));return R}function d(R=0){return typeof R!="object"&&(R={segments:R}),{...e._DefaultCircularQuality(),...R}}e.segmentsFor=function(R,O){return e._SegmentsFor(d(O),R)},e.forDivisions=function(R,O){return e._ForDivisions(R,O)};function M(R,O=(et=>et)){const et=[],gt=R.size();for(let Ct=0;Ct<gt;Ct++)et.push(O(R.get(Ct)));return et}function w(R,O,et){const gt={failed:!1,failure:void 0},Ct=Ll(R(gt),O);let qt;try{qt=et(Ct)}finally{Il(Ct)}if(gt.failed)throw qt.delete(),gt.failure;return qt}function N(R){return R._IsEmpty()?R.status():"NoError"}function G(R){const O=N(R);if(O!=="NoError")throw new e.ManifoldError(O)}function $(R){for(const O of R){const et=N(O);if(et!=="NoError"){for(const gt of R)gt.delete();throw new e.ManifoldError(et)}}return R}function X(R){return $([R])[0]}function rt(R){return typeof R?.[0]=="number"||typeof R?.x=="number"}function dt(R){let O=Array.isArray(R)?R:[...R];if(O.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};rt(O[0])&&(O=[O]);const et=O.length;let gt=0,Ct=O!==R;for(let We=0;We<et;We++){let Sn=O[We];Array.isArray(Sn)||(Ct||(O=O.slice(),Ct=!0),Sn=[...Sn],O[We]=Sn),gt+=Sn.length}const qt=new Float64Array(gt*2),Te=new Uint32Array(et+1);let he=0,ze=0;for(let We=0;We<et;We++){const Sn=O[We],Ve=Sn.length;for(let Ar=0;Ar<Ve;Ar++){const Cr=Sn[Ar];Array.isArray(Cr)?(qt[he++]=Cr[0],qt[he++]=Cr[1]):(qt[he++]=Cr.x,qt[he++]=Cr.y)}ze+=Ve,Te[We+1]=ze}return{points:qt,offsets:Te}}function xt(R){return R[0]instanceof Array?{x:R[0][0],y:R[0][1]}:typeof R[0]=="number"?{x:R[0],y:R[1]??0}:R[0]}function bt(R){return R[0]instanceof Array?{x:R[0][0],y:R[0][1],z:R[0][2]}:typeof R[0]=="number"?{x:R[0],y:R[1]??0,z:R[2]??0}:R[0]}function Ot(R){if(R==="Square")return 0;if(R==="Round")return 1;if(R==="Miter")return 2;if(R==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Bt(R,O){if(R.length!==O)throw new TypeError(`Expected matrix with ${O} elements`)}const Xt=e.CrossSection;function Kt(R,O){if(R instanceof Xt)return O(R);const et=new e.CrossSection(R);try{return O(et)}finally{et.delete()}}e.CrossSection.prototype.translate=function(...R){return this._Translate(xt(R))},e.CrossSection.prototype.scale=function(R){return typeof R=="number"?this._Scale({x:R,y:R}):this._Scale(xt([R]))},e.CrossSection.prototype.transform=function(R){return Bt(R,9),this._Transform(R)},e.CrossSection.prototype.mirror=function(R){return this._Mirror(xt([R]))},e.CrossSection.prototype.warp=function(R){return w(O=>function(et){if(!O.failed)try{const gt=D(et,"double"),Ct=D(et+8,"double"),qt=[gt,Ct];R(qt),ut(et,qt[0],"double"),ut(et+8,qt[1],"double")}catch(gt){O.failed=!0,O.failure=gt}},"vi",O=>this._Warp(O))},e.CrossSection.prototype.warpBatch=function(R){return w(O=>function(et,gt){if(!O.failed)try{const Ct=e.HEAPF64??L;if(!Ct)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");const qt=new Float64Array(Ct.buffer,et,gt*2).slice();R(qt,gt);const Te=e.HEAPF64??L;new Float64Array(Te.buffer,et,gt*2).set(qt)}catch(Ct){O.failed=!0,O.failure=Ct}},"vii",O=>this._WarpBatch(O))},e.CrossSection.prototype.decompose=function(){const R=this._Decompose(),O=M(R);return R.delete(),O},e.CrossSection.prototype.bounds=function(){const R=this._Bounds();return{min:["x","y"].map(O=>R.min[O]),max:["x","y"].map(O=>R.max[O])}},e.CrossSection.prototype.windingNumber=function(R){const O=new e.Vector_vec2;for(const Ct of R)O.push_back(xt([Ct]));const et=this._WindingNumber(O);O.delete();const gt=M(et);return et.delete(),gt},e.CrossSection.prototype.offset=function(R,O="Round",et=2,gt=0){return this._Offset(R,Ot(O),et,d(gt))},e.CrossSection.prototype.simplify=function(R=0){return this._Simplify(R)},e.CrossSection.prototype.extrude=function(R,O=0,et=0,gt=[1,1],Ct=!1){typeof gt=="number"&&(gt=[gt,gt]),gt=xt([gt]);const qt=this._ToPolygons(),Te=e._Extrude(qt,R,O,et,gt);qt.delete();const he=X(Te);if(!Ct)return he;const ze=he._Translate({x:0,y:0,z:-R/2});return he.delete(),ze},e.CrossSection.prototype.revolve=function(R=0,O=360){const et=this._ToPolygons(),gt=e._Revolve(et,d(R),O);return et.delete(),X(gt)},e.CrossSection.prototype.add=function(R){return Kt(R,O=>this._add(O))},e.CrossSection.prototype.subtract=function(R){return Kt(R,O=>this._subtract(O))},e.CrossSection.prototype.intersect=function(R){return Kt(R,O=>this._intersect(O))},e.CrossSection.prototype.toPolygons=function(){const{points:R,offsets:O}=this._ToPolygonsPacked(),et=O.length-1,gt=new Array(et);for(let Ct=0;Ct<et;Ct++){const qt=O[Ct],Te=O[Ct+1],he=new Array(Te-qt);for(let ze=qt,We=0;ze<Te;ze++,We++)he[We]=[R[ze*2],R[ze*2+1]];gt[Ct]=he}return gt},e.Manifold.prototype.warp=function(R){const O=w(et=>function(gt){if(!et.failed)try{const Ct=D(gt,"double"),qt=D(gt+8,"double"),Te=D(gt+16,"double"),he=[Ct,qt,Te];R(he),ut(gt,he[0],"double"),ut(gt+8,he[1],"double"),ut(gt+16,he[2],"double")}catch(Ct){et.failed=!0,et.failure=Ct}},"vi",et=>this._Warp(et));return X(O)},e.Manifold.prototype.warpBatch=function(R){const O=w(et=>function(gt,Ct){if(!et.failed)try{const qt=e.HEAPF64??L;if(!qt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");const Te=new Float64Array(qt.buffer,gt,Ct*3).slice();R(Te,Ct);const he=e.HEAPF64??L;new Float64Array(he.buffer,gt,Ct*3).set(Te)}catch(qt){et.failed=!0,et.failure=qt}},"vii",et=>this._WarpBatch(et));return X(O)};for(const R of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){const O=e.Manifold.prototype["_"+R[0].toUpperCase()+R.slice(1)];e.Manifold.prototype[R]=function(...et){return X(O.apply(this,et))}}e.Manifold.prototype.asOriginal=function(R=-1){return X(this._AsOriginal(R))};for(const R of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){const O=e.Manifold.prototype["_"+R[0].toUpperCase()+R.slice(1)];e.Manifold.prototype[R]=function(...et){return G(this),O.apply(this,et)}}e.Manifold.prototype.getPrecision=function(){const R=this._GetPrecision();return G(this),R},e.Manifold.prototype.minGap=function(R,O){return G(this),G(R),this._MinGap(R,O)},e.Manifold.prototype.calculateNormals=function(R=52.5){return X(this._CalculateNormals(R))},e.Manifold.prototype.smoothByNormals=function(){return X(this._SmoothByNormals())},e.Manifold.prototype.setProperties=function(R,O){const et=this._NumProp(),gt=w(Ct=>function(qt,Te,he){if(!Ct.failed)try{const ze=[];for(let Ve=0;Ve<R;++Ve)ze[Ve]=D(qt+8*Ve,"double");const We=[];for(let Ve=0;Ve<3;++Ve)We[Ve]=D(Te+8*Ve,"double");const Sn=[];for(let Ve=0;Ve<et;++Ve)Sn[Ve]=D(he+8*Ve,"double");O(ze,We,Sn);for(let Ve=0;Ve<R;++Ve)ut(qt+8*Ve,ze[Ve],"double")}catch(ze){Ct.failed=!0,Ct.failure=ze}},"viii",Ct=>this._SetProperties(R,Ct));return X(gt)},e.Manifold.prototype.translate=function(...R){return this._Translate(bt(R))},e.Manifold.prototype.rotate=function(R,O,et){return Array.isArray(R)?this._Rotate(...R):this._Rotate(R,O??0,et??0)},e.Manifold.prototype.scale=function(R){return typeof R=="number"?this._Scale({x:R,y:R,z:R}):this._Scale(bt([R]))},e.Manifold.prototype.transform=function(R){return Bt(R,16),this._Transform(R)},e.Manifold.prototype.mirror=function(R){return this._Mirror(bt([R]))},e.Manifold.prototype.trimByPlane=function(R,O=0){return this._TrimByPlane(bt([R]),O)},e.Manifold.prototype.slice=function(R=0){G(this);const O=this._Slice(R),et=new Xt(O);return O.delete(),et},e.Manifold.prototype.project=function(){G(this);const R=this._Project(),O=new Xt(R);return R.delete(),O},e.Manifold.prototype.windingNumber=function(R){G(this);const O=new e.Vector_vec3;for(const Ct of R)O.push_back(bt([Ct]));const et=this._WindingNumber(O);O.delete();const gt=M(et);return et.delete(),gt},e.Manifold.prototype.rayCast=function(R,O){G(this);const et=this._RayCast(bt([R]),bt([O])),gt=M(et,Ct=>({originalID:Ct.originalID,faceID:Ct.faceID,distance:Ct.distance,position:["x","y","z"].map(qt=>Ct.position[qt]),normal:["x","y","z"].map(qt=>Ct.normal[qt]),crossing:Ct.crossing}));return et.delete(),gt},e.Manifold.prototype.split=function(R){const O=this._Split(R),et=M(O);return O.delete(),$(et)},e.Manifold.prototype.splitByPlane=function(R,O=0){const et=this._SplitByPlane(bt([R]),O),gt=M(et);return et.delete(),$(gt)},e.Manifold.prototype.decompose=function(){const R=this._Decompose(),O=M(R);return R.delete(),$(O)},e.Manifold.prototype.boundingBox=function(){G(this);const R=this._boundingBox();return{min:["x","y","z"].map(O=>R.min[O]),max:["x","y","z"].map(O=>R.max[O])}},e.Manifold.prototype.simplify=function(R=0){return X(this._Simplify(R))};class se{constructor(O,{numProp:et=3,triVerts:gt=new Uint32Array,vertProperties:Ct=new O,mergeFromVert:qt=new Uint32Array,mergeToVert:Te=new Uint32Array,runIndex:he=new Uint32Array,runOriginalID:ze=new Uint32Array,faceID:We=new Uint32Array,halfedgeTangent:Sn=new O,runTransform:Ve=new O,runFlags:Ar=new Uint8Array}={}){this.numProp=et,this.triVerts=gt,this.vertProperties=Ct,this.mergeFromVert=qt,this.mergeToVert=Te,this.runIndex=he,this.runOriginalID=ze,this.faceID=We,this.halfedgeTangent=Sn,this.runTransform=Ve,this.runFlags=Ar}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(O){return this.triVerts.subarray(3*O,3*(O+1))}position(O){return this.vertProperties.subarray(this.numProp*O,this.numProp*O+3)}extras(O){return this.vertProperties.subarray(this.numProp*O+3,this.numProp*(O+1))}tangent(O){return this.halfedgeTangent.subarray(4*O,4*(O+1))}transform(O){const et=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(O>=0&&12*(O+1)<=(this.runTransform?.length??0)))return et;for(const gt of[0,1,2,3])for(const Ct of[0,1,2])et[4*gt+Ct]=this.runTransform[12*O+3*gt+Ct];return et}backside(O){return this.runFlags!=null&&O<this.runFlags.length&&(this.runFlags[O]&1)!==0}hasNormals(O){return this.runFlags!=null&&O<this.runFlags.length&&(this.runFlags[O]&2)!==0}}class ce extends se{constructor(O){super(Float32Array,O)}merge(O=0){return new ce(e._Merge(this,O))}}class Ae extends se{constructor(O){super(Float64Array,O)}merge(O=0){return new Ae(e._Merge64(this,O))}}const Ce=Symbol.for("manifold-3d.Mesh64");Ae.prototype[Ce]=!0,e.Mesh=ce,e.Mesh64=Ae,e.Manifold.prototype.getMesh=function(){return G(this),new ce(this._GetMeshJS())},e.Manifold.prototype.getMesh64=function(){return G(this),new Ae(this._GetMesh64JS())},e.ManifoldError=function(O,...et){const gt=e._ErrorMessage(e.status[O]?.value??-1),Ct=Error.apply(this,[gt,...et]);Ct.name=this.name="ManifoldError",this.message=Ct.message,this.stack=Ct.stack,this.code=O},e.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:e.ManifoldError,writable:!0,configurable:!0}}),e.CrossSection=function(R){const{points:O,offsets:et}=dt(R);return e._OfPolygonsPacked(O,et)},e.CrossSection.evenOdd=function(R){const{points:O,offsets:et}=dt(R);return e._EvenOdd(O,et)},e.CrossSection.nonZero=function(R){const{points:O,offsets:et}=dt(R);return e._NonZero(O,et)},e.CrossSection.square=function(...R){let O;R.length==0?O={x:1,y:1}:typeof R[0]=="number"?O={x:R[0],y:R[0]}:O=xt(R);const et=R[1]||!1;return e._Square(O,et)},e.CrossSection.circle=function(R,O=0){return e._Circle(R,d(O))};function tn(R){return function(...O){O.length==1&&(O=O[0]);const et=new e.Vector_crossSection;for(const Ct of O)Kt(Ct,qt=>et.push_back(qt));const gt=e["_crossSection"+R](et);return et.delete(),gt}}e.CrossSection.union=tn("UnionN"),e.CrossSection.difference=tn("DifferenceN"),e.CrossSection.intersection=tn("IntersectionN");function je(R,O){f(R,O,et=>et instanceof Array?{x:et[0],y:et[1]}:et)}e.CrossSection.hull=function(...R){R.length==1&&(R=R[0]);let O=new e.Vector_vec2;for(const gt of R)if(gt instanceof Xt)e._crossSectionCollectVertices(O,gt);else if(rt(gt))je(O,[gt]);else{const Ct=rt(gt[0])?[gt]:gt;for(const qt of Ct)je(O,qt)}const et=e._crossSectionHullPoints(O);return O.delete(),et},e.CrossSection.prototype=Object.create(Xt.prototype),Object.defineProperty(e.CrossSection,Symbol.hasInstance,{get:()=>R=>R instanceof Xt});const sn=e.Manifold;e.Manifold=function(R){return X(R?.[Ce]?e._FromMesh64(R):e._FromMesh(R))},e.Manifold.tetrahedron=function(){return X(e._Tetrahedron())},e.Manifold.cube=function(...R){let O;R.length==0?O={x:1,y:1,z:1}:typeof R[0]=="number"?O={x:R[0],y:R[0],z:R[0]}:O=bt(R);const et=R[1]||!1;return X(e._Cube(O,et))},e.Manifold.cylinder=function(R,O,et=-1,gt=0,Ct=!1){return X(e._Cylinder(R,O,et,d(gt),Ct))},e.Manifold.sphere=function(R,O=0){return X(e._Sphere(R,d(O)))},e.Manifold.extrude=function(R,O,et=0,gt=0,Ct=[1,1],qt=!1){return Kt(R,Te=>Te.extrude(O,et,gt,Ct,qt))},e.Manifold.revolve=function(R,O=0,et=360){return Kt(R,gt=>gt.revolve(O,et))},e.Manifold.reserveIDs=function(R){return e._ReserveIDs(R)};function en(R){return function(...O){O.length==1&&(O=O[0]);const et=new e.Vector_manifold;for(const Ct of O)et.push_back(Ct);const gt=e["_manifold"+R+"N"](et);return et.delete(),gt}}e.Manifold.union=en("Union"),e.Manifold.difference=en("Difference"),e.Manifold.intersection=en("Intersection");function Mn(R,O,et){return w(gt=>function(Ct){if(gt.failed)return O-1;try{const qt=D(Ct,"double"),Te=D(Ct+8,"double"),he=D(Ct+16,"double");return R([qt,Te,he])}catch(qt){return gt.failed=!0,gt.failure=qt,O-1}},"di",et)}e.Manifold.levelSet=function(R,O,et,gt=0,Ct=-1){const qt={min:{x:O.min[0],y:O.min[1],z:O.min[2]},max:{x:O.max[0],y:O.max[1],z:O.max[2]}};return X(Mn(R,gt,Te=>e._LevelSet(Te,qt,et,gt,Ct)))},e.ExecutionContext.prototype.fromMesh=function(R){return X(R?.[Ce]?this._FromMesh64(R):this._FromMesh(R))},e.ExecutionContext.prototype.levelSet=function(R,O,et,gt=0,Ct=-1){const qt={min:{x:O.min[0],y:O.min[1],z:O.min[2]},max:{x:O.max[0],y:O.max[1],z:O.max[2]}};return X(Mn(R,gt,Te=>this._LevelSet(Te,qt,et,gt,Ct)))};function On(R,O){f(R,O,et=>et instanceof Array?{x:et[0],y:et[1],z:et[2]}:et)}e.Manifold.hull=function(...R){R.length==1&&(R=R[0]);const O=[],et=new e.Vector_vec3;for(const he of R)he instanceof sn?O.push(he):rt(he)?On(et,[he]):On(et,he);if(et.size()==0){const he=new e.Vector_manifold;f(he,O),et.delete();const ze=e._manifoldHull(he);return he.delete(),X(ze)}let gt=1/0;for(const he of O){const ze=N(he);if(ze!=="NoError")throw et.delete(),new e.ManifoldError(ze);e._manifoldCollectVertices(et,he),he._IsEmpty()||(gt=Math.min(gt,he._GetPrecision()))}const Ct=e._manifoldHullPoints(et);if(et.delete(),!isFinite(gt)||gt==Ct._GetPrecision())return X(Ct);const qt=Ct._WithPrecision(gt);Ct.delete();const Te=qt._Hull();return qt.delete(),X(Te)},e.Manifold.prototype=Object.create(sn.prototype),Object.defineProperty(e.Manifold,Symbol.hasInstance,{get:()=>R=>R instanceof sn}),e.triangulate=function(R,O=-1,et=!0){const{points:gt,offsets:Ct}=dt(R),qt=e._Triangulate(gt,Ct,O,et),Te=qt.length/3,he=new Array(Te);for(let ze=0,We=0;ze<Te;ze++,We+=3)he[ze]=[qt[We],qt[We+1],qt[We+2]];return he},e.version=function(){const R=e._Version();return[R[0],R[1],R[2]]}};var l=import.meta.url,c="";function h(f){return e.locateFile?e.locateFile(f,c):c+f}var u,p;if(s){var g=o("node:fs");l.startsWith("file:")&&(c=o("node:path").dirname(o("node:url").fileURLToPath(l))+"/"),p=f=>{f=m(f)?new URL(f):f;var d=g.readFileSync(f);return d},u=async(f,d=!0)=>{f=m(f)?new URL(f):f;var M=g.readFileSync(f,d?void 0:"utf8");return M},process.argv.length>1&&process.argv[1].replace(/\\/g,"/"),process.argv.slice(2)}else if(n||r){try{c=new URL(".",l).href}catch{}r&&(p=f=>{var d=new XMLHttpRequest;return d.open("GET",f,!1),d.responseType="arraybuffer",d.send(null),new Uint8Array(d.response)}),u=async f=>{if(m(f))return new Promise((M,w)=>{var N=new XMLHttpRequest;N.open("GET",f,!0),N.responseType="arraybuffer",N.onload=()=>{if(N.status==200||N.status==0&&N.response){M(N.response);return}w(N.status)},N.onerror=w,N.send(null)});var d=await fetch(f,{credentials:"same-origin"});if(d.ok)return d.arrayBuffer();throw new Error(d.status+" : "+d.url)}}console.log.bind(console);var v=console.error.bind(console),y,_=!1,m=f=>f.startsWith("file://"),I,C,E,F,U,B,k,b,T,L,W,q,j=!1;function K(){var f=ss.buffer;E=new Int8Array(f),U=new Int16Array(f),F=new Uint8Array(f),B=new Uint16Array(f),k=new Int32Array(f),b=new Uint32Array(f),T=new Float32Array(f),L=new Float64Array(f),W=new BigInt64Array(f),q=new BigUint64Array(f)}function Q(){if(e.preRun)for(typeof e.preRun=="function"&&(e.preRun=[e.preRun]);e.preRun.length;)De(e.preRun.shift());zt(pe)}function mt(){j=!0,_i.K()}function nt(){if(e.postRun)for(typeof e.postRun=="function"&&(e.postRun=[e.postRun]);e.postRun.length;)$t(e.postRun.shift());zt(Zt)}function wt(f){e.onAbort?.(f),f="Aborted("+f+")",v(f),_=!0,f+=". Build with -sASSERTIONS for more info.";var d=new WebAssembly.RuntimeError(f);throw C?.(d),d}var Nt;function Gt(){return e.locateFile?h("manifold.wasm"):new URL(""+new URL("manifold-BjgfFrW-.wasm",import.meta.url).href,import.meta.url).href}function le(f){if(f==Nt&&y)return new Uint8Array(y);if(p)return p(f);throw"both async and sync fetching of the wasm failed"}async function ve(f){if(!y)try{var d=await u(f);return new Uint8Array(d)}catch{}return le(f)}async function be(f,d){try{var M=await ve(f),w=await WebAssembly.instantiate(M,d);return w}catch(N){v(`failed to asynchronously prepare wasm: ${N}`),wt(N)}}async function xe(f,d,M){if(!f&&!m(d)&&!s)try{var w=fetch(d,{credentials:"same-origin"}),N=await WebAssembly.instantiateStreaming(w,M);return N}catch(G){v(`wasm streaming compile failed: ${G}`),v("falling back to ArrayBuffer instantiation")}return be(d,M)}function st(){var f={a:Bu};return f}async function pt(){function f(G,$){return _i=G.exports,_i=zu(_i),Ou(_i),K(),_i}function d(G){return f(G.instance)}var M=st();if(e.instantiateWasm)return new Promise((G,$)=>{e.instantiateWasm(M,(X,rt)=>{G(f(X))})});Nt??=Gt();var w=await xe(y,Nt,M),N=d(w);return N}var zt=f=>{for(;f.length>0;)f.shift()(e)},Zt=[],$t=f=>Zt.push(f),pe=[],De=f=>pe.push(f);function D(f,d="i8"){switch(d.endsWith("*")&&(d="*"),d){case"i1":return E[f>>>0];case"i8":return E[f>>>0];case"i16":return U[f>>>1>>>0];case"i32":return k[f>>>2>>>0];case"i64":return W[f>>>3>>>0];case"float":return T[f>>>2>>>0];case"double":return L[f>>>3>>>0];case"*":return b[f>>>2>>>0];default:wt(`invalid type for getValue: ${d}`)}}function ut(f,d,M="i8"){switch(M.endsWith("*")&&(M="*"),M){case"i1":E[f>>>0]=d;break;case"i8":E[f>>>0]=d;break;case"i16":U[f>>>1>>>0]=d;break;case"i32":k[f>>>2>>>0]=d;break;case"i64":W[f>>>3>>>0]=BigInt(d);break;case"float":T[f>>>2>>>0]=d;break;case"double":L[f>>>3>>>0]=d;break;case"*":b[f>>>2>>>0]=d;break;default:wt(`invalid type for setValue: ${M}`)}}class ct{constructor(d){this.excPtr=d,this.ptr=d-24}set_type(d){b[this.ptr+4>>>2>>>0]=d}get_type(){return b[this.ptr+4>>>2>>>0]}set_destructor(d){b[this.ptr+8>>>2>>>0]=d}get_destructor(){return b[this.ptr+8>>>2>>>0]}set_caught(d){d=d?1:0,E[this.ptr+12>>>0]=d}get_caught(){return E[this.ptr+12>>>0]!=0}set_rethrown(d){d=d?1:0,E[this.ptr+13>>>0]=d}get_rethrown(){return E[this.ptr+13>>>0]!=0}init(d,M){this.set_adjusted_ptr(0),this.set_type(d),this.set_destructor(M)}set_adjusted_ptr(d){b[this.ptr+16>>>2>>>0]=d}get_adjusted_ptr(){return b[this.ptr+16>>>2>>>0]}}var ot=0;function at(f,d,M){f>>>=0,d>>>=0,M>>>=0;var w=new ct(f);throw w.init(d,M),ot=f,ot}var Rt=()=>wt(""),_t={},At=f=>{for(;f.length;){var d=f.pop(),M=f.pop();M(d)}};function ie(f){return this.fromWireType(b[f>>>2>>>0])}var ee={},A={},x={},Y=class extends Error{constructor(d){super(d),this.name="InternalError"}},tt=f=>{throw new Y(f)},lt=(f,d,M)=>{f.forEach(X=>x[X]=d);function w(X){var rt=M(X);rt.length!==f.length&&tt("Mismatched type converter count");for(var dt=0;dt<f.length;++dt)ft(f[dt],rt[dt])}var N=new Array(d.length),G=[],$=0;for(let[X,rt]of d.entries())A.hasOwnProperty(rt)?N[X]=A[rt]:(G.push(rt),ee.hasOwnProperty(rt)||(ee[rt]=[]),ee[rt].push(()=>{N[X]=A[rt],++$,$===G.length&&w(N)}));G.length===0&&w(N)},it=function(f){f>>>=0;var d=_t[f];delete _t[f];var M=d.rawConstructor,w=d.rawDestructor,N=d.fields,G=N.map($=>$.getterReturnType).concat(N.map($=>$.setterArgumentType));lt([f],G,$=>{var X={};for(var[rt,dt]of N.entries()){const xt=$[rt],bt=dt.getter,Ot=dt.getterContext,Bt=$[rt+N.length],Xt=dt.setter,Kt=dt.setterContext;X[dt.fieldName]={read:se=>xt.fromWireType(bt(Ot,se)),write:(se,ce)=>{var Ae=[];Xt(Kt,se,Bt.toWireType(Ae,ce)),At(Ae)},optional:xt.optional}}return[{name:d.name,fromWireType:xt=>{var bt={};for(var Ot in X)bt[Ot]=X[Ot].read(xt);return w(xt),bt},toWireType:(xt,bt)=>{for(var Ot in X)if(!(Ot in bt)&&!X[Ot].optional)throw new TypeError(`Missing field: "${Ot}"`);var Bt=M();for(Ot in X)X[Ot].write(Bt,bt[Ot]);return xt!==null&&xt.push(w,Bt),Bt},readValueFromPointer:ie,destructorFunction:w}]})},Pt=f=>{f>>>=0;for(var d="";;){var M=F[f++>>>0];if(!M)return d;d+=String.fromCharCode(M)}},Tt=class extends Error{constructor(d){super(d),this.name="BindingError"}},Mt=f=>{throw new Tt(f)};function Yt(f,d,M={}){var w=d.name;if(f||Mt(`type "${w}" must have a positive integer typeid pointer`),A.hasOwnProperty(f)){if(M.ignoreDuplicateRegistrations)return;Mt(`Cannot register type '${w}' twice`)}if(A[f]=d,delete x[f],ee.hasOwnProperty(f)){var N=ee[f];delete ee[f],N.forEach(G=>G())}}function ft(f,d,M={}){return Yt(f,d,M)}var Ft=(f,d,M)=>{switch(d){case 1:return M?w=>E[w>>>0]:w=>F[w>>>0];case 2:return M?w=>U[w>>>1>>>0]:w=>B[w>>>1>>>0];case 4:return M?w=>k[w>>>2>>>0]:w=>b[w>>>2>>>0];case 8:return M?w=>W[w>>>3>>>0]:w=>q[w>>>3>>>0];default:throw new TypeError(`invalid integer width (${d}): ${f}`)}},ne=function(f,d,M,w,N){f>>>=0,d>>>=0,M>>>=0,d=Pt(d);const G=w===0n;let $=X=>X;if(G){const X=M*8;$=rt=>BigInt.asUintN(X,rt),N=$(N)}ft(f,{name:d,fromWireType:$,toWireType:(X,rt)=>(typeof rt=="number"&&(rt=BigInt(rt)),rt),readValueFromPointer:Ft(d,M,!G),destructorFunction:null})};function jt(f,d,M,w){f>>>=0,d>>>=0,d=Pt(d),ft(f,{name:d,fromWireType:function(N){return!!N},toWireType:function(N,G){return G?M:w},readValueFromPointer:function(N){return this.fromWireType(F[N>>>0])},destructorFunction:null})}var Lt=f=>({count:f.count,deleteScheduled:f.deleteScheduled,preservePointerOnDelete:f.preservePointerOnDelete,ptr:f.ptr,ptrType:f.ptrType,smartPtr:f.smartPtr,smartPtrType:f.smartPtrType}),ae=f=>{function d(M){return M.$$.ptrType.registeredClass.name}Mt(d(f)+" instance already deleted")},z=!1,Et=f=>{},Dt=f=>{f.smartPtr?f.smartPtrType.rawDestructor(f.smartPtr):f.ptrType.registeredClass.rawDestructor(f.ptr)},Ht=f=>{f.count.value-=1;var d=f.count.value===0;d&&Dt(f)},vt=f=>globalThis.FinalizationRegistry?(z=new FinalizationRegistry(d=>{Ht(d.$$)}),vt=d=>{var M=d.$$,w=!!M.smartPtr;if(w){var N={$$:M};z.register(d,N,d)}return d},Et=d=>z.unregister(d),vt(f)):(vt=d=>d,f),ht=()=>{let f=Wt.prototype;Object.assign(f,{isAliasOf(M){if(!(this instanceof Wt)||!(M instanceof Wt))return!1;var w=this.$$.ptrType.registeredClass,N=this.$$.ptr;M.$$=M.$$;for(var G=M.$$.ptrType.registeredClass,$=M.$$.ptr;w.baseClass;)N=w.upcast(N),w=w.baseClass;for(;G.baseClass;)$=G.upcast($),G=G.baseClass;return w===G&&N===$},clone(){if(this.$$.ptr||ae(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var M=vt(Object.create(Object.getPrototypeOf(this),{$$:{value:Lt(this.$$)}}));return M.$$.count.value+=1,M.$$.deleteScheduled=!1,M},delete(){this.$$.ptr||ae(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Mt("Object already scheduled for deletion"),Et(this),Ht(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||ae(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Mt("Object already scheduled for deletion"),this.$$.deleteScheduled=!0,this}});const d=Symbol.dispose;d&&(f[d]=f.delete)};function Wt(){}var oe=(f,d)=>Object.defineProperty(d,"name",{value:f}),Re={},Me=(f,d,M)=>{if(f[d].overloadTable===void 0){var w=f[d];f[d]=function(...N){return f[d].overloadTable.hasOwnProperty(N.length)||Mt(`Function '${M}' called with an invalid number of arguments (${N.length}) - expects one of (${f[d].overloadTable})!`),f[d].overloadTable[N.length].apply(this,N)},f[d].overloadTable=[],f[d].overloadTable[w.argCount]=w}},dn=(f,d,M)=>{e.hasOwnProperty(f)?((M===void 0||e[f].overloadTable!==void 0&&e[f].overloadTable[M]!==void 0)&&Mt(`Cannot register public name '${f}' twice`),Me(e,f,f),e[f].overloadTable.hasOwnProperty(M)&&Mt(`Cannot register multiple overloads of a function with the same number of arguments (${M})!`),e[f].overloadTable[M]=d):(e[f]=d,e[f].argCount=M)},An=48,ns=57,Xn=f=>{f=f.replace(/[^a-zA-Z0-9_]/g,"$");var d=f.charCodeAt(0);return d>=An&&d<=ns?`_${f}`:f};function Er(f,d,M,w,N,G,$,X){this.name=f,this.constructor=d,this.instancePrototype=M,this.rawDestructor=w,this.baseClass=N,this.getActualType=G,this.upcast=$,this.downcast=X,this.pureVirtualFunctions=[]}var Oi=(f,d,M)=>{for(;d!==M;)d.upcast||Mt(`Expected null or instance of ${M.name}, got an instance of ${d.name}`),f=d.upcast(f),d=d.baseClass;return f},Bi=f=>{if(f===null)return"null";var d=typeof f;return d==="object"||d==="array"||d==="function"?f.toString():""+f};function zi(f,d){if(d===null)return this.isReference&&Mt(`null is not a valid ${this.name}`),0;d.$$||Mt(`Cannot pass "${Bi(d)}" as a ${this.name}`),d.$$.ptr||Mt(`Cannot pass deleted object as a pointer of type ${this.name}`);var M=d.$$.ptrType.registeredClass,w=Oi(d.$$.ptr,M,this.registeredClass);return w}function is(f,d){var M;if(d===null)return this.isReference&&Mt(`null is not a valid ${this.name}`),this.isSmartPointer?(M=this.rawConstructor(),f!==null&&f.push(this.rawDestructor,M),M):0;(!d||!d.$$)&&Mt(`Cannot pass "${Bi(d)}" as a ${this.name}`),d.$$.ptr||Mt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&d.$$.ptrType.isConst&&Mt(`Cannot convert argument of type ${d.$$.smartPtrType?d.$$.smartPtrType.name:d.$$.ptrType.name} to parameter type ${this.name}`);var w=d.$$.ptrType.registeredClass;if(M=Oi(d.$$.ptr,w,this.registeredClass),this.isSmartPointer)switch(d.$$.smartPtr===void 0&&Mt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:d.$$.smartPtrType===this?M=d.$$.smartPtr:Mt(`Cannot convert argument of type ${d.$$.smartPtrType?d.$$.smartPtrType.name:d.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:M=d.$$.smartPtr;break;case 2:if(d.$$.smartPtrType===this)M=d.$$.smartPtr;else{var N=d.clone();M=this.rawShare(M,Fe.toHandle(()=>N.delete())),f!==null&&f.push(this.rawDestructor,M)}break;default:Mt("Unsupported sharing policy")}return M}function ki(f,d){if(d===null)return this.isReference&&Mt(`null is not a valid ${this.name}`),0;d.$$||Mt(`Cannot pass "${Bi(d)}" as a ${this.name}`),d.$$.ptr||Mt(`Cannot pass deleted object as a pointer of type ${this.name}`),d.$$.ptrType.isConst&&Mt(`Cannot convert argument of type ${d.$$.ptrType.name} to parameter type ${this.name}`);var M=d.$$.ptrType.registeredClass,w=Oi(d.$$.ptr,M,this.registeredClass);return w}var br=(f,d,M)=>{if(d===M)return f;if(M.baseClass===void 0)return null;var w=br(f,d,M.baseClass);return w===null?null:M.downcast(w)},rs={},ro=(f,d)=>{for(d===void 0&&Mt("ptr should not be undefined");f.baseClass;)d=f.upcast(d),f=f.baseClass;return d},so=(f,d)=>(d=ro(f,d),rs[d]),Hi=(f,d)=>{(!d.ptrType||!d.ptr)&&tt("makeClassHandle requires ptr and ptrType");var M=!!d.smartPtrType,w=!!d.smartPtr;return M!==w&&tt("Both smartPtrType and smartPtr must be specified"),d.count={value:1},vt(Object.create(f,{$$:{value:d,writable:!0}}))};function oo(f){var d=this.getPointee(f);if(!d)return this.destructor(f),null;var M=so(this.registeredClass,d);if(M!==void 0){if(M.$$.count.value===0)return M.$$.ptr=d,M.$$.smartPtr=f,M.clone();var w=M.clone();return this.destructor(f),w}function N(){return this.isSmartPointer?Hi(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:d,smartPtrType:this,smartPtr:f}):Hi(this.registeredClass.instancePrototype,{ptrType:this,ptr:f})}var G=this.registeredClass.getActualType(d),$=Re[G];if(!$)return N.call(this);var X;this.isConst?X=$.constPointerType:X=$.pointerType;var rt=br(d,this.registeredClass,X.registeredClass);return rt===null?N.call(this):this.isSmartPointer?Hi(X.registeredClass.instancePrototype,{ptrType:X,ptr:rt,smartPtrType:this,smartPtr:f}):Hi(X.registeredClass.instancePrototype,{ptrType:X,ptr:rt})}var ao=()=>{Object.assign(Vi.prototype,{getPointee(f){return this.rawGetPointee&&(f=this.rawGetPointee(f)),f},destructor(f){this.rawDestructor?.(f)},readValueFromPointer:ie,fromWireType:oo})};function Vi(f,d,M,w,N,G,$,X,rt,dt,xt){this.name=f,this.registeredClass=d,this.isReference=M,this.isConst=w,this.isSmartPointer=N,this.pointeeType=G,this.sharingPolicy=$,this.rawGetPointee=X,this.rawConstructor=rt,this.rawShare=dt,this.rawDestructor=xt,!N&&d.baseClass===void 0?w?(this.toWireType=zi,this.destructorFunction=null):(this.toWireType=ki,this.destructorFunction=null):this.toWireType=is}var S=(f,d,M)=>{e.hasOwnProperty(f)||tt("Replacing nonexistent public symbol"),e[f].overloadTable!==void 0&&M!==void 0?e[f].overloadTable[M]=d:(e[f]=d,e[f].argCount=M)},V=f=>wr.get(f),Z=(f,d,M=[],w=!1)=>{var N=V(d),G=N(...M);function $(X){return f[0]=="p"?X>>>0:X}return $(G)},J=(f,d,M=!1)=>(...w)=>Z(f,d,w,M),H=(f,d,M=!1)=>{f=Pt(f);function w(){if(f.includes("p"))return J(f,d,M);var G=V(d);return G}var N=w();return typeof N!="function"&&Mt(`unknown function pointer with signature ${f}: ${d}`),N};class St extends Error{}var It=f=>{var d=Ul(f),M=Pt(d);return ei(d),M},Vt=(f,d)=>{var M=[],w={};function N(G){if(!w[G]&&!A[G]){if(x[G]){x[G].forEach(N);return}M.push(G),w[G]=!0}}throw d.forEach(N),new St(`${f}: `+M.map(It).join([", "]))};function kt(f,d,M,w,N,G,$,X,rt,dt,xt,bt,Ot){f>>>=0,d>>>=0,M>>>=0,w>>>=0,N>>>=0,G>>>=0,$>>>=0,X>>>=0,rt>>>=0,dt>>>=0,xt>>>=0,bt>>>=0,Ot>>>=0,xt=Pt(xt),G=H(N,G),X&&=H($,X),dt&&=H(rt,dt),Ot=H(bt,Ot);var Bt=Xn(xt);dn(Bt,function(){Vt(`Cannot construct ${xt} due to unbound types`,[w])}),lt([f,d,M],w?[w]:[],Xt=>{Xt=Xt[0];var Kt,se;w?(Kt=Xt.registeredClass,se=Kt.instancePrototype):se=Wt.prototype;var ce=oe(xt,function(...en){if(Object.getPrototypeOf(this)!==Ae)throw new Tt(`Use 'new' to construct ${xt}`);if(Ce.constructor_body===void 0)throw new Tt(`${xt} has no accessible constructor`);var Mn=Ce.constructor_body[en.length];if(Mn===void 0)throw new Tt(`Tried to invoke ctor of ${xt} with invalid number of parameters (${en.length}) - expected (${Object.keys(Ce.constructor_body).toString()}) parameters instead!`);return Mn.apply(this,en)}),Ae=Object.create(se,{constructor:{value:ce}});ce.prototype=Ae;var Ce=new Er(xt,ce,Ae,Ot,Kt,G,X,dt);Ce.baseClass&&(Ce.baseClass.__derivedClasses??=[],Ce.baseClass.__derivedClasses.push(Ce));var tn=new Vi(xt,Ce,!0,!1,!1),je=new Vi(xt+"*",Ce,!1,!1,!1),sn=new Vi(xt+" const*",Ce,!1,!0,!1);return Re[f]={pointerType:je,constPointerType:sn},S(Bt,ce),[tn,je,sn]})}var Qt=(f,d)=>{for(var M=[],w=0;w<f;w++)M.push(b[d+w*4>>>2>>>0]);return M};function re(f){for(var d=1;d<f.length;++d)if(f[d]!==null&&f[d].destructorFunction===void 0)return!0;return!1}var Jt={ftfn:function(d,M,w,N,G,$,X,rt){return function(dt){var xt=rt(null,dt),bt=w(N,xt),Ot=$(bt);return Ot}},ftf:function(d,M,w,N,G,$,X){return function(){var rt=w(N),dt=$(rt);return dt}},tffn:function(d,M,w,N,G,$,X){return function(){var rt=X(null,this);w(N,rt)}},ttfn:function(d,M,w,N,G,$,X){return function(){var rt=X(null,this),dt=w(N,rt),xt=$(dt);return xt}},ttfnn:function(d,M,w,N,G,$,X,rt){return function(dt){var xt=X(null,this),bt=rt(null,dt),Ot=w(N,xt,bt),Bt=$(Ot);return Bt}},ttfnntnnn:function(d,M,w,N,G,$,X,rt,dt,xt,bt,Ot,Bt){return function(Xt,Kt,se,ce,Ae){var Ce=X(null,this),tn=rt(null,Xt),je=dt(null,Kt),sn=xt(null,se),en=bt(null,ce),Mn=Ot(null,Ae),On=w(N,Ce,tn,je,sn,en,Mn);Bt(je);var R=$(On);return R}},tffnt:function(d,M,w,N,G,$,X,rt,dt){return function(xt){var bt=X(null,this),Ot=rt(null,xt);w(N,bt,Ot),dt(Ot)}},tffnnt:function(d,M,w,N,G,$,X,rt,dt,xt){return function(bt,Ot){var Bt=X(null,this),Xt=rt(null,bt),Kt=dt(null,Ot);w(N,Bt,Xt,Kt),xt(Kt)}},ttfnnt:function(d,M,w,N,G,$,X,rt,dt,xt){return function(bt,Ot){var Bt=X(null,this),Xt=rt(null,bt),Kt=dt(null,Ot),se=w(N,Bt,Xt,Kt);xt(Kt);var ce=$(se);return ce}},tffnn:function(d,M,w,N,G,$,X,rt){return function(dt){var xt=X(null,this),bt=rt(null,dt);w(N,xt,bt)}},tffnnn:function(d,M,w,N,G,$,X,rt,dt){return function(xt,bt){var Ot=X(null,this),Bt=rt(null,xt),Xt=dt(null,bt);w(N,Ot,Bt,Xt)}},ttfnnn:function(d,M,w,N,G,$,X,rt,dt){return function(xt,bt){var Ot=X(null,this),Bt=rt(null,xt),Xt=dt(null,bt),Kt=w(N,Ot,Bt,Xt),se=$(Kt);return se}},ttfnt:function(d,M,w,N,G,$,X,rt,dt){return function(xt){var bt=X(null,this),Ot=rt(null,xt),Bt=w(N,bt,Ot);dt(Ot);var Xt=$(Bt);return Xt}},ttfnnnnt:function(d,M,w,N,G,$,X,rt,dt,xt,bt,Ot){return function(Bt,Xt,Kt,se){var ce=X(null,this),Ae=rt(null,Bt),Ce=dt(null,Xt),tn=xt(null,Kt),je=bt(null,se),sn=w(N,ce,Ae,Ce,tn,je);Ot(je);var en=$(sn);return en}},ftfnn:function(d,M,w,N,G,$,X,rt,dt){return function(xt,bt){var Ot=rt(null,xt),Bt=dt(null,bt),Xt=w(N,Ot,Bt),Kt=$(Xt);return Kt}},ftftn:function(d,M,w,N,G,$,X,rt,dt,xt){return function(bt,Ot){var Bt=rt(null,bt),Xt=dt(null,Ot),Kt=w(N,Bt,Xt);xt(Bt);var se=$(Kt);return se}},ftfnt:function(d,M,w,N,G,$,X,rt,dt,xt){return function(bt,Ot){var Bt=rt(null,bt),Xt=dt(null,Ot),Kt=w(N,Bt,Xt);xt(Xt);var se=$(Kt);return se}},fffnn:function(d,M,w,N,G,$,X,rt,dt){return function(xt,bt){var Ot=rt(null,xt),Bt=dt(null,bt);w(N,Ot,Bt)}},ttfntn:function(d,M,w,N,G,$,X,rt,dt,xt){return function(bt,Ot){var Bt=X(null,this),Xt=rt(null,bt),Kt=dt(null,Ot),se=w(N,Bt,Xt,Kt);xt(Xt);var ce=$(se);return ce}},ttfnnnn:function(d,M,w,N,G,$,X,rt,dt,xt){return function(bt,Ot,Bt){var Xt=X(null,this),Kt=rt(null,bt),se=dt(null,Ot),ce=xt(null,Bt),Ae=w(N,Xt,Kt,se,ce),Ce=$(Ae);return Ce}},ttfntt:function(d,M,w,N,G,$,X,rt,dt,xt,bt){return function(Ot,Bt){var Xt=X(null,this),Kt=rt(null,Ot),se=dt(null,Bt),ce=w(N,Xt,Kt,se);xt(Kt),bt(se);var Ae=$(ce);return Ae}},ftfnnntn:function(d,M,w,N,G,$,X,rt,dt,xt,bt,Ot,Bt){return function(Xt,Kt,se,ce,Ae){var Ce=rt(null,Xt),tn=dt(null,Kt),je=xt(null,se),sn=bt(null,ce),en=Ot(null,Ae),Mn=w(N,Ce,tn,je,sn,en);Bt(sn);var On=$(Mn);return On}},ftfnnnnt:function(d,M,w,N,G,$,X,rt,dt,xt,bt,Ot,Bt){return function(Xt,Kt,se,ce,Ae){var Ce=rt(null,Xt),tn=dt(null,Kt),je=xt(null,se),sn=bt(null,ce),en=Ot(null,Ae),Mn=w(N,Ce,tn,je,sn,en);Bt(en);var On=$(Mn);return On}},ftfnnnn:function(d,M,w,N,G,$,X,rt,dt,xt,bt){return function(Ot,Bt,Xt,Kt){var se=rt(null,Ot),ce=dt(null,Bt),Ae=xt(null,Xt),Ce=bt(null,Kt),tn=w(N,se,ce,Ae,Ce),je=$(tn);return je}},ftfntn:function(d,M,w,N,G,$,X,rt,dt,xt,bt){return function(Ot,Bt,Xt){var Kt=rt(null,Ot),se=dt(null,Bt),ce=xt(null,Xt),Ae=w(N,Kt,se,ce);bt(se);var Ce=$(Ae);return Ce}},ftfntnnn:function(d,M,w,N,G,$,X,rt,dt,xt,bt,Ot,Bt){return function(Xt,Kt,se,ce,Ae){var Ce=rt(null,Xt),tn=dt(null,Kt),je=xt(null,se),sn=bt(null,ce),en=Ot(null,Ae),Mn=w(N,Ce,tn,je,sn,en);Bt(tn);var On=$(Mn);return On}},fff:function(d,M,w,N,G,$,X){return function(){w(N)}}};function _e(f,d,M,w){const N=[d?"t":"f",M?"t":"f",w?"t":"f"];for(let G=d?1:2;G<f.length;++G){const $=f[G];let X="";$.destructorFunction===void 0?X="u":$.destructorFunction===null?X="n":X="t",N.push(X)}return N.join("")}function Se(f,d,M,w,N,G){var $=d.length;$<2&&Mt("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var X=d[1]!==null&&M!==null,rt=re(d),dt=!d[0].isVoid,xt=d[0],bt=d[1],Ot=[f,Mt,w,N,At,xt.fromWireType.bind(xt),bt?.toWireType.bind(bt)],Bt=2;Bt<$;++Bt){var Xt=d[Bt];Ot.push(Xt.toWireType.bind(Xt))}if(!rt)for(var Bt=X?1:2;Bt<d.length;++Bt)d[Bt].destructorFunction!==null&&Ot.push(d[Bt].destructorFunction);var Kt=_e(d,X,dt,G),se=Jt[Kt](...Ot);return oe(f,se)}var He=function(f,d,M,w,N,G){f>>>=0,M>>>=0,w>>>=0,N>>>=0,G>>>=0;var $=Qt(d,M);N=H(w,N),lt([],[f],X=>{X=X[0];var rt=`constructor ${X.name}`;if(X.registeredClass.constructor_body===void 0&&(X.registeredClass.constructor_body=[]),X.registeredClass.constructor_body[d-1]!==void 0)throw new Tt(`Cannot register multiple constructors with identical number of parameters (${d-1}) for class '${X.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return X.registeredClass.constructor_body[d-1]=()=>{Vt(`Cannot construct ${X.name} due to unbound types`,$)},lt([],$,dt=>(dt.splice(1,0,null),X.registeredClass.constructor_body[d-1]=Se(rt,dt,null,N,G),[])),[]})},Le=f=>{f=f.trim();const d=f.indexOf("(");return d===-1?f:f.slice(0,d)},Pe=function(f,d,M,w,N,G,$,X,rt,dt){f>>>=0,d>>>=0,w>>>=0,N>>>=0,G>>>=0,$>>>=0;var xt=Qt(M,w);d=Pt(d),d=Le(d),G=H(N,G,rt),lt([],[f],bt=>{bt=bt[0];var Ot=`${bt.name}.${d}`;d.startsWith("@@")&&(d=Symbol[d.substring(2)]),X&&bt.registeredClass.pureVirtualFunctions.push(d);function Bt(){Vt(`Cannot call ${Ot} due to unbound types`,xt)}var Xt=bt.registeredClass.instancePrototype,Kt=Xt[d];return Kt===void 0||Kt.overloadTable===void 0&&Kt.className!==bt.name&&Kt.argCount===M-2?(Bt.argCount=M-2,Bt.className=bt.name,Xt[d]=Bt):(Me(Xt,d,Ot),Xt[d].overloadTable[M-2]=Bt),lt([],xt,se=>{var ce=Se(Ot,se,bt,G,$,rt);return Xt[d].overloadTable===void 0?(ce.argCount=M-2,Xt[d]=ce):Xt[d].overloadTable[M-2]=ce,[]}),[]})},te=function(f,d,M){f>>>=0,d>>>=0,f=Pt(f),lt([],[d],w=>(w=w[0],e[f]=w.fromWireType(M),[]))},Be=[],fe=[0,1,,1,null,1,!0,1,!1,1];function rn(f){f>>>=0,f>9&&--fe[f+1]===0&&(fe[f]=void 0,Be.push(f))}var Fe={toValue:f=>(f||Mt(`Cannot use deleted val. handle = ${f}`),fe[f]),toHandle:f=>{switch(f){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{const d=Be.pop()||fe.length;return fe[d]=f,fe[d+1]=1,d}}}},ln={name:"emscripten::val",fromWireType:f=>{var d=Fe.toValue(f);return rn(f),d},toWireType:(f,d)=>Fe.toHandle(d),readValueFromPointer:ie,destructorFunction:null};function mi(f){return f>>>=0,ft(f,ln)}var Oe=(f,d,M)=>{switch(d){case 1:return M?function(w){return this.fromWireType(E[w>>>0])}:function(w){return this.fromWireType(F[w>>>0])};case 2:return M?function(w){return this.fromWireType(U[w>>>1>>>0])}:function(w){return this.fromWireType(B[w>>>1>>>0])};case 4:return M?function(w){return this.fromWireType(k[w>>>2>>>0])}:function(w){return this.fromWireType(b[w>>>2>>>0])};default:throw new TypeError(`invalid integer width (${d}): ${f}`)}};function _n(f){return f===0?"object":f===1?"number":"string"}function vn(f,d,M,w,N){f>>>=0,d>>>=0,M>>>=0,d=Pt(d);const G=_n(N);switch(G){case"object":{let dt=function(){};dt.values={},ft(f,{name:d,constructor:dt,valueType:G,fromWireType:function(xt){return this.constructor.values[xt]},toWireType:(xt,bt)=>bt.value,readValueFromPointer:Oe(d,M,w),destructorFunction:null}),dn(d,dt);break}case"number":{var $={};ft(f,{name:d,keysMap:$,valueType:G,fromWireType:dt=>dt,toWireType:(dt,xt)=>xt,readValueFromPointer:Oe(d,M,w),destructorFunction:null}),dn(d,$),delete e[d].argCount;break}case"string":{var X={},rt={},$={};ft(f,{name:d,valuesMap:X,reverseMap:rt,keysMap:$,valueType:G,fromWireType:function(xt){return this.reverseMap[xt]},toWireType:function(xt,bt){return this.valuesMap[bt]},readValueFromPointer:Oe(d,M,w),destructorFunction:null}),dn(d,$),delete e[d].argCount;break}}}var Qe=(f,d)=>{var M=A[f];return M===void 0&&Mt(`${d} has unknown type ${It(f)}`),M};function cn(f,d,M){f>>>=0,d>>>=0;var w=Qe(f,"enum");switch(d=Pt(d),w.valueType){case"object":{var N=w.constructor,G=Object.create(w.constructor.prototype,{value:{value:M},constructor:{value:oe(`${w.name}_${d}`,function(){})}});N.values[M]=G,N[d]=G;break}case"number":{w.keysMap[d]=M;break}case"string":{w.valuesMap[d]=M,w.reverseMap[M]=d,w.keysMap[d]=d;break}}}var Tr=(f,d)=>{switch(d){case 4:return function(M){return this.fromWireType(T[M>>>2>>>0])};case 8:return function(M){return this.fromWireType(L[M>>>3>>>0])};default:throw new TypeError(`invalid float width (${d}): ${f}`)}},$n=function(f,d,M){f>>>=0,d>>>=0,M>>>=0,d=Pt(d),ft(f,{name:d,fromWireType:w=>w,toWireType:(w,N)=>N,readValueFromPointer:Tr(d,M),destructorFunction:null})};function Xh(f,d,M,w,N,G,$,X){f>>>=0,M>>>=0,w>>>=0,N>>>=0,G>>>=0;var rt=Qt(d,M);f=Pt(f),f=Le(f),N=H(w,N,$),dn(f,function(){Vt(`Cannot call ${f} due to unbound types`,rt)},d-1),lt([],rt,dt=>{var xt=[dt[0],null].concat(dt.slice(1));return S(f,Se(f,xt,null,N,G,$),d-1),[]})}var $h=function(f,d,M,w,N){f>>>=0,d>>>=0,M>>>=0,d=Pt(d);const G=w===0;let $=rt=>rt;if(G){var X=32-8*M;$=rt=>rt<<X>>>X,N=$(N)}ft(f,{name:d,fromWireType:$,toWireType:(rt,dt)=>dt,readValueFromPointer:Ft(d,M,w!==0),destructorFunction:null})},Yh=(f,d,M)=>{const w=(N,G)=>{let $=0;return{next(){if($>=N)return{done:!0};const X=$;return $++,{value:G(X),done:!1}},[Symbol.iterator](){return this}}};f[Symbol.iterator]||(f[Symbol.iterator]=function(){const N=this[d]();return w(N,G=>this[M](G))})},qh=function(f,d,M,w){f>>>=0,d>>>=0,M>>>=0,w>>>=0,M=Pt(M),w=Pt(w),lt([],[f,d],N=>{const G=N[0];return Yh(G.registeredClass.instancePrototype,M,w),[]})};function jh(f,d,M){f>>>=0,M>>>=0;var w=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],N=w[d];function G($){var X=b[$>>>2>>>0],rt=b[$+4>>>2>>>0];return new N(E.buffer,rt,X)}M=Pt(M),ft(f,{name:M,fromWireType:G,readValueFromPointer:G},{ignoreDuplicateRegistrations:!0})}var Zh=Object.assign({optional:!0},ln);function Kh(f,d){f>>>=0,ft(f,Zh)}var Jh=(f,d,M,w)=>{if(M>>>=0,!(w>0))return 0;for(var N=M,G=M+w-1,$=0;$<f.length;++$){var X=f.codePointAt($);if(X<=127){if(M>=G)break;d[M++>>>0]=X}else if(X<=2047){if(M+1>=G)break;d[M++>>>0]=192|X>>6,d[M++>>>0]=128|X&63}else if(X<=65535){if(M+2>=G)break;d[M++>>>0]=224|X>>12,d[M++>>>0]=128|X>>6&63,d[M++>>>0]=128|X&63}else{if(M+3>=G)break;d[M++>>>0]=240|X>>18,d[M++>>>0]=128|X>>12&63,d[M++>>>0]=128|X>>6&63,d[M++>>>0]=128|X&63,$++}}return d[M>>>0]=0,M-N},Qh=(f,d,M)=>Jh(f,F,d,M),tu=f=>{for(var d=0,M=0;M<f.length;++M){var w=f.charCodeAt(M);w<=127?d++:w<=2047?d+=2:w>=55296&&w<=57343?(d+=4,++M):d+=3}return d},wl=globalThis.TextDecoder&&new TextDecoder,Al=(f,d,M,w)=>{var N=d+M;if(w)return N;for(;f[d]&&!(d>=N);)++d;return d},eu=(f,d=0,M,w)=>{d>>>=0;var N=Al(f,d,M,w);if(N-d>16&&f.buffer&&wl)return wl.decode(f.subarray(d,N));for(var G="";d<N;){var $=f[d++];if(!($&128)){G+=String.fromCharCode($);continue}var X=f[d++]&63;if(($&224)==192){G+=String.fromCharCode(($&31)<<6|X);continue}var rt=f[d++]&63;if(($&240)==224?$=($&15)<<12|X<<6|rt:$=($&7)<<18|X<<12|rt<<6|f[d++]&63,$<65536)G+=String.fromCharCode($);else{var dt=$-65536;G+=String.fromCharCode(55296|dt>>10,56320|dt&1023)}}return G},nu=(f,d,M)=>(f>>>=0,f?eu(F,f,d,M):"");function iu(f,d){f>>>=0,d>>>=0,d=Pt(d),ft(f,{name:d,fromWireType(M){var w=b[M>>>2>>>0],N=M+4,G;return G=nu(N,w,!0),ei(M),G},toWireType(M,w){w instanceof ArrayBuffer&&(w=new Uint8Array(w));var N,G=typeof w=="string";G||ArrayBuffer.isView(w)&&w.BYTES_PER_ELEMENT==1||Mt("Cannot pass non-string to std::string"),G?N=tu(w):N=w.length;var $=uo(4+N+1),X=$+4;return b[$>>>2>>>0]=N,G?Qh(w,X,N+1):F.set(w,X>>>0),M!==null&&M.push(ei,$),$},readValueFromPointer:ie,destructorFunction(M){ei(M)}})}var Cl=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,ru=(f,d,M)=>{var w=f>>>1,N=Al(B,w,d/2,M);if(N-w>16&&Cl)return Cl.decode(B.subarray(w>>>0,N>>>0));for(var G="",$=w;$<N;++$){var X=B[$>>>0];G+=String.fromCharCode(X)}return G},su=(f,d,M)=>{if(M??=2147483647,M<2)return 0;M-=2;for(var w=d,N=M<f.length*2?M/2:f.length,G=0;G<N;++G){var $=f.charCodeAt(G);U[d>>>1>>>0]=$,d+=2}return U[d>>>1>>>0]=0,d-w},ou=f=>f.length*2,au=(f,d,M)=>{for(var w="",N=f>>>2,G=0;!(G>=d/4);G++){var $=b[N+G>>>0];if(!$&&!M)break;w+=String.fromCodePoint($)}return w},lu=(f,d,M)=>{if(d>>>=0,M??=2147483647,M<4)return 0;for(var w=d,N=w+M-4,G=0;G<f.length;++G){var $=f.codePointAt(G);if($>65535&&G++,k[d>>>2>>>0]=$,d+=4,d+4>N)break}return k[d>>>2>>>0]=0,d-w},cu=f=>{for(var d=0,M=0;M<f.length;++M){var w=f.codePointAt(M);w>65535&&M++,d+=4}return d};function hu(f,d,M){f>>>=0,d>>>=0,M>>>=0,M=Pt(M);var w,N,G;d===2?(w=ru,N=su,G=ou):(w=au,N=lu,G=cu),ft(f,{name:M,fromWireType:$=>{var X=b[$>>>2>>>0],rt=w($+4,X*d,!0);return ei($),rt},toWireType:($,X)=>{typeof X!="string"&&Mt(`Cannot pass non-string to C++ string type ${M}`);var rt=G(X),dt=uo(4+rt+d);return b[dt>>>2>>>0]=rt/d,N(X,dt+4,rt+d),$!==null&&$.push(ei,dt),dt},readValueFromPointer:ie,destructorFunction($){ei($)}})}function uu(f,d,M,w,N,G){f>>>=0,d>>>=0,M>>>=0,w>>>=0,N>>>=0,G>>>=0,_t[f]={name:Pt(d),rawConstructor:H(M,w),rawDestructor:H(N,G),fields:[]}}function fu(f,d,M,w,N,G,$,X,rt,dt){f>>>=0,d>>>=0,M>>>=0,w>>>=0,N>>>=0,G>>>=0,$>>>=0,X>>>=0,rt>>>=0,dt>>>=0,_t[f].fields.push({fieldName:Pt(d),getterReturnType:M,getter:H(w,N),getterContext:G,setterArgumentType:$,setter:H(X,rt),setterContext:dt})}var du=function(f,d){f>>>=0,d>>>=0,d=Pt(d),ft(f,{isVoid:!0,name:d,fromWireType:()=>{},toWireType:(M,w)=>{}})};function pu(f,d){f>>>=0,d>>>=0,f=Fe.toValue(f),d=Fe.toValue(d),f.set(d)}var lo=[],mu=f=>{var d=lo.length;return lo.push(f),d},gu=(f,d)=>{for(var M=new Array(f),w=0;w<f;++w)M[w]=Qe(b[d+w*4>>>2>>>0],`parameter ${w}`);return M},_u=(f,d,M)=>{var w=[],N=f(w,M);return w.length&&(b[d>>>2>>>0]=Fe.toHandle(w)),N},vu={},Rl=f=>{var d=vu[f];return d===void 0?Pt(f):d},xu=function(f,d,M){d>>>=0;var w=8,[N,...G]=gu(f,d),$=N.toWireType.bind(N),X=G.map(bt=>bt.readValueFromPointer.bind(bt));f--;var rt=new Array(f),dt=(bt,Ot,Bt,Xt)=>{for(var Kt=0,se=0;se<f;++se)rt[se]=X[se](Xt+Kt),Kt+=w;var ce;switch(M){case 0:ce=Fe.toValue(bt).apply(null,rt);break;case 2:ce=Reflect.construct(Fe.toValue(bt),rt);break;case 3:ce=rt[0];break;case 1:ce=Fe.toValue(bt)[Rl(Ot)](...rt);break}return _u($,Bt,ce)},xt=`methodCaller<(${G.map(bt=>bt.name)}) => ${N.name}>`;return mu(oe(xt,dt))};function yu(f,d){return f>>>=0,d>>>=0,f=Fe.toValue(f),d=Fe.toValue(d),f==d}function Mu(f,d){return f>>>=0,d>>>=0,f=Fe.toValue(f),d=Fe.toValue(d),Fe.toHandle(f[d])}function Su(f){f>>>=0,f>9&&(fe[f+1]+=1)}function Eu(f,d,M,w,N){return f>>>=0,d>>>=0,M>>>=0,w>>>=0,N>>>=0,lo[f](d,M,w,N)}function bu(f){return f>>>=0,Fe.toHandle(Rl(f))}function Tu(){return Fe.toHandle({})}function wu(f){f>>>=0;var d=Fe.toValue(f);At(d),rn(f)}function Au(f,d,M){f>>>=0,d>>>=0,M>>>=0,f=Fe.toValue(f),d=Fe.toValue(d),M=Fe.toValue(M),f[d]=M}var Cu=()=>4294901760,Ru=(f,d)=>Math.ceil(f/d)*d,Pu=f=>{var d=ss.buffer.byteLength,M=(f-d+65535)/65536|0;try{return ss.grow(M),K(),1}catch{}};function Du(f){f>>>=0;var d=F.length,M=Cu();if(f>M)return!1;for(var w=1;w<=4;w*=2){var N=d*(1+.2/w);N=Math.min(N,f+100663296);var G=Math.min(M,Ru(Math.max(f,N),65536)),$=Pu(G);if($)return!0}return!1}var Lu=(f,d)=>{if(gi)for(var M=f;M<f+d;M++){var w=V(M);w&&gi.set(w,M)}},gi,Iu=f=>(gi||(gi=new WeakMap,Lu(0,wr.length)),gi.get(f)||0),co=[],Uu=()=>co.length?co.pop():wr.grow(1),ho=(f,d)=>wr.set(f,d),Pl=f=>{const d=f.length;return[d%128|128,d>>7,...f]},Nu={i:127,p:127,j:126,f:125,d:124,e:111},Dl=f=>Pl(Array.from(f,d=>{var M=Nu[d];return M})),Fu=(f,d)=>{var M=Uint8Array.of(0,97,115,109,1,0,0,0,1,...Pl([1,96,...Dl(d.slice(1)),...Dl(d[0]==="v"?"":d[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),w=new WebAssembly.Module(M),N=new WebAssembly.Instance(w,{e:{f}}),G=N.exports.f;return G},Ll=(f,d)=>{var M=Iu(f);if(M)return M;var w=Uu();try{ho(w,f)}catch(G){if(!(G instanceof TypeError))throw G;var N=Fu(f,d);ho(w,N)}return gi.set(f,w),w},Il=f=>{gi.delete(V(f)),ho(f,null),co.push(f)};if(ht(),ao(),e.noExitRuntime&&e.noExitRuntime,e.print&&e.print,e.printErr&&(v=e.printErr),e.wasmBinary&&(y=e.wasmBinary),e.arguments&&e.arguments,e.thisProgram&&e.thisProgram,e.preInit)for(typeof e.preInit=="function"&&(e.preInit=[e.preInit]);e.preInit.length>0;)e.preInit.shift()();e.addFunction=Ll,e.removeFunction=Il;var Ul,uo,ei,ss,wr;function Ou(f){Ul=f.L,uo=f.N,ei=f.O,ss=f.J,wr=f.M}var Bu={q:at,C:Rt,l:it,x:ne,F:jt,i:kt,k:He,a:Pe,I:te,D:mi,A:vn,z:cn,w:$n,c:Xh,j:$h,n:qh,d:jh,o:Kh,E:iu,s:hu,m:uu,h:fu,G:du,r:pu,g:xu,b:rn,p:yu,H:Mu,y:Su,f:Eu,t:bu,u:Tu,e:wu,v:Au,B:Du};function zu(f){f=Object.assign({},f);var d=w=>N=>w(N)>>>0,M=w=>()=>w()>>>0;return f.L=d(f.L),f.N=d(f.N),f._emscripten_stack_alloc=d(f._emscripten_stack_alloc),f.emscripten_stack_get_current=M(f.emscripten_stack_get_current),f}function ku(){Q();function f(){e.calledRun=!0,!_&&(mt(),I?.(e),e.onRuntimeInitialized?.(),nt())}e.setStatus?(e.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>e.setStatus(""),1),f()},1)):f()}var _i;return _i=await pt(),ku(),j?t=e:t=new Promise((f,d)=>{I=f,C=d}),t}const h0=""+new URL("manifold-BjgfFrW-.wasm",import.meta.url).href;let xr=null;async function u0(){if(xr)return;const i=await c0({locateFile:()=>h0});i.setup(),xr=i}function ea(){if(!xr)return"manifold-3d (未就绪)";const i=xr.version();return`manifold-3d ${i[0]}.${i[1]}.${i[2]}`}function th(i){const t=xr,e=i.attributes.position.array,n=new Uint32Array(Math.floor(e.length/3));for(let o=0;o<n.length;o+=1)n[o]=o;const s=new t.Mesh({numProp:3,vertProperties:Float32Array.from(e),triVerts:n}).merge();return new t.Manifold(s)}function f0(i){const t=i.getMesh(),e=t.numProp,n=t.vertProperties,r=t.triVerts,s=new Float32Array(r.length*3);for(let a=0;a<r.length;a+=1){const l=r[a]*e;s[a*3]=n[l],s[a*3+1]=n[l+1],s[a*3+2]=n[l+2]}const o=new ke;return o.setAttribute("position",new fn(s,3)),o.computeVertexNormals(),o}function na(i,t,e){if(!xr)return console.error("[kernel] not initialised"),null;let n=null,r=null,s=null;try{if(n=th(i),r=th(t),s=e==="union"?n.add(r):n.subtract(r),s.status()!=="NoError")return console.error("[kernel] status",s.status()),null;const o=s.volume(),a=s.numTri();return{geometry:f0(s),triangles:a,volume:o}}catch(o){return console.error("[kernel] boolean failed",o),null}finally{s?.delete(),r?.delete(),n?.delete()}}const Hs=i=>Math.round(i*1e3)/1e3;function d0(i){let t=2166136261;for(let e=0;e<i.length;e+=1)t=Math.imul(t^i.charCodeAt(e),16777619);return(t>>>0).toString(16).padStart(8,"0")}function eh(i){if(!i)return"empty";const t=i.attributes.position.array;let e=2166136261;for(let n=0;n<t.length;n+=1)e=Math.imul(e^Math.round(t[n]*1e4),16777619);return(e>>>0).toString(16).padStart(8,"0")}function nh(i,t){return d0(`face|${Hs(i.x)}|${Hs(i.y)}|${Hs(i.z)}|${Hs(t)}`)}function p0(i){const t=i.attributes.position.array,e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength);let n="";const r=32768;for(let s=0;s<e.length;s+=r)n+=String.fromCharCode(...e.subarray(s,s+r));return btoa(n)}function m0(i){const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n+=1)e[n]=t.charCodeAt(n);return new Float32Array(e.buffer)}function g0(i,t,e,n){const r=i?Math.floor(i.attributes.position.count/3):0;return{format:"shapr-clone-project",version:1,kernel:n,note:"mesh + CSG approximation, not a B-rep parametric kernel",scene:{objects:i?[{id:"body-1",type:"mesh-body",transform:{position:[0,0,0],rotation:[0,0,0,1],scale:[1,1,1]},animationTracks:[],mesh:{encoding:"base64-float32-xyz",triangles:r,position:p0(i)}}]:[]},operations:t,health:e}}class _0{constructor(t,e,n){this.vp=e,this.delegate=n,t.addEventListener("pointerdown",this.onDown),t.addEventListener("pointermove",this.onMove),t.addEventListener("pointerup",this.onUp),t.addEventListener("pointercancel",this.onUp),this.vp.controls.touches={ONE:null,TWO:null}}touchPoints=new Map;mode="idle";lastMid={x:0,y:0};lastDist=0;get touchCount(){return this.touchPoints.size}onDown=t=>{if(t.pointerType==="mouse"){this.delegate.pointerDown(t);return}this.touchPoints.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.touchPoints.size===1?(this.mode="single",this.delegate.pointerDown(t)):(this.mode==="single"&&this.delegate.cancelDrag(),this.mode="camera",this.resetMulti())};onMove=t=>{if(t.pointerType==="mouse"){this.delegate.pointerMove(t);return}const e=this.touchPoints.get(t.pointerId);if(!e)return;if(e.x=t.clientX,e.y=t.clientY,this.touchPoints.size===1){this.delegate.pointerMove(t);return}const{mid:n,dist:r}=this.measure(),s=n.x-this.lastMid.x,o=n.y-this.lastMid.y;this.touchPoints.size===2?(this.vp.orbit(-s*.006,-o*.006),this.lastDist>0&&this.vp.dolly(this.lastDist/Math.max(r,1))):this.vp.pan(s,o),this.lastMid=n,this.lastDist=r};onUp=t=>{if(t.pointerType==="mouse"){this.delegate.pointerUp(t);return}const e=this.mode==="camera";this.touchPoints.delete(t.pointerId),this.touchPoints.size===0?(this.mode="idle",e||this.delegate.pointerUp(t)):this.touchPoints.size===1?this.mode="single":this.resetMulti()};resetMulti(){const{mid:t,dist:e}=this.measure();this.lastMid=t,this.lastDist=e}measure(){const t=[...this.touchPoints.values()];if(t.length<2){const r=t[0]??{x:0,y:0};return{mid:{x:r.x,y:r.y},dist:0}}const e=t[0],n=t[1];return{mid:{x:(e.x+n.x)/2,y:(e.y+n.y)/2},dist:Math.hypot(e.x-n.x,e.y-n.y)}}}const Wr=new Map;window.__huskSaveResult=(i,t,e)=>{const n=Wr.get(i);n&&(Wr.delete(i),e?n.reject(new Error(e)):n.resolve(t))};function v0(){const i=window.HuskNative;if(i&&typeof i.saveFile=="function")return(e,n,r)=>i.saveFile(e,n,r);const t=window.webkit?.messageHandlers?.huskNative;return t&&typeof t.postMessage=="function"?(e,n,r)=>t.postMessage({id:e,name:n,base64:r}):null}function x0(i){let t="";for(let n=0;n<i.length;n+=32768)t+=String.fromCharCode(...i.subarray(n,n+32768));return btoa(t)}async function y0(i,t){const e=v0();if(!e)return null;const n=new Uint8Array(await new Blob([t]).arrayBuffer()),r=`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;return new Promise((s,o)=>{const a=window.setTimeout(()=>{Wr.delete(r),o(new Error("原生保存超时"))},3e4);Wr.set(r,{resolve:l=>{window.clearTimeout(a),s(l)},reject:l=>{window.clearTimeout(a),o(l)}});try{e(r,i,x0(n))}catch(l){window.clearTimeout(a),Wr.delete(r),o(l instanceof Error?l:new Error(String(l)))}})}const or=5017087,M0=16752451,Br=new ke,ia=new P(0,1,0),ih=.18,nl=(i,t,e)=>Math.min(e,Math.max(t,i)),Xe=i=>{const t=document.getElementById(i);if(!t)throw new Error(`missing #${i}`);return t},S0=(i,t,e,n,r,s)=>{const o=r-e,a=s-n,l=o*o+a*a;if(l<1e-9)return Math.hypot(i-e,t-n);const c=nl(((i-e)*o+(t-n)*a)/l,0,1);return Math.hypot(i-(e+o*c),t-(n+a*c))};class E0{vp;gestures;bodyMesh;edges;sketchLine;hoverSet;selectSet;bodyGeo=null;tool="select";sketchProfile=null;extrudeState=null;pullState=null;hoverPick=null;selectedPick=null;drag="none";sketchStart=null;dragStartY=0;dragBaseHeight=0;pullStartY=0;hoverAt=0;history=[{mesh:null,ops:[]}];historyIndex=0;ops=[];regionCache=new Map;featureEdges=new Map;featureVertices=new Set;lastSTL=null;lastProject=null;hud=Xe("hud-value");hudLabel=Xe("hud-label");hudInput=Xe("hud-input");chip=Xe("chip");toastEl=Xe("toast");hudHandlers={};toastTimer=0;constructor(t){this.vp=new t0(t);const e=new Za({color:13094100,roughness:.42,metalness:.06,side:Pn,envMapIntensity:.7});this.bodyMesh=new $e(Br,e),this.bodyMesh.visible=!1,this.vp.scene.add(this.bodyMesh),this.edges=new _l(Br,new fr({color:855826,transparent:!0,opacity:.55})),this.edges.visible=!1,this.vp.scene.add(this.edges),this.sketchLine=new ld(new ke,new fr({color:or,transparent:!0,opacity:.95})),this.sketchLine.visible=!1,this.vp.scene.add(this.sketchLine),this.hoverSet=this.createHighlightSet(.12,4),this.selectSet=this.createHighlightSet(.32,6),this.gestures=new _0(this.vp.renderer.domElement,this.vp,{pointerDown:n=>this.onPointerDown(n),pointerMove:n=>this.onPointerMove(n),pointerUp:()=>this.onPointerUp(),cancelDrag:()=>this.cancelPending()}),this.bindUI(),this.refreshToolbar(),this.refreshHistory(),this.vp.setLeftDrag("rotate"),this.toast(`内核 ${ea()} · 内部单位 m / 显示 mm`,"info")}createHighlightSet(t,e){const n=new $e(Br,new Ks({color:or,transparent:!0,opacity:t,depthWrite:!1,side:Pn}));n.renderOrder=4,n.visible=!1,this.vp.scene.add(n);const r=new gl(new ke,new fr({color:or}));r.renderOrder=6,r.visible=!1,this.vp.scene.add(r);const s=new cd(new ke,new bh({color:16777215,size:e,sizeAttenuation:!1,depthTest:!1}));return s.renderOrder=7,s.visible=!1,this.vp.scene.add(s),{face:n,edge:r,point:s}}regionGeometry(t,e){const r=this.bodyGeo.attributes.position.array,s=new Float32Array(t.triIndices.length*9);let o=0;for(const l of t.triIndices){const c=l*9;for(let h=0;h<9;h+=3)s[o]=r[c+h]+t.normal.x*e,s[o+1]=r[c+h+1]+t.normal.y*e,s[o+2]=r[c+h+2]+t.normal.z*e,o+=3}const a=new ke;return a.setAttribute("position",new fn(s,3)),a}applyPickVisual(t,e,n){if(e.face.visible=!1,e.edge.visible=!1,e.point.visible=!1,!!t)if(t.kind==="face")e.face.geometry.dispose(),e.face.geometry=this.regionGeometry(t.region,n),e.face.visible=!0;else if(t.kind==="edge")e.edge.geometry.dispose(),e.edge.geometry=new ke().setFromPoints([t.a,t.b]),e.edge.visible=!0;else{const r=t.point.clone().addScaledVector(ia,2e-5);e.point.geometry.dispose(),e.point.geometry=new ke().setFromPoints([r]),e.point.visible=!0}}pickLabel(t){return t.kind==="vertex"?"顶点":t.kind==="edge"?`边 ${sr(Bn(t.a.distanceTo(t.b)))}mm`:`面 ${(t.region.area*1e6).toFixed(2)}mm² · ${t.region.triIndices.length} 三角合并`}setHover(t){this.hoverPick=t,this.applyPickVisual(t,this.hoverSet,4e-5),this.updateChip()}setSelection(t){this.selectedPick=t,this.applyPickVisual(t,this.selectSet,6e-5),this.updateChip()}updateChip(){const t=[];if(this.hoverPick&&t.push(`悬停 ${this.pickLabel(this.hoverPick)}`),this.selectedPick&&t.push(`选中 ${this.pickLabel(this.selectedPick)}`),!t.length){this.chip.classList.add("hidden");return}this.chip.textContent=t.join("  ·  "),this.chip.classList.remove("hidden")}bindUI(){Xe("tool-select").addEventListener("click",()=>this.setTool("select")),Xe("tool-rect").addEventListener("click",()=>this.setTool("rect")),Xe("tool-circle").addEventListener("click",()=>this.setTool("circle")),Xe("tool-extrude").addEventListener("click",()=>this.setTool("extrude")),Xe("tool-pushpull").addEventListener("click",()=>this.setTool("pushpull")),Xe("tool-delete").addEventListener("click",()=>this.deleteBody()),Xe("tool-undo").addEventListener("click",()=>this.undo()),Xe("tool-redo").addEventListener("click",()=>this.redo()),Xe("btn-export").addEventListener("click",()=>void this.exportSTL()),Xe("btn-save").addEventListener("click",()=>void this.saveProject()),Xe("btn-open").addEventListener("click",()=>Xe("file-input").click()),Xe("file-input").addEventListener("change",t=>{const e=t.target,n=e.files?.[0];n&&this.loadProject(n),e.value=""}),Xe("btn-projection").addEventListener("click",()=>{const t=this.vp.projection==="persp"?"ortho":"persp";this.vp.setProjection(t),Xe("btn-projection").textContent=t==="persp"?"透视":"正交"}),document.querySelectorAll(".face[data-view]").forEach(t=>{t.addEventListener("click",()=>this.vp.setView(t.dataset.view))}),this.hudInput.addEventListener("input",()=>{const t=Number.parseFloat(this.hudInput.value);Number.isFinite(t)&&this.hudHandlers.input?.(t)}),this.hudInput.addEventListener("keydown",t=>{t.stopPropagation(),t.key==="Enter"?(t.preventDefault(),this.hudHandlers.commit?.()):t.key==="Escape"&&(t.preventDefault(),this.hudHandlers.cancel?.())}),window.addEventListener("keydown",t=>{const e=t.target?.tagName;if(e==="INPUT"||e==="TEXTAREA")return;if((t.metaKey||t.ctrlKey)&&t.key.toLowerCase()==="z"){t.preventDefault(),t.shiftKey?this.redo():this.undo();return}switch(t.key.toLowerCase()){case"v":this.setTool("select");break;case"r":this.setTool("rect");break;case"c":this.setTool("circle");break;case"e":this.setTool("extrude");break;case"p":this.setTool("pushpull");break;case"delete":case"backspace":t.preventDefault(),this.deleteBody();break;case"escape":this.cancelPending(),this.setSelection(null);break}})}refreshToolbar(){document.querySelectorAll(".tool[data-tool]").forEach(t=>{t.classList.toggle("active",t.dataset.tool===this.tool)})}setTool(t){t!==this.tool&&(this.cancelPending(),this.setSelection(null),this.setHover(null),this.tool=t,this.refreshToolbar(),this.vp.setLeftDrag(t==="select"?"rotate":"none"),this.vp.renderer.domElement.style.cursor=t==="select"?"default":"crosshair")}makeProjector(){const t=this.vp.camera;t.updateMatrixWorld();const e=this.vp.renderer.domElement.getBoundingClientRect(),n=new we().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),r=new P;return(s,o,a)=>(r.set(s,o,a).applyMatrix4(n),{x:e.left+(r.x+1)/2*e.width,y:e.top+(1-r.y)/2*e.height})}nearestVertexInRegion(t,e,n){const r=this.bodyGeo?.attributes.position.array;if(!r)return null;const s=this.makeProjector(),o=new Set;let a=null,l=on.pickRadiusPx;for(const c of n.triIndices)for(let h=0;h<3;h+=1){const u=c*9+h*3,p=ci(r[u],r[u+1],r[u+2]);if(o.has(p)||!this.featureVertices.has(p))continue;o.add(p);const g=s(r[u],r[u+1],r[u+2]),v=Math.hypot(g.x-t,g.y-e);v<l&&(l=v,a=new P(r[u],r[u+1],r[u+2]))}return a}nearestFeatureEdge(t,e,n){const r=this.bodyGeo?.attributes.position.array;if(!r)return null;const s=this.makeProjector(),o=new Set;let a=null,l=on.pickRadiusPx;for(const c of n.triIndices)for(let h=0;h<3;h+=1){const u=c*9+h*3,p=c*9+(h+1)%3*3,g=ci(r[u],r[u+1],r[u+2]),v=ci(r[p],r[p+1],r[p+2]),y=g<v?`${g}~${v}`:`${v}~${g}`;if(o.has(y))continue;o.add(y);const _=this.featureEdges.get(y);if(!_)continue;const m=s(_.a.x,_.a.y,_.a.z),I=s(_.b.x,_.b.y,_.b.z),C=S0(t,e,m.x,m.y,I.x,I.y);C<l&&(l=C,a=_)}return a}pickEntity(t,e){const n=this.pickFace(t,e);if(!n)return null;const r=this.nearestVertexInRegion(t,e,n);if(r)return{kind:"vertex",point:r};const s=this.nearestFeatureEdge(t,e,n);return s?{kind:"edge",a:s.a,b:s.b}:{kind:"face",region:n}}pickFace(t,e){if(!this.bodyGeo)return null;const n=this.vp.pick(this.bodyMesh,t,e);if(!n.length)return null;const r=n[0].faceIndex??-1;if(r<0)return null;let s=this.regionCache.get(r);return s===void 0&&(s=ta(this.bodyGeo,r),this.regionCache.set(r,s)),s}onPointerDown(t){if(t.button!==0)return;const e=this.vp.renderer.domElement;if(this.tool==="rect"||this.tool==="circle"){const n=this.vp.groundPoint(t.clientX,t.clientY);if(!n)return;this.drag="sketch",this.sketchStart=n.clone(),this.vp.controls.enabled=!1,e.setPointerCapture(t.pointerId),this.sketchProfile=this.tool==="rect"?{kind:"rect",x0:n.x,z0:n.z,x1:n.x,z1:n.z}:{kind:"circle",cx:n.x,cz:n.z,r:0},this.drawSketch(this.sketchProfile);return}if(this.tool==="extrude"){if(!this.extrudeState)return;this.drag="height",this.dragStartY=t.clientY,this.dragBaseHeight=this.extrudeState.height,e.setPointerCapture(t.pointerId);return}if(this.tool==="pushpull"){const n=this.pickEntity(t.clientX,t.clientY);if(!n){this.setSelection(null);return}if(n.kind!=="face"){this.setSelection(n),this.toast("顶点 / 边暂不支持推拉（首版仅面，见 README）","warn");return}this.beginPull(n.region),this.drag="pull",this.pullStartY=t.clientY,e.setPointerCapture(t.pointerId);return}this.setSelection(this.pickEntity(t.clientX,t.clientY))}onPointerMove(t){if(this.drag==="sketch"&&this.sketchStart){const n=this.vp.groundPoint(t.clientX,t.clientY);if(!n)return;const r=this.sketchStart;this.sketchProfile=this.tool==="circle"?{kind:"circle",cx:r.x,cz:r.z,r:Math.hypot(n.x-r.x,n.z-r.z)}:{kind:"rect",x0:r.x,z0:r.z,x1:n.x,z1:n.z},this.drawSketch(this.sketchProfile);return}if(this.drag==="height"&&this.extrudeState){this.setExtrudeHeight(this.dragBaseHeight+ye((this.dragStartY-t.clientY)*ih),!0);return}if(this.drag==="pull"&&this.pullState){this.setPullDistance(ye((this.pullStartY-t.clientY)*ih),!0);return}if(this.tool==="extrude")return;const e=performance.now();e-this.hoverAt<45||(this.hoverAt=e,this.setHover(this.pickEntity(t.clientX,t.clientY)))}onPointerUp(){if(this.drag==="sketch"){this.vp.controls.enabled=!0,this.drag="none";const t=this.sketchProfile;this.sketchStart=null,t&&n0(Qr(t))?this.beginExtrude(Qr(t)):(this.sketchProfile=null,this.sketchLine.visible=!1,this.toast("轮廓太小","warn"));return}if(this.drag==="height"){this.drag="none",this.commitExtrude();return}this.drag==="pull"&&(this.drag="none",this.commitPull())}drawSketch(t){this.sketchLine.geometry.dispose(),this.sketchLine.geometry=new ke().setFromPoints(i0(t,2e-5)),this.sketchLine.visible=!0}beginExtrude(t){this.cancelPending(),this.sketchProfile=t,this.drawSketch(t);const e=this.makeGhost(or);this.extrudeState={profile:t,height:ye(20),ghost:e},this.tool="extrude",this.refreshToolbar(),this.vp.setLeftDrag("none"),this.updateExtrudeGhost(),this.showHud("偏移",Bn(ye(20)),n=>this.setExtrudeHeight(ye(n),!1),()=>this.commitExtrude(),()=>this.cancelPending()),this.hudInput.focus(),this.hudInput.select()}snapExtrude(t){const e=this.bodyGeo;if(!e||t<=0)return t;let n=t,r=on.snap;for(const s of Jc(e,ia)){if(s<=0)continue;const o=Math.abs(s-t);o<r&&(r=o,n=s)}return n}setExtrudeHeight(t,e){const n=this.extrudeState;if(!n)return;const r=e?this.snapExtrude(t):t;n.height=nl(r,ye(.5),ye(200)),this.hudInput.value=sr(Bn(n.height)),this.updateExtrudeGhost()}updateExtrudeGhost(){const t=this.extrudeState;t&&(t.ghost.geometry.dispose(),t.ghost.geometry=Jo(t.profile,t.height),t.ghost.visible=!0,this.drawSketch(t.profile))}commitExtrude(){const t=this.extrudeState;if(!t)return;const e=t.height,n=Qo(Jo(t.profile,e)),r=!!this.bodyGeo;this.finishPending();let s=n,o="none";if(r&&this.bodyGeo){const a=na(this.bodyGeo,n,"union");n.dispose(),a&&a.triangles>=4&&(s=a.geometry,o="union")}this.recordOp("extrude",null,null,e,o,s),this.setBody(s,!0),this.setTool("select"),this.toast(`拉伸 ${sr(Bn(e))} mm · ${Math.floor(s.attributes.position.count/3)} 面`,"info")}beginPull(t){this.cancelPending(),this.pullState={region:t,distance:0,ghost:this.makeGhost(or)},this.showHud("偏移",0,e=>this.setPullDistance(ye(e),!1),()=>this.commitPull(),()=>this.cancelPending()),this.hudInput.focus(),this.hudInput.select()}snapPull(t,e){const n=this.bodyGeo;if(!n)return e;const r=t.normal.dot(t.origin);let s=e,o=on.snap;for(const a of Jc(n,t.normal)){const l=a-r;if(Math.abs(l)<=on.planeOffset)continue;const c=Math.abs(l-e);c<o&&(o=c,s=l)}return s}setPullDistance(t,e){const n=this.pullState;if(!n)return;const r=e?this.snapPull(n.region,t):t;n.distance=nl(r,-ye(80),ye(80)),this.hudInput.value=sr(Bn(n.distance)),n.ghost.material.color.setHex(n.distance<0?M0:or),n.ghost.geometry.dispose(),n.ghost.geometry=Kc(n.region,n.distance===0?ye(.02):n.distance),n.ghost.visible=Math.abs(n.distance)>ye(.02)}commitPull(){const t=this.pullState;if(!t||!this.bodyGeo){this.cancelPending();return}const e=t.distance;if(Math.abs(e)<on.weld){this.cancelPending();return}this.applyPushPull(t.region,e)}applyPushPull(t,e){const n=this.bodyGeo;if(!n)return!1;const r=nh(t.normal,t.normal.dot(t.origin)),s=t.area,o=e>0?"union":"subtract",a=Kc(t,e),l=na(n,a,o);return a.dispose(),l?(this.finishPending(),l.volume<on.minVolume||l.triangles<4?(this.recordOp("pushpull",r,s,e,o,null),this.setBody(null,!0),this.toast("推拉后实体消失（退化保护），已删除，可撤销","warn"),!0):(this.recordOp("pushpull",r,s,e,o,l.geometry),this.setBody(l.geometry,!0),this.toast(`${e>0?"加料":"挖料"} ${sr(Bn(Math.abs(e)))} mm · ${l.triangles} 面`,"info"),!0)):(this.cancelPending(),this.toast("布尔运算失败","error"),!1)}setBody(t,e){const n=this.bodyGeo;if(this.bodyGeo=t,this.bodyMesh.geometry=t??Br,this.bodyMesh.visible=!!t,this.edges.visible=!!t,t){this.edges.geometry.dispose();const r=new hd(t,24);this.edges.geometry=r,this.rebuildFeatureIndex(r)}else this.featureEdges.clear(),this.featureVertices.clear();this.regionCache.clear(),this.setHover(null),this.setSelection(null),n?.dispose(),e&&this.pushHistory()}rebuildFeatureIndex(t){this.featureEdges.clear(),this.featureVertices.clear();const e=t.attributes.position.array;for(let n=0;n+5<e.length;n+=6){const r=new P(e[n],e[n+1],e[n+2]),s=new P(e[n+3],e[n+4],e[n+5]),o=ci(r.x,r.y,r.z),a=ci(s.x,s.y,s.z),l=o<a?`${o}~${a}`:`${a}~${o}`;this.featureEdges.set(l,{a:r,b:s}),this.featureVertices.add(o),this.featureVertices.add(a)}}recordOp(t,e,n,r,s,o){this.ops.push({index:this.ops.length+1,at:Date.now(),tool:t,faceId:e,faceArea:n,offset:r,boolean:s,resultTriangles:o?Math.floor(o.attributes.position.count/3):0,meshHash:eh(o)})}pushHistory(){const t=this.bodyGeo?{pos:Float32Array.from(this.bodyGeo.attributes.position.array),nrm:Float32Array.from(this.bodyGeo.attributes.normal.array)}:null;this.history.splice(this.historyIndex+1),this.history.push({mesh:t,ops:this.ops.slice()}),this.history.length>40&&this.history.shift(),this.historyIndex=this.history.length-1,this.refreshHistory()}restore(t){this.finishPending();let e=null;t.mesh&&(e=new ke,e.setAttribute("position",new fn(t.mesh.pos.slice(),3)),e.setAttribute("normal",new fn(t.mesh.nrm.slice(),3))),this.ops=t.ops.slice(),this.setBody(e,!1)}undo(){this.historyIndex<=0||(this.historyIndex-=1,this.restore(this.history[this.historyIndex]),this.refreshHistory())}redo(){this.historyIndex>=this.history.length-1||(this.historyIndex+=1,this.restore(this.history[this.historyIndex]),this.refreshHistory())}refreshHistory(){Xe("tool-undo").disabled=this.historyIndex<=0,Xe("tool-redo").disabled=this.historyIndex>=this.history.length-1}deleteBody(){this.cancelPending(),this.bodyGeo&&(this.recordOp("delete",null,null,0,"none",null),this.setBody(null,!0),this.toast("已删除实体","info"))}async download(t,e,n){const r=await y0(e,new Blob([t],{type:n}));if(r)return r;const s=URL.createObjectURL(new Blob([t],{type:n})),o=document.createElement("a");return o.href=s,o.download=e,o.click(),window.setTimeout(()=>URL.revokeObjectURL(s),1500),null}async exportSTL(){const t=this.bodyGeo;if(!t){this.toast("没有实体可导出","warn");return}const e=ks(t);if(!e.printable){this.toast(`不适合打印：${e.reasons.join("、")}`,"error");return}const{buffer:n,triangles:r}=s0(t,1e3),s=new Uint8Array(n);let o="";const a=32768;for(let l=0;l<s.length;l+=a)o+=String.fromCharCode(...s.subarray(l,l+a));this.lastSTL={base64:btoa(o),triangles:r,health:e};try{const l=await this.download(n,"shapr-clone.stl","model/stl");this.toast(l?`已导出 STL · ${r} 三角面 → ${l}`:`已导出 STL · ${r} 三角面 · 水密 · mm`,"info")}catch(l){this.toast(`STL 保存失败：${l instanceof Error?l.message:String(l)}`,"error")}}async saveProject(){const t=this.bodyGeo;if(!t){this.toast("没有实体可保存","warn");return}const e=g0(t,this.ops,ks(t),ea()),n=JSON.stringify(e,null,2);this.lastProject=n;try{const r=await this.download(n,"shapr-clone.shapr.json","application/json");this.toast(r?`已保存工程 · ${this.ops.length} 条操作 → ${r}`:`已保存工程 · ${this.ops.length} 条操作`,"info")}catch(r){this.toast(`工程保存失败：${r instanceof Error?r.message:String(r)}`,"error")}}async loadProject(t){try{const e=JSON.parse(await t.text());if(e.format!=="shapr-clone-project")throw new Error("格式不匹配");const n=e.scene?.objects?.[0];if(n){const r=new ke;r.setAttribute("position",new fn(m0(n.mesh.position),3)),r.computeVertexNormals(),this.ops=e.operations??[],this.setBody(r,!0)}else this.ops=[],this.setBody(null,!0);this.setTool("select"),this.toast(`已载入工程 · ${this.ops.length} 条操作`,"info")}catch(e){console.error(e),this.toast("工程文件解析失败","error")}}makeGhost(t){const e=new $e(Br,new Ks({color:t,transparent:!0,opacity:.24,depthWrite:!1,side:Pn}));return e.renderOrder=5,e.visible=!1,this.vp.scene.add(e),e}disposeGhost(t){t.geometry.dispose(),t.material.dispose(),this.vp.scene.remove(t)}finishPending(){this.extrudeState&&this.disposeGhost(this.extrudeState.ghost),this.pullState&&this.disposeGhost(this.pullState.ghost),this.extrudeState=null,this.pullState=null,this.sketchProfile=null,this.sketchStart=null,this.sketchLine.visible=!1,this.setHover(null),this.hideHud()}cancelPending(){this.drag="none",this.vp.controls.enabled=!0,this.finishPending()}showHud(t,e,n,r,s){this.hudLabel.textContent=t,this.hudInput.value=sr(e),this.hudHandlers={input:n,commit:r,cancel:s},this.hud.classList.remove("hidden")}hideHud(){this.hud.classList.add("hidden"),this.hudHandlers={}}toast(t,e){this.toastEl.textContent=t,this.toastEl.style.background=e==="info"?"rgba(30,34,41,0.94)":"rgba(90,46,32,0.94)",this.toastEl.style.borderColor=e==="info"?"rgba(255,255,255,0.12)":"rgba(255,159,67,0.4)",this.toastEl.style.color=e==="info"?"#d4d8de":"#ffd9bd",this.toastEl.classList.remove("hidden"),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.add("hidden"),e==="info"?2400:3600)}testBox(t,e,n){const r={kind:"rect",x0:-ye(t)/2,x1:ye(t)/2,z0:-ye(e)/2,z1:ye(e)/2},s=Qo(Jo(r,ye(n)));this.finishPending(),this.recordOp("extrude",null,null,ye(n),"none",s),this.setBody(s,!0),this.setTool("select")}testPushFace(t,e){const n=this.bodyGeo;if(!n)return!1;const r=new P(t[0],t[1],t[2]).normalize(),s=n.attributes.position.array,o=Math.floor(s.length/9);for(let a=0;a<o;a+=1){const l=a*9,c=new P(s[l],s[l+1],s[l+2]),h=new P(s[l+3],s[l+4],s[l+5]),u=new P(s[l+6],s[l+7],s[l+8]),p=new P().crossVectors(h.clone().sub(c),u.clone().sub(c));if(p.lengthSq()<1e-20||(p.normalize(),p.dot(r)<on.coplanarDot))continue;const g=ta(n,a);if(g)return this.applyPushPull(g,ye(e))}return!1}testCutHole(t,e){const n=this.bodyGeo;if(!n)return!1;n.computeBoundingBox();const r=n.boundingBox,s=r.getCenter(new P),o=ye(e),a=new vl(ye(t),ye(t),o+on.booleanOverlap,48,1,!1);a.translate(s.x,r.max.y-o/2+on.booleanOverlap/2,s.z);const l=na(n,Qo(a),"subtract");return a.dispose(),l?(this.recordOp("pushpull",nh(ia,r.max.y),Math.PI*ye(t)**2,-o,"subtract",l.geometry),this.setBody(l.geometry,!0),!0):!1}debugApi(){return{ready:!0,kernel:()=>ea(),state:()=>({tool:this.tool,hasBody:!!this.bodyGeo,triangles:this.bodyGeo?Math.floor(this.bodyGeo.attributes.position.count/3):0,sketch:this.sketchProfile?.kind??null,extruding:!!this.extrudeState,pulling:!!this.pullState,hudVisible:!this.hud.classList.contains("hidden"),hover:this.hoverPick?.kind??null,selected:this.selectedPick?.kind??null,historyIndex:this.historyIndex,historyLength:this.history.length,ops:this.ops.length}),bodyBox:()=>{if(!this.bodyGeo)return null;this.bodyGeo.computeBoundingBox();const t=this.bodyGeo.boundingBox,e=n=>n.toArray().map(r=>Bn(r));return{min:e(t.min),max:e(t.max),center:e(t.getCenter(new P))}},selectionInfo:()=>{const t=this.selectedPick;return t?t.kind==="face"?{kind:"face",triangles:t.region.triIndices.length,area:t.region.area*1e6,normal:t.region.normal.toArray(),boundaryPoints:t.region.loop.length}:t.kind==="edge"?{kind:"edge",length:Bn(t.a.distanceTo(t.b))}:{kind:"vertex"}:null},health:()=>this.bodyGeo?ks(this.bodyGeo):null,ops:()=>this.ops,lastExport:()=>this.lastSTL,lastProject:()=>this.lastProject,screenOf:(t,e,n)=>{const r=this.vp.screenOf(new P(ye(t),ye(e),ye(n))),s=this.vp.renderer.domElement.getBoundingClientRect();return{...r,inCanvas:r.x>s.left&&r.x<s.right&&r.y>s.top&&r.y<s.bottom}},touches:()=>this.gestures.touchCount,setProjection:t=>this.vp.setProjection(t),test:{makeBox:(t,e,n)=>this.testBox(t,e,n),pushFace:(t,e)=>this.testPushFace(t,e),cutHole:(t,e)=>this.testCutHole(t,e),hash:()=>eh(this.bodyGeo),undo:()=>this.undo(),redo:()=>this.redo(),health:()=>this.bodyGeo?ks(this.bodyGeo):null,clear:()=>this.setBody(null,!0),snapExtrudeMm:t=>Bn(this.snapExtrude(ye(t))),snapPullMm:(t,e)=>{const n=this.bodyGeo;if(!n)return e;const r=new P(t[0],t[1],t[2]).normalize(),s=n.attributes.position.array;for(let o=0;o<s.length/9;o+=1){const a=o*9,l=new P(s[a],s[a+1],s[a+2]),c=new P(s[a+3],s[a+4],s[a+5]),h=new P(s[a+6],s[a+7],s[a+8]),u=new P().crossVectors(c.clone().sub(l),h.clone().sub(l));if(u.lengthSq()<1e-20||(u.normalize(),u.dot(r)<on.coplanarDot))continue;const p=ta(n,o);if(p)return Bn(this.snapPull(p,ye(e)))}return e}}}}}const Wh=document.getElementById("viewport");if(!Wh)throw new Error("#viewport missing");u0().then(()=>{const i=new E0(Wh);window.__shapr=i.debugApi()}).catch(i=>{console.error("[boot] kernel failed",i);const t=document.createElement("pre");t.style.cssText="color:#ff9d9d;padding:24px;font-size:13px;white-space:pre-wrap",t.textContent=`内核加载失败：${String(i)}`,document.body.appendChild(t)});
