(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ja="170",cf=0,Ml=1,uf=2,cu=1,ff=2,Xn=3,di=0,sn=1,vn=2,fi=0,fr=1,ar=2,Sl=3,bl=4,hf=5,Ai=100,df=101,pf=102,mf=103,gf=104,vf=200,_f=201,xf=202,yf=203,ra=204,sa=205,Mf=206,Sf=207,bf=208,Ef=209,Tf=210,wf=211,Af=212,Cf=213,Rf=214,oa=0,aa=1,la=2,gr=3,ca=4,ua=5,fa=6,ha=7,Qa=0,Pf=1,Lf=2,hi=0,Df=1,If=2,Uf=3,uu=4,zf=5,Nf=6,Ff=7,fu=300,vr=301,_r=302,da=303,pa=304,Qs=306,ma=1e3,Li=1001,ga=1002,cn=1003,Of=1004,is=1005,Un=1006,co=1007,Di=1008,$n=1009,hu=1010,du=1011,Xr=1012,el=1013,zi=1014,zn=1015,Kr=1016,tl=1017,nl=1018,xr=1020,pu=35902,mu=1021,gu=1022,Cn=1023,vu=1024,_u=1025,hr=1026,yr=1027,il=1028,rl=1029,xu=1030,sl=1031,ol=1033,Us=33776,zs=33777,Ns=33778,Fs=33779,va=35840,_a=35841,xa=35842,ya=35843,Ma=36196,Sa=37492,ba=37496,Ea=37808,Ta=37809,wa=37810,Aa=37811,Ca=37812,Ra=37813,Pa=37814,La=37815,Da=37816,Ia=37817,Ua=37818,za=37819,Na=37820,Fa=37821,Os=36492,Oa=36494,Ba=36495,yu=36283,ka=36284,Ga=36285,Va=36286,Bf=3200,kf=3201,Mu=0,Gf=1,ci="",Kt="srgb",Er="srgb-linear",eo="linear",ft="srgb",Vi=7680,El=519,Vf=512,Hf=513,Wf=514,Su=515,Xf=516,qf=517,Yf=518,$f=519,Tl=35044,wl="300 es",qn=2e3,Ws=2001;class Tr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uo=Math.PI/180,Ha=180/Math.PI;function Zr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function Wt(n,e,t){return Math.max(e,Math.min(t,n))}function Jf(n,e){return(n%e+e)%e}function fo(n,e,t){return(1-t)*n+t*e}function Lr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function en(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Ie{constructor(e=0,t=0){Ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Je{constructor(e,t,i,r,s,o,a,l,c){Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],m=i[8],v=r[0],g=r[3],p=r[6],A=r[1],w=r[4],S=r[7],U=r[2],L=r[5],P=r[8];return s[0]=o*v+a*A+l*U,s[3]=o*g+a*w+l*L,s[6]=o*p+a*S+l*P,s[1]=c*v+u*A+f*U,s[4]=c*g+u*w+f*L,s[7]=c*p+u*S+f*P,s[2]=h*v+d*A+m*U,s[5]=h*g+d*w+m*L,s[8]=h*p+d*S+m*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,d=c*s-o*l,m=t*f+i*h+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=f*v,e[1]=(r*c-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=h*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ho.makeScale(e,t)),this}rotate(e){return this.premultiply(ho.makeRotation(-e)),this}translate(e,t){return this.premultiply(ho.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ho=new Je;function bu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Xs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kf(){const n=Xs("canvas");return n.style.display="block",n}const Al={};function Br(n){n in Al||(Al[n]=!0,console.warn(n))}function Zf(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function jf(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Qf(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const rt={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ft&&(n.r=Yn(n.r),n.g=Yn(n.g),n.b=Yn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ft&&(n.r=dr(n.r),n.g=dr(n.g),n.b=dr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ci?eo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Cl=[.64,.33,.3,.6,.15,.06],Rl=[.2126,.7152,.0722],Pl=[.3127,.329],Ll=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dl=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt.define({[Er]:{primaries:Cl,whitePoint:Pl,transfer:eo,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:Rl,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:Cl,whitePoint:Pl,transfer:ft,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:Rl,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}});let Hi;class eh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Hi===void 0&&(Hi=Xs("canvas")),Hi.width=e.width,Hi.height=e.height;const i=Hi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Hi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Yn(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yn(t[i]/255)*255):t[i]=Yn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let th=0;class Eu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=Zr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(po(r[o].image)):s.push(po(r[o]))}else s=po(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function po(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?eh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nh=0;class Zt extends Tr{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,i=Li,r=Li,s=Un,o=Di,a=Cn,l=$n,c=Zt.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=Zr(),this.name="",this.source=new Eu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ma:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ma:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=fu;Zt.DEFAULT_ANISOTROPY=1;class Tt{constructor(e=0,t=0,i=0,r=1){Tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,S=(d+1)/2,U=(p+1)/2,L=(u+h)/4,P=(f+v)/4,y=(m+g)/4;return w>S&&w>U?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=L/i,s=P/i):S>U?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=L/r,s=y/r):U<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(U),i=P/s,r=y/s),this.set(i,r,s,t),this}let A=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(A)<.001&&(A=1),this.x=(g-m)/A,this.y=(f-v)/A,this.z=(h-u)/A,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ih extends Tr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Zt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Eu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ni extends ih{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Tu extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rh extends Zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const h=s[o+0],d=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(f!==v||l!==h||c!==d||u!==m){let g=1-a;const p=l*h+c*d+u*m+f*v,A=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const U=Math.sqrt(w),L=Math.atan2(U,p*A);g=Math.sin(g*L)/U,a=Math.sin(a*L)/U}const S=a*A;if(l=l*g+h*S,c=c*g+d*S,u=u*g+m*S,f=f*g+v*S,g===1-a){const U=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=U,c*=U,u*=U,f*=U}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+u*f+l*d-c*h,e[t+1]=l*m+u*h+c*f-a*d,e[t+2]=c*m+u*d+a*h-l*f,e[t+3]=u*m-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Wt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,i=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Il.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Il.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mo.copy(this).projectOnVector(e),this.sub(mo)}reflect(e){return this.sub(mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mo=new D,Il=new Kn;class Fi{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bn):bn.fromBufferAttribute(s,o),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rs.copy(i.boundingBox)),rs.applyMatrix4(e.matrixWorld),this.union(rs)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),ss.subVectors(this.max,Dr),Wi.subVectors(e.a,Dr),Xi.subVectors(e.b,Dr),qi.subVectors(e.c,Dr),ti.subVectors(Xi,Wi),ni.subVectors(qi,Xi),vi.subVectors(Wi,qi);let t=[0,-ti.z,ti.y,0,-ni.z,ni.y,0,-vi.z,vi.y,ti.z,0,-ti.x,ni.z,0,-ni.x,vi.z,0,-vi.x,-ti.y,ti.x,0,-ni.y,ni.x,0,-vi.y,vi.x,0];return!go(t,Wi,Xi,qi,ss)||(t=[1,0,0,0,1,0,0,0,1],!go(t,Wi,Xi,qi,ss))?!1:(os.crossVectors(ti,ni),t=[os.x,os.y,os.z],go(t,Wi,Xi,qi,ss))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const On=[new D,new D,new D,new D,new D,new D,new D,new D],bn=new D,rs=new Fi,Wi=new D,Xi=new D,qi=new D,ti=new D,ni=new D,vi=new D,Dr=new D,ss=new D,os=new D,_i=new D;function go(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){_i.fromArray(n,s);const a=r.x*Math.abs(_i.x)+r.y*Math.abs(_i.y)+r.z*Math.abs(_i.z),l=e.dot(_i),c=t.dot(_i),u=i.dot(_i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const sh=new Fi,Ir=new D,vo=new D;class pi{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):sh.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);const t=Ir.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ir,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(vo)),this.expandByPoint(Ir.copy(e.center).sub(vo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new D,_o=new D,as=new D,ii=new D,xo=new D,ls=new D,yo=new D;class to{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){_o.copy(e).add(t).multiplyScalar(.5),as.copy(t).sub(e).normalize(),ii.copy(this.origin).sub(_o);const s=e.distanceTo(t)*.5,o=-this.direction.dot(as),a=ii.dot(this.direction),l=-ii.dot(as),c=ii.lengthSq(),u=Math.abs(1-o*o);let f,h,d,m;if(u>0)if(f=o*l-a,h=o*a-l,m=s*u,f>=0)if(h>=-m)if(h<=m){const v=1/u;f*=v,h*=v,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(_o).addScaledVector(as,h),d}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);const i=Bn.dot(this.direction),r=Bn.dot(Bn)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,i,r,s){xo.subVectors(t,e),ls.subVectors(i,e),yo.crossVectors(xo,ls);let o=this.direction.dot(yo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ii.subVectors(this.origin,e);const l=a*this.direction.dot(ls.crossVectors(ii,ls));if(l<0)return null;const c=a*this.direction.dot(xo.cross(ii));if(c<0||l+c>o)return null;const u=-a*ii.dot(yo);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(e,t,i,r,s,o,a,l,c,u,f,h,d,m,v,g){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,h,d,m,v,g)}set(e,t,i,r,s,o,a,l,c,u,f,h,d,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Yi.setFromMatrixColumn(e,0).length(),s=1/Yi.setFromMatrixColumn(e,1).length(),o=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,d=o*f,m=a*u,v=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,d=l*f,m=c*u,v=c*f;t[0]=h+v*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,d=l*f,m=c*u,v=c*f;t[0]=h-v*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,d=o*f,m=a*u,v=a*f;t[0]=l*u,t[4]=m*c-d,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*u,t[4]=v-h*f,t[8]=m*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+m,t[10]=h-v*f}else if(e.order==="XZY"){const h=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=o*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(oh,e,ah)}lookAt(e,t,i){const r=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),ri.crossVectors(i,an),ri.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ri.crossVectors(i,an)),ri.normalize(),cs.crossVectors(an,ri),r[0]=ri.x,r[4]=cs.x,r[8]=an.x,r[1]=ri.y,r[5]=cs.y,r[9]=an.y,r[2]=ri.z,r[6]=cs.z,r[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],m=i[2],v=i[6],g=i[10],p=i[14],A=i[3],w=i[7],S=i[11],U=i[15],L=r[0],P=r[4],y=r[8],x=r[12],_=r[1],C=r[5],I=r[9],B=r[13],q=r[2],V=r[6],H=r[10],Z=r[14],X=r[3],he=r[7],re=r[11],ge=r[15];return s[0]=o*L+a*_+l*q+c*X,s[4]=o*P+a*C+l*V+c*he,s[8]=o*y+a*I+l*H+c*re,s[12]=o*x+a*B+l*Z+c*ge,s[1]=u*L+f*_+h*q+d*X,s[5]=u*P+f*C+h*V+d*he,s[9]=u*y+f*I+h*H+d*re,s[13]=u*x+f*B+h*Z+d*ge,s[2]=m*L+v*_+g*q+p*X,s[6]=m*P+v*C+g*V+p*he,s[10]=m*y+v*I+g*H+p*re,s[14]=m*x+v*B+g*Z+p*ge,s[3]=A*L+w*_+S*q+U*X,s[7]=A*P+w*C+S*V+U*he,s[11]=A*y+w*I+S*H+U*re,s[15]=A*x+w*B+S*Z+U*ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*l*f-r*c*f-s*a*h+i*c*h+r*a*d-i*l*d)+v*(+t*l*d-t*c*h+s*o*h-r*o*d+r*c*u-s*l*u)+g*(+t*c*f-t*a*d-s*o*f+i*o*d+s*a*u-i*c*u)+p*(-r*a*u-t*l*f+t*a*h+r*o*f-i*o*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],A=f*g*c-v*h*c+v*l*d-a*g*d-f*l*p+a*h*p,w=m*h*c-u*g*c-m*l*d+o*g*d+u*l*p-o*h*p,S=u*v*c-m*f*c+m*a*d-o*v*d-u*a*p+o*f*p,U=m*f*l-u*v*l-m*a*h+o*v*h+u*a*g-o*f*g,L=t*A+i*w+r*S+s*U;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/L;return e[0]=A*P,e[1]=(v*h*s-f*g*s-v*r*d+i*g*d+f*r*p-i*h*p)*P,e[2]=(a*g*s-v*l*s+v*r*c-i*g*c-a*r*p+i*l*p)*P,e[3]=(f*l*s-a*h*s-f*r*c+i*h*c+a*r*d-i*l*d)*P,e[4]=w*P,e[5]=(u*g*s-m*h*s+m*r*d-t*g*d-u*r*p+t*h*p)*P,e[6]=(m*l*s-o*g*s-m*r*c+t*g*c+o*r*p-t*l*p)*P,e[7]=(o*h*s-u*l*s+u*r*c-t*h*c-o*r*d+t*l*d)*P,e[8]=S*P,e[9]=(m*f*s-u*v*s-m*i*d+t*v*d+u*i*p-t*f*p)*P,e[10]=(o*v*s-m*a*s+m*i*c-t*v*c-o*i*p+t*a*p)*P,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*d-t*a*d)*P,e[12]=U*P,e[13]=(u*v*r-m*f*r+m*i*h-t*v*h-u*i*g+t*f*g)*P,e[14]=(m*a*r-o*v*r-m*i*l+t*v*l+o*i*g-t*a*g)*P,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*h+t*a*h)*P,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,d=s*u,m=s*f,v=o*u,g=o*f,p=a*f,A=l*c,w=l*u,S=l*f,U=i.x,L=i.y,P=i.z;return r[0]=(1-(v+p))*U,r[1]=(d+S)*U,r[2]=(m-w)*U,r[3]=0,r[4]=(d-S)*L,r[5]=(1-(h+p))*L,r[6]=(g+A)*L,r[7]=0,r[8]=(m+w)*P,r[9]=(g-A)*P,r[10]=(1-(h+v))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Yi.set(r[0],r[1],r[2]).length();const o=Yi.set(r[4],r[5],r[6]).length(),a=Yi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],En.copy(this);const c=1/s,u=1/o,f=1/a;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=f,En.elements[9]*=f,En.elements[10]*=f,t.setFromRotationMatrix(En),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=qn){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r);let d,m;if(a===qn)d=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Ws)d=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=qn){const l=this.elements,c=1/(t-e),u=1/(i-r),f=1/(o-s),h=(t+e)*c,d=(i+r)*u;let m,v;if(a===qn)m=(o+s)*f,v=-2*f;else if(a===Ws)m=s*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Yi=new D,En=new lt,oh=new D(0,0,0),ah=new D(1,1,1),ri=new D,cs=new D,an=new D,Ul=new lt,zl=new Kn;class Nn{constructor(e=0,t=0,i=0,r=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Wt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ul.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ul,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zl.setFromEuler(this),this.setFromQuaternion(zl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class al{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let lh=0;const Nl=new D,$i=new Kn,kn=new lt,us=new D,Ur=new D,ch=new D,uh=new Kn,Fl=new D(1,0,0),Ol=new D(0,1,0),Bl=new D(0,0,1),kl={type:"added"},fh={type:"removed"},Ji={type:"childadded",child:null},Mo={type:"childremoved",child:null};class Dt extends Tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dt.DEFAULT_UP.clone();const e=new D,t=new Nn,i=new Kn,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new lt},normalMatrix:{value:new Je}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(Fl,e)}rotateY(e){return this.rotateOnAxis(Ol,e)}rotateZ(e){return this.rotateOnAxis(Bl,e)}translateOnAxis(e,t){return Nl.copy(e).applyQuaternion(this.quaternion),this.position.add(Nl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fl,e)}translateY(e){return this.translateOnAxis(Ol,e)}translateZ(e){return this.translateOnAxis(Bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?us.copy(e):us.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Ur,us,this.up):kn.lookAt(us,Ur,this.up),this.quaternion.setFromRotationMatrix(kn),r&&(kn.extractRotation(r.matrixWorld),$i.setFromRotationMatrix(kn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kl),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fh),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kl),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,ch),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,uh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Dt.DEFAULT_UP=new D(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new D,Gn=new D,So=new D,Vn=new D,Ki=new D,Zi=new D,Gl=new D,bo=new D,Eo=new D,To=new D,wo=new Tt,Ao=new Tt,Co=new Tt;class An{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Tn.subVectors(e,t),r.cross(Tn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Tn.subVectors(r,t),Gn.subVectors(i,t),So.subVectors(e,t);const o=Tn.dot(Tn),a=Tn.dot(Gn),l=Tn.dot(So),c=Gn.dot(Gn),u=Gn.dot(So),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,d=(c*l-a*u)*h,m=(o*u-a*l)*h;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(a,Vn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return wo.setScalar(0),Ao.setScalar(0),Co.setScalar(0),wo.fromBufferAttribute(e,t),Ao.fromBufferAttribute(e,i),Co.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(wo,s.x),o.addScaledVector(Ao,s.y),o.addScaledVector(Co,s.z),o}static isFrontFacing(e,t,i,r){return Tn.subVectors(i,t),Gn.subVectors(e,t),Tn.cross(Gn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),Tn.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return An.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return An.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return An.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return An.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return An.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ki.subVectors(r,i),Zi.subVectors(s,i),bo.subVectors(e,i);const l=Ki.dot(bo),c=Zi.dot(bo);if(l<=0&&c<=0)return t.copy(i);Eo.subVectors(e,r);const u=Ki.dot(Eo),f=Zi.dot(Eo);if(u>=0&&f<=u)return t.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ki,o);To.subVectors(e,s);const d=Ki.dot(To),m=Zi.dot(To);if(m>=0&&d<=m)return t.copy(s);const v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Zi,a);const g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return Gl.subVectors(s,r),a=(f-u)/(f-u+(d-m)),t.copy(r).addScaledVector(Gl,a);const p=1/(g+v+h);return o=v*p,a=h*p,t.copy(i).addScaledVector(Ki,o).addScaledVector(Zi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},fs={h:0,s:0,l:0};function Ro(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=rt.workingColorSpace){if(e=Jf(e,1),t=Wt(t,0,1),i=Wt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ro(o,s,e+1/3),this.g=Ro(o,s,e),this.b=Ro(o,s,e-1/3)}return rt.toWorkingColorSpace(this,r),this}setStyle(e,t=Kt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){const i=wu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return rt.fromWorkingColorSpace($t.copy(this),e),Math.round(Wt($t.r*255,0,255))*65536+Math.round(Wt($t.g*255,0,255))*256+Math.round(Wt($t.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace($t.copy(this),t);const i=$t.r,r=$t.g,s=$t.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Kt){rt.fromWorkingColorSpace($t.copy(this),e);const t=$t.r,i=$t.g,r=$t.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(fs);const i=fo(si.h,fs.h,t),r=fo(si.s,fs.s,t),s=fo(si.l,fs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new je;je.NAMES=wu;let hh=0;class Oi extends Tr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=Zr(),this.name="",this.blending=fr,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ra,this.blendDst=sa,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=El,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(i.blending=this.blending),this.side!==di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ra&&(i.blendSrc=this.blendSrc),this.blendDst!==sa&&(i.blendDst=this.blendDst),this.blendEquation!==Ai&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==El&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class pn extends Oi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const At=new D,hs=new Ie;class Gt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)hs.fromBufferAttribute(this,t),hs.applyMatrix3(e),this.setXY(t,hs.x,hs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Lr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=en(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Lr(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Lr(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Lr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Lr(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array),r=en(r,this.array),s=en(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tl&&(e.usage=this.usage),e}}class Au extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Cu extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class mt extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let dh=0;const dn=new lt,Po=new Dt,ji=new D,ln=new Fi,zr=new Fi,Bt=new D;class It extends Tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bu(e)?Cu:Au)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,i){return dn.makeTranslation(e,t,i),this.applyMatrix4(dn),this}scale(e,t,i){return dn.makeScale(e,t,i),this.applyMatrix4(dn),this}lookAt(e){return Po.lookAt(e),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ln.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(ln.min,zr.min),ln.expandByPoint(Bt),Bt.addVectors(ln.max,zr.max),ln.expandByPoint(Bt)):(ln.expandByPoint(zr.min),ln.expandByPoint(zr.max))}ln.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Bt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Bt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Bt.fromBufferAttribute(a,c),l&&(ji.fromBufferAttribute(e,c),Bt.add(ji)),r=Math.max(r,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let y=0;y<i.count;y++)a[y]=new D,l[y]=new D;const c=new D,u=new D,f=new D,h=new Ie,d=new Ie,m=new Ie,v=new D,g=new D;function p(y,x,_){c.fromBufferAttribute(i,y),u.fromBufferAttribute(i,x),f.fromBufferAttribute(i,_),h.fromBufferAttribute(s,y),d.fromBufferAttribute(s,x),m.fromBufferAttribute(s,_),u.sub(c),f.sub(c),d.sub(h),m.sub(h);const C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(C),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(C),a[y].add(v),a[x].add(v),a[_].add(v),l[y].add(g),l[x].add(g),l[_].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let y=0,x=A.length;y<x;++y){const _=A[y],C=_.start,I=_.count;for(let B=C,q=C+I;B<q;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const w=new D,S=new D,U=new D,L=new D;function P(y){U.fromBufferAttribute(r,y),L.copy(U);const x=a[y];w.copy(x),w.sub(U.multiplyScalar(U.dot(x))).normalize(),S.crossVectors(L,x);const C=S.dot(l[y])<0?-1:1;o.setXYZW(y,w.x,w.y,w.z,C)}for(let y=0,x=A.length;y<x;++y){const _=A[y],C=_.start,I=_.count;for(let B=C,q=C+I;B<q;B+=3)P(e.getX(B+0)),P(e.getX(B+1)),P(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const r=new D,s=new D,o=new D,a=new D,l=new D,c=new D,u=new D,f=new D;if(e)for(let h=0,d=e.count;h<d;h+=3){const m=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let d=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let p=0;p<u;p++)h[m++]=c[d++]}return new Gt(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vl=new lt,xi=new to,ds=new pi,Hl=new D,ps=new D,ms=new D,gs=new D,Lo=new D,vs=new D,Wl=new D,_s=new D;class kt extends Dt{constructor(e=new It,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){vs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(Lo.fromBufferAttribute(f,e),o?vs.addScaledVector(Lo,u):vs.addScaledVector(Lo.sub(t),u))}t.add(vs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ds.copy(i.boundingSphere),ds.applyMatrix4(s),xi.copy(e.ray).recast(e.near),!(ds.containsPoint(xi.origin)===!1&&(xi.intersectSphere(ds,Hl)===null||xi.origin.distanceToSquared(Hl)>(e.far-e.near)**2))&&(Vl.copy(s).invert(),xi.copy(e.ray).applyMatrix4(Vl),!(i.boundingBox!==null&&xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){const g=h[m],p=o[g.materialIndex],A=Math.max(g.start,d.start),w=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let S=A,U=w;S<U;S+=3){const L=a.getX(S),P=a.getX(S+1),y=a.getX(S+2);r=xs(this,p,e,i,c,u,f,L,P,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const A=a.getX(g),w=a.getX(g+1),S=a.getX(g+2);r=xs(this,o,e,i,c,u,f,A,w,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){const g=h[m],p=o[g.materialIndex],A=Math.max(g.start,d.start),w=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=A,U=w;S<U;S+=3){const L=S,P=S+1,y=S+2;r=xs(this,p,e,i,c,u,f,L,P,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const A=g,w=g+1,S=g+2;r=xs(this,o,e,i,c,u,f,A,w,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function ph(n,e,t,i,r,s,o,a){let l;if(e.side===sn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===di,a),l===null)return null;_s.copy(a),_s.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(_s);return c<t.near||c>t.far?null:{distance:c,point:_s.clone(),object:n}}function xs(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,ps),n.getVertexPosition(l,ms),n.getVertexPosition(c,gs);const u=ph(n,e,t,i,ps,ms,gs,Wl);if(u){const f=new D;An.getBarycoord(Wl,ps,ms,gs,f),r&&(u.uv=An.getInterpolatedAttribute(r,a,l,c,f,new Ie)),s&&(u.uv1=An.getInterpolatedAttribute(s,a,l,c,f,new Ie)),o&&(u.normal=An.getInterpolatedAttribute(o,a,l,c,f,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new D,materialIndex:0};An.getNormal(ps,ms,gs,h.normal),u.face=h,u.barycoord=f}return u}class wr extends It{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,d=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(f,2));function m(v,g,p,A,w,S,U,L,P,y,x){const _=S/P,C=U/y,I=S/2,B=U/2,q=L/2,V=P+1,H=y+1;let Z=0,X=0;const he=new D;for(let re=0;re<H;re++){const ge=re*C-B;for(let De=0;De<V;De++){const Ye=De*_-I;he[v]=Ye*A,he[g]=ge*w,he[p]=q,c.push(he.x,he.y,he.z),he[v]=0,he[g]=0,he[p]=L>0?1:-1,u.push(he.x,he.y,he.z),f.push(De/P),f.push(1-re/y),Z+=1}}for(let re=0;re<y;re++)for(let ge=0;ge<P;ge++){const De=h+ge+V*re,Ye=h+ge+V*(re+1),j=h+(ge+1)+V*(re+1),le=h+(ge+1)+V*re;l.push(De,Ye,le),l.push(Ye,j,le),X+=6}a.addGroup(d,X,x),d+=X,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Mr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function jt(n){const e={};for(let t=0;t<n.length;t++){const i=Mr(n[t]);for(const r in i)e[r]=i[r]}return e}function mh(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ru(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const gh={clone:Mr,merge:jt};var vh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_h=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends Oi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vh,this.fragmentShader=_h,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=mh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Pu extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=qn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const oi=new D,Xl=new Ie,ql=new Ie;class gn extends Pu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oi.x,oi.y).multiplyScalar(-e/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(oi.x,oi.y).multiplyScalar(-e/oi.z)}getViewSize(e,t){return this.getViewBounds(e,Xl,ql),t.subVectors(ql,Xl)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(uo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qi=-90,er=1;class xh extends Dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new gn(Qi,er,e,t);r.layers=this.layers,this.add(r);const s=new gn(Qi,er,e,t);s.layers=this.layers,this.add(s);const o=new gn(Qi,er,e,t);o.layers=this.layers,this.add(o);const a=new gn(Qi,er,e,t);a.layers=this.layers,this.add(a);const l=new gn(Qi,er,e,t);l.layers=this.layers,this.add(l);const c=new gn(Qi,er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===qn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Lu extends Zt{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:vr,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class yh extends Ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Lu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wr(5,5,5),s=new Rn({name:"CubemapFromEquirect",uniforms:Mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:fi});s.uniforms.tEquirect.value=t;const o=new kt(r,s),a=t.minFilter;return t.minFilter===Di&&(t.minFilter=Un),new xh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Do=new D,Mh=new D,Sh=new Je;class Ti{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Do.subVectors(i,t).cross(Mh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Do),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Sh.getNormalMatrix(e),r=this.coplanarPoint(Do).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new pi,ys=new D;class no{constructor(e=new Ti,t=new Ti,i=new Ti,r=new Ti,s=new Ti,o=new Ti){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qn){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],h=r[7],d=r[8],m=r[9],v=r[10],g=r[11],p=r[12],A=r[13],w=r[14],S=r[15];if(i[0].setComponents(l-s,h-c,g-d,S-p).normalize(),i[1].setComponents(l+s,h+c,g+d,S+p).normalize(),i[2].setComponents(l+o,h+u,g+m,S+A).normalize(),i[3].setComponents(l-o,h-u,g-m,S-A).normalize(),i[4].setComponents(l-a,h-f,g-v,S-w).normalize(),t===qn)i[5].setComponents(l+a,h+f,g+v,S+w).normalize();else if(t===Ws)i[5].setComponents(a,f,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ys.x=r.normal.x>0?e.max.x:e.min.x,ys.y=r.normal.y>0?e.max.y:e.min.y,ys.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ys)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Du(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function bh(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){const m=f[h],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){const v=f[d];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}class jr extends It{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){const A=p*h-o;for(let w=0;w<c;w++){const S=w*f-s;m.push(S,-A,0),v.push(0,0,1),g.push(w/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<a;A++){const w=A+c*p,S=A+c*(p+1),U=A+1+c*(p+1),L=A+1+c*p;d.push(w,S,L),d.push(S,U,L)}this.setIndex(d),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jr(e.width,e.height,e.widthSegments,e.heightSegments)}}var Eh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Th=`#ifdef USE_ALPHAHASH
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
#endif`,wh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ah=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ch=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ph=`#ifdef USE_AOMAP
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
#endif`,Lh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dh=`#ifdef USE_BATCHING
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
#endif`,Ih=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fh=`#ifdef USE_IRIDESCENCE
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
#endif`,Oh=`#ifdef USE_BUMPMAP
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
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yh=`#define PI 3.141592653589793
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
} // validated`,$h=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jh=`vec3 transformedNormal = objectNormal;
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
#endif`,Kh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ed="gl_FragColor = linearToOutputTexel( gl_FragColor );",td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,od=`#ifdef USE_ENVMAP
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
#endif`,ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ud=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fd=`#ifdef USE_GRADIENTMAP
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
}`,hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,md=`uniform bool receiveShadow;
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
#endif`,gd=`#ifdef USE_ENVMAP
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
#endif`,vd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Md=`PhysicalMaterial material;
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
#endif`,Sd=`struct PhysicalMaterial {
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
}`,bd=`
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
#endif`,Ed=`#if defined( RE_IndirectDiffuse )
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
#endif`,Td=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ad=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Id=`#if defined( USE_POINTS_UV )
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
#endif`,Ud=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Od=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bd=`#ifdef USE_MORPHTARGETS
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
#endif`,kd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qd=`#ifdef USE_NORMALMAP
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
#endif`,Yd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$d=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,np=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lp=`float getShadowMask() {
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
}`,cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hp=`#ifdef USE_SKINNING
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
#endif`,dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ep=`uniform sampler2D t2D;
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`#include <common>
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
}`,Pp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lp=`#define DISTANCE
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
}`,Dp=`#define DISTANCE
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`uniform float scale;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,Op=`uniform vec3 diffuse;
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
}`,Bp=`#define LAMBERT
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
}`,kp=`#define LAMBERT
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
}`,Gp=`#define MATCAP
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
}`,Vp=`#define MATCAP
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
}`,Hp=`#define NORMAL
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
}`,Wp=`#define NORMAL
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
}`,Xp=`#define PHONG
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
}`,qp=`#define PHONG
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
}`,Yp=`#define STANDARD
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
}`,$p=`#define STANDARD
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
}`,Jp=`#define TOON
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
}`,Kp=`#define TOON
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
}`,Zp=`uniform float size;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,em=`uniform vec3 color;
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
}`,tm=`uniform float rotation;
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
}`,nm=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Eh,alphahash_pars_fragment:Th,alphamap_fragment:wh,alphamap_pars_fragment:Ah,alphatest_fragment:Ch,alphatest_pars_fragment:Rh,aomap_fragment:Ph,aomap_pars_fragment:Lh,batching_pars_vertex:Dh,batching_vertex:Ih,begin_vertex:Uh,beginnormal_vertex:zh,bsdfs:Nh,iridescence_fragment:Fh,bumpmap_pars_fragment:Oh,clipping_planes_fragment:Bh,clipping_planes_pars_fragment:kh,clipping_planes_pars_vertex:Gh,clipping_planes_vertex:Vh,color_fragment:Hh,color_pars_fragment:Wh,color_pars_vertex:Xh,color_vertex:qh,common:Yh,cube_uv_reflection_fragment:$h,defaultnormal_vertex:Jh,displacementmap_pars_vertex:Kh,displacementmap_vertex:Zh,emissivemap_fragment:jh,emissivemap_pars_fragment:Qh,colorspace_fragment:ed,colorspace_pars_fragment:td,envmap_fragment:nd,envmap_common_pars_fragment:id,envmap_pars_fragment:rd,envmap_pars_vertex:sd,envmap_physical_pars_fragment:gd,envmap_vertex:od,fog_vertex:ad,fog_pars_vertex:ld,fog_fragment:cd,fog_pars_fragment:ud,gradientmap_pars_fragment:fd,lightmap_pars_fragment:hd,lights_lambert_fragment:dd,lights_lambert_pars_fragment:pd,lights_pars_begin:md,lights_toon_fragment:vd,lights_toon_pars_fragment:_d,lights_phong_fragment:xd,lights_phong_pars_fragment:yd,lights_physical_fragment:Md,lights_physical_pars_fragment:Sd,lights_fragment_begin:bd,lights_fragment_maps:Ed,lights_fragment_end:Td,logdepthbuf_fragment:wd,logdepthbuf_pars_fragment:Ad,logdepthbuf_pars_vertex:Cd,logdepthbuf_vertex:Rd,map_fragment:Pd,map_pars_fragment:Ld,map_particle_fragment:Dd,map_particle_pars_fragment:Id,metalnessmap_fragment:Ud,metalnessmap_pars_fragment:zd,morphinstance_vertex:Nd,morphcolor_vertex:Fd,morphnormal_vertex:Od,morphtarget_pars_vertex:Bd,morphtarget_vertex:kd,normal_fragment_begin:Gd,normal_fragment_maps:Vd,normal_pars_fragment:Hd,normal_pars_vertex:Wd,normal_vertex:Xd,normalmap_pars_fragment:qd,clearcoat_normal_fragment_begin:Yd,clearcoat_normal_fragment_maps:$d,clearcoat_pars_fragment:Jd,iridescence_pars_fragment:Kd,opaque_fragment:Zd,packing:jd,premultiplied_alpha_fragment:Qd,project_vertex:ep,dithering_fragment:tp,dithering_pars_fragment:np,roughnessmap_fragment:ip,roughnessmap_pars_fragment:rp,shadowmap_pars_fragment:sp,shadowmap_pars_vertex:op,shadowmap_vertex:ap,shadowmask_pars_fragment:lp,skinbase_vertex:cp,skinning_pars_vertex:up,skinning_vertex:fp,skinnormal_vertex:hp,specularmap_fragment:dp,specularmap_pars_fragment:pp,tonemapping_fragment:mp,tonemapping_pars_fragment:gp,transmission_fragment:vp,transmission_pars_fragment:_p,uv_pars_fragment:xp,uv_pars_vertex:yp,uv_vertex:Mp,worldpos_vertex:Sp,background_vert:bp,background_frag:Ep,backgroundCube_vert:Tp,backgroundCube_frag:wp,cube_vert:Ap,cube_frag:Cp,depth_vert:Rp,depth_frag:Pp,distanceRGBA_vert:Lp,distanceRGBA_frag:Dp,equirect_vert:Ip,equirect_frag:Up,linedashed_vert:zp,linedashed_frag:Np,meshbasic_vert:Fp,meshbasic_frag:Op,meshlambert_vert:Bp,meshlambert_frag:kp,meshmatcap_vert:Gp,meshmatcap_frag:Vp,meshnormal_vert:Hp,meshnormal_frag:Wp,meshphong_vert:Xp,meshphong_frag:qp,meshphysical_vert:Yp,meshphysical_frag:$p,meshtoon_vert:Jp,meshtoon_frag:Kp,points_vert:Zp,points_frag:jp,shadow_vert:Qp,shadow_frag:em,sprite_vert:tm,sprite_frag:nm},ye={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},In={basic:{uniforms:jt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:jt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new je(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:jt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:jt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:jt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new je(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:jt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:jt([ye.points,ye.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:jt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:jt([ye.common,ye.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:jt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:jt([ye.sprite,ye.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:jt([ye.common,ye.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:jt([ye.lights,ye.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};In.physical={uniforms:jt([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Ms={r:0,b:0,g:0},Mi=new Nn,im=new lt;function rm(n,e,t,i,r,s,o){const a=new je(0);let l=s===!0?0:1,c,u,f=null,h=0,d=null;function m(A){let w=A.isScene===!0?A.background:null;return w&&w.isTexture&&(w=(A.backgroundBlurriness>0?t:e).get(w)),w}function v(A){let w=!1;const S=m(A);S===null?p(a,l):S&&S.isColor&&(p(S,1),w=!0);const U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(A,w){const S=m(w);S&&(S.isCubeTexture||S.mapping===Qs)?(u===void 0&&(u=new kt(new wr(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Mr(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Mi.copy(w.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(im.makeRotationFromEuler(Mi)),u.material.toneMapped=rt.getTransfer(S.colorSpace)!==ft,(f!==S||h!==S.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=S,h=S.version,d=n.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new kt(new jr(2,2),new Rn({name:"BackgroundMaterial",uniforms:Mr(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=rt.getTransfer(S.colorSpace)!==ft,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||h!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,h=S.version,d=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function p(A,w){A.getRGB(Ms,Ru(n)),i.buffers.color.setClear(Ms.r,Ms.g,Ms.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),l=w,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,p(a,l)},render:v,addToRenderList:g}}function sm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(_,C,I,B,q){let V=!1;const H=f(B,I,C);s!==H&&(s=H,c(s.object)),V=d(_,B,I,q),V&&m(_,B,I,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,S(_,C,I,B),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function f(_,C,I){const B=I.wireframe===!0;let q=i[_.id];q===void 0&&(q={},i[_.id]=q);let V=q[C.id];V===void 0&&(V={},q[C.id]=V);let H=V[B];return H===void 0&&(H=h(l()),V[B]=H),H}function h(_){const C=[],I=[],B=[];for(let q=0;q<t;q++)C[q]=0,I[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:B,object:_,attributes:{},index:null}}function d(_,C,I,B){const q=s.attributes,V=C.attributes;let H=0;const Z=I.getAttributes();for(const X in Z)if(Z[X].location>=0){const re=q[X];let ge=V[X];if(ge===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(ge=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(ge=_.instanceColor)),re===void 0||re.attribute!==ge||ge&&re.data!==ge.data)return!0;H++}return s.attributesNum!==H||s.index!==B}function m(_,C,I,B){const q={},V=C.attributes;let H=0;const Z=I.getAttributes();for(const X in Z)if(Z[X].location>=0){let re=V[X];re===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(re=_.instanceColor));const ge={};ge.attribute=re,re&&re.data&&(ge.data=re.data),q[X]=ge,H++}s.attributes=q,s.attributesNum=H,s.index=B}function v(){const _=s.newAttributes;for(let C=0,I=_.length;C<I;C++)_[C]=0}function g(_){p(_,0)}function p(_,C){const I=s.newAttributes,B=s.enabledAttributes,q=s.attributeDivisors;I[_]=1,B[_]===0&&(n.enableVertexAttribArray(_),B[_]=1),q[_]!==C&&(n.vertexAttribDivisor(_,C),q[_]=C)}function A(){const _=s.newAttributes,C=s.enabledAttributes;for(let I=0,B=C.length;I<B;I++)C[I]!==_[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function w(_,C,I,B,q,V,H){H===!0?n.vertexAttribIPointer(_,C,I,q,V):n.vertexAttribPointer(_,C,I,B,q,V)}function S(_,C,I,B){v();const q=B.attributes,V=I.getAttributes(),H=C.defaultAttributeValues;for(const Z in V){const X=V[Z];if(X.location>=0){let he=q[Z];if(he===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(he=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(he=_.instanceColor)),he!==void 0){const re=he.normalized,ge=he.itemSize,De=e.get(he);if(De===void 0)continue;const Ye=De.buffer,j=De.type,le=De.bytesPerElement,me=j===n.INT||j===n.UNSIGNED_INT||he.gpuType===el;if(he.isInterleavedBufferAttribute){const fe=he.data,be=fe.stride,Le=he.offset;if(fe.isInstancedInterleavedBuffer){for(let Fe=0;Fe<X.locationSize;Fe++)p(X.location+Fe,fe.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Fe=0;Fe<X.locationSize;Fe++)g(X.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let Fe=0;Fe<X.locationSize;Fe++)w(X.location+Fe,ge/X.locationSize,j,re,be*le,(Le+ge/X.locationSize*Fe)*le,me)}else{if(he.isInstancedBufferAttribute){for(let fe=0;fe<X.locationSize;fe++)p(X.location+fe,he.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let fe=0;fe<X.locationSize;fe++)g(X.location+fe);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let fe=0;fe<X.locationSize;fe++)w(X.location+fe,ge/X.locationSize,j,re,ge*le,ge/X.locationSize*fe*le,me)}}else if(H!==void 0){const re=H[Z];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(X.location,re);break;case 3:n.vertexAttrib3fv(X.location,re);break;case 4:n.vertexAttrib4fv(X.location,re);break;default:n.vertexAttrib1fv(X.location,re)}}}}A()}function U(){y();for(const _ in i){const C=i[_];for(const I in C){const B=C[I];for(const q in B)u(B[q].object),delete B[q];delete C[I]}delete i[_]}}function L(_){if(i[_.id]===void 0)return;const C=i[_.id];for(const I in C){const B=C[I];for(const q in B)u(B[q].object),delete B[q];delete C[I]}delete i[_.id]}function P(_){for(const C in i){const I=i[C];if(I[_.id]===void 0)continue;const B=I[_.id];for(const q in B)u(B[q].object),delete B[q];delete I[_.id]}}function y(){x(),o=!0,s!==r&&(s=r,c(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:y,resetDefaultState:x,dispose:U,releaseStatesOfGeometry:L,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:g,disableUnusedAttributes:A}}function om(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let d=0;for(let m=0;m<f;m++)d+=u[m];t.update(d,i,1)}function l(c,u,f,h){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],u[m],h[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let m=0;for(let v=0;v<f;v++)m+=u[v]*h[v];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function am(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(P){return!(P!==Cn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const y=P===Kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==$n&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==zn&&!y)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=m>0,L=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:U,maxSamples:L}}function lm(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Ti,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{const A=s?0:i,w=A*4;let S=p.clippingState||null;l.value=S,S=u(m,h,w,d);for(let U=0;U!==w;++U)S[U]=t[U];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=d+v*4,A=h.matrixWorldInverse;a.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,S=d;w!==v;++w,S+=4)o.copy(f[w]).applyMatrix4(A,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function cm(n){let e=new WeakMap;function t(o,a){return a===da?o.mapping=vr:a===pa&&(o.mapping=_r),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===da||a===pa)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new yh(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Iu extends Pu{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const lr=4,Yl=[.125,.215,.35,.446,.526,.582],Ci=20,Io=new Iu,$l=new je;let Uo=null,zo=0,No=0,Fo=!1;const wi=(1+Math.sqrt(5))/2,tr=1/wi,Jl=[new D(-wi,tr,0),new D(wi,tr,0),new D(-tr,0,wi),new D(tr,0,wi),new D(0,wi,-tr),new D(0,wi,tr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Kl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Uo=this._renderer.getRenderTarget(),zo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uo,zo,No),this._renderer.xr.enabled=Fo,e.scissorTest=!1,Ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vr||e.mapping===_r?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uo=this._renderer.getRenderTarget(),zo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Kr,format:Cn,colorSpace:Er,depthBuffer:!1},r=Zl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zl(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=um(s)),this._blurMaterial=fm(s,e,t)}return r}_compileMaterial(e){const t=new kt(this._lodPlanes[0],e);this._renderer.compile(t,Io)}_sceneToCubeUV(e,t,i,r){const a=new gn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor($l),u.toneMapping=hi,u.autoClear=!1;const d=new pn({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new kt(new wr,d);let v=!1;const g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy($l),v=!0);for(let p=0;p<6;p++){const A=p%3;A===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):A===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const w=this._cubeSize;Ss(r,A*w,p>2?w:0,w,w),u.setRenderTarget(r),v&&u.render(m,a),u.render(e,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===vr||e.mapping===_r;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jl());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new kt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Ss(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Io)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Jl[(r-s-1)%Jl.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new kt(this._lodPlanes[r],c),h=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ci-1),v=s/m,g=isFinite(s)?1+Math.floor(u*v):Ci;g>Ci&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ci}`);const p=[];let A=0;for(let P=0;P<Ci;++P){const y=P/v,x=Math.exp(-y*y/2);p.push(x),P===0?A+=x:P<g&&(A+=2*x)}for(let P=0;P<p.length;P++)p[P]=p[P]/A;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:w}=this;h.dTheta.value=m,h.mipInt.value=w-i;const S=this._sizeLods[r],U=3*S*(r>w-lr?r-w+lr:0),L=4*(this._cubeSize-S);Ss(t,U,L,3*S,2*S),l.setRenderTarget(t),l.render(f,Io)}}function um(n){const e=[],t=[],i=[];let r=n;const s=n-lr+1+Yl.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-lr?l=Yl[o-n+lr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,m=6,v=3,g=2,p=1,A=new Float32Array(v*m*d),w=new Float32Array(g*m*d),S=new Float32Array(p*m*d);for(let L=0;L<d;L++){const P=L%3*2/3-1,y=L>2?0:-1,x=[P,y,0,P+2/3,y,0,P+2/3,y+1,0,P,y,0,P+2/3,y+1,0,P,y+1,0];A.set(x,v*m*L),w.set(h,g*m*L);const _=[L,L,L,L,L,L];S.set(_,p*m*L)}const U=new It;U.setAttribute("position",new Gt(A,v)),U.setAttribute("uv",new Gt(w,g)),U.setAttribute("faceIndex",new Gt(S,p)),e.push(U),r>lr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Zl(n,e,t){const i=new Ni(n,e,t);return i.texture.mapping=Qs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ss(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function fm(n,e,t){const i=new Float32Array(Ci),r=new D(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ll(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function jl(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ll(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Ql(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function ll(){return`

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
	`}function hm(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===da||l===pa,u=l===vr||l===_r;if(c||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Kl(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Kl(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function dm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Br("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function pm(n,e,t,i){const r={},s=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);for(const m in h.morphAttributes){const v=h.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}h.removeEventListener("dispose",o),delete r[h.id];const d=s.get(h);d&&(e.remove(d),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const m in h)e.update(h[m],n.ARRAY_BUFFER);const d=f.morphAttributes;for(const m in d){const v=d[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],n.ARRAY_BUFFER)}}function c(f){const h=[],d=f.index,m=f.attributes.position;let v=0;if(d!==null){const A=d.array;v=d.version;for(let w=0,S=A.length;w<S;w+=3){const U=A[w+0],L=A[w+1],P=A[w+2];h.push(U,L,L,P,P,U)}}else if(m!==void 0){const A=m.array;v=m.version;for(let w=0,S=A.length/3-1;w<S;w+=3){const U=w+0,L=w+1,P=w+2;h.push(U,L,L,P,P,U)}}else return;const g=new(bu(h)?Cu:Au)(h,1);g.version=v;const p=s.get(f);p&&e.remove(p),s.set(f,g)}function u(f){const h=s.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function mm(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function c(h,d,m){m!==0&&(n.drawElementsInstanced(i,d,s,h*o,m),t.update(d,i,m))}function u(h,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function f(h,d,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,h,0,v,0,m);let p=0;for(let A=0;A<m;A++)p+=d[A]*v[A];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function gm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function vm(n,e,t){const i=new WeakMap,r=new Tt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let _=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",_)};var d=_;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let S=0;m===!0&&(S=1),v===!0&&(S=2),g===!0&&(S=3);let U=a.attributes.position.count*S,L=1;U>e.maxTextureSize&&(L=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const P=new Float32Array(U*L*4*f),y=new Tu(P,U,L,f);y.type=zn,y.needsUpdate=!0;const x=S*4;for(let C=0;C<f;C++){const I=p[C],B=A[C],q=w[C],V=U*L*4*C;for(let H=0;H<I.count;H++){const Z=H*x;m===!0&&(r.fromBufferAttribute(I,H),P[V+Z+0]=r.x,P[V+Z+1]=r.y,P[V+Z+2]=r.z,P[V+Z+3]=0),v===!0&&(r.fromBufferAttribute(B,H),P[V+Z+4]=r.x,P[V+Z+5]=r.y,P[V+Z+6]=r.z,P[V+Z+7]=0),g===!0&&(r.fromBufferAttribute(q,H),P[V+Z+8]=r.x,P[V+Z+9]=r.y,P[V+Z+10]=r.z,P[V+Z+11]=q.itemSize===4?r.w:1)}}h={count:f,texture:y,size:new Ie(U,L)},i.set(a,h),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function _m(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class Uu extends Zt{constructor(e,t,i,r,s,o,a,l,c,u=hr){if(u!==hr&&u!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===hr&&(i=zi),i===void 0&&u===yr&&(i=xr),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const zu=new Zt,ec=new Uu(1,1),Nu=new Tu,Fu=new rh,Ou=new Lu,tc=[],nc=[],ic=new Float32Array(16),rc=new Float32Array(9),sc=new Float32Array(4);function Ar(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=tc[r];if(s===void 0&&(s=new Float32Array(r),tc[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Ut(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function io(n,e){let t=nc[e];t===void 0&&(t=new Int32Array(e),nc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function xm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ym(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function Mm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function Sm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function bm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ut(t,i))return;sc.set(i),n.uniformMatrix2fv(this.addr,!1,sc),zt(t,i)}}function Em(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ut(t,i))return;rc.set(i),n.uniformMatrix3fv(this.addr,!1,rc),zt(t,i)}}function Tm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ut(t,i))return;ic.set(i),n.uniformMatrix4fv(this.addr,!1,ic),zt(t,i)}}function wm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Am(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function Cm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function Rm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function Pm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Lm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function Dm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function Im(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function Um(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ec.compareFunction=Su,s=ec):s=zu,t.setTexture2D(e||s,r)}function zm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Fu,r)}function Nm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Ou,r)}function Fm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Nu,r)}function Om(n){switch(n){case 5126:return xm;case 35664:return ym;case 35665:return Mm;case 35666:return Sm;case 35674:return bm;case 35675:return Em;case 35676:return Tm;case 5124:case 35670:return wm;case 35667:case 35671:return Am;case 35668:case 35672:return Cm;case 35669:case 35673:return Rm;case 5125:return Pm;case 36294:return Lm;case 36295:return Dm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return Fm}}function Bm(n,e){n.uniform1fv(this.addr,e)}function km(n,e){const t=Ar(e,this.size,2);n.uniform2fv(this.addr,t)}function Gm(n,e){const t=Ar(e,this.size,3);n.uniform3fv(this.addr,t)}function Vm(n,e){const t=Ar(e,this.size,4);n.uniform4fv(this.addr,t)}function Hm(n,e){const t=Ar(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Wm(n,e){const t=Ar(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Xm(n,e){const t=Ar(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qm(n,e){n.uniform1iv(this.addr,e)}function Ym(n,e){n.uniform2iv(this.addr,e)}function $m(n,e){n.uniform3iv(this.addr,e)}function Jm(n,e){n.uniform4iv(this.addr,e)}function Km(n,e){n.uniform1uiv(this.addr,e)}function Zm(n,e){n.uniform2uiv(this.addr,e)}function jm(n,e){n.uniform3uiv(this.addr,e)}function Qm(n,e){n.uniform4uiv(this.addr,e)}function e0(n,e,t){const i=this.cache,r=e.length,s=io(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||zu,s[o])}function t0(n,e,t){const i=this.cache,r=e.length,s=io(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Fu,s[o])}function n0(n,e,t){const i=this.cache,r=e.length,s=io(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Ou,s[o])}function i0(n,e,t){const i=this.cache,r=e.length,s=io(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Nu,s[o])}function r0(n){switch(n){case 5126:return Bm;case 35664:return km;case 35665:return Gm;case 35666:return Vm;case 35674:return Hm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return $m;case 35669:case 35673:return Jm;case 5125:return Km;case 36294:return Zm;case 36295:return jm;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}}class s0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Om(t.type)}}class o0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r0(t.type)}}class a0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Oo=/(\w+)(\])?(\[|\.)?/g;function oc(n,e){n.seq.push(e),n.map[e.id]=e}function l0(n,e,t){const i=n.name,r=i.length;for(Oo.lastIndex=0;;){const s=Oo.exec(i),o=Oo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){oc(t,c===void 0?new s0(a,n,e):new o0(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new a0(a),oc(t,f)),t=f}}}class Bs{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);l0(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function ac(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const c0=37297;let u0=0;function f0(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const lc=new Je;function h0(n){rt._getMatrix(lc,rt.workingColorSpace,n);const e=`mat3( ${lc.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case eo:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+f0(n.getShaderSource(e),o)}else return r}function d0(n,e){const t=h0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function p0(n,e){let t;switch(e){case Df:t="Linear";break;case If:t="Reinhard";break;case Uf:t="Cineon";break;case uu:t="ACESFilmic";break;case Nf:t="AgX";break;case Ff:t="Neutral";break;case zf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const bs=new D;function m0(){rt.getLuminanceCoefficients(bs);const n=bs.x.toFixed(4),e=bs.y.toFixed(4),t=bs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function v0(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function _0(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function kr(n){return n!==""}function uc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const x0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wa(n){return n.replace(x0,M0)}const y0=new Map;function M0(n,e){let t=Ke[e];if(t===void 0){const i=y0.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Wa(t)}const S0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hc(n){return n.replace(S0,b0)}function b0(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function dc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function E0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===cu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ff?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function T0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vr:case _r:e="ENVMAP_TYPE_CUBE";break;case Qs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function w0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case _r:e="ENVMAP_MODE_REFRACTION";break}return e}function A0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qa:e="ENVMAP_BLENDING_MULTIPLY";break;case Pf:e="ENVMAP_BLENDING_MIX";break;case Lf:e="ENVMAP_BLENDING_ADD";break}return e}function C0(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function R0(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=E0(t),c=T0(t),u=w0(t),f=A0(t),h=C0(t),d=g0(t),m=v0(s),v=r.createProgram();let g,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(kr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(kr).join(`
`),p.length>0&&(p+=`
`)):(g=[dc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),p=[dc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==hi?p0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,d0("linearToOutputTexel",t.outputColorSpace),m0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),o=Wa(o),o=uc(o,t),o=fc(o,t),a=Wa(a),a=uc(a,t),a=fc(a,t),o=hc(o),a=hc(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=A+g+o,S=A+p+a,U=ac(r,r.VERTEX_SHADER,w),L=ac(r,r.FRAGMENT_SHADER,S);r.attachShader(v,U),r.attachShader(v,L),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function P(C){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(v).trim(),B=r.getShaderInfoLog(U).trim(),q=r.getShaderInfoLog(L).trim();let V=!0,H=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,U,L);else{const Z=cc(r,U,"vertex"),X=cc(r,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+Z+`
`+X)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(B===""||q==="")&&(H=!1);H&&(C.diagnostics={runnable:V,programLog:I,vertexShader:{log:B,prefix:g},fragmentShader:{log:q,prefix:p}})}r.deleteShader(U),r.deleteShader(L),y=new Bs(r,v),x=_0(r,v)}let y;this.getUniforms=function(){return y===void 0&&P(this),y};let x;this.getAttributes=function(){return x===void 0&&P(this),x};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,c0)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=U,this.fragmentShader=L,this}let P0=0;class L0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new D0(e),t.set(e,i)),i}}class D0{constructor(e){this.id=P0++,this.code=e,this.usedTimes=0}}function I0(n,e,t,i,r,s,o){const a=new al,l=new L0,c=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let d=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,_,C,I,B){const q=I.fog,V=B.geometry,H=x.isMeshStandardMaterial?I.environment:null,Z=(x.isMeshStandardMaterial?t:e).get(x.envMap||H),X=Z&&Z.mapping===Qs?Z.image.height:null,he=m[x.type];x.precision!==null&&(d=r.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const re=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ge=re!==void 0?re.length:0;let De=0;V.morphAttributes.position!==void 0&&(De=1),V.morphAttributes.normal!==void 0&&(De=2),V.morphAttributes.color!==void 0&&(De=3);let Ye,j,le,me;if(he){const ot=In[he];Ye=ot.vertexShader,j=ot.fragmentShader}else Ye=x.vertexShader,j=x.fragmentShader,l.update(x),le=l.getVertexShaderID(x),me=l.getFragmentShaderID(x);const fe=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Le=B.isInstancedMesh===!0,Fe=B.isBatchedMesh===!0,ve=!!x.map,ae=!!x.matcap,gt=!!Z,F=!!x.aoMap,Nt=!!x.lightMap,tt=!!x.bumpMap,Ze=!!x.normalMap,Oe=!!x.displacementMap,ct=!!x.emissiveMap,Ne=!!x.metalnessMap,R=!!x.roughnessMap,b=x.anisotropy>0,k=x.clearcoat>0,Q=x.dispersion>0,se=x.iridescence>0,te=x.sheen>0,_e=x.transmission>0,Ee=b&&!!x.anisotropyMap,Y=k&&!!x.clearcoatMap,Pe=k&&!!x.clearcoatNormalMap,$=k&&!!x.clearcoatRoughnessMap,ue=se&&!!x.iridescenceMap,de=se&&!!x.iridescenceThicknessMap,pe=te&&!!x.sheenColorMap,ce=te&&!!x.sheenRoughnessMap,Ge=!!x.specularMap,We=!!x.specularColorMap,it=!!x.specularIntensityMap,z=_e&&!!x.transmissionMap,xe=_e&&!!x.thicknessMap,K=!!x.gradientMap,ie=!!x.alphaMap,Te=x.alphaTest>0,Me=!!x.alphaHash,ke=!!x.extensions;let _t=hi;x.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(_t=n.toneMapping);const xt={shaderID:he,shaderType:x.type,shaderName:x.name,vertexShader:Ye,fragmentShader:j,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Fe,batchingColor:Fe&&B._colorsTexture!==null,instancing:Le,instancingColor:Le&&B.instanceColor!==null,instancingMorph:Le&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Er,alphaToCoverage:!!x.alphaToCoverage,map:ve,matcap:ae,envMap:gt,envMapMode:gt&&Z.mapping,envMapCubeUVHeight:X,aoMap:F,lightMap:Nt,bumpMap:tt,normalMap:Ze,displacementMap:h&&Oe,emissiveMap:ct,normalMapObjectSpace:Ze&&x.normalMapType===Gf,normalMapTangentSpace:Ze&&x.normalMapType===Mu,metalnessMap:Ne,roughnessMap:R,anisotropy:b,anisotropyMap:Ee,clearcoat:k,clearcoatMap:Y,clearcoatNormalMap:Pe,clearcoatRoughnessMap:$,dispersion:Q,iridescence:se,iridescenceMap:ue,iridescenceThicknessMap:de,sheen:te,sheenColorMap:pe,sheenRoughnessMap:ce,specularMap:Ge,specularColorMap:We,specularIntensityMap:it,transmission:_e,transmissionMap:z,thicknessMap:xe,gradientMap:K,opaque:x.transparent===!1&&x.blending===fr&&x.alphaToCoverage===!1,alphaMap:ie,alphaTest:Te,alphaHash:Me,combine:x.combine,mapUv:ve&&v(x.map.channel),aoMapUv:F&&v(x.aoMap.channel),lightMapUv:Nt&&v(x.lightMap.channel),bumpMapUv:tt&&v(x.bumpMap.channel),normalMapUv:Ze&&v(x.normalMap.channel),displacementMapUv:Oe&&v(x.displacementMap.channel),emissiveMapUv:ct&&v(x.emissiveMap.channel),metalnessMapUv:Ne&&v(x.metalnessMap.channel),roughnessMapUv:R&&v(x.roughnessMap.channel),anisotropyMapUv:Ee&&v(x.anisotropyMap.channel),clearcoatMapUv:Y&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:ce&&v(x.sheenRoughnessMap.channel),specularMapUv:Ge&&v(x.specularMap.channel),specularColorMapUv:We&&v(x.specularColorMap.channel),specularIntensityMapUv:it&&v(x.specularIntensityMap.channel),transmissionMapUv:z&&v(x.transmissionMap.channel),thicknessMapUv:xe&&v(x.thicknessMap.channel),alphaMapUv:ie&&v(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ze||b),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(ve||ie),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:be,skinning:B.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:De,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:_t,decodeVideoTexture:ve&&x.map.isVideoTexture===!0&&rt.getTransfer(x.map.colorSpace)===ft,decodeVideoTextureEmissive:ct&&x.emissiveMap.isVideoTexture===!0&&rt.getTransfer(x.emissiveMap.colorSpace)===ft,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===vn,flipSided:x.side===sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ke&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&x.extensions.multiDraw===!0||Fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return xt.vertexUv1s=c.has(1),xt.vertexUv2s=c.has(2),xt.vertexUv3s=c.has(3),c.clear(),xt}function p(x){const _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)_.push(C),_.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(A(_,x),w(_,x),_.push(n.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function A(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function w(x,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),x.push(a.mask)}function S(x){const _=m[x.type];let C;if(_){const I=In[_];C=gh.clone(I.uniforms)}else C=x.uniforms;return C}function U(x,_){let C;for(let I=0,B=u.length;I<B;I++){const q=u[I];if(q.cacheKey===_){C=q,++C.usedTimes;break}}return C===void 0&&(C=new R0(n,_,x,s),u.push(C)),C}function L(x){if(--x.usedTimes===0){const _=u.indexOf(x);u[_]=u[u.length-1],u.pop(),x.destroy()}}function P(x){l.remove(x)}function y(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:S,acquireProgram:U,releaseProgram:L,releaseShaderCache:P,programs:u,dispose:y}}function U0(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function z0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function pc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mc(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,h,d,m,v,g){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},n[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),e++,p}function a(f,h,d,m,v,g){const p=o(f,h,d,m,v,g);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(f,h,d,m,v,g){const p=o(f,h,d,m,v,g);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(f,h){t.length>1&&t.sort(f||z0),i.length>1&&i.sort(h||pc),r.length>1&&r.sort(h||pc)}function u(){for(let f=e,h=n.length;f<h;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function N0(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new mc,n.set(i,[o])):r>=s.length?(o=new mc,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function F0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new je};break;case"SpotLight":t={position:new D,direction:new D,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function O0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let B0=0;function k0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function G0(n){const e=new F0,t=O0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const r=new D,s=new lt,o=new lt;function a(c){let u=0,f=0,h=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,A=0,w=0,S=0,U=0,L=0,P=0;c.sort(k0);for(let x=0,_=c.length;x<_;x++){const C=c[x],I=C.color,B=C.intensity,q=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=I.r*B,f+=I.g*B,h+=I.b*B;else if(C.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(C.sh.coefficients[H],B);P++}else if(C.isDirectionalLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Z=C.shadow,X=t.get(C);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=C.shadow.matrix,A++}i.directional[d]=H,d++}else if(C.isSpotLight){const H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(I).multiplyScalar(B),H.distance=q,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[v]=H;const Z=C.shadow;if(C.map&&(i.spotLightMap[U]=C.map,U++,Z.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[v]=Z.matrix,C.castShadow){const X=t.get(C);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=V,S++}v++}else if(C.isRectAreaLight){const H=e.get(C);H.color.copy(I).multiplyScalar(B),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=H,g++}else if(C.isPointLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){const Z=C.shadow,X=t.get(C);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,X.shadowCameraNear=Z.camera.near,X.shadowCameraFar=Z.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=C.shadow.matrix,w++}i.point[m]=H,m++}else if(C.isHemisphereLight){const H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(B),H.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[p]=H,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const y=i.hash;(y.directionalLength!==d||y.pointLength!==m||y.spotLength!==v||y.rectAreaLength!==g||y.hemiLength!==p||y.numDirectionalShadows!==A||y.numPointShadows!==w||y.numSpotShadows!==S||y.numSpotMaps!==U||y.numLightProbes!==P)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=S+U-L,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=P,y.directionalLength=d,y.pointLength=m,y.spotLength=v,y.rectAreaLength=g,y.hemiLength=p,y.numDirectionalShadows=A,y.numPointShadows=w,y.numSpotShadows=S,y.numSpotMaps=U,y.numLightProbes=P,i.version=B0++)}function l(c,u){let f=0,h=0,d=0,m=0,v=0;const g=u.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){const w=c[p];if(w.isDirectionalLight){const S=i.directional[f];S.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),f++}else if(w.isSpotLight){const S=i.spot[d];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),d++}else if(w.isRectAreaLight){const S=i.rectArea[m];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(g),o.identity(),s.copy(w.matrixWorld),s.premultiply(g),o.extractRotation(s),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){const S=i.point[h];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(g),h++}else if(w.isHemisphereLight){const S=i.hemi[v];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function gc(n){const e=new G0(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function V0(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new gc(n),e.set(r,[a])):s>=o.length?(a=new gc(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class H0 extends Oi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class W0 extends Oi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const X0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q0=`uniform sampler2D shadow_pass;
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
}`;function Y0(n,e,t){let i=new no;const r=new Ie,s=new Ie,o=new Tt,a=new H0({depthPacking:kf}),l=new W0,c={},u=t.maxTextureSize,f={[di]:sn,[sn]:di,[vn]:vn},h=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:X0,fragmentShader:q0}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const m=new It;m.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new kt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cu;let p=this.type;this.render=function(L,P,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;const x=n.getRenderTarget(),_=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(fi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const B=p!==Xn&&this.type===Xn,q=p===Xn&&this.type!==Xn;for(let V=0,H=L.length;V<H;V++){const Z=L[V],X=Z.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const he=X.getFrameExtents();if(r.multiply(he),s.copy(X.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/he.x),r.x=s.x*he.x,X.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/he.y),r.y=s.y*he.y,X.mapSize.y=s.y)),X.map===null||B===!0||q===!0){const ge=this.type!==Xn?{minFilter:cn,magFilter:cn}:{};X.map!==null&&X.map.dispose(),X.map=new Ni(r.x,r.y,ge),X.map.texture.name=Z.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const re=X.getViewportCount();for(let ge=0;ge<re;ge++){const De=X.getViewport(ge);o.set(s.x*De.x,s.y*De.y,s.x*De.z,s.y*De.w),I.viewport(o),X.updateMatrices(Z,ge),i=X.getFrustum(),S(P,y,X.camera,Z,this.type)}X.isPointLightShadow!==!0&&this.type===Xn&&A(X,y),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(x,_,C)};function A(L,P){const y=e.update(v);h.defines.VSM_SAMPLES!==L.blurSamples&&(h.defines.VSM_SAMPLES=L.blurSamples,d.defines.VSM_SAMPLES=L.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Ni(r.x,r.y)),h.uniforms.shadow_pass.value=L.map.texture,h.uniforms.resolution.value=L.mapSize,h.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(P,null,y,h,v,null),d.uniforms.shadow_pass.value=L.mapPass.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(P,null,y,d,v,null)}function w(L,P,y,x){let _=null;const C=y.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(C!==void 0)_=C;else if(_=y.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const I=_.uuid,B=P.uuid;let q=c[I];q===void 0&&(q={},c[I]=q);let V=q[B];V===void 0&&(V=_.clone(),q[B]=V,P.addEventListener("dispose",U)),_=V}if(_.visible=P.visible,_.wireframe=P.wireframe,x===Xn?_.side=P.shadowSide!==null?P.shadowSide:P.side:_.side=P.shadowSide!==null?P.shadowSide:f[P.side],_.alphaMap=P.alphaMap,_.alphaTest=P.alphaTest,_.map=P.map,_.clipShadows=P.clipShadows,_.clippingPlanes=P.clippingPlanes,_.clipIntersection=P.clipIntersection,_.displacementMap=P.displacementMap,_.displacementScale=P.displacementScale,_.displacementBias=P.displacementBias,_.wireframeLinewidth=P.wireframeLinewidth,_.linewidth=P.linewidth,y.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const I=n.properties.get(_);I.light=y}return _}function S(L,P,y,x,_){if(L.visible===!1)return;if(L.layers.test(P.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&_===Xn)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,L.matrixWorld);const B=e.update(L),q=L.material;if(Array.isArray(q)){const V=B.groups;for(let H=0,Z=V.length;H<Z;H++){const X=V[H],he=q[X.materialIndex];if(he&&he.visible){const re=w(L,he,x,_);L.onBeforeShadow(n,L,P,y,B,re,X),n.renderBufferDirect(y,null,B,re,L,X),L.onAfterShadow(n,L,P,y,B,re,X)}}}else if(q.visible){const V=w(L,q,x,_);L.onBeforeShadow(n,L,P,y,B,V,null),n.renderBufferDirect(y,null,B,V,L,null),L.onAfterShadow(n,L,P,y,B,V,null)}}const I=L.children;for(let B=0,q=I.length;B<q;B++)S(I[B],P,y,x,_)}function U(L){L.target.removeEventListener("dispose",U);for(const y in c){const x=c[y],_=L.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}const $0={[oa]:aa,[la]:fa,[ca]:ha,[gr]:ua,[aa]:oa,[fa]:la,[ha]:ca,[ua]:gr};function J0(n,e){function t(){let z=!1;const xe=new Tt;let K=null;const ie=new Tt(0,0,0,0);return{setMask:function(Te){K!==Te&&!z&&(n.colorMask(Te,Te,Te,Te),K=Te)},setLocked:function(Te){z=Te},setClear:function(Te,Me,ke,_t,xt){xt===!0&&(Te*=_t,Me*=_t,ke*=_t),xe.set(Te,Me,ke,_t),ie.equals(xe)===!1&&(n.clearColor(Te,Me,ke,_t),ie.copy(xe))},reset:function(){z=!1,K=null,ie.set(-1,0,0,0)}}}function i(){let z=!1,xe=!1,K=null,ie=null,Te=null;return{setReversed:function(Me){if(xe!==Me){const ke=e.get("EXT_clip_control");xe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);const _t=Te;Te=null,this.setClear(_t)}xe=Me},getReversed:function(){return xe},setTest:function(Me){Me?fe(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(Me){K!==Me&&!z&&(n.depthMask(Me),K=Me)},setFunc:function(Me){if(xe&&(Me=$0[Me]),ie!==Me){switch(Me){case oa:n.depthFunc(n.NEVER);break;case aa:n.depthFunc(n.ALWAYS);break;case la:n.depthFunc(n.LESS);break;case gr:n.depthFunc(n.LEQUAL);break;case ca:n.depthFunc(n.EQUAL);break;case ua:n.depthFunc(n.GEQUAL);break;case fa:n.depthFunc(n.GREATER);break;case ha:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=Me}},setLocked:function(Me){z=Me},setClear:function(Me){Te!==Me&&(xe&&(Me=1-Me),n.clearDepth(Me),Te=Me)},reset:function(){z=!1,K=null,ie=null,Te=null,xe=!1}}}function r(){let z=!1,xe=null,K=null,ie=null,Te=null,Me=null,ke=null,_t=null,xt=null;return{setTest:function(ot){z||(ot?fe(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(ot){xe!==ot&&!z&&(n.stencilMask(ot),xe=ot)},setFunc:function(ot,Qt,un){(K!==ot||ie!==Qt||Te!==un)&&(n.stencilFunc(ot,Qt,un),K=ot,ie=Qt,Te=un)},setOp:function(ot,Qt,un){(Me!==ot||ke!==Qt||_t!==un)&&(n.stencilOp(ot,Qt,un),Me=ot,ke=Qt,_t=un)},setLocked:function(ot){z=ot},setClear:function(ot){xt!==ot&&(n.clearStencil(ot),xt=ot)},reset:function(){z=!1,xe=null,K=null,ie=null,Te=null,Me=null,ke=null,_t=null,xt=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,d=[],m=null,v=!1,g=null,p=null,A=null,w=null,S=null,U=null,L=null,P=new je(0,0,0),y=0,x=!1,_=null,C=null,I=null,B=null,q=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Z=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=Z>=2);let he=null,re={};const ge=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),Ye=new Tt().fromArray(ge),j=new Tt().fromArray(De);function le(z,xe,K,ie){const Te=new Uint8Array(4),Me=n.createTexture();n.bindTexture(z,Me),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<K;ke++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(xe,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(xe+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return Me}const me={};me[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),me[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),me[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(n.DEPTH_TEST),o.setFunc(gr),tt(!1),Ze(Ml),fe(n.CULL_FACE),F(fi);function fe(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function be(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function Le(z,xe){return f[z]!==xe?(n.bindFramebuffer(z,xe),f[z]=xe,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=xe),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=xe),!0):!1}function Fe(z,xe){let K=d,ie=!1;if(z){K=h.get(xe),K===void 0&&(K=[],h.set(xe,K));const Te=z.textures;if(K.length!==Te.length||K[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,ke=Te.length;Me<ke;Me++)K[Me]=n.COLOR_ATTACHMENT0+Me;K.length=Te.length,ie=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ie=!0);ie&&n.drawBuffers(K)}function ve(z){return m!==z?(n.useProgram(z),m=z,!0):!1}const ae={[Ai]:n.FUNC_ADD,[df]:n.FUNC_SUBTRACT,[pf]:n.FUNC_REVERSE_SUBTRACT};ae[mf]=n.MIN,ae[gf]=n.MAX;const gt={[vf]:n.ZERO,[_f]:n.ONE,[xf]:n.SRC_COLOR,[ra]:n.SRC_ALPHA,[Tf]:n.SRC_ALPHA_SATURATE,[bf]:n.DST_COLOR,[Mf]:n.DST_ALPHA,[yf]:n.ONE_MINUS_SRC_COLOR,[sa]:n.ONE_MINUS_SRC_ALPHA,[Ef]:n.ONE_MINUS_DST_COLOR,[Sf]:n.ONE_MINUS_DST_ALPHA,[wf]:n.CONSTANT_COLOR,[Af]:n.ONE_MINUS_CONSTANT_COLOR,[Cf]:n.CONSTANT_ALPHA,[Rf]:n.ONE_MINUS_CONSTANT_ALPHA};function F(z,xe,K,ie,Te,Me,ke,_t,xt,ot){if(z===fi){v===!0&&(be(n.BLEND),v=!1);return}if(v===!1&&(fe(n.BLEND),v=!0),z!==hf){if(z!==g||ot!==x){if((p!==Ai||S!==Ai)&&(n.blendEquation(n.FUNC_ADD),p=Ai,S=Ai),ot)switch(z){case fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ar:n.blendFunc(n.ONE,n.ONE);break;case Sl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ar:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Sl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}A=null,w=null,U=null,L=null,P.set(0,0,0),y=0,g=z,x=ot}return}Te=Te||xe,Me=Me||K,ke=ke||ie,(xe!==p||Te!==S)&&(n.blendEquationSeparate(ae[xe],ae[Te]),p=xe,S=Te),(K!==A||ie!==w||Me!==U||ke!==L)&&(n.blendFuncSeparate(gt[K],gt[ie],gt[Me],gt[ke]),A=K,w=ie,U=Me,L=ke),(_t.equals(P)===!1||xt!==y)&&(n.blendColor(_t.r,_t.g,_t.b,xt),P.copy(_t),y=xt),g=z,x=!1}function Nt(z,xe){z.side===vn?be(n.CULL_FACE):fe(n.CULL_FACE);let K=z.side===sn;xe&&(K=!K),tt(K),z.blending===fr&&z.transparent===!1?F(fi):F(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const ie=z.stencilWrite;a.setTest(ie),ie&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ct(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(z){_!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),_=z)}function Ze(z){z!==cf?(fe(n.CULL_FACE),z!==C&&(z===Ml?n.cullFace(n.BACK):z===uf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),C=z}function Oe(z){z!==I&&(H&&n.lineWidth(z),I=z)}function ct(z,xe,K){z?(fe(n.POLYGON_OFFSET_FILL),(B!==xe||q!==K)&&(n.polygonOffset(xe,K),B=xe,q=K)):be(n.POLYGON_OFFSET_FILL)}function Ne(z){z?fe(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function R(z){z===void 0&&(z=n.TEXTURE0+V-1),he!==z&&(n.activeTexture(z),he=z)}function b(z,xe,K){K===void 0&&(he===null?K=n.TEXTURE0+V-1:K=he);let ie=re[K];ie===void 0&&(ie={type:void 0,texture:void 0},re[K]=ie),(ie.type!==z||ie.texture!==xe)&&(he!==K&&(n.activeTexture(K),he=K),n.bindTexture(z,xe||me[z]),ie.type=z,ie.texture=xe)}function k(){const z=re[he];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ee(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ue(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(z){Ye.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Ye.copy(z))}function ce(z){j.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),j.copy(z))}function Ge(z,xe){let K=c.get(xe);K===void 0&&(K=new WeakMap,c.set(xe,K));let ie=K.get(z);ie===void 0&&(ie=n.getUniformBlockIndex(xe,z.name),K.set(z,ie))}function We(z,xe){const ie=c.get(xe).get(z);l.get(xe)!==ie&&(n.uniformBlockBinding(xe,ie,z.__bindingPointIndex),l.set(xe,ie))}function it(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},he=null,re={},f={},h=new WeakMap,d=[],m=null,v=!1,g=null,p=null,A=null,w=null,S=null,U=null,L=null,P=new je(0,0,0),y=0,x=!1,_=null,C=null,I=null,B=null,q=null,Ye.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:fe,disable:be,bindFramebuffer:Le,drawBuffers:Fe,useProgram:ve,setBlending:F,setMaterial:Nt,setFlipSided:tt,setCullFace:Ze,setLineWidth:Oe,setPolygonOffset:ct,setScissorTest:Ne,activeTexture:R,bindTexture:b,unbindTexture:k,compressedTexImage2D:Q,compressedTexImage3D:se,texImage2D:ue,texImage3D:de,updateUBOMapping:Ge,uniformBlockBinding:We,texStorage2D:Pe,texStorage3D:$,texSubImage2D:te,texSubImage3D:_e,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Y,scissor:pe,viewport:ce,reset:it}}function vc(n,e,t,i){const r=K0(i);switch(t){case mu:return n*e;case vu:return n*e;case _u:return n*e*2;case il:return n*e/r.components*r.byteLength;case rl:return n*e/r.components*r.byteLength;case xu:return n*e*2/r.components*r.byteLength;case sl:return n*e*2/r.components*r.byteLength;case gu:return n*e*3/r.components*r.byteLength;case Cn:return n*e*4/r.components*r.byteLength;case ol:return n*e*4/r.components*r.byteLength;case Us:case zs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ns:case Fs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _a:case ya:return Math.max(n,16)*Math.max(e,8)/4;case va:case xa:return Math.max(n,8)*Math.max(e,8)/2;case Ma:case Sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case La:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Da:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case za:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Na:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fa:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Os:case Oa:case Ba:return Math.ceil(n/4)*Math.ceil(e/4)*16;case yu:case ka:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ga:case Va:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function K0(n){switch(n){case $n:case hu:return{byteLength:1,components:1};case Xr:case du:case Kr:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case zi:case el:case zn:return{byteLength:4,components:1};case pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Z0(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return d?new OffscreenCanvas(R,b):Xs("canvas")}function v(R,b,k){let Q=1;const se=Ne(R);if((se.width>k||se.height>k)&&(Q=k/Math.max(se.width,se.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const te=Math.floor(Q*se.width),_e=Math.floor(Q*se.height);f===void 0&&(f=m(te,_e));const Ee=b?m(te,_e):f;return Ee.width=te,Ee.height=_e,Ee.getContext("2d").drawImage(R,0,0,te,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+te+"x"+_e+")."),Ee}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,b,k,Q,se=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let te=b;if(b===n.RED&&(k===n.FLOAT&&(te=n.R32F),k===n.HALF_FLOAT&&(te=n.R16F),k===n.UNSIGNED_BYTE&&(te=n.R8)),b===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(te=n.R8UI),k===n.UNSIGNED_SHORT&&(te=n.R16UI),k===n.UNSIGNED_INT&&(te=n.R32UI),k===n.BYTE&&(te=n.R8I),k===n.SHORT&&(te=n.R16I),k===n.INT&&(te=n.R32I)),b===n.RG&&(k===n.FLOAT&&(te=n.RG32F),k===n.HALF_FLOAT&&(te=n.RG16F),k===n.UNSIGNED_BYTE&&(te=n.RG8)),b===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(te=n.RG8UI),k===n.UNSIGNED_SHORT&&(te=n.RG16UI),k===n.UNSIGNED_INT&&(te=n.RG32UI),k===n.BYTE&&(te=n.RG8I),k===n.SHORT&&(te=n.RG16I),k===n.INT&&(te=n.RG32I)),b===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(te=n.RGB8UI),k===n.UNSIGNED_SHORT&&(te=n.RGB16UI),k===n.UNSIGNED_INT&&(te=n.RGB32UI),k===n.BYTE&&(te=n.RGB8I),k===n.SHORT&&(te=n.RGB16I),k===n.INT&&(te=n.RGB32I)),b===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),k===n.UNSIGNED_INT&&(te=n.RGBA32UI),k===n.BYTE&&(te=n.RGBA8I),k===n.SHORT&&(te=n.RGBA16I),k===n.INT&&(te=n.RGBA32I)),b===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),b===n.RGBA){const _e=se?eo:rt.getTransfer(Q);k===n.FLOAT&&(te=n.RGBA32F),k===n.HALF_FLOAT&&(te=n.RGBA16F),k===n.UNSIGNED_BYTE&&(te=_e===ft?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function S(R,b){let k;return R?b===null||b===zi||b===xr?k=n.DEPTH24_STENCIL8:b===zn?k=n.DEPTH32F_STENCIL8:b===Xr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===zi||b===xr?k=n.DEPTH_COMPONENT24:b===zn?k=n.DEPTH_COMPONENT32F:b===Xr&&(k=n.DEPTH_COMPONENT16),k}function U(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==cn&&R.minFilter!==Un?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function L(R){const b=R.target;b.removeEventListener("dispose",L),y(b),b.isVideoTexture&&u.delete(b)}function P(R){const b=R.target;b.removeEventListener("dispose",P),_(b)}function y(R){const b=i.get(R);if(b.__webglInit===void 0)return;const k=R.source,Q=h.get(k);if(Q){const se=Q[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&x(R),Object.keys(Q).length===0&&h.delete(k)}i.remove(R)}function x(R){const b=i.get(R);n.deleteTexture(b.__webglTexture);const k=R.source,Q=h.get(k);delete Q[b.__cacheKey],o.memory.textures--}function _(R){const b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let se=0;se<b.__webglFramebuffer[Q].length;se++)n.deleteFramebuffer(b.__webglFramebuffer[Q][se]);else n.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[Q]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const k=R.textures;for(let Q=0,se=k.length;Q<se;Q++){const te=i.get(k[Q]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),o.memory.textures--),i.remove(k[Q])}i.remove(R)}let C=0;function I(){C=0}function B(){const R=C;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),C+=1,R}function q(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function V(R,b){const k=i.get(R);if(R.isVideoTexture&&Oe(R),R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){const Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(k,R,b);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+b)}function H(R,b){const k=i.get(R);if(R.version>0&&k.__version!==R.version){j(k,R,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+b)}function Z(R,b){const k=i.get(R);if(R.version>0&&k.__version!==R.version){j(k,R,b);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+b)}function X(R,b){const k=i.get(R);if(R.version>0&&k.__version!==R.version){le(k,R,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+b)}const he={[ma]:n.REPEAT,[Li]:n.CLAMP_TO_EDGE,[ga]:n.MIRRORED_REPEAT},re={[cn]:n.NEAREST,[Of]:n.NEAREST_MIPMAP_NEAREST,[is]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[co]:n.LINEAR_MIPMAP_NEAREST,[Di]:n.LINEAR_MIPMAP_LINEAR},ge={[Vf]:n.NEVER,[$f]:n.ALWAYS,[Hf]:n.LESS,[Su]:n.LEQUAL,[Wf]:n.EQUAL,[Yf]:n.GEQUAL,[Xf]:n.GREATER,[qf]:n.NOTEQUAL};function De(R,b){if(b.type===zn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Un||b.magFilter===co||b.magFilter===is||b.magFilter===Di||b.minFilter===Un||b.minFilter===co||b.minFilter===is||b.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,he[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,he[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,he[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,re[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,re[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ge[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===cn||b.minFilter!==is&&b.minFilter!==Di||b.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ye(R,b){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",L));const Q=b.source;let se=h.get(Q);se===void 0&&(se={},h.set(Q,se));const te=q(b);if(te!==R.__cacheKey){se[te]===void 0&&(se[te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),se[te].usedTimes++;const _e=se[R.__cacheKey];_e!==void 0&&(se[R.__cacheKey].usedTimes--,_e.usedTimes===0&&x(b)),R.__cacheKey=te,R.__webglTexture=se[te].texture}return k}function j(R,b,k){let Q=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=n.TEXTURE_3D);const se=Ye(R,b),te=b.source;t.bindTexture(Q,R.__webglTexture,n.TEXTURE0+k);const _e=i.get(te);if(te.version!==_e.__version||se===!0){t.activeTexture(n.TEXTURE0+k);const Ee=rt.getPrimaries(rt.workingColorSpace),Y=b.colorSpace===ci?null:rt.getPrimaries(b.colorSpace),Pe=b.colorSpace===ci||Ee===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let $=v(b.image,!1,r.maxTextureSize);$=ct(b,$);const ue=s.convert(b.format,b.colorSpace),de=s.convert(b.type);let pe=w(b.internalFormat,ue,de,b.colorSpace,b.isVideoTexture);De(Q,b);let ce;const Ge=b.mipmaps,We=b.isVideoTexture!==!0,it=_e.__version===void 0||se===!0,z=te.dataReady,xe=U(b,$);if(b.isDepthTexture)pe=S(b.format===yr,b.type),it&&(We?t.texStorage2D(n.TEXTURE_2D,1,pe,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,pe,$.width,$.height,0,ue,de,null));else if(b.isDataTexture)if(Ge.length>0){We&&it&&t.texStorage2D(n.TEXTURE_2D,xe,pe,Ge[0].width,Ge[0].height);for(let K=0,ie=Ge.length;K<ie;K++)ce=Ge[K],We?z&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ce.width,ce.height,ue,de,ce.data):t.texImage2D(n.TEXTURE_2D,K,pe,ce.width,ce.height,0,ue,de,ce.data);b.generateMipmaps=!1}else We?(it&&t.texStorage2D(n.TEXTURE_2D,xe,pe,$.width,$.height),z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,$.width,$.height,ue,de,$.data)):t.texImage2D(n.TEXTURE_2D,0,pe,$.width,$.height,0,ue,de,$.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){We&&it&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,pe,Ge[0].width,Ge[0].height,$.depth);for(let K=0,ie=Ge.length;K<ie;K++)if(ce=Ge[K],b.format!==Cn)if(ue!==null)if(We){if(z)if(b.layerUpdates.size>0){const Te=vc(ce.width,ce.height,b.format,b.type);for(const Me of b.layerUpdates){const ke=ce.data.subarray(Me*Te/ce.data.BYTES_PER_ELEMENT,(Me+1)*Te/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,Me,ce.width,ce.height,1,ue,ke)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ce.width,ce.height,$.depth,ue,ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,pe,ce.width,ce.height,$.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ce.width,ce.height,$.depth,ue,de,ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,pe,ce.width,ce.height,$.depth,0,ue,de,ce.data)}else{We&&it&&t.texStorage2D(n.TEXTURE_2D,xe,pe,Ge[0].width,Ge[0].height);for(let K=0,ie=Ge.length;K<ie;K++)ce=Ge[K],b.format!==Cn?ue!==null?We?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,ce.width,ce.height,ue,ce.data):t.compressedTexImage2D(n.TEXTURE_2D,K,pe,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?z&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ce.width,ce.height,ue,de,ce.data):t.texImage2D(n.TEXTURE_2D,K,pe,ce.width,ce.height,0,ue,de,ce.data)}else if(b.isDataArrayTexture)if(We){if(it&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,pe,$.width,$.height,$.depth),z)if(b.layerUpdates.size>0){const K=vc($.width,$.height,b.format,b.type);for(const ie of b.layerUpdates){const Te=$.data.subarray(ie*K/$.data.BYTES_PER_ELEMENT,(ie+1)*K/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,$.width,$.height,1,ue,de,Te)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ue,de,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,pe,$.width,$.height,$.depth,0,ue,de,$.data);else if(b.isData3DTexture)We?(it&&t.texStorage3D(n.TEXTURE_3D,xe,pe,$.width,$.height,$.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ue,de,$.data)):t.texImage3D(n.TEXTURE_3D,0,pe,$.width,$.height,$.depth,0,ue,de,$.data);else if(b.isFramebufferTexture){if(it)if(We)t.texStorage2D(n.TEXTURE_2D,xe,pe,$.width,$.height);else{let K=$.width,ie=$.height;for(let Te=0;Te<xe;Te++)t.texImage2D(n.TEXTURE_2D,Te,pe,K,ie,0,ue,de,null),K>>=1,ie>>=1}}else if(Ge.length>0){if(We&&it){const K=Ne(Ge[0]);t.texStorage2D(n.TEXTURE_2D,xe,pe,K.width,K.height)}for(let K=0,ie=Ge.length;K<ie;K++)ce=Ge[K],We?z&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ue,de,ce):t.texImage2D(n.TEXTURE_2D,K,pe,ue,de,ce);b.generateMipmaps=!1}else if(We){if(it){const K=Ne($);t.texStorage2D(n.TEXTURE_2D,xe,pe,K.width,K.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,de,$)}else t.texImage2D(n.TEXTURE_2D,0,pe,ue,de,$);g(b)&&p(Q),_e.__version=te.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function le(R,b,k){if(b.image.length!==6)return;const Q=Ye(R,b),se=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+k);const te=i.get(se);if(se.version!==te.__version||Q===!0){t.activeTexture(n.TEXTURE0+k);const _e=rt.getPrimaries(rt.workingColorSpace),Ee=b.colorSpace===ci?null:rt.getPrimaries(b.colorSpace),Y=b.colorSpace===ci||_e===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const Pe=b.isCompressedTexture||b.image[0].isCompressedTexture,$=b.image[0]&&b.image[0].isDataTexture,ue=[];for(let ie=0;ie<6;ie++)!Pe&&!$?ue[ie]=v(b.image[ie],!0,r.maxCubemapSize):ue[ie]=$?b.image[ie].image:b.image[ie],ue[ie]=ct(b,ue[ie]);const de=ue[0],pe=s.convert(b.format,b.colorSpace),ce=s.convert(b.type),Ge=w(b.internalFormat,pe,ce,b.colorSpace),We=b.isVideoTexture!==!0,it=te.__version===void 0||Q===!0,z=se.dataReady;let xe=U(b,de);De(n.TEXTURE_CUBE_MAP,b);let K;if(Pe){We&&it&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,Ge,de.width,de.height);for(let ie=0;ie<6;ie++){K=ue[ie].mipmaps;for(let Te=0;Te<K.length;Te++){const Me=K[Te];b.format!==Cn?pe!==null?We?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te,0,0,Me.width,Me.height,pe,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te,Ge,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te,0,0,Me.width,Me.height,pe,ce,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te,Ge,Me.width,Me.height,0,pe,ce,Me.data)}}}else{if(K=b.mipmaps,We&&it){K.length>0&&xe++;const ie=Ne(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,Ge,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if($){We?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ue[ie].width,ue[ie].height,pe,ce,ue[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ge,ue[ie].width,ue[ie].height,0,pe,ce,ue[ie].data);for(let Te=0;Te<K.length;Te++){const ke=K[Te].image[ie].image;We?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te+1,0,0,ke.width,ke.height,pe,ce,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te+1,Ge,ke.width,ke.height,0,pe,ce,ke.data)}}else{We?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,pe,ce,ue[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Ge,pe,ce,ue[ie]);for(let Te=0;Te<K.length;Te++){const Me=K[Te];We?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te+1,0,0,pe,ce,Me.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te+1,Ge,pe,ce,Me.image[ie])}}}g(b)&&p(n.TEXTURE_CUBE_MAP),te.__version=se.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function me(R,b,k,Q,se,te){const _e=s.convert(k.format,k.colorSpace),Ee=s.convert(k.type),Y=w(k.internalFormat,_e,Ee,k.colorSpace),Pe=i.get(b),$=i.get(k);if($.__renderTarget=b,!Pe.__hasExternalTextures){const ue=Math.max(1,b.width>>te),de=Math.max(1,b.height>>te);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,te,Y,ue,de,b.depth,0,_e,Ee,null):t.texImage2D(se,te,Y,ue,de,0,_e,Ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Ze(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,se,$.__webglTexture,0,tt(b)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,se,$.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(R,b,k){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){const Q=b.depthTexture,se=Q&&Q.isDepthTexture?Q.type:null,te=S(b.stencilBuffer,se),_e=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=tt(b);Ze(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,te,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,te,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,te,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,R)}else{const Q=b.textures;for(let se=0;se<Q.length;se++){const te=Q[se],_e=s.convert(te.format,te.colorSpace),Ee=s.convert(te.type),Y=w(te.internalFormat,_e,Ee,te.colorSpace),Pe=tt(b);k&&Ze(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Y,b.width,b.height):Ze(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Y,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Y,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(b.depthTexture);Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),V(b.depthTexture,0);const se=Q.__webglTexture,te=tt(b);if(b.depthTexture.format===hr)Ze(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(b.depthTexture.format===yr)Ze(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Le(R){const b=i.get(R),k=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const Q=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){const se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",se)};Q.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=Q}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");be(b.__webglFramebuffer,R)}else if(k){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=n.createRenderbuffer(),fe(b.__webglDepthbuffer[Q],R,!1);else{const se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,te)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),fe(b.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(R,b,k){const Q=i.get(R);b!==void 0&&me(Q.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Le(R)}function ve(R){const b=R.texture,k=i.get(R),Q=i.get(b);R.addEventListener("dispose",P);const se=R.textures,te=R.isWebGLCubeRenderTarget===!0,_e=se.length>1;if(_e||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=b.version,o.memory.textures++),te){k.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[Ee]=[];for(let Y=0;Y<b.mipmaps.length;Y++)k.__webglFramebuffer[Ee][Y]=n.createFramebuffer()}else k.__webglFramebuffer[Ee]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let Ee=0;Ee<b.mipmaps.length;Ee++)k.__webglFramebuffer[Ee]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(_e)for(let Ee=0,Y=se.length;Ee<Y;Ee++){const Pe=i.get(se[Ee]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Ze(R)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Ee=0;Ee<se.length;Ee++){const Y=se[Ee];k.__webglColorRenderbuffer[Ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Ee]);const Pe=s.convert(Y.format,Y.colorSpace),$=s.convert(Y.type),ue=w(Y.internalFormat,Pe,$,Y.colorSpace,R.isXRRenderTarget===!0),de=tt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,de,ue,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,k.__webglColorRenderbuffer[Ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),De(n.TEXTURE_CUBE_MAP,b);for(let Ee=0;Ee<6;Ee++)if(b.mipmaps&&b.mipmaps.length>0)for(let Y=0;Y<b.mipmaps.length;Y++)me(k.__webglFramebuffer[Ee][Y],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Y);else me(k.__webglFramebuffer[Ee],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);g(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let Ee=0,Y=se.length;Ee<Y;Ee++){const Pe=se[Ee],$=i.get(Pe);t.bindTexture(n.TEXTURE_2D,$.__webglTexture),De(n.TEXTURE_2D,Pe),me(k.__webglFramebuffer,R,Pe,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,0),g(Pe)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Ee=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ee=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,Q.__webglTexture),De(Ee,b),b.mipmaps&&b.mipmaps.length>0)for(let Y=0;Y<b.mipmaps.length;Y++)me(k.__webglFramebuffer[Y],R,b,n.COLOR_ATTACHMENT0,Ee,Y);else me(k.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,Ee,0);g(b)&&p(Ee),t.unbindTexture()}R.depthBuffer&&Le(R)}function ae(R){const b=R.textures;for(let k=0,Q=b.length;k<Q;k++){const se=b[k];if(g(se)){const te=A(R),_e=i.get(se).__webglTexture;t.bindTexture(te,_e),p(te),t.unbindTexture()}}}const gt=[],F=[];function Nt(R){if(R.samples>0){if(Ze(R)===!1){const b=R.textures,k=R.width,Q=R.height;let se=n.COLOR_BUFFER_BIT;const te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(R),Ee=b.length>1;if(Ee)for(let Y=0;Y<b.length;Y++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Y=0;Y<b.length;Y++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),Ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Y]);const Pe=i.get(b[Y]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,k,Q,0,0,k,Q,se,n.NEAREST),l===!0&&(gt.length=0,F.length=0,gt.push(n.COLOR_ATTACHMENT0+Y),R.depthBuffer&&R.resolveDepthBuffer===!1&&(gt.push(te),F.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ee)for(let Y=0;Y<b.length;Y++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Y]);const Pe=i.get(b[Y]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function tt(R){return Math.min(r.maxSamples,R.samples)}function Ze(R){const b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Oe(R){const b=o.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function ct(R,b){const k=R.colorSpace,Q=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Er&&k!==ci&&(rt.getTransfer(k)===ft?(Q!==Cn||se!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function Ne(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=Z,this.setTextureCube=X,this.rebindTextures=Fe,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Ze}function j0(n,e){function t(i,r=ci){let s;const o=rt.getTransfer(r);if(i===$n)return n.UNSIGNED_BYTE;if(i===tl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hu)return n.BYTE;if(i===du)return n.SHORT;if(i===Xr)return n.UNSIGNED_SHORT;if(i===el)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===Kr)return n.HALF_FLOAT;if(i===mu)return n.ALPHA;if(i===gu)return n.RGB;if(i===Cn)return n.RGBA;if(i===vu)return n.LUMINANCE;if(i===_u)return n.LUMINANCE_ALPHA;if(i===hr)return n.DEPTH_COMPONENT;if(i===yr)return n.DEPTH_STENCIL;if(i===il)return n.RED;if(i===rl)return n.RED_INTEGER;if(i===xu)return n.RG;if(i===sl)return n.RG_INTEGER;if(i===ol)return n.RGBA_INTEGER;if(i===Us||i===zs||i===Ns||i===Fs)if(o===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Us)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Us)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ns)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===va||i===_a||i===xa||i===ya)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===va)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_a)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ya)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ma||i===Sa||i===ba)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ma||i===Sa)return o===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ba)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ea||i===Ta||i===wa||i===Aa||i===Ca||i===Ra||i===Pa||i===La||i===Da||i===Ia||i===Ua||i===za||i===Na||i===Fa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ea)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ta)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Aa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ca)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ra)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===La)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Da)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ia)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ua)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===za)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Na)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Os||i===Oa||i===Ba)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Os)return o===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ba)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yu||i===ka||i===Ga||i===Va)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Os)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ka)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ga)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Va)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class Q0 extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Gr extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const eg={type:"move"};class Bo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Gr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ng=`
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

}`;class ig{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Zt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Rn({vertexShader:tg,fragmentShader:ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new jr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rg extends Tr{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null;const v=new ig,g=t.getContextAttributes();let p=null,A=null;const w=[],S=[],U=new Ie;let L=null;const P=new gn;P.viewport=new Tt;const y=new gn;y.viewport=new Tt;const x=[P,y],_=new Q0;let C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let le=w[j];return le===void 0&&(le=new Bo,w[j]=le),le.getTargetRaySpace()},this.getControllerGrip=function(j){let le=w[j];return le===void 0&&(le=new Bo,w[j]=le),le.getGripSpace()},this.getHand=function(j){let le=w[j];return le===void 0&&(le=new Bo,w[j]=le),le.getHandSpace()};function B(j){const le=S.indexOf(j.inputSource);if(le===-1)return;const me=w[le];me!==void 0&&(me.update(j.inputSource,j.frame,c||o),me.dispatchEvent({type:j.type,data:j.inputSource}))}function q(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",V);for(let j=0;j<w.length;j++){const le=S[j];le!==null&&(S[j]=null,w[j].disconnect(le))}C=null,I=null,v.reset(),e.setRenderTarget(p),d=null,h=null,f=null,r=null,A=null,Ye.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",q),r.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(U),r.renderState.layers===void 0){const le={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new Ni(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let le=null,me=null,fe=null;g.depth&&(fe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=g.stencil?yr:hr,me=g.stencil?xr:zi);const be={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};f=new XRWebGLBinding(r,t),h=f.createProjectionLayer(be),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),A=new Ni(h.textureWidth,h.textureHeight,{format:Cn,type:$n,depthTexture:new Uu(h.textureWidth,h.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ye.setContext(r),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(j){for(let le=0;le<j.removed.length;le++){const me=j.removed[le],fe=S.indexOf(me);fe>=0&&(S[fe]=null,w[fe].disconnect(me))}for(let le=0;le<j.added.length;le++){const me=j.added[le];let fe=S.indexOf(me);if(fe===-1){for(let Le=0;Le<w.length;Le++)if(Le>=S.length){S.push(me),fe=Le;break}else if(S[Le]===null){S[Le]=me,fe=Le;break}if(fe===-1)break}const be=w[fe];be&&be.connect(me)}}const H=new D,Z=new D;function X(j,le,me){H.setFromMatrixPosition(le.matrixWorld),Z.setFromMatrixPosition(me.matrixWorld);const fe=H.distanceTo(Z),be=le.projectionMatrix.elements,Le=me.projectionMatrix.elements,Fe=be[14]/(be[10]-1),ve=be[14]/(be[10]+1),ae=(be[9]+1)/be[5],gt=(be[9]-1)/be[5],F=(be[8]-1)/be[0],Nt=(Le[8]+1)/Le[0],tt=Fe*F,Ze=Fe*Nt,Oe=fe/(-F+Nt),ct=Oe*-F;if(le.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ct),j.translateZ(Oe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),be[10]===-1)j.projectionMatrix.copy(le.projectionMatrix),j.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const Ne=Fe+Oe,R=ve+Oe,b=tt-ct,k=Ze+(fe-ct),Q=ae*ve/R*Ne,se=gt*ve/R*Ne;j.projectionMatrix.makePerspective(b,k,Q,se,Ne,R),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function he(j,le){le===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(le.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let le=j.near,me=j.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(me=v.depthFar)),_.near=y.near=P.near=le,_.far=y.far=P.far=me,(C!==_.near||I!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,I=_.far),P.layers.mask=j.layers.mask|2,y.layers.mask=j.layers.mask|4,_.layers.mask=P.layers.mask|y.layers.mask;const fe=j.parent,be=_.cameras;he(_,fe);for(let Le=0;Le<be.length;Le++)he(be[Le],fe);be.length===2?X(_,P,y):_.projectionMatrix.copy(P.projectionMatrix),re(j,_,fe)};function re(j,le,me){me===null?j.matrix.copy(le.matrixWorld):(j.matrix.copy(me.matrixWorld),j.matrix.invert(),j.matrix.multiply(le.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(le.projectionMatrix),j.projectionMatrixInverse.copy(le.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ha*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let ge=null;function De(j,le){if(u=le.getViewerPose(c||o),m=le,u!==null){const me=u.views;d!==null&&(e.setRenderTargetFramebuffer(A,d.framebuffer),e.setRenderTarget(A));let fe=!1;me.length!==_.cameras.length&&(_.cameras.length=0,fe=!0);for(let Le=0;Le<me.length;Le++){const Fe=me[Le];let ve=null;if(d!==null)ve=d.getViewport(Fe);else{const gt=f.getViewSubImage(h,Fe);ve=gt.viewport,Le===0&&(e.setRenderTargetTextures(A,gt.colorTexture,h.ignoreDepthValues?void 0:gt.depthStencilTexture),e.setRenderTarget(A))}let ae=x[Le];ae===void 0&&(ae=new gn,ae.layers.enable(Le),ae.viewport=new Tt,x[Le]=ae),ae.matrix.fromArray(Fe.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Fe.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(ve.x,ve.y,ve.width,ve.height),Le===0&&(_.matrix.copy(ae.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),fe===!0&&_.cameras.push(ae)}const be=r.enabledFeatures;if(be&&be.includes("depth-sensing")){const Le=f.getDepthInformation(me[0]);Le&&Le.isValid&&Le.texture&&v.init(e,Le,r.renderState)}}for(let me=0;me<w.length;me++){const fe=S[me],be=w[me];fe!==null&&be!==void 0&&be.update(fe,le,c||o)}ge&&ge(j,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),m=null}const Ye=new Du;Ye.setAnimationLoop(De),this.setAnimationLoop=function(j){ge=j},this.dispose=function(){}}}const Si=new Nn,sg=new lt;function og(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ru(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,A,w,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),f(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,S)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,A,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===sn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===sn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const A=e.get(p),w=A.envMap,S=A.envMapRotation;w&&(g.envMap.value=w,Si.copy(S),Si.x*=-1,Si.y*=-1,Si.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),g.envMapRotation.value.setFromMatrix4(sg.makeRotationFromEuler(Si)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,A,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=w*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const A=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ag(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,w){const S=w.program;i.uniformBlockBinding(A,S)}function c(A,w){let S=r[A.id];S===void 0&&(m(A),S=u(A),r[A.id]=S,A.addEventListener("dispose",g));const U=w.program;i.updateUBOMapping(A,U);const L=e.render.frame;s[A.id]!==L&&(h(A),s[A.id]=L)}function u(A){const w=f();A.__bindingPointIndex=w;const S=n.createBuffer(),U=A.__size,L=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,U,L),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,S),S}function f(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){const w=r[A.id],S=A.uniforms,U=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let L=0,P=S.length;L<P;L++){const y=Array.isArray(S[L])?S[L]:[S[L]];for(let x=0,_=y.length;x<_;x++){const C=y[x];if(d(C,L,x,U)===!0){const I=C.__offset,B=Array.isArray(C.value)?C.value:[C.value];let q=0;for(let V=0;V<B.length;V++){const H=B[V],Z=v(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,I+q,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,q),q+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(A,w,S,U){const L=A.value,P=w+"_"+S;if(U[P]===void 0)return typeof L=="number"||typeof L=="boolean"?U[P]=L:U[P]=L.clone(),!0;{const y=U[P];if(typeof L=="number"||typeof L=="boolean"){if(y!==L)return U[P]=L,!0}else if(y.equals(L)===!1)return y.copy(L),!0}return!1}function m(A){const w=A.uniforms;let S=0;const U=16;for(let P=0,y=w.length;P<y;P++){const x=Array.isArray(w[P])?w[P]:[w[P]];for(let _=0,C=x.length;_<C;_++){const I=x[_],B=Array.isArray(I.value)?I.value:[I.value];for(let q=0,V=B.length;q<V;q++){const H=B[q],Z=v(H),X=S%U,he=X%Z.boundary,re=X+he;S+=he,re!==0&&U-re<Z.storage&&(S+=U-re),I.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=S,S+=Z.storage}}}const L=S%U;return L>0&&(S+=U-L),A.__size=S,A.__cache={},this}function v(A){const w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=48,w.storage=48):A.isMatrix4?(w.boundary=64,w.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),w}function g(A){const w=A.target;w.removeEventListener("dispose",g);const S=o.indexOf(w.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function p(){for(const A in r)n.deleteBuffer(r[A]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class lg{constructor(e={}){const{canvas:t=Kf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const A=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Kt,this.toneMapping=hi,this.toneMappingExposure=1;const S=this;let U=!1,L=0,P=0,y=null,x=-1,_=null;const C=new Tt,I=new Tt;let B=null;const q=new je(0);let V=0,H=t.width,Z=t.height,X=1,he=null,re=null;const ge=new Tt(0,0,H,Z),De=new Tt(0,0,H,Z);let Ye=!1;const j=new no;let le=!1,me=!1;const fe=new lt,be=new lt,Le=new D,Fe=new Tt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function gt(){return y===null?X:1}let F=i;function Nt(T,O){return t.getContext(T,O)}try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ja}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",Me,!1),F===null){const O="webgl2";if(F=Nt(O,T),F===null)throw Nt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let tt,Ze,Oe,ct,Ne,R,b,k,Q,se,te,_e,Ee,Y,Pe,$,ue,de,pe,ce,Ge,We,it,z;function xe(){tt=new dm(F),tt.init(),We=new j0(F,tt),Ze=new am(F,tt,e,We),Oe=new J0(F,tt),Ze.reverseDepthBuffer&&h&&Oe.buffers.depth.setReversed(!0),ct=new gm(F),Ne=new U0,R=new Z0(F,tt,Oe,Ne,Ze,We,ct),b=new cm(S),k=new hm(S),Q=new bh(F),it=new sm(F,Q),se=new pm(F,Q,ct,it),te=new _m(F,se,Q,ct),pe=new vm(F,Ze,R),$=new lm(Ne),_e=new I0(S,b,k,tt,Ze,it,$),Ee=new og(S,Ne),Y=new N0,Pe=new V0(tt),de=new rm(S,b,k,Oe,te,d,l),ue=new Y0(S,te,Ze),z=new ag(F,ct,Ze,Oe),ce=new om(F,tt,ct),Ge=new mm(F,tt,ct),ct.programs=_e.programs,S.capabilities=Ze,S.extensions=tt,S.properties=Ne,S.renderLists=Y,S.shadowMap=ue,S.state=Oe,S.info=ct}xe();const K=new rg(S,F);this.xr=K,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const T=tt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=tt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(H,Z,!1))},this.getSize=function(T){return T.set(H,Z)},this.setSize=function(T,O,G=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,Z=O,t.width=Math.floor(T*X),t.height=Math.floor(O*X),G===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(H*X,Z*X).floor()},this.setDrawingBufferSize=function(T,O,G){H=T,Z=O,X=G,t.width=Math.floor(T*G),t.height=Math.floor(O*G),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(ge)},this.setViewport=function(T,O,G,W){T.isVector4?ge.set(T.x,T.y,T.z,T.w):ge.set(T,O,G,W),Oe.viewport(C.copy(ge).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(De)},this.setScissor=function(T,O,G,W){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,O,G,W),Oe.scissor(I.copy(De).multiplyScalar(X).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(T){Oe.setScissorTest(Ye=T)},this.setOpaqueSort=function(T){he=T},this.setTransparentSort=function(T){re=T},this.getClearColor=function(T){return T.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor.apply(de,arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha.apply(de,arguments)},this.clear=function(T=!0,O=!0,G=!0){let W=0;if(T){let N=!1;if(y!==null){const oe=y.texture.format;N=oe===ol||oe===sl||oe===rl}if(N){const oe=y.texture.type,Se=oe===$n||oe===zi||oe===Xr||oe===xr||oe===tl||oe===nl,Ue=de.getClearColor(),we=de.getClearAlpha(),Ve=Ue.r,M=Ue.g,E=Ue.b;Se?(m[0]=Ve,m[1]=M,m[2]=E,m[3]=we,F.clearBufferuiv(F.COLOR,0,m)):(v[0]=Ve,v[1]=M,v[2]=E,v[3]=we,F.clearBufferiv(F.COLOR,0,v))}else W|=F.COLOR_BUFFER_BIT}O&&(W|=F.DEPTH_BUFFER_BIT),G&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Y.dispose(),Pe.dispose(),Ne.dispose(),b.dispose(),k.dispose(),te.dispose(),it.dispose(),z.dispose(),_e.dispose(),K.dispose(),K.removeEventListener("sessionstart",Cr),K.removeEventListener("sessionend",ki),dt.stop()};function ie(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const T=ct.autoReset,O=ue.enabled,G=ue.autoUpdate,W=ue.needsUpdate,N=ue.type;xe(),ct.autoReset=T,ue.enabled=O,ue.autoUpdate=G,ue.needsUpdate=W,ue.type=N}function Me(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ke(T){const O=T.target;O.removeEventListener("dispose",ke),_t(O)}function _t(T){xt(T),Ne.remove(T)}function xt(T){const O=Ne.get(T).programs;O!==void 0&&(O.forEach(function(G){_e.releaseProgram(G)}),T.isShaderMaterial&&_e.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,G,W,N,oe){O===null&&(O=ve);const Se=N.isMesh&&N.matrixWorld.determinant()<0,Ue=Qn(T,O,G,W,N);Oe.setMaterial(W,Se);let we=G.index,Ve=1;if(W.wireframe===!0){if(we=se.getWireframeAttribute(G),we===void 0)return;Ve=2}const M=G.drawRange,E=G.attributes.position;let J=M.start*Ve,Ce=(M.start+M.count)*Ve;oe!==null&&(J=Math.max(J,oe.start*Ve),Ce=Math.min(Ce,(oe.start+oe.count)*Ve)),we!==null?(J=Math.max(J,0),Ce=Math.min(Ce,we.count)):E!=null&&(J=Math.max(J,0),Ce=Math.min(Ce,E.count));const Be=Ce-J;if(Be<0||Be===1/0)return;it.setup(N,W,Ue,G,we);let nt,ze=ce;if(we!==null&&(nt=Q.get(we),ze=Ge,ze.setIndex(nt)),N.isMesh)W.wireframe===!0?(Oe.setLineWidth(W.wireframeLinewidth*gt()),ze.setMode(F.LINES)):ze.setMode(F.TRIANGLES);else if(N.isLine){let Ae=W.linewidth;Ae===void 0&&(Ae=1),Oe.setLineWidth(Ae*gt()),N.isLineSegments?ze.setMode(F.LINES):N.isLineLoop?ze.setMode(F.LINE_LOOP):ze.setMode(F.LINE_STRIP)}else N.isPoints?ze.setMode(F.POINTS):N.isSprite&&ze.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ze.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))ze.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ae=N._multiDrawStarts,qt=N._multiDrawCounts,Qe=N._multiDrawCount,St=we?Q.get(we).bytesPerElement:1,fn=Ne.get(W).currentProgram.getUniforms();for(let Rt=0;Rt<Qe;Rt++)fn.setValue(F,"_gl_DrawID",Rt),ze.render(Ae[Rt]/St,qt[Rt])}else if(N.isInstancedMesh)ze.renderInstances(J,Be,N.count);else if(G.isInstancedBufferGeometry){const Ae=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,qt=Math.min(G.instanceCount,Ae);ze.renderInstances(J,Be,qt)}else ze.render(J,Be)};function ot(T,O,G){T.transparent===!0&&T.side===vn&&T.forceSinglePass===!1?(T.side=sn,T.needsUpdate=!0,jn(T,O,G),T.side=di,T.needsUpdate=!0,jn(T,O,G),T.side=vn):jn(T,O,G)}this.compile=function(T,O,G=null){G===null&&(G=T),p=Pe.get(G),p.init(O),w.push(p),G.traverseVisible(function(N){N.isLight&&N.layers.test(O.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),T!==G&&T.traverseVisible(function(N){N.isLight&&N.layers.test(O.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const W=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const oe=N.material;if(oe)if(Array.isArray(oe))for(let Se=0;Se<oe.length;Se++){const Ue=oe[Se];ot(Ue,G,N),W.add(Ue)}else ot(oe,G,N),W.add(oe)}),w.pop(),p=null,W},this.compileAsync=function(T,O,G=null){const W=this.compile(T,O,G);return new Promise(N=>{function oe(){if(W.forEach(function(Se){Ne.get(Se).currentProgram.isReady()&&W.delete(Se)}),W.size===0){N(T);return}setTimeout(oe,10)}tt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Qt=null;function un(T){Qt&&Qt(T)}function Cr(){dt.stop()}function ki(){dt.start()}const dt=new Du;dt.setAnimationLoop(un),typeof self<"u"&&dt.setContext(self),this.setAnimationLoop=function(T){Qt=T,K.setAnimationLoop(T),T===null?dt.stop():dt.start()},K.addEventListener("sessionstart",Cr),K.addEventListener("sessionend",ki),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(O),O=K.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,O,y),p=Pe.get(T,w.length),p.init(O),w.push(p),be.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(be),me=this.localClippingEnabled,le=$.init(this.clippingPlanes,me),g=Y.get(T,A.length),g.init(),A.push(g),K.enabled===!0&&K.isPresenting===!0){const oe=S.xr.getDepthSensingMesh();oe!==null&&Rr(oe,O,-1/0,S.sortObjects)}Rr(T,O,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(he,re),ae=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ae&&de.addToRenderList(g,T),this.info.render.frame++,le===!0&&$.beginShadows();const G=p.state.shadowsArray;ue.render(G,T,O),le===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,N=g.transmissive;if(p.setupLights(),O.isArrayCamera){const oe=O.cameras;if(N.length>0)for(let Se=0,Ue=oe.length;Se<Ue;Se++){const we=oe[Se];ns(W,N,T,we)}ae&&de.render(T);for(let Se=0,Ue=oe.length;Se<Ue;Se++){const we=oe[Se];ts(g,T,we,we.viewport)}}else N.length>0&&ns(W,N,T,O),ae&&de.render(T),ts(g,T,O);y!==null&&(R.updateMultisampleRenderTarget(y),R.updateRenderTargetMipmap(y)),T.isScene===!0&&T.onAfterRender(S,T,O),it.resetDefaultState(),x=-1,_=null,w.pop(),w.length>0?(p=w[w.length-1],le===!0&&$.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function Rr(T,O,G,W){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||j.intersectsSprite(T)){W&&Fe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(be);const Se=te.update(T),Ue=T.material;Ue.visible&&g.push(T,Se,Ue,G,Fe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||j.intersectsObject(T))){const Se=te.update(T),Ue=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Fe.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Fe.copy(Se.boundingSphere.center)),Fe.applyMatrix4(T.matrixWorld).applyMatrix4(be)),Array.isArray(Ue)){const we=Se.groups;for(let Ve=0,M=we.length;Ve<M;Ve++){const E=we[Ve],J=Ue[E.materialIndex];J&&J.visible&&g.push(T,Se,J,G,Fe.z,E)}}else Ue.visible&&g.push(T,Se,Ue,G,Fe.z,null)}}const oe=T.children;for(let Se=0,Ue=oe.length;Se<Ue;Se++)Rr(oe[Se],O,G,W)}function ts(T,O,G,W){const N=T.opaque,oe=T.transmissive,Se=T.transparent;p.setupLightsView(G),le===!0&&$.setGlobalState(S.clippingPlanes,G),W&&Oe.viewport(C.copy(W)),N.length>0&&Zn(N,O,G),oe.length>0&&Zn(oe,O,G),Se.length>0&&Zn(Se,O,G),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function ns(T,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Ni(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Kr:$n,minFilter:Di,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const oe=p.state.transmissionRenderTarget[W.id],Se=W.viewport||C;oe.setSize(Se.z,Se.w);const Ue=S.getRenderTarget();S.setRenderTarget(oe),S.getClearColor(q),V=S.getClearAlpha(),V<1&&S.setClearColor(16777215,.5),S.clear(),ae&&de.render(G);const we=S.toneMapping;S.toneMapping=hi;const Ve=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),le===!0&&$.setGlobalState(S.clippingPlanes,W),Zn(T,G,W),R.updateMultisampleRenderTarget(oe),R.updateRenderTargetMipmap(oe),tt.has("WEBGL_multisampled_render_to_texture")===!1){let M=!1;for(let E=0,J=O.length;E<J;E++){const Ce=O[E],Be=Ce.object,nt=Ce.geometry,ze=Ce.material,Ae=Ce.group;if(ze.side===vn&&Be.layers.test(W.layers)){const qt=ze.side;ze.side=sn,ze.needsUpdate=!0,Pr(Be,G,W,nt,ze,Ae),ze.side=qt,ze.needsUpdate=!0,M=!0}}M===!0&&(R.updateMultisampleRenderTarget(oe),R.updateRenderTargetMipmap(oe))}S.setRenderTarget(Ue),S.setClearColor(q,V),Ve!==void 0&&(W.viewport=Ve),S.toneMapping=we}function Zn(T,O,G){const W=O.isScene===!0?O.overrideMaterial:null;for(let N=0,oe=T.length;N<oe;N++){const Se=T[N],Ue=Se.object,we=Se.geometry,Ve=W===null?Se.material:W,M=Se.group;Ue.layers.test(G.layers)&&Pr(Ue,O,G,we,Ve,M)}}function Pr(T,O,G,W,N,oe){T.onBeforeRender(S,O,G,W,N,oe),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(S,O,G,W,T,oe),N.transparent===!0&&N.side===vn&&N.forceSinglePass===!1?(N.side=sn,N.needsUpdate=!0,S.renderBufferDirect(G,O,W,N,T,oe),N.side=di,N.needsUpdate=!0,S.renderBufferDirect(G,O,W,N,T,oe),N.side=vn):S.renderBufferDirect(G,O,W,N,T,oe),T.onAfterRender(S,O,G,W,N,oe)}function jn(T,O,G){O.isScene!==!0&&(O=ve);const W=Ne.get(T),N=p.state.lights,oe=p.state.shadowsArray,Se=N.state.version,Ue=_e.getParameters(T,N.state,oe,O,G),we=_e.getProgramCacheKey(Ue);let Ve=W.programs;W.environment=T.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(T.isMeshStandardMaterial?k:b).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",ke),Ve=new Map,W.programs=Ve);let M=Ve.get(we);if(M!==void 0){if(W.currentProgram===M&&W.lightsStateVersion===Se)return mi(T,Ue),M}else Ue.uniforms=_e.getUniforms(T),T.onBeforeCompile(Ue,S),M=_e.acquireProgram(Ue,we),Ve.set(we,M),W.uniforms=Ue.uniforms;const E=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(E.clippingPlanes=$.uniform),mi(T,Ue),W.needsLights=ei(T),W.lightsStateVersion=Se,W.needsLights&&(E.ambientLightColor.value=N.state.ambient,E.lightProbe.value=N.state.probe,E.directionalLights.value=N.state.directional,E.directionalLightShadows.value=N.state.directionalShadow,E.spotLights.value=N.state.spot,E.spotLightShadows.value=N.state.spotShadow,E.rectAreaLights.value=N.state.rectArea,E.ltc_1.value=N.state.rectAreaLTC1,E.ltc_2.value=N.state.rectAreaLTC2,E.pointLights.value=N.state.point,E.pointLightShadows.value=N.state.pointShadow,E.hemisphereLights.value=N.state.hemi,E.directionalShadowMap.value=N.state.directionalShadowMap,E.directionalShadowMatrix.value=N.state.directionalShadowMatrix,E.spotShadowMap.value=N.state.spotShadowMap,E.spotLightMatrix.value=N.state.spotLightMatrix,E.spotLightMap.value=N.state.spotLightMap,E.pointShadowMap.value=N.state.pointShadowMap,E.pointShadowMatrix.value=N.state.pointShadowMatrix),W.currentProgram=M,W.uniformsList=null,M}function Ft(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=Bs.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function mi(T,O){const G=Ne.get(T);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Qn(T,O,G,W,N){O.isScene!==!0&&(O=ve),R.resetTextureUnits();const oe=O.fog,Se=W.isMeshStandardMaterial?O.environment:null,Ue=y===null?S.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:Er,we=(W.isMeshStandardMaterial?k:b).get(W.envMap||Se),Ve=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,M=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),E=!!G.morphAttributes.position,J=!!G.morphAttributes.normal,Ce=!!G.morphAttributes.color;let Be=hi;W.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(Be=S.toneMapping);const nt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ze=nt!==void 0?nt.length:0,Ae=Ne.get(W),qt=p.state.lights;if(le===!0&&(me===!0||T!==_)){const Ot=T===_&&W.id===x;$.setState(W,T,Ot)}let Qe=!1;W.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==qt.state.version||Ae.outputColorSpace!==Ue||N.isBatchedMesh&&Ae.batching===!1||!N.isBatchedMesh&&Ae.batching===!0||N.isBatchedMesh&&Ae.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ae.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ae.instancing===!1||!N.isInstancedMesh&&Ae.instancing===!0||N.isSkinnedMesh&&Ae.skinning===!1||!N.isSkinnedMesh&&Ae.skinning===!0||N.isInstancedMesh&&Ae.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ae.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ae.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ae.instancingMorph===!1&&N.morphTexture!==null||Ae.envMap!==we||W.fog===!0&&Ae.fog!==oe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==$.numPlanes||Ae.numIntersection!==$.numIntersection)||Ae.vertexAlphas!==Ve||Ae.vertexTangents!==M||Ae.morphTargets!==E||Ae.morphNormals!==J||Ae.morphColors!==Ce||Ae.toneMapping!==Be||Ae.morphTargetsCount!==ze)&&(Qe=!0):(Qe=!0,Ae.__version=W.version);let St=Ae.currentProgram;Qe===!0&&(St=jn(W,O,N));let fn=!1,Rt=!1,Mn=!1;const at=St.getUniforms(),Pt=Ae.uniforms;if(Oe.useProgram(St.program)&&(fn=!0,Rt=!0,Mn=!0),W.id!==x&&(x=W.id,Rt=!0),fn||_!==T){Oe.buffers.depth.getReversed()?(fe.copy(T.projectionMatrix),jf(fe),Qf(fe),at.setValue(F,"projectionMatrix",fe)):at.setValue(F,"projectionMatrix",T.projectionMatrix),at.setValue(F,"viewMatrix",T.matrixWorldInverse);const wt=at.map.cameraPosition;wt!==void 0&&wt.setValue(F,Le.setFromMatrixPosition(T.matrixWorld)),Ze.logarithmicDepthBuffer&&at.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&at.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,Rt=!0,Mn=!0)}if(N.isSkinnedMesh){at.setOptional(F,N,"bindMatrix"),at.setOptional(F,N,"bindMatrixInverse");const Ot=N.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),at.setValue(F,"boneTexture",Ot.boneTexture,R))}N.isBatchedMesh&&(at.setOptional(F,N,"batchingTexture"),at.setValue(F,"batchingTexture",N._matricesTexture,R),at.setOptional(F,N,"batchingIdTexture"),at.setValue(F,"batchingIdTexture",N._indirectTexture,R),at.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&at.setValue(F,"batchingColorTexture",N._colorsTexture,R));const Sn=G.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&pe.update(N,G,St),(Rt||Ae.receiveShadow!==N.receiveShadow)&&(Ae.receiveShadow=N.receiveShadow,at.setValue(F,"receiveShadow",N.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Pt.envMap.value=we,Pt.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(Pt.envMapIntensity.value=O.environmentIntensity),Rt&&(at.setValue(F,"toneMappingExposure",S.toneMappingExposure),Ae.needsLights&&gi(Pt,Mn),oe&&W.fog===!0&&Ee.refreshFogUniforms(Pt,oe),Ee.refreshMaterialUniforms(Pt,W,X,Z,p.state.transmissionRenderTarget[T.id]),Bs.upload(F,Ft(Ae),Pt,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Bs.upload(F,Ft(Ae),Pt,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&at.setValue(F,"center",N.center),at.setValue(F,"modelViewMatrix",N.modelViewMatrix),at.setValue(F,"normalMatrix",N.normalMatrix),at.setValue(F,"modelMatrix",N.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ot=W.uniformsGroups;for(let wt=0,hn=Ot.length;wt<hn;wt++){const Gi=Ot[wt];z.update(Gi,St),z.bind(Gi,St)}}return St}function gi(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function ei(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(T,O,G){Ne.get(T.texture).__webglTexture=O,Ne.get(T.depthTexture).__webglTexture=G;const W=Ne.get(T);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){const G=Ne.get(T);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,G=0){y=T,L=O,P=G;let W=!0,N=null,oe=!1,Se=!1;if(T){const we=Ne.get(T);if(we.__useDefaultFramebuffer!==void 0)Oe.bindFramebuffer(F.FRAMEBUFFER,null),W=!1;else if(we.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(we.__hasExternalTextures)R.rebindTextures(T,Ne.get(T.texture).__webglTexture,Ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const E=T.depthTexture;if(we.__boundDepthTexture!==E){if(E!==null&&Ne.has(E)&&(T.width!==E.image.width||T.height!==E.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Se=!0);const M=Ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(M[O])?N=M[O][G]:N=M[O],oe=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?N=Ne.get(T).__webglMultisampledFramebuffer:Array.isArray(M)?N=M[G]:N=M,C.copy(T.viewport),I.copy(T.scissor),B=T.scissorTest}else C.copy(ge).multiplyScalar(X).floor(),I.copy(De).multiplyScalar(X).floor(),B=Ye;if(Oe.bindFramebuffer(F.FRAMEBUFFER,N)&&W&&Oe.drawBuffers(T,N),Oe.viewport(C),Oe.scissor(I),Oe.setScissorTest(B),oe){const we=Ne.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,we.__webglTexture,G)}else if(Se){const we=Ne.get(T.texture),Ve=O||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,we.__webglTexture,G||0,Ve)}x=-1},this.readRenderTargetPixels=function(T,O,G,W,N,oe,Se){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Ue=Ue[Se]),Ue){Oe.bindFramebuffer(F.FRAMEBUFFER,Ue);try{const we=T.texture,Ve=we.format,M=we.type;if(!Ze.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(M)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-W&&G>=0&&G<=T.height-N&&F.readPixels(O,G,W,N,We.convert(Ve),We.convert(M),oe)}finally{const we=y!==null?Ne.get(y).__webglFramebuffer:null;Oe.bindFramebuffer(F.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(T,O,G,W,N,oe,Se){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Ue=Ue[Se]),Ue){const we=T.texture,Ve=we.format,M=we.type;if(!Ze.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(M))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-W&&G>=0&&G<=T.height-N){Oe.bindFramebuffer(F.FRAMEBUFFER,Ue);const E=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,E),F.bufferData(F.PIXEL_PACK_BUFFER,oe.byteLength,F.STREAM_READ),F.readPixels(O,G,W,N,We.convert(Ve),We.convert(M),0);const J=y!==null?Ne.get(y).__webglFramebuffer:null;Oe.bindFramebuffer(F.FRAMEBUFFER,J);const Ce=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Zf(F,Ce,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,E),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,oe),F.deleteBuffer(E),F.deleteSync(Ce),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,G=0){T.isTexture!==!0&&(Br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);const W=Math.pow(2,-G),N=Math.floor(T.image.width*W),oe=Math.floor(T.image.height*W),Se=O!==null?O.x:0,Ue=O!==null?O.y:0;R.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,G,0,0,Se,Ue,N,oe),Oe.unbindTexture()},this.copyTextureToTexture=function(T,O,G=null,W=null,N=0){T.isTexture!==!0&&(Br("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1],O=arguments[2],N=arguments[3]||0,G=null);let oe,Se,Ue,we,Ve,M,E,J,Ce;const Be=T.isCompressedTexture?T.mipmaps[N]:T.image;G!==null?(oe=G.max.x-G.min.x,Se=G.max.y-G.min.y,Ue=G.isBox3?G.max.z-G.min.z:1,we=G.min.x,Ve=G.min.y,M=G.isBox3?G.min.z:0):(oe=Be.width,Se=Be.height,Ue=Be.depth||1,we=0,Ve=0,M=0),W!==null?(E=W.x,J=W.y,Ce=W.z):(E=0,J=0,Ce=0);const nt=We.convert(O.format),ze=We.convert(O.type);let Ae;O.isData3DTexture?(R.setTexture3D(O,0),Ae=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),Ae=F.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),Ae=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);const qt=F.getParameter(F.UNPACK_ROW_LENGTH),Qe=F.getParameter(F.UNPACK_IMAGE_HEIGHT),St=F.getParameter(F.UNPACK_SKIP_PIXELS),fn=F.getParameter(F.UNPACK_SKIP_ROWS),Rt=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Be.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Be.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,we),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ve),F.pixelStorei(F.UNPACK_SKIP_IMAGES,M);const Mn=T.isDataArrayTexture||T.isData3DTexture,at=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Pt=Ne.get(T),Sn=Ne.get(O),Ot=Ne.get(Pt.__renderTarget),wt=Ne.get(Sn.__renderTarget);Oe.bindFramebuffer(F.READ_FRAMEBUFFER,Ot.__webglFramebuffer),Oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let hn=0;hn<Ue;hn++)Mn&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.get(T).__webglTexture,N,M+hn),T.isDepthTexture?(at&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.get(O).__webglTexture,N,Ce+hn),F.blitFramebuffer(we,Ve,oe,Se,E,J,oe,Se,F.DEPTH_BUFFER_BIT,F.NEAREST)):at?F.copyTexSubImage3D(Ae,N,E,J,Ce+hn,we,Ve,oe,Se):F.copyTexSubImage2D(Ae,N,E,J,Ce+hn,we,Ve,oe,Se);Oe.bindFramebuffer(F.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else at?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Ae,N,E,J,Ce,oe,Se,Ue,nt,ze,Be.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Ae,N,E,J,Ce,oe,Se,Ue,nt,Be.data):F.texSubImage3D(Ae,N,E,J,Ce,oe,Se,Ue,nt,ze,Be):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,E,J,oe,Se,nt,ze,Be.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,E,J,Be.width,Be.height,nt,Be.data):F.texSubImage2D(F.TEXTURE_2D,N,E,J,oe,Se,nt,ze,Be);F.pixelStorei(F.UNPACK_ROW_LENGTH,qt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Qe),F.pixelStorei(F.UNPACK_SKIP_PIXELS,St),F.pixelStorei(F.UNPACK_SKIP_ROWS,fn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Rt),N===0&&O.generateMipmaps&&F.generateMipmap(Ae),Oe.unbindTexture()},this.copyTextureToTexture3D=function(T,O,G=null,W=null,N=0){return T.isTexture!==!0&&(Br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,T=arguments[2],O=arguments[3],N=arguments[4]||0),Br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,G,W,N)},this.initRenderTarget=function(T){Ne.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),Oe.unbindTexture()},this.resetState=function(){L=0,P=0,y=null,Oe.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}class cg extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ug extends Zt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=cn,u=cn,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ii extends Gt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const nr=new lt,_c=new lt,Es=[],xc=new Fi,fg=new lt,Nr=new kt,Fr=new pi;class Bu extends kt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,fg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,nr),xc.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(xc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,nr),Fr.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(i),e.ray.intersectsSphere(Fr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,nr),_c.multiplyMatrices(i,nr),Nr.matrixWorld=_c,Nr.raycast(e,Es);for(let o=0,a=Es.length;o<a;o++){const l=Es[o];l.instanceId=s,l.object=this,t.push(l)}Es.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ug(new Float32Array(r*this.count),r,this.count,il,zn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ku extends Oi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const qs=new D,Ys=new D,yc=new lt,Or=new to,Ts=new pi,ko=new D,Mc=new D;class hg extends Dt{constructor(e=new It,t=new ku){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)qs.fromBufferAttribute(t,r-1),Ys.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=qs.distanceTo(Ys);e.setAttribute("lineDistance",new mt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ts.copy(i.boundingSphere),Ts.applyMatrix4(r),Ts.radius+=s,e.ray.intersectsSphere(Ts)===!1)return;yc.copy(r).invert(),Or.copy(e.ray).applyMatrix4(yc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=c){const p=u.getX(v),A=u.getX(v+1),w=ws(this,e,Or,l,p,A);w&&t.push(w)}if(this.isLineLoop){const v=u.getX(m-1),g=u.getX(d),p=ws(this,e,Or,l,v,g);p&&t.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=c){const p=ws(this,e,Or,l,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=ws(this,e,Or,l,m-1,d);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ws(n,e,t,i,r,s){const o=n.geometry.attributes.position;if(qs.fromBufferAttribute(o,r),Ys.fromBufferAttribute(o,s),t.distanceSqToSegment(qs,Ys,ko,Mc)>i)return;ko.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ko);if(!(l<e.near||l>e.far))return{distance:l,point:Mc.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Sc=new D,bc=new D;class dg extends hg{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Sc.fromBufferAttribute(t,r),bc.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Sc.distanceTo(bc);e.setAttribute("lineDistance",new mt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Xa extends Oi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ec=new lt,qa=new to,As=new pi,Cs=new D;class Tc extends Dt{constructor(e=new It,t=new Xa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),As.copy(i.boundingSphere),As.applyMatrix4(r),As.radius+=s,e.ray.intersectsSphere(As)===!1)return;Ec.copy(r).invert(),qa.copy(e.ray).applyMatrix4(Ec);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=h,v=d;m<v;m++){const g=c.getX(m);Cs.fromBufferAttribute(f,g),wc(Cs,g,l,r,e,t,this)}}else{const h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=h,v=d;m<v;m++)Cs.fromBufferAttribute(f,m),wc(Cs,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function wc(n,e,t,i,r,s,o){const a=qa.distanceSqToPoint(n);if(a<t){const l=new D;qa.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class cl extends Zt{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],h=i[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ie:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new D,r=[],s=[],o=[],a=new D,l=new lt;for(let d=0;d<=e;d++){const m=d/e;r[d]=this.getTangentAt(m,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Wt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Wt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ul extends Fn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ie){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class pg extends ul{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function fl(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,r(o,a,h,d)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Rs=new D,Go=new fl,Vo=new fl,Ho=new fl;class mg extends Fn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Rs.subVectors(r[0],r[1]).add(r[0]),c=Rs);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Rs.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Rs),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Go.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,v,g),Vo.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,v,g),Ho.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(Go.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Vo.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Ho.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(Go.calc(l),Vo.calc(l),Ho.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ac(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function gg(n,e){const t=1-n;return t*t*e}function vg(n,e){return 2*(1-n)*n*e}function _g(n,e){return n*n*e}function Hr(n,e,t,i){return gg(n,e)+vg(n,t)+_g(n,i)}function xg(n,e){const t=1-n;return t*t*t*e}function yg(n,e){const t=1-n;return 3*t*t*n*e}function Mg(n,e){return 3*(1-n)*n*n*e}function Sg(n,e){return n*n*n*e}function Wr(n,e,t,i,r){return xg(n,e)+yg(n,t)+Mg(n,i)+Sg(n,r)}class Gu extends Fn{constructor(e=new Ie,t=new Ie,i=new Ie,r=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ie){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Wr(e,r.x,s.x,o.x,a.x),Wr(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bg extends Fn{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Wr(e,r.x,s.x,o.x,a.x),Wr(e,r.y,s.y,o.y,a.y),Wr(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vu extends Fn{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eg extends Fn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hu extends Fn{constructor(e=new Ie,t=new Ie,i=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ie){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Hr(e,r.x,s.x,o.x),Hr(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tg extends Fn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Hr(e,r.x,s.x,o.x),Hr(e,r.y,s.y,o.y),Hr(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wu extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(Ac(a,l.x,c.x,u.x,f.x),Ac(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Ie().fromArray(r))}return this}}var Cc=Object.freeze({__proto__:null,ArcCurve:pg,CatmullRomCurve3:mg,CubicBezierCurve:Gu,CubicBezierCurve3:bg,EllipseCurve:ul,LineCurve:Vu,LineCurve3:Eg,QuadraticBezierCurve:Hu,QuadraticBezierCurve3:Tg,SplineCurve:Wu});class wg extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Cc[r.type]().fromJSON(r))}return this}}class Ag extends wg{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Vu(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Hu(this.currentPoint.clone(),new Ie(e,t),new Ie(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Gu(this.currentPoint.clone(),new Ie(e,t),new Ie(i,r),new Ie(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Wu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new ul(e,t,i,r,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class hl extends It{constructor(e=[new Ie(0,-.5),new Ie(.5,0),new Ie(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Wt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,f=new D,h=new Ie,d=new D,m=new D,v=new D;let g=0,p=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:g=e[A+1].x-e[A].x,p=e[A+1].y-e[A].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[A+1].x-e[A].x,p=e[A+1].y-e[A].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let A=0;A<=t;A++){const w=i+A*u*r,S=Math.sin(w),U=Math.cos(w);for(let L=0;L<=e.length-1;L++){f.x=e[L].x*S,f.y=e[L].y,f.z=e[L].x*U,o.push(f.x,f.y,f.z),h.x=A/t,h.y=L/(e.length-1),a.push(h.x,h.y);const P=l[3*L+0]*S,y=l[3*L+1],x=l[3*L+0]*U;c.push(P,y,x)}}for(let A=0;A<t;A++)for(let w=0;w<e.length-1;w++){const S=w+A*e.length,U=S,L=S+e.length,P=S+e.length+1,y=S+1;s.push(U,L,y),s.push(P,y,L)}this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("uv",new mt(a,2)),this.setAttribute("normal",new mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.points,e.segments,e.phiStart,e.phiLength)}}class Qr extends hl{constructor(e=1,t=1,i=4,r=8){const s=new Ag;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new Qr(e.radius,e.length,e.capSegments,e.radialSegments)}}class es extends It{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],d=[];let m=0;const v=[],g=i/2;let p=0;A(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new mt(f,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(d,2));function A(){const S=new D,U=new D;let L=0;const P=(t-e)/i;for(let y=0;y<=s;y++){const x=[],_=y/s,C=_*(t-e)+e;for(let I=0;I<=r;I++){const B=I/r,q=B*l+a,V=Math.sin(q),H=Math.cos(q);U.x=C*V,U.y=-_*i+g,U.z=C*H,f.push(U.x,U.y,U.z),S.set(V,P,H).normalize(),h.push(S.x,S.y,S.z),d.push(B,1-_),x.push(m++)}v.push(x)}for(let y=0;y<r;y++)for(let x=0;x<s;x++){const _=v[x][y],C=v[x+1][y],I=v[x+1][y+1],B=v[x][y+1];(e>0||x!==0)&&(u.push(_,C,B),L+=3),(t>0||x!==s-1)&&(u.push(C,I,B),L+=3)}c.addGroup(p,L,0),p+=L}function w(S){const U=m,L=new Ie,P=new D;let y=0;const x=S===!0?e:t,_=S===!0?1:-1;for(let I=1;I<=r;I++)f.push(0,g*_,0),h.push(0,_,0),d.push(.5,.5),m++;const C=m;for(let I=0;I<=r;I++){const q=I/r*l+a,V=Math.cos(q),H=Math.sin(q);P.x=x*H,P.y=g*_,P.z=x*V,f.push(P.x,P.y,P.z),h.push(0,_,0),L.x=V*.5+.5,L.y=H*.5*_+.5,d.push(L.x,L.y),m++}for(let I=0;I<r;I++){const B=U+I,q=C+I;S===!0?u.push(q,q+1,B):u.push(q+1,q,B),y+=3}c.addGroup(p,y,S===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qr extends es{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new qr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class dl extends It{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(s.slice(),3)),this.setAttribute("uv",new mt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(A){const w=new D,S=new D,U=new D;for(let L=0;L<t.length;L+=3)d(t[L+0],w),d(t[L+1],S),d(t[L+2],U),l(w,S,U,A)}function l(A,w,S,U){const L=U+1,P=[];for(let y=0;y<=L;y++){P[y]=[];const x=A.clone().lerp(S,y/L),_=w.clone().lerp(S,y/L),C=L-y;for(let I=0;I<=C;I++)I===0&&y===L?P[y][I]=x:P[y][I]=x.clone().lerp(_,I/C)}for(let y=0;y<L;y++)for(let x=0;x<2*(L-y)-1;x++){const _=Math.floor(x/2);x%2===0?(h(P[y][_+1]),h(P[y+1][_]),h(P[y][_])):(h(P[y][_+1]),h(P[y+1][_+1]),h(P[y+1][_]))}}function c(A){const w=new D;for(let S=0;S<s.length;S+=3)w.x=s[S+0],w.y=s[S+1],w.z=s[S+2],w.normalize().multiplyScalar(A),s[S+0]=w.x,s[S+1]=w.y,s[S+2]=w.z}function u(){const A=new D;for(let w=0;w<s.length;w+=3){A.x=s[w+0],A.y=s[w+1],A.z=s[w+2];const S=g(A)/2/Math.PI+.5,U=p(A)/Math.PI+.5;o.push(S,1-U)}m(),f()}function f(){for(let A=0;A<o.length;A+=6){const w=o[A+0],S=o[A+2],U=o[A+4],L=Math.max(w,S,U),P=Math.min(w,S,U);L>.9&&P<.1&&(w<.2&&(o[A+0]+=1),S<.2&&(o[A+2]+=1),U<.2&&(o[A+4]+=1))}}function h(A){s.push(A.x,A.y,A.z)}function d(A,w){const S=A*3;w.x=e[S+0],w.y=e[S+1],w.z=e[S+2]}function m(){const A=new D,w=new D,S=new D,U=new D,L=new Ie,P=new Ie,y=new Ie;for(let x=0,_=0;x<s.length;x+=9,_+=6){A.set(s[x+0],s[x+1],s[x+2]),w.set(s[x+3],s[x+4],s[x+5]),S.set(s[x+6],s[x+7],s[x+8]),L.set(o[_+0],o[_+1]),P.set(o[_+2],o[_+3]),y.set(o[_+4],o[_+5]),U.copy(A).add(w).add(S).divideScalar(3);const C=g(U);v(L,_+0,A,C),v(P,_+2,w,C),v(y,_+4,S,C)}}function v(A,w,S,U){U<0&&A.x===1&&(o[w]=A.x-1),S.x===0&&S.z===0&&(o[w]=U/2/Math.PI+.5)}function g(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dl(e.vertices,e.indices,e.radius,e.details)}}class pl extends dl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pl(e.radius,e.detail)}}class $s extends It{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let f=e;const h=(t-e)/r,d=new D,m=new Ie;for(let v=0;v<=r;v++){for(let g=0;g<=i;g++){const p=s+g/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}f+=h}for(let v=0;v<r;v++){const g=v*(i+1);for(let p=0;p<i;p++){const A=p+g,w=A,S=A+i+1,U=A+i+2,L=A+1;a.push(w,S,L),a.push(S,U,L)}}this.setIndex(a),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class _n extends It{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new D,h=new D,d=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){const A=[],w=p/i;let S=0;p===0&&o===0?S=.5/t:p===i&&l===Math.PI&&(S=-.5/t);for(let U=0;U<=t;U++){const L=U/t;f.x=-e*Math.cos(r+L*s)*Math.sin(o+w*a),f.y=e*Math.cos(o+w*a),f.z=e*Math.sin(r+L*s)*Math.sin(o+w*a),m.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),g.push(L+S,1-w),A.push(c++)}u.push(A)}for(let p=0;p<i;p++)for(let A=0;A<t;A++){const w=u[p][A+1],S=u[p][A],U=u[p+1][A],L=u[p+1][A+1];(p!==0||o>0)&&d.push(w,S,L),(p!==i-1||l<Math.PI)&&d.push(S,U,L)}this.setIndex(d),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Yr extends It{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],u=new D,f=new D,h=new D;for(let d=0;d<=i;d++)for(let m=0;m<=r;m++){const v=m/r*s,g=d/i*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(m/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=r;m++){const v=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,A=(r+1)*d+m;o.push(v,g,A),o.push(g,p,A)}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ks extends Oi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mu,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xu extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Cg extends Xu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Wo=new lt,Rc=new D,Pc=new D;class Rg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new no,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Rc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rc),Pc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pc),t.updateMatrixWorld(),Wo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Pg extends Rg{constructor(){super(new Iu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lg extends Xu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new Pg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Lc=new lt;class Dg{constructor(e,t,i=0,r=1/0){this.ray=new to(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new al,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lc),this}intersectObject(e,t=!0,i=[]){return Ya(e,this,i,t),i.sort(Dc),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Ya(e[r],this,i,t);return i.sort(Dc),i}}function Dc(n,e){return n.distance-e.distance}function Ya(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Ya(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ja}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ja);const Xo=12e3,Ig=.05,Ug=28e4,qu=.4,$r=38e3,Ps=1700,ro=28,Yu=14,Ic=95,$u=260,zg=1e3/(6.5*60),Ng={pause:0,slow:.25,normal:1,fast:3},Ls="universe-maker-save",ee={bodies:600,particles:2200,galaxyPoints:2400,sky:1800,deep:1800,people:300,buildings:200,trees:400,rocks:300,plants:200,volcanoes:20,animals:140,fossils:80,roads:160,cars:120,motos:40,trucks:16,fires:40,planes:40,boats:36,stations:12,moonbases:24,astronauts:40,civRockets:8,escapes:48,tornados:4,clouds:18,debris:110,ufos:12,rails:80,trains:16,helis:16,wormholes:16},Js=[{name:"Red dwarf",color:[1,.38,.28],mass:90,radius:3.2,cutoff:540},{name:"Yellow sun",color:[1,.88,.38],mass:220,radius:5.2,cutoff:780},{name:"Blue giant",color:[.45,.72,1],mass:520,radius:9.4,cutoff:1100}],Ks=[{name:"Rocky",color:[.75,.46,.3],mass:2.4,radius:2.35,cutoff:78,rings:0},{name:"Ocean",color:[.16,.48,.95],mass:3.2,radius:2.75,cutoff:88,rings:0},{name:"Gas giant",color:[.95,.74,.38],mass:24,radius:6.3,cutoff:160,rings:1},{name:"Ice",color:[.8,.94,1],mass:2.7,radius:2.55,cutoff:82,rings:0}];function pt(n,e,t){return Math.max(e,Math.min(t,n))}function so(n){return pt(n*.12,.18,.46)}function Uc(n,e,t,i,r){const o=/iPad|iPhone|iPod/.test(n||"")||e==="MacIntel"&&(t||0)>1?1.25:1.5;let a=Math.min(Math.max(i||1,.75),o);return r>=1&&(a=Math.min(a,1)),r>=2&&(a=Math.min(a,.8)),Math.max(.7,Math.round(a*100)/100)}function $a(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function Fg(n){return n.kind==="star"?0:n.kind==="planet"?1+(n.variant|0):n.kind==="moon"?5:n.kind==="blackhole"?7:n.kind==="galaxy"?8:6}function Og(){let n=null,e=null,t=!1;const i={};function r(){if(n)return!0;const c=window.AudioContext||window.webkitAudioContext;if(!c)return!1;try{return n=new c,e=n.createGain(),e.gain.value=.18,e.connect(n.destination),!0}catch{return!1}}function s(){n&&n.state==="suspended"&&n.resume().catch(()=>{})}function o(c,u){const f=performance.now();return i[c]&&f-i[c]<u?!1:(i[c]=f,!0)}function a(c,u,f,h,d){if(!(!r()||t||!n)){s();try{const m=n.currentTime,v=n.createOscillator(),g=n.createGain();v.type=f||"sine",v.frequency.setValueAtTime(Math.max(40,c),m),d&&v.frequency.exponentialRampToValueAtTime(Math.max(40,d),m+u),g.gain.setValueAtTime(h,m),g.gain.exponentialRampToValueAtTime(8e-4,m+u),v.connect(g),g.connect(e),v.start(m),v.stop(m+u+.02)}catch{}}}function l(c,u){if(!(!r()||t||!n)){s();try{const f=Math.floor(n.sampleRate*c),h=n.createBuffer(1,f,n.sampleRate),d=h.getChannelData(0);for(let p=0;p<f;p++)d[p]=(Math.random()*2-1)*(1-p/f);const m=n.createBufferSource();m.buffer=h;const v=n.createGain(),g=n.createBiquadFilter();g.type="lowpass",g.frequency.value=900,v.gain.value=u,m.connect(g),g.connect(v),v.connect(e),m.start()}catch{}}}return{ensure:r,resume:s,muted(){return t},setMuted(c){t=!!c,e&&(e.gain.value=t?0:.18)},toggle(){return this.setMuted(!t),t},tap(){o("tap",40)&&a(640,.08,"triangle",.12,880)},bang(){o("bang",200)&&(l(.45,.35),a(180,.5,"sawtooth",.08,90),a(520,.35,"sine",.1,760))},crash(){o("crash",90)&&(l(.18,.22),a(220,.16,"square",.05,80))},boom(){o("boom",250)&&(l(.4,.3),a(90,.55,"sine",.12,40))},level(){o("level",380)&&(a(523,.1,"triangle",.1,659),a(784,.14,"sine",.08))},milestone(){o("mile",500)&&(a(523,.12,"triangle",.1),a(659,.12,"triangle",.09),a(784,.18,"sine",.1))},siren(){o("siren",420)&&a(740,.12,"square",.04,480)},whoosh(){o("whoosh",200)&&(l(.2,.12),a(300,.2,"sine",.06,700))}}}function Bg(n){return{id:n,gen:1,alive:!1,doomed:!1,kind:"",variant:0,px:0,py:0,pz:0,vx:0,vy:0,vz:0,mass:1,radius:1,vis:1,cr:1,cutoff:0,rings:0,color:[1,1,1],q:new Kn,spin:.4,parent:-1,parentGen:0,keepOrbit:!1,orbitR:10,orbitAngle:0,ux:1,uy:0,uz:0,wx:0,wy:0,wz:1,wasActive:!1,hab:0,lifeAcc:0,dinoSeeded:0,boatSeeded:0,surf:.25,seed:1,galaxyN:0,lit:0,age:0,swirl:0,swirlTarget:-1,swirlGen:0,anchored:!1,loose:!1,settle:0,pair:-1,pairGen:0,portalSkip:-1,portalT:0,trail:null,trailI:0,localStars:null}}function kg(n){n.bodies=[],n.free=[],n.attractors=[],n.counts={};for(let e=0;e<ee.bodies;e++)n.bodies.push(Bg(e)),n.free.push(ee.bodies-1-e)}function Ju(n){return n==="star"||n==="blackhole"||n==="planet"||n==="galaxy"}function Et(n,e,t){const i=n.bodies[e];return!i||!i.alive||i.gen!==t?null:i}function ml(n,e){return!e||e.parent<0?null:Et(n,e.parent,e.parentGen)}function gl(n,e){if(!e||!e.alive)return;e.alive=!1,e.gen+=1,e.doomed=!1,e.localStars=null,n.counts[e.kind]=Math.max(0,(n.counts[e.kind]||1)-1);const t=n.attractors.indexOf(e);t>=0&&n.attractors.splice(t,1),n.free.push(e.id)}function zc(n){let e=null;for(let t=0;t<n.bodies.length;t++){const i=n.bodies[t];i.alive&&i.kind==="debris"&&(!e||i.age>e.age)&&(e=i)}e&&gl(n,e)}function Ri(n,e){!e||!e.alive||((e.kind==="planet"||e.kind==="moon")&&n.onEvacuate&&n.onEvacuate(e),gl(n,e))}function Gs(n,e,t,i,r=-1){let s=null,o=1/0;for(let a=0;a<n.attractors.length;a++){const l=n.attractors[a];if(!l.alive||l.id===r)continue;const c=e-l.px,u=t-l.py,f=i-l.pz,h=c*c+u*u+f*f,d=l.cutoff||0;d>0&&h<d*d&&h<o&&(o=h,s=l)}return s}function Vs(n,e){let t=n.px-e.px,i=n.py-e.py,r=n.pz-e.pz,s=Math.hypot(t,i,r);const o=e.radius+n.radius+1.4;s<o&&(s=o),s<.5&&(s=.5),n.ux=t/(Math.hypot(t,i,r)||1),n.uy=i/(Math.hypot(t,i,r)||1),n.uz=r/(Math.hypot(t,i,r)||1),Number.isFinite(n.ux)||(n.ux=1,n.uy=0,n.uz=0);let a=-n.uz,l=0,c=n.ux,u=Math.hypot(a,l,c);u<.2&&(a=0,l=-n.uz,c=n.uy,u=Math.hypot(a,l,c)||1),n.wx=a/u,n.wy=l/u,n.wz=c/u,n.orbitR=s,n.orbitAngle=0,n.keepOrbit=!0,n.parent=e.id,n.parentGen=e.gen,n.px=e.px+n.ux*s,n.py=e.py+n.uy*s,n.pz=e.pz+n.uz*s;const f=Math.sqrt(ro*e.mass/s);n.vx=e.vx+n.wx*f,n.vy=e.vy+n.wy*f,n.vz=e.vz+n.wz*f}function Ku(n,e){return n==="star"?Js[e]||Js[1]:n==="planet"?Ks[e]||Ks[0]:n==="moon"?{mass:.42,radius:.78,cutoff:0,color:[.74,.75,.8],rings:0}:n==="asteroid"?{mass:.06,radius:.42,cutoff:0,color:[.58,.5,.42],rings:0}:n==="comet"?{mass:.045,radius:.34,cutoff:0,color:[.75,.92,1],rings:0}:n==="nebula"?{mass:0,radius:1,cutoff:0,color:[.7,.45,1],rings:0}:n==="wormhole"?{mass:0,radius:1.7,cutoff:0,color:[.45,.9,1],rings:0}:n==="galaxy"?{mass:1700,radius:8,cutoff:1500,color:[1,.86,.55],rings:0}:n==="blackhole"?{mass:760,radius:2.3,cutoff:980,color:[.05,0,.08],rings:0}:{mass:.04,radius:.24,cutoff:0,color:[.62,.52,.42],rings:0}}function Ui(n,e){if(n.free.length===0&&zc(n),n.free.length===0)return null;const t=e.kind||"debris";t==="debris"&&(n.counts.debris||0)>=ee.debris&&zc(n);const i=n.free.pop(),r=n.bodies[i],s=Ku(t,e.variant|0);r.alive=!0,r.doomed=!1,r.kind=t,r.variant=e.variant|0,r.px=e.x||0,r.py=e.y||0,r.pz=e.z||0,r.vx=e.vx||0,r.vy=e.vy||0,r.vz=e.vz||0,r.mass=e.mass||s.mass||.1,r.radius=e.radius||s.radius||.4,r.vis=r.radius,r.cr=r.radius,r.cutoff=s.cutoff||0,r.rings=s.rings||0;const o=e.color||s.color||[1,1,1];if(r.color[0]=o[0],r.color[1]=o[1],r.color[2]=o[2],r.q.identity(),r.spin=.25+Math.random()*.6,r.parent=-1,r.parentGen=0,r.keepOrbit=!1,r.wasActive=!1,r.hab=0,r.lifeAcc=0,r.dinoSeeded=0,r.boatSeeded=0,r.surf=so(r.radius),r.seed=Math.random()*1e9|0,r.galaxyN=0,r.lit=0,r.age=0,r.swirl=0,r.swirlTarget=-1,r.localStars=null,r.trail=null,r.anchored=!1,r.loose=!1,r.settle=0,r.pair=-1,r.pairGen=0,r.portalSkip=-1,r.portalT=0,t==="wormhole"&&(r.anchored=!0,r.radius=1.7,r.vis=2.5,r.cr=0,r.mass=0,r.cutoff=0),t==="nebula")r.vis=28+Math.random()*18,r.cr=0,r.radius=2,r.color[0]=.45+Math.random()*.5,r.color[1]=.3+Math.random()*.4,r.color[2]=.8;else if(t==="galaxy"){const l=ee.galaxyPoints-(n.galaxyPointsUsed||0);r.galaxyN=Math.max(0,Math.min(160,l)),n.galaxyPointsUsed=(n.galaxyPointsUsed||0)+r.galaxyN,r.vis=78,r.cr=7,r.spin=.12}else t==="comet"?(r.trail=new Float32Array(16*3),r.trailI=0,r.vis=r.radius*1.4):t==="star"?(r.vis=r.radius*1.7,r.spin=.15):t==="blackhole"&&(r.vis=r.radius*3.2,r.spin=.8);n.counts[t]=(n.counts[t]||0)+1,Ju(t)&&n.attractors.push(r),t==="star"&&(n.made.stars+=1),t==="planet"&&(n.made.planets+=1),t==="galaxy"&&(n.made.galaxies+=1);const a=t==="star"||t==="planet"||t==="blackhole"||t==="galaxy";if(t==="moon"){const l=Gs(n,r.px,r.py,r.pz,r.id);l&&Vs(r,l)}else if(n.orbits&&e.orbit!==!1&&!a&&t!=="nebula"&&t!=="wormhole"){const l=Gs(n,r.px,r.py,r.pz,r.id);l&&(Vs(r,l),e.keepVel&&(r.vx+=e.vx||0,r.vy+=e.vy||0,r.vz+=e.vz||0,r.keepOrbit=!1))}else if(n.orbits&&e.orbit!==!1&&t==="planet"){const l=Gs(n,r.px,r.py,r.pz,r.id);l&&(Vs(r,l),e.keepVel&&(r.vx+=e.vx||0,r.vy+=e.vy||0,r.vz+=e.vz||0,r.keepOrbit=!1,r.loose=!0))}else if(!n.orbits&&a){const l=Math.hypot(r.vx,r.vy,r.vz)>2||!!e.keepVel;r.keepOrbit=!1,l?(r.loose=!0,r.anchored=!1):(r.anchored=!0,r.loose=!1,r.vx=0,r.vy=0,r.vz=0)}return e.seedLife!==!1&&t==="planet"&&n.onPlanet&&n.onPlanet(r),r}function Nc(n,e,t){const i=ml(n,e);if(!i)return e.keepOrbit=!1,!1;const r=Math.max(.8,e.orbitR),s=Math.sqrt(ro*i.mass/(r*r*r));e.orbitAngle+=s*t;const o=Math.cos(e.orbitAngle),a=Math.sin(e.orbitAngle);e.px=i.px+(e.ux*o+e.wx*a)*r,e.py=i.py+(e.uy*o+e.wy*a)*r,e.pz=i.pz+(e.uz*o+e.wz*a)*r;const l=s*r;return e.vx=i.vx+(-e.ux*a+e.wx*o)*l,e.vy=i.vy+(-e.uy*a+e.wy*o)*l,e.vz=i.vz+(-e.uz*a+e.wz*o)*l,!0}function Gg(n,e){const t=ml(n,e);if(!t)return!1;const i=e.px-t.px,r=e.py-t.py,s=e.pz-t.pz,o=Math.hypot(i,r,s);if(o<.6)return!1;e.ux=i/o,e.uy=r/o,e.uz=s/o;let a=e.vx-t.vx,l=e.vy-t.vy,c=e.vz-t.vz;const u=a*e.ux+l*e.uy+c*e.uz;a-=e.ux*u,l-=e.uy*u,c-=e.uz*u;const f=Math.hypot(a,l,c);if(f<.05){e.wx=-e.uz,e.wy=0,e.wz=e.ux;const h=Math.hypot(e.wx,e.wy,e.wz)||1;e.wx/=h,e.wy/=h,e.wz/=h}else e.wx=a/f,e.wy=l/f,e.wz=c/f;return e.orbitR=o,e.orbitAngle=0,e.parent=t.id,e.parentGen=t.gen,!0}function qo(n,e){n.px+=n.vx*e,n.py+=n.vy*e,n.pz+=n.vz*e}function Zu(n,e){const t=Math.hypot(n.vx,n.vy,n.vz);if(t>e){const i=e/t;n.vx*=i,n.vy*=i,n.vz*=i}return!Number.isFinite(n.px)||!Number.isFinite(n.vx)?(n.vx=0,n.vy=0,n.vz=0,Number.isFinite(n.px)||(n.px=0,n.py=0,n.pz=0),!1):!0}function Vg(n,e,t){let i=0,r=0,s=0;for(let o=0;o<n.attractors.length;o++){const a=n.attractors[o];if(a===e||!a.alive)continue;const l=a.px-e.px,c=a.py-e.py,u=a.pz-e.pz,f=l*l+c*c+u*u,h=a.cutoff||0;if(f>h*h||f<1e-4)continue;const d=Math.sqrt(f);let m=ro*a.mass/(f+Yu);a.kind==="blackhole"&&(m*=1.35);const v=a.kind==="blackhole"?Ic*1.6:Ic;m>v&&(m=v),i+=l/d*m,r+=c/d*m,s+=u/d*m}if(e.vx+=i*t,e.vy+=r*t,e.vz+=s*t,e.keepOrbit){const o=ml(n,e);if(o){let a=e.px-o.px,l=e.py-o.py,c=e.pz-o.pz;const u=Math.hypot(a,l,c)||1;a/=u,l/=u,c/=u;const h=((e.vx-o.vx)*a+(e.vy-o.vy)*l+(e.vz-o.vz)*c)*(1-Math.exp(-.45*t));e.vx-=a*h,e.vy-=l*h,e.vz-=c*h}}Zu(e,$u)||(n.exploded=!0),e.px+=e.vx*t,e.py+=e.vy*t,e.pz+=e.vz*t}function Yo(n,e){const t=n.spin*e*.5;Fc.set(0,Math.sin(t),0,Math.cos(t)),n.q.multiply(Fc)}const Fc=new Kn;function ju(n,e){const t=n.cam.target.x-e.px,i=n.cam.target.y-e.py,r=n.cam.target.z-e.pz;if(t*t+i*i+r*r<Ps*Ps)return!0;const s=n.rocket;if(s&&s.alive){const o=s.px-e.px,a=s.py-e.py,l=s.pz-e.pz;if(o*o+a*a+l*l<Ps*Ps)return!0}return!1}function Hg(n,e,t){const i=n.bodies[e.swirlTarget];if(!i||!i.alive||i.gen!==e.swirlGen){e.swirl=0;return}let r=e.px-i.px,s=e.py-i.py,o=e.pz-i.pz;const a=Math.hypot(r,s,o)||.001;r/=a,s/=a,o/=a;const l=-o,c=r,u=10+(1.2-Math.min(e.swirl,1.2))*16;e.vx=i.vx-r*u+l*14,e.vy=i.vy-s*u,e.vz=i.vz-o*u+c*14,e.px+=e.vx*t,e.py+=e.vy*t,e.pz+=e.vz*t,e.swirl-=t,(Math.hypot(e.px-i.px,e.py-i.py,e.pz-i.pz)<i.radius*1.35||e.swirl<=0)&&(i.mass+=e.mass*.35,e.kind==="planet"&&n.onEvacuate&&n.onEvacuate(e),n.burst&&n.burst({x:e.px,y:e.py,z:e.pz,n:24,speed:6,life:.6,size:6,color:[.7,.4,1]}),gl(n,e))}function Oc(n){if(!n.trail)return;const e=n.trailI%16*3;n.trail[e]=n.px,n.trail[e+1]=n.py,n.trail[e+2]=n.pz,n.trailI+=1}function Wg(n,e){if(n.injectError)throw n.injectError=!1,new Error("injected");if(e<=0)return;const t=n.bodies;for(let i=0;i<2;i++)for(let r=0;r<t.length;r++){const s=t[r];if(!s.alive)continue;if(s.age+=e,(r&63)===(n.frames&63)&&s.q.normalize(),!n.orbits&&s.anchored&&s.swirl>0&&(s.swirl=0),s.swirl>0){i===0&&(n.orbits||!s.anchored)&&Hg(n,s,e);continue}if(!n.orbits&&s.anchored){i===0&&(s.vx=0,s.vy=0,s.vz=0,s.portalT>0&&(s.portalT-=e),Yo(s,e));continue}if(!n.orbits&&s.kind==="moon"){i===1&&(Nc(n,s,e)||qo(s,e),Yo(s,e),Oc(s));continue}const o=ju(n,s),a=!o&&s.keepOrbit;i===0&&a||i===1&&!a||(a?(s.wasActive&&Gg(n,s),Nc(n,s,e)||qo(s,e)):o?Vg(n,s,e):(qo(s,e),Zu(s,$u)||(n.exploded=!0)),Yo(s,e),Oc(s),i===0&&s.loose&&!n.orbits&&Xg(s,e),i===0&&s.portalT>0&&(s.portalT-=e),i===0&&!s.anchored&&s.kind!=="wormhole"&&s.kind!=="moon"&&Qu(n,s),s.wasActive=o)}qg(n,e)}function Xg(n,e){if(!(n.kind==="star"||n.kind==="planet"||n.kind==="blackhole"||n.kind==="galaxy"))return;Math.hypot(n.vx,n.vy,n.vz)<1.4?n.settle+=e:n.settle=0,n.settle>.5&&(n.anchored=!0,n.loose=!1,n.keepOrbit=!1,n.vx=0,n.vy=0,n.vz=0,n.settle=0,n.swirl=0)}function Qu(n,e){if(!e||e.portalT>0)return!1;let t=null,i=1e9;for(let d=0;d<n.bodies.length;d++){const m=n.bodies[d];if(!m.alive||m.kind!=="wormhole"||m.pair<0||e.portalSkip===m.id)continue;const v=Math.hypot(e.px-m.px,e.py-m.py,e.pz-m.pz);v<(m.radius||1.7)*1.45&&v<i&&(t=m,i=v)}if(!t)return!1;const r=Et(n,t.pair,t.pairGen);if(!r)return!1;let s=e.vx||0,o=e.vy||0,a=e.vz||0,l=Math.hypot(s,o,a);l<.35&&(s=0,o=.6,a=1,l=Math.hypot(s,o,a));const c=s/l,u=o/l,f=a/l,h=(r.radius||1.7)*2.6;return e.px=r.px+c*h,e.py=r.py+u*h,e.pz=r.pz+f*h,e.portalSkip=r.id,e.portalT=.65,n.burst&&n.burst({x:t.px,y:t.py,z:t.pz,n:18,speed:4,life:.45,size:5,rainbow:!0}),n.burst&&n.burst({x:r.px,y:r.py,z:r.pz,n:18,speed:4,life:.45,size:5,rainbow:!0}),n.audio&&n.audio.whoosh(),!0}function Bc(n,e){const t=!!e;if(t!==!!n.orbits){if(n.orbits=t,!t){for(let i=0;i<n.bodies.length;i++){const r=n.bodies[i];r.alive&&(r.kind==="star"||r.kind==="planet"||r.kind==="blackhole"||r.kind==="galaxy")&&(r.anchored=!0,r.loose=!1,r.keepOrbit=!1,r.swirl=0,r.vx=0,r.vy=0,r.vz=0)}n.say&&n.say("Orbits off. Worlds stay put!");return}for(let i=0;i<n.bodies.length;i++){const r=n.bodies[i];if(r.alive)if(r.kind==="planet"||r.kind==="moon"){const s=Gs(n,r.px,r.py,r.pz,r.id);s&&Vs(r,s),r.anchored=!1,r.loose=!1}else(r.kind==="star"||r.kind==="blackhole"||r.kind==="galaxy")&&(r.anchored=!1,r.loose=!1)}n.say&&n.say("Orbits on!")}}function qg(n,e){const t=n.rocket;if(!t||!t.alive)return;let i=0,r=0,s=0;for(let g=0;g<n.attractors.length;g++){const p=n.attractors[g];if(!p.alive)continue;const A=p.px-t.px,w=p.py-t.py,S=p.pz-t.pz,U=A*A+w*w+S*S;if(U>(p.cutoff||0)**2||U<1)continue;const L=Math.sqrt(U);let P=ro*p.mass/(U+Yu);P>40&&(P=40),i+=A/L*P,r+=w/L*P,s+=S/L*P}const o=Math.cos(t.pitch),a=Math.sin(t.yaw)*o,l=Math.sin(t.pitch),c=Math.cos(t.yaw)*o,u=t.boost||t.fly||t.thrust,f=t.boost?460:u?32:0;t.vx+=i*e+a*f*e,t.vy+=r*e+l*f*e,t.vz+=s*e+c*f*e;const h=t.boost?.04:.28,d=Math.exp(-h*e);t.vx*=d,t.vy*=d,t.vz*=d;const m=t.boost?2400:150,v=Math.hypot(t.vx,t.vy,t.vz);if(v>m){const g=m/v;t.vx*=g,t.vy*=g,t.vz*=g}t.px+=t.vx*e,t.py+=t.vy*e,t.pz+=t.vz*e,Number.isFinite(t.px)||(t.px=0,t.py=0,t.pz=0,t.vx=0,t.vy=0,t.vz=0);for(let g=0;g<n.bodies.length;g++){const p=n.bodies[g];if(!p.alive||p.cr<=0)continue;const A=t.px-p.px,w=t.py-p.py,S=t.pz-p.pz,U=Math.hypot(A,w,S),L=p.radius+.7;if(U<L&&U>.001){const P=A/U,y=w/U,x=S/U;t.px=p.px+P*(L+.05),t.py=p.py+y*(L+.05),t.pz=p.pz+x*(L+.05);const _=t.vx*P+t.vy*y+t.vz*x;_<0&&(t.vx-=P*_*1.5,t.vy-=y*_*1.5,t.vz-=x*_*1.5),n.burst&&n.burst({x:t.px,y:t.py,z:t.pz,n:10,speed:4,life:.4,size:4,color:[1,.9,.4]}),t.launchFrom!=null&&p.kind==="planet"&&p.id!==t.launchFrom&&!t.seededTown&&(t.seededTown=!0,n.onLand&&n.onLand(p));break}}t.portalT>0&&(t.portalT-=e),Qu(n,t)}function li(n,e,t,i,r,s,o){n.burst&&n.burst({x:e.px,y:e.py,z:e.pz,n:t,speed:i,life:r,size:s,color:o})}function kc(n,e,t){e.mass+=t;const i=Js[e.variant]||Js[1];e.radius=i.radius*Math.cbrt(e.mass/i.mass),e.vis=e.radius*1.7,e.cr=e.radius,(e.mass>980||e.radius>16)&&$g(n,e)}function Gc(n,e,t){e.mass+=t;const i=Ks[e.variant]||Ks[0];e.radius=i.radius*Math.cbrt(e.mass/i.mass),e.radius=pt(e.radius,1.2,14),e.vis=e.radius,e.cr=e.radius,e.surf=so(e.radius)}function Yg(n,e){n.counts[e.kind]=Math.max(0,(n.counts[e.kind]||1)-1),e.kind="planet",e.variant=0,e.mass=Math.max(2.2,e.mass),e.radius=1.7*Math.cbrt(e.mass/2.2),e.vis=e.radius,e.cr=e.radius,e.cutoff=74,e.surf=so(e.radius),e.color[0]=.74,e.color[1]=.46,e.color[2]=.32,e.rings=0,n.counts.planet=(n.counts.planet||0)+1,n.attractors.push(e),n.made.planets+=1,e.dinoSeeded=0,n.onPlanet&&n.onPlanet(e)}function $g(n,e){if(!e||!e.alive||e.kind!=="star"||e.booming)return;e.booming=!0,li(n,e,180,22,1.5,16,[1,.92,.45]),n.flash=Math.max(n.flash||0,.85),n.audio&&n.audio.boom();const t=e.px,i=e.py,r=e.pz,s=e.mass>680;for(let o=0;o<n.bodies.length;o++){const a=n.bodies[o];if(!a.alive||a===e)continue;const l=a.px-t,c=a.py-i,u=a.pz-r,f=Math.hypot(l,c,u)||1;if(f<90){const h=(90-f)/90*28;a.vx+=l/f*h,a.vy+=c/f*h,a.vz+=u/f*h,a.keepOrbit=!1,f<e.radius*2.4&&(a.kind==="planet"||a.kind==="moon")&&Ri(n,a)}}Ri(n,e),s&&Ui(n,{kind:"blackhole",x:t,y:i,z:r,mass:460,orbit:!1,seedLife:!1})}const Zs=new Map,Vc=[];let Hs=0;function Jg(){Hs=0,Zs.clear()}function Kg(n,e,t){const i=n*73856093^e*19349663^t*83492791;let r=Zs.get(i);return r||(r=Vc[Hs]||(Vc[Hs]=[]),r.length=0,Hs+=1,Zs.set(i,r)),r}function Zg(n){if(n.quality&&n.quality.level>=2&&(n.frames&1)===1)return;Jg();const t=26,i=[];for(let r=0;r<n.bodies.length;r++){const s=n.bodies[r];if(!s.alive||s.cr<=0||s.swirl>0||!ju(n,s))continue;i.push(s);const o=Math.floor(s.px/t),a=Math.floor(s.py/t),l=Math.floor(s.pz/t);Kg(o,a,l).push(s)}for(let r=0;r<i.length;r++){const s=i[r];if(!s.alive)continue;const o=Math.floor(s.px/t),a=Math.floor(s.py/t),l=Math.floor(s.pz/t);for(let c=-1;c<=1;c++)for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){const h=Zs.get((o+c)*73856093^(a+u)*19349663^(l+f)*83492791);if(h)for(let d=0;d<h.length;d++){const m=h[d];m.id<=s.id||!m.alive||!s.alive||jg(n,s,m)}}}}function Pi(n,e){return!!(e&&e.anchored&&!n.orbits)}function $o(n,e,t,i,r,s,o){const a=Pi(n,e),l=Pi(n,t);if(a&&l)return;if(a){t.px+=i*(o+.04),t.py+=r*(o+.04),t.pz+=s*(o+.04);return}if(l){e.px-=i*(o+.04),e.py-=r*(o+.04),e.pz-=s*(o+.04);return}const c=t.mass/(e.mass+t.mass+1e-4),u=e.mass/(e.mass+t.mass+1e-4);e.px-=i*o*c,e.py-=r*o*c,e.pz-=s*o*c,t.px+=i*o*u,t.py+=r*o*u,t.pz+=s*o*u}function jg(n,e,t){if(e.parent===t.id||t.parent===e.id){const m=t.px-e.px,v=t.py-e.py,g=t.pz-e.pz,p=Math.hypot(m,v,g)||.001,A=e.cr+t.cr;p<A&&$o(n,e,t,m/p,v/p,g/p,A-p+.05);return}const i=t.px-e.px,r=t.py-e.py,s=t.pz-e.pz,o=i*i+r*r+s*s,a=e.cr+t.cr;if(o>a*a||o<1e-8)return;const l=Math.sqrt(o),c=i/l,u=r/l,f=s/l;if(e.kind==="blackhole"||t.kind==="blackhole"){const m=e.kind==="blackhole"?e:t,v=m===e?t:e;if(l<m.radius*3.3&&v.kind!=="blackhole"){if(Pi(n,v))return;v.swirl=1.15,v.swirlTarget=m.id,v.swirlGen=m.gen,v.keepOrbit=!1,v.anchored=!1,v.loose=!0;return}}const h=m=>m==="debris"||m==="asteroid"||m==="comet";if(!n.orbits&&Pi(n,e)&&Pi(n,t))return;if(e.kind==="star"&&t.kind==="star"){const m=e.mass>=t.mass?e:t,v=m===e?t:e;kc(n,m,v.mass*.6),li(n,m,40,8,.7,8,[1,.8,.3]),Ri(n,v),n.collisionCount+=1;return}if(e.kind==="star"||t.kind==="star"){const m=e.kind==="star"?e:t,v=m===e?t:e;if(Pi(n,v)||Pi(n,m))return;(v.kind==="planet"||v.kind==="moon")&&v.kind==="planet"&&n.onEvacuate&&n.onEvacuate(v),kc(n,m,v.mass*.5),li(n,v,36,9,.7,7,[1,.7,.3]),Ri(n,v),n.collisionCount+=1,n.audio&&n.audio.crash();return}if(e.kind==="planet"&&t.kind==="planet"){if(!n.orbits&&(e.anchored||t.anchored)){$o(n,e,t,c,u,f,a-l+.08),e.anchored&&(e.vx=0,e.vy=0,e.vz=0),t.anchored&&(t.vx=0,t.vy=0,t.vz=0),n.collisionCount+=1,li(n,e,20,5,.4,5,[1,.85,.4]);return}n.onEvacuate&&(n.onEvacuate(e),n.onEvacuate(t));const m=e.mass>=t.mass?e:t,v=m===e?t:e;Gc(n,m,v.mass*.55),m.keepOrbit=!1,li(n,m,90,12,1.1,12,[1,.78,.3]),n.flash=Math.max(n.flash||0,.35),Ri(n,v),n.collisionCount+=1,n.audio&&n.audio.crash();return}if(e.kind==="planet"&&h(t.kind)||t.kind==="planet"&&h(e.kind)){const m=e.kind==="planet"?e:t,v=m===e?t:e;Gc(n,m,v.mass),li(n,v,28,7,.6,6,[1,.85,.4]),Ri(n,v),n.collisionCount+=1,n.audio&&n.audio.crash();return}if(h(e.kind)&&h(t.kind)){const m=e.mass>=t.mass?e:t,v=m===e?t:e;m.mass+=v.mass,m.radius=pt(.2*Math.cbrt(m.mass/.04),.2,1.4),m.vis=m.radius,m.cr=m.radius,m.vx=(m.vx*m.mass+v.vx*v.mass)/(m.mass+v.mass),m.vy=(m.vy*m.mass+v.vy*v.mass)/(m.mass+v.mass),m.vz=(m.vz*m.mass+v.vz*v.mass)/(m.mass+v.mass),li(n,m,16,4,.45,4,[.9,.8,.5]);const g=m.kind==="debris";Ri(n,v),g&&m.alive&&m.mass>=1.2&&m.kind==="debris"&&Yg(n,m),n.collisionCount+=1;return}const d=(t.vx-e.vx)*c+(t.vy-e.vy)*u+(t.vz-e.vz)*f;if($o(n,e,t,c,u,f,a-l+.04),d<0){const m=1/(e.mass+t.mass+1e-4),v=d*1.2;e.vx+=c*v*t.mass*m,e.vy+=u*v*t.mass*m,e.vz+=f*v*t.mass*m,t.vx-=c*v*e.mass*m,t.vy-=u*v*e.mass*m,t.vz-=f*v*e.mass*m,e.keepOrbit=!1,t.keepOrbit=!1,li(n,e,22,6,.55,6,[1,.72,.35]),n.collisionCount+=1,n.audio&&n.audio.crash()}}function Qg(n){const e=n.cam.target.x,t=n.cam.target.y,i=n.cam.target.z;n.flash=1,n.audio&&n.audio.bang(),n.burst&&n.burst({x:e,y:t,z:i,n:420,speed:36,life:2.6,size:18,color:null,rainbow:!0});for(let r=0;r<28;r++){const s=Jo(),o=8+Math.random()*18;Ui(n,{kind:r%5===0?"debris":"asteroid",x:e+s[0]*4,y:t+s[1]*4,z:i+s[2]*4,vx:s[0]*o,vy:s[1]*o,vz:s[2]*o,orbit:!1,seedLife:!1})}for(let r=0;r<8;r++){const s=Jo();Ui(n,{kind:"comet",x:e+s[0]*6,y:t+s[1]*6,z:i+s[2]*6,vx:s[0]*(14+Math.random()*10),vy:s[1]*8,vz:s[2]*(14+Math.random()*10),orbit:!1,seedLife:!1})}for(let r=0;r<4;r++){const s=Jo();Ui(n,{kind:"nebula",x:e+s[0]*30,y:t+s[1]*12,z:i+s[2]*30,vx:s[0]*2,vy:0,vz:s[2]*2,orbit:!1,seedLife:!1})}n.say&&n.say("Big Bang! Add a sun!")}function Jo(){const n=Math.random()*2-1,e=Math.random()*Math.PI*2,t=Math.sqrt(Math.max(0,1-n*n));return[t*Math.cos(e),n,t*Math.sin(e)]}function Hc(n){let e=0,t=0,i=0,r=0;for(let s=0;s<n.bodies.length;s++){const o=n.bodies[s];!o.alive||o.kind==="nebula"||(e+=o.px,t+=o.py,i+=o.pz,r+=1)}if(!r){n.say&&n.say("The sky is empty!");return}e/=r,t/=r,i/=r;for(let s=0;s<n.bodies.length;s++){const o=n.bodies[s];o.alive&&o.kind==="planet"&&n.onEvacuate&&n.onEvacuate(o)}for(let s=0;s<n.bodies.length;s++){const o=n.bodies[s];if(!o.alive||o.cr<=0)continue;const a=e-o.px,l=t-o.py,c=i-o.pz,u=Math.hypot(a,l,c)||1,f=16+Math.random()*14;o.vx=a/u*f,o.vy=l/u*f,o.vz=c/u*f,o.keepOrbit=!1,o.anchored=!1,o.loose=!0}n.flash=Math.max(n.flash||0,.45),n.audio&&n.audio.boom(),n.say&&n.say("Big cheerful smash!")}function Ja(n){n.attractors.length=0,n.free.length=0,n.counts={},n.galaxyPointsUsed=0;for(let e=n.bodies.length-1;e>=0;e--){const t=n.bodies[e];t.alive=!1,t.gen+=1,t.kind="",t.localStars=null,n.free.push(e)}}function yt(n,e=0){const t=+n;return Number.isFinite(t)?t:e}function ev(n){const e=[];for(let t=0;t<n.bodies.length;t++){const i=n.bodies[t];i.alive&&e.push({id:i.id,gen:i.gen,kind:i.kind,variant:i.variant,p:[i.px,i.py,i.pz],v:[i.vx,i.vy,i.vz],mass:i.mass,radius:i.radius,spin:i.spin,color:[i.color[0],i.color[1],i.color[2]],q:[i.q.x,i.q.y,i.q.z,i.q.w],parent:i.parent,parentGen:i.parentGen,keepOrbit:i.keepOrbit?1:0,orbitR:i.orbitR,orbitAngle:i.orbitAngle,u:[i.ux,i.uy,i.uz],w:[i.wx,i.wy,i.wz],seed:i.seed,galaxyN:i.galaxyN,dinoSeeded:i.dinoSeeded,boatSeeded:i.boatSeeded,anchored:i.anchored?1:0,loose:i.loose?1:0,pair:i.pair,pairGen:i.pairGen})}return e}function tv(n,e){if(Ja(n),n.made.stars=0,n.made.planets=0,n.made.galaxies=0,!!Array.isArray(e))for(let t=0;t<e.length;t++){const i=e[t];if(!i||i.id<0||i.id>=n.bodies.length)continue;const r=n.free.indexOf(i.id);r>=0&&n.free.splice(r,1);const s=n.bodies[i.id],o=Ku(i.kind,i.variant|0);s.alive=!0,s.gen=i.gen|0||1,s.kind=i.kind,s.variant=i.variant|0,s.px=yt(i.p&&i.p[0]),s.py=yt(i.p&&i.p[1]),s.pz=yt(i.p&&i.p[2]),s.vx=yt(i.v&&i.v[0]),s.vy=yt(i.v&&i.v[1]),s.vz=yt(i.v&&i.v[2]),s.mass=yt(i.mass,o.mass||1),s.radius=yt(i.radius,o.radius||1),s.vis=s.kind==="nebula"?34:s.kind==="galaxy"?78:s.kind==="star"?s.radius*1.7:s.kind==="blackhole"?s.radius*3.2:s.radius,s.cr=s.kind==="nebula"?0:s.kind==="galaxy"?7:s.radius,s.cutoff=o.cutoff||0,s.rings=o.rings||0,s.color[0]=yt(i.color&&i.color[0],1),s.color[1]=yt(i.color&&i.color[1],1),s.color[2]=yt(i.color&&i.color[2],1),s.q.set(yt(i.q&&i.q[0]),yt(i.q&&i.q[1]),yt(i.q&&i.q[2]),yt(i.q&&i.q[3],1)),s.q.lengthSq()<.1&&s.q.identity(),s.spin=yt(i.spin,.3),s.parent=i.parent==null?-1:i.parent|0,s.parentGen=i.parentGen|0,s.keepOrbit=!!i.keepOrbit,s.orbitR=yt(i.orbitR,10),s.orbitAngle=yt(i.orbitAngle,0),s.ux=yt(i.u&&i.u[0],1),s.uy=yt(i.u&&i.u[1],0),s.uz=yt(i.u&&i.u[2],0),s.wx=yt(i.w&&i.w[0],0),s.wy=yt(i.w&&i.w[1],0),s.wz=yt(i.w&&i.w[2],1),s.seed=i.seed|0,s.galaxyN=i.galaxyN|0,n.galaxyPointsUsed=(n.galaxyPointsUsed||0)+s.galaxyN,s.dinoSeeded=i.dinoSeeded?1:0,s.boatSeeded=i.boatSeeded?1:0;const a=s.kind==="star"||s.kind==="planet"||s.kind==="blackhole"||s.kind==="galaxy"||s.kind==="wormhole";s.anchored=i.anchored!=null?!!i.anchored:a&&!n.orbits,s.loose=!!i.loose,s.pair=i.pair==null?-1:i.pair|0,s.pairGen=i.pairGen|0,s.portalSkip=-1,s.portalT=0,s.settle=0,s.surf=so(s.radius),s.trail=s.kind==="comet"?new Float32Array(16*3):null,s.localStars=null,s.swirl=0,n.counts[s.kind]=(n.counts[s.kind]||0)+1,Ju(s.kind)&&n.attractors.push(s)}}const Jt=new D,pr=new D,ui=new D,cr=new D,bi=new D,Wc=new D,Xc=new D,ai=new D,qc=new D;function rn(n,e,t,i,r,s,o){o.set(e,t,i),o.lengthSq()<1e-10&&o.set(0,1,0),o.normalize(),n.q&&o.applyQuaternion(n.q);const a=Math.max(.15,n.radius+r);s.set(n.px+o.x*a,n.py+o.y*a,n.pz+o.z*a)}function ef(n,e,t,i,r){Jt.set(n,e,t),Jt.lengthSq()<1e-10&&Jt.set(0,1,0),Jt.normalize(),Math.abs(Jt.y)<.82?pr.set(0,1,0):pr.set(1,0,0),ui.crossVectors(Jt,pr).normalize(),cr.crossVectors(Jt,ui).normalize();const s=Math.cos(i),o=Math.sin(i);r.set(ui.x*s+cr.x*o,ui.y*s+cr.y*o,ui.z*s+cr.z*o)}function Sr(n,e,t,i,r,s){ef(n,e,t,i,s),s.x=n+s.x*r,s.y=e+s.y*r,s.z=t+s.z*r;const o=Math.hypot(s.x,s.y,s.z)||1;s.x/=o,s.y/=o,s.z/=o}function tf(n,e,t,i,r,s){return Jt.set(n,e,t),Jt.lengthSq()<1e-10&&Jt.set(0,1,0),Jt.normalize(),bi.set(i-n,r-e,s-t),bi.addScaledVector(Jt,-bi.dot(Jt)),bi.lengthSq()<1e-10?0:(bi.normalize(),Math.abs(Jt.y)<.82?pr.set(0,1,0):pr.set(1,0,0),ui.crossVectors(Jt,pr).normalize(),cr.crossVectors(Jt,ui).normalize(),Math.atan2(bi.dot(cr),bi.dot(ui)))}function Yc(n,e,t,i,r,s,o,a){let l=n*i+e*r+t*s;l=Math.max(-1,Math.min(1,l));const c=Math.acos(l);if(c<1e-4)return a.set(n,e,t),c;const u=Math.sin(c),f=Math.sin((1-o)*c)/u,h=Math.sin(o*c)/u;return a.set(n*f+i*h,e*f+r*h,t*f+s*h),a.lengthSq()>0&&a.normalize(),c}function Dn(n,e,t,i,r,s,o,a,l,c,u,f,h,d){const m=Math.max(0,Math.min(1,a));Yc(e,t,i,r,s,o,m,Wc),Yc(e,t,i,r,s,o,Math.min(1,m+.04),Xc),h.copy(Wc),n.q&&h.applyQuaternion(n.q),h.lengthSq()<1e-10&&h.set(0,1,0),h.normalize();const v=Math.max(.15,n.radius+u);f.set(n.px+h.x*v,n.py+h.y*v,n.pz+h.z*v),ai.copy(Xc),n.q&&ai.applyQuaternion(n.q),ai.normalize(),qc.set(n.px+ai.x*v,n.py+ai.y*v,n.pz+ai.z*v),d.copy(qc).sub(f),d.lengthSq()<1e-8&&d.set(h.y,h.z,h.x),d.normalize(),ai.crossVectors(h,d).normalize(),f.addScaledVector(ai,l*c)}function Pn(n,e,t,i,r,s){const o=n*i+e*r+t*s;return Math.acos(Math.max(-1,Math.min(1,o)))}function nv(n,e,t,i,r,s,o,a,l,c){const u=n-o,f=e-a,h=t-l,d=u*i+f*r+h*s,m=u*u+f*f+h*h-c*c,v=d*d-m;if(v<0)return-1;const g=Math.sqrt(v),p=-d-g;if(p>.04)return p;const A=-d+g;return A>.04?A:-1}function nf(n,e,t){const i=Math.cos(e);t.set(Math.sin(n)*i,Math.sin(e),Math.cos(n)*i)}function Ln(n){const e=Math.random()*2-1,t=Math.random()*Math.PI*2,i=Math.sqrt(Math.max(0,1-e*e));n.set(i*Math.cos(t),e,i*Math.sin(t))}function iv(n,e,t,i,r){Ln(r),r.x=n+r.x*i,r.y=e+r.y*i,r.z=t+r.z*i;const s=Math.hypot(r.x,r.y,r.z)||1;r.x/=s,r.y/=s,r.z/=s}const xn=new D,st=new D,yn=new D,rf=new D,Re=new D;function bt(n){const e=[],t=[];for(let i=0;i<n;i++)e.push({i,gen:1,alive:!1}),t.push(n-1-i);return{items:e,free:t,alloc(){const i=this.free.pop();if(i===void 0)return null;const r=this.items[i];return r.alive=!0,r},release(i){!i||!i.alive||(i.alive=!1,i.gen+=1,this.free.push(i.i))},reset(){this.free.length=0;for(let i=this.items.length-1;i>=0;i--)this.items[i].alive=!1,this.items[i].gen+=1,this.free.push(i)}}}function rv(n){n.people=bt(ee.people),n.buildings=bt(ee.buildings),n.nature=bt(ee.trees+ee.rocks+ee.plants+ee.volcanoes),n.animals=bt(ee.animals),n.fossils=bt(ee.fossils),n.roads=bt(ee.roads),n.cars=bt(ee.cars),n.motos=bt(ee.motos),n.trucks=bt(ee.trucks),n.fires=bt(ee.fires),n.planes=bt(ee.planes),n.boats=bt(ee.boats),n.stations=bt(ee.stations),n.moonbases=bt(ee.moonbases),n.astronauts=bt(ee.astronauts),n.civRockets=bt(ee.civRockets),n.escapes=bt(ee.escapes),n.tornados=bt(ee.tornados),n.clouds=bt(ee.clouds),n.ufos=bt(ee.ufos),n.rails=bt(ee.rails),n.trains=bt(ee.trains),n.helis=bt(ee.helis),n.bolts=[0,1,2,3].map(()=>({life:0,x:0,y:0,z:0,x2:0,y2:0,z2:0})),n.roadAcc=0,n._spawnAcc=0,n._nearT=0,n._evacCool=0,n.onPlanet=e=>ov(n,e),n.onEvacuate=e=>Dv(n,e)}function Xt(n,e,t){const i=Et(n,e,t);return!i||i.kind!=="planet"&&i.kind!=="moon"?null:i}function sf(n,e,t){let i=0;const r=n.nature.items;for(let s=0;s<r.length;s++){const o=r[s];if(!o.alive)continue;const a=o.type;(e==="tree"&&a<=3||e==="rock"&&a===4||e==="plant"&&(a===5||a===6)||e==="volcano"&&a===7)&&(i+=1)}return i}function Jn(n){const e=n.camera;if(!e)return null;const t=e.getWorldDirection(rf),i=e.position.x,r=e.position.y,s=e.position.z;let o=null,a=1e12;const l=n.bodies;for(let u=0;u<l.length;u++){const f=l[u];if(!f.alive||f.kind!=="planet")continue;const h=nv(i,r,s,t.x,t.y,t.z,f.px,f.py,f.pz,f.radius*1.05);h>0&&h<a&&(a=h,o=f)}if(o)return o;let c=.92;for(let u=0;u<l.length;u++){const f=l[u];if(!f.alive||f.kind!=="planet"||(xn.set(f.px,f.py,f.pz).project(e),xn.z>1))continue;const h=Math.hypot(xn.x,xn.y);h<c&&(c=h,o=f)}return o}function sv(n){const e=n.bodies;for(let i=0;i<e.length;i++){const r=e[i];r._people=0,r._houses=0,r._dinos=0,r._animals=0,r._maxLv=0,r._fossils=0,r._museum=0,r._stationB=0,r._fires=0,r.lit=0}const t=(i,r,s)=>{const o=Et(n,i,r);o&&s(o)};for(const i of n.people.items)i.alive&&t(i.planet,i.pgen,r=>{r._people+=1});for(const i of n.buildings.items)i.alive&&t(i.planet,i.pgen,r=>{i.kind==="house"?(r._houses+=1,i.level>r._maxLv&&(r._maxLv=i.level)):i.kind==="museum"?r._museum+=1:i.kind==="firestation"&&(r._stationB+=1)});for(const i of n.animals.items)i.alive&&t(i.planet,i.pgen,r=>{r._animals+=1,i.type<=3&&(r._dinos+=1)});for(const i of n.fossils.items)i.alive&&t(i.planet,i.pgen,r=>{r._fossils+=1});for(const i of n.fires.items)i.alive&&t(i.planet,i.pgen,r=>{r._fires+=1});for(let i=0;i<e.length;i++){const r=e[i];r.alive&&r.kind==="planet"&&(r._people>0||r._houses>0)&&(r.lit=1)}}function ov(n,e){!e||e.kind!=="planet"||(e.variant===0&&!e.dinoSeeded&&(e.dinoSeeded=1,mr(n,e,0),mr(n,e,1),mr(n,e,2)),e.variant===1&&!e.boatSeeded&&(e.boatSeeded=1,ur(n,e,0),ur(n,e,0)))}function $c(n,e=3){const t=Jn(n);if(!t)return n.hintTo&&n.hintTo("Look at a planet!"),0;let i=0;for(let r=0;r<e;r++)vl(n,t,0)&&(i+=1);return i?n.audio&&n.audio.tap():n.hintTo&&n.hintTo("So many friends already!"),i}function vl(n,e,t){const i=n.people.alloc();return i?(Ln(Re),i.planet=e.id,i.pgen=e.gen,i.lx=Re.x,i.ly=Re.y,i.lz=Re.z,i.heading=Math.random()*Math.PI*2,i.phase=Math.random()*6,i.alien=t?1:0,i.state=0,i.build=Math.random()*2,i.hidden=0,i):null}function Jc(n,e){const t=Jn(n);if(!t)return n.hintTo&&n.hintTo("Look at a planet!"),0;const i=e<=3?"tree":e===4?"rock":e===7?"volcano":"plant",r=i==="tree"?ee.trees:i==="rock"?ee.rocks:i==="volcano"?ee.volcanoes:ee.plants;if(sf(n,i)>=r)return n.hintTo&&n.hintTo("That garden is full!"),0;const s=n.nature.alloc();return s?(Ln(Re),s.planet=t.id,s.pgen=t.gen,s.type=e,s.lx=Re.x,s.ly=Re.y,s.lz=Re.z,s.yaw=Math.random()*Math.PI*2,s.growth=e===7?1:.35,s.lift=0,s.spin=0,s.timer=Math.random()*6,n.audio&&n.audio.tap(),1):0}function Kc(n,e){const t=Jn(n);return t?mr(n,t,e)?(n.audio&&n.audio.tap(),1):(n.hintTo&&n.hintTo("The animals are all here!"),0):(n.hintTo&&n.hintTo("Look at a planet!"),0)}function mr(n,e,t){let i=0;for(const s of n.animals.items)s.alive&&(i+=1);if(i>=ee.animals)return null;const r=n.animals.alloc();return r?(Ln(Re),r.planet=e.id,r.pgen=e.gen,r.type=t,r.lx=Re.x,r.ly=Re.y,r.lz=Re.z,r.heading=Math.random()*Math.PI*2,r.phase=Math.random()*5,r.lift=0,r.spin=0,r.flee=0,r):null}function ur(n,e,t){let i=0;for(const s of n.boats.items)s.alive&&(i+=1);if(i>=ee.boats)return null;const r=n.boats.alloc();return r?(Ln(Re),r.planet=e.id,r.pgen=e.gen,r.kind=t,r.lx=Re.x,r.ly=Re.y,r.lz=Re.z,r.heading=Math.random()*Math.PI*2,r):null}function Zc(n,e="mix"){const t=Jn(n);if(!t)return n.hintTo&&n.hintTo("Look at a planet!"),0;const i=e==="snow"||e==="mix"&&t.variant===3;return(e==="tornado"||e==="mix")&&av(n,t),(e==="rain"||e==="mix"||e==="zap")&&Ko(n,t,i?"snow":"rain"),e==="snow"&&Ko(n,t,"snow"),e==="mix"&&Ko(n,t,i?"snow":"rain"),(e==="zap"||e==="mix")&&of(n,t),n.audio&&n.audio.whoosh(),1}function av(n,e){let t=0;for(const r of n.tornados.items)r.alive&&(t+=1);if(t>=ee.tornados)return;const i=n.tornados.alloc();i&&(Ln(Re),i.planet=e.id,i.pgen=e.gen,i.lx=Re.x,i.ly=Re.y,i.lz=Re.z,i.heading=Math.random()*6,i.life=20,i.age=0)}function Ko(n,e,t){let i=0;for(const s of n.clouds.items)s.alive&&(i+=1);if(i>=ee.clouds)return;const r=n.clouds.alloc();r&&(Ln(Re),r.planet=e.id,r.pgen=e.gen,r.kind=t,r.lx=Re.x,r.ly=Re.y,r.lz=Re.z,r.life=36,r.zap=1+Math.random()*2)}function of(n,e){let t=0,i=1,r=0;const s=[];for(const a of n.nature.items)a.alive&&a.planet===e.id&&a.type<=3&&s.push(a);for(const a of n.buildings.items)a.alive&&a.planet===e.id&&a.kind==="house"&&s.push(a);if(s.length){const a=s[Math.random()*s.length|0];t=a.lx,i=a.ly,r=a.lz}else Ln(Re),t=Re.x,i=Re.y,r=Re.z;rn(e,t,i,r,e.surf*4,st,yn);const o=n.bolts.find(a=>a.life<=0)||n.bolts[0];o.life=.18,o.x=st.x,o.y=st.y,o.z=st.z,rn(e,t,i,r,.05,st,yn),o.x2=st.x,o.y2=st.y,o.z2=st.z,Math.random()<.8&&af(n,e,t,i,r),n.flash=Math.max(n.flash||0,.22)}function af(n,e,t,i,r){let s=0;for(const a of n.fires.items)a.alive&&(s+=1);if(s>=ee.fires)return;const o=n.fires.alloc();o&&(o.planet=e.id,o.pgen=e.gen,o.lx=t,o.ly=i,o.lz=r,o.life=9)}function jc(n){const e=Jn(n);if(!e)return n.hintTo&&n.hintTo("Look at a planet!"),0;let t=0;for(const i of n.animals.items)!i.alive||i.planet!==e.id||i.type>3||(i.flee=1.2,t+=1);return n.burst&&n.burst({x:e.px,y:e.py+e.radius,z:e.pz,n:80,speed:8,life:1.1,size:10,rainbow:!0}),n.flash=Math.max(n.flash||0,.3),n.audio&&n.audio.boom(),t?n.say&&n.say("A gentle meteor! Dinosaurs flee!"):n.hintTo&&n.hintTo("No dinosaurs here!"),e._meteor=1,t}function oo(n,e,t,i,r){let s=0;for(const o of n.tornados.items){if(!o.alive||o.planet!==e)continue;const a=Pn(t,i,r,o.lx,o.ly,o.lz);a<.38&&(s=Math.max(s,1-a/.38))}return s}function lv(n,e,t,i,r){let s=null,o=2;for(const a of n.buildings.items){if(!a.alive||a.planet!==e||a.kind!=="house")continue;const l=Pn(t,i,r,a.lx,a.ly,a.lz);l<o&&(o=l,s=a)}return s}function cv(n){const e=n.civDt||0,t=n.visualDt||0,i=n.realDt||0;n._evacCool=Math.max(0,(n._evacCool||0)-i);const r=zg*e;n.phase==="play"&&(n.year+=r),n.year<1&&(n.year=1),uv(n),sv(n),hv(n,e,t),pv(n,e,i),mv(n,e,t),gv(n,t),vv(n,t),_v(n,t),xv(n,r),Sv(n,t,i),bv(n,t,i),Ev(n,t),Tv(n,t,i),wv(n,t,i),Av(n,t,i),Uv(n,t),zv(n,r,i),Fv(n,t,i),Ov(n,i),Rv(n,i),Pv(n,e),Lv(n);for(const s of n.bolts)s.life-=i}function uv(n){const e=n.year,t=n.milestones,i=(r,s)=>{!t[r]&&e>=fv(r)&&(t[r]=!0,n.say&&n.say(s),n.audio&&n.audio.milestone(),(r==="cars"||r==="planes"||r==="rockets")&&Iv(n))};i("fire","Towns are building fire stations! 🚒"),i("cars","People invented cars! 🚗"),i("moto","Motorcycles zoom the roads! 🏍️"),i("trains","All aboard the trains! 🚂"),i("cruise","Cruise ships set sail! 🚢"),i("planes","Year 1000: People invented planes! ✈️"),i("helis","Rescue helicopters! 🚁"),i("subs","Submarines explore the deep! 🫧"),i("rockets","Year 2000: Space age! Rockets, stations, and moon bases! 🚀")}function fv(n){return n==="fire"?300:n==="cars"||n==="moto"?500:n==="trains"||n==="cruise"?800:n==="planes"||n==="helis"?1e3:n==="subs"?1200:2e3}function hv(n,e,t){for(const i of n.people.items){if(!i.alive)continue;const r=Xt(n,i.planet,i.pgen);if(!r||r.kind!=="planet"){n.people.release(i);continue}const s=oo(n,r.id,i.lx,i.ly,i.lz);if(i.hidden){s<.05&&(i.hidden=0);continue}if(s>.25){const o=lv(n,r.id,i.lx,i.ly,i.lz);if(o){i.heading=tf(i.lx,i.ly,i.lz,o.lx,o.ly,o.lz);const a=t*.85/Math.max(.4,r.radius);Sr(i.lx,i.ly,i.lz,i.heading,a,Re),i.lx=Re.x,i.ly=Re.y,i.lz=Re.z,Pn(i.lx,i.ly,i.lz,o.lx,o.ly,o.lz)<.09&&(i.hidden=1)}continue}if(i.state===1)i.build+=e,i.build>6&&(lf(n,r,i),i.state=0,i.build=0);else{i.heading+=Math.sin(i.phase+i.i)*t*.8;const o=t*.28/Math.max(.4,r.radius);Sr(i.lx,i.ly,i.lz,i.heading,o,Re),i.lx=Re.x,i.ly=Re.y,i.lz=Re.z,i.phase+=t*3,i.build+=e*.18;const a=r._houses||0,l=r._people||1;i.build>8&&a<Math.min(14,l+2)&&(i.state=1,i.build=0),t>0&&i.i%7===0&&Math.random()<t*.04&&dv(n,r,i)}}}function lf(n,e,t){let i=0;for(const s of n.buildings.items)s.alive&&(i+=1);if(i>=ee.buildings)return;iv(t.lx,t.ly,t.lz,.18,Re);const r=n.buildings.alloc();r&&(r.planet=e.id,r.pgen=e.gen,r.lx=Re.x,r.ly=Re.y,r.lz=Re.z,r.yaw=t.heading,r.kind="house",r.level=1,r.progress=0,r.scaffold=1.1,r.near=2,n.burst&&n.burst({x:e.px,y:e.py,z:e.pz,n:8,speed:2,life:.4,size:3,color:[1,.9,.4]}))}function dv(n,e,t){for(const i of n.nature.items)if(!(!i.alive||i.planet!==e.id||i.type>3||i.growth<.75)&&Pn(i.lx,i.ly,i.lz,t.lx,t.ly,t.lz)<.16){i.growth-=.4,i.growth<.2&&(n.burst&&ao(n,e,i.lx,i.ly,i.lz,[.4,.8,.3]),n.nature.release(i));return}}function ao(n,e,t,i,r,s){rn(e,t,i,r,.2,st,yn),n.burst&&n.burst({x:st.x,y:st.y,z:st.z,n:12,speed:3,life:.5,size:4,color:s})}function pv(n,e,t){n._nearT==null&&(n._nearT=0),n._nearT+=t;const i=n._nearT>.45;i&&(n._nearT=0);for(const r of n.buildings.items){if(!r.alive)continue;const s=Xt(n,r.planet,r.pgen);if(!s){n.buildings.release(r);continue}if(r.scaffold>0&&(r.scaffold=Math.max(0,r.scaffold-t)),r.kind!=="house")continue;if(i){let c=0;for(const u of n.people.items)!u.alive||u.planet!==s.id||Pn(u.lx,u.ly,u.lz,r.lx,r.ly,r.lz)<.5&&(c+=1);r.near=c}const o=36/(.55+(r.near||1)*.12);r.progress+=e/o;let a=0,l=0;for(;r.progress>=1&&r.level<6&&l<8;)r.progress-=1,r.level+=1,a=r.level,l+=1;a&&(r.scaffold=n.yearSpeed>=100?.22:1.25,(n.pops||[]).length<5&&(rn(s,r.lx,r.ly,r.lz,s.surf*(2+r.level),st,yn),n.pops.push({x:st.x,y:st.y,z:st.z,text:`Level ${a}!`,life:1.25})),n.audio&&n.audio.level(),ao(n,s,r.lx,r.ly,r.lz,[1,.95,.55]))}for(let r=0;r<n.bodies.length;r++){const s=n.bodies[r];if(!s.alive||s.kind!=="planet")continue;n.year>=300&&s._people>=2&&s._houses>=1&&s._stationB<1&&Vr(n,s,"firestation"),s._people>0&&s._fossils>0&&s._museum<1&&Vr(n,s,"museum"),n.year>=800&&s._houses>=2&&!s._trainSt&&Vr(n,s,"trainstation")&&(s._trainSt=1),n.year>=2e3&&s._houses>=2&&!s._pad&&Vr(n,s,"launchpad")&&(s._pad=1),(s._maxLv>=6||n.year>=2e3&&s._houses>=3)&&!s._spaceFire&&(s._spaceFire=1,Jr(n,s.px,s.py+s.radius*1.8,s.pz))}}function Vr(n,e,t){let i=0;for(const s of n.buildings.items)s.alive&&(i+=1);if(i>=ee.buildings)return;const r=n.buildings.alloc();if(r)return Ln(Re),r.planet=e.id,r.pgen=e.gen,r.lx=Re.x,r.ly=Re.y,r.lz=Re.z,r.yaw=0,r.kind=t,r.level=1,r.progress=0,r.scaffold=.6,r.near=1,t==="firestation"&&(e._stationB+=1),t==="museum"&&(e._museum+=1),r}function mv(n,e,t){for(const i of n.nature.items){if(!i.alive)continue;const r=Xt(n,i.planet,i.pgen);if(!r){n.nature.release(i);continue}i.type<=3&&(i.growth=Math.min(1,i.growth+e*.05));const s=oo(n,r.id,i.lx,i.ly,i.lz);s>0&&i.type<=4?(i.lift=Math.min(1.5,(i.lift||0)+t*s),i.spin=(i.spin||0)+t*7):!i.holdLift&&i.lift>0&&(i.lift=Math.max(0,i.lift-t*.5)),i.type===7&&(i.timer=(i.timer||0)+e,i.timer>20&&(i.timer=0,ao(n,r,i.lx,i.ly,i.lz,[1,.45,.15]),af(n,r,i.lx,i.ly,i.lz)))}}function gv(n,e){for(const t of n.animals.items){if(!t.alive)continue;const i=Xt(n,t.planet,t.pgen);if(!i){n.animals.release(t);continue}oo(n,i.id,t.lx,t.ly,t.lz)>.2&&t.flee<=0?(t.lift=Math.min(1.3,(t.lift||0)+e),t.spin=(t.spin||0)+e*6):!t.holdLift&&t.lift>0&&(t.lift=Math.max(0,t.lift-e*.55));const s=t.flee>0?1.3:t.type===3?.55:.32;t.heading+=Math.sin(t.phase+t.i)*e*(t.flee>0?3:.7);const o=e*s/Math.max(.4,i.radius);if(Sr(t.lx,t.ly,t.lz,t.heading,o,Re),t.lx=Re.x,t.ly=Re.y,t.lz=Re.z,t.phase+=e*3,t.flee>0&&(t.flee-=e,t.flee<=0&&t.type<=3)){let a=0;for(const l of n.fossils.items)l.alive&&(a+=1);if(a<ee.fossils){const l=n.fossils.alloc();l&&(l.planet=i.id,l.pgen=i.gen,l.lx=t.lx,l.ly=t.ly,l.lz=t.lz,l.yaw=t.heading)}ao(n,i,t.lx,t.ly,t.lz,[1,.95,.7]),n.animals.release(t),i._fossilSaid||(i._fossilSaid=1,n.say&&n.say("They became fossils!"))}}}function vv(n,e){for(const t of n.tornados.items){if(!t.alive)continue;const i=Xt(n,t.planet,t.pgen);if(!i){n.tornados.release(t);continue}t.life-=e,t.age+=e,t.heading+=Math.sin(t.age*.7)*e*.8;const r=e*.55/Math.max(.4,i.radius);Sr(t.lx,t.ly,t.lz,t.heading,r,Re),t.lx=Re.x,t.ly=Re.y,t.lz=Re.z,t.life<=0&&n.tornados.release(t)}for(const t of n.clouds.items){if(!t.alive)continue;const i=Xt(n,t.planet,t.pgen);if(!i){n.clouds.release(t);continue}t.life-=e*.15;const r=e*.12/Math.max(.4,i.radius);Sr(t.lx,t.ly,t.lz,t.i,r,Re),t.lx=Re.x,t.ly=Re.y,t.lz=Re.z,t.zap-=e,t.kind==="rain"&&t.zap<=0&&(t.zap=2.2+Math.random()*2.4,of(n,i)),t.life<=0&&n.clouds.release(t)}}function _v(n,e){for(const t of n.fires.items){if(!t.alive)continue;if(!Xt(n,t.planet,t.pgen)){n.fires.release(t);continue}t.life-=e*.12,t.life<=0&&n.fires.release(t)}}function xv(n,e){n.roadAcc=(n.roadAcc||0)+e;let t=8;for(;n.roadAcc>2.2&&t>0;){if(!yv(n)){n.roadAcc=0;break}n.roadAcc-=2.2,t-=1}}function yv(n){const e=n.buildings.items;for(let t=0;t<e.length;t++){const i=e[t];if(i.alive)for(let r=t+1;r<e.length;r++){const s=e[r];if(!s.alive||s.planet!==i.planet)continue;const o=Pn(i.lx,i.ly,i.lz,s.lx,s.ly,s.lz);if(o<.12||o>1.45||Mv(n,i.planet,i.lx,i.ly,i.lz,s.lx,s.ly,s.lz))continue;const a=n.roads.alloc();if(!a)return!1;const l=Et(n,i.planet,i.pgen);return a.planet=i.planet,a.pgen=l?l.gen:i.pgen,a.ax=i.lx,a.ay=i.ly,a.az=i.lz,a.bx=s.lx,a.by=s.ly,a.bz=s.lz,!0}}return!1}function Mv(n,e,t,i,r,s,o,a){for(const l of n.roads.items){if(!l.alive||l.planet!==e)continue;const c=t*l.ax+i*l.ay+r*l.az,u=s*l.bx+o*l.by+a*l.bz,f=t*l.bx+i*l.by+r*l.bz,h=s*l.ax+o*l.ay+a*l.az;if(c>.97&&u>.97||f>.97&&h>.97)return!0}return!1}function Sv(n,e,t){if(xl(n,n.cars,e,!0),n._spawnAcc+=t,n.year<500||n._spawnAcc<.07)return;n._spawnAcc=0;const i=n.yearSpeed>=100?3:1;for(let r=0;r<i&&_l(n,n.cars,ee.cars,8,s=>{s.kind=Math.random()*3|0,s.speed=.7+Math.random()*.5,s.lane=(Math.random()*3|0)-1});r++);}function bv(n,e,t){if(xl(n,n.motos,e,!1),n.year<500||(n._motoAcc=(n._motoAcc||0)+t,n._motoAcc<.12))return;n._motoAcc=0;const i=n.yearSpeed>=100?2:1;for(let r=0;r<i&&_l(n,n.motos,ee.motos,4,s=>{s.speed=1.1+Math.random()*.6,s.lane=Math.random()<.5?-.6:.6,s.hue=Math.random()});r++);}function _l(n,e,t,i,r){let s=0;for(const u of e.items)u.alive&&(s+=1);if(s>=t)return null;let o=null;const a=n.roads.items,l=Math.random()*a.length|0;for(let u=0;u<a.length;u++){const f=a[(l+u)%a.length];if(!f.alive)continue;let h=0;for(const d of e.items)d.alive&&d.planet===f.planet&&(h+=1);if(!(h>=i)){o=f;break}}if(!o)return null;const c=e.alloc();return c?(c.planet=o.planet,c.pgen=o.pgen,c.road=o.i,c.rgen=o.gen,c.t=Math.random(),c.lane=0,c.speed=.8,c.lift=0,c.kind=0,c.hue=Math.random(),r&&r(c),c):null}function xl(n,e,t,i){for(const r of e.items){if(!r.alive)continue;const s=Xt(n,r.planet,r.pgen),o=n.roads.items[r.road];if(!s||!o||!o.alive||o.gen!==r.rgen){e.release(r),n.ride&&e===n.motos&&n.ride.i===r.i&&(n.ride=null);continue}oo(n,s.id,o.ax,o.ay,o.az)>.45?r.lift=Math.min(1.4,(r.lift||0)+t):r.lift>0&&(r.lift=Math.max(0,r.lift-t*.6));let l=r.speed||.8;if(i&&t>0){Pn(o.ax,o.ay,o.az,o.bx,o.by,o.bz);const u=r.t||0,f=o.ax+(o.bx-o.ax)*u,h=o.ay+(o.by-o.ay)*u,d=o.az+(o.bz-o.az)*u,m=Math.hypot(f,h,d)||1;for(const v of n.people.items){if(!v.alive||v.hidden||v.planet!==s.id)continue;if((v.lx*f+v.ly*h+v.lz*d)/m>.985){l=0,v.heading+=t*2.2;break}}}const c=Math.max(.35,s.radius*.8);r.t=(r.t||0)+l*t/c,r.t>1&&(r.t-=1),r.t<0&&(r.t+=1)}}function Ev(n,e){xl(n,n.trucks,e,!1);let t=!1;for(const i of n.trucks.items){if(!i.alive)continue;const r=Xt(n,i.planet,i.pgen);if(r&&r._fires>0){t=!0;const s=n.roads.items[i.road];if(!s)continue;const o=i.t||0,a=s.ax+(s.bx-s.ax)*o,l=s.ay+(s.by-s.ay)*o,c=s.az+(s.bz-s.az)*o,u=Math.hypot(a,l,c)||1;for(const f of n.fires.items){if(!f.alive||f.planet!==r.id)continue;(f.lx*a+f.ly*l+f.lz*c)/u>.96&&(f.life-=e*1.4,n.burst&&Math.random()<e*8&&(rn(r,f.lx,f.ly,f.lz,r.surf,st,yn),n.burst({x:st.x,y:st.y,z:st.z,n:4,speed:3,life:.35,size:3,color:[.6,.85,1]})))}}}if(t&&n.audio&&n.audio.siren(),!(n.year<300)&&(n._truckAcc=(n._truckAcc||0)+(n.realDt||0),!(n._truckAcc<.4))){n._truckAcc=0;for(let i=0;i<n.bodies.length;i++){const r=n.bodies[i];if(!r.alive||r.kind!=="planet"||r._stationB<1)continue;let s=0,o=0;for(const a of n.trucks.items)a.alive&&a.planet===r.id&&(s+=1);for(const a of n.roads.items)a.alive&&a.planet===r.id&&(o+=1);s<2&&o>0&&_l(n,n.trucks,ee.trucks,2)}}}function Tv(n,e,t){for(const r of n.planes.items){if(!r.alive)continue;if(!Xt(n,r.planet,r.pgen)){n.planes.release(r);continue}r.angle+=e*.45,r.phase+=e}if(n.year<1e3||(n._planeAcc=(n._planeAcc||0)+t,n._planeAcc<.15))return;n._planeAcc=0;const i=n.yearSpeed>=100?2:1;for(let r=0;r<i;r++){let s=0;for(const u of n.planes.items)u.alive&&(s+=1);if(s>=ee.planes)break;const o=[];for(let u=0;u<n.bodies.length;u++){const f=n.bodies[u];f.alive&&f.kind==="planet"&&(f._houses>0||f._people>0)&&o.push(f)}if(!o.length)break;const a=o[Math.random()*o.length|0];let l=0;for(const u of n.planes.items)u.alive&&u.planet===a.id&&(l+=1);if(l>=3)continue;const c=n.planes.alloc();if(!c)break;c.planet=a.id,c.pgen=a.gen,c.angle=Math.random()*Math.PI*2,c.phase=Math.random()*10,c.alt=1}}function wv(n,e,t){for(const i of n.boats.items){if(!i.alive)continue;const r=Xt(n,i.planet,i.pgen);if(!r||r.variant!==1){n.boats.release(i);continue}i.heading+=Math.sin((i.phase||0)+i.i)*e*.4,i.phase=(i.phase||0)+e;const s=e*(i.kind===2?.22:.16)/Math.max(.4,r.radius);Sr(i.lx,i.ly,i.lz,i.heading,s,Re),i.lx=Re.x,i.ly=Re.y,i.lz=Re.z}if(n._boatAcc=(n._boatAcc||0)+t,!(n._boatAcc<.35)){n._boatAcc=0;for(let i=0;i<n.bodies.length;i++){const r=n.bodies[i];if(!r.alive||r.kind!=="planet"||r.variant!==1)continue;let s=0,o=0,a=0,l=0;for(const c of n.boats.items)!c.alive||c.planet!==r.id||(c.kind===0?s+=1:c.kind===1?o+=1:c.kind===2?a+=1:l+=1);s<2?ur(n,r,0):n.year>=400&&o<1?ur(n,r,1):n.year>=800&&a<1?ur(n,r,2):n.year>=1200&&l<1&&ur(n,r,3)}}}function Av(n,e,t){for(const i of n.stations.items){if(!i.alive)continue;if(!Xt(n,i.planet,i.pgen)){n.stations.release(i);continue}i.angle+=e*.22}for(const i of n.astronauts.items){if(!i.alive)continue;const r=n.stations.items[i.station];!r||!r.alive||r.gen!==i.sgen?n.astronauts.release(i):i.angle+=e*.8}for(const i of n.civRockets.items){if(!i.alive)continue;i.t+=t/7;const r=Et(n,i.from,i.fgen),s=Et(n,i.to,i.tgen);if(!r||!s){r&&n.burst&&n.burst({x:r.px,y:r.py,z:r.pz,n:12,speed:4,life:.5,size:4,color:[.7,.9,1]}),n.civRockets.release(i);continue}if(i.t>=1){for(let o=0;o<(i.boarded||0);o++)vl(n,s,0);(i.boarded||0)>0&&lf(n,s,{lx:0,ly:1,lz:0,heading:0}),n.say&&n.say("A rocket started a new town!"),n.civRockets.release(i)}}if(!(n.year<2e3)&&(n._spaceAcc=(n._spaceAcc||0)+t,!(n._spaceAcc<.4))){n._spaceAcc=0;for(let i=0;i<n.bodies.length;i++){const r=n.bodies[i];if(!r.alive||r.kind!=="planet"||r._people<1)continue;let s=!1;for(const o of n.stations.items)o.alive&&o.planet===r.id&&(s=!0);if(!s){let o=0;for(const a of n.stations.items)a.alive&&(o+=1);if(o<ee.stations){const a=n.stations.alloc();if(a){a.planet=r.id,a.pgen=r.gen,a.angle=Math.random()*6;for(let l=0;l<3;l++){let c=0;for(const f of n.astronauts.items)f.alive&&(c+=1);if(c>=ee.astronauts)break;const u=n.astronauts.alloc();if(!u)break;u.station=a.i,u.sgen=a.gen,u.angle=l*2.1}}}}for(let o=0;o<n.bodies.length;o++){const a=n.bodies[o];if(!a.alive||a.kind!=="moon"||a.parent!==r.id)continue;let l=!1;for(const f of n.moonbases.items)f.alive&&f.moon===a.id&&(l=!0);if(l)continue;let c=0;for(const f of n.moonbases.items)f.alive&&(c+=1);if(c>=ee.moonbases)break;const u=n.moonbases.alloc();if(!u)break;Ln(Re),u.moon=a.id,u.mgen=a.gen,u.lx=Re.x,u.ly=Re.y,u.lz=Re.z}}if(n._launchAcc=(n._launchAcc||0)+t,n._launchAcc>5){n._launchAcc=0;let i=0;for(const r of n.civRockets.items)r.alive&&(i+=1);i<ee.civRockets&&Cv(n)}}}function Cv(n){const e=[];for(let a=0;a<n.bodies.length;a++){const l=n.bodies[a];l.alive&&l.kind==="planet"&&l._people>=2&&e.push(l)}if(e.length<1)return;const t=e[Math.random()*e.length|0];let i=null,r=1e12;for(let a=0;a<n.bodies.length;a++){const l=n.bodies[a];if(!l.alive||l.kind!=="planet"||l.id===t.id)continue;const c=(l.px-t.px)**2+(l.py-t.py)**2+(l.pz-t.pz)**2;c<r&&c>4&&(r=c,i=l)}if(!i)return;const s=n.civRockets.alloc();if(!s)return;s.from=t.id,s.fgen=t.gen,s.to=i.id,s.tgen=i.gen,s.t=0;let o=0;for(const a of n.people.items)!a.alive||a.planet!==t.id||o>=2||(n.people.release(a),o+=1);s.boarded=o}function Rv(n,e){for(const t of n.escapes.items)t.alive&&(t.life-=e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.life<=0&&n.escapes.release(t))}function Pv(n,e){if(e<=0)return;let t=3;for(let i=0;i<n.bodies.length;i++){const r=n.bodies[i];if(!r.alive||r.kind!=="planet")continue;let s=null,o=1e12;for(let l=0;l<n.attractors.length;l++){const c=n.attractors[l];if(!c.alive||c.kind!=="star")continue;const u=(c.px-r.px)**2+(c.py-r.py)**2+(c.pz-r.pz)**2;u<o&&(o=u,s=c)}const a=s?s.mass/Math.max(40,o):0;if(r.hab=a>.028&&a<.22?1:0,!(!r.hab||t<=0)&&(r.lifeAcc+=e,r.lifeAcc>16&&r._people<6&&(r.lifeAcc=0,vl(n,r,1)&&(t-=1),sf(n,"tree")<ee.trees))){const l=r.variant===3?3:r.variant===1?2:1,c=n.nature.alloc();c&&(Ln(Re),c.planet=r.id,c.pgen=r.gen,c.type=l,c.lx=Re.x,c.ly=Re.y,c.lz=Re.z,c.yaw=0,c.growth=.4,c.lift=0,c.spin=0,c.timer=0)}}}function Lv(n){if(n.labels.length=0,!n.camera)return;const e=n.camera.position;let t=0;for(let i=0;i<n.bodies.length&&t<6;i++){const r=n.bodies[i];if(!r.alive||r.kind!=="planet")continue;const s=r.px-e.x,o=r.py-e.y,a=r.pz-e.z;if(s*s+o*o+a*a>(r.radius*28+160)**2)continue;let l="";r._dinos>0&&r._people<1&&r._houses<1?l="Dino Valley":r._maxLv>=6||n.year>=2e3&&r._houses>=3?l="Space City":r._maxLv>=5||n.year>=800&&r._houses>=6?l="City":r._maxLv>=3||r._houses>=4?l="Town":r._houses>=1?l="Village":r._museum>0&&(l="Museum"),l&&(n.labels.push({x:r.px,y:r.py+r.radius*1.35,z:r.pz,text:l}),t+=1)}}function Dv(n,e){if(!e)return;const t=e.id;let i=0;const r=(s,o,a,l)=>{if(i>=10)return;const c=n.escapes.alloc();if(!c)return;l?rn(l,s,o,a,.3,st,yn):st.set(e.px,e.py,e.pz),c.x=st.x,c.y=st.y,c.z=st.z;const u=7+Math.random()*6;c.vx=yn.x*u+(Math.random()-.5),c.vy=yn.y*u+2,c.vz=yn.z*u+(Math.random()-.5),c.life=2.6,i+=1};if(e.kind==="planet"){for(const s of n.people.items)s.alive&&s.planet===t&&(r(s.lx,s.ly,s.lz,e),n.people.release(s));for(const s of n.animals.items)s.alive&&s.planet===t&&(r(s.lx,s.ly,s.lz,e),n.animals.release(s));for(const s of n.cars.items)s.alive&&s.planet===t&&(r(0,1,0,e),n.cars.release(s));for(const s of n.motos.items)s.alive&&s.planet===t&&(n.ride&&n.ride.i===s.i&&(n.ride=null),r(0,1,0,e),n.motos.release(s));for(const s of n.trucks.items)s.alive&&s.planet===t&&(r(0,1,0,e),n.trucks.release(s));for(const s of n.planes.items)s.alive&&s.planet===t&&(r(0,1,0,e),n.planes.release(s));for(const s of n.helis.items)s.alive&&s.planet===t&&(r(0,1,0,e),n.helis.release(s));for(const s of n.trains.items)s.alive&&s.planet===t&&(r(0,1,0,e),n.trains.release(s));for(const s of n.boats.items)s.alive&&s.planet===t&&(r(s.lx,s.ly,s.lz,e),n.boats.release(s));for(const s of[n.buildings,n.nature,n.fossils,n.roads,n.fires,n.tornados,n.clouds,n.rails])for(const o of s.items)o.alive&&o.planet===t&&s.release(o);for(const s of n.stations.items)s.alive&&s.planet===t&&n.stations.release(s);for(const s of n.astronauts.items){if(!s.alive)continue;const o=n.stations.items[s.station];(!o||!o.alive)&&(r(0,1,0,e),n.astronauts.release(s))}n._evacCool<=0&&(n._evacCool=2.5,n.say&&n.say("Everyone zoomed away safe!"),n.audio&&n.audio.whoosh())}if(e.kind==="moon")for(const s of n.moonbases.items)s.alive&&s.moon===t&&n.moonbases.release(s)}function Jr(n,e,t,i){n.burst&&n.burst({x:e,y:t,z:i,n:36,speed:7,life:1.1,size:7,rainbow:!0}),n.burst&&n.burst({x:e,y:t+.6,z:i,n:20,speed:4,life:.9,size:5,color:[1,.85,.3]}),n.audio&&n.audio.milestone()}function Iv(n){let e=0;for(let t=0;t<n.bodies.length&&e<6;t++){const i=n.bodies[t];!i.alive||i.kind!=="planet"||(i._houses||0)<1||(Jr(n,i.px,i.py+i.radius*1.6,i.pz),e+=1)}if(!e&&n.camera){const t=n.cam.target;Jr(n,t.x,t.y,t.z)}}function Qc(n){const e=Jn(n);e?Jr(n,e.px,e.py+e.radius*1.7,e.pz):n.cam&&Jr(n,n.cam.target.x,n.cam.target.y,n.cam.target.z),n.say&&n.say("Fireworks!")}function eu(n){const e=Jn(n);if(!e)return n.hintTo&&n.hintTo("Look at a planet!"),0;let t=0;for(const o of n.ufos.items)o.alive&&(t+=1);if(t>=ee.ufos)return n.hintTo&&n.hintTo("The sky is full of friends!"),0;const i=n.ufos.alloc();if(!i)return 0;let r=e,s=1e12;for(let o=0;o<n.bodies.length;o++){const a=n.bodies[o];if(!a.alive||a.kind!=="planet"||a.id===e.id)continue;const l=(a.px-e.px)**2+(a.py-e.py)**2+(a.pz-e.pz)**2;l<s&&(s=l,r=a)}return i.from=e.id,i.fgen=e.gen,i.to=r.id,i.tgen=r.gen,i.t=0,i.phase=0,i.cargo=-1,i.cargoKind="",i.cargoGen=0,i.x=e.px,i.y=e.py+e.radius*2,i.z=e.pz,mr(n,e,7),mr(n,e,7),n.say&&n.say("Friendly aliens came to wave!"),n.audio&&n.audio.whoosh(),1}function Uv(n,e){for(const t of n.ufos.items){if(!t.alive)continue;const i=Et(n,t.from,t.fgen),r=Et(n,t.to,t.tgen);if(!i||!r){n.ufos.release(t);continue}if(t.t+=e*.12,t.t>=1){t.t=0;const l=t.from,c=t.fgen;t.from=t.to,t.fgen=t.tgen,t.to=l,t.tgen=c,(r._people||0)>0&&(r._houses||0)>0&&!r._embassy&&Vr(n,r,"embassy")&&(r._embassy=1,n.say&&n.say("The town built an alien embassy!"))}const s=t.t,o=Math.sin(s*Math.PI)*Math.max(i.radius,r.radius)*1.4;t.x=i.px+(r.px-i.px)*s,t.y=i.py+(r.py-i.py)*s+o+1.2,t.z=i.pz+(r.pz-i.pz)*s;const a=s<.5?i:r;if(t.cargo<0&&s>.42&&s<.58){let l=null;for(const c of n.animals.items)if(c.alive&&c.planet===a.id&&c.type===7){l=c;break}if(l)t.cargoKind="cow";else for(const c of n.nature.items)if(c.alive&&c.planet===a.id&&c.type<=3){l=c,t.cargoKind="tree";break}l&&(t.cargo=l.i,t.cargoGen=l.gen,l.holdLift=1,l.lift=2.2)}if(t.cargo>=0){const c=(t.cargoKind==="cow"?n.animals:n.nature).items[t.cargo];!c||!c.alive||c.gen!==t.cargoGen?t.cargo=-1:(c.holdLift=1,c.lift=2.2,s>.82&&(c.holdLift=0,c.lift=.4,t.cargo=-1))}for(const l of n.people.items)!l.alive||l.planet!==a.id||(l.wave=Math.min(1.4,(l.wave||0)+e*.4))}for(const t of n.people.items)t.alive&&t.wave>0&&(t.wave=Math.max(0,t.wave-e*.35))}function zv(n,e,t){if(n.year>=800){n.railAcc=(n.railAcc||0)+e;let s=4;for(;n.railAcc>4&&s>0;){if(!Nv(n)){n.railAcc=0;break}n.railAcc-=4,s-=1}}for(const s of n.trains.items){if(!s.alive)continue;const o=Xt(n,s.planet,s.pgen),a=n.rails.items[s.rail];if(!o||!a||!a.alive||a.gen!==s.rgen){n.trains.release(s);continue}const l=s.kind===1?1.6:.7;s.t=(s.t||0)+l*(n.visualDt||0)/Math.max(.4,o.radius),s.t>1&&(s.t-=1)}if(n.year<800||(n._trainAcc=(n._trainAcc||0)+t,n._trainAcc<.35))return;n._trainAcc=0;let i=0;for(const s of n.trains.items)s.alive&&(i+=1);if(i>=ee.trains)return;const r=n.rails.items;for(let s=0;s<r.length;s++){const o=r[s];if(!o.alive)continue;let a=0;for(const c of n.trains.items)c.alive&&c.rail===o.i&&(a+=1);if(a>=1)continue;const l=n.trains.alloc();if(!l)return;l.planet=o.planet,l.pgen=o.pgen,l.rail=o.i,l.rgen=o.gen,l.t=Math.random(),l.kind=n.year>=1400?1:0;return}}function Nv(n){const e=n.buildings.items;for(let t=0;t<e.length;t++){const i=e[t];if(i.alive)for(let r=t+1;r<e.length;r++){const s=e[r];if(!s.alive||s.planet!==i.planet)continue;const o=Pn(i.lx,i.ly,i.lz,s.lx,s.ly,s.lz);if(o<.2||o>1.2)continue;let a=!1;for(const u of n.rails.items){if(!u.alive||u.planet!==i.planet)continue;const f=i.lx*u.ax+i.ly*u.ay+i.lz*u.az,h=s.lx*u.bx+s.ly*u.by+s.lz*u.bz;f>.96&&h>.96&&(a=!0)}if(a)continue;const l=n.rails.alloc();if(!l)return!1;const c=Et(n,i.planet,i.pgen);return l.planet=i.planet,l.pgen=c?c.gen:i.pgen,l.ax=i.lx,l.ay=i.ly,l.az=i.lz,l.bx=s.lx,l.by=s.ly,l.bz=s.lz,!0}}return!1}function Fv(n,e,t){for(const r of n.helis.items){if(!r.alive)continue;const s=Xt(n,r.planet,r.pgen);if(!s){n.helis.release(r);continue}r.phase=(r.phase||0)+e;let o=null,a=2;for(const l of n.fires.items){if(!l.alive||l.planet!==s.id)continue;const c=Pn(Math.cos(r.angle||0),.2,Math.sin(r.angle||0),l.lx,l.ly,l.lz);c<a&&(a=c,o=l)}o?(r.angle=tf(Math.cos(r.angle||0),.2,Math.sin(r.angle||0),o.lx,o.ly,o.lz),r.alt=1.6,a<.45&&(o.life-=e*.9,n.burst&&Math.random()<e*6&&(rn(s,o.lx,o.ly,o.lz,s.surf*2,st,yn),n.burst({x:st.x,y:st.y,z:st.z,n:5,speed:3,life:.35,size:3,color:[.55,.85,1]})))):(r.angle=(r.angle||0)+e*.35,r.alt=2.4)}if(n.year<1e3||(n._heliAcc=(n._heliAcc||0)+t,n._heliAcc<.3))return;n._heliAcc=0;let i=0;for(const r of n.helis.items)r.alive&&(i+=1);if(!(i>=ee.helis))for(let r=0;r<n.bodies.length;r++){const s=n.bodies[r];if(!s.alive||s.kind!=="planet"||(s._houses||0)<1)continue;let o=0;for(const l of n.helis.items)l.alive&&l.planet===s.id&&(o+=1);if(o>=2)continue;const a=n.helis.alloc();if(!a)return;a.planet=s.id,a.pgen=s.gen,a.angle=Math.random()*6,a.phase=0,a.alt=2.2;return}}function Ov(n,e){const t=n.countdown;if(!t)return;t.left-=e;const i=Math.ceil(t.left);i>0&&i!==t.shown&&(t.shown=i,n.bannerCur=String(i),n.bannerT=0,n.bannerLog&&n.bannerLog.push(String(i)),n.audio&&n.audio.tap()),t.left<=0&&(n.countdown=null,n.bannerCur="Liftoff!",n.bannerT=0,n.bannerLog&&n.bannerLog.push("Liftoff!"),n.audio&&n.audio.whoosh(),n.onLaunch&&n.onLaunch(t))}function Bv(n,e,t){const i=n.canvas,r=n.camera;if(!i||!r||n.year<2e3)return null;const s=i.getBoundingClientRect();let o=null,a=64;for(const l of n.buildings.items){if(!l.alive||l.kind!=="launchpad")continue;const c=Xt(n,l.planet,l.pgen);if(!c||(rn(c,l.lx,l.ly,l.lz,c.surf,st,yn),xn.copy(st).project(r),xn.z>1))continue;const u=(xn.x*.5+.5)*s.width+s.left,f=(-xn.y*.5+.5)*s.height+s.top,h=Math.hypot(u-e,f-t);h<a&&(a=h,o={pad:l,planet:c})}return o}function kv(n,e){return e?(n.countdown={left:3.05,shown:3,planetId:e.planet.id,planetGen:e.planet.gen,lx:e.pad.lx,ly:e.pad.ly,lz:e.pad.lz},n.bannerCur="3",n.bannerT=0,n.bannerLog&&n.bannerLog.push("3"),n.audio&&n.audio.tap(),!0):!1}function Ka(n){for(const e of["people","buildings","nature","animals","fossils","roads","cars","motos","trucks","fires","planes","boats","stations","moonbases","astronauts","civRockets","escapes","tornados","clouds","ufos","rails","trains","helis"])n[e].reset();n.roadAcc=0,n.labels.length=0,n.ride=null}function Gv(n,e){const t=[];for(const i of n.items){if(!i.alive)continue;const r={i:i.i,gen:i.gen};for(let s=0;s<e.length;s++)r[e[s]]=i[e[s]];t.push(r)}return t}function Vv(n,e,t){if(Array.isArray(e))for(let i=0;i<e.length;i++){const r=e[i];if(!r||r.i==null||!n.items[r.i])continue;const s=n.free.indexOf(r.i);s>=0&&n.free.splice(s,1);const o=n.items[r.i];o.alive=!0,o.gen=r.gen|0||1;for(let a=0;a<t.length;a++){const l=t[a];r[l]!==void 0&&(o[l]=r[l])}}}const js={people:["planet","pgen","lx","ly","lz","heading","phase","alien","state","build","hidden"],buildings:["planet","pgen","lx","ly","lz","yaw","kind","level","progress","scaffold","near"],nature:["planet","pgen","type","lx","ly","lz","yaw","growth","lift","spin","timer"],animals:["planet","pgen","type","lx","ly","lz","heading","phase","lift","spin","flee"],fossils:["planet","pgen","lx","ly","lz","yaw"],roads:["planet","pgen","ax","ay","az","bx","by","bz"],cars:["planet","pgen","road","rgen","t","lane","kind","speed","lift"],motos:["planet","pgen","road","rgen","t","lane","speed","hue"],trucks:["planet","pgen","road","rgen","t","lane","speed"],fires:["planet","pgen","lx","ly","lz","life"],planes:["planet","pgen","angle","phase","alt"],boats:["planet","pgen","kind","lx","ly","lz","heading"],stations:["planet","pgen","angle"],moonbases:["moon","mgen","lx","ly","lz"],astronauts:["station","sgen","angle"],civRockets:["from","fgen","to","tgen","t","boarded"],tornados:["planet","pgen","lx","ly","lz","heading","life","age"],clouds:["planet","pgen","kind","lx","ly","lz","life","zap"],ufos:["from","fgen","to","tgen","t","phase","cargo","cargoKind","cargoGen","x","y","z"],rails:["planet","pgen","ax","ay","az","bx","by","bz"],trains:["planet","pgen","rail","rgen","t","kind"],helis:["planet","pgen","angle","phase","alt"]};function Hv(n){const e={};for(const t of Object.keys(js))e[t]=Gv(n[t],js[t]);return e}function Wv(n,e){if(Ka(n),!!e)for(const t of Object.keys(js))Vv(n[t],e[t],js[t])}function Xv(n,e,t){const i=n.canvas,r=n.camera;if(!i||!r)return null;const s=i.getBoundingClientRect();let o=null,a=52;for(const l of n.motos.items){if(!l.alive)continue;const c=Xt(n,l.planet,l.pgen),u=n.roads.items[l.road];if(!c||!u||!u.alive||(Dn(c,u.ax,u.ay,u.az,u.bx,u.by,u.bz,l.t||0,l.lane||0,c.surf*.4,c.surf*.35,st,yn,rf),xn.copy(st).project(r),xn.z>1))continue;const f=(xn.x*.5+.5)*s.width+s.left,h=(-xn.y*.5+.5)*s.height+s.top,d=Math.hypot(f-e,h-t);d<a&&(a=d,o=l)}return o}function qv(n,e,t,i){const r=n.ride;if(!r)return!1;const s=n.motos.items[r.i];if(!s||!s.alive||s.gen!==r.gen)return!1;const o=Xt(n,s.planet,s.pgen),a=n.roads.items[s.road];return!o||!a||!a.alive||a.gen!==s.rgen?!1:(Dn(o,a.ax,a.ay,a.az,a.bx,a.by,a.bz,s.t||0,s.lane||0,o.surf*.45,(o.surf||.2)*.4+(s.lift||0),e,t,i),!0)}function Yv(n,e,t){const i=Et(n,e.from,e.fgen),r=Et(n,e.to,e.tgen);if(!i||!r)return!1;const s=pt(e.t||0,0,1),o=r.px-i.px,a=r.py-i.py,l=r.pz-i.pz,c=Math.hypot(o,a,l);return t.set(i.px+o*s,i.py+a*s+Math.sin(s*Math.PI)*c*.12,i.pz+l*s),!0}const $v=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec3 aColor;
attribute vec4 aFlags;
attribute vec3 aLightL;
attribute vec3 aLightC;
varying vec3 vColor;
varying vec3 vNormalW;
varying vec3 vLocalN;
varying vec3 vWorld;
varying vec4 vFlags;
varying vec3 vLightL;
varying vec3 vLightC;
void main() {
  vColor = aColor;
  vFlags = aFlags;
  vLightL = aLightL;
  vLightC = aLightC;
  vLocalN = normalize(normal);
  vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vNormalW = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <logdepthbuf_vertex>
}
`,Jv=`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 vColor;
varying vec3 vNormalW;
varying vec3 vLocalN;
varying vec3 vWorld;
varying vec4 vFlags;
varying vec3 vLightL;
varying vec3 vLightC;
uniform vec3 uCamPos;
uniform float uQuality;
float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}
void main() {
  float kind = vFlags.x;
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(uCamPos - vWorld);
  vec3 col = vColor;
  if (kind < 0.5) {
    float fres = pow(1.0 - max(dot(N, V), 0.0), 1.5);
    col *= 1.2 + fres * 0.85;
    col += vec3(1.0, 0.95, 0.75) * fres * 0.45;
  } else if (kind > 6.5 && kind < 7.5) {
    float fres = pow(1.0 - max(dot(N, V), 0.0), 2.0);
    col = vec3(0.02, 0.0, 0.03) + vec3(0.62, 0.35, 1.0) * fres * 1.35;
  } else if (kind > 7.5) {
    float fres = pow(1.0 - max(dot(N, V), 0.0), 1.3);
    col = vColor * (0.85 + fres * 0.8);
  } else {
    vec3 L = normalize(vLightL + vec3(0.0001, 0.2, 0.05));
    float wrap = clamp(dot(N, L) * 0.62 + 0.4, 0.0, 1.0);
    float night = 0.2;
    vec3 lit = col * (night + wrap) * (vLightC * 0.75 + vec3(0.28));
    float nse = hash13(vLocalN * 8.0);
    lit *= 0.9 + 0.16 * nse;
    if (kind > 1.5 && kind < 2.5) {
      float shore = smoothstep(0.2, 0.7, nse);
      lit = mix(vec3(0.12, 0.42, 0.9), vec3(0.25, 0.75, 0.45), shore * 0.35);
      lit *= (night + wrap);
      float spec = pow(max(dot(reflect(-L, N), V), 0.0), 48.0);
      lit += vec3(0.85, 0.95, 1.0) * spec * 0.4;
    } else if (kind > 2.5 && kind < 3.5) {
      lit *= 0.86 + 0.18 * sin(vLocalN.y * 22.0 + nse);
    } else if (kind > 3.5 && kind < 4.5) {
      float spec = pow(max(dot(reflect(-L, N), V), 0.0), 28.0);
      lit += vec3(0.8, 0.95, 1.0) * spec * 0.35;
    }
    if (vFlags.y > 0.5) {
      float lat = abs(vLocalN.y);
      float elev = abs(L.y);
      float sh = smoothstep(0.01, 0.15, lat) * (1.0 - smoothstep(0.12, 0.72, elev));
      lit *= 1.0 - sh * 0.55;
    }
    if (vFlags.z > 0.2 && dot(N, L) < 0.08) {
      float win = step(0.84, hash13(floor(vLocalN * 26.0)));
      lit += vec3(1.0, 0.86, 0.45) * win * vFlags.z * 0.6;
    }
    if (uQuality > 0.5) {
      float fres = pow(1.0 - max(dot(N, V), 0.0), 2.3);
      vec3 atmos = mix(vec3(0.45, 0.78, 1.0), vColor, 0.3);
      lit += atmos * fres * 0.8;
    }
    col = lit;
  }
  gl_FragColor = vec4(col, 1.0);
  #include <logdepthbuf_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,tu=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vNormalW;
varying vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <logdepthbuf_vertex>
}
`,nu=`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 vNormalW;
varying vec3 vWorld;
uniform vec3 uCamPos;
uniform vec3 uColor;
uniform float uPower;
uniform float uBase;
void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(uCamPos - vWorld);
  float fres = pow(1.0 - max(dot(N, V), 0.0), uPower);
  float alpha = uBase + fres * 0.85;
  if (alpha < 0.02) discard;
  gl_FragColor = vec4(uColor, alpha);
  #include <logdepthbuf_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Kv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new It;let c=0;for(let u=0;u<n.length;++u){const f=n[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0;const f=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(const u in s){const f=iu(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){const d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][h]);const m=iu(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function iu(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new Gt(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const f=l/t;for(let h=0,d=u.count;h<d;h++)for(let m=0;m<t;m++){const v=u.getComponent(h,m);a.setComponent(h+f,m,v)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function on(n,e){const t=new je(e),i=n.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s++)r[s*3]=t.r,r[s*3+1]=t.g,r[s*3+2]=t.b;return n.setAttribute("color",new Gt(r,3)),n}function ne(n,e,t,i,r,s,o){const a=new wr(n,e,t);return a.translate(i,r,s),on(a,o)}function Mt(n,e,t,i,r,s=7){const o=new _n(n,s,Math.max(4,s-2));return o.translate(e,t,i),on(o,r)}function ht(n,e,t,i,r,s,o,a=7){const l=new es(n,e,t,a);return l.translate(i,r,s),on(l,o)}function Lt(n,e,t,i,r,s){const o=new qr(n,e,8);return o.translate(t,i+e/2,r),on(o,s)}function qe(n){const e=Kv(n,!1);return e.computeVertexNormals(),e}function Bi(n,e,t,i,r,s){n.push(Mt(s,e-r,t,i,"#fffef6",6)),n.push(Mt(s,e+r,t,i,"#fffef6",6)),n.push(Mt(s*.45,e-r,t,i+s*.55,"#243044",5)),n.push(Mt(s*.45,e+r,t,i+s*.55,"#243044",5))}function Zv(){const n=new Qr(.16,.32,2,6);n.translate(0,.42,0),on(n,"#3d8dff");const e=Mt(.16,0,.78,0,"#ffd2b3",8),t=ne(.12,.16,.08,0,.48,-.14,"#ffb703");return qe([n,e,t])}function jv(){return qe([ht(.07,.09,.28,0,.14,0,"#8a5a32",6),Lt(.38,.55,0,.28,0,"#1f9d55"),Lt(.28,.42,0,.55,0,"#27c06a")])}function Qv(){return qe([ht(.07,.1,.32,0,.16,0,"#8d5a34",6),Mt(.36,0,.62,0,"#3dcb6a",8)])}function e_(){const n=[ht(.06,.09,.7,0,.35,0,"#c4844a",6)];for(let e=0;e<5;e++){const t=new _n(.14,6,5),i=e/5*Math.PI*2;t.translate(Math.cos(i)*.26,.72,Math.sin(i)*.26),n.push(on(t,"#1aaa55"))}return qe(n)}function t_(){return qe([ht(.06,.08,.2,0,.1,0,"#d7f6ff",5),Lt(.28,.7,0,.18,0,"#bfefff"),Mt(.08,0,.92,0,"#ffffff",6)])}function n_(){const n=new pl(.42,0);return n.translate(0,.32,0),on(n,"#8d847c")}function i_(){return qe([Mt(.28,0,.26,0,"#2fbe62",7),Mt(.18,.18,.22,.08,"#46d178",6)])}function r_(){return qe([ht(.03,.04,.28,0,.14,0,"#3c9d4e",5),Mt(.12,0,.36,0,"#ff5fa2",6),Mt(.08,.1,.34,0,"#ffd166",5)])}function s_(){return qe([Lt(.55,.7,0,0,0,"#6b4a3a"),Mt(.16,0,.68,0,"#ff5a36",7),Mt(.08,0,.78,0,"#ffd15a",6)])}function o_(n){return qe(n===1?[Lt(.55,.62,0,0,0,"#f4a261"),ne(.28,.16,.04,0,.16,.4,"#6b3f2a")]:n===2?[ne(.78,.5,.64,0,.25,0,"#c68642"),Lt(.62,.36,0,.5,0,"#e85d4c"),ne(.18,.28,.04,0,.22,.33,"#6b3a22")]:n===3?[ne(.86,.62,.7,0,.31,0,"#d3544a"),Lt(.66,.38,0,.62,0,"#8d3b32"),ne(.12,.28,.12,.28,.78,-.1,"#6b6b73"),ne(.2,.32,.04,0,.26,.36,"#f6e7c1")]:n===4?[ne(1.15,.72,.8,0,.36,0,"#f2d2a2"),ne(.7,.4,.7,.15,.82,0,"#e7b0c4"),Lt(.55,.32,.15,1.02,0,"#c0392b"),ne(.22,.36,.04,-.2,.28,.42,"#6b4226")]:n===5?[ne(.7,1.7,.7,0,.85,0,"#dfe7f2"),ne(.5,.18,.04,0,.5,.36,"#8ecae6"),ne(.5,.18,.04,0,.9,.36,"#8ecae6"),ne(.5,.18,.04,0,1.3,.36,"#ffd166"),ne(.9,.12,.9,0,.06,0,"#8d99ae")]:[ne(.55,2.5,.55,0,1.25,0,"#9ee7ff"),ne(.7,.12,.7,0,.06,0,"#e8eef5"),Mt(.32,0,2.62,0,"#dff6ff",8),ht(.28,.28,.08,.55,.08,.15,"#f8fafc",8),Lt(.08,.28,.55,.12,.15,"#ff6b6b")])}function a_(){return qe([ht(.04,.04,1.1,-.35,.55,-.35,"#ffd166",5),ht(.04,.04,1.1,.35,.55,-.35,"#ffd166",5),ht(.04,.04,1.1,-.35,.55,.35,"#ffd166",5),ht(.04,.04,1.1,.35,.55,.35,"#ffd166",5),ne(.8,.05,.05,0,.7,0,"#ffe8a3"),ne(.05,.05,.8,0,1,0,"#ffe8a3")])}function l_(){return qe([ne(1.1,.55,.7,0,.28,0,"#f4efe4"),ne(.9,.12,.8,0,.62,0,"#e7d7b1"),ht(.06,.06,.5,-.38,.25,.32,"#fff",6),ht(.06,.06,.5,.38,.25,.32,"#fff",6),ne(.4,.12,.12,0,.78,0,"#f7f7f2"),Mt(.1,0,.9,0,"#f2f2f2",6)])}function c_(){return qe([ne(.9,.55,.7,0,.28,0,"#e63946"),ne(.28,.7,.28,.34,.7,-.16,"#ff6b6b"),ne(.36,.32,.04,-.1,.24,.36,"#f8f9fa"),Lt(.1,.18,.34,1.05,-.16,"#ffd166")])}function u_(){const n=[];return n.push(ne(.18,.42,.2,-.16,.21,.05,"#2fbf7a")),n.push(ne(.18,.42,.2,.16,.21,.05,"#2fbf7a")),n.push(ne(.5,.36,.72,0,.58,.02,"#3dd68c")),n.push(ne(.14,.12,.55,0,.62,-.5,"#24965f")),n.push(ne(.32,.26,.3,0,.78,.42,"#57e0a0")),n.push(ne(.2,.12,.18,0,.7,.62,"#1f8a58")),n.push(ne(.08,.12,.08,-.18,.48,.28,"#24965f")),Bi(n,0,.86,.52,.08,.06),qe(n)}function f_(){const n=[];return n.push(ne(.16,.4,.16,-.22,.2,.2,"#8ee05a")),n.push(ne(.16,.4,.16,.22,.2,.2,"#8ee05a")),n.push(ne(.16,.4,.16,-.22,.2,-.25,"#8ee05a")),n.push(ne(.16,.4,.16,.22,.2,-.25,"#8ee05a")),n.push(ne(.55,.36,.9,0,.52,-.05,"#b6f07a")),n.push(ne(.16,.55,.16,0,.95,.35,"#9be86a")),n.push(ne(.22,.18,.28,0,1.28,.48,"#c6f59a")),n.push(ne(.1,.1,.4,0,.55,-.6,"#7ed04a")),Bi(n,0,1.34,.58,.06,.045),qe(n)}function h_(){const n=[];return n.push(ne(.16,.36,.16,-.28,.18,.18,"#f0b48a")),n.push(ne(.16,.36,.16,.28,.18,.18,"#f0b48a")),n.push(ne(.16,.36,.16,-.28,.18,-.22,"#f0b48a")),n.push(ne(.16,.36,.16,.28,.18,-.22,"#f0b48a")),n.push(ne(.7,.4,.85,0,.5,0,"#ffd0a8")),n.push(ne(.55,.4,.08,0,.72,.28,"#ff8fab")),n.push(Lt(.06,.22,0,.62,.48,"#fff4d6")),n.push(Lt(.05,.16,-.12,.58,.4,"#fff4d6")),n.push(Lt(.05,.16,.12,.58,.4,"#fff4d6")),Bi(n,0,.66,.46,.1,.05),qe(n)}function d_(){const n=[];return n.push(ne(.22,.12,.45,0,.2,0,"#c084fc")),n.push(ne(.85,.04,.28,0,.22,0,"#d8b4fe")),n.push(ne(.16,.12,.22,0,.24,.28,"#e9d5ff")),n.push(ne(.12,.16,.12,0,.18,-.28,"#a855f7")),Bi(n,0,.28,.36,.05,.035),qe(n)}function p_(){const n=[];return n.push(ne(.18,.22,.16,-.12,.11,.12,"#f4a261")),n.push(ne(.18,.22,.16,.12,.11,.12,"#f4a261")),n.push(ne(.16,.2,.14,-.12,.1,-.16,"#f4a261")),n.push(ne(.16,.2,.14,.12,.1,-.16,"#f4a261")),n.push(ne(.32,.26,.55,0,.32,-.02,"#ffb703")),n.push(ne(.26,.22,.26,0,.42,.32,"#ffd166")),n.push(ne(.06,.14,.06,-.08,.58,.32,"#e76f51")),n.push(ne(.06,.14,.06,.08,.58,.32,"#e76f51")),n.push(ne(.06,.06,.16,0,.36,-.32,"#f4a261")),Bi(n,0,.46,.44,.06,.035),qe(n)}function m_(){const n=[];return n.push(ne(.28,.22,.46,0,.24,0,"#f2a2c0")),n.push(ne(.22,.2,.22,0,.36,.26,"#ffc2d4")),n.push(Lt(.06,.12,-.07,.46,.26,"#ff8fab")),n.push(Lt(.06,.12,.07,.46,.26,"#ff8fab")),n.push(ne(.05,.16,.05,0,.3,-.26,"#f2a2c0")),Bi(n,0,.4,.36,.05,.03),qe(n)}function g_(){const n=[];return n.push(Mt(.22,0,.24,0,"#fff6ea",7)),n.push(Mt(.16,0,.42,.08,"#fffaf3",7)),n.push(ne(.06,.28,.06,-.06,.66,.06,"#ffe5f0")),n.push(ne(.06,.28,.06,.06,.66,.06,"#ffe5f0")),n.push(Mt(.06,0,.2,-.18,"#fff",5)),Bi(n,0,.46,.2,.05,.028),qe(n)}function v_(){return qe([ne(.46,.18,.8,0,.2,0,"#4cc9f0"),ne(.36,.16,.36,0,.36,-.04,"#caf0f8"),ht(.1,.1,.08,-.22,.1,.22,"#243047",8),ht(.1,.1,.08,.22,.1,.22,"#243047",8),ht(.1,.1,.08,-.22,.1,-.22,"#243047",8),ht(.1,.1,.08,.22,.1,-.22,"#243047",8)])}function __(){return qe([ne(.48,.2,.95,0,.22,0,"#e63946"),ne(.4,.18,.28,0,.38,.28,"#ff8fa3"),ne(.08,.08,.55,0,.48,-.1,"#ffd166"),ht(.11,.11,.08,-.24,.11,.28,"#222",8),ht(.11,.11,.08,.24,.11,.28,"#222",8),ht(.11,.11,.08,-.24,.11,-.3,"#222",8),ht(.11,.11,.08,.24,.11,-.3,"#222",8)])}function x_(){const n=new es(.12,.12,.06,8);n.rotateZ(Math.PI/2),n.translate(0,.12,.22);const e=n.clone();return e.translate(0,0,-.44),qe([on(n,"#243047"),on(e,"#243047"),ne(.1,.08,.4,0,.2,0,"#f72585"),ne(.16,.08,.12,0,.28,-.02,"#ffb703"),ne(.18,.04,.06,0,.34,.12,"#ffd166")])}function y_(){return qe([ne(.36,.12,.7,0,.1,0,"#4895ef"),ne(.2,.14,.22,0,.22,-.05,"#f8f9fa"),ht(.02,.02,.35,0,.32,.12,"#ffd166",4)])}function M_(){return qe([ne(.42,.16,1.3,0,.12,0,"#f8f9fa"),ne(.34,.18,.7,0,.28,-.05,"#caf0f8"),ne(.28,.12,.4,0,.42,-.05,"#ade8f4"),ne(.06,.2,.06,.1,.5,-.3,"#e63946")])}function S_(){const n=new Qr(.14,.7,2,8);return n.rotateZ(Math.PI/2),n.translate(0,.16,0),on(n,"#22577a"),qe([n,ne(.12,.14,.16,0,.32,.05,"#38a3a5"),ne(.04,.1,.08,0,.42,.05,"#ffd166")])}function b_(){return qe([ne(.16,.12,.7,0,.12,0,"#ffd166"),ne(.7,.04,.18,0,.14,.02,"#f4a261"),ne(.16,.12,.12,0,.2,-.28,"#e76f51"),Mt(.06,0,.16,.32,"#fff",6)])}function E_(){const n=new Yr(.7,.08,6,14);return n.rotateX(Math.PI/2),qe([on(n,"#c0c8d8"),ne(.28,.28,.5,0,0,0,"#8ecae6"),ne(.16,.16,.16,.7,.1,0,"#ffd166"),Mt(.12,-.55,0,0,"#f8f9fa",6)])}function T_(){const n=new _n(.45,8,6,0,Math.PI*2,0,Math.PI/2);return on(n,"#d7e3fc"),qe([n,ht(.46,.5,.08,0,.04,0,"#8d99ae",8),ne(.16,.16,.12,.32,.12,0,"#edf2fb")])}function w_(){return qe([ne(.5,.06,.16,0,.05,0,"#f7f3ea"),ne(.08,.16,.08,-.16,.1,0,"#fff"),ne(.08,.2,.08,0,.12,0,"#fff"),ne(.08,.16,.08,.16,.1,0,"#fff"),Mt(.08,.28,.1,0,"#fffef8",6)])}function A_(){return qe([Lt(.12,.28,0,.16,0,"#ff8fab"),ne(.14,.16,.14,0,.08,0,"#8ecae6")])}function C_(){return Lt(.12,.35,0,0,0,"#ffd166")}function R_(){const n=new _n(.28,8,6,0,Math.PI*2,0,Math.PI/2);return n.translate(0,.16,0),qe([on(n,"#b8fff2"),ht(.62,.62,.08,0,.12,0,"#d9d4ff",10),ht(.28,.36,.06,0,.08,0,"#7c6cf0",8),Mt(.06,.34,.14,0,"#ffe566",5)])}function P_(){return qe([ne(.46,.22,.22,0,.28,0,"#fffef8"),ne(.16,.16,.18,0,.4,.16,"#fff"),ne(.06,.16,.06,-.14,.14,.08,"#5c4a3a"),ne(.06,.16,.06,.14,.14,.08,"#5c4a3a"),ne(.06,.16,.06,-.14,.14,-.08,"#5c4a3a"),ne(.06,.16,.06,.14,.14,-.08,"#5c4a3a"),Mt(.05,-.05,.46,.22,"#ffb4c8",5),ne(.1,.08,.04,.05,.32,.02,"#222")])}function L_(){return qe([ne(.28,.22,.7,0,.22,0,"#e63946"),ne(.24,.18,.22,0,.4,.18,"#ffd166"),ht(.08,.08,.16,0,.52,-.16,"#333",6),ht(.1,.1,.08,-.16,.1,.2,"#222",6),ht(.1,.1,.08,.16,.1,.2,"#222",6)])}function D_(){return qe([ne(.26,.18,.9,0,.2,0,"#4cc9f0"),ne(.22,.1,.28,0,.28,.28,"#caf0f8"),Lt(.13,.28,0,.12,.48,"#90e0ef")])}function I_(){return qe([ne(.22,.16,.46,0,.2,0,"#ff8fab"),ne(.7,.03,.06,0,.36,0,"#eee"),ne(.06,.08,.28,0,.22,-.32,"#ffd166"),Mt(.08,0,.28,.12,"#fff",6)])}function U_(){const n=new _n(.28,8,6,0,Math.PI*2,0,Math.PI/2);return n.translate(0,.55,0),qe([ne(.7,.55,.55,0,.28,0,"#7bdff2"),on(n,"#c8fff4"),ne(.16,.28,.04,0,.2,.28,"#5e60ce")])}function z_(){return qe([ne(.9,.4,.45,0,.2,0,"#f4a261"),ne(1.1,.08,.7,0,.44,0,"#e76f51"),ne(.7,.06,.2,0,.08,.28,"#6c757d")])}function N_(){return qe([ht(.55,.6,.08,0,.04,0,"#adb5bd",8),ne(.16,.45,.16,.42,.28,0,"#dee2e6"),Lt(.1,.35,0,.1,0,"#ff6b6b")])}function F_(){const n=[1,2,3,4,5,6].map(e=>o_(e));return{person:Zv(),pine:jv(),round:Qv(),palm:e_(),ice:t_(),rock:n_(),bush:i_(),flower:r_(),volcano:s_(),houses:n,scaffold:a_(),museum:l_(),fireStation:c_(),rex:u_(),neck:f_(),tri:h_(),ptera:d_(),dog:p_(),cat:m_(),bunny:g_(),car:v_(),fireTruck:__(),moto:x_(),boat:y_(),cruise:M_(),sub:S_(),plane:b_(),station:E_(),moonbase:T_(),fossil:w_(),escape:A_(),flame:C_(),ufo:R_(),cow:P_(),steam:L_(),bullet:D_(),heli:I_(),embassy:U_(),trainStation:z_(),launchpad:N_()}}const br=new lt,et=new Kn,Ds=new Kn,He=new D,Ht=new D,$e=new D,Xe=new D,Za=new D,tn=new D,Zo=new je,jo=new no,ru=new lt,ir=new pi,Is=new D;function O_(){const n=document.createElement("canvas");n.width=64,n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.7)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const i=new cl(n);return i.colorSpace=Kt,i}function B_(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d"),t=e.createRadialGradient(128,128,40,128,128,128);t.addColorStop(0,"rgba(0,0,0,0)"),t.addColorStop(.55,"rgba(255,210,120,0)"),t.addColorStop(.7,"rgba(255,196,90,0.9)"),t.addColorStop(.8,"rgba(255,240,200,0.25)"),t.addColorStop(.9,"rgba(210,160,70,0.8)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);const i=new cl(n);return i.colorSpace=Kt,i}function k_(){const n=document.createElement("canvas");n.width=128,n.height=128;const e=n.getContext("2d");e.translate(64,64);for(let i=0;i<18;i++)e.rotate(.35),e.fillStyle=`rgba(${160+i%3*30}, ${80+i*6}, 255, 0.35)`,e.fillRect(10,-3,50,6);const t=new cl(n);return t.colorSpace=Kt,t}function G_(){return new ks({vertexColors:!0})}function Qo(n,e,t){const i=new Bu(n,t,e);return i.instanceColor=new Ii(new Float32Array(e*3).fill(1),3),i.count=0,i.frustumCulled=!1,i.visible=!1,{mesh:i,max:e,n:0}}function ea(n){n.n=0}function Ct(n,e,t,i,r){n.n>=n.max||(typeof i=="number"?Ht.set(i,i,i):Ht.copy(i),br.compose(e,t,Ht),n.mesh.setMatrixAt(n.n,br),r&&(r.isColor?Zo.copy(r):Zo.setRGB(r[0],r[1],r[2]),n.mesh.setColorAt(n.n,Zo)),n.n+=1)}function ta(n){n.mesh.count=n.n,n.mesh.visible=n.n>0,n.n>0&&(n.mesh.instanceMatrix.needsUpdate=!0,n.mesh.instanceColor&&(n.mesh.instanceColor.needsUpdate=!0))}function nn(n,e,t){$e.copy(n).normalize(),Xe.copy(e),Xe.addScaledVector($e,-Xe.dot($e)),Xe.lengthSq()<1e-6&&(Xe.set(1,0,0),Xe.addScaledVector($e,-$e.x)),Xe.normalize(),Za.crossVectors($e,Xe).normalize(),br.makeBasis(Za,$e,Xe),t.setFromRotationMatrix(br)}function V_(n,e,t){const i=$a(n||1),r=new Float32Array(e*3);for(let s=0;s<e;s++){const o=s%2,a=e<=1?0:s/e,l=t*(.15+a*.85),c=a*5.4+o*Math.PI+(i()-.5)*.4;r[s*3]=Math.cos(c)*l,r[s*3+1]=(i()-.5)*l*.08,r[s*3+2]=Math.sin(c)*l}return r}function H_(n,e){const t=new cg;t.background=new je(460314);const i=new Cg(14281983,2761028,.72),r=new Lg(16773577,1.35);r.position.set(40,24,16),t.add(i,r,r.target);const s=O_(),o=F_(),a=G_(),l=new _n(1,18,12),c=new Ii(new Float32Array(ee.bodies*3),3),u=new Ii(new Float32Array(ee.bodies*4),4),f=new Ii(new Float32Array(ee.bodies*3),3),h=new Ii(new Float32Array(ee.bodies*3),3);l.setAttribute("aColor",c),l.setAttribute("aFlags",u),l.setAttribute("aLightL",f),l.setAttribute("aLightC",h);const d=new Rn({uniforms:{uCamPos:{value:new D},uQuality:{value:1}},vertexShader:$v,fragmentShader:Jv}),m=new Bu(l,d,ee.bodies);m.frustumCulled=!1,m.count=0,t.add(m);const v=new Rn({uniforms:{uCamPos:{value:new D},uColor:{value:new je(.55,.82,1)},uPower:{value:2.15},uBase:{value:.02}},vertexShader:tu,fragmentShader:nu,transparent:!0,depthWrite:!1}),g=new kt(new _n(1,20,14),v);g.visible=!1,t.add(g);const p=new Rn({uniforms:{uCamPos:{value:new D},uColor:{value:new je(.25,.65,1)},uPower:{value:1.35},uBase:{value:.16}},vertexShader:tu,fragmentShader:nu,transparent:!0,depthWrite:!1}),A=new kt(new _n(1,20,14),p),w=new kt(new _n(1,16,12),new ks({color:735864}));A.visible=!1,w.visible=!1,t.add(w,A);const S=new $s(1.35,2.45,40);S.rotateX(-Math.PI/2);const U=Qo(S,40,new pn({map:B_(),transparent:!0,depthWrite:!1,side:vn,color:16769184}));t.add(U.mesh);const L=new $s(.4,2.8,32);L.rotateX(-Math.PI/2);const P=Qo(L,24,new pn({map:k_(),transparent:!0,depthWrite:!1,side:vn,blending:ar,color:16777215}));t.add(P.mesh);function y(Y,Pe,$,ue){const de=new It;de.setAttribute("position",new Gt(new Float32Array(Y*3),3)),de.setAttribute("color",new Gt(new Float32Array(Y*3),3));const pe=new Xa({size:Pe,sizeAttenuation:$,vertexColors:!0,map:ue||null,transparent:!0,depthWrite:!1,blending:ar}),ce=new Tc(de,pe);return ce.frustumCulled=!1,t.add(ce),ce}const x=y(ee.bodies,8,!0,s),_=y(80,28,!0,s),C=y(16,90,!0,s),I=y(24*16,6,!0,s),B=y(ee.particles,10,!0,s),q=y(420,3.5,!0,s),V=new Float32Array(ee.particles),H=new Float32Array(ee.particles*3),Z=new Float32Array(ee.particles*3),X=new Float32Array(ee.particles*3),he=new Float32Array(ee.particles);let re=0;const ge=y(ee.sky,14,!0,s),De=ge.geometry.attributes.position.array,Ye=ge.geometry.attributes.color.array,j=$a(7);for(let Y=0;Y<ee.sky;Y++){const Pe=j()*2-1,$=j()*Math.PI*2,ue=Math.sqrt(Math.max(0,1-Pe*Pe)),de=700+j()*80;De[Y*3]=Math.cos($)*ue*de,De[Y*3+1]=Pe*de,De[Y*3+2]=Math.sin($)*ue*de;const pe=.65+j()*.35;Ye[Y*3]=pe,Ye[Y*3+1]=pe*(.9+j()*.1),Ye[Y*3+2]=.85+j()*.15}ge.geometry.attributes.position.needsUpdate=!0,ge.geometry.attributes.color.needsUpdate=!0;const le=y(ee.deep,10,!0,s),me=le.geometry.attributes.position.array,fe=le.geometry.attributes.color.array,be=$a(99);for(let Y=0;Y<ee.deep;Y++){const Pe=be()*2-1,$=be()*Math.PI*2,ue=Math.sqrt(Math.max(0,1-Pe*Pe)),de=2800+be()*11e3;me[Y*3]=Math.cos($)*ue*de,me[Y*3+1]=Pe*de*.65,me[Y*3+2]=Math.sin($)*ue*de,fe[Y*3]=.55+be()*.45,fe[Y*3+1]=.55+be()*.3,fe[Y*3+2]=.7+be()*.3}le.geometry.attributes.position.needsUpdate=!0,le.geometry.attributes.color.needsUpdate=!0,le.geometry.computeBoundingSphere();const Le=new It;Le.setAttribute("position",new Gt(new Float32Array(ee.galaxyPoints*3),3)),Le.setAttribute("color",new Gt(new Float32Array(ee.galaxyPoints*3),3));const Fe=new Tc(Le,new Xa({size:7,sizeAttenuation:!0,vertexColors:!0,map:s,transparent:!0,depthWrite:!1,blending:ar}));Fe.frustumCulled=!1,t.add(Fe);const ve={},ae=(Y,Pe,$,ue)=>{ve[Y]=Qo(Pe,$,ue||a),t.add(ve[Y].mesh)};ae("person",o.person,ee.people),ae("pine",o.pine,ee.trees),ae("round",o.round,ee.trees),ae("palm",o.palm,ee.trees),ae("ice",o.ice,ee.trees),ae("rock",o.rock,ee.rocks),ae("bush",o.bush,ee.plants),ae("flower",o.flower,ee.plants),ae("volcano",o.volcano,ee.volcanoes);for(let Y=0;Y<6;Y++)ae("house"+Y,o.houses[Y],ee.buildings);ae("scaffold",o.scaffold,ee.buildings),ae("museum",o.museum,40),ae("fireStation",o.fireStation,40),ae("rex",o.rex,ee.animals),ae("neck",o.neck,ee.animals),ae("tri",o.tri,ee.animals),ae("ptera",o.ptera,ee.animals),ae("dog",o.dog,ee.animals),ae("cat",o.cat,ee.animals),ae("bunny",o.bunny,ee.animals),ae("car",o.car,ee.cars),ae("truck",o.fireTruck,ee.trucks),ae("moto",o.moto,ee.motos),ae("boat",o.boat,ee.boats),ae("cruise",o.cruise,12),ae("sub",o.sub,12),ae("plane",o.plane,ee.planes),ae("station",o.station,ee.stations),ae("moonbase",o.moonbase,ee.moonbases),ae("astro",o.person,ee.astronauts),ae("fossil",o.fossil,ee.fossils),ae("escape",o.escape,ee.escapes),ae("civRocket",o.escape,ee.civRockets);const gt=new pn({color:16758531,transparent:!0,opacity:.9,blending:ar,depthWrite:!1});ae("fire",o.flame,ee.fires,gt);const F=new qr(.45,1.4,8);F.translate(0,.7,0),ae("tornado",F,ee.tornados,new pn({color:14148604,transparent:!0,opacity:.38,depthWrite:!1}));const Nt=new _n(1,8,6);ae("cloud",Nt,ee.clouds,new pn({color:16777215,transparent:!0,opacity:.82,depthWrite:!1})),ae("ufo",o.ufo,ee.ufos),ae("cow",o.cow,40),ae("steam",o.steam,ee.trains),ae("bullet",o.bullet,ee.trains),ae("heli",o.heli,ee.helis),ae("embassy",o.embassy,40),ae("trainStation",o.trainStation,40),ae("launchpad",o.launchpad,24);const tt=new Yr(1,.18,8,18);ae("wormhole",tt,ee.wormholes,new pn({color:10221311,transparent:!0,opacity:.9,side:vn}));const Ze=new jr(1,1);Ze.rotateX(-Math.PI/2),ae("road",Ze,700,new pn({color:16777215})),ae("lane",Ze,400,new pn({color:16770406})),ae("runway",Ze,40,new pn({color:7107965}));const Oe=new It;Oe.setAttribute("position",new Gt(new Float32Array(4*2*3),3));const ct=new dg(Oe,new ku({color:16774048}));ct.frustumCulled=!1,ct.visible=!1,t.add(ct);const Ne=new Gr,R=new kt(new Qr(.16,.46,2,8),new ks({color:16739179}));R.rotation.x=Math.PI/2;const b=new kt(new qr(.16,.28,8),new ks({color:16765286}));b.rotation.x=Math.PI/2,b.position.z=.42;const k=new kt(o.flame,gt);k.rotation.x=Math.PI,k.position.z=-.42,Ne.add(R,b,k),Ne.visible=!1,t.add(Ne);const Q=new kt(new Yr(1,.035,6,20),new pn({color:16770406}));Q.visible=!1,t.add(Q);function se(Y){const Pe=n.quality.level||0,$=Pe>=2?40:Pe===1?80:160,ue=Math.min(Y.n||12,$);for(let de=0;de<ue;de++){const pe=re%ee.particles;re+=1;const ce=Math.random()*2-1,Ge=Math.random()*Math.PI*2,We=Math.sqrt(Math.max(0,1-ce*ce)),it=(Y.speed||6)*(.35+Math.random());if(V[pe]=(Y.life||.8)*(.55+Math.random()*.6),H[pe*3]=Y.x||0,H[pe*3+1]=Y.y||0,H[pe*3+2]=Y.z||0,Z[pe*3]=Math.cos(Ge)*We*it,Z[pe*3+1]=ce*it,Z[pe*3+2]=Math.sin(Ge)*We*it,Y.rainbow)X[pe*3]=.4+Math.random()*.6,X[pe*3+1]=.35+Math.random()*.65,X[pe*3+2]=.3+Math.random()*.7;else{const z=Y.color||[1,.85,.4];X[pe*3]=z[0],X[pe*3+1]=z[1],X[pe*3+2]=z[2]}he[pe]=Y.size||6}}n.burst=se;function te(Y,Pe){const $=Y.px-Pe.position.x,ue=Y.py-Pe.position.y,de=Y.pz-Pe.position.z,pe=$*$+ue*ue+de*de,ce=(n.quality.level>=2?11:18)*Y.radius+(n.quality.level>=2?40:110);return n.cam&&n.cam.focusId===Y.id&&n.cam.focusGen===Y.gen&&(n.cam.mode==="planet"||n.cam.mode==="ground")?!0:pe<ce*ce}function _e(Y,Pe,$,ue,de,pe,ce,Ge,We){rn(Pe,$,ue,de,pe,He,$e),ef($,ue,de,Ge||0,tn),Xe.copy(tn),Pe.q&&Xe.applyQuaternion(Pe.q),nn($e,Xe,et),Ct(Y,He,et,ce,We||[1,1,1])}function Ee(Y){if(n.contextLost)return;const Pe=n.quality.level||0;d.uniforms.uCamPos.value.copy(Y.position),d.uniforms.uQuality.value=Pe>=2?0:1,v.uniforms.uCamPos.value.copy(Y.position),p.uniforms.uCamPos.value.copy(Y.position),ge.position.copy(Y.position),ru.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),jo.setFromProjectionMatrix(ru);let $=null;n.cam&&n.cam.focusId>=0&&($=Et(n,n.cam.focusId,n.cam.focusGen));let ue=-1;if($&&$.kind==="planet"&&$.variant===1){const M=$.px-Y.position.x,E=$.py-Y.position.y,J=$.pz-Y.position.z;Math.hypot(M,E,J)<$.radius*14&&(ue=$.id)}let de=0,pe=0,ce=0,Ge=0;const We=x.geometry.attributes.position.array,it=x.geometry.attributes.color.array,z=_.geometry.attributes.position.array,xe=_.geometry.attributes.color.array,K=C.geometry.attributes.position.array,ie=C.geometry.attributes.color.array,Te=Le.attributes.position.array,Me=Le.attributes.color.array;let ke=0;const _t=Pe>=2?900:ee.galaxyPoints;ea(U),ea(P);for(let M=0;M<n.bodies.length;M++){const E=n.bodies[M];if(!E.alive)continue;const J=E.vis||E.radius||1;if(ir.center.set(E.px,E.py,E.pz),ir.radius=J,!jo.intersectsSphere(ir)&&!($&&$.id===E.id))continue;const Ce=E.px-Y.position.x,Be=E.py-Y.position.y,nt=E.pz-Y.position.z,ze=Math.hypot(Ce,Be,nt)||.001;if(E.kind==="wormhole")continue;if(E.kind==="nebula"){Ge<16&&(K[Ge*3]=E.px,K[Ge*3+1]=E.py,K[Ge*3+2]=E.pz,ie[Ge*3]=E.color[0],ie[Ge*3+1]=E.color[1],ie[Ge*3+2]=E.color[2],Ge+=1);continue}const Ae=J/ze,qt=Pe>=2?800:1500,Qe=E.kind==="star"||E.kind==="blackhole"?Ae<.0045&&ze>700:Ae<.012||ze>qt;if(E.id!==ue){if(Qe&&pe<ee.bodies)We[pe*3]=E.px,We[pe*3+1]=E.py,We[pe*3+2]=E.pz,it[pe*3]=E.color[0],it[pe*3+1]=E.color[1],it[pe*3+2]=E.color[2],pe+=1;else if(de<ee.bodies){He.set(E.px,E.py,E.pz),Ht.set(E.radius,E.radius,E.radius),br.compose(He,E.q,Ht),m.setMatrixAt(de,br),c.setXYZ(de,E.color[0],E.color[1],E.color[2]),u.setXYZW(de,Fg(E),E.rings?1:0,E.lit||0,0);let St=.25,fn=1,Rt=.2,Mn=1,at=1,Pt=1,Sn=1e12;for(let Ot=0;Ot<n.attractors.length;Ot++){const wt=n.attractors[Ot];if(!wt.alive||wt.kind!=="star"||wt===E)continue;const hn=wt.px-E.px,Gi=wt.py-E.py,lo=wt.pz-E.pz,yl=hn*hn+Gi*Gi+lo*lo;yl<Sn&&(Sn=yl,St=hn,fn=Gi,Rt=lo,Mn=wt.color[0],at=wt.color[1],Pt=wt.color[2])}tn.set(St,fn,Rt),tn.lengthSq()<1e-6&&tn.set(.3,1,.2),tn.normalize(),Ds.copy(E.q).invert(),tn.applyQuaternion(Ds),f.setXYZ(de,tn.x,tn.y,tn.z),h.setXYZ(de,Mn,at,Pt),de+=1,E.kind==="star"&&ce<80&&(z[ce*3]=E.px,z[ce*3+1]=E.py,z[ce*3+2]=E.pz,xe[ce*3]=E.color[0],xe[ce*3+1]=E.color[1],xe[ce*3+2]=E.color[2],ce+=1),E.rings&&E.kind==="planet"&&(He.set(E.px,E.py,E.pz),Ht.set(E.radius,E.radius,E.radius),Ct(U,He,E.q,Ht,[1,.9,.6])),E.kind==="blackhole"&&(et.copy(E.q),Ds.set(0,Math.sin(n.clock*.4),0,Math.cos(n.clock*.4)),et.multiply(Ds),He.set(E.px,E.py,E.pz),Ht.set(E.radius,E.radius,E.radius),Ct(P,He,et,Ht,[1,1,1]))}}if(E.kind==="galaxy"&&E.galaxyN>0&&ze<(Pe>=2?1600:3200)&&ke<_t){E.localStars||(E.localStars=V_(E.seed,E.galaxyN,E.vis||70));const St=ze>1800?Math.min(12,E.galaxyN):E.galaxyN,fn=n.clock*(E.spin||.12),Rt=Math.cos(fn),Mn=Math.sin(fn),at=E.localStars;for(let Pt=0;Pt<St&&ke<_t;Pt++){const Sn=at[Pt*3],Ot=at[Pt*3+1],wt=at[Pt*3+2];Te[ke*3]=E.px+Sn*Rt-wt*Mn,Te[ke*3+1]=E.py+Ot,Te[ke*3+2]=E.pz+Sn*Mn+wt*Rt,Me[ke*3]=1,Me[ke*3+1]=.9,Me[ke*3+2]=.7,ke+=1}}}if(m.count=de,m.visible=de>0,de&&(m.instanceMatrix.needsUpdate=!0,c.needsUpdate=!0,u.needsUpdate=!0,f.needsUpdate=!0,h.needsUpdate=!0),x.geometry.setDrawRange(0,pe),x.geometry.attributes.position.needsUpdate=!0,x.geometry.attributes.color.needsUpdate=!0,x.visible=pe>0,_.geometry.setDrawRange(0,ce),_.geometry.attributes.position.needsUpdate=!0,_.geometry.attributes.color.needsUpdate=!0,_.visible=ce>0,C.geometry.setDrawRange(0,Ge),C.geometry.attributes.position.needsUpdate=!0,C.geometry.attributes.color.needsUpdate=!0,C.visible=Ge>0,Le.setDrawRange(0,ke),Le.attributes.position.needsUpdate=!0,Le.attributes.color.needsUpdate=!0,Fe.visible=ke>0,ta(U),ta(P),$&&$.kind==="planet"&&Pe<2){const M=$.px-Y.position.x,E=$.py-Y.position.y,J=$.pz-Y.position.z;Math.hypot(M,E,J)<$.radius*16?(g.visible=!0,g.position.set($.px,$.py,$.pz),g.scale.setScalar($.radius*1.16)):g.visible=!1}else g.visible=!1;ue>=0&&$?(w.visible=!0,A.visible=!0,w.position.set($.px,$.py,$.pz),A.position.copy(w.position),w.scale.setScalar($.radius*.78),A.scale.setScalar($.radius*1.02),$.q&&(w.quaternion.copy($.q),A.quaternion.copy($.q))):(w.visible=!1,A.visible=!1);let xt=null,ot=1e12;const Qt=n.cam.target.x,un=n.cam.target.y,Cr=n.cam.target.z;for(let M=0;M<n.attractors.length;M++){const E=n.attractors[M];if(!E.alive||E.kind!=="star")continue;const J=(E.px-Qt)**2+(E.py-un)**2+(E.pz-Cr)**2;J<ot&&(ot=J,xt=E)}xt&&(r.position.set(xt.px,xt.py,xt.pz),r.target.position.set(Qt,un,Cr),r.target.updateMatrixWorld(),r.color.setRGB(xt.color[0],xt.color[1],xt.color[2]));for(const M of Object.keys(ve))ea(ve[M]);const ki=new Set;for(let M=0;M<n.bodies.length;M++){const E=n.bodies[M];E.alive&&(ir.center.set(E.px,E.py,E.pz),ir.radius=(E.vis||E.radius)*1.2,(E.kind==="planet"||E.kind==="moon")&&jo.intersectsSphere(ir)&&te(E,Y)&&ki.add(E.id))}const dt=(M,E)=>{const J=Et(n,M,E);return!J||!ki.has(J.id)?null:J};for(const M of n.people.items){if(!M.alive||M.hidden)continue;const E=dt(M.planet,M.pgen);if(!E)continue;const J=Math.sin(n.clock*(M.wave>0?8:3)+M.phase)*E.surf*(M.wave>0?.12:.05);_e(ve.person,E,M.lx,M.ly,M.lz,E.surf*.02+J,E.surf*1.05,M.heading,M.alien?[.45,1,.55]:[1,1,1])}for(const M of n.buildings.items){if(!M.alive)continue;const E=dt(M.planet,M.pgen);if(!E)continue;const J=[1,1.15,1.35,1.6,2.15,2.8][(M.level||1)-1]||1;M.kind==="house"&&M.scaffold>0?_e(ve.scaffold,E,M.lx,M.ly,M.lz,.01,E.surf*J,M.yaw||0,[1,1,1]):M.kind==="museum"?_e(ve.museum,E,M.lx,M.ly,M.lz,.01,E.surf*1.3,M.yaw||0,[1,1,1]):M.kind==="firestation"?_e(ve.fireStation,E,M.lx,M.ly,M.lz,.01,E.surf*1.25,M.yaw||0,[1,1,1]):M.kind==="embassy"?_e(ve.embassy,E,M.lx,M.ly,M.lz,.01,E.surf*1.35,M.yaw||0,[1,1,1]):M.kind==="trainstation"?_e(ve.trainStation,E,M.lx,M.ly,M.lz,.01,E.surf*1.3,M.yaw||0,[1,1,1]):M.kind==="launchpad"?_e(ve.launchpad,E,M.lx,M.ly,M.lz,.01,E.surf*1.5,M.yaw||0,[1,1,1]):_e(ve["house"+((M.level||1)-1)],E,M.lx,M.ly,M.lz,.01,E.surf*J,M.yaw||0,[1,1,1])}const Rr=["pine","round","palm","ice"];for(const M of n.nature.items){if(!M.alive)continue;const E=dt(M.planet,M.pgen);if(!E)continue;const J=(M.lift||0)*E.surf*3.2,Ce=M.spin||0;if(M.type<=3){const Be=E.surf*(.45+(M.growth||.4)*1.5);_e(ve[Rr[M.type]],E,M.lx,M.ly,M.lz,J,Be,(M.yaw||0)+Ce,[1,1,1])}else M.type===4?_e(ve.rock,E,M.lx,M.ly,M.lz,J,E.surf*1.1,(M.yaw||0)+Ce,[.75,.7,.66]):M.type===5?_e(ve.bush,E,M.lx,M.ly,M.lz,J,E.surf*.9,M.yaw||0,[1,1,1]):M.type===6?_e(ve.flower,E,M.lx,M.ly,M.lz,J,E.surf*.7,M.yaw||0,[1,1,1]):M.type===7&&_e(ve.volcano,E,M.lx,M.ly,M.lz,0,E.surf*1.7,M.yaw||0,[1,1,1])}const ts=["rex","neck","tri","ptera","dog","cat","bunny","cow"],ns=[1.35,1.75,1.4,1.25,.85,.75,.8,1.05];for(const M of n.animals.items){if(!M.alive)continue;const E=dt(M.planet,M.pgen);if(!E)continue;const Ce=(M.type===3?E.surf*(2.3+Math.sin(n.clock*2+M.i)*.3):0)+(M.lift||0)*E.surf*3;_e(ve[ts[M.type]||"dog"],E,M.lx,M.ly,M.lz,Ce,E.surf*(ns[M.type]||1),M.heading+(M.spin||0),[1,1,1])}for(const M of n.fossils.items){if(!M.alive)continue;const E=dt(M.planet,M.pgen);E&&_e(ve.fossil,E,M.lx,M.ly,M.lz,.01,E.surf*1.1,M.yaw||0,[1,1,1])}for(const M of n.cars.items){if(!M.alive)continue;const E=dt(M.planet,M.pgen),J=n.roads.items[M.road];if(!E||!J||!J.alive)continue;const Ce=E.surf*(M.kind===1?1.45:M.kind===2?1.25:1.05);Dn(E,J.ax,J.ay,J.az,J.bx,J.by,J.bz,M.t||0,(M.lane||0)*E.surf*.25,E.surf*.35,E.surf*.15+(M.lift||0)*E.surf*2.5,He,$e,Xe),nn($e,Xe,et);const Be=[[.3,.75,.95],[.95,.75,.2],[.35,.85,.45]];Ct(ve.car,He,et,Ce,Be[M.kind]||Be[0])}for(const M of n.motos.items){if(!M.alive)continue;const E=dt(M.planet,M.pgen),J=n.roads.items[M.road];if(!E||!J||!J.alive)continue;Dn(E,J.ax,J.ay,J.az,J.bx,J.by,J.bz,M.t||0,(M.lane||0)*E.surf*.2,E.surf*.3,E.surf*.12,He,$e,Xe),nn($e,Xe,et);const Ce=M.hue||0;Ct(ve.moto,He,et,E.surf*.9,[.4+Ce*.6,.3,.8])}for(const M of n.trucks.items){if(!M.alive)continue;const E=dt(M.planet,M.pgen),J=n.roads.items[M.road];if(!E||!J||!J.alive)continue;Dn(E,J.ax,J.ay,J.az,J.bx,J.by,J.bz,M.t||0,0,E.surf*.4,E.surf*.16,He,$e,Xe),nn($e,Xe,et);const Ce=Math.sin(n.clock*14)>0&&E._fires>0;Ct(ve.truck,He,et,E.surf*1.25,Ce?[1,.95,.4]:[.9,.15,.2])}let Zn=Pe>=2?280:700,Pr=Pe>=2?0:280;const jn=n.year>=500;for(const M of n.roads.items){if(!M.alive||Zn<=0)continue;const E=dt(M.planet,M.pgen);if(!E)continue;const J=Pn(M.ax,M.ay,M.az,M.bx,M.by,M.bz);let Ce=pt(Math.ceil(J/.34),1,8);Ce=Math.min(Ce,Zn);const Be=E.surf*(jn?.72:.5),nt=Math.max(.15,E.radius*J/Ce);for(let ze=0;ze<Ce;ze++){const Ae=(ze+.5)/Ce;Dn(E,M.ax,M.ay,M.az,M.bx,M.by,M.bz,Ae,0,Be,.03,He,$e,Xe),nn($e,Xe,et),Ht.set(Be,1,nt),Ct(ve.road,He,et,Ht,jn?[.45,.48,.52]:[.62,.46,.3]),Zn-=1,jn&&Pr>0&&(Dn(E,M.ax,M.ay,M.az,M.bx,M.by,M.bz,Ae,0,Be,.05,He,$e,Xe),nn($e,Xe,et),Ht.set(Be*.08,1,nt*.92),Ct(ve.lane,He,et,Ht,[1,.9,.35]),Pr-=1)}}if(n.year>=1e3){const M=new Set;for(const E of n.planes.items){if(!E.alive||M.has(E.planet))continue;const J=dt(E.planet,E.pgen);if(!J)continue;M.add(E.planet);const Ce=.98,Be=.05,nt=.2,ze=.98,Ae=.05,qt=-.2,Qe=Math.hypot(Ce,Be,nt),St=Math.hypot(ze,Ae,qt);Dn(J,Ce/Qe,Be/Qe,nt/Qe,ze/St,Ae/St,qt/St,.5,0,J.surf,.04,He,$e,Xe),nn($e,Xe,et),Ht.set(J.surf*1.4,1,J.radius*.55),Ct(ve.runway,He,et,Ht,[.35,.38,.42])}}for(const M of n.planes.items){if(!M.alive)continue;const E=dt(M.planet,M.pgen);if(!E)continue;const J=.18,Ce=Math.cos(J),Be=Math.cos(M.angle)*Ce,nt=Math.sin(J),ze=Math.sin(M.angle)*Ce,Ae=Math.hypot(Be,nt,ze)||1,qt=Math.sin(M.phase*.35)>.82,Qe=E.surf*(qt?2.2:3.8);rn(E,Be/Ae,nt/Ae,ze/Ae,Qe,He,$e);const St=M.angle+.08;tn.set(Math.cos(St)*Ce,Math.sin(J),Math.sin(St)*Ce).normalize(),Xe.copy(tn),E.q&&Xe.applyQuaternion(E.q),nn($e,Xe,et),Ct(ve.plane,He,et,E.surf*1.35,[1,.85,.3])}for(const M of n.helis.items){if(!M.alive)continue;const E=dt(M.planet,M.pgen);if(!E)continue;const J=Math.cos(M.angle||0),Ce=Math.sin(M.angle||0),Be=E.surf*(M.alt||2.2);rn(E,J,.15,Ce,Be,He,$e),tn.set(-Math.sin(M.angle||0),0,Math.cos(M.angle||0)),Xe.copy(tn),E.q&&Xe.applyQuaternion(E.q),nn($e,Xe,et),Ct(ve.heli,He,et,E.surf*1.2,[1,.55,.7])}for(const M of n.rails.items){if(!M.alive)continue;const E=dt(M.planet,M.pgen);if(!E)continue;const J=Pn(M.ax,M.ay,M.az,M.bx,M.by,M.bz),Ce=pt(Math.ceil(J/.4),1,6),Be=E.surf*.28,nt=Math.max(.12,E.radius*J/Ce);for(let ze=0;ze<Ce;ze++)Dn(E,M.ax,M.ay,M.az,M.bx,M.by,M.bz,(ze+.5)/Ce,0,Be,.06,He,$e,Xe),nn($e,Xe,et),Ht.set(Be,1,nt),Ct(ve.road,He,et,Ht,[.75,.55,.35])}for(const M of n.trains.items){if(!M.alive)continue;const E=dt(M.planet,M.pgen),J=n.rails.items[M.rail];!E||!J||!J.alive||(Dn(E,J.ax,J.ay,J.az,J.bx,J.by,J.bz,M.t||0,0,E.surf*.3,E.surf*.2,He,$e,Xe),nn($e,Xe,et),Ct(M.kind===1?ve.bullet:ve.steam,He,et,E.surf*1.15,[1,1,1]))}for(const M of n.ufos.items)M.alive&&(He.set(M.x||0,M.y||0,M.z||0),et.setFromAxisAngle($e.set(0,1,0),n.clock*.8+(M.i||0)),Ct(ve.ufo,He,et,1.7,[.75,1,.95]));for(let M=0;M<n.bodies.length;M++){const E=n.bodies[M];!E.alive||E.kind!=="wormhole"||(He.set(E.px,E.py,E.pz),et.copy(Y.quaternion),Ct(ve.wormhole,He,et,2.4,[.35,.95,1]))}for(const M of n.boats.items){if(!M.alive)continue;const E=dt(M.planet,M.pgen);if(!E)continue;const Ce=ue===E.id&&M.kind===3?-E.radius*.1:E.surf*(M.kind===3?.05:.12),Be=E.surf*(M.kind===2?2.1:M.kind===1?1.6:M.kind===3?1.3:1.15),nt=M.kind===2?ve.cruise:M.kind===3?ve.sub:ve.boat;_e(nt,E,M.lx,M.ly,M.lz,Ce,Be,M.heading||0,[1,1,1])}for(const M of n.stations.items){if(!M.alive)continue;const E=Et(n,M.planet,M.pgen);if(!E)continue;const J=E.px-Y.position.x,Ce=E.py-Y.position.y,Be=E.pz-Y.position.z;if(J*J+Ce*Ce+Be*Be>(E.radius*40+220)**2)continue;const nt=E.radius*2.2+1.2;He.set(E.px+Math.cos(M.angle)*nt,E.py+Math.sin(M.angle)*.2*nt,E.pz+Math.sin(M.angle)*nt),et.identity(),Ct(ve.station,He,et,1.35,[.85,.9,1]),Is.copy(He);for(const ze of n.astronauts.items){if(!ze.alive||ze.station!==M.i)continue;const Ae=1.5;He.set(Is.x+Math.cos(ze.angle)*Ae,Is.y+Math.sin(ze.angle*.7)*.4,Is.z+Math.sin(ze.angle)*Ae),Ct(ve.astro,He,et,.42,[.85,.95,1])}}for(const M of n.moonbases.items){if(!M.alive)continue;const E=Et(n,M.moon,M.mgen);!E||!ki.has(E.id)||_e(ve.moonbase,E,M.lx,M.ly,M.lz,.02,Math.max(.35,E.surf*1.4),0,[1,1,1])}for(const M of n.civRockets.items){if(!M.alive||!Yv(n,M,He))continue;Xe.set(0,1,0);const E=Et(n,M.to,M.tgen),J=Et(n,M.from,M.fgen);E&&J&&Xe.set(E.px-J.px,E.py-J.py,E.pz-J.pz).normalize(),$e.set(0,1,0),Math.abs(Xe.dot($e))>.9&&$e.set(1,0,0),nn($e,Xe,et),Ct(ve.civRocket,He,et,.7,[1,.5,.45])}for(const M of n.escapes.items)M.alive&&(He.set(M.x,M.y,M.z),Xe.set(M.vx,M.vy,M.vz),Xe.lengthSq()<1e-4&&Xe.set(0,1,0),Xe.normalize(),$e.set(0,1,0),Math.abs(Xe.y)>.9&&$e.set(1,0,0),nn($e,Xe,et),Ct(ve.escape,He,et,.35,[.6,.85,1]));for(const M of n.fires.items){if(!M.alive)continue;const E=dt(M.planet,M.pgen);if(!E)continue;const J=.75+Math.sin(n.clock*8+M.i)*.2;_e(ve.fire,E,M.lx,M.ly,M.lz,E.surf*.35,E.surf*J,0,[1,.55,.15])}for(const M of n.tornados.items){if(!M.alive)continue;const E=dt(M.planet,M.pgen);E&&_e(ve.tornado,E,M.lx,M.ly,M.lz,E.surf*.4,E.surf*2.4,M.age*4,[.85,.9,1])}for(const M of n.clouds.items){if(!M.alive)continue;const E=dt(M.planet,M.pgen);if(!E)continue;rn(E,M.lx,M.ly,M.lz,E.surf*5.5,He,$e),et.copy(Y.quaternion);const J=E.surf*(M.kind==="snow"?2.2:2.6);Ct(ve.cloud,He,et,J,M.kind==="snow"?[.9,.95,1]:[.85,.9,.95])}for(const M of Object.keys(ve))ta(ve[M]);let Ft=0;const mi=q.geometry.attributes.position.array,Qn=q.geometry.attributes.color.array;if(Pe<2)for(const M of n.clouds.items){if(!M.alive||Ft>380)continue;const E=dt(M.planet,M.pgen);if(!E)continue;const J=M.kind==="snow"?6:8;for(let Ce=0;Ce<J&&Ft<400;Ce++){const Be=(n.clock*(M.kind==="snow"?.25:.7)+Ce*.13)%1,nt=Math.sin(M.i*12.3+Ce)*E.surf,ze=Math.cos(M.i*4.1+Ce*2)*E.surf;rn(E,M.lx,M.ly,M.lz,E.surf*(5.2-Be*4.2),He,$e),mi[Ft*3]=He.x+Za.set(nt,0,ze).x*0,mi[Ft*3]=He.x+nt,mi[Ft*3+1]=He.y,mi[Ft*3+2]=He.z+ze,M.kind==="snow"?(Qn[Ft*3]=.95,Qn[Ft*3+1]=.97,Qn[Ft*3+2]=1):(Qn[Ft*3]=.55,Qn[Ft*3+1]=.75,Qn[Ft*3+2]=1),Ft+=1}}q.geometry.setDrawRange(0,Ft),q.geometry.attributes.position.needsUpdate=!0,q.geometry.attributes.color.needsUpdate=!0,q.visible=Ft>0;let gi=0;const ei=Oe.attributes.position.array;for(const M of n.bolts){if(M.life<=0||gi>=4)continue;const E=gi*6;ei[E]=M.x,ei[E+1]=M.y,ei[E+2]=M.z,ei[E+3]=M.x2,ei[E+4]=M.y2,ei[E+5]=M.z2,gi+=1}Oe.setDrawRange(0,gi*2),Oe.attributes.position.needsUpdate=!0,ct.visible=gi>0;const T=n.visualDt||0,O=Pe>=2?350:Pe===1?900:ee.particles;let G=0;const W=B.geometry.attributes.position.array,N=B.geometry.attributes.color.array;for(let M=0;M<ee.particles&&G<O;M++)V[M]<=0||(V[M]-=T>0?T:.016,!(V[M]<=0)&&(H[M*3]+=Z[M*3]*(T||.016),H[M*3+1]+=Z[M*3+1]*(T||.016),H[M*3+2]+=Z[M*3+2]*(T||.016),W[G*3]=H[M*3],W[G*3+1]=H[M*3+1],W[G*3+2]=H[M*3+2],N[G*3]=X[M*3],N[G*3+1]=X[M*3+1],N[G*3+2]=X[M*3+2],G+=1));B.geometry.setDrawRange(0,G),B.geometry.attributes.position.needsUpdate=!0,B.geometry.attributes.color.needsUpdate=!0,B.visible=G>0;let oe=0;const Se=I.geometry.attributes.position.array,Ue=I.geometry.attributes.color.array;for(let M=0;M<n.bodies.length&&oe<24*16;M++){const E=n.bodies[M];if(!(!E.alive||E.kind!=="comet"||!E.trail))for(let J=0;J<16&&oe<24*16;J++)Se[oe*3]=E.trail[J*3],Se[oe*3+1]=E.trail[J*3+1],Se[oe*3+2]=E.trail[J*3+2],Ue[oe*3]=.7,Ue[oe*3+1]=.9,Ue[oe*3+2]=1,oe+=1}I.geometry.setDrawRange(0,oe),I.geometry.attributes.position.needsUpdate=!0,I.geometry.attributes.color.needsUpdate=!0,I.visible=oe>0;const we=n.rocket;if(we&&we.alive){Ne.visible=!0;const M=Math.cos(we.pitch);Xe.set(Math.sin(we.yaw)*M,Math.sin(we.pitch),Math.cos(we.yaw)*M),He.set(we.px,we.py,we.pz),$e.set(0,1,0),Math.abs(Xe.y)>.92&&$e.set(1,0,0),nn($e,Xe,Ne.quaternion),Ne.position.copy(He),k.visible=!!(we.boost||we.fly||we.thrust),k.scale.setScalar(we.boost?1.8:1)}else Ne.visible=!1;if(n.selection){const M=Et(n,n.selection.id,n.selection.gen);if(!M)Q.visible=!1;else{Q.visible=!0,Q.position.set(M.px,M.py,M.pz);const E=(M.vis||M.radius)*1.35;Q.scale.setScalar(E),Q.lookAt(Y.position)}}else Q.visible=!1;const Ve=n.fxQueue;if(Ve&&Ve.length){for(let M=0;M<Ve.length;M++)se(Ve[M]);Ve.length=0}}return{scene:t,update:Ee,burst:se}}const na=new D,ia=new D,su=new D,ut=new D,vt=new D,wn=new D,Ei=new D;function W_(n){const e=new gn(55,1,Ig,Ug);return n.camera=e,n.cam={mode:"space",yaw:.55,pitch:.38,dist:150,target:new D,follow:null,blend:1,fromPos:new D(0,48,140),fromLook:new D,planetYaw:.4,planetPitch:.28,planetDist:16,groundYaw:0,groundPitch:.2,gLx:0,gLy:1,gLz:0,focusId:-1,focusGen:0,rideDist:4.5},e.position.set(0,52,140),e.lookAt(0,0,0),e}function mn(n){const e=n.camera,t=n.cam;t.fromPos.copy(e.position),e.getWorldDirection(ut),t.fromLook.set(e.position.x+ut.x*12,e.position.y+ut.y*12,e.position.z+ut.z*12),t.blend=0}function X_(n){const e=Et(n,n.cam.focusId,n.cam.focusGen);return!e||e.kind!=="planet"?null:e}function ou(n,e,t){const i=n.cam;i.dist=pt(i.dist,qu,$r),i.pitch=pt(i.pitch,-1.25,1.25),nf(i.yaw,i.pitch,ut),e.set(i.target.x+ut.x*i.dist,i.target.y+ut.y*i.dist,i.target.z+ut.z*i.dist),t.copy(i.target)}function q_(n,e,t){const i=n.cam,r=i.mode;if(r==="planet"||r==="ground"){const s=X_(n);if(!s){ou(n,e,t);return}if(r==="planet"){const l=pt(i.planetDist,s.radius*1.45,Math.min($r,s.radius*50));i.planetDist=l,nf(i.planetYaw,i.planetPitch,ut),e.set(s.px+ut.x*l,s.py+ut.y*l,s.pz+ut.z*l),t.set(s.px,s.py,s.pz);return}vt.set(i.gLx,i.gLy,i.gLz),vt.lengthSq()<1e-6&&vt.set(0,1,0),s.q&&vt.applyQuaternion(s.q),vt.normalize();const o=Math.max(.18,s.surf*.95);e.set(s.px+vt.x*(s.radius+o),s.py+vt.y*(s.radius+o),s.pz+vt.z*(s.radius+o)),wn.set(Math.cos(i.groundYaw),0,Math.sin(i.groundYaw)),wn.addScaledVector(vt,-wn.dot(vt)),wn.lengthSq()<1e-6&&wn.set(vt.z,0,-vt.x),wn.normalize();const a=i.groundPitch;t.set(e.x+wn.x*6+vt.x*Math.sin(a)*2.4,e.y+wn.y*6+vt.y*Math.sin(a)*2.4,e.z+wn.z*6+vt.z*Math.sin(a)*2.4);return}if(r==="rocket"&&n.rocket&&n.rocket.alive){const s=n.rocket,o=Math.cos(s.pitch);ut.set(Math.sin(s.yaw)*o,Math.sin(s.pitch),Math.cos(s.yaw)*o);const a=pt(i.rideDist,2.2,20);vt.set(0,1,0),Math.abs(ut.y)>.9&&vt.set(1,0,0),wn.crossVectors(vt,ut).normalize(),vt.crossVectors(ut,wn).normalize(),e.set(s.px-ut.x*a+vt.x*a*.38,s.py-ut.y*a+vt.y*a*.38,s.pz-ut.z*a+vt.z*a*.38),t.set(s.px+ut.x*6,s.py+ut.y*6,s.pz+ut.z*6);return}if(r==="ride"&&qv(n,Ei,vt,ut)){const s=pt(i.rideDist,1.1,9);e.set(Ei.x-ut.x*s+vt.x*s*.42,Ei.y-ut.y*s+vt.y*s*.42,Ei.z-ut.z*s+vt.z*s*.42),t.set(Ei.x+ut.x*2.2,Ei.y+ut.y*2.2,Ei.z+ut.z*2.2);return}ou(n,e,t)}function au(n,e){const t=n.cam,i=n.camera;if(t.follow&&(t.mode==="space"||t.mode==="rocket")){const r=Et(n,t.follow.id,t.follow.gen);if(!r)t.follow=null;else if(t.mode==="space"){const s=1-Math.exp(-5*Math.max(.001,e));t.target.x+=(r.px-t.target.x)*s,t.target.y+=(r.py-t.target.y)*s,t.target.z+=(r.pz-t.target.z)*s}}if(q_(n,na,ia),t.blend<1){t.blend=Math.min(1,t.blend+e/.75);const r=t.blend*t.blend*(3-2*t.blend);i.position.lerpVectors(t.fromPos,na,r),su.lerpVectors(t.fromLook,ia,r),i.lookAt(su)}else i.position.copy(na),i.lookAt(ia);i.updateMatrixWorld()}function Y_(n){mn(n);const e=n.cam;e.mode="space",e.follow=null;let t=0,i=0,r=0,s=0;for(let a=0;a<n.bodies.length;a++){const l=n.bodies[a];!l.alive||l.kind==="nebula"||(i+=l.px,r+=l.py,s+=l.pz,t+=1)}if(!t){e.target.set(0,0,0),e.dist=700;return}i/=t,r/=t,s/=t;let o=24;for(let a=0;a<n.bodies.length;a++){const l=n.bodies[a];if(!l.alive)continue;const c=Math.hypot(l.px-i,l.py-r,l.pz-s)+(l.vis||l.radius||1);c>o&&(o=c)}e.target.set(i,r,s),e.dist=pt(o*2.2,40,$r)}function lu(n){mn(n);const e=n.cam;e.mode="space",e.follow=null,n.ride=null,e.target.set(0,0,0),e.dist=150,e.yaw=.55,e.pitch=.38}function $_(n,e){const t=n.canvas,i=new Map;let r=!1;const s={d:0,x:0,y:0};t.addEventListener("pointerdown",a=>{var l;a.button!==void 0&&a.button!==0||((l=t.setPointerCapture)==null||l.call(t,a.pointerId),i.set(a.pointerId,{x:a.clientX,y:a.clientY,ox:a.clientX,oy:a.clientY,t:performance.now()}),a.preventDefault())}),t.addEventListener("pointermove",a=>{const l=i.get(a.pointerId);if(!l)return;const c=a.clientX-l.x,u=a.clientY-l.y;if(l.x=a.clientX,l.y=a.clientY,i.size>=2){r=!0;const h=[...i.values()],d=Math.hypot(h[0].x-h[1].x,h[0].y-h[1].y),m=(h[0].x+h[1].x)/2,v=(h[0].y+h[1].y)/2;s.d>0&&(e.zoom(s.d/Math.max(12,d)),e.pan(m-s.x,v-s.y)),s.d=d,s.x=m,s.y=v;return}if(r)return;const f=n.cam.mode;f==="rocket"?e.steer(c,u):f==="ride"?e.rideSteer(u):n.tool&&n.phase==="play"||e.orbit(c,u)});const o=a=>{const l=i.get(a.pointerId);if(i.delete(a.pointerId),!l||(i.size<2&&(s.d=0),i.size>0))return;const c=Math.hypot(l.x-l.ox,l.y-l.oy),u=Math.max(.016,(performance.now()-l.t)/1e3);!r&&n.phase==="void"&&c<22?e.bang():!r&&n.tool&&n.phase==="play"?e.place(l.x,l.y,l.x-l.ox,l.y-l.oy,u,c>18):!r&&c<16&&n.phase==="play"&&e.tap(l.x,l.y),r=!1};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("contextmenu",a=>a.preventDefault())}function J_(n){const e=Math.max(1,Math.floor(n));return String(e).replace(/\B(?=(\d{3})+(?!\d))/g,",")}function K_(n,e){const t=n.uiRoot;t.innerHTML=`
    <div class="lobby" id="lobby">
      <div class="card">
        <div class="logo">🪐</div>
        <h1>Universe Maker</h1>
        <p>Start a universe and grow it. Everything stays friendly.</p>
        <button id="btn-start" type="button">Start a Universe</button>
        <button id="btn-continue" type="button" hidden>Continue</button>
      </div>
    </div>
    <div class="top">
      <div class="yearbox">
        <div id="year-label">Year 1</div>
        <div class="speeds" id="speeds">
          <button type="button" data-speed="1" id="btn-speed-1">1×</button>
          <button type="button" data-speed="10" id="btn-speed-10">10×</button>
          <button type="button" data-speed="100" id="btn-speed-100">100×</button>
          <button type="button" data-speed="1000" id="btn-speed-1000">1000×</button>
        </div>
      </div>
      <div class="counters" id="counters"><b>⭐ 0</b><b>🪐 0</b><b>🌌 0</b></div>
      <div class="times">
        <button type="button" id="btn-pause">⏸<span>Pause</span></button>
        <button type="button" id="btn-slow">🐢<span>Slow</span></button>
        <button type="button" id="btn-play">▶️<span>Play</span></button>
        <button type="button" id="btn-fast">⏩<span>Fast</span></button>
      </div>
      <div class="mini">
        <button type="button" id="btn-mute">🔊<span>Sound</span></button>
        <button type="button" id="btn-save">💾<span>Save</span></button>
        <button type="button" id="btn-load">📂<span>Load</span></button>
      </div>
    </div>
    <div class="dock scroll">
      <button type="button" id="btn-cam"><strong>🌌</strong><span>Space</span></button>
      <button type="button" id="btn-follow"><strong>👀</strong><span>Follow</span></button>
      <button type="button" id="btn-home"><strong>🏠</strong><span>Home</span></button>
      <button type="button" id="btn-all"><strong>🗺️</strong><span>All</span></button>
      <button type="button" id="btn-rocket"><strong>🚀</strong><span>Rocket</span></button>
      <button type="button" id="btn-fly"><strong>▶️</strong><span>Fly</span></button>
      <button type="button" id="btn-boost"><strong>⚡</strong><span>Boost</span></button>
      <button type="button" id="btn-hop" hidden><strong>🦘</strong><span>Hop off</span></button>
      <button type="button" id="btn-smash"><strong>💥</strong><span>Smash</span></button>
      <button type="button" id="btn-orbits"><strong>🌀</strong><span>Orbits: Off</span></button>
      <button type="button" id="btn-new"><strong>✨</strong><span>New</span></button>
    </div>
    <div class="mapwrap"><canvas id="minimap" width="150" height="150"></canvas></div>
    <div class="palette scroll" id="palette"></div>
    <div class="sub scroll" id="sub" hidden></div>
    <div class="banner" id="banner" hidden></div>
    <div class="hint" id="hint" hidden></div>
    <div class="tap-hint" id="tap-hint">Tap the sky for a Big Bang!</div>
    <div class="flash" id="flash"></div>
    <div class="labels" id="labels"></div>
    <div class="pops" id="pops"></div>
    <div class="ride-flag" id="ride-flag" hidden>Riding! 🏍️</div>
  `;const i=[["star","⭐","Star"],["planet","🪐","Planet"],["moon","🌙","Moon"],["asteroid","🪨","Rock"],["comet","☄️","Comet"],["nebula","☁️","Cloud"],["galaxy","🌀","Galaxy"],["blackhole","🟣","Hole"],["people","🧒","People"],["nature","🌳","Nature"],["animals","🦕","Animals"],["weather","🌪️","Weather"],["meteor","💫","Meteor"],["aliens","👽","Aliens"],["wormhole","🌀","Warp"],["fireworks","🎆","Boom"],["rocket","🚀","Ship"]],r=t.querySelector("#palette");for(const[w,S,U]of i){const L=document.createElement("button");L.type="button",L.id=`btn-${w}`,L.innerHTML=`<strong>${S}</strong><span>${U}</span>`,L.addEventListener("click",()=>e.tool(w)),r.appendChild(L)}const s=t.querySelector("#sub"),o={star:[["Red",0],["Sun",1],["Blue",2]],planet:[["Rocky",0],["Ocean",1],["Gas",2],["Ice",3]],nature:[["Pine",0],["Leafy",1],["Palm",2],["Ice",3],["Rock",4],["Bush",5],["Flower",6],["Volcano",7]],animals:[["Rex",0],["Neck",1],["Tri",2],["Flyer",3],["Dog",4],["Cat",5],["Bun",6]]};function a(w,S){let U=0;const L=y=>{y.preventDefault(),S(),U=setInterval(S,140)},P=()=>clearInterval(U);w.addEventListener("pointerdown",L),w.addEventListener("pointerup",P),w.addEventListener("pointerleave",P),w.addEventListener("pointercancel",P)}t.querySelector("#btn-start").onclick=()=>e.start(),t.querySelector("#btn-continue").onclick=()=>e.continue(),t.querySelector("#btn-pause").onclick=()=>e.time("pause"),t.querySelector("#btn-slow").onclick=()=>e.time("slow"),t.querySelector("#btn-play").onclick=()=>e.time("normal"),t.querySelector("#btn-fast").onclick=()=>e.time("fast"),t.querySelector("#speeds").onclick=w=>{const S=w.target.closest("button");S&&e.yearSpeed(+S.dataset.speed)},t.querySelector("#btn-mute").onclick=()=>e.mute(),t.querySelector("#btn-save").onclick=()=>e.save(),t.querySelector("#btn-load").onclick=()=>e.load(),t.querySelector("#btn-cam").onclick=()=>e.cycleCam(),t.querySelector("#btn-follow").onclick=()=>e.follow(),t.querySelector("#btn-home").onclick=()=>e.home(),t.querySelector("#btn-all").onclick=()=>e.zoomAll(),t.querySelector("#btn-rocket").onclick=()=>e.rocket(),t.querySelector("#btn-fly").onclick=()=>e.fly();const l=t.querySelector("#btn-boost");l.addEventListener("pointerdown",w=>{w.preventDefault(),e.boost(!0)}),l.addEventListener("pointerup",()=>e.boost(!1)),l.addEventListener("pointerleave",()=>e.boost(!1)),l.addEventListener("pointercancel",()=>e.boost(!1)),t.querySelector("#btn-hop").onclick=()=>e.hop(),t.querySelector("#btn-smash").onclick=()=>e.smash(),t.querySelector("#btn-new").onclick=()=>e.reset(),t.querySelector("#btn-orbits").onclick=()=>e.orbits();const c=t.querySelector("#minimap");c.addEventListener("pointerdown",w=>{const S=c.getBoundingClientRect(),U=(w.clientX-S.left)/S.width,L=(w.clientY-S.top)/S.height;e.mapJump((U-.5)*2*Xo,(L-.5)*2*Xo)});const u=[],f=[],h=c.getContext("2d"),d=new D;let m=0;function v(w){s.innerHTML="";const S=o[w];if(!S){s.hidden=!0,n.sub=null;return}n.sub=w,s.hidden=!1;for(const[U,L]of S){const P=document.createElement("button");P.type="button",P.textContent=U,w==="nature"||w==="animals"?a(P,()=>e.spawnSub(w,L)):P.onclick=()=>e.arm(w,L),s.appendChild(P)}}function g(){const w=document.body;w.dataset.phase=n.phase,t.querySelector("#lobby").hidden=n.phase!=="lobby";const S=t.querySelector("#btn-continue");S.hidden=!n.hasSave,t.querySelector("#year-label").textContent=`Year ${J_(n.year)}  ·  ${n.yearSpeed}×`,t.querySelectorAll("#speeds button").forEach(re=>{re.classList.toggle("on",+re.dataset.speed===n.yearSpeed)}),Object.entries({pause:"btn-pause",slow:"btn-slow",normal:"btn-play",fast:"btn-fast"}).forEach(([re,ge])=>{t.querySelector("#"+ge).classList.toggle("on",n.timeMode===re)}),t.querySelector("#counters").innerHTML=`<b>⭐ ${n.made.stars}</b><b>🪐 ${n.made.planets}</b><b>🌌 ${n.made.galaxies}</b>`;const L=t.querySelector("#btn-mute");L.innerHTML=n.audioMuted?"<strong>🔇</strong><span>Muted</span>":"<strong>🔊</strong><span>Sound</span>";const P={space:"Space",planet:"Planet",ground:"Ground",rocket:"Rocket",ride:"Ride"},y={space:"🌌",planet:"🪐",ground:"🧍",rocket:"🚀",ride:"🏍️"},x=t.querySelector("#btn-cam");x.innerHTML=`<strong>${y[n.cam.mode]||"🌌"}</strong><span>${P[n.cam.mode]||"Space"}</span>`,t.querySelector("#btn-follow").classList.toggle("on",!!n.cam.follow),t.querySelector("#btn-fly").classList.toggle("on",!!(n.rocket&&n.rocket.fly));const _=t.querySelector("#btn-orbits");_&&(_.innerHTML=n.orbits?"<strong>🌀</strong><span>Orbits: On</span>":"<strong>🪐</strong><span>Orbits: Off</span>"),_&&_.classList.toggle("on",!!n.orbits),t.querySelector("#btn-hop").hidden=n.cam.mode!=="ride",t.querySelector("#ride-flag").hidden=n.cam.mode!=="ride",t.querySelectorAll(".palette button").forEach(re=>{const ge=re.id.replace("btn-",""),De=n.tool&&n.tool.type===ge;re.classList.toggle("on",!!De||n.sub===ge)}),n.sub!==n._shownSub&&(n._shownSub=n.sub,n.sub&&o[n.sub]?v(n.sub):s.hidden=!0);const C=t.querySelector("#hint");if(n.hintT>0){C.hidden=!1;const re=n.hint.includes("Look at a planet")?'<div class="arrow">⬇️</div>':"";C.innerHTML=`${re}${n.hint}`}else C.hidden=!0;const I=t.querySelector("#banner");!n.bannerCur&&n.bannerQ.length&&(n.bannerCur=n.bannerQ.shift(),n.bannerT=0),n.bannerCur?(n.bannerT+=n.realDt||0,I.hidden=!1,I.textContent=n.bannerCur,n.bannerT>3.3&&(n.bannerCur=null,I.hidden=!0)):I.hidden=!0;const B=t.querySelector("#flash");B.style.opacity=String(Math.max(0,n.flash||0));const q=t.querySelector("#labels"),V=t.querySelector("#pops"),H=n.camera,Z=n.canvas.clientWidth||1,X=n.canvas.clientHeight||1,he=(re,ge,De,Ye)=>{if(d.set(ge,De,Ye).project(H),d.z>1){re.style.display="none";return}re.style.display="block",re.style.left=`${(d.x*.5+.5)*Z}px`,re.style.top=`${(-d.y*.5+.5)*X}px`};for(;u.length<n.labels.length;){const re=document.createElement("div");q.appendChild(re),u.push(re)}u.forEach((re,ge)=>{const De=n.labels[ge];if(!De){re.style.display="none";return}re.textContent=De.text,he(re,De.x,De.y,De.z)});for(let re=n.pops.length-1;re>=0;re--)n.pops[re].life-=n.realDt||0,n.pops[re].life<=0&&n.pops.splice(re,1);for(;f.length<6;){const re=document.createElement("div");V.appendChild(re),f.push(re)}f.forEach((re,ge)=>{const De=n.pops[ge];if(!De){re.style.display="none";return}re.textContent=De.text,he(re,De.x,De.y,De.z)}),m+=1,m&1||p()}function p(){h.clearRect(0,0,150,150),h.fillStyle="#0c1028",h.fillRect(0,0,150,150);const w=Xo;for(let L=0;L<n.bodies.length;L++){const P=n.bodies[L];if(!P.alive||P.kind!=="star"&&P.kind!=="planet"&&P.kind!=="galaxy"&&P.kind!=="blackhole")continue;const y=P.px/w*60+75,x=P.pz/w*60+75;h.fillStyle=P.kind==="star"?"#ffd15c":P.kind==="galaxy"?"#d7b3ff":P.kind==="blackhole"?"#c084fc":"#7ad7ff",h.fillRect(y,x,P.kind==="galaxy"?4:3,P.kind==="galaxy"?4:3)}const S=n.cam.target.x/w*60+75,U=n.cam.target.z/w*60+75;h.strokeStyle="#ffffff",h.strokeRect(S-4,U-4,8,8)}const A={update:g,showSub:v};return n._ui=A,A}const Hn=new Dg,Wn=new Ie,Vt=new D,rr=new D,sr=new D;function or(n,e){const t=String(e&&e.stack||e);n.errors.length<40&&n.errors.push(t),console.error(t)}function Z_(n,e){const t={phase:"lobby",played:!1,year:1,yearSpeed:1,timeMode:"normal",timeScale:1,realDt:0,visualDt:0,civDt:0,milestones:{fire:!1,cars:!1,moto:!1,trains:!1,cruise:!1,planes:!1,helis:!1,subs:!1,rockets:!1},orbits:!1,made:{stars:0,planets:0,galaxies:0},rocket:{alive:!1,px:0,py:0,pz:40,vx:0,vy:0,vz:0,yaw:0,pitch:0,fly:!1,boost:!1,thrust:!1,portalT:0,portalSkip:-1,launchFrom:null,seededTown:!1},tool:null,sub:null,selection:null,ride:null,quality:{level:0,fps:60,lowTimer:0,dpr:1},errors:[],frames:0,resizeCount:0,collisionCount:0,exploded:!1,injectError:!1,contextLost:!1,hint:"",hintT:0,labels:[],pops:[],fxQueue:[],flash:0,bannerQ:[],bannerLog:[],bannerCur:null,bannerT:0,audioMuted:!1,hasSave:!1,clock:0,sysMs:{},last:0,primed:!1,saveT:0,galaxyPointsUsed:0,canvas:n,uiRoot:e};t.say=y=>{t.bannerQ.push(y),t.bannerLog.push(y)},t.hintTo=y=>{t.hint=y,t.hintT=2.6},t.audio=Og(),kg(t),rv(t);let i;try{i=new lg({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",logarithmicDepthBuffer:!0,stencil:!1})}catch(y){or(t,y)}i&&(i.setClearColor(460314,1),i.outputColorSpace=Kt,i.toneMapping=uu,i.toneMappingExposure=1.08,i.setPixelRatio(1),i.setSize(n.clientWidth||800,n.clientHeight||600,!1));const r=i?H_(t):null,s=W_(t);t.hasSave=!!localStorage.getItem(Ls);const o={start(){t.audio.ensure(),t.audio.resume(),m(!1),t.phase="void"},continue(){t.audio.ensure(),g()&&(t.phase="play",t.played=!0)},bang(){t.played||(Qg(t),t.phase="play",t.played=!0)},tool(y){if(t.audio.ensure(),y==="people")return $c(t,3);if(y==="weather")return Zc(t,"mix");if(y==="meteor")return jc(t);if(y==="aliens")return eu(t);if(y==="fireworks")return Qc(t);if(y==="rocket")return o.rocket();if(y==="wormhole"){t.sub=null,t.tool=t.tool&&t.tool.type==="wormhole"?null:{type:"wormhole",variant:0},t.tool&&t.hintTo("Tap two spots to link a warp!");return}if(y==="moon"||y==="asteroid"||y==="comet"||y==="nebula"||y==="galaxy"||y==="blackhole"){t.sub=null,t.tool=t.tool&&t.tool.type===y?null:{type:y,variant:0};return}t.sub===y?(t.sub=null,t.tool=null):(t.sub=y,t.tool=null)},arm(y,x){t.tool={type:y==="star"?"star":"planet",variant:x},t.audio.tap()},spawnSub(y,x){y==="nature"?Jc(t,x):Kc(t,x)},time(y){t.timeMode=y},yearSpeed(y){(y===1||y===10||y===100||y===1e3)&&(t.yearSpeed=y)},mute(){t.audioMuted=t.audio.toggle()},save(){v(),t.hintTo("Saved!")},load(){g()?t.hintTo("Loaded!"):t.hintTo("No universe saved")},cycleCam(){A()},follow(){if(!t.selection){t.hintTo("Tap something!");return}t.cam.follow=t.selection,(t.cam.mode==="ground"||t.cam.mode==="ride")&&(mn(t),t.cam.mode="space")},home(){lu(t)},zoomAll(){Y_(t)},rocket(){t.rocket.alive||w(),mn(t),t.cam.mode="rocket",t.rocket.fly=!0},fly(){t.rocket.alive||o.rocket(),t.rocket.fly=!t.rocket.fly},boost(y){y&&!t.rocket.alive&&o.rocket(),t.rocket.boost=!!y,y&&(t.audio.whoosh(),t.cam.mode!=="rocket"&&(mn(t),t.cam.mode="rocket"))},hop(){mn(t),t.cam.mode="space",t.ride=null},orbits(){Bc(t,!t.orbits)},smash(){Hc(t)},reset(){m(!0),t.phase="void"},mapJump(y,x){mn(t),t.cam.mode="space",t.cam.target.set(y,0,x),t.cam.dist<500&&(t.cam.dist=900)},orbit(y,x){const _=t.cam;_.mode==="planet"?(_.planetYaw-=y*.005,_.planetPitch=pt(_.planetPitch-x*.005,-1.15,1.15)):_.mode==="ground"?(_.groundYaw-=y*.006,_.groundPitch=pt(_.groundPitch-x*.004,-.35,.85)):(_.yaw-=y*.005,_.pitch=pt(_.pitch-x*.005,-1.2,1.2))},zoom(y){const x=t.cam;if(x.mode==="planet"){const _=p(),C=_?_.radius*1.45:2;x.planetDist=pt(x.planetDist*y,C,$r)}else x.mode==="rocket"||x.mode==="ride"?x.rideDist=pt(x.rideDist*y,1.2,24):x.dist=pt(x.dist*y,qu,$r)},pan(y,x){const _=t.camera,C=Math.max(4,t.cam.dist),I=n.getBoundingClientRect(),B=2*Math.tan(_.fov*Math.PI/180/2)*C/Math.max(1,I.height);rr.setFromMatrixColumn(_.matrix,0),sr.setFromMatrixColumn(_.matrix,1),t.cam.target.addScaledVector(rr,-y*B),t.cam.target.addScaledVector(sr,x*B)},steer(y,x){const _=t.rocket;_.yaw-=y*.004,_.pitch=pt(_.pitch-x*.004,-1.15,1.15)},rideSteer(y){const x=t.ride;if(!x)return;const _=t.motos.items[x.i];!_||!_.alive||(_.speed=pt((_.speed||1)-y*.02,.35,3.2))},place(y,x,_,C,I,B){U(y,x,_,C,I,B)},tap(y,x){const _=Bv(t,y,x);if(_&&kv(t,_))return;const C=Xv(t,y,x);if(C){t.ride={i:C.i,gen:C.gen},mn(t),t.cam.mode="ride",t.audio.tap();return}const I=L(y,x);t.selection=I?{id:I.id,gen:I.gen}:null}};K_(t,o),$_(t,o),n.addEventListener("webglcontextlost",y=>{y.preventDefault(),t.contextLost=!0},!1),n.addEventListener("webglcontextrestored",()=>{t.contextLost=!1},!1);let a={w:0,h:0,d:0};function l(){const y=n.clientWidth|0,x=n.clientHeight|0,_=Uc(navigator.userAgent,navigator.platform,navigator.maxTouchPoints||0,window.devicePixelRatio||1,t.quality.level);t.quality.dpr=_,!(y===a.w&&x===a.h&&Math.abs(_-a.d)<.001)&&(y<2||x<2||!i||(a={w:y,h:x,d:_},i.setPixelRatio(_),i.setSize(y,x,!1),s.aspect=y/Math.max(1,x),s.updateProjectionMatrix(),t.resizeCount+=1))}function c(y){const x=t.quality;y>1e-4&&y<.12&&(x.fps=x.fps*.9+1/y*.1),!(t.frames<90)&&(x.fps<40?x.lowTimer+=y:x.lowTimer=Math.max(0,x.lowTimer-y*.5),x.lowTimer>3&&x.level<2&&(x.level+=1,x.lowTimer=0))}function u(y){t.frames+=1,t.primed?(t.realDt=Math.min(.05,Math.max(0,(y-t.last)/1e3)),t.last=y):(t.primed=!0,t.last=y,t.realDt=1/60);const x=Ng[t.timeMode]??1;t.timeScale=x,t.visualDt=t.realDt*x,t.civDt=t.visualDt*t.yearSpeed,t.clock+=t.visualDt,t.hintT=Math.max(0,t.hintT-t.realDt),t.flash=Math.max(0,(t.flash||0)-t.realDt*1.4);const _=(C,I)=>{const B=performance.now();try{I()}catch(V){or(t,V)}const q=performance.now()-B;t.sysMs[C]=t.sysMs[C]?t.sysMs[C]*.85+q*.15:q};_("resize",()=>l()),_("quality",()=>c(t.realDt)),_("physics",()=>{let C=t.visualDt,I=0;for(;C>1e-5&&I<3;){const B=Math.min(.03333333333333333,C);Wg(t,B),C-=B,I+=1}}),_("collide",()=>Zg(t)),_("civ",()=>{t.phase==="play"&&cv(t)}),_("camera",()=>au(t,t.realDt)),_("world",()=>{r&&r.update(s)}),_("ui",()=>h()),_("render",()=>{i&&r&&!t.contextLost&&i.render(r.scene,s)});try{t.saveT+=t.realDt,t.phase==="play"&&t.played&&t.saveT>8&&(t.saveT=0,v())}catch(C){or(t,C)}}let f=null;function h(){f&&f.update()}function d(y){requestAnimationFrame(d);try{u(y)}catch(x){or(t,x)}}function m(y){if(Ja(t),Ka(t),t.year=1,t.milestones={fire:!1,cars:!1,moto:!1,trains:!1,cruise:!1,planes:!1,helis:!1,subs:!1,rockets:!1},t.orbits=!1,t.countdown=null,t.wormPending=null,t.made={stars:0,planets:0,galaxies:0},t.galaxyPointsUsed=0,t.played=!1,t.rocket.alive=!1,t.rocket.fly=!1,t.rocket.boost=!1,t.selection=null,t.ride=null,t.tool=null,t.sub=null,t.collisionCount=0,t.cam.follow=null,y){try{localStorage.removeItem(Ls)}catch{}t.hasSave=!1}lu(t)}function v(){try{const y=t.rocket,x={v:1,year:t.year,yearSpeed:t.yearSpeed,timeMode:t.timeMode,milestones:t.milestones,made:t.made,orbits:t.orbits?1:0,bodies:ev(t),civ:Hv(t),rocket:y.alive?{px:y.px,py:y.py,pz:y.pz,vx:y.vx,vy:y.vy,vz:y.vz,yaw:y.yaw,pitch:y.pitch}:null};return localStorage.setItem(Ls,JSON.stringify(x)),t.hasSave=!0,!0}catch(y){return or(t,y),!1}}function g(){try{const y=localStorage.getItem(Ls);if(!y)return!1;const x=JSON.parse(y);return!x||x.v!==1?!1:(Ja(t),Ka(t),t.made={stars:0,planets:0,galaxies:0},t.galaxyPointsUsed=0,tv(t,x.bodies),x.made&&(t.made={stars:x.made.stars|0,planets:x.made.planets|0,galaxies:x.made.galaxies|0}),Wv(t,x.civ),t.year=x.year||1,t.yearSpeed=[1,10,100,1e3].includes(x.yearSpeed)?x.yearSpeed:1,t.timeMode=x.timeMode||"normal",t.milestones=Object.assign({fire:!1,cars:!1,moto:!1,trains:!1,cruise:!1,planes:!1,helis:!1,subs:!1,rockets:!1},x.milestones||{}),t.orbits=!!x.orbits,x.rocket?(Object.assign(t.rocket,x.rocket),t.rocket.alive=!0):t.rocket.alive=!1,t.phase="play",t.played=!0,t.hasSave=!0,!0)}catch(y){return or(t,y),!1}}function p(){const y=t.bodies[t.cam.focusId];return!y||!y.alive||y.gen!==t.cam.focusGen||y.kind!=="planet"?null:y}function A(){const y=["space","planet","ground","rocket"];if(t.cam.mode==="ride"){mn(t),t.cam.mode="space",t.ride=null;return}const x=Math.max(0,y.indexOf(t.cam.mode)),_=y[(x+1)%y.length];if(_==="planet"||_==="ground"){const C=t.selection&&t.bodies[t.selection.id],I=C&&C.alive&&C.kind==="planet"&&C.gen===t.selection.gen?C:Jn(t);if(!I){t.hintTo("Look at a planet!");return}if(t.cam.focusId=I.id,t.cam.focusGen=I.gen,_==="planet"&&(t.cam.planetDist=I.radius*4.2),_==="ground"){Vt.set(s.position.x-I.px,s.position.y-I.py,s.position.z-I.pz);const B=I.q.clone().invert();Vt.applyQuaternion(B).normalize(),t.cam.gLx=Vt.x,t.cam.gLy=Vt.y,t.cam.gLz=Vt.z,t.cam.groundYaw=0,t.cam.groundPitch=.22}}_==="rocket"&&!t.rocket.alive&&w(),mn(t),t.cam.mode=_}function w(){s.getWorldDirection(Vt);const y=t.rocket;y.alive=!0,y.px=s.position.x+Vt.x*8,y.py=s.position.y+Vt.y*8,y.pz=s.position.z+Vt.z*8,y.vx=0,y.vy=0,y.vz=0,y.pitch=Math.asin(pt(Vt.y,-1,1)),y.yaw=Math.atan2(Vt.x,Vt.z),y.fly=!0}t.onLaunch=y=>{const x=Et(t,y.planetId,y.planetGen);if(!x)return;const _=new D,C=new D;rn(x,y.lx,y.ly,y.lz,x.radius*.35,_,C);const I=t.rocket;I.alive=!0,I.px=_.x,I.py=_.y,I.pz=_.z,I.vx=C.x*6,I.vy=C.y*6,I.vz=C.z*6,I.pitch=Math.asin(pt(C.y,-1,1)),I.yaw=Math.atan2(C.x,C.z),I.fly=!0,I.boost=!0,I.launchFrom=x.id,I.seededTown=!1,I.portalT=0,I.portalSkip=-1,mn(t),t.cam.mode="rocket",setTimeout(()=>{I.boost=!1},1600)},t.onLand=y=>{!y||y.kind!=="planet"||(S(y),t.say("A new town begins!"),t.audio&&t.audio.milestone())};function S(y){for(let x=0;x<2;x++){const _=t.people.alloc();if(!_)break;const C=Math.random()*2-1,I=Math.random()*Math.PI*2,B=Math.sqrt(Math.max(0,1-C*C));_.planet=y.id,_.pgen=y.gen,_.lx=B*Math.cos(I),_.ly=C,_.lz=B*Math.sin(I),_.heading=Math.random()*6,_.phase=0,_.alien=0,_.state=1,_.build=5,_.hidden=0,_.wave=0}}function U(y,x,_,C,I,B){const q=t.tool;if(!q||t.phase!=="play")return;if(q.type==="wormhole"){const me=n.getBoundingClientRect();Wn.x=(y-me.left)/me.width*2-1,Wn.y=-((x-me.top)/me.height)*2+1,Hn.setFromCamera(Wn,s);const fe=Hn.ray.origin,be=Hn.ray.direction,Le=pt(t.cam.dist*.48,6,4e3),Fe=Ui(t,{kind:"wormhole",x:fe.x+be.x*Le,y:fe.y+be.y*Le,z:fe.z+be.z*Le,orbit:!1,seedLife:!1});if(!Fe){t.hintTo("No room for another warp!");return}let ve=0;for(const ae of t.bodies)ae.alive&&ae.kind==="wormhole"&&(ve+=1);if(ve>16&&t.hintTo("That is enough warps!"),!t.wormPending)t.wormPending={id:Fe.id,gen:Fe.gen},t.hintTo("Tap the other end!");else{const ae=Et(t,t.wormPending.id,t.wormPending.gen);ae&&ae.id!==Fe.id&&(Fe.pair=ae.id,Fe.pairGen=ae.gen,ae.pair=Fe.id,ae.pairGen=Fe.gen,t.say("Warp linked!")),t.wormPending=null}t.audio.tap();return}const V=n.getBoundingClientRect();Wn.x=(y-V.left)/V.width*2-1,Wn.y=-((x-V.top)/V.height)*2+1,Hn.setFromCamera(Wn,s);const H=Hn.ray.origin,Z=Hn.ray.direction;let X=H.x+Z.x*pt(t.cam.dist*.48,6,4e3),he=H.y+Z.y*pt(t.cam.dist*.48,6,4e3),re=H.z+Z.z*pt(t.cam.dist*.48,6,4e3),ge=null;if(q.type==="moon"){let me=null,fe=1e9;for(const be of t.bodies){if(!be.alive||be.kind!=="planet")continue;const Le=H.x-be.px,Fe=H.y-be.py,ve=H.z-be.pz,ae=Le*Z.x+Fe*Z.y+ve*Z.z,gt=Le*Le+Fe*Fe+ve*ve-be.radius*be.radius,F=ae*ae-gt;if(F<0)continue;const Nt=-ae-Math.sqrt(F);Nt>0&&Nt<fe&&(fe=Nt,me=be)}if(me){ge=me;const be=Z.x,Le=Z.y,Fe=Z.z;X=me.px+be*(me.radius+3.2),he=me.py+Le*(me.radius+3.2),re=me.pz+Fe*(me.radius+3.2)}}let De=0,Ye=0,j=0;if(B){const me=pt(t.cam.dist*.48,6,4e3),fe=2*Math.tan(s.fov*Math.PI/180/2)*me/Math.max(1,V.height);rr.setFromMatrixColumn(s.matrix,0),sr.setFromMatrixColumn(s.matrix,1);const be=fe/Math.max(.05,I);De=(-_*rr.x+-C*sr.x)*be,Ye=(-_*rr.y+-C*sr.y)*be,j=(-_*rr.z+-C*sr.z)*be;const Le=Math.hypot(De,Ye,j);Le>70&&(De*=70/Le,Ye*=70/Le,j*=70/Le)}const le=Ui(t,{kind:q.type,variant:q.variant|0,x:X,y:he,z:re,vx:De,vy:Ye,vz:j,orbit:!B,keepVel:!!B,seedLife:!0});le?(t.audio.tap(),ge&&!B&&(le.parent=ge.id,le.parentGen=ge.gen)):t.hintTo("The universe is full!")}function L(y,x){const _=n.getBoundingClientRect();Wn.x=(y-_.left)/_.width*2-1,Wn.y=-((x-_.top)/_.height)*2+1,Hn.setFromCamera(Wn,s);const C=Hn.ray.origin,I=Hn.ray.direction;let B=null,q=1e9;for(const V of t.bodies){if(!V.alive||V.kind==="nebula")continue;const H=C.x-V.px,Z=C.y-V.py,X=C.z-V.pz,he=H*I.x+Z*I.y+X*I.z,re=(V.vis||V.radius)*(V.kind==="galaxy"?.4:1),ge=H*H+Z*Z+X*X-re*re,De=he*he-ge;if(De<0)continue;const Ye=-he-Math.sqrt(De);Ye>0&&Ye<q&&(q=Ye,B=V)}return B}const P={get frames(){return t.frames},get year(){return t.year},get errors(){return t.errors.slice()},chooseDpr:Uc,breakOnce(){t.injectError=!0},start(){o.start()},bang(){o.bang()},spawn(y,x,_,C,I,B=0,q=0,V=0,H={}){const Z=Ui(t,{kind:y,variant:x,x:_,y:C,z:I,vx:B,vy:q,vz:V,orbit:!!H.orbit,seedLife:H.seedLife!==!1&&!!H.orbit});return Z?Z.id:-1},spawnPeople(){return $c(t,3)},spawnNature(y){return Jc(t,y)},spawnAnimal(y){return Kc(t,y)},weather(y){return Zc(t,y||"mix")},meteor(){return jc(t)},setOrbits(y){Bc(t,!!y)},bodyPos(y){const x=t.bodies[y];return!x||!x.alive?null:{x:x.px,y:x.py,z:x.pz,anchored:!!x.anchored}},spawnAliens(){return eu(t)},fireworks(){Qc(t)},setYearSpeed(y){o.yearSpeed(y)},setYear(y){t.year=y},setTime(y){t.timeMode=y},lookAt(y,x,_,C){t.cam.target.set(y,x,_),C&&(t.cam.dist=C),t.cam.mode="space",t.cam.blend=1,au(t,.016)},cameraMode(y){if(y==="planet"||y==="ground"){const x=Jn(t);if(x&&(t.cam.focusId=x.id,t.cam.focusGen=x.gen,y==="planet"&&(t.cam.planetDist=x.radius*4),y==="ground")){Vt.set(s.position.x-x.px,s.position.y-x.py,s.position.z-x.pz).normalize();const _=x.q.clone().invert();Vt.applyQuaternion(_).normalize(),t.cam.gLx=Vt.x,t.cam.gLy=Vt.y,t.cam.gLz=Vt.z}}mn(t),t.cam.mode=y},smash(){Hc(t)},save(){return v()},load(){return g()},snapshot(){const y=V=>V?V.items.reduce((H,Z)=>H+(Z.alive?1:0),0):0;let x=!0,_=0,C=1;for(const V of t.bodies)V.alive&&((!Number.isFinite(V.px)||!Number.isFinite(V.vx))&&(x=!1),_=Math.max(_,Math.hypot(V.vx,V.vy,V.vz)));for(const V of t.buildings.items)V.alive&&V.kind==="house"&&(C=Math.max(C,V.level||1));let I=0,B=0;for(const V of t.nature.items)V.alive&&(V.type<=3?I+=1:V.type===4&&(B+=1));const q=document.getElementById("banner");return{frames:t.frames,year:t.year,yearSpeed:t.yearSpeed,timeMode:t.timeMode,phase:t.phase,errors:t.errors.slice(),exploded:t.exploded,collisions:t.collisionCount,resizeCount:t.resizeCount,dpr:t.quality.dpr,quality:t.quality.level,bodies:t.bodies.reduce((V,H)=>V+(H.alive?1:0),0),people:y(t.people),buildings:y(t.buildings),trees:I,rocks:B,animals:y(t.animals),fossils:y(t.fossils),roads:y(t.roads),cars:y(t.cars),motos:y(t.motos),trucks:y(t.trucks),fires:y(t.fires),planes:y(t.planes),boats:y(t.boats),stations:y(t.stations),moonbases:y(t.moonbases),astronauts:y(t.astronauts),tornados:y(t.tornados),clouds:y(t.clouds),ufos:y(t.ufos),trains:y(t.trains),rails:y(t.rails),helis:y(t.helis),orbits:!!t.orbits,finite:x,maxSpeed:_,maxLevel:C,camMode:t.cam.mode,bannerText:q&&!q.hidden?q.textContent:"",bannerLog:t.bannerLog.slice(),queue:t.bannerQ.length,made:{...t.made},sysMs:{...t.sysMs}}}};return f=t._ui,f||(f={update(){document.body.dataset.phase=t.phase;const y=document.getElementById("year-label");y&&(y.textContent=`Year ${Math.floor(t.year)}  ·  ${t.yearSpeed}×`);const x=document.getElementById("banner");x&&(!t.bannerCur&&t.bannerQ.length&&(t.bannerCur=t.bannerQ.shift(),t.bannerT=0),t.bannerCur&&(t.bannerT+=t.realDt||0,x.hidden=!1,x.textContent=t.bannerCur,t.bannerT>3.3&&(t.bannerCur=null,x.hidden=!0)));const _=document.getElementById("flash");_&&(_.style.opacity=String(Math.max(0,t.flash||0)))}}),requestAnimationFrame(d),t.api=P,{api:P,state:t}}const j_=document.getElementById("view"),Q_=document.getElementById("ui");document.addEventListener("gesturestart",n=>n.preventDefault(),{passive:!1});document.addEventListener("gesturechange",n=>n.preventDefault(),{passive:!1});document.addEventListener("touchmove",n=>{n.target.closest&&n.target.closest(".scroll")||n.preventDefault()},{passive:!1});const ex=Z_(j_,Q_);window.__GAME__=ex.api;"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
