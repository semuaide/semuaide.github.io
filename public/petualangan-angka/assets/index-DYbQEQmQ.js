(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=e(a);fetch(a.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Oo="170",zu=0,_l=1,Hu=2,Lc=1,Ic=2,Tn=3,$n=0,qe=1,Ie=2,Kn=0,qi=1,je=2,vl=3,xl=4,Vu=5,pi=100,Gu=101,Wu=102,Xu=103,ju=104,qu=200,Yu=201,Ku=202,Ju=203,Br=204,zr=205,Zu=206,$u=207,Qu=208,th=209,eh=210,nh=211,ih=212,ah=213,sh=214,Hr=0,Vr=1,Gr=2,Zi=3,Wr=4,Xr=5,jr=6,qr=7,Dc=0,rh=1,oh=2,Jn=0,lh=1,ch=2,uh=3,Uc=4,hh=5,dh=6,fh=7,Nc=300,$i=301,Qi=302,Yr=303,Kr=304,Hs=306,Jr=1e3,gi=1001,Zr=1002,hn=1003,ph=1004,Ga=1005,gn=1006,Ks=1007,_i=1008,Un=1009,Fc=1010,Oc=1011,Ea=1012,Bo=1013,vi=1014,Rn=1015,Na=1016,zo=1017,Ho=1018,ta=1020,Bc=35902,zc=1021,Hc=1022,cn=1023,Vc=1024,Gc=1025,Yi=1026,ea=1027,Wc=1028,Vo=1029,Xc=1030,Go=1031,Wo=1033,bs=33776,Ss=33777,ws=33778,Es=33779,$r=35840,Qr=35841,to=35842,eo=35843,no=36196,io=37492,ao=37496,so=37808,ro=37809,oo=37810,lo=37811,co=37812,uo=37813,ho=37814,fo=37815,po=37816,mo=37817,go=37818,_o=37819,vo=37820,xo=37821,Ts=36492,yo=36494,Mo=36495,jc=36283,bo=36284,So=36285,wo=36286,mh=3200,gh=3201,qc=0,_h=1,Xn="",De="srgb",aa="srgb-linear",Vs="linear",ce="srgb",Si=7680,yl=519,vh=512,xh=513,yh=514,Yc=515,Mh=516,bh=517,Sh=518,wh=519,Eo=35044,Ml="300 es",Cn=2e3,Ps=2001;class sa{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const a=this._listeners[t];if(a!==void 0){const s=a.indexOf(e);s!==-1&&a.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const a=n.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Js=Math.PI/180,To=180/Math.PI;function kn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function Eh(i,t){return(i%t+t)%t}function Zs(i,t,e){return(1-e)*i+e*t}function mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6],this.y=a[1]*e+a[4]*n+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),a=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*a+t.x,this.y=s*a+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(t,e,n,a,s,r,o,l,c){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,a,s,r,o,l,c)}set(t,e,n,a,s,r,o,l,c){const u=this.elements;return u[0]=t,u[1]=a,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,a=e.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],p=n[2],m=n[5],g=n[8],_=a[0],f=a[3],d=a[6],y=a[1],x=a[4],v=a[7],L=a[2],T=a[5],C=a[8];return s[0]=r*_+o*y+l*L,s[3]=r*f+o*x+l*T,s[6]=r*d+o*v+l*C,s[1]=c*_+u*y+h*L,s[4]=c*f+u*x+h*T,s[7]=c*d+u*v+h*C,s[2]=p*_+m*y+g*L,s[5]=p*f+m*x+g*T,s[8]=p*d+m*v+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*o*c-n*s*u+n*o*l+a*s*c-a*r*l}invert(){const t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*r-o*c,p=o*l-u*s,m=c*s-r*l,g=e*h+n*p+a*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(a*c-u*n)*_,t[2]=(o*n-a*r)*_,t[3]=p*_,t[4]=(u*e-a*l)*_,t[5]=(a*s-o*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-a*c,a*l,-a*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply($s.makeScale(t,e)),this}rotate(t){return this.premultiply($s.makeRotation(-t)),this}translate(t,e){return this.premultiply($s.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let a=0;a<9;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $s=new Vt;function Kc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Th(){const i=ks("canvas");return i.style.display="block",i}const bl={};function xa(i){i in bl||(bl[i]=!0,console.warn(i))}function Ah(i,t,e){return new Promise(function(n,a){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Rh(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ch(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Qt={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(i.r=Ln(i.r),i.g=Ln(i.g),i.b=Ln(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xn?Vs:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ln(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Sl=[.64,.33,.3,.6,.15,.06],wl=[.2126,.7152,.0722],El=[.3127,.329],Tl=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Al=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[aa]:{primaries:Sl,whitePoint:El,transfer:Vs,toXYZ:Tl,fromXYZ:Al,luminanceCoefficients:wl,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:Sl,whitePoint:El,transfer:ce,toXYZ:Tl,fromXYZ:Al,luminanceCoefficients:wl,outputColorSpaceConfig:{drawingBufferColorSpace:De}}});let wi;class Ph{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{wi===void 0&&(wi=ks("canvas")),wi.width=t.width,wi.height=t.height;const n=wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ks("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const a=n.getImageData(0,0,t.width,t.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=Ln(s[r]/255)*255;return n.putImageData(a,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ln(e[n]/255)*255):e[n]=Ln(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let kh=0;class Jc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=kn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(Qs(a[r].image)):s.push(Qs(a[r]))}else s=Qs(a);n.url=s}return e||(t.images[this.uuid]=n),n}}function Qs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ph.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lh=0;class We extends sa{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=gi,a=gi,s=gn,r=_i,o=cn,l=Un,c=We.DEFAULT_ANISOTROPY,u=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=kn(),this.name="",this.source=new Jc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jr:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Zr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jr:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Zr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Nc;We.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,a=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,a){return this.x=t,this.y=e,this.z=n,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,a=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*a+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*a+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*a+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*a+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,a,s;const l=t.elements,c=l[0],u=l[4],h=l[8],p=l[1],m=l[5],g=l[9],_=l[2],f=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(m+1)/2,L=(d+1)/2,T=(u+p)/4,C=(h+_)/4,P=(g+f)/4;return x>v&&x>L?x<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(x),a=T/n,s=C/n):v>L?v<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(v),n=T/a,s=P/a):L<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(L),n=C/s,a=P/s),this.set(n,a,s,e),this}let y=Math.sqrt((f-g)*(f-g)+(h-_)*(h-_)+(p-u)*(p-u));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(h-_)/y,this.z=(p-u)/y,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ih extends sa{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const a={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new We(a,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=t,this.textures[a].image.height=e,this.textures[a].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,a=t.textures.length;n<a;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Jc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends Ih{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Zc extends We{constructor(t=null,e=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:a},this.magFilter=hn,this.minFilter=hn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dh extends We{constructor(t=null,e=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:a},this.magFilter=hn,this.minFilter=hn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fa{constructor(t=0,e=0,n=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=a}static slerpFlat(t,e,n,a,s,r,o){let l=n[a+0],c=n[a+1],u=n[a+2],h=n[a+3];const p=s[r+0],m=s[r+1],g=s[r+2],_=s[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==p||c!==m||u!==g){let f=1-o;const d=l*p+c*m+u*g+h*_,y=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const L=Math.sqrt(x),T=Math.atan2(L,d*y);f=Math.sin(f*T)/L,o=Math.sin(o*T)/L}const v=o*y;if(l=l*f+p*v,c=c*f+m*v,u=u*f+g*v,h=h*f+_*v,f===1-o){const L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,a,s,r){const o=n[a],l=n[a+1],c=n[a+2],u=n[a+3],h=s[r],p=s[r+1],m=s[r+2],g=s[r+3];return t[e]=o*g+u*h+l*m-c*p,t[e+1]=l*g+u*p+c*h-o*m,t[e+2]=c*g+u*m+o*p-l*h,t[e+3]=u*g-o*h-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,a){return this._x=t,this._y=e,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,a=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(a/2),h=o(s/2),p=l(n/2),m=l(a/2),g=l(s/2);switch(r){case"XYZ":this._x=p*u*h+c*m*g,this._y=c*m*h-p*u*g,this._z=c*u*g+p*m*h,this._w=c*u*h-p*m*g;break;case"YXZ":this._x=p*u*h+c*m*g,this._y=c*m*h-p*u*g,this._z=c*u*g-p*m*h,this._w=c*u*h+p*m*g;break;case"ZXY":this._x=p*u*h-c*m*g,this._y=c*m*h+p*u*g,this._z=c*u*g+p*m*h,this._w=c*u*h-p*m*g;break;case"ZYX":this._x=p*u*h-c*m*g,this._y=c*m*h+p*u*g,this._z=c*u*g-p*m*h,this._w=c*u*h+p*m*g;break;case"YZX":this._x=p*u*h+c*m*g,this._y=c*m*h+p*u*g,this._z=c*u*g-p*m*h,this._w=c*u*h-p*m*g;break;case"XZY":this._x=p*u*h-c*m*g,this._y=c*m*h-p*u*g,this._z=c*u*g+p*m*h,this._w=c*u*h+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,a=Math.sin(n);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],a=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],p=n+o+h;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(r-a)*m}else if(n>o&&n>h){const m=2*Math.sqrt(1+n-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(a+r)/m,this._z=(s+c)/m}else if(o>h){const m=2*Math.sqrt(1+o-n-h);this._w=(s-c)/m,this._x=(a+r)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-n-o);this._w=(r-a)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const a=Math.min(1,e/n);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,a=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*o+a*c-s*l,this._y=a*u+r*l+s*o-n*c,this._z=s*u+r*c+n*l-a*o,this._w=r*u-n*o-a*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,a=this._y,s=this._z,r=this._w;let o=r*t._w+n*t._x+a*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=a,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*r+e*this._w,this._x=m*n+e*this._x,this._y=m*a+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=r*h+this._w*p,this._x=n*h+this._x*p,this._y=a*h+this._y*p,this._z=s*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(t),a*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*a,this.y=s[1]*e+s[4]*n+s[7]*a,this.z=s[2]*e+s[5]*n+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,a=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*a+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*a+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*a+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,a=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*a-o*n),u=2*(o*e-s*a),h=2*(s*n-r*e);return this.x=e+l*c+r*h-o*u,this.y=n+l*u+o*c-s*h,this.z=a+l*h+s*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*a,this.y=s[1]*e+s[5]*n+s[9]*a,this.z=s[2]*e+s[6]*n+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,a=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=a*l-s*o,this.y=s*r-n*l,this.z=n*o-a*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tr.copy(this).projectOnVector(t),this.sub(tr)}reflect(t){return this.sub(tr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,a=this.z-t.z;return e*e+n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const a=Math.sin(e)*t;return this.x=a*Math.sin(n),this.y=Math.cos(e)*t,this.z=a*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const tr=new R,Rl=new Fa;class Oa{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,rn):rn.fromBufferAttribute(s,r),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}const a=t.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ca),Xa.subVectors(this.max,ca),Ei.subVectors(t.a,ca),Ti.subVectors(t.b,ca),Ai.subVectors(t.c,ca),On.subVectors(Ti,Ei),Bn.subVectors(Ai,Ti),ii.subVectors(Ei,Ai);let e=[0,-On.z,On.y,0,-Bn.z,Bn.y,0,-ii.z,ii.y,On.z,0,-On.x,Bn.z,0,-Bn.x,ii.z,0,-ii.x,-On.y,On.x,0,-Bn.y,Bn.x,0,-ii.y,ii.x,0];return!er(e,Ei,Ti,Ai,Xa)||(e=[1,0,0,0,1,0,0,0,1],!er(e,Ei,Ti,Ai,Xa))?!1:(ja.crossVectors(On,Bn),e=[ja.x,ja.y,ja.z],er(e,Ei,Ti,Ai,Xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mn=[new R,new R,new R,new R,new R,new R,new R,new R],rn=new R,Wa=new Oa,Ei=new R,Ti=new R,Ai=new R,On=new R,Bn=new R,ii=new R,ca=new R,Xa=new R,ja=new R,ai=new R;function er(i,t,e,n,a){for(let s=0,r=i.length-3;s<=r;s+=3){ai.fromArray(i,s);const o=a.x*Math.abs(ai.x)+a.y*Math.abs(ai.y)+a.z*Math.abs(ai.z),l=t.dot(ai),c=e.dot(ai),u=n.dot(ai);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Uh=new Oa,ua=new R,nr=new R;class Ba{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Uh.setFromPoints(t).getCenter(n);let a=0;for(let s=0,r=t.length;s<r;s++)a=Math.max(a,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ua.subVectors(t,this.center);const e=ua.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),a=(n-this.radius)*.5;this.center.addScaledVector(ua,a/n),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ua.copy(t.center).add(nr)),this.expandByPoint(ua.copy(t.center).sub(nr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bn=new R,ir=new R,qa=new R,zn=new R,ar=new R,Ya=new R,sr=new R;class Xo{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,a){ir.copy(t).add(e).multiplyScalar(.5),qa.copy(e).sub(t).normalize(),zn.copy(this.origin).sub(ir);const s=t.distanceTo(e)*.5,r=-this.direction.dot(qa),o=zn.dot(this.direction),l=-zn.dot(qa),c=zn.lengthSq(),u=Math.abs(1-r*r);let h,p,m,g;if(u>0)if(h=r*l-o,p=r*o-l,g=s*u,h>=0)if(p>=-g)if(p<=g){const _=1/u;h*=_,p*=_,m=h*(h+r*p+2*o)+p*(r*h+p+2*l)+c}else p=s,h=Math.max(0,-(r*p+o)),m=-h*h+p*(p+2*l)+c;else p=-s,h=Math.max(0,-(r*p+o)),m=-h*h+p*(p+2*l)+c;else p<=-g?(h=Math.max(0,-(-r*s+o)),p=h>0?-s:Math.min(Math.max(-s,-l),s),m=-h*h+p*(p+2*l)+c):p<=g?(h=0,p=Math.min(Math.max(-s,-l),s),m=p*(p+2*l)+c):(h=Math.max(0,-(r*s+o)),p=h>0?s:Math.min(Math.max(-s,-l),s),m=-h*h+p*(p+2*l)+c);else p=r>0?-s:s,h=Math.max(0,-(r*p+o)),m=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(ir).addScaledVector(qa,p),m}intersectSphere(t,e){bn.subVectors(t.center,this.origin);const n=bn.dot(this.direction),a=bn.dot(bn)-n*n,s=t.radius*t.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,a,s,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,a=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,a=(t.min.x-p.x)*c),u>=0?(s=(t.min.y-p.y)*u,r=(t.max.y-p.y)*u):(s=(t.max.y-p.y)*u,r=(t.min.y-p.y)*u),n>r||s>a||((s>n||isNaN(n))&&(n=s),(r<a||isNaN(a))&&(a=r),h>=0?(o=(t.min.z-p.z)*h,l=(t.max.z-p.z)*h):(o=(t.max.z-p.z)*h,l=(t.min.z-p.z)*h),n>l||o>a)||((o>n||n!==n)&&(n=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,a,s){ar.subVectors(e,t),Ya.subVectors(n,t),sr.crossVectors(ar,Ya);let r=this.direction.dot(sr),o;if(r>0){if(a)return null;o=1}else if(r<0)o=-1,r=-r;else return null;zn.subVectors(this.origin,t);const l=o*this.direction.dot(Ya.crossVectors(zn,Ya));if(l<0)return null;const c=o*this.direction.dot(ar.cross(zn));if(c<0||l+c>r)return null;const u=-o*zn.dot(sr);return u<0?null:this.at(u/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,n,a,s,r,o,l,c,u,h,p,m,g,_,f){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,a,s,r,o,l,c,u,h,p,m,g,_,f)}set(t,e,n,a,s,r,o,l,c,u,h,p,m,g,_,f){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=a,d[1]=s,d[5]=r,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=p,d[3]=m,d[7]=g,d[11]=_,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,a=1/Ri.setFromMatrixColumn(t,0).length(),s=1/Ri.setFromMatrixColumn(t,1).length(),r=1/Ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*a,e[1]=n[1]*a,e[2]=n[2]*a,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,a=t.y,s=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(a),c=Math.sin(a),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const p=r*u,m=r*h,g=o*u,_=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=m+g*c,e[5]=p-_*c,e[9]=-o*l,e[2]=_-p*c,e[6]=g+m*c,e[10]=r*l}else if(t.order==="YXZ"){const p=l*u,m=l*h,g=c*u,_=c*h;e[0]=p+_*o,e[4]=g*o-m,e[8]=r*c,e[1]=r*h,e[5]=r*u,e[9]=-o,e[2]=m*o-g,e[6]=_+p*o,e[10]=r*l}else if(t.order==="ZXY"){const p=l*u,m=l*h,g=c*u,_=c*h;e[0]=p-_*o,e[4]=-r*h,e[8]=g+m*o,e[1]=m+g*o,e[5]=r*u,e[9]=_-p*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const p=r*u,m=r*h,g=o*u,_=o*h;e[0]=l*u,e[4]=g*c-m,e[8]=p*c+_,e[1]=l*h,e[5]=_*c+p,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const p=r*l,m=r*c,g=o*l,_=o*c;e[0]=l*u,e[4]=_-p*h,e[8]=g*h+m,e[1]=h,e[5]=r*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*h+g,e[10]=p-_*h}else if(t.order==="XZY"){const p=r*l,m=r*c,g=o*l,_=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=p*h+_,e[5]=r*u,e[9]=m*h-g,e[2]=g*h-m,e[6]=o*u,e[10]=_*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nh,t,Fh)}lookAt(t,e,n){const a=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Hn.crossVectors(n,Je),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Hn.crossVectors(n,Je)),Hn.normalize(),Ka.crossVectors(Je,Hn),a[0]=Hn.x,a[4]=Ka.x,a[8]=Je.x,a[1]=Hn.y,a[5]=Ka.y,a[9]=Je.y,a[2]=Hn.z,a[6]=Ka.z,a[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,a=e.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],p=n[9],m=n[13],g=n[2],_=n[6],f=n[10],d=n[14],y=n[3],x=n[7],v=n[11],L=n[15],T=a[0],C=a[4],P=a[8],w=a[12],b=a[1],k=a[5],D=a[9],U=a[13],B=a[2],W=a[6],V=a[10],J=a[14],G=a[3],ot=a[7],ft=a[11],_t=a[15];return s[0]=r*T+o*b+l*B+c*G,s[4]=r*C+o*k+l*W+c*ot,s[8]=r*P+o*D+l*V+c*ft,s[12]=r*w+o*U+l*J+c*_t,s[1]=u*T+h*b+p*B+m*G,s[5]=u*C+h*k+p*W+m*ot,s[9]=u*P+h*D+p*V+m*ft,s[13]=u*w+h*U+p*J+m*_t,s[2]=g*T+_*b+f*B+d*G,s[6]=g*C+_*k+f*W+d*ot,s[10]=g*P+_*D+f*V+d*ft,s[14]=g*w+_*U+f*J+d*_t,s[3]=y*T+x*b+v*B+L*G,s[7]=y*C+x*k+v*W+L*ot,s[11]=y*P+x*D+v*V+L*ft,s[15]=y*w+x*U+v*J+L*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],a=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],p=t[10],m=t[14],g=t[3],_=t[7],f=t[11],d=t[15];return g*(+s*l*h-a*c*h-s*o*p+n*c*p+a*o*m-n*l*m)+_*(+e*l*m-e*c*p+s*r*p-a*r*m+a*c*u-s*l*u)+f*(+e*c*h-e*o*m-s*r*h+n*r*m+s*o*u-n*c*u)+d*(-a*o*u-e*l*h+e*o*p+a*r*h-n*r*p+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],p=t[10],m=t[11],g=t[12],_=t[13],f=t[14],d=t[15],y=h*f*c-_*p*c+_*l*m-o*f*m-h*l*d+o*p*d,x=g*p*c-u*f*c-g*l*m+r*f*m+u*l*d-r*p*d,v=u*_*c-g*h*c+g*o*m-r*_*m-u*o*d+r*h*d,L=g*h*l-u*_*l-g*o*p+r*_*p+u*o*f-r*h*f,T=e*y+n*x+a*v+s*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=y*C,t[1]=(_*p*s-h*f*s-_*a*m+n*f*m+h*a*d-n*p*d)*C,t[2]=(o*f*s-_*l*s+_*a*c-n*f*c-o*a*d+n*l*d)*C,t[3]=(h*l*s-o*p*s-h*a*c+n*p*c+o*a*m-n*l*m)*C,t[4]=x*C,t[5]=(u*f*s-g*p*s+g*a*m-e*f*m-u*a*d+e*p*d)*C,t[6]=(g*l*s-r*f*s-g*a*c+e*f*c+r*a*d-e*l*d)*C,t[7]=(r*p*s-u*l*s+u*a*c-e*p*c-r*a*m+e*l*m)*C,t[8]=v*C,t[9]=(g*h*s-u*_*s-g*n*m+e*_*m+u*n*d-e*h*d)*C,t[10]=(r*_*s-g*o*s+g*n*c-e*_*c-r*n*d+e*o*d)*C,t[11]=(u*o*s-r*h*s-u*n*c+e*h*c+r*n*m-e*o*m)*C,t[12]=L*C,t[13]=(u*_*a-g*h*a+g*n*p-e*_*p-u*n*f+e*h*f)*C,t[14]=(g*o*a-r*_*a-g*n*l+e*_*l+r*n*f-e*o*f)*C,t[15]=(r*h*a-u*o*a+u*n*l-e*h*l-r*n*p+e*o*p)*C,this}scale(t){const e=this.elements,n=t.x,a=t.y,s=t.z;return e[0]*=n,e[4]*=a,e[8]*=s,e[1]*=n,e[5]*=a,e[9]*=s,e[2]*=n,e[6]*=a,e[10]*=s,e[3]*=n,e[7]*=a,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,a))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),a=Math.sin(e),s=1-n,r=t.x,o=t.y,l=t.z,c=s*r,u=s*o;return this.set(c*r+n,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+n,u*l-a*r,0,c*l-a*o,u*l+a*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,a,s,r){return this.set(1,n,s,0,t,1,r,0,e,a,1,0,0,0,0,1),this}compose(t,e,n){const a=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,u=r+r,h=o+o,p=s*c,m=s*u,g=s*h,_=r*u,f=r*h,d=o*h,y=l*c,x=l*u,v=l*h,L=n.x,T=n.y,C=n.z;return a[0]=(1-(_+d))*L,a[1]=(m+v)*L,a[2]=(g-x)*L,a[3]=0,a[4]=(m-v)*T,a[5]=(1-(p+d))*T,a[6]=(f+y)*T,a[7]=0,a[8]=(g+x)*C,a[9]=(f-y)*C,a[10]=(1-(p+_))*C,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,n){const a=this.elements;let s=Ri.set(a[0],a[1],a[2]).length();const r=Ri.set(a[4],a[5],a[6]).length(),o=Ri.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),t.x=a[12],t.y=a[13],t.z=a[14],on.copy(this);const c=1/s,u=1/r,h=1/o;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=u,on.elements[5]*=u,on.elements[6]*=u,on.elements[8]*=h,on.elements[9]*=h,on.elements[10]*=h,e.setFromRotationMatrix(on),n.x=s,n.y=r,n.z=o,this}makePerspective(t,e,n,a,s,r,o=Cn){const l=this.elements,c=2*s/(e-t),u=2*s/(n-a),h=(e+t)/(e-t),p=(n+a)/(n-a);let m,g;if(o===Cn)m=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===Ps)m=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,a,s,r,o=Cn){const l=this.elements,c=1/(e-t),u=1/(n-a),h=1/(r-s),p=(e+t)*c,m=(n+a)*u;let g,_;if(o===Cn)g=(r+s)*h,_=-2*h;else if(o===Ps)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let a=0;a<16;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ri=new R,on=new de,Nh=new R(0,0,0),Fh=new R(1,1,1),Hn=new R,Ka=new R,Je=new R,Cl=new de,Pl=new Fa;class _n{constructor(t=0,e=0,n=0,a=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,a=this._order){return this._x=t,this._y=e,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const a=t.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],u=a[9],h=a[2],p=a[6],m=a[10];switch(e){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pl.setFromEuler(this),this.setFromQuaternion(Pl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class $c{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Oh=0;const kl=new R,Ci=new Fa,Sn=new de,Ja=new R,ha=new R,Bh=new R,zh=new Fa,Ll=new R(1,0,0),Il=new R(0,1,0),Dl=new R(0,0,1),Ul={type:"added"},Hh={type:"removed"},Pi={type:"childadded",child:null},rr={type:"childremoved",child:null};class Ae extends sa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new R,e=new _n,n=new Fa,a=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new de},normalMatrix:{value:new Vt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(Ll,t)}rotateY(t){return this.rotateOnAxis(Il,t)}rotateZ(t){return this.rotateOnAxis(Dl,t)}translateOnAxis(t,e){return kl.copy(t).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ll,t)}translateY(t){return this.translateOnAxis(Il,t)}translateZ(t){return this.translateOnAxis(Dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ja.copy(t):Ja.set(t,e,n);const a=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(ha,Ja,this.up):Sn.lookAt(Ja,ha,this.up),this.quaternion.setFromRotationMatrix(Sn),a&&(Sn.extractRotation(a.matrixWorld),Ci.setFromRotationMatrix(Sn),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ul),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hh),rr.child=t,this.dispatchEvent(rr),rr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ul),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,a=this.children.length;n<a;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,t,Bh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,zh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),h=r(t.shapes),p=r(t.skeletons),m=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=a,n;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const a=t.children[n];this.add(a.clone())}return this}}Ae.DEFAULT_UP=new R(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new R,wn=new R,or=new R,En=new R,ki=new R,Li=new R,Nl=new R,lr=new R,cr=new R,ur=new R,hr=new he,dr=new he,fr=new he;class nn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,a){a.subVectors(n,e),ln.subVectors(t,e),a.cross(ln);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,e,n,a,s){ln.subVectors(a,e),wn.subVectors(n,e),or.subVectors(t,e);const r=ln.dot(ln),o=ln.dot(wn),l=ln.dot(or),c=wn.dot(wn),u=wn.dot(or),h=r*c-o*o;if(h===0)return s.set(0,0,0),null;const p=1/h,m=(c*l-o*u)*p,g=(r*u-o*l)*p;return s.set(1-m-g,g,m)}static containsPoint(t,e,n,a){return this.getBarycoord(t,e,n,a,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,a,s,r,o,l){return this.getBarycoord(t,e,n,a,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,En.x),l.addScaledVector(r,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(t,e,n,a,s,r){return hr.setScalar(0),dr.setScalar(0),fr.setScalar(0),hr.fromBufferAttribute(t,e),dr.fromBufferAttribute(t,n),fr.fromBufferAttribute(t,a),r.setScalar(0),r.addScaledVector(hr,s.x),r.addScaledVector(dr,s.y),r.addScaledVector(fr,s.z),r}static isFrontFacing(t,e,n,a){return ln.subVectors(n,e),wn.subVectors(t,e),ln.cross(wn).dot(a)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,a){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,e,n,a){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),ln.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,a,s){return nn.getInterpolation(t,this.a,this.b,this.c,e,n,a,s)}containsPoint(t){return nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,a=this.b,s=this.c;let r,o;ki.subVectors(a,n),Li.subVectors(s,n),lr.subVectors(t,n);const l=ki.dot(lr),c=Li.dot(lr);if(l<=0&&c<=0)return e.copy(n);cr.subVectors(t,a);const u=ki.dot(cr),h=Li.dot(cr);if(u>=0&&h<=u)return e.copy(a);const p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(n).addScaledVector(ki,r);ur.subVectors(t,s);const m=ki.dot(ur),g=Li.dot(ur);if(g>=0&&m<=g)return e.copy(s);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Li,o);const f=u*g-m*h;if(f<=0&&h-u>=0&&m-g>=0)return Nl.subVectors(s,a),o=(h-u)/(h-u+(m-g)),e.copy(a).addScaledVector(Nl,o);const d=1/(f+_+p);return r=_*d,o=p*d,e.copy(n).addScaledVector(ki,r).addScaledVector(Li,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Za={h:0,s:0,l:0};function pr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,a=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,a),this}setHSL(t,e,n,a=Qt.workingColorSpace){if(t=Eh(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=pr(r,s,t+1/3),this.g=pr(r,s,t),this.b=pr(r,s,t-1/3)}return Qt.toWorkingColorSpace(this,a),this}setStyle(t,e=De){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){const n=Qc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return Qt.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Ue(Oe.r*255,0,255))*65536+Math.round(Ue(Oe.g*255,0,255))*256+Math.round(Ue(Oe.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,a=Oe.g,s=Oe.b,r=Math.max(n,a,s),o=Math.min(n,a,s);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case n:l=(a-s)/h+(a<s?6:0);break;case a:l=(s-n)/h+2;break;case s:l=(n-a)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=De){Qt.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,a=Oe.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(Za);const n=Zs(Vn.h,Za.h,e),a=Zs(Vn.s,Za.s,e),s=Zs(Vn.l,Za.l,e);return this.setHSL(n,a,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,a=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*a,this.g=s[1]*e+s[4]*n+s[7]*a,this.b=s[2]*e+s[5]*n+s[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new qt;qt.NAMES=Qc;let Vh=0;class ei extends sa{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=kn(),this.name="",this.blending=qi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Br,this.blendDst=zr,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const a=this[e];if(a===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Br&&(n.blendSrc=this.blendSrc),this.blendDst!==zr&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=a(t.textures),r=a(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const a=e.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class le extends ei{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new R,$a=new it;class Ye{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Eo,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[t+a]=e.array[n+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$a.fromBufferAttribute(this,e),$a.applyMatrix3(t),this.setXY(e,$a.x,$a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,a){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),a=ue(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=a,this}setXYZW(t,e,n,a,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),a=ue(a,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=a,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Eo&&(t.usage=this.usage),t}}class tu extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class eu extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Gh=0;const tn=new de,mr=new Ae,Ii=new R,Ze=new Oa,da=new Oa,ke=new R;class we extends sa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kc(t)?eu:tu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Vt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return mr.lookAt(t),mr.updateMatrix(),this.applyMatrix4(mr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let a=0,s=t.length;a<s;a++){const r=t[a];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Zt(n,3))}else{for(let n=0,a=e.count;n<a;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,a=e.length;n<a;n++){const s=e[n];Ze.setFromBufferAttribute(s),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ba);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];da.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(Ze.min,da.min),Ze.expandByPoint(ke),ke.addVectors(Ze.max,da.max),Ze.expandByPoint(ke)):(Ze.expandByPoint(da.min),Ze.expandByPoint(da.max))}Ze.getCenter(n);let a=0;for(let s=0,r=t.count;s<r;s++)ke.fromBufferAttribute(t,s),a=Math.max(a,n.distanceToSquared(ke));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ke.fromBufferAttribute(o,c),l&&(Ii.fromBufferAttribute(t,c),ke.add(Ii)),a=Math.max(a,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,a=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new R,l[P]=new R;const c=new R,u=new R,h=new R,p=new it,m=new it,g=new it,_=new R,f=new R;function d(P,w,b){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,b),p.fromBufferAttribute(s,P),m.fromBufferAttribute(s,w),g.fromBufferAttribute(s,b),u.sub(c),h.sub(c),m.sub(p),g.sub(p);const k=1/(m.x*g.y-g.x*m.y);isFinite(k)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(k),f.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(k),o[P].add(_),o[w].add(_),o[b].add(_),l[P].add(f),l[w].add(f),l[b].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,w=y.length;P<w;++P){const b=y[P],k=b.start,D=b.count;for(let U=k,B=k+D;U<B;U+=3)d(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const x=new R,v=new R,L=new R,T=new R;function C(P){L.fromBufferAttribute(a,P),T.copy(L);const w=o[P];x.copy(w),x.sub(L.multiplyScalar(L.dot(w))).normalize(),v.crossVectors(T,w);const k=v.dot(l[P])<0?-1:1;r.setXYZW(P,x.x,x.y,x.z,k)}for(let P=0,w=y.length;P<w;++P){const b=y[P],k=b.start,D=b.count;for(let U=k,B=k+D;U<B;U+=3)C(t.getX(U+0)),C(t.getX(U+1)),C(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const a=new R,s=new R,r=new R,o=new R,l=new R,c=new R,u=new R,h=new R;if(t)for(let p=0,m=t.count;p<m;p+=3){const g=t.getX(p+0),_=t.getX(p+1),f=t.getX(p+2);a.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,f),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)a.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,p=new c.constructor(l.length*u);let m=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*u;for(let d=0;d<u;d++)p[g++]=c[m++]}return new Ye(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,n=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const p=c[u],m=t(p,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){const m=c[h];u.push(m.toJSON(t.data))}u.length>0&&(a[l]=u,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const a=t.attributes;for(const c in a){const u=a[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let p=0,m=h.length;p<m;p++)u.push(h[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fl=new de,si=new Xo,Qa=new Ba,Ol=new R,ts=new R,es=new R,ns=new R,gr=new R,is=new R,Bl=new R,as=new R;class Bt extends Ae{constructor(t=new we,e=new le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const a=e[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,a=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(a,t);const o=this.morphTargetInfluences;if(s&&o){is.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(gr.fromBufferAttribute(h,t),r?is.addScaledVector(gr,u):is.addScaledVector(gr.sub(e),u))}e.add(is)}return e}raycast(t,e){const n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(s),si.copy(t.ray).recast(t.near),!(Qa.containsPoint(si.origin)===!1&&(si.intersectSphere(Qa,Ol)===null||si.origin.distanceToSquared(Ol)>(t.far-t.near)**2))&&(Fl.copy(s).invert(),si.copy(t.ray).applyMatrix4(Fl),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,n){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,p=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,_=p.length;g<_;g++){const f=p[g],d=r[f.materialIndex],y=Math.max(f.start,m.start),x=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let v=y,L=x;v<L;v+=3){const T=o.getX(v),C=o.getX(v+1),P=o.getX(v+2);a=ss(this,d,t,n,c,u,h,T,C,P),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=f.materialIndex,e.push(a))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let f=g,d=_;f<d;f+=3){const y=o.getX(f),x=o.getX(f+1),v=o.getX(f+2);a=ss(this,r,t,n,c,u,h,y,x,v),a&&(a.faceIndex=Math.floor(f/3),e.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=p.length;g<_;g++){const f=p[g],d=r[f.materialIndex],y=Math.max(f.start,m.start),x=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let v=y,L=x;v<L;v+=3){const T=v,C=v+1,P=v+2;a=ss(this,d,t,n,c,u,h,T,C,P),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=f.materialIndex,e.push(a))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let f=g,d=_;f<d;f+=3){const y=f,x=f+1,v=f+2;a=ss(this,r,t,n,c,u,h,y,x,v),a&&(a.faceIndex=Math.floor(f/3),e.push(a))}}}}function Wh(i,t,e,n,a,s,r,o){let l;if(t.side===qe?l=n.intersectTriangle(r,s,a,!0,o):l=n.intersectTriangle(a,s,r,t.side===$n,o),l===null)return null;as.copy(o),as.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(as);return c<e.near||c>e.far?null:{distance:c,point:as.clone(),object:i}}function ss(i,t,e,n,a,s,r,o,l,c){i.getVertexPosition(o,ts),i.getVertexPosition(l,es),i.getVertexPosition(c,ns);const u=Wh(i,t,e,n,ts,es,ns,Bl);if(u){const h=new R;nn.getBarycoord(Bl,ts,es,ns,h),a&&(u.uv=nn.getInterpolatedAttribute(a,o,l,c,h,new it)),s&&(u.uv1=nn.getInterpolatedAttribute(s,o,l,c,h,new it)),r&&(u.normal=nn.getInterpolatedAttribute(r,o,l,c,h,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new R,materialIndex:0};nn.getNormal(ts,es,ns,p.normal),u.face=p,u.barycoord=h}return u}class Xt extends we{constructor(t=1,e=1,n=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],u=[],h=[];let p=0,m=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,a,r,2),g("x","z","y",1,-1,t,n,-e,a,r,3),g("x","y","z",1,-1,t,e,n,a,s,4),g("x","y","z",-1,-1,t,e,-n,a,s,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(h,2));function g(_,f,d,y,x,v,L,T,C,P,w){const b=v/C,k=L/P,D=v/2,U=L/2,B=T/2,W=C+1,V=P+1;let J=0,G=0;const ot=new R;for(let ft=0;ft<V;ft++){const _t=ft*k-U;for(let Nt=0;Nt<W;Nt++){const Yt=Nt*b-D;ot[_]=Yt*y,ot[f]=_t*x,ot[d]=B,c.push(ot.x,ot.y,ot.z),ot[_]=0,ot[f]=0,ot[d]=T>0?1:-1,u.push(ot.x,ot.y,ot.z),h.push(Nt/C),h.push(1-ft/P),J+=1}}for(let ft=0;ft<P;ft++)for(let _t=0;_t<C;_t++){const Nt=p+_t+W*ft,Yt=p+_t+W*(ft+1),j=p+(_t+1)+W*(ft+1),nt=p+(_t+1)+W*ft;l.push(Nt,Yt,nt),l.push(Yt,j,nt),G+=6}o.addGroup(m,G,w),m+=G,p+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function na(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const a=i[e][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=a.clone():Array.isArray(a)?t[e][n]=a.slice():t[e][n]=a}}return t}function Ge(i){const t={};for(let e=0;e<i.length;e++){const n=na(i[e]);for(const a in n)t[a]=n[a]}return t}function Xh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const jh={clone:na,merge:Ge};var qh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends ei{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qh,this.fragmentShader=Yh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=na(t.uniforms),this.uniformsGroups=Xh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?e.uniforms[a]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[a]={type:"m4",value:r.toArray()}:e.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class iu extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Cn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new R,zl=new it,Hl=new it;class $e extends iu{constructor(t=50,e=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,zl,Hl),e.subVectors(Hl,zl)}setViewOffset(t,e,n,a,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Js*.5*this.fov)/this.zoom,n=2*e,a=this.aspect*n,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,e-=r.offsetY*n/c,a*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Di=-90,Ui=1;class Kh extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new $e(Di,Ui,t,e);a.layers=this.layers,this.add(a);const s=new $e(Di,Ui,t,e);s.layers=this.layers,this.add(s);const r=new $e(Di,Ui,t,e);r.layers=this.layers,this.add(r);const o=new $e(Di,Ui,t,e);o.layers=this.layers,this.add(o);const l=new $e(Di,Ui,t,e);l.layers=this.layers,this.add(l);const c=new $e(Di,Ui,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,a,s,r,o,l]=e;for(const c of e)this.remove(c);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,u]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,a),t.render(e,s),t.setRenderTarget(n,1,a),t.render(e,r),t.setRenderTarget(n,2,a),t.render(e,o),t.setRenderTarget(n,3,a),t.render(e,l),t.setRenderTarget(n,4,a),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,a),t.render(e,u),t.setRenderTarget(h,p,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class au extends We{constructor(t,e,n,a,s,r,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:$i,super(t,e,n,a,s,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Jh extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},a=[n,n,n,n,n,n];this.texture=new au(a,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Xt(5,5,5),s=new Qn({name:"CubemapFromEquirect",uniforms:na(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Kn});s.uniforms.tEquirect.value=e;const r=new Bt(a,s),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=gn),new Kh(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,a){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,a);t.setRenderTarget(s)}}const _r=new R,Zh=new R,$h=new Vt;class ci{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,a){return this.normal.set(t,e,n),this.constant=a,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const a=_r.subVectors(n,e).cross(Zh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(_r),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/a;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||$h.getNormalMatrix(t),a=this.coplanarPoint(_r).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new Ba,rs=new R;class jo{constructor(t=new ci,e=new ci,n=new ci,a=new ci,s=new ci,r=new ci){this.planes=[t,e,n,a,s,r]}set(t,e,n,a,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn){const n=this.planes,a=t.elements,s=a[0],r=a[1],o=a[2],l=a[3],c=a[4],u=a[5],h=a[6],p=a[7],m=a[8],g=a[9],_=a[10],f=a[11],d=a[12],y=a[13],x=a[14],v=a[15];if(n[0].setComponents(l-s,p-c,f-m,v-d).normalize(),n[1].setComponents(l+s,p+c,f+m,v+d).normalize(),n[2].setComponents(l+r,p+u,f+g,v+y).normalize(),n[3].setComponents(l-r,p-u,f-g,v-y).normalize(),n[4].setComponents(l-o,p-h,f-_,v-x).normalize(),e===Cn)n[5].setComponents(l+o,p+h,f+_,v+x).normalize();else if(e===Ps)n[5].setComponents(o,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(t){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){const e=this.planes,n=t.center,a=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const a=e[n];if(rs.x=a.normal.x>0?t.max.x:t.min.x,rs.y=a.normal.y>0?t.max.y:t.min.y,rs.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(rs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function su(){let i=null,t=!1,e=null,n=null;function a(s,r){e(s,r),n=i.requestAnimationFrame(a)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(a),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Qh(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<h.length;m++){const g=h[p],_=h[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,h[p]=_)}h.length=p+1;for(let m=0,g=h.length;m<g;m++){const _=h[m];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}class Yn extends we{constructor(t=1,e=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:a};const s=t/2,r=e/2,o=Math.floor(n),l=Math.floor(a),c=o+1,u=l+1,h=t/o,p=e/l,m=[],g=[],_=[],f=[];for(let d=0;d<u;d++){const y=d*p-r;for(let x=0;x<c;x++){const v=x*h-s;g.push(v,-y,0),_.push(0,0,1),f.push(x/o),f.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){const x=y+c*d,v=y+c*(d+1),L=y+1+c*(d+1),T=y+1+c*d;m.push(x,v,T),m.push(v,L,T)}this.setIndex(m),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.width,t.height,t.widthSegments,t.heightSegments)}}var td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ed=`#ifdef USE_ALPHAHASH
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
#endif`,nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,id=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rd=`#ifdef USE_AOMAP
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
#endif`,od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ld=`#ifdef USE_BATCHING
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
#endif`,cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fd=`#ifdef USE_IRIDESCENCE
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
#endif`,pd=`#ifdef USE_BUMPMAP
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
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sd=`#define PI 3.141592653589793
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
} // validated`,wd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ed=`vec3 transformedNormal = objectNormal;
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
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ad=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pd="gl_FragColor = linearToOutputTexel( gl_FragColor );",kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Id=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hd=`#ifdef USE_GRADIENTMAP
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
}`,Vd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xd=`uniform bool receiveShadow;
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
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zd=`PhysicalMaterial material;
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
#endif`,$d=`struct PhysicalMaterial {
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
}`,Qd=`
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
#endif`,tf=`#if defined( RE_IndirectDiffuse )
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
#endif`,ef=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,af=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,of=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uf=`#if defined( USE_POINTS_UV )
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
#endif`,hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,df=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ff=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gf=`#ifdef USE_MORPHTARGETS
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
#endif`,_f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sf=`#ifdef USE_NORMALMAP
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
#endif`,wf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ef=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Af=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,If=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Df=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ff=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Of=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bf=`float getShadowMask() {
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
}`,zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hf=`#ifdef USE_SKINNING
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
#endif`,Vf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gf=`#ifdef USE_SKINNING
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
#endif`,Wf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yf=`#ifdef USE_TRANSMISSION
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
#endif`,Kf=`#ifdef USE_TRANSMISSION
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
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ep=`uniform sampler2D t2D;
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ip=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rp=`#include <common>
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
}`,op=`#if DEPTH_PACKING == 3200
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
}`,lp=`#define DISTANCE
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
}`,cp=`#define DISTANCE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dp=`uniform float scale;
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
}`,fp=`uniform vec3 diffuse;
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
}`,pp=`#include <common>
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#define LAMBERT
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
}`,_p=`#define LAMBERT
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
}`,vp=`#define MATCAP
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
}`,xp=`#define MATCAP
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
}`,yp=`#define NORMAL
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
}`,Mp=`#define NORMAL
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
}`,bp=`#define PHONG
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
}`,Sp=`#define PHONG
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
}`,wp=`#define STANDARD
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
}`,Ep=`#define STANDARD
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
}`,Tp=`#define TOON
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
}`,Ap=`#define TOON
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
}`,Rp=`uniform float size;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Pp=`#include <common>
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
}`,kp=`uniform vec3 color;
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
}`,Lp=`uniform float rotation;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:td,alphahash_pars_fragment:ed,alphamap_fragment:nd,alphamap_pars_fragment:id,alphatest_fragment:ad,alphatest_pars_fragment:sd,aomap_fragment:rd,aomap_pars_fragment:od,batching_pars_vertex:ld,batching_vertex:cd,begin_vertex:ud,beginnormal_vertex:hd,bsdfs:dd,iridescence_fragment:fd,bumpmap_pars_fragment:pd,clipping_planes_fragment:md,clipping_planes_pars_fragment:gd,clipping_planes_pars_vertex:_d,clipping_planes_vertex:vd,color_fragment:xd,color_pars_fragment:yd,color_pars_vertex:Md,color_vertex:bd,common:Sd,cube_uv_reflection_fragment:wd,defaultnormal_vertex:Ed,displacementmap_pars_vertex:Td,displacementmap_vertex:Ad,emissivemap_fragment:Rd,emissivemap_pars_fragment:Cd,colorspace_fragment:Pd,colorspace_pars_fragment:kd,envmap_fragment:Ld,envmap_common_pars_fragment:Id,envmap_pars_fragment:Dd,envmap_pars_vertex:Ud,envmap_physical_pars_fragment:jd,envmap_vertex:Nd,fog_vertex:Fd,fog_pars_vertex:Od,fog_fragment:Bd,fog_pars_fragment:zd,gradientmap_pars_fragment:Hd,lightmap_pars_fragment:Vd,lights_lambert_fragment:Gd,lights_lambert_pars_fragment:Wd,lights_pars_begin:Xd,lights_toon_fragment:qd,lights_toon_pars_fragment:Yd,lights_phong_fragment:Kd,lights_phong_pars_fragment:Jd,lights_physical_fragment:Zd,lights_physical_pars_fragment:$d,lights_fragment_begin:Qd,lights_fragment_maps:tf,lights_fragment_end:ef,logdepthbuf_fragment:nf,logdepthbuf_pars_fragment:af,logdepthbuf_pars_vertex:sf,logdepthbuf_vertex:rf,map_fragment:of,map_pars_fragment:lf,map_particle_fragment:cf,map_particle_pars_fragment:uf,metalnessmap_fragment:hf,metalnessmap_pars_fragment:df,morphinstance_vertex:ff,morphcolor_vertex:pf,morphnormal_vertex:mf,morphtarget_pars_vertex:gf,morphtarget_vertex:_f,normal_fragment_begin:vf,normal_fragment_maps:xf,normal_pars_fragment:yf,normal_pars_vertex:Mf,normal_vertex:bf,normalmap_pars_fragment:Sf,clearcoat_normal_fragment_begin:wf,clearcoat_normal_fragment_maps:Ef,clearcoat_pars_fragment:Tf,iridescence_pars_fragment:Af,opaque_fragment:Rf,packing:Cf,premultiplied_alpha_fragment:Pf,project_vertex:kf,dithering_fragment:Lf,dithering_pars_fragment:If,roughnessmap_fragment:Df,roughnessmap_pars_fragment:Uf,shadowmap_pars_fragment:Nf,shadowmap_pars_vertex:Ff,shadowmap_vertex:Of,shadowmask_pars_fragment:Bf,skinbase_vertex:zf,skinning_pars_vertex:Hf,skinning_vertex:Vf,skinnormal_vertex:Gf,specularmap_fragment:Wf,specularmap_pars_fragment:Xf,tonemapping_fragment:jf,tonemapping_pars_fragment:qf,transmission_fragment:Yf,transmission_pars_fragment:Kf,uv_pars_fragment:Jf,uv_pars_vertex:Zf,uv_vertex:$f,worldpos_vertex:Qf,background_vert:tp,background_frag:ep,backgroundCube_vert:np,backgroundCube_frag:ip,cube_vert:ap,cube_frag:sp,depth_vert:rp,depth_frag:op,distanceRGBA_vert:lp,distanceRGBA_frag:cp,equirect_vert:up,equirect_frag:hp,linedashed_vert:dp,linedashed_frag:fp,meshbasic_vert:pp,meshbasic_frag:mp,meshlambert_vert:gp,meshlambert_frag:_p,meshmatcap_vert:vp,meshmatcap_frag:xp,meshnormal_vert:yp,meshnormal_frag:Mp,meshphong_vert:bp,meshphong_frag:Sp,meshphysical_vert:wp,meshphysical_frag:Ep,meshtoon_vert:Tp,meshtoon_frag:Ap,points_vert:Rp,points_frag:Cp,shadow_vert:Pp,shadow_frag:kp,sprite_vert:Lp,sprite_frag:Ip},ut={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},pn={basic:{uniforms:Ge([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ge([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new qt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ge([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ge([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ge([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new qt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ge([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ge([ut.points,ut.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ge([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ge([ut.common,ut.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ge([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ge([ut.sprite,ut.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ge([ut.common,ut.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ge([ut.lights,ut.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};pn.physical={uniforms:Ge([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const os={r:0,b:0,g:0},oi=new _n,Dp=new de;function Up(i,t,e,n,a,s,r){const o=new qt(0);let l=s===!0?0:1,c,u,h=null,p=0,m=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const v=g(y);v===null?d(o,l):v&&v.isColor&&(d(v,1),x=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(y,x){const v=g(x);v&&(v.isCubeTexture||v.mapping===Hs)?(u===void 0&&(u=new Bt(new Xt(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:na(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),oi.copy(x.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Dp.makeRotationFromEuler(oi)),u.material.toneMapped=Qt.getTransfer(v.colorSpace)!==ce,(h!==v||p!==v.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,h=v,p=v.version,m=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Bt(new Yn(2,2),new Qn({name:"BackgroundMaterial",uniforms:na(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(v.colorSpace)!==ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||p!==v.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,p=v.version,m=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,x){y.getRGB(os,nu(i)),n.buffers.color.setClear(os.r,os.g,os.b,x,r)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:_,addToRenderList:f}}function Np(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=p(null);let s=a,r=!1;function o(b,k,D,U,B){let W=!1;const V=h(U,D,k);s!==V&&(s=V,c(s.object)),W=m(b,U,D,B),W&&g(b,U,D,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,v(b,k,D,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,k,D){const U=D.wireframe===!0;let B=n[b.id];B===void 0&&(B={},n[b.id]=B);let W=B[k.id];W===void 0&&(W={},B[k.id]=W);let V=W[U];return V===void 0&&(V=p(l()),W[U]=V),V}function p(b){const k=[],D=[],U=[];for(let B=0;B<e;B++)k[B]=0,D[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:D,attributeDivisors:U,object:b,attributes:{},index:null}}function m(b,k,D,U){const B=s.attributes,W=k.attributes;let V=0;const J=D.getAttributes();for(const G in J)if(J[G].location>=0){const ft=B[G];let _t=W[G];if(_t===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(_t=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(_t=b.instanceColor)),ft===void 0||ft.attribute!==_t||_t&&ft.data!==_t.data)return!0;V++}return s.attributesNum!==V||s.index!==U}function g(b,k,D,U){const B={},W=k.attributes;let V=0;const J=D.getAttributes();for(const G in J)if(J[G].location>=0){let ft=W[G];ft===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor));const _t={};_t.attribute=ft,ft&&ft.data&&(_t.data=ft.data),B[G]=_t,V++}s.attributes=B,s.attributesNum=V,s.index=U}function _(){const b=s.newAttributes;for(let k=0,D=b.length;k<D;k++)b[k]=0}function f(b){d(b,0)}function d(b,k){const D=s.newAttributes,U=s.enabledAttributes,B=s.attributeDivisors;D[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),B[b]!==k&&(i.vertexAttribDivisor(b,k),B[b]=k)}function y(){const b=s.newAttributes,k=s.enabledAttributes;for(let D=0,U=k.length;D<U;D++)k[D]!==b[D]&&(i.disableVertexAttribArray(D),k[D]=0)}function x(b,k,D,U,B,W,V){V===!0?i.vertexAttribIPointer(b,k,D,B,W):i.vertexAttribPointer(b,k,D,U,B,W)}function v(b,k,D,U){_();const B=U.attributes,W=D.getAttributes(),V=k.defaultAttributeValues;for(const J in W){const G=W[J];if(G.location>=0){let ot=B[J];if(ot===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor)),ot!==void 0){const ft=ot.normalized,_t=ot.itemSize,Nt=t.get(ot);if(Nt===void 0)continue;const Yt=Nt.buffer,j=Nt.type,nt=Nt.bytesPerElement,ct=j===i.INT||j===i.UNSIGNED_INT||ot.gpuType===Bo;if(ot.isInterleavedBufferAttribute){const Z=ot.data,Tt=Z.stride,Ut=ot.offset;if(Z.isInstancedInterleavedBuffer){for(let Lt=0;Lt<G.locationSize;Lt++)d(G.location+Lt,Z.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Lt=0;Lt<G.locationSize;Lt++)f(G.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Lt=0;Lt<G.locationSize;Lt++)x(G.location+Lt,_t/G.locationSize,j,ft,Tt*nt,(Ut+_t/G.locationSize*Lt)*nt,ct)}else{if(ot.isInstancedBufferAttribute){for(let Z=0;Z<G.locationSize;Z++)d(G.location+Z,ot.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Z=0;Z<G.locationSize;Z++)f(G.location+Z);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Z=0;Z<G.locationSize;Z++)x(G.location+Z,_t/G.locationSize,j,ft,_t*nt,_t/G.locationSize*Z*nt,ct)}}else if(V!==void 0){const ft=V[J];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(G.location,ft);break;case 3:i.vertexAttrib3fv(G.location,ft);break;case 4:i.vertexAttrib4fv(G.location,ft);break;default:i.vertexAttrib1fv(G.location,ft)}}}}y()}function L(){P();for(const b in n){const k=n[b];for(const D in k){const U=k[D];for(const B in U)u(U[B].object),delete U[B];delete k[D]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;const k=n[b.id];for(const D in k){const U=k[D];for(const B in U)u(U[B].object),delete U[B];delete k[D]}delete n[b.id]}function C(b){for(const k in n){const D=n[k];if(D[b.id]===void 0)continue;const U=D[b.id];for(const B in U)u(U[B].object),delete U[B];delete D[b.id]}}function P(){w(),r=!0,s!==a&&(s=a,c(s.object))}function w(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:f,disableUnusedAttributes:y}}function Fp(i,t,e){let n;function a(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function r(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];e.update(m,n,1)}function l(c,u,h,p){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)r(c[g],u[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*p[_];e.update(g,n,1)}}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Op(i,t,e,n){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");a=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(C){return!(C!==cn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const P=C===Na&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Un&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Rn&&!P)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:L,maxSamples:T}}function Bp(i){const t=this;let e=null,n=0,a=!1,s=!1;const r=new ci,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const m=h.length!==0||p||n!==0||a;return a=p,n=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){e=u(h,p,0)},this.setState=function(h,p,m){const g=h.clippingPlanes,_=h.clipIntersection,f=h.clipShadows,d=i.get(h);if(!a||g===null||g.length===0||s&&!f)s?u(null):c();else{const y=s?0:n,x=y*4;let v=d.clippingState||null;l.value=v,v=u(g,p,x,m);for(let L=0;L!==x;++L)v[L]=e[L];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,p,m,g){const _=h!==null?h.length:0;let f=null;if(_!==0){if(f=l.value,g!==!0||f===null){const d=m+_*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<d)&&(f=new Float32Array(d));for(let x=0,v=m;x!==_;++x,v+=4)r.copy(h[x]).applyMatrix4(y,o),r.normal.toArray(f,v),f[v+3]=r.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function zp(i){let t=new WeakMap;function e(r,o){return o===Yr?r.mapping=$i:o===Kr&&(r.mapping=Qi),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Yr||o===Kr)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Jh(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",a),e(c.texture,r.mapping)}else return null}}return r}function a(r){const o=r.target;o.removeEventListener("dispose",a);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class ru extends iu{constructor(t=-1,e=1,n=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=n-t,r=n+t,o=a+e,l=a-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Gi=4,Vl=[.125,.215,.35,.446,.526,.582],mi=20,vr=new ru,Gl=new qt;let xr=null,yr=0,Mr=0,br=!1;const ui=(1+Math.sqrt(5))/2,Ni=1/ui,Wl=[new R(-ui,Ni,0),new R(ui,Ni,0),new R(-Ni,0,ui),new R(Ni,0,ui),new R(0,ui,-Ni),new R(0,ui,Ni),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Xl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,a=100){xr=this._renderer.getRenderTarget(),yr=this._renderer.getActiveCubeFace(),Mr=this._renderer.getActiveMipmapLevel(),br=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,a,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ql(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xr,yr,Mr),this._renderer.xr.enabled=br,t.scissorTest=!1,ls(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$i||t.mapping===Qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xr=this._renderer.getRenderTarget(),yr=this._renderer.getActiveCubeFace(),Mr=this._renderer.getActiveMipmapLevel(),br=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Na,format:cn,colorSpace:aa,depthBuffer:!1},a=jl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hp(s)),this._blurMaterial=Vp(s,t,e)}return a}_compileMaterial(t){const e=new Bt(this._lodPlanes[0],t);this._renderer.compile(e,vr)}_sceneToCubeUV(t,e,n,a){const o=new $e(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(Gl),u.toneMapping=Jn,u.autoClear=!1;const m=new le({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new Bt(new Xt,m);let _=!1;const f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,_=!0):(m.color.copy(Gl),_=!0);for(let d=0;d<6;d++){const y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const x=this._cubeSize;ls(a,y*x,d>2?x:0,x,x),u.setRenderTarget(a),_&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=h,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,a=t.mapping===$i||t.mapping===Qi;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ql());const s=a?this._cubemapMaterial:this._equirectMaterial,r=new Bt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;ls(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,vr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const a=this._lodPlanes.length;for(let s=1;s<a;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Wl[(a-s-1)%Wl.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,a,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,a,"latitudinal",s),this._halfBlur(r,t,n,n,a,"longitudinal",s)}_halfBlur(t,e,n,a,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Bt(this._lodPlanes[a],c),p=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*mi-1),_=s/g,f=isFinite(s)?1+Math.floor(u*_):mi;f>mi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${mi}`);const d=[];let y=0;for(let C=0;C<mi;++C){const P=C/_,w=Math.exp(-P*P/2);d.push(w),C===0?y+=w:C<f&&(y+=2*w)}for(let C=0;C<d.length;C++)d[C]=d[C]/y;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=d,p.latitudinal.value=r==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:x}=this;p.dTheta.value=g,p.mipInt.value=x-n;const v=this._sizeLods[a],L=3*v*(a>x-Gi?a-x+Gi:0),T=4*(this._cubeSize-v);ls(e,L,T,3*v,2*v),l.setRenderTarget(e),l.render(h,vr)}}function Hp(i){const t=[],e=[],n=[];let a=i;const s=i-Gi+1+Vl.length;for(let r=0;r<s;r++){const o=Math.pow(2,a);e.push(o);let l=1/o;r>i-Gi?l=Vl[r-i+Gi-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,_=3,f=2,d=1,y=new Float32Array(_*g*m),x=new Float32Array(f*g*m),v=new Float32Array(d*g*m);for(let T=0;T<m;T++){const C=T%3*2/3-1,P=T>2?0:-1,w=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];y.set(w,_*g*T),x.set(p,f*g*T);const b=[T,T,T,T,T,T];v.set(b,d*g*T)}const L=new we;L.setAttribute("position",new Ye(y,_)),L.setAttribute("uv",new Ye(x,f)),L.setAttribute("faceIndex",new Ye(v,d)),t.push(L),a>Gi&&a--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jl(i,t,e){const n=new xi(i,t,e);return n.texture.mapping=Hs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ls(i,t,e,n,a){i.viewport.set(t,e,n,a),i.scissor.set(t,e,n,a)}function Vp(i,t,e){const n=new Float32Array(mi),a=new R(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:qo(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function ql(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qo(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Yl(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function qo(){return`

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
	`}function Gp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Yr||l===Kr,u=l===$i||l===Qi;if(c||u){let h=t.get(o);const p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Xl(i)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const m=o.image;return c&&m&&m.height>0||u&&m&&a(m)?(e===null&&(e=new Xl(i)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function a(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Wp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let a;switch(n){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(n)}return t[n]=a,a}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const a=e(n);return a===null&&xa("THREE.WebGLRenderer: "+n+" extension not supported."),a}}}function Xp(i,t,e,n){const a={},s=new WeakMap;function r(h){const p=h.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);for(const g in p.morphAttributes){const _=p.morphAttributes[g];for(let f=0,d=_.length;f<d;f++)t.remove(_[f])}p.removeEventListener("dispose",r),delete a[p.id];const m=s.get(p);m&&(t.remove(m),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(h,p){return a[p.id]===!0||(p.addEventListener("dispose",r),a[p.id]=!0,e.memory.geometries++),p}function l(h){const p=h.attributes;for(const g in p)t.update(p[g],i.ARRAY_BUFFER);const m=h.morphAttributes;for(const g in m){const _=m[g];for(let f=0,d=_.length;f<d;f++)t.update(_[f],i.ARRAY_BUFFER)}}function c(h){const p=[],m=h.index,g=h.attributes.position;let _=0;if(m!==null){const y=m.array;_=m.version;for(let x=0,v=y.length;x<v;x+=3){const L=y[x+0],T=y[x+1],C=y[x+2];p.push(L,T,T,C,C,L)}}else if(g!==void 0){const y=g.array;_=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const L=x+0,T=x+1,C=x+2;p.push(L,T,T,C,C,L)}}else return;const f=new(Kc(p)?eu:tu)(p,1);f.version=_;const d=s.get(h);d&&t.remove(d),s.set(h,f)}function u(h){const p=s.get(h);if(p){const m=h.index;m!==null&&p.version<m.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function jp(i,t,e){let n;function a(p){n=p}let s,r;function o(p){s=p.type,r=p.bytesPerElement}function l(p,m){i.drawElements(n,m,s,p*r),e.update(m,n,1)}function c(p,m,g){g!==0&&(i.drawElementsInstanced(n,m,s,p*r,g),e.update(m,n,g))}function u(p,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,p,0,g);let f=0;for(let d=0;d<g;d++)f+=m[d];e.update(f,n,1)}function h(p,m,g,_){if(g===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<p.length;d++)c(p[d]/r,m[d],_[d]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,s,p,0,_,0,g);let d=0;for(let y=0;y<g;y++)d+=m[y]*_[y];e.update(d,n,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function qp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function a(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:a,update:n}}function Yp(i,t,e){const n=new WeakMap,a=new he;function s(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let p=n.get(o);if(p===void 0||p.count!==h){let b=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var m=b;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),f===!0&&(v=3);let L=o.attributes.position.count*v,T=1;L>t.maxTextureSize&&(T=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const C=new Float32Array(L*T*4*h),P=new Zc(C,L,T,h);P.type=Rn,P.needsUpdate=!0;const w=v*4;for(let k=0;k<h;k++){const D=d[k],U=y[k],B=x[k],W=L*T*4*k;for(let V=0;V<D.count;V++){const J=V*w;g===!0&&(a.fromBufferAttribute(D,V),C[W+J+0]=a.x,C[W+J+1]=a.y,C[W+J+2]=a.z,C[W+J+3]=0),_===!0&&(a.fromBufferAttribute(U,V),C[W+J+4]=a.x,C[W+J+5]=a.y,C[W+J+6]=a.z,C[W+J+7]=0),f===!0&&(a.fromBufferAttribute(B,V),C[W+J+8]=a.x,C[W+J+9]=a.y,C[W+J+10]=a.z,C[W+J+11]=B.itemSize===4?a.w:1)}}p={count:h,texture:P,size:new it(L,T)},n.set(o,p),o.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function Kp(i,t,e,n){let a=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(a.get(h)!==c&&(t.update(h),a.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;a.get(p)!==c&&(p.update(),a.set(p,c))}return h}function r(){a=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}class ou extends We{constructor(t,e,n,a,s,r,o,l,c,u=Yi){if(u!==Yi&&u!==ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Yi&&(n=vi),n===void 0&&u===ea&&(n=ta),super(null,a,s,r,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:hn,this.minFilter=l!==void 0?l:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const lu=new We,Kl=new ou(1,1),cu=new Zc,uu=new Dh,hu=new au,Jl=[],Zl=[],$l=new Float32Array(16),Ql=new Float32Array(9),tc=new Float32Array(4);function ra(i,t,e){const n=i[0];if(n<=0||n>0)return i;const a=t*e;let s=Jl[a];if(s===void 0&&(s=new Float32Array(a),Jl[a]=s),t!==0){n.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(s,o)}return s}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gs(i,t){let e=Zl[t];e===void 0&&(e=new Int32Array(t),Zl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function $p(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function Qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function tm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;tc.set(n),i.uniformMatrix2fv(this.addr,!1,tc),Pe(e,n)}}function em(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Ql.set(n),i.uniformMatrix3fv(this.addr,!1,Ql),Pe(e,n)}}function nm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;$l.set(n),i.uniformMatrix4fv(this.addr,!1,$l),Pe(e,n)}}function im(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function om(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function hm(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?(Kl.compareFunction=Yc,s=Kl):s=lu,e.setTexture2D(t||s,a)}function dm(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTexture3D(t||uu,a)}function fm(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTextureCube(t||hu,a)}function pm(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTexture2DArray(t||cu,a)}function mm(i){switch(i){case 5126:return Jp;case 35664:return Zp;case 35665:return $p;case 35666:return Qp;case 35674:return tm;case 35675:return em;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return am;case 35668:case 35672:return sm;case 35669:case 35673:return rm;case 5125:return om;case 36294:return lm;case 36295:return cm;case 36296:return um;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return pm}}function gm(i,t){i.uniform1fv(this.addr,t)}function _m(i,t){const e=ra(t,this.size,2);i.uniform2fv(this.addr,e)}function vm(i,t){const e=ra(t,this.size,3);i.uniform3fv(this.addr,e)}function xm(i,t){const e=ra(t,this.size,4);i.uniform4fv(this.addr,e)}function ym(i,t){const e=ra(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mm(i,t){const e=ra(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bm(i,t){const e=ra(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sm(i,t){i.uniform1iv(this.addr,t)}function wm(i,t){i.uniform2iv(this.addr,t)}function Em(i,t){i.uniform3iv(this.addr,t)}function Tm(i,t){i.uniform4iv(this.addr,t)}function Am(i,t){i.uniform1uiv(this.addr,t)}function Rm(i,t){i.uniform2uiv(this.addr,t)}function Cm(i,t){i.uniform3uiv(this.addr,t)}function Pm(i,t){i.uniform4uiv(this.addr,t)}function km(i,t,e){const n=this.cache,a=t.length,s=Gs(e,a);Ce(n,s)||(i.uniform1iv(this.addr,s),Pe(n,s));for(let r=0;r!==a;++r)e.setTexture2D(t[r]||lu,s[r])}function Lm(i,t,e){const n=this.cache,a=t.length,s=Gs(e,a);Ce(n,s)||(i.uniform1iv(this.addr,s),Pe(n,s));for(let r=0;r!==a;++r)e.setTexture3D(t[r]||uu,s[r])}function Im(i,t,e){const n=this.cache,a=t.length,s=Gs(e,a);Ce(n,s)||(i.uniform1iv(this.addr,s),Pe(n,s));for(let r=0;r!==a;++r)e.setTextureCube(t[r]||hu,s[r])}function Dm(i,t,e){const n=this.cache,a=t.length,s=Gs(e,a);Ce(n,s)||(i.uniform1iv(this.addr,s),Pe(n,s));for(let r=0;r!==a;++r)e.setTexture2DArray(t[r]||cu,s[r])}function Um(i){switch(i){case 5126:return gm;case 35664:return _m;case 35665:return vm;case 35666:return xm;case 35674:return ym;case 35675:return Mm;case 35676:return bm;case 5124:case 35670:return Sm;case 35667:case 35671:return wm;case 35668:case 35672:return Em;case 35669:case 35673:return Tm;case 5125:return Am;case 36294:return Rm;case 36295:return Cm;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Dm}}class Nm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mm(e.type)}}class Fm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Um(e.type)}}class Om{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(t,e[o.id],n)}}}const Sr=/(\w+)(\])?(\[|\.)?/g;function ec(i,t){i.seq.push(t),i.map[t.id]=t}function Bm(i,t,e){const n=i.name,a=n.length;for(Sr.lastIndex=0;;){const s=Sr.exec(n),r=Sr.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){ec(e,c===void 0?new Nm(o,i,t):new Fm(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Om(o),ec(e,h)),e=h}}}class As{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const s=t.getActiveUniform(e,a),r=t.getUniformLocation(e,s.name);Bm(s,r,this)}}setValue(t,e,n,a){const s=this.map[e];s!==void 0&&s.setValue(t,n,a)}setOptional(t,e,n){const a=e[n];a!==void 0&&this.setValue(t,n,a)}static upload(t,e,n,a){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,e){const n=[];for(let a=0,s=t.length;a!==s;++a){const r=t[a];r.id in e&&n.push(r)}return n}}function nc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const zm=37297;let Hm=0;function Vm(i,t){const e=i.split(`
`),n=[],a=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=a;r<s;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const ic=new Vt;function Gm(i){Qt._getMatrix(ic,Qt.workingColorSpace,i);const t=`mat3( ${ic.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case Vs:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ac(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=i.getShaderInfoLog(t).trim();if(n&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+a+`

`+Vm(i.getShaderSource(t),r)}else return a}function Wm(i,t){const e=Gm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xm(i,t){let e;switch(t){case lh:e="Linear";break;case ch:e="Reinhard";break;case uh:e="Cineon";break;case Uc:e="ACESFilmic";break;case dh:e="AgX";break;case fh:e="Neutral";break;case hh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const cs=new R;function jm(){Qt.getLuminanceCoefficients(cs);const i=cs.x.toFixed(4),t=cs.y.toFixed(4),e=cs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function Ym(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Km(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const s=i.getActiveAttrib(t,a),r=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function ya(i){return i!==""}function sc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ao(i){return i.replace(Jm,$m)}const Zm=new Map;function $m(i,t){let e=Wt[t];if(e===void 0){const n=Zm.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ao(e)}const Qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oc(i){return i.replace(Qm,tg)}function tg(i,t,e,n){let a="";for(let s=parseInt(t);s<parseInt(e);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function lc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function eg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ic?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tn&&(t="SHADOWMAP_TYPE_VSM"),t}function ng(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $i:case Qi:t="ENVMAP_TYPE_CUBE";break;case Hs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ig(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Qi:t="ENVMAP_MODE_REFRACTION";break}return t}function ag(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dc:t="ENVMAP_BLENDING_MULTIPLY";break;case rh:t="ENVMAP_BLENDING_MIX";break;case oh:t="ENVMAP_BLENDING_ADD";break}return t}function sg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function rg(i,t,e,n){const a=i.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=eg(e),c=ng(e),u=ig(e),h=ag(e),p=sg(e),m=qm(e),g=Ym(s),_=a.createProgram();let f,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ya).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ya).join(`
`),d.length>0&&(d+=`
`)):(f=[lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),d=[lc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?Xm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Wm("linearToOutputTexel",e.outputColorSpace),jm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),r=Ao(r),r=sc(r,e),r=rc(r,e),o=Ao(o),o=sc(o,e),o=rc(o,e),r=oc(r),o=oc(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",e.glslVersion===Ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=y+f+r,v=y+d+o,L=nc(a,a.VERTEX_SHADER,x),T=nc(a,a.FRAGMENT_SHADER,v);a.attachShader(_,L),a.attachShader(_,T),e.index0AttributeName!==void 0?a.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function C(k){if(i.debug.checkShaderErrors){const D=a.getProgramInfoLog(_).trim(),U=a.getShaderInfoLog(L).trim(),B=a.getShaderInfoLog(T).trim();let W=!0,V=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,_,L,T);else{const J=ac(a,L,"vertex"),G=ac(a,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+D+`
`+J+`
`+G)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||B==="")&&(V=!1);V&&(k.diagnostics={runnable:W,programLog:D,vertexShader:{log:U,prefix:f},fragmentShader:{log:B,prefix:d}})}a.deleteShader(L),a.deleteShader(T),P=new As(a,_),w=Km(a,_)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=a.getProgramParameter(_,zm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=T,this}let og=0;class lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,a=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new cg(t),e.set(t,n)),n}}class cg{constructor(t){this.id=og++,this.code=t,this.usedTimes=0}}function ug(i,t,e,n,a,s,r){const o=new $c,l=new lg,c=new Set,u=[],h=a.logarithmicDepthBuffer,p=a.vertexTextures;let m=a.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function f(w,b,k,D,U){const B=D.fog,W=U.geometry,V=w.isMeshStandardMaterial?D.environment:null,J=(w.isMeshStandardMaterial?e:t).get(w.envMap||V),G=J&&J.mapping===Hs?J.image.height:null,ot=g[w.type];w.precision!==null&&(m=a.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));const ft=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_t=ft!==void 0?ft.length:0;let Nt=0;W.morphAttributes.position!==void 0&&(Nt=1),W.morphAttributes.normal!==void 0&&(Nt=2),W.morphAttributes.color!==void 0&&(Nt=3);let Yt,j,nt,ct;if(ot){const re=pn[ot];Yt=re.vertexShader,j=re.fragmentShader}else Yt=w.vertexShader,j=w.fragmentShader,l.update(w),nt=l.getVertexShaderID(w),ct=l.getFragmentShaderID(w);const Z=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Ut=U.isInstancedMesh===!0,Lt=U.isBatchedMesh===!0,$t=!!w.map,$=!!w.matcap,st=!!J,A=!!w.aoMap,Pt=!!w.lightMap,et=!!w.bumpMap,yt=!!w.normalMap,lt=!!w.displacementMap,It=!!w.emissiveMap,vt=!!w.metalnessMap,E=!!w.roughnessMap,M=w.anisotropy>0,O=w.clearcoat>0,q=w.dispersion>0,tt=w.iridescence>0,Y=w.sheen>0,Et=w.transmission>0,ht=M&&!!w.anisotropyMap,xt=O&&!!w.clearcoatMap,jt=O&&!!w.clearcoatNormalMap,at=O&&!!w.clearcoatRoughnessMap,bt=tt&&!!w.iridescenceMap,Dt=tt&&!!w.iridescenceThicknessMap,Ft=Y&&!!w.sheenColorMap,St=Y&&!!w.sheenRoughnessMap,Kt=!!w.specularMap,Gt=!!w.specularColorMap,fe=!!w.specularIntensityMap,I=Et&&!!w.transmissionMap,dt=Et&&!!w.thicknessMap,X=!!w.gradientMap,K=!!w.alphaMap,gt=w.alphaTest>0,pt=!!w.alphaHash,zt=!!w.extensions;let be=Jn;w.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(be=i.toneMapping);const Ne={shaderID:ot,shaderType:w.type,shaderName:w.name,vertexShader:Yt,fragmentShader:j,defines:w.defines,customVertexShaderID:nt,customFragmentShaderID:ct,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:Lt,batchingColor:Lt&&U._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&U.instanceColor!==null,instancingMorph:Ut&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:aa,alphaToCoverage:!!w.alphaToCoverage,map:$t,matcap:$,envMap:st,envMapMode:st&&J.mapping,envMapCubeUVHeight:G,aoMap:A,lightMap:Pt,bumpMap:et,normalMap:yt,displacementMap:p&&lt,emissiveMap:It,normalMapObjectSpace:yt&&w.normalMapType===_h,normalMapTangentSpace:yt&&w.normalMapType===qc,metalnessMap:vt,roughnessMap:E,anisotropy:M,anisotropyMap:ht,clearcoat:O,clearcoatMap:xt,clearcoatNormalMap:jt,clearcoatRoughnessMap:at,dispersion:q,iridescence:tt,iridescenceMap:bt,iridescenceThicknessMap:Dt,sheen:Y,sheenColorMap:Ft,sheenRoughnessMap:St,specularMap:Kt,specularColorMap:Gt,specularIntensityMap:fe,transmission:Et,transmissionMap:I,thicknessMap:dt,gradientMap:X,opaque:w.transparent===!1&&w.blending===qi&&w.alphaToCoverage===!1,alphaMap:K,alphaTest:gt,alphaHash:pt,combine:w.combine,mapUv:$t&&_(w.map.channel),aoMapUv:A&&_(w.aoMap.channel),lightMapUv:Pt&&_(w.lightMap.channel),bumpMapUv:et&&_(w.bumpMap.channel),normalMapUv:yt&&_(w.normalMap.channel),displacementMapUv:lt&&_(w.displacementMap.channel),emissiveMapUv:It&&_(w.emissiveMap.channel),metalnessMapUv:vt&&_(w.metalnessMap.channel),roughnessMapUv:E&&_(w.roughnessMap.channel),anisotropyMapUv:ht&&_(w.anisotropyMap.channel),clearcoatMapUv:xt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:jt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:St&&_(w.sheenRoughnessMap.channel),specularMapUv:Kt&&_(w.specularMap.channel),specularColorMapUv:Gt&&_(w.specularColorMap.channel),specularIntensityMapUv:fe&&_(w.specularIntensityMap.channel),transmissionMapUv:I&&_(w.transmissionMap.channel),thicknessMapUv:dt&&_(w.thicknessMap.channel),alphaMapUv:K&&_(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(yt||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&($t||K),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Tt,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Nt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:$t&&w.map.isVideoTexture===!0&&Qt.getTransfer(w.map.colorSpace)===ce,decodeVideoTextureEmissive:It&&w.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(w.emissiveMap.colorSpace)===ce,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ie,flipSided:w.side===qe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:zt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&w.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function d(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const k in w.defines)b.push(k),b.push(w.defines[k]);return w.isRawShaderMaterial===!1&&(y(b,w),x(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function y(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function x(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){const b=g[w.type];let k;if(b){const D=pn[b];k=jh.clone(D.uniforms)}else k=w.uniforms;return k}function L(w,b){let k;for(let D=0,U=u.length;D<U;D++){const B=u[D];if(B.cacheKey===b){k=B,++k.usedTimes;break}}return k===void 0&&(k=new rg(i,b,w,s),u.push(k)),k}function T(w){if(--w.usedTimes===0){const b=u.indexOf(w);u[b]=u[u.length-1],u.pop(),w.destroy()}}function C(w){l.remove(w)}function P(){l.dispose()}return{getParameters:f,getProgramCacheKey:d,getUniforms:v,acquireProgram:L,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:P}}function hg(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function a(r,o,l){i.get(r)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:a,dispose:s}}function dg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function cc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function uc(){const i=[];let t=0;const e=[],n=[],a=[];function s(){t=0,e.length=0,n.length=0,a.length=0}function r(h,p,m,g,_,f){let d=i[t];return d===void 0?(d={id:h.id,object:h,geometry:p,material:m,groupOrder:g,renderOrder:h.renderOrder,z:_,group:f},i[t]=d):(d.id=h.id,d.object=h,d.geometry=p,d.material=m,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=_,d.group=f),t++,d}function o(h,p,m,g,_,f){const d=r(h,p,m,g,_,f);m.transmission>0?n.push(d):m.transparent===!0?a.push(d):e.push(d)}function l(h,p,m,g,_,f){const d=r(h,p,m,g,_,f);m.transmission>0?n.unshift(d):m.transparent===!0?a.unshift(d):e.unshift(d)}function c(h,p){e.length>1&&e.sort(h||dg),n.length>1&&n.sort(p||cc),a.length>1&&a.sort(p||cc)}function u(){for(let h=t,p=i.length;h<p;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:a,init:s,push:o,unshift:l,finish:u,sort:c}}function fg(){let i=new WeakMap;function t(n,a){const s=i.get(n);let r;return s===void 0?(r=new uc,i.set(n,[r])):a>=s.length?(r=new uc,s.push(r)):r=s[a],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function pg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new qt};break;case"SpotLight":e={position:new R,direction:new R,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function mg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let gg=0;function _g(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vg(i){const t=new pg,e=mg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const a=new R,s=new de,r=new de;function o(c){let u=0,h=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,g=0,_=0,f=0,d=0,y=0,x=0,v=0,L=0,T=0,C=0;c.sort(_g);for(let w=0,b=c.length;w<b;w++){const k=c[w],D=k.color,U=k.intensity,B=k.distance,W=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=D.r*U,h+=D.g*U,p+=D.b*U;else if(k.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(k.sh.coefficients[V],U);C++}else if(k.isDirectionalLight){const V=t.get(k);if(V.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const J=k.shadow,G=e.get(k);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=k.shadow.matrix,y++}n.directional[m]=V,m++}else if(k.isSpotLight){const V=t.get(k);V.position.setFromMatrixPosition(k.matrixWorld),V.color.copy(D).multiplyScalar(U),V.distance=B,V.coneCos=Math.cos(k.angle),V.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),V.decay=k.decay,n.spot[_]=V;const J=k.shadow;if(k.map&&(n.spotLightMap[L]=k.map,L++,J.updateMatrices(k),k.castShadow&&T++),n.spotLightMatrix[_]=J.matrix,k.castShadow){const G=e.get(k);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=W,v++}_++}else if(k.isRectAreaLight){const V=t.get(k);V.color.copy(D).multiplyScalar(U),V.halfWidth.set(k.width*.5,0,0),V.halfHeight.set(0,k.height*.5,0),n.rectArea[f]=V,f++}else if(k.isPointLight){const V=t.get(k);if(V.color.copy(k.color).multiplyScalar(k.intensity),V.distance=k.distance,V.decay=k.decay,k.castShadow){const J=k.shadow,G=e.get(k);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,G.shadowCameraNear=J.camera.near,G.shadowCameraFar=J.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=k.shadow.matrix,x++}n.point[g]=V,g++}else if(k.isHemisphereLight){const V=t.get(k);V.skyColor.copy(k.color).multiplyScalar(U),V.groundColor.copy(k.groundColor).multiplyScalar(U),n.hemi[d]=V,d++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;const P=n.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==f||P.hemiLength!==d||P.numDirectionalShadows!==y||P.numPointShadows!==x||P.numSpotShadows!==v||P.numSpotMaps!==L||P.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=f,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=f,P.hemiLength=d,P.numDirectionalShadows=y,P.numPointShadows=x,P.numSpotShadows=v,P.numSpotMaps=L,P.numLightProbes=C,n.version=gg++)}function l(c,u){let h=0,p=0,m=0,g=0,_=0;const f=u.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){const x=c[d];if(x.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(f),h++}else if(x.isSpotLight){const v=n.spot[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(f),m++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(f),r.identity(),s.copy(x.matrixWorld),s.premultiply(f),r.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const v=n.point[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(f),p++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:n}}function hc(i){const t=new vg(i),e=[],n=[];function a(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function r(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function xg(i){let t=new WeakMap;function e(a,s=0){const r=t.get(a);let o;return r===void 0?(o=new hc(i),t.set(a,[o])):s>=r.length?(o=new hc(i),r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class yg extends ei{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Mg extends ei{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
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
}`;function wg(i,t,e){let n=new jo;const a=new it,s=new it,r=new he,o=new yg({depthPacking:gh}),l=new Mg,c={},u=e.maxTextureSize,h={[$n]:qe,[qe]:$n,[Ie]:Ie},p=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:bg,fragmentShader:Sg}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const g=new we;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Bt(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lc;let d=this.type;this.render=function(T,C,P){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;const w=i.getRenderTarget(),b=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Kn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=d!==Tn&&this.type===Tn,B=d===Tn&&this.type!==Tn;for(let W=0,V=T.length;W<V;W++){const J=T[W],G=J.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);const ot=G.getFrameExtents();if(a.multiply(ot),s.copy(G.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(s.x=Math.floor(u/ot.x),a.x=s.x*ot.x,G.mapSize.x=s.x),a.y>u&&(s.y=Math.floor(u/ot.y),a.y=s.y*ot.y,G.mapSize.y=s.y)),G.map===null||U===!0||B===!0){const _t=this.type!==Tn?{minFilter:hn,magFilter:hn}:{};G.map!==null&&G.map.dispose(),G.map=new xi(a.x,a.y,_t),G.map.texture.name=J.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const ft=G.getViewportCount();for(let _t=0;_t<ft;_t++){const Nt=G.getViewport(_t);r.set(s.x*Nt.x,s.y*Nt.y,s.x*Nt.z,s.y*Nt.w),D.viewport(r),G.updateMatrices(J,_t),n=G.getFrustum(),v(C,P,G.camera,J,this.type)}G.isPointLightShadow!==!0&&this.type===Tn&&y(G,P),G.needsUpdate=!1}d=this.type,f.needsUpdate=!1,i.setRenderTarget(w,b,k)};function y(T,C){const P=t.update(_);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new xi(a.x,a.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,P,p,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,P,m,_,null)}function x(T,C,P,w){let b=null;const k=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)b=k;else if(b=P.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const D=b.uuid,U=C.uuid;let B=c[D];B===void 0&&(B={},c[D]=B);let W=B[U];W===void 0&&(W=b.clone(),B[U]=W,C.addEventListener("dispose",L)),b=W}if(b.visible=C.visible,b.wireframe=C.wireframe,w===Tn?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:h[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=i.properties.get(b);D.light=P}return b}function v(T,C,P,w,b){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Tn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const U=t.update(T),B=T.material;if(Array.isArray(B)){const W=U.groups;for(let V=0,J=W.length;V<J;V++){const G=W[V],ot=B[G.materialIndex];if(ot&&ot.visible){const ft=x(T,ot,w,b);T.onBeforeShadow(i,T,C,P,U,ft,G),i.renderBufferDirect(P,null,U,ft,T,G),T.onAfterShadow(i,T,C,P,U,ft,G)}}}else if(B.visible){const W=x(T,B,w,b);T.onBeforeShadow(i,T,C,P,U,W,null),i.renderBufferDirect(P,null,U,W,T,null),T.onAfterShadow(i,T,C,P,U,W,null)}}const D=T.children;for(let U=0,B=D.length;U<B;U++)v(D[U],C,P,w,b)}function L(T){T.target.removeEventListener("dispose",L);for(const P in c){const w=c[P],b=T.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const Eg={[Hr]:Vr,[Gr]:jr,[Wr]:qr,[Zi]:Xr,[Vr]:Hr,[jr]:Gr,[qr]:Wr,[Xr]:Zi};function Tg(i,t){function e(){let I=!1;const dt=new he;let X=null;const K=new he(0,0,0,0);return{setMask:function(gt){X!==gt&&!I&&(i.colorMask(gt,gt,gt,gt),X=gt)},setLocked:function(gt){I=gt},setClear:function(gt,pt,zt,be,Ne){Ne===!0&&(gt*=be,pt*=be,zt*=be),dt.set(gt,pt,zt,be),K.equals(dt)===!1&&(i.clearColor(gt,pt,zt,be),K.copy(dt))},reset:function(){I=!1,X=null,K.set(-1,0,0,0)}}}function n(){let I=!1,dt=!1,X=null,K=null,gt=null;return{setReversed:function(pt){if(dt!==pt){const zt=t.get("EXT_clip_control");dt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const be=gt;gt=null,this.setClear(be)}dt=pt},getReversed:function(){return dt},setTest:function(pt){pt?Z(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(pt){X!==pt&&!I&&(i.depthMask(pt),X=pt)},setFunc:function(pt){if(dt&&(pt=Eg[pt]),K!==pt){switch(pt){case Hr:i.depthFunc(i.NEVER);break;case Vr:i.depthFunc(i.ALWAYS);break;case Gr:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case Wr:i.depthFunc(i.EQUAL);break;case Xr:i.depthFunc(i.GEQUAL);break;case jr:i.depthFunc(i.GREATER);break;case qr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=pt}},setLocked:function(pt){I=pt},setClear:function(pt){gt!==pt&&(dt&&(pt=1-pt),i.clearDepth(pt),gt=pt)},reset:function(){I=!1,X=null,K=null,gt=null,dt=!1}}}function a(){let I=!1,dt=null,X=null,K=null,gt=null,pt=null,zt=null,be=null,Ne=null;return{setTest:function(re){I||(re?Z(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(re){dt!==re&&!I&&(i.stencilMask(re),dt=re)},setFunc:function(re,an,xn){(X!==re||K!==an||gt!==xn)&&(i.stencilFunc(re,an,xn),X=re,K=an,gt=xn)},setOp:function(re,an,xn){(pt!==re||zt!==an||be!==xn)&&(i.stencilOp(re,an,xn),pt=re,zt=an,be=xn)},setLocked:function(re){I=re},setClear:function(re){Ne!==re&&(i.clearStencil(re),Ne=re)},reset:function(){I=!1,dt=null,X=null,K=null,gt=null,pt=null,zt=null,be=null,Ne=null}}}const s=new e,r=new n,o=new a,l=new WeakMap,c=new WeakMap;let u={},h={},p=new WeakMap,m=[],g=null,_=!1,f=null,d=null,y=null,x=null,v=null,L=null,T=null,C=new qt(0,0,0),P=0,w=!1,b=null,k=null,D=null,U=null,B=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,J=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=J>=2);let ot=null,ft={};const _t=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Yt=new he().fromArray(_t),j=new he().fromArray(Nt);function nt(I,dt,X,K){const gt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(I,pt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<X;zt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(dt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return pt}const ct={};ct[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),r.setFunc(Zi),et(!1),yt(_l),Z(i.CULL_FACE),A(Kn);function Z(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Tt(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function Ut(I,dt){return h[I]!==dt?(i.bindFramebuffer(I,dt),h[I]=dt,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=dt),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Lt(I,dt){let X=m,K=!1;if(I){X=p.get(dt),X===void 0&&(X=[],p.set(dt,X));const gt=I.textures;if(X.length!==gt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,zt=gt.length;pt<zt;pt++)X[pt]=i.COLOR_ATTACHMENT0+pt;X.length=gt.length,K=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,K=!0);K&&i.drawBuffers(X)}function $t(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const $={[pi]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Wu]:i.FUNC_REVERSE_SUBTRACT};$[Xu]=i.MIN,$[ju]=i.MAX;const st={[qu]:i.ZERO,[Yu]:i.ONE,[Ku]:i.SRC_COLOR,[Br]:i.SRC_ALPHA,[eh]:i.SRC_ALPHA_SATURATE,[Qu]:i.DST_COLOR,[Zu]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[zr]:i.ONE_MINUS_SRC_ALPHA,[th]:i.ONE_MINUS_DST_COLOR,[$u]:i.ONE_MINUS_DST_ALPHA,[nh]:i.CONSTANT_COLOR,[ih]:i.ONE_MINUS_CONSTANT_COLOR,[ah]:i.CONSTANT_ALPHA,[sh]:i.ONE_MINUS_CONSTANT_ALPHA};function A(I,dt,X,K,gt,pt,zt,be,Ne,re){if(I===Kn){_===!0&&(Tt(i.BLEND),_=!1);return}if(_===!1&&(Z(i.BLEND),_=!0),I!==Vu){if(I!==f||re!==w){if((d!==pi||v!==pi)&&(i.blendEquation(i.FUNC_ADD),d=pi,v=pi),re)switch(I){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case je:i.blendFunc(i.ONE,i.ONE);break;case vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case je:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,x=null,L=null,T=null,C.set(0,0,0),P=0,f=I,w=re}return}gt=gt||dt,pt=pt||X,zt=zt||K,(dt!==d||gt!==v)&&(i.blendEquationSeparate($[dt],$[gt]),d=dt,v=gt),(X!==y||K!==x||pt!==L||zt!==T)&&(i.blendFuncSeparate(st[X],st[K],st[pt],st[zt]),y=X,x=K,L=pt,T=zt),(be.equals(C)===!1||Ne!==P)&&(i.blendColor(be.r,be.g,be.b,Ne),C.copy(be),P=Ne),f=I,w=!1}function Pt(I,dt){I.side===Ie?Tt(i.CULL_FACE):Z(i.CULL_FACE);let X=I.side===qe;dt&&(X=!X),et(X),I.blending===qi&&I.transparent===!1?A(Kn):A(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),s.setMask(I.colorWrite);const K=I.stencilWrite;o.setTest(K),K&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),It(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(I){b!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),b=I)}function yt(I){I!==zu?(Z(i.CULL_FACE),I!==k&&(I===_l?i.cullFace(i.BACK):I===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),k=I}function lt(I){I!==D&&(V&&i.lineWidth(I),D=I)}function It(I,dt,X){I?(Z(i.POLYGON_OFFSET_FILL),(U!==dt||B!==X)&&(i.polygonOffset(dt,X),U=dt,B=X)):Tt(i.POLYGON_OFFSET_FILL)}function vt(I){I?Z(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function E(I){I===void 0&&(I=i.TEXTURE0+W-1),ot!==I&&(i.activeTexture(I),ot=I)}function M(I,dt,X){X===void 0&&(ot===null?X=i.TEXTURE0+W-1:X=ot);let K=ft[X];K===void 0&&(K={type:void 0,texture:void 0},ft[X]=K),(K.type!==I||K.texture!==dt)&&(ot!==X&&(i.activeTexture(X),ot=X),i.bindTexture(I,dt||ct[I]),K.type=I,K.texture=dt)}function O(){const I=ft[ot];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ft(I){Yt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Yt.copy(I))}function St(I){j.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),j.copy(I))}function Kt(I,dt){let X=c.get(dt);X===void 0&&(X=new WeakMap,c.set(dt,X));let K=X.get(I);K===void 0&&(K=i.getUniformBlockIndex(dt,I.name),X.set(I,K))}function Gt(I,dt){const K=c.get(dt).get(I);l.get(dt)!==K&&(i.uniformBlockBinding(dt,K,I.__bindingPointIndex),l.set(dt,K))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ot=null,ft={},h={},p=new WeakMap,m=[],g=null,_=!1,f=null,d=null,y=null,x=null,v=null,L=null,T=null,C=new qt(0,0,0),P=0,w=!1,b=null,k=null,D=null,U=null,B=null,Yt.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Z,disable:Tt,bindFramebuffer:Ut,drawBuffers:Lt,useProgram:$t,setBlending:A,setMaterial:Pt,setFlipSided:et,setCullFace:yt,setLineWidth:lt,setPolygonOffset:It,setScissorTest:vt,activeTexture:E,bindTexture:M,unbindTexture:O,compressedTexImage2D:q,compressedTexImage3D:tt,texImage2D:bt,texImage3D:Dt,updateUBOMapping:Kt,uniformBlockBinding:Gt,texStorage2D:jt,texStorage3D:at,texSubImage2D:Y,texSubImage3D:Et,compressedTexSubImage2D:ht,compressedTexSubImage3D:xt,scissor:Ft,viewport:St,reset:fe}}function dc(i,t,e,n){const a=Ag(n);switch(e){case zc:return i*t;case Vc:return i*t;case Gc:return i*t*2;case Wc:return i*t/a.components*a.byteLength;case Vo:return i*t/a.components*a.byteLength;case Xc:return i*t*2/a.components*a.byteLength;case Go:return i*t*2/a.components*a.byteLength;case Hc:return i*t*3/a.components*a.byteLength;case cn:return i*t*4/a.components*a.byteLength;case Wo:return i*t*4/a.components*a.byteLength;case bs:case Ss:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ws:case Es:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qr:case eo:return Math.max(i,16)*Math.max(t,8)/4;case $r:case to:return Math.max(i,8)*Math.max(t,8)/2;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ro:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case lo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case co:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case uo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ho:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ts:case yo:case Mo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jc:case bo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case So:case wo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ag(i){switch(i){case Un:case Fc:return{byteLength:1,components:1};case Ea:case Oc:case Na:return{byteLength:2,components:1};case zo:case Ho:return{byteLength:2,components:4};case vi:case Bo:case Rn:return{byteLength:4,components:1};case Bc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Rg(i,t,e,n,a,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,u=new WeakMap;let h;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,M){return m?new OffscreenCanvas(E,M):ks("canvas")}function _(E,M,O){let q=1;const tt=vt(E);if((tt.width>O||tt.height>O)&&(q=O/Math.max(tt.width,tt.height)),q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Y=Math.floor(q*tt.width),Et=Math.floor(q*tt.height);h===void 0&&(h=g(Y,Et));const ht=M?g(Y,Et):h;return ht.width=Y,ht.height=Et,ht.getContext("2d").drawImage(E,0,0,Y,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+Et+")."),ht}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),E;return E}function f(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(E,M,O,q,tt=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=M;if(M===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),M===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),M===i.RGBA){const Et=tt?Vs:Qt.getTransfer(q);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=Et===ce?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(E,M){let O;return E?M===null||M===vi||M===ta?O=i.DEPTH24_STENCIL8:M===Rn?O=i.DEPTH32F_STENCIL8:M===Ea&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===vi||M===ta?O=i.DEPTH_COMPONENT24:M===Rn?O=i.DEPTH_COMPONENT32F:M===Ea&&(O=i.DEPTH_COMPONENT16),O}function L(E,M){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==hn&&E.minFilter!==gn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function T(E){const M=E.target;M.removeEventListener("dispose",T),P(M),M.isVideoTexture&&u.delete(M)}function C(E){const M=E.target;M.removeEventListener("dispose",C),b(M)}function P(E){const M=n.get(E);if(M.__webglInit===void 0)return;const O=E.source,q=p.get(O);if(q){const tt=q[M.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(E),Object.keys(q).length===0&&p.delete(O)}n.remove(E)}function w(E){const M=n.get(E);i.deleteTexture(M.__webglTexture);const O=E.source,q=p.get(O);delete q[M.__cacheKey],r.memory.textures--}function b(E){const M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(M.__webglFramebuffer[q]))for(let tt=0;tt<M.__webglFramebuffer[q].length;tt++)i.deleteFramebuffer(M.__webglFramebuffer[q][tt]);else i.deleteFramebuffer(M.__webglFramebuffer[q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[q])}else{if(Array.isArray(M.__webglFramebuffer))for(let q=0;q<M.__webglFramebuffer.length;q++)i.deleteFramebuffer(M.__webglFramebuffer[q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let q=0;q<M.__webglColorRenderbuffer.length;q++)M.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=E.textures;for(let q=0,tt=O.length;q<tt;q++){const Y=n.get(O[q]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),r.memory.textures--),n.remove(O[q])}n.remove(E)}let k=0;function D(){k=0}function U(){const E=k;return E>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+a.maxTextures),k+=1,E}function B(E){const M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function W(E,M){const O=n.get(E);if(E.isVideoTexture&&lt(E),E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){const q=E.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(O,E,M);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function V(E,M){const O=n.get(E);if(E.version>0&&O.__version!==E.version){j(O,E,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function J(E,M){const O=n.get(E);if(E.version>0&&O.__version!==E.version){j(O,E,M);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function G(E,M){const O=n.get(E);if(E.version>0&&O.__version!==E.version){nt(O,E,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}const ot={[Jr]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[Zr]:i.MIRRORED_REPEAT},ft={[hn]:i.NEAREST,[ph]:i.NEAREST_MIPMAP_NEAREST,[Ga]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Ks]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},_t={[vh]:i.NEVER,[wh]:i.ALWAYS,[xh]:i.LESS,[Yc]:i.LEQUAL,[yh]:i.EQUAL,[Sh]:i.GEQUAL,[Mh]:i.GREATER,[bh]:i.NOTEQUAL};function Nt(E,M){if(M.type===Rn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===gn||M.magFilter===Ks||M.magFilter===Ga||M.magFilter===_i||M.minFilter===gn||M.minFilter===Ks||M.minFilter===Ga||M.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ot[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ot[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ot[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ft[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ft[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,_t[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===hn||M.minFilter!==Ga&&M.minFilter!==_i||M.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Yt(E,M){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",T));const q=M.source;let tt=p.get(q);tt===void 0&&(tt={},p.set(q,tt));const Y=B(M);if(Y!==E.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,O=!0),tt[Y].usedTimes++;const Et=tt[E.__cacheKey];Et!==void 0&&(tt[E.__cacheKey].usedTimes--,Et.usedTimes===0&&w(M)),E.__cacheKey=Y,E.__webglTexture=tt[Y].texture}return O}function j(E,M,O){let q=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(q=i.TEXTURE_3D);const tt=Yt(E,M),Y=M.source;e.bindTexture(q,E.__webglTexture,i.TEXTURE0+O);const Et=n.get(Y);if(Y.version!==Et.__version||tt===!0){e.activeTexture(i.TEXTURE0+O);const ht=Qt.getPrimaries(Qt.workingColorSpace),xt=M.colorSpace===Xn?null:Qt.getPrimaries(M.colorSpace),jt=M.colorSpace===Xn||ht===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let at=_(M.image,!1,a.maxTextureSize);at=It(M,at);const bt=s.convert(M.format,M.colorSpace),Dt=s.convert(M.type);let Ft=x(M.internalFormat,bt,Dt,M.colorSpace,M.isVideoTexture);Nt(q,M);let St;const Kt=M.mipmaps,Gt=M.isVideoTexture!==!0,fe=Et.__version===void 0||tt===!0,I=Y.dataReady,dt=L(M,at);if(M.isDepthTexture)Ft=v(M.format===ea,M.type),fe&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,Ft,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Ft,at.width,at.height,0,bt,Dt,null));else if(M.isDataTexture)if(Kt.length>0){Gt&&fe&&e.texStorage2D(i.TEXTURE_2D,dt,Ft,Kt[0].width,Kt[0].height);for(let X=0,K=Kt.length;X<K;X++)St=Kt[X],Gt?I&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,St.width,St.height,bt,Dt,St.data):e.texImage2D(i.TEXTURE_2D,X,Ft,St.width,St.height,0,bt,Dt,St.data);M.generateMipmaps=!1}else Gt?(fe&&e.texStorage2D(i.TEXTURE_2D,dt,Ft,at.width,at.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,bt,Dt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,at.width,at.height,0,bt,Dt,at.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Gt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Ft,Kt[0].width,Kt[0].height,at.depth);for(let X=0,K=Kt.length;X<K;X++)if(St=Kt[X],M.format!==cn)if(bt!==null)if(Gt){if(I)if(M.layerUpdates.size>0){const gt=dc(St.width,St.height,M.format,M.type);for(const pt of M.layerUpdates){const zt=St.data.subarray(pt*gt/St.data.BYTES_PER_ELEMENT,(pt+1)*gt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,pt,St.width,St.height,1,bt,zt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,St.width,St.height,at.depth,bt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Ft,St.width,St.height,at.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,St.width,St.height,at.depth,bt,Dt,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,Ft,St.width,St.height,at.depth,0,bt,Dt,St.data)}else{Gt&&fe&&e.texStorage2D(i.TEXTURE_2D,dt,Ft,Kt[0].width,Kt[0].height);for(let X=0,K=Kt.length;X<K;X++)St=Kt[X],M.format!==cn?bt!==null?Gt?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,St.width,St.height,bt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,X,Ft,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?I&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,St.width,St.height,bt,Dt,St.data):e.texImage2D(i.TEXTURE_2D,X,Ft,St.width,St.height,0,bt,Dt,St.data)}else if(M.isDataArrayTexture)if(Gt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Ft,at.width,at.height,at.depth),I)if(M.layerUpdates.size>0){const X=dc(at.width,at.height,M.format,M.type);for(const K of M.layerUpdates){const gt=at.data.subarray(K*X/at.data.BYTES_PER_ELEMENT,(K+1)*X/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,at.width,at.height,1,bt,Dt,gt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,bt,Dt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,at.width,at.height,at.depth,0,bt,Dt,at.data);else if(M.isData3DTexture)Gt?(fe&&e.texStorage3D(i.TEXTURE_3D,dt,Ft,at.width,at.height,at.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,bt,Dt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,at.width,at.height,at.depth,0,bt,Dt,at.data);else if(M.isFramebufferTexture){if(fe)if(Gt)e.texStorage2D(i.TEXTURE_2D,dt,Ft,at.width,at.height);else{let X=at.width,K=at.height;for(let gt=0;gt<dt;gt++)e.texImage2D(i.TEXTURE_2D,gt,Ft,X,K,0,bt,Dt,null),X>>=1,K>>=1}}else if(Kt.length>0){if(Gt&&fe){const X=vt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Ft,X.width,X.height)}for(let X=0,K=Kt.length;X<K;X++)St=Kt[X],Gt?I&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,bt,Dt,St):e.texImage2D(i.TEXTURE_2D,X,Ft,bt,Dt,St);M.generateMipmaps=!1}else if(Gt){if(fe){const X=vt(at);e.texStorage2D(i.TEXTURE_2D,dt,Ft,X.width,X.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Dt,at)}else e.texImage2D(i.TEXTURE_2D,0,Ft,bt,Dt,at);f(M)&&d(q),Et.__version=Y.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function nt(E,M,O){if(M.image.length!==6)return;const q=Yt(E,M),tt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);const Y=n.get(tt);if(tt.version!==Y.__version||q===!0){e.activeTexture(i.TEXTURE0+O);const Et=Qt.getPrimaries(Qt.workingColorSpace),ht=M.colorSpace===Xn?null:Qt.getPrimaries(M.colorSpace),xt=M.colorSpace===Xn||Et===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const jt=M.isCompressedTexture||M.image[0].isCompressedTexture,at=M.image[0]&&M.image[0].isDataTexture,bt=[];for(let K=0;K<6;K++)!jt&&!at?bt[K]=_(M.image[K],!0,a.maxCubemapSize):bt[K]=at?M.image[K].image:M.image[K],bt[K]=It(M,bt[K]);const Dt=bt[0],Ft=s.convert(M.format,M.colorSpace),St=s.convert(M.type),Kt=x(M.internalFormat,Ft,St,M.colorSpace),Gt=M.isVideoTexture!==!0,fe=Y.__version===void 0||q===!0,I=tt.dataReady;let dt=L(M,Dt);Nt(i.TEXTURE_CUBE_MAP,M);let X;if(jt){Gt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Kt,Dt.width,Dt.height);for(let K=0;K<6;K++){X=bt[K].mipmaps;for(let gt=0;gt<X.length;gt++){const pt=X[gt];M.format!==cn?Ft!==null?Gt?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt,0,0,pt.width,pt.height,Ft,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt,Kt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt,0,0,pt.width,pt.height,Ft,St,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt,Kt,pt.width,pt.height,0,Ft,St,pt.data)}}}else{if(X=M.mipmaps,Gt&&fe){X.length>0&&dt++;const K=vt(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Kt,K.width,K.height)}for(let K=0;K<6;K++)if(at){Gt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,bt[K].width,bt[K].height,Ft,St,bt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Kt,bt[K].width,bt[K].height,0,Ft,St,bt[K].data);for(let gt=0;gt<X.length;gt++){const zt=X[gt].image[K].image;Gt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt+1,0,0,zt.width,zt.height,Ft,St,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt+1,Kt,zt.width,zt.height,0,Ft,St,zt.data)}}else{Gt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ft,St,bt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Kt,Ft,St,bt[K]);for(let gt=0;gt<X.length;gt++){const pt=X[gt];Gt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt+1,0,0,Ft,St,pt.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt+1,Kt,Ft,St,pt.image[K])}}}f(M)&&d(i.TEXTURE_CUBE_MAP),Y.__version=tt.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function ct(E,M,O,q,tt,Y){const Et=s.convert(O.format,O.colorSpace),ht=s.convert(O.type),xt=x(O.internalFormat,Et,ht,O.colorSpace),jt=n.get(M),at=n.get(O);if(at.__renderTarget=M,!jt.__hasExternalTextures){const bt=Math.max(1,M.width>>Y),Dt=Math.max(1,M.height>>Y);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,xt,bt,Dt,M.depth,0,Et,ht,null):e.texImage2D(tt,Y,xt,bt,Dt,0,Et,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),yt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,tt,at.__webglTexture,0,et(M)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,tt,at.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(E,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){const q=M.depthTexture,tt=q&&q.isDepthTexture?q.type:null,Y=v(M.stencilBuffer,tt),Et=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=et(M);yt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,Y,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,Y,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Y,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,E)}else{const q=M.textures;for(let tt=0;tt<q.length;tt++){const Y=q[tt],Et=s.convert(Y.format,Y.colorSpace),ht=s.convert(Y.type),xt=x(Y.internalFormat,Et,ht,Y.colorSpace),jt=et(M);O&&yt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,xt,M.width,M.height):yt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,xt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,xt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(M.depthTexture);q.__renderTarget=M,(!q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);const tt=q.__webglTexture,Y=et(M);if(M.depthTexture.format===Yi)yt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(M.depthTexture.format===ea)yt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ut(E){const M=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){const q=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),q){const tt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,q.removeEventListener("dispose",tt)};q.addEventListener("dispose",tt),M.__depthDisposeCallback=tt}M.__boundDepthTexture=q}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Tt(M.__webglFramebuffer,E)}else if(O){M.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[q]),M.__webglDepthbuffer[q]===void 0)M.__webglDepthbuffer[q]=i.createRenderbuffer(),Z(M.__webglDepthbuffer[q],E,!1);else{const tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Z(M.__webglDepthbuffer,E,!1);else{const q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(E,M,O){const q=n.get(E);M!==void 0&&ct(q.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ut(E)}function $t(E){const M=E.texture,O=n.get(E),q=n.get(M);E.addEventListener("dispose",C);const tt=E.textures,Y=E.isWebGLCubeRenderTarget===!0,Et=tt.length>1;if(Et||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=M.version,r.memory.textures++),Y){O.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[ht]=[];for(let xt=0;xt<M.mipmaps.length;xt++)O.__webglFramebuffer[ht][xt]=i.createFramebuffer()}else O.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let ht=0;ht<M.mipmaps.length;ht++)O.__webglFramebuffer[ht]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ht=0,xt=tt.length;ht<xt;ht++){const jt=n.get(tt[ht]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),r.memory.textures++)}if(E.samples>0&&yt(E)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ht=0;ht<tt.length;ht++){const xt=tt[ht];O.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ht]);const jt=s.convert(xt.format,xt.colorSpace),at=s.convert(xt.type),bt=x(xt.internalFormat,jt,at,xt.colorSpace,E.isXRRenderTarget===!0),Dt=et(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,bt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,O.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(O.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,M);for(let ht=0;ht<6;ht++)if(M.mipmaps&&M.mipmaps.length>0)for(let xt=0;xt<M.mipmaps.length;xt++)ct(O.__webglFramebuffer[ht][xt],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,xt);else ct(O.__webglFramebuffer[ht],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);f(M)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ht=0,xt=tt.length;ht<xt;ht++){const jt=tt[ht],at=n.get(jt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),Nt(i.TEXTURE_2D,jt),ct(O.__webglFramebuffer,E,jt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),f(jt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ht=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,q.__webglTexture),Nt(ht,M),M.mipmaps&&M.mipmaps.length>0)for(let xt=0;xt<M.mipmaps.length;xt++)ct(O.__webglFramebuffer[xt],E,M,i.COLOR_ATTACHMENT0,ht,xt);else ct(O.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,ht,0);f(M)&&d(ht),e.unbindTexture()}E.depthBuffer&&Ut(E)}function $(E){const M=E.textures;for(let O=0,q=M.length;O<q;O++){const tt=M[O];if(f(tt)){const Y=y(E),Et=n.get(tt).__webglTexture;e.bindTexture(Y,Et),d(Y),e.unbindTexture()}}}const st=[],A=[];function Pt(E){if(E.samples>0){if(yt(E)===!1){const M=E.textures,O=E.width,q=E.height;let tt=i.COLOR_BUFFER_BIT;const Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(E),ht=M.length>1;if(ht)for(let xt=0;xt<M.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let xt=0;xt<M.length;xt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);const jt=n.get(M[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,O,q,0,0,O,q,tt,i.NEAREST),l===!0&&(st.length=0,A.length=0,st.push(i.COLOR_ATTACHMENT0+xt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(st.push(Y),A.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let xt=0;xt<M.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);const jt=n.get(M[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function et(E){return Math.min(a.maxSamples,E.samples)}function yt(E){const M=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function lt(E){const M=r.render.frame;u.get(E)!==M&&(u.set(E,M),E.update())}function It(E,M){const O=E.colorSpace,q=E.format,tt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==aa&&O!==Xn&&(Qt.getTransfer(O)===ce?(q!==cn||tt!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function vt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=G,this.rebindTextures=Lt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=yt}function Cg(i,t){function e(n,a=Xn){let s;const r=Qt.getTransfer(a);if(n===Un)return i.UNSIGNED_BYTE;if(n===zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return i.BYTE;if(n===Oc)return i.SHORT;if(n===Ea)return i.UNSIGNED_SHORT;if(n===Bo)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Na)return i.HALF_FLOAT;if(n===zc)return i.ALPHA;if(n===Hc)return i.RGB;if(n===cn)return i.RGBA;if(n===Vc)return i.LUMINANCE;if(n===Gc)return i.LUMINANCE_ALPHA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===ea)return i.DEPTH_STENCIL;if(n===Wc)return i.RED;if(n===Vo)return i.RED_INTEGER;if(n===Xc)return i.RG;if(n===Go)return i.RG_INTEGER;if(n===Wo)return i.RGBA_INTEGER;if(n===bs||n===Ss||n===ws||n===Es)if(r===ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===bs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ss)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Es)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===bs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ss)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ws)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Es)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$r||n===Qr||n===to||n===eo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$r)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===ao)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===no||n===io)return r===ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ao)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===so||n===ro||n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po||n===mo||n===go||n===_o||n===vo||n===xo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===so)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ro)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oo)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lo)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===co)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uo)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ho)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fo)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===po)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mo)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===go)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_o)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vo)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xo)return r===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ts||n===yo||n===Mo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ts)return r===ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===bo||n===So||n===wo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ts)return s.COMPRESSED_RED_RGTC1_EXT;if(n===bo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===So)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ta?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Pg extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ne extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kg={type:"move"};class wr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const f=e.getJointPose(_,n),d=this._getHandJoint(c,_);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=e.getPose(t.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kg)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`;class Dg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const a=new We,s=t.properties.get(a);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Qn({vertexShader:Lg,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new Yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ug extends sa{constructor(t,e){super();const n=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,p=null,m=null,g=null;const _=new Dg,f=e.getContextAttributes();let d=null,y=null;const x=[],v=[],L=new it;let T=null;const C=new $e;C.viewport=new he;const P=new $e;P.viewport=new he;const w=[C,P],b=new Pg;let k=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let nt=x[j];return nt===void 0&&(nt=new wr,x[j]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(j){let nt=x[j];return nt===void 0&&(nt=new wr,x[j]=nt),nt.getGripSpace()},this.getHand=function(j){let nt=x[j];return nt===void 0&&(nt=new wr,x[j]=nt),nt.getHandSpace()};function U(j){const nt=v.indexOf(j.inputSource);if(nt===-1)return;const ct=x[nt];ct!==void 0&&(ct.update(j.inputSource,j.frame,c||r),ct.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){a.removeEventListener("select",U),a.removeEventListener("selectstart",U),a.removeEventListener("selectend",U),a.removeEventListener("squeeze",U),a.removeEventListener("squeezestart",U),a.removeEventListener("squeezeend",U),a.removeEventListener("end",B),a.removeEventListener("inputsourceschange",W);for(let j=0;j<x.length;j++){const nt=v[j];nt!==null&&(v[j]=null,x[j].disconnect(nt))}k=null,D=null,_.reset(),t.setRenderTarget(d),m=null,p=null,h=null,a=null,y=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(j){if(a=j,a!==null){if(d=t.getRenderTarget(),a.addEventListener("select",U),a.addEventListener("selectstart",U),a.addEventListener("selectend",U),a.addEventListener("squeeze",U),a.addEventListener("squeezestart",U),a.addEventListener("squeezeend",U),a.addEventListener("end",B),a.addEventListener("inputsourceschange",W),f.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(L),a.renderState.layers===void 0){const nt={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(a,e,nt),a.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new xi(m.framebufferWidth,m.framebufferHeight,{format:cn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let nt=null,ct=null,Z=null;f.depth&&(Z=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=f.stencil?ea:Yi,ct=f.stencil?ta:vi);const Tt={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:s};h=new XRWebGLBinding(a,e),p=h.createProjectionLayer(Tt),a.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new xi(p.textureWidth,p.textureHeight,{format:cn,type:Un,depthTexture:new ou(p.textureWidth,p.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),Yt.setContext(a),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(j){for(let nt=0;nt<j.removed.length;nt++){const ct=j.removed[nt],Z=v.indexOf(ct);Z>=0&&(v[Z]=null,x[Z].disconnect(ct))}for(let nt=0;nt<j.added.length;nt++){const ct=j.added[nt];let Z=v.indexOf(ct);if(Z===-1){for(let Ut=0;Ut<x.length;Ut++)if(Ut>=v.length){v.push(ct),Z=Ut;break}else if(v[Ut]===null){v[Ut]=ct,Z=Ut;break}if(Z===-1)break}const Tt=x[Z];Tt&&Tt.connect(ct)}}const V=new R,J=new R;function G(j,nt,ct){V.setFromMatrixPosition(nt.matrixWorld),J.setFromMatrixPosition(ct.matrixWorld);const Z=V.distanceTo(J),Tt=nt.projectionMatrix.elements,Ut=ct.projectionMatrix.elements,Lt=Tt[14]/(Tt[10]-1),$t=Tt[14]/(Tt[10]+1),$=(Tt[9]+1)/Tt[5],st=(Tt[9]-1)/Tt[5],A=(Tt[8]-1)/Tt[0],Pt=(Ut[8]+1)/Ut[0],et=Lt*A,yt=Lt*Pt,lt=Z/(-A+Pt),It=lt*-A;if(nt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(It),j.translateZ(lt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Tt[10]===-1)j.projectionMatrix.copy(nt.projectionMatrix),j.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const vt=Lt+lt,E=$t+lt,M=et-It,O=yt+(Z-It),q=$*$t/E*vt,tt=st*$t/E*vt;j.projectionMatrix.makePerspective(M,O,q,tt,vt,E),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ot(j,nt){nt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(nt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(a===null)return;let nt=j.near,ct=j.far;_.texture!==null&&(_.depthNear>0&&(nt=_.depthNear),_.depthFar>0&&(ct=_.depthFar)),b.near=P.near=C.near=nt,b.far=P.far=C.far=ct,(k!==b.near||D!==b.far)&&(a.updateRenderState({depthNear:b.near,depthFar:b.far}),k=b.near,D=b.far),C.layers.mask=j.layers.mask|2,P.layers.mask=j.layers.mask|4,b.layers.mask=C.layers.mask|P.layers.mask;const Z=j.parent,Tt=b.cameras;ot(b,Z);for(let Ut=0;Ut<Tt.length;Ut++)ot(Tt[Ut],Z);Tt.length===2?G(b,C,P):b.projectionMatrix.copy(C.projectionMatrix),ft(j,b,Z)};function ft(j,nt,ct){ct===null?j.matrix.copy(nt.matrixWorld):(j.matrix.copy(ct.matrixWorld),j.matrix.invert(),j.matrix.multiply(nt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(nt.projectionMatrix),j.projectionMatrixInverse.copy(nt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=To*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let _t=null;function Nt(j,nt){if(u=nt.getViewerPose(c||r),g=nt,u!==null){const ct=u.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let Z=!1;ct.length!==b.cameras.length&&(b.cameras.length=0,Z=!0);for(let Ut=0;Ut<ct.length;Ut++){const Lt=ct[Ut];let $t=null;if(m!==null)$t=m.getViewport(Lt);else{const st=h.getViewSubImage(p,Lt);$t=st.viewport,Ut===0&&(t.setRenderTargetTextures(y,st.colorTexture,p.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(y))}let $=w[Ut];$===void 0&&($=new $e,$.layers.enable(Ut),$.viewport=new he,w[Ut]=$),$.matrix.fromArray(Lt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Lt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set($t.x,$t.y,$t.width,$t.height),Ut===0&&(b.matrix.copy($.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Z===!0&&b.cameras.push($)}const Tt=a.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){const Ut=h.getDepthInformation(ct[0]);Ut&&Ut.isValid&&Ut.texture&&_.init(t,Ut,a.renderState)}}for(let ct=0;ct<x.length;ct++){const Z=v[ct],Tt=x[ct];Z!==null&&Tt!==void 0&&Tt.update(Z,nt,c||r)}_t&&_t(j,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const Yt=new su;Yt.setAnimationLoop(Nt),this.setAnimationLoop=function(j){_t=j},this.dispose=function(){}}}const li=new _n,Ng=new de;function Fg(i,t){function e(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function n(f,d){d.color.getRGB(f.fogColor.value,nu(i)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function a(f,d,y,x,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(f,d):d.isMeshToonMaterial?(s(f,d),h(f,d)):d.isMeshPhongMaterial?(s(f,d),u(f,d)):d.isMeshStandardMaterial?(s(f,d),p(f,d),d.isMeshPhysicalMaterial&&m(f,d,v)):d.isMeshMatcapMaterial?(s(f,d),g(f,d)):d.isMeshDepthMaterial?s(f,d):d.isMeshDistanceMaterial?(s(f,d),_(f,d)):d.isMeshNormalMaterial?s(f,d):d.isLineBasicMaterial?(r(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?l(f,d,y,x):d.isSpriteMaterial?c(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,e(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===qe&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,e(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===qe&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,e(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,e(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);const y=t.get(d),x=y.envMap,v=y.envMapRotation;x&&(f.envMap.value=x,li.copy(v),li.x*=-1,li.y*=-1,li.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),f.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(li)),f.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,f.aoMapTransform))}function r(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function l(f,d,y,x){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*y,f.scale.value=x*.5,d.map&&(f.map.value=d.map,e(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function u(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function h(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function p(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function m(f,d,y){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===qe&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,d){d.matcap&&(f.matcap.value=d.matcap)}function _(f,d){const y=t.get(d).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function Og(i,t,e,n){let a={},s={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const v=x.program;n.uniformBlockBinding(y,v)}function c(y,x){let v=a[y.id];v===void 0&&(g(y),v=u(y),a[y.id]=v,y.addEventListener("dispose",f));const L=x.program;n.updateUBOMapping(y,L);const T=t.render.frame;s[y.id]!==T&&(p(y),s[y.id]=T)}function u(y){const x=h();y.__bindingPointIndex=x;const v=i.createBuffer(),L=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,L,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function h(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const x=a[y.id],v=y.uniforms,L=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,C=v.length;T<C;T++){const P=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,b=P.length;w<b;w++){const k=P[w];if(m(k,T,w,L)===!0){const D=k.__offset,U=Array.isArray(k.value)?k.value:[k.value];let B=0;for(let W=0;W<U.length;W++){const V=U[W],J=_(V);typeof V=="number"||typeof V=="boolean"?(k.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,D+B,k.__data)):V.isMatrix3?(k.__data[0]=V.elements[0],k.__data[1]=V.elements[1],k.__data[2]=V.elements[2],k.__data[3]=0,k.__data[4]=V.elements[3],k.__data[5]=V.elements[4],k.__data[6]=V.elements[5],k.__data[7]=0,k.__data[8]=V.elements[6],k.__data[9]=V.elements[7],k.__data[10]=V.elements[8],k.__data[11]=0):(V.toArray(k.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,x,v,L){const T=y.value,C=x+"_"+v;if(L[C]===void 0)return typeof T=="number"||typeof T=="boolean"?L[C]=T:L[C]=T.clone(),!0;{const P=L[C];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return L[C]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(y){const x=y.uniforms;let v=0;const L=16;for(let C=0,P=x.length;C<P;C++){const w=Array.isArray(x[C])?x[C]:[x[C]];for(let b=0,k=w.length;b<k;b++){const D=w[b],U=Array.isArray(D.value)?D.value:[D.value];for(let B=0,W=U.length;B<W;B++){const V=U[B],J=_(V),G=v%L,ot=G%J.boundary,ft=G+ot;v+=ot,ft!==0&&L-ft<J.storage&&(v+=L-ft),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=J.storage}}}const T=v%L;return T>0&&(v+=L-T),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function f(y){const x=y.target;x.removeEventListener("dispose",f);const v=r.indexOf(x.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(a[x.id]),delete a[x.id],delete s[x.id]}function d(){for(const y in a)i.deleteBuffer(a[y]);r=[],a={},s={}}return{bind:l,update:c,dispose:d}}class Bg{constructor(t={}){const{canvas:e=Th(),context:n=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const g=new Uint32Array(4),_=new Int32Array(4);let f=null,d=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=De,this.toneMapping=Jn,this.toneMappingExposure=1;const v=this;let L=!1,T=0,C=0,P=null,w=-1,b=null;const k=new he,D=new he;let U=null;const B=new qt(0);let W=0,V=e.width,J=e.height,G=1,ot=null,ft=null;const _t=new he(0,0,V,J),Nt=new he(0,0,V,J);let Yt=!1;const j=new jo;let nt=!1,ct=!1;const Z=new de,Tt=new de,Ut=new R,Lt=new he,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $=!1;function st(){return P===null?G:1}let A=n;function Pt(S,N){return e.getContext(S,N)}try{const S={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Oo}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),A===null){const N="webgl2";if(A=Pt(N,S),A===null)throw Pt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let et,yt,lt,It,vt,E,M,O,q,tt,Y,Et,ht,xt,jt,at,bt,Dt,Ft,St,Kt,Gt,fe,I;function dt(){et=new Wp(A),et.init(),Gt=new Cg(A,et),yt=new Op(A,et,t,Gt),lt=new Tg(A,et),yt.reverseDepthBuffer&&p&&lt.buffers.depth.setReversed(!0),It=new qp(A),vt=new hg,E=new Rg(A,et,lt,vt,yt,Gt,It),M=new zp(v),O=new Gp(v),q=new Qh(A),fe=new Np(A,q),tt=new Xp(A,q,It,fe),Y=new Kp(A,tt,q,It),Ft=new Yp(A,yt,E),at=new Bp(vt),Et=new ug(v,M,O,et,yt,fe,at),ht=new Fg(v,vt),xt=new fg,jt=new xg(et),Dt=new Up(v,M,O,lt,Y,m,l),bt=new wg(v,Y,yt),I=new Og(A,It,yt,lt),St=new Fp(A,et,It),Kt=new jp(A,et,It),It.programs=Et.programs,v.capabilities=yt,v.extensions=et,v.properties=vt,v.renderLists=xt,v.shadowMap=bt,v.state=lt,v.info=It}dt();const X=new Ug(v,A);this.xr=X,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const S=et.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=et.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(S){S!==void 0&&(G=S,this.setSize(V,J,!1))},this.getSize=function(S){return S.set(V,J)},this.setSize=function(S,N,z=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,J=N,e.width=Math.floor(S*G),e.height=Math.floor(N*G),z===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(V*G,J*G).floor()},this.setDrawingBufferSize=function(S,N,z){V=S,J=N,G=z,e.width=Math.floor(S*z),e.height=Math.floor(N*z),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(k)},this.getViewport=function(S){return S.copy(_t)},this.setViewport=function(S,N,z,H){S.isVector4?_t.set(S.x,S.y,S.z,S.w):_t.set(S,N,z,H),lt.viewport(k.copy(_t).multiplyScalar(G).round())},this.getScissor=function(S){return S.copy(Nt)},this.setScissor=function(S,N,z,H){S.isVector4?Nt.set(S.x,S.y,S.z,S.w):Nt.set(S,N,z,H),lt.scissor(D.copy(Nt).multiplyScalar(G).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(S){lt.setScissorTest(Yt=S)},this.setOpaqueSort=function(S){ot=S},this.setTransparentSort=function(S){ft=S},this.getClearColor=function(S){return S.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(S=!0,N=!0,z=!0){let H=0;if(S){let F=!1;if(P!==null){const rt=P.texture.format;F=rt===Wo||rt===Go||rt===Vo}if(F){const rt=P.texture.type,mt=rt===Un||rt===vi||rt===Ea||rt===ta||rt===zo||rt===Ho,At=Dt.getClearColor(),Rt=Dt.getClearAlpha(),Ot=At.r,Ht=At.g,Ct=At.b;mt?(g[0]=Ot,g[1]=Ht,g[2]=Ct,g[3]=Rt,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=Ot,_[1]=Ht,_[2]=Ct,_[3]=Rt,A.clearBufferiv(A.COLOR,0,_))}else H|=A.COLOR_BUFFER_BIT}N&&(H|=A.DEPTH_BUFFER_BIT),z&&(H|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),xt.dispose(),jt.dispose(),vt.dispose(),M.dispose(),O.dispose(),Y.dispose(),fe.dispose(),I.dispose(),Et.dispose(),X.dispose(),X.removeEventListener("sessionstart",cl),X.removeEventListener("sessionend",ul),ni.stop()};function K(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const S=It.autoReset,N=bt.enabled,z=bt.autoUpdate,H=bt.needsUpdate,F=bt.type;dt(),It.autoReset=S,bt.enabled=N,bt.autoUpdate=z,bt.needsUpdate=H,bt.type=F}function pt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function zt(S){const N=S.target;N.removeEventListener("dispose",zt),be(N)}function be(S){Ne(S),vt.remove(S)}function Ne(S){const N=vt.get(S).programs;N!==void 0&&(N.forEach(function(z){Et.releaseProgram(z)}),S.isShaderMaterial&&Et.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,z,H,F,rt){N===null&&(N=$t);const mt=F.isMesh&&F.matrixWorld.determinant()<0,At=Fu(S,N,z,H,F);lt.setMaterial(H,mt);let Rt=z.index,Ot=1;if(H.wireframe===!0){if(Rt=tt.getWireframeAttribute(z),Rt===void 0)return;Ot=2}const Ht=z.drawRange,Ct=z.attributes.position;let te=Ht.start*Ot,pe=(Ht.start+Ht.count)*Ot;rt!==null&&(te=Math.max(te,rt.start*Ot),pe=Math.min(pe,(rt.start+rt.count)*Ot)),Rt!==null?(te=Math.max(te,0),pe=Math.min(pe,Rt.count)):Ct!=null&&(te=Math.max(te,0),pe=Math.min(pe,Ct.count));const _e=pe-te;if(_e<0||_e===1/0)return;fe.setup(F,H,At,z,Rt);let Xe,ae=St;if(Rt!==null&&(Xe=q.get(Rt),ae=Kt,ae.setIndex(Xe)),F.isMesh)H.wireframe===!0?(lt.setLineWidth(H.wireframeLinewidth*st()),ae.setMode(A.LINES)):ae.setMode(A.TRIANGLES);else if(F.isLine){let kt=H.linewidth;kt===void 0&&(kt=1),lt.setLineWidth(kt*st()),F.isLineSegments?ae.setMode(A.LINES):F.isLineLoop?ae.setMode(A.LINE_LOOP):ae.setMode(A.LINE_STRIP)}else F.isPoints?ae.setMode(A.POINTS):F.isSprite&&ae.setMode(A.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ae.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ae.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const kt=F._multiDrawStarts,yn=F._multiDrawCounts,se=F._multiDrawCount,sn=Rt?q.get(Rt).bytesPerElement:1,bi=vt.get(H).currentProgram.getUniforms();for(let Ke=0;Ke<se;Ke++)bi.setValue(A,"_gl_DrawID",Ke),ae.render(kt[Ke]/sn,yn[Ke])}else if(F.isInstancedMesh)ae.renderInstances(te,_e,F.count);else if(z.isInstancedBufferGeometry){const kt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,yn=Math.min(z.instanceCount,kt);ae.renderInstances(te,_e,yn)}else ae.render(te,_e)};function re(S,N,z){S.transparent===!0&&S.side===Ie&&S.forceSinglePass===!1?(S.side=qe,S.needsUpdate=!0,Va(S,N,z),S.side=$n,S.needsUpdate=!0,Va(S,N,z),S.side=Ie):Va(S,N,z)}this.compile=function(S,N,z=null){z===null&&(z=S),d=jt.get(z),d.init(N),x.push(d),z.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),S!==z&&S.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();const H=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const rt=F.material;if(rt)if(Array.isArray(rt))for(let mt=0;mt<rt.length;mt++){const At=rt[mt];re(At,z,F),H.add(At)}else re(rt,z,F),H.add(rt)}),x.pop(),d=null,H},this.compileAsync=function(S,N,z=null){const H=this.compile(S,N,z);return new Promise(F=>{function rt(){if(H.forEach(function(mt){vt.get(mt).currentProgram.isReady()&&H.delete(mt)}),H.size===0){F(S);return}setTimeout(rt,10)}et.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let an=null;function xn(S){an&&an(S)}function cl(){ni.stop()}function ul(){ni.start()}const ni=new su;ni.setAnimationLoop(xn),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(S){an=S,X.setAnimationLoop(S),S===null?ni.stop():ni.start()},X.addEventListener("sessionstart",cl),X.addEventListener("sessionend",ul),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,N,P),d=jt.get(S,x.length),d.init(N),x.push(d),Tt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),j.setFromProjectionMatrix(Tt),ct=this.localClippingEnabled,nt=at.init(this.clippingPlanes,ct),f=xt.get(S,y.length),f.init(),y.push(f),X.enabled===!0&&X.isPresenting===!0){const rt=v.xr.getDepthSensingMesh();rt!==null&&Ys(rt,N,-1/0,v.sortObjects)}Ys(S,N,0,v.sortObjects),f.finish(),v.sortObjects===!0&&f.sort(ot,ft),$=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,$&&Dt.addToRenderList(f,S),this.info.render.frame++,nt===!0&&at.beginShadows();const z=d.state.shadowsArray;bt.render(z,S,N),nt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=f.opaque,F=f.transmissive;if(d.setupLights(),N.isArrayCamera){const rt=N.cameras;if(F.length>0)for(let mt=0,At=rt.length;mt<At;mt++){const Rt=rt[mt];dl(H,F,S,Rt)}$&&Dt.render(S);for(let mt=0,At=rt.length;mt<At;mt++){const Rt=rt[mt];hl(f,S,Rt,Rt.viewport)}}else F.length>0&&dl(H,F,S,N),$&&Dt.render(S),hl(f,S,N);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(v,S,N),fe.resetDefaultState(),w=-1,b=null,x.pop(),x.length>0?(d=x[x.length-1],nt===!0&&at.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?f=y[y.length-1]:f=null};function Ys(S,N,z,H){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||j.intersectsSprite(S)){H&&Lt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Tt);const mt=Y.update(S),At=S.material;At.visible&&f.push(S,mt,At,z,Lt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||j.intersectsObject(S))){const mt=Y.update(S),At=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Lt.copy(S.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Lt.copy(mt.boundingSphere.center)),Lt.applyMatrix4(S.matrixWorld).applyMatrix4(Tt)),Array.isArray(At)){const Rt=mt.groups;for(let Ot=0,Ht=Rt.length;Ot<Ht;Ot++){const Ct=Rt[Ot],te=At[Ct.materialIndex];te&&te.visible&&f.push(S,mt,te,z,Lt.z,Ct)}}else At.visible&&f.push(S,mt,At,z,Lt.z,null)}}const rt=S.children;for(let mt=0,At=rt.length;mt<At;mt++)Ys(rt[mt],N,z,H)}function hl(S,N,z,H){const F=S.opaque,rt=S.transmissive,mt=S.transparent;d.setupLightsView(z),nt===!0&&at.setGlobalState(v.clippingPlanes,z),H&&lt.viewport(k.copy(H)),F.length>0&&Ha(F,N,z),rt.length>0&&Ha(rt,N,z),mt.length>0&&Ha(mt,N,z),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function dl(S,N,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[H.id]===void 0&&(d.state.transmissionRenderTarget[H.id]=new xi(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Na:Un,minFilter:_i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const rt=d.state.transmissionRenderTarget[H.id],mt=H.viewport||k;rt.setSize(mt.z,mt.w);const At=v.getRenderTarget();v.setRenderTarget(rt),v.getClearColor(B),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),$&&Dt.render(z);const Rt=v.toneMapping;v.toneMapping=Jn;const Ot=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),d.setupLightsView(H),nt===!0&&at.setGlobalState(v.clippingPlanes,H),Ha(S,z,H),E.updateMultisampleRenderTarget(rt),E.updateRenderTargetMipmap(rt),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Ct=0,te=N.length;Ct<te;Ct++){const pe=N[Ct],_e=pe.object,Xe=pe.geometry,ae=pe.material,kt=pe.group;if(ae.side===Ie&&_e.layers.test(H.layers)){const yn=ae.side;ae.side=qe,ae.needsUpdate=!0,fl(_e,z,H,Xe,ae,kt),ae.side=yn,ae.needsUpdate=!0,Ht=!0}}Ht===!0&&(E.updateMultisampleRenderTarget(rt),E.updateRenderTargetMipmap(rt))}v.setRenderTarget(At),v.setClearColor(B,W),Ot!==void 0&&(H.viewport=Ot),v.toneMapping=Rt}function Ha(S,N,z){const H=N.isScene===!0?N.overrideMaterial:null;for(let F=0,rt=S.length;F<rt;F++){const mt=S[F],At=mt.object,Rt=mt.geometry,Ot=H===null?mt.material:H,Ht=mt.group;At.layers.test(z.layers)&&fl(At,N,z,Rt,Ot,Ht)}}function fl(S,N,z,H,F,rt){S.onBeforeRender(v,N,z,H,F,rt),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(v,N,z,H,S,rt),F.transparent===!0&&F.side===Ie&&F.forceSinglePass===!1?(F.side=qe,F.needsUpdate=!0,v.renderBufferDirect(z,N,H,F,S,rt),F.side=$n,F.needsUpdate=!0,v.renderBufferDirect(z,N,H,F,S,rt),F.side=Ie):v.renderBufferDirect(z,N,H,F,S,rt),S.onAfterRender(v,N,z,H,F,rt)}function Va(S,N,z){N.isScene!==!0&&(N=$t);const H=vt.get(S),F=d.state.lights,rt=d.state.shadowsArray,mt=F.state.version,At=Et.getParameters(S,F.state,rt,N,z),Rt=Et.getProgramCacheKey(At);let Ot=H.programs;H.environment=S.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(S.isMeshStandardMaterial?O:M).get(S.envMap||H.environment),H.envMapRotation=H.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ot===void 0&&(S.addEventListener("dispose",zt),Ot=new Map,H.programs=Ot);let Ht=Ot.get(Rt);if(Ht!==void 0){if(H.currentProgram===Ht&&H.lightsStateVersion===mt)return ml(S,At),Ht}else At.uniforms=Et.getUniforms(S),S.onBeforeCompile(At,v),Ht=Et.acquireProgram(At,Rt),Ot.set(Rt,Ht),H.uniforms=At.uniforms;const Ct=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ct.clippingPlanes=at.uniform),ml(S,At),H.needsLights=Bu(S),H.lightsStateVersion=mt,H.needsLights&&(Ct.ambientLightColor.value=F.state.ambient,Ct.lightProbe.value=F.state.probe,Ct.directionalLights.value=F.state.directional,Ct.directionalLightShadows.value=F.state.directionalShadow,Ct.spotLights.value=F.state.spot,Ct.spotLightShadows.value=F.state.spotShadow,Ct.rectAreaLights.value=F.state.rectArea,Ct.ltc_1.value=F.state.rectAreaLTC1,Ct.ltc_2.value=F.state.rectAreaLTC2,Ct.pointLights.value=F.state.point,Ct.pointLightShadows.value=F.state.pointShadow,Ct.hemisphereLights.value=F.state.hemi,Ct.directionalShadowMap.value=F.state.directionalShadowMap,Ct.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ct.spotShadowMap.value=F.state.spotShadowMap,Ct.spotLightMatrix.value=F.state.spotLightMatrix,Ct.spotLightMap.value=F.state.spotLightMap,Ct.pointShadowMap.value=F.state.pointShadowMap,Ct.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Ht,H.uniformsList=null,Ht}function pl(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=As.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function ml(S,N){const z=vt.get(S);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function Fu(S,N,z,H,F){N.isScene!==!0&&(N=$t),E.resetTextureUnits();const rt=N.fog,mt=H.isMeshStandardMaterial?N.environment:null,At=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:aa,Rt=(H.isMeshStandardMaterial?O:M).get(H.envMap||mt),Ot=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ht=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ct=!!z.morphAttributes.position,te=!!z.morphAttributes.normal,pe=!!z.morphAttributes.color;let _e=Jn;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(_e=v.toneMapping);const Xe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ae=Xe!==void 0?Xe.length:0,kt=vt.get(H),yn=d.state.lights;if(nt===!0&&(ct===!0||S!==b)){const Qe=S===b&&H.id===w;at.setState(H,S,Qe)}let se=!1;H.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==yn.state.version||kt.outputColorSpace!==At||F.isBatchedMesh&&kt.batching===!1||!F.isBatchedMesh&&kt.batching===!0||F.isBatchedMesh&&kt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&kt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&kt.instancing===!1||!F.isInstancedMesh&&kt.instancing===!0||F.isSkinnedMesh&&kt.skinning===!1||!F.isSkinnedMesh&&kt.skinning===!0||F.isInstancedMesh&&kt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&kt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&kt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&kt.instancingMorph===!1&&F.morphTexture!==null||kt.envMap!==Rt||H.fog===!0&&kt.fog!==rt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==at.numPlanes||kt.numIntersection!==at.numIntersection)||kt.vertexAlphas!==Ot||kt.vertexTangents!==Ht||kt.morphTargets!==Ct||kt.morphNormals!==te||kt.morphColors!==pe||kt.toneMapping!==_e||kt.morphTargetsCount!==ae)&&(se=!0):(se=!0,kt.__version=H.version);let sn=kt.currentProgram;se===!0&&(sn=Va(H,N,F));let bi=!1,Ke=!1,oa=!1;const ve=sn.getUniforms(),dn=kt.uniforms;if(lt.useProgram(sn.program)&&(bi=!0,Ke=!0,oa=!0),H.id!==w&&(w=H.id,Ke=!0),bi||b!==S){lt.buffers.depth.getReversed()?(Z.copy(S.projectionMatrix),Rh(Z),Ch(Z),ve.setValue(A,"projectionMatrix",Z)):ve.setValue(A,"projectionMatrix",S.projectionMatrix),ve.setValue(A,"viewMatrix",S.matrixWorldInverse);const Nn=ve.map.cameraPosition;Nn!==void 0&&Nn.setValue(A,Ut.setFromMatrixPosition(S.matrixWorld)),yt.logarithmicDepthBuffer&&ve.setValue(A,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ve.setValue(A,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,Ke=!0,oa=!0)}if(F.isSkinnedMesh){ve.setOptional(A,F,"bindMatrix"),ve.setOptional(A,F,"bindMatrixInverse");const Qe=F.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),ve.setValue(A,"boneTexture",Qe.boneTexture,E))}F.isBatchedMesh&&(ve.setOptional(A,F,"batchingTexture"),ve.setValue(A,"batchingTexture",F._matricesTexture,E),ve.setOptional(A,F,"batchingIdTexture"),ve.setValue(A,"batchingIdTexture",F._indirectTexture,E),ve.setOptional(A,F,"batchingColorTexture"),F._colorsTexture!==null&&ve.setValue(A,"batchingColorTexture",F._colorsTexture,E));const la=z.morphAttributes;if((la.position!==void 0||la.normal!==void 0||la.color!==void 0)&&Ft.update(F,z,sn),(Ke||kt.receiveShadow!==F.receiveShadow)&&(kt.receiveShadow=F.receiveShadow,ve.setValue(A,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(dn.envMap.value=Rt,dn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(dn.envMapIntensity.value=N.environmentIntensity),Ke&&(ve.setValue(A,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&Ou(dn,oa),rt&&H.fog===!0&&ht.refreshFogUniforms(dn,rt),ht.refreshMaterialUniforms(dn,H,G,J,d.state.transmissionRenderTarget[S.id]),As.upload(A,pl(kt),dn,E)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(As.upload(A,pl(kt),dn,E),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ve.setValue(A,"center",F.center),ve.setValue(A,"modelViewMatrix",F.modelViewMatrix),ve.setValue(A,"normalMatrix",F.normalMatrix),ve.setValue(A,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Qe=H.uniformsGroups;for(let Nn=0,Fn=Qe.length;Nn<Fn;Nn++){const gl=Qe[Nn];I.update(gl,sn),I.bind(gl,sn)}}return sn}function Ou(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Bu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,N,z){vt.get(S.texture).__webglTexture=N,vt.get(S.depthTexture).__webglTexture=z;const H=vt.get(S);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){const z=vt.get(S);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,z=0){P=S,T=N,C=z;let H=!0,F=null,rt=!1,mt=!1;if(S){const Rt=vt.get(S);if(Rt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(A.FRAMEBUFFER,null),H=!1;else if(Rt.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(Rt.__hasExternalTextures)E.rebindTextures(S,vt.get(S.texture).__webglTexture,vt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ct=S.depthTexture;if(Rt.__boundDepthTexture!==Ct){if(Ct!==null&&vt.has(Ct)&&(S.width!==Ct.image.width||S.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}const Ot=S.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(mt=!0);const Ht=vt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ht[N])?F=Ht[N][z]:F=Ht[N],rt=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?F=vt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ht)?F=Ht[z]:F=Ht,k.copy(S.viewport),D.copy(S.scissor),U=S.scissorTest}else k.copy(_t).multiplyScalar(G).floor(),D.copy(Nt).multiplyScalar(G).floor(),U=Yt;if(lt.bindFramebuffer(A.FRAMEBUFFER,F)&&H&&lt.drawBuffers(S,F),lt.viewport(k),lt.scissor(D),lt.setScissorTest(U),rt){const Rt=vt.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+N,Rt.__webglTexture,z)}else if(mt){const Rt=vt.get(S.texture),Ot=N||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Rt.__webglTexture,z||0,Ot)}w=-1},this.readRenderTargetPixels=function(S,N,z,H,F,rt,mt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=vt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(At=At[mt]),At){lt.bindFramebuffer(A.FRAMEBUFFER,At);try{const Rt=S.texture,Ot=Rt.format,Ht=Rt.type;if(!yt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-H&&z>=0&&z<=S.height-F&&A.readPixels(N,z,H,F,Gt.convert(Ot),Gt.convert(Ht),rt)}finally{const Rt=P!==null?vt.get(P).__webglFramebuffer:null;lt.bindFramebuffer(A.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(S,N,z,H,F,rt,mt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=vt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(At=At[mt]),At){const Rt=S.texture,Ot=Rt.format,Ht=Rt.type;if(!yt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-H&&z>=0&&z<=S.height-F){lt.bindFramebuffer(A.FRAMEBUFFER,At);const Ct=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ct),A.bufferData(A.PIXEL_PACK_BUFFER,rt.byteLength,A.STREAM_READ),A.readPixels(N,z,H,F,Gt.convert(Ot),Gt.convert(Ht),0);const te=P!==null?vt.get(P).__webglFramebuffer:null;lt.bindFramebuffer(A.FRAMEBUFFER,te);const pe=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Ah(A,pe,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ct),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,rt),A.deleteBuffer(Ct),A.deleteSync(pe),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,z=0){S.isTexture!==!0&&(xa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);const H=Math.pow(2,-z),F=Math.floor(S.image.width*H),rt=Math.floor(S.image.height*H),mt=N!==null?N.x:0,At=N!==null?N.y:0;E.setTexture2D(S,0),A.copyTexSubImage2D(A.TEXTURE_2D,z,0,0,mt,At,F,rt),lt.unbindTexture()},this.copyTextureToTexture=function(S,N,z=null,H=null,F=0){S.isTexture!==!0&&(xa("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,S=arguments[1],N=arguments[2],F=arguments[3]||0,z=null);let rt,mt,At,Rt,Ot,Ht,Ct,te,pe;const _e=S.isCompressedTexture?S.mipmaps[F]:S.image;z!==null?(rt=z.max.x-z.min.x,mt=z.max.y-z.min.y,At=z.isBox3?z.max.z-z.min.z:1,Rt=z.min.x,Ot=z.min.y,Ht=z.isBox3?z.min.z:0):(rt=_e.width,mt=_e.height,At=_e.depth||1,Rt=0,Ot=0,Ht=0),H!==null?(Ct=H.x,te=H.y,pe=H.z):(Ct=0,te=0,pe=0);const Xe=Gt.convert(N.format),ae=Gt.convert(N.type);let kt;N.isData3DTexture?(E.setTexture3D(N,0),kt=A.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(E.setTexture2DArray(N,0),kt=A.TEXTURE_2D_ARRAY):(E.setTexture2D(N,0),kt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,N.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,N.unpackAlignment);const yn=A.getParameter(A.UNPACK_ROW_LENGTH),se=A.getParameter(A.UNPACK_IMAGE_HEIGHT),sn=A.getParameter(A.UNPACK_SKIP_PIXELS),bi=A.getParameter(A.UNPACK_SKIP_ROWS),Ke=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,_e.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,_e.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Rt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ot),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ht);const oa=S.isDataArrayTexture||S.isData3DTexture,ve=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const dn=vt.get(S),la=vt.get(N),Qe=vt.get(dn.__renderTarget),Nn=vt.get(la.__renderTarget);lt.bindFramebuffer(A.READ_FRAMEBUFFER,Qe.__webglFramebuffer),lt.bindFramebuffer(A.DRAW_FRAMEBUFFER,Nn.__webglFramebuffer);for(let Fn=0;Fn<At;Fn++)oa&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,vt.get(S).__webglTexture,F,Ht+Fn),S.isDepthTexture?(ve&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,vt.get(N).__webglTexture,F,pe+Fn),A.blitFramebuffer(Rt,Ot,rt,mt,Ct,te,rt,mt,A.DEPTH_BUFFER_BIT,A.NEAREST)):ve?A.copyTexSubImage3D(kt,F,Ct,te,pe+Fn,Rt,Ot,rt,mt):A.copyTexSubImage2D(kt,F,Ct,te,pe+Fn,Rt,Ot,rt,mt);lt.bindFramebuffer(A.READ_FRAMEBUFFER,null),lt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else ve?S.isDataTexture||S.isData3DTexture?A.texSubImage3D(kt,F,Ct,te,pe,rt,mt,At,Xe,ae,_e.data):N.isCompressedArrayTexture?A.compressedTexSubImage3D(kt,F,Ct,te,pe,rt,mt,At,Xe,_e.data):A.texSubImage3D(kt,F,Ct,te,pe,rt,mt,At,Xe,ae,_e):S.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,F,Ct,te,rt,mt,Xe,ae,_e.data):S.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,F,Ct,te,_e.width,_e.height,Xe,_e.data):A.texSubImage2D(A.TEXTURE_2D,F,Ct,te,rt,mt,Xe,ae,_e);A.pixelStorei(A.UNPACK_ROW_LENGTH,yn),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,se),A.pixelStorei(A.UNPACK_SKIP_PIXELS,sn),A.pixelStorei(A.UNPACK_SKIP_ROWS,bi),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ke),F===0&&N.generateMipmaps&&A.generateMipmap(kt),lt.unbindTexture()},this.copyTextureToTexture3D=function(S,N,z=null,H=null,F=0){return S.isTexture!==!0&&(xa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,S=arguments[2],N=arguments[3],F=arguments[4]||0),xa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,z,H,F)},this.initRenderTarget=function(S){vt.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),lt.unbindTexture()},this.resetState=function(){T=0,C=0,P=null,lt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}class Yo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new Yo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zg extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Hg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Eo,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let a=0,s=this.stride;a<s;a++)this.array[t+a]=e.array[n+a];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new R;class Ls{constructor(t,e,n,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),a=ue(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=a,this}setXYZW(t,e,n,a,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),a=ue(a,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=a,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[a+s])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ls(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class hi extends ei{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Fi;const fa=new R,Oi=new R,Bi=new R,zi=new it,pa=new it,du=new de,us=new R,ma=new R,hs=new R,fc=new it,Er=new it,pc=new it;class Hi extends Ae{constructor(t=new hi){if(super(),this.isSprite=!0,this.type="Sprite",Fi===void 0){Fi=new we;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hg(e,5);Fi.setIndex([0,1,2,0,2,3]),Fi.setAttribute("position",new Ls(n,3,0,!1)),Fi.setAttribute("uv",new Ls(n,2,3,!1))}this.geometry=Fi,this.material=t,this.center=new it(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oi.setFromMatrixScale(this.matrixWorld),du.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oi.multiplyScalar(-Bi.z);const n=this.material.rotation;let a,s;n!==0&&(s=Math.cos(n),a=Math.sin(n));const r=this.center;ds(us.set(-.5,-.5,0),Bi,r,Oi,a,s),ds(ma.set(.5,-.5,0),Bi,r,Oi,a,s),ds(hs.set(.5,.5,0),Bi,r,Oi,a,s),fc.set(0,0),Er.set(1,0),pc.set(1,1);let o=t.ray.intersectTriangle(us,ma,hs,!1,fa);if(o===null&&(ds(ma.set(-.5,.5,0),Bi,r,Oi,a,s),Er.set(0,1),o=t.ray.intersectTriangle(us,hs,ma,!1,fa),o===null))return;const l=t.ray.origin.distanceTo(fa);l<t.near||l>t.far||e.push({distance:l,point:fa.clone(),uv:nn.getInterpolation(fa,us,ma,hs,fc,Er,pc,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ds(i,t,e,n,a,s){zi.subVectors(i,e).addScalar(.5).multiply(n),a!==void 0?(pa.x=s*zi.x-a*zi.y,pa.y=a*zi.x+s*zi.y):pa.copy(zi),i.copy(t),i.x+=pa.x,i.y+=pa.y,i.applyMatrix4(du)}class fu extends ei{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Is=new R,Ds=new R,mc=new de,ga=new Xo,fs=new Ba,Tr=new R,gc=new R;class Vg extends Ae{constructor(t=new we,e=new fu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let a=1,s=e.count;a<s;a++)Is.fromBufferAttribute(e,a-1),Ds.fromBufferAttribute(e,a),n[a]=n[a-1],n[a]+=Is.distanceTo(Ds);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,a=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(a),fs.radius+=s,t.ray.intersectsSphere(fs)===!1)return;mc.copy(a).invert(),ga.copy(t.ray).applyMatrix4(mc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){const m=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let _=m,f=g-1;_<f;_+=c){const d=u.getX(_),y=u.getX(_+1),x=ps(this,t,ga,l,d,y);x&&e.push(x)}if(this.isLineLoop){const _=u.getX(g-1),f=u.getX(m),d=ps(this,t,ga,l,_,f);d&&e.push(d)}}else{const m=Math.max(0,r.start),g=Math.min(p.count,r.start+r.count);for(let _=m,f=g-1;_<f;_+=c){const d=ps(this,t,ga,l,_,_+1);d&&e.push(d)}if(this.isLineLoop){const _=ps(this,t,ga,l,g-1,m);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const a=e[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ps(i,t,e,n,a,s){const r=i.geometry.attributes.position;if(Is.fromBufferAttribute(r,a),Ds.fromBufferAttribute(r,s),e.distanceSqToSegment(Is,Ds,Tr,gc)>n)return;Tr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Tr);if(!(l<t.near||l>t.far))return{distance:l,point:gc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}class Ro extends ei{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _c=new de,Co=new Xo,ms=new Ba,gs=new R;class vc extends Ae{constructor(t=new we,e=new Ro){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,a=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(a),ms.radius+=s,t.ray.intersectsSphere(ms)===!1)return;_c.copy(a).invert(),Co.copy(t.ray).applyMatrix4(_c);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const p=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let g=p,_=m;g<_;g++){const f=c.getX(g);gs.fromBufferAttribute(h,f),xc(gs,f,l,a,t,e,this)}}else{const p=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let g=p,_=m;g<_;g++)gs.fromBufferAttribute(h,g),xc(gs,g,l,a,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const a=e[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function xc(i,t,e,n,a,s,r){const o=Co.distanceSqToPoint(i);if(o<e){const l=new R;Co.closestPointToPoint(i,l),l.applyMatrix4(n);const c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class za extends We{constructor(t,e,n,a,s,r,o,l,c){super(t,e,n,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,a=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(a),e.push(s),a=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let a=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(a=Math.floor(o+(l-o)/2),c=n[a]-r,c<0)o=a+1;else if(c>0)l=a-1;else{l=a;break}if(a=l,n[a]===r)return a/(s-1);const u=n[a],p=n[a+1]-u,m=(r-u)/p;return(a+m)/(s-1)}getTangent(t,e){let a=t-1e-4,s=t+1e-4;a<0&&(a=0),s>1&&(s=1);const r=this.getPoint(a),o=this.getPoint(s),l=e||(r.isVector2?new it:new R);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new R,a=[],s=[],r=[],o=new R,l=new de;for(let m=0;m<=t;m++){const g=m/t;a[m]=this.getTangentAt(g,new R)}s[0]=new R,r[0]=new R;let c=Number.MAX_VALUE;const u=Math.abs(a[0].x),h=Math.abs(a[0].y),p=Math.abs(a[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(a[0],n).normalize(),s[0].crossVectors(a[0],o),r[0].crossVectors(a[0],s[0]);for(let m=1;m<=t;m++){if(s[m]=s[m-1].clone(),r[m]=r[m-1].clone(),o.crossVectors(a[m-1],a[m]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ue(a[m-1].dot(a[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,g))}r[m].crossVectors(a[m],s[m])}if(e===!0){let m=Math.acos(Ue(s[0].dot(s[t]),-1,1));m/=t,a[0].dot(o.crossVectors(s[0],s[t]))>0&&(m=-m);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(a[g],m*g)),r[g].crossVectors(a[g],s[g])}return{tangents:a,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ko extends vn{constructor(t=0,e=0,n=1,a=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=a,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new it){const n=e,a=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=a;for(;s>a;)s-=a;s<Number.EPSILON&&(r?s=0:s=a),this.aClockwise===!0&&!r&&(s===a?s=-a:s=s-a);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*u-m*h+this.aX,c=p*h+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Gg extends Ko{constructor(t,e,n,a,s,r){super(t,e,n,n,a,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Jo(){let i=0,t=0,e=0,n=0;function a(s,r,o,l){i=s,t=o,e=-3*s+3*r-2*o-l,n=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){a(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,u,h){let p=(r-s)/c-(o-s)/(c+u)+(o-r)/u,m=(o-r)/u-(l-r)/(u+h)+(l-o)/h;p*=u,m*=u,a(r,o,p,m)},calc:function(s){const r=s*s,o=r*s;return i+t*s+e*r+n*o}}}const _s=new R,Ar=new Jo,Rr=new Jo,Cr=new Jo;class pu extends vn{constructor(t=[],e=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=a}getPoint(t,e=new R){const n=e,a=this.points,s=a.length,r=(s-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=a[(o-1)%s]:(_s.subVectors(a[0],a[1]).add(a[0]),c=_s);const h=a[o%s],p=a[(o+1)%s];if(this.closed||o+2<s?u=a[(o+2)%s]:(_s.subVectors(a[s-1],a[s-2]).add(a[s-1]),u=_s),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),m),_=Math.pow(h.distanceToSquared(p),m),f=Math.pow(p.distanceToSquared(u),m);_<1e-4&&(_=1),g<1e-4&&(g=_),f<1e-4&&(f=_),Ar.initNonuniformCatmullRom(c.x,h.x,p.x,u.x,g,_,f),Rr.initNonuniformCatmullRom(c.y,h.y,p.y,u.y,g,_,f),Cr.initNonuniformCatmullRom(c.z,h.z,p.z,u.z,g,_,f)}else this.curveType==="catmullrom"&&(Ar.initCatmullRom(c.x,h.x,p.x,u.x,this.tension),Rr.initCatmullRom(c.y,h.y,p.y,u.y,this.tension),Cr.initCatmullRom(c.z,h.z,p.z,u.z,this.tension));return n.set(Ar.calc(l),Rr.calc(l),Cr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const a=t.points[e];this.points.push(a.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const a=this.points[e];t.points.push(a.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const a=t.points[e];this.points.push(new R().fromArray(a))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function yc(i,t,e,n,a){const s=(n-t)*.5,r=(a-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*o+s*i+e}function Wg(i,t){const e=1-i;return e*e*t}function Xg(i,t){return 2*(1-i)*i*t}function jg(i,t){return i*i*t}function ba(i,t,e,n){return Wg(i,t)+Xg(i,e)+jg(i,n)}function qg(i,t){const e=1-i;return e*e*e*t}function Yg(i,t){const e=1-i;return 3*e*e*i*t}function Kg(i,t){return 3*(1-i)*i*i*t}function Jg(i,t){return i*i*i*t}function Sa(i,t,e,n,a){return qg(i,t)+Yg(i,e)+Kg(i,n)+Jg(i,a)}class mu extends vn{constructor(t=new it,e=new it,n=new it,a=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=a}getPoint(t,e=new it){const n=e,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Sa(t,a.x,s.x,r.x,o.x),Sa(t,a.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zg extends vn{constructor(t=new R,e=new R,n=new R,a=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=a}getPoint(t,e=new R){const n=e,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Sa(t,a.x,s.x,r.x,o.x),Sa(t,a.y,s.y,r.y,o.y),Sa(t,a.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gu extends vn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $g extends vn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _u extends vn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){const n=e,a=this.v0,s=this.v1,r=this.v2;return n.set(ba(t,a.x,s.x,r.x),ba(t,a.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vu extends vn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,a=this.v0,s=this.v1,r=this.v2;return n.set(ba(t,a.x,s.x,r.x),ba(t,a.y,s.y,r.y),ba(t,a.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xu extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const n=e,a=this.points,s=(a.length-1)*t,r=Math.floor(s),o=s-r,l=a[r===0?r:r-1],c=a[r],u=a[r>a.length-2?a.length-1:r+1],h=a[r>a.length-3?a.length-1:r+2];return n.set(yc(o,l.x,c.x,u.x,h.x),yc(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const a=t.points[e];this.points.push(a.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const a=this.points[e];t.points.push(a.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const a=t.points[e];this.points.push(new it().fromArray(a))}return this}}var Us=Object.freeze({__proto__:null,ArcCurve:Gg,CatmullRomCurve3:pu,CubicBezierCurve:mu,CubicBezierCurve3:Zg,EllipseCurve:Ko,LineCurve:gu,LineCurve3:$g,QuadraticBezierCurve:_u,QuadraticBezierCurve3:vu,SplineCurve:xu});class Qg extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Us[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),a=this.getCurveLengths();let s=0;for(;s<a.length;){if(a[s]>=n){const r=a[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,a=this.curves.length;n<a;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let a=0,s=this.curves;a<s.length;a++){const r=s[a],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const a=t.curves[e];this.curves.push(a.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const a=this.curves[e];t.curves.push(a.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const a=t.curves[e];this.curves.push(new Us[a.type]().fromJSON(a))}return this}}class Po extends Qg{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new gu(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,a){const s=new _u(this.currentPoint.clone(),new it(t,e),new it(n,a));return this.curves.push(s),this.currentPoint.set(n,a),this}bezierCurveTo(t,e,n,a,s,r){const o=new mu(this.currentPoint.clone(),new it(t,e),new it(n,a),new it(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new xu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,a,s,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,a,s,r),this}absarc(t,e,n,a,s,r){return this.absellipse(t,e,n,n,a,s,r),this}ellipse(t,e,n,a,s,r,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,a,s,r,o,l),this}absellipse(t,e,n,a,s,r,o,l){const c=new Ko(t,e,n,a,s,r,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Zo extends we{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,n=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:a},e=Math.floor(e),a=Ue(a,0,Math.PI*2);const s=[],r=[],o=[],l=[],c=[],u=1/e,h=new R,p=new it,m=new R,g=new R,_=new R;let f=0,d=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:f=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,m.x=d*1,m.y=-f,m.z=d*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:f=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,m.x=d*1,m.y=-f,m.z=d*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(g)}for(let y=0;y<=e;y++){const x=n+y*u*a,v=Math.sin(x),L=Math.cos(x);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*v,h.y=t[T].y,h.z=t[T].x*L,r.push(h.x,h.y,h.z),p.x=y/e,p.y=T/(t.length-1),o.push(p.x,p.y);const C=l[3*T+0]*v,P=l[3*T+1],w=l[3*T+0]*L;c.push(C,P,w)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const v=x+y*t.length,L=v,T=v+t.length,C=v+t.length+1,P=v+1;s.push(L,T,P),s.push(C,P,T)}this.setIndex(s),this.setAttribute("position",new Zt(r,3)),this.setAttribute("uv",new Zt(o,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zo(t.points,t.segments,t.phiStart,t.phiLength)}}class Wi extends Zo{constructor(t=1,e=1,n=4,a=8){const s=new Po;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),a),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:a}}static fromJSON(t){return new Wi(t.radius,t.length,t.capSegments,t.radialSegments)}}class $o extends we{constructor(t=1,e=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:a},e=Math.max(3,e);const s=[],r=[],o=[],l=[],c=new R,u=new it;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,p=3;h<=e;h++,p+=3){const m=n+h/e*a;c.x=t*Math.cos(m),c.y=t*Math.sin(m),r.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(r[p]/t+1)/2,u.y=(r[p+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $o(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ee extends we{constructor(t=1,e=1,n=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;a=Math.floor(a),s=Math.floor(s);const u=[],h=[],p=[],m=[];let g=0;const _=[],f=n/2;let d=0;y(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(m,2));function y(){const v=new R,L=new R;let T=0;const C=(e-t)/n;for(let P=0;P<=s;P++){const w=[],b=P/s,k=b*(e-t)+t;for(let D=0;D<=a;D++){const U=D/a,B=U*l+o,W=Math.sin(B),V=Math.cos(B);L.x=k*W,L.y=-b*n+f,L.z=k*V,h.push(L.x,L.y,L.z),v.set(W,C,V).normalize(),p.push(v.x,v.y,v.z),m.push(U,1-b),w.push(g++)}_.push(w)}for(let P=0;P<a;P++)for(let w=0;w<s;w++){const b=_[w][P],k=_[w+1][P],D=_[w+1][P+1],U=_[w][P+1];(t>0||w!==0)&&(u.push(b,k,U),T+=3),(e>0||w!==s-1)&&(u.push(k,D,U),T+=3)}c.addGroup(d,T,0),d+=T}function x(v){const L=g,T=new it,C=new R;let P=0;const w=v===!0?t:e,b=v===!0?1:-1;for(let D=1;D<=a;D++)h.push(0,f*b,0),p.push(0,b,0),m.push(.5,.5),g++;const k=g;for(let D=0;D<=a;D++){const B=D/a*l+o,W=Math.cos(B),V=Math.sin(B);C.x=w*V,C.y=f*b,C.z=w*W,h.push(C.x,C.y,C.z),p.push(0,b,0),T.x=W*.5+.5,T.y=V*.5*b+.5,m.push(T.x,T.y),g++}for(let D=0;D<a;D++){const U=L+D,B=k+D;v===!0?u.push(B,B+1,U):u.push(B+1,B,U),P+=3}c.addGroup(d,P,v===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ye extends ee{constructor(t=1,e=1,n=32,a=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,n,a,s,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new ye(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qo extends we{constructor(t=[],e=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:a};const s=[],r=[];o(a),c(n),u(),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(s.slice(),3)),this.setAttribute("uv",new Zt(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new R,v=new R,L=new R;for(let T=0;T<e.length;T+=3)m(e[T+0],x),m(e[T+1],v),m(e[T+2],L),l(x,v,L,y)}function l(y,x,v,L){const T=L+1,C=[];for(let P=0;P<=T;P++){C[P]=[];const w=y.clone().lerp(v,P/T),b=x.clone().lerp(v,P/T),k=T-P;for(let D=0;D<=k;D++)D===0&&P===T?C[P][D]=w:C[P][D]=w.clone().lerp(b,D/k)}for(let P=0;P<T;P++)for(let w=0;w<2*(T-P)-1;w++){const b=Math.floor(w/2);w%2===0?(p(C[P][b+1]),p(C[P+1][b]),p(C[P][b])):(p(C[P][b+1]),p(C[P+1][b+1]),p(C[P+1][b]))}}function c(y){const x=new R;for(let v=0;v<s.length;v+=3)x.x=s[v+0],x.y=s[v+1],x.z=s[v+2],x.normalize().multiplyScalar(y),s[v+0]=x.x,s[v+1]=x.y,s[v+2]=x.z}function u(){const y=new R;for(let x=0;x<s.length;x+=3){y.x=s[x+0],y.y=s[x+1],y.z=s[x+2];const v=f(y)/2/Math.PI+.5,L=d(y)/Math.PI+.5;r.push(v,1-L)}g(),h()}function h(){for(let y=0;y<r.length;y+=6){const x=r[y+0],v=r[y+2],L=r[y+4],T=Math.max(x,v,L),C=Math.min(x,v,L);T>.9&&C<.1&&(x<.2&&(r[y+0]+=1),v<.2&&(r[y+2]+=1),L<.2&&(r[y+4]+=1))}}function p(y){s.push(y.x,y.y,y.z)}function m(y,x){const v=y*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const y=new R,x=new R,v=new R,L=new R,T=new it,C=new it,P=new it;for(let w=0,b=0;w<s.length;w+=9,b+=6){y.set(s[w+0],s[w+1],s[w+2]),x.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),T.set(r[b+0],r[b+1]),C.set(r[b+2],r[b+3]),P.set(r[b+4],r[b+5]),L.copy(y).add(x).add(v).divideScalar(3);const k=f(L);_(T,b+0,y,k),_(C,b+2,x,k),_(P,b+4,v,k)}}function _(y,x,v,L){L<0&&y.x===1&&(r[x]=y.x-1),v.x===0&&v.z===0&&(r[x]=L/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qo(t.vertices,t.indices,t.radius,t.details)}}class yu extends Po{constructor(t){super(t),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,a=this.holes.length;n<a;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const a=t.holes[e];this.holes.push(a.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const a=this.holes[e];t.holes.push(a.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const a=t.holes[e];this.holes.push(new Po().fromJSON(a))}return this}}const t0={triangulate:function(i,t,e=2){const n=t&&t.length,a=n?t[0]*e:i.length;let s=Mu(i,0,a,e,!0);const r=[];if(!s||s.next===s.prev)return r;let o,l,c,u,h,p,m;if(n&&(s=s0(i,t,s,e)),i.length>80*e){o=c=i[0],l=u=i[1];for(let g=e;g<a;g+=e)h=i[g],p=i[g+1],h<o&&(o=h),p<l&&(l=p),h>c&&(c=h),p>u&&(u=p);m=Math.max(c-o,u-l),m=m!==0?32767/m:0}return Ta(s,r,e,o,l,m,0),r}};function Mu(i,t,e,n,a){let s,r;if(a===g0(i,t,e,n)>0)for(s=t;s<e;s+=n)r=Mc(s,i[s],i[s+1],r);else for(s=e-n;s>=t;s-=n)r=Mc(s,i[s],i[s+1],r);return r&&Ws(r,r.next)&&(Ra(r),r=r.next),r}function yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ws(e,e.next)||Me(e.prev,e,e.next)===0)){if(Ra(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ta(i,t,e,n,a,s,r){if(!i)return;!r&&s&&u0(i,n,a,s);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?n0(i,n,a,s):e0(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ra(i),i=c.next,o=c.next;continue}if(i=c,i===o){r?r===1?(i=i0(yi(i),t,e),Ta(i,t,e,n,a,s,2)):r===2&&a0(i,t,e,n,a,s):Ta(yi(i),t,e,n,a,s,1);break}}}function e0(i){const t=i.prev,e=i,n=i.next;if(Me(t,e,n)>=0)return!1;const a=t.x,s=e.x,r=n.x,o=t.y,l=e.y,c=n.y,u=a<s?a<r?a:r:s<r?s:r,h=o<l?o<c?o:c:l<c?l:c,p=a>s?a>r?a:r:s>r?s:r,m=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=h&&g.y<=m&&Xi(a,o,s,l,r,c,g.x,g.y)&&Me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function n0(i,t,e,n){const a=i.prev,s=i,r=i.next;if(Me(a,s,r)>=0)return!1;const o=a.x,l=s.x,c=r.x,u=a.y,h=s.y,p=r.y,m=o<l?o<c?o:c:l<c?l:c,g=u<h?u<p?u:p:h<p?h:p,_=o>l?o>c?o:c:l>c?l:c,f=u>h?u>p?u:p:h>p?h:p,d=ko(m,g,t,e,n),y=ko(_,f,t,e,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=d&&v&&v.z<=y;){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=f&&x!==a&&x!==r&&Xi(o,u,l,h,c,p,x.x,x.y)&&Me(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=m&&v.x<=_&&v.y>=g&&v.y<=f&&v!==a&&v!==r&&Xi(o,u,l,h,c,p,v.x,v.y)&&Me(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=d;){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=f&&x!==a&&x!==r&&Xi(o,u,l,h,c,p,x.x,x.y)&&Me(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=m&&v.x<=_&&v.y>=g&&v.y<=f&&v!==a&&v!==r&&Xi(o,u,l,h,c,p,v.x,v.y)&&Me(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function i0(i,t,e){let n=i;do{const a=n.prev,s=n.next.next;!Ws(a,s)&&bu(a,n,n.next,s)&&Aa(a,s)&&Aa(s,a)&&(t.push(a.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Ra(n),Ra(n.next),n=i=s),n=n.next}while(n!==i);return yi(n)}function a0(i,t,e,n,a,s){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&f0(r,o)){let l=Su(r,o);r=yi(r,r.next),l=yi(l,l.next),Ta(r,t,e,n,a,s,0),Ta(l,t,e,n,a,s,0);return}o=o.next}r=r.next}while(r!==i)}function s0(i,t,e,n){const a=[];let s,r,o,l,c;for(s=0,r=t.length;s<r;s++)o=t[s]*n,l=s<r-1?t[s+1]*n:i.length,c=Mu(i,o,l,n,!1),c===c.next&&(c.steiner=!0),a.push(d0(c));for(a.sort(r0),s=0;s<a.length;s++)e=o0(a[s],e);return e}function r0(i,t){return i.x-t.x}function o0(i,t){const e=l0(i,t);if(!e)return t;const n=Su(e,i);return yi(n,n.next),yi(e,e.next)}function l0(i,t){let e=t,n=-1/0,a;const s=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const p=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=s&&p>n&&(n=p,a=e.x<e.next.x?e:e.next,p===s))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0,h;e=a;do s>=e.x&&e.x>=l&&s!==e.x&&Xi(r<c?s:n,r,l,c,r<c?n:s,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(s-e.x),Aa(e,i)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&c0(a,e)))&&(a=e,u=h)),e=e.next;while(e!==o);return a}function c0(i,t){return Me(i.prev,i,t.prev)<0&&Me(t.next,i,i.next)<0}function u0(i,t,e,n){let a=i;do a.z===0&&(a.z=ko(a.x,a.y,t,e,n)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==i);a.prevZ.nextZ=null,a.prevZ=null,h0(a)}function h0(i){let t,e,n,a,s,r,o,l,c=1;do{for(e=i,i=null,s=null,r=0;e;){for(r++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(a=e,e=e.nextZ,o--):(a=n,n=n.nextZ,l--),s?s.nextZ=a:i=a,a.prevZ=s,s=a;e=n}s.nextZ=null,c*=2}while(r>1);return i}function ko(i,t,e,n,a){return i=(i-e)*a|0,t=(t-n)*a|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function d0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xi(i,t,e,n,a,s,r,o){return(a-r)*(t-o)>=(i-r)*(s-o)&&(i-r)*(n-o)>=(e-r)*(t-o)&&(e-r)*(s-o)>=(a-r)*(n-o)}function f0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!p0(i,t)&&(Aa(i,t)&&Aa(t,i)&&m0(i,t)&&(Me(i.prev,i,t.prev)||Me(i,t.prev,t))||Ws(i,t)&&Me(i.prev,i,i.next)>0&&Me(t.prev,t,t.next)>0)}function Me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ws(i,t){return i.x===t.x&&i.y===t.y}function bu(i,t,e,n){const a=xs(Me(i,t,e)),s=xs(Me(i,t,n)),r=xs(Me(e,n,i)),o=xs(Me(e,n,t));return!!(a!==s&&r!==o||a===0&&vs(i,e,t)||s===0&&vs(i,n,t)||r===0&&vs(e,i,n)||o===0&&vs(e,t,n))}function vs(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xs(i){return i>0?1:i<0?-1:0}function p0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&bu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Aa(i,t){return Me(i.prev,i,i.next)<0?Me(i,t,i.next)>=0&&Me(i,i.prev,t)>=0:Me(i,t,i.prev)<0||Me(i,i.next,t)<0}function m0(i,t){let e=i,n=!1;const a=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&a<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Su(i,t){const e=new Lo(i.i,i.x,i.y),n=new Lo(t.i,t.x,t.y),a=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=a,a.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Mc(i,t,e,n){const a=new Lo(i,t,e);return n?(a.next=n.next,a.prev=n,n.next.prev=a,n.next=a):(a.prev=a,a.next=a),a}function Ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function g0(i,t,e,n){let a=0;for(let s=t,r=e-n;s<e;s+=n)a+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return a}class wa{static area(t){const e=t.length;let n=0;for(let a=e-1,s=0;s<e;a=s++)n+=t[a].x*t[s].y-t[s].x*t[a].y;return n*.5}static isClockWise(t){return wa.area(t)<0}static triangulateShape(t,e){const n=[],a=[],s=[];bc(t),Sc(n,t);let r=t.length;e.forEach(bc);for(let l=0;l<e.length;l++)a.push(r),r+=e[l].length,Sc(n,e[l]);const o=t0.triangulate(n,a);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function bc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Sc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class tl extends we{constructor(t=new yu([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,a=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];r(c)}this.setAttribute("position",new Zt(a,3)),this.setAttribute("uv",new Zt(s,2)),this.computeVertexNormals();function r(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:_0;let x,v=!1,L,T,C,P;d&&(x=d.getSpacedPoints(u),v=!0,p=!1,L=d.computeFrenetFrames(u,!1),T=new R,C=new R,P=new R),p||(f=0,m=0,g=0,_=0);const w=o.extractPoints(c);let b=w.shape;const k=w.holes;if(!wa.isClockWise(b)){b=b.reverse();for(let $=0,st=k.length;$<st;$++){const A=k[$];wa.isClockWise(A)&&(k[$]=A.reverse())}}const U=wa.triangulateShape(b,k),B=b;for(let $=0,st=k.length;$<st;$++){const A=k[$];b=b.concat(A)}function W($,st,A){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(st,A)}const V=b.length,J=U.length;function G($,st,A){let Pt,et,yt;const lt=$.x-st.x,It=$.y-st.y,vt=A.x-$.x,E=A.y-$.y,M=lt*lt+It*It,O=lt*E-It*vt;if(Math.abs(O)>Number.EPSILON){const q=Math.sqrt(M),tt=Math.sqrt(vt*vt+E*E),Y=st.x-It/q,Et=st.y+lt/q,ht=A.x-E/tt,xt=A.y+vt/tt,jt=((ht-Y)*E-(xt-Et)*vt)/(lt*E-It*vt);Pt=Y+lt*jt-$.x,et=Et+It*jt-$.y;const at=Pt*Pt+et*et;if(at<=2)return new it(Pt,et);yt=Math.sqrt(at/2)}else{let q=!1;lt>Number.EPSILON?vt>Number.EPSILON&&(q=!0):lt<-Number.EPSILON?vt<-Number.EPSILON&&(q=!0):Math.sign(It)===Math.sign(E)&&(q=!0),q?(Pt=-It,et=lt,yt=Math.sqrt(M)):(Pt=lt,et=It,yt=Math.sqrt(M/2))}return new it(Pt/yt,et/yt)}const ot=[];for(let $=0,st=B.length,A=st-1,Pt=$+1;$<st;$++,A++,Pt++)A===st&&(A=0),Pt===st&&(Pt=0),ot[$]=G(B[$],B[A],B[Pt]);const ft=[];let _t,Nt=ot.concat();for(let $=0,st=k.length;$<st;$++){const A=k[$];_t=[];for(let Pt=0,et=A.length,yt=et-1,lt=Pt+1;Pt<et;Pt++,yt++,lt++)yt===et&&(yt=0),lt===et&&(lt=0),_t[Pt]=G(A[Pt],A[yt],A[lt]);ft.push(_t),Nt=Nt.concat(_t)}for(let $=0;$<f;$++){const st=$/f,A=m*Math.cos(st*Math.PI/2),Pt=g*Math.sin(st*Math.PI/2)+_;for(let et=0,yt=B.length;et<yt;et++){const lt=W(B[et],ot[et],Pt);Z(lt.x,lt.y,-A)}for(let et=0,yt=k.length;et<yt;et++){const lt=k[et];_t=ft[et];for(let It=0,vt=lt.length;It<vt;It++){const E=W(lt[It],_t[It],Pt);Z(E.x,E.y,-A)}}}const Yt=g+_;for(let $=0;$<V;$++){const st=p?W(b[$],Nt[$],Yt):b[$];v?(C.copy(L.normals[0]).multiplyScalar(st.x),T.copy(L.binormals[0]).multiplyScalar(st.y),P.copy(x[0]).add(C).add(T),Z(P.x,P.y,P.z)):Z(st.x,st.y,0)}for(let $=1;$<=u;$++)for(let st=0;st<V;st++){const A=p?W(b[st],Nt[st],Yt):b[st];v?(C.copy(L.normals[$]).multiplyScalar(A.x),T.copy(L.binormals[$]).multiplyScalar(A.y),P.copy(x[$]).add(C).add(T),Z(P.x,P.y,P.z)):Z(A.x,A.y,h/u*$)}for(let $=f-1;$>=0;$--){const st=$/f,A=m*Math.cos(st*Math.PI/2),Pt=g*Math.sin(st*Math.PI/2)+_;for(let et=0,yt=B.length;et<yt;et++){const lt=W(B[et],ot[et],Pt);Z(lt.x,lt.y,h+A)}for(let et=0,yt=k.length;et<yt;et++){const lt=k[et];_t=ft[et];for(let It=0,vt=lt.length;It<vt;It++){const E=W(lt[It],_t[It],Pt);v?Z(E.x,E.y+x[u-1].y,x[u-1].x+A):Z(E.x,E.y,h+A)}}}j(),nt();function j(){const $=a.length/3;if(p){let st=0,A=V*st;for(let Pt=0;Pt<J;Pt++){const et=U[Pt];Tt(et[2]+A,et[1]+A,et[0]+A)}st=u+f*2,A=V*st;for(let Pt=0;Pt<J;Pt++){const et=U[Pt];Tt(et[0]+A,et[1]+A,et[2]+A)}}else{for(let st=0;st<J;st++){const A=U[st];Tt(A[2],A[1],A[0])}for(let st=0;st<J;st++){const A=U[st];Tt(A[0]+V*u,A[1]+V*u,A[2]+V*u)}}n.addGroup($,a.length/3-$,0)}function nt(){const $=a.length/3;let st=0;ct(B,st),st+=B.length;for(let A=0,Pt=k.length;A<Pt;A++){const et=k[A];ct(et,st),st+=et.length}n.addGroup($,a.length/3-$,1)}function ct($,st){let A=$.length;for(;--A>=0;){const Pt=A;let et=A-1;et<0&&(et=$.length-1);for(let yt=0,lt=u+f*2;yt<lt;yt++){const It=V*yt,vt=V*(yt+1),E=st+Pt+It,M=st+et+It,O=st+et+vt,q=st+Pt+vt;Ut(E,M,O,q)}}}function Z($,st,A){l.push($),l.push(st),l.push(A)}function Tt($,st,A){Lt($),Lt(st),Lt(A);const Pt=a.length/3,et=y.generateTopUV(n,a,Pt-3,Pt-2,Pt-1);$t(et[0]),$t(et[1]),$t(et[2])}function Ut($,st,A,Pt){Lt($),Lt(st),Lt(Pt),Lt(st),Lt(A),Lt(Pt);const et=a.length/3,yt=y.generateSideWallUV(n,a,et-6,et-3,et-2,et-1);$t(yt[0]),$t(yt[1]),$t(yt[3]),$t(yt[1]),$t(yt[2]),$t(yt[3])}function Lt($){a.push(l[$*3+0]),a.push(l[$*3+1]),a.push(l[$*3+2])}function $t($){s.push($.x),s.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return v0(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}const a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Us[a.type]().fromJSON(a)),new tl(n,t.options)}}const _0={generateTopUV:function(i,t,e,n,a){const s=t[e*3],r=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[a*3],u=t[a*3+1];return[new it(s,r),new it(o,l),new it(c,u)]},generateSideWallUV:function(i,t,e,n,a,s){const r=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],p=t[a*3],m=t[a*3+1],g=t[a*3+2],_=t[s*3],f=t[s*3+1],d=t[s*3+2];return Math.abs(o-u)<Math.abs(r-c)?[new it(r,1-l),new it(c,1-h),new it(p,1-g),new it(_,1-d)]:[new it(o,1-l),new it(u,1-h),new it(m,1-g),new it(f,1-d)]}};function v0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,a=i.length;n<a;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class el extends Qo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,a,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new el(t.radius,t.detail)}}class ji extends we{constructor(t=.5,e=1,n=32,a=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:a,thetaStart:s,thetaLength:r},n=Math.max(3,n),a=Math.max(1,a);const o=[],l=[],c=[],u=[];let h=t;const p=(e-t)/a,m=new R,g=new it;for(let _=0;_<=a;_++){for(let f=0;f<=n;f++){const d=s+f/n*r;m.x=h*Math.cos(d),m.y=h*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,u.push(g.x,g.y)}h+=p}for(let _=0;_<a;_++){const f=_*(n+1);for(let d=0;d<n;d++){const y=d+f,x=y,v=y+n+1,L=y+n+2,T=y+1;o.push(x,v,T),o.push(v,L,T)}}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ji(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class me extends we{constructor(t=1,e=32,n=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new R,p=new R,m=[],g=[],_=[],f=[];for(let d=0;d<=n;d++){const y=[],x=d/n;let v=0;d===0&&r===0?v=.5/e:d===n&&l===Math.PI&&(v=-.5/e);for(let L=0;L<=e;L++){const T=L/e;h.x=-t*Math.cos(a+T*s)*Math.sin(r+x*o),h.y=t*Math.cos(r+x*o),h.z=t*Math.sin(a+T*s)*Math.sin(r+x*o),g.push(h.x,h.y,h.z),p.copy(h).normalize(),_.push(p.x,p.y,p.z),f.push(T+v,1-x),y.push(c++)}u.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){const x=u[d][y+1],v=u[d][y],L=u[d+1][y],T=u[d+1][y+1];(d!==0||r>0)&&m.push(x,v,T),(d!==n-1||l<Math.PI)&&m.push(v,L,T)}this.setIndex(m),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new me(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Be extends we{constructor(t=1,e=.4,n=12,a=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:a,arc:s},n=Math.floor(n),a=Math.floor(a);const r=[],o=[],l=[],c=[],u=new R,h=new R,p=new R;for(let m=0;m<=n;m++)for(let g=0;g<=a;g++){const _=g/a*s,f=m/n*Math.PI*2;h.x=(t+e*Math.cos(f))*Math.cos(_),h.y=(t+e*Math.cos(f))*Math.sin(_),h.z=e*Math.sin(f),o.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(h,u).normalize(),l.push(p.x,p.y,p.z),c.push(g/a),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=a;g++){const _=(a+1)*m+g-1,f=(a+1)*(m-1)+g-1,d=(a+1)*(m-1)+g,y=(a+1)*m+g;r.push(_,f,y),r.push(f,d,y)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class nl extends we{constructor(t=new vu(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,a=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:a,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new R,l=new R,c=new it;let u=new R;const h=[],p=[],m=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(m,2));function _(){for(let x=0;x<e;x++)f(x);f(s===!1?e:0),y(),d()}function f(x){u=t.getPointAt(x/e,u);const v=r.normals[x],L=r.binormals[x];for(let T=0;T<=a;T++){const C=T/a*Math.PI*2,P=Math.sin(C),w=-Math.cos(C);l.x=w*v.x+P*L.x,l.y=w*v.y+P*L.y,l.z=w*v.z+P*L.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function d(){for(let x=1;x<=e;x++)for(let v=1;v<=a;v++){const L=(a+1)*(x-1)+(v-1),T=(a+1)*x+(v-1),C=(a+1)*x+v,P=(a+1)*(x-1)+v;g.push(L,T,P),g.push(T,C,P)}}function y(){for(let x=0;x<=e;x++)for(let v=0;v<=a;v++)c.x=x/e,c.y=v/a,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new nl(new Us[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class fn extends ei{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class il extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class x0 extends il{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Pr=new de,wc=new R,Ec=new R;class wu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jo,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;wc.setFromMatrixPosition(t.matrixWorld),e.position.copy(wc),Ec.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ec),e.updateMatrixWorld(),Pr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Tc=new de,_a=new R,kr=new R;class y0 extends wu{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,a=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),_a.setFromMatrixPosition(t.matrixWorld),n.position.copy(_a),kr.copy(n.position),kr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(kr),n.updateMatrixWorld(),a.makeTranslation(-_a.x,-_a.y,-_a.z),Tc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc)}}class Lr extends il{constructor(t,e,n=0,a=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new y0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class M0 extends wu{constructor(){super(new ru(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ir extends il{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new M0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oo);const b0=2.3;function wt(i,t={}){return new fn({color:i,roughness:.75,metalness:.05,...t})}function Q(i,t,e=!0){const n=new Bt(i,t);return n.castShadow=e,n.receiveShadow=!0,n}function S0(i,t=1){return new le({color:i,transparent:t<1,opacity:t,fog:!1})}function w0(){const i=document.createElement("canvas");i.width=4,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#05030f"),e.addColorStop(.38,"#120a2a"),e.addColorStop(.62,"#24123f"),e.addColorStop(.82,"#1a0d30"),e.addColorStop(1,"#07040f"),t.fillStyle=e,t.fillRect(0,0,4,256);const n=new za(i);return n.colorSpace=De,n}function Vi(i,t){const e=document.createElement("canvas");e.width=e.height=128;const n=e.getContext("2d"),a=n.createRadialGradient(64,64,2,64,64,64);return a.addColorStop(0,i),a.addColorStop(1,t),n.fillStyle=a,n.fillRect(0,0,128,128),new za(e)}function E0(){const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d"),e=t.createRadialGradient(210,190,30,256,256,256);e.addColorStop(0,"#fff4dc"),e.addColorStop(.55,"#f1d3a6"),e.addColorStop(.85,"#d9a36a"),e.addColorStop(1,"#a86a3c"),t.fillStyle=e,t.fillRect(0,0,512,512);let n=7;const a=()=>(n=n*16807%2147483647,n/2147483647);for(let r=0;r<46;r++){const o=60+a()*392,l=60+a()*392,c=8+a()*34;if(Math.hypot(o-256,l-256)>230-c)continue;const u=t.createRadialGradient(o,l,1,o,l,c);u.addColorStop(0,"rgba(120,70,40,"+(.18+a()*.2)+")"),u.addColorStop(1,"rgba(120,70,40,0)"),t.fillStyle=u,t.beginPath(),t.arc(o,l,c,0,Math.PI*2),t.fill()}const s=new za(i);return s.colorSpace=De,s}function Dr(i){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.clearRect(0,0,256,256),e.strokeStyle=i,e.lineWidth=7,e.lineCap="round",e.shadowColor=i,e.shadowBlur=14,e.beginPath(),e.arc(128,128,104,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(128,128,86,0,Math.PI*2),e.lineWidth=3,e.stroke();const n=["ᚠ","ᚢ","ᚦ","ᚨ","ᚱ","ᚲ","ᚷ","ᚹ","ᚺ","ᛃ","ᛇ","ᛈ"];e.font="bold 30px serif",e.fillStyle=i,e.textAlign="center",e.textBaseline="middle",n.forEach((s,r)=>{const o=r/n.length*Math.PI*2;e.save(),e.translate(128+Math.cos(o)*95,128+Math.sin(o)*95),e.rotate(o+Math.PI/2),e.fillText(s,0,0),e.restore()}),e.lineWidth=5,e.beginPath(),e.moveTo(128,62),e.lineTo(176,160),e.lineTo(80,160),e.closePath(),e.stroke(),e.beginPath(),e.moveTo(128,190),e.lineTo(128,96),e.moveTo(104,128),e.lineTo(152,128),e.stroke();const a=new za(t);return a.colorSpace=De,a}function T0(){const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.clearRect(0,0,512,512);const e=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];t.font="bold 44px Georgia, serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#7dffb0",t.shadowColor="#3dff8a",t.shadowBlur=16,e.forEach((a,s)=>{const r=s/12*Math.PI*2-Math.PI/2;t.save(),t.translate(256+Math.cos(r)*214,256+Math.sin(r)*214),t.rotate(r+Math.PI/2),t.fillText(a,0,0),t.restore()}),t.lineWidth=6,t.strokeStyle="#c9a15a",t.shadowColor="#000",t.shadowBlur=0,t.beginPath(),t.arc(256,256,246,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(256,256,180,0,Math.PI*2),t.stroke();const n=new za(i);return n.colorSpace=De,n}function A0(i=.22){const t=new yu;for(let e=0;e<10;e++){const n=e%2===0?i:i*.45,a=e/10*Math.PI*2+Math.PI/2,s=Math.cos(a)*n,r=Math.sin(a)*n;e===0?t.moveTo(s,r):t.lineTo(s,r)}return t.closePath(),new tl(t,{depth:.06,bevelEnabled:!1})}class R0{constructor(t){this.scene=new zg,this.stones=[],this.explorer=new ne,this.slime=new ne,this.boss=new ne,this.gate=new ne,this.pets=[],this.petCount=0,this.index=0,this.jump=null,this.time=0,this.particles=[],this.clouds=[],this.islands=[],this.mood="happy",this.titleView=!0,this.slimeMood=0,this.slimeHit=0,this.bossActive=!1,this.bossHurt=0,this.onLand=null,this.camTarget=new R,this.shake=0,this.blink=0,this.flames=[],this.mist=[],this.boltLife=0,this.wrongFx=0,this.lastShake=0,this.runeCyan=Dr("#6ff3ff"),this.runeAmber=Dr("#ffc46a"),this.runePurple=Dr("#c58cff"),this.bossStone=999,this.renderer=new Bg({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ic,this.renderer.outputColorSpace=De,this.renderer.toneMapping=Uc,this.renderer.toneMappingExposure=1.15,this.scene.background=w0(),this.scene.fog=new Yo(1444652,.028),this.camera=new $e(46,1,.1,260);const e=new x0(9403094,1182242,.75);this.scene.add(e);const n=new Ir(13222655,1.35);n.position.set(5,12,-6),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.left=-14,n.shadow.camera.right=14,n.shadow.camera.top=14,n.shadow.camera.bottom=-14,n.shadow.camera.near=1,n.shadow.camera.far=40,n.shadow.bias=-8e-4,this.scene.add(n);const a=new Ir(16756848,.9);a.position.set(-3,4,8),this.scene.add(a);const s=new Ir(12563711,.55);s.position.set(2,5,9),this.scene.add(s),this.camFill=s,this.buildAbyss(),this.buildPath(),this.buildIslands(),this.buildMist(),this.buildExplorer(),this.buildSlime(),this.buildGate(),this.buildPets(),this.buildBolt(),this.resize(),window.addEventListener("resize",()=>this.resize())}stonePos(t){const e=Math.sin(t*.55)*1.15;return new R(e,0,-t*b0)}buildAbyss(){const t=new Yn(300,300,40,40);t.rotateX(-Math.PI/2),this.sea=new Bt(t,new fn({color:1707571,roughness:.9,metalness:.1,emissive:1706032,emissiveIntensity:.6})),this.sea.position.y=-9,this.scene.add(this.sea),this.sky=new ne,this.scene.add(this.sky),this.moon=new ne;const e=new Bt(new $o(7.2,64),new le({map:E0(),fog:!1}));this.moon.add(e);const n=Vi("rgba(255,196,120,0.55)","rgba(255,150,80,0)"),a=new Hi(new hi({map:n,transparent:!0,depthWrite:!1,fog:!1,blending:je}));a.scale.setScalar(34),a.position.z=-.4,this.moon.add(a);const s=new le({color:14207231,transparent:!0,opacity:.28,fog:!1,side:Ie}),r=new Bt(new ji(8.6,8.78,96),s);r.position.z=-.1,this.moon.add(r);const o=new Bt(new ji(10.2,10.3,96),new le({color:16756848,transparent:!0,opacity:.22,fog:!1,side:Ie}));o.position.z=-.1,this.moon.add(o);const l=new Bt(new ji(9.3,9.36,96,1,.4,2.2),new le({color:9434879,transparent:!0,opacity:.35,fog:!1,side:Ie}));l.position.z=-.05,l.name="ring3",this.moon.add(l),this.moon.position.set(2.5,6.3,-16),this.scene.add(this.camera),this.camera.add(this.moon),this.moon.scale.setScalar(.34);const c=420,u=new Float32Array(c*3);for(let f=0;f<c;f++)u[f*3]=(Math.random()-.5)*220,u[f*3+1]=4+Math.random()*70,u[f*3+2]=-60-Math.random()*30;const h=new we;h.setAttribute("position",new Ye(u,3)),this.sky.add(new vc(h,new Ro({color:14275327,size:.45,transparent:!0,opacity:.85,fog:!1})));const p=new le({color:722456,fog:!1});for(let f=0;f<7;f++){const d=new ne,y=8+f%3*4,x=new Bt(new Xt(2.2+f%2,y,2),p);x.position.y=y/2,d.add(x);const v=new Bt(new ye(2.2,5,4),p);v.rotation.y=Math.PI/4,v.position.y=y+2.4,d.add(v),d.position.set(-34+f*10+f%2*3,-12,-50-f%3*4),this.sky.add(d)}const m=260,g=new Float32Array(m*3);for(let f=0;f<m;f++)g[f*3]=(Math.random()-.5)*40,g[f*3+1]=-6+Math.random()*14,g[f*3+2]=10-Math.random()*70;const _=new we;_.setAttribute("position",new Ye(g,3)),this.embers=new vc(_,new Ro({color:16753226,size:.12,transparent:!0,opacity:.85,blending:je,depthWrite:!1})),this.scene.add(this.embers)}makeStone(t){const e=new ne,n=.86+t%3*.05,a=t%2?2828858:2368563,s=Q(new ee(n,n*.9,.36,8),wt(a,{flatShading:!0,roughness:.85}));s.position.y=-.18,e.add(s);const r=Q(new ee(n*.99,n*.99,.05,8),wt(t%3===0?2046512:2372396,{flatShading:!0}),!1);r.position.y=-.01,e.add(r);for(let h=0;h<2;h++){const p=Q(new Xt(n*.9,.012,.025),new le({color:657426}),!1);p.position.set((h-.5)*.2,.02,h?-.25:.2),p.rotation.y=.6+h*1.1+t,e.add(p)}const o=t%3===0?16758874:6285567,l=Q(new Be(n*.97,.035,6,32),new fn({color:o,emissive:o,emissiveIntensity:1.6,roughness:.4}),!1);l.rotation.x=Math.PI/2,l.position.y=0,l.name="rim",e.add(l);const c=new Bt(new Yn(n*1.25,n*1.25),new le({map:t%3===0?this.runeAmber:this.runeCyan,transparent:!0,opacity:.55,depthWrite:!1,blending:je}));c.rotation.x=-Math.PI/2,c.position.y=.025,c.name="sigil",e.add(c);const u=Q(new ye(n*.82,1.5+t%2*.5,7),wt(1315358,{flatShading:!0,roughness:.9}),!1);if(u.rotation.x=Math.PI,u.position.y=-1.05,e.add(u),t%4===2){const h=Q(new ee(.05,.06,.28,8),wt(14208436),!1);h.position.set(n*.6,.16,n*.35),e.add(h);const p=new Bt(new ye(.045,.14,6),S0(16761962));p.position.set(n*.6,.37,n*.35),e.add(p),this.flames.push(p)}return e.position.copy(this.stonePos(t)),e.userData.i=t,e.userData.lit=0,e}buildPath(){for(let r=0;r<16;r++){const o=this.makeStone(r);this.stones.push(o),this.scene.add(o)}const t=new ne,e=Q(new ee(3.2,2.7,.8,10),wt(2499635,{flatShading:!0}));e.position.y=-.4,t.add(e);const n=Q(new ee(3.22,3.22,.08,10),wt(1979179,{flatShading:!0}),!1);n.position.y=0,t.add(n);const a=Q(new Be(3.15,.05,6,48),new fn({color:6285567,emissive:6285567,emissiveIntensity:1.2}),!1);a.rotation.x=Math.PI/2,a.position.y=.02,t.add(a);const s=Q(new ye(2.6,4.4,8),wt(1183772,{flatShading:!0}));s.rotation.x=Math.PI,s.position.y=-3,t.add(s),t.position.set(-.4,-.05,2.6),this.scene.add(t),this.addDeadTree(t,-1.9,0,-.4,1.15),this.addLantern(t,1.9,0,.2,1),this.addObelisk(t,1.2,0,-1.6,.8)}addDeadTree(t,e,n,a,s=1){const r=new ne,o=wt(1840672,{flatShading:!0,roughness:.95}),l=Q(new ee(.09*s,.2*s,1.6*s,6),o);l.position.y=.8*s,l.rotation.z=.08,r.add(l);const c=[[0,1.3,0,.9,-.9],[.05,1.5,0,1.1,.8],[-.02,1.1,.05,.7,2.4],[.3,1.9,0,.6,-1.6],[-.35,2,.05,.55,1.5],[0,2.2,0,.5,-.2]];for(const[u,h,p,m,g]of c){const _=Q(new ee(.025*s,.06*s,m*s,5),o);_.position.set(u*s+Math.sin(g)*m*s*.5,h*s+Math.cos(g)*m*s*.5,p*s),_.rotation.z=-g,_.rotation.x=(Math.random()-.5)*.6,r.add(_);const f=Q(new ee(.012*s,.025*s,m*s*.5,4),o,!1);f.position.set(u*s+Math.sin(g)*m*s*.85,h*s+Math.cos(g)*m*s*.9,p*s),f.rotation.z=-g+(g>0?-.7:.7),r.add(f)}for(let u=0;u<4;u++){const h=u/4*Math.PI*2+.4,p=Q(new ee(.03*s,.07*s,.5*s,4),o,!1);p.position.set(Math.cos(h)*.2*s,.06*s,Math.sin(h)*.2*s),p.rotation.z=Math.cos(h)*1.2,p.rotation.x=-Math.sin(h)*1.2,r.add(p)}return r.position.set(e,n,a),t.add(r),r}addLantern(t,e,n,a,s=1){const r=new ne,o=wt(1381660,{metalness:.7,roughness:.45}),l=Q(new ee(.045*s,.07*s,2.2*s,8),o);l.position.y=1.1*s,r.add(l);const c=Q(new ee(.16*s,.2*s,.12*s,8),o);c.position.y=.06*s,r.add(c);const u=Q(new Be(.18*s,.025*s,6,12,Math.PI),o);u.position.set(.16*s,2.15*s,0),u.rotation.z=Math.PI,r.add(u);const h=new ne,p=new Bt(new Xt(.26*s,.36*s,.26*s),new fn({color:16756816,emissive:16751152,emissiveIntensity:2.2,transparent:!0,opacity:.85}));h.add(p);for(const[f,d]of[[-.14,-.14],[.14,-.14],[-.14,.14],[.14,.14]]){const y=Q(new Xt(.025*s,.4*s,.025*s),o,!1);y.position.set(f*s,0,d*s),h.add(y)}const m=Q(new ye(.24*s,.2*s,4),o);m.rotation.y=Math.PI/4,m.position.y=.27*s,h.add(m);const g=Q(new me(.04*s,6,6),o,!1);g.position.y=.4*s,h.add(g),h.position.set(.34*s,1.86*s,0),h.name="cage",r.add(h);const _=new Lr(16752704,6*s,6*s,2);return _.position.copy(h.position),r.add(_),r.userData.light=_,r.userData.phase=Math.random()*10,r.position.set(e,n,a),t.add(r),this.clouds.push(r),r}addObelisk(t,e,n,a,s=1){const r=new ne,o=wt(2762808,{flatShading:!0}),l=Q(new Xt(.7*s,.25*s,.7*s),o);l.position.y=.12*s,r.add(l);const c=Q(new ee(.18*s,.28*s,1.8*s,4),o);c.rotation.y=Math.PI/4,c.position.y=1.1*s,r.add(c);const u=Q(new ye(.26*s,.4*s,4),o);u.rotation.y=Math.PI/4,u.position.y=2.2*s,r.add(u);const h=new Bt(new Yn(.3*s,.9*s),new le({map:this.runePurple,transparent:!0,opacity:.8,blending:je,depthWrite:!1}));return h.position.set(0,1.1*s,.2*s),r.add(h),r.position.set(e,n,a),t.add(r),r}makeIsland(t){const e=new ne,n=2.2+t%3*.6,a=Q(new ee(n,n*.88,.7,9),wt(t%2?2302511:2762806,{flatShading:!0}));e.add(a);const s=Q(new ee(n*1.01,n*1.01,.08,9),wt(1912873,{flatShading:!0}),!1);s.position.y=.33,e.add(s);const r=Q(new Be(n*.98,.04,6,40),new fn({color:t%2?16758874:6285567,emissive:t%2?16758874:6285567,emissiveIntensity:1.1}),!1);r.rotation.x=Math.PI/2,r.position.y=.36,e.add(r);const o=Q(new ye(n*.86,n*1.9,7),wt(1052184,{flatShading:!0}));o.rotation.x=Math.PI,o.position.y=-n*.95-.3,e.add(o),t%3===0?this.addDeadTree(e,-n*.3,.35,-n*.2,1+t%2*.3):t%3===1?this.addLantern(e,-n*.35,.35,-n*.1,.9):this.addObelisk(e,-n*.25,.35,-n*.2,.9),t%2===0&&this.addDeadTree(e,n*.4,.35,n*.25,.7);for(let l=0;l<2;l++){const c=new ne,u=Q(new Xt(.36,.5,.1),wt(3815496,{flatShading:!0}));u.position.y=.25,c.add(u);const h=Q(new ee(.18,.18,.1,10,1,!1,0,Math.PI),wt(3815496));h.rotation.x=Math.PI/2,h.rotation.z=Math.PI/2,h.position.y=.5,c.add(h),c.position.set(Math.sin(l*2.1+t)*n*.55,.36,Math.cos(l*1.7+t)*n*.55),c.rotation.set(l?.12:-.08,l*.8,l?-.1:.06),e.add(c)}if(t%2===1)for(let l=0;l<6;l++){const c=Q(new Be(.09,.025,5,10),wt(3816004,{metalness:.8,roughness:.4}),!1);c.position.set(n*.5,-.4-l*.16,n*.3),c.rotation.y=l%2?Math.PI/2:0,e.add(c)}return e}buildIslands(){for(let n=0;n<9;n++){const a=this.makeIsland(n),s=n%2?1:-1;a.position.set(s*(6.5+n%3*1.6),-1.2-n%3*.6,4-n*7.5),a.userData.base=a.position.y,a.userData.phase=n*1.3,this.islands.push(a),this.scene.add(a)}const t=new ne,e=wt(3811874);for(let n=0;n<12;n++){const a=Q(new Xt(.55,.06,.32),e,!1),s=n/11;a.position.set(0,-Math.sin(s*Math.PI)*.5,(s-.5)*5.2),t.add(a)}for(const n of[-.32,.32]){const a=[];for(let r=0;r<=12;r++){const o=r/12;a.push(new R(n,.55-Math.sin(o*Math.PI)*.5,(o-.5)*5.2))}const s=new pu(a);t.add(new Bt(new nl(s,20,.025,5),wt(2763314,{metalness:.6})))}t.rotation.y=Math.PI/2+.3,t.position.set(-7.5,.2,-12),this.scene.add(t)}buildMist(){const t=Vi("rgba(170,140,230,0.55)","rgba(120,90,190,0)");for(let e=0;e<16;e++){const n=new Hi(new hi({map:t,transparent:!0,opacity:.28+Math.random()*.18,depthWrite:!1})),a=e%2?1:-1;n.position.set(a*(3+Math.random()*16),-4.5+Math.random()*5,8-e*4.2-Math.random()*3);const s=6+Math.random()*7;n.scale.set(s,s*.45,1),n.userData.speed=.2+Math.random()*.3,this.mist.push(n),this.scene.add(n)}}buildExplorer(){const t=this.explorer,e=wt(14271408,{roughness:.65}),n=wt(1907238,{roughness:.8}),a=wt(2827830,{roughness:.75}),s=wt(2759702,{roughness:.6}),r=wt(14254635,{roughness:.7});for(const ct of[-.13,.13]){const Z=new ne;Z.position.set(ct,.62,0),Z.name=ct<0?"legL":"legR";const Tt=Q(new Wi(.075,.36,4,8),wt(1446940));Tt.position.y=-.25,Z.add(Tt);const Ut=Q(new Xt(.15,.2,.26),s);Ut.position.set(0,-.52,.04),Z.add(Ut);const Lt=Q(new ee(.095,.085,.12,8),wt(3811872));Lt.position.y=-.4,Z.add(Lt),t.add(Z)}const o=Q(new ee(.24,.36,.62,12,1,!0),n);o.material.side=Ie,o.position.y=.62,o.name="coatTail",t.add(o);const l=Q(new ee(.2,.24,.5,12),a);l.scale.z=.78,l.position.y=1.12,t.add(l);const c=Q(new Xt(.2,.36,.04),wt(4857642,{roughness:.7}));c.position.set(0,1.1,.17),t.add(c);for(let ct=0;ct<3;ct++){const Z=Q(new me(.018,6,6),wt(13935178,{metalness:.8,roughness:.3}),!1);Z.position.set(0,1.2-ct*.1,.2),t.add(Z)}for(const ct of[-1,1]){const Z=Q(new me(.11,10,8),n);Z.scale.set(1.1,.8,.95),Z.position.set(ct*.25,1.33,0),t.add(Z)}const u=Q(new ee(.15,.19,.16,10,1,!0),n);u.material.side=Ie,u.position.y=1.4,t.add(u);const h=new ne;h.position.set(-.27,1.32,0),h.name="armL";const p=Q(new Wi(.06,.24,4,8),n);p.position.y=-.17,h.add(p);const m=Q(new me(.06,8,6),s);m.position.y=-.36,h.add(m),h.rotation.z=-.12,t.add(h);const g=new ne;g.position.set(.27,1.32,0),g.name="armR";const _=Q(new Wi(.06,.22,4,8),n);_.position.set(.02,-.15,.06),_.rotation.x=-.5,g.add(_);const f=Q(new Wi(.055,.2,4,8),n);f.position.set(.03,-.3,.2),f.rotation.x=-1.15,g.add(f);const d=Q(new me(.06,8,6),s);d.position.set(.03,-.34,.34),g.add(d);const y=new ne,x=wt(1710624,{metalness:.8,roughness:.35}),v=Q(new Be(.06,.012,6,12,Math.PI),x,!1);v.position.y=.2,y.add(v);const L=Q(new ye(.13,.1,6),x);L.position.y=.14,y.add(L);const T=new fn({color:16757844,emissive:16752688,emissiveIntensity:3,transparent:!0,opacity:.9}),C=new Bt(new ee(.09,.1,.2,6),T);y.add(C);for(let ct=0;ct<6;ct++){const Z=ct/6*Math.PI*2,Tt=Q(new Xt(.014,.21,.014),x,!1);Tt.position.set(Math.cos(Z)*.1,0,Math.sin(Z)*.1),y.add(Tt)}const P=Q(new ee(.11,.09,.04,6),x);P.position.y=-.12,y.add(P);const w=new Bt(new Be(.1,.012,6,18),new le({color:16765562}));w.rotation.x=Math.PI/2,y.add(w),y.position.set(.03,-.56,.36),y.name="lantern",g.add(y),this.lanternLight=new Lr(16755021,9,7,1.8),this.lanternLight.position.set(.03,-.56,.36),g.add(this.lanternLight);const b=new Hi(new hi({map:Vi("rgba(255,190,90,0.7)","rgba(255,150,60,0)"),transparent:!0,depthWrite:!1,blending:je}));b.scale.setScalar(1.1),b.position.set(.03,-.56,.36),g.add(b),t.add(g);const k=Q(new ee(.06,.07,.1,8),e);k.position.y=1.46,t.add(k);const D=Q(new me(.19,20,16),e);D.scale.set(.92,1.08,.95),D.position.y=1.66,t.add(D);const U=Q(new me(.13,12,10),e);U.scale.set(.95,.8,.9),U.position.set(0,1.56,.04),t.add(U);const B=wt(1314842,{roughness:.6}),W=Q(new me(.2,18,12,0,Math.PI*2,0,Math.PI*.55),B);W.scale.set(.95,1.05,1),W.position.y=1.68,W.rotation.x=-.2,t.add(W);for(const ct of[-1,1]){const Z=Q(new Xt(.04,.16,.12),B);Z.position.set(ct*.17,1.64,-.02),t.add(Z)}const V=wt(1183770,{roughness:.7}),J=Q(new ee(.36,.37,.025,24),V,!1);J.position.y=1.82,J.rotation.x=.06,t.add(J);const G=Q(new ee(.19,.215,.22,18),V,!1);G.position.y=1.93,t.add(G);const ot=Q(new ee(.218,.222,.05,18),wt(12088362,{roughness:.5}));ot.position.y=1.85,t.add(ot);const ft=wt(1709088,{roughness:.3});this.eyeL=Q(new me(.026,10,8),ft,!1),this.eyeL.scale.set(1.3,.8,.6),this.eyeL.position.set(-.07,1.68,.165),t.add(this.eyeL),this.eyeR=Q(new me(.026,10,8),ft,!1),this.eyeR.scale.set(1.3,.8,.6),this.eyeR.position.set(.07,1.68,.165),t.add(this.eyeR);for(const ct of[-1,1]){const Z=Q(new Xt(.075,.016,.02),B,!1);Z.position.set(ct*.07,1.725,.17),Z.rotation.z=ct*.18,t.add(Z)}const _t=Q(new ye(.025,.06,6),e,!1);_t.rotation.x=Math.PI/2+.3,_t.position.set(0,1.63,.19),t.add(_t);const Nt=Q(new Xt(.06,.012,.012),wt(6961722),!1);Nt.position.set(0,1.575,.165),t.add(Nt);const Yt=Q(new Be(.15,.05,8,18),r);Yt.rotation.x=Math.PI/2,Yt.position.y=1.43,t.add(Yt),this.scarf=Q(new Xt(.09,.42,.035),r),this.scarf.position.set(.08,1.2,-.2),this.scarf.rotation.x=.25,t.add(this.scarf);const j=Q(new Xt(.08,.32,.035),wt(12610078));j.position.set(-.06,1.24,-.21),j.rotation.x=.2,t.add(j);const nt=Q(new ee(.22,.42,.95,12,1,!0,Math.PI*.15,Math.PI*.7),wt(1512479,{roughness:.85}));nt.material.side=Ie,nt.position.set(0,.9,-.04),nt.name="cape",t.add(nt),t.scale.setScalar(1),this.scene.add(t),this.placeExplorer(0)}buildSlime(){const t=this.slime,e=new ne;e.name="body",t.add(e);const n=wt(3808546,{roughness:.6}),a=wt(14207396,{roughness:.9}),s=wt(11569726,{metalness:.85,roughness:.35}),r=Q(new Xt(.95,.07,.72),n);r.position.set(0,-.08,-.05),r.rotation.x=.35,e.add(r);const o=Q(new Xt(.86,.12,.64),a);o.position.set(0,0,-.04),o.rotation.x=.3,e.add(o);const l=new ne;l.name="coverTop",l.position.set(0,.06,-.36);const c=Q(new Xt(.95,.07,.72),n);c.position.set(0,.05,.36),l.add(c);const u=Q(new Be(.12,.02,6,16),s,!1);u.rotation.x=Math.PI/2,u.position.set(0,.095,.36),l.add(u);const h=new Bt(new el(.06),new fn({color:11550975,emissive:9052368,emissiveIntensity:2}));h.position.set(0,.1,.36),l.add(h),l.rotation.x=-.75,e.add(l);for(let m=0;m<3;m++){const g=Q(new Xt(.84,.012,.62),a,!1);g.position.set(0,.08+m*.03,-.02),g.name="page"+m,e.add(g)}for(let m=0;m<6;m++){const g=-.35+m*.14,_=Q(new ye(.035,.14,5),s,!1);_.rotation.x=Math.PI,_.position.set(g,.12,.34),e.add(_);const f=Q(new ye(.035,.12,5),s,!1);f.position.set(g+.07,.02,.33),e.add(f)}for(const m of[-.2,.2]){const g=new Bt(new me(.075,12,10),new fn({color:16722538,emissive:13635690,emissiveIntensity:2.6}));g.position.set(m,.2,.2),g.scale.set(1,.8,.6),g.name=m<0?"eyeL":"eyeR",e.add(g);const _=new Bt(new Xt(.02,.07,.02),new le({color:1703952}));_.position.set(m,.2,.25),e.add(_)}for(const[m,g]of[[-.45,-.38],[.45,-.38]]){const _=Q(new Xt(.1,.09,.1),s,!1);_.position.set(m,-.08,g),e.add(_)}const p=new Hi(new hi({map:Vi("rgba(190,60,255,0.45)","rgba(150,30,220,0)"),transparent:!0,depthWrite:!1,blending:je}));p.scale.setScalar(2.2),p.position.y=.1,t.add(p),e.position.y=.55,t.scale.setScalar(1.05),this.scene.add(t),this.placeSlime()}buildGate(){const t=this.gate,e=wt(2894392,{flatShading:!0});for(const D of[-1.5,1.5]){const U=Q(new Xt(.6,3.2,.6),e);U.position.set(D,1.6,0),t.add(U);const B=Q(new Xt(.85,.25,.85),wt(3815496));B.position.set(D,3.3,0),t.add(B);const W=Q(new ye(.18,.6,4),wt(1710626,{metalness:.6}));W.rotation.y=Math.PI/4,W.position.set(D,3.72,0),t.add(W);const V=new Bt(new Yn(.36,1.4),new le({map:this.runeCyan,transparent:!0,opacity:.75,blending:je,depthWrite:!1}));V.position.set(D,1.7,.31),t.add(V)}const n=Q(new Be(1.5,.28,8,24,Math.PI),e);n.position.y=3.2,t.add(n);for(let D=0;D<7;D++){const U=3+Math.sin(D/6*Math.PI)*1,B=Q(new ee(.035,.035,U,6),wt(1381660,{metalness:.8,roughness:.4}),!1),W=-1.1+D*(2.2/6);B.position.set(W,U/2,0),t.add(B);const V=Q(new ye(.06,.18,5),wt(1381660,{metalness:.8}),!1);V.position.set(W,U+.08,0),t.add(V)}const a=new ne,s=Q(new me(.34,14,12),wt(14208176,{roughness:.6}));a.add(s);for(const D of[-.12,.12]){const U=new Bt(new me(.08,8,6),new le({color:6160282}));U.position.set(D,.02,.29),a.add(U)}a.position.set(0,4.75,0),t.add(a);const r=Q(new ee(3.4,2.9,.8,10),wt(2368047,{flatShading:!0}));r.position.y=-.4,t.add(r);const o=Q(new Be(3.35,.05,6,48),new fn({color:16758874,emissive:16758874,emissiveIntensity:1.3}),!1);o.rotation.x=Math.PI/2,o.position.y=.01,t.add(o);const l=Q(new ye(2.9,4.8,8),wt(1052184,{flatShading:!0}));l.rotation.x=Math.PI,l.position.y=-3.2,t.add(l),this.addLantern(t,-2.6,0,.8,.9),this.addLantern(t,2.6,0,.8,.9),this.scene.add(t);const c=this.boss,u=new ne;u.name="body",c.add(u);const h=wt(14273970,{roughness:.55}),p=wt(12095551,{metalness:.85,roughness:.3}),m=Q(new me(.62,22,16),h);m.scale.set(1,.95,.95),u.add(m);const g=Q(new Xt(.62,.34,.4),h);g.position.set(0,-.2,.32),u.add(g);const _=Q(new Xt(.56,.16,.36),h);_.position.set(0,-.5,.3),_.name="jaw",u.add(_);for(let D=0;D<6;D++){const U=Q(new Xt(.06,.1,.04),wt(15919830),!1);U.position.set(-.22+D*.088,-.38,.5),u.add(U)}for(const D of[-.22,.22]){const U=new Bt(new me(.15,12,10),new le({color:328965}));U.scale.z=.5,U.position.set(D,.02,.52),u.add(U);const B=new Bt(new me(.08,10,8),new le({color:7208862}));B.position.set(D,.02,.58),B.name=D<0?"fl":"fr",u.add(B);const W=Q(new Be(.16,.025,6,16),p,!1);W.position.set(D,.02,.54),u.add(W)}const f=new Bt(new ye(.07,.14,3),new le({color:526344}));f.rotation.x=Math.PI,f.position.set(0,-.16,.56),u.add(f);const d=Q(new ee(.2,.2,.04,20),p);d.rotation.x=Math.PI/2,d.position.set(0,.36,.5),u.add(d);const y=Q(new Xt(.02,.14,.01),wt(1710618),!1);y.position.set(0,.4,.53),u.add(y);const x=Q(new Xt(.1,.02,.01),wt(1710618),!1);x.position.set(.03,.36,.53),u.add(x);const v=T0(),L=new ne;L.name="ringA";const T=Q(new Be(1.15,.06,8,40),p);L.add(T);for(let D=0;D<16;D++){const U=D/16*Math.PI*2,B=Q(new Xt(.12,.16,.1),p,!1);B.position.set(Math.cos(U)*1.24,Math.sin(U)*1.24,0),B.rotation.z=U,L.add(B)}const C=new Bt(new ji(.82,1.1,48),new le({map:v,transparent:!0,side:Ie,depthWrite:!1}));L.add(C),L.position.z=-.2,u.add(L);const P=new ne;P.name="ringB";const w=Q(new Be(1.45,.045,8,48),wt(9071152,{metalness:.85,roughness:.35}));P.add(w);for(let D=0;D<20;D++){const U=D/20*Math.PI*2,B=Q(new Xt(.09,.13,.08),p,!1);B.position.set(Math.cos(U)*1.53,Math.sin(U)*1.53,0),B.rotation.z=U,P.add(B)}P.rotation.x=.5,P.position.z=-.35,u.add(P);for(let D=0;D<5;D++){const U=new Bt(new ye(.12-D*.012,.5+D%2*.2,6),new le({color:D%2?8257456:4186250,transparent:!0,opacity:.55,blending:je,depthWrite:!1})),B=D/5*Math.PI*2;U.position.set(Math.cos(B)*.45,.75+D%2*.1,Math.sin(B)*.3-.1),U.name="flame"+D,u.add(U)}const b=new Hi(new hi({map:Vi("rgba(80,255,150,0.4)","rgba(40,200,110,0)"),transparent:!0,depthWrite:!1,blending:je}));b.scale.setScalar(4.2),u.add(b);const k=new Lr(6160282,8,8,2);u.add(k),u.position.y=1.75,c.visible=!1,this.scene.add(c)}makePet(t){const e=new ne;if(t===0){const n=Q(new me(.22,14,12),wt(1315356));n.scale.set(1,.9,1.35),e.add(n);const a=Q(new me(.14,12,10),wt(1578530));a.position.set(0,.12,.24),e.add(a);const s=Q(new ye(.04,.18,5),wt(3816004));s.rotation.x=Math.PI/2,s.position.set(0,.1,.42),e.add(s);for(const o of[-.06,.06]){const l=new Bt(new me(.028,6,6),new le({color:16758858}));l.position.set(o,.15,.34),e.add(l)}const r=Q(new ye(.1,.3,4),wt(1315356));r.rotation.x=-Math.PI/2,r.scale.y=.4,r.position.set(0,-.02,-.4),e.add(r);for(const o of[-1,1]){const l=Q(new Xt(.42,.03,.22),wt(1841704));l.position.set(o*.3,.04,0),l.name=o<0?"wL":"wR",e.add(l)}}else if(t===1){const n=Q(new me(.16,12,10),wt(2761270));n.scale.set(1,1.1,.9),e.add(n);for(const a of[-1,1]){const s=Q(new ye(.05,.16,4),wt(2761270));s.position.set(a*.07,.2,0),e.add(s);const r=Q(new ye(.2,.5,3),wt(3811914,{side:Ie}));r.rotation.z=a*Math.PI/2,r.scale.z=.15,r.position.set(a*.34,.02,0),r.name=a<0?"wL":"wR",e.add(r)}for(const a of[-.06,.06]){const s=new Bt(new me(.03,6,6),new le({color:16730730}));s.position.set(a,.04,.14),e.add(s)}}else{const n=new Bt(new me(.12,12,10),new le({color:10484991}));e.add(n);const a=new Hi(new hi({map:Vi("rgba(120,240,255,0.8)","rgba(80,200,255,0)"),transparent:!0,depthWrite:!1,blending:je}));a.scale.setScalar(.9),e.add(a);for(const r of[-1,1]){const o=new Bt(new me(.1,8,6),new le({color:12581119,transparent:!0,opacity:.45}));o.scale.set(1.4,.6,.2),o.position.set(r*.16,.04,0),o.name=r<0?"wL":"wR",e.add(o)}const s=new Bt(new ye(.06,.4,6),new le({color:8382719,transparent:!0,opacity:.4,blending:je}));s.rotation.x=-Math.PI/2,s.position.z=-.25,e.add(s)}return e}buildPets(){for(let t=0;t<3;t++){const e=this.makePet(t);e.visible=!1,this.pets.push(e),this.scene.add(e)}}setPets(t){this.petCount=Math.max(0,Math.min(3,t)),this.pets.forEach((e,n)=>{e.visible=n<this.petCount})}buildBolt(){const t=new we;t.setAttribute("position",new Ye(new Float32Array(14*3),3)),this.bolt=new Vg(t,new fu({color:16769162,transparent:!0,opacity:0,linewidth:2})),this.scene.add(this.bolt)}placeExplorer(t){this.index=t;const e=this.stonePos(t);this.explorer.position.set(e.x,.03,e.z),this.explorer.rotation.set(0,Math.PI,0)}placeSlime(){const t=this.index+1,e=this.stonePos(t);this.slime.position.set(e.x,.03,e.z),this.slime.visible=!this.bossActive||t<this.bossStone,this.slime.scale.setScalar(1.05)}setBoss(t,e){this.bossActive=t,this.bossStone=e;const n=this.stonePos(e+1);this.gate.position.set(n.x,0,n.z-1.2),this.boss.position.set(n.x,0,n.z-.2),this.boss.visible=t,this.placeSlime()}hideGate(){this.gate.position.set(0,-200,0),this.boss.visible=!1,this.bossActive=!1,this.bossStone=999}recycle(){for(const t of this.stones){const e=t.userData.i;if(e<this.index-3){const n=e+this.stones.length;t.userData.i=n,t.position.copy(this.stonePos(n)),t.userData.lit=0}}}startJump(t=!1){const e=this.explorer.position.clone(),n=this.stonePos(this.index+1);n.y=.03,this.jump={t:0,dur:.62,from:e,to:n,spin:t},this.index++;const a=this.stones.find(s=>s.userData.i===this.index);a&&(a.userData.lit=1.2)}burst(t,e=[16765562,16757575,9434879,16777215,12946687],n=26){for(let a=0;a<n;a++){const r=a%3===0?new Bt(A0(.13),new le({color:e[a%e.length]})):new Bt(new Xt(.1,.1,.03),new le({color:e[a%e.length]}));r.position.copy(t),this.scene.add(r);const o=Math.random()*Math.PI*2,l=2+Math.random()*3.5;this.particles.push({m:r,v:new R(Math.cos(o)*l,3+Math.random()*3.5,Math.sin(o)*l*.6),life:0,max:.9+Math.random()*.5,spin:(Math.random()-.5)*12})}}zap(t){const e=new R,n=this.explorer.getObjectByName("lantern");n?n.getWorldPosition(e):e.copy(this.explorer.position).add(new R(.3,.8,0));const a=this.bolt.geometry.attributes.position;for(let s=0;s<14;s++){const r=s/13,o=e.clone().lerp(t,r);s>0&&s<13&&(o.x+=(Math.random()-.5)*.45,o.y+=(Math.random()-.5)*.45,o.z+=(Math.random()-.5)*.3),a.setXYZ(s,o.x,o.y,o.z)}a.needsUpdate=!0,this.boltLife=.32}hitSlime(){this.slimeHit=.5;const t=this.slime.position.clone().add(new R(0,.7,0));this.zap(t),this.burst(t)}hitBoss(){this.bossHurt=.5;const t=this.boss.position.clone().add(new R(0,1.8,.5));this.zap(t),this.burst(t,void 0,34)}wrongPulse(){this.wrongFx=.6;const t=this.stones.find(n=>n.userData.i===this.index),e=t?t.position:this.explorer.position;for(let n=0;n<10;n++){const a=new Bt(new me(.12+Math.random()*.1,8,6),new le({color:10510591,transparent:!0,opacity:.55,blending:je,depthWrite:!1}));a.position.copy(e).add(new R((Math.random()-.5)*1.4,.1,(Math.random()-.5)*1.4)),this.scene.add(a),this.particles.push({m:a,v:new R((Math.random()-.5)*.6,.8+Math.random(),(Math.random()-.5)*.6),life:0,max:1,spin:1})}}snapCamera(t){const e=this.explorer.position;t?(this.camera.position.set(e.x+3,3.2,e.z+7.4),this.camTarget.set(e.x-.6,1,e.z-2.6)):(this.camera.position.set(e.x*.4+1.4,3.9,e.z+6.2),this.camTarget.set(e.x*.5-.2,.9,e.z-3.4)),this.camera.lookAt(this.camTarget)}resize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.fov=t/e<.7?54:44,this.camera.updateProjectionMatrix()}update(t,e=!1){var _;this.time+=t;const n=this.time,a=this.sea.geometry.attributes.position;for(let f=0;f<a.count;f+=3){const d=a.getX(f),y=a.getZ(f);a.setY(f,Math.sin(d*.12+n*.5)*.35+Math.cos(y*.1+n*.4)*.3)}a.needsUpdate=!0;for(const f of this.mist)f.position.x+=f.userData.speed*t,f.position.x>26&&(f.position.x=-26);for(const f of this.clouds){const d=f.userData.light;d&&(d.intensity=5+Math.sin(n*9+f.userData.phase)*1.2+Math.sin(n*23+f.userData.phase)*.6)}for(const f of this.flames)f.scale.set(1+Math.sin(n*14+f.position.x)*.15,1+Math.sin(n*11+f.position.z)*.25,1);for(const f of this.islands)f.position.y=f.userData.base+Math.sin(n*.6+f.userData.phase)*.22,f.rotation.y+=t*.02;const s=this.moon.getObjectByName("ring3");s&&(s.rotation.z+=t*.15),this.sky.position.z=this.explorer.position.z,this.camFill.position.z=this.explorer.position.z+9,this.camFill.target.position.copy(this.explorer.position),this.camFill.target.updateMatrixWorld(),this.camFill.target.parent||this.scene.add(this.camFill.target),this.embers.position.z=this.explorer.position.z*.5;const r=this.embers.geometry.attributes.position;for(let f=0;f<r.count;f++){let d=r.getY(f)+t*(.25+f%5*.08);d>9&&(d=-6),r.setY(f,d),r.setX(f,r.getX(f)+Math.sin(n*.8+f)*t*.15)}r.needsUpdate=!0,this.lanternLight.intensity=8.5+Math.sin(n*12)*1.2+Math.sin(n*27)*.5;for(const f of this.stones){const d=f.getObjectByName("rim"),y=f.getObjectByName("sigil"),x=f.userData.lit;x>0&&(f.userData.lit=Math.max(0,x-t*.25)),d&&(d.material.emissiveIntensity=1.3+Math.sin(n*2+f.userData.i)*.4+x*3),y&&(y.material.opacity=.45+Math.sin(n*1.6+f.userData.i)*.12+x*.5,y.rotation.z+=t*.25),this.wrongFx>0&&f.userData.i===this.index?f.position.y=Math.sin(this.wrongFx*50)*.06*this.wrongFx:f.position.y!==0&&(f.position.y=0)}this.wrongFx>0&&(this.wrongFx-=t),this.boltLife>0?(this.boltLife-=t,this.bolt.material.opacity=Math.max(0,this.boltLife/.32)):this.bolt.material.opacity=0;const o=this.explorer,l=o.getObjectByName("legL"),c=o.getObjectByName("legR"),u=o.getObjectByName("armL"),h=o.getObjectByName("armR"),p=o.getObjectByName("cape");if(this.jump){const f=this.jump;f.t+=t;const d=Math.min(1,f.t/f.dur);o.position.lerpVectors(f.from,f.to,d),o.position.y=.03+Math.sin(d*Math.PI)*1.55,o.rotation.y=(this.titleView?.35:Math.PI)+(f.spin?d*Math.PI*2:0);const y=Math.sin(d*Math.PI);l&&c&&(l.rotation.x=-y*.9,c.rotation.x=y*.5),u&&(u.rotation.x=-y*1.2),p&&(p.rotation.x=-y*.5),this.scarf.rotation.x=.25+y*1,d>=1&&(this.jump=null,this.recycle(),(_=this.onLand)==null||_.call(this))}else{o.position.y=.03+Math.abs(Math.sin(n*1.8))*.025;let d=(this.titleView?.35+Math.sin(n*.6)*.12:Math.PI)-o.rotation.y;if(d=Math.atan2(Math.sin(d),Math.cos(d)),o.rotation.y+=d*Math.min(1,t*6),this.scarf.rotation.x=.25+Math.sin(n*2.4)*.1,l&&c&&(l.rotation.x*=.8,c.rotation.x*=.8),u){const x=this.mood==="cheer"?-2.4+Math.sin(n*10)*.3:0;u.rotation.x+=(x-u.rotation.x)*Math.min(1,t*8),u.rotation.z=-.12+Math.sin(n*1.8)*.04}h&&(h.rotation.x=Math.sin(n*1.8)*.05),p&&(p.rotation.x=Math.sin(n*1.5)*.05);const y=o.getObjectByName("lantern");y&&(y.rotation.z=Math.sin(n*2.2)*.08)}this.blink-=t,this.blink<-3-Math.random()*2&&(this.blink=.12);const m=this.blink>0?.15:1;if(this.eyeL.scale.y=.8*m,this.eyeR.scale.y=.8*m,this.slime.visible){const f=this.slime.getObjectByName("body");this.slime.position.y=.35+Math.sin(n*2.2)*.12,this.slime.rotation.y=Math.PI+Math.sin(n*1.1)*.25,f.rotation.z=Math.sin(n*1.7)*.08;const d=f.getObjectByName("coverTop");d&&(d.rotation.x=-.75+Math.sin(n*5)*.18);for(let y=0;y<3;y++){const x=f.getObjectByName("page"+y);x&&(x.rotation.x=Math.sin(n*6+y*1.3)*.25-.1*y)}if(this.slimeHit>0){this.slimeHit-=t;const y=Math.max(0,this.slimeHit/.5);this.slime.scale.setScalar(1.05*(.25+.75*(1-y))),this.slime.rotation.z=y*.8,this.slime.position.y+=y*.6,this.slimeHit<=0&&(this.slime.rotation.z=0,this.placeSlime())}}if(this.boss.visible){const f=this.boss.getObjectByName("body");f.position.y=1.75+Math.sin(n*1.6)*.12;const d=f.getObjectByName("ringA");d&&(d.rotation.z+=t*.6);const y=f.getObjectByName("ringB");y&&(y.rotation.z-=t*.4);for(let v=0;v<5;v++){const L=f.getObjectByName("flame"+v);L&&(L.scale.y=1+Math.sin(n*9+v)*.3)}const x=f.getObjectByName("jaw");x&&(x.position.y=-.5-Math.abs(Math.sin(n*3))*.06),f.rotation.y=Math.sin(n*.8)*.15,this.bossHurt>0?(this.bossHurt-=t,this.boss.rotation.z=Math.sin(this.bossHurt*40)*.15):this.boss.rotation.z=0}this.pets.forEach((f,d)=>{if(!f.visible)return;const y=n*1.4+d*Math.PI*2/3,x=1.15+d*.12;f.position.set(o.position.x+Math.cos(y)*x,o.position.y+1.75+Math.sin(n*3+d)*.12+d*.1,o.position.z+Math.sin(y)*x*.7),f.rotation.y=-y+Math.PI/2;const v=f.getObjectByName("wL"),L=f.getObjectByName("wR");if(v&&L){const T=Math.sin(n*16+d)*.5;v.rotation.z=T,L.rotation.z=-T}});for(let f=this.particles.length-1;f>=0;f--){const d=this.particles[f];d.life+=t,d.v.y-=7*t,d.m.position.addScaledVector(d.v,t),d.m.rotation.z+=d.spin*t,d.m.rotation.x+=d.spin*.5*t;const y=d.life/d.max;d.m.scale.setScalar(Math.max(.01,1-y*.8)),d.life>=d.max&&(this.scene.remove(d.m),d.m.geometry.dispose(),this.particles.splice(f,1))}const g=o.position;if(e){const f=Math.sin(n*.25)*.6;this.camera.position.lerp(new R(g.x+3+f,3.2,g.z+7.4),Math.min(1,t*2)),this.camTarget.lerp(new R(g.x-.6,1,g.z-2.6),Math.min(1,t*2))}else this.camera.position.lerp(new R(g.x*.4+1.4,3.9,g.z+6.2),Math.min(1,t*3.5)),this.camTarget.lerp(new R(g.x*.5-.2,.9,g.z-3.4),Math.min(1,t*3.5));this.shake>0&&(this.shake-=t,this.camera.position.x+=(Math.random()-.5)*this.shake*.6,this.lastShake<=0&&this.wrongPulse()),this.lastShake=this.shake,this.camera.lookAt(this.camTarget),this.renderer.render(this.scene,this.camera)}}const Ve=[220,246.94,261.63,293.66,329.63,349.23,415.3,440,493.88,523.25,587.33,659.25,698.46,830.61,880];class C0{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.ambientOn=!1,this.nextNote=0,this.step=0,this.timer=0}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.7,this.master.connect(this.ctx.destination),this.startAmbience()}this.ctx.state==="suspended"&&this.ctx.resume()}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:.7,this.ctx.currentTime,.02)}boxNote(t,e,n,a){if(!this.ctx||!this.master)return;const s=this.ctx,r=[[1,1,n],[3.01,.22,n*.45],[6.2,.08,n*.2]];for(const[o,l,c]of r){const u=s.createOscillator();u.type="sine",u.frequency.setValueAtTime(Math.min(t*o,18e3),e);const h=s.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.exponentialRampToValueAtTime(a*l,e+.004),h.gain.exponentialRampToValueAtTime(1e-4,e+c),u.connect(h).connect(this.master),u.start(e),u.stop(e+c+.05)}}organ(t,e,n,a){if(!this.ctx||!this.master)return;const s=this.ctx,r=s.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(t,e);const o=s.createOscillator();o.type="sine",o.frequency.setValueAtTime(t*2,e);const l=s.createBiquadFilter();l.type="lowpass",l.frequency.value=1400;const c=s.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(a,e+.08),c.gain.setValueAtTime(a,e+n*.7),c.gain.exponentialRampToValueAtTime(1e-4,e+n);const u=s.createGain();u.gain.value=.3,r.connect(l),o.connect(u).connect(l),l.connect(c).connect(this.master),r.start(e),r.stop(e+n+.05),o.start(e),o.stop(e+n+.05)}noise(t,e,n,a,s="lowpass"){if(!this.ctx||!this.master)return;const r=this.ctx,o=Math.floor(r.sampleRate*e),l=r.createBuffer(1,o,r.sampleRate),c=l.getChannelData(0);for(let m=0;m<o;m++)c[m]=(Math.random()*2-1)*(1-m/o);const u=r.createBufferSource();u.buffer=l;const h=r.createBiquadFilter();h.type=s,h.frequency.value=a;const p=r.createGain();p.gain.value=n,u.connect(h).connect(p).connect(this.master),u.start(t)}startAmbience(){if(!this.ctx||!this.master||this.ambientOn)return;this.ambientOn=!0;const t=this.ctx,e=t.sampleRate*4,n=t.createBuffer(1,e,t.sampleRate),a=n.getChannelData(0);let s=0;for(let _=0;_<e;_++){const f=Math.random()*2-1;s=(s+.02*f)/1.02,a[_]=s*3.5}const r=t.createBufferSource();r.buffer=n,r.loop=!0;const o=t.createBiquadFilter();o.type="bandpass",o.frequency.value=420,o.Q.value=.7;const l=t.createGain();l.gain.value=.16;const c=t.createOscillator();c.frequency.value=.07;const u=t.createGain();u.gain.value=.08,c.connect(u).connect(l.gain),r.connect(o).connect(l).connect(this.master),r.start(),c.start();const h=t.createOscillator();h.type="sine",h.frequency.value=55;const p=t.createGain();p.gain.value=.05,h.connect(p).connect(this.master),h.start();const m=[7,9,8,7,5,6,4,2,7,10,9,8,6,5,4,7],g=[[0,2,4],[5,7,9],[3,5,7],[4,6,8]];this.nextNote=t.currentTime+.3,this.timer=window.setInterval(()=>{if(this.ctx)for(;this.nextNote<this.ctx.currentTime+.6;){const _=this.step%m.length;this.boxNote(Ve[m[_]]*2,this.nextNote,.9,.07),_%4===0&&g[(this.step>>2)%g.length].forEach(d=>this.organ(Ve[d]/2,this.nextNote,2.2,.035)),this.step%32===20&&this.thunder(),this.nextNote+=.55,this.step++}},250)}thunder(){if(!this.ctx)return;const t=this.ctx.currentTime+.2;this.noise(t,2.4,.22,120),this.noise(t+.3,1.6,.12,80)}jump(t){if(!this.ctx||!this.master)return;const e=this.ctx,n=e.currentTime,a=e.createOscillator();a.type="sawtooth";const s=Math.min(t,8);a.frequency.setValueAtTime(1400+s*90,n),a.frequency.exponentialRampToValueAtTime(180,n+.18);const r=e.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(.16,n+.008),r.gain.exponentialRampToValueAtTime(1e-4,n+.22);const o=e.createBiquadFilter();o.type="highpass",o.frequency.value=300,a.connect(o).connect(r).connect(this.master),a.start(n),a.stop(n+.25),this.noise(n,.12,.18,3e3,"highpass"),this.boxNote(Ve[Math.min(7+s,Ve.length-1)],n+.05,.6,.22),this.boxNote(Ve[Math.min(9+s,Ve.length-1)],n+.13,.7,.18)}chime(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=Math.min(4+Math.floor(t/2),8);[0,2,4].forEach((a,s)=>this.boxNote(Ve[Math.min(n+a,Ve.length-1)]*2,e+s*.07,.8,.12))}boop(){if(!this.ctx||!this.master)return;const t=this.ctx,e=t.currentTime;this.noise(e,.5,.35,180);const n=t.createOscillator();n.type="triangle",n.frequency.setValueAtTime(110,e),n.frequency.exponentialRampToValueAtTime(62,e+.4);const a=t.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(.28,e+.02),a.gain.exponentialRampToValueAtTime(1e-4,e+.5),n.connect(a).connect(this.master),n.start(e),n.stop(e+.55),this.boxNote(Ve[1],e+.05,.5,.1)}levelUp(){if(!this.ctx)return;const t=this.ctx.currentTime;[0,2,4,7,9].forEach((e,n)=>this.boxNote(Ve[Math.min(e+4,14)],t+n*.09,.7,.22)),[0,2,4].forEach(e=>this.organ(Ve[e],t,1.4,.05))}power(){if(!this.ctx)return;const t=this.ctx.currentTime;[7,9,11].forEach((e,n)=>this.boxNote(Ve[e]*2,t+n*.06,.6,.16))}bell(t,e,n){if(!this.ctx||!this.master)return;const a=this.ctx,s=[[.5,.5,3.2],[1,1,2.8],[1.19,.5,2],[1.5,.35,1.6],[2,.3,1.2],[2.66,.15,.8]];for(const[r,o,l]of s){const c=a.createOscillator();c.type="sine",c.frequency.value=e*r;const u=a.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(n*o,t+.006),u.gain.exponentialRampToValueAtTime(1e-4,t+l),c.connect(u).connect(this.master),c.start(t),c.stop(t+l+.05)}}fanfare(){if(!this.ctx)return;const t=this.ctx.currentTime;this.bell(t,220,.3),this.bell(t+.9,220,.26),[0,2,4,7,9].forEach((e,n)=>this.boxNote(Ve[e+5],t+.3+n*.13,.8,.18)),[0,2,4].forEach(e=>this.organ(Ve[e]/2,t+.3,2.4,.06))}gateBell(){if(!this.ctx)return;const t=this.ctx.currentTime;this.bell(t,196,.32)}tap(){this.ctx&&this.boxNote(Ve[9],this.ctx.currentTime,.18,.14)}}const Eu="angka-mastery-v1",P0={tambah:"Penjumlahan",kurang:"Pengurangan",hilang:"Angka Hilang",kali:"Perkalian",bagi:"Pembagian",campuran:"Operasi Campuran",pola:"Pola Angka",mental:"Hitung Cepat",aljabar:"Aljabar Ringan",pecahan:"Pecahan & Persen",logika:"Logika Angka"},Xs=["","Penjelajah Pemula","Pelompat Batu","Penyeberang Jembatan","Pemburu Angka Hilang","Sahabat Perkalian","Pembagi Cerdas","Ahli Kali Dua Digit","Perangkai Pola","Kilat Mental","Penyihir Aljabar","Penakluk Pecahan","Master Logika Angka"],al=(i,t,e)=>Math.max(t,Math.min(e,i)),Mt=(i,t)=>i+Math.floor(Math.random()*(t-i+1)),va=i=>i[Math.floor(Math.random()*i.length)];function Ns(i){for(let t=i.length-1;t>0;t--){const e=Math.floor(Math.random()*(t+1));[i[t],i[e]]=[i[e],i[t]]}return i}function Ur(){return{level:1,bestLevel:1,fastStreak:0,correctStreak:0,missStreak:0,recent:[],recentMs:[],totalAnswered:0,totalCorrect:0,bestCombo:0,skills:{}}}function Tu(){try{const i=localStorage.getItem(Eu);if(!i)return Ur();const t=JSON.parse(i),e={...Ur(),...t};return e.level=al(Math.round(e.level)||1,1,12),e}catch{return Ur()}}function sl(i){try{localStorage.setItem(Eu,JSON.stringify(i))}catch{}}function k0(i){return 6500+i*700}function L0(i){return 18e3+i*1500}function I0(i){return i.recent.length?i.recent.filter(Boolean).length/i.recent.length:1}function D0(i,t,e,n){const a=e&&n<=k0(t.level),s=n>=L0(t.level);i.totalAnswered++,e&&i.totalCorrect++,i.recent.push(e),i.recent.length>8&&i.recent.shift(),i.recentMs.push(n),i.recentMs.length>8&&i.recentMs.shift();const r=i.skills[t.skill]||{rating:t.level,seen:0,correct:0};r.seen++,e&&r.correct++,r.rating=al(r.rating+(e?a?.5:.25:-.6),1,12),i.skills[t.skill]=r;let o="same",l=!1,c="";if(e){i.correctStreak++,i.missStreak=0,i.fastStreak=a?i.fastStreak+1:Math.max(0,i.fastStreak-1);const u=I0(i);(i.fastStreak>=3||i.correctStreak>=4&&u>=.75)&&i.level<12?(i.level++,o="up",c="Hebat! Soal berikutnya sedikit lebih menantang.",i.fastStreak=0,i.correctStreak=0):s&&(l=!0,c="Pelan-pelan saja. Ini cara cepatnya:")}else i.correctStreak=0,i.fastStreak=0,i.missStreak++,l=!0,(i.missStreak>=2||s)&&i.level>1?(i.level--,o="down",i.missStreak=0,c="Kita coba yang lebih ringan dulu, ya!"):c="Hampir! Lihat petunjuknya:";return i.bestLevel=Math.max(i.bestLevel,i.level),sl(i),{outcome:o,level:i.level,showHint:l,fast:a,reason:c}}function U0(i){return i<=2?["tambah","tambah","kurang"]:i<=4?["tambah","kurang","hilang","hilang"]:i<=6?["kali","kali","bagi"]:i<=8?["kali","campuran","pola","pola"]:i===9?["mental","campuran","pola"]:i===10?["aljabar","mental","campuran"]:i===11?["pecahan","aljabar","mental"]:["logika","pecahan","aljabar","mental"]}function Se(i,t,e=4){const n=new Set([i]),a=i<=20?[1,-1,2,-2,3,-3,t,-t]:[1,-1,2,-2,10,-10,3,-3,t,-t,5,-5],s=Ns(a.map(o=>i+o));for(const o of s){if(n.size>=e)break;o>=0&&o!==i&&n.add(o)}let r=1;for(;n.size<e;)n.add(i+t+r+3),r++;return Ns([...n]).map(String)}function ys(i){if(i.includes("/")){const[t,e]=i.split("/").map(Number);return t/e}return Number(i)}function N0(i,t,e=4){const n=new Set([i]),a=ys(i);for(const r of Ns([...t])){if(n.size>=e)break;r!==i&&Math.abs(ys(r)-a)>1e-9&&![...n].some(o=>Math.abs(ys(o)-ys(r))<1e-9)&&n.add(r)}let s=2;for(;n.size<e;)n.add(String(s)+"/"+String(s+3)),s++;return Ns([...n])}function Au(i,t){return t===0?i:Au(t,i%t)}function Nr(i,t,e,n){const a=i+t,s=Math.floor(t/10)*10,r=e<=2?{kind:"dots",text:"Hitung semua titik: "+i+" dan "+t+".",a:i,b:t}:{kind:"text",text:"Pecah "+t+" = "+s+" + "+t%10+". "+i+" + "+s+" = "+(i+s)+", lalu + "+t%10+"."};return{skill:n,level:e,prompt:i+" + "+t+" = ?",answer:a,answerText:String(a),choices:Se(a,e<=2?2:10),hint:r,explain:i+" + "+t+" = "+a+"."}}function Ac(i,t,e,n){const a=i-t,s=Math.floor(t/10)*10,r=e<=2?{kind:"takeaway",text:"Ada "+i+" titik, coret "+t+". Sisanya?",a:i,b:t}:{kind:"text",text:"Kurangi puluhan dulu: "+i+" − "+s+" = "+(i-s)+", lalu − "+t%10+"."};return{skill:n,level:e,prompt:i+" − "+t+" = ?",answer:a,answerText:String(a),choices:Se(a,e<=2?2:10),hint:r,explain:i+" − "+t+" = "+a+"."}}function Rc(i,t,e,n){const a=i*t,s=Math.floor(i/10)*10,r=i<=9?{kind:"groups",text:i+" kelompok berisi "+t+".",groups:i,each:t}:{kind:"text",text:"Pecah "+i+" = "+s+" + "+i%10+": "+s+" × "+t+" = "+s*t+", dan "+i%10+" × "+t+" = "+i%10*t+"."};return{skill:n,level:e,prompt:i+" × "+t+" = ?",answer:a,answerText:String(a),choices:Se(a,Math.max(2,t)),hint:r,explain:i+" × "+t+" = "+a+"."}}function F0(i,t){i=al(i,1,12);const e=t||va(U0(i));switch(e){case"tambah":{if(i<=1){const s=Mt(1,9),r=Mt(1,Math.max(1,10-s));return Nr(s,r,i,e)}if(i===2){const s=Mt(4,14),r=Mt(2,Math.max(3,20-s));return Nr(s,r,i,e)}const n=Mt(12,i>=4?68:49),a=Mt(11,i>=4?39:29);return Nr(n,a,i,e)}case"kurang":{if(i<=2){const s=Mt(5,i===1?10:20),r=Mt(1,s-1);return Ac(s,r,i,e)}const n=Mt(25,i>=4?95:60),a=Mt(6,n-5);return Ac(n,a,i,e)}case"hilang":{const n=Mt(8,i>=4?20:15),a=Mt(2,n-2),s=n-a,r=Mt(0,2);return r===0?{skill:e,level:i,prompt:"? + "+a+" = "+n,answer:s,answerText:String(s),choices:Se(s,3),sub:"Angka berapa yang hilang?",hint:{kind:"takeaway",text:"Mulai dari "+n+", kurangi "+a+".",a:n,b:a},explain:n+" − "+a+" = "+s+", jadi "+s+" + "+a+" = "+n+"."}:r===1?{skill:e,level:i,prompt:s+" + ? = "+n,answer:a,answerText:String(a),choices:Se(a,3),sub:"Angka berapa yang hilang?",hint:{kind:"takeaway",text:"Dari "+s+" menuju "+n+": hitung selisihnya.",a:n,b:s},explain:n+" − "+s+" = "+a+"."}:{skill:e,level:i,prompt:n+" − ? = "+s,answer:a,answerText:String(a),choices:Se(a,3),sub:"Angka berapa yang hilang?",hint:{kind:"takeaway",text:n+" dikurangi berapa menjadi "+s+"?",a:n,b:s},explain:n+" − "+s+" = "+a+"."}}case"kali":{if(i<=6){const s=Mt(2,9),r=Mt(2,i<=5?6:9);return Rc(s,r,i,e)}const n=Mt(11,i>=8?25:19),a=Mt(3,i>=8?9:6);return Rc(n,a,i,e)}case"bagi":{const n=Mt(2,i<=5?6:9),a=Mt(2,9),s=n*a;return{skill:e,level:i,prompt:s+" ÷ "+n+" = ?",answer:a,answerText:String(a),choices:Se(a,2),sub:"Pembagian rapi",hint:{kind:"groups",text:s+" dibagi ke "+n+" kelompok sama besar. Isi tiap kelompok?",groups:n,each:a},explain:n+" × "+a+" = "+s+", jadi "+s+" ÷ "+n+" = "+a+"."}}case"campuran":{const n=Mt(0,2);if(n===0){const l=Mt(2,8),c=Mt(2,7),u=Mt(1,15),h=l*c+u;return{skill:e,level:i,prompt:l+" × "+c+" + "+u+" = ?",answer:h,answerText:String(h),choices:Se(h,3),sub:"Kerjakan perkalian dulu",hint:{kind:"groups",text:"Dahulukan "+l+" × "+c+" = "+l*c+", lalu tambah "+u+".",groups:l,each:c},explain:l+" × "+c+" = "+l*c+", "+l*c+" + "+u+" = "+h+"."}}if(n===1){const l=Mt(2,7),c=Mt(2,7),u=Mt(1,Math.min(12,l*c-1)),h=l*c-u;return{skill:e,level:i,prompt:l+" × "+c+" − "+u+" = ?",answer:h,answerText:String(h),choices:Se(h,3),sub:"Kerjakan perkalian dulu",hint:{kind:"groups",text:"Dahulukan "+l+" × "+c+" = "+l*c+", lalu kurangi "+u+".",groups:l,each:c},explain:l+" × "+c+" = "+l*c+", "+l*c+" − "+u+" = "+h+"."}}const a=Mt(2,6),s=Mt(3,9),r=Mt(2,5),o=(a+s)*r;return{skill:e,level:i,prompt:"("+a+" + "+s+") × "+r+" = ?",answer:o,answerText:String(o),choices:Se(o,4),sub:"Kerjakan dalam kurung dulu",hint:{kind:"dots",text:"Kurung dulu: "+a+" + "+s+" = "+(a+s)+", lalu kali "+r+".",a,b:s},explain:a+" + "+s+" = "+(a+s)+", "+(a+s)+" × "+r+" = "+o+"."}}case"pola":{const n=Mt(0,i>=8?3:2);let a=[],s=0,r="";if(n===0){const l=Mt(1,9),c=Mt(2,i>=8?9:5);a=[0,1,2,3].map(u=>l+u*c),s=l+4*c,r="Setiap langkah bertambah "+c+"."}else if(n===1){const l=Mt(2,6),c=Mt(4*l+1,4*l+20);a=[0,1,2,3].map(u=>c-u*l),s=c-4*l,r="Setiap langkah berkurang "+l+"."}else if(n===2){const l=Mt(1,3);a=[l,l*2,l*4,l*8],s=l*16,r="Setiap langkah dikali 2."}else a=[1,1,2,3,5],s=8,r="Setiap angka adalah jumlah dua angka sebelumnya.";const o=[...a,"?"];return{skill:e,level:i,prompt:o.join(",  "),answer:s,answerText:String(s),choices:Se(s,3),sub:"Lanjutkan pola deret",hint:{kind:"sequence",text:r,seq:[...a,s]},explain:r+" Jawabannya "+s+"."}}case"mental":{const n=Mt(0,2);if(n===0){const o=Mt(3,9)*10+Mt(6,9),l=Mt(6,9),c=o+l;return{skill:e,level:i,prompt:o+" + "+l+" = ?",answer:c,answerText:String(c),choices:Se(c,10),sub:"Hitung mental cepat",hint:{kind:"text",text:"Bulatkan: "+o+" + 10 = "+(o+10)+", lalu kurangi "+(10-l)+"."},explain:o+" + 10 = "+(o+10)+", lalu − "+(10-l)+" = "+c+"."}}if(n===1){const o=Mt(3,9),l=o*Mt(6,12),c=Mt(2,9),u=l/o+c;return{skill:e,level:i,prompt:l+" ÷ "+o+" + "+c+" = ?",answer:u,answerText:String(u),choices:Se(u,3),sub:"Hitung mental cepat",hint:{kind:"text",text:l+" ÷ "+o+" = "+l/o+", lalu tambah "+c+"."},explain:l+" ÷ "+o+" = "+l/o+", + "+c+" = "+u+"."}}const a=Mt(4,9),s=Mt(11,19),r=a*s;return{skill:e,level:i,prompt:a+" × "+s+" = ?",answer:r,answerText:String(r),choices:Se(r,a),sub:"Hitung mental cepat",hint:{kind:"text",text:a+" × 10 = "+a*10+", lalu tambah "+a+" × "+(s-10)+" = "+a*(s-10)+"."},explain:a*10+" + "+a*(s-10)+" = "+r+"."}}case"aljabar":{const n=Mt(0,2);if(n===0){const l=Mt(2,12),c=Mt(2,15),u=l+c;return{skill:e,level:i,prompt:"x + "+c+" = "+u,answer:l,answerText:String(l),choices:Se(l,3),sub:"Berapa nilai x?",hint:{kind:"balance",text:"Kurangi "+c+" di kedua sisi: x = "+u+" − "+c+".",a:u,b:c},explain:"x = "+u+" − "+c+" = "+l+"."}}if(n===1){const l=Mt(2,9),c=Mt(2,6),u=c*l;return{skill:e,level:i,prompt:c+"x = "+u,answer:l,answerText:String(l),choices:Se(l,2),sub:"Berapa nilai x?",hint:{kind:"balance",text:c+" kelompok sama dengan "+u+". Bagi "+u+" dengan "+c+".",a:u,b:c},explain:"x = "+u+" ÷ "+c+" = "+l+"."}}const a=Mt(2,9),s=Mt(2,5),r=Mt(1,9),o=s*a+r;return{skill:e,level:i,prompt:s+"x + "+r+" = "+o,answer:a,answerText:String(a),choices:Se(a,2),sub:"Berapa nilai x?",hint:{kind:"balance",text:"Kurangi "+r+": "+s+"x = "+(o-r)+". Lalu bagi "+s+".",a:o,b:r},explain:s+"x = "+(o-r)+", x = "+(o-r)+" ÷ "+s+" = "+a+"."}}case"pecahan":{const n=Mt(0,2);if(n===0){const l=va([2,3,4,5]),c=Mt(1,l-1);let u=Mt(1,l-1);c+u>l&&(u=l-c);const h=c+u,p=h===l?"1":h+"/"+l,m=[Math.max(1,h-1)+"/"+l,h+1+"/"+l,h+"/"+(l+1),c+"/"+l,h+"/"+l*2,"1/2","3/4","2/3"];return{skill:e,level:i,prompt:c+"/"+l+" + "+u+"/"+l+" = ?",answer:h/l,answerText:p,choices:N0(p,m),sub:"Penyebutnya sama",hint:{kind:"fraction",text:"Penyebut tetap "+l+", cukup jumlahkan pembilang: "+c+" + "+u+".",parts:l,filled:h},explain:c+" + "+u+" = "+h+", jadi "+p+"."}}if(n===1){const l=va([10,20,25,50]),c=va([40,60,80,120,200]),u=l*c/100,h=Au(l,100),p=l===50?"50% artinya setengah.":l===25?"25% artinya seperempat.":l===10?"10% artinya bagi 10.":"20% artinya dua kali 10%.";return{skill:e,level:i,prompt:l+"% dari "+c+" = ?",answer:u,answerText:String(u),choices:Se(u,5),sub:"Persen sederhana",hint:{kind:"fraction",text:p,parts:100/h,filled:l/h},explain:l+"% = "+l+"/100, "+l+"/100 × "+c+" = "+u+"."}}const a=va([2,4,5]),s=a===2?1:Mt(1,a-1),r=a*Mt(3,9),o=r/a*s;return{skill:e,level:i,prompt:s+"/"+a+" dari "+r+" = ?",answer:o,answerText:String(o),choices:Se(o,3),sub:"Pecahan dari suatu jumlah",hint:{kind:"fraction",text:"Bagi "+r+" menjadi "+a+" bagian sama: tiap bagian "+r/a+". Ambil "+s+".",parts:a,filled:s},explain:r+" ÷ "+a+" = "+r/a+", × "+s+" = "+o+"."}}default:{const n=Mt(0,2);if(n===0){const l=Mt(3,12),c=Mt(1,l-1),u=l+c,h=l-c;return{skill:"logika",level:i,prompt:"Dua angka berjumlah "+u+" dan berselisih "+h+". Berapa angka yang lebih besar?",answer:l,answerText:String(l),choices:Se(l,2),sub:"Teka-teki logika",hint:{kind:"text",text:"Jumlahkan "+u+" + "+h+" = "+(u+h)+", lalu bagi dua."},explain:"("+u+" + "+h+") ÷ 2 = "+l+"."}}if(n===1){const l=Mt(2,9),c=Mt(2,6),u=Mt(2,3),h=l+c,p=h*u;return{skill:"logika",level:i,prompt:"Aku memikirkan sebuah angka. Kutambah "+c+", lalu kukali "+u+", hasilnya "+p+". Berapa angka itu?",answer:l,answerText:String(l),choices:Se(l,2),sub:"Kerjakan mundur",hint:{kind:"text",text:"Mundur: "+p+" ÷ "+u+" = "+h+", lalu kurangi "+c+"."},explain:p+" ÷ "+u+" = "+h+", "+h+" − "+c+" = "+l+"."}}const a=Mt(4,9),s=Mt(1,a-1),o=(a-s)*2+s*4;return{skill:"logika",level:i,prompt:"Ada ayam dan kelinci, total "+a+" ekor. Jumlah kakinya "+o+". Berapa kelincinya?",answer:s,answerText:String(s),choices:Se(s,2),sub:"Ayam 2 kaki, kelinci 4 kaki",hint:{kind:"text",text:"Jika semua ayam: "+a*2+" kaki. Kelebihan "+(o-a*2)+" kaki, tiap kelinci menambah 2."},explain:"("+o+" − "+a*2+") ÷ 2 = "+s+"."}}}}const O0=[{id:1,title:"What If?",author:"Randall Munroe",category:"Sains",summary:"Mantan insinyur NASA dan pembuat komik xkcd menjawab pertanyaan-pertanyaan konyol dengan sains yang sungguh-sungguh. Dari 'apa yang terjadi jika semua orang melompat bersamaan?' sampai 'bisakah kita membangun tangga ke bulan?', setiap jawaban memakai fisika, matematika, dan humor untuk menunjukkan betapa serunya rasa ingin tahu.",chapters:[{title:"Pertanyaan konyol, jawaban serius",summary:"Munroe menunjukkan bahwa pertanyaan aneh tetap layak dijawab dengan teliti. Ia mengumpulkan data, menghitung perkiraan, lalu menjelaskan hasilnya dengan bahasa sederhana dan gambar lucu.",takeaway:"Tidak ada pertanyaan yang terlalu aneh untuk diselidiki."},{title:"Berpikir dengan perkiraan",summary:"Banyak jawaban dimulai dari perkiraan kasar: berapa massa, berapa kecepatan, berapa energi. Cara ini disebut perhitungan orde besaran dan membantu kita menilai apakah suatu ide masuk akal.",takeaway:"Perkiraan kasar sering cukup untuk memahami gambaran besar."},{title:"Ketika fisika jadi ekstrem",summary:"Beberapa skenario membawa pembaca ke kondisi ekstrem seperti lubang hitam, kecepatan cahaya, atau suhu matahari. Di sana hukum fisika tetap berlaku, hanya hasilnya yang mengejutkan.",takeaway:"Sains bisa menjelaskan hal yang tampak mustahil."},{title:"Angka yang bisa dibayangkan",summary:"Angka besar seperti miliaran atau triliunan sulit dibayangkan. Munroe membandingkannya dengan benda sehari-hari sehingga pembaca bisa merasakan skalanya.",takeaway:"Bandingkan angka besar dengan hal yang kamu kenal."},{title:"Humor sebagai pintu masuk",summary:"Lelucon dan ilustrasi membuat topik sulit terasa ringan. Humor tidak mengurangi ketepatan, justru membuat pembaca ingin tahu lebih jauh.",takeaway:"Belajar yang menyenangkan membuat rasa ingin tahu bertahan lama."},{title:"Budaya bertanya",summary:"Buku ini lahir dari pertanyaan pembaca di seluruh dunia. Pesannya jelas: bertanya adalah awal dari penemuan.",takeaway:"Teruslah bertanya 'bagaimana jika'."}]},{id:2,title:"How Not to Be Wrong",author:"Jordan Ellenberg",category:"Matematika",summary:"Matematikawan Jordan Ellenberg memperlihatkan bahwa matematika bukan sekadar hitungan di sekolah, melainkan cara berpikir yang membantu kita tidak tertipu oleh angka. Dengan cerita dari lotre, pemilu, perang, dan kehidupan sehari-hari, ia mengajak pembaca memakai logika untuk melihat dunia lebih jernih.",chapters:[{title:"Matematika sebagai akal sehat",summary:"Ellenberg menyebut matematika sebagai perpanjangan dari akal sehat dengan cara yang lebih tertata. Ia membantu kita memeriksa klaim sebelum mempercayainya.",takeaway:"Matematika adalah alat untuk berpikir, bukan hanya menghitung."},{title:"Kisah pesawat yang selamat",summary:"Pada Perang Dunia II, peneliti Abraham Wald memperhatikan lubang peluru pada pesawat yang kembali. Ia menyarankan memperkuat bagian yang justru tidak berlubang, karena pesawat yang tertembak di sana tidak pernah pulang.",takeaway:"Perhatikan juga data yang tidak terlihat."},{title:"Lotre dan nilai harapan",summary:"Membeli banyak tiket lotre tidak menjamin untung. Nilai harapan membantu menghitung rata-rata hasil jangka panjang dari sebuah keputusan.",takeaway:"Lihat peluang dan hasil rata-rata, bukan satu kejadian saja."},{title:"Korelasi bukan sebab",summary:"Dua hal yang naik bersamaan belum tentu saling menyebabkan. Ellenberg mengingatkan agar kita mencari penjelasan lain sebelum menarik kesimpulan.",takeaway:"Jangan buru-buru menyimpulkan sebab dari kebersamaan."},{title:"Garis lurus yang menyesatkan",summary:"Banyak orang memperkirakan masa depan dengan meneruskan garis tren. Padahal banyak hal di dunia nyata melengkung, melambat, atau berbalik.",takeaway:"Tren hari ini tidak selalu berlanjut selamanya."},{title:"Regresi ke rata-rata",summary:"Hasil yang sangat ekstrem sering diikuti hasil yang lebih biasa. Memahami hal ini mencegah kita salah menilai efek pujian atau hukuman.",takeaway:"Kejadian ekstrem cenderung kembali mendekati rata-rata."}]},{id:3,title:"Humble Pi",author:"Matt Parker",category:"Matematika",summary:"Matt Parker mengumpulkan kisah nyata ketika kesalahan matematika kecil berubah menjadi bencana besar: jembatan bergoyang, roket hancur, gedung retak, dan sistem komputer gagal. Buku ini lucu sekaligus mengingatkan bahwa ketelitian, satuan, dan pemeriksaan ulang sangat penting.",chapters:[{title:"Kesalahan yang mahal",summary:"Parker membuka dengan contoh kegagalan yang berawal dari hitungan keliru. Kesalahan kecil bisa membesar ketika tidak ada yang memeriksanya.",takeaway:"Periksa kembali hitungan penting."},{title:"Satuan yang tertukar",summary:"Beberapa kecelakaan terjadi karena satu pihak memakai meter sementara pihak lain memakai kaki atau pon. Satuan yang tidak sama membuat angka yang benar menjadi salah.",takeaway:"Selalu pastikan satuan yang dipakai sama."},{title:"Pembulatan dan pembagian",summary:"Pembulatan yang tampak sepele bisa menumpuk menjadi selisih besar. Pembagian dengan nol atau angka yang sangat kecil juga bisa merusak sistem.",takeaway:"Hati-hati dengan pembulatan dan pembagian."},{title:"Jembatan dan bangunan",summary:"Struktur seperti jembatan dan gedung bergantung pada perhitungan beban dan getaran. Jika model matematikanya keliru, bangunan bisa berperilaku tak terduga.",takeaway:"Matematika menjaga keselamatan bangunan."},{title:"Komputer juga bisa salah",summary:"Komputer hanya menjalankan instruksi. Jika rumus atau batas angkanya keliru, mesin akan mengulang kesalahan itu dengan sangat cepat.",takeaway:"Mesin tidak menggantikan pemahaman manusia."},{title:"Belajar dari kegagalan",summary:"Parker tidak mengejek orang yang salah, melainkan mengajak kita rendah hati. Kesalahan adalah bahan belajar jika kita mau memeriksa dan memperbaikinya.",takeaway:"Rendah hati dan teliti adalah sahabat matematika."}]},{id:4,title:"The Joy of x",author:"Steven Strogatz",category:"Matematika",summary:"Steven Strogatz mengajak pembaca menikmati matematika dari berhitung sederhana sampai kalkulus, dengan cerita yang hangat dan contoh dari musik, seni, serta kehidupan. Buku ini menunjukkan bahwa matematika punya keindahan, pola, dan rasa gembira jika dijelaskan dengan baik.",chapters:[{title:"Dari angka ke kelompok",summary:"Berhitung dimulai dari mengelompokkan benda. Sistem bilangan membantu kita memahami jumlah tanpa harus menghitung satu per satu.",takeaway:"Kelompok membuat jumlah besar lebih mudah dipahami."},{title:"Perkalian sebagai susunan",summary:"Perkalian bisa dilihat sebagai baris dan kolom. Gambaran ini menjelaskan mengapa urutan faktor tidak mengubah hasil.",takeaway:"Lihat perkalian sebagai susunan, bukan hafalan saja."},{title:"Aljabar dan huruf",summary:"Huruf dalam aljabar mewakili angka yang belum diketahui. Dengan aturan yang sama seperti berhitung, kita bisa menemukan nilai yang tersembunyi.",takeaway:"Huruf adalah tempat kosong yang bisa diisi angka."},{title:"Geometri dan bentuk",summary:"Lingkaran, segitiga, dan simetri muncul di alam dan karya manusia. Geometri membantu kita memahami ruang dan hubungan antar bentuk.",takeaway:"Bentuk menyimpan aturan yang bisa ditemukan."},{title:"Peluang dan ketidakpastian",summary:"Peluang membantu kita berbicara tentang hal yang belum pasti. Dengan memahami kemungkinan, keputusan menjadi lebih masuk akal.",takeaway:"Ketidakpastian tetap bisa dihitung."},{title:"Kalkulus tentang perubahan",summary:"Kalkulus mempelajari perubahan dan penjumlahan bagian-bagian kecil. Strogatz menjelaskannya lewat gerak, lengkung, dan pertumbuhan.",takeaway:"Perubahan kecil yang dikumpulkan bisa menjelaskan hal besar."}]},{id:5,title:"A Mind for Numbers",author:"Barbara Oakley",category:"Belajar",summary:"Barbara Oakley, yang dulu merasa tidak mampu dalam matematika, berbagi cara belajar yang terbukti membantu otak memahami angka dan sains. Ia menjelaskan mode fokus dan mode santai, pentingnya latihan, serta cara menghindari ilusi 'sudah paham'.",chapters:[{title:"Otak yang bisa berubah",summary:"Oakley percaya kemampuan matematika bisa dilatih. Otak membentuk jalur baru ketika kita berlatih dengan cara yang tepat.",takeaway:"Kemampuan tumbuh lewat latihan, bukan bakat saja."},{title:"Mode fokus dan mode santai",summary:"Saat fokus, otak bekerja pada masalah secara langsung. Saat santai, seperti berjalan atau mandi, otak menghubungkan ide secara diam-diam.",takeaway:"Istirahat juga bagian dari belajar."},{title:"Potongan pengetahuan",summary:"Informasi yang sering dilatih menjadi 'potongan' yang mudah dipanggil. Tabel perkalian yang dikuasai membuat soal yang lebih sulit terasa ringan.",takeaway:"Kuasai dasar sampai menjadi otomatis."},{title:"Ingatan dan pengulangan",summary:"Mengulang dengan jeda lebih kuat daripada membaca ulang terus-menerus. Mengingat kembali tanpa melihat catatan melatih ingatan.",takeaway:"Uji dirimu, jangan hanya membaca ulang."},{title:"Menghindari penundaan",summary:"Penundaan memberi rasa lega sesaat tetapi menambah beban nanti. Teknik mulai sebentar, misalnya beberapa menit, membantu memecah rasa malas.",takeaway:"Mulai kecil agar kebiasaan bergerak."},{title:"Ujian dan rasa cemas",summary:"Persiapan yang baik dan latihan soal mengurangi cemas. Tidur cukup membantu otak menata apa yang sudah dipelajari.",takeaway:"Persiapan tenang membuat pikiran lebih jernih."}]},{id:6,title:"The Number Devil",author:"Hans Magnus Enzensberger",category:"Cerita",summary:"Seorang anak bernama Robert yang bosan dengan matematika didatangi Iblis Angka dalam mimpi. Selama dua belas malam, sang iblis memperkenalkan bilangan prima, pecahan, bilangan segitiga, dan pola Fibonacci dengan cara jenaka, sampai Robert mulai menyukai angka.",chapters:[{title:"Mimpi pertama",summary:"Robert bertemu Iblis Angka yang usil tetapi ramah. Ia mulai melihat bahwa angka bisa melompat dan tumbuh dengan cara mengejutkan.",takeaway:"Rasa ingin tahu bisa dimulai dari mimpi dan permainan."},{title:"Melompat dengan perkalian",summary:"Iblis Angka menunjukkan bahwa perkalian seperti lompatan berulang. Angka besar bisa dicapai dengan beberapa lompatan saja.",takeaway:"Perkalian adalah lompatan yang teratur."},{title:"Bilangan prima",summary:"Ada bilangan yang hanya bisa dibagi oleh satu dan dirinya sendiri. Robert belajar mencari bilangan prima seperti mencari harta.",takeaway:"Bilangan prima adalah bahan dasar bilangan lain."},{title:"Bilangan segitiga",summary:"Menyusun benda menjadi segitiga menghasilkan deret 1, 3, 6, 10, dan seterusnya. Pola ini menunjukkan keindahan susunan angka.",takeaway:"Pola terlihat jika kita menyusunnya."},{title:"Pecahan dan bagian",summary:"Memotong kue atau cokelat membantu memahami pecahan. Bagian dari keseluruhan bisa dibandingkan dan digabung.",takeaway:"Pecahan adalah cara membagi sesuatu dengan adil."},{title:"Fibonacci di alam",summary:"Deret Fibonacci muncul pada kelinci, bunga, dan spiral. Robert menyadari matematika ada di sekitarnya.",takeaway:"Alam penuh pola angka."}]},{id:7,title:"Freakonomics",author:"Steven D. Levitt & Stephen J. Dubner",category:"Ekonomi",summary:"Ekonom Steven Levitt dan jurnalis Stephen Dubner memakai data untuk menjawab pertanyaan tak biasa tentang insentif, kecurangan, dan pilihan manusia. Buku ini menunjukkan bahwa di balik perilaku sehari-hari sering ada dorongan tersembunyi yang bisa diukur.",chapters:[{title:"Insentif menggerakkan orang",summary:"Manusia merespons hadiah, hukuman, dan aturan. Memahami insentif membantu menjelaskan mengapa orang bertindak seperti itu.",takeaway:"Tanyakan: apa yang mendorong perilaku ini?"},{title:"Informasi yang tidak seimbang",summary:"Sering kali satu pihak tahu lebih banyak daripada pihak lain. Kesenjangan informasi bisa memengaruhi harga dan kepercayaan.",takeaway:"Siapa yang tahu lebih banyak?"},{title:"Kecurangan dan data",summary:"Pola angka yang tidak wajar bisa mengungkap kecurangan, misalnya pada ujian atau pertandingan. Data meninggalkan jejak.",takeaway:"Pola aneh layak diperiksa."},{title:"Nama dan harapan",summary:"Penulis membahas bagaimana nama dan lingkungan keluarga berkaitan dengan peluang hidup, sambil mengingatkan bahwa hubungan bukan selalu sebab.",takeaway:"Bedakan hubungan dan penyebab."},{title:"Kebijaksanaan umum yang keliru",summary:"Banyak anggapan populer ternyata tidak didukung data. Memeriksa bukti membuat kita lebih hati-hati pada cerita yang terdengar meyakinkan.",takeaway:"Uji anggapan dengan bukti."},{title:"Bertanya dengan cara berbeda",summary:"Freakonomics terkenal karena mengajukan pertanyaan yang jarang ditanyakan. Sudut pandang baru membuka jawaban baru.",takeaway:"Pertanyaan yang berbeda menghasilkan pemahaman baru."}]},{id:8,title:"Astrophysics for People in a Hurry",author:"Neil deGrasse Tyson",category:"Sains",summary:"Neil deGrasse Tyson merangkum kisah alam semesta secara singkat dan memikat: dentuman besar, lahirnya bintang, materi gelap, dan tempat manusia di kosmos. Buku ini cocok bagi pembaca sibuk yang ingin memahami asal-usul segala sesuatu.",chapters:[{title:"Awal alam semesta",summary:"Alam semesta bermula dari keadaan yang sangat panas dan padat, lalu mengembang. Jejak awal itu masih bisa diamati oleh ilmuwan.",takeaway:"Kita bisa membaca sejarah kosmos dari cahaya."},{title:"Materi dan energi gelap",summary:"Sebagian besar alam semesta tidak terlihat. Materi gelap dan energi gelap disimpulkan dari pengaruhnya terhadap gerak galaksi dan pengembangan ruang.",takeaway:"Yang tak terlihat tetap bisa diketahui lewat akibatnya."},{title:"Bintang sebagai dapur unsur",summary:"Unsur seperti karbon dan oksigen ditempa di dalam bintang. Ketika bintang mati, unsur itu tersebar dan menjadi bahan planet serta makhluk hidup.",takeaway:"Kita terbuat dari debu bintang."},{title:"Galaksi dan skala",summary:"Galaksi berisi miliaran bintang, dan alam semesta berisi miliaran galaksi. Skala ini mengajak kita rendah hati.",takeaway:"Bumi kecil, tetapi rasa ingin tahu kita besar."},{title:"Planet dan kehidupan",summary:"Planet terbentuk dari piringan debu di sekitar bintang muda. Syarat kehidupan bergantung pada jarak, air, dan kestabilan.",takeaway:"Kehidupan butuh kondisi yang pas."},{title:"Melihat dengan rasa takjub",summary:"Tyson menutup dengan ajakan memandang langit sebagai bagian dari diri kita. Sains dan kekaguman bisa berjalan bersama.",takeaway:"Takjub adalah awal dari ilmu."}]},{id:9,title:"Surely You're Joking, Mr. Feynman!",author:"Richard P. Feynman",category:"Biografi",summary:"Kumpulan kisah jenaka fisikawan Richard Feynman: membuka brankas, bermain bongo, belajar menggambar, dan bekerja pada proyek besar. Di balik kelucuan itu ada rasa ingin tahu yang luar biasa dan kejujuran dalam berpikir.",chapters:[{title:"Anak yang suka memperbaiki radio",summary:"Sejak kecil Feynman senang membongkar radio dan mencari tahu cara kerjanya. Kebiasaan memperbaiki menumbuhkan pemahaman.",takeaway:"Coba pahami cara sesuatu bekerja."},{title:"Membuka kunci dan teka-teki",summary:"Feynman gemar memecahkan kunci dan teka-teki sebagai permainan pikiran. Ia menikmati proses mencari pola.",takeaway:"Teka-teki melatih kesabaran berpikir."},{title:"Los Alamos dan tanggung jawab",summary:"Ia ikut proyek ilmiah besar saat muda. Kisahnya memperlihatkan kecerdasan sekaligus sisi manusiawi para ilmuwan.",takeaway:"Ilmu berjalan bersama tanggung jawab."},{title:"Menggambar dan musik",summary:"Feynman belajar menggambar dan bermain drum meski bukan ahlinya. Ia menikmati belajar hal baru tanpa takut terlihat pemula.",takeaway:"Tidak apa-apa menjadi pemula."},{title:"Mengajar dengan jelas",summary:"Baginya, memahami berarti mampu menjelaskan dengan sederhana. Jika penjelasan masih rumit, pemahaman belum utuh.",takeaway:"Paham sungguhan bisa dijelaskan dengan sederhana."},{title:"Jangan menipu diri sendiri",summary:"Feynman menekankan kejujuran ilmiah: kita adalah orang yang paling mudah kita tipu. Karena itu bukti harus diperiksa.",takeaway:"Jujurlah pada hasil, meski tidak sesuai harapan."}]},{id:10,title:"The Code Book",author:"Simon Singh",category:"Sains",summary:"Simon Singh menelusuri sejarah kode rahasia, dari sandi Caesar sampai enkripsi komputer modern. Pertarungan antara pembuat kode dan pemecah kode mengubah perang, diplomasi, dan cara kita berkomunikasi di internet.",chapters:[{title:"Sandi pengganti huruf",summary:"Sandi awal mengganti setiap huruf dengan huruf lain. Analisis frekuensi, yaitu menghitung huruf yang paling sering muncul, bisa membongkarnya.",takeaway:"Pola kemunculan bisa membuka rahasia."},{title:"Mary dan kode yang menentukan",summary:"Singh menceritakan kisah sejarah ketika pesan tersandi memengaruhi nasib tokoh penting. Kode bisa mengubah sejarah.",takeaway:"Pesan rahasia punya dampak nyata."},{title:"Mesin sandi",summary:"Mesin seperti Enigma membuat sandi jauh lebih rumit. Pemecah kode menjawab dengan matematika, kerja sama, dan mesin baru.",takeaway:"Kerumitan bisa ditaklukkan dengan pola dan ketekunan."},{title:"Kunci yang dibagikan",summary:"Masalah besar kriptografi adalah cara berbagi kunci dengan aman. Penemuan kunci publik menyelesaikan masalah ini dengan matematika.",takeaway:"Matematika memungkinkan rahasia dikirim secara aman."},{title:"Kode di dunia digital",summary:"Belanja dan pesan daring dilindungi enkripsi. Tanpa kode, informasi pribadi mudah disalahgunakan.",takeaway:"Enkripsi menjaga kehidupan digital."},{title:"Masa depan kode",summary:"Komputer kuantum dan metode baru akan mengubah permainan kode. Perlombaan pembuat dan pemecah kode terus berlanjut.",takeaway:"Keamanan selalu berkembang."}]},{id:11,title:"Fermat's Enigma",author:"Simon Singh",category:"Matematika",summary:"Kisah teka-teki matematika yang bertahan lebih dari tiga ratus tahun: Teorema Terakhir Fermat. Simon Singh mengikuti para matematikawan yang mencoba membuktikannya, hingga Andrew Wiles akhirnya berhasil setelah bertahun-tahun bekerja diam-diam.",chapters:[{title:"Catatan di pinggir buku",summary:"Pierre de Fermat menulis bahwa ia punya bukti, tetapi pinggir bukunya terlalu sempit. Catatan singkat itu menjadi tantangan berabad-abad.",takeaway:"Masalah sederhana bisa menyimpan kedalaman luar biasa."},{title:"Para pemburu bukti",summary:"Banyak matematikawan mencoba dan gagal, tetapi usaha mereka menciptakan alat matematika baru. Kegagalan tetap memajukan ilmu.",takeaway:"Usaha yang gagal bisa tetap berharga."},{title:"Sophie Germain",summary:"Sophie Germain belajar matematika meski menghadapi hambatan sebagai perempuan pada zamannya. Ia memberi sumbangan penting pada masalah Fermat.",takeaway:"Ketekunan bisa menembus batas."},{title:"Mimpi masa kecil Wiles",summary:"Andrew Wiles terpesona pada teka-teki itu sejak kecil. Ia menyimpan minat tersebut sampai menjadi matematikawan.",takeaway:"Rasa ingin tahu masa kecil bisa menjadi karya besar."},{title:"Tujuh tahun bekerja diam-diam",summary:"Wiles mengerjakan bukti secara rahasia selama bertahun-tahun. Ia menggabungkan bidang matematika yang tampak berbeda.",takeaway:"Kesabaran dan kerja panjang membuahkan hasil."},{title:"Kesalahan lalu keberhasilan",summary:"Setelah pengumuman, ditemukan celah dalam bukti. Wiles memperbaikinya dan akhirnya menyelesaikan teka-teki itu.",takeaway:"Memperbaiki kesalahan adalah bagian dari keberhasilan."}]},{id:12,title:"Thinking in Systems",author:"Donella H. Meadows",category:"Sains",summary:"Donella Meadows memperkenalkan cara melihat dunia sebagai sistem: kumpulan bagian yang saling terhubung dan berubah bersama waktu. Dengan memahami umpan balik, persediaan, dan aliran, kita bisa melihat mengapa masalah muncul dan di mana perubahan paling efektif.",chapters:[{title:"Apa itu sistem",summary:"Sistem terdiri dari bagian, hubungan, dan tujuan. Perilaku sistem muncul dari hubungan antar bagian, bukan hanya dari bagian itu sendiri.",takeaway:"Lihat hubungan, bukan hanya bagian."},{title:"Persediaan dan aliran",summary:"Persediaan adalah jumlah yang terkumpul, seperti air di bak. Aliran masuk dan keluar mengubah jumlah itu dari waktu ke waktu.",takeaway:"Perhatikan apa yang masuk dan keluar."},{title:"Umpan balik",summary:"Umpan balik terjadi ketika hasil suatu proses memengaruhi proses itu sendiri. Ada yang menyeimbangkan dan ada yang memperkuat.",takeaway:"Lingkaran sebab-akibat membentuk perilaku."},{title:"Keterlambatan",summary:"Akibat sering muncul terlambat, sehingga kita salah menilai tindakan. Memahami jeda membantu kita lebih sabar.",takeaway:"Perubahan butuh waktu untuk terlihat."},{title:"Jebakan sistem",summary:"Beberapa sistem terjebak dalam pola seperti persaingan berlebihan atau sumber daya yang habis. Mengenali jebakan membantu mencari jalan keluar.",takeaway:"Kenali pola yang berulang."},{title:"Titik ungkit",summary:"Ada tempat dalam sistem di mana perubahan kecil memberi dampak besar. Meadows mengajak mencari titik itu, termasuk tujuan dan cara berpikir.",takeaway:"Perubahan kecil di tempat yang tepat bisa besar."}]},{id:13,title:"Range",author:"David Epstein",category:"Belajar",summary:"David Epstein menantang anggapan bahwa spesialisasi sejak dini selalu jalan terbaik. Ia menunjukkan bahwa banyak orang sukses menjelajah berbagai bidang dulu, lalu menemukan kekuatan mereka, terutama di dunia yang rumit dan berubah.",chapters:[{title:"Mitos mulai sedini mungkin",summary:"Tidak semua bidang memberi keuntungan pada spesialisasi dini. Di bidang yang aturannya jelas, latihan awal memang membantu, tetapi banyak bidang lain berbeda.",takeaway:"Jalur belajar tidak harus satu bentuk."},{title:"Mencicipi sebelum memilih",summary:"Mencoba berbagai kegiatan membantu menemukan kecocokan. Pengalaman luas memberi bahan untuk memilih dengan lebih sadar.",takeaway:"Coba dulu, baru putuskan."},{title:"Belajar yang lambat tapi kuat",summary:"Belajar yang terasa sulit, seperti mencampur jenis soal, sering bertahan lebih lama. Kemudahan sesaat tidak selalu berarti pemahaman.",takeaway:"Kesulitan yang tepat memperkuat belajar."},{title:"Berpikir lintas bidang",summary:"Orang dengan latar beragam sering membawa ide dari satu bidang ke bidang lain. Perbandingan seperti itu memunculkan solusi baru.",takeaway:"Ide segar sering datang dari bidang lain."},{title:"Berani berganti arah",summary:"Mengubah minat bukan kegagalan. Epstein menunjukkan bahwa menyesuaikan arah sesuai pengalaman adalah hal yang wajar.",takeaway:"Boleh berubah ketika kamu belajar lebih banyak tentang dirimu."},{title:"Dunia yang berubah",summary:"Di dunia yang cepat berubah, keluwesan dan kemampuan belajar ulang menjadi penting. Rentang pengalaman membantu menghadapi hal baru.",takeaway:"Keluwesan adalah kekuatan."}]},{id:14,title:"Ultralearning",author:"Scott H. Young",category:"Belajar",summary:"Scott H. Young mempelajari orang-orang yang menguasai keterampilan sulit dalam waktu singkat, termasuk dirinya yang menyelesaikan kurikulum ilmu komputer dalam setahun. Ia merangkum prinsip belajar mandiri yang intens, terarah, dan berani.",chapters:[{title:"Belajar sebagai proyek",summary:"Ultralearning memperlakukan belajar sebagai proyek dengan tujuan jelas. Tujuan yang konkret membantu memilih latihan yang tepat.",takeaway:"Tentukan apa yang ingin kamu kuasai."},{title:"Memetakan bahan",summary:"Sebelum mulai, pelajari gambaran bidangnya: konsep utama, sumber, dan cara mengujinya. Peta mencegah belajar tanpa arah.",takeaway:"Buat peta sebelum berjalan jauh."},{title:"Fokus dan konsentrasi",summary:"Latihan yang mendalam butuh perhatian penuh. Mengurangi gangguan membuat waktu belajar lebih bernilai.",takeaway:"Perhatian penuh mempercepat kemajuan."},{title:"Latihan langsung",summary:"Berlatih keterampilan yang sebenarnya lebih efektif daripada hanya membaca tentangnya. Untuk matematika, itu berarti mengerjakan soal.",takeaway:"Belajar dengan melakukan."},{title:"Mengambil kembali ingatan",summary:"Menguji diri tanpa melihat jawaban memperkuat ingatan. Kesalahan saat latihan menunjukkan bagian yang perlu diulang.",takeaway:"Ingat kembali, lalu perbaiki."},{title:"Umpan balik dan keberanian",summary:"Umpan balik yang cepat membantu memperbaiki kesalahan. Berani mencoba dan tampil membuat belajar lebih nyata.",takeaway:"Cari tahu di mana kamu keliru."}]},{id:15,title:"Make It Stick",author:"Peter C. Brown, Henry L. Roediger III & Mark A. McDaniel",category:"Belajar",summary:"Berdasarkan penelitian ilmu kognitif, buku ini membongkar kebiasaan belajar yang terasa enak tetapi kurang efektif, seperti membaca ulang dan menyorot. Sebagai gantinya, penulis menawarkan latihan mengingat, pengulangan berjarak, dan latihan campuran yang membuat pengetahuan bertahan.",chapters:[{title:"Belajar yang terasa mudah menipu",summary:"Membaca ulang memberi rasa akrab, tetapi akrab bukan berarti ingat. Ilusi ini membuat orang berhenti belajar terlalu cepat.",takeaway:"Rasa familiar belum tentu paham."},{title:"Latihan mengingat",summary:"Mencoba mengingat tanpa melihat catatan memperkuat jalur ingatan. Kuis kecil adalah alat belajar, bukan hanya alat nilai.",takeaway:"Uji ingatanmu secara rutin."},{title:"Pengulangan berjarak",summary:"Mengulang materi setelah jeda membuat ingatan lebih tahan lama. Belajar sedikit demi sedikit mengalahkan belajar semalam suntuk.",takeaway:"Beri jeda, lalu ulangi."},{title:"Latihan berselang",summary:"Mencampur jenis soal melatih kita memilih strategi yang tepat. Ini lebih sulit, tetapi hasilnya lebih kuat.",takeaway:"Campur soal agar otak memilih cara."},{title:"Kesalahan yang berguna",summary:"Kesalahan yang kemudian diperbaiki membantu belajar. Tantangan yang sesuai membuat pemahaman lebih dalam.",takeaway:"Salah lalu diperbaiki adalah kemajuan."},{title:"Menjelaskan dengan kata sendiri",summary:"Merangkum dan menghubungkan materi dengan pengetahuan lama membuatnya lebih bermakna. Refleksi membantu melihat apa yang sudah dan belum dikuasai.",takeaway:"Jelaskan lagi dengan kata-katamu."}]},{id:16,title:"Charlotte's Web",author:"E. B. White",category:"Klasik",summary:"Seekor babi kecil bernama Wilbur diselamatkan oleh anak petani, Fern, lalu berteman dengan laba-laba bijak bernama Charlotte di lumbung. Ketika Wilbur terancam, Charlotte menenun kata-kata di jaringnya untuk menyelamatkan sahabatnya. Kisah tentang persahabatan, kebaikan, dan daur kehidupan.",chapters:[{title:"Wilbur diselamatkan",summary:"Fern memohon agar babi kecil yang lemah tidak dibunuh. Ia merawat Wilbur dengan penuh kasih.",takeaway:"Kebaikan kecil bisa menyelamatkan hidup."},{title:"Pindah ke lumbung",summary:"Wilbur tumbuh dan pindah ke lumbung milik pamannya. Di sana ia kesepian dan merindukan teman.",takeaway:"Setiap makhluk butuh sahabat."},{title:"Charlotte sang sahabat",summary:"Charlotte, laba-laba yang tinggal di sudut lumbung, menyapa Wilbur. Ia cerdas, tenang, dan setia.",takeaway:"Sahabat sejati hadir saat kita sendiri."},{title:"Kata-kata di jaring",summary:"Untuk menyelamatkan Wilbur, Charlotte menulis pesan di jaringnya. Orang-orang terheran dan mulai menganggap Wilbur istimewa.",takeaway:"Kecerdasan dan kepedulian bisa mengubah keadaan."},{title:"Pameran dan kemenangan",summary:"Wilbur dibawa ke pameran dan mendapat penghargaan. Charlotte tetap rendah hati meski dialah yang bekerja keras.",takeaway:"Pahlawan tidak selalu mencari pujian."},{title:"Warisan Charlotte",summary:"Charlotte meninggalkan kantung telur sebelum akhir hidupnya. Anak-anaknya kelak berteman dengan Wilbur, dan persahabatan berlanjut.",takeaway:"Persahabatan baik meninggalkan jejak."}]},{id:17,title:"Matilda",author:"Roald Dahl",category:"Klasik",summary:"Matilda adalah gadis cerdas yang gemar membaca, tetapi diabaikan oleh keluarganya yang kasar. Di sekolah ia menghadapi kepala sekolah yang menakutkan, Nyonya Trunchbull, dan menemukan guru baik hati, Miss Honey. Dengan kecerdasan, keberanian, dan persahabatan, Matilda mengubah hidupnya.",chapters:[{title:"Anak yang suka membaca",summary:"Matilda belajar membaca sendiri dan menghabiskan waktu di perpustakaan. Buku menjadi dunianya yang penuh petualangan.",takeaway:"Membaca membuka dunia yang luas."},{title:"Keluarga yang tidak peduli",summary:"Orang tua dan kakaknya meremehkan Matilda. Ia membalas kekasaran dengan kecerdikan, bukan kekejaman.",takeaway:"Kecerdasan bisa melindungi diri."},{title:"Sekolah dan Miss Honey",summary:"Di sekolah, Matilda bertemu Miss Honey yang lembut dan melihat bakatnya. Guru yang baik mengenali potensi anak.",takeaway:"Perhatian seorang guru sangat berarti."},{title:"Trunchbull yang menakutkan",summary:"Kepala sekolah memperlakukan murid dengan kejam. Anak-anak hidup dalam rasa takut, tetapi mulai berani bersatu.",takeaway:"Ketidakadilan perlu dihadapi bersama."},{title:"Kekuatan pikiran",summary:"Matilda menemukan kemampuan menggerakkan benda dengan pikirannya. Ia menggunakannya untuk membantu Miss Honey.",takeaway:"Kekuatan dipakai untuk menolong."},{title:"Rumah baru",summary:"Kebenaran terungkap dan Matilda akhirnya tinggal bersama Miss Honey. Ia menemukan keluarga yang menghargai dirinya.",takeaway:"Setiap anak berhak dihargai."}]},{id:18,title:"Charlie and the Chocolate Factory",author:"Roald Dahl",category:"Klasik",summary:"Charlie Bucket adalah anak miskin yang tinggal bersama keluarganya dan kakek-neneknya. Ketika Willy Wonka membuka pabrik cokelatnya untuk lima anak pemenang tiket emas, Charlie mendapat kesempatan ajaib. Di dalam pabrik, sifat masing-masing anak terungkap.",chapters:[{title:"Keluarga Bucket",summary:"Charlie hidup sederhana dan hanya bisa menikmati cokelat setahun sekali. Ia tetap baik hati dan menyayangi keluarganya.",takeaway:"Kebahagiaan tidak hanya dari kekayaan."},{title:"Tiket emas",summary:"Wonka menyembunyikan lima tiket emas di cokelat batangan. Dunia ramai memburu tiket itu.",takeaway:"Harapan bisa datang dari tempat tak terduga."},{title:"Keberuntungan Charlie",summary:"Charlie menemukan uang dan membeli cokelat yang ternyata berisi tiket terakhir. Ia pergi bersama Kakek Joe.",takeaway:"Kesempatan harus dijaga dengan baik."},{title:"Keajaiban pabrik",summary:"Pabrik penuh sungai cokelat, permen ajaib, dan pekerja Oompa-Loompa. Setiap ruangan menyimpan kejutan.",takeaway:"Imajinasi membuat dunia terasa luas."},{title:"Anak-anak yang serakah",summary:"Anak-anak lain melanggar aturan karena rakus, sombong, atau manja, lalu mendapat akibatnya. Charlie tetap sopan dan jujur.",takeaway:"Sikap lebih penting daripada hadiah."},{title:"Hadiah untuk Charlie",summary:"Wonka memilih Charlie sebagai pewaris pabrik karena kebaikan hatinya. Charlie mengajak seluruh keluarganya ikut bahagia.",takeaway:"Kebaikan hati adalah hadiah terbesar."}]}],In=O0,Ru="angka-pustaka-v1";function B0(){try{const i=JSON.parse(localStorage.getItem(Ru)||"[]");return Array.isArray(i)?i.filter(t=>typeof t=="number"&&t>=1&&t<=In.length):[]}catch{return[]}}function Cu(i){try{localStorage.setItem(Ru,JSON.stringify(i))}catch{}}function z0(i,t){const e=In.filter(a=>!i.includes(a.id)),n=[];for(;n.length<t&&e.length;)n.push(e.splice(Math.floor(Math.random()*e.length),1)[0]);return n}const oe=i=>i.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),H0="/petualangan-angka/";function Pu(i,t=!1){return`<div class="book-card">
    <div class="cover${t?" locked":""}">
      ${t?`<svg class="cover-art" viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice" aria-hidden><circle cx="50" cy="62" r="30" fill="none" stroke="#d9c9a3" stroke-opacity="0.55" stroke-width="1.2"/><circle cx="50" cy="62" r="18" fill="none" stroke="#d9c9a3" stroke-opacity="0.45" stroke-width="1.2"/><path d="M50 20v14" stroke="#d9c9a3" stroke-opacity="0.5"/></svg>
           <div class="cover-lock"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg><span>TERKUNCI</span></div>`:`<img class="cover-img" src="${H0}covers/${String(i.id).padStart(2,"0")}.jpg" alt="Sampul ${oe(i.title)}" decoding="async" draggable="false" />`}
    </div>
    ${t?"":`<div class="cover-cap"><b>${oe(i.title)}</b><small>${oe(i.author)}</small></div>`}
  </div>`}function V0(i){return`<div class="reader-wrap" data-close-reader>
    <div class="reader" role="dialog" aria-label="${oe(i.title)}">
      <div class="reader-grip"></div>
      <button class="round-btn reader-x" aria-label="Tutup" data-close-reader><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      <div class="reader-head">
        ${Pu(i)}
        <div><span class="tag">${oe(i.category)}</span><h2>${oe(i.title)}</h2><p class="author">${oe(i.author)}</p></div>
      </div>
      <p class="reader-sum">${oe(i.summary)}</p>
      <h3 class="reader-h3">Kerangka &amp; Ringkasan Bab</h3>
      <ol class="chapters">
        ${i.chapters.map((t,e)=>`<li><span class="ch-n">${String(e+1).padStart(2,"0")}</span><div><h4>${oe(t.title)}</h4><p>${oe(t.summary)}</p><p class="take"><b>Inti:</b> ${oe(t.takeaway)}</p></div></li>`).join("")}
      </ol>
    </div>
  </div>`}function G0(i,t){const e=["Semua","Terbuka",...Array.from(new Set(In.map(n=>n.category)))];return`<div class="vault">
    <header class="vault-head">
      <button class="round-btn" aria-label="Kembali" data-vault-back><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
      <div class="vault-title"><small>ARSIP BUKU MALAM TERKUTUK</small><h1>Pustaka Angka</h1></div>
      <div class="vault-count"><b>${i.length}</b>/${In.length}</div>
    </header>
    <div class="vault-prog"><i style="width:${i.length/In.length*100}%"></i></div>
    ${t.length?`<div class="vault-fresh"><span><b>Buku baru tiba!</b> ${t.length} buku masuk ke Pustaka Angka.</span></div>`:i.length===0?'<div class="vault-fresh"><span>Selesaikan petualangan untuk membuka 2–3 buku. Setiap petualangan yang berakhir tetap memberimu 1 buku.</span></div>':""}
    <label class="search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input placeholder="Cari judul atau penulis…" data-vault-q /></label>
    <div class="chips">${e.map((n,a)=>`<button class="chip${a===0?" on":""}" data-cat="${oe(n)}">${oe(n)}</button>`).join("")}</div>
    <div class="shelf" data-shelf></div>
  </div>`}function W0(i,t,e,n){const a=In.filter(s=>{const r=i.includes(s.id);if(e==="Terbuka"&&!r||e!=="Semua"&&e!=="Terbuka"&&s.category!==e)return!1;if(n){const o=n.toLowerCase();return r&&(s.title+" "+s.author+" "+s.category).toLowerCase().includes(o)}return!0}).sort((s,r)=>Number(i.includes(r.id))-Number(i.includes(s.id))||Number(t.includes(r.id))-Number(t.includes(s.id))||s.id-r.id);return a.length?a.map(s=>{const r=i.includes(s.id);return`<button class="slot${t.includes(s.id)?" fresh":""}" ${r?"":"disabled"} data-book="${s.id}" aria-label="${r?oe(s.title):"Buku terkunci"}">${Pu(s,!r)}${t.includes(s.id)?'<span class="new">BARU</span>':""}</button>`}).join(""):'<p class="empty">Tidak ada buku yang cocok.</p>'}const Jt=document.getElementById("ui"),X0=document.getElementById("gl"),ge=new R0(X0),Re=new C0;let Te=Tu(),un=B0(),rl=[],An=!1;try{An=localStorage.getItem("angka-muted")==="1"}catch{}Re.setMuted(An);let ze="title",Le="adaptif",ie=null,Fs=0,Wn=!1,xe=0,Ca=0,Pa=3,ti=0,Os=0,Mi=0,ka=3,Pn=!1,jn=60,js=0,La=!1,Bs=!1,qs=!1,Ji=!1,Zn=new Set,zs=0,di=new Set,fi=0,Cc=performance.now(),Io="title",Do="Semua",ku="";const Rs=10,Fr={adaptif:{name:"Pelarian Adaptif",desc:"10 batu rune + Penjaga Gerbang"},kilat:{name:"Ritual Kilat 60d",desc:"60 detik kombo cepat"},santai:{name:"Latihan Santai",desc:"Tanpa nyawa & tanpa timer"}},Dn={mute:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9l5 6M21 9l-5 6"/></svg>',sound:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>',heart:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.4 1 4.1 2.2h3C14.2 6 15.6 5 17.6 5 21 5 23.1 8.4 21.6 11.8 19.5 16.4 12 21 12 21z"/></svg>'};function ol(){return Math.min(1,Math.max(Te.fastStreak/3,Te.correctStreak/4))}function Ma(){ze="title",ge.titleView=!0,ge.mood="happy",Jt.innerHTML='<div class="title"><div class="title-top"><span class="brand-chip"><i></i>SEMUAIDE GITHUB</span><div class="top-btns"><button class="round-btn" data-mute aria-label="Suara">'+(An?Dn.mute:Dn.sound)+'</button><button class="round-btn" data-vault aria-label="Pustaka Angka">'+Dn.book+'</button></div></div><div class="title-hero"><p class="eyebrow">HOROR MATEMATIKA ADAPTIF 3D</p><h1>Pelarian<br><em>Angka</em> 3D</h1><p class="tagline">Lompat di antara batu rune terkutuk, usir Grimoire Mimik dengan petir arkana, dan naik level sesuai kemampuanmu!</p></div><div class="title-bottom"><div class="level-card"><div class="lc-badge"><small>LEVEL ADAPTIF</small><b>'+Te.level+'</b></div><div class="lc-info"><b>'+oe(Xs[Te.level])+"</b><span>Level tertinggi: "+Te.bestLevel+" · "+Te.totalCorrect+' jawaban benar</span><i class="bar"><b style="width:'+Math.round(ol()*100)+'%"></b></i></div></div><div class="modes">'+Object.keys(Fr).map((i,t)=>'<button class="mode'+(Le===i?" on":"")+'" data-mode="'+i+'"><span class="ico">'+["🕯️","⚡","🌙"][t]+"</span><b>"+Fr[i].name+"</b><small>"+Fr[i].desc+"</small></button>").join("")+'</div><div class="cta-row"><button class="btn primary" id="t-start">Mulai Pelarian</button><button class="btn ghost" data-vault>Pustaka <span class="cnt">'+un.length+"/"+In.length+'</span></button></div><p class="hint">Ketuk batu jawaban · Tiap ronde membuka buku</p></div></div>'}function Lu(){if(Le!=="adaptif")return"";let i='<div class="hearts">';for(let t=0;t<3;t++)i+='<span class="'+(t<Pa?"on":"")+'">'+Dn.heart+"</span>";return La&&(i+='<span class="shield" title="Perisai Hati">🛡️</span>'),i+"</div>"}function Iu(){if(Le==="adaptif"){let i="";for(let t=0;t<Rs;t++)i+='<i class="'+(t<Mi?"on":"")+'"></i>';return'<div class="islands"><div class="isl-dots">'+i+'<span class="gate-ico'+(Pn?" on":"")+'">🏰</span></div><small>'+(Pn?"Penjaga Gerbang · "+ka+" hati":"Batu "+Math.min(Mi+1,Rs)+"/"+Rs)+"</small></div>"}return Le==="kilat"?'<div class="timer"><b data-time>'+Math.ceil(jn)+'</b><small>detik</small><i class="bar"><b data-timebar style="width:'+jn/60*100+'%"></b></i></div>':'<div class="calm"><b>'+ti+"</b><small>benar · santai</small></div>"}function j0(){ze="play",Jt.innerHTML='<div class="hud"><div class="hud-top"><span class="brand-chip small"><i></i>SEMUAIDE GITHUB</span><div class="hud-btns"><button class="round-btn" data-mute aria-label="Suara">'+(An?Dn.mute:Dn.sound)+'</button><button class="round-btn" data-pause aria-label="Jeda">'+Dn.pause+'</button></div></div><div class="hud-row"><div class="adapt"><div class="adapt-badge"><small>LEVEL ADAPTIF</small><b data-level>'+Te.level+'</b></div><div class="adapt-info"><b data-levelname>'+oe(Xs[Te.level])+'</b><i class="bar"><b data-mastery style="width:'+Math.round(ol()*100)+'%"></b></i></div></div><div class="combo'+(xe>=2?" show":"")+'" data-combo>KOMBO x'+xe+'</div></div><div class="hud-row2"><div data-hearts>'+Lu()+"</div><div data-progress>"+Iu()+'</div><div class="score">⭐ <b data-score>'+js+'</b></div></div><div class="toast" data-toast></div><div class="power" data-power></div><div class="qcard" data-qcard></div><div class="hintbar hidden" data-hint></div><div class="answers" data-answers></div>'+(Le==="santai"?'<button class="btn ghost finish" data-finish>Selesai Latihan</button>':"")+"</div>",ia()}function ia(){if(!ie)return;const i=Jt.querySelector("[data-qcard]");i&&(i.innerHTML="<small>"+oe(P0[ie.skill])+(ie.sub?" · "+oe(ie.sub):"")+(Pn?" · 👑 Penjaga Gerbang":"")+'</small><b class="prompt'+(ie.prompt.length>22?" long":"")+'">'+oe(ie.prompt)+"</b>",i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop"));const t=Jt.querySelector("[data-answers]");t&&(t.classList.toggle("numpad",Ia),Ia&&!ie.answerText.includes("/")?t.innerHTML='<div class="typed" data-typed>'+(en||"?")+'</div><div class="pad">'+[1,2,3,4,5,6,7,8,9].map(n=>'<button class="key" data-key="'+n+'">'+n+"</button>").join("")+'<button class="key alt" data-key="del">⌫</button><button class="key" data-key="0">0</button><button class="key ok" data-key="ok">✓</button></div><button class="toggle-pad" data-toggle-pad>Pakai batu jawaban</button>':t.innerHTML='<div class="stones">'+ie.choices.map((n,a)=>'<button class="stone s'+a+(Zn.has(n)?" off":"")+(qs&&n!==ie.answerText&&!Zn.has(n)&&q0(n)?" dim":"")+'" data-choice="'+oe(n)+'"'+(Zn.has(n)?" disabled":"")+"><span>"+oe(n)+"</span></button>").join("")+"</div>"+(ie.answerText.includes("/")?"":'<button class="toggle-pad" data-toggle-pad>Pakai papan angka</button>'));const e=Jt.querySelector("[data-hint]");e&&(Ji&&ie?(e.classList.remove("hidden"),e.innerHTML=Du(ie.hint)):e.classList.add("hidden"))}let Uo="";function q0(i){return i===Uo}let Ia=!1,en="";function Ms(i,t,e=0){let n='<span class="dotgroup '+t+'">';for(let a=0;a<i;a++)n+='<i class="'+(a>=i-e?"x":"")+'"></i>';return n+"</span>"}function Du(i){let t="";if(i.kind==="dots"&&i.a!==void 0&&i.b!==void 0)t='<div class="hv">'+Ms(i.a,"ga")+"<em>+</em>"+Ms(i.b,"gb")+"</div>";else if(i.kind==="takeaway"&&i.a!==void 0&&i.b!==void 0)t='<div class="hv">'+Ms(Math.min(i.a,20),"ga",Math.min(i.b,i.a))+"</div>";else if(i.kind==="groups"&&i.groups&&i.each){const e=Math.min(i.groups,9),n=Math.min(i.each,9);t='<div class="hv groups">'+Array.from({length:e},()=>Ms(n,"gb")).join("")+"</div>"}else if(i.kind==="sequence"&&i.seq)t='<div class="hv seq">'+i.seq.map((e,n)=>'<span class="'+(n===i.seq.length-1?"ans":"")+'">'+e+"</span>").join("<em>→</em>")+"</div>";else if(i.kind==="fraction"&&i.parts){const e=Math.min(i.parts,12);t='<div class="hv frac">'+Array.from({length:e},(n,a)=>'<i class="'+(a<(i.filled||0)?"on":"")+'"></i>').join("")+"</div>"}else i.kind==="balance"&&(t='<div class="hv balance"><span>⚖️</span><i></i></div>');return'<div class="hint-inner"><span class="hint-tag">💡 PETUNJUK</span><p>'+oe(i.text)+"</p>"+t+"</div>"}function Cs(){const i=Jt.querySelector("[data-level]");i&&(i.textContent=String(Te.level));const t=Jt.querySelector("[data-levelname]");t&&(t.textContent=Xs[Te.level]);const e=Jt.querySelector("[data-mastery]");e&&(e.style.width=Math.round(ol()*100)+"%");const n=Jt.querySelector("[data-combo]");n&&(n.textContent="KOMBO x"+xe,n.classList.toggle("show",xe>=2));const a=Jt.querySelector("[data-hearts]");a&&(a.innerHTML=Lu());const s=Jt.querySelector("[data-progress]");s&&(s.innerHTML=Iu());const r=Jt.querySelector("[data-score]");r&&(r.textContent=String(js))}let Pc=0;function qn(i,t="",e=1800){const n=Jt.querySelector("[data-toast]");n&&(n.className="toast show "+t,n.innerHTML=i,window.clearTimeout(Pc),Pc=window.setTimeout(()=>n.classList.remove("show"),e))}function Y0(i,t=""){var n;const e=document.createElement("div");e.className="float "+t,e.textContent=i,(n=Jt.querySelector(".hud"))==null||n.appendChild(e),window.setTimeout(()=>e.remove(),1100)}function No(i){Le=i,ge.titleView=!1,xe=0,Ca=0,Pa=3,ti=0,Os=0,Mi=0,ka=3,Pn=!1,jn=60,js=0,La=!1,Bs=!1,qs=!1,Ji=!1,Zn=new Set,zs=0,di=new Set,Wn=!1,en="",ge.setPets(0),fi=0,ge.placeExplorer(0),ge.hideGate(),ge.snapCamera(!1),ge.placeSlime(),ge.mood="happy",Fo(),j0()}function Fo(){if(ie=F0(Te.level),Fs=performance.now(),Zn=new Set,zs=0,en="",Uo="",qs&&ie){const i=ie.choices.filter(t=>t!==ie.answerText);Uo=i[Math.floor(Math.random()*i.length)]||""}ia()}function K0(){xe>=3&&fi<1&&(fi=1,ge.setPets(1),qn("<b>Teman baru!</b> Gagak Lentera ikut terbang 🐦‍⬛","pet"),Re.power()),xe>=6&&fi<2&&(fi=2,ge.setPets(2),qn("<b>Teman baru!</b> Kelelawar Malam ikut terbang 🦇","pet"),Re.power()),xe>=9&&fi<3&&(fi=3,ge.setPets(3),qn("<b>Teman baru!</b> Roh Kunang ikut melayang 👻","pet"),Re.power()),xe>=4&&!di.has("star")&&(di.add("star"),Bs=!0,Or("⭐ Bintang Ganda aktif!")),xe>=6&&!di.has("shield")&&Le==="adaptif"&&(di.add("shield"),La=!0,Or("🛡️ Perisai Hati aktif!")),xe>=8&&!di.has("hint")&&(di.add("hint"),qs=!0,Or("💡 Petunjuk Kilat aktif!"))}function Or(i){const t=Jt.querySelector("[data-power]");t&&(t.textContent=i,t.classList.add("show"),Re.power(),window.setTimeout(()=>t.classList.remove("show"),2e3))}function Da(i){if(Wn||ze!=="play"||!ie||Zn.has(i))return;const t=performance.now()-Fs,e=i===ie.answerText;Os++;const n=D0(Te,ie,e,t);if(e){Wn=!0,ti++,xe++,Ca=Math.max(Ca,xe),Te.bestCombo=Math.max(Te.bestCombo,xe),sl(Te),js+=(10+Math.min(xe,10)*2)*(Bs?2:1),Ji=!1,Re.jump(xe),xe>=3&&Re.chime(xe),ge.mood="cheer",Pn?ge.hitBoss():ge.hitSlime(),ge.startJump(xe>0&&xe%5===0),Y0(xe>=2?"KOMBO x"+xe+"!":"Hebat!",xe>=5?"big":"");const a=Jt.querySelector('[data-choice="'+kc(i)+'"]');a==null||a.classList.add("good"),K0(),n.outcome==="up"&&window.setTimeout(()=>{qn("<b>Level Naik!</b> Level "+n.level+" · "+oe(Xs[n.level]),"up",2200),Re.levelUp()},350),Le==="adaptif"&&(Pn?ka--:(Mi++,Mi>=Rs&&(Pn=!0,ge.setBoss(!0,ge.index+2),Re.gateBell(),window.setTimeout(()=>qn("<b>Penjaga Gerbang muncul!</b> Jawab 3 soal untuk membuka gerbang 🏰","boss",2400),500)))),Cs();const s=Le==="adaptif"&&Pn&&ka<=0;window.setTimeout(()=>{if(Wn=!1,ge.mood="happy",s){Ua(!0);return}ze==="play"&&(Fo(),Cs())},720)}else{zs++,xe=0,Bs=!1,Re.boop(),ge.shake=.25;const a=Jt.querySelector('[data-choice="'+kc(i)+'"]')||Jt.querySelector("[data-typed]");a==null||a.classList.add("bad"),window.setTimeout(()=>a==null?void 0:a.classList.remove("bad"),500),Zn.add(i),Ji=!0;let s=!1;if(Le==="adaptif"&&(La?(La=!1,qn("<b>Perisai Hati</b> melindungimu! 🛡️","pet")):(Pa--,s=!0)),n.outcome==="down"?qn("<b>Santai saja!</b> Turun ke Level "+n.level+" · "+oe(n.reason),"down",2200):n.showHint&&!s&&qn(oe(n.reason||"Hampir! Lihat petunjuknya:"),"down",1500),Cs(),Le==="adaptif"&&Pa<=0){Wn=!0,window.setTimeout(()=>Ua(!1),900),ia();return}if(zs>=2){Wn=!0;const r=Jt.querySelector("[data-hint]");r&&ie&&(r.classList.remove("hidden"),r.innerHTML=Du(ie.hint)+'<p class="reveal">Jawabannya <b>'+oe(ie.answerText)+"</b>. "+oe(ie.explain)+"</p>"),window.setTimeout(()=>{Wn=!1,ze==="play"&&(Ji=!1,Fo())},2600),J0();return}ia(),Fs=performance.now()}}function J0(){const i=Jt.querySelector("[data-hint]"),t=i==null?void 0:i.innerHTML;ia();const e=Jt.querySelector("[data-hint]");e&&t&&(e.classList.remove("hidden"),e.innerHTML=t)}function kc(i){return i.replace(/["\\]/g,"\\$&")}function Z0(i){const t=i?ti>=12||Ca>=8?3:2:1,e=z0(un,t);return e.length&&(un=[...un,...e.map(n=>n.id)],Cu(un),rl=e.map(n=>n.id)),e}function Ua(i){Wn=!0,ze="result";const t=Z0(i);i?Re.fanfare():Re.boop(),ge.mood=i?"cheer":"happy";const e=Os?Math.round(ti/Os*100):0,n=i?Le==="adaptif"?"Kutukan Terpecahkan!":Le==="kilat"?"Waktu Habis!":"Latihan Selesai!":"Malam Belum Berakhir!",a=i?"Kamu berhasil kabur dari Malam Terkutuk!":"Kegelapan belum menang. Setiap percobaan membuatmu makin pintar — ini buku hadiah untukmu!",s=!i||t.length<=1;Jt.innerHTML='<div class="overlay"><div class="card-panel result"><p class="eyebrow2">'+(i?"PETUALANGAN SELESAI":"RONDE BERAKHIR")+"</p><h2>"+n+'</h2><p class="sub">'+a+'</p><div class="stats-grid"><div><small>Benar</small><b>'+ti+"</b></div><div><small>Akurasi</small><b>"+e+"%</b></div><div><small>Kombo terbaik</small><b>x"+Ca+"</b></div><div><small>Level Adaptif</small><b>"+Te.level+'</b></div></div><p class="award-title">'+(t.length?s&&!i?"📚 Buku penghibur untukmu":"📚 "+t.length+" buku baru terbuka!":"Semua 18 buku sudah kamu kumpulkan!")+'</p><div class="award">'+t.map(r=>'<button data-book="'+r.id+'"><div class="cover"><img class="cover-img" src="/petualangan-angka/covers/'+String(r.id).padStart(2,"0")+'.jpg" alt="Sampul '+oe(r.title)+'"></div><b>'+oe(r.title)+'</b><span class="tap">Ketuk untuk membaca</span></button>').join("")+'</div><div class="stack"><button class="btn primary" data-again>Main Lagi</button><div class="row"><button class="btn ghost" data-vault>Pustaka Angka</button><button class="btn ghost" data-home>Beranda</button></div></div></div><div class="reader-slot" data-reader-slot></div></div>'}function Uu(i){Io=i,ze="vault",Jt.innerHTML=G0(un,rl)+'<div class="reader-slot" data-reader-slot></div>',ll()}function ll(){const i=Jt.querySelector("[data-shelf]");i&&(i.innerHTML=W0(un,rl,Do,ku))}function $0(i){const t=In.find(n=>n.id===i);if(!t||!un.includes(i))return;const e=Jt.querySelector("[data-reader-slot]");e&&(e.innerHTML=V0(t))}function Q0(){ze="pause";const i=document.createElement("div");i.className="overlay",i.setAttribute("data-pause-overlay",""),i.innerHTML='<div class="card-panel"><p class="eyebrow2">JEDA</p><h2>Istirahat sebentar</h2><div class="stack pause-list"><button class="btn primary" data-resume>Lanjutkan</button><button class="btn ghost" data-home>Kembali ke Beranda</button></div></div>',Jt.appendChild(i)}Jt.addEventListener("click",i=>{var e;const t=i.target.closest("button, [data-close-reader]");if(Re.unlock(),!!t){if(t.hasAttribute("data-close-reader")){if(i.target===t||i.target.closest(".reader-x")){const n=Jt.querySelector("[data-reader-slot]");n&&(n.innerHTML="")}return}if(t.hasAttribute("data-mute")){An=!An,Re.setMuted(An);try{localStorage.setItem("angka-muted",An?"1":"0")}catch{}t.innerHTML=An?Dn.mute:Dn.sound;return}if(t.dataset.mode){Le=t.dataset.mode,Re.tap(),Ma();return}if(t.id==="t-start"){Re.tap(),No(Le);return}if(t.hasAttribute("data-vault")){Re.tap(),Uu(ze==="vault"?Io:ze);return}if(t.hasAttribute("data-vault-back")){Re.tap(),Ma();return}if(t.dataset.cat){Do=t.dataset.cat,Jt.querySelectorAll("[data-cat]").forEach(n=>n.classList.toggle("on",n.dataset.cat===Do)),ll();return}if(t.dataset.book){$0(Number(t.dataset.book));return}if(t.dataset.choice!==void 0){Da(t.dataset.choice);return}if(t.hasAttribute("data-toggle-pad")){Ia=!Ia,en="",ia();return}if(t.dataset.key){const n=t.dataset.key;if(n==="del")en=en.slice(0,-1);else if(n==="ok"){if(en){const s=en;en="",Da(String(Number(s)))}return}else en.length<4&&(en+=n);const a=Jt.querySelector("[data-typed]");a&&(a.textContent=en||"?"),Re.tap();return}if(t.hasAttribute("data-pause")){Q0();return}if(t.hasAttribute("data-resume")){(e=Jt.querySelector("[data-pause-overlay]"))==null||e.remove(),ze="play",Fs=performance.now();return}if(t.hasAttribute("data-finish")){Ua(ti>=6);return}if(t.hasAttribute("data-again")){No(Le);return}if(t.hasAttribute("data-home")){Ma();return}}});Jt.addEventListener("input",i=>{const t=i.target;t.hasAttribute("data-vault-q")&&(ku=t.value,ll())});window.addEventListener("keydown",i=>{if(ze!=="play"||!ie)return;const t=Number(i.key);if(i.key>="1"&&i.key<="4"&&!Ia){const e=ie.choices[t-1];e&&Da(e)}});function Nu(i){const t=Math.min(.05,(i-Cc)/1e3);if(Cc=i,ze==="play"&&Le==="kilat"){jn-=t;const e=Jt.querySelector("[data-time]");e&&(e.textContent=String(Math.max(0,Math.ceil(jn))));const n=Jt.querySelector("[data-timebar]");n&&(n.style.width=Math.max(0,jn/60*100)+"%"),jn<=0&&(jn=0,Ua(ti>=8))}ge.update(t,ze==="title"||ze==="vault"),requestAnimationFrame(Nu)}ge.hideGate();window.__angkaWorld=ge;ge.snapCamera(!0);Ma();requestAnimationFrame(Nu);window.__angka={get screen(){return ze},get mode(){return Le},get question(){return ie},get mastery(){return Te},get combo(){return xe},get hearts(){return Pa},get islands(){return Mi},get bossHp(){return ka},get inBoss(){return Pn},get unlocked(){return un},get pets(){return ge.petCount},get hintShown(){return Ji},start:i=>No(i),setLevel:i=>{Te.level=i,sl(Te)},answerCorrect:()=>{ie&&Da(ie.answerText)},answerWrong:()=>{if(ie){const i=ie.choices.find(t=>t!==ie.answerText&&!Zn.has(t));i&&Da(i)}},setIslands:i=>{Mi=i,Cs()},endRun:i=>Ua(i),openVault:()=>Uu("title"),unlockAll:()=>{un=In.map(i=>i.id),Cu(un)},resetMastery:()=>{localStorage.removeItem("angka-mastery-v1"),Te=Tu()}};
