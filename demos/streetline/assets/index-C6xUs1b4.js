(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cc="180",zf=0,Ah=1,Gf=2,vd=1,Pc=2,Vi=3,ds=0,zn=1,dn=2,qi=0,Ls=1,Ki=2,Rh=3,Ch=4,Vf=5,As=100,Hf=101,Wf=102,Xf=103,qf=104,Yf=200,$f=201,Kf=202,Zf=203,El=204,Al=205,jf=206,Jf=207,Qf=208,tp=209,ep=210,np=211,ip=212,sp=213,rp=214,Rl=0,Cl=1,Pl=2,pr=3,Il=4,Ll=5,Dl=6,Ul=7,xd=0,op=1,ap=2,cs=0,_d=1,Md=2,yd=3,Ma=4,Sd=5,bd=6,wd=7,Td=300,mr=301,gr=302,Nl=303,Fl=304,ya=306,fs=1e3,Ps=1001,kl=1002,Qn=1003,lp=1004,po=1005,oi=1006,ka=1007,Is=1008,Di=1009,Ed=1010,Ad=1011,Jr=1012,Ic=1013,Ds=1014,Ci=1015,Ii=1016,Lc=1017,Dc=1018,Qr=1020,Rd=35902,Cd=35899,Pd=1021,Id=1022,gi=1023,to=1026,eo=1027,Uc=1028,Nc=1029,Ld=1030,Fc=1031,kc=1033,ta=33776,ea=33777,na=33778,ia=33779,Ol=35840,Bl=35841,zl=35842,Gl=35843,Vl=36196,Hl=37492,Wl=37496,Xl=37808,ql=37809,Yl=37810,$l=37811,Kl=37812,Zl=37813,jl=37814,Jl=37815,Ql=37816,tc=37817,ec=37818,nc=37819,ic=37820,sc=37821,rc=36492,oc=36494,ac=36495,lc=36283,cc=36284,hc=36285,uc=36286,cp=3200,hp=3201,Dd=0,up=1,Wi="",Je="srgb",Us="srgb-linear",ca="linear",ke="srgb",Gs=7680,Ph=519,dp=512,fp=513,pp=514,Ud=515,mp=516,gp=517,vp=518,xp=519,dc=35044,os=35048,Ih="300 es",Pi=2e3,ha=2001;class Sr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oa=Math.PI/180,ua=180/Math.PI;function Yi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function ge(s,t,e){return Math.max(t,Math.min(e,s))}function _p(s,t){return(s%t+t)%t}function Ba(s,t,e){return(1-e)*s+e*t}function Ai(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ge(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Q{constructor(t=0,e=0){Q.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ui{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],d=r[o+1],g=r[o+2],m=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=m;return}if(u!==m||c!==f||l!==d||h!==g){let v=1-a;const p=c*f+l*d+h*g+u*m,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),A=Math.atan2(T,p*_);v=Math.sin(v*A)/T,a=Math.sin(a*A)/T}const x=a*_;if(c=c*v+f*x,l=l*v+d*x,h=h*v+g*x,u=u*v+m*x,v===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,n=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return za.copy(this).projectOnVector(t),this.sub(za)}reflect(t){return this.sub(za.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const za=new E,Lh=new Ui;class fe{constructor(t,e,n,i,r,o,a,c,l){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],m=i[0],v=i[3],p=i[6],_=i[1],M=i[4],x=i[7],T=i[2],A=i[5],C=i[8];return r[0]=o*m+a*_+c*T,r[3]=o*v+a*M+c*A,r[6]=o*p+a*x+c*C,r[1]=l*m+h*_+u*T,r[4]=l*v+h*M+u*A,r[7]=l*p+h*x+u*C,r[2]=f*m+d*_+g*T,r[5]=f*v+d*M+g*A,r[8]=f*p+d*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/g;return t[0]=u*m,t[1]=(i*l-h*n)*m,t[2]=(a*n-i*o)*m,t[3]=f*m,t[4]=(h*e-i*c)*m,t[5]=(i*r-a*e)*m,t[6]=d*m,t[7]=(n*c-l*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ga.makeScale(t,e)),this}rotate(t){return this.premultiply(Ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ga=new fe;function Nd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function da(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Mp(){const s=da("canvas");return s.style.display="block",s}const Dh={};function no(s){s in Dh||(Dh[s]=!0,console.warn(s))}function yp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Uh=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sp(){const s={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ke&&(i.r=$i(i.r),i.g=$i(i.g),i.b=$i(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(i.r=fr(i.r),i.g=fr(i.g),i.b=fr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wi?ca:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return no("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return no("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Us]:{primaries:t,whitePoint:n,transfer:ca,toXYZ:Uh,fromXYZ:Nh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:Uh,fromXYZ:Nh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),s}const Re=Sp();function $i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Vs;class bp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vs===void 0&&(Vs=da("canvas")),Vs.width=t.width,Vs.height=t.height;const i=Vs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=da("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($i(e[n]/255)*255):e[n]=$i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wp=0;class Oc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Va(i[o].image)):r.push(Va(i[o]))}else r=Va(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Va(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?bp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Tp=0;const Ha=new E;class Un extends Sr{constructor(t=Un.DEFAULT_IMAGE,e=Un.DEFAULT_MAPPING,n=Ps,i=Ps,r=oi,o=Is,a=gi,c=Di,l=Un.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Yi(),this.name="",this.source=new Oc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ha).x}get height(){return this.source.getSize(Ha).y}get depth(){return this.source.getSize(Ha).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Td)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fs:t.x=t.x-Math.floor(t.x);break;case Ps:t.x=t.x<0?0:1;break;case kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fs:t.y=t.y-Math.floor(t.y);break;case Ps:t.y=t.y<0?0:1;break;case kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Td;Un.DEFAULT_ANISOTROPY=1;class Ve{constructor(t=0,e=0,n=0,i=1){Ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],m=c[2],v=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(g+v)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,x=(d+1)/2,T=(p+1)/2,A=(h+f)/4,C=(u+m)/4,P=(g+v)/4;return M>x&&M>T?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=A/n,r=C/n):x>T?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=A/i,r=P/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=C/r,i=P/r),this.set(n,i,r,e),this}let _=Math.sqrt((v-g)*(v-g)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(v-g)/_,this.y=(u-m)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ep extends Sr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new Un(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Oc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends Ep{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Fd extends Un{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ap extends Un{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fs{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(t.matrixWorld),this.union(mo)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ir),go.subVectors(this.max,Ir),Hs.subVectors(t.a,Ir),Ws.subVectors(t.b,Ir),Xs.subVectors(t.c,Ir),ts.subVectors(Ws,Hs),es.subVectors(Xs,Ws),gs.subVectors(Hs,Xs);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-gs.z,gs.y,ts.z,0,-ts.x,es.z,0,-es.x,gs.z,0,-gs.x,-ts.y,ts.x,0,-es.y,es.x,0,-gs.y,gs.x,0];return!Wa(e,Hs,Ws,Xs,go)||(e=[1,0,0,0,1,0,0,0,1],!Wa(e,Hs,Ws,Xs,go))?!1:(vo.crossVectors(ts,es),e=[vo.x,vo.y,vo.z],Wa(e,Hs,Ws,Xs,go))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Fi=[new E,new E,new E,new E,new E,new E,new E,new E],hi=new E,mo=new Fs,Hs=new E,Ws=new E,Xs=new E,ts=new E,es=new E,gs=new E,Ir=new E,go=new E,vo=new E,vs=new E;function Wa(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){vs.fromArray(s,r);const a=i.x*Math.abs(vs.x)+i.y*Math.abs(vs.y)+i.z*Math.abs(vs.z),c=t.dot(vs),l=e.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Rp=new Fs,Lr=new E,Xa=new E;class ks{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Rp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);const e=Lr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Lr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Xa)),this.expandByPoint(Lr.copy(t.center).sub(Xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ki=new E,qa=new E,xo=new E,ns=new E,Ya=new E,_o=new E,$a=new E;class Sa{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){qa.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),ns.copy(this.origin).sub(qa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(xo),a=ns.dot(this.direction),c=-ns.dot(xo),l=ns.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const m=1/h;u*=m,f*=m,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(qa).addScaledVector(xo,f),d}intersectSphere(t,e){ki.subVectors(t.center,this.origin);const n=ki.dot(this.direction),i=ki.dot(ki)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,n,i,r){Ya.subVectors(e,t),_o.subVectors(n,t),$a.crossVectors(Ya,_o);let o=this.direction.dot($a),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,t);const c=a*this.direction.dot(_o.crossVectors(ns,_o));if(c<0)return null;const l=a*this.direction.dot(Ya.cross(ns));if(l<0||c+l>o)return null;const h=-a*ns.dot($a);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ue{constructor(t,e,n,i,r,o,a,c,l,h,u,f,d,g,m,v){Ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,f,d,g,m,v)}set(t,e,n,i,r,o,a,c,l,h,u,f,d,g,m,v){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=m,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),o=1/qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,m=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-m*l,e[9]=-a*c,e[2]=m-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,m=l*u;e[0]=f+m*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=m+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,m=l*u;e[0]=f-m*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=m-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,m=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+m,e[1]=c*u,e[5]=m*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,m=a*l;e[0]=c*h,e[4]=m-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-m*u}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,m=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+m,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cp,t,Pp)}lookAt(t,e,n){const i=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),is.crossVectors(n,$n),is.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),is.crossVectors(n,$n)),is.normalize(),Mo.crossVectors($n,is),i[0]=is.x,i[4]=Mo.x,i[8]=$n.x,i[1]=is.y,i[5]=Mo.y,i[9]=$n.y,i[2]=is.z,i[6]=Mo.z,i[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],m=n[6],v=n[10],p=n[14],_=n[3],M=n[7],x=n[11],T=n[15],A=i[0],C=i[4],P=i[8],b=i[12],S=i[1],L=i[5],F=i[9],z=i[13],K=i[2],X=i[6],q=i[10],nt=i[14],H=i[3],vt=i[7],_t=i[11],Ct=i[15];return r[0]=o*A+a*S+c*K+l*H,r[4]=o*C+a*L+c*X+l*vt,r[8]=o*P+a*F+c*q+l*_t,r[12]=o*b+a*z+c*nt+l*Ct,r[1]=h*A+u*S+f*K+d*H,r[5]=h*C+u*L+f*X+d*vt,r[9]=h*P+u*F+f*q+d*_t,r[13]=h*b+u*z+f*nt+d*Ct,r[2]=g*A+m*S+v*K+p*H,r[6]=g*C+m*L+v*X+p*vt,r[10]=g*P+m*F+v*q+p*_t,r[14]=g*b+m*z+v*nt+p*Ct,r[3]=_*A+M*S+x*K+T*H,r[7]=_*C+M*L+x*X+T*vt,r[11]=_*P+M*F+x*q+T*_t,r[15]=_*b+M*z+x*nt+T*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],m=t[7],v=t[11],p=t[15];return g*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+m*(+e*c*d-e*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+v*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*f+i*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],m=t[13],v=t[14],p=t[15],_=u*v*l-m*f*l+m*c*d-a*v*d-u*c*p+a*f*p,M=g*f*l-h*v*l-g*c*d+o*v*d+h*c*p-o*f*p,x=h*m*l-g*u*l+g*a*d-o*m*d-h*a*p+o*u*p,T=g*u*c-h*m*c-g*a*f+o*m*f+h*a*v-o*u*v,A=e*_+n*M+i*x+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=_*C,t[1]=(m*f*r-u*v*r-m*i*d+n*v*d+u*i*p-n*f*p)*C,t[2]=(a*v*r-m*c*r+m*i*l-n*v*l-a*i*p+n*c*p)*C,t[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*C,t[4]=M*C,t[5]=(h*v*r-g*f*r+g*i*d-e*v*d-h*i*p+e*f*p)*C,t[6]=(g*c*r-o*v*r-g*i*l+e*v*l+o*i*p-e*c*p)*C,t[7]=(o*f*r-h*c*r+h*i*l-e*f*l-o*i*d+e*c*d)*C,t[8]=x*C,t[9]=(g*u*r-h*m*r-g*n*d+e*m*d+h*n*p-e*u*p)*C,t[10]=(o*m*r-g*a*r+g*n*l-e*m*l-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*C,t[12]=T*C,t[13]=(h*m*i-g*u*i+g*n*f-e*m*f-h*n*v+e*u*v)*C,t[14]=(g*a*i-o*m*i-g*n*c+e*m*c+o*n*v-e*a*v)*C,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*f+e*a*f)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,m=o*h,v=o*u,p=a*u,_=c*l,M=c*h,x=c*u,T=n.x,A=n.y,C=n.z;return i[0]=(1-(m+p))*T,i[1]=(d+x)*T,i[2]=(g-M)*T,i[3]=0,i[4]=(d-x)*A,i[5]=(1-(f+p))*A,i[6]=(v+_)*A,i[7]=0,i[8]=(g+M)*C,i[9]=(v-_)*C,i[10]=(1-(f+m))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=qs.set(i[0],i[1],i[2]).length();const o=qs.set(i[4],i[5],i[6]).length(),a=qs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],ui.copy(this);const l=1/r,h=1/o,u=1/a;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Pi,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let g,m;if(c)g=r/(o-r),m=o*r/(o-r);else if(a===Pi)g=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ha)g=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Pi,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let g,m;if(c)g=1/(o-r),m=o/(o-r);else if(a===Pi)g=-2/(o-r),m=-(o+r)/(o-r);else if(a===ha)g=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const qs=new E,ui=new Ue,Cp=new E(0,0,0),Pp=new E(1,1,1),is=new E,Mo=new E,$n=new E,Fh=new Ue,kh=new Ui;class vi{constructor(t=0,e=0,n=0,i=vi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kh.setFromEuler(this),this.setFromQuaternion(kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vi.DEFAULT_ORDER="XYZ";class Bc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ip=0;const Oh=new E,Ys=new Ui,Oi=new Ue,yo=new E,Dr=new E,Lp=new E,Dp=new Ui,Bh=new E(1,0,0),zh=new E(0,1,0),Gh=new E(0,0,1),Vh={type:"added"},Up={type:"removed"},$s={type:"childadded",child:null},Ka={type:"childremoved",child:null};class De extends Sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new E,e=new vi,n=new Ui,i=new E(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new fe}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(Bh,t)}rotateY(t){return this.rotateOnAxis(zh,t)}rotateZ(t){return this.rotateOnAxis(Gh,t)}translateOnAxis(t,e){return Oh.copy(t).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bh,t)}translateY(t){return this.translateOnAxis(zh,t)}translateZ(t){return this.translateOnAxis(Gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yo.copy(t):yo.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Dr,yo,this.up):Oi.lookAt(yo,Dr,this.up),this.quaternion.setFromRotationMatrix(Oi),i&&(Oi.extractRotation(i.matrixWorld),Ys.setFromRotationMatrix(Oi),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vh),$s.child=t,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Up),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vh),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,Lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}De.DEFAULT_UP=new E(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const di=new E,Bi=new E,Za=new E,zi=new E,Ks=new E,Zs=new E,Hh=new E,ja=new E,Ja=new E,Qa=new E,tl=new Ve,el=new Ve,nl=new Ve;class ri{constructor(t=new E,e=new E,n=new E){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),di.subVectors(t,e),i.cross(di);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){di.subVectors(i,e),Bi.subVectors(n,e),Za.subVectors(t,e);const o=di.dot(di),a=di.dot(Bi),c=di.dot(Za),l=Bi.dot(Bi),h=Bi.dot(Za),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zi.x),c.addScaledVector(o,zi.y),c.addScaledVector(a,zi.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return tl.setScalar(0),el.setScalar(0),nl.setScalar(0),tl.fromBufferAttribute(t,e),el.fromBufferAttribute(t,n),nl.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(tl,r.x),o.addScaledVector(el,r.y),o.addScaledVector(nl,r.z),o}static isFrontFacing(t,e,n,i){return di.subVectors(n,e),Bi.subVectors(t,e),di.cross(Bi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),di.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ri.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ri.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return ri.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return ri.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ri.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Ks.subVectors(i,n),Zs.subVectors(r,n),ja.subVectors(t,n);const c=Ks.dot(ja),l=Zs.dot(ja);if(c<=0&&l<=0)return e.copy(n);Ja.subVectors(t,i);const h=Ks.dot(Ja),u=Zs.dot(Ja);if(h>=0&&u<=h)return e.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ks,o);Qa.subVectors(t,r);const d=Ks.dot(Qa),g=Zs.dot(Qa);if(g>=0&&d<=g)return e.copy(r);const m=d*l-c*g;if(m<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Zs,a);const v=h*g-d*u;if(v<=0&&u-h>=0&&d-g>=0)return Hh.subVectors(r,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Hh,a);const p=1/(v+m+f);return o=m*p,a=f*p,e.copy(n).addScaledVector(Ks,o).addScaledVector(Zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},So={h:0,s:0,l:0};function il(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Re.workingColorSpace){if(t=_p(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=il(o,r,t+1/3),this.g=il(o,r,t),this.b=il(o,r,t-1/3)}return Re.colorSpaceToWorking(this,i),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){const n=kd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return Re.workingToColorSpace(Ln.copy(this),t),Math.round(ge(Ln.r*255,0,255))*65536+Math.round(ge(Ln.g*255,0,255))*256+Math.round(ge(Ln.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(Ln.copy(this),e);const n=Ln.r,i=Ln.g,r=Ln.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Je){Re.workingToColorSpace(Ln.copy(this),t);const e=Ln.r,n=Ln.g,i=Ln.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(So);const n=Ba(ss.h,So.h,e),i=Ba(ss.s,So.s,e),r=Ba(ss.l,So.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new kt;kt.NAMES=kd;let Np=0;class ps extends Sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=Ls,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Al,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==ds&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==El&&(n.blendSrc=this.blendSrc),this.blendDst!==Al&&(n.blendDst=this.blendDst),this.blendEquation!==As&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ph&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Oe extends ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=xd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ln=new E,bo=new Q;let Fp=0;class He{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dc,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ai(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ai(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ai(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ai(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dc&&(t.usage=this.usage),t}}class Od extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Bd extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ie extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}}let kp=0;const ii=new Ue,sl=new De,js=new E,Kn=new Fs,Ur=new Fs,Mn=new E;class Ie extends Sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nd(t)?Bd:Od)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return sl.lookAt(t),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(Kn.min,Ur.min),Kn.expandByPoint(Mn),Mn.addVectors(Kn.max,Ur.max),Kn.expandByPoint(Mn)):(Kn.expandByPoint(Ur.min),Kn.expandByPoint(Ur.max))}Kn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Mn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Mn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Mn.fromBufferAttribute(a,l),c&&(js.fromBufferAttribute(t,l),Mn.add(js)),i=Math.max(i,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new E,c[P]=new E;const l=new E,h=new E,u=new E,f=new Q,d=new Q,g=new Q,m=new E,v=new E;function p(P,b,S){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),v.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),a[P].add(m),a[b].add(m),a[S].add(m),c[P].add(v),c[b].add(v),c[S].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,b=_.length;P<b;++P){const S=_[P],L=S.start,F=S.count;for(let z=L,K=L+F;z<K;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const M=new E,x=new E,T=new E,A=new E;function C(P){T.fromBufferAttribute(i,P),A.copy(T);const b=a[P];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),x.crossVectors(A,b);const L=x.dot(c[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,L)}for(let P=0,b=_.length;P<b;++P){const S=_[P],L=S.start,F=S.count;for(let z=L,K=L+F;z<K;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new E,r=new E,o=new E,a=new E,c=new E,l=new E,h=new E,u=new E;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),m=t.getX(f+1),v=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,v),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let m=0,v=c.length;m<v;m++){a.isInterleavedBufferAttribute?d=c[m]*a.data.stride+a.offset:d=c[m]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new He(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ie,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wh=new Ue,xs=new Sa,wo=new ks,Xh=new E,To=new E,Eo=new E,Ao=new E,rl=new E,Ro=new E,qh=new E,Co=new E;class tt extends De{constructor(t=new Ie,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Ro.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(rl.fromBufferAttribute(u,t),o?Ro.addScaledVector(rl,h):Ro.addScaledVector(rl.sub(e),h))}e.add(Ro)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(wo.containsPoint(xs.origin)===!1&&(xs.intersectSphere(wo,Xh)===null||xs.origin.distanceToSquared(Xh)>(t.far-t.near)**2))&&(Wh.copy(r).invert(),xs.copy(t.ray).applyMatrix4(Wh),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,m=f.length;g<m;g++){const v=f[g],p=o[v.materialIndex],_=Math.max(v.start,d.start),M=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let x=_,T=M;x<T;x+=3){const A=a.getX(x),C=a.getX(x+1),P=a.getX(x+2);i=Po(this,p,t,n,l,h,u,A,C,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let v=g,p=m;v<p;v+=3){const _=a.getX(v),M=a.getX(v+1),x=a.getX(v+2);i=Po(this,o,t,n,l,h,u,_,M,x),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,m=f.length;g<m;g++){const v=f[g],p=o[v.materialIndex],_=Math.max(v.start,d.start),M=Math.min(c.count,Math.min(v.start+v.count,d.start+d.count));for(let x=_,T=M;x<T;x+=3){const A=x,C=x+1,P=x+2;i=Po(this,p,t,n,l,h,u,A,C,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let v=g,p=m;v<p;v+=3){const _=v,M=v+1,x=v+2;i=Po(this,o,t,n,l,h,u,_,M,x),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}}}function Op(s,t,e,n,i,r,o,a){let c;if(t.side===zn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===ds,a),c===null)return null;Co.copy(a),Co.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Co);return l<e.near||l>e.far?null:{distance:l,point:Co.clone(),object:s}}function Po(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,To),s.getVertexPosition(c,Eo),s.getVertexPosition(l,Ao);const h=Op(s,t,e,n,To,Eo,Ao,qh);if(h){const u=new E;ri.getBarycoord(qh,To,Eo,Ao,u),i&&(h.uv=ri.getInterpolatedAttribute(i,a,c,l,u,new Q)),r&&(h.uv1=ri.getInterpolatedAttribute(r,a,c,l,u,new Q)),o&&(h.normal=ri.getInterpolatedAttribute(o,a,c,l,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new E,materialIndex:0};ri.getNormal(To,Eo,Ao,f.normal),h.face=f,h.barycoord=u}return h}class nn extends Ie{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function g(m,v,p,_,M,x,T,A,C,P,b){const S=x/C,L=T/P,F=x/2,z=T/2,K=A/2,X=C+1,q=P+1;let nt=0,H=0;const vt=new E;for(let _t=0;_t<q;_t++){const Ct=_t*L-z;for(let $t=0;$t<X;$t++){const le=$t*S-F;vt[m]=le*_,vt[v]=Ct*M,vt[p]=K,l.push(vt.x,vt.y,vt.z),vt[m]=0,vt[v]=0,vt[p]=A>0?1:-1,h.push(vt.x,vt.y,vt.z),u.push($t/C),u.push(1-_t/P),nt+=1}}for(let _t=0;_t<P;_t++)for(let Ct=0;Ct<C;Ct++){const $t=f+Ct+X*_t,le=f+Ct+X*(_t+1),ve=f+(Ct+1)+X*(_t+1),xe=f+(Ct+1)+X*_t;c.push($t,le,xe),c.push(le,ve,xe),H+=6}a.addGroup(d,H,b),d+=H,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function vr(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Bn(s){const t={};for(let e=0;e<s.length;e++){const n=vr(s[e]);for(const i in n)t[i]=n[i]}return t}function Bp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function zd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}const xr={clone:vr,merge:Bn};var zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=Gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=Bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Gd extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rs=new E,Yh=new Q,$h=new Q;class Dn extends Gd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Oa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(Oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,Yh,$h),e.subVectors($h,Yh)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Oa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Js=-90,Qs=1;class Vp extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Dn(Js,Qs,t,e);i.layers=this.layers,this.add(i);const r=new Dn(Js,Qs,t,e);r.layers=this.layers,this.add(r);const o=new Dn(Js,Qs,t,e);o.layers=this.layers,this.add(o);const a=new Dn(Js,Qs,t,e);a.layers=this.layers,this.add(a);const c=new Dn(Js,Qs,t,e);c.layers=this.layers,this.add(c);const l=new Dn(Js,Qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class zc extends Un{constructor(t=[],e=mr,n,i,r,o,a,c,l,h){super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Hp extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new zc(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new nn(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:qi});r.uniforms.tEquirect.value=e;const o=new tt(i,r),a=e.minFilter;return e.minFilter===Is&&(e.minFilter=oi),new Vp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class ye extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wp={type:"move"};class ol{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const m of t.hand.values()){const v=e.getJointPose(m,n),p=this._getHandJoint(l,m);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wp)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Gc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new Gc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Vc extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Xp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dc,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const On=new E;class fa{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyMatrix4(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyNormalMatrix(t),this.setXYZ(e,On.x,On.y,On.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.transformDirection(t),this.setXYZ(e,On.x,On.y,On.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ai(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ai(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ai(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ai(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array),r=Ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class sa extends ps{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let tr;const Nr=new E,er=new E,nr=new E,ir=new Q,Fr=new Q,Vd=new Ue,Io=new E,kr=new E,Lo=new E,Kh=new Q,al=new Q,Zh=new Q;class ll extends De{constructor(t=new sa){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new Ie;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xp(e,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new fa(n,3,0,!1)),tr.setAttribute("uv",new fa(n,2,3,!1))}this.geometry=tr,this.material=t,this.center=new Q(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),Vd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-nr.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Do(Io.set(-.5,-.5,0),nr,o,er,i,r),Do(kr.set(.5,-.5,0),nr,o,er,i,r),Do(Lo.set(.5,.5,0),nr,o,er,i,r),Kh.set(0,0),al.set(1,0),Zh.set(1,1);let a=t.ray.intersectTriangle(Io,kr,Lo,!1,Nr);if(a===null&&(Do(kr.set(-.5,.5,0),nr,o,er,i,r),al.set(0,1),a=t.ray.intersectTriangle(Io,Lo,kr,!1,Nr),a===null))return;const c=t.ray.origin.distanceTo(Nr);c<t.near||c>t.far||e.push({distance:c,point:Nr.clone(),uv:ri.getInterpolation(Nr,Io,kr,Lo,Kh,al,Zh,new Q),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Do(s,t,e,n,i,r){ir.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Fr.x=r*ir.x-i*ir.y,Fr.y=i*ir.x+r*ir.y):Fr.copy(ir),s.copy(t),s.x+=Fr.x,s.y+=Fr.y,s.applyMatrix4(Vd)}class qp extends Un{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Qn,h=Qn,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jh extends He{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const sr=new Ue,Jh=new Ue,Uo=[],Qh=new Fs,Yp=new Ue,Or=new tt,Br=new ks;class wn extends tt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Yp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),Qh.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(Qh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),Br.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),t.ray.intersectsSphere(Br)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,sr),Jh.multiplyMatrices(n,sr),Or.matrixWorld=Jh,Or.raycast(t,Uo);for(let o=0,a=Uo.length;o<a;o++){const c=Uo[o];c.instanceId=r,c.object=this,e.push(c)}Uo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new jh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qp(new Float32Array(i*this.count),i,this.count,Uc,Ci));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const cl=new E,$p=new E,Kp=new fe;class ws{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=cl.subVectors(n,e).cross($p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(cl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Kp.getNormalMatrix(t),i=this.coplanarPoint(cl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _s=new ks,Zp=new Q(.5,.5),No=new E;class Hc{constructor(t=new ws,e=new ws,n=new ws,i=new ws,r=new ws,o=new ws){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pi,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],m=r[9],v=r[10],p=r[11],_=r[12],M=r[13],x=r[14],T=r[15];if(i[0].setComponents(l-o,d-h,p-g,T-_).normalize(),i[1].setComponents(l+o,d+h,p+g,T+_).normalize(),i[2].setComponents(l+a,d+u,p+m,T+M).normalize(),i[3].setComponents(l-a,d-u,p-m,T-M).normalize(),n)i[4].setComponents(c,f,v,x).normalize(),i[5].setComponents(l-c,d-f,p-v,T-x).normalize();else if(i[4].setComponents(l-c,d-f,p-v,T-x).normalize(),e===Pi)i[5].setComponents(l+c,d+f,p+v,T+x).normalize();else if(e===ha)i[5].setComponents(c,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);const e=Zp.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(No.x=i.normal.x>0?t.max.x:t.min.x,No.y=i.normal.y>0?t.max.y:t.min.y,No.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hd extends ps{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const pa=new E,ma=new E,tu=new Ue,zr=new Sa,Fo=new ks,hl=new E,eu=new E;class jp extends De{constructor(t=new Ie,e=new Hd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)pa.fromBufferAttribute(e,i-1),ma.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=pa.distanceTo(ma);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(i),Fo.radius+=r,t.ray.intersectsSphere(Fo)===!1)return;tu.copy(i).invert(),zr.copy(t.ray).applyMatrix4(tu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let m=d,v=g-1;m<v;m+=l){const p=h.getX(m),_=h.getX(m+1),M=ko(this,t,zr,c,p,_,m);M&&e.push(M)}if(this.isLineLoop){const m=h.getX(g-1),v=h.getX(d),p=ko(this,t,zr,c,m,v,g-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let m=d,v=g-1;m<v;m+=l){const p=ko(this,t,zr,c,m,m+1,m);p&&e.push(p)}if(this.isLineLoop){const m=ko(this,t,zr,c,g-1,d,g-1);m&&e.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ko(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(pa.fromBufferAttribute(a,i),ma.fromBufferAttribute(a,r),e.distanceSqToSegment(pa,ma,hl,eu)>n)return;hl.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(hl);if(!(l<t.near||l>t.far))return{distance:l,point:eu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const nu=new E,iu=new E;class Jp extends jp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)nu.fromBufferAttribute(e,i),iu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+nu.distanceTo(iu);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qp extends ps{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const su=new Ue,fc=new Sa,Oo=new ks,Bo=new E;class Wd extends De{constructor(t=new Ie,e=new Qp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(i),Oo.radius+=r,t.ray.intersectsSphere(Oo)===!1)return;su.copy(i).invert(),fc.copy(t.ray).applyMatrix4(su);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,m=d;g<m;g++){const v=l.getX(g);Bo.fromBufferAttribute(u,v),ru(Bo,v,c,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,m=d;g<m;g++)Bo.fromBufferAttribute(u,g),ru(Bo,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ru(s,t,e,n,i,r,o){const a=fc.distanceSqToPoint(s);if(a<e){const c=new E;fc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class xi extends Un{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xd extends Un{constructor(t,e,n=Ds,i,r,o,a=Qn,c=Qn,l,h=to,u=1){if(h!==to&&h!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Oc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class qd extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class wi extends Ie{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+r,m=i+1,v=new E,p=new E;for(let _=0;_<=g;_++){let M=0,x=0,T=0,A=0;if(_<=n){const b=_/n,S=b*Math.PI/2;x=-h-t*Math.cos(S),T=t*Math.sin(S),A=-t*Math.cos(S),M=b*u}else if(_<=n+r){const b=(_-n)/r;x=-h+b*e,T=t,A=0,M=u+b*f}else{const b=(_-n-r)/n,S=b*Math.PI/2;x=h+t*Math.sin(S),T=t*Math.cos(S),A=t*Math.sin(S),M=u+f+b*u}const C=Math.max(0,Math.min(1,M/d));let P=0;_===0?P=.5/i:_===g&&(P=-.5/i);for(let b=0;b<=i;b++){const S=b/i,L=S*Math.PI*2,F=Math.sin(L),z=Math.cos(L);p.x=-T*z,p.y=x,p.z=T*F,a.push(p.x,p.y,p.z),v.set(-T*z,A,T*F),v.normalize(),c.push(v.x,v.y,v.z),l.push(S+P,C)}if(_>0){const b=(_-1)*m;for(let S=0;S<i;S++){const L=b+S,F=b+S+1,z=_*m+S,K=_*m+S+1;o.push(L,F,z),o.push(F,K,z)}}}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wi(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class _r extends Ie{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new E,h=new Q;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _r(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Me extends Ie{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const m=[],v=n/2;let p=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function _(){const x=new E,T=new E;let A=0;const C=(e-t)/n;for(let P=0;P<=r;P++){const b=[],S=P/r,L=S*(e-t)+t;for(let F=0;F<=i;F++){const z=F/i,K=z*c+a,X=Math.sin(K),q=Math.cos(K);T.x=L*X,T.y=-S*n+v,T.z=L*q,u.push(T.x,T.y,T.z),x.set(X,C,q).normalize(),f.push(x.x,x.y,x.z),d.push(z,1-S),b.push(g++)}m.push(b)}for(let P=0;P<i;P++)for(let b=0;b<r;b++){const S=m[b][P],L=m[b+1][P],F=m[b+1][P+1],z=m[b][P+1];(t>0||b!==0)&&(h.push(S,L,z),A+=3),(e>0||b!==r-1)&&(h.push(L,F,z),A+=3)}l.addGroup(p,A,0),p+=A}function M(x){const T=g,A=new Q,C=new E;let P=0;const b=x===!0?t:e,S=x===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,v*S,0),f.push(0,S,0),d.push(.5,.5),g++;const L=g;for(let F=0;F<=i;F++){const K=F/i*c+a,X=Math.cos(K),q=Math.sin(K);C.x=b*q,C.y=v*S,C.z=b*X,u.push(C.x,C.y,C.z),f.push(0,S,0),A.x=X*.5+.5,A.y=q*.5*S+.5,d.push(A.x,A.y),g++}for(let F=0;F<i;F++){const z=T+F,K=L+F;x===!0?h.push(K,K+1,z):h.push(K+1,K,z),P+=3}l.addGroup(p,P,x===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wc extends Ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const M=new E,x=new E,T=new E;for(let A=0;A<e.length;A+=3)d(e[A+0],M),d(e[A+1],x),d(e[A+2],T),c(M,x,T,_)}function c(_,M,x,T){const A=T+1,C=[];for(let P=0;P<=A;P++){C[P]=[];const b=_.clone().lerp(x,P/A),S=M.clone().lerp(x,P/A),L=A-P;for(let F=0;F<=L;F++)F===0&&P===A?C[P][F]=b:C[P][F]=b.clone().lerp(S,F/L)}for(let P=0;P<A;P++)for(let b=0;b<2*(A-P)-1;b++){const S=Math.floor(b/2);b%2===0?(f(C[P][S+1]),f(C[P+1][S]),f(C[P][S])):(f(C[P][S+1]),f(C[P+1][S+1]),f(C[P+1][S]))}}function l(_){const M=new E;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(_),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){const _=new E;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];const x=v(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;o.push(x,1-T)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){const M=o[_+0],x=o[_+2],T=o[_+4],A=Math.max(M,x,T),C=Math.min(M,x,T);A>.9&&C<.1&&(M<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){const x=_*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){const _=new E,M=new E,x=new E,T=new E,A=new Q,C=new Q,P=new Q;for(let b=0,S=0;b<r.length;b+=9,S+=6){_.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),A.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),P.set(o[S+4],o[S+5]),T.copy(_).add(M).add(x).divideScalar(3);const L=v(T);m(A,S+0,_,L),m(C,S+2,M,L),m(P,S+4,x,L)}}function m(_,M,x,T){T<0&&_.x===1&&(o[M]=_.x-1),x.x===0&&x.z===0&&(o[M]=T/2/Math.PI+.5)}function v(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wc(t.vertices,t.indices,t.radius,t.details)}}class Ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new Q:new E);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new E,i=[],r=[],o=[],a=new E,c=new Ue;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new E)}r[0]=new E,o[0]=new E;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ge(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(ge(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Xc extends Ni{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Q){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class t0 extends Xc{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function qc(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const zo=new E,ul=new qc,dl=new qc,fl=new qc;class e0 extends Ni{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new E){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(zo.subVectors(i[0],i[1]).add(i[0]),l=zo);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(zo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=zo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d);m<1e-4&&(m=1),g<1e-4&&(g=m),v<1e-4&&(v=m),ul.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,m,v),dl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,m,v),fl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,m,v)}else this.curveType==="catmullrom"&&(ul.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),dl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),fl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ul.calc(c),dl.calc(c),fl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new E().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ou(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function n0(s,t){const e=1-s;return e*e*t}function i0(s,t){return 2*(1-s)*s*t}function s0(s,t){return s*s*t}function qr(s,t,e,n){return n0(s,t)+i0(s,e)+s0(s,n)}function r0(s,t){const e=1-s;return e*e*e*t}function o0(s,t){const e=1-s;return 3*e*e*s*t}function a0(s,t){return 3*(1-s)*s*s*t}function l0(s,t){return s*s*s*t}function Yr(s,t,e,n,i){return r0(s,t)+o0(s,e)+a0(s,n)+l0(s,i)}class Yd extends Ni{constructor(t=new Q,e=new Q,n=new Q,i=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Q){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(t,i.x,r.x,o.x,a.x),Yr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class c0 extends Ni{constructor(t=new E,e=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new E){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(t,i.x,r.x,o.x,a.x),Yr(t,i.y,r.y,o.y,a.y),Yr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $d extends Ni{constructor(t=new Q,e=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Q){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class h0 extends Ni{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kd extends Ni{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(qr(t,i.x,r.x,o.x),qr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class u0 extends Ni{constructor(t=new E,e=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new E){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(qr(t,i.x,r.x,o.x),qr(t,i.y,r.y,o.y),qr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zd extends Ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Q){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(ou(a,c.x,l.x,h.x,u.x),ou(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Q().fromArray(i))}return this}}var pc=Object.freeze({__proto__:null,ArcCurve:t0,CatmullRomCurve3:e0,CubicBezierCurve:Yd,CubicBezierCurve3:c0,EllipseCurve:Xc,LineCurve:$d,LineCurve3:h0,QuadraticBezierCurve:Kd,QuadraticBezierCurve3:u0,SplineCurve:Zd});class d0 extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new pc[i.type]().fromJSON(i))}return this}}class au extends d0{constructor(t){super(),this.type="Path",this.currentPoint=new Q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new $d(this.currentPoint.clone(),new Q(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Kd(this.currentPoint.clone(),new Q(t,e),new Q(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Yd(this.currentPoint.clone(),new Q(t,e),new Q(n,i),new Q(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Zd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new Xc(t,e,n,i,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class jd extends au{constructor(t){super(t),this.uuid=Yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new au().fromJSON(i))}return this}}function f0(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Jd(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=x0(s,t,r,e)),s.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){const d=s[f],g=s[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return io(r,o,e,a,c,l,0),o}function Jd(s,t,e,n,i){let r;if(i===C0(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=lu(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=lu(o/n|0,s[o],s[o+1],r);return r&&Mr(r,r.next)&&(ro(r),r=r.next),r}function Ns(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Mr(e,e.next)||en(e.prev,e,e.next)===0)){if(ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function io(s,t,e,n,i,r,o){if(!s)return;!o&&r&&b0(s,n,i,r);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?m0(s,n,i,r):p0(s)){t.push(c.i,s.i,l.i),ro(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=g0(Ns(s),t),io(s,t,e,n,i,r,2)):o===2&&v0(s,t,e,n,i,r):io(Ns(s),t,e,n,i,r,1);break}}}function p0(s){const t=s.prev,e=s,n=s.next;if(en(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Wr(i,a,r,c,o,l,g.x,g.y)&&en(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function m0(s,t,e,n){const i=s.prev,r=s,o=s.next;if(en(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),m=Math.max(a,c,l),v=Math.max(h,u,f),p=mc(d,g,t,e,n),_=mc(m,v,t,e,n);let M=s.prevZ,x=s.nextZ;for(;M&&M.z>=p&&x&&x.z<=_;){if(M.x>=d&&M.x<=m&&M.y>=g&&M.y<=v&&M!==i&&M!==o&&Wr(a,h,c,u,l,f,M.x,M.y)&&en(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=m&&x.y>=g&&x.y<=v&&x!==i&&x!==o&&Wr(a,h,c,u,l,f,x.x,x.y)&&en(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=m&&M.y>=g&&M.y<=v&&M!==i&&M!==o&&Wr(a,h,c,u,l,f,M.x,M.y)&&en(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=m&&x.y>=g&&x.y<=v&&x!==i&&x!==o&&Wr(a,h,c,u,l,f,x.x,x.y)&&en(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function g0(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Mr(n,i)&&tf(n,e,e.next,i)&&so(n,i)&&so(i,n)&&(t.push(n.i,e.i,i.i),ro(e),ro(e.next),e=s=i),e=e.next}while(e!==s);return Ns(e)}function v0(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&E0(o,a)){let c=ef(o,a);o=Ns(o,o.next),c=Ns(c,c.next),io(o,t,e,n,i,r,0),io(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function x0(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Jd(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(T0(l))}i.sort(_0);for(let r=0;r<i.length;r++)e=M0(i[r],e);return e}function _0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function M0(s,t){const e=y0(s,t);if(!e)return t;const n=ef(e,s);return Ns(n,n.next),Ns(e,e.next)}function y0(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(Mr(s,e))return e;do{if(Mr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Qd(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);so(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&S0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function S0(s,t){return en(s.prev,s,t.prev)<0&&en(t.next,s,s.next)<0}function b0(s,t,e,n){let i=s;do i.z===0&&(i.z=mc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,w0(i)}function w0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function mc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function T0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Qd(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Wr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Qd(s,t,e,n,i,r,o,a)}function E0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!A0(s,t)&&(so(s,t)&&so(t,s)&&R0(s,t)&&(en(s.prev,s,t.prev)||en(s,t.prev,t))||Mr(s,t)&&en(s.prev,s,s.next)>0&&en(t.prev,t,t.next)>0)}function en(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Mr(s,t){return s.x===t.x&&s.y===t.y}function tf(s,t,e,n){const i=Vo(en(s,t,e)),r=Vo(en(s,t,n)),o=Vo(en(e,n,s)),a=Vo(en(e,n,t));return!!(i!==r&&o!==a||i===0&&Go(s,e,t)||r===0&&Go(s,n,t)||o===0&&Go(e,s,n)||a===0&&Go(e,t,n))}function Go(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Vo(s){return s>0?1:s<0?-1:0}function A0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&tf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function so(s,t){return en(s.prev,s,s.next)<0?en(s,t,s.next)>=0&&en(s,s.prev,t)>=0:en(s,t,s.prev)<0||en(s,s.next,t)<0}function R0(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function ef(s,t){const e=gc(s.i,s.x,s.y),n=gc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function lu(s,t,e,n){const i=gc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ro(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function gc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function C0(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class P0{static triangulate(t,e,n=2){return f0(t,e,n)}}class cr{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return cr.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];cu(t),hu(n,t);let o=t.length;e.forEach(cu);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,hu(n,e[c]);const a=P0.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function cu(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function hu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Yc extends Ie{constructor(t=new jd([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new ie(i,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:I0;let M,x=!1,T,A,C,P;p&&(M=p.getSpacedPoints(h),x=!0,f=!1,T=p.computeFrenetFrames(h,!1),A=new E,C=new E,P=new E),f||(v=0,d=0,g=0,m=0);const b=a.extractPoints(l);let S=b.shape;const L=b.holes;if(!cr.isClockWise(S)){S=S.reverse();for(let W=0,Z=L.length;W<Z;W++){const J=L[W];cr.isClockWise(J)&&(L[W]=J.reverse())}}function z(W){const J=10000000000000001e-36;let et=W[0];for(let gt=1;gt<=W.length;gt++){const lt=gt%W.length,xt=W[lt],re=xt.x-et.x,ee=xt.y-et.y,R=re*re+ee*ee,y=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(et.x),Math.abs(et.y)),N=J*y*y;if(R<=N){W.splice(lt,1),gt--;continue}et=xt}}z(S),L.forEach(z);const K=L.length,X=S;for(let W=0;W<K;W++){const Z=L[W];S=S.concat(Z)}function q(W,Z,J){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(Z,J)}const nt=S.length;function H(W,Z,J){let et,gt,lt;const xt=W.x-Z.x,re=W.y-Z.y,ee=J.x-W.x,R=J.y-W.y,y=xt*xt+re*re,N=xt*R-re*ee;if(Math.abs(N)>Number.EPSILON){const Y=Math.sqrt(y),V=Math.sqrt(ee*ee+R*R),$=Z.x-re/Y,Ot=Z.y+xt/Y,pt=J.x-R/V,Bt=J.y+ee/V,zt=((pt-$)*R-(Bt-Ot)*ee)/(xt*R-re*ee);et=$+xt*zt-W.x,gt=Ot+re*zt-W.y;const ut=et*et+gt*gt;if(ut<=2)return new Q(et,gt);lt=Math.sqrt(ut/2)}else{let Y=!1;xt>Number.EPSILON?ee>Number.EPSILON&&(Y=!0):xt<-Number.EPSILON?ee<-Number.EPSILON&&(Y=!0):Math.sign(re)===Math.sign(R)&&(Y=!0),Y?(et=-re,gt=xt,lt=Math.sqrt(y)):(et=xt,gt=re,lt=Math.sqrt(y/2))}return new Q(et/lt,gt/lt)}const vt=[];for(let W=0,Z=X.length,J=Z-1,et=W+1;W<Z;W++,J++,et++)J===Z&&(J=0),et===Z&&(et=0),vt[W]=H(X[W],X[J],X[et]);const _t=[];let Ct,$t=vt.concat();for(let W=0,Z=K;W<Z;W++){const J=L[W];Ct=[];for(let et=0,gt=J.length,lt=gt-1,xt=et+1;et<gt;et++,lt++,xt++)lt===gt&&(lt=0),xt===gt&&(xt=0),Ct[et]=H(J[et],J[lt],J[xt]);_t.push(Ct),$t=$t.concat(Ct)}let le;if(v===0)le=cr.triangulateShape(X,L);else{const W=[],Z=[];for(let J=0;J<v;J++){const et=J/v,gt=d*Math.cos(et*Math.PI/2),lt=g*Math.sin(et*Math.PI/2)+m;for(let xt=0,re=X.length;xt<re;xt++){const ee=q(X[xt],vt[xt],lt);Gt(ee.x,ee.y,-gt),et===0&&W.push(ee)}for(let xt=0,re=K;xt<re;xt++){const ee=L[xt];Ct=_t[xt];const R=[];for(let y=0,N=ee.length;y<N;y++){const Y=q(ee[y],Ct[y],lt);Gt(Y.x,Y.y,-gt),et===0&&R.push(Y)}et===0&&Z.push(R)}}le=cr.triangulateShape(W,Z)}const ve=le.length,xe=g+m;for(let W=0;W<nt;W++){const Z=f?q(S[W],$t[W],xe):S[W];x?(C.copy(T.normals[0]).multiplyScalar(Z.x),A.copy(T.binormals[0]).multiplyScalar(Z.y),P.copy(M[0]).add(C).add(A),Gt(P.x,P.y,P.z)):Gt(Z.x,Z.y,0)}for(let W=1;W<=h;W++)for(let Z=0;Z<nt;Z++){const J=f?q(S[Z],$t[Z],xe):S[Z];x?(C.copy(T.normals[W]).multiplyScalar(J.x),A.copy(T.binormals[W]).multiplyScalar(J.y),P.copy(M[W]).add(C).add(A),Gt(P.x,P.y,P.z)):Gt(J.x,J.y,u/h*W)}for(let W=v-1;W>=0;W--){const Z=W/v,J=d*Math.cos(Z*Math.PI/2),et=g*Math.sin(Z*Math.PI/2)+m;for(let gt=0,lt=X.length;gt<lt;gt++){const xt=q(X[gt],vt[gt],et);Gt(xt.x,xt.y,u+J)}for(let gt=0,lt=L.length;gt<lt;gt++){const xt=L[gt];Ct=_t[gt];for(let re=0,ee=xt.length;re<ee;re++){const R=q(xt[re],Ct[re],et);x?Gt(R.x,R.y+M[h-1].y,M[h-1].x+J):Gt(R.x,R.y,u+J)}}}j(),st();function j(){const W=i.length/3;if(f){let Z=0,J=nt*Z;for(let et=0;et<ve;et++){const gt=le[et];Lt(gt[2]+J,gt[1]+J,gt[0]+J)}Z=h+v*2,J=nt*Z;for(let et=0;et<ve;et++){const gt=le[et];Lt(gt[0]+J,gt[1]+J,gt[2]+J)}}else{for(let Z=0;Z<ve;Z++){const J=le[Z];Lt(J[2],J[1],J[0])}for(let Z=0;Z<ve;Z++){const J=le[Z];Lt(J[0]+nt*h,J[1]+nt*h,J[2]+nt*h)}}n.addGroup(W,i.length/3-W,0)}function st(){const W=i.length/3;let Z=0;Rt(X,Z),Z+=X.length;for(let J=0,et=L.length;J<et;J++){const gt=L[J];Rt(gt,Z),Z+=gt.length}n.addGroup(W,i.length/3-W,1)}function Rt(W,Z){let J=W.length;for(;--J>=0;){const et=J;let gt=J-1;gt<0&&(gt=W.length-1);for(let lt=0,xt=h+v*2;lt<xt;lt++){const re=nt*lt,ee=nt*(lt+1),R=Z+et+re,y=Z+gt+re,N=Z+gt+ee,Y=Z+et+ee;te(R,y,N,Y)}}}function Gt(W,Z,J){c.push(W),c.push(Z),c.push(J)}function Lt(W,Z,J){Ee(W),Ee(Z),Ee(J);const et=i.length/3,gt=_.generateTopUV(n,i,et-3,et-2,et-1);I(gt[0]),I(gt[1]),I(gt[2])}function te(W,Z,J,et){Ee(W),Ee(Z),Ee(et),Ee(Z),Ee(J),Ee(et);const gt=i.length/3,lt=_.generateSideWallUV(n,i,gt-6,gt-3,gt-2,gt-1);I(lt[0]),I(lt[1]),I(lt[3]),I(lt[1]),I(lt[2]),I(lt[3])}function Ee(W){i.push(c[W*3+0]),i.push(c[W*3+1]),i.push(c[W*3+2])}function I(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return L0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new pc[i.type]().fromJSON(i)),new Yc(n,t.options)}}const I0={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new Q(r,o),new Q(a,c),new Q(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],m=t[r*3],v=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Q(o,1-c),new Q(l,1-u),new Q(f,1-g),new Q(m,1-p)]:[new Q(a,1-c),new Q(h,1-u),new Q(d,1-g),new Q(v,1-p)]}};function L0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class $c extends Wc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $c(t.radius,t.detail)}}class Kc extends Ie{constructor(t=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ge(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new E,f=new Q,d=new E,g=new E,m=new E;let v=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:v=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-v,d.z=p*0,m.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(m.x,m.y,m.z);break;default:v=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-v,d.z=p*0,g.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),c.push(d.x,d.y,d.z),m.copy(g)}for(let _=0;_<=e;_++){const M=n+_*h*i,x=Math.sin(M),T=Math.cos(M);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*x,u.y=t[A].y,u.z=t[A].x*T,o.push(u.x,u.y,u.z),f.x=_/e,f.y=A/(t.length-1),a.push(f.x,f.y);const C=c[3*A+0]*x,P=c[3*A+1],b=c[3*A+0]*T;l.push(C,P,b)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){const x=M+_*t.length,T=x,A=x+t.length,C=x+t.length+1,P=x+1;r.push(T,A,P),r.push(C,P,A)}this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kc(t.points,t.segments,t.phiStart,t.phiLength)}}class hn extends Ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],m=[],v=[];for(let p=0;p<h;p++){const _=p*f-o;for(let M=0;M<l;M++){const x=M*u-r;g.push(x,-_,0),m.push(0,0,1),v.push(M/a),v.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){const M=_+l*p,x=_+l*(p+1),T=_+1+l*(p+1),A=_+1+l*p;d.push(M,x,A),d.push(x,T,A)}this.setIndex(d),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(m,3)),this.setAttribute("uv",new ie(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ba extends Ie{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/i,d=new E,g=new Q;for(let m=0;m<=i;m++){for(let v=0;v<=n;v++){const p=r+v/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let m=0;m<i;m++){const v=m*(n+1);for(let p=0;p<n;p++){const _=p+v,M=_,x=_+n+1,T=_+n+2,A=_+1;a.push(M,x,A),a.push(x,T,A)}}this.setIndex(a),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ba(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Jn extends Ie{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new E,f=new E,d=[],g=[],m=[],v=[];for(let p=0;p<=n;p++){const _=[],M=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const A=T/e;u.x=-t*Math.cos(i+A*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(i+A*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),v.push(A+x,1-M),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const M=h[p][_+1],x=h[p][_],T=h[p+1][_],A=h[p+1][_+1];(p!==0||o>0)&&d.push(M,x,A),(p!==n-1||c<Math.PI)&&d.push(x,T,A)}this.setIndex(d),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(m,3)),this.setAttribute("uv",new ie(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bn extends Ie{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new E,u=new E,f=new E;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const m=g/i*r,v=d/n*Math.PI*2;u.x=(t+e*Math.cos(v))*Math.cos(m),u.y=(t+e*Math.cos(v))*Math.sin(m),u.z=e*Math.sin(v),a.push(u.x,u.y,u.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const m=(i+1)*d+g-1,v=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,_=(i+1)*d+g;o.push(m,v,_),o.push(v,p,_)}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class D0 extends En{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class It extends ps{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dd,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $r extends It{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class U0 extends ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class N0 extends ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class wa extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class nf extends wa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const pl=new Ue,uu=new E,du=new E;class Zc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hc,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(uu),du.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(du),e.updateMatrixWorld(),pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class F0 extends Zc{constructor(){super(new Dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=ua*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class vc extends wa{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new F0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const fu=new Ue,Gr=new E,ml=new E;class k0 extends Zc{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Q(4,2),this._viewportCount=6,this._viewports=[new Ve(2,1,1,1),new Ve(0,1,1,1),new Ve(3,1,1,1),new Ve(1,1,1,1),new Ve(3,0,1,1),new Ve(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gr),ml.copy(n.position),ml.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ml),n.updateMatrixWorld(),i.makeTranslation(-Gr.x,-Gr.y,-Gr.z),fu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fu,n.coordinateSystem,n.reversedDepth)}}class pu extends wa{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new k0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class jc extends Gd{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class O0 extends Zc{constructor(){super(new jc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kr extends wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new O0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class B0 extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class sf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const mu=new Ue;class z0{constructor(t,e,n=0,i=1/0){this.ray=new Sa(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Bc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mu),this}intersectObject(t,e=!0,n=[]){return xc(t,this,n,e),n.sort(gu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)xc(t[i],this,n,e);return n.sort(gu),n}}function gu(s,t){return s.distance-t.distance}function xc(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)xc(r[o],t,e,!0)}}function vu(s,t,e,n){const i=G0(n);switch(e){case Pd:return s*t;case Uc:return s*t/i.components*i.byteLength;case Nc:return s*t/i.components*i.byteLength;case Ld:return s*t*2/i.components*i.byteLength;case Fc:return s*t*2/i.components*i.byteLength;case Id:return s*t*3/i.components*i.byteLength;case gi:return s*t*4/i.components*i.byteLength;case kc:return s*t*4/i.components*i.byteLength;case ta:case ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bl:case Gl:return Math.max(s,16)*Math.max(t,8)/4;case Ol:case zl:return Math.max(s,8)*Math.max(t,8)/2;case Vl:case Hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case $l:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case tc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ec:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case nc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ic:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case sc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case rc:case oc:case ac:return Math.ceil(s/4)*Math.ceil(t/4)*16;case lc:case cc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case hc:case uc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function G0(s){switch(s){case Di:case Ed:return{byteLength:1,components:1};case Jr:case Ad:case Ii:return{byteLength:2,components:1};case Lc:case Dc:return{byteLength:2,components:4};case Ds:case Ic:case Ci:return{byteLength:4,components:1};case Rd:case Cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function V0(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],m=u[d];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,u[f]=m)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const m=u[d];s.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W0=`#ifdef USE_ALPHAHASH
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
#endif`,X0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K0=`#ifdef USE_AOMAP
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
#endif`,Z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j0=`#ifdef USE_BATCHING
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
#endif`,J0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nm=`#ifdef USE_IRIDESCENCE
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
#endif`,im=`#ifdef USE_BUMPMAP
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dm=`#define PI 3.141592653589793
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
} // validated`,fm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pm=`vec3 transformedNormal = objectNormal;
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
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ym=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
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
}`,Im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Um=`uniform bool receiveShadow;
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
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zm=`PhysicalMaterial material;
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
#endif`,Gm=`struct PhysicalMaterial {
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
}`,Vm=`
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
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
#endif`,rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ug=`#ifdef USE_NORMALMAP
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
#endif`,dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ag=`float getShadowMask() {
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
}`,Rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hg=`uniform sampler2D t2D;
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,Zg=`#define DISTANCE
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
}`,jg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`uniform float scale;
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
}`,e1=`uniform vec3 diffuse;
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
}`,n1=`#include <common>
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#define LAMBERT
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
}`,r1=`#define LAMBERT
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
}`,o1=`#define MATCAP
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
}`,a1=`#define MATCAP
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
}`,l1=`#define NORMAL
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
}`,c1=`#define NORMAL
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
}`,h1=`#define PHONG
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
}`,u1=`#define PHONG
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
}`,d1=`#define STANDARD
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
}`,f1=`#define STANDARD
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
}`,p1=`#define TOON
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
}`,m1=`#define TOON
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
}`,g1=`uniform float size;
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
}`,v1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,_1=`uniform vec3 color;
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
}`,M1=`uniform float rotation;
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
}`,y1=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:H0,alphahash_pars_fragment:W0,alphamap_fragment:X0,alphamap_pars_fragment:q0,alphatest_fragment:Y0,alphatest_pars_fragment:$0,aomap_fragment:K0,aomap_pars_fragment:Z0,batching_pars_vertex:j0,batching_vertex:J0,begin_vertex:Q0,beginnormal_vertex:tm,bsdfs:em,iridescence_fragment:nm,bumpmap_pars_fragment:im,clipping_planes_fragment:sm,clipping_planes_pars_fragment:rm,clipping_planes_pars_vertex:om,clipping_planes_vertex:am,color_fragment:lm,color_pars_fragment:cm,color_pars_vertex:hm,color_vertex:um,common:dm,cube_uv_reflection_fragment:fm,defaultnormal_vertex:pm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:vm,emissivemap_pars_fragment:xm,colorspace_fragment:_m,colorspace_pars_fragment:Mm,envmap_fragment:ym,envmap_common_pars_fragment:Sm,envmap_pars_fragment:bm,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Nm,envmap_vertex:Tm,fog_vertex:Em,fog_pars_vertex:Am,fog_fragment:Rm,fog_pars_fragment:Cm,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Im,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Dm,lights_pars_begin:Um,lights_toon_fragment:Fm,lights_toon_pars_fragment:km,lights_phong_fragment:Om,lights_phong_pars_fragment:Bm,lights_physical_fragment:zm,lights_physical_pars_fragment:Gm,lights_fragment_begin:Vm,lights_fragment_maps:Hm,lights_fragment_end:Wm,logdepthbuf_fragment:Xm,logdepthbuf_pars_fragment:qm,logdepthbuf_pars_vertex:Ym,logdepthbuf_vertex:$m,map_fragment:Km,map_pars_fragment:Zm,map_particle_fragment:jm,map_particle_pars_fragment:Jm,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:tg,morphinstance_vertex:eg,morphcolor_vertex:ng,morphnormal_vertex:ig,morphtarget_pars_vertex:sg,morphtarget_vertex:rg,normal_fragment_begin:og,normal_fragment_maps:ag,normal_pars_fragment:lg,normal_pars_vertex:cg,normal_vertex:hg,normalmap_pars_fragment:ug,clearcoat_normal_fragment_begin:dg,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:pg,iridescence_pars_fragment:mg,opaque_fragment:gg,packing:vg,premultiplied_alpha_fragment:xg,project_vertex:_g,dithering_fragment:Mg,dithering_pars_fragment:yg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:Tg,shadowmap_vertex:Eg,shadowmask_pars_fragment:Ag,skinbase_vertex:Rg,skinning_pars_vertex:Cg,skinning_vertex:Pg,skinnormal_vertex:Ig,specularmap_fragment:Lg,specularmap_pars_fragment:Dg,tonemapping_fragment:Ug,tonemapping_pars_fragment:Ng,transmission_fragment:Fg,transmission_pars_fragment:kg,uv_pars_fragment:Og,uv_pars_vertex:Bg,uv_vertex:zg,worldpos_vertex:Gg,background_vert:Vg,background_frag:Hg,backgroundCube_vert:Wg,backgroundCube_frag:Xg,cube_vert:qg,cube_frag:Yg,depth_vert:$g,depth_frag:Kg,distanceRGBA_vert:Zg,distanceRGBA_frag:jg,equirect_vert:Jg,equirect_frag:Qg,linedashed_vert:t1,linedashed_frag:e1,meshbasic_vert:n1,meshbasic_frag:i1,meshlambert_vert:s1,meshlambert_frag:r1,meshmatcap_vert:o1,meshmatcap_frag:a1,meshnormal_vert:l1,meshnormal_frag:c1,meshphong_vert:h1,meshphong_frag:u1,meshphysical_vert:d1,meshphysical_frag:f1,meshtoon_vert:p1,meshtoon_frag:m1,points_vert:g1,points_frag:v1,shadow_vert:x1,shadow_frag:_1,sprite_vert:M1,sprite_frag:y1},Tt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Ti={basic:{uniforms:Bn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Bn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Bn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Bn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Bn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Bn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Bn([Tt.points,Tt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Bn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Bn([Tt.common,Tt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Bn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Bn([Tt.sprite,Tt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Bn([Tt.common,Tt.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Bn([Tt.lights,Tt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Ti.physical={uniforms:Bn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const Ho={r:0,b:0,g:0},Ms=new vi,S1=new Ue;function b1(s,t,e,n,i,r,o){const a=new kt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function m(M){let x=!1;const T=g(M);T===null?p(a,c):T&&T.isColor&&(p(T,1),x=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(M,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===ya)?(h===void 0&&(h=new tt(new nn(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:vr(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ms.copy(x.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(S1.makeRotationFromEuler(Ms)),h.material.toneMapped=Re.getTransfer(T.colorSpace)!==ke,(u!==T||f!==T.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new tt(new hn(2,2),new En({name:"BackgroundMaterial",uniforms:vr(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Re.getTransfer(T.colorSpace)!==ke,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,x){M.getRGB(Ho,zd(s)),n.buffers.color.setClear(Ho.r,Ho.g,Ho.b,x,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:m,addToRenderList:v,dispose:_}}function w1(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(S,L,F,z,K){let X=!1;const q=u(z,F,L);r!==q&&(r=q,l(r.object)),X=d(S,z,F,K),X&&g(S,z,F,K),K!==null&&t.update(K,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,x(S,L,F,z),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,L,F){const z=F.wireframe===!0;let K=n[S.id];K===void 0&&(K={},n[S.id]=K);let X=K[L.id];X===void 0&&(X={},K[L.id]=X);let q=X[z];return q===void 0&&(q=f(c()),X[z]=q),q}function f(S){const L=[],F=[],z=[];for(let K=0;K<e;K++)L[K]=0,F[K]=0,z[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:z,object:S,attributes:{},index:null}}function d(S,L,F,z){const K=r.attributes,X=L.attributes;let q=0;const nt=F.getAttributes();for(const H in nt)if(nt[H].location>=0){const _t=K[H];let Ct=X[H];if(Ct===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(Ct=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(Ct=S.instanceColor)),_t===void 0||_t.attribute!==Ct||Ct&&_t.data!==Ct.data)return!0;q++}return r.attributesNum!==q||r.index!==z}function g(S,L,F,z){const K={},X=L.attributes;let q=0;const nt=F.getAttributes();for(const H in nt)if(nt[H].location>=0){let _t=X[H];_t===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor));const Ct={};Ct.attribute=_t,_t&&_t.data&&(Ct.data=_t.data),K[H]=Ct,q++}r.attributes=K,r.attributesNum=q,r.index=z}function m(){const S=r.newAttributes;for(let L=0,F=S.length;L<F;L++)S[L]=0}function v(S){p(S,0)}function p(S,L){const F=r.newAttributes,z=r.enabledAttributes,K=r.attributeDivisors;F[S]=1,z[S]===0&&(s.enableVertexAttribArray(S),z[S]=1),K[S]!==L&&(s.vertexAttribDivisor(S,L),K[S]=L)}function _(){const S=r.newAttributes,L=r.enabledAttributes;for(let F=0,z=L.length;F<z;F++)L[F]!==S[F]&&(s.disableVertexAttribArray(F),L[F]=0)}function M(S,L,F,z,K,X,q){q===!0?s.vertexAttribIPointer(S,L,F,K,X):s.vertexAttribPointer(S,L,F,z,K,X)}function x(S,L,F,z){m();const K=z.attributes,X=F.getAttributes(),q=L.defaultAttributeValues;for(const nt in X){const H=X[nt];if(H.location>=0){let vt=K[nt];if(vt===void 0&&(nt==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),nt==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),vt!==void 0){const _t=vt.normalized,Ct=vt.itemSize,$t=t.get(vt);if($t===void 0)continue;const le=$t.buffer,ve=$t.type,xe=$t.bytesPerElement,j=ve===s.INT||ve===s.UNSIGNED_INT||vt.gpuType===Ic;if(vt.isInterleavedBufferAttribute){const st=vt.data,Rt=st.stride,Gt=vt.offset;if(st.isInstancedInterleavedBuffer){for(let Lt=0;Lt<H.locationSize;Lt++)p(H.location+Lt,st.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Lt=0;Lt<H.locationSize;Lt++)v(H.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,le);for(let Lt=0;Lt<H.locationSize;Lt++)M(H.location+Lt,Ct/H.locationSize,ve,_t,Rt*xe,(Gt+Ct/H.locationSize*Lt)*xe,j)}else{if(vt.isInstancedBufferAttribute){for(let st=0;st<H.locationSize;st++)p(H.location+st,vt.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let st=0;st<H.locationSize;st++)v(H.location+st);s.bindBuffer(s.ARRAY_BUFFER,le);for(let st=0;st<H.locationSize;st++)M(H.location+st,Ct/H.locationSize,ve,_t,Ct*xe,Ct/H.locationSize*st*xe,j)}}else if(q!==void 0){const _t=q[nt];if(_t!==void 0)switch(_t.length){case 2:s.vertexAttrib2fv(H.location,_t);break;case 3:s.vertexAttrib3fv(H.location,_t);break;case 4:s.vertexAttrib4fv(H.location,_t);break;default:s.vertexAttrib1fv(H.location,_t)}}}}_()}function T(){P();for(const S in n){const L=n[S];for(const F in L){const z=L[F];for(const K in z)h(z[K].object),delete z[K];delete L[F]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const F in L){const z=L[F];for(const K in z)h(z[K].object),delete z[K];delete L[F]}delete n[S.id]}function C(S){for(const L in n){const F=n[L];if(F[S.id]===void 0)continue;const z=F[S.id];for(const K in z)h(z[K].object),delete z[K];delete F[S.id]}}function P(){b(),o=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:m,enableAttribute:v,disableUnusedAttributes:_}}function T1(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let m=0;m<u;m++)g+=h[m]*f[m];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function E1(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==gi&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const P=C===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Di&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ci&&!P)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function A1(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new ws,a=new fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,m=u.clipIntersection,v=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!v)r?h(null):l();else{const _=r?0:n,M=_*4;let x=p.clippingState||null;c.value=x,x=h(g,f,M,d);for(let T=0;T!==M;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const m=u!==null?u.length:0;let v=null;if(m!==0){if(v=c.value,g!==!0||v===null){const p=d+m*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(v===null||v.length<p)&&(v=new Float32Array(p));for(let M=0,x=d;M!==m;++M,x+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(v,x),v[x+3]=o.constant}c.value=v,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,v}}function R1(s){let t=new WeakMap;function e(o,a){return a===Nl?o.mapping=mr:a===Fl&&(o.mapping=gr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Nl||a===Fl)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Hp(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const hr=4,xu=[.125,.215,.35,.446,.526,.582],Rs=20,gl=new jc,_u=new kt;let vl=null,xl=0,_l=0,Ml=!1;const Ts=(1+Math.sqrt(5))/2,rr=1/Ts,Mu=[new E(-Ts,rr,0),new E(Ts,rr,0),new E(-rr,0,Ts),new E(rr,0,Ts),new E(0,Ts,-rr),new E(0,Ts,rr),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],C1=new E;class _c{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=C1}=r;vl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vl,xl,_l),this._renderer.xr.enabled=Ml,t.scissorTest=!1,Wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===mr||t.mapping===gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Ii,format:gi,colorSpace:Us,depthBuffer:!1},i=yu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P1(r)),this._blurMaterial=I1(r,t,e)}return i}_compileMaterial(t){const e=new tt(this._lodPlanes[0],t);this._renderer.compile(e,gl)}_sceneToCubeUV(t,e,n,i,r){const c=new Dn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(_u),u.toneMapping=cs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const m=new Oe({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),v=new tt(new nn,m);let p=!1;const _=t.background;_?_.isColor&&(m.color.copy(_),t.background=null,p=!0):(m.color.copy(_u),p=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));const T=this._cubeSize;Wo(i,x*T,M>2?T:0,T,T),u.setRenderTarget(i),p&&u.render(v,c),u.render(t,c)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===mr||t.mapping===gr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Su());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Wo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,gl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mu[(i-r-1)%Mu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new tt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Rs-1),m=r/g,v=isFinite(r)?1+Math.floor(h*m):Rs;v>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Rs}`);const p=[];let _=0;for(let C=0;C<Rs;++C){const P=C/m,b=Math.exp(-P*P/2);p.push(b),C===0?_+=b:C<v&&(_+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;f.envMap.value=t.texture,f.samples.value=v,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const x=this._sizeLods[i],T=3*x*(i>M-hr?i-M+hr:0),A=4*(this._cubeSize-x);Wo(e,T,A,3*x,2*x),c.setRenderTarget(e),c.render(u,gl)}}function P1(s){const t=[],e=[],n=[];let i=s;const r=s-hr+1+xu.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-hr?c=xu[o-s+hr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,m=3,v=2,p=1,_=new Float32Array(m*g*d),M=new Float32Array(v*g*d),x=new Float32Array(p*g*d);for(let A=0;A<d;A++){const C=A%3*2/3-1,P=A>2?0:-1,b=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];_.set(b,m*g*A),M.set(f,v*g*A);const S=[A,A,A,A,A,A];x.set(S,p*g*A)}const T=new Ie;T.setAttribute("position",new He(_,m)),T.setAttribute("uv",new He(M,v)),T.setAttribute("faceIndex",new He(x,p)),t.push(T),i>hr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yu(s,t,e){const n=new ti(s,t,e);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function I1(s,t,e){const n=new Float32Array(Rs),i=new E(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Su(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function bu(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Jc(){return`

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
	`}function L1(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Nl||c===Fl,h=c===mr||c===gr;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new _c(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new _c(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function D1(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&no("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function U1(s,t,e,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let m=0;if(d!==null){const _=d.array;m=d.version;for(let M=0,x=_.length;M<x;M+=3){const T=_[M+0],A=_[M+1],C=_[M+2];f.push(T,A,A,C,C,T)}}else if(g!==void 0){const _=g.array;m=g.version;for(let M=0,x=_.length/3-1;M<x;M+=3){const T=M+0,A=M+1,C=M+2;f.push(T,A,A,C,C,T)}}else return;const v=new(Nd(f)?Bd:Od)(f,1);v.version=m;const p=r.get(u);p&&t.remove(p),r.set(u,v)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function N1(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let v=0;for(let p=0;p<g;p++)v+=d[p];e.update(v,n,1)}function u(f,d,g,m){if(g===0)return;const v=t.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],m[p]);else{v.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,m,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*m[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function F1(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function k1(s,t,e){const n=new WeakMap,i=new Ve;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let T=a.attributes.position.count*x,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const C=new Float32Array(T*A*4*u),P=new Fd(C,T,A,u);P.type=Ci,P.needsUpdate=!0;const b=x*4;for(let L=0;L<u;L++){const F=p[L],z=_[L],K=M[L],X=T*A*4*L;for(let q=0;q<F.count;q++){const nt=q*b;g===!0&&(i.fromBufferAttribute(F,q),C[X+nt+0]=i.x,C[X+nt+1]=i.y,C[X+nt+2]=i.z,C[X+nt+3]=0),m===!0&&(i.fromBufferAttribute(z,q),C[X+nt+4]=i.x,C[X+nt+5]=i.y,C[X+nt+6]=i.z,C[X+nt+7]=0),v===!0&&(i.fromBufferAttribute(K,q),C[X+nt+8]=i.x,C[X+nt+9]=i.y,C[X+nt+10]=i.z,C[X+nt+11]=K.itemSize===4?i.w:1)}}f={count:u,texture:P,size:new Q(T,A)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let v=0;v<l.length;v++)g+=l[v];const m=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function O1(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const of=new Un,wu=new Xd(1,1),af=new Fd,lf=new Ap,cf=new zc,Tu=[],Eu=[],Au=new Float32Array(16),Ru=new Float32Array(9),Cu=new Float32Array(4);function br(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Tu[i];if(r===void 0&&(r=new Float32Array(i),Tu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function fn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function pn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ta(s,t){let e=Eu[t];e===void 0&&(e=new Int32Array(t),Eu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function B1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function z1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;s.uniform2fv(this.addr,t),pn(e,t)}}function G1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;s.uniform3fv(this.addr,t),pn(e,t)}}function V1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;s.uniform4fv(this.addr,t),pn(e,t)}}function H1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Cu.set(n),s.uniformMatrix2fv(this.addr,!1,Cu),pn(e,n)}}function W1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Ru.set(n),s.uniformMatrix3fv(this.addr,!1,Ru),pn(e,n)}}function X1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Au.set(n),s.uniformMatrix4fv(this.addr,!1,Au),pn(e,n)}}function q1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Y1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;s.uniform2iv(this.addr,t),pn(e,t)}}function $1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;s.uniform3iv(this.addr,t),pn(e,t)}}function K1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;s.uniform4iv(this.addr,t),pn(e,t)}}function Z1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function j1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;s.uniform2uiv(this.addr,t),pn(e,t)}}function J1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;s.uniform3uiv(this.addr,t),pn(e,t)}}function Q1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;s.uniform4uiv(this.addr,t),pn(e,t)}}function tv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(wu.compareFunction=Ud,r=wu):r=of,e.setTexture2D(t||r,i)}function ev(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||lf,i)}function nv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||cf,i)}function iv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||af,i)}function sv(s){switch(s){case 5126:return B1;case 35664:return z1;case 35665:return G1;case 35666:return V1;case 35674:return H1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return q1;case 35667:case 35671:return Y1;case 35668:case 35672:return $1;case 35669:case 35673:return K1;case 5125:return Z1;case 36294:return j1;case 36295:return J1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}function rv(s,t){s.uniform1fv(this.addr,t)}function ov(s,t){const e=br(t,this.size,2);s.uniform2fv(this.addr,e)}function av(s,t){const e=br(t,this.size,3);s.uniform3fv(this.addr,e)}function lv(s,t){const e=br(t,this.size,4);s.uniform4fv(this.addr,e)}function cv(s,t){const e=br(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function hv(s,t){const e=br(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function uv(s,t){const e=br(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function dv(s,t){s.uniform1iv(this.addr,t)}function fv(s,t){s.uniform2iv(this.addr,t)}function pv(s,t){s.uniform3iv(this.addr,t)}function mv(s,t){s.uniform4iv(this.addr,t)}function gv(s,t){s.uniform1uiv(this.addr,t)}function vv(s,t){s.uniform2uiv(this.addr,t)}function xv(s,t){s.uniform3uiv(this.addr,t)}function _v(s,t){s.uniform4uiv(this.addr,t)}function Mv(s,t,e){const n=this.cache,i=t.length,r=Ta(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||of,r[o])}function yv(s,t,e){const n=this.cache,i=t.length,r=Ta(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||lf,r[o])}function Sv(s,t,e){const n=this.cache,i=t.length,r=Ta(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||cf,r[o])}function bv(s,t,e){const n=this.cache,i=t.length,r=Ta(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||af,r[o])}function wv(s){switch(s){case 5126:return rv;case 35664:return ov;case 35665:return av;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return vv;case 36295:return xv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return bv}}class Tv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sv(e.type)}}class Ev{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wv(e.type)}}class Av{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const yl=/(\w+)(\])?(\[|\.)?/g;function Pu(s,t){s.seq.push(t),s.map[t.id]=t}function Rv(s,t,e){const n=s.name,i=n.length;for(yl.lastIndex=0;;){const r=yl.exec(n),o=yl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Pu(e,l===void 0?new Tv(a,s,t):new Ev(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Av(a),Pu(e,u)),e=u}}}class ra{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Rv(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Iu(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Cv=37297;let Pv=0;function Iv(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Lu=new fe;function Lv(s){Re._getMatrix(Lu,Re.workingColorSpace,s);const t=`mat3( ${Lu.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(s)){case ca:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Du(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Iv(s.getShaderSource(t),a)}else return r}function Dv(s,t){const e=Lv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Uv(s,t){let e;switch(t){case _d:e="Linear";break;case Md:e="Reinhard";break;case yd:e="Cineon";break;case Ma:e="ACESFilmic";break;case bd:e="AgX";break;case wd:e="Neutral";break;case Sd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xo=new E;function Nv(){Re.getLuminanceCoefficients(Xo);const s=Xo.x.toFixed(4),t=Xo.y.toFixed(4),e=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function kv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ov(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Xr(s){return s!==""}function Uu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(s){return s.replace(Bv,Gv)}const zv=new Map;function Gv(s,t){let e=pe[t];if(e===void 0){const n=zv.get(t);if(n!==void 0)e=pe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mc(e)}const Vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(s){return s.replace(Vv,Hv)}function Hv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ku(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Wv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===vd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Pc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Vi&&(t="SHADOWMAP_TYPE_VSM"),t}function Xv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case mr:case gr:t="ENVMAP_TYPE_CUBE";break;case ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qv(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case gr:t="ENVMAP_MODE_REFRACTION";break}return t}function Yv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case xd:t="ENVMAP_BLENDING_MULTIPLY";break;case op:t="ENVMAP_BLENDING_MIX";break;case ap:t="ENVMAP_BLENDING_ADD";break}return t}function $v(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Kv(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Wv(e),l=Xv(e),h=qv(e),u=Yv(e),f=$v(e),d=Fv(e),g=kv(r),m=i.createProgram();let v,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),p.length>0&&(p+=`
`)):(v=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),p=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cs?"#define TONE_MAPPING":"",e.toneMapping!==cs?pe.tonemapping_pars_fragment:"",e.toneMapping!==cs?Uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Dv("linearToOutputTexel",e.outputColorSpace),Nv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),o=Mc(o),o=Uu(o,e),o=Nu(o,e),a=Mc(a),a=Uu(a,e),a=Nu(a,e),o=Fu(o),a=Fu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=_+v+o,x=_+p+a,T=Iu(i,i.VERTEX_SHADER,M),A=Iu(i,i.FRAGMENT_SHADER,x);i.attachShader(m,T),i.attachShader(m,A),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function C(L){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(m)||"",z=i.getShaderInfoLog(T)||"",K=i.getShaderInfoLog(A)||"",X=F.trim(),q=z.trim(),nt=K.trim();let H=!0,vt=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,T,A);else{const _t=Du(i,T,"vertex"),Ct=Du(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+X+`
`+_t+`
`+Ct)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(q===""||nt==="")&&(vt=!1);vt&&(L.diagnostics={runnable:H,programLog:X,vertexShader:{log:q,prefix:v},fragmentShader:{log:nt,prefix:p}})}i.deleteShader(T),i.deleteShader(A),P=new ra(i,m),b=Ov(i,m)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(m,Cv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=A,this}let Zv=0;class jv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Jv(t),e.set(t,n)),n}}class Jv{constructor(t){this.id=Zv++,this.code=t,this.usedTimes=0}}function Qv(s,t,e,n,i,r,o){const a=new Bc,c=new jv,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return l.add(b),b===0?"uv":`uv${b}`}function v(b,S,L,F,z){const K=F.fog,X=z.geometry,q=b.isMeshStandardMaterial?F.environment:null,nt=(b.isMeshStandardMaterial?e:t).get(b.envMap||q),H=nt&&nt.mapping===ya?nt.image.height:null,vt=g[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const _t=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ct=_t!==void 0?_t.length:0;let $t=0;X.morphAttributes.position!==void 0&&($t=1),X.morphAttributes.normal!==void 0&&($t=2),X.morphAttributes.color!==void 0&&($t=3);let le,ve,xe,j;if(vt){const be=Ti[vt];le=be.vertexShader,ve=be.fragmentShader}else le=b.vertexShader,ve=b.fragmentShader,c.update(b),xe=c.getVertexShaderID(b),j=c.getFragmentShaderID(b);const st=s.getRenderTarget(),Rt=s.state.buffers.depth.getReversed(),Gt=z.isInstancedMesh===!0,Lt=z.isBatchedMesh===!0,te=!!b.map,Ee=!!b.matcap,I=!!nt,W=!!b.aoMap,Z=!!b.lightMap,J=!!b.bumpMap,et=!!b.normalMap,gt=!!b.displacementMap,lt=!!b.emissiveMap,xt=!!b.metalnessMap,re=!!b.roughnessMap,ee=b.anisotropy>0,R=b.clearcoat>0,y=b.dispersion>0,N=b.iridescence>0,Y=b.sheen>0,V=b.transmission>0,$=ee&&!!b.anisotropyMap,Ot=R&&!!b.clearcoatMap,pt=R&&!!b.clearcoatNormalMap,Bt=R&&!!b.clearcoatRoughnessMap,zt=N&&!!b.iridescenceMap,ut=N&&!!b.iridescenceThicknessMap,Et=Y&&!!b.sheenColorMap,Zt=Y&&!!b.sheenRoughnessMap,Vt=!!b.specularMap,Mt=!!b.specularColorMap,oe=!!b.specularIntensityMap,U=V&&!!b.transmissionMap,mt=V&&!!b.thicknessMap,yt=!!b.gradientMap,Dt=!!b.alphaMap,ft=b.alphaTest>0,it=!!b.alphaHash,Ut=!!b.extensions;let ae=cs;b.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ae=s.toneMapping);const Ne={shaderID:vt,shaderType:b.type,shaderName:b.name,vertexShader:le,fragmentShader:ve,defines:b.defines,customVertexShaderID:xe,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Lt,batchingColor:Lt&&z._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&z.instanceColor!==null,instancingMorph:Gt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?s.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Us,alphaToCoverage:!!b.alphaToCoverage,map:te,matcap:Ee,envMap:I,envMapMode:I&&nt.mapping,envMapCubeUVHeight:H,aoMap:W,lightMap:Z,bumpMap:J,normalMap:et,displacementMap:f&&gt,emissiveMap:lt,normalMapObjectSpace:et&&b.normalMapType===up,normalMapTangentSpace:et&&b.normalMapType===Dd,metalnessMap:xt,roughnessMap:re,anisotropy:ee,anisotropyMap:$,clearcoat:R,clearcoatMap:Ot,clearcoatNormalMap:pt,clearcoatRoughnessMap:Bt,dispersion:y,iridescence:N,iridescenceMap:zt,iridescenceThicknessMap:ut,sheen:Y,sheenColorMap:Et,sheenRoughnessMap:Zt,specularMap:Vt,specularColorMap:Mt,specularIntensityMap:oe,transmission:V,transmissionMap:U,thicknessMap:mt,gradientMap:yt,opaque:b.transparent===!1&&b.blending===Ls&&b.alphaToCoverage===!1,alphaMap:Dt,alphaTest:ft,alphaHash:it,combine:b.combine,mapUv:te&&m(b.map.channel),aoMapUv:W&&m(b.aoMap.channel),lightMapUv:Z&&m(b.lightMap.channel),bumpMapUv:J&&m(b.bumpMap.channel),normalMapUv:et&&m(b.normalMap.channel),displacementMapUv:gt&&m(b.displacementMap.channel),emissiveMapUv:lt&&m(b.emissiveMap.channel),metalnessMapUv:xt&&m(b.metalnessMap.channel),roughnessMapUv:re&&m(b.roughnessMap.channel),anisotropyMapUv:$&&m(b.anisotropyMap.channel),clearcoatMapUv:Ot&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:pt&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&m(b.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&m(b.sheenRoughnessMap.channel),specularMapUv:Vt&&m(b.specularMap.channel),specularColorMapUv:Mt&&m(b.specularColorMap.channel),specularIntensityMapUv:oe&&m(b.specularIntensityMap.channel),transmissionMapUv:U&&m(b.transmissionMap.channel),thicknessMapUv:mt&&m(b.thicknessMap.channel),alphaMapUv:Dt&&m(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(et||ee),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(te||Dt),fog:!!K,useFog:b.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Rt,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:$t,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:ae,decodeVideoTexture:te&&b.map.isVideoTexture===!0&&Re.getTransfer(b.map.colorSpace)===ke,decodeVideoTextureEmissive:lt&&b.emissiveMap.isVideoTexture===!0&&Re.getTransfer(b.emissiveMap.colorSpace)===ke,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===dn,flipSided:b.side===zn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ut&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&b.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(_(S,b),M(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function _(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const S=g[b.type];let L;if(S){const F=Ti[S];L=xr.clone(F.uniforms)}else L=b.uniforms;return L}function T(b,S){let L;for(let F=0,z=h.length;F<z;F++){const K=h[F];if(K.cacheKey===S){L=K,++L.usedTimes;break}}return L===void 0&&(L=new Kv(s,S,b,r),h.push(L)),L}function A(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function C(b){c.remove(b)}function P(){c.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:P}}function tx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function ex(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ou(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Bu(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,m,v){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:m,group:v},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=m,p.group=v),t++,p}function a(u,f,d,g,m,v){const p=o(u,f,d,g,m,v);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function c(u,f,d,g,m,v){const p=o(u,f,d,g,m,v);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||ex),n.length>1&&n.sort(f||Ou),i.length>1&&i.sort(f||Ou)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function nx(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Bu,s.set(n,[o])):i>=r.length?(o=new Bu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function ix(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new kt};break;case"SpotLight":e={position:new E,direction:new E,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new E,halfWidth:new E,halfHeight:new E};break}return s[t.id]=e,e}}}function sx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let rx=0;function ox(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ax(s){const t=new ix,e=sx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new E);const i=new E,r=new Ue,o=new Ue;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,m=0,v=0,p=0,_=0,M=0,x=0,T=0,A=0,C=0;l.sort(ox);for(let b=0,S=l.length;b<S;b++){const L=l[b],F=L.color,z=L.intensity,K=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*z,u+=F.g*z,f+=F.b*z;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],z);C++}else if(L.isDirectionalLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const nt=L.shadow,H=e.get(L);H.shadowIntensity=nt.intensity,H.shadowBias=nt.bias,H.shadowNormalBias=nt.normalBias,H.shadowRadius=nt.radius,H.shadowMapSize=nt.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=L.shadow.matrix,_++}n.directional[d]=q,d++}else if(L.isSpotLight){const q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(F).multiplyScalar(z),q.distance=K,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[m]=q;const nt=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,nt.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[m]=nt.matrix,L.castShadow){const H=e.get(L);H.shadowIntensity=nt.intensity,H.shadowBias=nt.bias,H.shadowNormalBias=nt.normalBias,H.shadowRadius=nt.radius,H.shadowMapSize=nt.mapSize,n.spotShadow[m]=H,n.spotShadowMap[m]=X,x++}m++}else if(L.isRectAreaLight){const q=t.get(L);q.color.copy(F).multiplyScalar(z),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[v]=q,v++}else if(L.isPointLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const nt=L.shadow,H=e.get(L);H.shadowIntensity=nt.intensity,H.shadowBias=nt.bias,H.shadowNormalBias=nt.normalBias,H.shadowRadius=nt.radius,H.shadowMapSize=nt.mapSize,H.shadowCameraNear=nt.camera.near,H.shadowCameraFar=nt.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=q,g++}else if(L.isHemisphereLight){const q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(z),q.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=q,p++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==m||P.rectAreaLength!==v||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==M||P.numSpotShadows!==x||P.numSpotMaps!==T||P.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=m,n.rectArea.length=v,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,P.directionalLength=d,P.pointLength=g,P.spotLength=m,P.rectAreaLength=v,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=M,P.numSpotShadows=x,P.numSpotMaps=T,P.numLightProbes=C,n.version=rx++)}function c(l,h){let u=0,f=0,d=0,g=0,m=0;const v=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const M=l[p];if(M.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(v),u++}else if(M.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(v),x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(v),d++}else if(M.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(v),o.identity(),r.copy(M.matrixWorld),r.premultiply(v),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(v),f++}else if(M.isHemisphereLight){const x=n.hemi[m];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(v),m++}}}return{setup:a,setupView:c,state:n}}function zu(s){const t=new ax(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function lx(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new zu(s),t.set(i,[a])):r>=o.length?(a=new zu(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hx=`uniform sampler2D shadow_pass;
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
}`;function ux(s,t,e){let n=new Hc;const i=new Q,r=new Q,o=new Ve,a=new U0({depthPacking:hp}),c=new N0,l={},h=e.maxTextureSize,u={[ds]:zn,[zn]:ds,[dn]:dn},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:cx,fragmentShader:hx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ie;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new tt(g,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vd;let p=this.type;this.render=function(A,C,P){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;const b=s.getRenderTarget(),S=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),F=s.state;F.setBlending(qi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const z=p!==Vi&&this.type===Vi,K=p===Vi&&this.type!==Vi;for(let X=0,q=A.length;X<q;X++){const nt=A[X],H=nt.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const vt=H.getFrameExtents();if(i.multiply(vt),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/vt.x),i.x=r.x*vt.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/vt.y),i.y=r.y*vt.y,H.mapSize.y=r.y)),H.map===null||z===!0||K===!0){const Ct=this.type!==Vi?{minFilter:Qn,magFilter:Qn}:{};H.map!==null&&H.map.dispose(),H.map=new ti(i.x,i.y,Ct),H.map.texture.name=nt.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const _t=H.getViewportCount();for(let Ct=0;Ct<_t;Ct++){const $t=H.getViewport(Ct);o.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),F.viewport(o),H.updateMatrices(nt,Ct),n=H.getFrustum(),x(C,P,H.camera,nt,this.type)}H.isPointLightShadow!==!0&&this.type===Vi&&_(H,P),H.needsUpdate=!1}p=this.type,v.needsUpdate=!1,s.setRenderTarget(b,S,L)};function _(A,C){const P=t.update(m);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ti(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,P,f,m,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,P,d,m,null)}function M(A,C,P,b){let S=null;const L=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)S=L;else if(S=P.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const F=S.uuid,z=C.uuid;let K=l[F];K===void 0&&(K={},l[F]=K);let X=K[z];X===void 0&&(X=S.clone(),K[z]=X,C.addEventListener("dispose",T)),S=X}if(S.visible=C.visible,S.wireframe=C.wireframe,b===Vi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=s.properties.get(S);F.light=P}return S}function x(A,C,P,b,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Vi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const z=t.update(A),K=A.material;if(Array.isArray(K)){const X=z.groups;for(let q=0,nt=X.length;q<nt;q++){const H=X[q],vt=K[H.materialIndex];if(vt&&vt.visible){const _t=M(A,vt,b,S);A.onBeforeShadow(s,A,C,P,z,_t,H),s.renderBufferDirect(P,null,z,_t,A,H),A.onAfterShadow(s,A,C,P,z,_t,H)}}}else if(K.visible){const X=M(A,K,b,S);A.onBeforeShadow(s,A,C,P,z,X,null),s.renderBufferDirect(P,null,z,X,A,null),A.onAfterShadow(s,A,C,P,z,X,null)}}const F=A.children;for(let z=0,K=F.length;z<K;z++)x(F[z],C,P,b,S)}function T(A){A.target.removeEventListener("dispose",T);for(const P in l){const b=l[P],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const dx={[Rl]:Cl,[Pl]:Dl,[Il]:Ul,[pr]:Ll,[Cl]:Rl,[Dl]:Pl,[Ul]:Il,[Ll]:pr};function fx(s,t){function e(){let U=!1;const mt=new Ve;let yt=null;const Dt=new Ve(0,0,0,0);return{setMask:function(ft){yt!==ft&&!U&&(s.colorMask(ft,ft,ft,ft),yt=ft)},setLocked:function(ft){U=ft},setClear:function(ft,it,Ut,ae,Ne){Ne===!0&&(ft*=ae,it*=ae,Ut*=ae),mt.set(ft,it,Ut,ae),Dt.equals(mt)===!1&&(s.clearColor(ft,it,Ut,ae),Dt.copy(mt))},reset:function(){U=!1,yt=null,Dt.set(-1,0,0,0)}}}function n(){let U=!1,mt=!1,yt=null,Dt=null,ft=null;return{setReversed:function(it){if(mt!==it){const Ut=t.get("EXT_clip_control");it?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),mt=it;const ae=ft;ft=null,this.setClear(ae)}},getReversed:function(){return mt},setTest:function(it){it?st(s.DEPTH_TEST):Rt(s.DEPTH_TEST)},setMask:function(it){yt!==it&&!U&&(s.depthMask(it),yt=it)},setFunc:function(it){if(mt&&(it=dx[it]),Dt!==it){switch(it){case Rl:s.depthFunc(s.NEVER);break;case Cl:s.depthFunc(s.ALWAYS);break;case Pl:s.depthFunc(s.LESS);break;case pr:s.depthFunc(s.LEQUAL);break;case Il:s.depthFunc(s.EQUAL);break;case Ll:s.depthFunc(s.GEQUAL);break;case Dl:s.depthFunc(s.GREATER);break;case Ul:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Dt=it}},setLocked:function(it){U=it},setClear:function(it){ft!==it&&(mt&&(it=1-it),s.clearDepth(it),ft=it)},reset:function(){U=!1,yt=null,Dt=null,ft=null,mt=!1}}}function i(){let U=!1,mt=null,yt=null,Dt=null,ft=null,it=null,Ut=null,ae=null,Ne=null;return{setTest:function(be){U||(be?st(s.STENCIL_TEST):Rt(s.STENCIL_TEST))},setMask:function(be){mt!==be&&!U&&(s.stencilMask(be),mt=be)},setFunc:function(be,dt,jt){(yt!==be||Dt!==dt||ft!==jt)&&(s.stencilFunc(be,dt,jt),yt=be,Dt=dt,ft=jt)},setOp:function(be,dt,jt){(it!==be||Ut!==dt||ae!==jt)&&(s.stencilOp(be,dt,jt),it=be,Ut=dt,ae=jt)},setLocked:function(be){U=be},setClear:function(be){Ne!==be&&(s.clearStencil(be),Ne=be)},reset:function(){U=!1,mt=null,yt=null,Dt=null,ft=null,it=null,Ut=null,ae=null,Ne=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,m=!1,v=null,p=null,_=null,M=null,x=null,T=null,A=null,C=new kt(0,0,0),P=0,b=!1,S=null,L=null,F=null,z=null,K=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,nt=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(H)[1]),q=nt>=1):H.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),q=nt>=2);let vt=null,_t={};const Ct=s.getParameter(s.SCISSOR_BOX),$t=s.getParameter(s.VIEWPORT),le=new Ve().fromArray(Ct),ve=new Ve().fromArray($t);function xe(U,mt,yt,Dt){const ft=new Uint8Array(4),it=s.createTexture();s.bindTexture(U,it),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<yt;Ut++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(mt,0,s.RGBA,1,1,Dt,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(mt+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return it}const j={};j[s.TEXTURE_2D]=xe(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=xe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=xe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=xe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(s.DEPTH_TEST),o.setFunc(pr),J(!1),et(Ah),st(s.CULL_FACE),W(qi);function st(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Rt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Gt(U,mt){return u[U]!==mt?(s.bindFramebuffer(U,mt),u[U]=mt,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=mt),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=mt),!0):!1}function Lt(U,mt){let yt=d,Dt=!1;if(U){yt=f.get(mt),yt===void 0&&(yt=[],f.set(mt,yt));const ft=U.textures;if(yt.length!==ft.length||yt[0]!==s.COLOR_ATTACHMENT0){for(let it=0,Ut=ft.length;it<Ut;it++)yt[it]=s.COLOR_ATTACHMENT0+it;yt.length=ft.length,Dt=!0}}else yt[0]!==s.BACK&&(yt[0]=s.BACK,Dt=!0);Dt&&s.drawBuffers(yt)}function te(U){return g!==U?(s.useProgram(U),g=U,!0):!1}const Ee={[As]:s.FUNC_ADD,[Hf]:s.FUNC_SUBTRACT,[Wf]:s.FUNC_REVERSE_SUBTRACT};Ee[Xf]=s.MIN,Ee[qf]=s.MAX;const I={[Yf]:s.ZERO,[$f]:s.ONE,[Kf]:s.SRC_COLOR,[El]:s.SRC_ALPHA,[ep]:s.SRC_ALPHA_SATURATE,[Qf]:s.DST_COLOR,[jf]:s.DST_ALPHA,[Zf]:s.ONE_MINUS_SRC_COLOR,[Al]:s.ONE_MINUS_SRC_ALPHA,[tp]:s.ONE_MINUS_DST_COLOR,[Jf]:s.ONE_MINUS_DST_ALPHA,[np]:s.CONSTANT_COLOR,[ip]:s.ONE_MINUS_CONSTANT_COLOR,[sp]:s.CONSTANT_ALPHA,[rp]:s.ONE_MINUS_CONSTANT_ALPHA};function W(U,mt,yt,Dt,ft,it,Ut,ae,Ne,be){if(U===qi){m===!0&&(Rt(s.BLEND),m=!1);return}if(m===!1&&(st(s.BLEND),m=!0),U!==Vf){if(U!==v||be!==b){if((p!==As||x!==As)&&(s.blendEquation(s.FUNC_ADD),p=As,x=As),be)switch(U){case Ls:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ki:s.blendFunc(s.ONE,s.ONE);break;case Rh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ch:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ls:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Rh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,M=null,T=null,A=null,C.set(0,0,0),P=0,v=U,b=be}return}ft=ft||mt,it=it||yt,Ut=Ut||Dt,(mt!==p||ft!==x)&&(s.blendEquationSeparate(Ee[mt],Ee[ft]),p=mt,x=ft),(yt!==_||Dt!==M||it!==T||Ut!==A)&&(s.blendFuncSeparate(I[yt],I[Dt],I[it],I[Ut]),_=yt,M=Dt,T=it,A=Ut),(ae.equals(C)===!1||Ne!==P)&&(s.blendColor(ae.r,ae.g,ae.b,Ne),C.copy(ae),P=Ne),v=U,b=!1}function Z(U,mt){U.side===dn?Rt(s.CULL_FACE):st(s.CULL_FACE);let yt=U.side===zn;mt&&(yt=!yt),J(yt),U.blending===Ls&&U.transparent===!1?W(qi):W(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const Dt=U.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),lt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):Rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function J(U){S!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),S=U)}function et(U){U!==zf?(st(s.CULL_FACE),U!==L&&(U===Ah?s.cullFace(s.BACK):U===Gf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Rt(s.CULL_FACE),L=U}function gt(U){U!==F&&(q&&s.lineWidth(U),F=U)}function lt(U,mt,yt){U?(st(s.POLYGON_OFFSET_FILL),(z!==mt||K!==yt)&&(s.polygonOffset(mt,yt),z=mt,K=yt)):Rt(s.POLYGON_OFFSET_FILL)}function xt(U){U?st(s.SCISSOR_TEST):Rt(s.SCISSOR_TEST)}function re(U){U===void 0&&(U=s.TEXTURE0+X-1),vt!==U&&(s.activeTexture(U),vt=U)}function ee(U,mt,yt){yt===void 0&&(vt===null?yt=s.TEXTURE0+X-1:yt=vt);let Dt=_t[yt];Dt===void 0&&(Dt={type:void 0,texture:void 0},_t[yt]=Dt),(Dt.type!==U||Dt.texture!==mt)&&(vt!==yt&&(s.activeTexture(yt),vt=yt),s.bindTexture(U,mt||j[U]),Dt.type=U,Dt.texture=mt)}function R(){const U=_t[vt];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function y(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function N(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ot(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(U){le.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),le.copy(U))}function Zt(U){ve.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),ve.copy(U))}function Vt(U,mt){let yt=l.get(mt);yt===void 0&&(yt=new WeakMap,l.set(mt,yt));let Dt=yt.get(U);Dt===void 0&&(Dt=s.getUniformBlockIndex(mt,U.name),yt.set(U,Dt))}function Mt(U,mt){const Dt=l.get(mt).get(U);c.get(mt)!==Dt&&(s.uniformBlockBinding(mt,Dt,U.__bindingPointIndex),c.set(mt,Dt))}function oe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},vt=null,_t={},u={},f=new WeakMap,d=[],g=null,m=!1,v=null,p=null,_=null,M=null,x=null,T=null,A=null,C=new kt(0,0,0),P=0,b=!1,S=null,L=null,F=null,z=null,K=null,le.set(0,0,s.canvas.width,s.canvas.height),ve.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Rt,bindFramebuffer:Gt,drawBuffers:Lt,useProgram:te,setBlending:W,setMaterial:Z,setFlipSided:J,setCullFace:et,setLineWidth:gt,setPolygonOffset:lt,setScissorTest:xt,activeTexture:re,bindTexture:ee,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:N,texImage2D:zt,texImage3D:ut,updateUBOMapping:Vt,uniformBlockBinding:Mt,texStorage2D:pt,texStorage3D:Bt,texSubImage2D:Y,texSubImage3D:V,compressedTexSubImage2D:$,compressedTexSubImage3D:Ot,scissor:Et,viewport:Zt,reset:oe}}function px(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Q,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return d?new OffscreenCanvas(R,y):da("canvas")}function m(R,y,N){let Y=1;const V=ee(R);if((V.width>N||V.height>N)&&(Y=N/Math.max(V.width,V.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const $=Math.floor(Y*V.width),Ot=Math.floor(Y*V.height);u===void 0&&(u=g($,Ot));const pt=y?g($,Ot):u;return pt.width=$,pt.height=Ot,pt.getContext("2d").drawImage(R,0,0,$,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+$+"x"+Ot+")."),pt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),R;return R}function v(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(R,y,N,Y,V=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=y;if(y===s.RED&&(N===s.FLOAT&&($=s.R32F),N===s.HALF_FLOAT&&($=s.R16F),N===s.UNSIGNED_BYTE&&($=s.R8)),y===s.RED_INTEGER&&(N===s.UNSIGNED_BYTE&&($=s.R8UI),N===s.UNSIGNED_SHORT&&($=s.R16UI),N===s.UNSIGNED_INT&&($=s.R32UI),N===s.BYTE&&($=s.R8I),N===s.SHORT&&($=s.R16I),N===s.INT&&($=s.R32I)),y===s.RG&&(N===s.FLOAT&&($=s.RG32F),N===s.HALF_FLOAT&&($=s.RG16F),N===s.UNSIGNED_BYTE&&($=s.RG8)),y===s.RG_INTEGER&&(N===s.UNSIGNED_BYTE&&($=s.RG8UI),N===s.UNSIGNED_SHORT&&($=s.RG16UI),N===s.UNSIGNED_INT&&($=s.RG32UI),N===s.BYTE&&($=s.RG8I),N===s.SHORT&&($=s.RG16I),N===s.INT&&($=s.RG32I)),y===s.RGB_INTEGER&&(N===s.UNSIGNED_BYTE&&($=s.RGB8UI),N===s.UNSIGNED_SHORT&&($=s.RGB16UI),N===s.UNSIGNED_INT&&($=s.RGB32UI),N===s.BYTE&&($=s.RGB8I),N===s.SHORT&&($=s.RGB16I),N===s.INT&&($=s.RGB32I)),y===s.RGBA_INTEGER&&(N===s.UNSIGNED_BYTE&&($=s.RGBA8UI),N===s.UNSIGNED_SHORT&&($=s.RGBA16UI),N===s.UNSIGNED_INT&&($=s.RGBA32UI),N===s.BYTE&&($=s.RGBA8I),N===s.SHORT&&($=s.RGBA16I),N===s.INT&&($=s.RGBA32I)),y===s.RGB&&(N===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),N===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),y===s.RGBA){const Ot=V?ca:Re.getTransfer(Y);N===s.FLOAT&&($=s.RGBA32F),N===s.HALF_FLOAT&&($=s.RGBA16F),N===s.UNSIGNED_BYTE&&($=Ot===ke?s.SRGB8_ALPHA8:s.RGBA8),N===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),N===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(R,y){let N;return R?y===null||y===Ds||y===Qr?N=s.DEPTH24_STENCIL8:y===Ci?N=s.DEPTH32F_STENCIL8:y===Jr&&(N=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ds||y===Qr?N=s.DEPTH_COMPONENT24:y===Ci?N=s.DEPTH_COMPONENT32F:y===Jr&&(N=s.DEPTH_COMPONENT16),N}function T(R,y){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==Qn&&R.minFilter!==oi?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function A(R){const y=R.target;y.removeEventListener("dispose",A),P(y),y.isVideoTexture&&h.delete(y)}function C(R){const y=R.target;y.removeEventListener("dispose",C),S(y)}function P(R){const y=n.get(R);if(y.__webglInit===void 0)return;const N=R.source,Y=f.get(N);if(Y){const V=Y[y.__cacheKey];V.usedTimes--,V.usedTimes===0&&b(R),Object.keys(Y).length===0&&f.delete(N)}n.remove(R)}function b(R){const y=n.get(R);s.deleteTexture(y.__webglTexture);const N=R.source,Y=f.get(N);delete Y[y.__cacheKey],o.memory.textures--}function S(R){const y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let V=0;V<y.__webglFramebuffer[Y].length;V++)s.deleteFramebuffer(y.__webglFramebuffer[Y][V]);else s.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)s.deleteFramebuffer(y.__webglFramebuffer[Y]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const N=R.textures;for(let Y=0,V=N.length;Y<V;Y++){const $=n.get(N[Y]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(N[Y])}n.remove(R)}let L=0;function F(){L=0}function z(){const R=L;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),L+=1,R}function K(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function X(R,y){const N=n.get(R);if(R.isVideoTexture&&xt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&N.__version!==R.version){const Y=R.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(N,R,y);return}}else R.isExternalTexture&&(N.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,N.__webglTexture,s.TEXTURE0+y)}function q(R,y){const N=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){j(N,R,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,N.__webglTexture,s.TEXTURE0+y)}function nt(R,y){const N=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){j(N,R,y);return}e.bindTexture(s.TEXTURE_3D,N.__webglTexture,s.TEXTURE0+y)}function H(R,y){const N=n.get(R);if(R.version>0&&N.__version!==R.version){st(N,R,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+y)}const vt={[fs]:s.REPEAT,[Ps]:s.CLAMP_TO_EDGE,[kl]:s.MIRRORED_REPEAT},_t={[Qn]:s.NEAREST,[lp]:s.NEAREST_MIPMAP_NEAREST,[po]:s.NEAREST_MIPMAP_LINEAR,[oi]:s.LINEAR,[ka]:s.LINEAR_MIPMAP_NEAREST,[Is]:s.LINEAR_MIPMAP_LINEAR},Ct={[dp]:s.NEVER,[xp]:s.ALWAYS,[fp]:s.LESS,[Ud]:s.LEQUAL,[pp]:s.EQUAL,[vp]:s.GEQUAL,[mp]:s.GREATER,[gp]:s.NOTEQUAL};function $t(R,y){if(y.type===Ci&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===oi||y.magFilter===ka||y.magFilter===po||y.magFilter===Is||y.minFilter===oi||y.minFilter===ka||y.minFilter===po||y.minFilter===Is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,vt[y.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,vt[y.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,vt[y.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,_t[y.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,_t[y.minFilter]),y.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Ct[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Qn||y.minFilter!==po&&y.minFilter!==Is||y.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function le(R,y){let N=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",A));const Y=y.source;let V=f.get(Y);V===void 0&&(V={},f.set(Y,V));const $=K(y);if($!==R.__cacheKey){V[$]===void 0&&(V[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,N=!0),V[$].usedTimes++;const Ot=V[R.__cacheKey];Ot!==void 0&&(V[R.__cacheKey].usedTimes--,Ot.usedTimes===0&&b(y)),R.__cacheKey=$,R.__webglTexture=V[$].texture}return N}function ve(R,y,N){return Math.floor(Math.floor(R/N)/y)}function xe(R,y,N,Y){const $=R.updateRanges;if($.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,N,Y,y.data);else{$.sort((ut,Et)=>ut.start-Et.start);let Ot=0;for(let ut=1;ut<$.length;ut++){const Et=$[Ot],Zt=$[ut],Vt=Et.start+Et.count,Mt=ve(Zt.start,y.width,4),oe=ve(Et.start,y.width,4);Zt.start<=Vt+1&&Mt===oe&&ve(Zt.start+Zt.count-1,y.width,4)===Mt?Et.count=Math.max(Et.count,Zt.start+Zt.count-Et.start):(++Ot,$[Ot]=Zt)}$.length=Ot+1;const pt=s.getParameter(s.UNPACK_ROW_LENGTH),Bt=s.getParameter(s.UNPACK_SKIP_PIXELS),zt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let ut=0,Et=$.length;ut<Et;ut++){const Zt=$[ut],Vt=Math.floor(Zt.start/4),Mt=Math.ceil(Zt.count/4),oe=Vt%y.width,U=Math.floor(Vt/y.width),mt=Mt,yt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,oe),s.pixelStorei(s.UNPACK_SKIP_ROWS,U),e.texSubImage2D(s.TEXTURE_2D,0,oe,U,mt,yt,N,Y,y.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,pt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Bt),s.pixelStorei(s.UNPACK_SKIP_ROWS,zt)}}function j(R,y,N){let Y=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=s.TEXTURE_3D);const V=le(R,y),$=y.source;e.bindTexture(Y,R.__webglTexture,s.TEXTURE0+N);const Ot=n.get($);if($.version!==Ot.__version||V===!0){e.activeTexture(s.TEXTURE0+N);const pt=Re.getPrimaries(Re.workingColorSpace),Bt=y.colorSpace===Wi?null:Re.getPrimaries(y.colorSpace),zt=y.colorSpace===Wi||pt===Bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let ut=m(y.image,!1,i.maxTextureSize);ut=re(y,ut);const Et=r.convert(y.format,y.colorSpace),Zt=r.convert(y.type);let Vt=M(y.internalFormat,Et,Zt,y.colorSpace,y.isVideoTexture);$t(Y,y);let Mt;const oe=y.mipmaps,U=y.isVideoTexture!==!0,mt=Ot.__version===void 0||V===!0,yt=$.dataReady,Dt=T(y,ut);if(y.isDepthTexture)Vt=x(y.format===eo,y.type),mt&&(U?e.texStorage2D(s.TEXTURE_2D,1,Vt,ut.width,ut.height):e.texImage2D(s.TEXTURE_2D,0,Vt,ut.width,ut.height,0,Et,Zt,null));else if(y.isDataTexture)if(oe.length>0){U&&mt&&e.texStorage2D(s.TEXTURE_2D,Dt,Vt,oe[0].width,oe[0].height);for(let ft=0,it=oe.length;ft<it;ft++)Mt=oe[ft],U?yt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,Et,Zt,Mt.data):e.texImage2D(s.TEXTURE_2D,ft,Vt,Mt.width,Mt.height,0,Et,Zt,Mt.data);y.generateMipmaps=!1}else U?(mt&&e.texStorage2D(s.TEXTURE_2D,Dt,Vt,ut.width,ut.height),yt&&xe(y,ut,Et,Zt)):e.texImage2D(s.TEXTURE_2D,0,Vt,ut.width,ut.height,0,Et,Zt,ut.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){U&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,Vt,oe[0].width,oe[0].height,ut.depth);for(let ft=0,it=oe.length;ft<it;ft++)if(Mt=oe[ft],y.format!==gi)if(Et!==null)if(U){if(yt)if(y.layerUpdates.size>0){const Ut=vu(Mt.width,Mt.height,y.format,y.type);for(const ae of y.layerUpdates){const Ne=Mt.data.subarray(ae*Ut/Mt.data.BYTES_PER_ELEMENT,(ae+1)*Ut/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,ae,Mt.width,Mt.height,1,Et,Ne)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,Mt.width,Mt.height,ut.depth,Et,Mt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ft,Vt,Mt.width,Mt.height,ut.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?yt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,Mt.width,Mt.height,ut.depth,Et,Zt,Mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ft,Vt,Mt.width,Mt.height,ut.depth,0,Et,Zt,Mt.data)}else{U&&mt&&e.texStorage2D(s.TEXTURE_2D,Dt,Vt,oe[0].width,oe[0].height);for(let ft=0,it=oe.length;ft<it;ft++)Mt=oe[ft],y.format!==gi?Et!==null?U?yt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,Et,Mt.data):e.compressedTexImage2D(s.TEXTURE_2D,ft,Vt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?yt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,Et,Zt,Mt.data):e.texImage2D(s.TEXTURE_2D,ft,Vt,Mt.width,Mt.height,0,Et,Zt,Mt.data)}else if(y.isDataArrayTexture)if(U){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,Vt,ut.width,ut.height,ut.depth),yt)if(y.layerUpdates.size>0){const ft=vu(ut.width,ut.height,y.format,y.type);for(const it of y.layerUpdates){const Ut=ut.data.subarray(it*ft/ut.data.BYTES_PER_ELEMENT,(it+1)*ft/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,ut.width,ut.height,1,Et,Zt,Ut)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Et,Zt,ut.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Vt,ut.width,ut.height,ut.depth,0,Et,Zt,ut.data);else if(y.isData3DTexture)U?(mt&&e.texStorage3D(s.TEXTURE_3D,Dt,Vt,ut.width,ut.height,ut.depth),yt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Et,Zt,ut.data)):e.texImage3D(s.TEXTURE_3D,0,Vt,ut.width,ut.height,ut.depth,0,Et,Zt,ut.data);else if(y.isFramebufferTexture){if(mt)if(U)e.texStorage2D(s.TEXTURE_2D,Dt,Vt,ut.width,ut.height);else{let ft=ut.width,it=ut.height;for(let Ut=0;Ut<Dt;Ut++)e.texImage2D(s.TEXTURE_2D,Ut,Vt,ft,it,0,Et,Zt,null),ft>>=1,it>>=1}}else if(oe.length>0){if(U&&mt){const ft=ee(oe[0]);e.texStorage2D(s.TEXTURE_2D,Dt,Vt,ft.width,ft.height)}for(let ft=0,it=oe.length;ft<it;ft++)Mt=oe[ft],U?yt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,Et,Zt,Mt):e.texImage2D(s.TEXTURE_2D,ft,Vt,Et,Zt,Mt);y.generateMipmaps=!1}else if(U){if(mt){const ft=ee(ut);e.texStorage2D(s.TEXTURE_2D,Dt,Vt,ft.width,ft.height)}yt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Et,Zt,ut)}else e.texImage2D(s.TEXTURE_2D,0,Vt,Et,Zt,ut);v(y)&&p(Y),Ot.__version=$.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function st(R,y,N){if(y.image.length!==6)return;const Y=le(R,y),V=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+N);const $=n.get(V);if(V.version!==$.__version||Y===!0){e.activeTexture(s.TEXTURE0+N);const Ot=Re.getPrimaries(Re.workingColorSpace),pt=y.colorSpace===Wi?null:Re.getPrimaries(y.colorSpace),Bt=y.colorSpace===Wi||Ot===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);const zt=y.isCompressedTexture||y.image[0].isCompressedTexture,ut=y.image[0]&&y.image[0].isDataTexture,Et=[];for(let it=0;it<6;it++)!zt&&!ut?Et[it]=m(y.image[it],!0,i.maxCubemapSize):Et[it]=ut?y.image[it].image:y.image[it],Et[it]=re(y,Et[it]);const Zt=Et[0],Vt=r.convert(y.format,y.colorSpace),Mt=r.convert(y.type),oe=M(y.internalFormat,Vt,Mt,y.colorSpace),U=y.isVideoTexture!==!0,mt=$.__version===void 0||Y===!0,yt=V.dataReady;let Dt=T(y,Zt);$t(s.TEXTURE_CUBE_MAP,y);let ft;if(zt){U&&mt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,oe,Zt.width,Zt.height);for(let it=0;it<6;it++){ft=Et[it].mipmaps;for(let Ut=0;Ut<ft.length;Ut++){const ae=ft[Ut];y.format!==gi?Vt!==null?U?yt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,0,0,ae.width,ae.height,Vt,ae.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,oe,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,0,0,ae.width,ae.height,Vt,Mt,ae.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,oe,ae.width,ae.height,0,Vt,Mt,ae.data)}}}else{if(ft=y.mipmaps,U&&mt){ft.length>0&&Dt++;const it=ee(Et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,oe,it.width,it.height)}for(let it=0;it<6;it++)if(ut){U?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Et[it].width,Et[it].height,Vt,Mt,Et[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,oe,Et[it].width,Et[it].height,0,Vt,Mt,Et[it].data);for(let Ut=0;Ut<ft.length;Ut++){const Ne=ft[Ut].image[it].image;U?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,0,0,Ne.width,Ne.height,Vt,Mt,Ne.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,oe,Ne.width,Ne.height,0,Vt,Mt,Ne.data)}}else{U?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Vt,Mt,Et[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,oe,Vt,Mt,Et[it]);for(let Ut=0;Ut<ft.length;Ut++){const ae=ft[Ut];U?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,0,0,Vt,Mt,ae.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,oe,Vt,Mt,ae.image[it])}}}v(y)&&p(s.TEXTURE_CUBE_MAP),$.__version=V.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Rt(R,y,N,Y,V,$){const Ot=r.convert(N.format,N.colorSpace),pt=r.convert(N.type),Bt=M(N.internalFormat,Ot,pt,N.colorSpace),zt=n.get(y),ut=n.get(N);if(ut.__renderTarget=y,!zt.__hasExternalTextures){const Et=Math.max(1,y.width>>$),Zt=Math.max(1,y.height>>$);V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?e.texImage3D(V,$,Bt,Et,Zt,y.depth,0,Ot,pt,null):e.texImage2D(V,$,Bt,Et,Zt,0,Ot,pt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),lt(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,V,ut.__webglTexture,0,gt(y)):(V===s.TEXTURE_2D||V>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,V,ut.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Gt(R,y,N){if(s.bindRenderbuffer(s.RENDERBUFFER,R),y.depthBuffer){const Y=y.depthTexture,V=Y&&Y.isDepthTexture?Y.type:null,$=x(y.stencilBuffer,V),Ot=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=gt(y);lt(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt,$,y.width,y.height):N?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,$,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,$,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ot,s.RENDERBUFFER,R)}else{const Y=y.textures;for(let V=0;V<Y.length;V++){const $=Y[V],Ot=r.convert($.format,$.colorSpace),pt=r.convert($.type),Bt=M($.internalFormat,Ot,pt,$.colorSpace),zt=gt(y);N&&lt(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,zt,Bt,y.width,y.height):lt(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,zt,Bt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Bt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Lt(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X(y.depthTexture,0);const V=Y.__webglTexture,$=gt(y);if(y.depthTexture.format===to)lt(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,V,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,V,0);else if(y.depthTexture.format===eo)lt(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,V,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function te(R){const y=n.get(R),N=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const Y=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){const V=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",V)};Y.addEventListener("dispose",V),y.__depthDisposeCallback=V}y.__boundDepthTexture=Y}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");const Y=R.texture.mipmaps;Y&&Y.length>0?Lt(y.__webglFramebuffer[0],R):Lt(y.__webglFramebuffer,R)}else if(N){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=s.createRenderbuffer(),Gt(y.__webglDepthbuffer[Y],R,!1);else{const V=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,V,s.RENDERBUFFER,$)}}else{const Y=R.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Gt(y.__webglDepthbuffer,R,!1);else{const V=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,V,s.RENDERBUFFER,$)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ee(R,y,N){const Y=n.get(R);y!==void 0&&Rt(Y.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),N!==void 0&&te(R)}function I(R){const y=R.texture,N=n.get(R),Y=n.get(y);R.addEventListener("dispose",C);const V=R.textures,$=R.isWebGLCubeRenderTarget===!0,Ot=V.length>1;if(Ot||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=y.version,o.memory.textures++),$){N.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer[pt]=[];for(let Bt=0;Bt<y.mipmaps.length;Bt++)N.__webglFramebuffer[pt][Bt]=s.createFramebuffer()}else N.__webglFramebuffer[pt]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer=[];for(let pt=0;pt<y.mipmaps.length;pt++)N.__webglFramebuffer[pt]=s.createFramebuffer()}else N.__webglFramebuffer=s.createFramebuffer();if(Ot)for(let pt=0,Bt=V.length;pt<Bt;pt++){const zt=n.get(V[pt]);zt.__webglTexture===void 0&&(zt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&lt(R)===!1){N.__webglMultisampledFramebuffer=s.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let pt=0;pt<V.length;pt++){const Bt=V[pt];N.__webglColorRenderbuffer[pt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,N.__webglColorRenderbuffer[pt]);const zt=r.convert(Bt.format,Bt.colorSpace),ut=r.convert(Bt.type),Et=M(Bt.internalFormat,zt,ut,Bt.colorSpace,R.isXRRenderTarget===!0),Zt=gt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,Et,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,N.__webglColorRenderbuffer[pt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(N.__webglDepthRenderbuffer=s.createRenderbuffer(),Gt(N.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),$t(s.TEXTURE_CUBE_MAP,y);for(let pt=0;pt<6;pt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Bt=0;Bt<y.mipmaps.length;Bt++)Rt(N.__webglFramebuffer[pt][Bt],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Bt);else Rt(N.__webglFramebuffer[pt],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);v(y)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let pt=0,Bt=V.length;pt<Bt;pt++){const zt=V[pt],ut=n.get(zt);let Et=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Et=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Et,ut.__webglTexture),$t(Et,zt),Rt(N.__webglFramebuffer,R,zt,s.COLOR_ATTACHMENT0+pt,Et,0),v(zt)&&p(Et)}e.unbindTexture()}else{let pt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(pt,Y.__webglTexture),$t(pt,y),y.mipmaps&&y.mipmaps.length>0)for(let Bt=0;Bt<y.mipmaps.length;Bt++)Rt(N.__webglFramebuffer[Bt],R,y,s.COLOR_ATTACHMENT0,pt,Bt);else Rt(N.__webglFramebuffer,R,y,s.COLOR_ATTACHMENT0,pt,0);v(y)&&p(pt),e.unbindTexture()}R.depthBuffer&&te(R)}function W(R){const y=R.textures;for(let N=0,Y=y.length;N<Y;N++){const V=y[N];if(v(V)){const $=_(R),Ot=n.get(V).__webglTexture;e.bindTexture($,Ot),p($),e.unbindTexture()}}}const Z=[],J=[];function et(R){if(R.samples>0){if(lt(R)===!1){const y=R.textures,N=R.width,Y=R.height;let V=s.COLOR_BUFFER_BIT;const $=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ot=n.get(R),pt=y.length>1;if(pt)for(let zt=0;zt<y.length;zt++)e.bindFramebuffer(s.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);const Bt=R.texture.mipmaps;Bt&&Bt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let zt=0;zt<y.length;zt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(V|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(V|=s.STENCIL_BUFFER_BIT)),pt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ot.__webglColorRenderbuffer[zt]);const ut=n.get(y[zt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ut,0)}s.blitFramebuffer(0,0,N,Y,0,0,N,Y,V,s.NEAREST),c===!0&&(Z.length=0,J.length=0,Z.push(s.COLOR_ATTACHMENT0+zt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Z.push($),J.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,J)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pt)for(let zt=0;zt<y.length;zt++){e.bindFramebuffer(s.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.RENDERBUFFER,Ot.__webglColorRenderbuffer[zt]);const ut=n.get(y[zt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+zt,s.TEXTURE_2D,ut,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function gt(R){return Math.min(i.maxSamples,R.samples)}function lt(R){const y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function xt(R){const y=o.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function re(R,y){const N=R.colorSpace,Y=R.format,V=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||N!==Us&&N!==Wi&&(Re.getTransfer(N)===ke?(Y!==gi||V!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),y}function ee(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=nt,this.setTextureCube=H,this.rebindTextures=Ee,this.setupRenderTarget=I,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=lt}function mx(s,t){function e(n,i=Wi){let r;const o=Re.getTransfer(i);if(n===Di)return s.UNSIGNED_BYTE;if(n===Lc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Rd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Cd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ed)return s.BYTE;if(n===Ad)return s.SHORT;if(n===Jr)return s.UNSIGNED_SHORT;if(n===Ic)return s.INT;if(n===Ds)return s.UNSIGNED_INT;if(n===Ci)return s.FLOAT;if(n===Ii)return s.HALF_FLOAT;if(n===Pd)return s.ALPHA;if(n===Id)return s.RGB;if(n===gi)return s.RGBA;if(n===to)return s.DEPTH_COMPONENT;if(n===eo)return s.DEPTH_STENCIL;if(n===Uc)return s.RED;if(n===Nc)return s.RED_INTEGER;if(n===Ld)return s.RG;if(n===Fc)return s.RG_INTEGER;if(n===kc)return s.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(o===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===Bl||n===zl||n===Gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Hl||n===Wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vl||n===Hl)return o===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xl||n===ql||n===Yl||n===$l||n===Kl||n===Zl||n===jl||n===Jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$l)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===oc||n===ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rc)return o===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vx=`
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

}`;class xx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new qd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new En({vertexShader:gx,fragmentShader:vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tt(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _x extends Sr{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const m=typeof XRWebGLBinding<"u",v=new xx,p={},_=e.getContextAttributes();let M=null,x=null;const T=[],A=[],C=new Q;let P=null;const b=new Dn;b.viewport=new Ve;const S=new Dn;S.viewport=new Ve;const L=[b,S],F=new B0;let z=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let st=T[j];return st===void 0&&(st=new ol,T[j]=st),st.getTargetRaySpace()},this.getControllerGrip=function(j){let st=T[j];return st===void 0&&(st=new ol,T[j]=st),st.getGripSpace()},this.getHand=function(j){let st=T[j];return st===void 0&&(st=new ol,T[j]=st),st.getHandSpace()};function X(j){const st=A.indexOf(j.inputSource);if(st===-1)return;const Rt=T[st];Rt!==void 0&&(Rt.update(j.inputSource,j.frame,l||o),Rt.dispatchEvent({type:j.type,data:j.inputSource}))}function q(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",nt);for(let j=0;j<T.length;j++){const st=A[j];st!==null&&(A[j]=null,T[j].disconnect(st))}z=null,K=null,v.reset();for(const j in p)delete p[j];t.setRenderTarget(M),d=null,f=null,u=null,i=null,x=null,xe.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",q),i.addEventListener("inputsourceschange",nt),_.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(C),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Gt=null,Lt=null;_.depth&&(Lt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=_.stencil?eo:to,Gt=_.stencil?Qr:Ds);const te={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(te),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new ti(f.textureWidth,f.textureHeight,{format:gi,type:Di,depthTexture:new Xd(f.textureWidth,f.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Rt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Rt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new ti(d.framebufferWidth,d.framebufferHeight,{format:gi,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),xe.setContext(i),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function nt(j){for(let st=0;st<j.removed.length;st++){const Rt=j.removed[st],Gt=A.indexOf(Rt);Gt>=0&&(A[Gt]=null,T[Gt].disconnect(Rt))}for(let st=0;st<j.added.length;st++){const Rt=j.added[st];let Gt=A.indexOf(Rt);if(Gt===-1){for(let te=0;te<T.length;te++)if(te>=A.length){A.push(Rt),Gt=te;break}else if(A[te]===null){A[te]=Rt,Gt=te;break}if(Gt===-1)break}const Lt=T[Gt];Lt&&Lt.connect(Rt)}}const H=new E,vt=new E;function _t(j,st,Rt){H.setFromMatrixPosition(st.matrixWorld),vt.setFromMatrixPosition(Rt.matrixWorld);const Gt=H.distanceTo(vt),Lt=st.projectionMatrix.elements,te=Rt.projectionMatrix.elements,Ee=Lt[14]/(Lt[10]-1),I=Lt[14]/(Lt[10]+1),W=(Lt[9]+1)/Lt[5],Z=(Lt[9]-1)/Lt[5],J=(Lt[8]-1)/Lt[0],et=(te[8]+1)/te[0],gt=Ee*J,lt=Ee*et,xt=Gt/(-J+et),re=xt*-J;if(st.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(re),j.translateZ(xt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Lt[10]===-1)j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const ee=Ee+xt,R=I+xt,y=gt-re,N=lt+(Gt-re),Y=W*I/R*ee,V=Z*I/R*ee;j.projectionMatrix.makePerspective(y,N,Y,V,ee,R),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Ct(j,st){st===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(st.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let st=j.near,Rt=j.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(Rt=v.depthFar)),F.near=S.near=b.near=st,F.far=S.far=b.far=Rt,(z!==F.near||K!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,K=F.far),F.layers.mask=j.layers.mask|6,b.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;const Gt=j.parent,Lt=F.cameras;Ct(F,Gt);for(let te=0;te<Lt.length;te++)Ct(Lt[te],Gt);Lt.length===2?_t(F,b,S):F.projectionMatrix.copy(b.projectionMatrix),$t(j,F,Gt)};function $t(j,st,Rt){Rt===null?j.matrix.copy(st.matrixWorld):(j.matrix.copy(Rt.matrixWorld),j.matrix.invert(),j.matrix.multiply(st.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ua*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(F)},this.getCameraTexture=function(j){return p[j]};let le=null;function ve(j,st){if(h=st.getViewerPose(l||o),g=st,h!==null){const Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Gt=!1;Rt.length!==F.cameras.length&&(F.cameras.length=0,Gt=!0);for(let I=0;I<Rt.length;I++){const W=Rt[I];let Z=null;if(d!==null)Z=d.getViewport(W);else{const et=u.getViewSubImage(f,W);Z=et.viewport,I===0&&(t.setRenderTargetTextures(x,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(x))}let J=L[I];J===void 0&&(J=new Dn,J.layers.enable(I),J.viewport=new Ve,L[I]=J),J.matrix.fromArray(W.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(W.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Z.x,Z.y,Z.width,Z.height),I===0&&(F.matrix.copy(J.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Gt===!0&&F.cameras.push(J)}const Lt=i.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){u=n.getBinding();const I=u.getDepthInformation(Rt[0]);I&&I.isValid&&I.texture&&v.init(I,i.renderState)}if(Lt&&Lt.includes("camera-access")&&m){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<Rt.length;I++){const W=Rt[I].camera;if(W){let Z=p[W];Z||(Z=new qd,p[W]=Z);const J=u.getCameraImage(W);Z.sourceTexture=J}}}}for(let Rt=0;Rt<T.length;Rt++){const Gt=A[Rt],Lt=T[Rt];Gt!==null&&Lt!==void 0&&Lt.update(Gt,st,l||o)}le&&le(j,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const xe=new rf;xe.setAnimationLoop(ve),this.setAnimationLoop=function(j){le=j},this.dispose=function(){}}}const ys=new vi,Mx=new Ue;function yx(s,t){function e(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,zd(s)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function i(v,p,_,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(v,p):p.isMeshToonMaterial?(r(v,p),u(v,p)):p.isMeshPhongMaterial?(r(v,p),h(v,p)):p.isMeshStandardMaterial?(r(v,p),f(v,p),p.isMeshPhysicalMaterial&&d(v,p,x)):p.isMeshMatcapMaterial?(r(v,p),g(v,p)):p.isMeshDepthMaterial?r(v,p):p.isMeshDistanceMaterial?(r(v,p),m(v,p)):p.isMeshNormalMaterial?r(v,p):p.isLineBasicMaterial?(o(v,p),p.isLineDashedMaterial&&a(v,p)):p.isPointsMaterial?c(v,p,_,M):p.isSpriteMaterial?l(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,e(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===zn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,e(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===zn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,e(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,e(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);const _=t.get(p),M=_.envMap,x=_.envMapRotation;M&&(v.envMap.value=M,ys.copy(x),ys.x*=-1,ys.y*=-1,ys.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),v.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(ys)),v.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,v.aoMapTransform))}function o(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform))}function a(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function c(v,p,_,M){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*_,v.scale.value=M*.5,p.map&&(v.map.value=p.map,e(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function l(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function u(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function f(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function d(v,p,_){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=_.texture,v.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,p){p.matcap&&(v.matcap.value=p.matcap)}function m(v,p){const _=t.get(p).light;v.referencePosition.value.setFromMatrixPosition(_.matrixWorld),v.nearDistance.value=_.shadow.camera.near,v.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Sx(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){const x=M.program;n.uniformBlockBinding(_,x)}function l(_,M){let x=i[_.id];x===void 0&&(g(_),x=h(_),i[_.id]=x,_.addEventListener("dispose",v));const T=M.program;n.updateUBOMapping(_,T);const A=t.render.frame;r[_.id]!==A&&(f(_),r[_.id]=A)}function h(_){const M=u();_.__bindingPointIndex=M;const x=s.createBuffer(),T=_.__size,A=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,T,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,x),x}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const M=i[_.id],x=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let A=0,C=x.length;A<C;A++){const P=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,S=P.length;b<S;b++){const L=P[b];if(d(L,A,b,T)===!0){const F=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let K=0;for(let X=0;X<z.length;X++){const q=z[X],nt=m(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,F+K,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,K),K+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,M,x,T){const A=_.value,C=M+"_"+x;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{const P=T[C];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return T[C]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(_){const M=_.uniforms;let x=0;const T=16;for(let C=0,P=M.length;C<P;C++){const b=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,L=b.length;S<L;S++){const F=b[S],z=Array.isArray(F.value)?F.value:[F.value];for(let K=0,X=z.length;K<X;K++){const q=z[K],nt=m(q),H=x%T,vt=H%nt.boundary,_t=H+vt;x+=vt,_t!==0&&T-_t<nt.storage&&(x+=T-_t),F.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=nt.storage}}}const A=x%T;return A>0&&(x+=T-A),_.__size=x,_.__cache={},this}function m(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function v(_){const M=_.target;M.removeEventListener("dispose",v);const x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(const _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class hf{constructor(t={}){const{canvas:e=Mp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),m=new Int32Array(4);let v=null,p=null;const _=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=Je;let A=0,C=0,P=null,b=-1,S=null;const L=new Ve,F=new Ve;let z=null;const K=new kt(0);let X=0,q=e.width,nt=e.height,H=1,vt=null,_t=null;const Ct=new Ve(0,0,q,nt),$t=new Ve(0,0,q,nt);let le=!1;const ve=new Hc;let xe=!1,j=!1;const st=new Ue,Rt=new E,Gt=new Ve,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function Ee(){return P===null?H:1}let I=n;function W(w,D){return e.getContext(w,D)}try{const w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Cc}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),I===null){const D="webgl2";if(I=W(D,w),I===null)throw W(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Z,J,et,gt,lt,xt,re,ee,R,y,N,Y,V,$,Ot,pt,Bt,zt,ut,Et,Zt,Vt,Mt,oe;function U(){Z=new D1(I),Z.init(),Vt=new mx(I,Z),J=new E1(I,Z,t,Vt),et=new fx(I,Z),J.reversedDepthBuffer&&f&&et.buffers.depth.setReversed(!0),gt=new F1(I),lt=new tx,xt=new px(I,Z,et,lt,J,Vt,gt),re=new R1(x),ee=new L1(x),R=new V0(I),Mt=new w1(I,R),y=new U1(I,R,gt,Mt),N=new O1(I,y,R,gt),ut=new k1(I,J,xt),pt=new A1(lt),Y=new Qv(x,re,ee,Z,J,Mt,pt),V=new yx(x,lt),$=new nx,Ot=new lx(Z),zt=new b1(x,re,ee,et,N,d,c),Bt=new ux(x,N,J),oe=new Sx(I,gt,J,et),Et=new T1(I,Z,gt),Zt=new N1(I,Z,gt),gt.programs=Y.programs,x.capabilities=J,x.extensions=Z,x.properties=lt,x.renderLists=$,x.shadowMap=Bt,x.state=et,x.info=gt}U();const mt=new _x(x,I);this.xr=mt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=Z.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Z.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(q,nt,!1))},this.getSize=function(w){return w.set(q,nt)},this.setSize=function(w,D,O=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,nt=D,e.width=Math.floor(w*H),e.height=Math.floor(D*H),O===!0&&(e.style.width=w+"px",e.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(q*H,nt*H).floor()},this.setDrawingBufferSize=function(w,D,O){q=w,nt=D,H=O,e.width=Math.floor(w*O),e.height=Math.floor(D*O),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(Ct)},this.setViewport=function(w,D,O,G){w.isVector4?Ct.set(w.x,w.y,w.z,w.w):Ct.set(w,D,O,G),et.viewport(L.copy(Ct).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy($t)},this.setScissor=function(w,D,O,G){w.isVector4?$t.set(w.x,w.y,w.z,w.w):$t.set(w,D,O,G),et.scissor(F.copy($t).multiplyScalar(H).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(w){et.setScissorTest(le=w)},this.setOpaqueSort=function(w){vt=w},this.setTransparentSort=function(w){_t=w},this.getClearColor=function(w){return w.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,O=!0){let G=0;if(w){let k=!1;if(P!==null){const at=P.texture.format;k=at===kc||at===Fc||at===Nc}if(k){const at=P.texture.type,ct=at===Di||at===Ds||at===Jr||at===Qr||at===Lc||at===Dc,St=zt.getClearColor(),wt=zt.getClearAlpha(),Ht=St.r,Jt=St.g,Ft=St.b;ct?(g[0]=Ht,g[1]=Jt,g[2]=Ft,g[3]=wt,I.clearBufferuiv(I.COLOR,0,g)):(m[0]=Ht,m[1]=Jt,m[2]=Ft,m[3]=wt,I.clearBufferiv(I.COLOR,0,m))}else G|=I.COLOR_BUFFER_BIT}D&&(G|=I.DEPTH_BUFFER_BIT),O&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),zt.dispose(),$.dispose(),Ot.dispose(),lt.dispose(),re.dispose(),ee.dispose(),N.dispose(),Mt.dispose(),oe.dispose(),Y.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",jt),mt.removeEventListener("sessionend",de),_e.stop()};function yt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=gt.autoReset,D=Bt.enabled,O=Bt.autoUpdate,G=Bt.needsUpdate,k=Bt.type;U(),gt.autoReset=w,Bt.enabled=D,Bt.autoUpdate=O,Bt.needsUpdate=G,Bt.type=k}function ft(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function it(w){const D=w.target;D.removeEventListener("dispose",it),Ut(D)}function Ut(w){ae(w),lt.remove(w)}function ae(w){const D=lt.get(w).programs;D!==void 0&&(D.forEach(function(O){Y.releaseProgram(O)}),w.isShaderMaterial&&Y.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,O,G,k,at){D===null&&(D=Lt);const ct=k.isMesh&&k.matrixWorld.determinant()<0,St=we(w,D,O,G,k);et.setMaterial(G,ct);let wt=O.index,Ht=1;if(G.wireframe===!0){if(wt=y.getWireframeAttribute(O),wt===void 0)return;Ht=2}const Jt=O.drawRange,Ft=O.attributes.position;let se=Jt.start*Ht,Te=(Jt.start+Jt.count)*Ht;at!==null&&(se=Math.max(se,at.start*Ht),Te=Math.min(Te,(at.start+at.count)*Ht)),wt!==null?(se=Math.max(se,0),Te=Math.min(Te,wt.count)):Ft!=null&&(se=Math.max(se,0),Te=Math.min(Te,Ft.count));const $e=Te-se;if($e<0||$e===1/0)return;Mt.setup(k,G,St,O,wt);let Le,Fe=Et;if(wt!==null&&(Le=R.get(wt),Fe=Zt,Fe.setIndex(Le)),k.isMesh)G.wireframe===!0?(et.setLineWidth(G.wireframeLinewidth*Ee()),Fe.setMode(I.LINES)):Fe.setMode(I.TRIANGLES);else if(k.isLine){let Kt=G.linewidth;Kt===void 0&&(Kt=1),et.setLineWidth(Kt*Ee()),k.isLineSegments?Fe.setMode(I.LINES):k.isLineLoop?Fe.setMode(I.LINE_LOOP):Fe.setMode(I.LINE_STRIP)}else k.isPoints?Fe.setMode(I.POINTS):k.isSprite&&Fe.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)no("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Fe.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))Fe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Kt=k._multiDrawStarts,ze=k._multiDrawCounts,ce=k._multiDrawCount,Fn=wt?R.get(wt).bytesPerElement:1,Zi=lt.get(G).currentProgram.getUniforms();for(let xn=0;xn<ce;xn++)Zi.setValue(I,"_gl_DrawID",xn),Fe.render(Kt[xn]/Fn,ze[xn])}else if(k.isInstancedMesh)Fe.renderInstances(se,$e,k.count);else if(O.isInstancedBufferGeometry){const Kt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,ze=Math.min(O.instanceCount,Kt);Fe.renderInstances(se,$e,ze)}else Fe.render(se,$e)};function Ne(w,D,O){w.transparent===!0&&w.side===dn&&w.forceSinglePass===!1?(w.side=zn,w.needsUpdate=!0,Qe(w,D,O),w.side=ds,w.needsUpdate=!0,Qe(w,D,O),w.side=dn):Qe(w,D,O)}this.compile=function(w,D,O=null){O===null&&(O=w),p=Ot.get(O),p.init(D),M.push(p),O.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==O&&w.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const G=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const at=k.material;if(at)if(Array.isArray(at))for(let ct=0;ct<at.length;ct++){const St=at[ct];Ne(St,O,k),G.add(St)}else Ne(at,O,k),G.add(at)}),p=M.pop(),G},this.compileAsync=function(w,D,O=null){const G=this.compile(w,D,O);return new Promise(k=>{function at(){if(G.forEach(function(ct){lt.get(ct).currentProgram.isReady()&&G.delete(ct)}),G.size===0){k(w);return}setTimeout(at,10)}Z.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let be=null;function dt(w){be&&be(w)}function jt(){_e.stop()}function de(){_e.start()}const _e=new rf;_e.setAnimationLoop(dt),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(w){be=w,mt.setAnimationLoop(w),w===null?_e.stop():_e.start()},mt.addEventListener("sessionstart",jt),mt.addEventListener("sessionend",de),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(D),D=mt.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,D,P),p=Ot.get(w,M.length),p.init(D),M.push(p),st.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),ve.setFromProjectionMatrix(st,Pi,D.reversedDepth),j=this.localClippingEnabled,xe=pt.init(this.clippingPlanes,j),v=$.get(w,_.length),v.init(),_.push(v),mt.enabled===!0&&mt.isPresenting===!0){const at=x.xr.getDepthSensingMesh();at!==null&&gn(at,D,-1/0,x.sortObjects)}gn(w,D,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(vt,_t),te=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,te&&zt.addToRenderList(v,w),this.info.render.frame++,xe===!0&&pt.beginShadows();const O=p.state.shadowsArray;Bt.render(O,w,D),xe===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=v.opaque,k=v.transmissive;if(p.setupLights(),D.isArrayCamera){const at=D.cameras;if(k.length>0)for(let ct=0,St=at.length;ct<St;ct++){const wt=at[ct];Xe(G,k,w,wt)}te&&zt.render(w);for(let ct=0,St=at.length;ct<St;ct++){const wt=at[ct];An(v,w,wt,wt.viewport)}}else k.length>0&&Xe(G,k,w,D),te&&zt.render(w),An(v,w,D);P!==null&&C===0&&(xt.updateMultisampleRenderTarget(P),xt.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(x,w,D),Mt.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],xe===!0&&pt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?v=_[_.length-1]:v=null};function gn(w,D,O,G){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)O=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ve.intersectsSprite(w)){G&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(st);const ct=N.update(w),St=w.material;St.visible&&v.push(w,ct,St,O,Gt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ve.intersectsObject(w))){const ct=N.update(w),St=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Gt.copy(ct.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4(st)),Array.isArray(St)){const wt=ct.groups;for(let Ht=0,Jt=wt.length;Ht<Jt;Ht++){const Ft=wt[Ht],se=St[Ft.materialIndex];se&&se.visible&&v.push(w,ct,se,O,Gt.z,Ft)}}else St.visible&&v.push(w,ct,St,O,Gt.z,null)}}const at=w.children;for(let ct=0,St=at.length;ct<St;ct++)gn(at[ct],D,O,G)}function An(w,D,O,G){const k=w.opaque,at=w.transmissive,ct=w.transparent;p.setupLightsView(O),xe===!0&&pt.setGlobalState(x.clippingPlanes,O),G&&et.viewport(L.copy(G)),k.length>0&&Nt(k,D,O),at.length>0&&Nt(at,D,O),ct.length>0&&Nt(ct,D,O),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Xe(w,D,O,G){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new ti(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Ii:Di,minFilter:Is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace}));const at=p.state.transmissionRenderTarget[G.id],ct=G.viewport||L;at.setSize(ct.z*x.transmissionResolutionScale,ct.w*x.transmissionResolutionScale);const St=x.getRenderTarget(),wt=x.getActiveCubeFace(),Ht=x.getActiveMipmapLevel();x.setRenderTarget(at),x.getClearColor(K),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),te&&zt.render(O);const Jt=x.toneMapping;x.toneMapping=cs;const Ft=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),xe===!0&&pt.setGlobalState(x.clippingPlanes,G),Nt(w,O,G),xt.updateMultisampleRenderTarget(at),xt.updateRenderTargetMipmap(at),Z.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Te=0,$e=D.length;Te<$e;Te++){const Le=D[Te],Fe=Le.object,Kt=Le.geometry,ze=Le.material,ce=Le.group;if(ze.side===dn&&Fe.layers.test(G.layers)){const Fn=ze.side;ze.side=zn,ze.needsUpdate=!0,Pe(Fe,O,G,Kt,ze,ce),ze.side=Fn,ze.needsUpdate=!0,se=!0}}se===!0&&(xt.updateMultisampleRenderTarget(at),xt.updateRenderTargetMipmap(at))}x.setRenderTarget(St,wt,Ht),x.setClearColor(K,X),Ft!==void 0&&(G.viewport=Ft),x.toneMapping=Jt}function Nt(w,D,O){const G=D.isScene===!0?D.overrideMaterial:null;for(let k=0,at=w.length;k<at;k++){const ct=w[k],St=ct.object,wt=ct.geometry,Ht=ct.group;let Jt=ct.material;Jt.allowOverride===!0&&G!==null&&(Jt=G),St.layers.test(O.layers)&&Pe(St,D,O,wt,Jt,Ht)}}function Pe(w,D,O,G,k,at){w.onBeforeRender(x,D,O,G,k,at),w.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(x,D,O,G,w,at),k.transparent===!0&&k.side===dn&&k.forceSinglePass===!1?(k.side=zn,k.needsUpdate=!0,x.renderBufferDirect(O,D,G,k,w,at),k.side=ds,k.needsUpdate=!0,x.renderBufferDirect(O,D,G,k,w,at),k.side=dn):x.renderBufferDirect(O,D,G,k,w,at),w.onAfterRender(x,D,O,G,k,at)}function Qe(w,D,O){D.isScene!==!0&&(D=Lt);const G=lt.get(w),k=p.state.lights,at=p.state.shadowsArray,ct=k.state.version,St=Y.getParameters(w,k.state,at,D,O),wt=Y.getProgramCacheKey(St);let Ht=G.programs;G.environment=w.isMeshStandardMaterial?D.environment:null,G.fog=D.fog,G.envMap=(w.isMeshStandardMaterial?ee:re).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Ht===void 0&&(w.addEventListener("dispose",it),Ht=new Map,G.programs=Ht);let Jt=Ht.get(wt);if(Jt!==void 0){if(G.currentProgram===Jt&&G.lightsStateVersion===ct)return he(w,St),Jt}else St.uniforms=Y.getUniforms(w),w.onBeforeCompile(St,x),Jt=Y.acquireProgram(St,wt),Ht.set(wt,Jt),G.uniforms=St.uniforms;const Ft=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ft.clippingPlanes=pt.uniform),he(w,St),G.needsLights=qe(w),G.lightsStateVersion=ct,G.needsLights&&(Ft.ambientLightColor.value=k.state.ambient,Ft.lightProbe.value=k.state.probe,Ft.directionalLights.value=k.state.directional,Ft.directionalLightShadows.value=k.state.directionalShadow,Ft.spotLights.value=k.state.spot,Ft.spotLightShadows.value=k.state.spotShadow,Ft.rectAreaLights.value=k.state.rectArea,Ft.ltc_1.value=k.state.rectAreaLTC1,Ft.ltc_2.value=k.state.rectAreaLTC2,Ft.pointLights.value=k.state.point,Ft.pointLightShadows.value=k.state.pointShadow,Ft.hemisphereLights.value=k.state.hemi,Ft.directionalShadowMap.value=k.state.directionalShadowMap,Ft.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ft.spotShadowMap.value=k.state.spotShadowMap,Ft.spotLightMatrix.value=k.state.spotLightMatrix,Ft.spotLightMap.value=k.state.spotLightMap,Ft.pointShadowMap.value=k.state.pointShadowMap,Ft.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=Jt,G.uniformsList=null,Jt}function sn(w){if(w.uniformsList===null){const D=w.currentProgram.getUniforms();w.uniformsList=ra.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function he(w,D){const O=lt.get(w);O.outputColorSpace=D.outputColorSpace,O.batching=D.batching,O.batchingColor=D.batchingColor,O.instancing=D.instancing,O.instancingColor=D.instancingColor,O.instancingMorph=D.instancingMorph,O.skinning=D.skinning,O.morphTargets=D.morphTargets,O.morphNormals=D.morphNormals,O.morphColors=D.morphColors,O.morphTargetsCount=D.morphTargetsCount,O.numClippingPlanes=D.numClippingPlanes,O.numIntersection=D.numClipIntersection,O.vertexAlphas=D.vertexAlphas,O.vertexTangents=D.vertexTangents,O.toneMapping=D.toneMapping}function we(w,D,O,G,k){D.isScene!==!0&&(D=Lt),xt.resetTextureUnits();const at=D.fog,ct=G.isMeshStandardMaterial?D.environment:null,St=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Us,wt=(G.isMeshStandardMaterial?ee:re).get(G.envMap||ct),Ht=G.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Jt=!!O.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ft=!!O.morphAttributes.position,se=!!O.morphAttributes.normal,Te=!!O.morphAttributes.color;let $e=cs;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&($e=x.toneMapping);const Le=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Fe=Le!==void 0?Le.length:0,Kt=lt.get(G),ze=p.state.lights;if(xe===!0&&(j===!0||w!==S)){const Cn=w===S&&G.id===b;pt.setState(G,w,Cn)}let ce=!1;G.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==ze.state.version||Kt.outputColorSpace!==St||k.isBatchedMesh&&Kt.batching===!1||!k.isBatchedMesh&&Kt.batching===!0||k.isBatchedMesh&&Kt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Kt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Kt.instancing===!1||!k.isInstancedMesh&&Kt.instancing===!0||k.isSkinnedMesh&&Kt.skinning===!1||!k.isSkinnedMesh&&Kt.skinning===!0||k.isInstancedMesh&&Kt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Kt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Kt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Kt.instancingMorph===!1&&k.morphTexture!==null||Kt.envMap!==wt||G.fog===!0&&Kt.fog!==at||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==pt.numPlanes||Kt.numIntersection!==pt.numIntersection)||Kt.vertexAlphas!==Ht||Kt.vertexTangents!==Jt||Kt.morphTargets!==Ft||Kt.morphNormals!==se||Kt.morphColors!==Te||Kt.toneMapping!==$e||Kt.morphTargetsCount!==Fe)&&(ce=!0):(ce=!0,Kt.__version=G.version);let Fn=Kt.currentProgram;ce===!0&&(Fn=Qe(G,D,k));let Zi=!1,xn=!1,li=!1;const Ye=Fn.getUniforms(),Gn=Kt.uniforms;if(et.useProgram(Fn.program)&&(Zi=!0,xn=!0,li=!0),G.id!==b&&(b=G.id,xn=!0),Zi||S!==w){et.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ye.setValue(I,"projectionMatrix",w.projectionMatrix),Ye.setValue(I,"viewMatrix",w.matrixWorldInverse);const tn=Ye.map.cameraPosition;tn!==void 0&&tn.setValue(I,Rt.setFromMatrixPosition(w.matrixWorld)),J.logarithmicDepthBuffer&&Ye.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ye.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,xn=!0,li=!0)}if(k.isSkinnedMesh){Ye.setOptional(I,k,"bindMatrix"),Ye.setOptional(I,k,"bindMatrixInverse");const Cn=k.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Ye.setValue(I,"boneTexture",Cn.boneTexture,xt))}k.isBatchedMesh&&(Ye.setOptional(I,k,"batchingTexture"),Ye.setValue(I,"batchingTexture",k._matricesTexture,xt),Ye.setOptional(I,k,"batchingIdTexture"),Ye.setValue(I,"batchingIdTexture",k._indirectTexture,xt),Ye.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&Ye.setValue(I,"batchingColorTexture",k._colorsTexture,xt));const Vn=O.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&ut.update(k,O,Fn),(xn||Kt.receiveShadow!==k.receiveShadow)&&(Kt.receiveShadow=k.receiveShadow,Ye.setValue(I,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Gn.envMap.value=wt,Gn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&D.environment!==null&&(Gn.envMapIntensity.value=D.environmentIntensity),xn&&(Ye.setValue(I,"toneMappingExposure",x.toneMappingExposure),Kt.needsLights&&vn(Gn,li),at&&G.fog===!0&&V.refreshFogUniforms(Gn,at),V.refreshMaterialUniforms(Gn,G,H,nt,p.state.transmissionRenderTarget[w.id]),ra.upload(I,sn(Kt),Gn,xt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ra.upload(I,sn(Kt),Gn,xt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ye.setValue(I,"center",k.center),Ye.setValue(I,"modelViewMatrix",k.modelViewMatrix),Ye.setValue(I,"normalMatrix",k.normalMatrix),Ye.setValue(I,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Cn=G.uniformsGroups;for(let tn=0,Mi=Cn.length;tn<Mi;tn++){const yi=Cn[tn];oe.update(yi,Fn),oe.bind(yi,Fn)}}return Fn}function vn(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function qe(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,D,O){const G=lt.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),lt.get(w.texture).__webglTexture=D,lt.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:O,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){const O=lt.get(w);O.__webglFramebuffer=D,O.__useDefaultFramebuffer=D===void 0};const Rn=I.createFramebuffer();this.setRenderTarget=function(w,D=0,O=0){P=w,A=D,C=O;let G=!0,k=null,at=!1,ct=!1;if(w){const wt=lt.get(w);if(wt.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(I.FRAMEBUFFER,null),G=!1;else if(wt.__webglFramebuffer===void 0)xt.setupRenderTarget(w);else if(wt.__hasExternalTextures)xt.rebindTextures(w,lt.get(w.texture).__webglTexture,lt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ft=w.depthTexture;if(wt.__boundDepthTexture!==Ft){if(Ft!==null&&lt.has(Ft)&&(w.width!==Ft.image.width||w.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(w)}}const Ht=w.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(ct=!0);const Jt=lt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Jt[D])?k=Jt[D][O]:k=Jt[D],at=!0):w.samples>0&&xt.useMultisampledRTT(w)===!1?k=lt.get(w).__webglMultisampledFramebuffer:Array.isArray(Jt)?k=Jt[O]:k=Jt,L.copy(w.viewport),F.copy(w.scissor),z=w.scissorTest}else L.copy(Ct).multiplyScalar(H).floor(),F.copy($t).multiplyScalar(H).floor(),z=le;if(O!==0&&(k=Rn),et.bindFramebuffer(I.FRAMEBUFFER,k)&&G&&et.drawBuffers(w,k),et.viewport(L),et.scissor(F),et.setScissorTest(z),at){const wt=lt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+D,wt.__webglTexture,O)}else if(ct){const wt=D;for(let Ht=0;Ht<w.textures.length;Ht++){const Jt=lt.get(w.textures[Ht]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ht,Jt.__webglTexture,O,wt)}}else if(w!==null&&O!==0){const wt=lt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,wt.__webglTexture,O)}b=-1},this.readRenderTargetPixels=function(w,D,O,G,k,at,ct,St=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ct!==void 0&&(wt=wt[ct]),wt){et.bindFramebuffer(I.FRAMEBUFFER,wt);try{const Ht=w.textures[St],Jt=Ht.format,Ft=Ht.type;if(!J.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-G&&O>=0&&O<=w.height-k&&(w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+St),I.readPixels(D,O,G,k,Vt.convert(Jt),Vt.convert(Ft),at))}finally{const Ht=P!==null?lt.get(P).__webglFramebuffer:null;et.bindFramebuffer(I.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,D,O,G,k,at,ct,St=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ct!==void 0&&(wt=wt[ct]),wt)if(D>=0&&D<=w.width-G&&O>=0&&O<=w.height-k){et.bindFramebuffer(I.FRAMEBUFFER,wt);const Ht=w.textures[St],Jt=Ht.format,Ft=Ht.type;if(!J.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const se=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,se),I.bufferData(I.PIXEL_PACK_BUFFER,at.byteLength,I.STREAM_READ),w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+St),I.readPixels(D,O,G,k,Vt.convert(Jt),Vt.convert(Ft),0);const Te=P!==null?lt.get(P).__webglFramebuffer:null;et.bindFramebuffer(I.FRAMEBUFFER,Te);const $e=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await yp(I,$e,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,se),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,at),I.deleteBuffer(se),I.deleteSync($e),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,O=0){const G=Math.pow(2,-O),k=Math.floor(w.image.width*G),at=Math.floor(w.image.height*G),ct=D!==null?D.x:0,St=D!==null?D.y:0;xt.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,O,0,0,ct,St,k,at),et.unbindTexture()};const qn=I.createFramebuffer(),an=I.createFramebuffer();this.copyTextureToTexture=function(w,D,O=null,G=null,k=0,at=null){at===null&&(k!==0?(no("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=k,k=0):at=0);let ct,St,wt,Ht,Jt,Ft,se,Te,$e;const Le=w.isCompressedTexture?w.mipmaps[at]:w.image;if(O!==null)ct=O.max.x-O.min.x,St=O.max.y-O.min.y,wt=O.isBox3?O.max.z-O.min.z:1,Ht=O.min.x,Jt=O.min.y,Ft=O.isBox3?O.min.z:0;else{const Vn=Math.pow(2,-k);ct=Math.floor(Le.width*Vn),St=Math.floor(Le.height*Vn),w.isDataArrayTexture?wt=Le.depth:w.isData3DTexture?wt=Math.floor(Le.depth*Vn):wt=1,Ht=0,Jt=0,Ft=0}G!==null?(se=G.x,Te=G.y,$e=G.z):(se=0,Te=0,$e=0);const Fe=Vt.convert(D.format),Kt=Vt.convert(D.type);let ze;D.isData3DTexture?(xt.setTexture3D(D,0),ze=I.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(xt.setTexture2DArray(D,0),ze=I.TEXTURE_2D_ARRAY):(xt.setTexture2D(D,0),ze=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,D.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,D.unpackAlignment);const ce=I.getParameter(I.UNPACK_ROW_LENGTH),Fn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Zi=I.getParameter(I.UNPACK_SKIP_PIXELS),xn=I.getParameter(I.UNPACK_SKIP_ROWS),li=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Le.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Le.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ht),I.pixelStorei(I.UNPACK_SKIP_ROWS,Jt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ft);const Ye=w.isDataArrayTexture||w.isData3DTexture,Gn=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){const Vn=lt.get(w),Cn=lt.get(D),tn=lt.get(Vn.__renderTarget),Mi=lt.get(Cn.__renderTarget);et.bindFramebuffer(I.READ_FRAMEBUFFER,tn.__webglFramebuffer),et.bindFramebuffer(I.DRAW_FRAMEBUFFER,Mi.__webglFramebuffer);for(let yi=0;yi<wt;yi++)Ye&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(w).__webglTexture,k,Ft+yi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.get(D).__webglTexture,at,$e+yi)),I.blitFramebuffer(Ht,Jt,ct,St,se,Te,ct,St,I.DEPTH_BUFFER_BIT,I.NEAREST);et.bindFramebuffer(I.READ_FRAMEBUFFER,null),et.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||lt.has(w)){const Vn=lt.get(w),Cn=lt.get(D);et.bindFramebuffer(I.READ_FRAMEBUFFER,qn),et.bindFramebuffer(I.DRAW_FRAMEBUFFER,an);for(let tn=0;tn<wt;tn++)Ye?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Vn.__webglTexture,k,Ft+tn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Vn.__webglTexture,k),Gn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Cn.__webglTexture,at,$e+tn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Cn.__webglTexture,at),k!==0?I.blitFramebuffer(Ht,Jt,ct,St,se,Te,ct,St,I.COLOR_BUFFER_BIT,I.NEAREST):Gn?I.copyTexSubImage3D(ze,at,se,Te,$e+tn,Ht,Jt,ct,St):I.copyTexSubImage2D(ze,at,se,Te,Ht,Jt,ct,St);et.bindFramebuffer(I.READ_FRAMEBUFFER,null),et.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Gn?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(ze,at,se,Te,$e,ct,St,wt,Fe,Kt,Le.data):D.isCompressedArrayTexture?I.compressedTexSubImage3D(ze,at,se,Te,$e,ct,St,wt,Fe,Le.data):I.texSubImage3D(ze,at,se,Te,$e,ct,St,wt,Fe,Kt,Le):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,at,se,Te,ct,St,Fe,Kt,Le.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,at,se,Te,Le.width,Le.height,Fe,Le.data):I.texSubImage2D(I.TEXTURE_2D,at,se,Te,ct,St,Fe,Kt,Le);I.pixelStorei(I.UNPACK_ROW_LENGTH,ce),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Fn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Zi),I.pixelStorei(I.UNPACK_SKIP_ROWS,xn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,li),at===0&&D.generateMipmaps&&I.generateMipmap(ze),et.unbindTexture()},this.initRenderTarget=function(w){lt.get(w).__webglFramebuffer===void 0&&xt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?xt.setTextureCube(w,0):w.isData3DTexture?xt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?xt.setTexture2DArray(w,0):xt.setTexture2D(w,0),et.unbindTexture()},this.resetState=function(){A=0,C=0,P=null,et.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}}const oa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class wr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const bx=new jc(-1,1,1,-1,0,1);class wx extends Ie{constructor(){super(),this.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ie([0,2,0,0,2,0],2))}}const Tx=new wx;class Qc{constructor(t){this._mesh=new tt(Tx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,bx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class uf extends wr{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof En?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=xr.clone(t.uniforms),this.material=new En({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Qc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Gu extends wr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Ex extends wr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Ax{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Q);this._width=n.width,this._height=n.height,e=new ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ii}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uf(oa),this.copyPass.material.blending=qi,this.clock=new sf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Gu!==void 0&&(o instanceof Gu?n=!0:o instanceof Ex&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Rx extends wr{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new kt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const Cx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new kt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class yr extends wr{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Q(t.x,t.y):new Q(256,256),this.clearColor=new kt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ti(r,o,{type:Ii}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new ti(r,o,{type:Ii});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new ti(r,o,{type:Ii});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=Cx;this.highPassUniforms=xr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new En({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Q(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=xr.clone(oa.uniforms),this.blendMaterial=new En({uniforms:this.copyUniforms,vertexShader:oa.vertexShader,fragmentShader:oa.fragmentShader,blending:Ki,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new kt,this._oldClearAlpha=1,this._basic=new Oe,this._fsQuad=new Qc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Q(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=yr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=yr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new En({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Q(.5,.5)},direction:{value:new Q(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new En({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}yr.BlurDirectionX=new Q(1,0);yr.BlurDirectionY=new Q(0,1);const qo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Px extends wr{constructor(){super(),this.uniforms=xr.clone(qo.uniforms),this.material=new D0({name:qo.name,uniforms:this.uniforms,vertexShader:qo.vertexShader,fragmentShader:qo.fragmentShader}),this._fsQuad=new Qc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Re.getTransfer(this._outputColorSpace)===ke&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_d?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Md?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ma?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wd?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Sd&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Wn=Math.PI*2;function rt(s,t,e){return s<t?t:s>e?e:s}function Ei(s,t,e){return s+(t-s)*e}function Yo(s,t,e){const n=rt((e-s)/(t-s||1),0,1);return n*n*(3-2*n)}function Ze(s,t,e,n){return t+(s-t)*Math.exp(-e*n)}function Ix(s){for(;s>Math.PI;)s-=Wn;for(;s<-Math.PI;)s+=Wn;return s}function Lx(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Dx(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}class Nn{next;constructor(t){this.next=Lx(typeof t=="string"?Dx(t):t)}n(){return this.next()}range(t,e){return t+this.next()*(e-t)}int(t,e){return Math.floor(this.range(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)%t.length]}chance(t){return this.next()<t}sign(){return this.next()<.5?-1:1}shuffle(t){for(let e=t.length-1;e>0;e--){const n=Math.floor(this.next()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}}function Vu(s,t){return Math.sin(s*1.37+t*2.11)*.5+Math.sin(s*3.91-t*1.73)*.25+Math.sin(s*8.13+t*7.27)*.125}const df="streetline.settings.v1",Sl={quality:"high",volume:.8,muted:!1,carId:"vela",paint:2,timeOfDay:18.7,weather:"clear",camera:"chase",cycle:!0,units:"kmh",showHints:!0},Xt=Ux();function Ux(){try{const s=localStorage.getItem(df);if(!s)return{...Sl};const t=JSON.parse(s);return{...Sl,...t}}catch{return{...Sl}}}function Hi(){try{localStorage.setItem(df,JSON.stringify(Xt))}catch{}}function bl(s){const t=Math.min(window.devicePixelRatio||1,2);return s==="low"?Math.min(1,t)*.85:Math.min(s==="medium"?1.25:1.6,t)}function Nx(s){return s==="low"?0:s==="medium"?1024:2048}function Xi(s){const t=Math.floor(s)%24,e=Math.floor((s-Math.floor(s))*60);return`${t.toString().padStart(2,"0")}:${e.toString().padStart(2,"0")}`}function yc(s){return s==="high"?"HIGH":s==="medium"?"MEDIUM":"LOW"}const Fx={uniforms:{tDiffuse:{value:null},vignette:{value:.35},grain:{value:.035},time:{value:0},saturation:{value:1.12},lift:{value:new E(.004,.006,.012)}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float vignette;
    uniform float grain;
    uniform float time;
    uniform float saturation;
    uniform vec3 lift;
    varying vec2 vUv;
    float rand(vec2 co) {
      return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
    }
    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      // gentle filmic grade: cool shadows, warm highlights
      vec3 c = color.rgb;
      float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(luma), c, saturation);
      // deepen the mids just enough to stop the skyline reading as white haze
      c = c * (1.03 - 0.1 * smoothstep(0.35, 0.95, luma));
      c += lift * (1.0 - smoothstep(0.0, 0.55, luma));
      c *= mix(vec3(0.98, 0.99, 1.02), vec3(1.03, 1.0, 0.97), smoothstep(0.2, 1.0, luma));
      // vignette
      vec2 d = vUv - 0.5;
      float vig = smoothstep(0.92, 0.28, length(d) * 1.42);
      c *= mix(1.0 - vignette, 1.0, vig);
      // fine grain
      float g = rand(vUv * vec2(1920.0, 1080.0) + time * 17.0) - 0.5;
      c += g * grain * (0.35 + 0.65 * (1.0 - luma));
      gl_FragColor = vec4(max(c, 0.0), color.a);
    }
  `};class kx{renderer;scene=new Vc;camera;composer;bloom;grade;renderPass;outputPass;rt;quality="high";width=1;height=1;bloomStrength=.3;exposure=1;constructor(t){this.renderer=new hf({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!0}),this.renderer.outputColorSpace=Je,this.renderer.toneMapping=Ma,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Pc,this.renderer.info.autoReset=!1,this.camera=new Dn(62,1,.25,9e3),this.camera.position.set(0,2,10),this.scene.fog=new Gc(10335951,75e-5),this.width=window.innerWidth,this.height=window.innerHeight,this.renderer.setPixelRatio(bl(this.quality)),this.renderer.setSize(this.width,this.height,!1),this.rt=new ti(this.width,this.height,{type:Ii,samples:4,colorSpace:Us}),this.composer=new Ax(this.renderer,this.rt),this.composer.setPixelRatio(bl(this.quality)),this.composer.setSize(this.width,this.height),this.renderPass=new Rx(this.scene,this.camera),this.bloom=new yr(new Q(this.width,this.height),.3,.55,.95),this.grade=new uf(Fx),this.outputPass=new Px,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloom),this.composer.addPass(this.grade),this.composer.addPass(this.outputPass),window.addEventListener("resize",()=>this.resize()),this.resize()}setQuality(t){this.quality=t;const e=bl(t);this.renderer.setPixelRatio(e),this.renderer.setSize(this.width,this.height,!1),this.composer.setPixelRatio(e),this.composer.setSize(this.width,this.height),this.bloom.enabled=t!=="low",this.bloom.strength=t==="high"?this.bloomStrength:this.bloomStrength*.8,this.grade.uniforms.grain.value=t==="low"?0:.035,this.renderer.shadowMap.enabled=t!=="low",this.renderer.shadowMap.needsUpdate=!0}setShadowSize(t){const e=Nx(this.quality);if(e===0){t.castShadow=!1;return}t.castShadow=!0,t.shadow.mapSize.x!==e&&(t.shadow.mapSize.set(e,e),t.shadow.map?.dispose(),t.shadow.map=null)}resize(){this.width=window.innerWidth,this.height=window.innerHeight,this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.renderer.setSize(this.width,this.height,!1),this.composer.setSize(this.width,this.height),this.bloom.setSize(this.width,this.height)}render(t,e){this.renderer.info.reset(),this.grade.uniforms.time.value=e,this.composer.render(t)}setBloom(t){this.bloomStrength=t,this.bloom.strength=this.quality==="low"?0:t}}const Ox=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab","KeyW","KeyA","KeyS","KeyD"]);class Bx{keys=new Set;pressed=new Set;released=new Set;canvas;touch={left:0,right:0,gas:0,brake:0,handbrake:0,active:!1};mouse={x:0,y:0,nx:0,ny:0,down:!1,dx:0,dy:0,wheel:0};look={dx:0,dy:0};gamepadIndex=null;usingGamepad=!1;steerSmooth=0;lastPadButtons=[];constructor(t){this.canvas=t,window.addEventListener("keydown",this.onKeyDown,{capture:!0}),window.addEventListener("keyup",this.onKeyUp,{capture:!0}),window.addEventListener("blur",()=>this.keys.clear()),t.addEventListener("mousedown",e=>{this.mouse.down=!0,this.mouse.x=e.clientX,this.mouse.y=e.clientY}),window.addEventListener("mouseup",()=>this.mouse.down=!1),window.addEventListener("mousemove",e=>{const n=t.getBoundingClientRect();this.mouse.nx=(e.clientX-n.left)/n.width*2-1,this.mouse.ny=(e.clientY-n.top)/n.height*2-1,this.mouse.dx+=e.movementX||0,this.mouse.dy+=e.movementY||0,this.mouse.down&&(this.look.dx+=e.movementX||0,this.look.dy+=e.movementY||0),this.mouse.x=e.clientX,this.mouse.y=e.clientY}),t.addEventListener("wheel",e=>{this.mouse.wheel+=Math.sign(e.deltaY)},{passive:!0}),window.addEventListener("gamepadconnected",e=>{this.gamepadIndex=e.gamepad.index,this.usingGamepad=!0}),window.addEventListener("gamepaddisconnected",()=>{this.gamepadIndex=null})}onKeyDown=t=>{Ox.has(t.code)&&!(t.target instanceof HTMLInputElement)&&t.preventDefault(),!t.repeat&&(this.keys.add(t.code),this.pressed.add(t.code),!(t.target instanceof HTMLInputElement)&&(t.code.startsWith("Arrow")||t.code==="Tab"||t.code==="Space")&&t.preventDefault())};onKeyUp=t=>{this.keys.delete(t.code),this.released.add(t.code)};isDown(t){return this.keys.has(t)}justPressed(t){return this.pressed.has(t)}justReleased(t){return this.released.has(t)}get analogSteer(){return rt(this.steerSmooth,-1,1)}get lookAxis(){const t=this.pad();if(!t)return{x:0,y:0};const e=n=>Math.abs(n)<.14?0:(n-Math.sign(n)*.14)/.86;return{x:rt(e(t.axes[2]??0),-1,1),y:rt(e(t.axes[3]??0),-1,1)}}consumeLook(){const t={dx:this.look.dx,dy:this.look.dy};return this.look.dx=0,this.look.dy=0,t}clearLook(){this.look.dx=0,this.look.dy=0}pad(){return this.gamepadIndex===null?null:(navigator.getGamepads?navigator.getGamepads():[])[this.gamepadIndex]||null}update(t){let e=0,n=0,i=0,r=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(e+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(n+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(i+=1),this.keys.has("Space")&&(r=1),this.touch.active&&(e+=this.touch.right-this.touch.left,n=Math.max(n,this.touch.gas),i=Math.max(i,this.touch.brake),r=Math.max(r,this.touch.handbrake));const o=this.pad();if(o){const l=o.axes[0]??0;Math.abs(l)>.12&&(e=rt(l*1.18,-1,1),this.usingGamepad=!0);const h=o.buttons[7]?.value??0,u=o.buttons[6]?.value??0;h>.04&&(n=Math.max(n,h),this.usingGamepad=!0),u>.04&&(i=Math.max(i,u),this.usingGamepad=!0),o.buttons[0]?.pressed&&(r=1),o.buttons[2]?.pressed&&!this.lastPadButtons[2]&&this.pressed.add("KeyC"),o.buttons[3]?.pressed&&!this.lastPadButtons[3]&&this.pressed.add("KeyH"),o.buttons[9]?.pressed&&!this.lastPadButtons[9]&&this.pressed.add("Escape"),o.buttons[1]?.pressed&&!this.lastPadButtons[1]&&this.pressed.add("KeyR"),o.buttons[12]?.pressed&&!this.lastPadButtons[12]&&this.pressed.add("BracketLeft"),o.buttons[13]?.pressed&&!this.lastPadButtons[13]&&this.pressed.add("BracketRight"),this.lastPadButtons=o.buttons.map(f=>f.pressed)}const a=rt(e,-1,1),c=a===0?7.5:5.5;this.steerSmooth+=(a-this.steerSmooth)*Math.min(1,c*t),Math.abs(this.steerSmooth)<.001&&(this.steerSmooth=0),this.driveState.throttle=rt(n,0,1),this.driveState.brake=rt(i,0,1),this.driveState.handbrake=rt(r,0,1),this.driveState.steer=rt(this.steerSmooth,-1,1),Math.abs(this.mouse.dx)+Math.abs(this.mouse.dy)>2&&(this.usingGamepad=!1),this.mouse.down||(this.look.dx=0,this.look.dy=0)}driveState={throttle:0,brake:0,steer:0,handbrake:0};endFrame(){this.pressed.clear(),this.released.clear(),this.mouse.dx=0,this.mouse.dy=0,this.mouse.wheel=0}rumble(t,e,n){const i=this.pad();if(!i)return;const r=i.vibrationActuator;r?.playEffect&&r.playEffect("dual-rumble",{startDelay:0,duration:n,weakMagnitude:e,strongMagnitude:t}).catch(()=>{})}}function Zr(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Ie;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Hu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let m=0;m<o[h].length;++m)d.push(o[h][m][f]);const g=Hu(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Hu(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new He(o,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const m=h.getComponent(f,g);a.setComponent(f+u,g,m)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const $o=new kt;function Tr(s,t,e=0){const n=s.attributes.position.count;$o.set(t);const i=new Float32Array(n*3);for(let r=0;r<n;r++){let o=0;e&&(o=(Math.random()-.5)*e),i[r*3]=Math.max(0,$o.r+o),i[r*3+1]=Math.max(0,$o.g+o),i[r*3+2]=Math.max(0,$o.b+o)}return s.setAttribute("color",new He(i,3)),s}function aa(s,t=14,e=0,n=0){const i=s.attributes.position,r=s.attributes.normal,o=s.attributes.uv;for(let a=0;a<i.count;a++){const c=Math.abs(r.getX(a)),l=Math.abs(r.getY(a)),h=Math.abs(r.getZ(a));let u,f;l>=c&&l>=h?(u=i.getX(a),f=i.getZ(a)):c>=h?(u=i.getZ(a),f=i.getY(a)):(u=i.getX(a),f=i.getY(a)),o.setXY(a,u/t+e,f/t+n)}return o.needsUpdate=!0,s}function Wt(s,t,e,n,i,r,o={}){const a=new nn(s,t,e);return o.rotY&&a.rotateY(o.rotY),o.rotX&&a.rotateX(o.rotX),o.rotZ&&a.rotateZ(o.rotZ),a.translate(n,i,r),o.skipUV||aa(a,o.uvPeriod??14,o.uvOffset??0,0),Tr(a,o.color??16777215,o.jitter??0),a}function Hn(s,t,e,n,i,r={}){const o=new hn(s,t);if(o.rotateX(-Math.PI/2),r.rotY&&o.rotateY(r.rotY),o.translate(e,n,i),!r.skipUV){const a=o.attributes.uv;for(let c=0;c<a.count;c++)a.setXY(c,a.getX(c)*(s/8),a.getY(c)*(t/8))}return Tr(o,r.color??16777215),o}function ls(s,t,e,n,i,r=0,o=16777215){const a=new hn(s,t);return r&&a.rotateY(r),a.translate(e,n,i),Tr(a,o),a}function je(s,t,e,n,i,r,o,a,c=0,l=0){const h=new Me(s,t,e,n,1);return c&&h.rotateX(c),l&&h.rotateZ(l),h.translate(i,r,o),Tr(h,a),h}function ff(s,t,e,n,i,r,o,a=4){const c=s/2,l=e/2,h=[-c,0,-l,0,t,-l,0,t,l,-c,0,-l,0,t,l,-c,0,l,0,t,-l,c,0,-l,c,0,l,0,t,-l,c,0,l,0,t,l,-c,0,l,0,t,l,c,0,l,c,0,-l,0,t,-l,-c,0,-l],u=new Ie;u.setAttribute("position",new ie(h,3)),u.computeVertexNormals();const f=u.attributes.position,d=new Float32Array(f.count/3*2);for(let m=0;m<f.count;m+=3)d[m/3*2]=(f.getX(m)+f.getZ(m))/(a*4),d[m/3*2+1]=f.getY(m)/a;const g=new Float32Array(f.count*2);for(let m=0;m<f.count;m++)g[m*2]=(f.getX(m)+f.getZ(m))/(a*4),g[m*2+1]=(f.getY(m)+f.getZ(m))/(a*4);return u.setAttribute("uv",new He(g,2)),u.translate(n,i,r),Tr(u,o),u}function Zn(s){const t=s.map(o=>{if(!o.attributes.uv){const a=o.attributes.position.count;o.setAttribute("uv",new He(new Float32Array(a*2),2))}o.attributes.color||Tr(o,16777215);for(const a of Object.keys(o.attributes))a!=="position"&&a!=="normal"&&a!=="uv"&&a!=="color"&&o.deleteAttribute(a);return o.clearGroups(),o}),e=t.some(o=>o.index!==null),n=t.some(o=>o.index===null),i=e&&n?t.map(o=>o.index?o.toNonIndexed():o):t,r=Zr(i,!1);if(!r)throw new Error("geometry merge failed");return r.computeBoundingSphere(),r}function mn(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function rn(s,t=1,e=1,n=!0){const i=new xi(s);return i.wrapS=fs,i.wrapT=fs,i.repeat.set(t,e),i.anisotropy=4,n&&(i.colorSpace=Je),i.needsUpdate=!0,i}function lo(s,t,e,n,i,r,o=!0){for(let a=0;a<n;a++){const c=i.range(0,t),l=i.range(0,e),h=i.range(.5,2.2),u=Math.floor(i.range(40,200));s.fillStyle=o?`rgba(${u},${u},${u},${r})`:`rgba(0,0,0,${r})`,s.fillRect(c,l,h,h)}}const ue={},jr=[],ga=[];function zx(){const s=mn(512,512),t=s.getContext("2d"),e=new Nn("asphalt");t.fillStyle="#2b2c2e",t.fillRect(0,0,512,512),lo(t,512,512,9e3,e,.16);for(let n=0;n<14;n++){t.strokeStyle=`rgba(18,18,20,${e.range(.12,.4)})`,t.lineWidth=e.range(1,4),t.beginPath();let i=e.range(0,512),r=e.range(0,512);t.moveTo(i,r);for(let o=0;o<4;o++)i+=e.range(-80,80),r+=e.range(-80,80),t.lineTo(i,r);t.stroke()}return s}function Wu(){const s=mn(256,256),t=s.getContext("2d"),e=new Nn("roughness");t.fillStyle="#b8b8b8",t.fillRect(0,0,256,256);for(let n=0;n<1400;n++){const i=Math.floor(e.range(140,235));t.fillStyle=`rgba(${i},${i},${i},0.5)`;const r=e.range(1,7);t.fillRect(e.range(0,256),e.range(0,256),r,r)}return s}function Gx(){const s=mn(512,512),t=s.getContext("2d"),e=new Nn("concrete");t.fillStyle="#8a8884",t.fillRect(0,0,512,512),lo(t,512,512,5e3,e,.1),t.strokeStyle="rgba(60,58,55,0.35)",t.lineWidth=2;for(let n=0;n<=512;n+=128)t.beginPath(),t.moveTo(n,0),t.lineTo(n,512),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(512,n),t.stroke();return s}function Xu(){const s=mn(256,256),t=s.getContext("2d"),e=new Nn("grass");t.fillStyle="#41552e",t.fillRect(0,0,256,256);for(let n=0;n<6e3;n++){const i=Math.floor(e.range(50,110));t.fillStyle=`rgba(${Math.floor(i*.6)},${i},${Math.floor(i*.4)},0.35)`,t.fillRect(e.range(0,256),e.range(0,256),e.range(1,3),e.range(1,4))}return s}function Vx(){const s=mn(256,256),t=s.getContext("2d"),e=new Nn("sand");t.fillStyle="#c8b190",t.fillRect(0,0,256,256),lo(t,256,256,5e3,e,.2,!1);for(let n=0;n<400;n++){t.strokeStyle=`rgba(120,100,70,${e.range(.03,.1)})`,t.lineWidth=e.range(1,4),t.beginPath();const i=e.range(0,256);t.moveTo(0,i),t.bezierCurveTo(80,i+e.range(-12,12),170,i+e.range(-12,12),256,i),t.stroke()}return s}function Hx(){const s=mn(512,512),t=s.getContext("2d"),e=new Nn("patio");t.fillStyle="#7d7a74",t.fillRect(0,0,512,512);const n=64;for(let i=0;i<512;i+=n)for(let r=0;r<512;r+=n){const o=Math.floor(e.range(105,135));t.fillStyle=`rgb(${o},${o-2},${o-6})`,t.fillRect(r+2,i+2,n-4,n-4)}return lo(t,512,512,2e3,e,.08),s}function qu(s){const t=mn(512,512),e=t.getContext("2d"),n=new Nn(s?"lit-concrete":"facade-concrete");if(s)e.fillStyle="#000000",e.fillRect(0,0,512,512);else{e.fillStyle="#6f6d6b",e.fillRect(0,0,512,512),lo(e,512,512,3e3,n,.06);for(let o=0;o<512;o+=128)e.fillStyle="rgba(55,52,50,0.5)",e.fillRect(0,o+112,512,10),e.fillStyle="rgba(255,255,255,0.06)",e.fillRect(0,o+122,512,4)}const i=4,r=4;for(let o=0;o<r;o++)for(let a=0;a<i;a++){const c=a*128+24,l=o*128+20,h=80,u=82;if(s){if(!n.chance(.26))continue;const f=n.chance(.72),d=n.range(.35,1);e.fillStyle=f?`rgba(255,206,140,${d})`:`rgba(190,225,255,${d})`,e.fillRect(c,l,h,u),n.chance(.35)&&(e.fillStyle="rgba(0,0,0,0.55)",e.fillRect(c,l,h,n.range(12,55)))}else{const f=Math.floor(n.range(24,46)),d=e.createLinearGradient(c,l,c,l+u);d.addColorStop(0,`rgb(${f+12},${f+18},${f+24})`),d.addColorStop(.55,`rgb(${f},${f+4},${f+9})`),d.addColorStop(1,`rgb(${f-6},${f-3},${f})`),e.fillStyle=d,e.fillRect(c,l,h,u),e.strokeStyle="rgba(20,22,24,0.9)",e.lineWidth=3,e.strokeRect(c,l,h,u),e.fillStyle="rgba(255,255,255,0.1)",e.fillRect(c+4,l+4,h-8,3),e.fillStyle="rgba(120,118,112,0.6)",e.fillRect(c-5,l+u+2,h+10,5)}}if(!s){e.fillStyle="rgba(100,98,94,0.5)";for(let o=0;o<512;o+=128)e.fillRect(o+4,0,6,512)}return t}function Yu(s){const t=mn(512,512),e=t.getContext("2d"),n=new Nn(s?"lit-glass":"facade-glass");if(s)e.fillStyle="#000000",e.fillRect(0,0,512,512);else{const i=e.createLinearGradient(0,0,512,512);i.addColorStop(0,"#1a2830"),i.addColorStop(.5,"#243944"),i.addColorStop(1,"#132027"),e.fillStyle=i,e.fillRect(0,0,512,512);for(let r=0;r<512;r+=128)for(let o=0;o<512;o+=128){const a=n.range(-14,14);e.fillStyle=`rgba(${90+a},${140+a},${160+a},0.12)`,e.fillRect(o+4,r+4,120,120)}}for(let i=0;i<4;i++)for(let r=0;r<4;r++){const o=r*128+6,a=i*128+8,c=116,l=108;if(s){if(!n.chance(.22))continue;const h=n.range(.2,.85);e.fillStyle=n.chance(.6)?`rgba(255,214,160,${h})`:`rgba(170,215,255,${h})`,e.fillRect(o,a,c,l)}e.strokeStyle=s?"rgba(0,0,0,1)":"rgba(8,14,18,0.85)",e.lineWidth=5,e.strokeRect(o-2,a-2,c+4,l+4)}if(!s){e.fillStyle="rgba(10,18,22,0.9)";for(let i=0;i<512;i+=128)e.fillRect(0,i+118,512,10);for(let i=0;i<512;i+=128)e.fillRect(i+120,0,8,512)}return t}function Wx(){const s=mn(256,256),t=s.getContext("2d");t.fillStyle="#6d4438",t.fillRect(0,0,256,256);const e=new Nn("brick"),n=32,i=16;for(let r=0;r<256;r+=i){const o=r/i%2===0?0:n/2;for(let a=-n;a<256+n;a+=n){const c=e.range(-12,12);t.fillStyle=`rgb(${112+c},${66+c},${54+c})`,t.fillRect(a+o+1,r+1,n-2,i-2)}}return s}function Xx(){const s=mn(256,256),t=s.getContext("2d"),e=new Nn("siding");t.fillStyle="#b9b3a4",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=16){const i=e.range(-8,8);t.fillStyle=`rgba(${185+i},${178+i},${160+i},0.5)`,t.fillRect(0,n,256,15),t.fillStyle="rgba(60,55,45,0.25)",t.fillRect(0,n+15,256,1)}return s}function qx(){const s=mn(256,256),t=s.getContext("2d"),e=new Nn("corrugated");t.fillStyle="#6a7378",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=16){const i=t.createLinearGradient(n,0,n+16,0);i.addColorStop(0,"rgba(255,255,255,0.16)"),i.addColorStop(.5,"rgba(0,0,0,0.18)"),i.addColorStop(1,"rgba(255,255,255,0.1)"),t.fillStyle=i,t.fillRect(n,0,16,256)}for(let n=0;n<300;n++)t.fillStyle=`rgba(120,70,40,${e.range(.02,.12)})`,t.fillRect(e.range(0,256),e.range(0,256),e.range(2,12),e.range(2,8));return s}function Yx(){const t=mn(256,256),e=t.getContext("2d"),n=e.createImageData(256,256),i=(r,o)=>Math.sin(r*.11+o*.07)*.55+Math.sin(r*.05-o*.17)*.35+Math.sin((r+o)*.29)*.12+Math.sin(r*.41-o*.23)*.06;for(let r=0;r<256;r++)for(let o=0;o<256;o++){const a=i(o+1,r)-i(o-1,r),c=i(o,r+1)-i(o,r-1),l=-a*3.4,h=-c*3.4,u=1,f=Math.hypot(l,h,u),d=(r*256+o)*4;n.data[d]=(l/f*.5+.5)*255,n.data[d+1]=(h/f*.5+.5)*255,n.data[d+2]=(u/f*.5+.5)*255,n.data[d+3]=255}return e.putImageData(n,0,0),t}function $x(){const s=mn(256,256),t=s.getContext("2d"),e=new Nn("roof");t.fillStyle="#5b4640",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=20)for(let i=0;i<256;i+=24){const r=e.range(-10,10);t.fillStyle=`rgb(${105+r},${74+r},${62+r})`,t.fillRect(i+n/20%2*12+1,n+1,22,18)}return s}function Kx(){const s=mn(512,256),t=s.getContext("2d");t.clearRect(0,0,512,256);const e=26;for(let n=0;n<e;n++){const i=80+n/e*350+Math.sin(n*2.3)*30,r=130+Math.sin(n*1.7)*34,o=36+Math.sin(n*3.1)*18+n%5*6,a=t.createRadialGradient(i,r,0,i,r,o);a.addColorStop(0,"rgba(255,255,255,0.42)"),a.addColorStop(.6,"rgba(255,255,255,0.2)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.beginPath(),t.arc(i,r,o,0,Math.PI*2),t.fill()}for(let n=0;n<20;n++){const i=90+n*17,r=150+Math.sin(n)*20,o=22+n%4*8,a=t.createRadialGradient(i,r,0,i,r,o);a.addColorStop(0,"rgba(235,234,230,0.3)"),a.addColorStop(1,"rgba(235,234,230,0)"),t.fillStyle=a,t.beginPath(),t.arc(i,r,o,0,Math.PI*2),t.fill()}return s}function Zx(){const s=mn(128,128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,0.85)"),e.addColorStop(.45,"rgba(255,255,255,0.42)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),s}function jx(){const s=mn(128,128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,0.75)"),e.addColorStop(.45,"rgba(255,255,255,0.2)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),s}function Jx(){const s=mn(32,128),t=s.getContext("2d"),e=t.createLinearGradient(16,0,16,128);return e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.35,"rgba(220,235,255,0.55)"),e.addColorStop(.7,"rgba(220,235,255,0.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(14,0,4,128),s}const Qx=["NOCTURNE","MOTEL","RAMEN","CHROME","VOLT","DINER","ARCADE","LIQUOR","GARAGE","SUNSET","NEON","MIDNIGHT","TACOS","CINEMA","RECORDS","OPEN 24H","PARADISE","VINYL","DRIVE-IN","KURO","BLVD","STREETLINE FM"],$u=["#ff4d8d","#4de2ff","#ffcf5a","#9dff6a","#ff7b3d","#c07bff","#ff5a5a"];function t_(){if(!jr.length)for(const s of Qx){const t=mn(512,128),e=t.getContext("2d");e.clearRect(0,0,512,128);const n=$u[jr.length%$u.length];e.fillStyle="#05070a",e.fillRect(0,0,512,128),e.strokeStyle=n,e.lineWidth=5,e.strokeRect(8,8,496,112),e.font='bold 58px "Arial Narrow", "Segoe UI", sans-serif',e.textAlign="center",e.textBaseline="middle",e.shadowColor=n,e.shadowBlur=22,e.fillStyle=n,e.fillText(s,256,70),e.shadowBlur=8,e.fillStyle="rgba(255,255,255,0.85)",e.fillText(s,256,68),jr.push(t)}}function e_(){if(ga.length)return;const s=[{name:"VOLTA",sub:"ELECTRIC MOTORS",a:"#0f2f3a",b:"#1ee0c0",fg:"#eafffb"},{name:"NOCTURNE",sub:"AFTER DARK, ALWAYS",a:"#170a2e",b:"#a04bff",fg:"#ffe6ff"},{name:"KURO",sub:"COFFEE & CARS",a:"#1b1410",b:"#ff8a3d",fg:"#fff4e8"},{name:"SKYLINE",sub:"AURELIA X9",a:"#2a0d0d",b:"#ff3d4f",fg:"#fff0f0"},{name:"DRIFT CLUB",sub:"FRIDAY NIGHTS · PIER 9",a:"#0a1a2e",b:"#42b6ff",fg:"#eaf7ff"},{name:"SUNSET FM",sub:"88.1 · THE SOUND OF THE CITY",a:"#2b1406",b:"#ffb03a",fg:"#fff6e0"},{name:"PALMS",sub:"HOTEL · BAR · POOL",a:"#052018",b:"#4dffb0",fg:"#e9fff7"},{name:"MOTORWORKS",sub:"PARTS · TUNING · SPEED",a:"#1c1c1e",b:"#ffd23d",fg:"#fffbe8"}];for(const t of s){const e=mn(512,256),n=e.getContext("2d"),i=n.createLinearGradient(0,0,512,256);i.addColorStop(0,t.a),i.addColorStop(1,t.b),n.fillStyle=i,n.fillRect(0,0,512,256),n.save(),n.globalAlpha=.18,n.strokeStyle="#ffffff",n.lineWidth=2;for(let r=-256;r<768;r+=26)n.beginPath(),n.moveTo(r,0),n.lineTo(r+256,256),n.stroke();n.restore(),n.fillStyle="rgba(0,0,0,0.35)",n.beginPath(),n.moveTo(0,256),n.lineTo(0,178),n.lineTo(120,140),n.lineTo(230,170),n.lineTo(360,118),n.lineTo(512,158),n.lineTo(512,256),n.fill(),n.fillStyle=t.fg,n.font='900 70px "Arial Black", "Segoe UI", sans-serif',n.textAlign="left",n.fillText(t.name,28,210),n.font='600 22px "Segoe UI", sans-serif',n.fillStyle="rgba(255,255,255,0.82)",n.fillText(t.sub,30,238),ga.push(e)}}function n_(){const s=rn(zx(),90,90);ue.asphalt=s,ue.asphaltRough=rn(Wu(),90,90,!1),ue.concrete=rn(Gx()),ue.grass=rn(Xu(),8,8),ue.sand=rn(Vx(),6,6),ue.patio=rn(Hx()),ue.facade=rn(qu(!1)),ue.facadeLit=rn(qu(!0)),ue.glassFacade=rn(Yu(!1)),ue.glassLit=rn(Yu(!0)),ue.brick=rn(Wx()),ue.siding=rn(Xx()),ue.corrugated=rn(qx()),ue.roofTiles=rn($x()),ue.metalRough=rn(Wu(),2,2,!1),ue.cloud=rn(Kx()),ue.smoke=rn(Zx()),ue.glow=rn(jx()),ue.rain=rn(Jx()),ue.palmLeaf=rn(Xu()),ue.waterNormal=rn(Yx(),1,1,!1),t_(),e_()}n_();function i_(s,t){const e=Math.floor((s+1e3)/400),n=Math.floor((t+1e3)/400);return`${e},${n}`}function _i(s,t,e){const n=i_(t,e);let i=s.get(n);return i||(i={concrete:[],glass:[],wall:[],metal:[],roof:[],neon:[],win:[]},s.set(n,i)),i}class s_{boxes=[];cell=26;grid=new Map;k(t,e){return(t+200)*400+(e+200)}add(t){const e=this.boxes.length;this.boxes.push(t);const n=Math.floor((t.x-t.hx)/this.cell),i=Math.floor((t.x+t.hx)/this.cell),r=Math.floor((t.z-t.hz)/this.cell),o=Math.floor((t.z+t.hz)/this.cell);for(let a=n;a<=i;a++)for(let c=r;c<=o;c++){const l=this.k(a,c);let h=this.grid.get(l);h||this.grid.set(l,h=[]),h.push(e)}}query(t,e,n,i){const r=Math.floor((t-n)/this.cell),o=Math.floor((t+n)/this.cell),a=Math.floor((e-n)/this.cell),c=Math.floor((e+n)/this.cell),l=new Set;for(let h=r;h<=o;h++)for(let u=a;u<=c;u++){const f=this.grid.get(this.k(h,u));if(f)for(const d of f)l.has(d)||(l.add(d),i(this.boxes[d]))}}resolveCar(t,e,n,i,r,o){let a=0,c=0,l=0;const h=Math.sin(n),u=Math.cos(n),f=Math.cos(n),d=-Math.sin(n),g=Math.hypot(i,r);return this.query(t,e,g+2,m=>{if(Math.abs(m.x-t)>m.hx+g||Math.abs(m.z-e)>m.hz+g)return;let v=1/0,p=0,_=0,M=1;const x=[[1,0],[0,1],[h,u],[f,d]];for(const[T,A]of x){const C=t*T+e*A,P=m.x*T+m.z*A,b=i*Math.abs(h*T+u*A)+r*Math.abs(f*T+d*A),S=m.hx*Math.abs(T)+m.hz*Math.abs(A),L=Math.abs(C-P),F=b+S-L;if(F<=0)return;F<v&&(v=F,p=T,_=A,M=C>=P?1:-1)}v!==1/0&&v>l&&(l=v,a=p*M,c=_*M)}),!a&&!c?null:{x:a*(l+.001),z:c*(l+.001),nx:a,nz:c,depth:l}}}const Ku=["#9aa2aa","#7f8b96","#b0b3b5","#8a7f72","#6c7a86","#9c9184","#a8adb2","#5f6b74","#8f9aa1"],Zu=["#a08268","#8c7768","#a79a88","#7d746a","#b09c83","#948975","#876b58"],r_=["#d3cabb","#bcc6bb","#d7c3ad","#aebac3","#d9cdb5","#c4b1a7","#c9c5b8","#b2b8ad"],o_=[16763256,16757854,16769200,16765066,16773584],ju=[16731533,5104383,16764762,10354538,12614655,16743229],Ju=[10165297,1851246,2829104,14210249,4156234,8018479,6052966,9186091];function Sc(s,t,e,n,i,r,o,a,c,l,h){const u=_i(s,t,e),f=Wt(n,a-o,r,t,(o+a)/2,e,{color:c,uvPeriod:14,uvOffset:h.pick([0,.25,.5,.75]),jitter:.015});(l?u.glass:u.concrete).push(f)}function a_(s,t,e,n,i,r,o,a){const c=s.rng,l=s.baseY,h=_i(s.chunks,t,e),u=r>95?3:r>48?2:1,f=u===3?[.48,.32,.2]:u===2?[.62,.38]:[1];let d=n,g=i,m=l,v=l+r,p=n,_=i;if(r>40&&c.chance(.55)){const P=n*1.18,b=i*1.18;Sc(s.chunks,t,e,P,7.5,b,l,l+8.5,a,o,c),h.roof.push(Wt(P+.5,.4,b+.5,t,l+8.6,e,{color:5000007,uvPeriod:6})),m=l+8.5,v=l+r+8.5,p=P,_=b}for(let P=0;P<u;P++){const b=(v-m)*(f[P]/f.slice(P).reduce((L,F)=>L+F,0)),S=m+b;Sc(s.chunks,t,e,d,b,g,m,S,a,o,c),h.roof.push(Wt(d+.5,.5,g+.5,t,S+.1,e,{color:3947838,uvPeriod:4})),m=S,d*=.82,g*=.82}s.colliders.add({x:t,z:e,hx:p/2,hz:_/2,h:r,kind:"building"});const M=v+.4,T=Math.min(d,g)*.42;if(h.roof.push(Wt(T,1.8+c.range(0,2.2),T*.8,t+c.range(-d*.15,d*.15),M+1,e+c.range(-g*.15,g*.15),{color:5527386,uvPeriod:4})),r>60){const P=c.range(6,20);h.roof.push(je(.08,.12,P,5,t,M+P/2,e,9409174)),h.neon.push(Wt(.3,.3,.3,t,M+P,e,{color:16726843}))}if(c.chance(.4)&&r>25&&r<90){const P=c.range(1.4,2.3);h.roof.push(je(P,P,3,10,t+d*.25,M+2.3,e-g*.2,7035464));for(let b=0;b<3;b++){const S=b/3*Math.PI*2;h.roof.push(je(.09,.09,1.4,4,t+d*.25+Math.cos(S)*P*.7,M+.7,e-g*.2+Math.sin(S)*P*.7,3881787))}}const A=ju[Math.floor((t+e+2e3)/17)%ju.length],C=r>45?.5:.18;if(c.chance(C)){const P=d*1.02,b=g*1.02;h.neon.push(Wt(P,.22,.22,t,v-1.4,e+b/2+.1,{color:A})),h.neon.push(Wt(P,.22,.22,t,v-1.4,e-b/2-.1,{color:A})),h.neon.push(Wt(.22,.22,b,t+P/2+.1,v-1.4,e,{color:A})),h.neon.push(Wt(.22,.22,b,t-P/2-.1,v-1.4,e,{color:A}))}pf(s,t,e,p*.96,_*.96,l),r>55&&s.signs.length<12&&c.chance(.35)&&l_(s,t,e,p,_,l+Math.min(.4*r,38)),r>30&&s.signs.length<26&&c.chance(.22)&&mf(s,t,e,p,_,l+6.2)}function pf(s,t,e,n,i,r,o){const a=s.rng,c=_i(s.chunks,t,e),l=a.pick(o_),h=[[0,i/2,0],[0,-i/2,Math.PI],[n/2,0,Math.PI/2],[-n/2,0,-Math.PI/2]];for(const[u,f,d]of h){const g=t+u,m=e+f,v=Math.abs(u)>.1?i*.86:n*.86;c.neon.push(Wt(v,2.3,.12,g+Math.sin(d)*.07,r+1.9,m+Math.cos(d)*.07,{color:a.chance(.5)?l:16773328,rotY:d})),c.roof.push(Wt(v+.8,.18,1.6,g+Math.sin(d)*.85,r+3.45,m+Math.cos(d)*.85,{color:a.chance(.5)?2237994:7023400,rotY:d})),c.roof.push(Wt(v+.9,.1,.1,g+Math.sin(d)*1.6,r+3.35,m+Math.cos(d)*1.6,{color:1382170,rotY:d}))}}function l_(s,t,e,n,i,r){const o=s.rng,a=o.int(0,3),c=.35;let l=t,h=e,u=0;a===0?(h=e+i/2+c,u=0):a===1?(h=e-i/2-c,u=Math.PI):a===2?(l=t+n/2+c,u=Math.PI/2):(l=t-n/2-c,u=-Math.PI/2),s.signs.push({x:l,y:r,z:h,rotY:u,width:21,height:10.5,kind:"billboard",index:o.int(0,7)}),_i(s.chunks,t,e).roof.push(Wt(22,11.5,.25,l+Math.sin(u)*-.2,r,h+Math.cos(u)*-.2,{color:1053204,rotY:u}))}function mf(s,t,e,n,i,r){const o=s.rng,a=o.int(0,3);let c=t,l=e,h=0;a===0?(l=e+i/2+.2,h=0):a===1?(l=e-i/2-.2,h=Math.PI):a===2?(c=t+n/2+.2,h=Math.PI/2):(c=t-n/2-.2,h=-Math.PI/2),s.signs.push({x:c,y:r,z:l,rotY:h,width:11,height:2.75,kind:"neon",index:o.int(0,22)})}function Qu(s,t,e,n,i,r,o,a){const c=s.rng,l=s.baseY,h=_i(s.chunks,t,e),u=Math.max(6,r),f=Math.max(2,Math.round(u/3.4)),d=f*3.3;if(o){h.wall.push(Wt(n,d,i,t,l+d/2,e,{color:a,uvPeriod:7,uvOffset:c.range(0,1),jitter:.02}));const m=Math.max(2,Math.floor((n-2)/3.2)),v=Math.max(2,Math.floor((i-2)/3.2));for(let p=0;p<f;p++){const _=l+1.75+p*3.3;for(let M=0;M<m;M++){const x=t-n/2+n/m*(M+.5);h.win.push(ls(Math.min(1.6,n/m-.9),1.5,x,_,e+i/2+.03,0,10470616)),h.win.push(ls(Math.min(1.6,n/m-.9),1.5,x,_,e-i/2-.03,Math.PI,10470616)),h.roof.push(Wt(Math.min(2,n/m-.5),.12,.22,x,_-1,e+i/2+.08,{color:14209216}))}for(let M=0;M<v;M++){const x=e-i/2+i/v*(M+.5);h.win.push(ls(Math.min(1.6,i/v-.9),1.5,t+n/2+.03,_,x,Math.PI/2,10470616)),h.win.push(ls(Math.min(1.6,i/v-.9),1.5,t-n/2-.03,_,x,-Math.PI/2,10470616))}}h.roof.push(Wt(n+.7,.5,i+.7,t,l+d+.2,e,{color:5325882,uvPeriod:5}))}else if(Sc(s.chunks,t,e,n,d,i,l,l+d,a,!1,c),h.roof.push(Wt(n+.6,.45,i+.6,t,l+d+.15,e,{color:4868165,uvPeriod:5})),c.chance(.5))for(let m=1;m<f;m+=2){const v=l+m*3.3;h.roof.push(Wt(n*.42,.14,1.1,t+n*.18,v,e+i/2+.55,{color:2303530})),h.roof.push(Wt(n*.42,.7,.06,t+n*.18,v+.4,e+i/2+1.05,{color:2303530}))}const g=l+d+.4;c.chance(.8)&&h.roof.push(Wt(c.range(1.2,2.6),.9,c.range(1.2,2.2),t+c.range(-n*.25,n*.25),g+.45,e+c.range(-i*.25,i*.25),{color:6974315})),c.chance(.35)&&h.roof.push(je(1.1,1.1,2.2,8,t-n*.22,g+1.1,e+i*.2,6246722)),pf(s,t,e,n,i,l),c.chance(.3)&&s.signs.length<26&&mf(s,t,e,n,i,l+5.2),s.colliders.add({x:t,z:e,hx:n/2,hz:i/2,h:d,kind:"building"})}function c_(s,t,e,n,i){const r=s.rng,o=s.baseY,a=_i(s.chunks,t,e),c=r.range(9,13),l=r.range(8,11),h=r.chance(.75)?2:1,u=h*3.1;a.wall.push(Wt(c,u,l,t,o+u/2,e,{color:i,uvPeriod:5,uvOffset:r.range(0,1),jitter:.02})),a.roof.push(Wt(c+.3,.35,l+.3,t,o+.17,e,{color:7301730}));const f=r.range(2.2,3.4);a.roof.push(ff(c+1,f,l+1,t,o+u,e,r.pick([4864565,4144964,5980981,4934213]))),r.chance(.6)&&a.wall.push(Wt(.9,2.4,.9,t+c*.28,o+u+f*.7,e-l*.2,{color:6965818,uvPeriod:2}));const d=[0,Math.PI,Math.PI/2,-Math.PI/2][n],g=Math.sin(d)*(c/2+.04),m=Math.cos(d)*(l/2+.04),v=t+g+Math.cos(d)*(c*.22),p=e+m-Math.sin(d)*(c*.22);a.roof.push(ls(1.1,2.2,v,o+1.1,p,d,2760988));const _=Math.min(1.4,c*.16);for(let M=0;M<h;M++){const x=o+1.8+M*3.1;for(const T of[-.27,.27]){const A=t+g+Math.cos(d)*(c*T),C=e+m-Math.sin(d)*(c*T);a.win.push(ls(_,1.35,A,x,C,d,11061982))}}for(let M=0;M<h;M++){const x=o+1.8+M*3.1;a.win.push(ls(1.1,1.3,t+c/2+.03,x,e,Math.PI/2,11061982)),a.win.push(ls(1.1,1.3,t-c/2-.03,x,e,-Math.PI/2,11061982))}a.roof.push(Wt(c*.5,.18,2.2,t+g+Math.cos(d)*0+Math.sin(d)*1.1,o+2.55,e+m+Math.cos(d)*1.1,{color:14209732,rotY:d}));for(const M of[-1,1])a.roof.push(je(.08,.08,2.4,5,t+g+Math.sin(d)*1.9+Math.cos(d)*(c*.22*M),o+1.35,e+m+Math.cos(d)*1.9-Math.sin(d)*(c*.22*M),15262420));if(a.roof.push(Wt(3.2,.04,6.5,t+Math.sin(d)*(l/2+5),o+.02,e+Math.cos(d)*(l/2+5),{color:5000527,rotY:d})),r.chance(.4)){const M=r.pick([14209730,9075298,14999766]);for(const x of[-1,1])a.roof.push(Wt(.14,.95,9,t+x*(c/2+2.6),o+.48,e,{color:M}))}s.colliders.add({x:t,z:e,hx:c/2,hz:l/2,h:u,kind:"building"})}function h_(s,t,e,n,i,r){const o=s.rng,a=s.baseY,c=_i(s.chunks,t,e),l=o.range(7,11);c.metal.push(Wt(n,l,i,t,a+l/2,e,{color:r,uvPeriod:8,uvOffset:o.range(0,1)})),c.roof.push(Wt(n+.4,.35,i+.4,t,a+l+.1,e,{color:5659485,uvPeriod:5}));for(let f=0;f<4;f++)c.roof.push(Wt(n*.14,.5,i*.8,t-n*.32+f*n*.21,a+l+.5,e,{color:7699584}));const h=Math.max(2,Math.floor(n/12));for(let f=0;f<h;f++){const d=t-n/2+n/h*(f+.5);c.roof.push(Wt(n/h-2,5.2,.18,d,a+2.6,e+i/2+.1,{color:3883076})),c.neon.push(Wt(n/h-2.6,.22,.1,d,a+5.35,e+i/2+.14,{color:16767392}))}s.signs.length<26&&s.signs.push({x:t,y:a+l+.5,z:e+i/2+.35,rotY:0,width:13,height:3.2,kind:"neon",index:o.int(0,22)}),s.colliders.add({x:t,z:e,hx:n/2,hz:i/2,h:l,kind:"building"});const u=o.int(3,7);for(let f=0;f<u;f++){const v=t+o.range(-n/2-12,n/2+12),p=e+o.range(-i/2-16,-i/2-10);if(Math.abs(v-t)<n/2+2&&Math.abs(p-e)<i/2+2)continue;const _=a+2.6/2+(o.chance(.3)?2.6:0),M=o.pick([9124399,3103339,7037489,4152378,7228011,Ju[f%Ju.length]]);c.metal.push(Wt(6.1,2.6,2.44,v,_,p,{color:M,uvPeriod:3,rotY:o.chance(.5)?Math.PI/2:0})),s.colliders.add({x:v,z:p,hx:o.chance(.5)?2.44/2:6.1/2,hz:o.chance(.5)?6.1/2:2.44/2,h:2.6,kind:"prop"})}if(o.chance(.5)){const f=o.range(3,5.5);for(let d=0;d<2;d++){const g=t+o.range(-n/2,n/2),m=e+o.range(-i/2,i/2);c.metal.push(je(f,f,8,14,g,a+4,m,10133664)),c.roof.push(je(f*.7,f,.6,14,g,a+8.3,m,9080976)),s.colliders.add({x:g,z:m,hx:f,hz:f,h:8,kind:"prop"})}}}function u_(s,t,e){const n=_i(s.chunks,t,e),i=s.baseY;n.roof.push(je(5.5,5.5,.5,20,t,i+.5,e,9406328));for(let r=0;r<8;r++){const o=r/8*Math.PI*2;n.roof.push(je(.16,.16,3.6,6,t+Math.cos(o)*5,i+2.4,e+Math.sin(o)*5,14209730))}n.roof.push(je(.4,7.2,2.6,16,t,i+5.4,e,5982782)),n.neon.push(je(.12,7.05,.12,16,t,i+4.15,e,16763256))}function d_(s,t,e,n,i,r){const o=_i(s,e,n),a=.15,c=1.85,l=4.5,h=new kt(r);o.metal.push(Wt(c,.72,l,e,a+.62,n,{color:h.getHex(),rotY:i})),o.metal.push(Wt(c*.88,.62,l*.5,e-Math.sin(i)*.18,a+1.28,n-Math.cos(i)*.18,{color:h.getHex(),rotY:i})),o.roof.push(Wt(c*.9,.32,l*.48,e-Math.sin(i)*.18,a+1.34,n-Math.cos(i)*.18,{color:2240570,rotY:i}));for(const f of[-1,1])for(const d of[-1,1]){const g=e+Math.cos(i)*f*(c/2-.05)+Math.sin(i)*d*(l*.31),m=n-Math.sin(i)*f*(c/2-.05)+Math.cos(i)*d*(l*.31);o.roof.push(je(.32,.32,.22,10,g,a+.32,m,1316118,0,Math.PI/2))}!(Math.abs(Math.sin(i))<.5)?t.add({x:e,z:n,hx:l/2,hz:c/2,h:1.4,kind:"prop"}):t.add({x:e,z:n,hx:c/2,hz:l/2,h:1.4,kind:"prop"})}const ne=140,qt=840,cn=10,Ke=13,jn=.13,or=855,Vr=918;class th{group=new ye;colliders=new s_;roadLines=[];period=ne;half=qt;roadHalf=cn;baseY=jn;blocks=[];spawns=[];platforms=[];signs=[];minimap;rng;chunks=new Map;facadeMat;glassMat;wallMat;metalMat;roofMat;neonMat;winMat;signMats=[];billboardMats=[];lampGlowMat;lampPoolMat;asphaltMat;waterMat;treeCanopies;treeTrunks;palms;trafficLights=[];redLights;yellowLights;greenLights;lastLightTick=-1;ferrisWheel;gondolas=[];blimp;boats=[];waterNormal;skyNight=0;lampHeads;lampPools;lightPoleCount=0;time=0;gameTime=0;constructor(){this.rng=new Nn("streetline-city-v1"),this.minimap=document.createElement("canvas"),this.minimap.width=1024,this.minimap.height=1024}static async create(t){const e=new th,n=async(i,r)=>{t?.(i,r),await new Promise(o=>setTimeout(o,0))};return await n(.06,"Pouring asphalt"),e.materials(),e.generateRoads(),await n(.2,"Zoning the city"),e.layoutBlocks(),await n(.26,"Raising downtown"),await e.generateBuildings((i,r)=>t?.(.26+i*.44,r)),await n(.72,"Planting trees"),e.generateProps(),await n(.82,"Building the pier"),e.buildLandmarks(),await n(.9,"Baking the skyline"),e.mergeChunks(),e.placeSigns(),e.makeMinimap(),e.addBounds(),e.spawns=[{x:-630,z:2.6,heading:Math.PI/2,name:"Grand Avenue"},{x:-266,z:0,heading:Math.PI/2,name:"Grand Avenue"},{x:560,z:630,heading:Math.PI,name:"Foundry Row"},{x:182,z:846,heading:0,name:"Pier 9"},{x:-700,z:-630,heading:0,name:"Vista Heights"}],t?.(1,"Ready"),e}materials(){this.facadeMat=new It({map:ue.facade,vertexColors:!0,roughness:.74,metalness:.14,emissive:16777215,emissiveMap:ue.facadeLit,emissiveIntensity:0,envMapIntensity:.55}),this.glassMat=new $r({map:ue.glassFacade,vertexColors:!0,roughness:.09,metalness:.82,clearcoat:.5,clearcoatRoughness:.08,envMapIntensity:1.7,emissive:16777215,emissiveMap:ue.glassLit,emissiveIntensity:0}),this.wallMat=new It({map:ue.siding,vertexColors:!0,roughness:.92,metalness:.02,envMapIntensity:.35}),this.metalMat=new It({map:ue.corrugated,vertexColors:!0,roughness:.52,metalness:.55,envMapIntensity:.8}),this.roofMat=new It({map:ue.concrete,vertexColors:!0,roughness:.94,metalness:.02,envMapIntensity:.25}),this.neonMat=new Oe({vertexColors:!0,toneMapped:!1,color:16777215}),this.winMat=new $r({color:857888,roughness:.07,metalness:.5,envMapIntensity:1.4,emissive:16764822,emissiveIntensity:0}),this.asphaltMat=new It({map:ue.asphalt,roughnessMap:ue.asphaltRough,roughness:.92,metalness:.03,color:12172480,envMapIntensity:.35}),this.lampGlowMat=new Oe({color:16767392,toneMapped:!1,transparent:!0,opacity:0}),this.lampPoolMat=new Oe({map:ue.glow,color:16757854,transparent:!0,opacity:0,blending:Ki,depthWrite:!1,toneMapped:!1});const t=ue.waterNormal;this.waterNormal=t??ue.cloud}generateRoads(){for(let m=0;m<Ke;m++)this.roadLines.push(-qt+m*ne);const t=[],e=[],n=[],i=[],r=[],o=0,a=.014,c=jn,l=ne-cn*2,h=Hn(9e3,5400,0,-.06,-1800,{color:5925701,skipUV:!0});aa(h,26);const u=new tt(h,new It({map:ue.grass,roughness:1,metalness:0,vertexColors:!0}));u.receiveShadow=!0,this.group.add(u);for(let m=0;m<Ke;m++){const v=-qt+m*ne;for(let _=0;_<Ke-1;_++){const M=-qt+_*ne+cn,x=M+ne-cn*2,T=Hn(x-M,cn*2,(M+x)/2,o,v,{skipUV:!0});aa(T,15),t.push(T)}const p=-qt+m*ne;for(let _=0;_<Ke-1;_++){const M=-qt+_*ne+cn,x=M+ne-cn*2;t.push(Hn(cn*2,x-M,p,o,(M+x)/2,{}))}}for(let m=0;m<Ke;m++)for(let v=0;v<Ke;v++){const p=-qt+m*ne,_=-qt+v*ne;t.push(Hn(cn*2,cn*2,p,o+.002,_,{}))}const f=(m,v,p,_,M)=>{const x=Hn(m,v,p,a,_,{color:M,skipUV:!0});(M===15911244?n:e).push(x)},d=(m,v,p,_,M=15263455)=>{f(m,.16,v,p,M)};for(let m=0;m<Ke;m++){const v=-qt+m*ne,p=-qt+m*ne;for(let _=0;_<Ke-1;_++){const M=-qt+_*ne+cn+2.5,x=M+ne-cn*2-5,T=(M+x)/2,A=x-M;f(A,.16,T,v-.22,15911244),f(A,.16,T,v+.22,15911244),f(A,.12,T,v-cn+1,15263455),f(A,.12,T,v+cn-1,15263455);for(let C=M;C<x-3;C+=9)d(4,C+2,v-5),d(4,C+2,v+5);f(.16,A,p-.22,T,15911244),f(.16,A,p+.22,T,15911244),f(.12,A,p-cn+1,T,15263455),f(.12,A,p+cn-1,T,15263455);for(let C=M;C<x-3;C+=9)e.push(Hn(.16,4,p-5,a,C+2,{color:15263455,skipUV:!0})),e.push(Hn(.16,4,p+5,a,C+2,{color:15263455,skipUV:!0}))}}for(let m=0;m<Ke;m++)for(let v=0;v<Ke;v++){const p=-qt+m*ne,_=-qt+v*ne;for(const M of[-1,1]){for(let x=0;x<7;x++){const T=p-8.4+x*2.8;e.push(Hn(1.5,2.6,T,a,_+M*12.5,{color:14473938,skipUV:!0}))}for(let x=0;x<7;x++){const T=_-8.4+x*2.8;e.push(Hn(2.6,1.5,p+M*12.5,a,T,{color:14473938,skipUV:!0}))}}e.push(Hn(.5,8,p-15.5,a,_+5,{color:14473938,skipUV:!0})),e.push(Hn(.5,8,p+15.5,a,_-5,{color:14473938,skipUV:!0})),e.push(Hn(8,.5,p-5,a,_+15.5,{color:14473938,skipUV:!0})),e.push(Hn(8,.5,p+5,a,_-15.5,{color:14473938,skipUV:!0}))}for(let m=0;m<Ke-1;m++)for(let v=0;v<Ke-1;v++){const p=-qt+ne/2+m*ne,_=-qt+ne/2+v*ne,M=this.districtFor(m,v),x=new nn(l,c,l);x.translate(p,c/2,_);const T=new kt(M==="park"?"#657a4e":M==="suburb"?"#7d8464":"#9a968e");M==="park"||M==="suburb"?(r.push(x),this.setUniformColor(x,T)):(i.push(x),this.setUniformColor(x,T))}const g=(m,v,p=!0)=>{if(!m.length)return;const _=Zn(m),M=new tt(_,v);M.receiveShadow=p,M.castShadow=!1,this.group.add(M)};g(t,this.asphaltMat),g(e,new It({vertexColors:!0,roughness:.55,metalness:0,envMapIntensity:.4})),g(n,new It({vertexColors:!0,roughness:.55,metalness:0})),g(i,new It({map:ue.patio,vertexColors:!0,roughness:.9,metalness:.02})),g(r,new It({map:ue.grass,vertexColors:!0,roughness:1,metalness:0}))}setUniformColor(t,e){const n=t.attributes.position.count,i=new Float32Array(n*3);for(let o=0;o<n;o++)i[o*3]=e.r,i[o*3+1]=e.g,i[o*3+2]=e.b;t.setAttribute("color",new He(i,3));const r=t.attributes.uv;for(let o=0;o<r.count;o++)r.setXY(o,r.getX(o)*12,r.getY(o)*12)}districtFor(t,e){if(new Set(["2,4","5,2","8,5","3,8","10,10","6,7","1,10"]).has(`${t},${e}`))return"park";if(e===Ke-2)return"waterfront";if(t>=8&&e>=7)return"industrial";const i=Math.abs(t-5.5),r=Math.abs(e-5.5);return i<=1.6&&r<=1.6?"downtown":i<=3.4&&r<=3.4?"midtown":"suburb"}layoutBlocks(){for(let t=0;t<Ke-1;t++)for(let e=0;e<Ke-1;e++){const n=-qt+ne/2+t*ne,i=-qt+ne/2+e*ne;this.blocks.push({bx:t,bz:e,cx:n,cz:i,district:this.districtFor(t,e)})}}async generateBuildings(t){const e=this.rng,n={chunks:this.chunks,colliders:this.colliders,rng:e,baseY:jn,signs:this.signs};let i=0;for(let l=0;l<Ke-1;l++){for(let h=0;h<Ke-1;h++){const u=-qt+ne/2+h*ne,f=-qt+ne/2+l*ne,d=this.districtFor(h,l);this.buildBlock(n,d,u,f,h,l)}i++,t(i/(Ke-1),"Raising the skyline"),await new Promise(h=>setTimeout(h,0))}const r=[],o=Hn(1800,70,0,.05,892,{color:14206116,skipUV:!0});aa(o,9),r.push(o);const a=new tt(Zn(r),new It({map:ue.sand,vertexColors:!0,roughness:.95}));a.receiveShadow=!0,this.group.add(a);const c=new tt(Zn([Wt(1600,.22,7,0,.12,858,{color:9071436,uvPeriod:3}),Wt(1600,.18,.4,0,.3,854.6,{color:5915698})]),new It({map:ue.patio,vertexColors:!0,roughness:.8}));c.receiveShadow=!0,this.group.add(c)}buildBlock(t,e,n,i,r,o){const a=t.rng,c=108;if(e==="downtown"){const l=a.chance(.55)?[{x:-26,z:-24,w:43,d:40},{x:27,z:-20,w:36,d:44},{x:-24,z:29,w:38,d:32},{x:27,z:28,w:40,d:34}]:[{x:0,z:-16,w:66,d:46},{x:0,z:34,w:54,d:28}],h=a.shuffle(l.slice()).slice(0,a.int(2,4));for(const u of h){const f=a.chance(.58),d=a.range(44,168)*(a.chance(.12)?1.35:1),g=f?a.pick(["#8fa6b4","#7b96a6","#9fb4bf","#738b99","#a4b2b8"]):a.pick(Ku);a_(t,n+u.x,i+u.z,u.w*a.range(.82,1),u.d*a.range(.82,1),d,f,g)}}else if(e==="midtown")for(let h=0;h<2;h++)for(let u=0;u<2;u++){if(a.chance(.14))continue;const f=a.range(28,40),d=a.range(28,38),g=n+(h===0?-25:25)+a.range(-3,3),m=i+(u===0?-25:25)+a.range(-3,3),v=a.range(9,44),p=a.chance(.55);Qu(t,g,m,f,d,v,p,p?a.pick(Zu):a.pick(Ku))}else if(e==="suburb")for(let l=0;l<3;l++)for(let h=0;h<3;h++){if(a.chance(.12))continue;const u=n+(l-1)*33+a.range(-2,2),f=i+(h-1)*33+a.range(-2,2),d=a.pick([0,1,2,3]);c_(t,u,f,d,a.pick(r_))}else if(e==="industrial"){const l=a.int(1,2);for(let h=0;h<l;h++){const u=a.range(42,62),f=a.range(24,34),d=n+(h===0?-18:24),g=i+a.range(-16,10);h_(t,d,g,u,f,a.pick(["#7a858b","#8b8981","#6c7a80","#8c7c6c"]))}}else if(e==="park")this.addPark(t,n,i);else if(e==="waterfront"){for(let h=0;h<2;h++){const u=n-26+h*52+a.range(-3,3),f=i-12+a.range(-3,3);Qu(t,u,f,a.range(30,40),a.range(24,34),a.range(16,38),a.chance(.5),a.pick(Zu))}_i(t.chunks,n,i).roof.push(Wt(c,.9,.14,n,jn+.45,i+c/2,{color:6053729}))}}getChunkPublic(t,e){const n=`${Math.floor((t+1e3)/400)},${Math.floor((e+1e3)/400)}`;return this.chunks.get(n)}addPark(t,e,n){const i=t.rng,r=_i(t.chunks,e,n);if(r.roof.push(Wt(108,.04,3.2,e,jn+.02,n+8,{color:13025198,skipUV:!0})),r.roof.push(Wt(3.2,.04,108,e-16,jn+.02,n,{color:13025198,skipUV:!0})),(Math.abs(e)+Math.abs(n))%280<140){const o=new tt(new _r(13,28),new It({color:2903378,roughness:.06,metalness:.5,envMapIntensity:1.2}));o.rotation.x=-Math.PI/2,o.position.set(e+18,jn+.03,n-18),this.group.add(o),r.roof.push(je(13.4,13.4,.2,28,e+18,jn+.1,n-18,9406328))}u_(t,e-24,n+24);for(let o=0;o<6;o++){const a=i.range(0,Math.PI*2),c=i.range(8,38);r.roof.push(Wt(2.2,.16,.6,e+Math.cos(a)*c,jn+.55,n+Math.sin(a)*c,{color:7032630})),r.roof.push(Wt(2.2,.7,.12,e+Math.cos(a)*c,jn+.9,n+Math.sin(a)*c-.28,{color:7032630}))}t.colliders.add({x:e-24,z:n+24,hx:6,hz:6,h:5,kind:"prop"})}generateProps(){const t=[],e=[],n=[],i=[],r=[],o=[],a=c=>{const l=Math.round((c+qt)/ne);return Math.abs(c-(-qt+l*ne))<18};for(let c=0;c<Ke;c++){const l=-qt+c*ne;if(!(Math.abs(l)>790))for(let h=-qt+30;h<qt-20;h+=62)a(h)||(t.push({x:l-11.7,z:h,rotY:0}),t.push({x:l+11.7,z:h,rotY:Math.PI}),e.push({x:l-11.7,z:h,rotY:0}),e.push({x:l+11.7,z:h,rotY:Math.PI}),t.push({x:h,z:l-11.7,rotY:-Math.PI/2}),t.push({x:h,z:l+11.7,rotY:Math.PI/2}),e.push({x:h,z:l-11.7,rotY:-Math.PI/2}),e.push({x:h,z:l+11.7,rotY:Math.PI/2}))}this.addLamps(t,e);for(const c of this.blocks){const l=this.rng,h=56;if(c.district==="park")for(let u=0;u<26;u++)n.push({x:c.cx+l.range(-50,50),z:c.cz+l.range(-50,50),s:l.range(.9,1.6),tint:l.range(0,1)});else if(c.district==="suburb")for(let u=0;u<12;u++){const f=u%4,d=l.range(-50,50),g=f<2?c.cx+d:c.cx+(f===2?-h:h),m=f<2?c.cz+(f===0?-h:h):c.cz+d;n.push({x:g,z:m,s:l.range(.9,1.5),tint:l.range(0,1)})}else if(c.district==="midtown"||c.district==="downtown")for(let u=0;u<8;u++){const f=u%4,d=l.range(-46,46),g=f<2?c.cx+d:c.cx+(f===2?-h:h),m=f<2?c.cz+(f===0?-h:h):c.cz+d;n.push({x:g,z:m,s:l.range(.8,1.25),tint:l.range(0,1)})}if(c.district!=="park"&&c.district!=="industrial"){for(let u=0;u<5;u++){const f=l.chance(.5),d=f?c.cx+l.range(-45,45):c.cx+(l.chance(.5)?-57:57),g=f?c.cz+(l.chance(.5)?-57:57):c.cz+l.range(-45,45);r.push({x:d,z:g,rot:l.range(0,Math.PI*2),kind:l.int(0,2)})}if(c.district==="midtown"&&l.chance(.7)){const u=l.int(1,3);for(let f=0;f<u;f++){const d=l.chance(.5),g=l.chance(.5)?1:-1,m=d?c.cx+l.range(-40,40):c.cx+g*57.4,v=d?c.cz+g*57.4:c.cz+l.range(-40,40);o.push({x:m,z:v,rot:d?0:Math.PI/2,color:l.pick([9248554,2047843,2763310,14209988,4087370,7039859,10189370])})}}}}for(let c=-800;c<=800;c+=42)Math.abs(c-180)<30||(i.push({x:c+this.rng.range(-6,6),z:862+this.rng.range(-2,4),s:this.rng.range(.85,1.3)}),this.rng.chance(.5)&&i.push({x:c+18,z:874+this.rng.range(-2,6),s:this.rng.range(.8,1.2)}));for(const c of this.blocks)if(c.district==="waterfront")for(let l=0;l<5;l++)i.push({x:c.cx+this.rng.range(-48,48),z:c.cz+this.rng.range(30,50),s:this.rng.range(.8,1.2)});this.addTrees(n),this.addPalms(i),this.addFurniture(r);for(const c of o)d_(this.chunks,this.colliders,c.x,c.z,c.rot,c.color);this.addTrafficLights()}addLamps(t,e){if(!t.length)return;const n=Zn([je(.09,.15,7.4,6,0,3.7,0,3817026),Wt(1.7,.09,.09,.85,7.3,0,{color:3817026}),Wt(.5,.16,.32,1.65,7.18,0,{color:3817026}),je(.28,.34,.3,8,0,.15,0,5593437)]),i=new It({vertexColors:!0,roughness:.55,metalness:.6}),r=new wn(n,i,t.length),o=new De;t.forEach((l,h)=>{o.position.set(l.x,0,l.z),o.rotation.set(0,l.rotY,0),o.scale.setScalar(1),o.updateMatrix(),r.setMatrixAt(h,o.matrix)}),r.castShadow=!1,r.receiveShadow=!1,this.group.add(r);const a=Wt(.42,.07,.26,0,0,0,{color:16769968,skipUV:!0});this.lampHeads=new wn(a,this.lampGlowMat,t.length),t.forEach((l,h)=>{o.position.set(l.x+Math.sin(l.rotY)*0+Math.cos(l.rotY)*1.65,7.1,l.z-Math.sin(l.rotY)*1.65),o.position.x=l.x+Math.cos(l.rotY)*1.65,o.position.z=l.z-Math.sin(l.rotY)*1.65,o.rotation.set(0,l.rotY,0),o.updateMatrix(),this.lampHeads.setMatrixAt(h,o.matrix)}),this.lampHeads.frustumCulled=!1,this.group.add(this.lampHeads);const c=new hn(13,13);c.rotateX(-Math.PI/2),this.lampPools=new wn(c,this.lampPoolMat,e.length),e.forEach((l,h)=>{o.position.set(l.x+Math.cos(l.rotY)*1.7,.035,l.z-Math.sin(l.rotY)*1.7),o.rotation.set(0,0,0),o.updateMatrix(),this.lampPools.setMatrixAt(h,o.matrix)}),this.lampPools.frustumCulled=!1,this.group.add(this.lampPools),this.lightPoleCount=t.length}addTrees(t){if(!t.length)return;const e=je(.13,.22,2.6,5,0,1.3,0,5915699),n=new It({vertexColors:!0,roughness:.95});this.treeTrunks=new wn(e,n,t.length);const i=new $c(1,1);i.scale(1.55,1.25,1.55),i.translate(0,3.6,0);const r=new It({vertexColors:!0,roughness:.85,metalness:0,envMapIntensity:.4,flatShading:!0});i.setAttribute("color",new He(new Float32Array(i.attributes.position.count*3).fill(1),3)),this.treeCanopies=new wn(i,r,t.length);const o=new De,a=new kt,c=[4153136,5206072,3562028,5929535,3099944];t.forEach((l,h)=>{o.position.set(l.x,jn,l.z),o.rotation.set(0,h*1.7%Math.PI,0),o.scale.setScalar(l.s),o.updateMatrix(),this.treeTrunks.setMatrixAt(h,o.matrix),this.treeCanopies.setMatrixAt(h,o.matrix),a.setHex(c[Math.floor(l.tint*c.length)%c.length]),a.multiplyScalar(.9+l.tint*.25),this.treeCanopies.setColorAt(h,a)}),this.treeTrunks.castShadow=!1,this.treeCanopies.castShadow=!0,this.treeCanopies.receiveShadow=!0,this.treeCanopies.instanceColor.needsUpdate=!0,this.group.add(this.treeTrunks,this.treeCanopies)}addPalms(t){if(!t.length)return;const e=[];e.push(je(.16,.3,6.2,6,0,3.1,0,7034431));for(let c=0;c<9;c++){const l=c/9*Math.PI*2,h=new nn(3.2,.06,.7);h.translate(1.7,0,0),h.rotateZ(.35),h.rotateY(l),h.translate(0,6.3,0),e.push(h)}const n=Zn(e),i=new It({vertexColors:!0,roughness:.82,metalness:0,envMapIntensity:.4,side:dn}),r=new wn(n,i,t.length),o=new De,a=new kt;t.forEach((c,l)=>{o.position.set(c.x,.05,c.z),o.rotation.set(0,l*2.3%Math.PI,0),o.scale.setScalar(c.s),o.updateMatrix(),r.setMatrixAt(l,o.matrix),a.setHex(5208635).multiplyScalar(.85+l*37%30/100),r.setColorAt(l,a)}),r.castShadow=!0,this.group.add(r),this.palms=r}addFurniture(t){if(!t.length)return;const e=Zn([Wt(2.4,.12,.55,0,.5,0,{color:8018493}),Wt(2.4,.55,.1,0,.82,-.26,{color:8018493}),Wt(.1,.5,.5,-1.05,.25,0,{color:3487803}),Wt(.1,.5,.5,1.05,.25,0,{color:3487803})]),n=Zn([je(.16,.2,.75,8,0,.37,0,11811372),je(.22,.22,.12,8,0,.8,0,13125690),je(.07,.07,.5,6,0,.5,0,9382432,0,Math.PI/2)]),i=Zn([je(.34,.3,.9,8,0,.45,0,3100474),je(.36,.36,.08,8,0,.92,0,2440493)]),r=new It({vertexColors:!0,roughness:.7,metalness:.2}),o=[e,n,i];for(let a=0;a<o.length;a++){const c=t.filter(u=>u.kind===a);if(!c.length)continue;const l=new wn(o[a],r,c.length),h=new De;c.forEach((u,f)=>{h.position.set(u.x,jn+.02,u.z),h.rotation.set(0,u.rot,0),h.scale.setScalar(1),h.updateMatrix(),l.setMatrixAt(f,h.matrix)}),l.castShadow=!1,this.group.add(l)}}addTrafficLights(){const t=[],e=[],n=[];for(let u=0;u<Ke;u++)for(let f=0;f<Ke;f++){const d=-qt+u*ne,g=-qt+f*ne,m=[[d+11.5,g+13,0,"z"],[d-11.5,g-13,Math.PI,"z"],[d+13,g-11.5,Math.PI/2,"x"],[d-13,g+11.5,-Math.PI/2,"x"]];for(const[v,p,_,M]of m)n.push(je(.085,.12,5.4,6,v,2.7,p,3356475)),e.push(Wt(.42,1.35,.3,v,4.85,p,{color:1777185,rotY:_,skipUV:!0})),t.push({x:v,y:4.85,z:p,rotY:_,axis:M,i:u,j:f,lightIndex:t.length})}const i=new tt(Zn([...n,...e]),new It({vertexColors:!0,roughness:.5,metalness:.5}));i.castShadow=!1,this.group.add(i);const r=new Jn(.13,8,6),o=new Oe({toneMapped:!1}),a=t.length;this.redLights=new wn(r,o,a),this.yellowLights=new wn(r,o,a),this.greenLights=new wn(r,o,a);const c=new De,l=[[0,.42],[0,0],[0,-.42]],h=[this.redLights,this.yellowLights,this.greenLights];t.forEach((u,f)=>{h.forEach((d,g)=>{const[m,v]=l[g];c.position.set(u.x+Math.sin(u.rotY)*.18+Math.cos(u.rotY)*0,u.y+v,u.z+Math.cos(u.rotY)*.18-Math.sin(u.rotY)*m),c.rotation.set(0,0,0),c.updateMatrix(),d.setMatrixAt(f,c.matrix),d.setColorAt(f,new kt(1118481))})}),h.forEach(u=>{u.frustumCulled=!1,u.instanceColor.needsUpdate=!0,this.group.add(u)}),this.trafficLights=t}buildLandmarks(){this.platforms.push({minX:154,maxX:206,minZ:840,maxZ:1090,y:.72,ramp:{axis:"z",from:840,to:864,y0:.04,y1:.72}});const e=[];e.push(Wt(52,.4,226,180,.52,977,{color:9268556,uvPeriod:4})),e.push(Wt(52,.32,26,180,.36,852,{color:9268556,rotX:-.026,uvPeriod:4})),e.push(Wt(52,.5,.4,180,.25,866,{color:6178356}));for(const m of[-1,1]){const v=180+m*25.5;e.push(Wt(.18,1,200,v,1.25,982,{color:6178356}));for(let p=880;p<1080;p+=6)e.push(Wt(.12,1,.12,v,1.25,p,{color:4929834}))}e.push(Wt(52,.18,.18,180,1.4,1089,{color:6178356}));const n=new tt(Zn(e),new It({map:ue.patio,vertexColors:!0,roughness:.85,metalness:.02}));n.receiveShadow=!0,n.castShadow=!0,this.group.add(n);for(const m of[-1,1])this.colliders.add({x:180+m*26.2,z:975,hx:.4,hz:114,h:1.2,kind:"prop"});this.ferrisWheel=this.makeFerrisWheel(180,1038),this.group.add(this.ferrisWheel);const i=[];for(const m of[-520,-120,420,660])i.push(Wt(5,3,4,m,1.55,872,{color:15262416})),i.push(ff(6,1.4,5,m,3.05,872,13677706)),i.push(Wt(.2,3.3,.2,m-2.6,1.7,868,{color:7762026})),i.push(Wt(1.2,1.2,.1,m,2.2,874.05,{color:3029568}));const r=new tt(Zn(i),new It({vertexColors:!0,roughness:.8}));r.castShadow=!0,this.group.add(r);const o=[];for(let m=0;m<26;m++){const v=-760+m*97%1500,p=872+m*43%30;Math.abs(v-180)<40||(o.push(je(.05,.05,2.2,4,v,1.15,p,15262936)),o.push(je(.1,1.9,.5,8,v,2.3,p,[14241615,4034265,14725693,5226379][m%4])))}const a=new tt(Zn(o),new It({vertexColors:!0,roughness:.85,side:dn}));a.castShadow=!0,this.group.add(a);const c=new hn(9e3,5e3,1,1);c.rotateX(-Math.PI/2),this.waterMat=new It({color:1323325,roughness:.07,metalness:.55,envMapIntensity:1.6,normalMap:this.waterNormal,normalScale:new Q(.35,.35)}),this.waterNormal.repeat.set(160,90);const l=new tt(c,this.waterMat);l.position.set(0,-.42,3200),l.receiveShadow=!1,this.group.add(l);const h=[],u=[],f=140;for(let m=0;m<f;m++){const v=m/f*Math.PI*2,p=(m+1)/f*Math.PI*2,_=Math.sin(v)*Math.cos(p)>.35&&Math.cos(v)>0,M=2750+Math.sin(m*1.7)*220,x=2750+Math.sin((m+1)*1.7)*220,T=(m%4===0?235:125)+Math.abs(Vu(m*.31,3.1))*115,A=((m+1)%4===0?235:125)+Math.abs(Vu((m+1)*.31,3.1))*115;if(_){h.push(Math.cos(v)*4200,-10,Math.sin(v)*4200,Math.cos(p)*4200,-10,Math.sin(p)*4200,Math.cos(v)*4200,40,Math.sin(v)*4200);for(let P=0;P<3;P++)u.push(.09,.12,.14);continue}h.push(Math.cos(v)*M,-20,Math.sin(v)*M),h.push(Math.cos(p)*x,-20,Math.sin(p)*x),h.push(Math.cos(v)*M,T,Math.sin(v)*M),h.push(Math.cos(p)*x,-20,Math.sin(p)*x),h.push(Math.cos(p)*x,A,Math.sin(p)*x),h.push(Math.cos(v)*M,T,Math.sin(v)*M);const C=.13+T/800*.05;for(let P=0;P<3;P++)u.push(C,C*1.12,C*1.26);for(let P=0;P<3;P++)u.push(C*.9,C*1.02,C*1.16)}const d=new Ie;d.setAttribute("position",new ie(h,3)),d.setAttribute("color",new ie(u,3));const g=new tt(d,new Oe({vertexColors:!0,fog:!0}));this.group.add(g),this.blimp=this.makeBlimp(),this.group.add(this.blimp);for(let m=0;m<2;m++){const v=this.makeBoat();v.position.set(-420+m*900,-.25,1250+m*320),v.rotation.y=m*1.2,this.boats.push(v),this.group.add(v)}}makeFerrisWheel(t,e){const n=new ye;n.position.set(t,.72,e);const i=21,r=24,o=new It({color:14210508,roughness:.4,metalness:.6,envMapIntensity:1}),a=new Oe({color:16765578,toneMapped:!1}),c=new Oe({color:16731533,toneMapped:!1});for(const m of[-1,1])for(const v of[-1,1]){const p=new tt(new Me(.32,.5,27,6),o);p.position.set(v*7,12,m*2.6),p.rotation.z=-v*.24,p.rotation.x=m*.12,n.add(p)}const l=new ye;l.position.y=r;const h=new tt(new bn(i,.35,8,64),o);l.add(h);const u=new tt(new bn(i-2,.16,6,48),o);l.add(u);const f=new tt(new bn(i+.55,.09,6,64),c);l.add(f);for(let m=0;m<16;m++){const v=m/16*Math.PI*2,p=new tt(new Me(.09,.09,i,4),o);p.position.set(Math.cos(v)*i*.5,Math.sin(v)*i*.5,0),p.rotation.z=v+Math.PI/2,l.add(p)}const d=new tt(new Me(1.6,1.6,1.2,12),o);d.rotation.x=Math.PI/2,l.add(d);const g=[];for(let m=0;m<16;m++){const v=m/16*Math.PI*2,p=new tt(new Jn(.32,6,4),a);p.position.set(Math.cos(v)*(i+.2),Math.sin(v)*(i+.2),.5),l.add(p),g.push(p)}for(let m=0;m<12;m++){const v=m/12*Math.PI*2,p=new ye;p.position.set(Math.cos(v)*i,Math.sin(v)*i,0);const _=new tt(new nn(2.2,2.4,2),new It({color:[14703183,4034265,14725693,5226379][m%4],roughness:.5,metalness:.2}));_.position.y=-1.4,p.add(_);const M=new tt(new nn(1.6,.6,2.02),new Oe({color:16769184,toneMapped:!1}));M.position.y=-1,p.add(M),l.add(p),this.gondolas.push(p)}return n.add(l),n.userData.wheel=l,n.userData.lamps=g,n}makeBlimp(){const t=new ye,e=new tt(new Jn(1,24,16),new It({color:14275784,roughness:.6,metalness:.1}));e.scale.set(34,10,10),t.add(e);const n=new tt(new nn(18,3,.2),new Oe({color:16731533,toneMapped:!1}));n.position.set(0,0,9.9),t.add(n);const i=new tt(new nn(8,2.2,4),new It({color:3159098,roughness:.5,metalness:.4}));i.position.y=-10.5,t.add(i);for(const r of[-1,1]){const o=new tt(new nn(6,5,.3),new It({color:10132638,roughness:.6}));o.position.set(-27,0,r*3.4),o.rotation.x=r*.4,t.add(o)}return t.position.set(-200,95,-300),t}makeBoat(){const t=new ye,e=new tt(new nn(9,1.8,3),new It({color:15262938,roughness:.6,metalness:.1}));e.position.y=.6,t.add(e);const n=new tt(new nn(3.4,1.6,2.4),new It({color:3099226,roughness:.4}));n.position.set(-1,2,0),t.add(n);const i=new tt(new Me(.06,.08,6,4),new It({color:13421772}));return i.position.set(1,4.4,0),t.add(i),t}mergeChunks(){for(const t of this.chunks.values()){const e=[[t.concrete,this.facadeMat,!0],[t.glass,this.glassMat,!0],[t.wall,this.wallMat,!0],[t.metal,this.metalMat,!0],[t.roof,this.roofMat,!0],[t.neon,this.neonMat,!1],[t.win,this.winMat,!1]];for(const[n,i,r]of e){if(!n.length)continue;const o=Zn(n),a=new tt(o,i);a.castShadow=r,a.receiveShadow=!0,this.group.add(a)}}}placeSigns(){const t=new Map;for(const e of this.signs)if(e.kind==="neon"){let n=t.get(e.index);if(!n){const o=jr[e.index%jr.length],a=new xi(o);a.colorSpace=Je,n=new Oe({map:a,toneMapped:!1,color:16777215}),t.set(e.index,n),this.signMats.push(n)}const i=new hn(e.width,e.height),r=new tt(i,n);r.position.set(e.x,e.y,e.z),r.rotation.y=e.rotY,this.group.add(r)}else{const n=ga[e.index%ga.length],i=new xi(n);i.colorSpace=Je;const r=new It({map:i,emissive:16777215,emissiveMap:i,emissiveIntensity:.15,roughness:.55,metalness:.05});this.billboardMats.push(r);const o=new hn(e.width,e.height),a=new tt(o,r);a.position.set(e.x,e.y,e.z),a.rotation.y=e.rotY,this.group.add(a)}}addBounds(){const t=(e,n,i,r)=>{const o={x:e,z:n,hx:i,hz:r,h:40,kind:"prop"};this.colliders.add(o)};t(0,1160,1200,8),t(0,-1e3,1200,8),t(-1e3,0,8,1200),t(1e3,0,8,1200)}makeMinimap(){const t=this.minimap.getContext("2d"),e=this.minimap.width,n=e/2e3;t.fillStyle="#080d11",t.fillRect(0,0,e,e);const i=r=>(r+1e3)*n;t.fillStyle="#0a1e2a",t.fillRect(0,i(Vr),e,e),t.fillStyle="#1a2430",t.fillRect(0,i(or),e,i(Vr)-i(or));for(const r of this.blocks){const o=i(r.cx-60),a=i(r.cz-60),c=120*n;r.district==="park"?t.fillStyle="#16261a":r.district==="downtown"?t.fillStyle="#1e2730":t.fillStyle="#151c22",t.fillRect(o,a,c,c)}t.strokeStyle="#2b353d",t.lineWidth=Math.max(1,20*n);for(const r of this.roadLines){const o=i(r);t.beginPath(),t.moveTo(0,o),t.lineTo(e,o),t.stroke(),t.beginPath(),t.moveTo(o,0),t.lineTo(o,e),t.stroke()}t.strokeStyle="#3b4952",t.lineWidth=Math.max(1,8*n),t.strokeRect(i(-qt),i(-qt),2*qt*n,2*qt*n),t.fillStyle="#3a2f24",t.fillRect(i(154),i(858),52*n,232*n),t.fillStyle="#3d3427",t.fillRect(i(-860),i(855),1720*n,62*n);for(const r of this.blocks)r.district==="downtown"&&(t.fillStyle="#28323b",t.fillRect(i(r.cx-42),i(r.cz-42),84*n,84*n))}heightAt(t,e){for(const a of this.platforms)if(t>a.minX&&t<a.maxX&&e>a.minZ&&e<a.maxZ){if(a.ramp&&e<a.ramp.to){const c=rt((e-a.ramp.from)/(a.ramp.to-a.ramp.from),0,1);return a.ramp.y0+(a.ramp.y1-a.ramp.y0)*(c*c*(3-2*c))}return a.y}if(e>Vr)return-.55;if(e>or)return .05;const n=Math.round((t+qt)/ne),i=Math.round((e+qt)/ne),r=-qt+n*ne,o=-qt+i*ne;return(Math.abs(t-r)<=cn||Math.abs(e-o)<=cn)&&t>-qt-10&&t<qt+10&&e>-qt-10&&e<qt+10?0:t<-qt-10||t>qt+10||e<-qt-10||e>qt+10?.02:jn}surfaceAt(t,e){for(const h of this.platforms)if(t>h.minX&&t<h.maxX&&e>h.minZ&&e<h.maxZ)return"wood";if(e>Vr)return"water";if(e>or)return"sand";const n=Math.round((t+qt)/ne),i=Math.round((e+qt)/ne),r=-qt+n*ne,o=-qt+i*ne;if((Math.abs(t-r)<=cn||Math.abs(e-o)<=cn)&&t>-qt-10&&t<qt+10&&e>-qt-10&&e<qt+10)return"asphalt";const a=rt(Math.floor((t+qt)/ne),0,Ke-2),c=rt(Math.floor((e+qt)/ne),0,Ke-2),l=this.districtFor(a,c);return l==="park"||l==="suburb"?"grass":"concrete"}isWater(t,e){return e>Vr}districtName(t,e){for(const n of this.platforms)if(t>n.minX&&t<n.maxX&&e>n.minZ&&e<n.maxZ)return"PIER 9";return e>or?"SEABREEZE BEACH":Math.abs(t)<260&&Math.abs(e)<260?"DOWNTOWN":t>300&&e>260?"FOUNDRY DISTRICT":Math.abs(t)<620&&Math.abs(e)<620?"MIDTOWN":e>560?"HARBOR":"VISTA HEIGHTS"}districtColor(t,e){if(e>or)return"waterfront";const n=rt(Math.floor((t+qt)/ne),0,Ke-2),i=rt(Math.floor((e+qt)/ne),0,Ke-2);return this.districtFor(n,i)}lightState(t,e,n,i){const r=Math.round((t+qt)/ne),o=Math.round((e+qt)/ne),a=(r+o&1)*18,c=(i+a)%36;return n==="z"?c<13?"green":c<16?"yellow":"red":c>=18&&c<31?"green":c>=31&&c<34?"yellow":"red"}setNight(t){this.skyNight=t,this.facadeMat.emissiveIntensity=t*1.35,this.glassMat.emissiveIntensity=t*.9,this.winMat.emissiveIntensity=t*1.2,this.neonMat.color.setScalar(.38+t*.85),this.lampGlowMat.opacity=t,this.lampPoolMat.opacity=t*.5,this.signMats.forEach(e=>e.color.setScalar(.55+t*.6)),this.billboardMats.forEach(e=>e.emissiveIntensity=.12+t*1.25),this.waterMat&&this.waterMat.color.setHex(t>.5?728102:1323325)}setWetness(t){this.asphaltMat.roughness=.92-t*.62,this.asphaltMat.metalness=.03+t*.35,this.asphaltMat.envMapIntensity=.35+t*.9,this.asphaltMat.color.setScalar(.72+t*.12)}update(t,e){if(this.time=e,this.gameTime+=t,this.waterMat?.normalMap&&(this.waterMat.normalMap.offset.x=e*.004,this.waterMat.normalMap.offset.y=e*.0027),this.ferrisWheel){const n=this.ferrisWheel.userData.wheel;if(n){n.rotation.z+=t*.055;for(const r of this.gondolas)r.rotation.z=-n.rotation.z;const i=this.ferrisWheel.userData.lamps;if(i){const r=Math.floor(e*2);i.forEach((o,a)=>{o.material.color.setHex((r+a)%4<2?16765578:16731533)})}}}if(this.blimp){const n=e*.006;this.blimp.position.set(Math.cos(n)*520,96+Math.sin(e*.32)*2.5,-180+Math.sin(n)*520),this.blimp.rotation.y=-n+Math.PI/2,this.blimp.rotation.z=Math.sin(e*.2)*.02}this.boats.forEach((n,i)=>{n.position.y=-.25+Math.sin(e*.7+i*2)*.12,n.rotation.z=Math.sin(e*.5+i)*.03,n.position.x+=Math.sin(e*.03+i)*.002}),this.updateTrafficLights(e)}updateTrafficLights(t){const e=Math.floor(t*2);if(e===this.lastLightTick)return;this.lastLightTick=e;const n=new kt(657930),i=new kt(16722458),r=new kt(16756768),o=new kt(2883464);for(const a of this.trafficLights){const c=this.lightState(a.x,a.z,a.axis,t);this.redLights.setColorAt(a.lightIndex,c==="red"?i:n),this.yellowLights.setColorAt(a.lightIndex,c==="yellow"?r:n),this.greenLights.setColorAt(a.lightIndex,c==="green"?o:n)}this.redLights.instanceColor.needsUpdate=!0,this.yellowLights.instanceColor.needsUpdate=!0,this.greenLights.instanceColor.needsUpdate=!0}trafficMapAvailable(){return this.blocks.length>0}nightFactor(){return this.skyNight}}class oo extends tt{constructor(){const t=oo.SkyShader,e=new En({name:t.name,uniforms:xr.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:zn,depthWrite:!1});super(new nn(1,1,1),e),this.isSky=!0}}oo.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new E},up:{value:new E(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};class f_{sun=new Kr(16770756,2.4);moonLight=new Kr(10336488,0);hemi=new nf(10470655,3155226,.55);skyMesh;scene;renderer;envScene=new Vc;envSky;pmrem;envRT=null;stars;moon;sunGlow;clouds=[];lastEnvElevation=999;envCooldown=0;golden=0;fogColor=new kt;time=17.4;weather="clear";rain=0;storm=0;lightningTimer=8;lightning=0;baseExposure=1;sunDir=new E(.3,.4,.5).normalize();daylight=1;night=0;onLightning;constructor(t,e){this.scene=t,this.renderer=e,this.skyMesh=new oo,this.skyMesh.scale.setScalar(6e3),this.skyMesh.material.depthWrite=!1,this.skyMesh.material.fog=!1,t.add(this.skyMesh),this.envSky=new oo,this.envSky.scale.setScalar(500),this.envScene.add(this.envSky),this.pmrem=new _c(e),this.pmrem.compileEquirectangularShader(),t.add(this.sun),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.near=1,this.sun.shadow.camera.far=520,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.05,this.sun.shadow.camera.left=-90,this.sun.shadow.camera.right=90,this.sun.shadow.camera.top=90,this.sun.shadow.camera.bottom=-90,t.add(this.sun,this.sun.target),this.moonLight.castShadow=!1,this.moonLight.target.position.set(0,0,0),t.add(this.moonLight,this.moonLight.target),t.add(this.hemi);const n=new Ie,i=new Float32Array(2600*3),r=new Float32Array(2600);let o=12345;const a=()=>(o=(o*1664525+1013904223)%4294967296,o/4294967296);for(let m=0;m<2600;m++){const v=a()*Math.PI*2,p=Math.acos(a()*2-1),_=5200;i[m*3]=Math.sin(p)*Math.cos(v)*_,i[m*3+1]=Math.abs(Math.cos(p))*_*.9+40,i[m*3+2]=Math.sin(p)*Math.sin(v)*_,r[m]=a()*1.8+.4}n.setAttribute("position",new He(i,3)),n.setAttribute("size",new He(r,1));const c=new En({uniforms:{opacity:{value:0}},vertexShader:`
        attribute float size;
        varying float vSize;
        void main() {
          vSize = size;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * (600.0 / -mv.z) * 3.0;
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform float opacity;
        void main() {
          vec2 d = gl_PointCoord - 0.5;
          float a = smoothstep(0.5, 0.0, length(d));
          gl_FragColor = vec4(vec3(0.85, 0.9, 1.0), a * opacity);
        }
      `,transparent:!0,depthWrite:!1,blending:Ki,fog:!1,toneMapped:!1});this.stars=new Wd(n,c),this.stars.frustumCulled=!1,this.stars.renderOrder=-1,t.add(this.stars);const l=document.createElement("canvas");l.width=l.height=128;const h=l.getContext("2d"),u=h.createRadialGradient(64,64,6,64,64,62);u.addColorStop(0,"rgba(255,255,245,1)"),u.addColorStop(.42,"rgba(245,248,255,0.95)"),u.addColorStop(.55,"rgba(200,220,255,0.25)"),u.addColorStop(1,"rgba(180,200,255,0)"),h.fillStyle=u,h.fillRect(0,0,128,128);const f=new xi(l);f.colorSpace=Je,this.moon=new ll(new sa({map:f,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1})),this.moon.scale.set(280,280,1),t.add(this.moon);const d=new xi((()=>{const m=document.createElement("canvas");m.width=256,m.height=256;const v=m.getContext("2d"),p=v.createRadialGradient(128,128,0,128,128,128);return p.addColorStop(0,"rgba(255,240,210,0.95)"),p.addColorStop(.2,"rgba(255,205,140,0.55)"),p.addColorStop(.5,"rgba(255,170,90,0.12)"),p.addColorStop(1,"rgba(255,150,70,0)"),v.fillStyle=p,v.fillRect(0,0,256,256),m})());d.colorSpace=Je,this.sunGlow=new ll(new sa({map:d,transparent:!0,depthWrite:!1,blending:Ki,fog:!1,toneMapped:!1})),this.sunGlow.scale.set(750,750,1),t.add(this.sunGlow);const g=new sa({map:ue.cloud,transparent:!0,depthWrite:!1,opacity:.55,fog:!1,toneMapped:!1,color:16765614});for(let m=0;m<14;m++){const v=g.clone(),p=new ll(v),_=m/14*Math.PI*2+m%3*.3,M=900+m%5*450;p.position.set(Math.cos(_)*M,380+m%4*70,Math.sin(_)*M);const x=600+m%6*220;p.scale.set(x,x*.42,1),p.material.opacity=.14+m%4*.045,t.add(p),this.clouds.push({sprite:p,speed:.2+m%5*.05,baseOpacity:p.material.opacity})}this.setTime(this.time)}setWeather(t){this.weather=t}setTime(t){this.time=(t%24+24)%24,this.updateSun(!0)}getTime(){return this.time}advance(t){this.time=(this.time+t*(24/1440))%24,this.updateSun(!1),this.rain=rt(this.rain+(this.weather==="rain"||this.weather==="storm"?t*.5:-t*.35),0,1),this.storm=rt(this.storm+(this.weather==="storm"?t*.5:-t*.4),0,1),this.storm>.2&&(this.lightningTimer-=t,this.lightningTimer<=0&&(this.lightning=1,this.lightningTimer=5+Math.random()*12,this.onLightning?.())),this.lightning=Math.max(0,this.lightning-t*3.5),this.hemi.intensity+=this.lightning*2.6,this.sun.intensity+=this.lightning*1.2}updateSun(t){const e=this.time,n=(e-6)/27*Math.PI*2,i=Math.sin(n)*.95,r=e/24*Math.PI*2+Math.PI*.22,o=Math.cos(n*0+Math.asin(rt(i,-1,1))),a=Math.asin(rt(i,-1,1));this.sunDir.set(Math.cos(r)*o,Math.sin(a),Math.sin(r)*o).normalize();const c=Yo(-.08,.22,i),l=Yo(-.02,.16,i)*(1-Yo(.12,.42,i));this.daylight=c,this.night=1-Yo(-.16,.06,i);const h=this.skyMesh.material.uniforms;h.turbidity.value=Ei(1.75,3.7,l)+this.rain*4,h.rayleigh.value=Ei(1,2.55,l)+this.rain*.5,h.mieCoefficient.value=.0011+l*.0014+this.rain*.006,h.mieDirectionalG.value=.74,this.golden=l,h.sunPosition.value.copy(this.sunDir),h.up.value.set(0,1,0),this.skyMesh.material.needsUpdate=!0;const u=this.envSky.material.uniforms;u.turbidity.value=h.turbidity.value,u.rayleigh.value=h.rayleigh.value,u.mieCoefficient.value=h.mieCoefficient.value,u.mieDirectionalG.value=h.mieDirectionalG.value,u.sunPosition.value.copy(this.sunDir),u.up.value.set(0,1,0);const f=new kt,d=new kt;this.night>.75?(f.setHex(9417983),d.setHex(1055272)):l>.4?(f.setHex(16751183),d.setHex(12153930)):i<.25?(f.setHex(16760197),d.setHex(11572344)):(f.setHex(16773336),d.setHex(9743812));const g=this.rain*.85;d.lerp(new kt(7110024),g),this.fogColor.copy(d);const m=this.scene.fog;m&&(m.color.copy(this.fogColor),m.density=27e-5+this.rain*.0011+this.storm*.0012),this.sun.color.copy(f),this.sun.intensity=rt((i+.18)*5.4,.08,2.55)*(1+l*.18)*(1-this.rain*.5*this.storm),this.hemi.intensity=Ei(.07,.48,c)+this.rain*.05,this.hemi.color.copy(d).lerp(new kt(11193087),c*.7),this.hemi.groundColor.setHex(this.night>.6?658450:3353120),this.sun.position.copy(this.sunDir).multiplyScalar(260).add(new E(0,0,0)),this.sun.target.position.set(0,0,0),this.moonLight.intensity=this.night*.55,this.moonLight.position.copy(this.sunDir).multiplyScalar(-300),this.stars.material.uniforms.opacity.value=this.night*(1-this.rain*.7)*.9,this.moon.position.copy(this.sunDir).multiplyScalar(-4200),this.moon.material.opacity=this.night*.9,this.sunGlow.position.copy(this.sunDir).multiplyScalar(4e3),this.sunGlow.material.opacity=rt((i+.05)*3.5,0,1)*(1-this.rain*.6)*(.05+l*.06),this.sunGlow.scale.setScalar(150+l*80),this.lampTargets&&this.lampTargets(Math.max(this.night,(1-this.daylight)*.42)),this.envCooldown-=.016,(t||Math.abs(i-this.lastEnvElevation)>.035&&this.envCooldown<=0)&&(this.lastEnvElevation=i,this.envCooldown=1.2,this.envRT?.dispose(),this.envRT=this.pmrem.fromScene(this.envScene,0,1,1e3),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=Ei(.18,1,c)*(1-this.rain*.25))}lampTargets;update(t,e){this.skyMesh.position.copy(e),this.skyMesh.position.y=0,this.stars.position.copy(e).setY(0),this.sunGlow.position.copy(e).addScaledVector(this.sunDir,4e3),this.moon.position.copy(e).addScaledVector(this.sunDir,-4200);for(const a of this.clouds){a.sprite.position.x+=a.speed*t,a.sprite.position.x>2600&&(a.sprite.position.x=-2600);const c=a.sprite.material;c.opacity=a.baseOpacity*Ei(.7,.25,this.rain)*(1-this.night*.75)*(1-this.golden*.4),c.color.copy(this.fogColor).lerp(new kt(16777215),this.daylight*.45).lerp(new kt(3752524),this.storm*.6)}const n=e,i=180/(this.sun.shadow.mapSize.x||2048),r=Math.round(n.x/i)*i,o=Math.round(n.z/i)*i;this.sun.target.position.set(r,0,o),this.sun.position.set(r,0,o).addScaledVector(this.sunDir,300),this.sun.target.updateMatrixWorld(),this.moonLight.target.position.set(r,0,o),this.moonLight.position.set(r,0,o).addScaledVector(this.sunDir,-300),this.moonLight.target.updateMatrixWorld()}setShadowQuality(t){if(t===0){this.sun.castShadow=!1;return}this.sun.castShadow=!0,this.sun.shadow.mapSize.x!==t&&(this.sun.shadow.mapSize.set(t,t),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null)}getRain(){return this.rain}get clock(){return this.time}getStorm(){return this.storm}getFogColor(){return this.fogColor}exposureForScene(){return this.baseExposure*Ei(1.12,.8,this.daylight)+this.storm*.07}}const Ss=9.81,p_={asphalt:1,concrete:.93,grass:.62,sand:.5,wood:.92,water:.28};class m_{spec;visual;x=0;z=0;y=0;yaw=0;vx=0;vz=0;vy=0;yawRate=0;steer=0;speed=0;rpm=800;gear=1;reverse=!1;shiftTimer=0;brakeInput=0;throttleInput=0;handbrake=!1;wheelspin=0;slip=0;slipAngle=0;airborne=!1;inWater=!1;damage=0;onImpact;onShift;onSplash;surface="asphalt";wheelHeights=[0,0,0,0];wheelDistances=[0,0,0,0];prev={x:0,z:0,y:0,yaw:0};bodyPitch=0;bodyRoll=0;latAccel=0;longAccel=0;lastSpeed=0;impactCooldown=0;reverseHold=0;reverseArmed=!1;reverseArmAge=0;brakePrev=!1;wet=0;smokeTimer=0;constructor(t,e){this.spec=t,this.visual=e,this.rpm=t.idle}reset(t,e,n,i){this.x=t,this.z=e,this.yaw=n,this.y=i.heightAt(t,e),this.vx=0,this.vz=0,this.vy=0,this.yawRate=0,this.steer=0,this.gear=1,this.reverse=!1,this.reverseHold=0,this.reverseArmed=!1,this.reverseArmAge=0,this.brakePrev=!1,this.speed=0,this.rpm=this.spec.idle,this.damage=0,this.inWater=!1,this.airborne=!1,this.prev={x:t,z:e,y:this.y,yaw:n},this.syncVisuals(1,0,i)}get forward(){return{x:Math.sin(this.yaw),z:Math.cos(this.yaw)}}get kmh(){return Math.abs(this.speed)*3.6}get tractionLimit(){return this.spec.grip*9.81}step(t,e,n,i,r=[]){this.prev.x=this.x,this.prev.z=this.z,this.prev.y=this.y,this.prev.yaw=this.yaw,this.wet=i,this.impactCooldown=Math.max(0,this.impactCooldown-t),this.wheelspin=Math.max(0,this.wheelspin-t*2.2),this.smokeTimer+=t;const o=e.brake>.1,a=o&&!this.brakePrev;this.brakePrev=o;const c=this.spec;Math.hypot(this.vx,this.vz),this.surface=n.surfaceAt(this.x,this.z);const l=p_[this.surface]??1,h=c.grip*l*(1-i*.24);this.wet=i;const u=Math.abs(this.speed),f=Ei(c.steerMax,c.steerMax*.26,rt(u/48,0,1));this.steer=Ze(this.steer,rt(e.steer,-1,1)*f,9,t),this.handbrake=e.handbrake>.35;const d=Math.sin(this.yaw),g=Math.cos(this.yaw),m=Math.cos(this.yaw),v=-Math.sin(this.yaw);let p=this.vx*d+this.vz*g,_=this.vx*m+this.vz*v;this.shiftTimer=Math.max(0,this.shiftTimer-t);const M=Math.abs(p)/c.wheelRadius*60/(Math.PI*2);if(this.reverse||this.gear,this.reverse)this.rpm=rt(c.idle+Math.abs(p)*260,c.idle,c.redline*.7),e.throttle>.08&&(this.reverse=!1,this.gear=1);else{this.gear<1&&(this.gear=1);const W=c.gears[this.gear-1]??1;this.rpm=rt(c.idle+M*W*c.finalDrive,c.idle,c.redline+150),this.shiftTimer<=0&&(this.rpm>c.redline*.93&&this.gear<c.gears.length&&e.throttle>.12?(this.gear++,this.shiftTimer=.2,this.onShift?.()):this.rpm<c.redline*.32&&this.gear>1&&(this.gear--,this.shiftTimer=.13,this.onShift?.())),e.brake>.4&&Math.abs(p)<.55&&e.throttle<.05?(a&&(this.reverseArmed?this.reverseHold=.001:(this.reverseArmed=!0,this.reverseHold=0)),this.reverseArmed&&this.reverseHold>0&&(this.reverseHold+=t,this.reverseHold>.35&&(this.reverse=!0,this.gear=-1,this.reverseHold=0,this.reverseArmed=!1,this.reverseArmAge=0))):this.reverseHold=Math.max(0,this.reverseHold-t*2),o?this.reverseArmAge=0:(this.reverseArmAge+=t,this.reverseArmAge>1.2&&(this.reverseArmed=!1)),(Math.abs(p)>2||e.throttle>.08)&&(this.reverseArmed=!1)}let x=0;const T=rt(e.throttle,0,1);this.throttleInput=T,this.brakeInput=e.brake;const A=W=>{const Z=rt((W-c.idle)/Math.max(1,c.redline-c.idle),0,1);return c.engine==="electric"?rt(1-Z*.35,.4,1):rt(.42+Math.sin(Math.min(1,Z*.92+.06)*Math.PI)*.82,.3,1)};if(this.reverse)e.brake>.1&&(x=-(c.torque*.62*3.1*c.finalDrive*.9*e.brake)/c.wheelRadius);else if(this.gear>=1&&T>0){const W=c.gears[this.gear-1]??1;x=c.torque*A(this.rpm)*T*(this.shiftTimer>0?.15:1)*W*c.finalDrive*.92/c.wheelRadius}const C=c.drivetrain==="AWD"?.96:c.drivetrain==="FWD"?.62:.5,P=c.mass*Ss*C,b=h*P;let S=0;Math.abs(x)>b*1.12&&T>.35&&Math.abs(p)<24&&(S=rt((Math.abs(x)/b-1.12)*.75,0,.7)),this.wheelspin=Math.max(this.wheelspin,S),x=rt(x,-b*1.18,b*1.18);let L=0;!this.reverse&&e.brake>0&&(L=(p>.15?-1:p<-.15?1:0)*e.brake*c.brake*c.mass*Ss*.95);let F=0;this.handbrake&&(F=-Math.sign(p||1)*c.mass*4.2*rt(Math.abs(p)/3,0,1));const z=.5*1.2*c.drag*p*Math.abs(p),K=.016*c.mass*Ss*Math.sign(p||0),X=T<.04&&!this.reverse&&this.gear>0?Math.sign(p)*c.mass*.38:0,q=this.airborne?0:1;let nt=(x+L+F)*q-z-K*q-X*q,H=p+nt/c.mass*t;const vt=c.topSpeed/3.6;H>vt&&(H=Ze(H,vt,4,t)),this.reverse&&H<-12&&(H=Ze(H,-12,6,t)),Math.abs(H)<.4&&e.throttle<.05&&!this.reverse&&(H=Ze(H,0,12,t),Math.abs(H)<.02&&(H=0));const _t=Math.abs(H),Ct=1+_t*_t*c.downforce*28e-5;let $t=h*Ss*1.02*Ct;this.handbrake&&($t*=.34),(this.surface==="grass"||this.surface==="sand")&&($t*=.8),this.wheelspin>.4&&($t*=.8),T>.75&&Math.abs(e.steer)>.4&&_t<24&&($t*=.94),Math.abs(this.slipAngle)>.22&&T>.5&&!this.airborne&&($t*=.9),this.airborne&&($t=.5);const le=H-p,ve=-rt(_,-$t*t,$t*t);this.vx+=d*le+m*ve,this.vz+=g*le+v*ve,p=H;const xe=_t<.4?0:p*Math.tan(this.steer)/c.wheelbase,j=h*Ss*1.02*(this.handbrake?1.7:1.1)/Math.max(5,_t);let st=rt(xe,-j,j);this.handbrake&&_t>4&&(st*=1.25),this.airborne&&(st*=.3);const Rt=_t<2?10:this.handbrake?3:5.6;this.yawRate=Ze(this.yawRate,st,Rt,t),this.yawRate=rt(this.yawRate,-2.6,2.6),this.yaw+=this.yawRate*t;const Gt=Math.sin(this.yaw),Lt=Math.cos(this.yaw);p=this.vx*Gt+this.vz*Lt,_=this.vx*Math.cos(this.yaw)+this.vz*-Math.sin(this.yaw),this.x+=this.vx*t,this.z+=this.vz*t;const te=n.heightAt(this.x,this.z);if(this.y<=te+.03)this.y=te,this.vy=0,this.airborne=!1;else if(this.vy-=Ss*t,this.y+=this.vy*t,this.y<=te){const W=Math.abs(this.vy);this.y=te,this.vy=0,this.airborne=!1,W>3&&(this.onImpact?.(W*.8),this.impactCooldown=.2)}else this.airborne=!0;!this.airborne&&this.y<te-.01&&(this.y=te),this.y>te+.03&&(this.airborne=!0),(this.surface==="grass"||this.surface==="sand")&&(this.vx*=1-.9*t,this.vz*=1-.9*t),this.speed=Math.hypot(this.vx,this.vz)*Math.sign(p||1),this.airborne||this.resolveStatic(n),this.resolveObstacles(r);const Ee=this.spec.topSpeed/3.6+5,I=Math.hypot(this.vx,this.vz);if(I>Ee){const W=Ee/I;this.vx*=W,this.vz*=W}this.slipAngle=Math.atan2(_,Math.abs(p)+.4),this.slip=rt(Math.abs(_)/Math.max(2,_t)+this.wheelspin*.35,0,1.2),this.latAccel=p*this.yawRate,this.longAccel=(Math.abs(this.vx*d+this.vz*g)-this.lastSpeed)/t,this.lastSpeed=Math.abs(this.vx*d+this.vz*g),this.longAccel>30&&(this.longAccel=30),this.longAccel<-30&&(this.longAccel=-30),(this.y<-.15||n.isWater(this.x,this.z)&&this.surface==="water"&&this.y<.2)&&(this.inWater||(this.inWater=!0,this.onSplash?.()),this.vx*=1-2.5*t,this.vz*=1-2.5*t),this.damage>.75&&this.surface==="asphalt"&&this.smokeTimer>.14&&(this.smokeTimer=0)}resolveStatic(t){const e=this.spec.length*.46,n=this.spec.width*.47,i=t.colliders.resolveCar(this.x,this.z,this.yaw,e,n,1);if(!i)return;this.x+=rt(i.x,-2,2),this.z+=rt(i.z,-2,2);const r=this.vx*i.nx+this.vz*i.nz;if(r<0){const o=Math.abs(r),a=Math.hypot(this.vx,this.vz);this.vx-=i.nx*r*1.18,this.vz-=i.nz*r*1.18,this.vx*=.86,this.vz*=.86;const c=Math.hypot(this.vx,this.vz);if(c>Math.max(a,1.5)){const l=Math.max(a,1.5)/c;this.vx*=l,this.vz*=l}o>.6&&(this.damage=Math.min(1,this.damage+o*.012),this.impactCooldown<=0&&(this.impactCooldown=.18,this.onImpact?.(o)))}}resolveObstacles(t){if(!t.length)return;const e=this.spec.length*.48,n=this.spec.width*.5,i=Math.max(n,e*.55);for(const r of t){const o=this.x-r.x,a=this.z-r.z,c=Math.hypot(o,a),l=i+r.r;if(c<l&&c>1e-4){const h=o/c,u=a/c,f=l-c;this.x+=h*Math.min(f,.6),this.z+=u*Math.min(f,.6);const d=Math.hypot(this.vx,this.vz),g=(this.vx-r.vx)*h+(this.vz-r.vz)*u;if(g<0){this.vx-=h*g*1.1,this.vz-=u*g*1.1,this.vx*=.9,this.vz*=.9;const m=Math.hypot(this.vx,this.vz),v=Math.max(d,Math.hypot(r.vx,r.vz)+2.5);if(m>v){const p=v/m;this.vx*=p,this.vz*=p}-g>3&&this.impactCooldown<=0&&(this.impactCooldown=.25,this.damage=Math.min(1,this.damage+-g*.004),this.onImpact?.(-g))}}}}syncVisuals(t,e,n){const i=Ei(this.prev.x,this.x,t),r=Ei(this.prev.z,this.z,t),o=Ei(this.prev.y,this.y,t),a=this.prev.yaw+Ix(this.yaw-this.prev.yaw)*t,c=this.visual;c.root.position.set(i,o,r),c.root.rotation.y=a;const l=Math.sin(a),h=Math.cos(a),u=Math.cos(a),f=-Math.sin(a),d=this.spec.wheelbase,g=this.spec.track||.4,m=n.heightAt(i+l*d*.5+u*g*.5,r+h*d*.5+f*g*.5),v=n.heightAt(i+l*d*.5-u*g*.5,r+h*d*.5-f*g*.5),p=n.heightAt(i-l*d*.5+u*g*.5,r-h*d*.5+f*g*.5),_=n.heightAt(i-l*d*.5-u*g*.5,r-h*d*.5-f*g*.5),M=-Math.atan2((m+v)/2-(p+_)/2,d),x=Math.atan2((v+_)/2-(m+p)/2,g),T=rt(-this.longAccel*.0062,-.075,.075),A=rt(this.latAccel*.0055,-.085,.085),C=M+T+(this.airborne?rt(-this.vy*.012,-.06,.06):0),P=x+A;this.bodyPitch=Ze(this.bodyPitch,C,8,Math.max(e,.001)),this.bodyRoll=Ze(this.bodyRoll,P,8,Math.max(e,.001));const b=this.spec.bike?rt(-Math.atan2(this.speed*this.yawRate,Ss),-.58,.58):0;c.body.rotation.set(this.bodyPitch,0,this.bodyRoll+b),c.body.position.y=this.airborne?0:Math.abs(this.bodyRoll)*.12;const S=this.speed*e/Math.max(.1,this.spec.wheelRadius);for(let F=0;F<c.wheels.length;F++){const z=c.wheels[F],K=i+u*z.x+l*z.z,X=r+f*z.x+h*z.z,q=n.heightAt(K,X),nt=rt(q+z.radius-o,-.1,z.radius+.3);z.pivot.position.y=Ze(z.pivot.position.y,this.airborne?z.radius-rt(this.y-q,0,.6):nt,18,Math.max(e,.001));let H=S;this.handbrake&&!z.front&&(H*=.05),this.airborne&&(H=this.throttleInput>.1?S*.4:S*.95),z.spin.rotation.x+=H,this.wheelHeights[F]=z.pivot.position.y-z.radius}c.setBrake(this.brakeInput>.08||this.handbrake),c.setSteering(this.steer);const L=this.reverse?-1:Math.abs(this.speed)<.4&&this.throttleInput<.05?0:this.gear;c.setDashboard({rpm:this.rpm,redline:this.spec.redline,speed:this.kmh,gear:L,throttle:this.throttleInput,brake:this.brakeInput}),c.setWeather(this.wet)}setHeadlights(t){this.visual.nodes.lightsOn=t,this.visual.setHeadlights(t)}get headlightsOn(){return this.visual.nodes.lightsOn??!1}get driftIntensity(){return rt(this.slip*1.2+Math.abs(this.slipAngle)*1.5,0,1)}forwardSpeed(){return this.vx*Math.sin(this.yaw)+this.vz*Math.cos(this.yaw)}positionVector(){return new E(this.x,this.y,this.z)}}const Hr=new E;function si(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Hr.copy(t),Hr[n]=0,Hr.normalize();const l=.5*o/(o+a),h=1-Hr.angleTo(s)/c;return Math.sign(Hr[e])===1?h*l:a/(o+a)+l+l*(1-h)}class eh extends nn{constructor(t=1,e=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new E,l=new E,h=new E(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,m=new E,v=.5/o;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:m.set(1,0,0),d[_+0]=si(m,l,"z","y",r,n),d[_+1]=1-si(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),d[_+0]=1-si(m,l,"z","y",r,n),d[_+1]=1-si(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),d[_+0]=1-si(m,l,"x","z",r,t),d[_+1]=si(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),d[_+0]=1-si(m,l,"x","z",r,t),d[_+1]=1-si(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),d[_+0]=1-si(m,l,"x","y",r,t),d[_+1]=1-si(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),d[_+0]=si(m,l,"x","y",r,t),d[_+1]=1-si(m,l,"y","x",r,e);break}}static fromJSON(t){return new eh(t.width,t.height,t.depth,t.segments,t.radius)}}function g_(s){if(!s.attributes.uv){const t=s.attributes.position.count;s.setAttribute("uv",new He(new Float32Array(t*2),2))}return s.attributes.normal||s.computeVertexNormals(),s.clearGroups(),s}function ar(s){const t=s.filter(r=>r.attributes.position.count>0).map(g_),n=t.every(r=>r.index!==null)?t:t.map(r=>r.index?r.toNonIndexed():r),i=Zr(n,!1);if(!i)throw new Error("car part merge failed");return i.computeBoundingSphere(),i}function bt(s,t,e,n,i,r,o=0,a=0,c=0){const l=new nn(s,t,e);return o&&l.rotateX(o),a&&l.rotateY(a),c&&l.rotateZ(c),l.translate(n,i,r),l}function yn(s,t,e,n=8){const i=new E().subVectors(t,s),r=i.length(),o=new Me(e,e,r,n,1);o.translate(0,r/2,0);const a=new Ui().setFromUnitVectors(new E(0,1,0),i.normalize());return o.applyQuaternion(a),o.translate(s.x,s.y,s.z),o}function Ko(s){const t=[];for(const r of s)for(const o of r)t.push(o.x,o.y,o.z);const e=s[0].length,n=[];for(let r=0;r<s.length-1;r++)for(let o=0;o<e-1;o++){const a=r*e+o,c=a+1,l=(r+1)*e+o,h=l+1;n.push(a,c,h,a,h,l)}const i=new Ie;return i.setAttribute("position",new ie(t,3)),i.setIndex(n),i.computeVertexNormals(),i}const Es=.14,v_={metalness:0,roughness:.7,envMapIntensity:.11,specularIntensity:.4},x_=.1,__=[[0,0],[.46,0],[.8,.045],[.95,.14],[1,.34],[1,.6],[.975,.82],[.86,.955],[.55,1],[0,1],[-.55,1],[-.86,.955],[-.975,.82],[-1,.6],[-1,.34],[-.95,.14],[-.8,.045],[-.46,0]];function M_(s,t,e){const n=__,i=n.length,r=[],o=[],a=[],c=h=>{const u=[],f=(h.yb+h.yt)/2;(h.yt-h.yb)/2;for(const[d,g]of n){const m=d*h.w*t,v=f+(g-.5)*(h.yt-h.yb);u.push([m,Math.max(h.yb+.005,v)])}return u};for(let h=0;h<s.length;h++){const u=c(s[h]);for(let f=0;f<i;f++)r.push(u[f][0],u[f][1],s[h].z),o.push(f/i,s[h].z/2)}for(let h=0;h<s.length-1;h++){const u=(s[h].z+s[h+1].z)/2,f=!!e&&u>e.z0&&u<e.z1;for(let d=0;d<i;d++){if(f&&d>=7&&d<=10)continue;const g=(d+1)%i,m=h*i+d,v=h*i+g,p=(h+1)*i+g,_=(h+1)*i+d;a.push(m,v,p,m,p,_)}}for(const h of[0,1]){const u=h===0?0:s.length-1,f=s[u],d=r.length/3;r.push(0,(f.yb+f.yt)/2,f.z+(h===0?-.04:.04)),o.push(.5,.5);for(let g=0;g<i;g++){const m=(g+1)%i,v=u*i+g,p=u*i+m;h===0?a.push(d,p,v):a.push(d,v,p)}}const l=new Ie;return l.setAttribute("position",new ie(r,3)),l.setAttribute("uv",new ie(o,2)),l.setIndex(a),l.computeVertexNormals(),l}function y_(s){const t=[],e=[],n=[],r=(a,c)=>{const l=c/10*Wn,h=Math.cos(l),u=Math.sin(l),f=.7,d=(a.yb+a.yt)/2+Math.sign(u)*Math.pow(Math.abs(u),f)*((a.yt-a.yb)/2),g=(d-a.yb)/Math.max(.001,a.yt-a.yb),m=a.w*(1-Es*rt(g,0,1));return[Math.sign(h)*Math.pow(Math.abs(h),f)*m,d]};for(let a=0;a<s.length;a++)for(let c=0;c<10;c++){const l=r(s[a],c);t.push(l[0],l[1],s[a].z),e.push(c/10,a/s.length)}for(let a=0;a<s.length-1;a++)for(let c=0;c<10;c++){const l=(c+1)%10,h=a*10+c,u=a*10+l,f=(a+1)*10+l,d=(a+1)*10+c;n.push(h,u,f,h,f,d)}for(const a of[0,1]){const c=a===0?0:s.length-1,l=s[c],h=t.length/3;t.push(0,(l.yb+l.yt)/2,l.z),e.push(.5,.5);for(let u=0;u<10;u++){const f=c*10+u,d=c*10+(u+1)%10;a===0?n.push(h,d,f):n.push(h,f,d)}}const o=new Ie;return o.setAttribute("position",new ie(t,3)),o.setAttribute("uv",new ie(e,2)),o.setIndex(n),o.computeVertexNormals(),o}function S_(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createImageData(128,128);let i=987654321;const r=()=>(i=(i*1664525+1013904223)%4294967296,i/4294967296);for(let a=0;a<16384;a++){const c=(r()-.5)*.9,l=(r()-.5)*.9,h=1,u=Math.hypot(c,l,h);n.data[a*4]=(c/u*.5+.5)*255,n.data[a*4+1]=(l/u*.5+.5)*255,n.data[a*4+2]=(h/u*.5+.5)*255,n.data[a*4+3]=255}e.putImageData(n,0,0);const o=new xi(t);return o.wrapS=o.wrapT=fs,o.repeat.set(18,18),o.colorSpace=Wi,o}function b_(){const s=document.createElement("canvas");s.width=256,s.height=128;const t=s.getContext("2d");t.fillStyle="#e8e6dc",t.fillRect(0,0,256,128),t.strokeStyle="#2d3c4c",t.lineWidth=8,t.strokeRect(6,6,244,116),t.fillStyle="#1c2630",t.font='bold 44px "Arial Narrow", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("STREETLINE",128,56),t.font='600 22px "Segoe UI", sans-serif',t.fillText("SUNSET STATE",128,96);const e=new xi(s);return e.colorSpace=Je,e}function td(s,t=0,e=0){const n=s.getContext("2d");n.globalCompositeOperation="source-over",n.clearRect(0,0,512,256);let i=335591;const r=()=>(i=i*1664525+1013904223>>>0,i/4294967296);for(let a=0;a<230;a++){const c=r()*512,l=r()*256,h=.6+r()*2.4,u=n.createRadialGradient(c,l,0,c,l,h*2.7);u.addColorStop(0,`rgba(216,234,248,${.3+r()*.38})`),u.addColorStop(.5,`rgba(184,208,228,${.13+r()*.16})`),u.addColorStop(1,"rgba(172,202,226,0)"),n.fillStyle=u,n.beginPath(),n.arc(c,l,h*2.7,0,Wn),n.fill()}for(let a=0;a<58;a++){const c=r()*512,l=r()*256,h=7+r()*44;n.strokeStyle=`rgba(202,226,244,${.1+r()*.18})`,n.lineWidth=.8+r()*1.5,n.beginPath(),n.moveTo(c,l),n.quadraticCurveTo(c+(r()-.5)*5,l+h*.5,c+(r()-.5)*6,l+h),n.stroke()}n.globalCompositeOperation="destination-out";const o=(a,c,l)=>{n.save(),n.translate(512*a,270),n.rotate(c*.82+l*.08);const h=n.createLinearGradient(0,-250,0,-8);h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(.2,"rgba(0,0,0,0.35)"),h.addColorStop(.6,"rgba(0,0,0,0.88)"),h.addColorStop(1,"rgba(0,0,0,0.98)"),n.fillStyle=h,n.beginPath(),n.moveTo(-25,8),n.lineTo(25,8),n.lineTo(58,-250),n.lineTo(-58,-250),n.closePath(),n.fill(),n.restore()};o(.3,t,-1),o(.7,e,1),n.globalCompositeOperation="source-over"}function w_(){const s=document.createElement("canvas");return s.width=512,s.height=256,s}function ed(s,t,e){const n=s.getContext("2d");if(!n)return;const i=512,r=256,o=rt(t.rpm/Math.max(1,t.redline),0,1.05);rt(t.speed/260,0,1);const a=.78,c=n.createLinearGradient(0,0,0,r);c.addColorStop(0,"#070a0d"),c.addColorStop(.55,"#0b1014"),c.addColorStop(1,"#05070a"),n.fillStyle=c,n.fillRect(0,0,i,r);const l=n.createLinearGradient(0,0,0,70);l.addColorStop(0,"rgba(180,210,230,0.10)"),l.addColorStop(1,"rgba(180,210,230,0)"),n.fillStyle=l,n.fillRect(0,0,i,70),n.fillStyle="rgba(200,170,125,0.35)",n.fillRect(18,10,2,236),n.fillRect(492,10,2,236);for(let d=0;d<7;d++){const g=.62+d*.055,m=o>=g,v=224+d*11;n.beginPath(),n.arc(v,20,3.2,0,Wn),n.fillStyle=m?d>4?"#ff3b30":d>2?"#ffb02e":"#7dff9a":"rgba(255,255,255,0.09)",n.fill(),m&&(n.shadowColor=d>4?"#ff3b30":"#ffb02e",n.shadowBlur=10,n.beginPath(),n.arc(v,20,3.2,0,Wn),n.fill(),n.shadowBlur=0)}const h=(d,g,m,v,p,_,M,x,T)=>{const A=Math.PI*.75,C=Math.PI*1.5;n.lineCap="round",n.strokeStyle="rgba(255,255,255,0.09)",n.lineWidth=9,n.beginPath(),n.arc(d,g,m,A,A+C),n.stroke(),n.strokeStyle="rgba(255,64,48,0.68)",n.lineWidth=9,n.beginPath(),n.arc(d,g,m,A+C*M,A+C),n.stroke(),n.strokeStyle="rgba(255,255,255,0.045)",n.lineWidth=2;for(let b=1;b<=30;b++){const S=A+b/30*C,L=b%5===0?m-15:m-8;n.beginPath(),n.moveTo(d+Math.cos(S)*L,g+Math.sin(S)*L),n.lineTo(d+Math.cos(S)*(m-4),g+Math.sin(S)*(m-4)),n.stroke()}n.fillStyle="#6f8391",n.font='600 11px "Segoe UI", sans-serif',n.textAlign="center";for(let b=0;b<=4;b++){const S=A+b/4*C;n.fillText(String(Math.round(v*b/4)),d+Math.cos(S)*(m-28),g+Math.sin(S)*(m-28)+4)}const P=A+C*rt(p/v,0,1);n.shadowColor="#ff7a32",n.shadowBlur=9,n.strokeStyle="#ff8a3d",n.lineWidth=3,n.beginPath(),n.moveTo(d-Math.cos(P)*13,g-Math.sin(P)*13),n.lineTo(d+Math.cos(P)*(m-13),g+Math.sin(P)*(m-13)),n.stroke(),n.shadowBlur=0,n.beginPath(),n.arc(d,g,6,0,Wn),n.fillStyle="#14191d",n.fill(),n.strokeStyle="rgba(255,170,120,0.6)",n.lineWidth=1.5,n.stroke(),n.fillStyle="#f5f2ea",n.font='700 22px "Segoe UI", sans-serif',n.textAlign="center",n.fillText(x,d,g+m*.44),n.fillStyle="#7f929f",n.font='600 10px "Segoe UI", sans-serif',n.fillText(_,d,g+m*.64),n.fillStyle="rgba(255,138,61,0.8)",n.font='600 9px "Segoe UI", sans-serif',n.fillText(T,d,g+m*.78)};h(152,122,78,8e3,t.rpm,"RPM",a,String(Math.round(t.rpm/100)/10),"x1000"),h(360,122,78,260,Math.min(260,t.speed),"KM/H",.93,String(Math.round(t.speed)),"SPEED"),n.fillStyle="rgba(255,255,255,0.07)",n.fillRect(229,88,54,76),n.strokeStyle="rgba(255,255,255,0.1)",n.strokeRect(229,88,54,76),n.fillStyle="#ff9a4e",n.font='800 44px "Segoe UI", sans-serif',n.textAlign="center",n.fillText(t.gear<0?"R":t.gear===0?"N":String(t.gear),256,136),n.fillStyle="#788894",n.font='600 9px "Segoe UI", sans-serif',n.fillText("GEAR",256,155);const u=Math.floor(e/30)%2===0;n.fillStyle=t.brake>.08?"#ff3f36":"rgba(255,255,255,0.09)",n.beginPath(),n.arc(212,32,4,0,Wn),n.fill(),n.fillStyle=t.throttle>.08?"#6dff9b":"rgba(255,255,255,0.09)",n.beginPath(),n.arc(300,32,4,0,Wn),n.fill(),t.brake>.08&&u&&(n.fillStyle="rgba(255,63,54,0.7)",n.font='700 9px "Segoe UI", sans-serif',n.fillText("BRAKE",212,54));const f=(d,g,m,v,p)=>{n.fillStyle="rgba(255,255,255,0.12)",n.fillRect(d,g,m,3),n.fillStyle=p,n.fillRect(d,g,m*rt(v,0,1),3)};n.textAlign="left",n.fillStyle="#6f8391",n.font='600 9px "Segoe UI", sans-serif',n.fillText("FUEL",48,227),f(48,231,96,.72,"#ffb04a"),n.fillText("TEMP",368,227),f(368,231,96,.55,"#72caff"),n.textAlign="center",n.fillStyle="rgba(220,232,240,0.55)",n.font='600 10px "Segoe UI", sans-serif',n.fillText("STREETLINE  ·  DRIVER DISPLAY",256,248)}function T_(s){const t=new xi(s);return t.colorSpace=Je,t.anisotropy=4,t}function lr(s,t,e,n=8){const i=new E().subVectors(t,s),r=i.length(),o=new wi(e,Math.max(.001,r-e*2),3,n),a=new Ui().setFromUnitVectors(new E(0,1,0),i.normalize());return o.applyQuaternion(a),o.translate((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2),o}function la(s,t,e,n=.02,i=2){return new eh(s,t,e,i,n)}function Yt(s,t,e,n,i,r,o=.02,a=0,c=0,l=0,h=2){const u=la(s,t,e,o,h);return a&&u.rotateX(a),c&&u.rotateY(c),l&&u.rotateZ(l),u.translate(n,i,r),u}function gf(s){const t=new ye,e=new ye;t.add(e);const n={},i=s.length,r=s.width,o=s.shape,a=S_(),c=new $r({color:s.paint[0].hex,...v_,emissive:s.paint[0].hex,emissiveIntensity:0,normalMap:a,normalScale:new Q(.03,.03)}),l=new $r({color:660508,metalness:.08,roughness:.08,transparent:!0,opacity:.82,envMapIntensity:1.3,clearcoat:1,clearcoatRoughness:.04,side:dn,depthWrite:!1}),h=new It({color:527635,metalness:.62,roughness:.12,envMapIntensity:1.25,side:dn}),u=new It({color:12830924,metalness:1,roughness:.18,envMapIntensity:1.35}),f=new It({color:1316376,metalness:.2,roughness:.72}),d=new It({color:921360,roughness:.94,metalness:.02}),g=new It({color:10331049,metalness:.96,roughness:.2,envMapIntensity:1.25}),m=new It({color:1184791,metalness:.7,roughness:.46,envMapIntensity:.6}),v=new It({color:5922402,metalness:.9,roughness:.4}),p=new It({color:11680298,metalness:.4,roughness:.5}),_=new It({color:14674418,emissive:16773840,emissiveIntensity:1.6,roughness:.18,metalness:.4}),M=new It({color:3802887,emissive:16719647,emissiveIntensity:.18,roughness:.3}),x=new It({color:5908992,emissive:16749592,emissiveIntensity:.65,roughness:.4}),T=new kt(s.interior).lerp(new kt(3418918),.2),A=new kt(s.interior).lerp(new kt(6969417),.2),C=new It({color:T,roughness:.78,metalness:.03}),P=new It({color:2237995,roughness:.64,metalness:.05}),b=new It({color:A,roughness:.62,metalness:.04}),S=new It({color:T,roughness:.8,metalness:.02}),L=new It({color:723465,roughness:.72,metalness:.03}),F=new It({color:1644052,roughness:.94,metalness:.01}),z=new It({color:12030822,roughness:.66,metalness:.02}),K=new It({color:9344154,metalness:.92,roughness:.26,envMapIntensity:1.15}),X=new It({color:855568,roughness:.6,metalness:.1}),q=new It({color:1118998,roughness:.36,metalness:.42}),nt=new It({color:526346,roughness:1,metalness:0}),H=new It({color:10187353,roughness:.72,metalness:.01}),vt=new It({color:1710880,roughness:.82,metalness:.03}),_t=new $r({color:1055266,metalness:.72,roughness:.08,envMapIntensity:1.4,clearcoat:1}),Ct=new Oe({color:16747330,toneMapped:!1}),$t=new Oe({color:16756834,toneMapped:!1}),le=document.createElement("canvas");le.width=256,le.height=128;const ve=new xi(le);ve.colorSpace=Je;const xe=new Oe({map:ve,toneMapped:!1}),j=w_();ed(j,{rpm:s.idle,redline:s.redline,speed:0,gear:1,throttle:0,brake:0},0);const st=T_(j),Rt=new Oe({map:st,toneMapped:!1}),Gt=new It({map:b_(),roughness:.6,metalness:.1}),Lt=document.createElement("canvas");Lt.width=512,Lt.height=256,td(Lt);const te=new xi(Lt);te.colorSpace=Je,te.wrapS=te.wrapT=fs;const Ee=new Oe({map:te,transparent:!0,opacity:.85,depthWrite:!1,side:dn,toneMapped:!1}),I=[],W=[],Z=[],J=[],et=[],gt=[],lt=[],xt=[],re=[],ee=[],R=!!s.bike,y=s.wheelbase,N=o.beltFront,Y=o.beltRear,V=i/2;let $=null,Ot=null,pt=null,Bt=!1,zt=0,ut=!1,Et=0,Zt=0;const Vt=()=>{n.cockpitGlass&&(n.cockpitGlass.visible=ut&&Et>.08)};if(R){const dt=[],jt=s.wheelRadius,de=y/2,_e=-y/2;dt.push(yn(new E(0,jt*.72,_e+.05),new E(0,.78,de-.25),.05)),dt.push(yn(new E(0,jt*.72,_e),new E(0,1.02,.18),.06)),ee.push(bt(.26,.3,.5,0,.52,-.1)),Z.push(yn(new E(.06,jt,_e),new E(.06,.52,-.18),.035,6)),Z.push(yn(new E(-.06,jt,_e),new E(-.06,.52,-.18),.035,6));for(const w of[-1,1])Z.push(yn(new E(w*.075,jt,de),new E(w*.075,.94,de-.28),.026,6));const gn=new Jn(1,14,10);gn.scale(.24,.19,.36),gn.translate(0,.92,.12),I.push(gn),ee.push(bt(.26,.08,.5,0,.9,-.42)),I.push(bt(.22,.14,.38,0,.94,-.62)),I.push(bt(.26,.28,.2,0,.98,de-.35,.2)),J.push(bt(.2,.16,.03,0,1.1,de-.42,-.4)),gt.push(new Jn(.075,8,6).translate(0,.94,de-.3)),Z.push(yn(new E(-.32,1.05,de-.38),new E(.32,1.05,de-.38),.018,6));for(const w of[-1,1])ee.push(bt(.11,.04,.04,w*.3,1.05,de-.38));Z.push(yn(new E(.14,.55,-.1),new E(.19,.62,-.62),.055,8));const An=new bn(jt+.04,.035,4,12,Math.PI);An.rotateY(Math.PI/2),An.translate(0,jt,de),I.push(An);const Xe=new bn(jt+.05,.035,4,12,Math.PI);Xe.rotateY(Math.PI/2),Xe.translate(0,jt,_e),I.push(Xe),lt.push(bt(.08,.05,.03,0,.85,_e-.02));const Nt=new ye;Nt.position.set(0,.055,.3),e.add(Nt),n.cockpit=Nt;const Pe=new tt(new hn(.19,.1).rotateY(Math.PI).rotateX(-.22).translate(0,1.29,.19),Rt);Nt.add(Pe),n.gauge=Pe;const Qe=new tt(Yt(.24,.13,.09,0,1.29,.25,.025,-.2),X);Nt.add(Qe);for(const w of[-1,1]){Nt.add(new tt(yn(new E(w*.3,1.06,de-.4),new E(w*.37,1.17,de-.43),.012,6),u));const D=new tt(Yt(.09,.055,.025,w*.38,1.2,de-.44,.012,0,w*-.18),f);Nt.add(D);const O=new tt(new hn(.075,.042).rotateY(Math.PI+w*.18).translate(w*.38,1.2,de-.455),_t);Nt.add(O)}const sn=new ye,he=[],we=[];for(const w of[-1,1]){he.push(Yt(.055,.06,.07,w*.29,1.07,de-.39,.018,0,0,0));for(let D=0;D<4;D++)he.push(lr(new E(w*.263,1.055+D*.013,de-.38),new E(w*.263,1.055+D*.013,de-.44),.008,6));we.push(lr(new E(w*.29,1.03,de-.36),new E(w*.19,.9,de-.76),.047,8))}const vn=new tt(ar(he),H),qe=new tt(ar(we),vt);sn.add(qe,vn),sn.visible=!1,Nt.add(sn),n.wheelHands=sn;const Rn=new ye,qn=new tt(new wi(.14,.36,4,8),new It({color:1776671,roughness:.7}));qn.position.set(0,1.26,-.26),qn.rotation.x=.42,Rn.add(qn);const an=new tt(new Jn(.125,12,10),c);an.position.set(0,1.52,-.06),Rn.add(an);for(const w of[-1,1]){const D=new tt(new wi(.035,.32,3,6),P);D.position.set(w*.16,1.26,.1),D.rotation.x=-.85,D.rotation.z=w*.25,Rn.add(D);const O=new tt(new wi(.05,.3,3,6),P);O.position.set(w*.16,.78,-.24),O.rotation.x=-.4,Rn.add(O)}e.add(Rn),n.rider=Rn,J.push(bt(.22,.18,.02,0,1.18,de-.44,-.35)),Z.push(...dt)}else{const dt=[{z:-V,w:r*.43,yb:s.clearance+.09,yt:o.tail-.13},{z:-V+.16,w:r*.5,yb:s.clearance+.02,yt:o.tail-.03},{z:-V+.7,w:r*.49,yb:s.clearance,yt:o.beltRear},{z:-y/2,w:r*.5,yb:s.clearance,yt:o.beltRear+.02},{z:-.1,w:r*.5,yb:s.clearance,yt:(o.beltRear+N)/2},{z:y/2,w:r*.5,yb:s.clearance,yt:N+.01},{z:o.glassFront,w:r*.495,yb:s.clearance+.01,yt:o.hood+.005},{z:V-.4,w:r*.485,yb:s.clearance+.02,yt:o.hood-.04},{z:V-.05,w:r*.44,yb:s.clearance+.07,yt:o.nose+.02},{z:V,w:r*.38,yb:s.clearance+.12,yt:o.nose-.08}];if(o.van&&(dt[2].yt=2,dt[3].yt=o.roofY,dt[4].yt=o.roofY,dt[5].yt=o.roofY,dt[6].yt=2.2,dt[7].yt=1.9,dt[0].yt=1.3,dt[1].yt=1.5,dt[9].yt=o.nose),!o.van){const B=o.glassRear;let ht=dt[0],Pt=dt[dt.length-1];for(let _n=0;_n<dt.length-1;_n++)if(B>=dt[_n].z&&B<=dt[_n+1].z){ht=dt[_n],Pt=dt[_n+1];break}const me=rt((B-ht.z)/Math.max(1e-4,Pt.z-ht.z),0,1);dt.push({z:B,w:ht.w+(Pt.w-ht.w)*me,yb:ht.yb+(Pt.yb-ht.yb)*me,yt:ht.yt+(Pt.yt-ht.yt)*me}),dt.sort((_n,ei)=>_n.z-ei.z)}const jt=M_(dt,1,o.van?void 0:{z0:o.glassRear,z1:o.glassFront});if(I.push(jt),W.push(bt(r*.8,.1,i*.86,0,s.clearance-.02,0)),o.van){J.push(bt(r*.8,.62+.18,.02,0,1.62+.08,o.glassFront-.01,-.12));for(const Pt of[-1,1])J.push(bt(.02,.62,1.15,Pt*(r/2-.02),1.62,o.glassFront-.75)),W.push(bt(.05,.06,1.3,Pt*(r/2-.01),1.62+.62/2+.03,o.glassFront-.75));for(const Pt of[-1,1])W.push(bt(.02,1,.02,Pt*(r/2-.03),1.2,-.5))}else{const B=[{z:o.glassRear,w:r*.47*o.cabinInset,yb:o.beltRear-.02,yt:o.beltRear+.03},{z:o.roofRear,w:r*.44*o.cabinInset,yb:o.beltRear+.02,yt:o.roofY-.01},{z:o.roofFront,w:r*.44*o.cabinInset,yb:N+.02,yt:o.roofY},{z:o.glassFront,w:r*.47*o.cabinInset,yb:N-.02,yt:N+.04}];o.bed&&(B[0]={z:o.glassRear,w:r*.49,yb:o.beltRear-.02,yt:o.beltRear+.03},B[1]={z:o.roofRear,w:r*.46,yb:o.beltRear+.02,yt:o.roofY-.01},B[2]={z:o.roofFront,w:r*.46,yb:N+.02,yt:o.roofY},B[3]={z:o.glassFront,w:r*.49,yb:N-.02,yt:N+.04}),J.push(y_(B));const ht=Math.abs(o.roofFront-o.roofRear),Pt=r*.44*o.cabinInset*2*.94+.02,me=(o.roofFront+o.roofRear)/2;I.push(Yt(Pt+.035,.055,ht+.12,0,o.roofY+.004,me,.026)),J.push(Yt(Pt*.32,.012,ht*.28,0,o.roofY+.036,me,.006)),W.push(bt(Pt*.36,.008,ht*.31,0,o.roofY+.041,me)),I.push(Yt(Pt*.99,.04,.075,0,o.roofY-.004,o.roofFront-.005,.014)),I.push(Yt(Pt*.97,.036,.07,0,o.roofY-.004,o.roofRear+.005,.014)),o.roofRails&&(W.push(Yt(.055,.05,ht*.94,Pt/2-.03,o.roofY+.045,me,.018)),W.push(Yt(.055,.05,ht*.94,-Pt/2+.03,o.roofY+.045,me,.018)));const _n=Math.max(.2,o.glassFront-o.glassRear),ei=o.glassRear+_n*.55,ho=un=>{let Pn=B[0],ni=B[B.length-1];for(let kn=0;kn<B.length-1;kn++)if(un>=B[kn].z&&un<=B[kn+1].z){Pn=B[kn],ni=B[kn+1];break}const ci=rt((un-Pn.z)/Math.max(1e-4,ni.z-Pn.z),0,1);return{w:Pn.w+(ni.w-Pn.w)*ci,yb:Pn.yb+(ni.yb-Pn.yb)*ci,yt:Pn.yt+(ni.yt-Pn.yt)*ci}},_h=(un,Pn,ni)=>{if(Pn-un<.14)return;const ci=4,kn=[];for(const Ji of[0,.5,1]){const Yn=[];for(let Qi=0;Qi<ci;Qi++){const fo=un+(Pn-un)*Qi/(ci-1),ms=ho(fo),Fa=ms.yt-ms.yb,Eh=Fa>.1?ms.yb+.008+(Fa-.016)*Ji:(ms.yb+ms.yt)/2,Bf=rt((Eh-ms.yb)/Math.max(.001,Fa),0,1);Yn.push(new E(ni*(ms.w*(1-Es*Bf)+.004),Eh,fo))}kn.push(Yn)}et.push(Ko(kn))};for(const un of[-1,1])_h(ei+.04,o.glassFront-.06,un),_h(o.glassRear+.04,ei-.04,un);const Cr=ho(o.glassRear+.01),Pr=ho(o.roofRear-.01),Mh=Math.max(.001,Math.hypot(o.roofY-o.beltRear,o.roofRear-o.glassRear)),yh=(o.roofRear-o.glassRear)/Mh*.012,uo=-(o.roofY-o.beltRear)/Mh*.012,Ua=Cr.yb+.03+yh,Na=Pr.yt-.012+yh,kf=rt((Ua-Cr.yb)/Math.max(.001,Cr.yt-Cr.yb),0,1),Of=rt((Na-Pr.yb)/Math.max(.001,Pr.yt-Pr.yb),0,1),Sh=Cr.w*(1-Es*kf)-.012,bh=Pr.w*(1-Es*Of)-.012;et.push(Ko([[new E(-Sh,Ua,o.glassRear+.01+uo),new E(Sh,Ua,o.glassRear+.01+uo)],[new E(-bh,Na,o.roofRear-.01+uo),new E(bh,Na,o.roofRear-.01+uo)]]));for(const un of[-1,1]){const Pn=[];for(const ci of[0,.5,1]){const kn=[];for(const Ji of[-.048,.048]){const Yn=ho(ei+Ji),Qi=Yn.yb+.008+(Yn.yt-Yn.yb-.016)*ci,fo=rt((Qi-Yn.yb)/Math.max(.001,Yn.yt-Yn.yb),0,1);kn.push(new E(un*(Yn.w*(1-Es*fo)+.009),Qi,ei+Ji))}Pn.push(kn)}I.push(Ko(Pn));const ni=[];for(const ci of[0,1]){const kn=[];for(let Ji=0;Ji<4;Ji++){const Yn=o.glassRear+_n*Ji/3,Qi=Y+(N-Y)*((Yn-o.glassRear)/_n);kn.push(new E(un*(r*.435+(r*.47*o.cabinInset-r*.435)*ci),Qi-.062+.068*ci,Yn))}ni.push(kn)}I.push(Ko(ni)),Z.push(bt(.014,.012,ht*.9,un*(Pt/2+.005),o.roofY-.018,me))}const wh=r*.47*o.cabinInset*(1-Es*.5),Th=r*.44*o.cabinInset*(1-Es);for(const un of[-1,1]){const Pn=yn(new E(un*wh,N+.02,o.glassFront-.02),new E(un*Th,o.roofY-.02,o.roofFront),.05,8);I.push(Pn);const ni=yn(new E(un*wh,o.beltRear+.02,o.glassRear+.02),new E(un*Th,o.roofY-.02,o.roofRear),.068,8);I.push(ni)}Z.push(bt(Pt*.82,.012,.012,0,o.beltRear+.025,o.glassRear+.018))}if(o.bed){const B=o.glassRear-.15,ht=-V+.08,Pt=B-ht,me=(B+ht)/2;I.push(bt(.09,.45,Pt,r*.49,1.4,me)),I.push(bt(.09,.45,Pt,-r*.49,1.4,me)),I.push(bt(r*.98,.45,.09,0,1.4,ht)),W.push(bt(r*.9,.04,Pt-.1,0,1.22,me))}const de=[-y/2,y/2];for(const B of de)for(const ht of[-1,1]){const Pt=ht*s.track/2,me=new bn(s.wheelRadius+.055,.045,5,16,Math.PI);me.rotateY(Math.PI/2),me.translate(Pt+ht*.1+ht*.02,s.wheelRadius,B),I.push(me);const _n=new bn(s.wheelRadius+.07,.024,4,18,Math.PI);_n.rotateY(Math.PI/2),_n.translate(ht*(r*.5+.015),s.wheelRadius+.005,B),I.push(_n);const ei=new _r(s.wheelRadius*1.22,18);ei.rotateY(ht*Math.PI/2),ei.translate(Pt-ht*.1,s.wheelRadius,B),W.push(ei)}for(const B of[-1,1])for(const ht of de)I.push(Yt(.06,.2,y*.34,B*r*.495,Y-.2,ht,.035));for(const B of[-1,1])W.push(bt(.05,.1,y*1.02,B*(r*.44),s.clearance+.04,0));I.push(Yt(r*.9,.22,.16,0,o.nose-.14,V-.06,.055)),W.push(bt(r*.86,.1,.2,0,s.clearance+.07,V-.02)),I.push(Yt(r*.9,.2,.14,0,o.tail-.17,-V+.05,.05)),W.push(bt(r*.7,.12,.1,0,s.clearance+.08,-V+.02)),W.push(Yt(r*.86,.035,.2,0,s.clearance+.035,V+.015,.012)),W.push(Yt(r*.78,.09,.17,0,s.clearance+.12,-V+.025,.015));for(let B=0;B<4;B++)W.push(bt(.014,.12,.2,-r*.27+B*r*.18,s.clearance+.075,-V+.035));for(const B of[-1,1])W.push(Yt(.045,.065,y*.9,B*r*.493,s.clearance+.115,0,.012)),W.push(bt(.11,.012,.07,B*(r*.42),s.clearance+.12,V+.05,.12)),W.push(bt(.026,.13,.09,B*(r*.455),s.clearance+.065,-y/2-.32));const _e=r*.46;W.push(bt(_e,.17,.05,0,o.nose-.2,V+.005));for(let B=0;B<4;B++)Z.push(bt(_e*.94,.011,.018,0,o.nose-.26+B*.04,V+.022));for(let B=0;B<7;B++)W.push(bt(.012,.155,.012,-_e*.42+B*(_e*.14),o.nose-.2,V+.03));Z.push(bt(_e+.02,.014,.018,0,o.nose-.29,V+.026)),Z.push(bt(_e+.02,.014,.018,0,o.nose-.11,V+.026)),Z.push(bt(.014,.19,.018,_e/2+.005,o.nose-.2,V+.026)),Z.push(bt(.014,.19,.018,-_e/2-.005,o.nose-.2,V+.026));const gn=new tt(new Me(.038,.038,.012,20).rotateX(Math.PI/2),u);gn.position.set(0,o.nose-.155,V+.04),e.add(gn),W.push(bt(r*.6,.1,.05,0,s.clearance+.205,V+.035));for(const B of[-1,1])W.push(bt(r*.225,.12,.055,B*r*.3,o.nose-.04,V-.045)),gt.push(bt(r*.19,.078,.04,B*r*.3,o.nose-.035,V-.006,0,0,B*.02)),Z.push(new Me(.035,.035,.04,18).rotateX(Math.PI/2).translate(B*r*.27,o.nose-.055,V+.006)),gt.push(bt(r*.22,.018,.014,B*r*.3,o.nose-.105,V+.012)),xt.push(bt(.085,.034,.02,B*r*.425,o.nose-.12,V-.01)),gt.push(new Me(.03,.03,.022,14).rotateX(Math.PI/2).translate(B*r*.36,s.clearance+.22,V+.005));lt.push(bt(r*.62,.028,.02,0,o.tail-.075,-V-.006));for(const B of[-1,1])W.push(bt(r*.245,.15,.035,B*r*.33,o.tail-.105,-V-.005)),lt.push(bt(r*.2,.105,.025,B*r*.33,o.tail-.105,-V-.024)),lt.push(bt(r*.06,.022,.012,B*r*.39,o.tail-.075,-V-.04)),xt.push(bt(.03,.06,.014,B*r*.43,o.tail-.13,-V-.018));lt.push(bt(r*.4,.016,.012,0,o.roofY-.105,o.glassRear+.012)),Z.push(new Me(.026,.026,.008,18).rotateX(Math.PI/2).translate(0,o.tail-.17,-V-.022)),I.push(Yt(r*.64,.034,.13,0,o.tail+.02,-V+.12,.012)),W.push(bt(r*.8,.1,.1,0,s.clearance+.06,-V+.03));for(const B of[-.22,0,.22])W.push(bt(.022,.065,.13,B,s.clearance+.075,-V+.05));const An=new hn(.4,.2);An.rotateY(Math.PI),An.translate(0,s.clearance+.33,-V-.028);const Xe=new tt(An,Gt);e.add(Xe);for(const B of[-1,1])gt.push(bt(.05,.012,.014,B*.22,s.clearance+.45,-V-.024));for(const B of[-1,1])Z.push(new Me(.052,.056,.2,14).rotateX(Math.PI/2).translate(B*r*.32,s.clearance+.1,-V-.03)),W.push(new Me(.04,.044,.21,12).rotateX(Math.PI/2).translate(B*r*.32,s.clearance+.1,-V-.035));for(const B of[-1,1]){const ht=B*(r/2+.075),Pt=o.glassFront-.16,me=N+.03;I.push(Yt(.12,.045,.07,B*(r/2+.015),me-.02,Pt,.014)),I.push(Yt(.19,.1,.085,ht,me+.03,Pt,.024,0,B*-.05)),J.push(bt(.155,.065,.01,ht-B*.008,me+.03,Pt-.045)),xt.push(bt(.1,.012,.02,ht,me-.002,Pt-.015)),Z.push(bt(.02,.018,.065,ht+B*.085,me+.03,Pt-.02))}for(const B of[-1,1]){for(const Pt of[-.45,.55])Z.push(Yt(.14,.028,.025,B*(r*.492),(N+Y)/2-.22,Pt,.01));const ht=[o.glassFront-1.3,.08,o.glassRear+1.05];for(const Pt of ht)W.push(bt(.008,N-s.clearance-.27,.009,B*(r*.494),(N+s.clearance)/2+.06,Pt));W.push(yn(new E(B*r*.31,o.hood+.012,o.glassFront-.02),new E(B*r*.26,o.nose+.035,V-.18),.006,5)),W.push(yn(new E(B*r*.3,o.tail+.006,-V+.35),new E(B*r*.34,o.tail+.002,-V+.08),.006,5))}for(const B of[-1,1])I.push(Yt(r*.035,.011,i*.22,B*r*.16,o.hood+.004,V-.63,.005));if(I.push(Yt(r*.07,.009,i*.18,0,o.hood+.003,V-.55,.005)),o.spoiler===1)I.push(bt(r*.72,.045,.18,0,o.tail+.03,-V+.18,.12));else if(o.spoiler===2){for(const B of[-1,1])I.push(bt(.05,.18,.06,B*r*.28,o.tail+.09,-V+.3));I.push(bt(r*.82,.04,.28,0,o.tail+.18,-V+.3))}I.push(Yt(.06,.05,.14,0,o.roofY+.035,o.roofRear+.24,.018,.18));const Nt=o.glassRear+.55,Pe=s.clearance+.36,Qe=Math.min(s.clearance+.99,o.roofY-.135),sn=Nt+.2,he=Math.min(N-.055,Qe-.19),we=Math.min(o.glassFront-.48,sn+.92),vn=we-.032,qe=.36,Rn=rt(Qe-.31,s.clearance+.3,he-.02),qn=sn+.51,an=Math.abs(o.glassFront-o.glassRear),w=(o.glassFront+o.glassRear)/2,D=rt(s.width*.095,.15,.18),O=new ye;O.name="cockpit",e.add(O),n.cockpit=O;const G=[],k=[],at=[],ct=[],St=[],wt=[],Ht=[],Jt=[],Ft=[],se=(B,ht,Pt=!1)=>{if(!B.length)return null;const me=new tt(ar(B),ht);return me.castShadow=Pt,me.receiveShadow=!1,O.add(me),me};k.push(Yt(r*.84,.2,.42,0,he-.1,we+.19,.045,-.045)),G.push(Yt(r*.81,.048,.39,0,he+.005,we+.19,.02,-.03)),ct.push(Yt(r*.86,.22,.1,0,he-.22,we+.005,.02,-.12)),k.push(Yt(r*.7,.085,.36,0,he-.06,we+.34,.025)),wt.push(bt(r*.68,.004,.006,0,he-.024,vn)),wt.push(bt(r*.68,.004,.006,0,he+.027,vn)),St.push(bt(r*.66,.012,.012,0,he-.16,vn+.002)),O.add(new tt(bt(r*.64,.007,.012,0,he-.033,vn+.006),Ct)),ct.push(Yt(.39,.25,.1,qe,he-.045,vn+.045,.025,-.08)),ct.push(Yt(.38,.045,.22,qe,he+.065,we-.005,.02,-.22));const Te=new hn(.36,.18);Te.rotateY(Math.PI),Te.rotateY(-.12),Te.rotateX(-.12),Te.translate(qe,he-.015,vn-.045);const $e=new tt(Te,Rt);O.add($e),n.gauge=$e;for(const B of[.095,-.095])St.push(bt(.37,.006,.008,qe,he-.015+B,vn-.05));for(const B of[-1,1])St.push(bt(.006,.196,.008,qe+B*.182,he-.015,vn-.05));const Le=new hn(.27,.15);Le.rotateY(Math.PI),Le.rotateY(-.2),Le.rotateX(-.08),Le.translate(-.18,he-.02,we-.19);const Fe=new tt(Le,xe);O.add(Fe),n.screen=Fe,ct.push(Yt(.31,.185,.03,-.18,he-.02,we-.12,.015,-.08)),Ht.push(Yt(.27,.31,.12,.015,he-.28,we-.08,.02,-.1));for(let B=0;B<3;B++)St.push(new Me(.017,.017,.012,12).rotateX(Math.PI/2).translate(-.07+B*.07,he-.31,we-.02)),St.push(new Me(.011,.011,.014,12).rotateX(Math.PI/2).translate(-.07+B*.07,he-.31,we-.01));for(const B of[-.62,.52])ct.push(new Me(.046,.046,.035,16).rotateX(Math.PI/2).translate(B,he-.055,vn+.002)),St.push(new bn(.047,.005,6,20).translate(B,he-.055,vn-.018)),Ht.push(new Me(.038,.038,.012,16).rotateX(Math.PI/2).translate(B,he-.055,vn-.006));for(let B=0;B<4;B++)Ht.push(bt(.07,.004,.008,.52,he-.09+B*.015,vn-.011));const Kt=new ye,ze=new ye;ze.position.set(qe,Rn,qn),ze.rotation.x=.34;const ce=new ye;ce.add(new tt(new bn(D,.021,8,40),L)),ce.add(new tt(new bn(D,.006,5,40),z));for(const B of[-1,1]){const ht=new tt(new bn(D,.026,7,20,.62),L);ht.rotation.z=B>0?-.31:Math.PI-.31,ce.add(ht)}ce.add(new tt(la(D*1.86,.038,.022,.008),K)),ce.add(new tt(Yt(.035,D*.82,.022,0,-D*.42,.002,.008),K));const Fn=new tt(new Me(.056,.056,.038,24).rotateX(Math.PI/2),K);ce.add(Fn);const Zi=new tt(new Me(.037,.037,.012,24).rotateX(Math.PI/2).translate(0,0,-.024),q);ce.add(Zi);for(let B=0;B<4;B++){const ht=B/4*Wn,Pt=new tt(la(.018,.032,.014,.005),q);Pt.position.set(Math.cos(ht)*.075,Math.sin(ht)*.075,-.032),ce.add(Pt)}const xn=new ye,li=[],Ye=[];for(const B of[-1,1]){const ht=B*(D-.005);li.push(Yt(.058,.085,.045,ht,-.006,-.032,.018,0,0,B*.08));for(let Pt=0;Pt<4;Pt++){const me=-.032+Pt*.019;li.push(lr(new E(ht,me,-.04),new E(ht-B*.042,me,.004),.0085,6))}li.push(lr(new E(ht-B*.008,.032,-.04),new E(ht-B*.052,.063,-.004),.01,6)),Ye.push(lr(new E(ht-B*.012,-.03,-.05),new E(ht+B*.055,-.23,-.38),.052,8)),li.push(lr(new E(ht-B*.008,-.075,-.02),new E(ht+B*.04,-.23,-.36),.027,6))}const Gn=new tt(ar(li),H),Vn=new tt(ar(Ye),vt);xn.add(Vn,Gn),ce.add(xn),xn.visible=!1,n.wheelHands=xn,ze.add(ce),Kt.add(ze),O.add(Kt),n.steering_wheel=ce;const Cn=new tt(yn(new E(qe,Rn-.02,qn+.03),new E(qe,he-.25,we+.08),.05,10),P);O.add(Cn),ct.push(Yt(.15,.06,.12,qe,Rn-.03,qn-.015,.02,.25));for(const B of[-1,1])O.add(new tt(yn(new E(qe+B*.07,Rn-.01,qn+.03),new E(qe+B*.22,Rn-.04,qn+.13),.011,6),X));for(const B of[-1,1]){const ht=B*.37;Ft.push(Yt(.46,.13,.5,ht,Pe,Nt,.045));for(const Pt of[-1,1])Ft.push(Yt(.085,.16,.47,ht+Pt*.205,Pe+.035,Nt-.015,.035));Ft.push(Yt(.44,.56,.14,ht,Pe+.31,Nt-.23,.055,-.1));for(const Pt of[-1,1])Ft.push(Yt(.08,.5,.15,ht+Pt*.195,Pe+.32,Nt-.21,.04,-.1));Ft.push(Yt(.24,.17,.12,ht,Pe+.74,Nt-.28,.04));for(let Pt=0;Pt<3;Pt++)wt.push(bt(.34,.0035,.006,ht,Pe+.24+Pt*.1,Nt-.153));ct.push(bt(.06,.16,.05,ht,Pe-.08,Nt-.22)),Ht.push(bt(.3,.04,.4,ht,Pe-.115,Nt))}Ft.push(Yt(Math.min(r*.7,.9),.13,.36,0,Pe-.02,o.glassRear+.24,.045)),Ft.push(Yt(Math.min(r*.7,.9),.38,.12,0,Pe+.22,o.glassRear+.07,.04,-.16));for(const B of[-1,1]){const ht=B*(r*.447);ct.push(Yt(.055,N-s.clearance-.09,an*.83,ht,(N+s.clearance)/2,w-.06,.018)),Ft.push(Yt(.07,.12,.44,ht-B*.012,Pe+.06,Nt+.03,.025)),ct.push(Yt(.045,.035,.15,ht-B*.02,Pe+.08,Nt-.06,.012)),ct.push(new Me(.085,.085,.018,20).rotateZ(Math.PI/2).translate(ht-B*.033,Pe-.02,Nt+.38)),St.push(new bn(.055,.004,5,18).rotateY(Math.PI/2).translate(ht-B*.043,Pe-.02,Nt+.38));for(let Pt=0;Pt<3;Pt++)Ht.push(new Me(.008,.008,.01,8).rotateZ(Math.PI/2).translate(ht-B*.044,Pe-.02,Nt+.38+(Pt-1)*.02));Ht.push(Yt(.03,.012,.09,ht-B*.02,Pe+.12,Nt+.03,.005)),St.push(Yt(.035,.025,.16,ht-B*.028,Pe+.24,Nt-.2,.01)),St.push(bt(.01,.008,an*.8,ht-B*.035,N-.012,w-.06)),St.push(new bn(.026,.004,5,16).rotateY(Math.PI/2).translate(ht-B*.04,N-.12,o.glassFront-.22)),Ht.push(new Me(.021,.021,.012,12).rotateZ(Math.PI/2).translate(ht-B*.048,N-.12,o.glassFront-.22)),St.push(Yt(.03,.018,.13,ht-B*.05,N-.085,Nt-.22,.008)),Ft.push(Yt(.018,.13,an*.55,ht-B*.045,N-.12,w-.02,.012)),wt.push(bt(.004,.004,an*.55,ht-B*.025,Pe+.16,w-.04)),Jt.push(Yt(.1,.16,.32,ht-B*.005,s.clearance+.18,Nt+.2,.02))}Jt.push(bt(r*.78,.035,an*1.05,0,s.clearance+.03,w-.1)),ct.push(bt(r*.72,.04,.22,0,he-.4,we+.02));const tn=Pe+.06;Ft.push(Yt(.24,.2,Math.max(.48,an*.52),0,tn-.09,we-.48,.04)),Ft.push(Yt(.255,.035,Math.max(.46,an*.5),0,tn+.012,we-.48,.02)),wt.push(bt(.21,.003,Math.max(.4,an*.46),0,tn+.032,we-.48));for(const B of[-.052,.052])Ht.push(new Me(.043,.043,.02,18).rotateX(0).translate(B,tn+.035,we-.76)),St.push(new bn(.044,.003,4,16).rotateX(Math.PI/2).translate(B,tn+.047,we-.76));const Mi=new ye;Mi.position.set(.055,tn+.06,we-.44);const yi=new tt(new Me(.035,.07,.11,12),b);yi.position.y=-.045,Mi.add(yi);const Ef=new tt(new Me(.012,.016,.2,8).translate(0,.1,0),K);Mi.add(Ef);const Ra=new tt(new Jn(.042,14,10),q);Ra.scale.set(1,.8,1.2),Ra.position.y=.21,Mi.add(Ra),O.add(Mi),n.shifter=Mi;const Os=new ye;Os.position.set(-.07,tn+.03,we-.66),Os.rotation.x=-.45;const Af=new tt(new Me(.014,.018,.22,8).translate(0,.11,0),K);Os.add(Af),Os.add(new tt(new Jn(.025,10,8).translate(0,.23,0),q)),O.add(Os),n.handbrake=Os;const Rf=new tt(new Me(.018,.018,.01,20).rotateX(Math.PI/2).translate(.015,tn-.04,we-.02),new It({color:5901581,emissive:16722462,emissiveIntensity:1.2,roughness:.3}));O.add(Rf);const Cf=s.clearance+.23,ah=(B,ht,Pt)=>{const me=new ye;me.position.set(B,Cf+.2,we-.08);const _n=new tt(bt(.018,.22,.018,0,-.1,0),K),ei=new tt(Yt(.07,ht,.022,0,-.2,.012,.008,.1),Pt);return me.add(_n,ei),O.add(me),me},Pf=ah(qe+.08,.075,q),If=ah(qe-.08,.105,K);n.pedalBrake=Pf,n.pedalThrottle=If,at.push(Yt(r*.64,.025,Math.abs(o.roofFront-o.roofRear)*.92,0,o.roofY-.055,(o.roofFront+o.roofRear)/2,.018)),ct.push(Yt(r*.62,.11,.17,0,o.roofY-.095,o.glassFront-.2,.02,-.03)),wt.push(bt(.005,.004,Math.abs(o.roofFront-o.roofRear)*.78,0,o.roofY-.069,(o.roofFront+o.roofRear)/2));for(const B of[-1,1]){ct.push(yn(new E(B*r*.43*o.cabinInset,N,o.glassFront-.015),new E(B*r*.39*o.cabinInset,o.roofY-.04,o.roofFront),.052,8)),ct.push(yn(new E(B*r*.43*o.cabinInset,o.beltRear,o.glassRear+.015),new E(B*r*.39*o.cabinInset,o.roofY-.04,o.roofRear),.05,8));const ht=new tt(Yt(.28,.014,.15,B*.3,o.roofY-.13,o.glassFront-.26,.01,.1),F);O.add(ht);const Pt=new tt(yn(new E(B*.48,o.roofY-.11,o.glassFront-.22),new E(B*.48,o.roofY-.11,o.glassFront-.55),.012,6),K);O.add(Pt)}const Lf=o.glassRear+.42,lh=(o.beltFront+o.beltRear)/2;for(const B of[-1,1]){const ht=B*(r*.44*o.cabinInset*.83-.026);ct.push(bt(.014,o.roofY-lh-.02,.1,ht,(o.roofY+lh)/2-.01,Lf))}const ch=r*.47*o.cabinInset*.98,hh=r*.44*o.cabinInset*.94,uh=o.glassFront-.012,dh=o.roofFront+.02,fh=N+.015,ph=o.roofY-.035,Er=new Ie;Er.setAttribute("position",new ie([-ch,fh,uh,ch,fh,uh,-hh,ph,dh,hh,ph,dh],3)),Er.setAttribute("uv",new ie([0,0,1,0,0,1,1,1],2)),Er.setIndex([0,1,2,1,3,2]),Er.computeVertexNormals();const co=new tt(Er,Ee);co.visible=!1,co.renderOrder=2,O.add(co),n.cockpitGlass=co;const Bs=.1,Ar=1.24,Rr=o.glassFront-.37,Df=new tt(yn(new E(Bs,o.roofY-.015,o.glassFront-.26),new E(Bs,Ar+.045,Rr),.012,7),P);O.add(Df);const Uf=new tt(Yt(.25,.085,.04,Bs,Ar,Rr,.014),P);O.add(Uf);const mh=new tt(new hn(.215,.062).rotateY(Math.PI).rotateY(-.16).translate(Bs,Ar,Rr-.022),_t);O.add(mh),n.mirror=mh;for(const B of[.038,-.038])St.push(bt(.235,.005,.008,Bs,Ar+B,Rr-.026));for(const B of[.114,-.114])St.push(bt(.005,.08,.008,Bs+B,Ar,Rr-.026));$=new ti(384,112,{minFilter:oi,magFilter:oi,generateMipmaps:!1}),$.texture.wrapS=fs,$.texture.repeat.x=-1,$.texture.offset.x=1,Ot=new Oe({map:$.texture,color:13161176,toneMapped:!1}),pt=new Dn(26,384/112,.1,320),pt.position.set(0,1.15,-V-.42),pt.rotation.x=-.1,e.add(pt),O.add(new tt(bt(.16,.012,.07,0,o.roofY-.068,-.5),$t)),O.add(new tt(bt(.5,.006,.02,0,he-.43,we-.12),Ct));const gh=new pu(16756842,3.2,3.1,2);gh.position.set(0,he+.13,-.5),O.add(gh);const vh=new pu(10339583,1.1,2.6,2);vh.position.set(0,he-.16,-.82),O.add(vh);const Ca=new ye;for(const B of[-1,1]){const ht=new ye;ht.position.set(B*.34,N+.045,o.glassFront+.035);const Pt=new tt(bt(.52,.01,.018,-B*.26,0,0),f),me=new tt(bt(.58,.008,.014,-B*.26,-.005,.017),P);ht.add(Pt,me),ht.rotation.y=B*.22,Ca.add(ht),n[B<0?"wiper_L":"wiper_R"]=ht}e.add(Ca),n.wipers=Ca;const ji=new ye,zs=Nt-.05,Pa=new It({color:2369067,roughness:.82,metalness:.02}),Nf=new It({color:1645086,roughness:.9}),Ff=new It({color:2759959,roughness:.88}),xh=new tt(new wi(.165,.36,5,10),Pa);xh.position.set(qe,s.clearance+.62,zs),ji.add(xh);const Ia=new tt(new wi(.075,.33,3,7),Pa);Ia.rotation.z=Math.PI/2,Ia.position.set(qe,s.clearance+.8,zs+.01),ji.add(Ia);const La=new tt(new Jn(.105,14,10),H);La.position.set(qe,s.clearance+.985,zs+.055),ji.add(La),n.driverHead=La;const Da=new tt(new Jn(.108,14,8,0,Wn,0,Math.PI*.58),Ff);Da.position.set(qe,s.clearance+.998,zs+.045),Da.rotation.x=-.18,ji.add(Da);for(const B of[-1,1]){const ht=new tt(new wi(.06,.3,3,7),Nf);ht.position.set(qe+B*.09,s.clearance+.34,zs+.25),ht.rotation.x=-.5,ji.add(ht);const Pt=new tt(new wi(.045,.32,3,7),Pa);Pt.position.set(qe+B*.18,s.clearance+.62,zs+.24),Pt.rotation.x=-.95,Pt.rotation.z=B*.28,ji.add(Pt)}e.add(ji),n.driver=ji,se(G,C),se(k,S),se(at,F),se(ct,P),se(St,K),se(wt,z),se(Ht,q),se(Jt,nt),se(Ft,b)}const Mt=(dt,jt,de={})=>{if(!dt.length)return null;const _e=new tt(ar(dt),jt);return _e.castShadow=de.shadow!==!1,_e.receiveShadow=!0,e.add(_e),_e},oe=Mt(I,c);oe&&(oe.name="paint",n.paint=oe);const U=Mt(W,f);U&&(U.name="trim");const mt=Mt(Z,u);mt&&(mt.name="chrome");const yt=Mt(J,l,{shadow:!1});yt&&(yt.name="glass",yt.renderOrder=2,n.glass=yt);const Dt=Mt(et,h,{shadow:!1});Dt&&(Dt.name="windows",Dt.renderOrder=1,n.windows=Dt);const ft=Mt(gt,_,{shadow:!1});ft&&(ft.name="lights"),Mt(lt,M,{shadow:!1}),Mt(xt,x,{shadow:!1}),Mt(re,C),Mt(ee,P);const it=[],Ut=(dt,jt,de,_e)=>{const gn=new ye;gn.position.set(dt,s.wheelRadius,jt);const An=new ye,Xe=new ye,Nt=s.wheelRadius,Pe=s.wheelWidth,Qe=Pe/2,sn=Nt*.64,he=_e?-1:1,we=he*Pe*.31,vn=[new Q(sn,-Qe),new Q(sn+(Nt-sn)*.18,-Qe*.995),new Q(sn+(Nt-sn)*.55,-Qe*.96),new Q(Nt*.88,-Qe*.9),new Q(Nt*.965,-Qe*.72),new Q(Nt,-Qe*.48),new Q(Nt,Qe*.48),new Q(Nt*.965,Qe*.72),new Q(Nt*.88,Qe*.9),new Q(sn+(Nt-sn)*.55,Qe*.96),new Q(sn+(Nt-sn)*.18,Qe*.995),new Q(sn,Qe)],qe=new Kc(vn,32);qe.rotateZ(Math.PI/2);const Rn=new tt(qe,d);Rn.castShadow=!0,Xe.add(Rn);for(const G of[-1,1]){const k=new tt(new bn(Nt*.79,.007,4,32).rotateY(Math.PI/2),m);k.position.x=G*Qe*.9,Xe.add(k)}const qn=new tt(new Me(Nt*.665,Nt*.665,Pe*.7,28,1,!0).rotateZ(Math.PI/2),m);Xe.add(qn);for(const G of[-1,1]){const k=new tt(new bn(Nt*.665,.011,5,34).rotateY(Math.PI/2),g);k.position.x=G*Pe*.34,Xe.add(k)}const an=new jd;an.moveTo(-.038,.085),an.lineTo(.038,.085),an.lineTo(.025,Nt*.625),an.lineTo(-.025,Nt*.625),an.closePath();const w=new Yc(an,{depth:.026,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2,steps:1});w.rotateY(Math.PI/2);for(let G=0;G<5;G++){const k=G/5*Wn;for(const at of[-1,1]){const ct=new tt(w,g);ct.rotation.x=k+at*.055,ct.position.x=we,ct.castShadow=!1,Xe.add(ct)}}const D=new tt(new Me(Nt*.155,Nt*.17,.035,24).rotateZ(Math.PI/2),g);D.position.x=we+he*.006,Xe.add(D);const O=new tt(new Me(Nt*.09,Nt*.09,.012,20).rotateZ(Math.PI/2),q);O.position.x=we+he*.027,Xe.add(O);for(let G=0;G<5;G++){const k=G/5*Wn+Math.PI/5,at=new tt(new Me(.008,.008,.012,8).rotateZ(Math.PI/2),K);at.position.set(we+he*.027,Math.cos(k)*Nt*.115,Math.sin(k)*Nt*.115),Xe.add(at)}if(R){const G=new tt(new Me(Nt*.12,Nt*.12,.16,12).rotateZ(Math.PI/2),m);Xe.add(G)}else{const G=we-he*Pe*.13,k=new tt(new Me(Nt*.53,Nt*.53,.016,28).rotateZ(Math.PI/2),v);k.position.x=G,Xe.add(k);for(let ct=0;ct<10;ct++){const St=ct/10*Wn+.2,wt=new tt(new Me(.007,.007,.019,8).rotateZ(Math.PI/2),m);wt.position.set(G+he*.001,Math.cos(St)*Nt*.4,Math.sin(St)*Nt*.4),Xe.add(wt)}const at=new tt(la(.055,.1,.16,.018),p);at.position.set(G+he*.004,Nt*.4,-Nt*.25),at.rotation.x=.5,Xe.add(at)}An.add(Xe),gn.add(An),t.add(gn),it.push({pivot:gn,steer:An,spin:Xe,front:de,left:_e,x:dt,z:jt,radius:Nt,width:Pe})};if(R?(Ut(0,y/2,!0,!0),Ut(0,-y/2,!1,!0)):(Ut(s.track/2+.095,y/2,!0,!1),Ut(-s.track/2-.095,y/2,!0,!0),Ut(s.track/2+.095,-y/2,!1,!1),Ut(-s.track/2-.095,-y/2,!1,!0)),R){const dt=new vc(16773328,0,70,.5,.5,1.2);dt.position.set(0,.95,y/2-.3),dt.target.position.set(0,0,20),e.add(dt,dt.target),n.headlight_R=dt}else for(const dt of[-1,1]){const jt=new vc(16773328,0,60,.48,.55,1.2);jt.position.set(dt*r*.3,o.nose-.02,V-.04),jt.target.position.set(dt*r*.4,-.2,V+22),e.add(jt,jt.target),n[dt<0?"headlight_L":"headlight_R"]=jt}const ae=R?new E(0,1.53,-.02):new E(.36,Math.min(s.clearance+.99,o.roofY-.135),o.glassRear+.75);let Ne=0;const be={root:t,body:e,wheels:it,paintMat:c,glassMat:l,brakeMat:M,headMat:_,screenCanvas:le,screenTex:ve,gaugeCanvas:j,gaugeTex:st,driverEye:ae,nodes:n,setPaint(dt){c.color.set(dt),c.emissive.set(dt)},setNightFill(dt){c.emissiveIntensity=rt(dt,0,1)*x_},updateMirror(dt,jt){if(!Bt||!$||!pt||zt++%2!==0)return;const de=dt.getRenderTarget();dt.setRenderTarget($),dt.clear(),dt.render(jt,pt),dt.setRenderTarget(de)},setSteering(dt){for(const jt of it)jt.front&&(jt.steer.rotation.y=dt);n.steering_wheel&&(n.steering_wheel.rotation.z=-dt*2.4)},setDashboard(dt){Ne++,Ne%3===0&&(ed(j,dt,Ne),st.needsUpdate=!0);const jt=n.pedalBrake,de=n.pedalThrottle;jt&&(jt.rotation.x=.16*rt(dt.brake,0,1)),de&&(de.rotation.x=.2*rt(dt.throttle,0,1));const _e=n.shifter;_e&&(_e.rotation.x=dt.gear<0?-.18:rt((dt.gear-3)*.06,-.16,.12))},setWeather(dt){const jt=n.wipers,de=n.wiper_L,_e=n.wiper_R,gn=dt>.08;if(Et=dt,Vt(),jt&&(jt.visible=gn),gn&&de&&_e){const An=performance.now()*.001;if(de.rotation.y=.22+Math.sin(An*4.6)*1.05,_e.rotation.y=-.22+Math.sin(An*4.6+1.5)*1.05,ut){const Xe=performance.now();Xe-Zt>55&&(Zt=Xe,td(Lt,de.rotation.y,_e.rotation.y),te.needsUpdate=!0)}}},setCockpit(dt){n.driver&&(n.driver.visible=!dt),n.rider&&(n.rider.visible=!dt),n.wheelHands&&(n.wheelHands.visible=dt),n.glass&&(n.glass.visible=!dt),n.windows&&(n.windows.visible=!dt),ut=dt,Vt(),Bt=dt,n.mirror&&Ot&&(n.mirror.material=dt?Ot:_t)},setViewMode(dt){this.setCockpit(dt==="cockpit")},setBrake(dt){M.emissiveIntensity=dt?3.4:.18,M.color.setHex(dt?16722474:3802887)},setHeadlights(dt){for(const jt of["headlight_L","headlight_R"]){const de=n[jt];de&&(de.intensity=dt?55:0)}_.emissiveIntensity=dt?3.2:.6},setScreen(dt,jt){nd(le,dt,jt),ve.needsUpdate=!0},dispose(){t.traverse(dt=>{const jt=dt;jt.geometry&&jt.geometry.dispose()}),c.dispose(),l.dispose(),u.dispose(),f.dispose(),d.dispose(),v.dispose(),p.dispose(),_.dispose(),M.dispose(),x.dispose(),C.dispose(),P.dispose(),b.dispose(),g.dispose(),m.dispose(),z.dispose(),K.dispose(),X.dispose(),q.dispose(),nt.dispose(),H.dispose(),vt.dispose(),_t.dispose(),Ot?.dispose(),$?.dispose(),Ct.dispose(),$t.dispose(),xe.dispose(),ve.dispose(),Rt.dispose(),st.dispose(),Gt.dispose(),h.dispose(),Ee.map?.dispose(),Ee.dispose(),a.dispose()}};return nd(le,"SUNSET FM","The city is yours."),be.setHeadlights(!1),be.setCockpit(!1),be}function nd(s,t,e){const n=s.getContext("2d"),i=n.createLinearGradient(0,0,256,128);i.addColorStop(0,"#0a1220"),i.addColorStop(1,"#1d2b3a"),n.fillStyle=i,n.fillRect(0,0,256,128),n.fillStyle="#ff8a3d",n.fillRect(0,0,256,5),n.font='600 15px "Segoe UI", sans-serif',n.fillStyle="#8fa6b6",n.fillText("NOW PLAYING",16,32),n.font='700 22px "Segoe UI", sans-serif',n.fillStyle="#f4f1e8",n.fillText(t.slice(0,20),16,62),n.font='500 14px "Segoe UI", sans-serif',n.fillStyle="#b9c6cf",n.fillText(e.slice(0,26),16,88),n.fillStyle="rgba(255,255,255,0.1)";for(let r=0;r<14;r++){const o=6+(r*13+t.length*7)%18;n.fillRect(180+r*5,108-o,3,o)}}const Si=s=>s.map(([t,e])=>({name:t,hex:e})),bc=[{id:"vela",make:"Marlowe",model:"Vela 2.0",year:2024,klass:"Sport Sedan",style:"sedan",blurb:"The city car for people who take the long way home. Balanced, planted, endlessly composed.",length:4.78,width:1.85,height:1.44,wheelbase:2.82,track:1.58,wheelRadius:.335,wheelWidth:.245,clearance:.17,mass:1540,power:210,torque:420,redline:6800,idle:850,drivetrain:"RWD",gears:[3.55,2.24,1.55,1.18,.94,.78],finalDrive:3.46,topSpeed:250,zeroTo100:5.6,grip:1.08,steerMax:.58,brake:1.08,suspension:{stiffness:34e3,damping:4200,travel:.2,ride:.18,arb:.5},drag:.72,downforce:.15,engine:"v6",paint:Si([["Alabaster","#e9e7e1"],["Graphite","#33383d"],["Sonoma Red","#8f1f26"],["Deep Water","#22475c"],["Olive Grey","#6d7364"]]),interior:"#241f1c",shape:{beltFront:.95,beltRear:1.02,hood:.91,nose:.8,tail:.99,glassFront:.72,glassRear:-1.34,roofFront:.1,roofRear:-.8,roofY:1.43,round:.62,cabinInset:.84,spoiler:0},stats:{power:62,handling:74,brakes:72,weight:42}},{id:"kestrel",make:"Kite",model:"180",year:2023,klass:"Hot Hatch",style:"hatch",blurb:"Front-wheel drive, 320 Nm, and no sense of self-preservation. The best kind of stupid.",length:4.08,width:1.78,height:1.44,wheelbase:2.55,track:1.53,wheelRadius:.315,wheelWidth:.235,clearance:.16,mass:1330,power:184,torque:330,redline:7200,idle:900,drivetrain:"FWD",gears:[3.62,2.1,1.45,1.1,.88,.72],finalDrive:3.94,topSpeed:241,zeroTo100:5.4,grip:1.03,steerMax:.61,brake:1,suspension:{stiffness:32e3,damping:3900,travel:.2,ride:.17,arb:.55},drag:.7,downforce:.1,engine:"i4",paint:Si([["Signal Lime","#b8d92c"],["Chalk","#e6e5de"],["Racing Blue","#1c4fa0"],["Onyx","#24262a"],["Coral","#e2603f"]]),interior:"#1d1d1f",shape:{beltFront:.92,beltRear:1.03,hood:.9,nose:.8,tail:1.02,glassFront:.5,glassRear:-1.68,roofFront:.06,roofRear:-1.33,roofY:1.43,round:.5,cabinInset:.82,spoiler:2},stats:{power:56,handling:82,brakes:74,weight:64}},{id:"falcone",make:"Falcone",model:"Falco R",year:2022,klass:"Sports Coupe",style:"coupe",blurb:"A long-legged GT with a short temper. Rear-drive, naturally aspirated, all motor.",length:4.55,width:1.92,height:1.31,wheelbase:2.72,track:1.63,wheelRadius:.34,wheelWidth:.26,clearance:.14,mass:1490,power:302,torque:480,redline:7800,idle:900,drivetrain:"RWD",gears:[3.25,2.05,1.48,1.12,.92,.76],finalDrive:3.72,topSpeed:290,zeroTo100:4.5,grip:1.19,steerMax:.55,brake:1.16,suspension:{stiffness:38e3,damping:4400,travel:.16,ride:.15,arb:.65},drag:.66,downforce:.35,engine:"flat6",paint:Si([["Giallo Corsa","#d6a018"],["Nero","#1c1d20"],["Argento","#a9adb0"],["Rosso Fuoco","#a21d25"],["Midnight Blue","#16283f"]]),interior:"#231d1a",shape:{beltFront:.88,beltRear:.97,hood:.84,nose:.72,tail:.92,glassFront:.56,glassRear:-1.3,roofFront:-.04,roofRear:-.86,roofY:1.29,round:.7,cabinInset:.86,spoiler:1},stats:{power:82,handling:88,brakes:84,weight:52}},{id:"bramwell",make:"Bramwell",model:"Vandal 440",year:1969,klass:"American Muscle",style:"muscle",blurb:"Four hundred and forty cubic inches of bad decisions. No traction control. You have been warned.",length:5.05,width:1.94,height:1.33,wheelbase:2.95,track:1.6,wheelRadius:.35,wheelWidth:.27,clearance:.16,mass:1690,power:287,torque:610,redline:5800,idle:750,drivetrain:"RWD",gears:[2.74,1.9,1.4,1],finalDrive:3.55,topSpeed:228,zeroTo100:5.8,grip:.96,steerMax:.53,brake:.9,suspension:{stiffness:26e3,damping:3200,travel:.22,ride:.18,arb:.32},drag:.82,downforce:.05,engine:"v8",paint:Si([["Racing Green","#1f3b2d"],["Torch Red","#b02322"],["Butternut","#d7a13d"],["Night Blue","#1a2b45"],["Piano Black","#17181a"]]),interior:"#2a1c15",shape:{beltFront:.98,beltRear:1.02,hood:.96,nose:.88,tail:.98,glassFront:.38,glassRear:-1.56,roofFront:-.12,roofRear:-.95,roofY:1.31,round:.45,cabinInset:.8,spoiler:1},stats:{power:78,handling:58,brakes:52,weight:30}},{id:"aurelia",make:"Aurelis",model:"X9",year:2025,klass:"Hypercar",style:"supercar",blurb:"Active aero, three motors and a V8 that sounds like a collapsing star. The point of the city.",length:4.52,width:1.99,height:1.14,wheelbase:2.66,track:1.7,wheelRadius:.33,wheelWidth:.28,clearance:.11,mass:1590,power:560,torque:730,redline:8500,idle:950,drivetrain:"AWD",gears:[3.1,2,1.5,1.2,.98,.82,.7],finalDrive:3.4,topSpeed:330,zeroTo100:2.7,grip:1.34,steerMax:.52,brake:1.32,suspension:{stiffness:46e3,damping:5200,travel:.13,ride:.12,arb:.8},drag:.6,downforce:1.1,engine:"v8",paint:Si([["Bianco Aria","#efeae0"],["Viola","#4c2f78"],["Nero Lucido","#141518"],["Arancio","#d4561c"],["Titanium","#737678"]]),interior:"#191717",shape:{beltFront:.77,beltRear:.85,hood:.67,nose:.53,tail:.8,glassFront:.46,glassRear:-1.08,roofFront:-.12,roofRear:-.64,roofY:1.12,round:.78,cabinInset:.78,spoiler:2},stats:{power:100,handling:96,brakes:95,weight:44}},{id:"crest",make:"Ridgemont",model:"Crest 4x4",year:2023,klass:"Full-size SUV",style:"suv",blurb:"Two and a half tonnes of leather-lined serenity. Will cross a kerb without noticing.",length:4.92,width:1.99,height:1.82,wheelbase:2.9,track:1.66,wheelRadius:.39,wheelWidth:.28,clearance:.24,mass:2170,power:224,torque:510,redline:6200,idle:700,drivetrain:"AWD",gears:[4,2.4,1.6,1.2,.95,.78],finalDrive:3.55,topSpeed:218,zeroTo100:6.1,grip:.98,steerMax:.56,brake:1.02,suspension:{stiffness:36e3,damping:4800,travel:.28,ride:.26,arb:.42},drag:.9,downforce:.05,engine:"v6",paint:Si([["Glacier White","#e8e6df"],["Forrest","#2d4234"],["Slate","#59616a"],["Desert Sand","#b9a382"],["Midnight","#1e2227"]]),interior:"#2a2520",shape:{beltFront:1.16,beltRear:1.2,hood:1.14,nose:1.02,tail:1.2,glassFront:.82,glassRear:-1.98,roofFront:.5,roofRear:-1.72,roofY:1.8,round:.4,cabinInset:.86,spoiler:0,roofRails:!0},stats:{power:66,handling:56,brakes:62,weight:28}},{id:"haulmaster",make:"Ironwood",model:"Haulmaster 450",year:2021,klass:"Pickup",style:"pickup",blurb:"A slab of steel with a bed and a V8. The unofficial vehicle of the Foundry District.",length:5.62,width:2.03,height:1.9,wheelbase:3.4,track:1.7,wheelRadius:.4,wheelWidth:.3,clearance:.26,mass:2360,power:261,torque:660,redline:5600,idle:650,drivetrain:"RWD",gears:[4.17,2.34,1.52,1.14,.87,.69],finalDrive:3.73,topSpeed:198,zeroTo100:6.4,grip:.97,steerMax:.56,brake:.95,suspension:{stiffness:32e3,damping:4400,travel:.3,ride:.28,arb:.3},drag:.95,downforce:.03,engine:"v8",paint:Si([["Foundry Grey","#6e7274"],["Oxide Red","#a2412b"],["Ivory","#e2dccb"],["Deep Blue","#233b56"],["Black","#1a1b1d"]]),interior:"#241f1b",shape:{beltFront:1.24,beltRear:1.26,hood:1.22,nose:1.06,tail:1.24,glassFront:.86,glassRear:-.24,roofFront:.55,roofRear:-.18,roofY:1.88,round:.32,cabinInset:.86,spoiler:0,bed:!0},stats:{power:74,handling:46,brakes:58,weight:22}},{id:"cargo",make:"Meridian",model:"Cargo 290",year:2020,klass:"Panel Van",style:"van",blurb:"Handles like a filing cabinet, sounds like a tractor, goes anywhere you point it. Respect.",length:5.34,width:2,height:2.3,wheelbase:3.2,track:1.72,wheelRadius:.36,wheelWidth:.24,clearance:.2,mass:2010,power:129,torque:385,redline:4200,idle:700,drivetrain:"FWD",gears:[3.9,2.3,1.5,1.08,.82],finalDrive:3.9,topSpeed:168,zeroTo100:11.1,grip:.94,steerMax:.6,brake:.9,suspension:{stiffness:38e3,damping:5e3,travel:.26,ride:.24,arb:.3},drag:1.15,downforce:.02,engine:"diesel",paint:Si([["Courier White","#dfe0dc"],["Harbor Blue","#31556b"],["Blank Slate","#7b7f82"],["Old Gold","#a08a4a"],["Signal Red","#a33428"]]),interior:"#262524",shape:{beltFront:1.2,beltRear:1.22,hood:1.18,nose:1.06,tail:1.24,glassFront:1.55,glassRear:-1.6,roofFront:1.2,roofRear:-1.9,roofY:2.28,round:.22,cabinInset:.94,spoiler:0,van:!0},stats:{power:34,handling:40,brakes:48,weight:18}},{id:"lumen",make:"Lumin",model:"E1",year:2024,klass:"Electric Sedan",style:"ev",blurb:"Silent, instant, and unnervingly quick. The radio sounds better in here for some reason.",length:4.64,width:1.89,height:1.49,wheelbase:2.86,track:1.61,wheelRadius:.34,wheelWidth:.25,clearance:.15,mass:1870,power:300,torque:620,redline:14e3,idle:0,drivetrain:"RWD",gears:[1],finalDrive:9.3,topSpeed:212,zeroTo100:4.7,grip:1.06,steerMax:.57,brake:1.06,suspension:{stiffness:37e3,damping:4600,travel:.18,ride:.16,arb:.5},drag:.6,downforce:.1,engine:"electric",paint:Si([["Lunar Silver","#c7cacd"],["Ion Blue","#3b6f8c"],["Polar White","#f0efe9"],["Carbon","#2a2c2f"],["Copper","#a86a4c"]]),interior:"#d8d6cf",shape:{beltFront:.99,beltRear:1.04,hood:.96,nose:.86,tail:1.03,glassFront:.66,glassRear:-1.46,roofFront:.04,roofRear:-.96,roofY:1.48,round:.78,cabinInset:.84,spoiler:0},stats:{power:90,handling:76,brakes:82,weight:38}},{id:"vipera",make:"Vespera",model:"900R",year:2023,klass:"Sportbike",style:"bike",blurb:"Two wheels, one hundred and thirty kilowatts, and a horizon that arrives all at once.",length:2.12,width:.82,height:1.16,wheelbase:1.45,track:.12,wheelRadius:.31,wheelWidth:.17,clearance:.12,mass:212,power:131,torque:105,redline:12500,idle:1200,drivetrain:"RWD",gears:[2.75,1.95,1.55,1.32,1.15,1.02],finalDrive:2.9,topSpeed:272,zeroTo100:4.3,grip:1.22,steerMax:.42,brake:1.28,suspension:{stiffness:26e3,damping:2600,travel:.16,ride:.1,arb:0},drag:.48,downforce:.2,engine:"bike",paint:Si([["Corsa Red","#a71c22"],["Stealth","#1b1c1f"],["Electric Blue","#1f5ba8"],["Acid","#b7d322"]]),interior:"#151515",bike:!0,shape:{beltFront:.7,beltRear:.72,hood:.68,nose:.62,tail:.7,glassFront:.3,glassRear:-.3,roofFront:.1,roofRear:-.1,roofY:1,round:.7,cabinInset:.3,spoiler:0},stats:{power:88,handling:92,brakes:90,weight:96}}];function hs(s){return bc.find(t=>t.id===s)??bc[0]}function E_(s,t=2){const e=s.createBuffer(1,s.sampleRate*t,s.sampleRate),n=e.getChannelData(0);let i=0;for(let r=0;r<n.length;r++){const o=Math.random()*2-1;i=.97*i+.03*o,n[r]=o*.6+i*.8}return e}function A_(s,t=2.4){const e=Math.floor(s.sampleRate*t),n=s.createBuffer(2,e,s.sampleRate);for(let i=0;i<2;i++){const r=n.getChannelData(i);for(let o=0;o<e;o++){const a=o/e;r[o]=(Math.random()*2-1)*Math.pow(1-a,2.4)*(i===0?1:.92)}}return n}function R_(s=6){const e=new Float32Array(1024);for(let n=0;n<1024;n++){const i=n/1023*2-1;e[n]=Math.tanh(i*s)/Math.tanh(s)*.82}return e}class C_{ctx=null;master;musicBus;musicFilter;musicGain;djGain;sfxBus;analyser;reverb;reverbSend;delay;delaySend;noiseBuffer;staticGain;tuningGain;engine;tireGain;tireFilter;windGain;windFilter;surfaceGain;hornGain;hornOsc;hornOn=!1;lastThrottle=0;lastRpmNorm=0;volume=.8;muted=!1;engineStarted=!1;engineOn=!0;cabin=!1;rain=0;sfxFilter;rainGain;rainRumble;backfireTimeout=null;ready=!1;async init(){if(this.ready){this.ctx?.state==="suspended"&&await this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t({latencyHint:"interactive"});this.ctx=e,this.noiseBuffer=E_(e),this.master=e.createGain(),this.master.gain.value=this.muted?0:this.volume;const n=e.createDynamicsCompressor();n.threshold.value=-2,n.knee.value=6,n.ratio.value=12,n.attack.value=.002,n.release.value=.18,this.master.connect(n).connect(e.destination),this.reverb=e.createConvolver(),this.reverb.buffer=A_(e,2.6),this.reverbSend=e.createGain(),this.reverbSend.gain.value=.5,this.reverbSend.connect(this.reverb).connect(this.master),this.delay=e.createDelay(1.5),this.delay.delayTime.value=.34,this.delaySend=e.createGain(),this.delaySend.gain.value=.35;const i=e.createGain();i.gain.value=.32,this.delaySend.connect(this.delay),this.delay.connect(i).connect(this.delay),this.delay.connect(this.master),this.musicBus=e.createGain(),this.musicFilter=e.createBiquadFilter(),this.musicFilter.type="lowpass",this.musicFilter.frequency.value=16e3,this.musicFilter.Q.value=.4,this.musicGain=e.createGain(),this.musicGain.gain.value=.5,this.analyser=e.createAnalyser(),this.analyser.fftSize=128,this.analyser.smoothingTimeConstant=.72,this.musicBus.connect(this.musicFilter).connect(this.musicGain),this.musicGain.connect(this.master),this.musicGain.connect(this.analyser),this.musicGain.connect(this.reverbSend),this.djGain=e.createGain(),this.djGain.gain.value=0,this.djGain.connect(this.master),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.72,this.sfxFilter=e.createBiquadFilter(),this.sfxFilter.type="lowpass",this.sfxFilter.frequency.value=16e3,this.sfxFilter.Q.value=.18,this.sfxBus.connect(this.sfxFilter),this.sfxFilter.connect(this.master),this.sfxFilter.connect(this.reverbSend),this.staticGain=e.createGain(),this.staticGain.gain.value=0;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=1800,r.Q.value=.6;const o=e.createBufferSource();o.buffer=this.noiseBuffer,o.loop=!0,o.connect(r).connect(this.staticGain).connect(this.master),o.start(),this.tuningGain=e.createGain(),this.tuningGain.gain.value=0;const a=e.createGain();a.gain.value=1e-4;const c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=900,c.Q.value=1.2;const l=e.createWaveShaper();l.curve=R_(4);const h=e.createOscillator();h.type="sawtooth",h.frequency.value=80;const u=e.createOscillator();u.type="square",u.frequency.value=40;const f=e.createOscillator();f.type="sine",f.frequency.value=30;const d=e.createGain();d.gain.value=.45;const g=e.createGain();g.gain.value=.22;const m=e.createGain();m.gain.value=.8,h.connect(d).connect(l),u.connect(g).connect(l),f.connect(m).connect(c),l.connect(c).connect(a).connect(this.sfxBus);const v=e.createBufferSource();v.buffer=this.noiseBuffer,v.loop=!0;const p=e.createBiquadFilter();p.type="bandpass",p.frequency.value=700,p.Q.value=1.6;const _=e.createGain();_.gain.value=1e-4,v.connect(p).connect(_).connect(this.sfxBus),h.start(),u.start(),f.start(),v.start(),this.engine={oscA:h,oscB:u,sub:f,filter:c,gain:a,noiseGain:_,noiseFilter:p,kind:"i4"},this.engineStarted=!0;const M=e.createBufferSource();M.buffer=this.noiseBuffer,M.loop=!0,this.tireFilter=e.createBiquadFilter(),this.tireFilter.type="bandpass",this.tireFilter.frequency.value=1100,this.tireFilter.Q.value=8,this.tireGain=e.createGain(),this.tireGain.gain.value=1e-4,M.connect(this.tireFilter).connect(this.tireGain).connect(this.sfxBus),M.start();const x=e.createBufferSource();x.buffer=this.noiseBuffer,x.loop=!0,this.windFilter=e.createBiquadFilter(),this.windFilter.type="lowpass",this.windFilter.frequency.value=650,this.windGain=e.createGain(),this.windGain.gain.value=1e-4,x.connect(this.windFilter).connect(this.windGain).connect(this.sfxBus),x.start();const T=e.createBufferSource();T.buffer=this.noiseBuffer,T.loop=!0;const A=e.createBiquadFilter();A.type="bandpass",A.frequency.value=320,A.Q.value=1.1,this.surfaceGain=e.createGain(),this.surfaceGain.gain.value=1e-4,T.connect(A).connect(this.surfaceGain).connect(this.sfxBus),T.start();const C=e.createBufferSource();C.buffer=this.noiseBuffer,C.loop=!0;const P=e.createBiquadFilter();P.type="highpass",P.frequency.value=900,P.Q.value=.45,this.rainGain=e.createGain(),this.rainGain.gain.value=0,C.connect(P).connect(this.rainGain).connect(this.sfxBus),C.start();const b=e.createBufferSource();b.buffer=this.noiseBuffer,b.loop=!0;const S=e.createBiquadFilter();S.type="lowpass",S.frequency.value=280,this.rainRumble=e.createGain(),this.rainRumble.gain.value=0,b.connect(S).connect(this.rainRumble).connect(this.sfxBus),b.start(),this.hornGain=e.createGain(),this.hornGain.gain.value=1e-4,this.hornGain.connect(this.sfxBus),this.hornOsc=[];for(const L of[392,494]){const F=e.createOscillator();F.type="square",F.frequency.value=L;const z=e.createGain();z.gain.value=.22,F.connect(z).connect(this.hornGain),F.start(),this.hornOsc.push(F)}this.ready=!0,this.applyVolume()}get now(){return this.ctx?.currentTime??0}setVolume(t,e){this.volume=t,this.muted=e,this.applyVolume()}applyVolume(){this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.05)}setMusicLevel(t){this.ctx&&this.musicGain.gain.setTargetAtTime(t,this.ctx.currentTime,.25)}setSignal(t){if(!this.ctx)return;const e=rt(t,0,1);this.musicFilter.frequency.setTargetAtTime(420+e*15500,this.ctx.currentTime,.3),this.staticGain.gain.setTargetAtTime((1-e)*.06,this.ctx.currentTime,.3)}staticBurst(t=.2,e=380){if(!this.ctx)return;const n=this.ctx.currentTime;this.staticGain.gain.cancelScheduledValues(n),this.staticGain.gain.setValueAtTime(this.staticGain.gain.value,n),this.staticGain.gain.linearRampToValueAtTime(t,n+.04),this.staticGain.gain.exponentialRampToValueAtTime(.001,n+e/1e3)}updateEngine(t,e,n,i,r=4,o=.5){if(!this.ctx||!this.engineStarted||!this.engineOn)return;const a=this.ctx.currentTime,c=this.engine;if(c.kind!==i){c.kind=i;const g=i==="electric";c.oscA.type=g?"sine":"sawtooth",c.oscB.type=g?"sine":i==="bike"?"sawtooth":"square"}const l=rt(t/8e3,0,1.2),h=i==="electric",u=this.cabin?1.14:1,f=i==="v8"?4:i==="v6"?3:i==="i4"?2:i==="flat6"||i==="rotary"?3:2,d=Math.max(20,t/60*f);if(h){const g=380+n*17+l*280;c.oscA.frequency.setTargetAtTime(g,a,.05),c.oscB.frequency.setTargetAtTime(g*1.5,a,.05),c.sub.frequency.setTargetAtTime(g*.5,a,.05),c.filter.frequency.setTargetAtTime(600+l*2600+e*900,a,.06),c.gain.gain.setTargetAtTime((.03+l*.035+e*.025)*u,a,.08),c.noiseGain.gain.setTargetAtTime(1e-4,a,.1)}else{const g=i==="v8"||i==="diesel"?.5:1;c.oscA.frequency.setTargetAtTime(d*g,a,.035),c.oscB.frequency.setTargetAtTime(d*.5*g,a,.04),c.sub.frequency.setTargetAtTime(d*.25,a,.05);const m=340+l*2400+e*2100;c.filter.frequency.setTargetAtTime(m,a,.05);const v=i==="bike"?.075:i==="diesel"?.06:.05;c.gain.gain.setTargetAtTime((v+e*.075+l*.05+o*.02)*u,a,.07),c.noiseFilter.frequency.setTargetAtTime(500+l*1500+e*1200,a,.06),c.noiseGain.gain.setTargetAtTime((.006+e*.04+l*.02)*(this.cabin?.75:1),a,.08)}this.lastThrottle>.35&&e<.06&&l>.45&&Math.random()<.55&&this.backfire(),this.lastThrottle=e,this.lastRpmNorm=l}backfire(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime+Math.random()*.05,n=t.createBufferSource();n.buffer=this.noiseBuffer;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=700+Math.random()*900,i.Q.value=.9;const r=t.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.25+Math.random()*.2,e+.005),r.gain.exponentialRampToValueAtTime(1e-4,e+.09),n.connect(i).connect(r).connect(this.sfxBus),n.start(e),n.stop(e+.12)}setTires(t,e){if(!this.ctx)return;const n=this.ctx.currentTime,i=rt(t-.25,0,1),r=this.cabin?.62:1,o=(i*.09*(e==="grass"?.25:1)+(e==="grass"&&t>.2?.02:0))*r;this.tireGain.gain.setTargetAtTime(o,n,.05),this.tireFilter.frequency.setTargetAtTime(900+i*900,n,.08)}setWind(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=rt(t/70,0,1),i=this.cabin?.4:1;this.windGain.gain.setTargetAtTime(n*n*.11*i,e,.12),this.windFilter.frequency.setTargetAtTime(380+n*900,e,.1),this.surfaceGain.gain.setTargetAtTime(rt(t/55,0,1)*.028*(this.cabin?.7:1),e,.15)}setCabin(t){this.cabin!==t&&(this.cabin=t,this.ctx&&this.sfxFilter.frequency.setTargetAtTime(t?7600:16e3,this.ctx.currentTime,.18))}setRain(t,e=!1){if(this.rain=rt(t,0,1),!this.ctx)return;const n=e?.48:1,i=this.ctx.currentTime;this.rainGain.gain.setTargetAtTime(this.rain*.1*n,i,.35),this.rainRumble.gain.setTargetAtTime(this.rain*.075*n,i,.4)}ignition(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(110,e),n.frequency.exponentialRampToValueAtTime(48,e+.55);const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=600;const r=t.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.055,e+.03),r.gain.exponentialRampToValueAtTime(1e-4,e+.6),n.connect(i).connect(r).connect(this.sfxBus),n.start(e),n.stop(e+.62);const o=t.createOscillator();o.type="sine",o.frequency.setValueAtTime(52,e+.42),o.frequency.exponentialRampToValueAtTime(34,e+.75);const a=t.createGain();a.gain.setValueAtTime(1e-4,e+.42),a.gain.linearRampToValueAtTime(.18,e+.46),a.gain.exponentialRampToValueAtTime(1e-4,e+.85),o.connect(a).connect(this.sfxBus),o.start(e+.42),o.stop(e+.9)}setHorn(t){if(!this.ctx||t===this.hornOn)return;this.hornOn=t;const e=this.ctx.currentTime;this.hornGain.gain.cancelScheduledValues(e),this.hornGain.gain.setTargetAtTime(t?.8:1e-4,e,t?.01:.06)}crash(t){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,i=rt(t/18,.15,1),r=e.createBufferSource();r.buffer=this.noiseBuffer;const o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=1400;const a=e.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.38*i,n+.01),a.gain.exponentialRampToValueAtTime(1e-4,n+.4),r.connect(o).connect(a).connect(this.sfxBus),r.start(n),r.stop(n+.45);const c=e.createOscillator();c.type="sine",c.frequency.setValueAtTime(90,n),c.frequency.exponentialRampToValueAtTime(38,n+.25);const l=e.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.3*i,n+.01),l.gain.exponentialRampToValueAtTime(1e-4,n+.35),c.connect(l).connect(this.sfxBus),c.start(n),c.stop(n+.4)}splash(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noiseBuffer;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(2400,e),i.frequency.exponentialRampToValueAtTime(300,e+.7);const r=t.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.3,e+.03),r.gain.exponentialRampToValueAtTime(1e-4,e+.9),n.connect(i).connect(r).connect(this.sfxBus),n.start(e),n.stop(e+1)}shift(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noiseBuffer;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=2200,i.Q.value=2;const r=t.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.03,e+.004),r.gain.exponentialRampToValueAtTime(1e-4,e+.06),n.connect(i).connect(r).connect(this.sfxBus),n.start(e),n.stop(e+.08)}getSpectrum(t){return this.analyser&&this.analyser.getByteFrequencyData(t),t}setEnginePaused(t){this.engineOn=!t,this.ctx&&this.engine.gain.gain.setTargetAtTime(t?1e-4:.05,this.ctx.currentTime,.1)}}const Gi=[{id:"sunset",name:"SUNSET FM",freq:"88.1",genre:"SYNTHWAVE",color:"#ff8a3d",bpm:100,root:45,scale:[0,2,3,5,7,8,10],chords:[[0,3,7,10],[8,12,15,19],[3,7,10,14],[10,14,17,21]],drums:"synthwave",bass:"synth",keys:"pad",lead:"saw",swing:0,reverb:.5,delay:.4,voicePitch:.72,voiceRate:.92,tagline:"The sound of the city at dusk."},{id:"nightshift",name:"NIGHT SHIFT",freq:"92.3",genre:"LO-FI",color:"#9d8cff",bpm:78,root:50,scale:[0,2,3,5,7,9,10],chords:[[0,3,7,10,14],[5,9,12,16,19],[10,14,17,21],[3,7,10,14]],drums:"lofi",bass:"sub",keys:"epiano",lead:"bell",swing:.18,reverb:.55,delay:.22,voicePitch:.78,voiceRate:.85,tagline:"Slow lights. Warm tape. No rush."},{id:"pulse",name:"PULSE 94.7",freq:"94.7",genre:"DRUM & BASS",color:"#45e0c8",bpm:172,root:41,scale:[0,2,3,5,7,8,10],chords:[[0,3,7,10],[8,12,15,19],[5,8,12,15],[10,14,17,21]],drums:"dnb",bass:"reese",keys:"pad",lead:"bell",swing:0,reverb:.35,delay:.3,voicePitch:.62,voiceRate:1.05,tagline:"172 BPM. The city going past in streaks."},{id:"velvet",name:"VELVET ROOM",freq:"96.5",genre:"HOUSE",color:"#ff5f9e",bpm:124,root:48,scale:[0,2,3,5,7,8,10],chords:[[0,3,7,10],[8,12,15,19],[3,7,10,14],[10,14,17,21]],drums:"house",bass:"pluck",keys:"stab",lead:"none",swing:0,reverb:.35,delay:.2,voicePitch:.92,voiceRate:1,tagline:"Four on the floor, all night long."},{id:"staticyouth",name:"STATIC YOUTH",freq:"98.9",genre:"GARAGE ROCK",color:"#ff4438",bpm:138,root:40,scale:[0,2,4,5,7,9,11],chords:[[0,4,7],[5,9,12],[7,11,14],[9,12,16]],drums:"rock",bass:"pick",keys:"guitar",lead:"guitar",swing:0,reverb:.25,delay:.12,voicePitch:.58,voiceRate:1.08,tagline:"Three chords, one volume knob. All the way up."},{id:"bluehour",name:"BLUE HOUR",freq:"101.1",genre:"SMOOTH JAZZ",color:"#6fb7ff",bpm:92,root:46,scale:[0,2,3,5,7,9,10],chords:[[0,4,7,11],[9,12,16,19],[2,5,9,12],[5,9,12,15]],drums:"jazz",bass:"walk",keys:"epiano",lead:"sax",swing:.3,reverb:.45,delay:.18,voicePitch:.85,voiceRate:.9,tagline:"Cocktail hour, somewhere above the traffic."},{id:"grooveline",name:"GROOVE LINE",freq:"103.5",genre:"FUNK / SOUL",color:"#ffd23d",bpm:108,root:43,scale:[0,2,3,5,7,9,10],chords:[[0,3,7,10,14],[5,9,12,16],[10,14,17,21],[3,7,10,14]],drums:"funk",bass:"slap",keys:"clav",lead:"saw",swing:.12,reverb:.22,delay:.16,voicePitch:.9,voiceRate:1,tagline:"The bassline is the traffic law."},{id:"foundry",name:"FOUNDRY 106",freq:"105.9",genre:"TECHNO",color:"#b6b6b6",bpm:132,root:43,scale:[0,1,3,5,7,8,10],chords:[[0,3,7,10],[3,7,10,14],[8,12,15,19],[10,14,17,21]],drums:"techno",bass:"drive",keys:"stab",lead:"saw",swing:0,reverb:.3,delay:.24,voicePitch:.48,voiceRate:.88,tagline:"Transmission from the industrial edge."},{id:"highway9",name:"HIGHWAY 9",freq:"107.7",genre:"COUNTRY / FOLK",color:"#d8a860",bpm:84,root:43,scale:[0,2,4,5,7,9,11],chords:[[0,4,7],[5,9,12],[7,11,14],[9,12,16]],drums:"country",bass:"walk",keys:"pluck",lead:"slide",swing:.1,reverb:.4,delay:.14,voicePitch:.7,voiceRate:.9,tagline:"Long road, warm signal, endless sky."},{id:"talk",name:"STREETLINE TALK",freq:"110.3",genre:"TALK",color:"#8fe38f",bpm:88,root:47,scale:[0,2,3,5,7,9,10],chords:[[0,3,7,10],[5,9,12,15],[8,12,15,19],[3,7,10,14]],drums:"lofi",bass:"sub",keys:"epiano",lead:"none",swing:.1,reverb:.5,delay:.1,voicePitch:.82,voiceRate:.94,tagline:"Call-ins, weather, and the truth about traffic.",talk:!0,bed:!0}],P_={sunset:[["Neon","Chrome","Midnight","Last","Golden","Endless","Static","Electric"],["Drive","Heart","Horizon","Coast","Runner","Signal","Skyline","Summer"]],nightshift:[["Slow","Soft","Paper","Half","Quiet","Rainy","Warm","Blue"],["Coffee","Windows","Letters","Hours","Tape","Room","Sunday","Smoke"]],pulse:[["Night","Hyper","Zero","Ghost","Rapid","Deep","Flash","Pressure"],["Run","Circuit","Transit","Motion","Line","Pulse","Drift","Voltage"]],velvet:[["Velvet","Open","City","Late","Golden","House","Neon","After"],["Lights","Floor","Session","Love","Motion","Room","Hours","Groove"]],staticyouth:[["Bad","Loud","Cheap","Broken","Teenage","Garage","Black","Fast"],["Radio","Engine","Summer","Static","Kids","Noise","Wheels","Heart"]],bluehour:[["Blue","After","Slow","Silver","Last","Quiet","Soft","Late"],["Hour","Rain","Conversation","Light","Table","Evening","Window","Street"]],grooveline:[["Sweet","Heavy","Uptown","Low","Hot","Night","Funky","Big"],["Thing","Strut","Shuffle","Ride","Soul","Groove","Motion","City"]],foundry:[["Iron","Cold","Deep","Steel","Dark","Foundry","Concrete","Zero"],["Works","System","Machine","Shift","Grid","Transmission","Chamber","Signal"]],highway9:[["Dust","Long","Old","Golden","Westbound","Cedar","Last","Open"],["Road","Sky","Miles","Song","Town","River","Light","Home"]],talk:[["The"],["Night Shift"]]},I_={sunset:["Nova Kane","Laser Coast","The Vantablacks","Iris 84","Nightline"],nightshift:["Paper Lantern","Aki Mori","Hotel Rain","The Slow Club","Mina"],pulse:["Kinetic","Subframe","The Relay","Nyx System","Circuit Saint"],velvet:["Rosa Lux","The Velvet Room","Atlas Club","Marlowe","Sunday Service"],staticyouth:["The Riptides","Bad Static","Teenage Weather","The 3AM","Loud Youth"],bluehour:["The Blue Hour Trio","Marcus Vale","Nina Sol","The Late Set","Ellis Gray"],grooveline:["The Groove Line","Sable & Co.","Toussaint","The Low Riders","Funk Union"],foundry:["Foundry Works","Mono Shift","Grey Machine","The Transmission","Kilowatt"],highway9:["The Cedar Line","June Wilder","Hollis & The Plains","Dust Radio","Marlin"],talk:["Mara Voss"]};class L_{audio;current=0;onSong;onSubtitle;onStation;worldState;enabled=!0;states=[];rng=new Nn("streetline-radio");talkTimer=6;volume=.5;speaking=!1;usedTitles=new Set;lastTune=-10;songCount=0;constructor(t){this.audio=t,this.states=Gi.map(()=>({song:null,startTime:0,nextStepTime:0,step:0,lastTitle:""}))}get station(){return Gi[this.current]}async init(){await this.audio.init(),this.createSong(this.current,this.audio.now+.2),this.tune(this.current,!1),this.audio.setMusicLevel(this.volume),this.startTalkIfNeeded()}setVolume(t){this.volume=t,this.audio.setMusicLevel(this.speaking?t*.3:t)}setSignal(t){this.audio.setSignal(t)}tune(t,e=!0){const n=this.audio.now;if(t===this.current&&e)return;e&&(this.audio.staticBurst(.28,420),this.lastTune=n),this.current=(t%Gi.length+Gi.length)%Gi.length;const i=Gi[this.current];this.onStation?.(i,this.current),this.states[this.current].song?this.alignState(this.current,n+(e?.24:.1)):this.createSong(this.current,n+(e?.24:.1)),this.audio.setMusicLevel(i.talk?this.volume*.42:this.volume),i.talk?(this.talkTimer=.6,this.stopSpeech()):(this.stopSpeech(),e&&this.playIdent(i)),this.startTalkIfNeeded()}next(){this.tune(this.current+1)}prev(){this.tune(this.current-1)}alignState(t,e){const n=Gi[t],i=this.states[t];if(!i.song)return;const r=60/i.song.bpm/4,o=e-i.startTime;if(o<0){i.nextStepTime=i.startTime,i.step=0;return}const a=Math.floor(o/r),c=this.totalBars();if(a>=c*16){this.createSong(t,e+.2);return}i.step=a,i.nextStepTime=i.startTime+a*r+r,i.song.bar=Math.floor(i.step/16),n.talk&&(i.song.bar=i.song.bar%8)}totalBars(){return 40}createSong(t,e){const n=Gi[t],i=this.states[t],r=new Nn(`song-${t}-${this.songCount++}-${Math.floor(e*7)}`),[o,a]=P_[n.id]??[["Neon"],["Drive"]];let c="",l=0;do c=`${r.pick(o)} ${r.pick(a)}`,l++;while(this.usedTitles.has(c)&&l<12);this.usedTitles.add(c),this.usedTitles.size>60&&this.usedTitles.clear();const h=r.pick(I_[n.id]??["The City"]),u=n.bpm+r.range(-2.5,2.5),f=this.makePhrase(n,r),d=this.makePhrase(n,r),g={title:c,artist:h,bpm:u,bar:0,seed:Math.floor(r.n()*1e9),leadPhrase:f,leadPhrase2:d,bassVariation:r.int(0,2)};i.song=g,i.startTime=e,i.step=0,i.nextStepTime=e,i.lastTitle=c,this.onSong?.(n,g),!n.talk&&n.bed!==!0&&this.announceSong(n,g)}makePhrase(t,e){const n=new Array(16).fill(null),i=t.scale.length,r=t.lead==="none"?0:t.lead==="guitar"?.2:.36,o=[0,2,4,2,5,4,2,1];for(let a=0;a<16;a++)if(e.chance(r)){const c=e.chance(.6)?o[a%o.length]+e.int(-1,1):e.int(0,i-1);n[a]=(c%i+i)%i}return t.lead!=="none"&&(n[0]=e.int(0,i-1)),n}announceSong(t,e){const n=[`That was the sound of the city. Here's ${e.artist} with ${e.title}.`,`New one. ${e.title}, from ${e.artist}. Keep the windows down.`,`${e.artist}, ${e.title}. This is ${t.name}.`,`You're on ${t.name}. Up next, ${e.artist} and ${e.title}.`,`Dedicated to everyone still out there. ${e.title} by ${e.artist}.`],i=n[Math.floor(Math.random()*n.length)];this.speak(i,t.voicePitch,t.voiceRate)}startTalkIfNeeded(){this.station.talk&&(this.talkTimer=.8)}update(t){if(!this.audio.ready||!this.enabled)return;const e=this.station,n=this.states[this.current];if(!n.song)return;const i=this.audio.now,r=60/n.song.bpm/4;n.nextStepTime<i&&(n.nextStepTime=i+.05);let o=0;for(;n.nextStepTime<i+.16&&o<16;)this.scheduleStep(this.current,n.step,n.nextStepTime),n.step++,n.nextStepTime+=r,o++;n.song.bar=Math.floor(n.step/16),n.step>=this.totalBars()*16&&this.createSong(this.current,i+1.2),e.talk&&(this.talkTimer-=t,this.talkTimer<=0&&!this.speaking&&(this.talkTimer=8+Math.random()*6,this.talkSegment()))}scheduleStep(t,e,n){const i=Gi[t],o=this.states[t].song,a=Math.floor(e/16),c=e%16,l=this.sectionForBar(a),h=l.energy,u=i.chords[a%i.chords.length],f=i.swing*.5,d=n+(c%2===1?f*(60/o.bpm/4):0);i.talk&&!i.bed||((!i.talk||i.bed)&&(this.drums(i,c,d,h,a),c%1===0&&this.maybeBass(i,o,u,c,d,a,h),this.maybeChords(i,o,u,c,d,a,h,l.name),this.maybeLead(i,o,u,c,d,a,l,h),c===0&&a>0&&a%8===0&&!i.talk&&this.crash(i,d)),i.talk)}sectionForBar(t){return t<4?{name:"intro",energy:.4}:t<12?{name:"verse",energy:.78}:t<20?{name:"chorus",energy:1}:t<28?{name:"verse",energy:.82}:t<36?{name:"chorus",energy:1}:{name:"outro",energy:.42}}drums(t,e,n,i,r){const o=this.rng,a=r%4===0?1.08:1;switch(t.drums){case"synthwave":{[0,8].includes(e)&&this.kick(n,.85*i),[4,12].includes(e)&&this.snare(n,.6*i,"gated"),e%2===0&&this.hat(n,.09*i,!1),e===14&&o.chance(.3)&&this.snare(n+.03,.25,"gated");break}case"lofi":{[0,7,10].includes(e)&&this.kick(n,.6*i),[4,12].includes(e)&&this.snare(n,.4*i,"soft"),e%2===0&&this.hat(n,.045*i,!1),e===15&&this.vinyl(n);break}case"dnb":{[0,10].includes(e)&&this.kick(n,.95*i),[4,12].includes(e)&&this.snare(n,.7*i,"tight"),e%2===1&&this.hat(n,.05*i,e===7||e===15),e===6&&o.chance(.35)&&this.snare(n,.25,"tight");break}case"house":{e%4===0&&this.kick(n,.9*i),[4,12].includes(e)&&this.clap(n,.45*i),e%4===2&&this.hat(n,.1*i,!0),e%2===1&&this.hat(n,.035*i,!1);break}case"rock":{[0,8,10].includes(e)&&this.kick(n,.9*i),[4,12].includes(e)&&this.snare(n,.7*i,"room"),e%2===0&&this.hat(n,.08*i,!1);break}case"jazz":{[0,2,3,4,6,8,10,11,12,14].includes(e)&&this.ride(n,.1*i),(e===0||e===10)&&this.kick(n,.35*i),(e===4||e===12)&&this.brush(n,.24*i);break}case"funk":{[0,3,6,10,11].includes(e)&&this.kick(n,.8*a*i),[4,12].includes(e)&&this.snare(n,.55*i,"tight"),e%1===0&&e%2===0&&this.hat(n,.045*i,e===2||e===6||e===14),e===15&&this.hat(n,.07,!1);break}case"techno":{e%4===0&&this.kick(n,1*i),e%4===2&&this.hat(n,.09*i,!0),e%2===1&&this.hat(n,.03*i,!1),(e===4||e===12)&&this.clap(n,.3*i),e===14&&r%2===0&&this.clank(n,.12);break}case"country":{[0,6,8].includes(e)&&this.kick(n,.65*i),[4,12].includes(e)&&this.brush(n,.32*i),e%2===0&&this.brush(n+.005,.1*i),e===15&&this.snare(n,.18,"soft");break}}}maybeBass(t,e,n,i,r,o,a){const l={synth:"x...x...x...x...",sub:"x.......x.......",reese:"x.......x...x...",pluck:"..x...x...x...x.",pick:"x.x.x.x.x.x.x.x.",walk:"x..x..x..x..x...",slap:"x.xx..x.x.xx..x.",drive:"x...x...x...x..."}[t.bass];if(l[i]===".")return;const u=i===0?0:i===6?2:i===10?1:0,f=t.id==="grooveline"&&i%8===4?12:0,d=n[u%n.length]+f,g=t.root-12,m=this.midi(g+d),v=this.noteDur(t,i,l);this.bassNote(t.bass,m,r,v,.22*a,t)}noteDur(t,e,n){let i=1;for(let r=1;r<8;r++){const o=e+r;if(o>=16||n[o]!==".")break;i++}return rt(i,1,5)*(60/t.bpm/4)}maybeChords(t,e,n,i,r,o,a,c){if(t.keys==="none"||({synthwave:"x.......x.......",lofi:"x.....x...x.....",dnb:"x...............",house:"..x...x...x...x.",rock:"x...x...x...x...",jazz:"x...x.......x...",funk:"..x...x...x...x.",techno:"..x...x...x...x.",country:"x.......x......."}[t.drums]??"x.......x.......")[i]!=="x"||c==="intro"&&t.id!=="velvet"&&i!==0)return;const u=t.root+(t.keys==="guitar"?0:12),f=n.map(g=>this.midi(u+g)),d=t.keys==="pad"?60/e.bpm*2:t.keys==="stab"?.18:60/e.bpm*.5;this.chordVoice(t,f,r,d,a,t.keys,o)}maybeLead(t,e,n,i,r,o,a,c){if(t.lead==="none"||t.talk||a.name==="intro"||a.name==="outro")return;const h=(a.name.startsWith("chorus")?e.leadPhrase2:e.leadPhrase)[i];if(h===null||a.name==="verse"&&o%4===3&&i>8)return;const u=a.name.startsWith("chorus")?12:0,f=n[0]+t.scale[h%t.scale.length]+u,d=this.midi(t.root+24+f),g=.18+60/e.bpm*.3;this.leadVoice(t.lead,d,r,g,.1*c,t),t.lead==="sax"&&i===0&&this.leadVoice(t.lead,d*.5,r,g,.03,t)}midi(t){return 440*Math.pow(2,(t-69)/12)}out(t,e){const n=this.audio.ctx,i=n.createGain();if(i.gain.value=t,i.connect(this.audio.musicGain),e>0){const r=n.createGain();r.gain.value=e,i.connect(r).connect(this.audio.reverbSend)}return i}noiseSource(t,e){const n=this.audio.ctx,i=n.createBufferSource(),r=Math.max(1,Math.floor(n.sampleRate*Math.min(e+.1,2))),o=n.createBuffer(1,r,n.sampleRate),a=o.getChannelData(0);for(let c=0;c<r;c++)a[c]=Math.random()*2-1;return i.buffer=o,i.start(t),i.stop(t+e+.05),i}kick(t,e){const n=this.audio.ctx,i=n.createOscillator();i.type="sine",i.frequency.setValueAtTime(145,t),i.frequency.exponentialRampToValueAtTime(44,t+.11);const r=n.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(e,t+.004),r.gain.exponentialRampToValueAtTime(1e-4,t+.34),i.connect(r).connect(this.out(.9,.05)),i.start(t),i.stop(t+.36);const o=this.noiseSource(t,.02),a=n.createBiquadFilter();a.type="highpass",a.frequency.value=1800;const c=n.createGain();c.gain.setValueAtTime(e*.12,t),c.gain.exponentialRampToValueAtTime(1e-4,t+.02),o.connect(a).connect(c).connect(this.audio.musicGain)}snare(t,e,n){const i=this.audio.ctx,r=this.noiseSource(t,n==="gated"?.3:.18),o=i.createBiquadFilter();o.type="bandpass",o.frequency.value=n==="soft"?1500:n==="tight"?1900:1700,o.Q.value=.75;const a=i.createGain(),c=n==="gated"?.26:n==="room"?.2:.13;a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(e,t+.003),n==="gated"&&a.gain.setValueAtTime(e,t+c*.55),a.gain.exponentialRampToValueAtTime(1e-4,t+c),r.connect(o).connect(a).connect(this.out(.7,n==="gated"?.5:.18));const l=i.createOscillator();l.type="triangle",l.frequency.setValueAtTime(190,t),l.frequency.exponentialRampToValueAtTime(140,t+.08);const h=i.createGain();h.gain.setValueAtTime(e*.5,t),h.gain.exponentialRampToValueAtTime(1e-4,t+.1),l.connect(h).connect(this.out(.6,.1)),l.start(t),l.stop(t+.12)}hat(t,e,n){const i=this.audio.ctx,r=this.noiseSource(t,n?.26:.05),o=i.createBiquadFilter();o.type="highpass",o.frequency.value=7200;const a=i.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(e,t+.002),a.gain.exponentialRampToValueAtTime(1e-4,t+(n?.24:.045)),r.connect(o).connect(a).connect(this.out(.7,.08))}clap(t,e){const n=this.audio.ctx;for(let i=0;i<3;i++){const r=this.noiseSource(t+i*.012,.14),o=n.createBiquadFilter();o.type="bandpass",o.frequency.value=1200,o.Q.value=1.4;const a=n.createGain();a.gain.setValueAtTime(1e-4,t+i*.012),a.gain.linearRampToValueAtTime(e*(i===2?1:.5),t+i*.012+.003),a.gain.exponentialRampToValueAtTime(1e-4,t+i*.012+.1),r.connect(o).connect(a).connect(this.out(.6,.35))}}ride(t,e){const n=this.audio.ctx,i=this.noiseSource(t,.3),r=n.createBiquadFilter();r.type="highpass",r.frequency.value=5200;const o=n.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(e,t+.002),o.gain.exponentialRampToValueAtTime(1e-4,t+.28),i.connect(r).connect(o).connect(this.out(.4,.2))}brush(t,e){const n=this.audio.ctx,i=this.noiseSource(t,.12),r=n.createBiquadFilter();r.type="bandpass",r.frequency.value=3600,r.Q.value=.6;const o=n.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(e,t+.006),o.gain.exponentialRampToValueAtTime(1e-4,t+.1),i.connect(r).connect(o).connect(this.out(.5,.2))}clank(t,e){const n=this.audio.ctx,i=n.createOscillator();i.type="square",i.frequency.value=240;const r=n.createBiquadFilter();r.type="bandpass",r.frequency.value=1800,r.Q.value=4;const o=n.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(e,t+.002),o.gain.exponentialRampToValueAtTime(1e-4,t+.12),i.connect(r).connect(o).connect(this.out(.5,.3)),i.start(t),i.stop(t+.14)}vinyl(t){const e=this.audio.ctx,n=this.noiseSource(t,.03),i=e.createBiquadFilter();i.type="highpass",i.frequency.value=2e3;const r=e.createGain();r.gain.setValueAtTime(.02,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.025),n.connect(i).connect(r).connect(this.out(.4,0))}crash(t,e){const n=this.audio.ctx,i=this.noiseSource(e,1.2),r=n.createBiquadFilter();r.type="highpass",r.frequency.value=3e3;const o=n.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.2,e+.01),o.gain.exponentialRampToValueAtTime(1e-4,e+1.1),i.connect(r).connect(o).connect(this.out(.6,.5))}bassNote(t,e,n,i,r,o){const a=this.audio.ctx,c=a.createGain();c.connect(this.out(.8,t==="sub"?.05:.12));const l=(d,g,m)=>{c.gain.setValueAtTime(1e-4,n),c.gain.linearRampToValueAtTime(r,n+d),c.gain.setValueAtTime(r*.85,n+d+g),c.gain.exponentialRampToValueAtTime(1e-4,n+d+g+m)};if(t==="sub"||t==="walk"){const d=a.createOscillator();d.type=t==="walk"?"triangle":"sine",d.frequency.value=e,d.connect(c),l(.012,i*.7,t==="walk"?.12:.22),d.start(n),d.stop(n+i+.4);const g=a.createOscillator();g.type="sine",g.frequency.value=e*2;const m=a.createGain();m.gain.value=.18,g.connect(m).connect(c),g.start(n),g.stop(n+i+.4);return}if(t==="reese"){for(const d of[-7,7]){const g=a.createOscillator();g.type="sawtooth",g.frequency.value=e,g.detune.value=d;const m=a.createBiquadFilter();m.type="lowpass",m.frequency.setValueAtTime(260,n),m.frequency.linearRampToValueAtTime(700,n+.2),m.Q.value=5,g.connect(m).connect(c),g.start(n),g.stop(n+i+.5)}l(.02,i*.75,.2);return}const h=a.createOscillator();h.type=t==="pick"?"sawtooth":t==="slap"?"square":"sawtooth",h.frequency.value=e;const u=a.createBiquadFilter();u.type="lowpass",u.Q.value=t==="slap"?8:3;const f=t==="slap"?2400:t==="pick"?1500:900;if(u.frequency.setValueAtTime(f,n),u.frequency.exponentialRampToValueAtTime(t==="slap"?300:420,n+Math.min(i+.2,.5)),h.connect(u).connect(c),h.start(n),h.stop(n+i+.6),l(t==="slap"?.004:.012,i*.55,.18),t==="synth"||t==="drive"){const d=a.createOscillator();d.type="sine",d.frequency.value=e*.5;const g=a.createGain();g.gain.value=.6,d.connect(g).connect(c),d.start(n),d.stop(n+i+.4)}}chordVoice(t,e,n,i,r,o,a){const c=this.audio.ctx,l=(t.talk?.025:.05)*r,h=this.out(.7,t.reverb);if(o==="pad"){for(const u of e)for(const f of[-6,5]){const d=c.createOscillator();d.type="sawtooth",d.frequency.value=u,d.detune.value=f;const g=c.createBiquadFilter();g.type="lowpass",g.frequency.setValueAtTime(700,n),g.frequency.linearRampToValueAtTime(1500+r*900,n+i*.7);const m=c.createGain();m.gain.setValueAtTime(1e-4,n),m.gain.linearRampToValueAtTime(l*.33,n+.5),m.gain.setValueAtTime(l*.3,n+i*.75),m.gain.exponentialRampToValueAtTime(1e-4,n+i+.8),d.connect(g).connect(m).connect(h),d.start(n),d.stop(n+i+1)}return}if(o==="epiano"){for(const u of e){const f=c.createOscillator();f.type="sine",f.frequency.value=u;const d=c.createOscillator();d.type="sine",d.frequency.value=u*2;const g=c.createGain();g.gain.setValueAtTime(u*.9,n),g.gain.exponentialRampToValueAtTime(1,n+.45),d.connect(g).connect(f.frequency);const m=c.createGain();m.gain.setValueAtTime(1e-4,n),m.gain.linearRampToValueAtTime(l*.4,n+.01),m.gain.exponentialRampToValueAtTime(1e-4,n+i+.4),f.connect(m).connect(h),f.start(n),f.stop(n+i+.5),d.start(n),d.stop(n+i+.5)}return}if(o==="guitar"){for(const u of e){const f=c.createOscillator();f.type="sawtooth",f.frequency.value=u;const d=c.createOscillator();d.type="square",d.frequency.value=u/2,d.detune.value=4;const g=c.createBiquadFilter();g.type="lowpass",g.frequency.value=1800+r*1200;const m=c.createWaveShaper(),v=new Float32Array(256);for(let _=0;_<256;_++){const M=_/255*2-1;v[_]=Math.tanh(M*5)*.7}m.curve=v;const p=c.createGain();p.gain.setValueAtTime(1e-4,n),p.gain.linearRampToValueAtTime(l*.34,n+.008),p.gain.exponentialRampToValueAtTime(1e-4,n+i+.25),f.connect(g),d.connect(g),g.connect(m).connect(p).connect(h),f.start(n),d.start(n),f.stop(n+i+.3),d.stop(n+i+.3)}return}if(o==="organ"){for(const u of e)for(const f of[1,2,3]){const d=c.createOscillator();d.type="sine",d.frequency.value=u*f;const g=c.createGain();g.gain.setValueAtTime(1e-4,n),g.gain.linearRampToValueAtTime(l*.2/f,n+.04),g.gain.setValueAtTime(l*.18/f,n+i*.7),g.gain.exponentialRampToValueAtTime(1e-4,n+i+.25),d.connect(g).connect(h),d.start(n),d.stop(n+i+.3)}return}if(o==="clav"||o==="stab"||o==="pluck"){for(const u of e){const f=c.createOscillator();f.type=o==="clav"?"square":"sawtooth",f.frequency.value=u;const d=c.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(o==="clav"?1600:1200,n),d.frequency.exponentialRampToValueAtTime(500,n+.15),d.Q.value=o==="stab"?3:1.2;const g=c.createGain();g.gain.setValueAtTime(1e-4,n),g.gain.linearRampToValueAtTime(l*.4,n+.005),g.gain.exponentialRampToValueAtTime(1e-4,n+(o==="stab"?.2:i+.1)),f.connect(d).connect(g).connect(h),f.start(n),f.stop(n+i+.2)}o==="stab"&&a%4===0&&this.crash(t,n)}}leadVoice(t,e,n,i,r,o){const a=this.audio.ctx,c=this.out(.6,o.reverb);if(t==="saw"){const l=a.createOscillator();l.type="sawtooth",l.frequency.value=e;const h=a.createOscillator();h.type="sawtooth",h.frequency.value=e,h.detune.value=8;const u=a.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(1200,n),u.frequency.linearRampToValueAtTime(3200,n+.15),u.frequency.exponentialRampToValueAtTime(900,n+i+.2);const f=a.createGain();f.gain.setValueAtTime(1e-4,n),f.gain.linearRampToValueAtTime(r,n+.02),f.gain.setValueAtTime(r*.8,n+i),f.gain.exponentialRampToValueAtTime(1e-4,n+i+.2),l.connect(u),h.connect(u),u.connect(f).connect(c),o.delay>.1&&f.connect(this.audio.delaySend),l.start(n),h.start(n),l.stop(n+i+.3),h.stop(n+i+.3);return}if(t==="bell"){const l=a.createOscillator();l.type="sine",l.frequency.value=e;const h=a.createOscillator();h.type="sine",h.frequency.value=e*3.01;const u=a.createGain();u.gain.setValueAtTime(e*1.2,n),u.gain.exponentialRampToValueAtTime(1,n+.5),h.connect(u).connect(l.frequency);const f=a.createGain();f.gain.setValueAtTime(1e-4,n),f.gain.linearRampToValueAtTime(r,n+.005),f.gain.exponentialRampToValueAtTime(1e-4,n+i+.5),l.connect(f).connect(c),o.delay>.1&&f.connect(this.audio.delaySend),l.start(n),h.start(n),l.stop(n+i+.6),h.stop(n+i+.6);return}if(t==="sax"){const l=a.createOscillator();l.type="sawtooth",l.frequency.value=e;const h=a.createOscillator();h.type="sine",h.frequency.value=5.2;const u=a.createGain();u.gain.value=4,h.connect(u).connect(l.detune);const f=a.createBiquadFilter();f.type="bandpass",f.frequency.value=1300,f.Q.value=2.2;const d=a.createGain();d.gain.setValueAtTime(1e-4,n),d.gain.linearRampToValueAtTime(r*.8,n+.06),d.gain.setValueAtTime(r*.7,n+i),d.gain.exponentialRampToValueAtTime(1e-4,n+i+.18),l.connect(f).connect(d).connect(c),d.connect(this.audio.delaySend),l.start(n),h.start(n),l.stop(n+i+.25),h.stop(n+i+.25);return}if(t==="guitar"){const l=a.createOscillator();l.type="sawtooth",l.frequency.value=e;const h=a.createWaveShaper(),u=new Float32Array(256);for(let g=0;g<256;g++){const m=g/255*2-1;u[g]=Math.tanh(m*7)*.7}h.curve=u;const f=a.createBiquadFilter();f.type="lowpass",f.frequency.value=2400;const d=a.createGain();d.gain.setValueAtTime(1e-4,n),d.gain.linearRampToValueAtTime(r*.9,n+.01),d.gain.exponentialRampToValueAtTime(1e-4,n+i+.2),l.connect(h).connect(f).connect(d).connect(c),l.start(n),l.stop(n+i+.3);return}if(t==="slide"){const l=a.createOscillator();l.type="triangle",l.frequency.setValueAtTime(e*.98,n),l.frequency.linearRampToValueAtTime(e,n+.09);const h=a.createGain();h.gain.setValueAtTime(1e-4,n),h.gain.linearRampToValueAtTime(r*.7,n+.05),h.gain.exponentialRampToValueAtTime(1e-4,n+i+.3),l.connect(h).connect(c),h.connect(this.audio.delaySend),l.start(n),l.stop(n+i+.4)}}playIdent(t){if(!this.audio.ctx)return;const e=this.audio.now+.05;(t.id==="sunset"?[0,7,12]:t.id==="pulse"?[0,3,7,12]:[0,4,7]).forEach((i,r)=>{const o=this.audio.ctx.createOscillator();o.type="sine",o.frequency.value=this.midi(t.root+24+i);const a=this.audio.ctx.createGain();a.gain.setValueAtTime(1e-4,e+r*.09),a.gain.linearRampToValueAtTime(.035,e+r*.09+.01),a.gain.exponentialRampToValueAtTime(1e-4,e+r*.09+.5),o.connect(a).connect(this.audio.musicGain),o.start(e+r*.09),o.stop(e+r*.09+.55)})}speak(t,e,n){if(!("speechSynthesis"in window)){this.onSubtitle?.(t);return}try{const i=new SpeechSynthesisUtterance(t);i.pitch=e,i.rate=n,i.volume=.85;const r=window.speechSynthesis.getVoices();if(r.length){const o=r.find(a=>/english/i.test(a.lang)&&/female|samantha|zira|karen|google us/i.test(a.name));i.voice=o??r.find(a=>/en/i.test(a.lang))??r[0]}i.onstart=()=>{this.speaking=!0,this.audio.musicGain.gain.setTargetAtTime(this.volume*.32,this.audio.now,.2)},i.onend=()=>{this.speaking=!1,this.audio.musicGain.gain.setTargetAtTime(this.station.talk?this.volume*.42:this.volume,this.audio.now,.4)},i.onerror=i.onend,window.speechSynthesis.cancel(),window.speechSynthesis.speak(i),this.onSubtitle?.(t)}catch{this.onSubtitle?.(t)}}stopSpeech(){"speechSynthesis"in window&&(window.speechSynthesis.cancel(),this.speaking=!1)}talkSegment(){const t=this.station,e=this.worldState?.()??{time:"now",weather:"clear",district:"the city",temp:18},n=[`It's ${e.time} in ${e.district}. ${e.weather} out there, ${e.temp} degrees. The roads are moving.`,"Traffic watch: slow from the harbour through midtown. If you're heading downtown, take the avenue.","Caller on line three says the pier lights are on. The ferris wheel is turning. You heard it here.",`Weather desk: ${e.weather.toLowerCase()} conditions, ${e.temp} degrees, and the signal's clear across the city.`,"A reminder from the station: the night is long, the tank is full, and the radio is yours.","Coming up on the hour: more music, fewer words. But first, a word from nobody, because we don't take ads.",`Now playing somewhere in ${e.district}: a car with the windows down, going the long way home.`],i=n[Math.floor(Math.random()*n.length)];this.speak(i,t.voicePitch,t.voiceRate)}}const D_=[13223612,2829875,8003112,1849950,4873552,9271900,14209990,5989488,10104618,3231595,7170914,11570250,3758666,11052186];class U_{group=new ye;cars=[];city;rng;bodyMesh;detailMesh;lightMesh;count=110;time=0;dummy=new De;tmpColor=new kt;peds=[];pedBody;pedHead;pedLegs;birdMesh;birds=[];constructor(t,e){this.city=t,this.rng=new Nn("traffic-01");const n=this.makeBodyGeo();this.bodyMesh=new wn(n,new It({color:16777215,roughness:.45,metalness:.4,envMapIntensity:1}),this.count),this.bodyMesh.instanceMatrix.setUsage(os),this.bodyMesh.castShadow=!0,this.bodyMesh.receiveShadow=!0,this.group.add(this.bodyMesh);const i=this.makeDetailGeo();this.detailMesh=new wn(i,new It({color:1579549,roughness:.8,metalness:.1}),this.count),this.detailMesh.instanceMatrix.setUsage(os),this.group.add(this.detailMesh);const r=this.makeLightGeo();this.lightMesh=new wn(r,new Oe({vertexColors:!0,toneMapped:!1}),this.count),this.lightMesh.instanceMatrix.setUsage(os),this.group.add(this.lightMesh);for(let o=0;o<this.count;o++){let a=this.spawnCar();if(e)for(let c=0;c<30;c++){const l=Math.hypot(a.x-e.x,a.z-e.z);if(l>30&&l<235)break;a=this.spawnCar()}this.cars.push(a),this.tmpColor.setHex(a.color),this.bodyMesh.setColorAt(o,this.tmpColor)}this.bodyMesh.instanceColor.needsUpdate=!0,this.makePedestrians(),this.makeBirds()}makeBodyGeo(){const t=[],e=(i,r,o,a,c,l)=>{const h=new nn(i,r,o);h.translate(a,c,l),t.push(h)};e(1.82,.6,4.25,0,.62,0),e(1.74,.5,2.3,0,1.16,-.2),e(1.56,.18,2.1,0,1.44,-.22);const n=Zr(t.map(i=>i.toNonIndexed()),!1);return n.computeVertexNormals(),n}makeDetailGeo(){const t=[],e=(n,i,r,o,a,c)=>{const l=new nn(n,i,r);l.translate(o,a,c),t.push(l)};e(1.81,.36,2.34,0,1.2,-.22);for(const n of[-1,1])for(const i of[-1,1])e(.24,.55,.58,n*.93,.31,i*1.35);return e(1.84,.18,.2,0,.38,2.06),e(1.84,.18,.2,0,.38,-2.06),Zr(t.map(n=>n.toNonIndexed()),!1)}makeLightGeo(){const t=[],e=[],n=(r,o,a,c,l,h,u=0)=>{const f=new hn(o,a);u&&f.rotateY(u),f.translate(c,l,h);const d=f.toNonIndexed(),g=d.attributes.position.array;for(let m=0;m<g.length;m++)r.push(g[m]);d.dispose()};n(t,.36,.12,-.62,.72,2.13),n(t,.36,.12,.62,.72,2.13),n(e,.42,.11,-.55,.78,-2.14,Math.PI),n(e,.42,.11,.55,.78,-2.14,Math.PI);const i=(r,o)=>{const a=new Ie;a.setAttribute("position",new ie(r,3));const c=r.length/3,l=new Float32Array(c*3),h=new kt(o);for(let u=0;u<c;u++)l[u*3]=h.r,l[u*3+1]=h.g,l[u*3+2]=h.b;return a.setAttribute("color",new He(l,3)),a.computeVertexNormals(),a};return Zr([i(t,16773328),i(e,16722458)],!1)}gridCoord(t){return Math.round((t+this.city.half)/this.city.period)*this.city.period-this.city.half}laneSign(t,e){return t==="x"?e:-e}linkPosition(t,e,n,i,r){const o=this.laneSign(t,n);return t==="x"?[r,e+o*i]:[e+o*i,r]}spawnCar(){const t=this.rng,e=t.chance(.5)?"x":"z",n=-this.city.half+t.int(0,12)*this.city.period,i=t.sign(),r=t.pick([2.6,6.2]),o=t.int(0,11),a=-this.city.half+o*this.city.period,c=rt(a+i*t.range(18,120),-this.city.half+20,this.city.half-20),l=rt(this.gridCoord(c)+i*this.city.period,-this.city.half,this.city.half),[h,u]=this.linkPosition(e,n,i,r,c),f=e==="x"?i>0?Math.PI/2:-Math.PI/2:i>0?0:Math.PI,d=t.range(8.5,15.5);return{axis:e,line:n,dir:i,lane:r,u:c,nodeU:l,speed:d*.6,targetSpeed:d,baseSpeed:d,color:t.pick(D_),x:h,z:u,heading:f,prevX:h,prevZ:u,turn:null,stuck:0,vx:0,vz:0}}recycle(t,e,n){for(let i=0;i<8;i++){const r=this.spawnCar(),o=Math.hypot(r.x-e,r.z-n);if(o>60&&o<230){Object.assign(t,r);return}}Object.assign(t,this.spawnCar())}update(t,e,n,i,r,o){this.time=e;const a=this.rng;for(let c=0;c<this.cars.length;c++){const l=this.cars[c];l.prevX=l.x,l.prevZ=l.z,Math.hypot(l.x-n,l.z-i)>270&&(this.recycle(l,n,i),this.tmpColor.setHex(l.color),this.bodyMesh.setColorAt(c,this.tmpColor),this.bodyMesh.instanceColor.needsUpdate=!0);let u=l.baseSpeed;const f=this.lightFor(l),d=(l.nodeU-l.u)*l.dir;if(!l.turn&&d<34&&!f){const T=Math.max(0,d-15);u=Math.min(u,T*.65)}for(const T of this.cars){if(T===l||T.axis!==l.axis||T.line!==l.line||T.dir!==l.dir||T.lane!==l.lane)continue;const A=(T.u-l.u)*l.dir;if(A>0&&A<13){u=Math.min(u,Math.max(0,(A-5)*1.4));break}}const g=Math.sin(l.heading),m=Math.cos(l.heading),v=n-l.x,p=i-l.z,_=v*g+p*m,M=Math.abs(v*m-p*g);_>0&&_<14&&M<2.6&&(u=Math.min(u,Math.max(0,(_-5)*1.3)));const x=(r-l.vx)*g+(o-l.vz)*m;if(_>0&&_<18&&M<3.4&&x>6&&(u=Math.min(u,2.5)),l.targetSpeed=u,l.turn){l.turn.t+=t/l.turn.dur;const T=rt(l.turn.t,0,1),A=1-T,C=A*A*l.turn.p0.x+2*A*T*l.turn.p1.x+T*T*l.turn.p2.x,P=A*A*l.turn.p0.y+2*A*T*l.turn.p1.y+T*T*l.turn.p2.y,b=2*A*(l.turn.p1.x-l.turn.p0.x)+2*T*(l.turn.p2.x-l.turn.p1.x),S=2*A*(l.turn.p1.y-l.turn.p0.y)+2*T*(l.turn.p2.y-l.turn.p1.y);if(l.heading=Math.atan2(b,S),l.x=C,l.z=P,l.speed=Math.min(l.targetSpeed,8),l.turn.t>=1){const L=l.turn.next;l.axis=L.axis,l.line=L.line,l.dir=L.dir,l.u=L.u,l.nodeU=rt(this.gridCoord(l.u)+l.dir*this.city.period,-this.city.half,this.city.half),l.turn=null}}else{l.speed+=rt(l.targetSpeed-l.speed,-10*t,6*t),l.speed=Math.max(0,l.speed),l.u+=l.dir*l.speed*t;const[T,A]=this.linkPosition(l.axis,l.line,l.dir,l.lane,l.u);l.x=T,l.z=A,l.heading=l.axis==="x"?l.dir>0?Math.PI/2:-Math.PI/2:l.dir>0?0:Math.PI,this.city.surfaceAt(l.x,l.z)!=="asphalt"&&l.turn===null&&this.recycle(l,n,i);const C=(l.nodeU-l.u)*l.dir;C<17&&C>-2&&(f?C<16.6&&C>0&&this.startTurn(l,a):(l.speed=0,l.u=l.nodeU-l.dir*17))}l.vx=(l.x-l.prevX)/Math.max(t,1e-4),l.vz=(l.z-l.prevZ)/Math.max(t,1e-4),l.speed<.4?l.stuck+=t:l.stuck=0,l.stuck>16&&this.recycle(l,n,i),this.dummy.position.set(l.x,0,l.z),this.dummy.rotation.set(0,l.heading,0),this.dummy.scale.setScalar(1),this.dummy.updateMatrix(),this.bodyMesh.setMatrixAt(c,this.dummy.matrix),this.detailMesh.setMatrixAt(c,this.dummy.matrix),this.lightMesh.setMatrixAt(c,this.dummy.matrix)}this.bodyMesh.instanceMatrix.needsUpdate=!0,this.detailMesh.instanceMatrix.needsUpdate=!0,this.lightMesh.instanceMatrix.needsUpdate=!0,this.updatePedestrians(t,e,n,i,r,o),this.updateBirds(t,e)}lightFor(t){const[e,n]=this.linkPosition(t.axis,t.line,t.dir,t.lane,t.nodeU);return this.city.lightState(e,n,t.axis,this.time)==="green"}startTurn(t,e){const n=t.axis==="x"?t.nodeU:t.line,i=t.axis==="x"?t.line:t.nodeU,r=e.n(),o=r<.46?"straight":r<.74?"right":"left",a=this.laneSign(t.axis,t.dir),c=t.axis==="x"?t.nodeU-t.dir*16:t.line+a*t.lane,l=t.axis==="x"?t.line+a*t.lane:t.nodeU-t.dir*16;if(o==="straight"){t.nodeU+=t.dir*this.city.period,t.speed=Math.min(t.speed,12);return}const h=t.axis==="x"?"z":"x";let u;t.axis==="x"?u=o==="right"?t.dir>0?1:-1:t.dir>0?-1:1:u=o==="right"?t.dir>0?-1:1:t.dir>0?1:-1;const f=t.axis==="x"?n:i,d=this.laneSign(h,u),g=h==="x"?f+d*t.lane:i+u*16,m=h==="x"?i+u*16:f+d*t.lane,v=h==="x"?c:g,p=h==="x"?m:l,_=new Q(c,l),M=new Q(v,p),x=new Q(g,m),T=_.distanceTo(x)+8,A=rt(T/Math.max(6,t.speed),.8,2.1);t.u=t.nodeU,t.turn={p0:_,p1:M,p2:x,t:0,dur:A,next:{axis:h,line:f,dir:u,u:h==="x"?x.x:x.y}},t.speed=Math.min(t.speed,8)}clearAround(t,e,n){for(let i=0;i<this.cars.length;i++){const r=this.cars[i];Math.hypot(r.x-t,r.z-e)>=n||(this.recycle(r,t,e),this.tmpColor.setHex(r.color),this.bodyMesh.setColorAt(i,this.tmpColor),this.bodyMesh.instanceColor.needsUpdate=!0)}}obstaclesNear(t,e,n){const i=[];for(const r of this.cars)Math.abs(r.x-t)>n+3||Math.abs(r.z-e)>n+3||i.push({x:r.x,z:r.z,r:1.15,vx:r.vx,vz:r.vz});return i}makePedestrians(){const t=new nn(.42,.62,.26);t.translate(0,1,0);const e=new Jn(.13,8,6);e.translate(0,1.42,0);const n=new nn(.34,.62,.24);n.translate(0,.36,0);const i=new It({color:16777215,roughness:.9}),r=new It({color:12884600,roughness:.8}),o=new It({color:2434602,roughness:.9}),a=110;this.pedBody=new wn(t,i,a),this.pedHead=new wn(e,r,a),this.pedLegs=new wn(n,o,a),this.pedBody.instanceMatrix.setUsage(os),this.pedHead.instanceMatrix.setUsage(os),this.pedLegs.instanceMatrix.setUsage(os),this.pedBody.castShadow=!0,this.group.add(this.pedBody,this.pedHead,this.pedLegs);const c=[2899536,8335151,14209732,4086856,7035520,13214282,2503227,10242618,4877189,14736592],l=this.city.blocks.filter(h=>h.district!=="waterfront");for(let h=0;h<a;h++){const u=l[this.rng.int(0,l.length-1)],f={block:{x:u.cx,z:u.cz},side:this.rng.int(0,3),t:this.rng.range(.05,.95),dir:this.rng.sign(),speed:this.rng.range(.65,1.5),flee:0,fleeX:0,fleeZ:0,bob:this.rng.range(0,10),color:this.rng.pick(c)};this.peds.push(f),this.tmpColor.setHex(f.color),this.pedBody.setColorAt(h,this.tmpColor),this.recyclePed(f)}this.pedBody.instanceColor.needsUpdate=!0}RING=54;pedPosition(t){const e=this.RING,n=t.t,i=t.side,r=-e+2*e*n;return i===0?[t.block.x+r,t.block.z-e]:i===1?[t.block.x+e,t.block.z+r]:i===2?[t.block.x-r,t.block.z+e]:[t.block.x-e,t.block.z-r]}recyclePed(t){const e=this.city.blocks,n=e[this.rng.int(0,e.length-1)];t.block={x:n.cx,z:n.cz},t.side=this.rng.int(0,3),t.t=this.rng.range(.02,.98),t.dir=this.rng.sign(),t.flee>0&&(t.flee=0)}updatePedestrians(t,e,n,i,r,o){const a=Math.hypot(r,o);for(let c=0;c<this.peds.length;c++){const l=this.peds[c];l.bob+=t*(2.5+l.speed*2);let[h,u]=this.pedPosition(l);const f=Math.hypot(h-n,u-i);f<9&&a>5&&(l.flee=1.6,l.fleeX=(h-n)/(f+.1),l.fleeZ=(u-i)/(f+.1)),l.flee>0?(l.flee-=t,h+=l.fleeX*l.flee*2.4,u+=l.fleeZ*l.flee*2.4):(l.t+=l.speed*t/(this.RING*2),l.t>1&&(l.t=0,l.side=(l.side+1)%4),l.t<0&&(l.t=1,l.side=(l.side+3)%4),[h,u]=this.pedPosition(l)),Math.hypot(h-n,u-i)>260&&(this.recyclePed(l),[h,u]=this.pedPosition(l));const g=Math.abs(Math.sin(l.bob))*.05,m=l.flee>0?Math.atan2(l.fleeX,l.fleeZ):Math.atan2(h-n,u-i)+Math.PI,[v,p]=this.pedPosition(l),_=l.flee>0?Math.atan2(l.fleeX,l.fleeZ):Math.atan2(v-h,p-u)||m;this.dummy.position.set(h,g+.02,u),this.dummy.rotation.set(0,_,0),this.dummy.scale.setScalar(1),this.dummy.updateMatrix(),this.pedBody.setMatrixAt(c,this.dummy.matrix),this.pedHead.setMatrixAt(c,this.dummy.matrix),this.pedLegs.setMatrixAt(c,this.dummy.matrix)}this.pedBody.instanceMatrix.needsUpdate=!0,this.pedHead.instanceMatrix.needsUpdate=!0,this.pedLegs.instanceMatrix.needsUpdate=!0}makeBirds(){const t=new Ie,e=new Float32Array([-1.2,0,0,0,.22,.5,0,0,0,-1.2,0,0,0,0,0,0,.22,-.5]);t.setAttribute("position",new He(e,3)),t.computeVertexNormals();const n=new Oe({color:2764595,side:dn,fog:!0});this.birdMesh=new wn(t,n,22),this.birdMesh.instanceMatrix.setUsage(os);for(let i=0;i<22;i++)this.birds.push({a:this.rng.range(0,Math.PI*2),r:this.rng.range(40,220),y:this.rng.range(28,70),speed:this.rng.range(.03,.09),phase:this.rng.range(0,6)});this.group.add(this.birdMesh)}updateBirds(t,e){for(let n=0;n<this.birds.length;n++){const i=this.birds[n];i.a+=i.speed*t;const r=Math.cos(i.a)*i.r+Math.sin(e*.05+i.phase)*10,o=Math.sin(i.a)*i.r*.7-160,a=i.y+Math.sin(e*.7+i.phase)*2;this.dummy.position.set(r,a,o),this.dummy.rotation.set(0,-i.a+Math.PI/2,Math.sin(e*6+i.phase)*.3),this.dummy.scale.setScalar(.8+n%3*.15),this.dummy.updateMatrix(),this.birdMesh.setMatrixAt(n,this.dummy.matrix)}this.birdMesh.instanceMatrix.needsUpdate=!0}}class wl{points;geo;positions;sizes;alphas;colors;list=[];capacity;constructor(t,e,n=!1){this.capacity=t,this.positions=new Float32Array(t*3),this.sizes=new Float32Array(t),this.alphas=new Float32Array(t),this.colors=new Float32Array(t*3),this.geo=new Ie,this.geo.setAttribute("position",new He(this.positions,3)),this.geo.setAttribute("aSize",new He(this.sizes,1)),this.geo.setAttribute("aAlpha",new He(this.alphas,1)),this.geo.setAttribute("aColor",new He(this.colors,3));const i=new En({uniforms:{uMap:{value:e},uScale:{value:620}},vertexShader:`
        attribute float aSize;
        attribute float aAlpha;
        attribute vec3 aColor;
        varying float vAlpha;
        varying vec3 vColor;
        uniform float uScale;
        void main() {
          vAlpha = aAlpha;
          vColor = aColor;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uScale / max(1.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vec4 t = texture2D(uMap, gl_PointCoord);
          if (t.a < 0.01) discard;
          gl_FragColor = vec4(vColor, t.a * vAlpha);
        }
      `,transparent:!0,depthWrite:!1,blending:n?Ki:Ls});this.points=new Wd(this.geo,i),this.points.frustumCulled=!1,this.points.renderOrder=3;for(let r=0;r<t;r++)this.list.push({x:0,y:-100,z:0,vx:0,vy:0,vz:0,life:0,max:1,size:0,grow:0,drag:1,gravity:0,r:1,g:1,b:1,a:0});for(let r=0;r<t;r++)this.alphas[r]=0}spawn(t){let e=-1;for(let i=0;i<this.capacity;i++)if(this.list[i].life<=0){e=i;break}e<0&&(e=Math.floor(Math.random()*this.capacity));const n=this.list[e];n.x=t.x??0,n.y=t.y??0,n.z=t.z??0,n.vx=t.vx??0,n.vy=t.vy??0,n.vz=t.vz??0,n.life=t.life??1,n.max=n.life,n.size=t.size??.5,n.grow=t.grow??.5,n.drag=t.drag??1,n.gravity=t.gravity??0,n.r=t.r??1,n.g=t.g??1,n.b=t.b??1,n.a=t.a??.5}update(t){for(let e=0;e<this.capacity;e++){const n=this.list[e];if(n.life<=0){this.alphas[e]=0;continue}n.life-=t;const i=Math.max(0,1-n.drag*t);n.vx*=i,n.vz*=i,n.vy=n.vy*i+n.gravity*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t;const r=rt(n.life/n.max,0,1);this.positions[e*3]=n.x,this.positions[e*3+1]=n.y,this.positions[e*3+2]=n.z,this.sizes[e]=n.size+n.grow*(1-r),this.alphas[e]=Math.pow(r,1.35)*n.a,this.colors[e*3]=n.r,this.colors[e*3+1]=n.g,this.colors[e*3+2]=n.b}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0}}class N_{group=new ye;smoke;spray;sparks;skid;skidIndex=0;skidTimer=0;smokeTimer=0;rain;rainPositions;rainDrops=[];rainCount=1500;dummy=new De;tmp=new E;night=0;rainAmount=0;constructor(){this.smoke=new wl(320,ue.smoke),this.spray=new wl(260,ue.smoke),this.sparks=new wl(80,ue.glow,!0),this.group.add(this.smoke.points,this.spray.points,this.sparks.points);const t=new hn(.26,1);t.rotateX(-Math.PI/2);const e=new Oe({color:460810,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.skid=new wn(t,e,900),this.skid.instanceMatrix.setUsage(os),this.skid.frustumCulled=!1,this.skid.renderOrder=1;const n=new Ue().makeScale(0,0,0);for(let a=0;a<900;a++)this.skid.setMatrixAt(a,n);this.group.add(this.skid);const i=new Float32Array(this.rainCount*6);for(let a=0;a<this.rainCount;a++)this.rainDrops.push({x:(Math.random()-.5)*70,y:Math.random()*30,z:(Math.random()-.5)*70,len:.5+Math.random()*.9,speed:22+Math.random()*16});const r=new Ie;r.setAttribute("position",new He(i,3)),this.rainPositions=i;const o=new Hd({color:11126490,transparent:!0,opacity:0,depthWrite:!1,blending:Ki});this.rain=new Jp(r,o),this.rain.frustumCulled=!1,this.rain.visible=!1,this.group.add(this.rain)}splash(t,e,n=1){for(let i=0;i<28;i++){const r=Math.random()*Math.PI*2,o=(1.5+Math.random()*3.5)*n;this.spray.spawn({x:t,y:.1,z:e,vx:Math.cos(r)*o,vy:2+Math.random()*4*n,vz:Math.sin(r)*o,life:.6+Math.random()*.7,size:.35+Math.random()*.5,grow:.8,gravity:-9,drag:1.2,r:.72,g:.82,b:.88,a:.55})}}burstDebris(t,e){for(let n=0;n<12;n++){const i=Math.random()*Math.PI*2;this.sparks.spawn({x:t,y:.6,z:e,vx:Math.cos(i)*(2+Math.random()*5),vy:1+Math.random()*3,vz:Math.sin(i)*(2+Math.random()*5),life:.25+Math.random()*.35,size:.16,grow:-.1,gravity:-8,r:1,g:.63,b:.24,a:1})}}setWeather(t,e){this.rainAmount=t,this.night=e,this.rain.visible=t>.02,this.rain.material.opacity=t*.32}update(t,e,n,i){const r=Math.abs(e.speed),o=e.slip,a=e.handbrake,c=e.surface,l=c==="asphalt"||c==="concrete";if(this.skidTimer-=t,this.smokeTimer-=t,l&&r>2.5&&(o>.22||a||e.wheelspin>.3)&&this.skidTimer<=0){this.skidTimer=.028;const u=e.visual.wheels.filter(m=>!m.front),f=Math.atan2(e.vx,e.vz),d=r>3?f:e.yaw,g=rt(r*.032,.4,1.6);for(const m of u){const v=e.x+Math.cos(e.yaw)*m.x+Math.sin(e.yaw)*m.z,p=e.z-Math.sin(e.yaw)*m.x+Math.cos(e.yaw)*m.z,_=n.heightAt(v,p)+.018;this.dummy.position.set(v,_,p),this.dummy.rotation.set(0,d,0),this.dummy.scale.set(1,1,g),this.dummy.updateMatrix(),this.skid.setMatrixAt(this.skidIndex,this.dummy.matrix),this.skidIndex=(this.skidIndex+1)%900}this.skid.instanceMatrix.needsUpdate=!0}const h=rt(o*1.4+e.wheelspin*.8,0,1);if(h>.26&&r>1.5&&this.smokeTimer<=0){this.smokeTimer=.035;const u=e.visual.wheels.filter(d=>!d.front),f=u[Math.random()<.5?0:u.length-1]??u[0];if(f){const d=e.x+Math.cos(e.yaw)*f.x+Math.sin(e.yaw)*f.z,g=e.z-Math.sin(e.yaw)*f.x+Math.cos(e.yaw)*f.z,m=c==="sand"||c==="grass",v=m?.64:.8;this.smoke.spawn({x:d+(Math.random()-.5)*.4,y:n.heightAt(d,g)+.25,z:g+(Math.random()-.5)*.4,vx:(Math.random()-.5)*1.4-e.vx*.06,vy:.7+Math.random()*.9,vz:(Math.random()-.5)*1.4-e.vz*.06,life:.9+Math.random()*1.1,size:.5+Math.random()*.5,grow:1.6,drag:.8,gravity:.4,r:v,g:m?v*.92:v,b:m?v*.75:v,a:.34*h})}}if(this.rainAmount>.25&&r>8&&this.smokeTimer<=-.02){this.smokeTimer=.03;const u=new E(-Math.sin(e.yaw),0,-Math.cos(e.yaw));this.spray.spawn({x:e.x+u.x*2+(Math.random()-.5)*1.2,y:n.heightAt(e.x,e.z)+.18,z:e.z+u.z*2+(Math.random()-.5)*1.2,vx:u.x*2+(Math.random()-.5)*1.4,vy:.8+Math.random()*1.2,vz:u.z*2+(Math.random()-.5)*1.4,life:.5+Math.random()*.5,size:.32,grow:.8,drag:1.2,gravity:-3,r:.8,g:.86,b:.92,a:.18})}if(this.smoke.update(t),this.spray.update(t),this.sparks.update(t),this.rain.visible){const u=this.rainPositions,f=1.2;for(let d=0;d<this.rainCount;d++){const g=this.rainDrops[d];g.y-=g.speed*t,g.x+=f*t,g.y<-2&&(g.y=26+Math.random()*8,g.x=(Math.random()-.5)*70,g.z=(Math.random()-.5)*70),g.x>35&&(g.x-=70);const m=d*6,v=i.position.x+g.x,p=i.position.y+g.y-12,_=i.position.z+g.z;u[m]=v,u[m+1]=p,u[m+2]=_,u[m+3]=v+.08,u[m+4]=p+g.len*2.4,u[m+5]=_}this.rain.geometry.attributes.position.needsUpdate=!0}this.night,this.tmp}}const Sn=new E,fi=new E,Zo=new Ui,id=new Ui,sd=new vi(0,0,0,"YXZ"),F_=new Ui().setFromAxisAngle(new E(0,1,0),Math.PI);class k_{camera;mode="chase";pos=new E(0,4,10);look=new E;targetLook=new E;shake=0;shakeSeed=0;fov=62;orbit=0;anchor=new De;photoYaw=.7;photoPitch=.32;photoDist=8;lastVehicle=null;snapped=!1;baseFov=62;lookYaw=0;lookPitch=0;lookHold=0;constructor(t){this.camera=t}setVehicle(t){this.lastVehicle&&this.lastVehicle.visual.body.remove(this.anchor),t.visual.body.add(this.anchor),this.lastVehicle=t,this.snapped=!1,t.visual.setViewMode(this.mode)}setMode(t){this.mode=t,this.snapped=!1,this.lookYaw=0,this.lookPitch=0,this.lookHold=0,this.lastVehicle?.visual.setViewMode(t),this.camera.near=.25,this.camera.updateProjectionMatrix()}resetCockpitLook(){this.lookYaw=0,this.lookPitch=0,this.lookHold=0}impact(t){this.shake=Math.min(.9,this.shake+rt(t*.035,.06,.65))}snapBehind(t){const e=new E(Math.sin(t.yaw),0,Math.cos(t.yaw)),n=t.spec.bike?.74:1;this.pos.copy(t.positionVector()).addScaledVector(e,-8*n).add(new E(0,2.6*(t.spec.bike?.82:1),0)),this.look.copy(t.positionVector()).addScaledVector(e,5),this.camera.position.copy(this.pos),this.camera.lookAt(this.look),this.snapped=!0}update(t,e,n,i,r,o){const a=e.positionVector(),c=new E(Math.sin(e.yaw),0,Math.cos(e.yaw)),l=new E(Math.cos(e.yaw),0,-Math.sin(e.yaw)),h=Math.abs(e.speed),u=rt(h/46,0,1),f=e.spec.bike?.74:1;let d=62,g=7.5;switch(this.mode){case"chase":{const p=(5.9+u*1.55)*f,_=(2.2+u*.36)*(e.spec.bike?.82:1);Sn.copy(a).addScaledVector(c,-p).addScaledVector(l,-e.steer*.9),Sn.y=a.y+_,fi.copy(a).addScaledVector(c,(6.4+u*4)*(e.spec.bike?.85:1)).addScaledVector(l,e.steer*1.4),fi.y=a.y+(e.spec.bike?1:1.18),d=62+u*11,g=e.spec.bike?9:6.4;break}case"close":{const p=(4.7+u*.9)*f;Sn.copy(a).addScaledVector(c,-p).addScaledVector(l,-e.steer*.5),Sn.y=a.y+1.65*(e.spec.bike?.86:1),fi.copy(a).addScaledVector(c,6*(e.spec.bike?.85:1)).addScaledVector(l,e.steer),fi.y=a.y+1*(e.spec.bike?.9:1),d=64+u*10,g=8.5;break}case"hood":case"cockpit":{const p=e.visual.driverEye,_=this.mode==="cockpit";if(_){const x=o.consumeLook();Math.abs(x.dx)+Math.abs(x.dy)>.01&&(this.lookYaw=rt(this.lookYaw-x.dx*.0032,-1.15,1.15),this.lookPitch=rt(this.lookPitch-x.dy*.0026,-.5,.42),this.lookHold=2.4);const T=o.lookAxis;Math.abs(T.x)+Math.abs(T.y)>.01&&(this.lookYaw=rt(this.lookYaw-T.x*1.9*t,-1.15,1.15),this.lookPitch=rt(this.lookPitch-T.y*1.25*t,-.5,.42),this.lookHold=2.4),this.lookHold=Math.max(0,this.lookHold-t),this.lookHold<=0&&(this.lookYaw=Ze(this.lookYaw,0,4.5,t),this.lookPitch=Ze(this.lookPitch,0,4.5,t))}else this.lookYaw=0,this.lookPitch=0;this.mode==="hood"?this.anchor.position.set(0,e.spec.height*.86,e.spec.length*.26):this.anchor.position.set(p.x,p.y,p.z+.06),e.visual.root.updateMatrixWorld(!0),this.anchor.getWorldPosition(Sn);const M=rt(Math.abs(e.speed)/42,0,1);Sn.y+=Math.sin(i*31)*.0013*M+Math.sin(i*8.2)*6e-4,Sn.x+=Math.sin(i*23)*55e-5*M,this.anchor.getWorldQuaternion(Zo).multiply(F_),sd.set(this.lookPitch,this.lookYaw,0,"YXZ"),id.setFromEuler(sd),Zo.multiply(id),this.camera.position.copy(Sn),this.snapped?this.camera.quaternion.slerp(Zo,1-Math.exp(-18*t)):(this.camera.quaternion.copy(Zo),this.snapped=!0),this.camera.near=_?.045:.1,this.camera.fov=Ze(this.camera.fov,_?67:66,6,t),this.camera.updateProjectionMatrix(),this.pos.copy(Sn),this.applyShake(t,i,!0);return}case"cinematic":{this.orbit+=t*.16;const p=(9.5+Math.sin(this.orbit*.7)*1.8)*f;Sn.set(a.x+Math.cos(this.orbit)*p,a.y+3.1*(e.spec.bike?.85:1)+Math.sin(this.orbit*.5)*.7,a.z+Math.sin(this.orbit)*p),fi.copy(a).add(new E(0,.85,0)),d=46,g=3.2;break}}const m=n.heightAt(Sn.x,Sn.z);Sn.y<m+.55&&(Sn.y=m+.55),this.snapped||(this.pos.copy(Sn),this.look.copy(fi),this.snapped=!0);const v=this.mode==="cinematic"?3:g;this.pos.x=Ze(this.pos.x,Sn.x,v,t),this.pos.y=Ze(this.pos.y,Sn.y,v*.9,t),this.pos.z=Ze(this.pos.z,Sn.z,v,t),this.look.x=Ze(this.look.x,fi.x,10,t),this.look.y=Ze(this.look.y,fi.y,10,t),this.look.z=Ze(this.look.z,fi.z,10,t),this.camera.position.copy(this.pos),this.camera.up.set(0,1,0),this.camera.lookAt(this.look),this.applyShake(t,i,!1,u),this.fov=Ze(this.fov,d+r*2.5,4,t),this.camera.fov=this.fov,this.camera.updateProjectionMatrix()}applyShake(t,e,n,i=0){this.shake=Math.max(0,this.shake-t*1.8);const r=this.shake*.09+i*i*.0035;if(r<2e-4)return;this.shakeSeed+=t*37;const o=Math.sin(this.shakeSeed*1.7+e*3.1)*r,a=Math.sin(this.shakeSeed*2.3+e*2.3)*r*.75,c=Math.sin(this.shakeSeed*1.1+e*4.2)*r*.5;this.camera.position.x+=o,this.camera.position.y+=a,this.camera.position.z+=c,n||this.camera.rotateZ(Math.sin(this.shakeSeed*.9)*r*.035)}menuPose(t,e){const n=t.positionVector(),i=this.orbit+.55,o=10.5*(t.spec.bike?.78:1),a=n.x+Math.cos(i)*o,c=n.z+Math.sin(i)*o,l=n.y+2.95*(t.spec.bike?.86:1)+Math.sin(this.orbit*.6)*.35,h=Math.cos(i),u=-Math.sin(i),f=2.6*(t.spec.bike?.78:1),d=n.x-h*f,g=n.y+.9*(t.spec.bike?.9:1),m=n.z-u*f,v=e.heightAt(a,c);return{px:a,py:Math.max(l,v+.6),pz:c,lx:d,ly:g,lz:m}}updateMenu(t,e,n){this.orbit+=t*.075;const i=this.menuPose(e,n);this.pos.x=Ze(this.pos.x,i.px,3.4,t),this.pos.y=Ze(this.pos.y,i.py,3.4,t),this.pos.z=Ze(this.pos.z,i.pz,3.4,t),this.look.x=Ze(this.look.x,i.lx,4,t),this.look.y=Ze(this.look.y,i.ly,4,t),this.look.z=Ze(this.look.z,i.lz,4,t),this.camera.position.copy(this.pos),this.camera.up.set(0,1,0),this.camera.lookAt(this.look),this.fov=Ze(this.fov,44,4,t),this.camera.fov=this.fov,this.camera.updateProjectionMatrix()}snapMenu(t,e){this.orbit=0;const n=this.menuPose(t,e);this.pos.set(n.px,n.py,n.pz),this.look.set(n.lx,n.ly,n.lz),this.camera.position.copy(this.pos),this.camera.up.set(0,1,0),this.camera.lookAt(this.look),this.fov=44,this.camera.fov=44,this.camera.updateProjectionMatrix()}resetOrbit(){this.orbit=0}enterPhoto(t){this.photoYaw=t.yaw+Math.PI*.72,this.photoPitch=.28,this.photoDist=8.4}updatePhoto(t,e,n,i,r){const o=e.positionVector();i.mouse.down?(this.photoYaw-=i.mouse.dx*.006,this.photoPitch=rt(this.photoPitch+i.mouse.dy*.004,-.12,1.25)):this.photoYaw+=t*.03,this.photoDist=rt(this.photoDist+i.mouse.wheel*.9,2.8,24);const a=Math.cos(this.photoPitch),c=o.x+Math.sin(this.photoYaw)*a*this.photoDist,l=o.z+Math.cos(this.photoYaw)*a*this.photoDist,h=o.y+.55+Math.sin(this.photoPitch)*this.photoDist,u=n.heightAt(c,l);this.camera.position.set(c,Math.max(h,u+.35),l),this.camera.up.set(0,1,0),fi.copy(o).add(new E(0,.72,0)),this.camera.lookAt(fi);const f=2*Math.atan(18/Math.max(12,r))*(180/Math.PI);this.camera.fov=rt(f,24,84),this.camera.updateProjectionMatrix()}}const rd=[{kind:"sprint",name:"SPRINT"},{kind:"fare",name:"FARE RUN"},{kind:"drift",name:"DRIFT ZONE"}];function va(s){return rd.find(t=>t.kind===s)??rd[0]}function vf(s){const t=Math.round(Math.max(0,s)*10),e=Math.floor(t/600),n=(t-e*600)/10;return`${e}:${n.toFixed(1).padStart(4,"0")}`}function nh(s,t){return s==="drift"?`${Math.round(t).toLocaleString("en-US")} PTS`:vf(t)}const xf="streetline.jobs.v1",O_=14,B_=3,z_=.03,od=.5,G_=220,ad=40,V_=4,ld=46;function H_(){return{bests:{sprint:null,fare:null,drift:null},runs:0,cleared:0}}function W_(){const s=H_();try{const t=localStorage.getItem(xf);if(!t)return s;const e=JSON.parse(t);if(!e||typeof e!="object")return s;const n=e.bests??{},i=r=>typeof r=="number"&&Number.isFinite(r)&&r>0?r:null;s.bests={sprint:i(n.sprint),fare:i(n.fare),drift:i(n.drift)},s.runs=typeof e.runs=="number"&&e.runs>=0?Math.floor(e.runs):0,s.cleared=typeof e.cleared=="number"&&e.cleared>=0?Math.floor(e.cleared):0}catch{}return s}function cd(s,t){let e=0,n=1/0;for(let i=0;i<s.length;i++){const r=Math.abs(s[i]-t);r<n&&(n=r,e=i)}return e}class X_{onResult=null;save=W_();status="idle";active=null;result=null;resultTimer=0;city=null;beacon;ring;ringOuter;stripA;stripB;beam;beaconRadius=10;constructor(t){this.beacon=new ye;const e=new ba(.9,1,56);e.rotateX(-Math.PI/2),this.ring=new tt(e,new Oe({color:16742959,transparent:!0,opacity:.9,depthWrite:!1,fog:!1,side:dn,toneMapped:!1})),this.ringOuter=new tt(e,new Oe({color:16742959,transparent:!0,opacity:.35,depthWrite:!1,fog:!1,side:dn,toneMapped:!1}));const n=new hn(1,1);n.rotateX(-Math.PI/2);const i=new Oe({color:16765286,transparent:!0,opacity:.7,depthWrite:!1,fog:!1,side:dn,toneMapped:!1});this.stripA=new tt(n,i),this.stripB=new tt(n,i),this.stripA.visible=this.stripB.visible=!1;const r=new Me(.8,.8,ld,12,1,!0);r.translate(0,ld/2,0),this.beam=new tt(r,new Oe({color:16742959,transparent:!0,opacity:.45,depthWrite:!1,fog:!1,side:dn,toneMapped:!1})),this.beacon.add(this.ring,this.ringOuter,this.stripA,this.stripB,this.beam),this.beacon.visible=!1,this.beacon.renderOrder=3,t.add(this.beacon)}start(t,e,n){const i=n.roadLines;if(!i||i.length<5)return;this.city=n;const r=i.length-1,o=cd(i,e.x),a=cd(i,e.z),c=o>r/2?-1:1,l=a>r/2?-1:1,h=(g,m)=>({x:i[rt(g,1,r-1)],z:i[rt(m,1,r-1)],r:O_}),u={x:e.x,z:e.z},f=(g,m)=>Math.hypot(g.x-m.x,g.z-m.z);let d;if(t==="sprint"){const g=[h(o+c,a),h(o+c,a+l),h(o+2*c,a+l),h(o+2*c,a+2*l)];let m=f(u,g[0]);for(let p=1;p<g.length;p++)m+=f(g[p-1],g[p]);const v=rt(Math.round(m/8.5),45,100);d={kind:t,gates:g,gateIndex:0,timeLeft:v,timeLimit:v,score:0,targetScore:0}}else if(t==="fare"){const g=[h(o+c,a+l),h(o,a+2*l)];g[0].x===g[1].x&&g[0].z===g[1].z&&(g[1]=h(o-c,a+2*l));const m=f(u,g[0])+f(g[0],g[1]),v=rt(Math.round(m/8.5),45,100);d={kind:t,gates:g,gateIndex:0,timeLeft:v,timeLimit:v,score:0,targetScore:0}}else{const g=i[rt(o,1,r-1)],m=i[rt(a,1,r-1)],v=Math.abs(e.z-m)<=Math.abs(e.x-g),p=n.period,_=n.roadHalf+B_,M=v?{cx:g+c*p*.5,cz:m,hx:p*.5,hz:_}:{cx:g,cz:m+l*p*.5,hx:_,hz:p*.5};d={kind:t,gates:[{x:M.cx,z:M.cz,r:0}],gateIndex:0,timeLeft:ad,timeLimit:ad,score:0,targetScore:G_,zone:M}}this.active=d,this.status="active",this.result=null,this.resultTimer=0,this.applyBeacon(d),this.beacon.visible=!0}update(t,e,n){this.resultTimer>0&&(this.resultTimer-=t,this.resultTimer<=0&&(this.result=null,this.resultTimer=0));const i=this.active;if(!i||this.status!=="active"){this.beacon.visible=!1;return}if(i.timeLeft-=t,i.kind==="drift"){const r=i.zone;if(Math.abs(e.x-r.cx)<=r.hx&&Math.abs(e.z-r.cz)<=r.hz&&e.slip>.25&&Math.abs(e.speed)>5&&(i.score+=e.slip*Math.abs(e.speed)*t*V_),i.score>=i.targetScore){this.finish(!0,i.score);return}if(i.timeLeft<=0){this.finish(!1,i.score);return}}else{const r=i.gates[i.gateIndex];if(Math.hypot(e.x-r.x,e.z-r.z)<=r.r){if(i.gateIndex+=1,i.gateIndex>=i.gates.length){this.finish(!0,i.timeLimit-Math.max(0,i.timeLeft));return}this.applyBeacon(i)}if(i.timeLeft<=0){this.finish(!1,i.timeLimit);return}}this.pulse(n)}cancel(){this.active=null,this.status="idle",this.result=null,this.resultTimer=0,this.beacon.visible=!1}setBeaconVisible(t){this.beacon.visible=t&&!!this.active}view(t){const e={status:"idle",kind:null,title:"",stage:"",timeLeft:0,timeLimit:0,target:null,zone:null,distance:0,progress:0,progressLabel:"",result:null,bests:{...this.save.bests},runs:this.save.runs,cleared:this.save.cleared};if(this.result&&this.resultTimer>0){const c=va(this.result.kind);return e.status=this.result.ok?"complete":"failed",e.kind=this.result.kind,e.title=c.name,e.stage=this.result.ok?"CLEARED":"TIME UP",e.progress=this.result.ok?1:0,e.progressLabel=this.result.newBest?"NEW BEST":"",e.result=this.result,e}const n=this.active;if(!n||this.status!=="active")return e;const i=va(n.kind),r=this.currentGate(n);if(e.status="active",e.kind=n.kind,e.title=i.name,e.timeLeft=n.timeLeft,e.timeLimit=n.timeLimit,e.target={x:r.x,z:r.z,r:r.r},n.kind==="drift"){const c=n.zone,l=Math.abs(t.x-c.cx)<=c.hx&&Math.abs(t.z-c.cz)<=c.hz,h=Math.max(0,Math.abs(t.x-c.cx)-c.hx),u=Math.max(0,Math.abs(t.z-c.cz)-c.hz);return e.stage=l?"DRIFT IN THE ZONE":"ENTER THE ZONE",e.zone={x:c.cx,z:c.cz,hx:c.hx,hz:c.hz},e.distance=Math.hypot(h,u),e.progress=rt(n.score/n.targetScore,0,1),e.progressLabel=`${Math.floor(n.score)} / ${n.targetScore} PTS`,e}const o=n.gates.length,a=n.gateIndex>=o-1;return e.stage=n.kind==="fare"?n.gateIndex===0?"PICK UP":"DROP OFF":a?"FINISH GATE":`GATE ${n.gateIndex+1} OF ${o-1}`,e.distance=Math.hypot(t.x-r.x,t.z-r.z),e.progress=rt(n.gateIndex/o,0,1),e.progressLabel=n.kind==="fare"?n.gateIndex===0?"PASSENGER WAITING":"PASSENGER ON BOARD":a?"FINAL GATE":"PASS IN ORDER",e}currentGate(t){return t.gates[Math.min(t.gateIndex,t.gates.length-1)]}applyBeacon(t){const e=this.currentGate(t),n=t.kind==="drift"&&!!t.zone,i=t.kind==="fare"?t.gateIndex===0?7328767:16757596:n||t.gateIndex>=t.gates.length-1?16765286:16742959;this.ring.material.color.setHex(i),this.ringOuter.material.color.setHex(i),this.beam.material.color.setHex(i),this.ring.visible=this.ringOuter.visible=!n,this.stripA.visible=this.stripB.visible=n,this.ring.scale.setScalar(this.beaconRadius),this.ringOuter.scale.setScalar(this.beaconRadius*1.6);const r=this.city?this.city.heightAt(e.x,e.z):0;if(this.beacon.position.set(e.x,r+.06,e.z),n&&t.zone){const o=t.zone,a=o.hx>o.hz,c=(this.city?this.city.roadHalf:10)-.5,l=z_-this.beacon.position.y;for(const[h,u]of[[this.stripA,-1],[this.stripB,1]])a?(h.rotation.y=0,h.scale.set(o.hx*2,1,od),h.position.set(0,l,u*c)):(h.rotation.y=Math.PI/2,h.scale.set(o.hz*2,1,od),h.position.set(u*c,l,0))}}pulse(t){if(this.beacon.visible){if(this.ring.visible){const e=1+.05*Math.sin(t*3.2);this.ring.scale.setScalar(this.beaconRadius*e)}this.beam.material.opacity=.4+.08*Math.sin(t*2.4)}}finish(t,e){const n=this.active;if(!n)return;this.active=null,this.beacon.visible=!1,this.status=t?"complete":"failed";const i=n.kind==="drift"?Math.round(e):Math.round(e*10)/10;let r=!1;if(this.save.runs+=1,t){this.save.cleared+=1;const a=this.save.bests[n.kind];(a==null||(n.kind==="drift"?i>a:i<a))&&(this.save.bests[n.kind]=i,r=!0)}this.persist();const o={kind:n.kind,ok:t,scoreLabel:t||n.kind==="drift"?nh(n.kind,i):"NO TIME",newBest:r};this.result=o,this.resultTimer=5,this.onResult?.(o)}persist(){try{localStorage.setItem(xf,JSON.stringify(this.save))}catch{}}}const hd=15,jo=36;class q_{root=document.getElementById("hud");city;minimap=document.getElementById("minimap");mapCtx;speedEl=document.getElementById("sp-speed");gearEl=document.getElementById("sp-gear");rpmEl=document.getElementById("sp-rpm");unitEl=document.getElementById("sp-unit");odoEl=document.getElementById("sp-odo");modeEl=document.getElementById("sp-mode");flagTc=document.getElementById("flag-tc");flagHb=document.getElementById("flag-hb");flagDmg=document.getElementById("flag-dmg");locName=document.getElementById("loc-name");locDistrict=document.getElementById("loc-district");locTime=document.getElementById("loc-time");locTemp=document.getElementById("loc-temp");radioName=document.getElementById("rw-name");radioFreq=document.getElementById("rw-freq");radioGenre=document.getElementById("rw-genre");radioSong=document.getElementById("rw-song");radioArtist=document.getElementById("rw-artist");radioBars=document.getElementById("rw-bars");radioWidget=document.getElementById("radio-widget");subtitle=document.getElementById("subtitle");hint=document.getElementById("hint-pill");districtToast=document.getElementById("district-toast");stationFlash=document.getElementById("station-flash");compassStrip=document.getElementById("compass-strip");mapStreet=document.getElementById("map-street");jobPanel=document.getElementById("job-panel");jpKicker=document.getElementById("jp-kicker");jpTime=document.getElementById("jp-time");jpStage=document.getElementById("jp-stage");jpDist=document.getElementById("jp-dist");jpLabel=document.getElementById("jp-label");jpFill=document.getElementById("jp-fill");lastDistrict="";districtTimer=0;stationTimer=0;subtitleTimer;hintTimer=0;mapTimer=0;units="kmh";constructor(t){this.city=t,this.mapCtx=this.minimap.getContext("2d"),this.buildCompass(),this.mapCtx.imageSmoothingEnabled=!0}buildCompass(){const t=document.createDocumentFragment();for(let e=-180;e<=540;e+=hd){const n=document.createElement("span"),i=(e%360+360)%360;if(i%90===0){const r=["N","E","S","W"];n.textContent=r[i/90],n.className="card"}else if(i%45===0){const r=["NE","SE","SW","NW"];n.textContent=r[(i-45)%360/90|0]??"·",n.className="card"}else n.textContent="·";n.style.width=`${jo}px`,n.style.flex=`0 0 ${jo}px`,t.appendChild(n)}this.compassStrip.appendChild(t)}setUnits(t){this.units=t,this.unitEl.textContent=t==="kmh"?"KM/H":"MPH"}setAudioLevel(t){const e=this.radioBars.children;for(let n=0;n<e.length;n++){const i=e[n],r=rt(t*(.55+Math.sin(n*1.7+performance.now()*.004)*.45),0,1);i.style.height=`${2+r*9}px`,i.style.opacity=`${.22+r*.78}`}}setRadio(t,e){this.radioWidget.style.setProperty("--accent",t.color),this.radioWidget.style.borderLeftColor=t.color,this.radioFreq.textContent=t.freq,this.radioFreq.style.color=t.color,this.radioGenre.textContent=t.genre,this.radioName.textContent=t.name,e?(this.radioSong.textContent=e.title,this.radioArtist.textContent=e.artist):(this.radioSong.textContent=t.tagline,this.radioArtist.textContent="")}flashStation(t){const e=this.stationFlash;e.querySelector(".sf-band").textContent="TUNED",e.querySelector(".sf-freq").textContent=`${t.freq} FM`,e.querySelector(".sf-name").textContent=t.name,e.style.borderLeftColor=t.color,e.classList.add("show"),this.stationTimer=2.6}say(t,e="RADIO"){this.subtitle.innerHTML="";const n=document.createElement("span");n.className="who",n.textContent=e,this.subtitle.appendChild(n),this.subtitle.appendChild(document.createTextNode(t)),this.subtitle.classList.add("show"),window.clearTimeout(this.subtitleTimer),this.subtitleTimer=window.setTimeout(()=>this.subtitle.classList.remove("show"),Math.min(9e3,2600+t.length*42))}setLocation(t,e,n,i){if(this.locName.textContent=t,this.locDistrict.textContent="SOLARA CITY",this.locTime.textContent=Xi(e),this.locTemp.textContent=`${Math.round(n)}°C`,this.mapStreet.textContent=i??t,t!==this.lastDistrict){if(this.lastDistrict!==""){const r=this.districtToast.querySelector(".dt-name");r.textContent=t,this.districtToast.classList.add("show"),this.districtTimer=3.2}this.lastDistrict=t}}setSpeed(t,e,n,i,r,o){const a=this.units==="kmh"?t:t*.621371;this.speedEl.textContent=Math.round(a).toString(),this.gearEl.textContent=e;const c=rt((n-r)/Math.max(1,i-r),0,1.02);this.rpmEl.style.strokeDashoffset=`${490*(1-c)}`,this.rpmEl.style.stroke=c>.9?"#ff4b3e":"#ff7a2f",this.flagTc.classList.toggle("on",o.wheelspin>.18),this.flagHb.classList.toggle("on",o.handbrake),this.flagDmg.classList.toggle("danger",o.damage>.6),this.flagDmg.classList.toggle("on",o.damage>.25&&o.damage<=.6)}setOdometer(t,e){this.odoEl.textContent=`${t.toFixed(1)} KM`,this.modeEl.textContent=e}setHint(t){if(t===null){this.hint.classList.add("gone");return}t&&(this.hint.innerHTML=t,this.hintTimer=7,this.hint.classList.remove("gone"))}setJob(t){if(!t||t.status==="idle"){this.jobPanel.classList.remove("show","win","lose","low");return}const e=t.status==="complete"||t.status==="failed";if(this.jobPanel.classList.add("show"),this.jobPanel.classList.toggle("win",t.status==="complete"),this.jobPanel.classList.toggle("lose",t.status==="failed"),this.jobPanel.classList.toggle("low",!e&&t.timeLeft<=10),this.jpKicker.textContent=t.title,e&&t.result){const n=t.bests[t.result.kind];this.jpTime.textContent=t.result.ok?"CLEARED":"TIME UP",this.jpStage.textContent=t.result.scoreLabel,this.jpDist.textContent=t.result.ok?t.result.newBest?"NEW BEST":n!=null?`BEST ${nh(t.result.kind,n)}`:"":"TRY AGAIN",this.jpLabel.textContent="",this.jpFill.style.width=t.result.ok?"100%":"0%";return}this.jpStage.textContent=t.stage,this.jpTime.textContent=vf(t.timeLeft),this.jpDist.textContent=`${Math.round(t.distance)} M`,this.jpLabel.textContent=t.progressLabel,this.jpFill.style.width=`${Math.round(rt(t.progress,0,1)*100)}%`}update(t,e,n,i,r,o,a,c){this.districtTimer>0&&(this.districtTimer-=t,this.districtTimer<=0&&this.districtToast.classList.remove("show")),this.stationTimer>0&&(this.stationTimer-=t,this.stationTimer<=0&&this.stationFlash.classList.remove("show")),this.hintTimer>0&&(this.hintTimer-=t,this.hintTimer<=0&&this.hint.classList.add("gone"));const u=(((Math.PI-r)*180/Math.PI%360+360)%360+180)/hd*jo;this.compassStrip.style.transform=`translateX(${150-u-jo/2}px)`,this.mapTimer-=t,this.mapTimer<=0&&(this.mapTimer=.08,this.drawMinimap(n,i,r,o,a,c))}drawMinimap(t,e,n,i,r,o){const a=this.mapCtx,c=this.minimap.width,l=c/2,h=c/2/210;a.clearRect(0,0,c,c),a.save(),a.beginPath(),a.arc(l,l,l-2,0,Math.PI*2),a.clip(),a.fillStyle="#0a0f13",a.fillRect(0,0,c,c),a.scale(h,h),a.translate(-t,-e);const u=this.city.minimap;u&&(a.filter="brightness(1.55) saturate(1.15)",a.drawImage(u,-1e3,-1e3,2e3,2e3),a.filter="none"),a.fillStyle="rgba(255, 196, 107, 0.8)";for(const d of i)Math.hypot(d.x-t,d.z-e)>215||(a.beginPath(),a.arc(d.x,d.z,1.5/h*1.2,0,Math.PI*2),a.fill());a.restore(),a.save(),a.translate(l,l),a.rotate(Math.PI-n);const f=a.createRadialGradient(0,0,2,0,0,48);if(f.addColorStop(0,"rgba(255,122,47,0.22)"),f.addColorStop(1,"rgba(255,122,47,0)"),a.fillStyle=f,a.beginPath(),a.moveTo(0,0),a.arc(0,0,48,-Math.PI/2-.55,-Math.PI/2+.55),a.closePath(),a.fill(),a.fillStyle=r?"#ff7a2f":"#f3eee3",a.beginPath(),a.moveTo(0,-9),a.lineTo(6,7),a.lineTo(0,3.5),a.lineTo(-6,7),a.closePath(),a.fill(),a.restore(),o){const d=(o.x-t)*h,g=(o.z-e)*h,m=Math.hypot(d,g),v=l-18,p=m>v?v/m:1,_=l+d*p,M=l+g*p;if(a.save(),o.hx&&o.hz){const x=l+(o.x-o.hx-t)*h,T=l+(o.z-o.hz-e)*h;a.strokeStyle="rgba(255, 209, 102, 0.8)",a.lineWidth=2,a.setLineDash([6,6]),a.strokeRect(x,T,o.hx*2*h,o.hz*2*h),a.setLineDash([])}else o.r&&m<=v&&(a.strokeStyle="rgba(255, 122, 47, 0.6)",a.lineWidth=2,a.setLineDash([6,7]),a.beginPath(),a.arc(l+d,l+g,o.r*h,0,Math.PI*2),a.stroke(),a.setLineDash([]));a.strokeStyle="#080a0d",a.lineWidth=5,a.beginPath(),a.arc(_,M,10,0,Math.PI*2),a.stroke(),a.strokeStyle="#ff7a2f",a.lineWidth=3,a.beginPath(),a.arc(_,M,10,0,Math.PI*2),a.stroke(),a.fillStyle="#ff7a2f",a.beginPath(),a.arc(_,M,4,0,Math.PI*2),a.fill(),a.restore()}}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}}const Qt=s=>document.getElementById(s);function Y_(s){return[["POWER",s.stats.power],["GRIP",s.stats.handling],["BRAKES",s.stats.brakes],["LIGHT",s.stats.weight]].map(([e,n])=>`<div class="bar-row"><span>${e}</span><i><b style="width:${Math.round(n)}%"></b></i></div>`).join("")}function ud(s){return[["POWER",s.stats.power],["GRIP",s.stats.handling],["BRAKES",s.stats.brakes]].map(([e,n])=>`<div class="mstat"><span>${e}</span><i><b style="width:${Math.round(n)}%"></b></i></div>`).join("")}class $_{constructor(t){this.input=t,this.wireActions(),this.buildGarage(),this.wireSettings(),this.wirePhoto(),this.wireTouch(),this.setPreview(Xt.carId,!1)}onDrive=()=>{};onCar=()=>{};onPaint=()=>{};onSetting=()=>{};photoOrigin="menu";onPhotoEnter=()=>{};onPhotoExit=()=>{};onPhotoChange=()=>{};onPhotoSave=()=>{};onResume=()=>{};onMenu=()=>{};onToggleHud=()=>{};onJobStart=()=>{};onJobsRefresh=()=>{};current=null;settingsReturn="menu";garageReturn="menu";jobsReturn="menu";previewId=Xt.carId;toastTimer=0;allScreens(){return["menu","garage","settings","pause","photo","jobs"].map(t=>Qt(t))}show(t){t==="settings"&&this.current&&this.current!=="settings"&&(this.settingsReturn=this.current),t==="garage"&&this.current&&this.current!=="garage"&&(this.garageReturn=this.current),t==="jobs"&&this.current&&this.current!=="jobs"&&(this.jobsReturn=this.current),this.current=t;for(const e of this.allScreens())e.classList.remove("visible");t&&Qt(t).classList.add("visible"),t==="garage"&&this.buildGarage(),t==="settings"&&this.refreshSettings(),t==="jobs"&&this.onJobsRefresh()}hideAll(){this.show(null)}setPreview(t,e=!0){const n=hs(t);this.previewId=n.id,Qt("menu-make").textContent=n.make.toUpperCase(),Qt("menu-model").textContent=n.model.toUpperCase(),Qt("menu-class").textContent=`${n.klass.toUpperCase()} · ${n.year}`,Qt("menu-stats").innerHTML=ud(n);const i=Qt("menu-model");i.classList.remove("swap"),i.offsetWidth,i.classList.add("swap"),e&&t!==Xt.carId&&(Xt.carId=t,Xt.paint=0,Hi(),this.onCar(t)),this.refreshGarageSelection()}refreshMenuCar(){this.previewId=Xt.carId;const t=hs(Xt.carId);Qt("menu-make").textContent=t.make.toUpperCase(),Qt("menu-model").textContent=t.model.toUpperCase(),Qt("menu-class").textContent=`${t.klass.toUpperCase()} · ${t.year}`,Qt("menu-stats").innerHTML=ud(t)}buildGarage(){const t=Qt("garage-list");t.innerHTML="",bc.forEach((e,n)=>{const i=document.createElement("button");i.className="car-row",i.dataset.car=e.id,i.innerHTML=`
        <span class="cr-index">${String(n+1).padStart(2,"0")}</span>
        <span class="cr-main"><span class="cr-make">${e.make.toUpperCase()}</span><span class="cr-name">${e.model}</span></span>
        <span class="cr-right"><span class="cr-class">${e.klass.toUpperCase()}</span><span class="cr-power">${e.power} HP</span></span>`,i.addEventListener("click",()=>{this.selectGarageCar(e.id)}),t.appendChild(i)}),this.refreshGarageSelection()}selectGarageCar(t){Xt.carId=t,Xt.paint=0,Hi(),this.previewId=t,this.onCar(t),this.refreshGarageDetail(),this.refreshGarageSelection(),this.refreshMenuCar()}refreshGarageSelection(){document.querySelectorAll(".car-row").forEach(e=>e.classList.toggle("active",e.dataset.car===this.previewId)),this.refreshGarageDetail()}refreshGarageDetail(){const t=hs(this.previewId);Qt("gd-make").textContent=t.make.toUpperCase(),Qt("gd-name").textContent=t.model,Qt("gd-class").textContent=`${t.klass.toUpperCase()} · ${t.year}`,Qt("gd-blurb").textContent=t.blurb,Qt("gd-specs").innerHTML=`
      <div class="spec"><span>POWER</span><b>${t.power}<em>HP</em></b></div>
      <div class="spec"><span>TORQUE</span><b>${t.torque}<em>NM</em></b></div>
      <div class="spec"><span>WEIGHT</span><b>${t.mass}<em>KG</em></b></div>
      <div class="spec"><span>DRIVETRAIN</span><b>${t.drivetrain}</b></div>
      <div class="spec"><span>0-100</span><b>${t.zeroTo100.toFixed(1)}<em>S</em></b></div>
      <div class="spec"><span>TOP SPEED</span><b>${t.topSpeed}<em>KM/H</em></b></div>`,Qt("gd-bars").innerHTML=Y_(t);const e=Qt("gd-paints");e.innerHTML="",t.paint.forEach((n,i)=>{const r=document.createElement("button");r.className="paint-dot"+(Xt.paint===i?" active":""),r.style.background=n.hex,r.title=n.name,r.addEventListener("click",()=>{Xt.paint=i,Hi(),this.onPaint(n.hex),e.querySelectorAll(".paint-dot").forEach((o,a)=>o.classList.toggle("active",a===i)),this.toast(n.name.toUpperCase())}),e.appendChild(r)})}refreshSettings(){document.querySelectorAll(".seg").forEach(t=>{const e=t.dataset.seg,n=String(Xt[e]);t.querySelectorAll("button").forEach(i=>{const r=i.dataset.value,o=e==="cycle"?n==="true"?r==="on":r==="off":r===n;i.classList.toggle("active",o)})}),Qt("time-slider").value=String(Xt.timeOfDay),Qt("vol-slider").value=String(Xt.volume),Qt("time-value").textContent=Xi(Xt.timeOfDay),Qt("vol-value").textContent=`${Math.round(Xt.volume*100)}%`,Qt("quality-note").textContent=`Quality preset: ${yc(Xt.quality)}. Settings are saved locally.`}wireSettings(){document.querySelectorAll(".seg").forEach(n=>{n.querySelectorAll("button").forEach(i=>{i.addEventListener("click",()=>{const r=n.dataset.seg,o=i.dataset.value,a=r==="cycle"?o==="on":o;this.onSetting(r,a),Hi(),this.refreshSettings(),i.blur()})})});const t=Qt("time-slider");t.addEventListener("input",()=>{const n=parseFloat(t.value);Xt.timeOfDay=n,Qt("time-value").textContent=Xi(n),this.onSetting("timeOfDay",n)});const e=Qt("vol-slider");e.addEventListener("input",()=>{const n=parseFloat(e.value);Xt.volume=n,Xt.muted=n<=.001,Qt("vol-value").textContent=`${Math.round(n*100)}%`,this.onSetting("volume",n),this.onSetting("muted",Xt.muted)})}wirePhoto(){const t=Qt("ph-exposure"),e=Qt("ph-fov"),n=Qt("ph-time");n.value=String(Xt.timeOfDay),Qt("ph-time-val").textContent=Xi(Xt.timeOfDay),t.addEventListener("input",()=>{Qt("ph-exposure-val").textContent=parseFloat(t.value).toFixed(1),this.onPhotoChange("exposure",parseFloat(t.value))}),e.addEventListener("input",()=>{Qt("ph-fov-val").textContent=`${e.value}MM`,this.onPhotoChange("fov",parseFloat(e.value))}),n.addEventListener("input",()=>{const i=parseFloat(n.value);Qt("ph-time-val").textContent=Xi(i),Xt.timeOfDay=i,this.onPhotoChange("time",i)}),Qt("photo-save").addEventListener("click",()=>this.savePhoto())}savePhoto(){const t=Qt("photo-save");t.classList.add("saved"),t.textContent="SAVED",window.setTimeout(()=>{t.classList.remove("saved"),t.textContent="SAVE FRAME"},1600),this.onPhotoSave()}entryPhoto(){this.show("photo"),this.input.mouse.down=!1,this.onPhotoEnter()}exitPhoto(){this.show(null),this.onPhotoExit()}back(){this.show(this.current==="settings"?this.settingsReturn:this.current==="jobs"?this.jobsReturn:this.garageReturn)}renderJobs(t){Qt("jobs-count").textContent=`${t.cleared} CLEARED`;for(const e of["sprint","fare","drift"]){const n=t.bests[e];Qt(`job-best-${e}`).textContent=n==null?"-":nh(e,n)}document.querySelectorAll(".job-card").forEach(e=>{e.classList.toggle("active",t.status==="active"&&e.dataset.job===t.kind)})}showPause(t,e){Qt("pause-loc").textContent=t,Qt("pause-stats").innerHTML=e,this.show("pause")}wireActions(){document.querySelectorAll("[data-action]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.action;switch(e){case"drive":Xt.carId=this.previewId,Hi(),this.onDrive();break;case"garage":this.show("garage");break;case"settings":this.show("settings");break;case"photo-menu":case"photo":this.photoOrigin=this.current==="pause"?"pause":this.current==="garage"?"garage":"menu",this.entryPhoto();break;case"photo-drive":this.photoOrigin="drive",this.entryPhoto();break;case"back-menu":this.show(this.garageReturn);break;case"close-settings":this.show(this.settingsReturn);break;case"resume":this.onResume();break;case"menu":this.onMenu();break;case"toggle-hud":this.onToggleHud();break;case"jobs":case"close-jobs":this.show(e==="jobs"?"jobs":this.jobsReturn);break;case"start-job":this.onJobStart(t.dataset.job);break}})}),Qt("gd-select").addEventListener("click",()=>{Xt.carId=this.previewId,Hi(),this.onDrive()})}wireTouch(){const t=Qt("touch");(window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window)&&(t.classList.remove("hidden"),t.querySelectorAll("[data-touch]").forEach(n=>{const i=n.dataset.touch,r=c=>{this.input.touch[i]=c,this.input.touch.active=!0},o=c=>{c.preventDefault(),n.setPointerCapture(c.pointerId),r(1)},a=c=>{c.preventDefault(),r(0)};n.addEventListener("pointerdown",o),n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a),n.addEventListener("pointerleave",a),n.addEventListener("contextmenu",c=>c.preventDefault())}))}toast(t,e=1800){const n=Qt("toast");n.textContent=t,n.classList.add("show"),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>n.classList.remove("show"),e)}setPhotoTime(t){const e=Qt("ph-time");e.value=String(t),Qt("ph-time-val").textContent=Xi(t)}setLoadingProgress(t,e){const n=Qt("load-fill");n.style.width=`${Math.round(t*100)}%`,Qt("load-pct").textContent=`${Math.round(t*100)}%`,e&&(Qt("load-label").textContent=e)}hideLoading(){const t=Qt("loading");t.classList.remove("visible"),window.setTimeout(()=>t.classList.add("hidden"),500)}setQualityNote(){Qt("quality-note").textContent=`Quality preset: ${yc(Xt.quality)}. Settings are saved locally.`}setSettingValue(t,e){Xt[t]=e,Hi(),this.refreshSettings()}}class K_{constructor(t){this.canvas=t,this.renderer=new hf({canvas:t,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=Je,this.renderer.toneMapping=Ma,this.renderer.toneMappingExposure=1.14,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Pc,this.camera=new Dn(30,1,.1,60),this.camera.position.set(5.6,2.55,7.9),this.camera.lookAt(0,.66,0);const e=this.makeEnv();this.scene.environment=e,this.scene.environmentIntensity=.85,this.scene.add(this.makeFloor()),this.scene.add(this.turntable),this.scene.add(this.makeLighting()),this.turntable.add(this.makeContactShadow()),this.bindDrag()}renderer;scene=new Vc;camera;turntable=new ye;visual=null;carId="";paintHex="";yaw=1.02;dragging=!1;pointerId=-1;lastX=0;idle=10;lastW=0;lastH=0;update(t,e){if(!e)return;const n=this.canvas.clientWidth,i=this.canvas.clientHeight;n<12||i<12||((n!==this.lastW||i!==this.lastH)&&(this.lastW=n,this.lastH=i,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(n,i,!1),this.camera.aspect=n/i,this.camera.updateProjectionMatrix()),this.syncCar(),this.idle+=t,!this.dragging&&this.idle>2.2&&(this.yaw+=t*.17),this.turntable.rotation.y=this.yaw,this.renderer.render(this.scene,this.camera))}syncCar(){const t=hs(Xt.carId),e=Math.min(Math.max(0,Xt.paint),t.paint.length-1),n=t.paint[e].hex;if(this.visual&&this.carId===t.id){n!==this.paintHex&&(this.visual.setPaint(n),this.paintHex=n);return}this.visual&&(this.turntable.remove(this.visual.root),this.visual.dispose());const i=gf(t);i.setPaint(n),i.setHeadlights(!1),i.glassMat.transparent=!1,i.glassMat.opacity=1,i.glassMat.depthWrite=!0,i.glassMat.color.setHex(725270),i.glassMat.metalness=.28,i.glassMat.roughness=.19,i.glassMat.envMapIntensity=.55,i.glassMat.needsUpdate=!0,i.root.position.set(0,.03,0),this.turntable.add(i.root),this.visual=i,this.carId=t.id,this.paintHex=n,this.yaw=1.02,this.idle=0}makeEnv(){const t=[];for(let n=0;n<6;n++){const i=document.createElement("canvas");i.width=i.height=64;const r=i.getContext("2d"),o=r.createLinearGradient(0,0,0,64);if(n===2?(o.addColorStop(0,"#aeb9c7"),o.addColorStop(1,"#606b79")):n===3?(o.addColorStop(0,"#1b1814"),o.addColorStop(1,"#060708")):(o.addColorStop(0,"#253143"),o.addColorStop(.4,"#8b8073"),o.addColorStop(.52,"#ecd0ad"),o.addColorStop(.62,"#584c42"),o.addColorStop(1,"#0c0f13")),r.fillStyle=o,r.fillRect(0,0,64,64),n!==2&&n!==3){const a=r.createRadialGradient(n%2?22:43,27,0,n%2?22:43,27,24);a.addColorStop(0,"rgba(255,238,208,0.9)"),a.addColorStop(1,"rgba(255,238,208,0)"),r.fillStyle=a,r.fillRect(0,0,64,64)}t.push(i)}const e=new zc(t);return e.colorSpace=Je,e.needsUpdate=!0,e}makeFloor(){const t=new tt(new _r(9,72).rotateX(-Math.PI/2),new It({color:592654,roughness:.92,metalness:0,envMapIntensity:.08}));t.receiveShadow=!0,t.position.y=0;const e=new tt(new ba(4.15,4.18,96).rotateX(-Math.PI/2),new Oe({color:16742959,transparent:!0,opacity:.24,depthWrite:!1}));e.position.y=.004;const n=new tt(new _r(3.1,64).rotateX(-Math.PI/2),new Oe({color:16751183,transparent:!0,opacity:.055,blending:Ki,depthWrite:!1}));n.position.y=.003;const i=new ye;return i.add(t,e,n),i}makeLighting(){const t=new ye,e=new nf(9812458,1446156,.72);t.add(e);const n=new Kr(16769986,3.5);n.position.set(5.5,8.5,6.5),n.target.position.set(0,.4,0),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.near=1,n.shadow.camera.far=26,n.shadow.camera.left=-5,n.shadow.camera.right=5,n.shadow.camera.top=5,n.shadow.camera.bottom=-5,n.shadow.bias=-8e-4,n.shadow.normalBias=.03,t.add(n,n.target);const i=new Kr(7907327,2.2);i.position.set(-6.5,4.5,-5),i.target.position.set(0,.6,0),t.add(i,i.target);const r=new Kr(16767413,1.35);return r.position.set(3.5,2.6,8),r.target.position.set(0,.55,0),t.add(r,r.target),t}makeContactShadow(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,4,64,64,62);n.addColorStop(0,"rgba(0,0,0,0.62)"),n.addColorStop(.55,"rgba(0,0,0,0.34)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const i=new xi(t),r=new Oe({map:i,transparent:!0,depthWrite:!1,color:0,opacity:.72}),o=new tt(new hn(1,1).rotateX(-Math.PI/2),r);return o.scale.set(2.5,5.7,1),o.position.y=.008,o}bindDrag(){const t=this.canvas;t.addEventListener("pointerdown",n=>{this.dragging=!0,this.pointerId=n.pointerId,this.lastX=n.clientX,this.idle=0,t.setPointerCapture(n.pointerId),t.style.cursor="grabbing"}),t.addEventListener("pointermove",n=>{!this.dragging||n.pointerId!==this.pointerId||(this.yaw+=(n.clientX-this.lastX)*.0085,this.lastX=n.clientX,this.idle=0)});const e=n=>{n.pointerId===this.pointerId&&(this.dragging=!1,this.pointerId=-1,this.idle=0,t.style.cursor="grab")};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.style.cursor="grab"}}const ih=document.getElementById("game"),mi=new Bx(ih),Tn=new kx(ih),as=Tn.scene,At=new $_(mi);let Se,Ae,ai,us,Li,on,Xn,Be,We,Tl=null,dd=!1,fd=-1,ot,pd=!1,Cs=hs(Xt.carId),Ce="menu",bi,bs,pi=0,xa=0,ao=0,sh=0,wc=!1,Tc=!1,Jo=!1,rh=0,_f=55,ur=!1;const md=new Map,Ec=new sf,dr=1/120;let Ri=0;const Qo=new Uint8Array(96);function Mf(){return Xt.weather==="clear"?"CLEAR":Xt.weather==="rain"?"RAIN":"STORM"}function yf(){const s=Ae.clock,t=Math.max(0,Math.sin((s-6)/12*Math.PI)),e=Xt.weather==="rain"?3.5:Xt.weather==="storm"?5:0;return Math.round(15.5+t*8.5-e+Ae.night*-1.5)}function Z_(s){console.error(s);const t=document.getElementById("fatal");document.getElementById("fatal-msg").textContent=s instanceof Error?s.message:"Something went wrong while building the city. Try a smaller window or a different browser.",t.classList.add("visible")}async function j_(){try{Se=await th.create((t,e)=>At.setLoadingProgress(t,e)),At.setLoadingProgress(.92,"Starting the engine"),as.add(Se.group),Ae=new f_(as,Tn.renderer),Ae.lampTargets=t=>Se.setNight(t),Ae.setTime(Xt.timeOfDay),Ae.setWeather(Xt.weather),Se.setNight(Ae.night),Se.setWetness(0),Tn.setShadowSize(Ae.sun),us=new N_,as.add(us.group);const s=Se.spawns[0]??{x:0,z:0,heading:0,name:"SOLARA CITY"};Be=new k_(Tn.camera),_a(Cs,s.x,s.z,s.heading),Be.setVehicle(ot),ai=new U_(Se,{x:s.x,z:s.z}),ai.clearAround(s.x,s.z,20),ai.update(1/60,0,s.x,s.z,0,0),as.add(ai.group),We=new q_(Se),We.setUnits(Xt.units),Li=new X_(as),Li.onResult=t=>{const e=va(t.kind),n=t.ok?`${e.name} CLEARED · ${t.scoreLabel}${t.newBest?" · NEW BEST":""}`:`${e.name} · TIME UP`;At.toast(n,3600)},n2(),on=new C_,Xn=new L_(on),e2(),We.hide(),At.show("menu"),At.refreshMenuCar(),Be.snapMenu(ot,Se),At.setLoadingProgress(1,"Ready"),await new Promise(t=>setTimeout(t,240)),At.hideLoading(),addEventListener("resize",()=>Tn.setShadowSize(Ae.sun)),document.addEventListener("visibilitychange",()=>{document.hidden||Ec.getDelta()}),Ec.start(),requestAnimationFrame(wf)}catch(s){Z_(s)}}function _a(s,t,e,n){pd&&(as.remove(ot.visual.root),ot.visual.dispose()),Cs=s,Xt.carId=s.id;const i=gf(s),r=rt(Xt.paint,0,s.paint.length-1);i.setPaint(s.paint[r].hex),as.add(i.root),ot=new m_(s,i),pd=!0,ot.reset(t,e,n,Se),Q_(),J_(i),Be&&Be.setVehicle(ot)}function J_(s){bi||(bi=new vc(16770749,0,95,.46,.62,1.25),bi.castShadow=!1,bs=new De),bi.parent&&bi.parent.remove(bi),bs.parent&&bs.parent.remove(bs),bi.position.set(0,.95,1.4),bs.position.set(0,-1.2,40),s.root.add(bi,bs),bi.target=bs,wc=!1}function Q_(){ot.onImpact=s=>{on?.crash(s),Be?.impact(s),mi.rumble(rt(s/8,0,1),rt(s/16,0,.7),160),s>5&&us&&us.burstDebris(ot.x+Math.sin(ot.yaw)*2.3,ot.z+Math.cos(ot.yaw)*2.3)},ot.onShift=()=>on?.shift(),ot.onSplash=()=>{on?.splash(),us?.splash(ot.x,ot.z,1.6)}}function t2(){const s=Se.spawns[0];ot.reset(s.x,s.z,s.heading,Se),Be.setVehicle(ot),Be.snapBehind(ot),Ri=0}function e2(){Xn.onStation=s=>{We.setRadio(s,md.get(s.id)??null),We.flashStation(s),document.documentElement.style.setProperty("--station",s.color)},Xn.onSong=(s,t)=>{md.set(s.id,t),We.setRadio(s,t)},Xn.onSubtitle=s=>{(Ce==="drive"||Ce==="paused")&&We.say(s,"ON AIR")},Xn.worldState=()=>({time:Xi(Ae.clock),weather:Mf(),district:Se.districtName(ot.x,ot.z),temp:yf()})}function n2(){At.onDrive=()=>{Ea()},At.onResume=()=>Aa(),At.onMenu=()=>oh(),At.onToggleHud=()=>Rc(),At.onJobStart=s=>{i2(s)},At.onJobsRefresh=()=>At.renderJobs(Li.view(ot)),At.onCar=s=>{const t=hs(s);_a(t,ot.x,ot.z,ot.yaw),Be.setVehicle(ot),At.toast(`${t.make} ${t.model}`.toUpperCase())},At.onPaint=s=>{ot.visual.setPaint(s),At.toast(s.toUpperCase())},At.onSetting=(s,t)=>{Xt[s]=t,s==="quality"?(Tn.setQuality(t),Tn.setShadowSize(Ae.sun),At.setQualityNote(),At.toast(`GRAPHICS · ${yc(t)}`)):s==="timeOfDay"?(Ae.setTime(t),At.setPhotoTime(t)):s==="weather"?(Ae.setWeather(t),At.toast(`WEATHER · ${Mf()}`)):s==="volume"||s==="muted"?on?.setVolume(Xt.volume,Xt.muted):s==="units"?We.setUnits(t):s==="camera"&&(Be.setMode(t),t==="cockpit"&&At.toast("COCKPIT · DRAG TO LOOK AROUND")),Hi()},At.onPhotoEnter=()=>Sf(),At.onPhotoExit=()=>s2(),At.onPhotoChange=(s,t)=>{s==="time"?(Ae.setTime(t),Xt.timeOfDay=t):s==="exposure"?rh=t:s==="fov"&&(_f=t)},At.onPhotoSave=()=>bf()}async function Ea(){if(Li?.cancel(),!Tc){Tc=!0;try{await Xn.init(),Xn.setVolume(.8),on.setVolume(Xt.volume,Xt.muted),on.ignition()}catch(s){console.warn("audio unavailable",s)}}if(Ce!=="paused"){const s=Se.spawns[0];ot.reset(s.x,s.z,s.heading,Se),Be.snapBehind(ot)}Ae.setTime(Xt.timeOfDay),Ce="drive",At.show(null),We.show(),ur=!1,We.root.classList.remove("fade"),Be.setMode(Xt.camera),Be.snapBehind(ot),on?.setEnginePaused(!1),Ri=0,We.setHint("<b>W</b> throttle <span></span><b>S</b> brake <span></span><b>SPACE</b> handbrake <span></span><b>C</b> camera <span></span><b>[ ]</b> radio"),Be.impact(.01)}async function i2(s){Ce==="menu"?await Ea():Ce==="paused"&&Aa(),At.show(null),Li.start(s,ot,Se),At.toast(`${va(s).name} · CLOCK RUNNING`,2200),We.setHint(null)}function Ac(){if(Ce!=="drive")return;Ce="paused",We.hide(),on?.setEnginePaused(!1);const s=Se.districtName(ot.x,ot.z),t=`<span>DISTANCE <b>${xa.toFixed(1)} KM</b></span><span>TOP SPEED <b>${Math.round(ao)} KM/H</b></span><span>DRIFT <b>${Math.round(sh)}</b></span>`;At.showPause(`${s} · ${Xi(Ae.clock)} · ${Xn.station.name}`,t)}function Aa(){Ce==="paused"&&(Ce="drive",At.show(null),We.show(),on?.setEnginePaused(!1),Ri=0)}function oh(){Ce==="photo"&&At.show(null),Li?.cancel(),We.setJob(null),Ce="menu";const s=Se.spawns[0];ot.reset(s.x,s.z,s.heading,Se),ot.visual.root.updateMatrixWorld(!0),ai.clearAround(s.x,s.z,20),ai.update(1/60,pi,s.x,s.z,0,0),Be.setVehicle(ot),Be.setMode("chase"),Be.snapMenu(ot,Se),At.show("menu"),At.refreshMenuCar(),We.hide(),ur=!1,on?.setEnginePaused(!0),Ri=0}function Sf(){Ce="photo",We.hide(),ai.clearAround(ot.x,ot.z,11),ai.update(1/60,pi,ot.x,ot.z,0,0),ot.visual.setViewMode("chase"),Be.enterPhoto(ot),At.setPhotoTime(Ae.clock),rh=0;const s=document.getElementById("ph-exposure");s&&(s.value="0"),document.getElementById("ph-exposure-val").textContent="0.0",mi.mouse.down=!1,Ri=0}function s2(){if(At.photoOrigin==="drive")Ce="drive",We.show(),We.root.classList.remove("fade"),Be.setMode(Xt.camera),Be.snapBehind(ot);else if(At.photoOrigin==="pause"){Ce="paused";const s=Se.districtName(ot.x,ot.z),t=`<span>DISTANCE <b>${xa.toFixed(1)} KM</b></span><span>TOP SPEED <b>${Math.round(ao)} KM/H</b></span><span>DRIFT <b>${Math.round(sh)}</b></span>`;At.showPause(`${s} · ${Xi(Ae.clock)} · ${Xn.station.name}`,t)}else At.photoOrigin==="garage"?(Ce="menu",At.show("garage")):(Ce="menu",At.show("menu"),At.refreshMenuCar());document.getElementById("ph-exposure").value="0"}function bf(){try{Tn.render(.016,pi);const s=ih.toDataURL("image/png"),t=document.createElement("a");t.href=s,t.download=`streetline-${new Date().toISOString().replace(/[:.]/g,"-")}.png`,t.click()}catch(s){console.warn(s),At.toast("COULD NOT SAVE FRAME")}}function Rc(){ur=!ur,We.root.classList.toggle("fade",ur),At.toast(ur?"HUD HIDDEN · TAB TO RESTORE":"HUD VISIBLE")}function r2(){const s=["chase","close","hood","cockpit"],t=s.indexOf(Xt.camera),e=s[(t+1)%s.length];Xt.camera=e,Hi(),Be.setMode(e),At.toast(e==="cockpit"?"CAMERA · COCKPIT · DRAG TO LOOK":`CAMERA · ${e.toUpperCase()}`)}function gd(s){if(!Tc){At.toast("START THE IGNITION TO TUNE THE RADIO");return}s>0?Xn.next():Xn.prev()}function o2(){const s=t=>mi.justPressed(t);if(Ce==="photo"){(s("KeyP")||s("Escape"))&&At.exitPhoto(),s("KeyS")&&At.savePhoto(),s("KeyH")&&Rc();return}if(At.current==="settings"||At.current==="garage"||At.current==="jobs"){s("Escape")&&At.back();return}if(Ce==="paused"||At.current==="pause"){s("Escape")||s("Enter")?Aa():s("KeyQ")?oh():s("KeyJ")?At.show("jobs"):s("KeyG")?At.show("garage"):s("KeyO")?At.show("settings"):s("KeyP")&&(At.photoOrigin="pause",At.entryPhoto());return}if(Ce==="menu"||At.current==="menu"){s("Enter")?Ea():s("KeyJ")?At.show("jobs"):s("KeyG")?At.show("garage"):s("KeyO")?At.show("settings"):s("KeyP")&&(At.photoOrigin="menu",At.entryPhoto());return}Ce==="drive"&&(s("Escape")?Ac():s("KeyJ")?(Ac(),At.show("jobs")):s("KeyC")?r2():s("KeyR")?(t2(),At.toast("CAR RESET")):s("BracketRight")?gd(1):s("BracketLeft")?gd(-1):s("KeyM")?(Jo=!Jo,Xn.setVolume(Jo?0:.8),At.toast(Jo?"RADIO MUTED":"RADIO ON")):s("Tab")?Rc():s("KeyP")&&(At.photoOrigin="drive",At.entryPhoto()))}function wf(){requestAnimationFrame(wf);const s=Ec.getDelta();Tf(Math.min(.05,s))}function Tf(s){pi+=s,mi.update(s),o2(),Ce==="drive"&&Xt.cycle&&Ae.advance(s),Xt.timeOfDay=Ae.clock;const t=Ae.getRain();if(Math.abs(t-fd)>.02&&(fd=t,Se.setWetness(t)),Ce==="drive"){Ri+=s;let i=0;for(;Ri>=dr&&i<10;){const r=ai.obstaclesNear(ot.x,ot.z,22);ot.step(dr,mi.driveState,Se,t,r),Ri-=dr,i++}i>=10&&(Ri=0),ot.syncVisuals(rt(Ri/dr,0,1),s,Se),ai.update(s,pi,ot.x,ot.z,ot.vx,ot.vz),xa+=Math.abs(ot.speed)*s/1e3,ao=Math.max(ao,Math.min(ot.kmh,Cs.topSpeed)),ot.slip>.3&&Math.abs(ot.speed)>7&&(sh+=ot.slip*Math.abs(ot.speed)*s),Li.update(s,ot,pi)}else ot.syncVisuals(1,s,Se);Be.camera.aspect=Tn.width/Tn.height,Ce==="menu"?Be.updateMenu(s,ot,Se):Ce==="photo"?Be.updatePhoto(s,ot,Se,mi,_f):Ce==="drive"&&Be.update(s,ot,Se,pi,ot.slip*.7,mi),Se.update(s,pi),Ae.update(s,Tn.camera.position),us.setWeather(Ae.getRain(),Ae.night),us.update(s,ot,Se,Tn.camera);const e=rt(1-Ae.daylight,0,1),n=Ae.night>.32||e>.45||Xt.weather!=="clear"&&Ae.night>.18;if(n!==wc&&(wc=n,ot.setHeadlights(n)),ot.visual.setNightFill(Ae.night),Li.setBeaconVisible(Ce==="drive"),bi.intensity=n?700*rt(Ae.night*1.4+e*.55+(Xt.weather!=="clear"?.25:0),0,1.3):0,Ce==="drive"){const i=Se.districtName(ot.x,ot.z);We.setLocation(i,Ae.clock,yf(),i);const r=ot.reverse?"R":Math.abs(ot.speed)<.4&&ot.throttleInput<.05?"N":String(ot.gear);We.setSpeed(ot.kmh,r,ot.rpm,Cs.redline,Cs.idle,{handbrake:ot.handbrake,wheelspin:ot.wheelspin,damage:ot.damage,drift:ot.driftIntensity}),We.setOdometer(xa,Xt.cycle?"AUTO":"MANUAL");const o=Li.view(ot);We.setJob(o);const a=o.status==="active"?o.zone??o.target:null;We.update(s,pi,ot.x,ot.z,ot.yaw,ai.cars,!0,a)}if(on?.ready){const i=Be.mode==="cockpit"&&Ce==="drive";on.setCabin(i),on.updateEngine(ot.rpm,ot.throttleInput,ot.speed,Cs.engine,Cs.gears.length,.4+ot.throttleInput*.6),on.setTires(ot.slip,ot.surface),on.setWind(ot.kmh),on.setRain(Ae.getRain(),i),on.setHorn(Ce==="drive"&&mi.isDown("KeyH")),Xn.update(s),on.getSpectrum(Qo);let r=0;for(let o=0;o<Qo.length;o++)r+=Qo[o];We.setAudioLevel(rt(r/Qo.length/160,0,1))}if(Tn.renderer.toneMappingExposure=Ae.exposureForScene()+(Ce==="photo"?rh:0),ot.visual.updateMirror?.(Tn.renderer,Tn.scene),Tn.render(s,pi),At.current==="garage"){if(!Tl&&!dd){const i=document.getElementById("garage-canvas");if(i)try{Tl=new K_(i)}catch(r){dd=!0,console.warn("garage preview unavailable",r)}}Tl?.update(s,!0)}mi.endFrame()}const a2={get mode(){return Ce},get city(){return Se},get sky(){return Ae},get graphics(){return Tn},get vehicle(){return ot},get traffic(){return ai},get cameraRig(){return Be},probe:(s=0,t=0)=>{const e=new z0;return e.setFromCamera(new Q(s,t),Be.camera),e.intersectObject(as,!0).slice(0,6).map(n=>{const i=n.object,r=i.material;return{name:i.name||i.parent?.name||i.type,mat:r?.color?`#${r.color.getHexString()}`:null,dist:+n.distance.toFixed(2),point:n.point.toArray().map(o=>+o.toFixed(2))}})},get effects(){return us},get screens(){return At},get topSpeed(){return ao},get jobs(){return Li},get hud(){return We},get audio(){return on},get radio(){return Xn},get settings(){return Xt},input:mi,tick:(s=1/60,t=1)=>{for(let e=0;e<t;e++)Tf(s)},render:()=>Tn.render(1/60,pi),installCar:s=>{const t=hs(s);return _a(t,ot.x,ot.z,ot.yaw),Be.setVehicle(ot),`${t.make} ${t.model}`},measure0to100:s=>{const t=Se.spawns[0]??{x:0,z:0,heading:0};_a(hs(s),t.x,t.z,t.heading),ot.reset(t.x,t.z,t.heading,Se);const e={throttle:1,brake:0,steer:0,handbrake:0};let n=0;for(;n<20&&ot.kmh<100;)ot.step(dr,e,Se,0,[]),n+=dr;return{id:s,time:+n.toFixed(2),kmh:+ot.kmh.toFixed(1)}},startDrive:Ea,pauseGame:Ac,resumeGame:Aa,quitToMenu:oh,enterPhoto:Sf,savePhoto:bf,state:()=>({mode:Ce,screen:At.current,x:ot?.x,z:ot?.z,yaw:ot?.yaw,kmh:ot?.kmh})};window.__streetline=a2;document.getElementById("loading").classList.add("visible");j_();
