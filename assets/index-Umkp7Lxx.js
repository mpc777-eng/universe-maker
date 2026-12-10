(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ha="170",Ju=0,hl=1,Zu=2,jc=1,Ku=2,Vn=3,ai=0,Qt=1,Sn=2,si=0,hr=1,lr=2,dl=3,pl=4,ju=5,Ti=100,Qu=101,ef=102,tf=103,nf=104,rf=200,sf=201,of=202,af=203,Jo=204,Zo=205,lf=206,cf=207,uf=208,ff=209,hf=210,df=211,pf=212,mf=213,gf=214,Ko=0,jo=1,Qo=2,vr=3,ea=4,ta=5,na=6,ia=7,Wa=0,vf=1,_f=2,oi=0,xf=1,yf=2,Mf=3,Qc=4,Sf=5,bf=6,Ef=7,eu=300,_r=301,xr=302,ra=303,sa=304,Ys=306,oa=1e3,Ci=1001,aa=1002,rn=1003,Tf=1004,jr=1005,Rn=1006,io=1007,Ri=1008,Xn=1009,tu=1010,nu=1011,Hr=1012,Xa=1013,Li=1014,Pn=1015,qr=1016,qa=1017,Ya=1018,yr=1020,iu=35902,ru=1021,su=1022,En=1023,ou=1024,au=1025,dr=1026,Mr=1027,$a=1028,Ja=1029,lu=1030,Za=1031,Ka=1033,Rs=33776,Ps=33777,Ls=33778,Ds=33779,la=35840,ca=35841,ua=35842,fa=35843,ha=36196,da=37492,pa=37496,ma=37808,ga=37809,va=37810,_a=37811,xa=37812,ya=37813,Ma=37814,Sa=37815,ba=37816,Ea=37817,Ta=37818,wa=37819,Aa=37820,Ca=37821,Us=36492,Ra=36494,Pa=36495,cu=36283,La=36284,Da=36285,Ua=36286,wf=3200,Af=3201,uu=0,Cf=1,ni="",Xt="srgb",Tr="srgb-linear",$s="linear",ft="srgb",Gi=7680,ml=519,Rf=512,Pf=513,Lf=514,fu=515,Df=516,Uf=517,If=518,Nf=519,gl=35044,vl="300 es",Hn=2e3,Os=2001;class wr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ro=Math.PI/180,Ia=180/Math.PI;function Yr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function Bt(n,e,t){return Math.max(e,Math.min(t,n))}function zf(n,e){return(n%e+e)%e}function so(n,e,t){return(1-t)*n+t*e}function Pr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function jt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Pe{constructor(e=0,t=0){Pe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(e,t,i,r,s,o,a,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],g=i[8],v=r[0],m=r[3],p=r[6],w=r[1],E=r[4],M=r[7],U=r[2],P=r[5],_=r[8];return s[0]=o*v+a*w+l*U,s[3]=o*m+a*E+l*P,s[6]=o*p+a*M+l*_,s[1]=c*v+u*w+f*U,s[4]=c*m+u*E+f*P,s[7]=c*p+u*M+f*_,s[2]=h*v+d*w+g*U,s[5]=h*m+d*E+g*P,s[8]=h*p+d*M+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,d=c*s-o*l,g=t*f+i*h+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=f*v,e[1]=(r*c-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=h*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(oo.makeScale(e,t)),this}rotate(e){return this.premultiply(oo.makeRotation(-e)),this}translate(e,t){return this.premultiply(oo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const oo=new Xe;function hu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Bs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ff(){const n=Bs("canvas");return n.style.display="block",n}const _l={};function Or(n){n in _l||(_l[n]=!0,console.warn(n))}function Of(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Bf(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function kf(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const st={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ft&&(n.r=Wn(n.r),n.g=Wn(n.g),n.b=Wn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ft&&(n.r=pr(n.r),n.g=pr(n.g),n.b=pr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ni?$s:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Wn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const xl=[.64,.33,.3,.6,.15,.06],yl=[.2126,.7152,.0722],Ml=[.3127,.329],Sl=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bl=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[Tr]:{primaries:xl,whitePoint:Ml,transfer:$s,toXYZ:Sl,fromXYZ:bl,luminanceCoefficients:yl,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:xl,whitePoint:Ml,transfer:ft,toXYZ:Sl,fromXYZ:bl,luminanceCoefficients:yl,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}});let Vi;class Gf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vi===void 0&&(Vi=Bs("canvas")),Vi.width=e.width,Vi.height=e.height;const i=Vi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Vi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Bs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Wn(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wn(t[i]/255)*255):t[i]=Wn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vf=0;class du{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Yr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ao(r[o].image)):s.push(ao(r[o]))}else s=ao(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function ao(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hf=0;class qt extends wr{constructor(e=qt.DEFAULT_IMAGE,t=qt.DEFAULT_MAPPING,i=Ci,r=Ci,s=Rn,o=Ri,a=En,l=Xn,c=qt.DEFAULT_ANISOTROPY,u=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Yr(),this.name="",this.source=new du(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oa:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case aa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oa:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case aa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=eu;qt.DEFAULT_ANISOTROPY=1;class xt{constructor(e=0,t=0,i=0,r=1){xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,M=(d+1)/2,U=(p+1)/2,P=(u+h)/4,_=(f+v)/4,A=(g+m)/4;return E>M&&E>U?E<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(E),r=P/i,s=_/i):M>U?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=P/r,s=A/r):U<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(U),i=_/s,r=A/s),this.set(i,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(f-v)/w,this.z=(h-u)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wf extends wr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new qt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new du(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Di extends Wf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class pu extends qt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xf extends qt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const h=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(f!==v||l!==h||c!==d||u!==g){let m=1-a;const p=l*h+c*d+u*g+f*v,w=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const U=Math.sqrt(E),P=Math.atan2(U,p*w);m=Math.sin(m*P)/U,a=Math.sin(a*P)/U}const M=a*w;if(l=l*m+h*M,c=c*m+d*M,u=u*m+g*M,f=f*m+v*M,m===1-a){const U=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=U,c*=U,u*=U,f*=U}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*f+l*d-c*h,e[t+1]=l*g+u*h+c*f-a*d,e[t+2]=c*g+u*d+a*h-l*f,e[t+3]=u*g-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,i=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(El.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(El.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lo.copy(this).projectOnVector(e),this.sub(lo)}reflect(e){return this.sub(lo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lo=new D,El=new qn;class Ii{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mn):mn.fromBufferAttribute(s,o),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qr.copy(i.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),es.subVectors(this.max,Lr),Hi.subVectors(e.a,Lr),Wi.subVectors(e.b,Lr),Xi.subVectors(e.c,Lr),$n.subVectors(Wi,Hi),Jn.subVectors(Xi,Wi),pi.subVectors(Hi,Xi);let t=[0,-$n.z,$n.y,0,-Jn.z,Jn.y,0,-pi.z,pi.y,$n.z,0,-$n.x,Jn.z,0,-Jn.x,pi.z,0,-pi.x,-$n.y,$n.x,0,-Jn.y,Jn.x,0,-pi.y,pi.x,0];return!co(t,Hi,Wi,Xi,es)||(t=[1,0,0,0,1,0,0,0,1],!co(t,Hi,Wi,Xi,es))?!1:(ts.crossVectors($n,Jn),t=[ts.x,ts.y,ts.z],co(t,Hi,Wi,Xi,es))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Fn=[new D,new D,new D,new D,new D,new D,new D,new D],mn=new D,Qr=new Ii,Hi=new D,Wi=new D,Xi=new D,$n=new D,Jn=new D,pi=new D,Lr=new D,es=new D,ts=new D,mi=new D;function co(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){mi.fromArray(n,s);const a=r.x*Math.abs(mi.x)+r.y*Math.abs(mi.y)+r.z*Math.abs(mi.z),l=e.dot(mi),c=t.dot(mi),u=i.dot(mi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const qf=new Ii,Dr=new D,uo=new D;class li{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):qf.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);const t=Dr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Dr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(uo)),this.expandByPoint(Dr.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const On=new D,fo=new D,ns=new D,Zn=new D,ho=new D,is=new D,po=new D;class Js{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){fo.copy(e).add(t).multiplyScalar(.5),ns.copy(t).sub(e).normalize(),Zn.copy(this.origin).sub(fo);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ns),a=Zn.dot(this.direction),l=-Zn.dot(ns),c=Zn.lengthSq(),u=Math.abs(1-o*o);let f,h,d,g;if(u>0)if(f=o*l-a,h=o*a-l,g=s*u,f>=0)if(h>=-g)if(h<=g){const v=1/u;f*=v,h*=v,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(fo).addScaledVector(ns,h),d}intersectSphere(e,t){On.subVectors(e.center,this.origin);const i=On.dot(this.direction),r=On.dot(On)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,i,r,s){ho.subVectors(t,e),is.subVectors(i,e),po.crossVectors(ho,is);let o=this.direction.dot(po),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zn.subVectors(this.origin,e);const l=a*this.direction.dot(is.crossVectors(Zn,is));if(l<0)return null;const c=a*this.direction.dot(ho.cross(Zn));if(c<0||l+c>o)return null;const u=-a*Zn.dot(po);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(e,t,i,r,s,o,a,l,c,u,f,h,d,g,v,m){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,h,d,g,v,m)}set(e,t,i,r,s,o,a,l,c,u,f,h,d,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/qi.setFromMatrixColumn(e,0).length(),s=1/qi.setFromMatrixColumn(e,1).length(),o=1/qi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,d=o*f,g=a*u,v=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,d=l*f,g=c*u,v=c*f;t[0]=h+v*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,d=l*f,g=c*u,v=c*f;t[0]=h-v*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,d=o*f,g=a*u,v=a*f;t[0]=l*u,t[4]=g*c-d,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-h*f,t[8]=g*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+g,t[10]=h-v*f}else if(e.order==="XZY"){const h=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=o*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yf,e,$f)}lookAt(e,t,i){const r=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Kn.crossVectors(i,tn),Kn.lengthSq()===0&&(Math.abs(i.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Kn.crossVectors(i,tn)),Kn.normalize(),rs.crossVectors(tn,Kn),r[0]=Kn.x,r[4]=rs.x,r[8]=tn.x,r[1]=Kn.y,r[5]=rs.y,r[9]=tn.y,r[2]=Kn.z,r[6]=rs.z,r[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],w=i[3],E=i[7],M=i[11],U=i[15],P=r[0],_=r[4],A=r[8],x=r[12],y=r[1],L=r[5],O=r[9],B=r[13],k=r[2],$=r[6],H=r[10],Q=r[14],X=r[3],j=r[7],fe=r[11],he=r[15];return s[0]=o*P+a*y+l*k+c*X,s[4]=o*_+a*L+l*$+c*j,s[8]=o*A+a*O+l*H+c*fe,s[12]=o*x+a*B+l*Q+c*he,s[1]=u*P+f*y+h*k+d*X,s[5]=u*_+f*L+h*$+d*j,s[9]=u*A+f*O+h*H+d*fe,s[13]=u*x+f*B+h*Q+d*he,s[2]=g*P+v*y+m*k+p*X,s[6]=g*_+v*L+m*$+p*j,s[10]=g*A+v*O+m*H+p*fe,s[14]=g*x+v*B+m*Q+p*he,s[3]=w*P+E*y+M*k+U*X,s[7]=w*_+E*L+M*$+U*j,s[11]=w*A+E*O+M*H+U*fe,s[15]=w*x+E*B+M*Q+U*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*l*f-r*c*f-s*a*h+i*c*h+r*a*d-i*l*d)+v*(+t*l*d-t*c*h+s*o*h-r*o*d+r*c*u-s*l*u)+m*(+t*c*f-t*a*d-s*o*f+i*o*d+s*a*u-i*c*u)+p*(-r*a*u-t*l*f+t*a*h+r*o*f-i*o*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],w=f*m*c-v*h*c+v*l*d-a*m*d-f*l*p+a*h*p,E=g*h*c-u*m*c-g*l*d+o*m*d+u*l*p-o*h*p,M=u*v*c-g*f*c+g*a*d-o*v*d-u*a*p+o*f*p,U=g*f*l-u*v*l-g*a*h+o*v*h+u*a*m-o*f*m,P=t*w+i*E+r*M+s*U;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const _=1/P;return e[0]=w*_,e[1]=(v*h*s-f*m*s-v*r*d+i*m*d+f*r*p-i*h*p)*_,e[2]=(a*m*s-v*l*s+v*r*c-i*m*c-a*r*p+i*l*p)*_,e[3]=(f*l*s-a*h*s-f*r*c+i*h*c+a*r*d-i*l*d)*_,e[4]=E*_,e[5]=(u*m*s-g*h*s+g*r*d-t*m*d-u*r*p+t*h*p)*_,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*_,e[7]=(o*h*s-u*l*s+u*r*c-t*h*c-o*r*d+t*l*d)*_,e[8]=M*_,e[9]=(g*f*s-u*v*s-g*i*d+t*v*d+u*i*p-t*f*p)*_,e[10]=(o*v*s-g*a*s+g*i*c-t*v*c-o*i*p+t*a*p)*_,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*d-t*a*d)*_,e[12]=U*_,e[13]=(u*v*r-g*f*r+g*i*h-t*v*h-u*i*m+t*f*m)*_,e[14]=(g*a*r-o*v*r-g*i*l+t*v*l+o*i*m-t*a*m)*_,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*h+t*a*h)*_,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,d=s*u,g=s*f,v=o*u,m=o*f,p=a*f,w=l*c,E=l*u,M=l*f,U=i.x,P=i.y,_=i.z;return r[0]=(1-(v+p))*U,r[1]=(d+M)*U,r[2]=(g-E)*U,r[3]=0,r[4]=(d-M)*P,r[5]=(1-(h+p))*P,r[6]=(m+w)*P,r[7]=0,r[8]=(g+E)*_,r[9]=(m-w)*_,r[10]=(1-(h+v))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=qi.set(r[0],r[1],r[2]).length();const o=qi.set(r[4],r[5],r[6]).length(),a=qi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],gn.copy(this);const c=1/s,u=1/o,f=1/a;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=u,gn.elements[5]*=u,gn.elements[6]*=u,gn.elements[8]*=f,gn.elements[9]*=f,gn.elements[10]*=f,t.setFromRotationMatrix(gn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Hn){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r);let d,g;if(a===Hn)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Os)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Hn){const l=this.elements,c=1/(t-e),u=1/(i-r),f=1/(o-s),h=(t+e)*c,d=(i+r)*u;let g,v;if(a===Hn)g=(o+s)*f,v=-2*f;else if(a===Os)g=s*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const qi=new D,gn=new lt,Yf=new D(0,0,0),$f=new D(1,1,1),Kn=new D,rs=new D,tn=new D,Tl=new lt,wl=new qn;class Un{constructor(e=0,t=0,i=0,r=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Bt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Tl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wl.setFromEuler(this),this.setFromQuaternion(wl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class ja{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jf=0;const Al=new D,Yi=new qn,Bn=new lt,ss=new D,Ur=new D,Zf=new D,Kf=new qn,Cl=new D(1,0,0),Rl=new D(0,1,0),Pl=new D(0,0,1),Ll={type:"added"},jf={type:"removed"},$i={type:"childadded",child:null},mo={type:"childremoved",child:null};class Ct extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const e=new D,t=new Un,i=new qn,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new lt},normalMatrix:{value:new Xe}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.premultiply(Yi),this}rotateX(e){return this.rotateOnAxis(Cl,e)}rotateY(e){return this.rotateOnAxis(Rl,e)}rotateZ(e){return this.rotateOnAxis(Pl,e)}translateOnAxis(e,t){return Al.copy(e).applyQuaternion(this.quaternion),this.position.add(Al.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cl,e)}translateY(e){return this.translateOnAxis(Rl,e)}translateZ(e){return this.translateOnAxis(Pl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ss.copy(e):ss.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Ur,ss,this.up):Bn.lookAt(ss,Ur,this.up),this.quaternion.setFromRotationMatrix(Bn),r&&(Bn.extractRotation(r.matrixWorld),Yi.setFromRotationMatrix(Bn),this.quaternion.premultiply(Yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ll),$i.child=e,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jf),mo.child=e,this.dispatchEvent(mo),mo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ll),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,Zf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Ct.DEFAULT_UP=new D(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new D,kn=new D,go=new D,Gn=new D,Ji=new D,Zi=new D,Dl=new D,vo=new D,_o=new D,xo=new D,yo=new xt,Mo=new xt,So=new xt;class bn{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),vn.subVectors(e,t),r.cross(vn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){vn.subVectors(r,t),kn.subVectors(i,t),go.subVectors(e,t);const o=vn.dot(vn),a=vn.dot(kn),l=vn.dot(go),c=kn.dot(kn),u=kn.dot(go),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,d=(c*l-a*u)*h,g=(o*u-a*l)*h;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gn.x),l.addScaledVector(o,Gn.y),l.addScaledVector(a,Gn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return yo.setScalar(0),Mo.setScalar(0),So.setScalar(0),yo.fromBufferAttribute(e,t),Mo.fromBufferAttribute(e,i),So.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(yo,s.x),o.addScaledVector(Mo,s.y),o.addScaledVector(So,s.z),o}static isFrontFacing(e,t,i,r){return vn.subVectors(i,t),kn.subVectors(e,t),vn.cross(kn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),vn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return bn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ji.subVectors(r,i),Zi.subVectors(s,i),vo.subVectors(e,i);const l=Ji.dot(vo),c=Zi.dot(vo);if(l<=0&&c<=0)return t.copy(i);_o.subVectors(e,r);const u=Ji.dot(_o),f=Zi.dot(_o);if(u>=0&&f<=u)return t.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ji,o);xo.subVectors(e,s);const d=Ji.dot(xo),g=Zi.dot(xo);if(g>=0&&d<=g)return t.copy(s);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Zi,a);const m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return Dl.subVectors(s,r),a=(f-u)/(f-u+(d-g)),t.copy(r).addScaledVector(Dl,a);const p=1/(m+v+h);return o=v*p,a=h*p,t.copy(i).addScaledVector(Ji,o).addScaledVector(Zi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},os={h:0,s:0,l:0};function bo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=zf(e,1),t=Bt(t,0,1),i=Bt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=bo(o,s,e+1/3),this.g=bo(o,s,e),this.b=bo(o,s,e-1/3)}return st.toWorkingColorSpace(this,r),this}setStyle(e,t=Xt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const i=mu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return st.fromWorkingColorSpace(Ht.copy(this),e),Math.round(Bt(Ht.r*255,0,255))*65536+Math.round(Bt(Ht.g*255,0,255))*256+Math.round(Bt(Ht.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Ht.copy(this),t);const i=Ht.r,r=Ht.g,s=Ht.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Xt){st.fromWorkingColorSpace(Ht.copy(this),e);const t=Ht.r,i=Ht.g,r=Ht.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(os);const i=so(jn.h,os.h,t),r=so(jn.s,os.s,t),s=so(jn.l,os.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new je;je.NAMES=mu;let Qf=0;class Ni extends wr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Yr(),this.name="",this.blending=hr,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=Zo,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(i.blending=this.blending),this.side!==ai&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jo&&(i.blendSrc=this.blendSrc),this.blendDst!==Zo&&(i.blendDst=this.blendDst),this.blendEquation!==Ti&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ml&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class yn extends Ni{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bt=new D,as=new Pe;class It{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gl,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)as.fromBufferAttribute(this,t),as.applyMatrix3(e),this.setXY(t,as.x,as.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Pr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=jt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pr(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pr(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pr(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array),r=jt(r,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gl&&(e.usage=this.usage),e}}class gu extends It{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class vu extends It{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class pt extends It{constructor(e,t,i){super(new Float32Array(e),t,i)}}let eh=0;const un=new lt,Eo=new Ct,Ki=new D,nn=new Ii,Ir=new Ii,Dt=new D;class Rt extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hu(e)?vu:gu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,i){return un.makeTranslation(e,t,i),this.applyMatrix4(un),this}scale(e,t,i){return un.makeScale(e,t,i),this.applyMatrix4(un),this}lookAt(e){return Eo.lookAt(e),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];nn.setFromBufferAttribute(s),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Dt.addVectors(nn.min,Ir.min),nn.expandByPoint(Dt),Dt.addVectors(nn.max,Ir.max),nn.expandByPoint(Dt)):(nn.expandByPoint(Ir.min),nn.expandByPoint(Ir.max))}nn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Dt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Dt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Dt.fromBufferAttribute(a,c),l&&(Ki.fromBufferAttribute(e,c),Dt.add(Ki)),r=Math.max(r,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new D,l[A]=new D;const c=new D,u=new D,f=new D,h=new Pe,d=new Pe,g=new Pe,v=new D,m=new D;function p(A,x,y){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,x),f.fromBufferAttribute(i,y),h.fromBufferAttribute(s,A),d.fromBufferAttribute(s,x),g.fromBufferAttribute(s,y),u.sub(c),f.sub(c),d.sub(h),g.sub(h);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(L),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(L),a[A].add(v),a[x].add(v),a[y].add(v),l[A].add(m),l[x].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let A=0,x=w.length;A<x;++A){const y=w[A],L=y.start,O=y.count;for(let B=L,k=L+O;B<k;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const E=new D,M=new D,U=new D,P=new D;function _(A){U.fromBufferAttribute(r,A),P.copy(U);const x=a[A];E.copy(x),E.sub(U.multiplyScalar(U.dot(x))).normalize(),M.crossVectors(P,x);const L=M.dot(l[A])<0?-1:1;o.setXYZW(A,E.x,E.y,E.z,L)}for(let A=0,x=w.length;A<x;++A){const y=w[A],L=y.start,O=y.count;for(let B=L,k=L+O;B<k;B+=3)_(e.getX(B+0)),_(e.getX(B+1)),_(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const r=new D,s=new D,o=new D,a=new D,l=new D,c=new D,u=new D,f=new D;if(e)for(let h=0,d=e.count;h<d;h+=3){const g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let p=0;p<u;p++)h[g++]=c[d++]}return new It(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ul=new lt,gi=new Js,ls=new li,Il=new D,cs=new D,us=new D,fs=new D,To=new D,hs=new D,Nl=new D,ds=new D;class Ut extends Ct{constructor(e=new Rt,t=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){hs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(To.fromBufferAttribute(f,e),o?hs.addScaledVector(To,u):hs.addScaledVector(To.sub(t),u))}t.add(hs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ls.copy(i.boundingSphere),ls.applyMatrix4(s),gi.copy(e.ray).recast(e.near),!(ls.containsPoint(gi.origin)===!1&&(gi.intersectSphere(ls,Il)===null||gi.origin.distanceToSquared(Il)>(e.far-e.near)**2))&&(Ul.copy(s).invert(),gi.copy(e.ray).applyMatrix4(Ul),!(i.boundingBox!==null&&gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=w,U=E;M<U;M+=3){const P=a.getX(M),_=a.getX(M+1),A=a.getX(M+2);r=ps(this,p,e,i,c,u,f,P,_,A),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const w=a.getX(m),E=a.getX(m+1),M=a.getX(m+2);r=ps(this,o,e,i,c,u,f,w,E,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=w,U=E;M<U;M+=3){const P=M,_=M+1,A=M+2;r=ps(this,p,e,i,c,u,f,P,_,A),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const w=m,E=m+1,M=m+2;r=ps(this,o,e,i,c,u,f,w,E,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function th(n,e,t,i,r,s,o,a){let l;if(e.side===Qt?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ai,a),l===null)return null;ds.copy(a),ds.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ds);return c<t.near||c>t.far?null:{distance:c,point:ds.clone(),object:n}}function ps(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,cs),n.getVertexPosition(l,us),n.getVertexPosition(c,fs);const u=th(n,e,t,i,cs,us,fs,Nl);if(u){const f=new D;bn.getBarycoord(Nl,cs,us,fs,f),r&&(u.uv=bn.getInterpolatedAttribute(r,a,l,c,f,new Pe)),s&&(u.uv1=bn.getInterpolatedAttribute(s,a,l,c,f,new Pe)),o&&(u.normal=bn.getInterpolatedAttribute(o,a,l,c,f,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new D,materialIndex:0};bn.getNormal(cs,us,fs,h.normal),u.face=h,u.barycoord=f}return u}class Ar extends Rt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2));function g(v,m,p,w,E,M,U,P,_,A,x){const y=M/_,L=U/A,O=M/2,B=U/2,k=P/2,$=_+1,H=A+1;let Q=0,X=0;const j=new D;for(let fe=0;fe<H;fe++){const he=fe*L-B;for(let ze=0;ze<$;ze++){const Qe=ze*y-O;j[v]=Qe*w,j[m]=he*E,j[p]=k,c.push(j.x,j.y,j.z),j[v]=0,j[m]=0,j[p]=P>0?1:-1,u.push(j.x,j.y,j.z),f.push(ze/_),f.push(1-fe/A),Q+=1}}for(let fe=0;fe<A;fe++)for(let he=0;he<_;he++){const ze=h+he+$*fe,Qe=h+he+$*(fe+1),K=h+(he+1)+$*(fe+1),re=h+(he+1)+$*fe;l.push(ze,Qe,re),l.push(Qe,K,re),X+=6}a.addGroup(d,X,x),d+=X,h+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ar(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Sr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function $t(n){const e={};for(let t=0;t<n.length;t++){const i=Sr(n[t]);for(const r in i)e[r]=i[r]}return e}function nh(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function _u(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const ih={clone:Sr,merge:$t};var rh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tn extends Ni{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rh,this.fragmentShader=sh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=nh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class xu extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Hn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new D,zl=new Pe,Fl=new Pe;class hn extends xu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,zl,Fl),t.subVectors(Fl,zl)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ro*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ji=-90,Qi=1;class oh extends Ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new hn(ji,Qi,e,t);r.layers=this.layers,this.add(r);const s=new hn(ji,Qi,e,t);s.layers=this.layers,this.add(s);const o=new hn(ji,Qi,e,t);o.layers=this.layers,this.add(o);const a=new hn(ji,Qi,e,t);a.layers=this.layers,this.add(a);const l=new hn(ji,Qi,e,t);l.layers=this.layers,this.add(l);const c=new hn(ji,Qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class yu extends qt{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:_r,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ah extends Di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new yu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ar(5,5,5),s=new Tn({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:si});s.uniforms.tEquirect.value=t;const o=new Ut(r,s),a=t.minFilter;return t.minFilter===Ri&&(t.minFilter=Rn),new oh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const wo=new D,lh=new D,ch=new Xe;class Si{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=wo.subVectors(i,t).cross(lh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(wo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ch.getNormalMatrix(e),r=this.coplanarPoint(wo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new li,ms=new D;class Zs{constructor(e=new Si,t=new Si,i=new Si,r=new Si,s=new Si,o=new Si){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hn){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],h=r[7],d=r[8],g=r[9],v=r[10],m=r[11],p=r[12],w=r[13],E=r[14],M=r[15];if(i[0].setComponents(l-s,h-c,m-d,M-p).normalize(),i[1].setComponents(l+s,h+c,m+d,M+p).normalize(),i[2].setComponents(l+o,h+u,m+g,M+w).normalize(),i[3].setComponents(l-o,h-u,m-g,M-w).normalize(),i[4].setComponents(l-a,h-f,m-v,M-E).normalize(),t===Hn)i[5].setComponents(l+a,h+f,m+v,M+E).normalize();else if(t===Os)i[5].setComponents(a,f,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(e){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ms.x=r.normal.x>0?e.max.x:e.min.x,ms.y=r.normal.y>0?e.max.y:e.min.y,ms.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ms)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Mu(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function uh(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){const g=f[h],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){const v=f[d];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}class $r extends Rt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const w=p*h-o;for(let E=0;E<c;E++){const M=E*f-s;g.push(M,-w,0),v.push(0,0,1),m.push(E/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){const E=w+c*p,M=w+c*(p+1),U=w+1+c*(p+1),P=w+1+c*p;d.push(E,M,P),d.push(M,U,P)}this.setIndex(d),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $r(e.width,e.height,e.widthSegments,e.heightSegments)}}var fh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hh=`#ifdef USE_ALPHAHASH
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
#endif`,dh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ph=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vh=`#ifdef USE_AOMAP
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
#endif`,_h=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xh=`#ifdef USE_BATCHING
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
#endif`,yh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eh=`#ifdef USE_IRIDESCENCE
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
#endif`,Th=`#ifdef USE_BUMPMAP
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
#endif`,wh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ah=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ch=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ph=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ih=`#define PI 3.141592653589793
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
} // validated`,Nh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zh=`vec3 transformedNormal = objectNormal;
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
#endif`,Fh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hh=`#ifdef USE_ENVMAP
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
#endif`,Wh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xh=`#ifdef USE_ENVMAP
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
#endif`,qh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yh=`#ifdef USE_ENVMAP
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
#endif`,$h=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jh=`#ifdef USE_GRADIENTMAP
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
}`,Qh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nd=`uniform bool receiveShadow;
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
#endif`,id=`#ifdef USE_ENVMAP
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
#endif`,rd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,od=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ld=`PhysicalMaterial material;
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
#endif`,cd=`struct PhysicalMaterial {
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
}`,ud=`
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
#endif`,fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,hd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,md=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_d=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yd=`#if defined( USE_POINTS_UV )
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
#endif`,Md=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ed=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Td=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wd=`#ifdef USE_MORPHTARGETS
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
#endif`,Ad=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ud=`#ifdef USE_NORMALMAP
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
#endif`,Id=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Od=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$d=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jd=`float getShadowMask() {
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
}`,Zd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kd=`#ifdef USE_SKINNING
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
#endif`,jd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qd=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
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
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
}`,_p=`#define DISTANCE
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
}`,xp=`#define DISTANCE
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`uniform float scale;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Ep=`#include <common>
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
}`,Tp=`uniform vec3 diffuse;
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
}`,wp=`#define LAMBERT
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
}`,Ap=`#define LAMBERT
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
}`,Cp=`#define MATCAP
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
}`,Rp=`#define MATCAP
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
}`,Pp=`#define NORMAL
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
}`,Lp=`#define NORMAL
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
}`,Dp=`#define PHONG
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
}`,Up=`#define PHONG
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
}`,Ip=`#define STANDARD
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
}`,Np=`#define STANDARD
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
}`,zp=`#define TOON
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
}`,Fp=`#define TOON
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
}`,Op=`uniform float size;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,Gp=`uniform vec3 color;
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
}`,Vp=`uniform float rotation;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:fh,alphahash_pars_fragment:hh,alphamap_fragment:dh,alphamap_pars_fragment:ph,alphatest_fragment:mh,alphatest_pars_fragment:gh,aomap_fragment:vh,aomap_pars_fragment:_h,batching_pars_vertex:xh,batching_vertex:yh,begin_vertex:Mh,beginnormal_vertex:Sh,bsdfs:bh,iridescence_fragment:Eh,bumpmap_pars_fragment:Th,clipping_planes_fragment:wh,clipping_planes_pars_fragment:Ah,clipping_planes_pars_vertex:Ch,clipping_planes_vertex:Rh,color_fragment:Ph,color_pars_fragment:Lh,color_pars_vertex:Dh,color_vertex:Uh,common:Ih,cube_uv_reflection_fragment:Nh,defaultnormal_vertex:zh,displacementmap_pars_vertex:Fh,displacementmap_vertex:Oh,emissivemap_fragment:Bh,emissivemap_pars_fragment:kh,colorspace_fragment:Gh,colorspace_pars_fragment:Vh,envmap_fragment:Hh,envmap_common_pars_fragment:Wh,envmap_pars_fragment:Xh,envmap_pars_vertex:qh,envmap_physical_pars_fragment:id,envmap_vertex:Yh,fog_vertex:$h,fog_pars_vertex:Jh,fog_fragment:Zh,fog_pars_fragment:Kh,gradientmap_pars_fragment:jh,lightmap_pars_fragment:Qh,lights_lambert_fragment:ed,lights_lambert_pars_fragment:td,lights_pars_begin:nd,lights_toon_fragment:rd,lights_toon_pars_fragment:sd,lights_phong_fragment:od,lights_phong_pars_fragment:ad,lights_physical_fragment:ld,lights_physical_pars_fragment:cd,lights_fragment_begin:ud,lights_fragment_maps:fd,lights_fragment_end:hd,logdepthbuf_fragment:dd,logdepthbuf_pars_fragment:pd,logdepthbuf_pars_vertex:md,logdepthbuf_vertex:gd,map_fragment:vd,map_pars_fragment:_d,map_particle_fragment:xd,map_particle_pars_fragment:yd,metalnessmap_fragment:Md,metalnessmap_pars_fragment:Sd,morphinstance_vertex:bd,morphcolor_vertex:Ed,morphnormal_vertex:Td,morphtarget_pars_vertex:wd,morphtarget_vertex:Ad,normal_fragment_begin:Cd,normal_fragment_maps:Rd,normal_pars_fragment:Pd,normal_pars_vertex:Ld,normal_vertex:Dd,normalmap_pars_fragment:Ud,clearcoat_normal_fragment_begin:Id,clearcoat_normal_fragment_maps:Nd,clearcoat_pars_fragment:zd,iridescence_pars_fragment:Fd,opaque_fragment:Od,packing:Bd,premultiplied_alpha_fragment:kd,project_vertex:Gd,dithering_fragment:Vd,dithering_pars_fragment:Hd,roughnessmap_fragment:Wd,roughnessmap_pars_fragment:Xd,shadowmap_pars_fragment:qd,shadowmap_pars_vertex:Yd,shadowmap_vertex:$d,shadowmask_pars_fragment:Jd,skinbase_vertex:Zd,skinning_pars_vertex:Kd,skinning_vertex:jd,skinnormal_vertex:Qd,specularmap_fragment:ep,specularmap_pars_fragment:tp,tonemapping_fragment:np,tonemapping_pars_fragment:ip,transmission_fragment:rp,transmission_pars_fragment:sp,uv_pars_fragment:op,uv_pars_vertex:ap,uv_vertex:lp,worldpos_vertex:cp,background_vert:up,background_frag:fp,backgroundCube_vert:hp,backgroundCube_frag:dp,cube_vert:pp,cube_frag:mp,depth_vert:gp,depth_frag:vp,distanceRGBA_vert:_p,distanceRGBA_frag:xp,equirect_vert:yp,equirect_frag:Mp,linedashed_vert:Sp,linedashed_frag:bp,meshbasic_vert:Ep,meshbasic_frag:Tp,meshlambert_vert:wp,meshlambert_frag:Ap,meshmatcap_vert:Cp,meshmatcap_frag:Rp,meshnormal_vert:Pp,meshnormal_frag:Lp,meshphong_vert:Dp,meshphong_frag:Up,meshphysical_vert:Ip,meshphysical_frag:Np,meshtoon_vert:zp,meshtoon_frag:Fp,points_vert:Op,points_frag:Bp,shadow_vert:kp,shadow_frag:Gp,sprite_vert:Vp,sprite_frag:Hp},xe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},An={basic:{uniforms:$t([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:$t([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new je(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:$t([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:$t([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:$t([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new je(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:$t([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:$t([xe.points,xe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:$t([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:$t([xe.common,xe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:$t([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:$t([xe.sprite,xe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:$t([xe.common,xe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:$t([xe.lights,xe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};An.physical={uniforms:$t([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const gs={r:0,b:0,g:0},_i=new Un,Wp=new lt;function Xp(n,e,t,i,r,s,o){const a=new je(0);let l=s===!0?0:1,c,u,f=null,h=0,d=null;function g(w){let E=w.isScene===!0?w.background:null;return E&&E.isTexture&&(E=(w.backgroundBlurriness>0?t:e).get(E)),E}function v(w){let E=!1;const M=g(w);M===null?p(a,l):M&&M.isColor&&(p(M,1),E=!0);const U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,E){const M=g(E);M&&(M.isCubeTexture||M.mapping===Ys)?(u===void 0&&(u=new Ut(new Ar(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Sr(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,P,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),_i.copy(E.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Wp.makeRotationFromEuler(_i)),u.material.toneMapped=st.getTransfer(M.colorSpace)!==ft,(f!==M||h!==M.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=M,h=M.version,d=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ut(new $r(2,2),new Tn({name:"BackgroundMaterial",uniforms:Sr(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=st.getTransfer(M.colorSpace)!==ft,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||h!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=M,h=M.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,E){w.getRGB(gs,_u(n)),i.buffers.color.setClear(gs.r,gs.g,gs.b,E,o)}return{getClearColor:function(){return a},setClearColor:function(w,E=1){a.set(w),l=E,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:v,addToRenderList:m}}function qp(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(y,L,O,B,k){let $=!1;const H=f(B,O,L);s!==H&&(s=H,c(s.object)),$=d(y,B,O,k),$&&g(y,B,O,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(y,L,O,B),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function f(y,L,O){const B=O.wireframe===!0;let k=i[y.id];k===void 0&&(k={},i[y.id]=k);let $=k[L.id];$===void 0&&($={},k[L.id]=$);let H=$[B];return H===void 0&&(H=h(l()),$[B]=H),H}function h(y){const L=[],O=[],B=[];for(let k=0;k<t;k++)L[k]=0,O[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:B,object:y,attributes:{},index:null}}function d(y,L,O,B){const k=s.attributes,$=L.attributes;let H=0;const Q=O.getAttributes();for(const X in Q)if(Q[X].location>=0){const fe=k[X];let he=$[X];if(he===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(he=y.instanceColor)),fe===void 0||fe.attribute!==he||he&&fe.data!==he.data)return!0;H++}return s.attributesNum!==H||s.index!==B}function g(y,L,O,B){const k={},$=L.attributes;let H=0;const Q=O.getAttributes();for(const X in Q)if(Q[X].location>=0){let fe=$[X];fe===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(fe=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(fe=y.instanceColor));const he={};he.attribute=fe,fe&&fe.data&&(he.data=fe.data),k[X]=he,H++}s.attributes=k,s.attributesNum=H,s.index=B}function v(){const y=s.newAttributes;for(let L=0,O=y.length;L<O;L++)y[L]=0}function m(y){p(y,0)}function p(y,L){const O=s.newAttributes,B=s.enabledAttributes,k=s.attributeDivisors;O[y]=1,B[y]===0&&(n.enableVertexAttribArray(y),B[y]=1),k[y]!==L&&(n.vertexAttribDivisor(y,L),k[y]=L)}function w(){const y=s.newAttributes,L=s.enabledAttributes;for(let O=0,B=L.length;O<B;O++)L[O]!==y[O]&&(n.disableVertexAttribArray(O),L[O]=0)}function E(y,L,O,B,k,$,H){H===!0?n.vertexAttribIPointer(y,L,O,k,$):n.vertexAttribPointer(y,L,O,B,k,$)}function M(y,L,O,B){v();const k=B.attributes,$=O.getAttributes(),H=L.defaultAttributeValues;for(const Q in $){const X=$[Q];if(X.location>=0){let j=k[Q];if(j===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),j!==void 0){const fe=j.normalized,he=j.itemSize,ze=e.get(j);if(ze===void 0)continue;const Qe=ze.buffer,K=ze.type,re=ze.bytesPerElement,we=K===n.INT||K===n.UNSIGNED_INT||j.gpuType===Xa;if(j.isInterleavedBufferAttribute){const ce=j.data,Ae=ce.stride,Ue=j.offset;if(ce.isInstancedInterleavedBuffer){for(let ke=0;ke<X.locationSize;ke++)p(X.location+ke,ce.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ke=0;ke<X.locationSize;ke++)m(X.location+ke);n.bindBuffer(n.ARRAY_BUFFER,Qe);for(let ke=0;ke<X.locationSize;ke++)E(X.location+ke,he/X.locationSize,K,fe,Ae*re,(Ue+he/X.locationSize*ke)*re,we)}else{if(j.isInstancedBufferAttribute){for(let ce=0;ce<X.locationSize;ce++)p(X.location+ce,j.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ce=0;ce<X.locationSize;ce++)m(X.location+ce);n.bindBuffer(n.ARRAY_BUFFER,Qe);for(let ce=0;ce<X.locationSize;ce++)E(X.location+ce,he/X.locationSize,K,fe,he*re,he/X.locationSize*ce*re,we)}}else if(H!==void 0){const fe=H[Q];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(X.location,fe);break;case 3:n.vertexAttrib3fv(X.location,fe);break;case 4:n.vertexAttrib4fv(X.location,fe);break;default:n.vertexAttrib1fv(X.location,fe)}}}}w()}function U(){A();for(const y in i){const L=i[y];for(const O in L){const B=L[O];for(const k in B)u(B[k].object),delete B[k];delete L[O]}delete i[y]}}function P(y){if(i[y.id]===void 0)return;const L=i[y.id];for(const O in L){const B=L[O];for(const k in B)u(B[k].object),delete B[k];delete L[O]}delete i[y.id]}function _(y){for(const L in i){const O=i[L];if(O[y.id]===void 0)continue;const B=O[y.id];for(const k in B)u(B[k].object),delete B[k];delete O[y.id]}}function A(){x(),o=!0,s!==r&&(s=r,c(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:x,dispose:U,releaseStatesOfGeometry:P,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function Yp(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];t.update(d,i,1)}function l(c,u,f,h){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*h[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $p(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==En&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const A=_===qr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Xn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==Pn&&!A)}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:U,maxSamples:P}}function Jp(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Si,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const w=s?0:i,E=w*4;let M=p.clippingState||null;l.value=M,M=u(g,h,E,d);for(let U=0;U!==E;++U)M[U]=t[U];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,w=h.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,M=d;E!==v;++E,M+=4)o.copy(f[E]).applyMatrix4(w,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Zp(n){let e=new WeakMap;function t(o,a){return a===ra?o.mapping=_r:a===sa&&(o.mapping=xr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ra||a===sa)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new ah(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Su extends xu{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const cr=4,Ol=[.125,.215,.35,.446,.526,.582],wi=20,Ao=new Su,Bl=new je;let Co=null,Ro=0,Po=0,Lo=!1;const bi=(1+Math.sqrt(5))/2,er=1/bi,kl=[new D(-bi,er,0),new D(bi,er,0),new D(-er,0,bi),new D(er,0,bi),new D(0,bi,-er),new D(0,bi,er),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Gl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Co,Ro,Po),this._renderer.xr.enabled=Lo,e.scissorTest=!1,vs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_r||e.mapping===xr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:qr,format:En,colorSpace:Tr,depthBuffer:!1},r=Vl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vl(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kp(s)),this._blurMaterial=jp(s,e,t)}return r}_compileMaterial(e){const t=new Ut(this._lodPlanes[0],e);this._renderer.compile(t,Ao)}_sceneToCubeUV(e,t,i,r){const a=new hn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Bl),u.toneMapping=oi,u.autoClear=!1;const d=new yn({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),g=new Ut(new Ar,d);let v=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,v=!0):(d.color.copy(Bl),v=!0);for(let p=0;p<6;p++){const w=p%3;w===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):w===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const E=this._cubeSize;vs(r,w*E,p>2?E:0,E,E),u.setRenderTarget(r),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===_r||e.mapping===xr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hl());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;vs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Ao)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=kl[(r-s-1)%kl.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Ut(this._lodPlanes[r],c),h=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*wi-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):wi;m>wi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);const p=[];let w=0;for(let _=0;_<wi;++_){const A=_/v,x=Math.exp(-A*A/2);p.push(x),_===0?w+=x:_<m&&(w+=2*x)}for(let _=0;_<p.length;_++)p[_]=p[_]/w;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:E}=this;h.dTheta.value=g,h.mipInt.value=E-i;const M=this._sizeLods[r],U=3*M*(r>E-cr?r-E+cr:0),P=4*(this._cubeSize-M);vs(t,U,P,3*M,2*M),l.setRenderTarget(t),l.render(f,Ao)}}function Kp(n){const e=[],t=[],i=[];let r=n;const s=n-cr+1+Ol.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-cr?l=Ol[o-n+cr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,v=3,m=2,p=1,w=new Float32Array(v*g*d),E=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let P=0;P<d;P++){const _=P%3*2/3-1,A=P>2?0:-1,x=[_,A,0,_+2/3,A,0,_+2/3,A+1,0,_,A,0,_+2/3,A+1,0,_,A+1,0];w.set(x,v*g*P),E.set(h,m*g*P);const y=[P,P,P,P,P,P];M.set(y,p*g*P)}const U=new Rt;U.setAttribute("position",new It(w,v)),U.setAttribute("uv",new It(E,m)),U.setAttribute("faceIndex",new It(M,p)),e.push(U),r>cr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Vl(n,e,t){const i=new Di(n,e,t);return i.texture.mapping=Ys,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vs(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function jp(n,e,t){const i=new Float32Array(wi),r=new D(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Qa(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Hl(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qa(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Wl(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Qa(){return`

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
	`}function Qp(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===ra||l===sa,u=l===_r||l===xr;if(c||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Gl(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Gl(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function em(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Or("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function tm(n,e,t,i){const r={},s=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);for(const g in h.morphAttributes){const v=h.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}h.removeEventListener("dispose",o),delete r[h.id];const d=s.get(h);d&&(e.remove(d),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const g in h)e.update(h[g],n.ARRAY_BUFFER);const d=f.morphAttributes;for(const g in d){const v=d[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],n.ARRAY_BUFFER)}}function c(f){const h=[],d=f.index,g=f.attributes.position;let v=0;if(d!==null){const w=d.array;v=d.version;for(let E=0,M=w.length;E<M;E+=3){const U=w[E+0],P=w[E+1],_=w[E+2];h.push(U,P,P,_,_,U)}}else if(g!==void 0){const w=g.array;v=g.version;for(let E=0,M=w.length/3-1;E<M;E+=3){const U=E+0,P=E+1,_=E+2;h.push(U,P,P,_,_,U)}}else return;const m=new(hu(h)?vu:gu)(h,1);m.version=v;const p=s.get(f);p&&e.remove(p),s.set(f,m)}function u(f){const h=s.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function nm(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function c(h,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,h*o,g),t.update(d,i,g))}function u(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function f(h,d,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,h,0,v,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*v[w];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function im(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function rm(n,e,t){const i=new WeakMap,r=new xt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let y=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",y)};var d=y;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let U=a.attributes.position.count*M,P=1;U>e.maxTextureSize&&(P=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const _=new Float32Array(U*P*4*f),A=new pu(_,U,P,f);A.type=Pn,A.needsUpdate=!0;const x=M*4;for(let L=0;L<f;L++){const O=p[L],B=w[L],k=E[L],$=U*P*4*L;for(let H=0;H<O.count;H++){const Q=H*x;g===!0&&(r.fromBufferAttribute(O,H),_[$+Q+0]=r.x,_[$+Q+1]=r.y,_[$+Q+2]=r.z,_[$+Q+3]=0),v===!0&&(r.fromBufferAttribute(B,H),_[$+Q+4]=r.x,_[$+Q+5]=r.y,_[$+Q+6]=r.z,_[$+Q+7]=0),m===!0&&(r.fromBufferAttribute(k,H),_[$+Q+8]=r.x,_[$+Q+9]=r.y,_[$+Q+10]=r.z,_[$+Q+11]=k.itemSize===4?r.w:1)}}h={count:f,texture:A,size:new Pe(U,P)},i.set(a,h),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function sm(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class bu extends qt{constructor(e,t,i,r,s,o,a,l,c,u=dr){if(u!==dr&&u!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===dr&&(i=Li),i===void 0&&u===Mr&&(i=yr),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:rn,this.minFilter=l!==void 0?l:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Eu=new qt,Xl=new bu(1,1),Tu=new pu,wu=new Xf,Au=new yu,ql=[],Yl=[],$l=new Float32Array(16),Jl=new Float32Array(9),Zl=new Float32Array(4);function Cr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=ql[r];if(s===void 0&&(s=new Float32Array(r),ql[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Pt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ks(n,e){let t=Yl[e];t===void 0&&(t=new Int32Array(e),Yl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function om(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function am(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function lm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function cm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function um(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;Zl.set(i),n.uniformMatrix2fv(this.addr,!1,Zl),Lt(t,i)}}function fm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;Jl.set(i),n.uniformMatrix3fv(this.addr,!1,Jl),Lt(t,i)}}function hm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;$l.set(i),n.uniformMatrix4fv(this.addr,!1,$l),Lt(t,i)}}function dm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function pm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function mm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function gm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function vm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _m(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function xm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function ym(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function Mm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Xl.compareFunction=fu,s=Xl):s=Eu,t.setTexture2D(e||s,r)}function Sm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||wu,r)}function bm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Au,r)}function Em(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Tu,r)}function Tm(n){switch(n){case 5126:return om;case 35664:return am;case 35665:return lm;case 35666:return cm;case 35674:return um;case 35675:return fm;case 35676:return hm;case 5124:case 35670:return dm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return vm;case 36294:return _m;case 36295:return xm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Mm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Em}}function wm(n,e){n.uniform1fv(this.addr,e)}function Am(n,e){const t=Cr(e,this.size,2);n.uniform2fv(this.addr,t)}function Cm(n,e){const t=Cr(e,this.size,3);n.uniform3fv(this.addr,t)}function Rm(n,e){const t=Cr(e,this.size,4);n.uniform4fv(this.addr,t)}function Pm(n,e){const t=Cr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Lm(n,e){const t=Cr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Dm(n,e){const t=Cr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Um(n,e){n.uniform1iv(this.addr,e)}function Im(n,e){n.uniform2iv(this.addr,e)}function Nm(n,e){n.uniform3iv(this.addr,e)}function zm(n,e){n.uniform4iv(this.addr,e)}function Fm(n,e){n.uniform1uiv(this.addr,e)}function Om(n,e){n.uniform2uiv(this.addr,e)}function Bm(n,e){n.uniform3uiv(this.addr,e)}function km(n,e){n.uniform4uiv(this.addr,e)}function Gm(n,e,t){const i=this.cache,r=e.length,s=Ks(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Eu,s[o])}function Vm(n,e,t){const i=this.cache,r=e.length,s=Ks(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||wu,s[o])}function Hm(n,e,t){const i=this.cache,r=e.length,s=Ks(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Au,s[o])}function Wm(n,e,t){const i=this.cache,r=e.length,s=Ks(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Tu,s[o])}function Xm(n){switch(n){case 5126:return wm;case 35664:return Am;case 35665:return Cm;case 35666:return Rm;case 35674:return Pm;case 35675:return Lm;case 35676:return Dm;case 5124:case 35670:return Um;case 35667:case 35671:return Im;case 35668:case 35672:return Nm;case 35669:case 35673:return zm;case 5125:return Fm;case 36294:return Om;case 36295:return Bm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Wm}}class qm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Tm(t.type)}}class Ym{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xm(t.type)}}class $m{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Do=/(\w+)(\])?(\[|\.)?/g;function Kl(n,e){n.seq.push(e),n.map[e.id]=e}function Jm(n,e,t){const i=n.name,r=i.length;for(Do.lastIndex=0;;){const s=Do.exec(i),o=Do.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Kl(t,c===void 0?new qm(a,n,e):new Ym(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new $m(a),Kl(t,f)),t=f}}}class Is{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Jm(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function jl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Zm=37297;let Km=0;function jm(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Ql=new Xe;function Qm(n){st._getMatrix(Ql,st.workingColorSpace,n);const e=`mat3( ${Ql.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case $s:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ec(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+jm(n.getShaderSource(e),o)}else return r}function e0(n,e){const t=Qm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function t0(n,e){let t;switch(e){case xf:t="Linear";break;case yf:t="Reinhard";break;case Mf:t="Cineon";break;case Qc:t="ACESFilmic";break;case bf:t="AgX";break;case Ef:t="Neutral";break;case Sf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _s=new D;function n0(){st.getLuminanceCoefficients(_s);const n=_s.x.toFixed(4),e=_s.y.toFixed(4),t=_s.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function r0(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function s0(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Br(n){return n!==""}function tc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const o0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Na(n){return n.replace(o0,l0)}const a0=new Map;function l0(n,e){let t=$e[e];if(t===void 0){const i=a0.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Na(t)}const c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ic(n){return n.replace(c0,u0)}function u0(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function f0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===jc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ku?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function h0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _r:case xr:e="ENVMAP_TYPE_CUBE";break;case Ys:e="ENVMAP_TYPE_CUBE_UV";break}return e}function d0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case xr:e="ENVMAP_MODE_REFRACTION";break}return e}function p0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wa:e="ENVMAP_BLENDING_MULTIPLY";break;case vf:e="ENVMAP_BLENDING_MIX";break;case _f:e="ENVMAP_BLENDING_ADD";break}return e}function m0(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function g0(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=f0(t),c=h0(t),u=d0(t),f=p0(t),h=m0(t),d=i0(t),g=r0(s),v=r.createProgram();let m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Br).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Br).join(`
`),p.length>0&&(p+=`
`)):(m=[rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),p=[rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?$e.tonemapping_pars_fragment:"",t.toneMapping!==oi?t0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,e0("linearToOutputTexel",t.outputColorSpace),n0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Br).join(`
`)),o=Na(o),o=tc(o,t),o=nc(o,t),a=Na(a),a=tc(a,t),a=nc(a,t),o=ic(o),a=ic(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=w+m+o,M=w+p+a,U=jl(r,r.VERTEX_SHADER,E),P=jl(r,r.FRAGMENT_SHADER,M);r.attachShader(v,U),r.attachShader(v,P),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function _(L){if(n.debug.checkShaderErrors){const O=r.getProgramInfoLog(v).trim(),B=r.getShaderInfoLog(U).trim(),k=r.getShaderInfoLog(P).trim();let $=!0,H=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,U,P);else{const Q=ec(r,U,"vertex"),X=ec(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+Q+`
`+X)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||k==="")&&(H=!1);H&&(L.diagnostics={runnable:$,programLog:O,vertexShader:{log:B,prefix:m},fragmentShader:{log:k,prefix:p}})}r.deleteShader(U),r.deleteShader(P),A=new Is(r,v),x=s0(r,v)}let A;this.getUniforms=function(){return A===void 0&&_(this),A};let x;this.getAttributes=function(){return x===void 0&&_(this),x};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(v,Zm)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Km++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=U,this.fragmentShader=P,this}let v0=0;class _0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new x0(e),t.set(e,i)),i}}class x0{constructor(e){this.id=v0++,this.code=e,this.usedTimes=0}}function y0(n,e,t,i,r,s,o){const a=new ja,l=new _0,c=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,y,L,O,B){const k=O.fog,$=B.geometry,H=x.isMeshStandardMaterial?O.environment:null,Q=(x.isMeshStandardMaterial?t:e).get(x.envMap||H),X=Q&&Q.mapping===Ys?Q.image.height:null,j=g[x.type];x.precision!==null&&(d=r.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const fe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,he=fe!==void 0?fe.length:0;let ze=0;$.morphAttributes.position!==void 0&&(ze=1),$.morphAttributes.normal!==void 0&&(ze=2),$.morphAttributes.color!==void 0&&(ze=3);let Qe,K,re,we;if(j){const ot=An[j];Qe=ot.vertexShader,K=ot.fragmentShader}else Qe=x.vertexShader,K=x.fragmentShader,l.update(x),re=l.getVertexShaderID(x),we=l.getFragmentShaderID(x);const ce=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),Ue=B.isInstancedMesh===!0,ke=B.isBatchedMesh===!0,Ce=!!x.map,_e=!!x.matcap,ht=!!Q,F=!!x.aoMap,Zt=!!x.lightMap,Ze=!!x.bumpMap,qe=!!x.normalMap,Ie=!!x.displacementMap,rt=!!x.emissiveMap,Ne=!!x.metalnessMap,R=!!x.roughnessMap,S=x.anisotropy>0,G=x.clearcoat>0,ee=x.dispersion>0,se=x.iridescence>0,Z=x.sheen>0,De=x.transmission>0,Y=S&&!!x.anisotropyMap,oe=G&&!!x.clearcoatMap,pe=G&&!!x.clearcoatNormalMap,ne=G&&!!x.clearcoatRoughnessMap,ae=se&&!!x.iridescenceMap,de=se&&!!x.iridescenceThicknessMap,Ee=Z&&!!x.sheenColorMap,ge=Z&&!!x.sheenRoughnessMap,He=!!x.specularMap,Oe=!!x.specularColorMap,nt=!!x.specularIntensityMap,z=De&&!!x.transmissionMap,ve=De&&!!x.thicknessMap,J=!!x.gradientMap,te=!!x.alphaMap,Me=x.alphaTest>0,me=!!x.alphaHash,Ve=!!x.extensions;let at=oi;x.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(at=n.toneMapping);const Et={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Qe,fragmentShader:K,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:we,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:ke,batchingColor:ke&&B._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&B.instanceColor!==null,instancingMorph:Ue&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Tr,alphaToCoverage:!!x.alphaToCoverage,map:Ce,matcap:_e,envMap:ht,envMapMode:ht&&Q.mapping,envMapCubeUVHeight:X,aoMap:F,lightMap:Zt,bumpMap:Ze,normalMap:qe,displacementMap:h&&Ie,emissiveMap:rt,normalMapObjectSpace:qe&&x.normalMapType===Cf,normalMapTangentSpace:qe&&x.normalMapType===uu,metalnessMap:Ne,roughnessMap:R,anisotropy:S,anisotropyMap:Y,clearcoat:G,clearcoatMap:oe,clearcoatNormalMap:pe,clearcoatRoughnessMap:ne,dispersion:ee,iridescence:se,iridescenceMap:ae,iridescenceThicknessMap:de,sheen:Z,sheenColorMap:Ee,sheenRoughnessMap:ge,specularMap:He,specularColorMap:Oe,specularIntensityMap:nt,transmission:De,transmissionMap:z,thicknessMap:ve,gradientMap:J,opaque:x.transparent===!1&&x.blending===hr&&x.alphaToCoverage===!1,alphaMap:te,alphaTest:Me,alphaHash:me,combine:x.combine,mapUv:Ce&&v(x.map.channel),aoMapUv:F&&v(x.aoMap.channel),lightMapUv:Zt&&v(x.lightMap.channel),bumpMapUv:Ze&&v(x.bumpMap.channel),normalMapUv:qe&&v(x.normalMap.channel),displacementMapUv:Ie&&v(x.displacementMap.channel),emissiveMapUv:rt&&v(x.emissiveMap.channel),metalnessMapUv:Ne&&v(x.metalnessMap.channel),roughnessMapUv:R&&v(x.roughnessMap.channel),anisotropyMapUv:Y&&v(x.anisotropyMap.channel),clearcoatMapUv:oe&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:pe&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:ge&&v(x.sheenRoughnessMap.channel),specularMapUv:He&&v(x.specularMap.channel),specularColorMapUv:Oe&&v(x.specularColorMap.channel),specularIntensityMapUv:nt&&v(x.specularIntensityMap.channel),transmissionMapUv:z&&v(x.transmissionMap.channel),thicknessMapUv:ve&&v(x.thicknessMap.channel),alphaMapUv:te&&v(x.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(qe||S),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!$.attributes.uv&&(Ce||te),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ae,skinning:B.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ze,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Ce&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===ft,decodeVideoTextureEmissive:rt&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===ft,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Sn,flipSided:x.side===Qt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ve&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&x.extensions.multiDraw===!0||ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function p(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)y.push(L),y.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(w(y,x),E(y,x),y.push(n.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function w(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function E(x,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),x.push(a.mask)}function M(x){const y=g[x.type];let L;if(y){const O=An[y];L=ih.clone(O.uniforms)}else L=x.uniforms;return L}function U(x,y){let L;for(let O=0,B=u.length;O<B;O++){const k=u[O];if(k.cacheKey===y){L=k,++L.usedTimes;break}}return L===void 0&&(L=new g0(n,y,x,s),u.push(L)),L}function P(x){if(--x.usedTimes===0){const y=u.indexOf(x);u[y]=u[u.length-1],u.pop(),x.destroy()}}function _(x){l.remove(x)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:U,releaseProgram:P,releaseShaderCache:_,programs:u,dispose:A}}function M0(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function S0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function sc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function oc(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,h,d,g,v,m){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},n[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),e++,p}function a(f,h,d,g,v,m){const p=o(f,h,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(f,h,d,g,v,m){const p=o(f,h,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(f,h){t.length>1&&t.sort(f||S0),i.length>1&&i.sort(h||sc),r.length>1&&r.sort(h||sc)}function u(){for(let f=e,h=n.length;f<h;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function b0(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new oc,n.set(i,[o])):r>=s.length?(o=new oc,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function E0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new je};break;case"SpotLight":t={position:new D,direction:new D,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function T0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let w0=0;function A0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function C0(n){const e=new E0,t=T0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const r=new D,s=new lt,o=new lt;function a(c){let u=0,f=0,h=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,w=0,E=0,M=0,U=0,P=0,_=0;c.sort(A0);for(let x=0,y=c.length;x<y;x++){const L=c[x],O=L.color,B=L.intensity,k=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=O.r*B,f+=O.g*B,h+=O.b*B;else if(L.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(L.sh.coefficients[H],B);_++}else if(L.isDirectionalLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,X=t.get(L);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=$,i.directionalShadowMatrix[d]=L.shadow.matrix,w++}i.directional[d]=H,d++}else if(L.isSpotLight){const H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(O).multiplyScalar(B),H.distance=k,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,i.spot[v]=H;const Q=L.shadow;if(L.map&&(i.spotLightMap[U]=L.map,U++,Q.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[v]=Q.matrix,L.castShadow){const X=t.get(L);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=$,M++}v++}else if(L.isRectAreaLight){const H=e.get(L);H.color.copy(O).multiplyScalar(B),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=H,m++}else if(L.isPointLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){const Q=L.shadow,X=t.get(L);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,X.shadowCameraNear=Q.camera.near,X.shadowCameraFar=Q.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=L.shadow.matrix,E++}i.point[g]=H,g++}else if(L.isHemisphereLight){const H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(B),H.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const A=i.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==w||A.numPointShadows!==E||A.numSpotShadows!==M||A.numSpotMaps!==U||A.numLightProbes!==_)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=M+U-P,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=_,A.directionalLength=d,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=w,A.numPointShadows=E,A.numSpotShadows=M,A.numSpotMaps=U,A.numLightProbes=_,i.version=w0++)}function l(c,u){let f=0,h=0,d=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const E=c[p];if(E.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),f++}else if(E.isSpotLight){const M=i.spot[d];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),d++}else if(E.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(E.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const M=i.point[h];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),h++}else if(E.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function ac(n){const e=new C0(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function R0(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new ac(n),e.set(r,[a])):s>=o.length?(a=new ac(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class P0 extends Ni{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class L0 extends Ni{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const D0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U0=`uniform sampler2D shadow_pass;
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
}`;function I0(n,e,t){let i=new Zs;const r=new Pe,s=new Pe,o=new xt,a=new P0({depthPacking:Af}),l=new L0,c={},u=t.maxTextureSize,f={[ai]:Qt,[Qt]:ai,[Sn]:Sn},h=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:D0,fragmentShader:U0}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new Rt;g.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ut(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jc;let p=this.type;this.render=function(P,_,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;const x=n.getRenderTarget(),y=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),O=n.state;O.setBlending(si),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const B=p!==Vn&&this.type===Vn,k=p===Vn&&this.type!==Vn;for(let $=0,H=P.length;$<H;$++){const Q=P[$],X=Q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const j=X.getFrameExtents();if(r.multiply(j),s.copy(X.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/j.x),r.x=s.x*j.x,X.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/j.y),r.y=s.y*j.y,X.mapSize.y=s.y)),X.map===null||B===!0||k===!0){const he=this.type!==Vn?{minFilter:rn,magFilter:rn}:{};X.map!==null&&X.map.dispose(),X.map=new Di(r.x,r.y,he),X.map.texture.name=Q.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const fe=X.getViewportCount();for(let he=0;he<fe;he++){const ze=X.getViewport(he);o.set(s.x*ze.x,s.y*ze.y,s.x*ze.z,s.y*ze.w),O.viewport(o),X.updateMatrices(Q,he),i=X.getFrustum(),M(_,A,X.camera,Q,this.type)}X.isPointLightShadow!==!0&&this.type===Vn&&w(X,A),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(x,y,L)};function w(P,_){const A=e.update(v);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Di(r.x,r.y)),h.uniforms.shadow_pass.value=P.map.texture,h.uniforms.resolution.value=P.mapSize,h.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(_,null,A,h,v,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(_,null,A,d,v,null)}function E(P,_,A,x){let y=null;const L=A.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(L!==void 0)y=L;else if(y=A.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0){const O=y.uuid,B=_.uuid;let k=c[O];k===void 0&&(k={},c[O]=k);let $=k[B];$===void 0&&($=y.clone(),k[B]=$,_.addEventListener("dispose",U)),y=$}if(y.visible=_.visible,y.wireframe=_.wireframe,x===Vn?y.side=_.shadowSide!==null?_.shadowSide:_.side:y.side=_.shadowSide!==null?_.shadowSide:f[_.side],y.alphaMap=_.alphaMap,y.alphaTest=_.alphaTest,y.map=_.map,y.clipShadows=_.clipShadows,y.clippingPlanes=_.clippingPlanes,y.clipIntersection=_.clipIntersection,y.displacementMap=_.displacementMap,y.displacementScale=_.displacementScale,y.displacementBias=_.displacementBias,y.wireframeLinewidth=_.wireframeLinewidth,y.linewidth=_.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const O=n.properties.get(y);O.light=A}return y}function M(P,_,A,x,y){if(P.visible===!1)return;if(P.layers.test(_.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===Vn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,P.matrixWorld);const B=e.update(P),k=P.material;if(Array.isArray(k)){const $=B.groups;for(let H=0,Q=$.length;H<Q;H++){const X=$[H],j=k[X.materialIndex];if(j&&j.visible){const fe=E(P,j,x,y);P.onBeforeShadow(n,P,_,A,B,fe,X),n.renderBufferDirect(A,null,B,fe,P,X),P.onAfterShadow(n,P,_,A,B,fe,X)}}}else if(k.visible){const $=E(P,k,x,y);P.onBeforeShadow(n,P,_,A,B,$,null),n.renderBufferDirect(A,null,B,$,P,null),P.onAfterShadow(n,P,_,A,B,$,null)}}const O=P.children;for(let B=0,k=O.length;B<k;B++)M(O[B],_,A,x,y)}function U(P){P.target.removeEventListener("dispose",U);for(const A in c){const x=c[A],y=P.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}const N0={[Ko]:jo,[Qo]:na,[ea]:ia,[vr]:ta,[jo]:Ko,[na]:Qo,[ia]:ea,[ta]:vr};function z0(n,e){function t(){let z=!1;const ve=new xt;let J=null;const te=new xt(0,0,0,0);return{setMask:function(Me){J!==Me&&!z&&(n.colorMask(Me,Me,Me,Me),J=Me)},setLocked:function(Me){z=Me},setClear:function(Me,me,Ve,at,Et){Et===!0&&(Me*=at,me*=at,Ve*=at),ve.set(Me,me,Ve,at),te.equals(ve)===!1&&(n.clearColor(Me,me,Ve,at),te.copy(ve))},reset:function(){z=!1,J=null,te.set(-1,0,0,0)}}}function i(){let z=!1,ve=!1,J=null,te=null,Me=null;return{setReversed:function(me){if(ve!==me){const Ve=e.get("EXT_clip_control");ve?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT);const at=Me;Me=null,this.setClear(at)}ve=me},getReversed:function(){return ve},setTest:function(me){me?ce(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(me){J!==me&&!z&&(n.depthMask(me),J=me)},setFunc:function(me){if(ve&&(me=N0[me]),te!==me){switch(me){case Ko:n.depthFunc(n.NEVER);break;case jo:n.depthFunc(n.ALWAYS);break;case Qo:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case ea:n.depthFunc(n.EQUAL);break;case ta:n.depthFunc(n.GEQUAL);break;case na:n.depthFunc(n.GREATER);break;case ia:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}te=me}},setLocked:function(me){z=me},setClear:function(me){Me!==me&&(ve&&(me=1-me),n.clearDepth(me),Me=me)},reset:function(){z=!1,J=null,te=null,Me=null,ve=!1}}}function r(){let z=!1,ve=null,J=null,te=null,Me=null,me=null,Ve=null,at=null,Et=null;return{setTest:function(ot){z||(ot?ce(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(ot){ve!==ot&&!z&&(n.stencilMask(ot),ve=ot)},setFunc:function(ot,Kt,sn){(J!==ot||te!==Kt||Me!==sn)&&(n.stencilFunc(ot,Kt,sn),J=ot,te=Kt,Me=sn)},setOp:function(ot,Kt,sn){(me!==ot||Ve!==Kt||at!==sn)&&(n.stencilOp(ot,Kt,sn),me=ot,Ve=Kt,at=sn)},setLocked:function(ot){z=ot},setClear:function(ot){Et!==ot&&(n.clearStencil(ot),Et=ot)},reset:function(){z=!1,ve=null,J=null,te=null,Me=null,me=null,Ve=null,at=null,Et=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,d=[],g=null,v=!1,m=null,p=null,w=null,E=null,M=null,U=null,P=null,_=new je(0,0,0),A=0,x=!1,y=null,L=null,O=null,B=null,k=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Q=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=Q>=2);let j=null,fe={};const he=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),Qe=new xt().fromArray(he),K=new xt().fromArray(ze);function re(z,ve,J,te){const Me=new Uint8Array(4),me=n.createTexture();n.bindTexture(z,me),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<J;Ve++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ve,0,n.RGBA,1,1,te,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(ve+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return me}const we={};we[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(n.DEPTH_TEST),o.setFunc(vr),Ze(!1),qe(hl),ce(n.CULL_FACE),F(si);function ce(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function Ae(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function Ue(z,ve){return f[z]!==ve?(n.bindFramebuffer(z,ve),f[z]=ve,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ve),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ve),!0):!1}function ke(z,ve){let J=d,te=!1;if(z){J=h.get(ve),J===void 0&&(J=[],h.set(ve,J));const Me=z.textures;if(J.length!==Me.length||J[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Ve=Me.length;me<Ve;me++)J[me]=n.COLOR_ATTACHMENT0+me;J.length=Me.length,te=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,te=!0);te&&n.drawBuffers(J)}function Ce(z){return g!==z?(n.useProgram(z),g=z,!0):!1}const _e={[Ti]:n.FUNC_ADD,[Qu]:n.FUNC_SUBTRACT,[ef]:n.FUNC_REVERSE_SUBTRACT};_e[tf]=n.MIN,_e[nf]=n.MAX;const ht={[rf]:n.ZERO,[sf]:n.ONE,[of]:n.SRC_COLOR,[Jo]:n.SRC_ALPHA,[hf]:n.SRC_ALPHA_SATURATE,[uf]:n.DST_COLOR,[lf]:n.DST_ALPHA,[af]:n.ONE_MINUS_SRC_COLOR,[Zo]:n.ONE_MINUS_SRC_ALPHA,[ff]:n.ONE_MINUS_DST_COLOR,[cf]:n.ONE_MINUS_DST_ALPHA,[df]:n.CONSTANT_COLOR,[pf]:n.ONE_MINUS_CONSTANT_COLOR,[mf]:n.CONSTANT_ALPHA,[gf]:n.ONE_MINUS_CONSTANT_ALPHA};function F(z,ve,J,te,Me,me,Ve,at,Et,ot){if(z===si){v===!0&&(Ae(n.BLEND),v=!1);return}if(v===!1&&(ce(n.BLEND),v=!0),z!==ju){if(z!==m||ot!==x){if((p!==Ti||M!==Ti)&&(n.blendEquation(n.FUNC_ADD),p=Ti,M=Ti),ot)switch(z){case hr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lr:n.blendFunc(n.ONE,n.ONE);break;case dl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case dl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}w=null,E=null,U=null,P=null,_.set(0,0,0),A=0,m=z,x=ot}return}Me=Me||ve,me=me||J,Ve=Ve||te,(ve!==p||Me!==M)&&(n.blendEquationSeparate(_e[ve],_e[Me]),p=ve,M=Me),(J!==w||te!==E||me!==U||Ve!==P)&&(n.blendFuncSeparate(ht[J],ht[te],ht[me],ht[Ve]),w=J,E=te,U=me,P=Ve),(at.equals(_)===!1||Et!==A)&&(n.blendColor(at.r,at.g,at.b,Et),_.copy(at),A=Et),m=z,x=!1}function Zt(z,ve){z.side===Sn?Ae(n.CULL_FACE):ce(n.CULL_FACE);let J=z.side===Qt;ve&&(J=!J),Ze(J),z.blending===hr&&z.transparent===!1?F(si):F(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const te=z.stencilWrite;a.setTest(te),te&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),rt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(z){y!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),y=z)}function qe(z){z!==Ju?(ce(n.CULL_FACE),z!==L&&(z===hl?n.cullFace(n.BACK):z===Zu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),L=z}function Ie(z){z!==O&&(H&&n.lineWidth(z),O=z)}function rt(z,ve,J){z?(ce(n.POLYGON_OFFSET_FILL),(B!==ve||k!==J)&&(n.polygonOffset(ve,J),B=ve,k=J)):Ae(n.POLYGON_OFFSET_FILL)}function Ne(z){z?ce(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function R(z){z===void 0&&(z=n.TEXTURE0+$-1),j!==z&&(n.activeTexture(z),j=z)}function S(z,ve,J){J===void 0&&(j===null?J=n.TEXTURE0+$-1:J=j);let te=fe[J];te===void 0&&(te={type:void 0,texture:void 0},fe[J]=te),(te.type!==z||te.texture!==ve)&&(j!==J&&(n.activeTexture(J),j=J),n.bindTexture(z,ve||we[z]),te.type=z,te.texture=ve)}function G(){const z=fe[j];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ee(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function De(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ne(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ee(z){Qe.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Qe.copy(z))}function ge(z){K.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),K.copy(z))}function He(z,ve){let J=c.get(ve);J===void 0&&(J=new WeakMap,c.set(ve,J));let te=J.get(z);te===void 0&&(te=n.getUniformBlockIndex(ve,z.name),J.set(z,te))}function Oe(z,ve){const te=c.get(ve).get(z);l.get(ve)!==te&&(n.uniformBlockBinding(ve,te,z.__bindingPointIndex),l.set(ve,te))}function nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},j=null,fe={},f={},h=new WeakMap,d=[],g=null,v=!1,m=null,p=null,w=null,E=null,M=null,U=null,P=null,_=new je(0,0,0),A=0,x=!1,y=null,L=null,O=null,B=null,k=null,Qe.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ce,disable:Ae,bindFramebuffer:Ue,drawBuffers:ke,useProgram:Ce,setBlending:F,setMaterial:Zt,setFlipSided:Ze,setCullFace:qe,setLineWidth:Ie,setPolygonOffset:rt,setScissorTest:Ne,activeTexture:R,bindTexture:S,unbindTexture:G,compressedTexImage2D:ee,compressedTexImage3D:se,texImage2D:ae,texImage3D:de,updateUBOMapping:He,uniformBlockBinding:Oe,texStorage2D:pe,texStorage3D:ne,texSubImage2D:Z,texSubImage3D:De,compressedTexSubImage2D:Y,compressedTexSubImage3D:oe,scissor:Ee,viewport:ge,reset:nt}}function lc(n,e,t,i){const r=F0(i);switch(t){case ru:return n*e;case ou:return n*e;case au:return n*e*2;case $a:return n*e/r.components*r.byteLength;case Ja:return n*e/r.components*r.byteLength;case lu:return n*e*2/r.components*r.byteLength;case Za:return n*e*2/r.components*r.byteLength;case su:return n*e*3/r.components*r.byteLength;case En:return n*e*4/r.components*r.byteLength;case Ka:return n*e*4/r.components*r.byteLength;case Rs:case Ps:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ls:case Ds:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ca:case fa:return Math.max(n,16)*Math.max(e,8)/4;case la:case ua:return Math.max(n,8)*Math.max(e,8)/2;case ha:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ga:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case va:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case _a:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ya:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Sa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ba:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Aa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ca:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Us:case Ra:case Pa:return Math.ceil(n/4)*Math.ceil(e/4)*16;case cu:case La:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Da:case Ua:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function F0(n){switch(n){case Xn:case tu:return{byteLength:1,components:1};case Hr:case nu:case qr:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case Li:case Xa:case Pn:return{byteLength:4,components:1};case iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function O0(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return d?new OffscreenCanvas(R,S):Bs("canvas")}function v(R,S,G){let ee=1;const se=Ne(R);if((se.width>G||se.height>G)&&(ee=G/Math.max(se.width,se.height)),ee<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Z=Math.floor(ee*se.width),De=Math.floor(ee*se.height);f===void 0&&(f=g(Z,De));const Y=S?g(Z,De):f;return Y.width=Z,Y.height=De,Y.getContext("2d").drawImage(R,0,0,Z,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Z+"x"+De+")."),Y}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,S,G,ee,se=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=S;if(S===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8)),S===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),S===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8)),S===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),S===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),S===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),S===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),S===n.RGBA){const De=se?$s:st.getTransfer(ee);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=De===ft?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function M(R,S){let G;return R?S===null||S===Li||S===yr?G=n.DEPTH24_STENCIL8:S===Pn?G=n.DEPTH32F_STENCIL8:S===Hr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Li||S===yr?G=n.DEPTH_COMPONENT24:S===Pn?G=n.DEPTH_COMPONENT32F:S===Hr&&(G=n.DEPTH_COMPONENT16),G}function U(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==rn&&R.minFilter!==Rn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function P(R){const S=R.target;S.removeEventListener("dispose",P),A(S),S.isVideoTexture&&u.delete(S)}function _(R){const S=R.target;S.removeEventListener("dispose",_),y(S)}function A(R){const S=i.get(R);if(S.__webglInit===void 0)return;const G=R.source,ee=h.get(G);if(ee){const se=ee[S.__cacheKey];se.usedTimes--,se.usedTimes===0&&x(R),Object.keys(ee).length===0&&h.delete(G)}i.remove(R)}function x(R){const S=i.get(R);n.deleteTexture(S.__webglTexture);const G=R.source,ee=h.get(G);delete ee[S.__cacheKey],o.memory.textures--}function y(R){const S=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let se=0;se<S.__webglFramebuffer[ee].length;se++)n.deleteFramebuffer(S.__webglFramebuffer[ee][se]);else n.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)n.deleteFramebuffer(S.__webglFramebuffer[ee]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const G=R.textures;for(let ee=0,se=G.length;ee<se;ee++){const Z=i.get(G[ee]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(G[ee])}i.remove(R)}let L=0;function O(){L=0}function B(){const R=L;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),L+=1,R}function k(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function $(R,S){const G=i.get(R);if(R.isVideoTexture&&Ie(R),R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){const ee=R.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,R,S);return}}t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+S)}function H(R,S){const G=i.get(R);if(R.version>0&&G.__version!==R.version){K(G,R,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+S)}function Q(R,S){const G=i.get(R);if(R.version>0&&G.__version!==R.version){K(G,R,S);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+S)}function X(R,S){const G=i.get(R);if(R.version>0&&G.__version!==R.version){re(G,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+S)}const j={[oa]:n.REPEAT,[Ci]:n.CLAMP_TO_EDGE,[aa]:n.MIRRORED_REPEAT},fe={[rn]:n.NEAREST,[Tf]:n.NEAREST_MIPMAP_NEAREST,[jr]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[io]:n.LINEAR_MIPMAP_NEAREST,[Ri]:n.LINEAR_MIPMAP_LINEAR},he={[Rf]:n.NEVER,[Nf]:n.ALWAYS,[Pf]:n.LESS,[fu]:n.LEQUAL,[Lf]:n.EQUAL,[If]:n.GEQUAL,[Df]:n.GREATER,[Uf]:n.NOTEQUAL};function ze(R,S){if(S.type===Pn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Rn||S.magFilter===io||S.magFilter===jr||S.magFilter===Ri||S.minFilter===Rn||S.minFilter===io||S.minFilter===jr||S.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,j[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,j[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,j[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,fe[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,fe[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,he[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===rn||S.minFilter!==jr&&S.minFilter!==Ri||S.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Qe(R,S){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",P));const ee=S.source;let se=h.get(ee);se===void 0&&(se={},h.set(ee,se));const Z=k(S);if(Z!==R.__cacheKey){se[Z]===void 0&&(se[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),se[Z].usedTimes++;const De=se[R.__cacheKey];De!==void 0&&(se[R.__cacheKey].usedTimes--,De.usedTimes===0&&x(S)),R.__cacheKey=Z,R.__webglTexture=se[Z].texture}return G}function K(R,S,G){let ee=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ee=n.TEXTURE_3D);const se=Qe(R,S),Z=S.source;t.bindTexture(ee,R.__webglTexture,n.TEXTURE0+G);const De=i.get(Z);if(Z.version!==De.__version||se===!0){t.activeTexture(n.TEXTURE0+G);const Y=st.getPrimaries(st.workingColorSpace),oe=S.colorSpace===ni?null:st.getPrimaries(S.colorSpace),pe=S.colorSpace===ni||Y===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let ne=v(S.image,!1,r.maxTextureSize);ne=rt(S,ne);const ae=s.convert(S.format,S.colorSpace),de=s.convert(S.type);let Ee=E(S.internalFormat,ae,de,S.colorSpace,S.isVideoTexture);ze(ee,S);let ge;const He=S.mipmaps,Oe=S.isVideoTexture!==!0,nt=De.__version===void 0||se===!0,z=Z.dataReady,ve=U(S,ne);if(S.isDepthTexture)Ee=M(S.format===Mr,S.type),nt&&(Oe?t.texStorage2D(n.TEXTURE_2D,1,Ee,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Ee,ne.width,ne.height,0,ae,de,null));else if(S.isDataTexture)if(He.length>0){Oe&&nt&&t.texStorage2D(n.TEXTURE_2D,ve,Ee,He[0].width,He[0].height);for(let J=0,te=He.length;J<te;J++)ge=He[J],Oe?z&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,ge.width,ge.height,ae,de,ge.data):t.texImage2D(n.TEXTURE_2D,J,Ee,ge.width,ge.height,0,ae,de,ge.data);S.generateMipmaps=!1}else Oe?(nt&&t.texStorage2D(n.TEXTURE_2D,ve,Ee,ne.width,ne.height),z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne.width,ne.height,ae,de,ne.data)):t.texImage2D(n.TEXTURE_2D,0,Ee,ne.width,ne.height,0,ae,de,ne.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Oe&&nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Ee,He[0].width,He[0].height,ne.depth);for(let J=0,te=He.length;J<te;J++)if(ge=He[J],S.format!==En)if(ae!==null)if(Oe){if(z)if(S.layerUpdates.size>0){const Me=lc(ge.width,ge.height,S.format,S.type);for(const me of S.layerUpdates){const Ve=ge.data.subarray(me*Me/ge.data.BYTES_PER_ELEMENT,(me+1)*Me/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,me,ge.width,ge.height,1,ae,Ve)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ge.width,ge.height,ne.depth,ae,ge.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,Ee,ge.width,ge.height,ne.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ge.width,ge.height,ne.depth,ae,de,ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,Ee,ge.width,ge.height,ne.depth,0,ae,de,ge.data)}else{Oe&&nt&&t.texStorage2D(n.TEXTURE_2D,ve,Ee,He[0].width,He[0].height);for(let J=0,te=He.length;J<te;J++)ge=He[J],S.format!==En?ae!==null?Oe?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,ge.width,ge.height,ae,ge.data):t.compressedTexImage2D(n.TEXTURE_2D,J,Ee,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?z&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,ge.width,ge.height,ae,de,ge.data):t.texImage2D(n.TEXTURE_2D,J,Ee,ge.width,ge.height,0,ae,de,ge.data)}else if(S.isDataArrayTexture)if(Oe){if(nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Ee,ne.width,ne.height,ne.depth),z)if(S.layerUpdates.size>0){const J=lc(ne.width,ne.height,S.format,S.type);for(const te of S.layerUpdates){const Me=ne.data.subarray(te*J/ne.data.BYTES_PER_ELEMENT,(te+1)*J/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,ne.width,ne.height,1,ae,de,Me)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ae,de,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ee,ne.width,ne.height,ne.depth,0,ae,de,ne.data);else if(S.isData3DTexture)Oe?(nt&&t.texStorage3D(n.TEXTURE_3D,ve,Ee,ne.width,ne.height,ne.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ae,de,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Ee,ne.width,ne.height,ne.depth,0,ae,de,ne.data);else if(S.isFramebufferTexture){if(nt)if(Oe)t.texStorage2D(n.TEXTURE_2D,ve,Ee,ne.width,ne.height);else{let J=ne.width,te=ne.height;for(let Me=0;Me<ve;Me++)t.texImage2D(n.TEXTURE_2D,Me,Ee,J,te,0,ae,de,null),J>>=1,te>>=1}}else if(He.length>0){if(Oe&&nt){const J=Ne(He[0]);t.texStorage2D(n.TEXTURE_2D,ve,Ee,J.width,J.height)}for(let J=0,te=He.length;J<te;J++)ge=He[J],Oe?z&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,ae,de,ge):t.texImage2D(n.TEXTURE_2D,J,Ee,ae,de,ge);S.generateMipmaps=!1}else if(Oe){if(nt){const J=Ne(ne);t.texStorage2D(n.TEXTURE_2D,ve,Ee,J.width,J.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae,de,ne)}else t.texImage2D(n.TEXTURE_2D,0,Ee,ae,de,ne);m(S)&&p(ee),De.__version=Z.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function re(R,S,G){if(S.image.length!==6)return;const ee=Qe(R,S),se=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);const Z=i.get(se);if(se.version!==Z.__version||ee===!0){t.activeTexture(n.TEXTURE0+G);const De=st.getPrimaries(st.workingColorSpace),Y=S.colorSpace===ni?null:st.getPrimaries(S.colorSpace),oe=S.colorSpace===ni||De===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const pe=S.isCompressedTexture||S.image[0].isCompressedTexture,ne=S.image[0]&&S.image[0].isDataTexture,ae=[];for(let te=0;te<6;te++)!pe&&!ne?ae[te]=v(S.image[te],!0,r.maxCubemapSize):ae[te]=ne?S.image[te].image:S.image[te],ae[te]=rt(S,ae[te]);const de=ae[0],Ee=s.convert(S.format,S.colorSpace),ge=s.convert(S.type),He=E(S.internalFormat,Ee,ge,S.colorSpace),Oe=S.isVideoTexture!==!0,nt=Z.__version===void 0||ee===!0,z=se.dataReady;let ve=U(S,de);ze(n.TEXTURE_CUBE_MAP,S);let J;if(pe){Oe&&nt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,He,de.width,de.height);for(let te=0;te<6;te++){J=ae[te].mipmaps;for(let Me=0;Me<J.length;Me++){const me=J[Me];S.format!==En?Ee!==null?Oe?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,0,0,me.width,me.height,Ee,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,He,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,0,0,me.width,me.height,Ee,ge,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,He,me.width,me.height,0,Ee,ge,me.data)}}}else{if(J=S.mipmaps,Oe&&nt){J.length>0&&ve++;const te=Ne(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,He,te.width,te.height)}for(let te=0;te<6;te++)if(ne){Oe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ae[te].width,ae[te].height,Ee,ge,ae[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,He,ae[te].width,ae[te].height,0,Ee,ge,ae[te].data);for(let Me=0;Me<J.length;Me++){const Ve=J[Me].image[te].image;Oe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,0,0,Ve.width,Ve.height,Ee,ge,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,He,Ve.width,Ve.height,0,Ee,ge,Ve.data)}}else{Oe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ee,ge,ae[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,He,Ee,ge,ae[te]);for(let Me=0;Me<J.length;Me++){const me=J[Me];Oe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,0,0,Ee,ge,me.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,He,Ee,ge,me.image[te])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),Z.__version=se.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function we(R,S,G,ee,se,Z){const De=s.convert(G.format,G.colorSpace),Y=s.convert(G.type),oe=E(G.internalFormat,De,Y,G.colorSpace),pe=i.get(S),ne=i.get(G);if(ne.__renderTarget=S,!pe.__hasExternalTextures){const ae=Math.max(1,S.width>>Z),de=Math.max(1,S.height>>Z);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,Z,oe,ae,de,S.depth,0,De,Y,null):t.texImage2D(se,Z,oe,ae,de,0,De,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),qe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,se,ne.__webglTexture,0,Ze(S)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,se,ne.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(R,S,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){const ee=S.depthTexture,se=ee&&ee.isDepthTexture?ee.type:null,Z=M(S.stencilBuffer,se),De=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=Ze(S);qe(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Y,Z,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,Z,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Z,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,R)}else{const ee=S.textures;for(let se=0;se<ee.length;se++){const Z=ee[se],De=s.convert(Z.format,Z.colorSpace),Y=s.convert(Z.type),oe=E(Z.internalFormat,De,Y,Z.colorSpace),pe=Ze(S);G&&qe(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,oe,S.width,S.height):qe(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,oe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,oe,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=i.get(S.depthTexture);ee.__renderTarget=S,(!ee.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);const se=ee.__webglTexture,Z=Ze(S);if(S.depthTexture.format===dr)qe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(S.depthTexture.format===Mr)qe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Ue(R){const S=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const ee=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ee){const se=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ee.removeEventListener("dispose",se)};ee.addEventListener("dispose",se),S.__depthDisposeCallback=se}S.__boundDepthTexture=ee}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ae(S.__webglFramebuffer,R)}else if(G){S.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ee]),S.__webglDepthbuffer[ee]===void 0)S.__webglDepthbuffer[ee]=n.createRenderbuffer(),ce(S.__webglDepthbuffer[ee],R,!1);else{const se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ce(S.__webglDepthbuffer,R,!1);else{const ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(R,S,G){const ee=i.get(R);S!==void 0&&we(ee.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ue(R)}function Ce(R){const S=R.texture,G=i.get(R),ee=i.get(S);R.addEventListener("dispose",_);const se=R.textures,Z=R.isWebGLCubeRenderTarget===!0,De=se.length>1;if(De||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=S.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[Y]=[];for(let oe=0;oe<S.mipmaps.length;oe++)G.__webglFramebuffer[Y][oe]=n.createFramebuffer()}else G.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let Y=0;Y<S.mipmaps.length;Y++)G.__webglFramebuffer[Y]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(De)for(let Y=0,oe=se.length;Y<oe;Y++){const pe=i.get(se[Y]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&qe(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Y=0;Y<se.length;Y++){const oe=se[Y];G.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Y]);const pe=s.convert(oe.format,oe.colorSpace),ne=s.convert(oe.type),ae=E(oe.internalFormat,pe,ne,oe.colorSpace,R.isXRRenderTarget===!0),de=Ze(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,de,ae,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,G.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),ze(n.TEXTURE_CUBE_MAP,S);for(let Y=0;Y<6;Y++)if(S.mipmaps&&S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)we(G.__webglFramebuffer[Y][oe],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,oe);else we(G.__webglFramebuffer[Y],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);m(S)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Y=0,oe=se.length;Y<oe;Y++){const pe=se[Y],ne=i.get(pe);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture),ze(n.TEXTURE_2D,pe),we(G.__webglFramebuffer,R,pe,n.COLOR_ATTACHMENT0+Y,n.TEXTURE_2D,0),m(pe)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,ee.__webglTexture),ze(Y,S),S.mipmaps&&S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)we(G.__webglFramebuffer[oe],R,S,n.COLOR_ATTACHMENT0,Y,oe);else we(G.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,Y,0);m(S)&&p(Y),t.unbindTexture()}R.depthBuffer&&Ue(R)}function _e(R){const S=R.textures;for(let G=0,ee=S.length;G<ee;G++){const se=S[G];if(m(se)){const Z=w(R),De=i.get(se).__webglTexture;t.bindTexture(Z,De),p(Z),t.unbindTexture()}}}const ht=[],F=[];function Zt(R){if(R.samples>0){if(qe(R)===!1){const S=R.textures,G=R.width,ee=R.height;let se=n.COLOR_BUFFER_BIT;const Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(R),Y=S.length>1;if(Y)for(let oe=0;oe<S.length;oe++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let oe=0;oe<S.length;oe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[oe]);const pe=i.get(S[oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pe,0)}n.blitFramebuffer(0,0,G,ee,0,0,G,ee,se,n.NEAREST),l===!0&&(ht.length=0,F.length=0,ht.push(n.COLOR_ATTACHMENT0+oe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ht.push(Z),F.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let oe=0;oe<S.length;oe++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,De.__webglColorRenderbuffer[oe]);const pe=i.get(S[oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ze(R){return Math.min(r.maxSamples,R.samples)}function qe(R){const S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ie(R){const S=o.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function rt(R,S){const G=R.colorSpace,ee=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Tr&&G!==ni&&(st.getTransfer(G)===ft?(ee!==En||se!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Ne(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=$,this.setTexture2DArray=H,this.setTexture3D=Q,this.setTextureCube=X,this.rebindTextures=ke,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=we,this.useMultisampledRTT=qe}function B0(n,e){function t(i,r=ni){let s;const o=st.getTransfer(r);if(i===Xn)return n.UNSIGNED_BYTE;if(i===qa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ya)return n.UNSIGNED_SHORT_5_5_5_1;if(i===iu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tu)return n.BYTE;if(i===nu)return n.SHORT;if(i===Hr)return n.UNSIGNED_SHORT;if(i===Xa)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===Pn)return n.FLOAT;if(i===qr)return n.HALF_FLOAT;if(i===ru)return n.ALPHA;if(i===su)return n.RGB;if(i===En)return n.RGBA;if(i===ou)return n.LUMINANCE;if(i===au)return n.LUMINANCE_ALPHA;if(i===dr)return n.DEPTH_COMPONENT;if(i===Mr)return n.DEPTH_STENCIL;if(i===$a)return n.RED;if(i===Ja)return n.RED_INTEGER;if(i===lu)return n.RG;if(i===Za)return n.RG_INTEGER;if(i===Ka)return n.RGBA_INTEGER;if(i===Rs||i===Ps||i===Ls||i===Ds)if(o===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Rs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ds)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Rs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ps)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ls)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ds)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===la||i===ca||i===ua||i===fa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===la)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ca)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ua)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ha||i===da||i===pa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ha||i===da)return o===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===pa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ma||i===ga||i===va||i===_a||i===xa||i===ya||i===Ma||i===Sa||i===ba||i===Ea||i===Ta||i===wa||i===Aa||i===Ca)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ma)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ga)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===va)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_a)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ya)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ma)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ba)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ea)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ta)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Aa)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ca)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Us||i===Ra||i===Pa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Us)return o===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ra)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cu||i===La||i===Da||i===Ua)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Us)return s.COMPRESSED_RED_RGTC1_EXT;if(i===La)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Da)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ua)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===yr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class k0 extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class kr extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}const G0={type:"move"};class Uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new kr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const V0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H0=`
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

}`;class W0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new qt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Tn({vertexShader:V0,fragmentShader:H0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new $r(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class X0 extends wr{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null;const v=new W0,m=t.getContextAttributes();let p=null,w=null;const E=[],M=[],U=new Pe;let P=null;const _=new hn;_.viewport=new xt;const A=new hn;A.viewport=new xt;const x=[_,A],y=new k0;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let re=E[K];return re===void 0&&(re=new Uo,E[K]=re),re.getTargetRaySpace()},this.getControllerGrip=function(K){let re=E[K];return re===void 0&&(re=new Uo,E[K]=re),re.getGripSpace()},this.getHand=function(K){let re=E[K];return re===void 0&&(re=new Uo,E[K]=re),re.getHandSpace()};function B(K){const re=M.indexOf(K.inputSource);if(re===-1)return;const we=E[re];we!==void 0&&(we.update(K.inputSource,K.frame,c||o),we.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",$);for(let K=0;K<E.length;K++){const re=M[K];re!==null&&(M[K]=null,E[K].disconnect(re))}L=null,O=null,v.reset(),e.setRenderTarget(p),d=null,h=null,f=null,r=null,w=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",k),r.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(U),r.renderState.layers===void 0){const re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Di(d.framebufferWidth,d.framebufferHeight,{format:En,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let re=null,we=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?Mr:dr,we=m.stencil?yr:Li);const Ae={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};f=new XRWebGLBinding(r,t),h=f.createProjectionLayer(Ae),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Di(h.textureWidth,h.textureHeight,{format:En,type:Xn,depthTexture:new bu(h.textureWidth,h.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Qe.setContext(r),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(K){for(let re=0;re<K.removed.length;re++){const we=K.removed[re],ce=M.indexOf(we);ce>=0&&(M[ce]=null,E[ce].disconnect(we))}for(let re=0;re<K.added.length;re++){const we=K.added[re];let ce=M.indexOf(we);if(ce===-1){for(let Ue=0;Ue<E.length;Ue++)if(Ue>=M.length){M.push(we),ce=Ue;break}else if(M[Ue]===null){M[Ue]=we,ce=Ue;break}if(ce===-1)break}const Ae=E[ce];Ae&&Ae.connect(we)}}const H=new D,Q=new D;function X(K,re,we){H.setFromMatrixPosition(re.matrixWorld),Q.setFromMatrixPosition(we.matrixWorld);const ce=H.distanceTo(Q),Ae=re.projectionMatrix.elements,Ue=we.projectionMatrix.elements,ke=Ae[14]/(Ae[10]-1),Ce=Ae[14]/(Ae[10]+1),_e=(Ae[9]+1)/Ae[5],ht=(Ae[9]-1)/Ae[5],F=(Ae[8]-1)/Ae[0],Zt=(Ue[8]+1)/Ue[0],Ze=ke*F,qe=ke*Zt,Ie=ce/(-F+Zt),rt=Ie*-F;if(re.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(rt),K.translateZ(Ie),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ae[10]===-1)K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const Ne=ke+Ie,R=Ce+Ie,S=Ze-rt,G=qe+(ce-rt),ee=_e*Ce/R*Ne,se=ht*Ce/R*Ne;K.projectionMatrix.makePerspective(S,G,ee,se,Ne,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function j(K,re){re===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(re.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let re=K.near,we=K.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(we=v.depthFar)),y.near=A.near=_.near=re,y.far=A.far=_.far=we,(L!==y.near||O!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,O=y.far),_.layers.mask=K.layers.mask|2,A.layers.mask=K.layers.mask|4,y.layers.mask=_.layers.mask|A.layers.mask;const ce=K.parent,Ae=y.cameras;j(y,ce);for(let Ue=0;Ue<Ae.length;Ue++)j(Ae[Ue],ce);Ae.length===2?X(y,_,A):y.projectionMatrix.copy(_.projectionMatrix),fe(K,y,ce)};function fe(K,re,we){we===null?K.matrix.copy(re.matrixWorld):(K.matrix.copy(we.matrixWorld),K.matrix.invert(),K.matrix.multiply(re.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ia*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let he=null;function ze(K,re){if(u=re.getViewerPose(c||o),g=re,u!==null){const we=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let ce=!1;we.length!==y.cameras.length&&(y.cameras.length=0,ce=!0);for(let Ue=0;Ue<we.length;Ue++){const ke=we[Ue];let Ce=null;if(d!==null)Ce=d.getViewport(ke);else{const ht=f.getViewSubImage(h,ke);Ce=ht.viewport,Ue===0&&(e.setRenderTargetTextures(w,ht.colorTexture,h.ignoreDepthValues?void 0:ht.depthStencilTexture),e.setRenderTarget(w))}let _e=x[Ue];_e===void 0&&(_e=new hn,_e.layers.enable(Ue),_e.viewport=new xt,x[Ue]=_e),_e.matrix.fromArray(ke.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(ke.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Ue===0&&(y.matrix.copy(_e.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ce===!0&&y.cameras.push(_e)}const Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){const Ue=f.getDepthInformation(we[0]);Ue&&Ue.isValid&&Ue.texture&&v.init(e,Ue,r.renderState)}}for(let we=0;we<E.length;we++){const ce=M[we],Ae=E[we];ce!==null&&Ae!==void 0&&Ae.update(ce,re,c||o)}he&&he(K,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}const Qe=new Mu;Qe.setAnimationLoop(ze),this.setAnimationLoop=function(K){he=K},this.dispose=function(){}}}const xi=new Un,q0=new lt;function Y0(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,_u(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,w,E,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=e.get(p),E=w.envMap,M=w.envMapRotation;E&&(m.envMap.value=E,xi.copy(M),xi.x*=-1,xi.y*=-1,xi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(q0.makeRotationFromEuler(xi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function $0(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,E){const M=E.program;i.uniformBlockBinding(w,M)}function c(w,E){let M=r[w.id];M===void 0&&(g(w),M=u(w),r[w.id]=M,w.addEventListener("dispose",m));const U=E.program;i.updateUBOMapping(w,U);const P=e.render.frame;s[w.id]!==P&&(h(w),s[w.id]=P)}function u(w){const E=f();w.__bindingPointIndex=E;const M=n.createBuffer(),U=w.__size,P=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,U,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,M),M}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const E=r[w.id],M=w.uniforms,U=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let P=0,_=M.length;P<_;P++){const A=Array.isArray(M[P])?M[P]:[M[P]];for(let x=0,y=A.length;x<y;x++){const L=A[x];if(d(L,P,x,U)===!0){const O=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let k=0;for(let $=0;$<B.length;$++){const H=B[$],Q=v(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,O+k,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,k),k+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,E,M,U){const P=w.value,_=E+"_"+M;if(U[_]===void 0)return typeof P=="number"||typeof P=="boolean"?U[_]=P:U[_]=P.clone(),!0;{const A=U[_];if(typeof P=="number"||typeof P=="boolean"){if(A!==P)return U[_]=P,!0}else if(A.equals(P)===!1)return A.copy(P),!0}return!1}function g(w){const E=w.uniforms;let M=0;const U=16;for(let _=0,A=E.length;_<A;_++){const x=Array.isArray(E[_])?E[_]:[E[_]];for(let y=0,L=x.length;y<L;y++){const O=x[y],B=Array.isArray(O.value)?O.value:[O.value];for(let k=0,$=B.length;k<$;k++){const H=B[k],Q=v(H),X=M%U,j=X%Q.boundary,fe=X+j;M+=j,fe!==0&&U-fe<Q.storage&&(M+=U-fe),O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=Q.storage}}}const P=M%U;return P>0&&(M+=U-P),w.__size=M,w.__cache={},this}function v(w){const E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),E}function m(w){const E=w.target;E.removeEventListener("dispose",m);const M=o.indexOf(E.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function p(){for(const w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class J0{constructor(e={}){const{canvas:t=Ff(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const w=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xt,this.toneMapping=oi,this.toneMappingExposure=1;const M=this;let U=!1,P=0,_=0,A=null,x=-1,y=null;const L=new xt,O=new xt;let B=null;const k=new je(0);let $=0,H=t.width,Q=t.height,X=1,j=null,fe=null;const he=new xt(0,0,H,Q),ze=new xt(0,0,H,Q);let Qe=!1;const K=new Zs;let re=!1,we=!1;const ce=new lt,Ae=new lt,Ue=new D,ke=new xt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _e=!1;function ht(){return A===null?X:1}let F=i;function Zt(T,I){return t.getContext(T,I)}try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ha}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",me,!1),F===null){const I="webgl2";if(F=Zt(I,T),F===null)throw Zt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ze,qe,Ie,rt,Ne,R,S,G,ee,se,Z,De,Y,oe,pe,ne,ae,de,Ee,ge,He,Oe,nt,z;function ve(){Ze=new em(F),Ze.init(),Oe=new B0(F,Ze),qe=new $p(F,Ze,e,Oe),Ie=new z0(F,Ze),qe.reverseDepthBuffer&&h&&Ie.buffers.depth.setReversed(!0),rt=new im(F),Ne=new M0,R=new O0(F,Ze,Ie,Ne,qe,Oe,rt),S=new Zp(M),G=new Qp(M),ee=new uh(F),nt=new qp(F,ee),se=new tm(F,ee,rt,nt),Z=new sm(F,se,ee,rt),Ee=new rm(F,qe,R),ne=new Jp(Ne),De=new y0(M,S,G,Ze,qe,nt,ne),Y=new Y0(M,Ne),oe=new b0,pe=new R0(Ze),de=new Xp(M,S,G,Ie,Z,d,l),ae=new I0(M,Z,qe),z=new $0(F,rt,qe,Ie),ge=new Yp(F,Ze,rt),He=new nm(F,Ze,rt),rt.programs=De.programs,M.capabilities=qe,M.extensions=Ze,M.properties=Ne,M.renderLists=oe,M.shadowMap=ae,M.state=Ie,M.info=rt}ve();const J=new X0(M,F);this.xr=J,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const T=Ze.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ze.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(H,Q,!1))},this.getSize=function(T){return T.set(H,Q)},this.setSize=function(T,I,V=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,Q=I,t.width=Math.floor(T*X),t.height=Math.floor(I*X),V===!0&&(t.style.width=T+"px",t.style.height=I+"px"),this.setViewport(0,0,T,I)},this.getDrawingBufferSize=function(T){return T.set(H*X,Q*X).floor()},this.setDrawingBufferSize=function(T,I,V){H=T,Q=I,X=V,t.width=Math.floor(T*V),t.height=Math.floor(I*V),this.setViewport(0,0,T,I)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(he)},this.setViewport=function(T,I,V,W){T.isVector4?he.set(T.x,T.y,T.z,T.w):he.set(T,I,V,W),Ie.viewport(L.copy(he).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(ze)},this.setScissor=function(T,I,V,W){T.isVector4?ze.set(T.x,T.y,T.z,T.w):ze.set(T,I,V,W),Ie.scissor(O.copy(ze).multiplyScalar(X).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(T){Ie.setScissorTest(Qe=T)},this.setOpaqueSort=function(T){j=T},this.setTransparentSort=function(T){fe=T},this.getClearColor=function(T){return T.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor.apply(de,arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha.apply(de,arguments)},this.clear=function(T=!0,I=!0,V=!0){let W=0;if(T){let N=!1;if(A!==null){const ue=A.texture.format;N=ue===Ka||ue===Za||ue===Ja}if(N){const ue=A.texture.type,ye=ue===Xn||ue===Li||ue===Hr||ue===yr||ue===qa||ue===Ya,Se=de.getClearColor(),Re=de.getClearAlpha(),b=Se.r,C=Se.g,q=Se.b;ye?(g[0]=b,g[1]=C,g[2]=q,g[3]=Re,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=b,v[1]=C,v[2]=q,v[3]=Re,F.clearBufferiv(F.COLOR,0,v))}else W|=F.COLOR_BUFFER_BIT}I&&(W|=F.DEPTH_BUFFER_BIT),V&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",me,!1),oe.dispose(),pe.dispose(),Ne.dispose(),S.dispose(),G.dispose(),Z.dispose(),nt.dispose(),z.dispose(),De.dispose(),J.dispose(),J.removeEventListener("sessionstart",Fi),J.removeEventListener("sessionend",Tt),Nn.stop()};function te(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const T=rt.autoReset,I=ae.enabled,V=ae.autoUpdate,W=ae.needsUpdate,N=ae.type;ve(),rt.autoReset=T,ae.enabled=I,ae.autoUpdate=V,ae.needsUpdate=W,ae.type=N}function me(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ve(T){const I=T.target;I.removeEventListener("dispose",Ve),at(I)}function at(T){Et(T),Ne.remove(T)}function Et(T){const I=Ne.get(T).programs;I!==void 0&&(I.forEach(function(V){De.releaseProgram(V)}),T.isShaderMaterial&&De.releaseShaderCache(T))}this.renderBufferDirect=function(T,I,V,W,N,ue){I===null&&(I=Ce);const ye=N.isMesh&&N.matrixWorld.determinant()<0,Se=hi(T,I,V,W,N);Ie.setMaterial(W,ye);let Re=V.index,b=1;if(W.wireframe===!0){if(Re=se.getWireframeAttribute(V),Re===void 0)return;b=2}const C=V.drawRange,q=V.attributes.position;let be=C.start*b,Fe=(C.start+C.count)*b;ue!==null&&(be=Math.max(be,ue.start*b),Fe=Math.min(Fe,(ue.start+ue.count)*b)),Re!==null?(be=Math.max(be,0),Fe=Math.min(Fe,Re.count)):q!=null&&(be=Math.max(be,0),Fe=Math.min(Fe,q.count));const Ge=Fe-be;if(Ge<0||Ge===1/0)return;nt.setup(N,W,Se,V,Re);let Ke,Be=ge;if(Re!==null&&(Ke=ee.get(Re),Be=He,Be.setIndex(Ke)),N.isMesh)W.wireframe===!0?(Ie.setLineWidth(W.wireframeLinewidth*ht()),Be.setMode(F.LINES)):Be.setMode(F.TRIANGLES);else if(N.isLine){let Le=W.linewidth;Le===void 0&&(Le=1),Ie.setLineWidth(Le*ht()),N.isLineSegments?Be.setMode(F.LINES):N.isLineLoop?Be.setMode(F.LINE_LOOP):Be.setMode(F.LINE_STRIP)}else N.isPoints?Be.setMode(F.POINTS):N.isSprite&&Be.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Be.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))Be.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Le=N._multiDrawStarts,Nt=N._multiDrawCounts,We=N._multiDrawCount,zt=Re?ee.get(Re).bytesPerElement:1,on=Ne.get(W).currentProgram.getUniforms();for(let wt=0;wt<We;wt++)on.setValue(F,"_gl_DrawID",wt),Be.render(Le[wt]/zt,Nt[wt])}else if(N.isInstancedMesh)Be.renderInstances(be,Ge,N.count);else if(V.isInstancedBufferGeometry){const Le=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Nt=Math.min(V.instanceCount,Le);Be.renderInstances(be,Ge,Nt)}else Be.render(be,Ge)};function ot(T,I,V){T.transparent===!0&&T.side===Sn&&T.forceSinglePass===!1?(T.side=Qt,T.needsUpdate=!0,St(T,I,V),T.side=ai,T.needsUpdate=!0,St(T,I,V),T.side=Sn):St(T,I,V)}this.compile=function(T,I,V=null){V===null&&(V=T),p=pe.get(V),p.init(I),E.push(p),V.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),T!==V&&T.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const W=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ue=N.material;if(ue)if(Array.isArray(ue))for(let ye=0;ye<ue.length;ye++){const Se=ue[ye];ot(Se,V,N),W.add(Se)}else ot(ue,V,N),W.add(ue)}),E.pop(),p=null,W},this.compileAsync=function(T,I,V=null){const W=this.compile(T,I,V);return new Promise(N=>{function ue(){if(W.forEach(function(ye){Ne.get(ye).currentProgram.isReady()&&W.delete(ye)}),W.size===0){N(T);return}setTimeout(ue,10)}Ze.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Kt=null;function sn(T){Kt&&Kt(T)}function Fi(){Nn.stop()}function Tt(){Nn.start()}const Nn=new Mu;Nn.setAnimationLoop(sn),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(T){Kt=T,J.setAnimationLoop(T),T===null?Nn.stop():Nn.start()},J.addEventListener("sessionstart",Fi),J.addEventListener("sessionend",Tt),this.render=function(T,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(I),I=J.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,I,A),p=pe.get(T,E.length),p.init(I),E.push(p),Ae.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),K.setFromProjectionMatrix(Ae),we=this.localClippingEnabled,re=ne.init(this.clippingPlanes,we),m=oe.get(T,w.length),m.init(),w.push(m),J.enabled===!0&&J.isPresenting===!0){const ue=M.xr.getDepthSensingMesh();ue!==null&&Rr(ue,I,-1/0,M.sortObjects)}Rr(T,I,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(j,fe),_e=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,_e&&de.addToRenderList(m,T),this.info.render.frame++,re===!0&&ne.beginShadows();const V=p.state.shadowsArray;ae.render(V,T,I),re===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,N=m.transmissive;if(p.setupLights(),I.isArrayCamera){const ue=I.cameras;if(N.length>0)for(let ye=0,Se=ue.length;ye<Se;ye++){const Re=ue[ye];Oi(W,N,T,Re)}_e&&de.render(T);for(let ye=0,Se=ue.length;ye<Se;ye++){const Re=ue[ye];Kr(m,T,Re,Re.viewport)}}else N.length>0&&Oi(W,N,T,I),_e&&de.render(T),Kr(m,T,I);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(M,T,I),nt.resetDefaultState(),x=-1,y=null,E.pop(),E.length>0?(p=E[E.length-1],re===!0&&ne.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Rr(T,I,V,W){if(T.visible===!1)return;if(T.layers.test(I.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(I);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){W&&ke.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ae);const ye=Z.update(T),Se=T.material;Se.visible&&m.push(T,ye,Se,V,ke.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){const ye=Z.update(T),Se=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ke.copy(T.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),ke.copy(ye.boundingSphere.center)),ke.applyMatrix4(T.matrixWorld).applyMatrix4(Ae)),Array.isArray(Se)){const Re=ye.groups;for(let b=0,C=Re.length;b<C;b++){const q=Re[b],be=Se[q.materialIndex];be&&be.visible&&m.push(T,ye,be,V,ke.z,q)}}else Se.visible&&m.push(T,ye,Se,V,ke.z,null)}}const ue=T.children;for(let ye=0,Se=ue.length;ye<Se;ye++)Rr(ue[ye],I,V,W)}function Kr(T,I,V,W){const N=T.opaque,ue=T.transmissive,ye=T.transparent;p.setupLightsView(V),re===!0&&ne.setGlobalState(M.clippingPlanes,V),W&&Ie.viewport(L.copy(W)),N.length>0&&ui(N,I,V),ue.length>0&&ui(ue,I,V),ye.length>0&&ui(ye,I,V),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Oi(T,I,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Di(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?qr:Xn,minFilter:Ri,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const ue=p.state.transmissionRenderTarget[W.id],ye=W.viewport||L;ue.setSize(ye.z,ye.w);const Se=M.getRenderTarget();M.setRenderTarget(ue),M.getClearColor(k),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),_e&&de.render(V);const Re=M.toneMapping;M.toneMapping=oi;const b=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),re===!0&&ne.setGlobalState(M.clippingPlanes,W),ui(T,V,W),R.updateMultisampleRenderTarget(ue),R.updateRenderTargetMipmap(ue),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let C=!1;for(let q=0,be=I.length;q<be;q++){const Fe=I[q],Ge=Fe.object,Ke=Fe.geometry,Be=Fe.material,Le=Fe.group;if(Be.side===Sn&&Ge.layers.test(W.layers)){const Nt=Be.side;Be.side=Qt,Be.needsUpdate=!0,Bi(Ge,V,W,Ke,Be,Le),Be.side=Nt,Be.needsUpdate=!0,C=!0}}C===!0&&(R.updateMultisampleRenderTarget(ue),R.updateRenderTargetMipmap(ue))}M.setRenderTarget(Se),M.setClearColor(k,$),b!==void 0&&(W.viewport=b),M.toneMapping=Re}function ui(T,I,V){const W=I.isScene===!0?I.overrideMaterial:null;for(let N=0,ue=T.length;N<ue;N++){const ye=T[N],Se=ye.object,Re=ye.geometry,b=W===null?ye.material:W,C=ye.group;Se.layers.test(V.layers)&&Bi(Se,I,V,Re,b,C)}}function Bi(T,I,V,W,N,ue){T.onBeforeRender(M,I,V,W,N,ue),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(M,I,V,W,T,ue),N.transparent===!0&&N.side===Sn&&N.forceSinglePass===!1?(N.side=Qt,N.needsUpdate=!0,M.renderBufferDirect(V,I,W,N,T,ue),N.side=ai,N.needsUpdate=!0,M.renderBufferDirect(V,I,W,N,T,ue),N.side=Sn):M.renderBufferDirect(V,I,W,N,T,ue),T.onAfterRender(M,I,V,W,N,ue)}function St(T,I,V){I.isScene!==!0&&(I=Ce);const W=Ne.get(T),N=p.state.lights,ue=p.state.shadowsArray,ye=N.state.version,Se=De.getParameters(T,N.state,ue,I,V),Re=De.getProgramCacheKey(Se);let b=W.programs;W.environment=T.isMeshStandardMaterial?I.environment:null,W.fog=I.fog,W.envMap=(T.isMeshStandardMaterial?G:S).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?I.environmentRotation:T.envMapRotation,b===void 0&&(T.addEventListener("dispose",Ve),b=new Map,W.programs=b);let C=b.get(Re);if(C!==void 0){if(W.currentProgram===C&&W.lightsStateVersion===ye)return zn(T,Se),C}else Se.uniforms=De.getUniforms(T),T.onBeforeCompile(Se,M),C=De.acquireProgram(Se,Re),b.set(Re,C),W.uniforms=Se.uniforms;const q=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(q.clippingPlanes=ne.uniform),zn(T,Se),W.needsLights=di(T),W.lightsStateVersion=ye,W.needsLights&&(q.ambientLightColor.value=N.state.ambient,q.lightProbe.value=N.state.probe,q.directionalLights.value=N.state.directional,q.directionalLightShadows.value=N.state.directionalShadow,q.spotLights.value=N.state.spot,q.spotLightShadows.value=N.state.spotShadow,q.rectAreaLights.value=N.state.rectArea,q.ltc_1.value=N.state.rectAreaLTC1,q.ltc_2.value=N.state.rectAreaLTC2,q.pointLights.value=N.state.point,q.pointLightShadows.value=N.state.pointShadow,q.hemisphereLights.value=N.state.hemi,q.directionalShadowMap.value=N.state.directionalShadowMap,q.directionalShadowMatrix.value=N.state.directionalShadowMatrix,q.spotShadowMap.value=N.state.spotShadowMap,q.spotLightMatrix.value=N.state.spotLightMatrix,q.spotLightMap.value=N.state.spotLightMap,q.pointShadowMap.value=N.state.pointShadowMap,q.pointShadowMatrix.value=N.state.pointShadowMatrix),W.currentProgram=C,W.uniformsList=null,C}function fi(T){if(T.uniformsList===null){const I=T.currentProgram.getUniforms();T.uniformsList=Is.seqWithValue(I.seq,T.uniforms)}return T.uniformsList}function zn(T,I){const V=Ne.get(T);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function hi(T,I,V,W,N){I.isScene!==!0&&(I=Ce),R.resetTextureUnits();const ue=I.fog,ye=W.isMeshStandardMaterial?I.environment:null,Se=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Tr,Re=(W.isMeshStandardMaterial?G:S).get(W.envMap||ye),b=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,C=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),q=!!V.morphAttributes.position,be=!!V.morphAttributes.normal,Fe=!!V.morphAttributes.color;let Ge=oi;W.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ge=M.toneMapping);const Ke=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Be=Ke!==void 0?Ke.length:0,Le=Ne.get(W),Nt=p.state.lights;if(re===!0&&(we===!0||T!==y)){const gt=T===y&&W.id===x;ne.setState(W,T,gt)}let We=!1;W.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Nt.state.version||Le.outputColorSpace!==Se||N.isBatchedMesh&&Le.batching===!1||!N.isBatchedMesh&&Le.batching===!0||N.isBatchedMesh&&Le.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Le.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Le.instancing===!1||!N.isInstancedMesh&&Le.instancing===!0||N.isSkinnedMesh&&Le.skinning===!1||!N.isSkinnedMesh&&Le.skinning===!0||N.isInstancedMesh&&Le.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Le.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Le.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Le.instancingMorph===!1&&N.morphTexture!==null||Le.envMap!==Re||W.fog===!0&&Le.fog!==ue||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ne.numPlanes||Le.numIntersection!==ne.numIntersection)||Le.vertexAlphas!==b||Le.vertexTangents!==C||Le.morphTargets!==q||Le.morphNormals!==be||Le.morphColors!==Fe||Le.toneMapping!==Ge||Le.morphTargetsCount!==Be)&&(We=!0):(We=!0,Le.__version=W.version);let zt=Le.currentProgram;We===!0&&(zt=St(W,I,N));let on=!1,wt=!1,an=!1;const it=zt.getUniforms(),Gt=Le.uniforms;if(Ie.useProgram(zt.program)&&(on=!0,wt=!0,an=!0),W.id!==x&&(x=W.id,wt=!0),on||y!==T){Ie.buffers.depth.getReversed()?(ce.copy(T.projectionMatrix),Bf(ce),kf(ce),it.setValue(F,"projectionMatrix",ce)):it.setValue(F,"projectionMatrix",T.projectionMatrix),it.setValue(F,"viewMatrix",T.matrixWorldInverse);const ln=it.map.cameraPosition;ln!==void 0&&ln.setValue(F,Ue.setFromMatrixPosition(T.matrixWorld)),qe.logarithmicDepthBuffer&&it.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&it.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,wt=!0,an=!0)}if(N.isSkinnedMesh){it.setOptional(F,N,"bindMatrix"),it.setOptional(F,N,"bindMatrixInverse");const gt=N.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),it.setValue(F,"boneTexture",gt.boneTexture,R))}N.isBatchedMesh&&(it.setOptional(F,N,"batchingTexture"),it.setValue(F,"batchingTexture",N._matricesTexture,R),it.setOptional(F,N,"batchingIdTexture"),it.setValue(F,"batchingIdTexture",N._indirectTexture,R),it.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&it.setValue(F,"batchingColorTexture",N._colorsTexture,R));const pn=V.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Ee.update(N,V,zt),(wt||Le.receiveShadow!==N.receiveShadow)&&(Le.receiveShadow=N.receiveShadow,it.setValue(F,"receiveShadow",N.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Gt.envMap.value=Re,Gt.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&I.environment!==null&&(Gt.envMapIntensity.value=I.environmentIntensity),wt&&(it.setValue(F,"toneMappingExposure",M.toneMappingExposure),Le.needsLights&&Yn(Gt,an),ue&&W.fog===!0&&Y.refreshFogUniforms(Gt,ue),Y.refreshMaterialUniforms(Gt,W,X,Q,p.state.transmissionRenderTarget[T.id]),Is.upload(F,fi(Le),Gt,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Is.upload(F,fi(Le),Gt,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&it.setValue(F,"center",N.center),it.setValue(F,"modelViewMatrix",N.modelViewMatrix),it.setValue(F,"normalMatrix",N.normalMatrix),it.setValue(F,"modelMatrix",N.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const gt=W.uniformsGroups;for(let ln=0,cn=gt.length;ln<cn;ln++){const ki=gt[ln];z.update(ki,zt),z.bind(ki,zt)}}return zt}function Yn(T,I){T.ambientLightColor.needsUpdate=I,T.lightProbe.needsUpdate=I,T.directionalLights.needsUpdate=I,T.directionalLightShadows.needsUpdate=I,T.pointLights.needsUpdate=I,T.pointLightShadows.needsUpdate=I,T.spotLights.needsUpdate=I,T.spotLightShadows.needsUpdate=I,T.rectAreaLights.needsUpdate=I,T.hemisphereLights.needsUpdate=I}function di(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,I,V){Ne.get(T.texture).__webglTexture=I,Ne.get(T.depthTexture).__webglTexture=V;const W=Ne.get(T);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,I){const V=Ne.get(T);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(T,I=0,V=0){A=T,P=I,_=V;let W=!0,N=null,ue=!1,ye=!1;if(T){const Re=Ne.get(T);if(Re.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(F.FRAMEBUFFER,null),W=!1;else if(Re.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Re.__hasExternalTextures)R.rebindTextures(T,Ne.get(T.texture).__webglTexture,Ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const q=T.depthTexture;if(Re.__boundDepthTexture!==q){if(q!==null&&Ne.has(q)&&(T.width!==q.image.width||T.height!==q.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const b=T.texture;(b.isData3DTexture||b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ye=!0);const C=Ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(C[I])?N=C[I][V]:N=C[I],ue=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?N=Ne.get(T).__webglMultisampledFramebuffer:Array.isArray(C)?N=C[V]:N=C,L.copy(T.viewport),O.copy(T.scissor),B=T.scissorTest}else L.copy(he).multiplyScalar(X).floor(),O.copy(ze).multiplyScalar(X).floor(),B=Qe;if(Ie.bindFramebuffer(F.FRAMEBUFFER,N)&&W&&Ie.drawBuffers(T,N),Ie.viewport(L),Ie.scissor(O),Ie.setScissorTest(B),ue){const Re=Ne.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+I,Re.__webglTexture,V)}else if(ye){const Re=Ne.get(T.texture),b=I||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.__webglTexture,V||0,b)}x=-1},this.readRenderTargetPixels=function(T,I,V,W,N,ue,ye){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ye!==void 0&&(Se=Se[ye]),Se){Ie.bindFramebuffer(F.FRAMEBUFFER,Se);try{const Re=T.texture,b=Re.format,C=Re.type;if(!qe.textureFormatReadable(b)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(C)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=T.width-W&&V>=0&&V<=T.height-N&&F.readPixels(I,V,W,N,Oe.convert(b),Oe.convert(C),ue)}finally{const Re=A!==null?Ne.get(A).__webglFramebuffer:null;Ie.bindFramebuffer(F.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(T,I,V,W,N,ue,ye){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ye!==void 0&&(Se=Se[ye]),Se){const Re=T.texture,b=Re.format,C=Re.type;if(!qe.textureFormatReadable(b))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(C))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=T.width-W&&V>=0&&V<=T.height-N){Ie.bindFramebuffer(F.FRAMEBUFFER,Se);const q=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,q),F.bufferData(F.PIXEL_PACK_BUFFER,ue.byteLength,F.STREAM_READ),F.readPixels(I,V,W,N,Oe.convert(b),Oe.convert(C),0);const be=A!==null?Ne.get(A).__webglFramebuffer:null;Ie.bindFramebuffer(F.FRAMEBUFFER,be);const Fe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Of(F,Fe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,q),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ue),F.deleteBuffer(q),F.deleteSync(Fe),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,I=null,V=0){T.isTexture!==!0&&(Or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,T=arguments[1]);const W=Math.pow(2,-V),N=Math.floor(T.image.width*W),ue=Math.floor(T.image.height*W),ye=I!==null?I.x:0,Se=I!==null?I.y:0;R.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,ye,Se,N,ue),Ie.unbindTexture()},this.copyTextureToTexture=function(T,I,V=null,W=null,N=0){T.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1],I=arguments[2],N=arguments[3]||0,V=null);let ue,ye,Se,Re,b,C,q,be,Fe;const Ge=T.isCompressedTexture?T.mipmaps[N]:T.image;V!==null?(ue=V.max.x-V.min.x,ye=V.max.y-V.min.y,Se=V.isBox3?V.max.z-V.min.z:1,Re=V.min.x,b=V.min.y,C=V.isBox3?V.min.z:0):(ue=Ge.width,ye=Ge.height,Se=Ge.depth||1,Re=0,b=0,C=0),W!==null?(q=W.x,be=W.y,Fe=W.z):(q=0,be=0,Fe=0);const Ke=Oe.convert(I.format),Be=Oe.convert(I.type);let Le;I.isData3DTexture?(R.setTexture3D(I,0),Le=F.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(R.setTexture2DArray(I,0),Le=F.TEXTURE_2D_ARRAY):(R.setTexture2D(I,0),Le=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,I.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,I.unpackAlignment);const Nt=F.getParameter(F.UNPACK_ROW_LENGTH),We=F.getParameter(F.UNPACK_IMAGE_HEIGHT),zt=F.getParameter(F.UNPACK_SKIP_PIXELS),on=F.getParameter(F.UNPACK_SKIP_ROWS),wt=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ge.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ge.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Re),F.pixelStorei(F.UNPACK_SKIP_ROWS,b),F.pixelStorei(F.UNPACK_SKIP_IMAGES,C);const an=T.isDataArrayTexture||T.isData3DTexture,it=I.isDataArrayTexture||I.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Gt=Ne.get(T),pn=Ne.get(I),gt=Ne.get(Gt.__renderTarget),ln=Ne.get(pn.__renderTarget);Ie.bindFramebuffer(F.READ_FRAMEBUFFER,gt.__webglFramebuffer),Ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,ln.__webglFramebuffer);for(let cn=0;cn<Se;cn++)an&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.get(T).__webglTexture,N,C+cn),T.isDepthTexture?(it&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.get(I).__webglTexture,N,Fe+cn),F.blitFramebuffer(Re,b,ue,ye,q,be,ue,ye,F.DEPTH_BUFFER_BIT,F.NEAREST)):it?F.copyTexSubImage3D(Le,N,q,be,Fe+cn,Re,b,ue,ye):F.copyTexSubImage2D(Le,N,q,be,Fe+cn,Re,b,ue,ye);Ie.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else it?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Le,N,q,be,Fe,ue,ye,Se,Ke,Be,Ge.data):I.isCompressedArrayTexture?F.compressedTexSubImage3D(Le,N,q,be,Fe,ue,ye,Se,Ke,Ge.data):F.texSubImage3D(Le,N,q,be,Fe,ue,ye,Se,Ke,Be,Ge):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,q,be,ue,ye,Ke,Be,Ge.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,q,be,Ge.width,Ge.height,Ke,Ge.data):F.texSubImage2D(F.TEXTURE_2D,N,q,be,ue,ye,Ke,Be,Ge);F.pixelStorei(F.UNPACK_ROW_LENGTH,Nt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,We),F.pixelStorei(F.UNPACK_SKIP_PIXELS,zt),F.pixelStorei(F.UNPACK_SKIP_ROWS,on),F.pixelStorei(F.UNPACK_SKIP_IMAGES,wt),N===0&&I.generateMipmaps&&F.generateMipmap(Le),Ie.unbindTexture()},this.copyTextureToTexture3D=function(T,I,V=null,W=null,N=0){return T.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,T=arguments[2],I=arguments[3],N=arguments[4]||0),Or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,I,V,W,N)},this.initRenderTarget=function(T){Ne.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),Ie.unbindTexture()},this.resetState=function(){P=0,_=0,A=null,Ie.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}class Z0 extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class K0 extends qt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=rn,u=rn,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pi extends It{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const tr=new lt,cc=new lt,xs=[],uc=new Ii,j0=new lt,Nr=new Ut,zr=new li;class Cu extends Ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,j0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,tr),uc.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(uc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,tr),zr.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(i),e.ray.intersectsSphere(zr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,tr),cc.multiplyMatrices(i,tr),Nr.matrixWorld=cc,Nr.raycast(e,xs);for(let o=0,a=xs.length;o<a;o++){const l=xs[o];l.instanceId=s,l.object=this,t.push(l)}xs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new K0(new Float32Array(r*this.count),r,this.count,$a,Pn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ru extends Ni{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ks=new D,Gs=new D,fc=new lt,Fr=new Js,ys=new li,Io=new D,hc=new D;class Q0 extends Ct{constructor(e=new Rt,t=new Ru){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ks.fromBufferAttribute(t,r-1),Gs.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ks.distanceTo(Gs);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ys.copy(i.boundingSphere),ys.applyMatrix4(r),ys.radius+=s,e.ray.intersectsSphere(ys)===!1)return;fc.copy(r).invert(),Fr.copy(e.ray).applyMatrix4(fc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){const p=u.getX(v),w=u.getX(v+1),E=Ms(this,e,Fr,l,p,w);E&&t.push(E)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(d),p=Ms(this,e,Fr,l,v,m);p&&t.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){const p=Ms(this,e,Fr,l,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=Ms(this,e,Fr,l,g-1,d);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ms(n,e,t,i,r,s){const o=n.geometry.attributes.position;if(ks.fromBufferAttribute(o,r),Gs.fromBufferAttribute(o,s),t.distanceSqToSegment(ks,Gs,Io,hc)>i)return;Io.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Io);if(!(l<e.near||l>e.far))return{distance:l,point:hc.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const dc=new D,pc=new D;class eg extends Q0{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)dc.fromBufferAttribute(t,r),pc.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+dc.distanceTo(pc);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class za extends Ni{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const mc=new lt,Fa=new Js,Ss=new li,bs=new D;class gc extends Ct{constructor(e=new Rt,t=new za){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ss.copy(i.boundingSphere),Ss.applyMatrix4(r),Ss.radius+=s,e.ray.intersectsSphere(Ss)===!1)return;mc.copy(r).invert(),Fa.copy(e.ray).applyMatrix4(mc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=h,v=d;g<v;g++){const m=c.getX(g);bs.fromBufferAttribute(f,m),vc(bs,m,l,r,e,t,this)}}else{const h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=h,v=d;g<v;g++)bs.fromBufferAttribute(f,g),vc(bs,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function vc(n,e,t,i,r,s,o){const a=Fa.distanceSqToPoint(n);if(a<t){const l=new D;Fa.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class el extends qt{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class In{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],h=i[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Pe:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new D,r=[],s=[],o=[],a=new D,l=new lt;for(let d=0;d<=e;d++){const g=d/e;r[d]=this.getTangentAt(g,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Bt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Bt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class tl extends In{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Pe){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class tg extends tl{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function nl(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,r(o,a,h,d)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Es=new D,No=new nl,zo=new nl,Fo=new nl;class ng extends In{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Es.subVectors(r[0],r[1]).add(r[0]),c=Es);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Es.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Es),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),No.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,g,v,m),zo.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,g,v,m),Fo.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(No.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),zo.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Fo.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(No.calc(l),zo.calc(l),Fo.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function _c(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function ig(n,e){const t=1-n;return t*t*e}function rg(n,e){return 2*(1-n)*n*e}function sg(n,e){return n*n*e}function Gr(n,e,t,i){return ig(n,e)+rg(n,t)+sg(n,i)}function og(n,e){const t=1-n;return t*t*t*e}function ag(n,e){const t=1-n;return 3*t*t*n*e}function lg(n,e){return 3*(1-n)*n*n*e}function cg(n,e){return n*n*n*e}function Vr(n,e,t,i,r){return og(n,e)+ag(n,t)+lg(n,i)+cg(n,r)}class Pu extends In{constructor(e=new Pe,t=new Pe,i=new Pe,r=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Pe){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Vr(e,r.x,s.x,o.x,a.x),Vr(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ug extends In{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Vr(e,r.x,s.x,o.x,a.x),Vr(e,r.y,s.y,o.y,a.y),Vr(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lu extends In{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fg extends In{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Du extends In{constructor(e=new Pe,t=new Pe,i=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Pe){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Gr(e,r.x,s.x,o.x),Gr(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hg extends In{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Gr(e,r.x,s.x,o.x),Gr(e,r.y,s.y,o.y),Gr(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uu extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(_c(a,l.x,c.x,u.x,f.x),_c(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Pe().fromArray(r))}return this}}var xc=Object.freeze({__proto__:null,ArcCurve:tg,CatmullRomCurve3:ng,CubicBezierCurve:Pu,CubicBezierCurve3:ug,EllipseCurve:tl,LineCurve:Lu,LineCurve3:fg,QuadraticBezierCurve:Du,QuadraticBezierCurve3:hg,SplineCurve:Uu});class dg extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new xc[r.type]().fromJSON(r))}return this}}class pg extends dg{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Lu(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Du(this.currentPoint.clone(),new Pe(e,t),new Pe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Pu(this.currentPoint.clone(),new Pe(e,t),new Pe(i,r),new Pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Uu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new tl(e,t,i,r,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class il extends Rt{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Bt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,f=new D,h=new Pe,d=new D,g=new D,v=new D;let m=0,p=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:m=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let w=0;w<=t;w++){const E=i+w*u*r,M=Math.sin(E),U=Math.cos(E);for(let P=0;P<=e.length-1;P++){f.x=e[P].x*M,f.y=e[P].y,f.z=e[P].x*U,o.push(f.x,f.y,f.z),h.x=w/t,h.y=P/(e.length-1),a.push(h.x,h.y);const _=l[3*P+0]*M,A=l[3*P+1],x=l[3*P+0]*U;c.push(_,A,x)}}for(let w=0;w<t;w++)for(let E=0;E<e.length-1;E++){const M=E+w*e.length,U=M,P=M+e.length,_=M+e.length+1,A=M+1;s.push(U,P,A),s.push(_,A,P)}this.setIndex(s),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new il(e.points,e.segments,e.phiStart,e.phiLength)}}class Jr extends il{constructor(e=1,t=1,i=4,r=8){const s=new pg;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new Jr(e.radius,e.length,e.capSegments,e.radialSegments)}}class Zr extends Rt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],d=[];let g=0;const v=[],m=i/2;let p=0;w(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new pt(f,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(d,2));function w(){const M=new D,U=new D;let P=0;const _=(t-e)/i;for(let A=0;A<=s;A++){const x=[],y=A/s,L=y*(t-e)+e;for(let O=0;O<=r;O++){const B=O/r,k=B*l+a,$=Math.sin(k),H=Math.cos(k);U.x=L*$,U.y=-y*i+m,U.z=L*H,f.push(U.x,U.y,U.z),M.set($,_,H).normalize(),h.push(M.x,M.y,M.z),d.push(B,1-y),x.push(g++)}v.push(x)}for(let A=0;A<r;A++)for(let x=0;x<s;x++){const y=v[x][A],L=v[x+1][A],O=v[x+1][A+1],B=v[x][A+1];(e>0||x!==0)&&(u.push(y,L,B),P+=3),(t>0||x!==s-1)&&(u.push(L,O,B),P+=3)}c.addGroup(p,P,0),p+=P}function E(M){const U=g,P=new Pe,_=new D;let A=0;const x=M===!0?e:t,y=M===!0?1:-1;for(let O=1;O<=r;O++)f.push(0,m*y,0),h.push(0,y,0),d.push(.5,.5),g++;const L=g;for(let O=0;O<=r;O++){const k=O/r*l+a,$=Math.cos(k),H=Math.sin(k);_.x=x*H,_.y=m*y,_.z=x*$,f.push(_.x,_.y,_.z),h.push(0,y,0),P.x=$*.5+.5,P.y=H*.5*y+.5,d.push(P.x,P.y),g++}for(let O=0;O<r;O++){const B=U+O,k=L+O;M===!0?u.push(k,k+1,B):u.push(k+1,k,B),A+=3}c.addGroup(p,A,M===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wr extends Zr{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Wr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rl extends Rt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(s.slice(),3)),this.setAttribute("uv",new pt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const E=new D,M=new D,U=new D;for(let P=0;P<t.length;P+=3)d(t[P+0],E),d(t[P+1],M),d(t[P+2],U),l(E,M,U,w)}function l(w,E,M,U){const P=U+1,_=[];for(let A=0;A<=P;A++){_[A]=[];const x=w.clone().lerp(M,A/P),y=E.clone().lerp(M,A/P),L=P-A;for(let O=0;O<=L;O++)O===0&&A===P?_[A][O]=x:_[A][O]=x.clone().lerp(y,O/L)}for(let A=0;A<P;A++)for(let x=0;x<2*(P-A)-1;x++){const y=Math.floor(x/2);x%2===0?(h(_[A][y+1]),h(_[A+1][y]),h(_[A][y])):(h(_[A][y+1]),h(_[A+1][y+1]),h(_[A+1][y]))}}function c(w){const E=new D;for(let M=0;M<s.length;M+=3)E.x=s[M+0],E.y=s[M+1],E.z=s[M+2],E.normalize().multiplyScalar(w),s[M+0]=E.x,s[M+1]=E.y,s[M+2]=E.z}function u(){const w=new D;for(let E=0;E<s.length;E+=3){w.x=s[E+0],w.y=s[E+1],w.z=s[E+2];const M=m(w)/2/Math.PI+.5,U=p(w)/Math.PI+.5;o.push(M,1-U)}g(),f()}function f(){for(let w=0;w<o.length;w+=6){const E=o[w+0],M=o[w+2],U=o[w+4],P=Math.max(E,M,U),_=Math.min(E,M,U);P>.9&&_<.1&&(E<.2&&(o[w+0]+=1),M<.2&&(o[w+2]+=1),U<.2&&(o[w+4]+=1))}}function h(w){s.push(w.x,w.y,w.z)}function d(w,E){const M=w*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function g(){const w=new D,E=new D,M=new D,U=new D,P=new Pe,_=new Pe,A=new Pe;for(let x=0,y=0;x<s.length;x+=9,y+=6){w.set(s[x+0],s[x+1],s[x+2]),E.set(s[x+3],s[x+4],s[x+5]),M.set(s[x+6],s[x+7],s[x+8]),P.set(o[y+0],o[y+1]),_.set(o[y+2],o[y+3]),A.set(o[y+4],o[y+5]),U.copy(w).add(E).add(M).divideScalar(3);const L=m(U);v(P,y+0,w,L),v(_,y+2,E,L),v(A,y+4,M,L)}}function v(w,E,M,U){U<0&&w.x===1&&(o[E]=w.x-1),M.x===0&&M.z===0&&(o[E]=U/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rl(e.vertices,e.indices,e.radius,e.details)}}class sl extends rl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new sl(e.radius,e.detail)}}class Vs extends Rt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let f=e;const h=(t-e)/r,d=new D,g=new Pe;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){const p=s+m/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}f+=h}for(let v=0;v<r;v++){const m=v*(i+1);for(let p=0;p<i;p++){const w=p+m,E=w,M=w+i+1,U=w+i+2,P=w+1;a.push(E,M,P),a.push(M,U,P)}}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Cn extends Rt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new D,h=new D,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const w=[],E=p/i;let M=0;p===0&&o===0?M=.5/t:p===i&&l===Math.PI&&(M=-.5/t);for(let U=0;U<=t;U++){const P=U/t;f.x=-e*Math.cos(r+P*s)*Math.sin(o+E*a),f.y=e*Math.cos(o+E*a),f.z=e*Math.sin(r+P*s)*Math.sin(o+E*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),m.push(P+M,1-E),w.push(c++)}u.push(w)}for(let p=0;p<i;p++)for(let w=0;w<t;w++){const E=u[p][w+1],M=u[p][w],U=u[p+1][w],P=u[p+1][w+1];(p!==0||o>0)&&d.push(E,M,P),(p!==i-1||l<Math.PI)&&d.push(M,U,P)}this.setIndex(d),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class js extends Rt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],u=new D,f=new D,h=new D;for(let d=0;d<=i;d++)for(let g=0;g<=r;g++){const v=g/r*s,m=d/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(g/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=r;g++){const v=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,w=(r+1)*d+g;o.push(v,m,w),o.push(m,p,w)}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ns extends Ni{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uu,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Iu extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class mg extends Iu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Oo=new lt,yc=new D,Mc=new D;class gg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;yc.setFromMatrixPosition(e.matrixWorld),t.position.copy(yc),Mc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mc),t.updateMatrixWorld(),Oo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Oo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class vg extends gg{constructor(){super(new Su(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _g extends Iu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new vg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Sc=new lt;class xg{constructor(e,t,i=0,r=1/0){this.ray=new Js(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sc),this}intersectObject(e,t=!0,i=[]){return Oa(e,this,i,t),i.sort(bc),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Oa(e[r],this,i,t);return i.sort(bc),i}}function bc(n,e){return n.distance-e.distance}function Oa(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Oa(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ha}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ha);const Bo=12e3,yg=.05,Mg=28e4,Nu=.4,Xr=38e3,Ts=1700,Qs=28,zu=14,Ec=95,Fu=260,Sg=1e3/(6.5*60),bg={pause:0,slow:.25,normal:1,fast:3},ws="universe-maker-save",ie={bodies:600,particles:2200,galaxyPoints:2400,sky:1800,deep:1800,people:300,buildings:200,trees:400,rocks:300,plants:200,volcanoes:20,animals:140,fossils:80,roads:160,cars:120,motos:40,trucks:16,fires:40,planes:40,boats:36,stations:12,moonbases:24,astronauts:40,civRockets:8,escapes:48,tornados:4,clouds:18,debris:110},Hs=[{name:"Red dwarf",color:[1,.38,.28],mass:90,radius:3.2,cutoff:540},{name:"Yellow sun",color:[1,.88,.38],mass:220,radius:5.2,cutoff:780},{name:"Blue giant",color:[.45,.72,1],mass:520,radius:9.4,cutoff:1100}],Ws=[{name:"Rocky",color:[.75,.46,.3],mass:2.4,radius:2.35,cutoff:78,rings:0},{name:"Ocean",color:[.16,.48,.95],mass:3.2,radius:2.75,cutoff:88,rings:0},{name:"Gas giant",color:[.95,.74,.38],mass:24,radius:6.3,cutoff:160,rings:1},{name:"Ice",color:[.8,.94,1],mass:2.7,radius:2.55,cutoff:82,rings:0}];function _t(n,e,t){return Math.max(e,Math.min(t,n))}function eo(n){return _t(n*.12,.18,.46)}function Tc(n,e,t,i,r){const o=/iPad|iPhone|iPod/.test(n||"")||e==="MacIntel"&&(t||0)>1?1.25:1.5;let a=Math.min(Math.max(i||1,.75),o);return r>=1&&(a=Math.min(a,1)),r>=2&&(a=Math.min(a,.8)),Math.max(.7,Math.round(a*100)/100)}function Ba(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function Eg(n){return n.kind==="star"?0:n.kind==="planet"?1+(n.variant|0):n.kind==="moon"?5:n.kind==="blackhole"?7:n.kind==="galaxy"?8:6}function Tg(){let n=null,e=null,t=!1;const i={};function r(){if(n)return!0;const c=window.AudioContext||window.webkitAudioContext;if(!c)return!1;try{return n=new c,e=n.createGain(),e.gain.value=.18,e.connect(n.destination),!0}catch{return!1}}function s(){n&&n.state==="suspended"&&n.resume().catch(()=>{})}function o(c,u){const f=performance.now();return i[c]&&f-i[c]<u?!1:(i[c]=f,!0)}function a(c,u,f,h,d){if(!(!r()||t||!n)){s();try{const g=n.currentTime,v=n.createOscillator(),m=n.createGain();v.type=f||"sine",v.frequency.setValueAtTime(Math.max(40,c),g),d&&v.frequency.exponentialRampToValueAtTime(Math.max(40,d),g+u),m.gain.setValueAtTime(h,g),m.gain.exponentialRampToValueAtTime(8e-4,g+u),v.connect(m),m.connect(e),v.start(g),v.stop(g+u+.02)}catch{}}}function l(c,u){if(!(!r()||t||!n)){s();try{const f=Math.floor(n.sampleRate*c),h=n.createBuffer(1,f,n.sampleRate),d=h.getChannelData(0);for(let p=0;p<f;p++)d[p]=(Math.random()*2-1)*(1-p/f);const g=n.createBufferSource();g.buffer=h;const v=n.createGain(),m=n.createBiquadFilter();m.type="lowpass",m.frequency.value=900,v.gain.value=u,g.connect(m),m.connect(v),v.connect(e),g.start()}catch{}}}return{ensure:r,resume:s,muted(){return t},setMuted(c){t=!!c,e&&(e.gain.value=t?0:.18)},toggle(){return this.setMuted(!t),t},tap(){o("tap",40)&&a(640,.08,"triangle",.12,880)},bang(){o("bang",200)&&(l(.45,.35),a(180,.5,"sawtooth",.08,90),a(520,.35,"sine",.1,760))},crash(){o("crash",90)&&(l(.18,.22),a(220,.16,"square",.05,80))},boom(){o("boom",250)&&(l(.4,.3),a(90,.55,"sine",.12,40))},level(){o("level",380)&&(a(523,.1,"triangle",.1,659),a(784,.14,"sine",.08))},milestone(){o("mile",500)&&(a(523,.12,"triangle",.1),a(659,.12,"triangle",.09),a(784,.18,"sine",.1))},siren(){o("siren",420)&&a(740,.12,"square",.04,480)},whoosh(){o("whoosh",200)&&(l(.2,.12),a(300,.2,"sine",.06,700))}}}function wg(n){return{id:n,gen:1,alive:!1,doomed:!1,kind:"",variant:0,px:0,py:0,pz:0,vx:0,vy:0,vz:0,mass:1,radius:1,vis:1,cr:1,cutoff:0,rings:0,color:[1,1,1],q:new qn,spin:.4,parent:-1,parentGen:0,keepOrbit:!1,orbitR:10,orbitAngle:0,ux:1,uy:0,uz:0,wx:0,wy:0,wz:1,wasActive:!1,hab:0,lifeAcc:0,dinoSeeded:0,boatSeeded:0,surf:.25,seed:1,galaxyN:0,lit:0,age:0,swirl:0,swirlTarget:-1,swirlGen:0,trail:null,trailI:0,localStars:null}}function Ag(n){n.bodies=[],n.free=[],n.attractors=[],n.counts={};for(let e=0;e<ie.bodies;e++)n.bodies.push(wg(e)),n.free.push(ie.bodies-1-e)}function Ou(n){return n==="star"||n==="blackhole"||n==="planet"||n==="galaxy"}function Ot(n,e,t){const i=n.bodies[e];return!i||!i.alive||i.gen!==t?null:i}function ol(n,e){return!e||e.parent<0?null:Ot(n,e.parent,e.parentGen)}function al(n,e){if(!e||!e.alive)return;e.alive=!1,e.gen+=1,e.doomed=!1,e.localStars=null,n.counts[e.kind]=Math.max(0,(n.counts[e.kind]||1)-1);const t=n.attractors.indexOf(e);t>=0&&n.attractors.splice(t,1),n.free.push(e.id)}function wc(n){let e=null;for(let t=0;t<n.bodies.length;t++){const i=n.bodies[t];i.alive&&i.kind==="debris"&&(!e||i.age>e.age)&&(e=i)}e&&al(n,e)}function Ai(n,e){!e||!e.alive||((e.kind==="planet"||e.kind==="moon")&&n.onEvacuate&&n.onEvacuate(e),al(n,e))}function Cg(n,e,t,i,r=-1){let s=null,o=1/0;for(let a=0;a<n.attractors.length;a++){const l=n.attractors[a];if(!l.alive||l.id===r)continue;const c=e-l.px,u=t-l.py,f=i-l.pz,h=c*c+u*u+f*f,d=l.cutoff||0;d>0&&h<d*d&&h<o&&(o=h,s=l)}return s}function Rg(n,e){let t=n.px-e.px,i=n.py-e.py,r=n.pz-e.pz,s=Math.hypot(t,i,r);const o=e.radius+n.radius+1.4;s<o&&(s=o),s<.5&&(s=.5),n.ux=t/(Math.hypot(t,i,r)||1),n.uy=i/(Math.hypot(t,i,r)||1),n.uz=r/(Math.hypot(t,i,r)||1),Number.isFinite(n.ux)||(n.ux=1,n.uy=0,n.uz=0);let a=-n.uz,l=0,c=n.ux,u=Math.hypot(a,l,c);u<.2&&(a=0,l=-n.uz,c=n.uy,u=Math.hypot(a,l,c)||1),n.wx=a/u,n.wy=l/u,n.wz=c/u,n.orbitR=s,n.orbitAngle=0,n.keepOrbit=!0,n.parent=e.id,n.parentGen=e.gen,n.px=e.px+n.ux*s,n.py=e.py+n.uy*s,n.pz=e.pz+n.uz*s;const f=Math.sqrt(Qs*e.mass/s);n.vx=e.vx+n.wx*f,n.vy=e.vy+n.wy*f,n.vz=e.vz+n.wz*f}function Bu(n,e){return n==="star"?Hs[e]||Hs[1]:n==="planet"?Ws[e]||Ws[0]:n==="moon"?{mass:.42,radius:.78,cutoff:0,color:[.74,.75,.8],rings:0}:n==="asteroid"?{mass:.06,radius:.42,cutoff:0,color:[.58,.5,.42],rings:0}:n==="comet"?{mass:.045,radius:.34,cutoff:0,color:[.75,.92,1],rings:0}:n==="nebula"?{mass:0,radius:1,cutoff:0,color:[.7,.45,1],rings:0}:n==="galaxy"?{mass:1700,radius:8,cutoff:1500,color:[1,.86,.55],rings:0}:n==="blackhole"?{mass:760,radius:2.3,cutoff:980,color:[.05,0,.08],rings:0}:{mass:.04,radius:.24,cutoff:0,color:[.62,.52,.42],rings:0}}function mr(n,e){if(n.free.length===0&&wc(n),n.free.length===0)return null;const t=e.kind||"debris";t==="debris"&&(n.counts.debris||0)>=ie.debris&&wc(n);const i=n.free.pop(),r=n.bodies[i],s=Bu(t,e.variant|0);r.alive=!0,r.doomed=!1,r.kind=t,r.variant=e.variant|0,r.px=e.x||0,r.py=e.y||0,r.pz=e.z||0,r.vx=e.vx||0,r.vy=e.vy||0,r.vz=e.vz||0,r.mass=e.mass||s.mass||.1,r.radius=e.radius||s.radius||.4,r.vis=r.radius,r.cr=r.radius,r.cutoff=s.cutoff||0,r.rings=s.rings||0;const o=e.color||s.color||[1,1,1];if(r.color[0]=o[0],r.color[1]=o[1],r.color[2]=o[2],r.q.identity(),r.spin=.25+Math.random()*.6,r.parent=-1,r.parentGen=0,r.keepOrbit=!1,r.wasActive=!1,r.hab=0,r.lifeAcc=0,r.dinoSeeded=0,r.boatSeeded=0,r.surf=eo(r.radius),r.seed=Math.random()*1e9|0,r.galaxyN=0,r.lit=0,r.age=0,r.swirl=0,r.swirlTarget=-1,r.localStars=null,r.trail=null,t==="nebula")r.vis=28+Math.random()*18,r.cr=0,r.radius=2,r.color[0]=.45+Math.random()*.5,r.color[1]=.3+Math.random()*.4,r.color[2]=.8;else if(t==="galaxy"){const a=ie.galaxyPoints-(n.galaxyPointsUsed||0);r.galaxyN=Math.max(0,Math.min(160,a)),n.galaxyPointsUsed=(n.galaxyPointsUsed||0)+r.galaxyN,r.vis=78,r.cr=7,r.spin=.12}else t==="comet"?(r.trail=new Float32Array(16*3),r.trailI=0,r.vis=r.radius*1.4):t==="star"?(r.vis=r.radius*1.7,r.spin=.15):t==="blackhole"&&(r.vis=r.radius*3.2,r.spin=.8);if(n.counts[t]=(n.counts[t]||0)+1,Ou(t)&&n.attractors.push(r),t==="star"&&(n.made.stars+=1),t==="planet"&&(n.made.planets+=1),t==="galaxy"&&(n.made.galaxies+=1),e.orbit!==!1){const a=Cg(n,r.px,r.py,r.pz,r.id);a&&t!=="star"&&t!=="galaxy"&&t!=="blackhole"&&t!=="nebula"&&(Rg(r,a),e.keepVel&&(r.vx+=e.vx||0,r.vy+=e.vy||0,r.vz+=e.vz||0,r.keepOrbit=!1))}return e.seedLife!==!1&&t==="planet"&&n.onPlanet&&n.onPlanet(r),r}function Pg(n,e,t){const i=ol(n,e);if(!i)return e.keepOrbit=!1,!1;const r=Math.max(.8,e.orbitR),s=Math.sqrt(Qs*i.mass/(r*r*r));e.orbitAngle+=s*t;const o=Math.cos(e.orbitAngle),a=Math.sin(e.orbitAngle);e.px=i.px+(e.ux*o+e.wx*a)*r,e.py=i.py+(e.uy*o+e.wy*a)*r,e.pz=i.pz+(e.uz*o+e.wz*a)*r;const l=s*r;return e.vx=i.vx+(-e.ux*a+e.wx*o)*l,e.vy=i.vy+(-e.uy*a+e.wy*o)*l,e.vz=i.vz+(-e.uz*a+e.wz*o)*l,!0}function Lg(n,e){const t=ol(n,e);if(!t)return!1;const i=e.px-t.px,r=e.py-t.py,s=e.pz-t.pz,o=Math.hypot(i,r,s);if(o<.6)return!1;e.ux=i/o,e.uy=r/o,e.uz=s/o;let a=e.vx-t.vx,l=e.vy-t.vy,c=e.vz-t.vz;const u=a*e.ux+l*e.uy+c*e.uz;a-=e.ux*u,l-=e.uy*u,c-=e.uz*u;const f=Math.hypot(a,l,c);if(f<.05){e.wx=-e.uz,e.wy=0,e.wz=e.ux;const h=Math.hypot(e.wx,e.wy,e.wz)||1;e.wx/=h,e.wy/=h,e.wz/=h}else e.wx=a/f,e.wy=l/f,e.wz=c/f;return e.orbitR=o,e.orbitAngle=0,e.parent=t.id,e.parentGen=t.gen,!0}function Ac(n,e){n.px+=n.vx*e,n.py+=n.vy*e,n.pz+=n.vz*e}function ku(n,e){const t=Math.hypot(n.vx,n.vy,n.vz);if(t>e){const i=e/t;n.vx*=i,n.vy*=i,n.vz*=i}return!Number.isFinite(n.px)||!Number.isFinite(n.vx)?(n.vx=0,n.vy=0,n.vz=0,Number.isFinite(n.px)||(n.px=0,n.py=0,n.pz=0),!1):!0}function Dg(n,e,t){let i=0,r=0,s=0;for(let o=0;o<n.attractors.length;o++){const a=n.attractors[o];if(a===e||!a.alive)continue;const l=a.px-e.px,c=a.py-e.py,u=a.pz-e.pz,f=l*l+c*c+u*u,h=a.cutoff||0;if(f>h*h||f<1e-4)continue;const d=Math.sqrt(f);let g=Qs*a.mass/(f+zu);a.kind==="blackhole"&&(g*=1.35);const v=a.kind==="blackhole"?Ec*1.6:Ec;g>v&&(g=v),i+=l/d*g,r+=c/d*g,s+=u/d*g}if(e.vx+=i*t,e.vy+=r*t,e.vz+=s*t,e.keepOrbit){const o=ol(n,e);if(o){let a=e.px-o.px,l=e.py-o.py,c=e.pz-o.pz;const u=Math.hypot(a,l,c)||1;a/=u,l/=u,c/=u;const h=((e.vx-o.vx)*a+(e.vy-o.vy)*l+(e.vz-o.vz)*c)*(1-Math.exp(-.45*t));e.vx-=a*h,e.vy-=l*h,e.vz-=c*h}}ku(e,Fu)||(n.exploded=!0),e.px+=e.vx*t,e.py+=e.vy*t,e.pz+=e.vz*t}function Ug(n,e){const t=n.spin*e*.5;Cc.set(0,Math.sin(t),0,Math.cos(t)),n.q.multiply(Cc)}const Cc=new qn;function Gu(n,e){const t=n.cam.target.x-e.px,i=n.cam.target.y-e.py,r=n.cam.target.z-e.pz;if(t*t+i*i+r*r<Ts*Ts)return!0;const s=n.rocket;if(s&&s.alive){const o=s.px-e.px,a=s.py-e.py,l=s.pz-e.pz;if(o*o+a*a+l*l<Ts*Ts)return!0}return!1}function Ig(n,e,t){const i=n.bodies[e.swirlTarget];if(!i||!i.alive||i.gen!==e.swirlGen){e.swirl=0;return}let r=e.px-i.px,s=e.py-i.py,o=e.pz-i.pz;const a=Math.hypot(r,s,o)||.001;r/=a,s/=a,o/=a;const l=-o,c=r,u=10+(1.2-Math.min(e.swirl,1.2))*16;e.vx=i.vx-r*u+l*14,e.vy=i.vy-s*u,e.vz=i.vz-o*u+c*14,e.px+=e.vx*t,e.py+=e.vy*t,e.pz+=e.vz*t,e.swirl-=t,(Math.hypot(e.px-i.px,e.py-i.py,e.pz-i.pz)<i.radius*1.35||e.swirl<=0)&&(i.mass+=e.mass*.35,e.kind==="planet"&&n.onEvacuate&&n.onEvacuate(e),n.burst&&n.burst({x:e.px,y:e.py,z:e.pz,n:24,speed:6,life:.6,size:6,color:[.7,.4,1]}),al(n,e))}function Ng(n){if(!n.trail)return;const e=n.trailI%16*3;n.trail[e]=n.px,n.trail[e+1]=n.py,n.trail[e+2]=n.pz,n.trailI+=1}function zg(n,e){if(n.injectError)throw n.injectError=!1,new Error("injected");if(e<=0)return;const t=n.bodies;for(let i=0;i<2;i++)for(let r=0;r<t.length;r++){const s=t[r];if(!s.alive)continue;if(s.age+=e,(r&63)===(n.frames&63)&&s.q.normalize(),s.swirl>0){i===0&&Ig(n,s,e);continue}const o=Gu(n,s),a=!o&&s.keepOrbit;i===0&&a||i===1&&!a||(a?(s.wasActive&&Lg(n,s),Pg(n,s,e)||Ac(s,e)):o?Dg(n,s,e):(Ac(s,e),ku(s,Fu)||(n.exploded=!0)),Ug(s,e),Ng(s),s.wasActive=o)}Fg(n,e)}function Fg(n,e){const t=n.rocket;if(!t||!t.alive)return;let i=0,r=0,s=0;for(let m=0;m<n.attractors.length;m++){const p=n.attractors[m];if(!p.alive)continue;const w=p.px-t.px,E=p.py-t.py,M=p.pz-t.pz,U=w*w+E*E+M*M;if(U>(p.cutoff||0)**2||U<1)continue;const P=Math.sqrt(U);let _=Qs*p.mass/(U+zu);_>40&&(_=40),i+=w/P*_,r+=E/P*_,s+=M/P*_}const o=Math.cos(t.pitch),a=Math.sin(t.yaw)*o,l=Math.sin(t.pitch),c=Math.cos(t.yaw)*o,u=t.boost||t.fly||t.thrust,f=t.boost?460:u?32:0;t.vx+=i*e+a*f*e,t.vy+=r*e+l*f*e,t.vz+=s*e+c*f*e;const h=t.boost?.04:.28,d=Math.exp(-h*e);t.vx*=d,t.vy*=d,t.vz*=d;const g=t.boost?2400:150,v=Math.hypot(t.vx,t.vy,t.vz);if(v>g){const m=g/v;t.vx*=m,t.vy*=m,t.vz*=m}t.px+=t.vx*e,t.py+=t.vy*e,t.pz+=t.vz*e,Number.isFinite(t.px)||(t.px=0,t.py=0,t.pz=0,t.vx=0,t.vy=0,t.vz=0);for(let m=0;m<n.bodies.length;m++){const p=n.bodies[m];if(!p.alive||p.cr<=0)continue;const w=t.px-p.px,E=t.py-p.py,M=t.pz-p.pz,U=Math.hypot(w,E,M),P=p.radius+.7;if(U<P&&U>.001){const _=w/U,A=E/U,x=M/U;t.px=p.px+_*(P+.05),t.py=p.py+A*(P+.05),t.pz=p.pz+x*(P+.05);const y=t.vx*_+t.vy*A+t.vz*x;y<0&&(t.vx-=_*y*1.5,t.vy-=A*y*1.5,t.vz-=x*y*1.5),n.burst&&n.burst({x:t.px,y:t.py,z:t.pz,n:10,speed:4,life:.4,size:4,color:[1,.9,.4]});break}}}function Ei(n,e,t,i,r,s,o){n.burst&&n.burst({x:e.px,y:e.py,z:e.pz,n:t,speed:i,life:r,size:s,color:o})}function Rc(n,e,t){e.mass+=t;const i=Hs[e.variant]||Hs[1];e.radius=i.radius*Math.cbrt(e.mass/i.mass),e.vis=e.radius*1.7,e.cr=e.radius,(e.mass>980||e.radius>16)&&Bg(n,e)}function Pc(n,e,t){e.mass+=t;const i=Ws[e.variant]||Ws[0];e.radius=i.radius*Math.cbrt(e.mass/i.mass),e.radius=_t(e.radius,1.2,14),e.vis=e.radius,e.cr=e.radius,e.surf=eo(e.radius)}function Og(n,e){n.counts[e.kind]=Math.max(0,(n.counts[e.kind]||1)-1),e.kind="planet",e.variant=0,e.mass=Math.max(2.2,e.mass),e.radius=1.7*Math.cbrt(e.mass/2.2),e.vis=e.radius,e.cr=e.radius,e.cutoff=74,e.surf=eo(e.radius),e.color[0]=.74,e.color[1]=.46,e.color[2]=.32,e.rings=0,n.counts.planet=(n.counts.planet||0)+1,n.attractors.push(e),n.made.planets+=1,e.dinoSeeded=0,n.onPlanet&&n.onPlanet(e)}function Bg(n,e){if(!e||!e.alive||e.kind!=="star"||e.booming)return;e.booming=!0,Ei(n,e,180,22,1.5,16,[1,.92,.45]),n.flash=Math.max(n.flash||0,.85),n.audio&&n.audio.boom();const t=e.px,i=e.py,r=e.pz,s=e.mass>680;for(let o=0;o<n.bodies.length;o++){const a=n.bodies[o];if(!a.alive||a===e)continue;const l=a.px-t,c=a.py-i,u=a.pz-r,f=Math.hypot(l,c,u)||1;if(f<90){const h=(90-f)/90*28;a.vx+=l/f*h,a.vy+=c/f*h,a.vz+=u/f*h,a.keepOrbit=!1,f<e.radius*2.4&&(a.kind==="planet"||a.kind==="moon")&&Ai(n,a)}}Ai(n,e),s&&mr(n,{kind:"blackhole",x:t,y:i,z:r,mass:460,orbit:!1,seedLife:!1})}const Xs=new Map,Lc=[];let zs=0;function kg(){zs=0,Xs.clear()}function Gg(n,e,t){const i=n*73856093^e*19349663^t*83492791;let r=Xs.get(i);return r||(r=Lc[zs]||(Lc[zs]=[]),r.length=0,zs+=1,Xs.set(i,r)),r}function Vg(n){if(n.quality&&n.quality.level>=2&&(n.frames&1)===1)return;kg();const t=26,i=[];for(let r=0;r<n.bodies.length;r++){const s=n.bodies[r];if(!s.alive||s.cr<=0||s.swirl>0||!Gu(n,s))continue;i.push(s);const o=Math.floor(s.px/t),a=Math.floor(s.py/t),l=Math.floor(s.pz/t);Gg(o,a,l).push(s)}for(let r=0;r<i.length;r++){const s=i[r];if(!s.alive)continue;const o=Math.floor(s.px/t),a=Math.floor(s.py/t),l=Math.floor(s.pz/t);for(let c=-1;c<=1;c++)for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){const h=Xs.get((o+c)*73856093^(a+u)*19349663^(l+f)*83492791);if(h)for(let d=0;d<h.length;d++){const g=h[d];g.id<=s.id||!g.alive||!s.alive||Hg(n,s,g)}}}}function Dc(n,e,t,i,r,s){const o=e.mass/(n.mass+e.mass+1e-4),a=n.mass/(n.mass+e.mass+1e-4);n.px-=t*s*o,n.py-=i*s*o,n.pz-=r*s*o,e.px+=t*s*a,e.py+=i*s*a,e.pz+=r*s*a}function Hg(n,e,t){if(e.parent===t.id||t.parent===e.id){const g=t.px-e.px,v=t.py-e.py,m=t.pz-e.pz,p=Math.hypot(g,v,m)||.001,w=e.cr+t.cr;p<w&&Dc(e,t,g/p,v/p,m/p,w-p+.05);return}const i=t.px-e.px,r=t.py-e.py,s=t.pz-e.pz,o=i*i+r*r+s*s,a=e.cr+t.cr;if(o>a*a||o<1e-8)return;const l=Math.sqrt(o),c=i/l,u=r/l,f=s/l;if(e.kind==="blackhole"||t.kind==="blackhole"){const g=e.kind==="blackhole"?e:t,v=g===e?t:e;if(l<g.radius*3.3&&v.kind!=="blackhole"){v.swirl=1.15,v.swirlTarget=g.id,v.swirlGen=g.gen,v.keepOrbit=!1;return}}const h=g=>g==="debris"||g==="asteroid"||g==="comet";if(e.kind==="star"&&t.kind==="star"){const g=e.mass>=t.mass?e:t,v=g===e?t:e;Rc(n,g,v.mass*.6),Ei(n,g,40,8,.7,8,[1,.8,.3]),Ai(n,v),n.collisionCount+=1;return}if(e.kind==="star"||t.kind==="star"){const g=e.kind==="star"?e:t,v=g===e?t:e;(v.kind==="planet"||v.kind==="moon")&&v.kind==="planet"&&n.onEvacuate&&n.onEvacuate(v),Rc(n,g,v.mass*.5),Ei(n,v,36,9,.7,7,[1,.7,.3]),Ai(n,v),n.collisionCount+=1,n.audio&&n.audio.crash();return}if(e.kind==="planet"&&t.kind==="planet"){n.onEvacuate&&(n.onEvacuate(e),n.onEvacuate(t));const g=e.mass>=t.mass?e:t,v=g===e?t:e;Pc(n,g,v.mass*.55),g.keepOrbit=!1,Ei(n,g,90,12,1.1,12,[1,.78,.3]),n.flash=Math.max(n.flash||0,.35),Ai(n,v),n.collisionCount+=1,n.audio&&n.audio.crash();return}if(e.kind==="planet"&&h(t.kind)||t.kind==="planet"&&h(e.kind)){const g=e.kind==="planet"?e:t,v=g===e?t:e;Pc(n,g,v.mass),Ei(n,v,28,7,.6,6,[1,.85,.4]),Ai(n,v),n.collisionCount+=1,n.audio&&n.audio.crash();return}if(h(e.kind)&&h(t.kind)){const g=e.mass>=t.mass?e:t,v=g===e?t:e;g.mass+=v.mass,g.radius=_t(.2*Math.cbrt(g.mass/.04),.2,1.4),g.vis=g.radius,g.cr=g.radius,g.vx=(g.vx*g.mass+v.vx*v.mass)/(g.mass+v.mass),g.vy=(g.vy*g.mass+v.vy*v.mass)/(g.mass+v.mass),g.vz=(g.vz*g.mass+v.vz*v.mass)/(g.mass+v.mass),Ei(n,g,16,4,.45,4,[.9,.8,.5]);const m=g.kind==="debris";Ai(n,v),m&&g.alive&&g.mass>=1.2&&g.kind==="debris"&&Og(n,g),n.collisionCount+=1;return}const d=(t.vx-e.vx)*c+(t.vy-e.vy)*u+(t.vz-e.vz)*f;if(Dc(e,t,c,u,f,a-l+.04),d<0){const g=1/(e.mass+t.mass+1e-4),v=d*1.2;e.vx+=c*v*t.mass*g,e.vy+=u*v*t.mass*g,e.vz+=f*v*t.mass*g,t.vx-=c*v*e.mass*g,t.vy-=u*v*e.mass*g,t.vz-=f*v*e.mass*g,e.keepOrbit=!1,t.keepOrbit=!1,Ei(n,e,22,6,.55,6,[1,.72,.35]),n.collisionCount+=1,n.audio&&n.audio.crash()}}function Wg(n){const e=n.cam.target.x,t=n.cam.target.y,i=n.cam.target.z;n.flash=1,n.audio&&n.audio.bang(),n.burst&&n.burst({x:e,y:t,z:i,n:420,speed:36,life:2.6,size:18,color:null,rainbow:!0});for(let r=0;r<28;r++){const s=ko(),o=8+Math.random()*18;mr(n,{kind:r%5===0?"debris":"asteroid",x:e+s[0]*4,y:t+s[1]*4,z:i+s[2]*4,vx:s[0]*o,vy:s[1]*o,vz:s[2]*o,orbit:!1,seedLife:!1})}for(let r=0;r<8;r++){const s=ko();mr(n,{kind:"comet",x:e+s[0]*6,y:t+s[1]*6,z:i+s[2]*6,vx:s[0]*(14+Math.random()*10),vy:s[1]*8,vz:s[2]*(14+Math.random()*10),orbit:!1,seedLife:!1})}for(let r=0;r<4;r++){const s=ko();mr(n,{kind:"nebula",x:e+s[0]*30,y:t+s[1]*12,z:i+s[2]*30,vx:s[0]*2,vy:0,vz:s[2]*2,orbit:!1,seedLife:!1})}n.say&&n.say("Big Bang! Add a sun!")}function ko(){const n=Math.random()*2-1,e=Math.random()*Math.PI*2,t=Math.sqrt(Math.max(0,1-n*n));return[t*Math.cos(e),n,t*Math.sin(e)]}function Uc(n){let e=0,t=0,i=0,r=0;for(let s=0;s<n.bodies.length;s++){const o=n.bodies[s];!o.alive||o.kind==="nebula"||(e+=o.px,t+=o.py,i+=o.pz,r+=1)}if(!r){n.say&&n.say("The sky is empty!");return}e/=r,t/=r,i/=r;for(let s=0;s<n.bodies.length;s++){const o=n.bodies[s];o.alive&&o.kind==="planet"&&n.onEvacuate&&n.onEvacuate(o)}for(let s=0;s<n.bodies.length;s++){const o=n.bodies[s];if(!o.alive||o.cr<=0)continue;const a=e-o.px,l=t-o.py,c=i-o.pz,u=Math.hypot(a,l,c)||1,f=16+Math.random()*14;o.vx=a/u*f,o.vy=l/u*f,o.vz=c/u*f,o.keepOrbit=!1}n.flash=Math.max(n.flash||0,.45),n.audio&&n.audio.boom(),n.say&&n.say("Big cheerful smash!")}function ka(n){n.attractors.length=0,n.free.length=0,n.counts={},n.galaxyPointsUsed=0;for(let e=n.bodies.length-1;e>=0;e--){const t=n.bodies[e];t.alive=!1,t.gen+=1,t.kind="",t.localStars=null,n.free.push(e)}}function vt(n,e=0){const t=+n;return Number.isFinite(t)?t:e}function Xg(n){const e=[];for(let t=0;t<n.bodies.length;t++){const i=n.bodies[t];i.alive&&e.push({id:i.id,gen:i.gen,kind:i.kind,variant:i.variant,p:[i.px,i.py,i.pz],v:[i.vx,i.vy,i.vz],mass:i.mass,radius:i.radius,spin:i.spin,color:[i.color[0],i.color[1],i.color[2]],q:[i.q.x,i.q.y,i.q.z,i.q.w],parent:i.parent,parentGen:i.parentGen,keepOrbit:i.keepOrbit?1:0,orbitR:i.orbitR,orbitAngle:i.orbitAngle,u:[i.ux,i.uy,i.uz],w:[i.wx,i.wy,i.wz],seed:i.seed,galaxyN:i.galaxyN,dinoSeeded:i.dinoSeeded,boatSeeded:i.boatSeeded})}return e}function qg(n,e){if(ka(n),n.made.stars=0,n.made.planets=0,n.made.galaxies=0,!!Array.isArray(e))for(let t=0;t<e.length;t++){const i=e[t];if(!i||i.id<0||i.id>=n.bodies.length)continue;const r=n.free.indexOf(i.id);r>=0&&n.free.splice(r,1);const s=n.bodies[i.id],o=Bu(i.kind,i.variant|0);s.alive=!0,s.gen=i.gen|0||1,s.kind=i.kind,s.variant=i.variant|0,s.px=vt(i.p&&i.p[0]),s.py=vt(i.p&&i.p[1]),s.pz=vt(i.p&&i.p[2]),s.vx=vt(i.v&&i.v[0]),s.vy=vt(i.v&&i.v[1]),s.vz=vt(i.v&&i.v[2]),s.mass=vt(i.mass,o.mass||1),s.radius=vt(i.radius,o.radius||1),s.vis=s.kind==="nebula"?34:s.kind==="galaxy"?78:s.kind==="star"?s.radius*1.7:s.kind==="blackhole"?s.radius*3.2:s.radius,s.cr=s.kind==="nebula"?0:s.kind==="galaxy"?7:s.radius,s.cutoff=o.cutoff||0,s.rings=o.rings||0,s.color[0]=vt(i.color&&i.color[0],1),s.color[1]=vt(i.color&&i.color[1],1),s.color[2]=vt(i.color&&i.color[2],1),s.q.set(vt(i.q&&i.q[0]),vt(i.q&&i.q[1]),vt(i.q&&i.q[2]),vt(i.q&&i.q[3],1)),s.q.lengthSq()<.1&&s.q.identity(),s.spin=vt(i.spin,.3),s.parent=i.parent==null?-1:i.parent|0,s.parentGen=i.parentGen|0,s.keepOrbit=!!i.keepOrbit,s.orbitR=vt(i.orbitR,10),s.orbitAngle=vt(i.orbitAngle,0),s.ux=vt(i.u&&i.u[0],1),s.uy=vt(i.u&&i.u[1],0),s.uz=vt(i.u&&i.u[2],0),s.wx=vt(i.w&&i.w[0],0),s.wy=vt(i.w&&i.w[1],0),s.wz=vt(i.w&&i.w[2],1),s.seed=i.seed|0,s.galaxyN=i.galaxyN|0,n.galaxyPointsUsed=(n.galaxyPointsUsed||0)+s.galaxyN,s.dinoSeeded=i.dinoSeeded?1:0,s.boatSeeded=i.boatSeeded?1:0,s.surf=eo(s.radius),s.trail=s.kind==="comet"?new Float32Array(16*3):null,s.localStars=null,s.swirl=0,n.counts[s.kind]=(n.counts[s.kind]||0)+1,Ou(s.kind)&&n.attractors.push(s)}}const Wt=new D,gr=new D,ii=new D,ur=new D,yi=new D,Ic=new D,Nc=new D,ei=new D,zc=new D;function Ln(n,e,t,i,r,s,o){o.set(e,t,i),o.lengthSq()<1e-10&&o.set(0,1,0),o.normalize(),n.q&&o.applyQuaternion(n.q);const a=Math.max(.15,n.radius+r);s.set(n.px+o.x*a,n.py+o.y*a,n.pz+o.z*a)}function Vu(n,e,t,i,r){Wt.set(n,e,t),Wt.lengthSq()<1e-10&&Wt.set(0,1,0),Wt.normalize(),Math.abs(Wt.y)<.82?gr.set(0,1,0):gr.set(1,0,0),ii.crossVectors(Wt,gr).normalize(),ur.crossVectors(Wt,ii).normalize();const s=Math.cos(i),o=Math.sin(i);r.set(ii.x*s+ur.x*o,ii.y*s+ur.y*o,ii.z*s+ur.z*o)}function br(n,e,t,i,r,s){Vu(n,e,t,i,s),s.x=n+s.x*r,s.y=e+s.y*r,s.z=t+s.z*r;const o=Math.hypot(s.x,s.y,s.z)||1;s.x/=o,s.y/=o,s.z/=o}function Yg(n,e,t,i,r,s){return Wt.set(n,e,t),Wt.lengthSq()<1e-10&&Wt.set(0,1,0),Wt.normalize(),yi.set(i-n,r-e,s-t),yi.addScaledVector(Wt,-yi.dot(Wt)),yi.lengthSq()<1e-10?0:(yi.normalize(),Math.abs(Wt.y)<.82?gr.set(0,1,0):gr.set(1,0,0),ii.crossVectors(Wt,gr).normalize(),ur.crossVectors(Wt,ii).normalize(),Math.atan2(yi.dot(ur),yi.dot(ii)))}function Fc(n,e,t,i,r,s,o,a){let l=n*i+e*r+t*s;l=Math.max(-1,Math.min(1,l));const c=Math.acos(l);if(c<1e-4)return a.set(n,e,t),c;const u=Math.sin(c),f=Math.sin((1-o)*c)/u,h=Math.sin(o*c)/u;return a.set(n*f+i*h,e*f+r*h,t*f+s*h),a.lengthSq()>0&&a.normalize(),c}function ti(n,e,t,i,r,s,o,a,l,c,u,f,h,d){const g=Math.max(0,Math.min(1,a));Fc(e,t,i,r,s,o,g,Ic),Fc(e,t,i,r,s,o,Math.min(1,g+.04),Nc),h.copy(Ic),n.q&&h.applyQuaternion(n.q),h.lengthSq()<1e-10&&h.set(0,1,0),h.normalize();const v=Math.max(.15,n.radius+u);f.set(n.px+h.x*v,n.py+h.y*v,n.pz+h.z*v),ei.copy(Nc),n.q&&ei.applyQuaternion(n.q),ei.normalize(),zc.set(n.px+ei.x*v,n.py+ei.y*v,n.pz+ei.z*v),d.copy(zc).sub(f),d.lengthSq()<1e-8&&d.set(h.y,h.z,h.x),d.normalize(),ei.crossVectors(h,d).normalize(),f.addScaledVector(ei,l*c)}function ci(n,e,t,i,r,s){const o=n*i+e*r+t*s;return Math.acos(Math.max(-1,Math.min(1,o)))}function $g(n,e,t,i,r,s,o,a,l,c){const u=n-o,f=e-a,h=t-l,d=u*i+f*r+h*s,g=u*u+f*f+h*h-c*c,v=d*d-g;if(v<0)return-1;const m=Math.sqrt(v),p=-d-m;if(p>.04)return p;const w=-d+m;return w>.04?w:-1}function Hu(n,e,t){const i=Math.cos(e);t.set(Math.sin(n)*i,Math.sin(e),Math.cos(n)*i)}function wn(n){const e=Math.random()*2-1,t=Math.random()*Math.PI*2,i=Math.sqrt(Math.max(0,1-e*e));n.set(i*Math.cos(t),e,i*Math.sin(t))}function Jg(n,e,t,i,r){wn(r),r.x=n+r.x*i,r.y=e+r.y*i,r.z=t+r.z*i;const s=Math.hypot(r.x,r.y,r.z)||1;r.x/=s,r.y/=s,r.z/=s}const ri=new D,dt=new D,Dn=new D,Wu=new D,Te=new D;function At(n){const e=[],t=[];for(let i=0;i<n;i++)e.push({i,gen:1,alive:!1}),t.push(n-1-i);return{items:e,free:t,alloc(){const i=this.free.pop();if(i===void 0)return null;const r=this.items[i];return r.alive=!0,r},release(i){!i||!i.alive||(i.alive=!1,i.gen+=1,this.free.push(i.i))},reset(){this.free.length=0;for(let i=this.items.length-1;i>=0;i--)this.items[i].alive=!1,this.items[i].gen+=1,this.free.push(i)}}}function Zg(n){n.people=At(ie.people),n.buildings=At(ie.buildings),n.nature=At(ie.trees+ie.rocks+ie.plants+ie.volcanoes),n.animals=At(ie.animals),n.fossils=At(ie.fossils),n.roads=At(ie.roads),n.cars=At(ie.cars),n.motos=At(ie.motos),n.trucks=At(ie.trucks),n.fires=At(ie.fires),n.planes=At(ie.planes),n.boats=At(ie.boats),n.stations=At(ie.stations),n.moonbases=At(ie.moonbases),n.astronauts=At(ie.astronauts),n.civRockets=At(ie.civRockets),n.escapes=At(ie.escapes),n.tornados=At(ie.tornados),n.clouds=At(ie.clouds),n.bolts=[0,1,2,3].map(()=>({life:0,x:0,y:0,z:0,x2:0,y2:0,z2:0})),n.roadAcc=0,n._spawnAcc=0,n._nearT=0,n._evacCool=0,n.onPlanet=e=>jg(n,e),n.onEvacuate=e=>Ev(n,e)}function en(n,e,t){const i=Ot(n,e,t);return!i||i.kind!=="planet"&&i.kind!=="moon"?null:i}function Xu(n,e,t){let i=0;const r=n.nature.items;for(let s=0;s<r.length;s++){const o=r[s];if(!o.alive)continue;const a=o.type;(e==="tree"&&a<=3||e==="rock"&&a===4||e==="plant"&&(a===5||a===6)||e==="volcano"&&a===7)&&(i+=1)}return i}function Ui(n){const e=n.camera;if(!e)return null;const t=e.getWorldDirection(Wu),i=e.position.x,r=e.position.y,s=e.position.z;let o=null,a=1e12;const l=n.bodies;for(let u=0;u<l.length;u++){const f=l[u];if(!f.alive||f.kind!=="planet")continue;const h=$g(i,r,s,t.x,t.y,t.z,f.px,f.py,f.pz,f.radius*1.05);h>0&&h<a&&(a=h,o=f)}if(o)return o;let c=.92;for(let u=0;u<l.length;u++){const f=l[u];if(!f.alive||f.kind!=="planet"||(ri.set(f.px,f.py,f.pz).project(e),ri.z>1))continue;const h=Math.hypot(ri.x,ri.y);h<c&&(c=h,o=f)}return o}function Kg(n){const e=n.bodies;for(let i=0;i<e.length;i++){const r=e[i];r._people=0,r._houses=0,r._dinos=0,r._animals=0,r._maxLv=0,r._fossils=0,r._museum=0,r._stationB=0,r._fires=0,r.lit=0}const t=(i,r,s)=>{const o=Ot(n,i,r);o&&s(o)};for(const i of n.people.items)i.alive&&t(i.planet,i.pgen,r=>{r._people+=1});for(const i of n.buildings.items)i.alive&&t(i.planet,i.pgen,r=>{i.kind==="house"?(r._houses+=1,i.level>r._maxLv&&(r._maxLv=i.level)):i.kind==="museum"?r._museum+=1:i.kind==="firestation"&&(r._stationB+=1)});for(const i of n.animals.items)i.alive&&t(i.planet,i.pgen,r=>{r._animals+=1,i.type<=3&&(r._dinos+=1)});for(const i of n.fossils.items)i.alive&&t(i.planet,i.pgen,r=>{r._fossils+=1});for(const i of n.fires.items)i.alive&&t(i.planet,i.pgen,r=>{r._fires+=1});for(let i=0;i<e.length;i++){const r=e[i];r.alive&&r.kind==="planet"&&(r._people>0||r._houses>0)&&(r.lit=1)}}function jg(n,e){!e||e.kind!=="planet"||(e.variant===0&&!e.dinoSeeded&&(e.dinoSeeded=1,Fs(n,e,0),Fs(n,e,1),Fs(n,e,2)),e.variant===1&&!e.boatSeeded&&(e.boatSeeded=1,fr(n,e,0),fr(n,e,0)))}function Oc(n,e=3){const t=Ui(n);if(!t)return n.hintTo&&n.hintTo("Look at a planet!"),0;let i=0;for(let r=0;r<e;r++)ll(n,t,0)&&(i+=1);return i?n.audio&&n.audio.tap():n.hintTo&&n.hintTo("So many friends already!"),i}function ll(n,e,t){const i=n.people.alloc();return i?(wn(Te),i.planet=e.id,i.pgen=e.gen,i.lx=Te.x,i.ly=Te.y,i.lz=Te.z,i.heading=Math.random()*Math.PI*2,i.phase=Math.random()*6,i.alien=t?1:0,i.state=0,i.build=Math.random()*2,i.hidden=0,i):null}function Bc(n,e){const t=Ui(n);if(!t)return n.hintTo&&n.hintTo("Look at a planet!"),0;const i=e<=3?"tree":e===4?"rock":e===7?"volcano":"plant",r=i==="tree"?ie.trees:i==="rock"?ie.rocks:i==="volcano"?ie.volcanoes:ie.plants;if(Xu(n,i)>=r)return n.hintTo&&n.hintTo("That garden is full!"),0;const s=n.nature.alloc();return s?(wn(Te),s.planet=t.id,s.pgen=t.gen,s.type=e,s.lx=Te.x,s.ly=Te.y,s.lz=Te.z,s.yaw=Math.random()*Math.PI*2,s.growth=e===7?1:.35,s.lift=0,s.spin=0,s.timer=Math.random()*6,n.audio&&n.audio.tap(),1):0}function kc(n,e){const t=Ui(n);return t?Fs(n,t,e)?(n.audio&&n.audio.tap(),1):(n.hintTo&&n.hintTo("The animals are all here!"),0):(n.hintTo&&n.hintTo("Look at a planet!"),0)}function Fs(n,e,t){let i=0;for(const s of n.animals.items)s.alive&&(i+=1);if(i>=ie.animals)return null;const r=n.animals.alloc();return r?(wn(Te),r.planet=e.id,r.pgen=e.gen,r.type=t,r.lx=Te.x,r.ly=Te.y,r.lz=Te.z,r.heading=Math.random()*Math.PI*2,r.phase=Math.random()*5,r.lift=0,r.spin=0,r.flee=0,r):null}function fr(n,e,t){let i=0;for(const s of n.boats.items)s.alive&&(i+=1);if(i>=ie.boats)return null;const r=n.boats.alloc();return r?(wn(Te),r.planet=e.id,r.pgen=e.gen,r.kind=t,r.lx=Te.x,r.ly=Te.y,r.lz=Te.z,r.heading=Math.random()*Math.PI*2,r):null}function Gc(n,e="mix"){const t=Ui(n);if(!t)return n.hintTo&&n.hintTo("Look at a planet!"),0;const i=e==="snow"||e==="mix"&&t.variant===3;return(e==="tornado"||e==="mix")&&Qg(n,t),(e==="rain"||e==="mix"||e==="zap")&&Go(n,t,i?"snow":"rain"),e==="snow"&&Go(n,t,"snow"),e==="mix"&&Go(n,t,i?"snow":"rain"),(e==="zap"||e==="mix")&&qu(n,t),n.audio&&n.audio.whoosh(),1}function Qg(n,e){let t=0;for(const r of n.tornados.items)r.alive&&(t+=1);if(t>=ie.tornados)return;const i=n.tornados.alloc();i&&(wn(Te),i.planet=e.id,i.pgen=e.gen,i.lx=Te.x,i.ly=Te.y,i.lz=Te.z,i.heading=Math.random()*6,i.life=20,i.age=0)}function Go(n,e,t){let i=0;for(const s of n.clouds.items)s.alive&&(i+=1);if(i>=ie.clouds)return;const r=n.clouds.alloc();r&&(wn(Te),r.planet=e.id,r.pgen=e.gen,r.kind=t,r.lx=Te.x,r.ly=Te.y,r.lz=Te.z,r.life=36,r.zap=1+Math.random()*2)}function qu(n,e){let t=0,i=1,r=0;const s=[];for(const a of n.nature.items)a.alive&&a.planet===e.id&&a.type<=3&&s.push(a);for(const a of n.buildings.items)a.alive&&a.planet===e.id&&a.kind==="house"&&s.push(a);if(s.length){const a=s[Math.random()*s.length|0];t=a.lx,i=a.ly,r=a.lz}else wn(Te),t=Te.x,i=Te.y,r=Te.z;Ln(e,t,i,r,e.surf*4,dt,Dn);const o=n.bolts.find(a=>a.life<=0)||n.bolts[0];o.life=.18,o.x=dt.x,o.y=dt.y,o.z=dt.z,Ln(e,t,i,r,.05,dt,Dn),o.x2=dt.x,o.y2=dt.y,o.z2=dt.z,Math.random()<.8&&Yu(n,e,t,i,r),n.flash=Math.max(n.flash||0,.22)}function Yu(n,e,t,i,r){let s=0;for(const a of n.fires.items)a.alive&&(s+=1);if(s>=ie.fires)return;const o=n.fires.alloc();o&&(o.planet=e.id,o.pgen=e.gen,o.lx=t,o.ly=i,o.lz=r,o.life=9)}function Vc(n){const e=Ui(n);if(!e)return n.hintTo&&n.hintTo("Look at a planet!"),0;let t=0;for(const i of n.animals.items)!i.alive||i.planet!==e.id||i.type>3||(i.flee=1.2,t+=1);return n.burst&&n.burst({x:e.px,y:e.py+e.radius,z:e.pz,n:80,speed:8,life:1.1,size:10,rainbow:!0}),n.flash=Math.max(n.flash||0,.3),n.audio&&n.audio.boom(),t?n.say&&n.say("A gentle meteor! Dinosaurs flee!"):n.hintTo&&n.hintTo("No dinosaurs here!"),e._meteor=1,t}function to(n,e,t,i,r){let s=0;for(const o of n.tornados.items){if(!o.alive||o.planet!==e)continue;const a=ci(t,i,r,o.lx,o.ly,o.lz);a<.38&&(s=Math.max(s,1-a/.38))}return s}function ev(n,e,t,i,r){let s=null,o=2;for(const a of n.buildings.items){if(!a.alive||a.planet!==e||a.kind!=="house")continue;const l=ci(t,i,r,a.lx,a.ly,a.lz);l<o&&(o=l,s=a)}return s}function tv(n){const e=n.civDt||0,t=n.visualDt||0,i=n.realDt||0;n._evacCool=Math.max(0,(n._evacCool||0)-i);const r=Sg*e;n.phase==="play"&&(n.year+=r),n.year<1&&(n.year=1),nv(n),Kg(n),rv(n,e,t),ov(n,e,i),av(n,e,t),lv(n,t),cv(n,t),uv(n,t),fv(n,r),pv(n,t,i),mv(n,t,i),gv(n,t),vv(n,t,i),_v(n,t,i),xv(n,t,i),Mv(n,i),Sv(n,e),bv(n);for(const s of n.bolts)s.life-=i}function nv(n){const e=n.year,t=n.milestones,i=(r,s)=>{!t[r]&&e>=iv(r)&&(t[r]=!0,n.say&&n.say(s),n.audio&&n.audio.milestone())};i("fire","Towns are building fire stations! 🚒"),i("cars","People invented cars! 🚗"),i("moto","Motorcycles zoom the roads! 🏍️"),i("cruise","Cruise ships set sail! 🚢"),i("planes","Year 1000: People invented planes! ✈️"),i("subs","Submarines explore the deep! 🫧"),i("rockets","Year 2000: Space age! Rockets, stations, and moon bases! 🚀")}function iv(n){return n==="fire"?300:n==="cars"||n==="moto"?500:n==="cruise"?800:n==="planes"?1e3:n==="subs"?1200:2e3}function rv(n,e,t){for(const i of n.people.items){if(!i.alive)continue;const r=en(n,i.planet,i.pgen);if(!r||r.kind!=="planet"){n.people.release(i);continue}const s=to(n,r.id,i.lx,i.ly,i.lz);if(i.hidden){s<.05&&(i.hidden=0);continue}if(s>.25){const o=ev(n,r.id,i.lx,i.ly,i.lz);if(o){i.heading=Yg(i.lx,i.ly,i.lz,o.lx,o.ly,o.lz);const a=t*.85/Math.max(.4,r.radius);br(i.lx,i.ly,i.lz,i.heading,a,Te),i.lx=Te.x,i.ly=Te.y,i.lz=Te.z,ci(i.lx,i.ly,i.lz,o.lx,o.ly,o.lz)<.09&&(i.hidden=1)}continue}if(i.state===1)i.build+=e,i.build>6&&($u(n,r,i),i.state=0,i.build=0);else{i.heading+=Math.sin(i.phase+i.i)*t*.8;const o=t*.28/Math.max(.4,r.radius);br(i.lx,i.ly,i.lz,i.heading,o,Te),i.lx=Te.x,i.ly=Te.y,i.lz=Te.z,i.phase+=t*3,i.build+=e*.18;const a=r._houses||0,l=r._people||1;i.build>8&&a<Math.min(14,l+2)&&(i.state=1,i.build=0),t>0&&i.i%7===0&&Math.random()<t*.04&&sv(n,r,i)}}}function $u(n,e,t){let i=0;for(const s of n.buildings.items)s.alive&&(i+=1);if(i>=ie.buildings)return;Jg(t.lx,t.ly,t.lz,.18,Te);const r=n.buildings.alloc();r&&(r.planet=e.id,r.pgen=e.gen,r.lx=Te.x,r.ly=Te.y,r.lz=Te.z,r.yaw=t.heading,r.kind="house",r.level=1,r.progress=0,r.scaffold=1.1,r.near=2,n.burst&&n.burst({x:e.px,y:e.py,z:e.pz,n:8,speed:2,life:.4,size:3,color:[1,.9,.4]}))}function sv(n,e,t){for(const i of n.nature.items)if(!(!i.alive||i.planet!==e.id||i.type>3||i.growth<.75)&&ci(i.lx,i.ly,i.lz,t.lx,t.ly,t.lz)<.16){i.growth-=.4,i.growth<.2&&(n.burst&&no(n,e,i.lx,i.ly,i.lz,[.4,.8,.3]),n.nature.release(i));return}}function no(n,e,t,i,r,s){Ln(e,t,i,r,.2,dt,Dn),n.burst&&n.burst({x:dt.x,y:dt.y,z:dt.z,n:12,speed:3,life:.5,size:4,color:s})}function ov(n,e,t){n._nearT==null&&(n._nearT=0),n._nearT+=t;const i=n._nearT>.45;i&&(n._nearT=0);for(const r of n.buildings.items){if(!r.alive)continue;const s=en(n,r.planet,r.pgen);if(!s){n.buildings.release(r);continue}if(r.scaffold>0&&(r.scaffold=Math.max(0,r.scaffold-t)),r.kind!=="house")continue;if(i){let c=0;for(const u of n.people.items)!u.alive||u.planet!==s.id||ci(u.lx,u.ly,u.lz,r.lx,r.ly,r.lz)<.5&&(c+=1);r.near=c}const o=36/(.55+(r.near||1)*.12);r.progress+=e/o;let a=0,l=0;for(;r.progress>=1&&r.level<6&&l<8;)r.progress-=1,r.level+=1,a=r.level,l+=1;a&&(r.scaffold=n.yearSpeed>=100?.22:1.25,(n.pops||[]).length<5&&(Ln(s,r.lx,r.ly,r.lz,s.surf*(2+r.level),dt,Dn),n.pops.push({x:dt.x,y:dt.y,z:dt.z,text:`Level ${a}!`,life:1.25})),n.audio&&n.audio.level(),no(n,s,r.lx,r.ly,r.lz,[1,.95,.55]))}for(let r=0;r<n.bodies.length;r++){const s=n.bodies[r];!s.alive||s.kind!=="planet"||(n.year>=300&&s._people>=2&&s._houses>=1&&s._stationB<1&&Hc(n,s,"firestation"),s._people>0&&s._fossils>0&&s._museum<1&&Hc(n,s,"museum"))}}function Hc(n,e,t){let i=0;for(const s of n.buildings.items)s.alive&&(i+=1);if(i>=ie.buildings)return;const r=n.buildings.alloc();r&&(wn(Te),r.planet=e.id,r.pgen=e.gen,r.lx=Te.x,r.ly=Te.y,r.lz=Te.z,r.yaw=0,r.kind=t,r.level=1,r.progress=0,r.scaffold=.6,r.near=1,t==="firestation"&&(e._stationB+=1),t==="museum"&&(e._museum+=1))}function av(n,e,t){for(const i of n.nature.items){if(!i.alive)continue;const r=en(n,i.planet,i.pgen);if(!r){n.nature.release(i);continue}i.type<=3&&(i.growth=Math.min(1,i.growth+e*.05));const s=to(n,r.id,i.lx,i.ly,i.lz);s>0&&i.type<=4?(i.lift=Math.min(1.5,(i.lift||0)+t*s),i.spin=(i.spin||0)+t*7):i.lift>0&&(i.lift=Math.max(0,i.lift-t*.5)),i.type===7&&(i.timer=(i.timer||0)+e,i.timer>20&&(i.timer=0,no(n,r,i.lx,i.ly,i.lz,[1,.45,.15]),Yu(n,r,i.lx,i.ly,i.lz)))}}function lv(n,e){for(const t of n.animals.items){if(!t.alive)continue;const i=en(n,t.planet,t.pgen);if(!i){n.animals.release(t);continue}to(n,i.id,t.lx,t.ly,t.lz)>.2&&t.flee<=0?(t.lift=Math.min(1.3,(t.lift||0)+e),t.spin=(t.spin||0)+e*6):t.lift>0&&(t.lift=Math.max(0,t.lift-e*.55));const s=t.flee>0?1.3:t.type===3?.55:.32;t.heading+=Math.sin(t.phase+t.i)*e*(t.flee>0?3:.7);const o=e*s/Math.max(.4,i.radius);if(br(t.lx,t.ly,t.lz,t.heading,o,Te),t.lx=Te.x,t.ly=Te.y,t.lz=Te.z,t.phase+=e*3,t.flee>0&&(t.flee-=e,t.flee<=0&&t.type<=3)){let a=0;for(const l of n.fossils.items)l.alive&&(a+=1);if(a<ie.fossils){const l=n.fossils.alloc();l&&(l.planet=i.id,l.pgen=i.gen,l.lx=t.lx,l.ly=t.ly,l.lz=t.lz,l.yaw=t.heading)}no(n,i,t.lx,t.ly,t.lz,[1,.95,.7]),n.animals.release(t),i._fossilSaid||(i._fossilSaid=1,n.say&&n.say("They became fossils!"))}}}function cv(n,e){for(const t of n.tornados.items){if(!t.alive)continue;const i=en(n,t.planet,t.pgen);if(!i){n.tornados.release(t);continue}t.life-=e,t.age+=e,t.heading+=Math.sin(t.age*.7)*e*.8;const r=e*.55/Math.max(.4,i.radius);br(t.lx,t.ly,t.lz,t.heading,r,Te),t.lx=Te.x,t.ly=Te.y,t.lz=Te.z,t.life<=0&&n.tornados.release(t)}for(const t of n.clouds.items){if(!t.alive)continue;const i=en(n,t.planet,t.pgen);if(!i){n.clouds.release(t);continue}t.life-=e*.15;const r=e*.12/Math.max(.4,i.radius);br(t.lx,t.ly,t.lz,t.i,r,Te),t.lx=Te.x,t.ly=Te.y,t.lz=Te.z,t.zap-=e,t.kind==="rain"&&t.zap<=0&&(t.zap=2.2+Math.random()*2.4,qu(n,i)),t.life<=0&&n.clouds.release(t)}}function uv(n,e){for(const t of n.fires.items){if(!t.alive)continue;if(!en(n,t.planet,t.pgen)){n.fires.release(t);continue}t.life-=e*.12,t.life<=0&&n.fires.release(t)}}function fv(n,e){n.roadAcc=(n.roadAcc||0)+e;let t=8;for(;n.roadAcc>2.2&&t>0;){if(!hv(n)){n.roadAcc=0;break}n.roadAcc-=2.2,t-=1}}function hv(n){const e=n.buildings.items;for(let t=0;t<e.length;t++){const i=e[t];if(i.alive)for(let r=t+1;r<e.length;r++){const s=e[r];if(!s.alive||s.planet!==i.planet)continue;const o=ci(i.lx,i.ly,i.lz,s.lx,s.ly,s.lz);if(o<.12||o>1.45||dv(n,i.planet,i.lx,i.ly,i.lz,s.lx,s.ly,s.lz))continue;const a=n.roads.alloc();if(!a)return!1;const l=Ot(n,i.planet,i.pgen);return a.planet=i.planet,a.pgen=l?l.gen:i.pgen,a.ax=i.lx,a.ay=i.ly,a.az=i.lz,a.bx=s.lx,a.by=s.ly,a.bz=s.lz,!0}}return!1}function dv(n,e,t,i,r,s,o,a){for(const l of n.roads.items){if(!l.alive||l.planet!==e)continue;const c=t*l.ax+i*l.ay+r*l.az,u=s*l.bx+o*l.by+a*l.bz,f=t*l.bx+i*l.by+r*l.bz,h=s*l.ax+o*l.ay+a*l.az;if(c>.97&&u>.97||f>.97&&h>.97)return!0}return!1}function pv(n,e,t){if(ul(n,n.cars,e,!0),n._spawnAcc+=t,n.year<500||n._spawnAcc<.07)return;n._spawnAcc=0;const i=n.yearSpeed>=100?3:1;for(let r=0;r<i&&cl(n,n.cars,ie.cars,8,s=>{s.kind=Math.random()*3|0,s.speed=.7+Math.random()*.5,s.lane=(Math.random()*3|0)-1});r++);}function mv(n,e,t){if(ul(n,n.motos,e,!1),n.year<500||(n._motoAcc=(n._motoAcc||0)+t,n._motoAcc<.12))return;n._motoAcc=0;const i=n.yearSpeed>=100?2:1;for(let r=0;r<i&&cl(n,n.motos,ie.motos,4,s=>{s.speed=1.1+Math.random()*.6,s.lane=Math.random()<.5?-.6:.6,s.hue=Math.random()});r++);}function cl(n,e,t,i,r){let s=0;for(const u of e.items)u.alive&&(s+=1);if(s>=t)return null;let o=null;const a=n.roads.items,l=Math.random()*a.length|0;for(let u=0;u<a.length;u++){const f=a[(l+u)%a.length];if(!f.alive)continue;let h=0;for(const d of e.items)d.alive&&d.planet===f.planet&&(h+=1);if(!(h>=i)){o=f;break}}if(!o)return null;const c=e.alloc();return c?(c.planet=o.planet,c.pgen=o.pgen,c.road=o.i,c.rgen=o.gen,c.t=Math.random(),c.lane=0,c.speed=.8,c.lift=0,c.kind=0,c.hue=Math.random(),r&&r(c),c):null}function ul(n,e,t,i){for(const r of e.items){if(!r.alive)continue;const s=en(n,r.planet,r.pgen),o=n.roads.items[r.road];if(!s||!o||!o.alive||o.gen!==r.rgen){e.release(r),n.ride&&e===n.motos&&n.ride.i===r.i&&(n.ride=null);continue}to(n,s.id,o.ax,o.ay,o.az)>.45?r.lift=Math.min(1.4,(r.lift||0)+t):r.lift>0&&(r.lift=Math.max(0,r.lift-t*.6));let l=r.speed||.8;if(i&&t>0){ci(o.ax,o.ay,o.az,o.bx,o.by,o.bz);const u=r.t||0,f=o.ax+(o.bx-o.ax)*u,h=o.ay+(o.by-o.ay)*u,d=o.az+(o.bz-o.az)*u,g=Math.hypot(f,h,d)||1;for(const v of n.people.items){if(!v.alive||v.hidden||v.planet!==s.id)continue;if((v.lx*f+v.ly*h+v.lz*d)/g>.985){l=0,v.heading+=t*2.2;break}}}const c=Math.max(.35,s.radius*.8);r.t=(r.t||0)+l*t/c,r.t>1&&(r.t-=1),r.t<0&&(r.t+=1)}}function gv(n,e){ul(n,n.trucks,e,!1);let t=!1;for(const i of n.trucks.items){if(!i.alive)continue;const r=en(n,i.planet,i.pgen);if(r&&r._fires>0){t=!0;const s=n.roads.items[i.road];if(!s)continue;const o=i.t||0,a=s.ax+(s.bx-s.ax)*o,l=s.ay+(s.by-s.ay)*o,c=s.az+(s.bz-s.az)*o,u=Math.hypot(a,l,c)||1;for(const f of n.fires.items){if(!f.alive||f.planet!==r.id)continue;(f.lx*a+f.ly*l+f.lz*c)/u>.96&&(f.life-=e*1.4,n.burst&&Math.random()<e*8&&(Ln(r,f.lx,f.ly,f.lz,r.surf,dt,Dn),n.burst({x:dt.x,y:dt.y,z:dt.z,n:4,speed:3,life:.35,size:3,color:[.6,.85,1]})))}}}if(t&&n.audio&&n.audio.siren(),!(n.year<300)&&(n._truckAcc=(n._truckAcc||0)+(n.realDt||0),!(n._truckAcc<.4))){n._truckAcc=0;for(let i=0;i<n.bodies.length;i++){const r=n.bodies[i];if(!r.alive||r.kind!=="planet"||r._stationB<1)continue;let s=0,o=0;for(const a of n.trucks.items)a.alive&&a.planet===r.id&&(s+=1);for(const a of n.roads.items)a.alive&&a.planet===r.id&&(o+=1);s<2&&o>0&&cl(n,n.trucks,ie.trucks,2)}}}function vv(n,e,t){for(const r of n.planes.items){if(!r.alive)continue;if(!en(n,r.planet,r.pgen)){n.planes.release(r);continue}r.angle+=e*.45,r.phase+=e}if(n.year<1e3||(n._planeAcc=(n._planeAcc||0)+t,n._planeAcc<.15))return;n._planeAcc=0;const i=n.yearSpeed>=100?2:1;for(let r=0;r<i;r++){let s=0;for(const u of n.planes.items)u.alive&&(s+=1);if(s>=ie.planes)break;const o=[];for(let u=0;u<n.bodies.length;u++){const f=n.bodies[u];f.alive&&f.kind==="planet"&&(f._houses>0||f._people>0)&&o.push(f)}if(!o.length)break;const a=o[Math.random()*o.length|0];let l=0;for(const u of n.planes.items)u.alive&&u.planet===a.id&&(l+=1);if(l>=3)continue;const c=n.planes.alloc();if(!c)break;c.planet=a.id,c.pgen=a.gen,c.angle=Math.random()*Math.PI*2,c.phase=Math.random()*10,c.alt=1}}function _v(n,e,t){for(const i of n.boats.items){if(!i.alive)continue;const r=en(n,i.planet,i.pgen);if(!r||r.variant!==1){n.boats.release(i);continue}i.heading+=Math.sin((i.phase||0)+i.i)*e*.4,i.phase=(i.phase||0)+e;const s=e*(i.kind===2?.22:.16)/Math.max(.4,r.radius);br(i.lx,i.ly,i.lz,i.heading,s,Te),i.lx=Te.x,i.ly=Te.y,i.lz=Te.z}if(n._boatAcc=(n._boatAcc||0)+t,!(n._boatAcc<.35)){n._boatAcc=0;for(let i=0;i<n.bodies.length;i++){const r=n.bodies[i];if(!r.alive||r.kind!=="planet"||r.variant!==1)continue;let s=0,o=0,a=0,l=0;for(const c of n.boats.items)!c.alive||c.planet!==r.id||(c.kind===0?s+=1:c.kind===1?o+=1:c.kind===2?a+=1:l+=1);s<2?fr(n,r,0):n.year>=400&&o<1?fr(n,r,1):n.year>=800&&a<1?fr(n,r,2):n.year>=1200&&l<1&&fr(n,r,3)}}}function xv(n,e,t){for(const i of n.stations.items){if(!i.alive)continue;if(!en(n,i.planet,i.pgen)){n.stations.release(i);continue}i.angle+=e*.22}for(const i of n.astronauts.items){if(!i.alive)continue;const r=n.stations.items[i.station];!r||!r.alive||r.gen!==i.sgen?n.astronauts.release(i):i.angle+=e*.8}for(const i of n.civRockets.items){if(!i.alive)continue;i.t+=t/7;const r=Ot(n,i.from,i.fgen),s=Ot(n,i.to,i.tgen);if(!r||!s){r&&n.burst&&n.burst({x:r.px,y:r.py,z:r.pz,n:12,speed:4,life:.5,size:4,color:[.7,.9,1]}),n.civRockets.release(i);continue}if(i.t>=1){for(let o=0;o<(i.boarded||0);o++)ll(n,s,0);(i.boarded||0)>0&&$u(n,s,{lx:0,ly:1,lz:0,heading:0}),n.say&&n.say("A rocket started a new town!"),n.civRockets.release(i)}}if(!(n.year<2e3)&&(n._spaceAcc=(n._spaceAcc||0)+t,!(n._spaceAcc<.4))){n._spaceAcc=0;for(let i=0;i<n.bodies.length;i++){const r=n.bodies[i];if(!r.alive||r.kind!=="planet"||r._people<1)continue;let s=!1;for(const o of n.stations.items)o.alive&&o.planet===r.id&&(s=!0);if(!s){let o=0;for(const a of n.stations.items)a.alive&&(o+=1);if(o<ie.stations){const a=n.stations.alloc();if(a){a.planet=r.id,a.pgen=r.gen,a.angle=Math.random()*6;for(let l=0;l<3;l++){let c=0;for(const f of n.astronauts.items)f.alive&&(c+=1);if(c>=ie.astronauts)break;const u=n.astronauts.alloc();if(!u)break;u.station=a.i,u.sgen=a.gen,u.angle=l*2.1}}}}for(let o=0;o<n.bodies.length;o++){const a=n.bodies[o];if(!a.alive||a.kind!=="moon"||a.parent!==r.id)continue;let l=!1;for(const f of n.moonbases.items)f.alive&&f.moon===a.id&&(l=!0);if(l)continue;let c=0;for(const f of n.moonbases.items)f.alive&&(c+=1);if(c>=ie.moonbases)break;const u=n.moonbases.alloc();if(!u)break;wn(Te),u.moon=a.id,u.mgen=a.gen,u.lx=Te.x,u.ly=Te.y,u.lz=Te.z}}if(n._launchAcc=(n._launchAcc||0)+t,n._launchAcc>5){n._launchAcc=0;let i=0;for(const r of n.civRockets.items)r.alive&&(i+=1);i<ie.civRockets&&yv(n)}}}function yv(n){const e=[];for(let a=0;a<n.bodies.length;a++){const l=n.bodies[a];l.alive&&l.kind==="planet"&&l._people>=2&&e.push(l)}if(e.length<1)return;const t=e[Math.random()*e.length|0];let i=null,r=1e12;for(let a=0;a<n.bodies.length;a++){const l=n.bodies[a];if(!l.alive||l.kind!=="planet"||l.id===t.id)continue;const c=(l.px-t.px)**2+(l.py-t.py)**2+(l.pz-t.pz)**2;c<r&&c>4&&(r=c,i=l)}if(!i)return;const s=n.civRockets.alloc();if(!s)return;s.from=t.id,s.fgen=t.gen,s.to=i.id,s.tgen=i.gen,s.t=0;let o=0;for(const a of n.people.items)!a.alive||a.planet!==t.id||o>=2||(n.people.release(a),o+=1);s.boarded=o}function Mv(n,e){for(const t of n.escapes.items)t.alive&&(t.life-=e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.life<=0&&n.escapes.release(t))}function Sv(n,e){if(e<=0)return;let t=3;for(let i=0;i<n.bodies.length;i++){const r=n.bodies[i];if(!r.alive||r.kind!=="planet")continue;let s=null,o=1e12;for(let l=0;l<n.attractors.length;l++){const c=n.attractors[l];if(!c.alive||c.kind!=="star")continue;const u=(c.px-r.px)**2+(c.py-r.py)**2+(c.pz-r.pz)**2;u<o&&(o=u,s=c)}const a=s?s.mass/Math.max(40,o):0;if(r.hab=a>.028&&a<.22?1:0,!(!r.hab||t<=0)&&(r.lifeAcc+=e,r.lifeAcc>16&&r._people<6&&(r.lifeAcc=0,ll(n,r,1)&&(t-=1),Xu(n,"tree")<ie.trees))){const l=r.variant===3?3:r.variant===1?2:1,c=n.nature.alloc();c&&(wn(Te),c.planet=r.id,c.pgen=r.gen,c.type=l,c.lx=Te.x,c.ly=Te.y,c.lz=Te.z,c.yaw=0,c.growth=.4,c.lift=0,c.spin=0,c.timer=0)}}}function bv(n){if(n.labels.length=0,!n.camera)return;const e=n.camera.position;let t=0;for(let i=0;i<n.bodies.length&&t<6;i++){const r=n.bodies[i];if(!r.alive||r.kind!=="planet")continue;const s=r.px-e.x,o=r.py-e.y,a=r.pz-e.z;if(s*s+o*o+a*a>(r.radius*28+160)**2)continue;let l="";r._dinos>0&&r._people<1&&r._houses<1?l="Dino Valley":r._maxLv>=6||n.year>=2e3&&r._houses>=3?l="Space City":r._maxLv>=5||n.year>=800&&r._houses>=6?l="City":r._maxLv>=3||r._houses>=4?l="Town":r._houses>=1?l="Village":r._museum>0&&(l="Museum"),l&&(n.labels.push({x:r.px,y:r.py+r.radius*1.35,z:r.pz,text:l}),t+=1)}}function Ev(n,e){if(!e)return;const t=e.id;let i=0;const r=(s,o,a,l)=>{if(i>=10)return;const c=n.escapes.alloc();if(!c)return;l?Ln(l,s,o,a,.3,dt,Dn):dt.set(e.px,e.py,e.pz),c.x=dt.x,c.y=dt.y,c.z=dt.z;const u=7+Math.random()*6;c.vx=Dn.x*u+(Math.random()-.5),c.vy=Dn.y*u+2,c.vz=Dn.z*u+(Math.random()-.5),c.life=2.6,i+=1};if(e.kind==="planet"){for(const s of n.people.items)s.alive&&s.planet===t&&(r(s.lx,s.ly,s.lz,e),n.people.release(s));for(const s of n.animals.items)s.alive&&s.planet===t&&(r(s.lx,s.ly,s.lz,e),n.animals.release(s));for(const s of n.cars.items)s.alive&&s.planet===t&&(r(0,1,0,e),n.cars.release(s));for(const s of n.motos.items)s.alive&&s.planet===t&&(n.ride&&n.ride.i===s.i&&(n.ride=null),r(0,1,0,e),n.motos.release(s));for(const s of n.trucks.items)s.alive&&s.planet===t&&(r(0,1,0,e),n.trucks.release(s));for(const s of n.planes.items)s.alive&&s.planet===t&&(r(0,1,0,e),n.planes.release(s));for(const s of n.boats.items)s.alive&&s.planet===t&&(r(s.lx,s.ly,s.lz,e),n.boats.release(s));for(const s of[n.buildings,n.nature,n.fossils,n.roads,n.fires,n.tornados,n.clouds])for(const o of s.items)o.alive&&o.planet===t&&s.release(o);for(const s of n.stations.items)s.alive&&s.planet===t&&n.stations.release(s);for(const s of n.astronauts.items){if(!s.alive)continue;const o=n.stations.items[s.station];(!o||!o.alive)&&(r(0,1,0,e),n.astronauts.release(s))}n._evacCool<=0&&(n._evacCool=2.5,n.say&&n.say("Everyone zoomed away safe!"),n.audio&&n.audio.whoosh())}if(e.kind==="moon")for(const s of n.moonbases.items)s.alive&&s.moon===t&&n.moonbases.release(s)}function Ga(n){for(const e of["people","buildings","nature","animals","fossils","roads","cars","motos","trucks","fires","planes","boats","stations","moonbases","astronauts","civRockets","escapes","tornados","clouds"])n[e].reset();n.roadAcc=0,n.labels.length=0,n.ride=null}function Tv(n,e){const t=[];for(const i of n.items){if(!i.alive)continue;const r={i:i.i,gen:i.gen};for(let s=0;s<e.length;s++)r[e[s]]=i[e[s]];t.push(r)}return t}function wv(n,e,t){if(Array.isArray(e))for(let i=0;i<e.length;i++){const r=e[i];if(!r||r.i==null||!n.items[r.i])continue;const s=n.free.indexOf(r.i);s>=0&&n.free.splice(s,1);const o=n.items[r.i];o.alive=!0,o.gen=r.gen|0||1;for(let a=0;a<t.length;a++){const l=t[a];r[l]!==void 0&&(o[l]=r[l])}}}const qs={people:["planet","pgen","lx","ly","lz","heading","phase","alien","state","build","hidden"],buildings:["planet","pgen","lx","ly","lz","yaw","kind","level","progress","scaffold","near"],nature:["planet","pgen","type","lx","ly","lz","yaw","growth","lift","spin","timer"],animals:["planet","pgen","type","lx","ly","lz","heading","phase","lift","spin","flee"],fossils:["planet","pgen","lx","ly","lz","yaw"],roads:["planet","pgen","ax","ay","az","bx","by","bz"],cars:["planet","pgen","road","rgen","t","lane","kind","speed","lift"],motos:["planet","pgen","road","rgen","t","lane","speed","hue"],trucks:["planet","pgen","road","rgen","t","lane","speed"],fires:["planet","pgen","lx","ly","lz","life"],planes:["planet","pgen","angle","phase","alt"],boats:["planet","pgen","kind","lx","ly","lz","heading"],stations:["planet","pgen","angle"],moonbases:["moon","mgen","lx","ly","lz"],astronauts:["station","sgen","angle"],civRockets:["from","fgen","to","tgen","t","boarded"],tornados:["planet","pgen","lx","ly","lz","heading","life","age"],clouds:["planet","pgen","kind","lx","ly","lz","life","zap"]};function Av(n){const e={};for(const t of Object.keys(qs))e[t]=Tv(n[t],qs[t]);return e}function Cv(n,e){if(Ga(n),!!e)for(const t of Object.keys(qs))wv(n[t],e[t],qs[t])}function Rv(n,e,t){const i=n.canvas,r=n.camera;if(!i||!r)return null;const s=i.getBoundingClientRect();let o=null,a=52;for(const l of n.motos.items){if(!l.alive)continue;const c=en(n,l.planet,l.pgen),u=n.roads.items[l.road];if(!c||!u||!u.alive||(ti(c,u.ax,u.ay,u.az,u.bx,u.by,u.bz,l.t||0,l.lane||0,c.surf*.4,c.surf*.35,dt,Dn,Wu),ri.copy(dt).project(r),ri.z>1))continue;const f=(ri.x*.5+.5)*s.width+s.left,h=(-ri.y*.5+.5)*s.height+s.top,d=Math.hypot(f-e,h-t);d<a&&(a=d,o=l)}return o}function Pv(n,e,t,i){const r=n.ride;if(!r)return!1;const s=n.motos.items[r.i];if(!s||!s.alive||s.gen!==r.gen)return!1;const o=en(n,s.planet,s.pgen),a=n.roads.items[s.road];return!o||!a||!a.alive||a.gen!==s.rgen?!1:(ti(o,a.ax,a.ay,a.az,a.bx,a.by,a.bz,s.t||0,s.lane||0,o.surf*.45,(o.surf||.2)*.4+(s.lift||0),e,t,i),!0)}function Lv(n,e,t){const i=Ot(n,e.from,e.fgen),r=Ot(n,e.to,e.tgen);if(!i||!r)return!1;const s=_t(e.t||0,0,1),o=r.px-i.px,a=r.py-i.py,l=r.pz-i.pz,c=Math.hypot(o,a,l);return t.set(i.px+o*s,i.py+a*s+Math.sin(s*Math.PI)*c*.12,i.pz+l*s),!0}const Dv=`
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
`,Uv=`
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
`,Wc=`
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
`,Xc=`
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
`;function Iv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Rt;let c=0;for(let u=0;u<n.length;++u){const f=n[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0;const f=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(const u in s){const f=qc(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){const d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][h]);const g=qc(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function qc(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new It(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const f=l/t;for(let h=0,d=u.count;h<d;h++)for(let g=0;g<t;g++){const v=u.getComponent(h,g);a.setComponent(h+f,g,v)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function dn(n,e){const t=new je(e),i=n.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s++)r[s*3]=t.r,r[s*3+1]=t.g,r[s*3+2]=t.b;return n.setAttribute("color",new It(r,3)),n}function le(n,e,t,i,r,s,o){const a=new Ar(n,e,t);return a.translate(i,r,s),dn(a,o)}function Mt(n,e,t,i,r,s=7){const o=new Cn(n,s,Math.max(4,s-2));return o.translate(e,t,i),dn(o,r)}function yt(n,e,t,i,r,s,o,a=7){const l=new Zr(n,e,t,a);return l.translate(i,r,s),dn(l,o)}function kt(n,e,t,i,r,s){const o=new Wr(n,e,8);return o.translate(t,i+e/2,r),dn(o,s)}function tt(n){const e=Iv(n,!1);return e.computeVertexNormals(),e}function zi(n,e,t,i,r,s){n.push(Mt(s,e-r,t,i,"#fffef6",6)),n.push(Mt(s,e+r,t,i,"#fffef6",6)),n.push(Mt(s*.45,e-r,t,i+s*.55,"#243044",5)),n.push(Mt(s*.45,e+r,t,i+s*.55,"#243044",5))}function Nv(){const n=new Jr(.16,.32,2,6);n.translate(0,.42,0),dn(n,"#3d8dff");const e=Mt(.16,0,.78,0,"#ffd2b3",8),t=le(.12,.16,.08,0,.48,-.14,"#ffb703");return tt([n,e,t])}function zv(){return tt([yt(.07,.09,.28,0,.14,0,"#8a5a32",6),kt(.38,.55,0,.28,0,"#1f9d55"),kt(.28,.42,0,.55,0,"#27c06a")])}function Fv(){return tt([yt(.07,.1,.32,0,.16,0,"#8d5a34",6),Mt(.36,0,.62,0,"#3dcb6a",8)])}function Ov(){const n=[yt(.06,.09,.7,0,.35,0,"#c4844a",6)];for(let e=0;e<5;e++){const t=new Cn(.14,6,5),i=e/5*Math.PI*2;t.translate(Math.cos(i)*.26,.72,Math.sin(i)*.26),n.push(dn(t,"#1aaa55"))}return tt(n)}function Bv(){return tt([yt(.06,.08,.2,0,.1,0,"#d7f6ff",5),kt(.28,.7,0,.18,0,"#bfefff"),Mt(.08,0,.92,0,"#ffffff",6)])}function kv(){const n=new sl(.42,0);return n.translate(0,.32,0),dn(n,"#8d847c")}function Gv(){return tt([Mt(.28,0,.26,0,"#2fbe62",7),Mt(.18,.18,.22,.08,"#46d178",6)])}function Vv(){return tt([yt(.03,.04,.28,0,.14,0,"#3c9d4e",5),Mt(.12,0,.36,0,"#ff5fa2",6),Mt(.08,.1,.34,0,"#ffd166",5)])}function Hv(){return tt([kt(.55,.7,0,0,0,"#6b4a3a"),Mt(.16,0,.68,0,"#ff5a36",7),Mt(.08,0,.78,0,"#ffd15a",6)])}function Wv(n){return tt(n===1?[kt(.55,.62,0,0,0,"#f4a261"),le(.28,.16,.04,0,.16,.4,"#6b3f2a")]:n===2?[le(.78,.5,.64,0,.25,0,"#c68642"),kt(.62,.36,0,.5,0,"#e85d4c"),le(.18,.28,.04,0,.22,.33,"#6b3a22")]:n===3?[le(.86,.62,.7,0,.31,0,"#d3544a"),kt(.66,.38,0,.62,0,"#8d3b32"),le(.12,.28,.12,.28,.78,-.1,"#6b6b73"),le(.2,.32,.04,0,.26,.36,"#f6e7c1")]:n===4?[le(1.15,.72,.8,0,.36,0,"#f2d2a2"),le(.7,.4,.7,.15,.82,0,"#e7b0c4"),kt(.55,.32,.15,1.02,0,"#c0392b"),le(.22,.36,.04,-.2,.28,.42,"#6b4226")]:n===5?[le(.7,1.7,.7,0,.85,0,"#dfe7f2"),le(.5,.18,.04,0,.5,.36,"#8ecae6"),le(.5,.18,.04,0,.9,.36,"#8ecae6"),le(.5,.18,.04,0,1.3,.36,"#ffd166"),le(.9,.12,.9,0,.06,0,"#8d99ae")]:[le(.55,2.5,.55,0,1.25,0,"#9ee7ff"),le(.7,.12,.7,0,.06,0,"#e8eef5"),Mt(.32,0,2.62,0,"#dff6ff",8),yt(.28,.28,.08,.55,.08,.15,"#f8fafc",8),kt(.08,.28,.55,.12,.15,"#ff6b6b")])}function Xv(){return tt([yt(.04,.04,1.1,-.35,.55,-.35,"#ffd166",5),yt(.04,.04,1.1,.35,.55,-.35,"#ffd166",5),yt(.04,.04,1.1,-.35,.55,.35,"#ffd166",5),yt(.04,.04,1.1,.35,.55,.35,"#ffd166",5),le(.8,.05,.05,0,.7,0,"#ffe8a3"),le(.05,.05,.8,0,1,0,"#ffe8a3")])}function qv(){return tt([le(1.1,.55,.7,0,.28,0,"#f4efe4"),le(.9,.12,.8,0,.62,0,"#e7d7b1"),yt(.06,.06,.5,-.38,.25,.32,"#fff",6),yt(.06,.06,.5,.38,.25,.32,"#fff",6),le(.4,.12,.12,0,.78,0,"#f7f7f2"),Mt(.1,0,.9,0,"#f2f2f2",6)])}function Yv(){return tt([le(.9,.55,.7,0,.28,0,"#e63946"),le(.28,.7,.28,.34,.7,-.16,"#ff6b6b"),le(.36,.32,.04,-.1,.24,.36,"#f8f9fa"),kt(.1,.18,.34,1.05,-.16,"#ffd166")])}function $v(){const n=[];return n.push(le(.18,.42,.2,-.16,.21,.05,"#2fbf7a")),n.push(le(.18,.42,.2,.16,.21,.05,"#2fbf7a")),n.push(le(.5,.36,.72,0,.58,.02,"#3dd68c")),n.push(le(.14,.12,.55,0,.62,-.5,"#24965f")),n.push(le(.32,.26,.3,0,.78,.42,"#57e0a0")),n.push(le(.2,.12,.18,0,.7,.62,"#1f8a58")),n.push(le(.08,.12,.08,-.18,.48,.28,"#24965f")),zi(n,0,.86,.52,.08,.06),tt(n)}function Jv(){const n=[];return n.push(le(.16,.4,.16,-.22,.2,.2,"#8ee05a")),n.push(le(.16,.4,.16,.22,.2,.2,"#8ee05a")),n.push(le(.16,.4,.16,-.22,.2,-.25,"#8ee05a")),n.push(le(.16,.4,.16,.22,.2,-.25,"#8ee05a")),n.push(le(.55,.36,.9,0,.52,-.05,"#b6f07a")),n.push(le(.16,.55,.16,0,.95,.35,"#9be86a")),n.push(le(.22,.18,.28,0,1.28,.48,"#c6f59a")),n.push(le(.1,.1,.4,0,.55,-.6,"#7ed04a")),zi(n,0,1.34,.58,.06,.045),tt(n)}function Zv(){const n=[];return n.push(le(.16,.36,.16,-.28,.18,.18,"#f0b48a")),n.push(le(.16,.36,.16,.28,.18,.18,"#f0b48a")),n.push(le(.16,.36,.16,-.28,.18,-.22,"#f0b48a")),n.push(le(.16,.36,.16,.28,.18,-.22,"#f0b48a")),n.push(le(.7,.4,.85,0,.5,0,"#ffd0a8")),n.push(le(.55,.4,.08,0,.72,.28,"#ff8fab")),n.push(kt(.06,.22,0,.62,.48,"#fff4d6")),n.push(kt(.05,.16,-.12,.58,.4,"#fff4d6")),n.push(kt(.05,.16,.12,.58,.4,"#fff4d6")),zi(n,0,.66,.46,.1,.05),tt(n)}function Kv(){const n=[];return n.push(le(.22,.12,.45,0,.2,0,"#c084fc")),n.push(le(.85,.04,.28,0,.22,0,"#d8b4fe")),n.push(le(.16,.12,.22,0,.24,.28,"#e9d5ff")),n.push(le(.12,.16,.12,0,.18,-.28,"#a855f7")),zi(n,0,.28,.36,.05,.035),tt(n)}function jv(){const n=[];return n.push(le(.18,.22,.16,-.12,.11,.12,"#f4a261")),n.push(le(.18,.22,.16,.12,.11,.12,"#f4a261")),n.push(le(.16,.2,.14,-.12,.1,-.16,"#f4a261")),n.push(le(.16,.2,.14,.12,.1,-.16,"#f4a261")),n.push(le(.32,.26,.55,0,.32,-.02,"#ffb703")),n.push(le(.26,.22,.26,0,.42,.32,"#ffd166")),n.push(le(.06,.14,.06,-.08,.58,.32,"#e76f51")),n.push(le(.06,.14,.06,.08,.58,.32,"#e76f51")),n.push(le(.06,.06,.16,0,.36,-.32,"#f4a261")),zi(n,0,.46,.44,.06,.035),tt(n)}function Qv(){const n=[];return n.push(le(.28,.22,.46,0,.24,0,"#f2a2c0")),n.push(le(.22,.2,.22,0,.36,.26,"#ffc2d4")),n.push(kt(.06,.12,-.07,.46,.26,"#ff8fab")),n.push(kt(.06,.12,.07,.46,.26,"#ff8fab")),n.push(le(.05,.16,.05,0,.3,-.26,"#f2a2c0")),zi(n,0,.4,.36,.05,.03),tt(n)}function e_(){const n=[];return n.push(Mt(.22,0,.24,0,"#fff6ea",7)),n.push(Mt(.16,0,.42,.08,"#fffaf3",7)),n.push(le(.06,.28,.06,-.06,.66,.06,"#ffe5f0")),n.push(le(.06,.28,.06,.06,.66,.06,"#ffe5f0")),n.push(Mt(.06,0,.2,-.18,"#fff",5)),zi(n,0,.46,.2,.05,.028),tt(n)}function t_(){return tt([le(.46,.18,.8,0,.2,0,"#4cc9f0"),le(.36,.16,.36,0,.36,-.04,"#caf0f8"),yt(.1,.1,.08,-.22,.1,.22,"#243047",8),yt(.1,.1,.08,.22,.1,.22,"#243047",8),yt(.1,.1,.08,-.22,.1,-.22,"#243047",8),yt(.1,.1,.08,.22,.1,-.22,"#243047",8)])}function n_(){return tt([le(.48,.2,.95,0,.22,0,"#e63946"),le(.4,.18,.28,0,.38,.28,"#ff8fa3"),le(.08,.08,.55,0,.48,-.1,"#ffd166"),yt(.11,.11,.08,-.24,.11,.28,"#222",8),yt(.11,.11,.08,.24,.11,.28,"#222",8),yt(.11,.11,.08,-.24,.11,-.3,"#222",8),yt(.11,.11,.08,.24,.11,-.3,"#222",8)])}function i_(){const n=new Zr(.12,.12,.06,8);n.rotateZ(Math.PI/2),n.translate(0,.12,.22);const e=n.clone();return e.translate(0,0,-.44),tt([dn(n,"#243047"),dn(e,"#243047"),le(.1,.08,.4,0,.2,0,"#f72585"),le(.16,.08,.12,0,.28,-.02,"#ffb703"),le(.18,.04,.06,0,.34,.12,"#ffd166")])}function r_(){return tt([le(.36,.12,.7,0,.1,0,"#4895ef"),le(.2,.14,.22,0,.22,-.05,"#f8f9fa"),yt(.02,.02,.35,0,.32,.12,"#ffd166",4)])}function s_(){return tt([le(.42,.16,1.3,0,.12,0,"#f8f9fa"),le(.34,.18,.7,0,.28,-.05,"#caf0f8"),le(.28,.12,.4,0,.42,-.05,"#ade8f4"),le(.06,.2,.06,.1,.5,-.3,"#e63946")])}function o_(){const n=new Jr(.14,.7,2,8);return n.rotateZ(Math.PI/2),n.translate(0,.16,0),dn(n,"#22577a"),tt([n,le(.12,.14,.16,0,.32,.05,"#38a3a5"),le(.04,.1,.08,0,.42,.05,"#ffd166")])}function a_(){return tt([le(.16,.12,.7,0,.12,0,"#ffd166"),le(.7,.04,.18,0,.14,.02,"#f4a261"),le(.16,.12,.12,0,.2,-.28,"#e76f51"),Mt(.06,0,.16,.32,"#fff",6)])}function l_(){const n=new js(.7,.08,6,14);return n.rotateX(Math.PI/2),tt([dn(n,"#c0c8d8"),le(.28,.28,.5,0,0,0,"#8ecae6"),le(.16,.16,.16,.7,.1,0,"#ffd166"),Mt(.12,-.55,0,0,"#f8f9fa",6)])}function c_(){const n=new Cn(.45,8,6,0,Math.PI*2,0,Math.PI/2);return dn(n,"#d7e3fc"),tt([n,yt(.46,.5,.08,0,.04,0,"#8d99ae",8),le(.16,.16,.12,.32,.12,0,"#edf2fb")])}function u_(){return tt([le(.5,.06,.16,0,.05,0,"#f7f3ea"),le(.08,.16,.08,-.16,.1,0,"#fff"),le(.08,.2,.08,0,.12,0,"#fff"),le(.08,.16,.08,.16,.1,0,"#fff"),Mt(.08,.28,.1,0,"#fffef8",6)])}function f_(){return tt([kt(.12,.28,0,.16,0,"#ff8fab"),le(.14,.16,.14,0,.08,0,"#8ecae6")])}function h_(){return kt(.12,.35,0,0,0,"#ffd166")}function d_(){const n=[1,2,3,4,5,6].map(e=>Wv(e));return{person:Nv(),pine:zv(),round:Fv(),palm:Ov(),ice:Bv(),rock:kv(),bush:Gv(),flower:Vv(),volcano:Hv(),houses:n,scaffold:Xv(),museum:qv(),fireStation:Yv(),rex:$v(),neck:Jv(),tri:Zv(),ptera:Kv(),dog:jv(),cat:Qv(),bunny:e_(),car:t_(),fireTruck:n_(),moto:i_(),boat:r_(),cruise:s_(),sub:o_(),plane:a_(),station:l_(),moonbase:c_(),fossil:u_(),escape:f_(),flame:h_()}}const Er=new lt,ut=new qn,As=new qn,Ye=new D,Jt=new D,et=new D,Je=new D,Va=new D,fn=new D,Vo=new je,Ho=new Zs,Yc=new lt,nr=new li,Cs=new D;function p_(){const n=document.createElement("canvas");n.width=64,n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.7)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const i=new el(n);return i.colorSpace=Xt,i}function m_(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d"),t=e.createRadialGradient(128,128,40,128,128,128);t.addColorStop(0,"rgba(0,0,0,0)"),t.addColorStop(.55,"rgba(255,210,120,0)"),t.addColorStop(.7,"rgba(255,196,90,0.9)"),t.addColorStop(.8,"rgba(255,240,200,0.25)"),t.addColorStop(.9,"rgba(210,160,70,0.8)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);const i=new el(n);return i.colorSpace=Xt,i}function g_(){const n=document.createElement("canvas");n.width=128,n.height=128;const e=n.getContext("2d");e.translate(64,64);for(let i=0;i<18;i++)e.rotate(.35),e.fillStyle=`rgba(${160+i%3*30}, ${80+i*6}, 255, 0.35)`,e.fillRect(10,-3,50,6);const t=new el(n);return t.colorSpace=Xt,t}function v_(){return new Ns({vertexColors:!0})}function Wo(n,e,t){const i=new Cu(n,t,e);return i.instanceColor=new Pi(new Float32Array(e*3).fill(1),3),i.count=0,i.frustumCulled=!1,i.visible=!1,{mesh:i,max:e,n:0}}function Xo(n){n.n=0}function Yt(n,e,t,i,r){n.n>=n.max||(typeof i=="number"?Jt.set(i,i,i):Jt.copy(i),Er.compose(e,t,Jt),n.mesh.setMatrixAt(n.n,Er),r&&(r.isColor?Vo.copy(r):Vo.setRGB(r[0],r[1],r[2]),n.mesh.setColorAt(n.n,Vo)),n.n+=1)}function qo(n){n.mesh.count=n.n,n.mesh.visible=n.n>0,n.n>0&&(n.mesh.instanceMatrix.needsUpdate=!0,n.mesh.instanceColor&&(n.mesh.instanceColor.needsUpdate=!0))}function _n(n,e,t){et.copy(n).normalize(),Je.copy(e),Je.addScaledVector(et,-Je.dot(et)),Je.lengthSq()<1e-6&&(Je.set(1,0,0),Je.addScaledVector(et,-et.x)),Je.normalize(),Va.crossVectors(et,Je).normalize(),Er.makeBasis(Va,et,Je),t.setFromRotationMatrix(Er)}function __(n,e,t){const i=Ba(n||1),r=new Float32Array(e*3);for(let s=0;s<e;s++){const o=s%2,a=e<=1?0:s/e,l=t*(.15+a*.85),c=a*5.4+o*Math.PI+(i()-.5)*.4;r[s*3]=Math.cos(c)*l,r[s*3+1]=(i()-.5)*l*.08,r[s*3+2]=Math.sin(c)*l}return r}function x_(n,e){const t=new Z0;t.background=new je(460314);const i=new mg(14281983,2761028,.72),r=new _g(16773577,1.35);r.position.set(40,24,16),t.add(i,r,r.target);const s=p_(),o=d_(),a=v_(),l=new Cn(1,18,12),c=new Pi(new Float32Array(ie.bodies*3),3),u=new Pi(new Float32Array(ie.bodies*4),4),f=new Pi(new Float32Array(ie.bodies*3),3),h=new Pi(new Float32Array(ie.bodies*3),3);l.setAttribute("aColor",c),l.setAttribute("aFlags",u),l.setAttribute("aLightL",f),l.setAttribute("aLightC",h);const d=new Tn({uniforms:{uCamPos:{value:new D},uQuality:{value:1}},vertexShader:Dv,fragmentShader:Uv}),g=new Cu(l,d,ie.bodies);g.frustumCulled=!1,g.count=0,t.add(g);const v=new Tn({uniforms:{uCamPos:{value:new D},uColor:{value:new je(.55,.82,1)},uPower:{value:2.15},uBase:{value:.02}},vertexShader:Wc,fragmentShader:Xc,transparent:!0,depthWrite:!1}),m=new Ut(new Cn(1,20,14),v);m.visible=!1,t.add(m);const p=new Tn({uniforms:{uCamPos:{value:new D},uColor:{value:new je(.25,.65,1)},uPower:{value:1.35},uBase:{value:.16}},vertexShader:Wc,fragmentShader:Xc,transparent:!0,depthWrite:!1}),w=new Ut(new Cn(1,20,14),p),E=new Ut(new Cn(1,16,12),new Ns({color:735864}));w.visible=!1,E.visible=!1,t.add(E,w);const M=new Vs(1.35,2.45,40);M.rotateX(-Math.PI/2);const U=Wo(M,40,new yn({map:m_(),transparent:!0,depthWrite:!1,side:Sn,color:16769184}));t.add(U.mesh);const P=new Vs(.4,2.8,32);P.rotateX(-Math.PI/2);const _=Wo(P,24,new yn({map:g_(),transparent:!0,depthWrite:!1,side:Sn,blending:lr,color:16777215}));t.add(_.mesh);function A(Y,oe,pe,ne){const ae=new Rt;ae.setAttribute("position",new It(new Float32Array(Y*3),3)),ae.setAttribute("color",new It(new Float32Array(Y*3),3));const de=new za({size:oe,sizeAttenuation:pe,vertexColors:!0,map:ne||null,transparent:!0,depthWrite:!1,blending:lr}),Ee=new gc(ae,de);return Ee.frustumCulled=!1,t.add(Ee),Ee}const x=A(ie.bodies,8,!0,s),y=A(80,28,!0,s),L=A(16,90,!0,s),O=A(24*16,6,!0,s),B=A(ie.particles,10,!0,s),k=A(420,3.5,!0,s),$=new Float32Array(ie.particles),H=new Float32Array(ie.particles*3),Q=new Float32Array(ie.particles*3),X=new Float32Array(ie.particles*3),j=new Float32Array(ie.particles);let fe=0;const he=A(ie.sky,14,!0,s),ze=he.geometry.attributes.position.array,Qe=he.geometry.attributes.color.array,K=Ba(7);for(let Y=0;Y<ie.sky;Y++){const oe=K()*2-1,pe=K()*Math.PI*2,ne=Math.sqrt(Math.max(0,1-oe*oe)),ae=700+K()*80;ze[Y*3]=Math.cos(pe)*ne*ae,ze[Y*3+1]=oe*ae,ze[Y*3+2]=Math.sin(pe)*ne*ae;const de=.65+K()*.35;Qe[Y*3]=de,Qe[Y*3+1]=de*(.9+K()*.1),Qe[Y*3+2]=.85+K()*.15}he.geometry.attributes.position.needsUpdate=!0,he.geometry.attributes.color.needsUpdate=!0;const re=A(ie.deep,10,!0,s),we=re.geometry.attributes.position.array,ce=re.geometry.attributes.color.array,Ae=Ba(99);for(let Y=0;Y<ie.deep;Y++){const oe=Ae()*2-1,pe=Ae()*Math.PI*2,ne=Math.sqrt(Math.max(0,1-oe*oe)),ae=2800+Ae()*11e3;we[Y*3]=Math.cos(pe)*ne*ae,we[Y*3+1]=oe*ae*.65,we[Y*3+2]=Math.sin(pe)*ne*ae,ce[Y*3]=.55+Ae()*.45,ce[Y*3+1]=.55+Ae()*.3,ce[Y*3+2]=.7+Ae()*.3}re.geometry.attributes.position.needsUpdate=!0,re.geometry.attributes.color.needsUpdate=!0,re.geometry.computeBoundingSphere();const Ue=new Rt;Ue.setAttribute("position",new It(new Float32Array(ie.galaxyPoints*3),3)),Ue.setAttribute("color",new It(new Float32Array(ie.galaxyPoints*3),3));const ke=new gc(Ue,new za({size:7,sizeAttenuation:!0,vertexColors:!0,map:s,transparent:!0,depthWrite:!1,blending:lr}));ke.frustumCulled=!1,t.add(ke);const Ce={},_e=(Y,oe,pe,ne)=>{Ce[Y]=Wo(oe,pe,ne||a),t.add(Ce[Y].mesh)};_e("person",o.person,ie.people),_e("pine",o.pine,ie.trees),_e("round",o.round,ie.trees),_e("palm",o.palm,ie.trees),_e("ice",o.ice,ie.trees),_e("rock",o.rock,ie.rocks),_e("bush",o.bush,ie.plants),_e("flower",o.flower,ie.plants),_e("volcano",o.volcano,ie.volcanoes);for(let Y=0;Y<6;Y++)_e("house"+Y,o.houses[Y],ie.buildings);_e("scaffold",o.scaffold,ie.buildings),_e("museum",o.museum,40),_e("fireStation",o.fireStation,40),_e("rex",o.rex,ie.animals),_e("neck",o.neck,ie.animals),_e("tri",o.tri,ie.animals),_e("ptera",o.ptera,ie.animals),_e("dog",o.dog,ie.animals),_e("cat",o.cat,ie.animals),_e("bunny",o.bunny,ie.animals),_e("car",o.car,ie.cars),_e("truck",o.fireTruck,ie.trucks),_e("moto",o.moto,ie.motos),_e("boat",o.boat,ie.boats),_e("cruise",o.cruise,12),_e("sub",o.sub,12),_e("plane",o.plane,ie.planes),_e("station",o.station,ie.stations),_e("moonbase",o.moonbase,ie.moonbases),_e("astro",o.person,ie.astronauts),_e("fossil",o.fossil,ie.fossils),_e("escape",o.escape,ie.escapes),_e("civRocket",o.escape,ie.civRockets);const ht=new yn({color:16758531,transparent:!0,opacity:.9,blending:lr,depthWrite:!1});_e("fire",o.flame,ie.fires,ht);const F=new Wr(.45,1.4,8);F.translate(0,.7,0),_e("tornado",F,ie.tornados,new yn({color:14148604,transparent:!0,opacity:.38,depthWrite:!1}));const Zt=new Cn(1,8,6);_e("cloud",Zt,ie.clouds,new yn({color:16777215,transparent:!0,opacity:.82,depthWrite:!1}));const Ze=new $r(1,1);Ze.rotateX(-Math.PI/2),_e("road",Ze,700,new yn({color:16777215})),_e("lane",Ze,400,new yn({color:16770406})),_e("runway",Ze,40,new yn({color:7107965}));const qe=new Rt;qe.setAttribute("position",new It(new Float32Array(4*2*3),3));const Ie=new eg(qe,new Ru({color:16774048}));Ie.frustumCulled=!1,Ie.visible=!1,t.add(Ie);const rt=new kr,Ne=new Ut(new Jr(.16,.46,2,8),new Ns({color:16739179}));Ne.rotation.x=Math.PI/2;const R=new Ut(new Wr(.16,.28,8),new Ns({color:16765286}));R.rotation.x=Math.PI/2,R.position.z=.42;const S=new Ut(o.flame,ht);S.rotation.x=Math.PI,S.position.z=-.42,rt.add(Ne,R,S),rt.visible=!1,t.add(rt);const G=new Ut(new js(1,.035,6,20),new yn({color:16770406}));G.visible=!1,t.add(G);function ee(Y){const oe=n.quality.level||0,pe=oe>=2?40:oe===1?80:160,ne=Math.min(Y.n||12,pe);for(let ae=0;ae<ne;ae++){const de=fe%ie.particles;fe+=1;const Ee=Math.random()*2-1,ge=Math.random()*Math.PI*2,He=Math.sqrt(Math.max(0,1-Ee*Ee)),Oe=(Y.speed||6)*(.35+Math.random());if($[de]=(Y.life||.8)*(.55+Math.random()*.6),H[de*3]=Y.x||0,H[de*3+1]=Y.y||0,H[de*3+2]=Y.z||0,Q[de*3]=Math.cos(ge)*He*Oe,Q[de*3+1]=Ee*Oe,Q[de*3+2]=Math.sin(ge)*He*Oe,Y.rainbow)X[de*3]=.4+Math.random()*.6,X[de*3+1]=.35+Math.random()*.65,X[de*3+2]=.3+Math.random()*.7;else{const nt=Y.color||[1,.85,.4];X[de*3]=nt[0],X[de*3+1]=nt[1],X[de*3+2]=nt[2]}j[de]=Y.size||6}}n.burst=ee;function se(Y,oe){const pe=Y.px-oe.position.x,ne=Y.py-oe.position.y,ae=Y.pz-oe.position.z,de=pe*pe+ne*ne+ae*ae,Ee=(n.quality.level>=2?11:18)*Y.radius+(n.quality.level>=2?40:110);return n.cam&&n.cam.focusId===Y.id&&n.cam.focusGen===Y.gen&&(n.cam.mode==="planet"||n.cam.mode==="ground")?!0:de<Ee*Ee}function Z(Y,oe,pe,ne,ae,de,Ee,ge,He){Ln(oe,pe,ne,ae,de,Ye,et),Vu(pe,ne,ae,ge||0,fn),Je.copy(fn),oe.q&&Je.applyQuaternion(oe.q),_n(et,Je,ut),Yt(Y,Ye,ut,Ee,He||[1,1,1])}function De(Y){if(n.contextLost)return;const oe=n.quality.level||0;d.uniforms.uCamPos.value.copy(Y.position),d.uniforms.uQuality.value=oe>=2?0:1,v.uniforms.uCamPos.value.copy(Y.position),p.uniforms.uCamPos.value.copy(Y.position),he.position.copy(Y.position),Yc.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Ho.setFromProjectionMatrix(Yc);let pe=null;n.cam&&n.cam.focusId>=0&&(pe=Ot(n,n.cam.focusId,n.cam.focusGen));let ne=-1;if(pe&&pe.kind==="planet"&&pe.variant===1){const b=pe.px-Y.position.x,C=pe.py-Y.position.y,q=pe.pz-Y.position.z;Math.hypot(b,C,q)<pe.radius*14&&(ne=pe.id)}let ae=0,de=0,Ee=0,ge=0;const He=x.geometry.attributes.position.array,Oe=x.geometry.attributes.color.array,nt=y.geometry.attributes.position.array,z=y.geometry.attributes.color.array,ve=L.geometry.attributes.position.array,J=L.geometry.attributes.color.array,te=Ue.attributes.position.array,Me=Ue.attributes.color.array;let me=0;const Ve=oe>=2?900:ie.galaxyPoints;Xo(U),Xo(_);for(let b=0;b<n.bodies.length;b++){const C=n.bodies[b];if(!C.alive)continue;const q=C.vis||C.radius||1;if(nr.center.set(C.px,C.py,C.pz),nr.radius=q,!Ho.intersectsSphere(nr)&&!(pe&&pe.id===C.id))continue;const be=C.px-Y.position.x,Fe=C.py-Y.position.y,Ge=C.pz-Y.position.z,Ke=Math.hypot(be,Fe,Ge)||.001;if(C.kind==="nebula"){ge<16&&(ve[ge*3]=C.px,ve[ge*3+1]=C.py,ve[ge*3+2]=C.pz,J[ge*3]=C.color[0],J[ge*3+1]=C.color[1],J[ge*3+2]=C.color[2],ge+=1);continue}const Be=q/Ke,Le=oe>=2?800:1500,Nt=C.kind==="star"||C.kind==="blackhole"?Be<.0045&&Ke>700:Be<.012||Ke>Le;if(C.id!==ne){if(Nt&&de<ie.bodies)He[de*3]=C.px,He[de*3+1]=C.py,He[de*3+2]=C.pz,Oe[de*3]=C.color[0],Oe[de*3+1]=C.color[1],Oe[de*3+2]=C.color[2],de+=1;else if(ae<ie.bodies){Ye.set(C.px,C.py,C.pz),Jt.set(C.radius,C.radius,C.radius),Er.compose(Ye,C.q,Jt),g.setMatrixAt(ae,Er),c.setXYZ(ae,C.color[0],C.color[1],C.color[2]),u.setXYZW(ae,Eg(C),C.rings?1:0,C.lit||0,0);let We=.25,zt=1,on=.2,wt=1,an=1,it=1,Gt=1e12;for(let pn=0;pn<n.attractors.length;pn++){const gt=n.attractors[pn];if(!gt.alive||gt.kind!=="star"||gt===C)continue;const ln=gt.px-C.px,cn=gt.py-C.py,ki=gt.pz-C.pz,fl=ln*ln+cn*cn+ki*ki;fl<Gt&&(Gt=fl,We=ln,zt=cn,on=ki,wt=gt.color[0],an=gt.color[1],it=gt.color[2])}fn.set(We,zt,on),fn.lengthSq()<1e-6&&fn.set(.3,1,.2),fn.normalize(),As.copy(C.q).invert(),fn.applyQuaternion(As),f.setXYZ(ae,fn.x,fn.y,fn.z),h.setXYZ(ae,wt,an,it),ae+=1,C.kind==="star"&&Ee<80&&(nt[Ee*3]=C.px,nt[Ee*3+1]=C.py,nt[Ee*3+2]=C.pz,z[Ee*3]=C.color[0],z[Ee*3+1]=C.color[1],z[Ee*3+2]=C.color[2],Ee+=1),C.rings&&C.kind==="planet"&&(Ye.set(C.px,C.py,C.pz),Jt.set(C.radius,C.radius,C.radius),Yt(U,Ye,C.q,Jt,[1,.9,.6])),C.kind==="blackhole"&&(ut.copy(C.q),As.set(0,Math.sin(n.clock*.4),0,Math.cos(n.clock*.4)),ut.multiply(As),Ye.set(C.px,C.py,C.pz),Jt.set(C.radius,C.radius,C.radius),Yt(_,Ye,ut,Jt,[1,1,1]))}}if(C.kind==="galaxy"&&C.galaxyN>0&&Ke<(oe>=2?1600:3200)&&me<Ve){C.localStars||(C.localStars=__(C.seed,C.galaxyN,C.vis||70));const We=Ke>1800?Math.min(12,C.galaxyN):C.galaxyN,zt=n.clock*(C.spin||.12),on=Math.cos(zt),wt=Math.sin(zt),an=C.localStars;for(let it=0;it<We&&me<Ve;it++){const Gt=an[it*3],pn=an[it*3+1],gt=an[it*3+2];te[me*3]=C.px+Gt*on-gt*wt,te[me*3+1]=C.py+pn,te[me*3+2]=C.pz+Gt*wt+gt*on,Me[me*3]=1,Me[me*3+1]=.9,Me[me*3+2]=.7,me+=1}}}if(g.count=ae,g.visible=ae>0,ae&&(g.instanceMatrix.needsUpdate=!0,c.needsUpdate=!0,u.needsUpdate=!0,f.needsUpdate=!0,h.needsUpdate=!0),x.geometry.setDrawRange(0,de),x.geometry.attributes.position.needsUpdate=!0,x.geometry.attributes.color.needsUpdate=!0,x.visible=de>0,y.geometry.setDrawRange(0,Ee),y.geometry.attributes.position.needsUpdate=!0,y.geometry.attributes.color.needsUpdate=!0,y.visible=Ee>0,L.geometry.setDrawRange(0,ge),L.geometry.attributes.position.needsUpdate=!0,L.geometry.attributes.color.needsUpdate=!0,L.visible=ge>0,Ue.setDrawRange(0,me),Ue.attributes.position.needsUpdate=!0,Ue.attributes.color.needsUpdate=!0,ke.visible=me>0,qo(U),qo(_),pe&&pe.kind==="planet"&&oe<2){const b=pe.px-Y.position.x,C=pe.py-Y.position.y,q=pe.pz-Y.position.z;Math.hypot(b,C,q)<pe.radius*16?(m.visible=!0,m.position.set(pe.px,pe.py,pe.pz),m.scale.setScalar(pe.radius*1.16)):m.visible=!1}else m.visible=!1;ne>=0&&pe?(E.visible=!0,w.visible=!0,E.position.set(pe.px,pe.py,pe.pz),w.position.copy(E.position),E.scale.setScalar(pe.radius*.78),w.scale.setScalar(pe.radius*1.02),pe.q&&(E.quaternion.copy(pe.q),w.quaternion.copy(pe.q))):(E.visible=!1,w.visible=!1);let at=null,Et=1e12;const ot=n.cam.target.x,Kt=n.cam.target.y,sn=n.cam.target.z;for(let b=0;b<n.attractors.length;b++){const C=n.attractors[b];if(!C.alive||C.kind!=="star")continue;const q=(C.px-ot)**2+(C.py-Kt)**2+(C.pz-sn)**2;q<Et&&(Et=q,at=C)}at&&(r.position.set(at.px,at.py,at.pz),r.target.position.set(ot,Kt,sn),r.target.updateMatrixWorld(),r.color.setRGB(at.color[0],at.color[1],at.color[2]));for(const b of Object.keys(Ce))Xo(Ce[b]);const Fi=new Set;for(let b=0;b<n.bodies.length;b++){const C=n.bodies[b];C.alive&&(nr.center.set(C.px,C.py,C.pz),nr.radius=(C.vis||C.radius)*1.2,(C.kind==="planet"||C.kind==="moon")&&Ho.intersectsSphere(nr)&&se(C,Y)&&Fi.add(C.id))}const Tt=(b,C)=>{const q=Ot(n,b,C);return!q||!Fi.has(q.id)?null:q};for(const b of n.people.items){if(!b.alive||b.hidden)continue;const C=Tt(b.planet,b.pgen);if(!C)continue;const q=Math.sin(n.clock*3+b.phase)*C.surf*.05;Z(Ce.person,C,b.lx,b.ly,b.lz,C.surf*.02+q,C.surf*1.05,b.heading,b.alien?[.45,1,.55]:[1,1,1])}for(const b of n.buildings.items){if(!b.alive)continue;const C=Tt(b.planet,b.pgen);if(!C)continue;const q=[1,1.15,1.35,1.6,2.15,2.8][(b.level||1)-1]||1;b.kind==="house"&&b.scaffold>0?Z(Ce.scaffold,C,b.lx,b.ly,b.lz,.01,C.surf*q,b.yaw||0,[1,1,1]):b.kind==="museum"?Z(Ce.museum,C,b.lx,b.ly,b.lz,.01,C.surf*1.3,b.yaw||0,[1,1,1]):b.kind==="firestation"?Z(Ce.fireStation,C,b.lx,b.ly,b.lz,.01,C.surf*1.25,b.yaw||0,[1,1,1]):Z(Ce["house"+((b.level||1)-1)],C,b.lx,b.ly,b.lz,.01,C.surf*q,b.yaw||0,[1,1,1])}const Nn=["pine","round","palm","ice"];for(const b of n.nature.items){if(!b.alive)continue;const C=Tt(b.planet,b.pgen);if(!C)continue;const q=(b.lift||0)*C.surf*3.2,be=b.spin||0;if(b.type<=3){const Fe=C.surf*(.45+(b.growth||.4)*1.5);Z(Ce[Nn[b.type]],C,b.lx,b.ly,b.lz,q,Fe,(b.yaw||0)+be,[1,1,1])}else b.type===4?Z(Ce.rock,C,b.lx,b.ly,b.lz,q,C.surf*1.1,(b.yaw||0)+be,[.75,.7,.66]):b.type===5?Z(Ce.bush,C,b.lx,b.ly,b.lz,q,C.surf*.9,b.yaw||0,[1,1,1]):b.type===6?Z(Ce.flower,C,b.lx,b.ly,b.lz,q,C.surf*.7,b.yaw||0,[1,1,1]):b.type===7&&Z(Ce.volcano,C,b.lx,b.ly,b.lz,0,C.surf*1.7,b.yaw||0,[1,1,1])}const Rr=["rex","neck","tri","ptera","dog","cat","bunny"],Kr=[1.35,1.75,1.4,1.25,.85,.75,.8];for(const b of n.animals.items){if(!b.alive)continue;const C=Tt(b.planet,b.pgen);if(!C)continue;const be=(b.type===3?C.surf*(2.3+Math.sin(n.clock*2+b.i)*.3):0)+(b.lift||0)*C.surf*3;Z(Ce[Rr[b.type]||"dog"],C,b.lx,b.ly,b.lz,be,C.surf*(Kr[b.type]||1),b.heading+(b.spin||0),[1,1,1])}for(const b of n.fossils.items){if(!b.alive)continue;const C=Tt(b.planet,b.pgen);C&&Z(Ce.fossil,C,b.lx,b.ly,b.lz,.01,C.surf*1.1,b.yaw||0,[1,1,1])}for(const b of n.cars.items){if(!b.alive)continue;const C=Tt(b.planet,b.pgen),q=n.roads.items[b.road];if(!C||!q||!q.alive)continue;const be=C.surf*(b.kind===1?1.45:b.kind===2?1.25:1.05);ti(C,q.ax,q.ay,q.az,q.bx,q.by,q.bz,b.t||0,(b.lane||0)*C.surf*.25,C.surf*.35,C.surf*.15+(b.lift||0)*C.surf*2.5,Ye,et,Je),_n(et,Je,ut);const Fe=[[.3,.75,.95],[.95,.75,.2],[.35,.85,.45]];Yt(Ce.car,Ye,ut,be,Fe[b.kind]||Fe[0])}for(const b of n.motos.items){if(!b.alive)continue;const C=Tt(b.planet,b.pgen),q=n.roads.items[b.road];if(!C||!q||!q.alive)continue;ti(C,q.ax,q.ay,q.az,q.bx,q.by,q.bz,b.t||0,(b.lane||0)*C.surf*.2,C.surf*.3,C.surf*.12,Ye,et,Je),_n(et,Je,ut);const be=b.hue||0;Yt(Ce.moto,Ye,ut,C.surf*.9,[.4+be*.6,.3,.8])}for(const b of n.trucks.items){if(!b.alive)continue;const C=Tt(b.planet,b.pgen),q=n.roads.items[b.road];if(!C||!q||!q.alive)continue;ti(C,q.ax,q.ay,q.az,q.bx,q.by,q.bz,b.t||0,0,C.surf*.4,C.surf*.16,Ye,et,Je),_n(et,Je,ut);const be=Math.sin(n.clock*14)>0&&C._fires>0;Yt(Ce.truck,Ye,ut,C.surf*1.25,be?[1,.95,.4]:[.9,.15,.2])}let Oi=oe>=2?280:700,ui=oe>=2?0:280;const Bi=n.year>=500;for(const b of n.roads.items){if(!b.alive||Oi<=0)continue;const C=Tt(b.planet,b.pgen);if(!C)continue;const q=ci(b.ax,b.ay,b.az,b.bx,b.by,b.bz);let be=_t(Math.ceil(q/.34),1,8);be=Math.min(be,Oi);const Fe=C.surf*(Bi?.72:.5),Ge=Math.max(.15,C.radius*q/be);for(let Ke=0;Ke<be;Ke++){const Be=(Ke+.5)/be;ti(C,b.ax,b.ay,b.az,b.bx,b.by,b.bz,Be,0,Fe,.03,Ye,et,Je),_n(et,Je,ut),Jt.set(Fe,1,Ge),Yt(Ce.road,Ye,ut,Jt,Bi?[.45,.48,.52]:[.62,.46,.3]),Oi-=1,Bi&&ui>0&&(ti(C,b.ax,b.ay,b.az,b.bx,b.by,b.bz,Be,0,Fe,.05,Ye,et,Je),_n(et,Je,ut),Jt.set(Fe*.08,1,Ge*.92),Yt(Ce.lane,Ye,ut,Jt,[1,.9,.35]),ui-=1)}}if(n.year>=1e3){const b=new Set;for(const C of n.planes.items){if(!C.alive||b.has(C.planet))continue;const q=Tt(C.planet,C.pgen);if(!q)continue;b.add(C.planet);const be=.98,Fe=.05,Ge=.2,Ke=.98,Be=.05,Le=-.2,Nt=Math.hypot(be,Fe,Ge),We=Math.hypot(Ke,Be,Le);ti(q,be/Nt,Fe/Nt,Ge/Nt,Ke/We,Be/We,Le/We,.5,0,q.surf,.04,Ye,et,Je),_n(et,Je,ut),Jt.set(q.surf*1.4,1,q.radius*.55),Yt(Ce.runway,Ye,ut,Jt,[.35,.38,.42])}}for(const b of n.planes.items){if(!b.alive)continue;const C=Tt(b.planet,b.pgen);if(!C)continue;const q=.18,be=Math.cos(q),Fe=Math.cos(b.angle)*be,Ge=Math.sin(q),Ke=Math.sin(b.angle)*be,Be=Math.hypot(Fe,Ge,Ke)||1,Le=Math.sin(b.phase*.35)>.82,Nt=C.surf*(Le?2.2:3.8);Ln(C,Fe/Be,Ge/Be,Ke/Be,Nt,Ye,et);const We=b.angle+.08;fn.set(Math.cos(We)*be,Math.sin(q),Math.sin(We)*be).normalize(),Je.copy(fn),C.q&&Je.applyQuaternion(C.q),_n(et,Je,ut),Yt(Ce.plane,Ye,ut,C.surf*1.35,[1,.85,.3])}for(const b of n.boats.items){if(!b.alive)continue;const C=Tt(b.planet,b.pgen);if(!C)continue;const be=ne===C.id&&b.kind===3?-C.radius*.1:C.surf*(b.kind===3?.05:.12),Fe=C.surf*(b.kind===2?2.1:b.kind===1?1.6:b.kind===3?1.3:1.15),Ge=b.kind===2?Ce.cruise:b.kind===3?Ce.sub:Ce.boat;Z(Ge,C,b.lx,b.ly,b.lz,be,Fe,b.heading||0,[1,1,1])}for(const b of n.stations.items){if(!b.alive)continue;const C=Ot(n,b.planet,b.pgen);if(!C)continue;const q=C.px-Y.position.x,be=C.py-Y.position.y,Fe=C.pz-Y.position.z;if(q*q+be*be+Fe*Fe>(C.radius*40+220)**2)continue;const Ge=C.radius*2.2+1.2;Ye.set(C.px+Math.cos(b.angle)*Ge,C.py+Math.sin(b.angle)*.2*Ge,C.pz+Math.sin(b.angle)*Ge),ut.identity(),Yt(Ce.station,Ye,ut,1.35,[.85,.9,1]),Cs.copy(Ye);for(const Ke of n.astronauts.items){if(!Ke.alive||Ke.station!==b.i)continue;const Be=1.5;Ye.set(Cs.x+Math.cos(Ke.angle)*Be,Cs.y+Math.sin(Ke.angle*.7)*.4,Cs.z+Math.sin(Ke.angle)*Be),Yt(Ce.astro,Ye,ut,.42,[.85,.95,1])}}for(const b of n.moonbases.items){if(!b.alive)continue;const C=Ot(n,b.moon,b.mgen);!C||!Fi.has(C.id)||Z(Ce.moonbase,C,b.lx,b.ly,b.lz,.02,Math.max(.35,C.surf*1.4),0,[1,1,1])}for(const b of n.civRockets.items){if(!b.alive||!Lv(n,b,Ye))continue;Je.set(0,1,0);const C=Ot(n,b.to,b.tgen),q=Ot(n,b.from,b.fgen);C&&q&&Je.set(C.px-q.px,C.py-q.py,C.pz-q.pz).normalize(),et.set(0,1,0),Math.abs(Je.dot(et))>.9&&et.set(1,0,0),_n(et,Je,ut),Yt(Ce.civRocket,Ye,ut,.7,[1,.5,.45])}for(const b of n.escapes.items)b.alive&&(Ye.set(b.x,b.y,b.z),Je.set(b.vx,b.vy,b.vz),Je.lengthSq()<1e-4&&Je.set(0,1,0),Je.normalize(),et.set(0,1,0),Math.abs(Je.y)>.9&&et.set(1,0,0),_n(et,Je,ut),Yt(Ce.escape,Ye,ut,.35,[.6,.85,1]));for(const b of n.fires.items){if(!b.alive)continue;const C=Tt(b.planet,b.pgen);if(!C)continue;const q=.75+Math.sin(n.clock*8+b.i)*.2;Z(Ce.fire,C,b.lx,b.ly,b.lz,C.surf*.35,C.surf*q,0,[1,.55,.15])}for(const b of n.tornados.items){if(!b.alive)continue;const C=Tt(b.planet,b.pgen);C&&Z(Ce.tornado,C,b.lx,b.ly,b.lz,C.surf*.4,C.surf*2.4,b.age*4,[.85,.9,1])}for(const b of n.clouds.items){if(!b.alive)continue;const C=Tt(b.planet,b.pgen);if(!C)continue;Ln(C,b.lx,b.ly,b.lz,C.surf*5.5,Ye,et),ut.copy(Y.quaternion);const q=C.surf*(b.kind==="snow"?2.2:2.6);Yt(Ce.cloud,Ye,ut,q,b.kind==="snow"?[.9,.95,1]:[.85,.9,.95])}for(const b of Object.keys(Ce))qo(Ce[b]);let St=0;const fi=k.geometry.attributes.position.array,zn=k.geometry.attributes.color.array;if(oe<2)for(const b of n.clouds.items){if(!b.alive||St>380)continue;const C=Tt(b.planet,b.pgen);if(!C)continue;const q=b.kind==="snow"?6:8;for(let be=0;be<q&&St<400;be++){const Fe=(n.clock*(b.kind==="snow"?.25:.7)+be*.13)%1,Ge=Math.sin(b.i*12.3+be)*C.surf,Ke=Math.cos(b.i*4.1+be*2)*C.surf;Ln(C,b.lx,b.ly,b.lz,C.surf*(5.2-Fe*4.2),Ye,et),fi[St*3]=Ye.x+Va.set(Ge,0,Ke).x*0,fi[St*3]=Ye.x+Ge,fi[St*3+1]=Ye.y,fi[St*3+2]=Ye.z+Ke,b.kind==="snow"?(zn[St*3]=.95,zn[St*3+1]=.97,zn[St*3+2]=1):(zn[St*3]=.55,zn[St*3+1]=.75,zn[St*3+2]=1),St+=1}}k.geometry.setDrawRange(0,St),k.geometry.attributes.position.needsUpdate=!0,k.geometry.attributes.color.needsUpdate=!0,k.visible=St>0;let hi=0;const Yn=qe.attributes.position.array;for(const b of n.bolts){if(b.life<=0||hi>=4)continue;const C=hi*6;Yn[C]=b.x,Yn[C+1]=b.y,Yn[C+2]=b.z,Yn[C+3]=b.x2,Yn[C+4]=b.y2,Yn[C+5]=b.z2,hi+=1}qe.setDrawRange(0,hi*2),qe.attributes.position.needsUpdate=!0,Ie.visible=hi>0;const di=n.visualDt||0,T=oe>=2?350:oe===1?900:ie.particles;let I=0;const V=B.geometry.attributes.position.array,W=B.geometry.attributes.color.array;for(let b=0;b<ie.particles&&I<T;b++)$[b]<=0||($[b]-=di>0?di:.016,!($[b]<=0)&&(H[b*3]+=Q[b*3]*(di||.016),H[b*3+1]+=Q[b*3+1]*(di||.016),H[b*3+2]+=Q[b*3+2]*(di||.016),V[I*3]=H[b*3],V[I*3+1]=H[b*3+1],V[I*3+2]=H[b*3+2],W[I*3]=X[b*3],W[I*3+1]=X[b*3+1],W[I*3+2]=X[b*3+2],I+=1));B.geometry.setDrawRange(0,I),B.geometry.attributes.position.needsUpdate=!0,B.geometry.attributes.color.needsUpdate=!0,B.visible=I>0;let N=0;const ue=O.geometry.attributes.position.array,ye=O.geometry.attributes.color.array;for(let b=0;b<n.bodies.length&&N<24*16;b++){const C=n.bodies[b];if(!(!C.alive||C.kind!=="comet"||!C.trail))for(let q=0;q<16&&N<24*16;q++)ue[N*3]=C.trail[q*3],ue[N*3+1]=C.trail[q*3+1],ue[N*3+2]=C.trail[q*3+2],ye[N*3]=.7,ye[N*3+1]=.9,ye[N*3+2]=1,N+=1}O.geometry.setDrawRange(0,N),O.geometry.attributes.position.needsUpdate=!0,O.geometry.attributes.color.needsUpdate=!0,O.visible=N>0;const Se=n.rocket;if(Se&&Se.alive){rt.visible=!0;const b=Math.cos(Se.pitch);Je.set(Math.sin(Se.yaw)*b,Math.sin(Se.pitch),Math.cos(Se.yaw)*b),Ye.set(Se.px,Se.py,Se.pz),et.set(0,1,0),Math.abs(Je.y)>.92&&et.set(1,0,0),_n(et,Je,rt.quaternion),rt.position.copy(Ye),S.visible=!!(Se.boost||Se.fly||Se.thrust),S.scale.setScalar(Se.boost?1.8:1)}else rt.visible=!1;if(n.selection){const b=Ot(n,n.selection.id,n.selection.gen);if(!b)G.visible=!1;else{G.visible=!0,G.position.set(b.px,b.py,b.pz);const C=(b.vis||b.radius)*1.35;G.scale.setScalar(C),G.lookAt(Y.position)}}else G.visible=!1;const Re=n.fxQueue;if(Re&&Re.length){for(let b=0;b<Re.length;b++)ee(Re[b]);Re.length=0}}return{scene:t,update:De,burst:ee}}const Yo=new D,$o=new D,$c=new D,ct=new D,mt=new D,xn=new D,Mi=new D;function y_(n){const e=new hn(55,1,yg,Mg);return n.camera=e,n.cam={mode:"space",yaw:.55,pitch:.38,dist:150,target:new D,follow:null,blend:1,fromPos:new D(0,48,140),fromLook:new D,planetYaw:.4,planetPitch:.28,planetDist:16,groundYaw:0,groundPitch:.2,gLx:0,gLy:1,gLz:0,focusId:-1,focusGen:0,rideDist:4.5},e.position.set(0,52,140),e.lookAt(0,0,0),e}function Mn(n){const e=n.camera,t=n.cam;t.fromPos.copy(e.position),e.getWorldDirection(ct),t.fromLook.set(e.position.x+ct.x*12,e.position.y+ct.y*12,e.position.z+ct.z*12),t.blend=0}function M_(n){const e=Ot(n,n.cam.focusId,n.cam.focusGen);return!e||e.kind!=="planet"?null:e}function Jc(n,e,t){const i=n.cam;i.dist=_t(i.dist,Nu,Xr),i.pitch=_t(i.pitch,-1.25,1.25),Hu(i.yaw,i.pitch,ct),e.set(i.target.x+ct.x*i.dist,i.target.y+ct.y*i.dist,i.target.z+ct.z*i.dist),t.copy(i.target)}function S_(n,e,t){const i=n.cam,r=i.mode;if(r==="planet"||r==="ground"){const s=M_(n);if(!s){Jc(n,e,t);return}if(r==="planet"){const l=_t(i.planetDist,s.radius*1.45,Math.min(Xr,s.radius*50));i.planetDist=l,Hu(i.planetYaw,i.planetPitch,ct),e.set(s.px+ct.x*l,s.py+ct.y*l,s.pz+ct.z*l),t.set(s.px,s.py,s.pz);return}mt.set(i.gLx,i.gLy,i.gLz),mt.lengthSq()<1e-6&&mt.set(0,1,0),s.q&&mt.applyQuaternion(s.q),mt.normalize();const o=Math.max(.18,s.surf*.95);e.set(s.px+mt.x*(s.radius+o),s.py+mt.y*(s.radius+o),s.pz+mt.z*(s.radius+o)),xn.set(Math.cos(i.groundYaw),0,Math.sin(i.groundYaw)),xn.addScaledVector(mt,-xn.dot(mt)),xn.lengthSq()<1e-6&&xn.set(mt.z,0,-mt.x),xn.normalize();const a=i.groundPitch;t.set(e.x+xn.x*6+mt.x*Math.sin(a)*2.4,e.y+xn.y*6+mt.y*Math.sin(a)*2.4,e.z+xn.z*6+mt.z*Math.sin(a)*2.4);return}if(r==="rocket"&&n.rocket&&n.rocket.alive){const s=n.rocket,o=Math.cos(s.pitch);ct.set(Math.sin(s.yaw)*o,Math.sin(s.pitch),Math.cos(s.yaw)*o);const a=_t(i.rideDist,2.2,20);mt.set(0,1,0),Math.abs(ct.y)>.9&&mt.set(1,0,0),xn.crossVectors(mt,ct).normalize(),mt.crossVectors(ct,xn).normalize(),e.set(s.px-ct.x*a+mt.x*a*.38,s.py-ct.y*a+mt.y*a*.38,s.pz-ct.z*a+mt.z*a*.38),t.set(s.px+ct.x*6,s.py+ct.y*6,s.pz+ct.z*6);return}if(r==="ride"&&Pv(n,Mi,mt,ct)){const s=_t(i.rideDist,1.1,9);e.set(Mi.x-ct.x*s+mt.x*s*.42,Mi.y-ct.y*s+mt.y*s*.42,Mi.z-ct.z*s+mt.z*s*.42),t.set(Mi.x+ct.x*2.2,Mi.y+ct.y*2.2,Mi.z+ct.z*2.2);return}Jc(n,e,t)}function Zc(n,e){const t=n.cam,i=n.camera;if(t.follow&&(t.mode==="space"||t.mode==="rocket")){const r=Ot(n,t.follow.id,t.follow.gen);if(!r)t.follow=null;else if(t.mode==="space"){const s=1-Math.exp(-5*Math.max(.001,e));t.target.x+=(r.px-t.target.x)*s,t.target.y+=(r.py-t.target.y)*s,t.target.z+=(r.pz-t.target.z)*s}}if(S_(n,Yo,$o),t.blend<1){t.blend=Math.min(1,t.blend+e/.75);const r=t.blend*t.blend*(3-2*t.blend);i.position.lerpVectors(t.fromPos,Yo,r),$c.lerpVectors(t.fromLook,$o,r),i.lookAt($c)}else i.position.copy(Yo),i.lookAt($o);i.updateMatrixWorld()}function b_(n){Mn(n);const e=n.cam;e.mode="space",e.follow=null;let t=0,i=0,r=0,s=0;for(let a=0;a<n.bodies.length;a++){const l=n.bodies[a];!l.alive||l.kind==="nebula"||(i+=l.px,r+=l.py,s+=l.pz,t+=1)}if(!t){e.target.set(0,0,0),e.dist=700;return}i/=t,r/=t,s/=t;let o=24;for(let a=0;a<n.bodies.length;a++){const l=n.bodies[a];if(!l.alive)continue;const c=Math.hypot(l.px-i,l.py-r,l.pz-s)+(l.vis||l.radius||1);c>o&&(o=c)}e.target.set(i,r,s),e.dist=_t(o*2.2,40,Xr)}function Kc(n){Mn(n);const e=n.cam;e.mode="space",e.follow=null,n.ride=null,e.target.set(0,0,0),e.dist=150,e.yaw=.55,e.pitch=.38}function E_(n,e){const t=n.canvas,i=new Map;let r=!1;const s={d:0,x:0,y:0};t.addEventListener("pointerdown",a=>{var l;a.button!==void 0&&a.button!==0||((l=t.setPointerCapture)==null||l.call(t,a.pointerId),i.set(a.pointerId,{x:a.clientX,y:a.clientY,ox:a.clientX,oy:a.clientY,t:performance.now()}),a.preventDefault())}),t.addEventListener("pointermove",a=>{const l=i.get(a.pointerId);if(!l)return;const c=a.clientX-l.x,u=a.clientY-l.y;if(l.x=a.clientX,l.y=a.clientY,i.size>=2){r=!0;const h=[...i.values()],d=Math.hypot(h[0].x-h[1].x,h[0].y-h[1].y),g=(h[0].x+h[1].x)/2,v=(h[0].y+h[1].y)/2;s.d>0&&(e.zoom(s.d/Math.max(12,d)),e.pan(g-s.x,v-s.y)),s.d=d,s.x=g,s.y=v;return}if(r)return;const f=n.cam.mode;f==="rocket"?e.steer(c,u):f==="ride"?e.rideSteer(u):n.tool&&n.phase==="play"||e.orbit(c,u)});const o=a=>{const l=i.get(a.pointerId);if(i.delete(a.pointerId),!l||(i.size<2&&(s.d=0),i.size>0))return;const c=Math.hypot(l.x-l.ox,l.y-l.oy),u=Math.max(.016,(performance.now()-l.t)/1e3);!r&&n.phase==="void"&&c<22?e.bang():!r&&n.tool&&n.phase==="play"?e.place(l.x,l.y,l.x-l.ox,l.y-l.oy,u,c>18):!r&&c<16&&n.phase==="play"&&e.tap(l.x,l.y),r=!1};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("contextmenu",a=>a.preventDefault())}function T_(n){const e=Math.max(1,Math.floor(n));return String(e).replace(/\B(?=(\d{3})+(?!\d))/g,",")}function w_(n,e){const t=n.uiRoot;t.innerHTML=`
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
  `;const i=[["star","⭐","Star"],["planet","🪐","Planet"],["moon","🌙","Moon"],["asteroid","🪨","Rock"],["comet","☄️","Comet"],["nebula","☁️","Cloud"],["galaxy","🌀","Galaxy"],["blackhole","🟣","Hole"],["people","🧒","People"],["nature","🌳","Nature"],["animals","🦕","Animals"],["weather","🌪️","Weather"],["meteor","💫","Meteor"],["rocket","🚀","Ship"]],r=t.querySelector("#palette");for(const[E,M,U]of i){const P=document.createElement("button");P.type="button",P.id=`btn-${E}`,P.innerHTML=`<strong>${M}</strong><span>${U}</span>`,P.addEventListener("click",()=>e.tool(E)),r.appendChild(P)}const s=t.querySelector("#sub"),o={star:[["Red",0],["Sun",1],["Blue",2]],planet:[["Rocky",0],["Ocean",1],["Gas",2],["Ice",3]],nature:[["Pine",0],["Leafy",1],["Palm",2],["Ice",3],["Rock",4],["Bush",5],["Flower",6],["Volcano",7]],animals:[["Rex",0],["Neck",1],["Tri",2],["Flyer",3],["Dog",4],["Cat",5],["Bun",6]]};function a(E,M){let U=0;const P=A=>{A.preventDefault(),M(),U=setInterval(M,140)},_=()=>clearInterval(U);E.addEventListener("pointerdown",P),E.addEventListener("pointerup",_),E.addEventListener("pointerleave",_),E.addEventListener("pointercancel",_)}t.querySelector("#btn-start").onclick=()=>e.start(),t.querySelector("#btn-continue").onclick=()=>e.continue(),t.querySelector("#btn-pause").onclick=()=>e.time("pause"),t.querySelector("#btn-slow").onclick=()=>e.time("slow"),t.querySelector("#btn-play").onclick=()=>e.time("normal"),t.querySelector("#btn-fast").onclick=()=>e.time("fast"),t.querySelector("#speeds").onclick=E=>{const M=E.target.closest("button");M&&e.yearSpeed(+M.dataset.speed)},t.querySelector("#btn-mute").onclick=()=>e.mute(),t.querySelector("#btn-save").onclick=()=>e.save(),t.querySelector("#btn-load").onclick=()=>e.load(),t.querySelector("#btn-cam").onclick=()=>e.cycleCam(),t.querySelector("#btn-follow").onclick=()=>e.follow(),t.querySelector("#btn-home").onclick=()=>e.home(),t.querySelector("#btn-all").onclick=()=>e.zoomAll(),t.querySelector("#btn-rocket").onclick=()=>e.rocket(),t.querySelector("#btn-fly").onclick=()=>e.fly();const l=t.querySelector("#btn-boost");l.addEventListener("pointerdown",E=>{E.preventDefault(),e.boost(!0)}),l.addEventListener("pointerup",()=>e.boost(!1)),l.addEventListener("pointerleave",()=>e.boost(!1)),l.addEventListener("pointercancel",()=>e.boost(!1)),t.querySelector("#btn-hop").onclick=()=>e.hop(),t.querySelector("#btn-smash").onclick=()=>e.smash(),t.querySelector("#btn-new").onclick=()=>e.reset();const c=t.querySelector("#minimap");c.addEventListener("pointerdown",E=>{const M=c.getBoundingClientRect(),U=(E.clientX-M.left)/M.width,P=(E.clientY-M.top)/M.height;e.mapJump((U-.5)*2*Bo,(P-.5)*2*Bo)});const u=[],f=[],h=c.getContext("2d"),d=new D;let g=0;function v(E){s.innerHTML="";const M=o[E];if(!M){s.hidden=!0,n.sub=null;return}n.sub=E,s.hidden=!1;for(const[U,P]of M){const _=document.createElement("button");_.type="button",_.textContent=U,E==="nature"||E==="animals"?a(_,()=>e.spawnSub(E,P)):_.onclick=()=>e.arm(E,P),s.appendChild(_)}}function m(){const E=document.body;E.dataset.phase=n.phase,t.querySelector("#lobby").hidden=n.phase!=="lobby";const M=t.querySelector("#btn-continue");M.hidden=!n.hasSave,t.querySelector("#year-label").textContent=`Year ${T_(n.year)}  ·  ${n.yearSpeed}×`,t.querySelectorAll("#speeds button").forEach(j=>{j.classList.toggle("on",+j.dataset.speed===n.yearSpeed)}),Object.entries({pause:"btn-pause",slow:"btn-slow",normal:"btn-play",fast:"btn-fast"}).forEach(([j,fe])=>{t.querySelector("#"+fe).classList.toggle("on",n.timeMode===j)}),t.querySelector("#counters").innerHTML=`<b>⭐ ${n.made.stars}</b><b>🪐 ${n.made.planets}</b><b>🌌 ${n.made.galaxies}</b>`;const P=t.querySelector("#btn-mute");P.innerHTML=n.audioMuted?"<strong>🔇</strong><span>Muted</span>":"<strong>🔊</strong><span>Sound</span>";const _={space:"Space",planet:"Planet",ground:"Ground",rocket:"Rocket",ride:"Ride"},A={space:"🌌",planet:"🪐",ground:"🧍",rocket:"🚀",ride:"🏍️"},x=t.querySelector("#btn-cam");x.innerHTML=`<strong>${A[n.cam.mode]||"🌌"}</strong><span>${_[n.cam.mode]||"Space"}</span>`,t.querySelector("#btn-follow").classList.toggle("on",!!n.cam.follow),t.querySelector("#btn-fly").classList.toggle("on",!!(n.rocket&&n.rocket.fly)),t.querySelector("#btn-hop").hidden=n.cam.mode!=="ride",t.querySelector("#ride-flag").hidden=n.cam.mode!=="ride",t.querySelectorAll(".palette button").forEach(j=>{const fe=j.id.replace("btn-",""),he=n.tool&&n.tool.type===fe;j.classList.toggle("on",!!he||n.sub===fe)}),n.sub!==n._shownSub&&(n._shownSub=n.sub,n.sub&&o[n.sub]?v(n.sub):s.hidden=!0);const y=t.querySelector("#hint");if(n.hintT>0){y.hidden=!1;const j=n.hint.includes("Look at a planet")?'<div class="arrow">⬇️</div>':"";y.innerHTML=`${j}${n.hint}`}else y.hidden=!0;const L=t.querySelector("#banner");!n.bannerCur&&n.bannerQ.length&&(n.bannerCur=n.bannerQ.shift(),n.bannerT=0),n.bannerCur?(n.bannerT+=n.realDt||0,L.hidden=!1,L.textContent=n.bannerCur,n.bannerT>3.3&&(n.bannerCur=null,L.hidden=!0)):L.hidden=!0;const O=t.querySelector("#flash");O.style.opacity=String(Math.max(0,n.flash||0));const B=t.querySelector("#labels"),k=t.querySelector("#pops"),$=n.camera,H=n.canvas.clientWidth||1,Q=n.canvas.clientHeight||1,X=(j,fe,he,ze)=>{if(d.set(fe,he,ze).project($),d.z>1){j.style.display="none";return}j.style.display="block",j.style.left=`${(d.x*.5+.5)*H}px`,j.style.top=`${(-d.y*.5+.5)*Q}px`};for(;u.length<n.labels.length;){const j=document.createElement("div");B.appendChild(j),u.push(j)}u.forEach((j,fe)=>{const he=n.labels[fe];if(!he){j.style.display="none";return}j.textContent=he.text,X(j,he.x,he.y,he.z)});for(let j=n.pops.length-1;j>=0;j--)n.pops[j].life-=n.realDt||0,n.pops[j].life<=0&&n.pops.splice(j,1);for(;f.length<6;){const j=document.createElement("div");k.appendChild(j),f.push(j)}f.forEach((j,fe)=>{const he=n.pops[fe];if(!he){j.style.display="none";return}j.textContent=he.text,X(j,he.x,he.y,he.z)}),g+=1,g&1||p()}function p(){h.clearRect(0,0,150,150),h.fillStyle="#0c1028",h.fillRect(0,0,150,150);const E=Bo;for(let P=0;P<n.bodies.length;P++){const _=n.bodies[P];if(!_.alive||_.kind!=="star"&&_.kind!=="planet"&&_.kind!=="galaxy"&&_.kind!=="blackhole")continue;const A=_.px/E*60+75,x=_.pz/E*60+75;h.fillStyle=_.kind==="star"?"#ffd15c":_.kind==="galaxy"?"#d7b3ff":_.kind==="blackhole"?"#c084fc":"#7ad7ff",h.fillRect(A,x,_.kind==="galaxy"?4:3,_.kind==="galaxy"?4:3)}const M=n.cam.target.x/E*60+75,U=n.cam.target.z/E*60+75;h.strokeStyle="#ffffff",h.strokeRect(M-4,U-4,8,8)}const w={update:m,showSub:v};return n._ui=w,w}const ir=new xg,rr=new Pe,Ft=new D,sr=new D,or=new D;function ar(n,e){const t=String(e&&e.stack||e);n.errors.length<40&&n.errors.push(t),console.error(t)}function A_(n,e){const t={phase:"lobby",played:!1,year:1,yearSpeed:1,timeMode:"normal",timeScale:1,realDt:0,visualDt:0,civDt:0,milestones:{fire:!1,cars:!1,moto:!1,cruise:!1,planes:!1,subs:!1,rockets:!1},made:{stars:0,planets:0,galaxies:0},rocket:{alive:!1,px:0,py:0,pz:40,vx:0,vy:0,vz:0,yaw:0,pitch:0,fly:!1,boost:!1,thrust:!1},tool:null,sub:null,selection:null,ride:null,quality:{level:0,fps:60,lowTimer:0,dpr:1},errors:[],frames:0,resizeCount:0,collisionCount:0,exploded:!1,injectError:!1,contextLost:!1,hint:"",hintT:0,labels:[],pops:[],fxQueue:[],flash:0,bannerQ:[],bannerLog:[],bannerCur:null,bannerT:0,audioMuted:!1,hasSave:!1,clock:0,sysMs:{},last:0,primed:!1,saveT:0,galaxyPointsUsed:0,canvas:n,uiRoot:e};t.say=_=>{t.bannerQ.push(_),t.bannerLog.push(_)},t.hintTo=_=>{t.hint=_,t.hintT=2.6},t.audio=Tg(),Ag(t),Zg(t);let i;try{i=new J0({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",logarithmicDepthBuffer:!0,stencil:!1})}catch(_){ar(t,_)}i&&(i.setClearColor(460314,1),i.outputColorSpace=Xt,i.toneMapping=Qc,i.toneMappingExposure=1.08,i.setPixelRatio(1),i.setSize(n.clientWidth||800,n.clientHeight||600,!1));const r=i?x_(t):null,s=y_(t);t.hasSave=!!localStorage.getItem(ws);const o={start(){t.audio.ensure(),t.audio.resume(),g(!1),t.phase="void"},continue(){t.audio.ensure(),m()&&(t.phase="play",t.played=!0)},bang(){t.played||(Wg(t),t.phase="play",t.played=!0)},tool(_){if(t.audio.ensure(),_==="people")return Oc(t,3);if(_==="weather")return Gc(t,"mix");if(_==="meteor")return Vc(t);if(_==="rocket")return o.rocket();if(_==="moon"||_==="asteroid"||_==="comet"||_==="nebula"||_==="galaxy"||_==="blackhole"){t.sub=null,t.tool=t.tool&&t.tool.type===_?null:{type:_,variant:0};return}t.sub===_?(t.sub=null,t.tool=null):(t.sub=_,t.tool=null)},arm(_,A){t.tool={type:_==="star"?"star":"planet",variant:A},t.audio.tap()},spawnSub(_,A){_==="nature"?Bc(t,A):kc(t,A)},time(_){t.timeMode=_},yearSpeed(_){(_===1||_===10||_===100||_===1e3)&&(t.yearSpeed=_)},mute(){t.audioMuted=t.audio.toggle()},save(){v(),t.hintTo("Saved!")},load(){m()?t.hintTo("Loaded!"):t.hintTo("No universe saved")},cycleCam(){w()},follow(){if(!t.selection){t.hintTo("Tap something!");return}t.cam.follow=t.selection,(t.cam.mode==="ground"||t.cam.mode==="ride")&&(Mn(t),t.cam.mode="space")},home(){Kc(t)},zoomAll(){b_(t)},rocket(){t.rocket.alive||E(),Mn(t),t.cam.mode="rocket",t.rocket.fly=!0},fly(){t.rocket.alive||o.rocket(),t.rocket.fly=!t.rocket.fly},boost(_){_&&!t.rocket.alive&&o.rocket(),t.rocket.boost=!!_,_&&(t.audio.whoosh(),t.cam.mode!=="rocket"&&(Mn(t),t.cam.mode="rocket"))},hop(){Mn(t),t.cam.mode="space",t.ride=null},smash(){Uc(t)},reset(){g(!0),t.phase="void"},mapJump(_,A){Mn(t),t.cam.mode="space",t.cam.target.set(_,0,A),t.cam.dist<500&&(t.cam.dist=900)},orbit(_,A){const x=t.cam;x.mode==="planet"?(x.planetYaw-=_*.005,x.planetPitch=_t(x.planetPitch-A*.005,-1.15,1.15)):x.mode==="ground"?(x.groundYaw-=_*.006,x.groundPitch=_t(x.groundPitch-A*.004,-.35,.85)):(x.yaw-=_*.005,x.pitch=_t(x.pitch-A*.005,-1.2,1.2))},zoom(_){const A=t.cam;if(A.mode==="planet"){const x=p(),y=x?x.radius*1.45:2;A.planetDist=_t(A.planetDist*_,y,Xr)}else A.mode==="rocket"||A.mode==="ride"?A.rideDist=_t(A.rideDist*_,1.2,24):A.dist=_t(A.dist*_,Nu,Xr)},pan(_,A){const x=t.camera,y=Math.max(4,t.cam.dist),L=n.getBoundingClientRect(),O=2*Math.tan(x.fov*Math.PI/180/2)*y/Math.max(1,L.height);sr.setFromMatrixColumn(x.matrix,0),or.setFromMatrixColumn(x.matrix,1),t.cam.target.addScaledVector(sr,-_*O),t.cam.target.addScaledVector(or,A*O)},steer(_,A){const x=t.rocket;x.yaw-=_*.004,x.pitch=_t(x.pitch-A*.004,-1.15,1.15)},rideSteer(_){const A=t.ride;if(!A)return;const x=t.motos.items[A.i];!x||!x.alive||(x.speed=_t((x.speed||1)-_*.02,.35,3.2))},place(_,A,x,y,L,O){M(_,A,x,y,L,O)},tap(_,A){const x=Rv(t,_,A);if(x){t.ride={i:x.i,gen:x.gen},Mn(t),t.cam.mode="ride",t.audio.tap();return}const y=U(_,A);t.selection=y?{id:y.id,gen:y.gen}:null}};w_(t,o),E_(t,o),n.addEventListener("webglcontextlost",_=>{_.preventDefault(),t.contextLost=!0},!1),n.addEventListener("webglcontextrestored",()=>{t.contextLost=!1},!1);let a={w:0,h:0,d:0};function l(){const _=n.clientWidth|0,A=n.clientHeight|0,x=Tc(navigator.userAgent,navigator.platform,navigator.maxTouchPoints||0,window.devicePixelRatio||1,t.quality.level);t.quality.dpr=x,!(_===a.w&&A===a.h&&Math.abs(x-a.d)<.001)&&(_<2||A<2||!i||(a={w:_,h:A,d:x},i.setPixelRatio(x),i.setSize(_,A,!1),s.aspect=_/Math.max(1,A),s.updateProjectionMatrix(),t.resizeCount+=1))}function c(_){const A=t.quality;_>1e-4&&_<.12&&(A.fps=A.fps*.9+1/_*.1),!(t.frames<90)&&(A.fps<40?A.lowTimer+=_:A.lowTimer=Math.max(0,A.lowTimer-_*.5),A.lowTimer>3&&A.level<2&&(A.level+=1,A.lowTimer=0))}function u(_){t.frames+=1,t.primed?(t.realDt=Math.min(.05,Math.max(0,(_-t.last)/1e3)),t.last=_):(t.primed=!0,t.last=_,t.realDt=1/60);const A=bg[t.timeMode]??1;t.timeScale=A,t.visualDt=t.realDt*A,t.civDt=t.visualDt*t.yearSpeed,t.clock+=t.visualDt,t.hintT=Math.max(0,t.hintT-t.realDt),t.flash=Math.max(0,(t.flash||0)-t.realDt*1.4);const x=(y,L)=>{const O=performance.now();try{L()}catch(k){ar(t,k)}const B=performance.now()-O;t.sysMs[y]=t.sysMs[y]?t.sysMs[y]*.85+B*.15:B};x("resize",()=>l()),x("quality",()=>c(t.realDt)),x("physics",()=>{let y=t.visualDt,L=0;for(;y>1e-5&&L<3;){const O=Math.min(.03333333333333333,y);zg(t,O),y-=O,L+=1}}),x("collide",()=>Vg(t)),x("civ",()=>{t.phase==="play"&&tv(t)}),x("camera",()=>Zc(t,t.realDt)),x("world",()=>{r&&r.update(s)}),x("ui",()=>h()),x("render",()=>{i&&r&&!t.contextLost&&i.render(r.scene,s)});try{t.saveT+=t.realDt,t.phase==="play"&&t.played&&t.saveT>8&&(t.saveT=0,v())}catch(y){ar(t,y)}}let f=null;function h(){f&&f.update()}function d(_){requestAnimationFrame(d);try{u(_)}catch(A){ar(t,A)}}function g(_){if(ka(t),Ga(t),t.year=1,t.milestones={fire:!1,cars:!1,moto:!1,cruise:!1,planes:!1,subs:!1,rockets:!1},t.made={stars:0,planets:0,galaxies:0},t.galaxyPointsUsed=0,t.played=!1,t.rocket.alive=!1,t.rocket.fly=!1,t.rocket.boost=!1,t.selection=null,t.ride=null,t.tool=null,t.sub=null,t.collisionCount=0,t.cam.follow=null,_){try{localStorage.removeItem(ws)}catch{}t.hasSave=!1}Kc(t)}function v(){try{const _=t.rocket,A={v:1,year:t.year,yearSpeed:t.yearSpeed,timeMode:t.timeMode,milestones:t.milestones,made:t.made,bodies:Xg(t),civ:Av(t),rocket:_.alive?{px:_.px,py:_.py,pz:_.pz,vx:_.vx,vy:_.vy,vz:_.vz,yaw:_.yaw,pitch:_.pitch}:null};return localStorage.setItem(ws,JSON.stringify(A)),t.hasSave=!0,!0}catch(_){return ar(t,_),!1}}function m(){try{const _=localStorage.getItem(ws);if(!_)return!1;const A=JSON.parse(_);return!A||A.v!==1?!1:(ka(t),Ga(t),t.made={stars:0,planets:0,galaxies:0},t.galaxyPointsUsed=0,qg(t,A.bodies),A.made&&(t.made={stars:A.made.stars|0,planets:A.made.planets|0,galaxies:A.made.galaxies|0}),Cv(t,A.civ),t.year=A.year||1,t.yearSpeed=[1,10,100,1e3].includes(A.yearSpeed)?A.yearSpeed:1,t.timeMode=A.timeMode||"normal",t.milestones=Object.assign({fire:!1,cars:!1,moto:!1,cruise:!1,planes:!1,subs:!1,rockets:!1},A.milestones||{}),A.rocket?(Object.assign(t.rocket,A.rocket),t.rocket.alive=!0):t.rocket.alive=!1,t.phase="play",t.played=!0,t.hasSave=!0,!0)}catch(_){return ar(t,_),!1}}function p(){const _=t.bodies[t.cam.focusId];return!_||!_.alive||_.gen!==t.cam.focusGen||_.kind!=="planet"?null:_}function w(){const _=["space","planet","ground","rocket"];if(t.cam.mode==="ride"){Mn(t),t.cam.mode="space",t.ride=null;return}const A=Math.max(0,_.indexOf(t.cam.mode)),x=_[(A+1)%_.length];if(x==="planet"||x==="ground"){const y=t.selection&&t.bodies[t.selection.id],L=y&&y.alive&&y.kind==="planet"&&y.gen===t.selection.gen?y:Ui(t);if(!L){t.hintTo("Look at a planet!");return}if(t.cam.focusId=L.id,t.cam.focusGen=L.gen,x==="planet"&&(t.cam.planetDist=L.radius*4.2),x==="ground"){Ft.set(s.position.x-L.px,s.position.y-L.py,s.position.z-L.pz);const O=L.q.clone().invert();Ft.applyQuaternion(O).normalize(),t.cam.gLx=Ft.x,t.cam.gLy=Ft.y,t.cam.gLz=Ft.z,t.cam.groundYaw=0,t.cam.groundPitch=.22}}x==="rocket"&&!t.rocket.alive&&E(),Mn(t),t.cam.mode=x}function E(){s.getWorldDirection(Ft);const _=t.rocket;_.alive=!0,_.px=s.position.x+Ft.x*8,_.py=s.position.y+Ft.y*8,_.pz=s.position.z+Ft.z*8,_.vx=0,_.vy=0,_.vz=0,_.pitch=Math.asin(_t(Ft.y,-1,1)),_.yaw=Math.atan2(Ft.x,Ft.z),_.fly=!0}function M(_,A,x,y,L,O){const B=t.tool;if(!B||t.phase!=="play")return;const k=n.getBoundingClientRect();rr.x=(_-k.left)/k.width*2-1,rr.y=-((A-k.top)/k.height)*2+1,ir.setFromCamera(rr,s);const $=ir.ray.origin,H=ir.ray.direction;let Q=$.x+H.x*_t(t.cam.dist*.48,6,4e3),X=$.y+H.y*_t(t.cam.dist*.48,6,4e3),j=$.z+H.z*_t(t.cam.dist*.48,6,4e3),fe=null;if(B.type==="moon"){let re=null,we=1e9;for(const ce of t.bodies){if(!ce.alive||ce.kind!=="planet")continue;const Ae=$.x-ce.px,Ue=$.y-ce.py,ke=$.z-ce.pz,Ce=Ae*H.x+Ue*H.y+ke*H.z,_e=Ae*Ae+Ue*Ue+ke*ke-ce.radius*ce.radius,ht=Ce*Ce-_e;if(ht<0)continue;const F=-Ce-Math.sqrt(ht);F>0&&F<we&&(we=F,re=ce)}if(re){fe=re;const ce=H.x,Ae=H.y,Ue=H.z;Q=re.px+ce*(re.radius+3.2),X=re.py+Ae*(re.radius+3.2),j=re.pz+Ue*(re.radius+3.2)}}let he=0,ze=0,Qe=0;if(O){const re=_t(t.cam.dist*.48,6,4e3),we=2*Math.tan(s.fov*Math.PI/180/2)*re/Math.max(1,k.height);sr.setFromMatrixColumn(s.matrix,0),or.setFromMatrixColumn(s.matrix,1);const ce=we/Math.max(.05,L);he=(-x*sr.x+-y*or.x)*ce,ze=(-x*sr.y+-y*or.y)*ce,Qe=(-x*sr.z+-y*or.z)*ce;const Ae=Math.hypot(he,ze,Qe);Ae>70&&(he*=70/Ae,ze*=70/Ae,Qe*=70/Ae)}const K=mr(t,{kind:B.type,variant:B.variant|0,x:Q,y:X,z:j,vx:he,vy:ze,vz:Qe,orbit:!O,keepVel:!!O,seedLife:!0});K?(t.audio.tap(),fe&&!O&&(K.parent=fe.id,K.parentGen=fe.gen)):t.hintTo("The universe is full!")}function U(_,A){const x=n.getBoundingClientRect();rr.x=(_-x.left)/x.width*2-1,rr.y=-((A-x.top)/x.height)*2+1,ir.setFromCamera(rr,s);const y=ir.ray.origin,L=ir.ray.direction;let O=null,B=1e9;for(const k of t.bodies){if(!k.alive||k.kind==="nebula")continue;const $=y.x-k.px,H=y.y-k.py,Q=y.z-k.pz,X=$*L.x+H*L.y+Q*L.z,j=(k.vis||k.radius)*(k.kind==="galaxy"?.4:1),fe=$*$+H*H+Q*Q-j*j,he=X*X-fe;if(he<0)continue;const ze=-X-Math.sqrt(he);ze>0&&ze<B&&(B=ze,O=k)}return O}const P={get frames(){return t.frames},get year(){return t.year},get errors(){return t.errors.slice()},chooseDpr:Tc,breakOnce(){t.injectError=!0},start(){o.start()},bang(){o.bang()},spawn(_,A,x,y,L,O=0,B=0,k=0,$={}){const H=mr(t,{kind:_,variant:A,x,y,z:L,vx:O,vy:B,vz:k,orbit:!!$.orbit,seedLife:$.seedLife!==!1&&!!$.orbit});return H?H.id:-1},spawnPeople(){return Oc(t,3)},spawnNature(_){return Bc(t,_)},spawnAnimal(_){return kc(t,_)},weather(_){return Gc(t,_||"mix")},meteor(){return Vc(t)},setYearSpeed(_){o.yearSpeed(_)},setYear(_){t.year=_},setTime(_){t.timeMode=_},lookAt(_,A,x,y){t.cam.target.set(_,A,x),y&&(t.cam.dist=y),t.cam.mode="space",t.cam.blend=1,Zc(t,.016)},cameraMode(_){if(_==="planet"||_==="ground"){const A=Ui(t);if(A&&(t.cam.focusId=A.id,t.cam.focusGen=A.gen,_==="planet"&&(t.cam.planetDist=A.radius*4),_==="ground")){Ft.set(s.position.x-A.px,s.position.y-A.py,s.position.z-A.pz).normalize();const x=A.q.clone().invert();Ft.applyQuaternion(x).normalize(),t.cam.gLx=Ft.x,t.cam.gLy=Ft.y,t.cam.gLz=Ft.z}}Mn(t),t.cam.mode=_},smash(){Uc(t)},save(){return v()},load(){return m()},snapshot(){const _=k=>k?k.items.reduce(($,H)=>$+(H.alive?1:0),0):0;let A=!0,x=0,y=1;for(const k of t.bodies)k.alive&&((!Number.isFinite(k.px)||!Number.isFinite(k.vx))&&(A=!1),x=Math.max(x,Math.hypot(k.vx,k.vy,k.vz)));for(const k of t.buildings.items)k.alive&&k.kind==="house"&&(y=Math.max(y,k.level||1));let L=0,O=0;for(const k of t.nature.items)k.alive&&(k.type<=3?L+=1:k.type===4&&(O+=1));const B=document.getElementById("banner");return{frames:t.frames,year:t.year,yearSpeed:t.yearSpeed,timeMode:t.timeMode,phase:t.phase,errors:t.errors.slice(),exploded:t.exploded,collisions:t.collisionCount,resizeCount:t.resizeCount,dpr:t.quality.dpr,quality:t.quality.level,bodies:t.bodies.reduce((k,$)=>k+($.alive?1:0),0),people:_(t.people),buildings:_(t.buildings),trees:L,rocks:O,animals:_(t.animals),fossils:_(t.fossils),roads:_(t.roads),cars:_(t.cars),motos:_(t.motos),trucks:_(t.trucks),fires:_(t.fires),planes:_(t.planes),boats:_(t.boats),stations:_(t.stations),moonbases:_(t.moonbases),astronauts:_(t.astronauts),tornados:_(t.tornados),clouds:_(t.clouds),finite:A,maxSpeed:x,maxLevel:y,camMode:t.cam.mode,bannerText:B&&!B.hidden?B.textContent:"",bannerLog:t.bannerLog.slice(),queue:t.bannerQ.length,made:{...t.made},sysMs:{...t.sysMs}}}};return f=t._ui,f||(f={update(){document.body.dataset.phase=t.phase;const _=document.getElementById("year-label");_&&(_.textContent=`Year ${Math.floor(t.year)}  ·  ${t.yearSpeed}×`);const A=document.getElementById("banner");A&&(!t.bannerCur&&t.bannerQ.length&&(t.bannerCur=t.bannerQ.shift(),t.bannerT=0),t.bannerCur&&(t.bannerT+=t.realDt||0,A.hidden=!1,A.textContent=t.bannerCur,t.bannerT>3.3&&(t.bannerCur=null,A.hidden=!0)));const x=document.getElementById("flash");x&&(x.style.opacity=String(Math.max(0,t.flash||0)))}}),requestAnimationFrame(d),t.api=P,{api:P,state:t}}const C_=document.getElementById("view"),R_=document.getElementById("ui");document.addEventListener("gesturestart",n=>n.preventDefault(),{passive:!1});document.addEventListener("gesturechange",n=>n.preventDefault(),{passive:!1});document.addEventListener("touchmove",n=>{n.target.closest&&n.target.closest(".scroll")||n.preventDefault()},{passive:!1});const P_=A_(C_,R_);window.__GAME__=P_.api;"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
