(()=>{var _a=(i="")=>/\/[^/]+-lab\//.test(i);var qc=_a(location.pathname);if(qc)for(let i of["getItem","setItem","removeItem"]){let t=Storage.prototype[i];Storage.prototype[i]=function(e,...n){return t.call(this,`lab:${e}`,...n)}}var Qo="160",ci={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},hi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yc=0,ya=1,$c=2;var Jl=1,Zc=2,En=3,Vn=0,Ge=1,on=2;var Bn=0,Ii=1,va=2,Ma=3,ba=4,Jc=5,ti=100,Kc=101,jc=102,Sa=103,Ea=104,Qc=200,th=201,eh=202,nh=203,go=204,xo=205,ih=206,sh=207,rh=208,oh=209,ah=210,lh=211,ch=212,hh=213,uh=214,dh=0,fh=1,ph=2,Vs=3,mh=4,gh=5,xh=6,_h=7,Kl=0,yh=1,vh=2,kn=0,Mh=1,bh=2,Sh=3,ta=4,Eh=5,wh=6;var jl=300,Ni=301,Oi=302,_o=303,yo=304,yr=306,rs=1e3,an=1001,vo=1002,He=1003,wa=1004;var Fr=1005;var je=1006,Th=1007;var os=1008;var Hn=1009,Ah=1010,Rh=1011,ea=1012,Ql=1013,Fn=1014,zn=1015,as=1016,tc=1017,ec=1018,ni=1020,Ch=1021,ln=1023,Ph=1024,Lh=1025,ii=1026,Fi=1027,Ih=1028,nc=1029,Dh=1030,ic=1031,sc=1033,zr=33776,Br=33777,kr=33778,Hr=33779,Ta=35840,Aa=35841,Ra=35842,Ca=35843,rc=36196,Pa=37492,La=37496,Ia=37808,Da=37809,Ua=37810,Na=37811,Oa=37812,Fa=37813,za=37814,Ba=37815,ka=37816,Ha=37817,Va=37818,Ga=37819,Wa=37820,Xa=37821,Vr=36492,qa=36494,Ya=36495,Uh=36283,$a=36284,Za=36285,Ja=36286;var Gs=2300,Ws=2301,Gr=2302,Ka=2400,ja=2401,Qa=2402;var oc=3e3,si=3001,Nh=3200,Oh=3201,ac=0,Fh=1,Qe="",ye="srgb",An="srgb-linear",na="display-p3",vr="display-p3-linear",Xs="linear",de="srgb",qs="rec709",Ys="p3";var di=7680;var tl=519,zh=512,Bh=513,kh=514,lc=515,Hh=516,Vh=517,Gh=518,Wh=519,el=35044;var nl="300 es",Mo=1035,wn=2e3,$s=2001,dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],il=1234567,es=Math.PI/180,ls=180/Math.PI;function Hi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function ia(i,t){return(i%t+t)%t}function Xh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function qh(i,t,e){return i!==t?(e-i)/(t-i):0}function ns(i,t,e){return(1-e)*i+e*t}function Yh(i,t,e,n){return ns(i,t,1-Math.exp(-e*n))}function $h(i,t=1){return t-Math.abs(ia(i,t*2)-t)}function Zh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Jh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Kh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function jh(i,t){return i+Math.random()*(t-i)}function Qh(i){return i*(.5-Math.random())}function tu(i){i!==void 0&&(il=i);let t=il+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function eu(i){return i*es}function nu(i){return i*ls}function bo(i){return(i&i-1)===0&&i!==0}function iu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zs(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function su(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+n)/2),l=o((t+n)/2),f=r((t-n)/2),p=o((t-n)/2),m=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*l,c*f,c*p,a*h);break;case"YZY":i.set(c*p,a*l,c*f,a*h);break;case"ZXZ":i.set(c*f,c*p,a*l,a*h);break;case"XZX":i.set(a*l,c*x,c*m,a*h);break;case"YXY":i.set(c*m,a*l,c*x,a*h);break;case"ZYZ":i.set(c*x,c*m,a*l,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ri(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var cc={DEG2RAD:es,RAD2DEG:ls,generateUUID:Hi,clamp:Ie,euclideanModulo:ia,mapLinear:Xh,inverseLerp:qh,lerp:ns,damp:Yh,pingpong:$h,smoothstep:Zh,smootherstep:Jh,randInt:Kh,randFloat:jh,randFloatSpread:Qh,seededRandom:tu,degToRad:eu,radToDeg:nu,isPowerOfTwo:bo,ceilPowerOfTwo:iu,floorPowerOfTwo:Zs,setQuaternionFromProperEuler:su,normalize:Be,denormalize:Ri},Wt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class i{constructor(t,e,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],l=n[4],f=n[7],p=n[2],m=n[5],x=n[8],g=s[0],u=s[3],d=s[6],A=s[1],b=s[4],E=s[7],L=s[2],I=s[5],C=s[8];return r[0]=o*g+a*A+c*L,r[3]=o*u+a*b+c*I,r[6]=o*d+a*E+c*C,r[1]=h*g+l*A+f*L,r[4]=h*u+l*b+f*I,r[7]=h*d+l*E+f*C,r[2]=p*g+m*A+x*L,r[5]=p*u+m*b+x*I,r[8]=p*d+m*E+x*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8];return e*o*l-e*a*h-n*r*l+n*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],f=l*o-a*h,p=a*c-l*r,m=h*r-o*c,x=e*f+n*p+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=f*g,t[1]=(s*h-l*n)*g,t[2]=(a*n-s*o)*g,t[3]=p*g,t[4]=(l*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=m*g,t[7]=(n*c-h*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wr.makeScale(t,e)),this}rotate(t){return this.premultiply(Wr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wr=new ie;function hc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ru(){let i=Js("canvas");return i.style.display="block",i}var sl={};function is(i){i in sl||(sl[i]=!0,console.warn(i))}var rl=new ie().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ol=new ie().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_s={[An]:{transfer:Xs,primaries:qs,toReference:i=>i,fromReference:i=>i},[ye]:{transfer:de,primaries:qs,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[vr]:{transfer:Xs,primaries:Ys,toReference:i=>i.applyMatrix3(ol),fromReference:i=>i.applyMatrix3(rl)},[na]:{transfer:de,primaries:Ys,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ol),fromReference:i=>i.applyMatrix3(rl).convertLinearToSRGB()}},ou=new Set([An,vr]),he={enabled:!0,_workingColorSpace:An,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!ou.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=_s[t].toReference,s=_s[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return _s[i].primaries},getTransfer:function(i){return i===Qe?Xs:_s[i].transfer}};function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fi,Ks=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fi===void 0&&(fi=Js("canvas")),fi.width=t.width,fi.height=t.height;let n=fi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=fi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Js("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},au=0,js=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=Hi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qr(s[o].image)):r.push(qr(s[o]))}else r=qr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ks.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lu=0,tn=class i extends dn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=an,s=an,r=je,o=os,a=ln,c=Hn,h=i.DEFAULT_ANISOTROPY,l=Qe){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=Hi(),this.name="",this.source=new js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof l=="string"?this.colorSpace=l:(is("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=l===si?ye:Qe),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rs:t.x=t.x-Math.floor(t.x);break;case an:t.x=t.x<0?0:1;break;case vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rs:t.y=t.y-Math.floor(t.y);break;case an:t.y=t.y<0?0:1;break;case vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return is("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ye?si:oc}set encoding(t){is("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===si?ye:Qe}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=jl;tn.DEFAULT_ANISOTROPY=1;var pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],l=c[4],f=c[8],p=c[1],m=c[5],x=c[9],g=c[2],u=c[6],d=c[10];if(Math.abs(l-p)<.01&&Math.abs(f-g)<.01&&Math.abs(x-u)<.01){if(Math.abs(l+p)<.1&&Math.abs(f+g)<.1&&Math.abs(x+u)<.1&&Math.abs(h+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,E=(m+1)/2,L=(d+1)/2,I=(l+p)/4,C=(f+g)/4,G=(x+u)/4;return b>E&&b>L?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=I/n,r=C/n):E>L?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=I/s,r=G/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=C/r,s=G/r),this.set(n,s,r,e),this}let A=Math.sqrt((u-x)*(u-x)+(f-g)*(f-g)+(p-l)*(p-l));return Math.abs(A)<.001&&(A=1),this.x=(u-x)/A,this.y=(f-g)/A,this.z=(p-l)/A,this.w=Math.acos((h+m+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},So=class extends dn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(is("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===si?ye:Qe),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new js(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends So{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qs=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Eo=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],l=n[s+2],f=n[s+3],p=r[o+0],m=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=l,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=m,t[e+2]=x,t[e+3]=g;return}if(f!==g||c!==p||h!==m||l!==x){let u=1-a,d=c*p+h*m+l*x+f*g,A=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let L=Math.sqrt(b),I=Math.atan2(L,d*A);u=Math.sin(u*I)/L,a=Math.sin(a*I)/L}let E=a*A;if(c=c*u+p*E,h=h*u+m*E,l=l*u+x*E,f=f*u+g*E,u===1-a){let L=1/Math.sqrt(c*c+h*h+l*l+f*f);c*=L,h*=L,l*=L,f*=L}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],l=n[s+3],f=r[o],p=r[o+1],m=r[o+2],x=r[o+3];return t[e]=a*x+l*f+c*m-h*p,t[e+1]=c*x+l*p+h*f-a*m,t[e+2]=h*x+l*m+a*p-c*f,t[e+3]=l*x-a*f-c*p-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),l=a(s/2),f=a(r/2),p=c(n/2),m=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=p*l*f+h*m*x,this._y=h*m*f-p*l*x,this._z=h*l*x+p*m*f,this._w=h*l*f-p*m*x;break;case"YXZ":this._x=p*l*f+h*m*x,this._y=h*m*f-p*l*x,this._z=h*l*x-p*m*f,this._w=h*l*f+p*m*x;break;case"ZXY":this._x=p*l*f-h*m*x,this._y=h*m*f+p*l*x,this._z=h*l*x+p*m*f,this._w=h*l*f-p*m*x;break;case"ZYX":this._x=p*l*f-h*m*x,this._y=h*m*f+p*l*x,this._z=h*l*x-p*m*f,this._w=h*l*f+p*m*x;break;case"YZX":this._x=p*l*f+h*m*x,this._y=h*m*f+p*l*x,this._z=h*l*x-p*m*f,this._w=h*l*f-p*m*x;break;case"XZY":this._x=p*l*f-h*m*x,this._y=h*m*f-p*l*x,this._z=h*l*x+p*m*f,this._w=h*l*f+p*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],l=e[6],f=e[10],p=n+a+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(l-c)*m,this._y=(r-h)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(l-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+h)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-h)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+l)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+h)/m,this._y=(c+l)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,l=e._w;return this._x=n*l+o*a+s*h-r*c,this._y=s*l+o*c+r*a-n*h,this._z=r*l+o*h+n*c-s*a,this._w=o*l-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,a),f=Math.sin((1-e)*l)/h,p=Math.sin(e*l)/h;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(al.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(al.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),l=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*h+o*f-a*l,this.y=n+c*l+a*h-r*f,this.z=s+c*f+r*l-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yr.copy(this).projectOnVector(t),this.sub(Yr)}reflect(t){return this.sub(Yr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yr=new B,al=new cn,Cn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,en):en.fromBufferAttribute(r,o),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ys.copy(n.boundingBox)),ys.applyMatrix4(t.matrixWorld),this.union(ys)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ji),vs.subVectors(this.max,Ji),pi.subVectors(t.a,Ji),mi.subVectors(t.b,Ji),gi.subVectors(t.c,Ji),In.subVectors(mi,pi),Dn.subVectors(gi,mi),Zn.subVectors(pi,gi);let e=[0,-In.z,In.y,0,-Dn.z,Dn.y,0,-Zn.z,Zn.y,In.z,0,-In.x,Dn.z,0,-Dn.x,Zn.z,0,-Zn.x,-In.y,In.x,0,-Dn.y,Dn.x,0,-Zn.y,Zn.x,0];return!$r(e,pi,mi,gi,vs)||(e=[1,0,0,0,1,0,0,0,1],!$r(e,pi,mi,gi,vs))?!1:(Ms.crossVectors(In,Dn),e=[Ms.x,Ms.y,Ms.z],$r(e,pi,mi,gi,vs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},yn=[new B,new B,new B,new B,new B,new B,new B,new B],en=new B,ys=new Cn,pi=new B,mi=new B,gi=new B,In=new B,Dn=new B,Zn=new B,Ji=new B,vs=new B,Ms=new B,Jn=new B;function $r(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Jn.fromArray(i,r);let a=s.x*Math.abs(Jn.x)+s.y*Math.abs(Jn.y)+s.z*Math.abs(Jn.z),c=t.dot(Jn),h=e.dot(Jn),l=n.dot(Jn);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}var cu=new Cn,Ki=new B,Zr=new B,zi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ki.subVectors(t,this.center);let e=Ki.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ki,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ki.copy(t.center).add(Zr)),this.expandByPoint(Ki.copy(t.center).sub(Zr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},vn=new B,Jr=new B,bs=new B,Un=new B,Kr=new B,Ss=new B,jr=new B,ri=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vn.copy(this.origin).addScaledVector(this.direction,e),vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jr.copy(t).add(e).multiplyScalar(.5),bs.copy(e).sub(t).normalize(),Un.copy(this.origin).sub(Jr);let r=t.distanceTo(e)*.5,o=-this.direction.dot(bs),a=Un.dot(this.direction),c=-Un.dot(bs),h=Un.lengthSq(),l=Math.abs(1-o*o),f,p,m,x;if(l>0)if(f=o*c-a,p=o*a-c,x=r*l,f>=0)if(p>=-x)if(p<=x){let g=1/l;f*=g,p*=g,m=f*(f+o*p+2*a)+p*(o*f+p+2*c)+h}else p=r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*c)+h;else p=-r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*c)+h;else p<=-x?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+p*(p+2*c)+h):p<=x?(f=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+h):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+p*(p+2*c)+h);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Jr).addScaledVector(bs,p),m}intersectSphere(t,e){vn.subVectors(t.center,this.origin);let n=vn.dot(this.direction),s=vn.dot(vn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,h=1/this.direction.x,l=1/this.direction.y,f=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),l>=0?(r=(t.min.y-p.y)*l,o=(t.max.y-p.y)*l):(r=(t.max.y-p.y)*l,o=(t.min.y-p.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vn)!==null}intersectTriangle(t,e,n,s,r){Kr.subVectors(e,t),Ss.subVectors(n,t),jr.crossVectors(Kr,Ss);let o=this.direction.dot(jr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Un.subVectors(this.origin,t);let c=a*this.direction.dot(Ss.crossVectors(Un,Ss));if(c<0)return null;let h=a*this.direction.dot(Kr.cross(Un));if(h<0||c+h>o)return null;let l=-a*Un.dot(jr);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class i{constructor(t,e,n,s,r,o,a,c,h,l,f,p,m,x,g,u){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,l,f,p,m,x,g,u)}set(t,e,n,s,r,o,a,c,h,l,f,p,m,x,g,u){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=h,d[6]=l,d[10]=f,d[14]=p,d[3]=m,d[7]=x,d[11]=g,d[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/xi.setFromMatrixColumn(t,0).length(),r=1/xi.setFromMatrixColumn(t,1).length(),o=1/xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*l,m=o*f,x=a*l,g=a*f;e[0]=c*l,e[4]=-c*f,e[8]=h,e[1]=m+x*h,e[5]=p-g*h,e[9]=-a*c,e[2]=g-p*h,e[6]=x+m*h,e[10]=o*c}else if(t.order==="YXZ"){let p=c*l,m=c*f,x=h*l,g=h*f;e[0]=p+g*a,e[4]=x*a-m,e[8]=o*h,e[1]=o*f,e[5]=o*l,e[9]=-a,e[2]=m*a-x,e[6]=g+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*l,m=c*f,x=h*l,g=h*f;e[0]=p-g*a,e[4]=-o*f,e[8]=x+m*a,e[1]=m+x*a,e[5]=o*l,e[9]=g-p*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*l,m=o*f,x=a*l,g=a*f;e[0]=c*l,e[4]=x*h-m,e[8]=p*h+g,e[1]=c*f,e[5]=g*h+p,e[9]=m*h-x,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,m=o*h,x=a*c,g=a*h;e[0]=c*l,e[4]=g-p*f,e[8]=x*f+m,e[1]=f,e[5]=o*l,e[9]=-a*l,e[2]=-h*l,e[6]=m*f+x,e[10]=p-g*f}else if(t.order==="XZY"){let p=o*c,m=o*h,x=a*c,g=a*h;e[0]=c*l,e[4]=-f,e[8]=h*l,e[1]=p*f+g,e[5]=o*l,e[9]=m*f-x,e[2]=x*f-m,e[6]=a*l,e[10]=g*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hu,t,uu)}lookAt(t,e,n){let s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Nn.crossVectors(n,qe),Nn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Nn.crossVectors(n,qe)),Nn.normalize(),Es.crossVectors(qe,Nn),s[0]=Nn.x,s[4]=Es.x,s[8]=qe.x,s[1]=Nn.y,s[5]=Es.y,s[9]=qe.y,s[2]=Nn.z,s[6]=Es.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],l=n[1],f=n[5],p=n[9],m=n[13],x=n[2],g=n[6],u=n[10],d=n[14],A=n[3],b=n[7],E=n[11],L=n[15],I=s[0],C=s[4],G=s[8],S=s[12],T=s[1],H=s[5],Y=s[9],it=s[13],U=s[2],k=s[6],W=s[10],Q=s[14],Z=s[3],J=s[7],rt=s[11],ht=s[15];return r[0]=o*I+a*T+c*U+h*Z,r[4]=o*C+a*H+c*k+h*J,r[8]=o*G+a*Y+c*W+h*rt,r[12]=o*S+a*it+c*Q+h*ht,r[1]=l*I+f*T+p*U+m*Z,r[5]=l*C+f*H+p*k+m*J,r[9]=l*G+f*Y+p*W+m*rt,r[13]=l*S+f*it+p*Q+m*ht,r[2]=x*I+g*T+u*U+d*Z,r[6]=x*C+g*H+u*k+d*J,r[10]=x*G+g*Y+u*W+d*rt,r[14]=x*S+g*it+u*Q+d*ht,r[3]=A*I+b*T+E*U+L*Z,r[7]=A*C+b*H+E*k+L*J,r[11]=A*G+b*Y+E*W+L*rt,r[15]=A*S+b*it+E*Q+L*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],l=t[2],f=t[6],p=t[10],m=t[14],x=t[3],g=t[7],u=t[11],d=t[15];return x*(+r*c*f-s*h*f-r*a*p+n*h*p+s*a*m-n*c*m)+g*(+e*c*m-e*h*p+r*o*p-s*o*m+s*h*l-r*c*l)+u*(+e*h*f-e*a*m-r*o*f+n*o*m+r*a*l-n*h*l)+d*(-s*a*l-e*c*f+e*a*p+s*o*f-n*o*p+n*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],f=t[9],p=t[10],m=t[11],x=t[12],g=t[13],u=t[14],d=t[15],A=f*u*h-g*p*h+g*c*m-a*u*m-f*c*d+a*p*d,b=x*p*h-l*u*h-x*c*m+o*u*m+l*c*d-o*p*d,E=l*g*h-x*f*h+x*a*m-o*g*m-l*a*d+o*f*d,L=x*f*c-l*g*c-x*a*p+o*g*p+l*a*u-o*f*u,I=e*A+n*b+s*E+r*L;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/I;return t[0]=A*C,t[1]=(g*p*r-f*u*r-g*s*m+n*u*m+f*s*d-n*p*d)*C,t[2]=(a*u*r-g*c*r+g*s*h-n*u*h-a*s*d+n*c*d)*C,t[3]=(f*c*r-a*p*r-f*s*h+n*p*h+a*s*m-n*c*m)*C,t[4]=b*C,t[5]=(l*u*r-x*p*r+x*s*m-e*u*m-l*s*d+e*p*d)*C,t[6]=(x*c*r-o*u*r-x*s*h+e*u*h+o*s*d-e*c*d)*C,t[7]=(o*p*r-l*c*r+l*s*h-e*p*h-o*s*m+e*c*m)*C,t[8]=E*C,t[9]=(x*f*r-l*g*r-x*n*m+e*g*m+l*n*d-e*f*d)*C,t[10]=(o*g*r-x*a*r+x*n*h-e*g*h-o*n*d+e*a*d)*C,t[11]=(l*a*r-o*f*r-l*n*h+e*f*h+o*n*m-e*a*m)*C,t[12]=L*C,t[13]=(l*g*s-x*f*s+x*n*p-e*g*p-l*n*u+e*f*u)*C,t[14]=(x*a*s-o*g*s-x*n*c+e*g*c+o*n*u-e*a*u)*C,t[15]=(o*f*s-l*a*s+l*n*c-e*f*c-o*n*p+e*a*p)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,l=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,l*a+n,l*c-s*o,0,h*c-s*a,l*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,l=o+o,f=a+a,p=r*h,m=r*l,x=r*f,g=o*l,u=o*f,d=a*f,A=c*h,b=c*l,E=c*f,L=n.x,I=n.y,C=n.z;return s[0]=(1-(g+d))*L,s[1]=(m+E)*L,s[2]=(x-b)*L,s[3]=0,s[4]=(m-E)*I,s[5]=(1-(p+d))*I,s[6]=(u+A)*I,s[7]=0,s[8]=(x+b)*C,s[9]=(u-A)*C,s[10]=(1-(p+g))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=xi.set(s[0],s[1],s[2]).length(),o=xi.set(s[4],s[5],s[6]).length(),a=xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],nn.copy(this);let h=1/r,l=1/o,f=1/a;return nn.elements[0]*=h,nn.elements[1]*=h,nn.elements[2]*=h,nn.elements[4]*=l,nn.elements[5]*=l,nn.elements[6]*=l,nn.elements[8]*=f,nn.elements[9]*=f,nn.elements[10]*=f,e.setFromRotationMatrix(nn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=wn){let c=this.elements,h=2*r/(e-t),l=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),m,x;if(a===wn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===$s)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=l,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=wn){let c=this.elements,h=1/(e-t),l=1/(n-s),f=1/(o-r),p=(e+t)*h,m=(n+s)*l,x,g;if(a===wn)x=(o+r)*f,g=-2*f;else if(a===$s)x=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=g,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xi=new B,nn=new Me,hu=new B(0,0,0),uu=new B(1,1,1),Nn=new B,Es=new B,qe=new B,ll=new Me,cl=new cn,tr=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],l=s[9],f=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ll.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ll,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cl.setFromEuler(this),this.setFromQuaternion(cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tr.DEFAULT_ORDER="XYZ";var cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},du=0,hl=new B,_i=new cn,Mn=new Me,ws=new B,ji=new B,fu=new B,pu=new cn,ul=new B(1,0,0),dl=new B(0,1,0),fl=new B(0,0,1),mu={type:"added"},gu={type:"removed"},Ne=class i extends dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new tr,n=new cn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new ie}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.multiply(_i),this}rotateOnWorldAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.premultiply(_i),this}rotateX(t){return this.rotateOnAxis(ul,t)}rotateY(t){return this.rotateOnAxis(dl,t)}rotateZ(t){return this.rotateOnAxis(fl,t)}translateOnAxis(t,e){return hl.copy(t).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ul,t)}translateY(t){return this.translateOnAxis(dl,t)}translateZ(t){return this.translateOnAxis(fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ws.copy(t):ws.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(ji,ws,this.up):Mn.lookAt(ws,ji,this.up),this.quaternion.setFromRotationMatrix(Mn),s&&(Mn.extractRotation(s.matrixWorld),_i.setFromRotationMatrix(Mn),this.quaternion.premultiply(_i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(mu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gu)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,t,fu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,pu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let f=c[h];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),l=o(t.images),f=o(t.shapes),p=o(t.skeletons),m=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let h in a){let l=a[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ne.DEFAULT_UP=new B(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=new B,bn=new B,Qr=new B,Sn=new B,yi=new B,vi=new B,pl=new B,to=new B,eo=new B,no=new B,Ts=!1,Ci=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),sn.subVectors(t,e),s.cross(sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){sn.subVectors(s,e),bn.subVectors(n,e),Qr.subVectors(t,e);let o=sn.dot(sn),a=sn.dot(bn),c=sn.dot(Qr),h=bn.dot(bn),l=bn.dot(Qr),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,m=(h*c-a*l)*p,x=(o*l-a*c)*p;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getUV(t,e,n,s,r,o,a,c){return Ts===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ts=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Sn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Sn.x),c.addScaledVector(o,Sn.y),c.addScaledVector(a,Sn.z),c)}static isFrontFacing(t,e,n,s){return sn.subVectors(n,e),bn.subVectors(t,e),sn.cross(bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),sn.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Ts===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ts=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;yi.subVectors(s,n),vi.subVectors(r,n),to.subVectors(t,n);let c=yi.dot(to),h=vi.dot(to);if(c<=0&&h<=0)return e.copy(n);eo.subVectors(t,s);let l=yi.dot(eo),f=vi.dot(eo);if(l>=0&&f<=l)return e.copy(s);let p=c*f-l*h;if(p<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(n).addScaledVector(yi,o);no.subVectors(t,r);let m=yi.dot(no),x=vi.dot(no);if(x>=0&&m<=x)return e.copy(r);let g=m*h-c*x;if(g<=0&&h>=0&&x<=0)return a=h/(h-x),e.copy(n).addScaledVector(vi,a);let u=l*x-m*f;if(u<=0&&f-l>=0&&m-x>=0)return pl.subVectors(r,s),a=(f-l)/(f-l+(m-x)),e.copy(s).addScaledVector(pl,a);let d=1/(u+g+p);return o=g*d,a=p*d,e.copy(n).addScaledVector(yi,o).addScaledVector(vi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},As={h:0,s:0,l:0};function io(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=ia(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=io(o,r,t+1/3),this.g=io(o,r,t),this.b=io(o,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){let n=uc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Xr(t.r),this.g=Xr(t.g),this.b=Xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return he.fromWorkingColorSpace(Le.copy(this),t),Math.round(Ie(Le.r*255,0,255))*65536+Math.round(Ie(Le.g*255,0,255))*256+Math.round(Ie(Le.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Le.copy(this),e);let n=Le.r,s=Le.g,r=Le.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,l=(a+o)/2;if(a===o)c=0,h=0;else{let f=o-a;switch(h=l<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=ye){he.fromWorkingColorSpace(Le.copy(this),t);let e=Le.r,n=Le.g,s=Le.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(As);let n=ns(On.h,As.h,e),s=ns(On.s,As.s,e),r=ns(On.l,As.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Le=new re;re.NAMES=uc;var xu=0,Gn=class extends dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Ii,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=xo,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==go&&(n.blendSrc=this.blendSrc),this.blendDst!==xo&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},er=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ve=new B,Rs=new Wt,$e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=el,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rs.fromBufferAttribute(this,e),Rs.applyMatrix3(t),this.setXY(e,Rs.x,Rs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==el&&(t.usage=this.usage),t}};var nr=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ir=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ve=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}};var _u=0,Ke=new Me,so=new Ne,Mi=new B,Ye=new Cn,Qi=new Cn,Ae=new B,fn=class i extends dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hc(t)?ir:nr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return so.lookAt(t),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ve(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qi.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(Ye.min,Qi.min),Ye.expandByPoint(Ae),Ae.addVectors(Ye.max,Qi.max),Ye.expandByPoint(Ae)):(Ye.expandByPoint(Qi.min),Ye.expandByPoint(Qi.max))}Ye.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)Ae.fromBufferAttribute(a,h),c&&(Mi.fromBufferAttribute(t,h),Ae.add(Mi)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,h=[],l=[];for(let T=0;T<a;T++)h[T]=new B,l[T]=new B;let f=new B,p=new B,m=new B,x=new Wt,g=new Wt,u=new Wt,d=new B,A=new B;function b(T,H,Y){f.fromArray(s,T*3),p.fromArray(s,H*3),m.fromArray(s,Y*3),x.fromArray(o,T*2),g.fromArray(o,H*2),u.fromArray(o,Y*2),p.sub(f),m.sub(f),g.sub(x),u.sub(x);let it=1/(g.x*u.y-u.x*g.y);isFinite(it)&&(d.copy(p).multiplyScalar(u.y).addScaledVector(m,-g.y).multiplyScalar(it),A.copy(m).multiplyScalar(g.x).addScaledVector(p,-u.x).multiplyScalar(it),h[T].add(d),h[H].add(d),h[Y].add(d),l[T].add(A),l[H].add(A),l[Y].add(A))}let E=this.groups;E.length===0&&(E=[{start:0,count:n.length}]);for(let T=0,H=E.length;T<H;++T){let Y=E[T],it=Y.start,U=Y.count;for(let k=it,W=it+U;k<W;k+=3)b(n[k+0],n[k+1],n[k+2])}let L=new B,I=new B,C=new B,G=new B;function S(T){C.fromArray(r,T*3),G.copy(C);let H=h[T];L.copy(H),L.sub(C.multiplyScalar(C.dot(H))).normalize(),I.crossVectors(G,H);let it=I.dot(l[T])<0?-1:1;c[T*4]=L.x,c[T*4+1]=L.y,c[T*4+2]=L.z,c[T*4+3]=it}for(let T=0,H=E.length;T<H;++T){let Y=E[T],it=Y.start,U=Y.count;for(let k=it,W=it+U;k<W;k+=3)S(n[k+0]),S(n[k+1]),S(n[k+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,h=new B,l=new B,f=new B;if(t)for(let p=0,m=t.count;p<m;p+=3){let x=t.getX(p+0),g=t.getX(p+1),u=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,u),l.subVectors(o,r),f.subVectors(s,r),l.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),h.fromBufferAttribute(n,u),a.add(l),c.add(l),h.add(l),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(u,h.x,h.y,h.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),l.subVectors(o,r),f.subVectors(s,r),l.cross(f),n.setXYZ(p+0,l.x,l.y,l.z),n.setXYZ(p+1,l.x,l.y,l.z),n.setXYZ(p+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(a,c){let h=a.array,l=a.itemSize,f=a.normalized,p=new h.constructor(c.length*l),m=0,x=0;for(let g=0,u=c.length;g<u;g++){a.isInterleavedBufferAttribute?m=c[g]*a.data.stride+a.offset:m=c[g]*l;for(let d=0;d<l;d++)p[x++]=h[m++]}return new $e(p,l,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let l=0,f=h.length;l<f;l++){let p=h[l],m=t(p,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let f=0,p=h.length;f<p;f++){let m=h[f];l.push(m.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(e))}let r=t.morphAttributes;for(let h in r){let l=[],f=r[h];for(let p=0,m=f.length;p<m;p++)l.push(f[p].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,l=o.length;h<l;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ml=new Me,Kn=new ri,Cs=new zi,gl=new B,bi=new B,Si=new B,Ei=new B,ro=new B,Ps=new B,Ls=new Wt,Is=new Wt,Ds=new Wt,xl=new B,_l=new B,yl=new B,Us=new B,Ns=new B,Ue=class extends Ne{constructor(t=new fn,e=new er){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ps.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let l=a[c],f=r[c];l!==0&&(ro.fromBufferAttribute(f,t),o?Ps.addScaledVector(ro,l):Ps.addScaledVector(ro.sub(e),l))}e.add(Ps)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(r),Kn.copy(t.ray).recast(t.near),!(Cs.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(Cs,gl)===null||Kn.origin.distanceToSquared(gl)>(t.far-t.near)**2))&&(ml.copy(r).invert(),Kn.copy(t.ray).applyMatrix4(ml),!(n.boundingBox!==null&&Kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Kn)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){let u=p[x],d=o[u.materialIndex],A=Math.max(u.start,m.start),b=Math.min(a.count,Math.min(u.start+u.count,m.start+m.count));for(let E=A,L=b;E<L;E+=3){let I=a.getX(E),C=a.getX(E+1),G=a.getX(E+2);s=Os(this,d,t,n,h,l,f,I,C,G),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let u=x,d=g;u<d;u+=3){let A=a.getX(u),b=a.getX(u+1),E=a.getX(u+2);s=Os(this,o,t,n,h,l,f,A,b,E),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){let u=p[x],d=o[u.materialIndex],A=Math.max(u.start,m.start),b=Math.min(c.count,Math.min(u.start+u.count,m.start+m.count));for(let E=A,L=b;E<L;E+=3){let I=E,C=E+1,G=E+2;s=Os(this,d,t,n,h,l,f,I,C,G),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let u=x,d=g;u<d;u+=3){let A=u,b=u+1,E=u+2;s=Os(this,o,t,n,h,l,f,A,b,E),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function yu(i,t,e,n,s,r,o,a){let c;if(t.side===Ge?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Vn,a),c===null)return null;Ns.copy(a),Ns.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Ns);return h<e.near||h>e.far?null:{distance:h,point:Ns.clone(),object:i}}function Os(i,t,e,n,s,r,o,a,c,h){i.getVertexPosition(a,bi),i.getVertexPosition(c,Si),i.getVertexPosition(h,Ei);let l=yu(i,t,e,n,bi,Si,Ei,Us);if(l){s&&(Ls.fromBufferAttribute(s,a),Is.fromBufferAttribute(s,c),Ds.fromBufferAttribute(s,h),l.uv=Ci.getInterpolation(Us,bi,Si,Ei,Ls,Is,Ds,new Wt)),r&&(Ls.fromBufferAttribute(r,a),Is.fromBufferAttribute(r,c),Ds.fromBufferAttribute(r,h),l.uv1=Ci.getInterpolation(Us,bi,Si,Ei,Ls,Is,Ds,new Wt),l.uv2=l.uv1),o&&(xl.fromBufferAttribute(o,a),_l.fromBufferAttribute(o,c),yl.fromBufferAttribute(o,h),l.normal=Ci.getInterpolation(Us,bi,Si,Ei,xl,_l,yl,new B),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let f={a,b:c,c:h,normal:new B,materialIndex:0};Ci.getNormal(bi,Si,Ei,f.normal),l.face=f}return l}var oi=class i extends fn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],l=[],f=[],p=0,m=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(f,2));function x(g,u,d,A,b,E,L,I,C,G,S){let T=E/C,H=L/G,Y=E/2,it=L/2,U=I/2,k=C+1,W=G+1,Q=0,Z=0,J=new B;for(let rt=0;rt<W;rt++){let ht=rt*H-it;for(let St=0;St<k;St++){let q=St*T-Y;J[g]=q*A,J[u]=ht*b,J[d]=U,h.push(J.x,J.y,J.z),J[g]=0,J[u]=0,J[d]=I>0?1:-1,l.push(J.x,J.y,J.z),f.push(St/C),f.push(1-rt/G),Q+=1}}for(let rt=0;rt<G;rt++)for(let ht=0;ht<C;ht++){let St=p+ht+k*rt,q=p+ht+k*(rt+1),j=p+(ht+1)+k*(rt+1),ft=p+(ht+1)+k*rt;c.push(St,q,ft),c.push(q,j,ft),Z+=6}a.addGroup(m,Z,S),m+=Z,p+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ke(i){let t={};for(let e=0;e<i.length;e++){let n=Bi(i[e]);for(let s in n)t[s]=n[s]}return t}function vu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dc(i){return i.getRenderTarget()===null?i.outputColorSpace:he.workingColorSpace}var Mu={clone:Bi,merge:ke},bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Su=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bu,this.fragmentShader=Su,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bi(t.uniforms),this.uniformsGroups=vu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},sr=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},De=class extends sr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(es*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(es*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},wi=-90,Ti=1,wo=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(wi,Ti,t,e);s.layers=this.layers,this.add(s);let r=new De(wi,Ti,t,e);r.layers=this.layers,this.add(r);let o=new De(wi,Ti,t,e);o.layers=this.layers,this.add(o);let a=new De(wi,Ti,t,e);a.layers=this.layers,this.add(a);let c=new De(wi,Ti,t,e);c.layers=this.layers,this.add(c);let h=new De(wi,Ti,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,l]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,l),t.setRenderTarget(f,p,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},rr=class extends tn{constructor(t,e,n,s,r,o,a,c,h,l){t=t!==void 0?t:[],e=e!==void 0?e:Ni,super(t,e,n,s,r,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},To=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(is("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===si?ye:Qe),this.texture=new rr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Bn});r.uniforms.tEquirect.value=e;let o=new Ue(s,r),a=e.minFilter;return e.minFilter===os&&(e.minFilter=je),new wo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},oo=new B,Eu=new B,wu=new ie,rn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=oo.subVectors(n,e).cross(Eu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(oo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wu.getNormalMatrix(t),s=this.coplanarPoint(oo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},jn=new zi,Fs=new B,hs=class{constructor(t=new rn,e=new rn,n=new rn,s=new rn,r=new rn,o=new rn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],l=s[5],f=s[6],p=s[7],m=s[8],x=s[9],g=s[10],u=s[11],d=s[12],A=s[13],b=s[14],E=s[15];if(n[0].setComponents(c-r,p-h,u-m,E-d).normalize(),n[1].setComponents(c+r,p+h,u+m,E+d).normalize(),n[2].setComponents(c+o,p+l,u+x,E+A).normalize(),n[3].setComponents(c-o,p-l,u-x,E-A).normalize(),n[4].setComponents(c-a,p-f,u-g,E-b).normalize(),e===wn)n[5].setComponents(c+a,p+f,u+g,E+b).normalize();else if(e===$s)n[5].setComponents(a,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(jn)}intersectsSprite(t){return jn.center.set(0,0,0),jn.radius=.7071067811865476,jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(jn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fs.x=s.normal.x>0?t.max.x:t.min.x,Fs.y=s.normal.y>0?t.max.y:t.min.y,Fs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fc(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tu(i,t){let e=t.isWebGL2,n=new WeakMap;function s(h,l){let f=h.array,p=h.usage,m=f.byteLength,x=i.createBuffer();i.bindBuffer(l,x),i.bufferData(l,f,p),h.onUploadCallback();let g;if(f instanceof Float32Array)g=i.FLOAT;else if(f instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)g=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=i.SHORT;else if(f instanceof Uint32Array)g=i.UNSIGNED_INT;else if(f instanceof Int32Array)g=i.INT;else if(f instanceof Int8Array)g=i.BYTE;else if(f instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:m}}function r(h,l,f){let p=l.array,m=l._updateRange,x=l.updateRanges;if(i.bindBuffer(f,h),m.count===-1&&x.length===0&&i.bufferSubData(f,0,p),x.length!==0){for(let g=0,u=x.length;g<u;g++){let d=x[g];e?i.bufferSubData(f,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count):i.bufferSubData(f,d.start*p.BYTES_PER_ELEMENT,p.subarray(d.start,d.start+d.count))}l.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(f,m.offset*p.BYTES_PER_ELEMENT,p,m.offset,m.count):i.bufferSubData(f,m.offset*p.BYTES_PER_ELEMENT,p.subarray(m.offset,m.offset+m.count)),m.count=-1),l.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let l=n.get(h);l&&(i.deleteBuffer(l.buffer),n.delete(h))}function c(h,l){if(h.isGLBufferAttribute){let p=n.get(h);(!p||p.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let f=n.get(h);if(f===void 0)n.set(h,s(h,l));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,h,l),f.version=h.version}}return{get:o,remove:a,update:c}}var Wn=class i extends fn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,l=c+1,f=t/a,p=e/c,m=[],x=[],g=[],u=[];for(let d=0;d<l;d++){let A=d*p-o;for(let b=0;b<h;b++){let E=b*f-r;x.push(E,-A,0),g.push(0,0,1),u.push(b/a),u.push(1-d/c)}}for(let d=0;d<c;d++)for(let A=0;A<a;A++){let b=A+h*d,E=A+h*(d+1),L=A+1+h*(d+1),I=A+1+h*d;m.push(b,E,I),m.push(E,L,I)}this.setIndex(m),this.setAttribute("position",new Ve(x,3)),this.setAttribute("normal",new Ve(g,3)),this.setAttribute("uv",new Ve(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ru=`#ifdef USE_ALPHAHASH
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
#endif`,Cu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lu=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Iu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Du=`#ifdef USE_AOMAP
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
#endif`,Uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nu=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Ou=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Fu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ku=`#ifdef USE_IRIDESCENCE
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
#endif`,Hu=`#ifdef USE_BUMPMAP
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ju=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Ku=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ju=`vec3 transformedNormal = objectNormal;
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
#endif`,Qu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,td=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,id="gl_FragColor = linearToOutputTexel( gl_FragColor );",sd=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,rd=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,ld=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cd=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ud=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pd=`#ifdef USE_GRADIENTMAP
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
}`,md=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,gd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yd=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,vd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Md=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wd=`PhysicalMaterial material;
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
#endif`,Td=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Ad=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Rd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ld=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Id=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Dd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Ud=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Od=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fd=`#if defined( USE_POINTS_UV )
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
#endif`,zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kd=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Vd=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Gd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Wd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$d=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zd=`#ifdef USE_NORMALMAP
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
#endif`,Jd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ef=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,nf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,of=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,af=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,hf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,uf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,df=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ff=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pf=`#ifdef USE_SKINNING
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
#endif`,mf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gf=`#ifdef USE_SKINNING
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
#endif`,xf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_f=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vf=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mf=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bf=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Af=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rf=`uniform sampler2D t2D;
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
}`,Cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,If=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Df=`#include <common>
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
}`,Uf=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Nf=`#define DISTANCE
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
}`,Of=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bf=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kf=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hf=`#include <common>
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
}`,Vf=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Gf=`#define LAMBERT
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
}`,Wf=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Xf=`#define MATCAP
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
}`,qf=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Yf=`#define NORMAL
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
}`,$f=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zf=`#define PHONG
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
}`,Jf=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Kf=`#define STANDARD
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
}`,jf=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Qf=`#define TOON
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
}`,tp=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ep=`uniform float size;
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
}`,np=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ip=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,sp=`uniform vec3 color;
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
}`,rp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,op=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,te={alphahash_fragment:Au,alphahash_pars_fragment:Ru,alphamap_fragment:Cu,alphamap_pars_fragment:Pu,alphatest_fragment:Lu,alphatest_pars_fragment:Iu,aomap_fragment:Du,aomap_pars_fragment:Uu,batching_pars_vertex:Nu,batching_vertex:Ou,begin_vertex:Fu,beginnormal_vertex:zu,bsdfs:Bu,iridescence_fragment:ku,bumpmap_pars_fragment:Hu,clipping_planes_fragment:Vu,clipping_planes_pars_fragment:Gu,clipping_planes_pars_vertex:Wu,clipping_planes_vertex:Xu,color_fragment:qu,color_pars_fragment:Yu,color_pars_vertex:$u,color_vertex:Zu,common:Ju,cube_uv_reflection_fragment:Ku,defaultnormal_vertex:ju,displacementmap_pars_vertex:Qu,displacementmap_vertex:td,emissivemap_fragment:ed,emissivemap_pars_fragment:nd,colorspace_fragment:id,colorspace_pars_fragment:sd,envmap_fragment:rd,envmap_common_pars_fragment:od,envmap_pars_fragment:ad,envmap_pars_vertex:ld,envmap_physical_pars_fragment:vd,envmap_vertex:cd,fog_vertex:hd,fog_pars_vertex:ud,fog_fragment:dd,fog_pars_fragment:fd,gradientmap_pars_fragment:pd,lightmap_fragment:md,lightmap_pars_fragment:gd,lights_lambert_fragment:xd,lights_lambert_pars_fragment:_d,lights_pars_begin:yd,lights_toon_fragment:Md,lights_toon_pars_fragment:bd,lights_phong_fragment:Sd,lights_phong_pars_fragment:Ed,lights_physical_fragment:wd,lights_physical_pars_fragment:Td,lights_fragment_begin:Ad,lights_fragment_maps:Rd,lights_fragment_end:Cd,logdepthbuf_fragment:Pd,logdepthbuf_pars_fragment:Ld,logdepthbuf_pars_vertex:Id,logdepthbuf_vertex:Dd,map_fragment:Ud,map_pars_fragment:Nd,map_particle_fragment:Od,map_particle_pars_fragment:Fd,metalnessmap_fragment:zd,metalnessmap_pars_fragment:Bd,morphcolor_vertex:kd,morphnormal_vertex:Hd,morphtarget_pars_vertex:Vd,morphtarget_vertex:Gd,normal_fragment_begin:Wd,normal_fragment_maps:Xd,normal_pars_fragment:qd,normal_pars_vertex:Yd,normal_vertex:$d,normalmap_pars_fragment:Zd,clearcoat_normal_fragment_begin:Jd,clearcoat_normal_fragment_maps:Kd,clearcoat_pars_fragment:jd,iridescence_pars_fragment:Qd,opaque_fragment:tf,packing:ef,premultiplied_alpha_fragment:nf,project_vertex:sf,dithering_fragment:rf,dithering_pars_fragment:of,roughnessmap_fragment:af,roughnessmap_pars_fragment:lf,shadowmap_pars_fragment:cf,shadowmap_pars_vertex:hf,shadowmap_vertex:uf,shadowmask_pars_fragment:df,skinbase_vertex:ff,skinning_pars_vertex:pf,skinning_vertex:mf,skinnormal_vertex:gf,specularmap_fragment:xf,specularmap_pars_fragment:_f,tonemapping_fragment:yf,tonemapping_pars_fragment:vf,transmission_fragment:Mf,transmission_pars_fragment:bf,uv_pars_fragment:Sf,uv_pars_vertex:Ef,uv_vertex:wf,worldpos_vertex:Tf,background_vert:Af,background_frag:Rf,backgroundCube_vert:Cf,backgroundCube_frag:Pf,cube_vert:Lf,cube_frag:If,depth_vert:Df,depth_frag:Uf,distanceRGBA_vert:Nf,distanceRGBA_frag:Of,equirect_vert:Ff,equirect_frag:zf,linedashed_vert:Bf,linedashed_frag:kf,meshbasic_vert:Hf,meshbasic_frag:Vf,meshlambert_vert:Gf,meshlambert_frag:Wf,meshmatcap_vert:Xf,meshmatcap_frag:qf,meshnormal_vert:Yf,meshnormal_frag:$f,meshphong_vert:Zf,meshphong_frag:Jf,meshphysical_vert:Kf,meshphysical_frag:jf,meshtoon_vert:Qf,meshtoon_frag:tp,points_vert:ep,points_frag:np,shadow_vert:ip,shadow_frag:sp,sprite_vert:rp,sprite_frag:op},vt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},un={basic:{uniforms:ke([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:ke([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new re(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:ke([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:ke([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:ke([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new re(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:ke([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:ke([vt.points,vt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:ke([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:ke([vt.common,vt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:ke([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:ke([vt.sprite,vt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:ke([vt.common,vt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:ke([vt.lights,vt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};un.physical={uniforms:ke([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var zs={r:0,b:0,g:0};function ap(i,t,e,n,s,r,o){let a=new re(0),c=r===!0?0:1,h,l,f=null,p=0,m=null;function x(u,d){let A=!1,b=d.isScene===!0?d.background:null;b&&b.isTexture&&(b=(d.backgroundBlurriness>0?e:t).get(b)),b===null?g(a,c):b&&b.isColor&&(g(b,1),A=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||A)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),b&&(b.isCubeTexture||b.mapping===yr)?(l===void 0&&(l=new Ue(new oi(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Bi(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(L,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=he.getTransfer(b.colorSpace)!==de,(f!==b||p!==b.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=b,p=b.version,m=i.toneMapping),l.layers.enableAll(),u.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(h===void 0&&(h=new Ue(new Wn(2,2),new Pn({name:"BackgroundMaterial",uniforms:Bi(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=b,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=he.getTransfer(b.colorSpace)!==de,b.matrixAutoUpdate===!0&&b.updateMatrix(),h.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||p!==b.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=b,p=b.version,m=i.toneMapping),h.layers.enableAll(),u.unshift(h,h.geometry,h.material,0,0,null))}function g(u,d){u.getRGB(zs,dc(i)),n.buffers.color.setClear(zs.r,zs.g,zs.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(u,d=1){a.set(u),c=d,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(u){c=u,g(a,c)},render:x}}function lp(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=u(null),h=c,l=!1;function f(U,k,W,Q,Z){let J=!1;if(o){let rt=g(Q,W,k);h!==rt&&(h=rt,m(h.object)),J=d(U,Q,W,Z),J&&A(U,Q,W,Z)}else{let rt=k.wireframe===!0;(h.geometry!==Q.id||h.program!==W.id||h.wireframe!==rt)&&(h.geometry=Q.id,h.program=W.id,h.wireframe=rt,J=!0)}Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(J||l)&&(l=!1,G(U,k,W,Q),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function p(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function x(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function g(U,k,W){let Q=W.wireframe===!0,Z=a[U.id];Z===void 0&&(Z={},a[U.id]=Z);let J=Z[k.id];J===void 0&&(J={},Z[k.id]=J);let rt=J[Q];return rt===void 0&&(rt=u(p()),J[Q]=rt),rt}function u(U){let k=[],W=[],Q=[];for(let Z=0;Z<s;Z++)k[Z]=0,W[Z]=0,Q[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:W,attributeDivisors:Q,object:U,attributes:{},index:null}}function d(U,k,W,Q){let Z=h.attributes,J=k.attributes,rt=0,ht=W.getAttributes();for(let St in ht)if(ht[St].location>=0){let j=Z[St],ft=J[St];if(ft===void 0&&(St==="instanceMatrix"&&U.instanceMatrix&&(ft=U.instanceMatrix),St==="instanceColor"&&U.instanceColor&&(ft=U.instanceColor)),j===void 0||j.attribute!==ft||ft&&j.data!==ft.data)return!0;rt++}return h.attributesNum!==rt||h.index!==Q}function A(U,k,W,Q){let Z={},J=k.attributes,rt=0,ht=W.getAttributes();for(let St in ht)if(ht[St].location>=0){let j=J[St];j===void 0&&(St==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),St==="instanceColor"&&U.instanceColor&&(j=U.instanceColor));let ft={};ft.attribute=j,j&&j.data&&(ft.data=j.data),Z[St]=ft,rt++}h.attributes=Z,h.attributesNum=rt,h.index=Q}function b(){let U=h.newAttributes;for(let k=0,W=U.length;k<W;k++)U[k]=0}function E(U){L(U,0)}function L(U,k){let W=h.newAttributes,Q=h.enabledAttributes,Z=h.attributeDivisors;W[U]=1,Q[U]===0&&(i.enableVertexAttribArray(U),Q[U]=1),Z[U]!==k&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,k),Z[U]=k)}function I(){let U=h.newAttributes,k=h.enabledAttributes;for(let W=0,Q=k.length;W<Q;W++)k[W]!==U[W]&&(i.disableVertexAttribArray(W),k[W]=0)}function C(U,k,W,Q,Z,J,rt){rt===!0?i.vertexAttribIPointer(U,k,W,Z,J):i.vertexAttribPointer(U,k,W,Q,Z,J)}function G(U,k,W,Q){if(n.isWebGL2===!1&&(U.isInstancedMesh||Q.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;b();let Z=Q.attributes,J=W.getAttributes(),rt=k.defaultAttributeValues;for(let ht in J){let St=J[ht];if(St.location>=0){let q=Z[ht];if(q===void 0&&(ht==="instanceMatrix"&&U.instanceMatrix&&(q=U.instanceMatrix),ht==="instanceColor"&&U.instanceColor&&(q=U.instanceColor)),q!==void 0){let j=q.normalized,ft=q.itemSize,It=e.get(q);if(It===void 0)continue;let Dt=It.buffer,Xt=It.type,qt=It.bytesPerElement,Ot=n.isWebGL2===!0&&(Xt===i.INT||Xt===i.UNSIGNED_INT||q.gpuType===Ql);if(q.isInterleavedBufferAttribute){let Zt=q.data,V=Zt.stride,ue=q.offset;if(Zt.isInstancedInterleavedBuffer){for(let wt=0;wt<St.locationSize;wt++)L(St.location+wt,Zt.meshPerAttribute);U.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Zt.meshPerAttribute*Zt.count)}else for(let wt=0;wt<St.locationSize;wt++)E(St.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let wt=0;wt<St.locationSize;wt++)C(St.location+wt,ft/St.locationSize,Xt,j,V*qt,(ue+ft/St.locationSize*wt)*qt,Ot)}else{if(q.isInstancedBufferAttribute){for(let Zt=0;Zt<St.locationSize;Zt++)L(St.location+Zt,q.meshPerAttribute);U.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Zt=0;Zt<St.locationSize;Zt++)E(St.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let Zt=0;Zt<St.locationSize;Zt++)C(St.location+Zt,ft/St.locationSize,Xt,j,ft*qt,ft/St.locationSize*Zt*qt,Ot)}}else if(rt!==void 0){let j=rt[ht];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(St.location,j);break;case 3:i.vertexAttrib3fv(St.location,j);break;case 4:i.vertexAttrib4fv(St.location,j);break;default:i.vertexAttrib1fv(St.location,j)}}}}I()}function S(){Y();for(let U in a){let k=a[U];for(let W in k){let Q=k[W];for(let Z in Q)x(Q[Z].object),delete Q[Z];delete k[W]}delete a[U]}}function T(U){if(a[U.id]===void 0)return;let k=a[U.id];for(let W in k){let Q=k[W];for(let Z in Q)x(Q[Z].object),delete Q[Z];delete k[W]}delete a[U.id]}function H(U){for(let k in a){let W=a[k];if(W[U.id]===void 0)continue;let Q=W[U.id];for(let Z in Q)x(Q[Z].object),delete Q[Z];delete W[U.id]}}function Y(){it(),l=!0,h!==c&&(h=c,m(h.object))}function it(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:Y,resetDefaultState:it,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:H,initAttributes:b,enableAttribute:E,disableUnusedAttributes:I}}function cp(i,t,e,n){let s=n.isWebGL2,r;function o(l){r=l}function a(l,f){i.drawArrays(r,l,f),e.update(f,r,1)}function c(l,f,p){if(p===0)return;let m,x;if(s)m=i,x="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[x](r,l,f,p),e.update(f,r,p)}function h(l,f,p){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<p;x++)this.render(l[x],f[x]);else{m.multiDrawArraysWEBGL(r,l,0,f,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g];e.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function hp(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let h=o||t.has("WEBGL_draw_buffers"),l=e.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),u=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,E=o||t.has("OES_texture_float"),L=b&&E,I=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:l,maxTextures:f,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:u,maxVaryings:d,maxFragmentUniforms:A,vertexTextures:b,floatFragmentTextures:E,floatVertexTextures:L,maxSamples:I}}function up(i){let t=this,e=null,n=0,s=!1,r=!1,o=new rn,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||n!==0||s;return s=p,n=f.length,m},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=l(f,p,0)},this.setState=function(f,p,m){let x=f.clippingPlanes,g=f.clipIntersection,u=f.clipShadows,d=i.get(f);if(!s||x===null||x.length===0||r&&!u)r?l(null):h();else{let A=r?0:n,b=A*4,E=d.clippingState||null;c.value=E,E=l(x,p,b,m);for(let L=0;L!==b;++L)E[L]=e[L];d.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=A}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(f,p,m,x){let g=f!==null?f.length:0,u=null;if(g!==0){if(u=c.value,x!==!0||u===null){let d=m+g*4,A=p.matrixWorldInverse;a.getNormalMatrix(A),(u===null||u.length<d)&&(u=new Float32Array(d));for(let b=0,E=m;b!==g;++b,E+=4)o.copy(f[b]).applyMatrix4(A,a),o.normal.toArray(u,E),u[E+3]=o.constant}c.value=u,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,u}}function dp(i){let t=new WeakMap;function e(o,a){return a===_o?o.mapping=Ni:a===yo&&(o.mapping=Oi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_o||a===yo)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new To(c.height/2);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var or=class extends sr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pi=4,vl=[.125,.215,.35,.446,.526,.582],ei=20,ao=new or,Ml=new re,lo=null,co=0,ho=0,Qn=(1+Math.sqrt(5))/2,Ai=1/Qn,bl=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,Qn,Ai),new B(0,Qn,-Ai),new B(Ai,0,Qn),new B(-Ai,0,Qn),new B(Qn,Ai,0),new B(-Qn,Ai,0)],ar=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=El(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lo,co,ho),t.scissorTest=!1,Bs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ni||t.mapping===Oi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:as,format:ln,colorSpace:An,depthBuffer:!1},s=Sl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fp(r)),this._blurMaterial=pp(r,t,e)}return s}_compileMaterial(t){let e=new Ue(this._lodPlanes[0],t);this._renderer.compile(e,ao)}_sceneToCubeUV(t,e,n,s){let a=new De(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,f=l.autoClear,p=l.toneMapping;l.getClearColor(Ml),l.toneMapping=kn,l.autoClear=!1;let m=new er({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),x=new Ue(new oi,m),g=!1,u=t.background;u?u.isColor&&(m.color.copy(u),t.background=null,g=!0):(m.color.copy(Ml),g=!0);for(let d=0;d<6;d++){let A=d%3;A===0?(a.up.set(0,c[d],0),a.lookAt(h[d],0,0)):A===1?(a.up.set(0,0,c[d]),a.lookAt(0,h[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,h[d]));let b=this._cubeSize;Bs(s,A*b,d>2?b:0,b,b),l.setRenderTarget(s),g&&l.render(x,a),l.render(t,a)}x.geometry.dispose(),x.material.dispose(),l.toneMapping=p,l.autoClear=f,t.background=u}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ni||t.mapping===Oi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=El());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Bs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ao)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=bl[(s-1)%bl.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,f=new Ue(this._lodPlanes[s],h),p=h.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ei-1),g=r/x,u=isFinite(r)?1+Math.floor(l*g):ei;u>ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${ei}`);let d=[],A=0;for(let C=0;C<ei;++C){let G=C/g,S=Math.exp(-G*G/2);d.push(S),C===0?A+=S:C<u&&(A+=2*S)}for(let C=0;C<d.length;C++)d[C]=d[C]/A;p.envMap.value=t.texture,p.samples.value=u,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:b}=this;p.dTheta.value=x,p.mipInt.value=b-n;let E=this._sizeLods[s],L=3*E*(s>b-Pi?s-b+Pi:0),I=4*(this._cubeSize-E);Bs(e,L,I,3*E,2*E),c.setRenderTarget(e),c.render(f,ao)}};function fp(i){let t=[],e=[],n=[],s=i,r=i-Pi+1+vl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Pi?c=vl[o-i+Pi-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),l=-h,f=1+h,p=[l,l,f,l,f,f,l,l,f,f,l,f],m=6,x=6,g=3,u=2,d=1,A=new Float32Array(g*x*m),b=new Float32Array(u*x*m),E=new Float32Array(d*x*m);for(let I=0;I<m;I++){let C=I%3*2/3-1,G=I>2?0:-1,S=[C,G,0,C+2/3,G,0,C+2/3,G+1,0,C,G,0,C+2/3,G+1,0,C,G+1,0];A.set(S,g*x*I),b.set(p,u*x*I);let T=[I,I,I,I,I,I];E.set(T,d*x*I)}let L=new fn;L.setAttribute("position",new $e(A,g)),L.setAttribute("uv",new $e(b,u)),L.setAttribute("faceIndex",new $e(E,d)),t.push(L),s>Pi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sl(i,t,e){let n=new Rn(i,t,e);return n.texture.mapping=yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function pp(i,t,e){let n=new Float32Array(ei),s=new B(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sa(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function El(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sa(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function wl(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function sa(){return`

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
	`}function mp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===_o||c===yo,l=c===Ni||c===Oi;if(h||l)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new ar(i)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{let f=a.image;if(h&&f&&f.height>0||l&&f&&s(f)){e===null&&(e=new ar(i));let p=h?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,p),a.addEventListener("dispose",r),p.texture}else return null}}}return a}function s(a){let c=0,h=6;for(let l=0;l<h;l++)a[l]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function gp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function xp(i,t,e,n){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);for(let x in p.morphAttributes){let g=p.morphAttributes[x];for(let u=0,d=g.length;u<d;u++)t.remove(g[u])}p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let x in p)t.update(p[x],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let x in m){let g=m[x];for(let u=0,d=g.length;u<d;u++)t.update(g[u],i.ARRAY_BUFFER)}}function h(f){let p=[],m=f.index,x=f.attributes.position,g=0;if(m!==null){let A=m.array;g=m.version;for(let b=0,E=A.length;b<E;b+=3){let L=A[b+0],I=A[b+1],C=A[b+2];p.push(L,I,I,C,C,L)}}else if(x!==void 0){let A=x.array;g=x.version;for(let b=0,E=A.length/3-1;b<E;b+=3){let L=b+0,I=b+1,C=b+2;p.push(L,I,I,C,C,L)}}else return;let u=new(hc(p)?ir:nr)(p,1);u.version=g;let d=r.get(f);d&&t.remove(d),r.set(f,u)}function l(f){let p=r.get(f);if(p){let m=f.index;m!==null&&p.version<m.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:l}}function _p(i,t,e,n){let s=n.isWebGL2,r;function o(m){r=m}let a,c;function h(m){a=m.type,c=m.bytesPerElement}function l(m,x){i.drawElements(r,x,a,m*c),e.update(x,r,1)}function f(m,x,g){if(g===0)return;let u,d;if(s)u=i,d="drawElementsInstanced";else if(u=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",u===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[d](r,x,a,m*c,g),e.update(x,r,g)}function p(m,x,g){if(g===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<g;d++)this.render(m[d]/c,x[d]);else{u.multiDrawElementsWEBGL(r,x,0,a,m,0,g);let d=0;for(let A=0;A<g;A++)d+=x[A];e.update(d,r,1)}}this.setMode=o,this.setIndex=h,this.render=l,this.renderInstances=f,this.renderMultiDraw=p}function yp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function vp(i,t){return i[0]-t[0]}function Mp(i,t){return Math.abs(t[1])-Math.abs(i[1])}function bp(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new pe,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function c(h,l,f){let p=h.morphTargetInfluences;if(t.isWebGL2===!0){let m=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,x=m!==void 0?m.length:0,g=r.get(l);if(g===void 0||g.count!==x){let U=function(){Y.dispose(),r.delete(l),l.removeEventListener("dispose",U)};g!==void 0&&g.texture.dispose();let A=l.morphAttributes.position!==void 0,b=l.morphAttributes.normal!==void 0,E=l.morphAttributes.color!==void 0,L=l.morphAttributes.position||[],I=l.morphAttributes.normal||[],C=l.morphAttributes.color||[],G=0;A===!0&&(G=1),b===!0&&(G=2),E===!0&&(G=3);let S=l.attributes.position.count*G,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let H=new Float32Array(S*T*4*x),Y=new Qs(H,S,T,x);Y.type=zn,Y.needsUpdate=!0;let it=G*4;for(let k=0;k<x;k++){let W=L[k],Q=I[k],Z=C[k],J=S*T*4*k;for(let rt=0;rt<W.count;rt++){let ht=rt*it;A===!0&&(o.fromBufferAttribute(W,rt),H[J+ht+0]=o.x,H[J+ht+1]=o.y,H[J+ht+2]=o.z,H[J+ht+3]=0),b===!0&&(o.fromBufferAttribute(Q,rt),H[J+ht+4]=o.x,H[J+ht+5]=o.y,H[J+ht+6]=o.z,H[J+ht+7]=0),E===!0&&(o.fromBufferAttribute(Z,rt),H[J+ht+8]=o.x,H[J+ht+9]=o.y,H[J+ht+10]=o.z,H[J+ht+11]=Z.itemSize===4?o.w:1)}}g={count:x,texture:Y,size:new Wt(S,T)},r.set(l,g),l.addEventListener("dispose",U)}let u=0;for(let A=0;A<p.length;A++)u+=p[A];let d=l.morphTargetsRelative?1:1-u;f.getUniforms().setValue(i,"morphTargetBaseInfluence",d),f.getUniforms().setValue(i,"morphTargetInfluences",p),f.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}else{let m=p===void 0?0:p.length,x=n[l.id];if(x===void 0||x.length!==m){x=[];for(let b=0;b<m;b++)x[b]=[b,0];n[l.id]=x}for(let b=0;b<m;b++){let E=x[b];E[0]=b,E[1]=p[b]}x.sort(Mp);for(let b=0;b<8;b++)b<m&&x[b][1]?(a[b][0]=x[b][0],a[b][1]=x[b][1]):(a[b][0]=Number.MAX_SAFE_INTEGER,a[b][1]=0);a.sort(vp);let g=l.morphAttributes.position,u=l.morphAttributes.normal,d=0;for(let b=0;b<8;b++){let E=a[b],L=E[0],I=E[1];L!==Number.MAX_SAFE_INTEGER&&I?(g&&l.getAttribute("morphTarget"+b)!==g[L]&&l.setAttribute("morphTarget"+b,g[L]),u&&l.getAttribute("morphNormal"+b)!==u[L]&&l.setAttribute("morphNormal"+b,u[L]),s[b]=I,d+=I):(g&&l.hasAttribute("morphTarget"+b)===!0&&l.deleteAttribute("morphTarget"+b),u&&l.hasAttribute("morphNormal"+b)===!0&&l.deleteAttribute("morphNormal"+b),s[b]=0)}let A=l.morphTargetsRelative?1:1-d;f.getUniforms().setValue(i,"morphTargetBaseInfluence",A),f.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function Sp(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,l=c.geometry,f=t.get(c,l);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return f}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var lr=class extends tn{constructor(t,e,n,s,r,o,a,c,h,l){if(l=l!==void 0?l:ii,l!==ii&&l!==Fi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===ii&&(n=Fn),n===void 0&&l===Fi&&(n=ni),super(null,s,r,o,a,c,l,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:He,this.minFilter=c!==void 0?c:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pc=new tn,mc=new lr(1,1);mc.compareFunction=lc;var gc=new Qs,xc=new Eo,_c=new rr,Tl=[],Al=[],Rl=new Float32Array(16),Cl=new Float32Array(9),Pl=new Float32Array(4);function Vi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tl[s];if(r===void 0&&(r=new Float32Array(s),Tl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mr(i,t){let e=Al[t];e===void 0&&(e=new Int32Array(t),Al[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ep(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function Tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function Ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function Rp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;Pl.set(n),i.uniformMatrix2fv(this.addr,!1,Pl),Se(e,n)}}function Cp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;Cl.set(n),i.uniformMatrix3fv(this.addr,!1,Cl),Se(e,n)}}function Pp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;Rl.set(n),i.uniformMatrix4fv(this.addr,!1,Rl),Se(e,n)}}function Lp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function Up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function Np(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function Fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function Bp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?mc:pc;e.setTexture2D(t||r,s)}function kp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xc,s)}function Hp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_c,s)}function Vp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gc,s)}function Gp(i){switch(i){case 5126:return Ep;case 35664:return wp;case 35665:return Tp;case 35666:return Ap;case 35674:return Rp;case 35675:return Cp;case 35676:return Pp;case 5124:case 35670:return Lp;case 35667:case 35671:return Ip;case 35668:case 35672:return Dp;case 35669:case 35673:return Up;case 5125:return Np;case 36294:return Op;case 36295:return Fp;case 36296:return zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Bp;case 35679:case 36299:case 36307:return kp;case 35680:case 36300:case 36308:case 36293:return Hp;case 36289:case 36303:case 36311:case 36292:return Vp}}function Wp(i,t){i.uniform1fv(this.addr,t)}function Xp(i,t){let e=Vi(t,this.size,2);i.uniform2fv(this.addr,e)}function qp(i,t){let e=Vi(t,this.size,3);i.uniform3fv(this.addr,e)}function Yp(i,t){let e=Vi(t,this.size,4);i.uniform4fv(this.addr,e)}function $p(i,t){let e=Vi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zp(i,t){let e=Vi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jp(i,t){let e=Vi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Kp(i,t){i.uniform1iv(this.addr,t)}function jp(i,t){i.uniform2iv(this.addr,t)}function Qp(i,t){i.uniform3iv(this.addr,t)}function tm(i,t){i.uniform4iv(this.addr,t)}function em(i,t){i.uniform1uiv(this.addr,t)}function nm(i,t){i.uniform2uiv(this.addr,t)}function im(i,t){i.uniform3uiv(this.addr,t)}function sm(i,t){i.uniform4uiv(this.addr,t)}function rm(i,t,e){let n=this.cache,s=t.length,r=Mr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||pc,r[o])}function om(i,t,e){let n=this.cache,s=t.length,r=Mr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||xc,r[o])}function am(i,t,e){let n=this.cache,s=t.length,r=Mr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_c,r[o])}function lm(i,t,e){let n=this.cache,s=t.length,r=Mr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gc,r[o])}function cm(i){switch(i){case 5126:return Wp;case 35664:return Xp;case 35665:return qp;case 35666:return Yp;case 35674:return $p;case 35675:return Zp;case 35676:return Jp;case 5124:case 35670:return Kp;case 35667:case 35671:return jp;case 35668:case 35672:return Qp;case 35669:case 35673:return tm;case 5125:return em;case 36294:return nm;case 36295:return im;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return am;case 36289:case 36303:case 36311:case 36292:return lm}}var Ao=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gp(e.type)}},Ro=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cm(e.type)}},Co=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},uo=/(\w+)(\])?(\[|\.)?/g;function Ll(i,t){i.seq.push(t),i.map[t.id]=t}function hm(i,t,e){let n=i.name,s=n.length;for(uo.lastIndex=0;;){let r=uo.exec(n),o=uo.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Ll(e,h===void 0?new Ao(a,i,t):new Ro(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Co(a),Ll(e,f)),e=f}}}var Ui=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);hm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Il(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var um=37297,dm=0;function fm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function pm(i){let t=he.getPrimaries(he.workingColorSpace),e=he.getPrimaries(i),n;switch(t===e?n="":t===Ys&&e===qs?n="LinearDisplayP3ToLinearSRGB":t===qs&&e===Ys&&(n="LinearSRGBToLinearDisplayP3"),i){case An:case vr:return[n,"LinearTransferOETF"];case ye:case na:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Dl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+fm(i.getShaderSource(t),o)}else return s}function mm(i,t){let e=pm(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function gm(i,t){let e;switch(t){case Mh:e="Linear";break;case bh:e="Reinhard";break;case Sh:e="OptimizedCineon";break;case ta:e="ACESFilmic";break;case wh:e="AgX";break;case Eh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function xm(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Li).join(`
`)}function _m(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Li).join(`
`)}function ym(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Li(i){return i!==""}function Ul(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Po(i){return i.replace(Mm,Sm)}var bm=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Sm(i,t){let e=te[t];if(e===void 0){let n=bm.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Po(e)}var Em=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ol(i){return i.replace(Em,wm)}function wm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fl(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Tm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===En&&(t="SHADOWMAP_TYPE_VSM"),t}function Am(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ni:case Oi:t="ENVMAP_TYPE_CUBE";break;case yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Oi:t="ENVMAP_MODE_REFRACTION";break}return t}function Cm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kl:t="ENVMAP_BLENDING_MULTIPLY";break;case yh:t="ENVMAP_BLENDING_MIX";break;case vh:t="ENVMAP_BLENDING_ADD";break}return t}function Pm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Lm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Tm(e),h=Am(e),l=Rm(e),f=Cm(e),p=Pm(e),m=e.isWebGL2?"":xm(e),x=_m(e),g=ym(r),u=s.createProgram(),d,A,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Li).join(`
`),d.length>0&&(d+=`
`),A=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Li).join(`
`),A.length>0&&(A+=`
`)):(d=[Fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Li).join(`
`),A=[m,Fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?te.tonemapping_pars_fragment:"",e.toneMapping!==kn?gm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,mm("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Li).join(`
`)),o=Po(o),o=Ul(o,e),o=Nl(o,e),a=Po(a),a=Ul(a,e),a=Nl(a,e),o=Ol(o),a=Ol(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,d=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,A=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let E=b+d+o,L=b+A+a,I=Il(s,s.VERTEX_SHADER,E),C=Il(s,s.FRAGMENT_SHADER,L);s.attachShader(u,I),s.attachShader(u,C),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function G(Y){if(i.debug.checkShaderErrors){let it=s.getProgramInfoLog(u).trim(),U=s.getShaderInfoLog(I).trim(),k=s.getShaderInfoLog(C).trim(),W=!0,Q=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,I,C);else{let Z=Dl(s,I,"vertex"),J=Dl(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Program Info Log: `+it+`
`+Z+`
`+J)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(U===""||k==="")&&(Q=!1);Q&&(Y.diagnostics={runnable:W,programLog:it,vertexShader:{log:U,prefix:d},fragmentShader:{log:k,prefix:A}})}s.deleteShader(I),s.deleteShader(C),S=new Ui(s,u),T=vm(s,u)}let S;this.getUniforms=function(){return S===void 0&&G(this),S};let T;this.getAttributes=function(){return T===void 0&&G(this),T};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(u,um)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dm++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=I,this.fragmentShader=C,this}var Im=0,Lo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Io(t),e.set(t,n)),n}},Io=class{constructor(t){this.id=Im++,this.code=t,this.usedTimes=0}};function Dm(i,t,e,n,s,r,o){let a=new cs,c=new Lo,h=[],l=s.isWebGL2,f=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return S===0?"uv":`uv${S}`}function u(S,T,H,Y,it){let U=Y.fog,k=it.geometry,W=S.isMeshStandardMaterial?Y.environment:null,Q=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),Z=Q&&Q.mapping===yr?Q.image.height:null,J=x[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let rt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ht=rt!==void 0?rt.length:0,St=0;k.morphAttributes.position!==void 0&&(St=1),k.morphAttributes.normal!==void 0&&(St=2),k.morphAttributes.color!==void 0&&(St=3);let q,j,ft,It;if(J){let M=un[J];q=M.vertexShader,j=M.fragmentShader}else q=S.vertexShader,j=S.fragmentShader,c.update(S),ft=c.getVertexShaderID(S),It=c.getFragmentShaderID(S);let Dt=i.getRenderTarget(),Xt=it.isInstancedMesh===!0,qt=it.isBatchedMesh===!0,Ot=!!S.map,Zt=!!S.matcap,V=!!Q,ue=!!S.aoMap,wt=!!S.lightMap,kt=!!S.bumpMap,Rt=!!S.normalMap,ce=!!S.displacementMap,Ht=!!S.emissiveMap,w=!!S.metalnessMap,v=!!S.roughnessMap,X=S.anisotropy>0,lt=S.clearcoat>0,st=S.iridescence>0,ct=S.sheen>0,Pt=S.transmission>0,Mt=X&&!!S.anisotropyMap,Tt=lt&&!!S.clearcoatMap,Ft=lt&&!!S.clearcoatNormalMap,Nt=lt&&!!S.clearcoatRoughnessMap,et=st&&!!S.iridescenceMap,zt=st&&!!S.iridescenceThicknessMap,D=ct&&!!S.sheenColorMap,nt=ct&&!!S.sheenRoughnessMap,gt=!!S.specularMap,ot=!!S.specularColorMap,mt=!!S.specularIntensityMap,Yt=Pt&&!!S.transmissionMap,se=Pt&&!!S.thicknessMap,Jt=!!S.gradientMap,ut=!!S.alphaMap,O=S.alphaTest>0,_t=!!S.alphaHash,xt=!!S.extensions,Ct=!!k.attributes.uv1,Ut=!!k.attributes.uv2,ee=!!k.attributes.uv3,oe=kn;return S.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(oe=i.toneMapping),{isWebGL2:l,shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:q,fragmentShader:j,defines:S.defines,customVertexShaderID:ft,customFragmentShaderID:It,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:qt,instancing:Xt,instancingColor:Xt&&it.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:An,map:Ot,matcap:Zt,envMap:V,envMapMode:V&&Q.mapping,envMapCubeUVHeight:Z,aoMap:ue,lightMap:wt,bumpMap:kt,normalMap:Rt,displacementMap:p&&ce,emissiveMap:Ht,normalMapObjectSpace:Rt&&S.normalMapType===Fh,normalMapTangentSpace:Rt&&S.normalMapType===ac,metalnessMap:w,roughnessMap:v,anisotropy:X,anisotropyMap:Mt,clearcoat:lt,clearcoatMap:Tt,clearcoatNormalMap:Ft,clearcoatRoughnessMap:Nt,iridescence:st,iridescenceMap:et,iridescenceThicknessMap:zt,sheen:ct,sheenColorMap:D,sheenRoughnessMap:nt,specularMap:gt,specularColorMap:ot,specularIntensityMap:mt,transmission:Pt,transmissionMap:Yt,thicknessMap:se,gradientMap:Jt,opaque:S.transparent===!1&&S.blending===Ii,alphaMap:ut,alphaTest:O,alphaHash:_t,combine:S.combine,mapUv:Ot&&g(S.map.channel),aoMapUv:ue&&g(S.aoMap.channel),lightMapUv:wt&&g(S.lightMap.channel),bumpMapUv:kt&&g(S.bumpMap.channel),normalMapUv:Rt&&g(S.normalMap.channel),displacementMapUv:ce&&g(S.displacementMap.channel),emissiveMapUv:Ht&&g(S.emissiveMap.channel),metalnessMapUv:w&&g(S.metalnessMap.channel),roughnessMapUv:v&&g(S.roughnessMap.channel),anisotropyMapUv:Mt&&g(S.anisotropyMap.channel),clearcoatMapUv:Tt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:D&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:nt&&g(S.sheenRoughnessMap.channel),specularMapUv:gt&&g(S.specularMap.channel),specularColorMapUv:ot&&g(S.specularColorMap.channel),specularIntensityMapUv:mt&&g(S.specularIntensityMap.channel),transmissionMapUv:Yt&&g(S.transmissionMap.channel),thicknessMapUv:se&&g(S.thicknessMap.channel),alphaMapUv:ut&&g(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Rt||X),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,vertexUv1s:Ct,vertexUv2s:Ut,vertexUv3s:ee,pointsUvs:it.isPoints===!0&&!!k.attributes.uv&&(Ot||ut),fog:!!U,useFog:S.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:it.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:St,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ot&&S.map.isVideoTexture===!0&&he.getTransfer(S.map.colorSpace)===de,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===on,flipSided:S.side===Ge,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:xt&&S.extensions.derivatives===!0,extensionFragDepth:xt&&S.extensions.fragDepth===!0,extensionDrawBuffers:xt&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:xt&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:xt&&S.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:l||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:l||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:l||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function d(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let H in S.defines)T.push(H),T.push(S.defines[H]);return S.isRawShaderMaterial===!1&&(A(T,S),b(T,S),T.push(i.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function A(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function b(S,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),S.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),S.push(a.mask)}function E(S){let T=x[S.type],H;if(T){let Y=un[T];H=Mu.clone(Y.uniforms)}else H=S.uniforms;return H}function L(S,T){let H;for(let Y=0,it=h.length;Y<it;Y++){let U=h[Y];if(U.cacheKey===T){H=U,++H.usedTimes;break}}return H===void 0&&(H=new Lm(i,T,S,r),h.push(H)),H}function I(S){if(--S.usedTimes===0){let T=h.indexOf(S);h[T]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function G(){c.dispose()}return{getParameters:u,getProgramCacheKey:d,getUniforms:E,acquireProgram:L,releaseProgram:I,releaseShaderCache:C,programs:h,dispose:G}}function Um(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Nm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,p,m,x,g,u){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:m,groupOrder:x,renderOrder:f.renderOrder,z:g,group:u},i[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=m,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=g,d.group=u),t++,d}function a(f,p,m,x,g,u){let d=o(f,p,m,x,g,u);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):e.push(d)}function c(f,p,m,x,g,u){let d=o(f,p,m,x,g,u);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function h(f,p){e.length>1&&e.sort(f||Nm),n.length>1&&n.sort(p||zl),s.length>1&&s.sort(p||zl)}function l(){for(let f=t,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:l,sort:h}}function Om(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Bl,i.set(n,[o])):s>=r.length?(o=new Bl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new re};break;case"SpotLight":e={position:new B,direction:new B,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function zm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Bm=0;function km(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hm(i,t){let e=new Fm,n=zm(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)s.probe.push(new B);let r=new B,o=new Me,a=new Me;function c(l,f){let p=0,m=0,x=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let g=0,u=0,d=0,A=0,b=0,E=0,L=0,I=0,C=0,G=0,S=0;l.sort(km);let T=f===!0?Math.PI:1;for(let Y=0,it=l.length;Y<it;Y++){let U=l[Y],k=U.color,W=U.intensity,Q=U.distance,Z=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)p+=k.r*W*T,m+=k.g*W*T,x+=k.b*W*T;else if(U.isLightProbe){for(let J=0;J<9;J++)s.probe[J].addScaledVector(U.sh.coefficients[J],W);S++}else if(U.isDirectionalLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity*T),U.castShadow){let rt=U.shadow,ht=n.get(U);ht.shadowBias=rt.bias,ht.shadowNormalBias=rt.normalBias,ht.shadowRadius=rt.radius,ht.shadowMapSize=rt.mapSize,s.directionalShadow[g]=ht,s.directionalShadowMap[g]=Z,s.directionalShadowMatrix[g]=U.shadow.matrix,E++}s.directional[g]=J,g++}else if(U.isSpotLight){let J=e.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(k).multiplyScalar(W*T),J.distance=Q,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,s.spot[d]=J;let rt=U.shadow;if(U.map&&(s.spotLightMap[C]=U.map,C++,rt.updateMatrices(U),U.castShadow&&G++),s.spotLightMatrix[d]=rt.matrix,U.castShadow){let ht=n.get(U);ht.shadowBias=rt.bias,ht.shadowNormalBias=rt.normalBias,ht.shadowRadius=rt.radius,ht.shadowMapSize=rt.mapSize,s.spotShadow[d]=ht,s.spotShadowMap[d]=Z,I++}d++}else if(U.isRectAreaLight){let J=e.get(U);J.color.copy(k).multiplyScalar(W),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),s.rectArea[A]=J,A++}else if(U.isPointLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity*T),J.distance=U.distance,J.decay=U.decay,U.castShadow){let rt=U.shadow,ht=n.get(U);ht.shadowBias=rt.bias,ht.shadowNormalBias=rt.normalBias,ht.shadowRadius=rt.radius,ht.shadowMapSize=rt.mapSize,ht.shadowCameraNear=rt.camera.near,ht.shadowCameraFar=rt.camera.far,s.pointShadow[u]=ht,s.pointShadowMap[u]=Z,s.pointShadowMatrix[u]=U.shadow.matrix,L++}s.point[u]=J,u++}else if(U.isHemisphereLight){let J=e.get(U);J.skyColor.copy(U.color).multiplyScalar(W*T),J.groundColor.copy(U.groundColor).multiplyScalar(W*T),s.hemi[b]=J,b++}}A>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=vt.LTC_FLOAT_1,s.rectAreaLTC2=vt.LTC_FLOAT_2):(s.rectAreaLTC1=vt.LTC_HALF_1,s.rectAreaLTC2=vt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=vt.LTC_FLOAT_1,s.rectAreaLTC2=vt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=vt.LTC_HALF_1,s.rectAreaLTC2=vt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=m,s.ambient[2]=x;let H=s.hash;(H.directionalLength!==g||H.pointLength!==u||H.spotLength!==d||H.rectAreaLength!==A||H.hemiLength!==b||H.numDirectionalShadows!==E||H.numPointShadows!==L||H.numSpotShadows!==I||H.numSpotMaps!==C||H.numLightProbes!==S)&&(s.directional.length=g,s.spot.length=d,s.rectArea.length=A,s.point.length=u,s.hemi.length=b,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=I,s.spotShadowMap.length=I,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=I+C-G,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=S,H.directionalLength=g,H.pointLength=u,H.spotLength=d,H.rectAreaLength=A,H.hemiLength=b,H.numDirectionalShadows=E,H.numPointShadows=L,H.numSpotShadows=I,H.numSpotMaps=C,H.numLightProbes=S,s.version=Bm++)}function h(l,f){let p=0,m=0,x=0,g=0,u=0,d=f.matrixWorldInverse;for(let A=0,b=l.length;A<b;A++){let E=l[A];if(E.isDirectionalLight){let L=s.directional[p];L.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(d),p++}else if(E.isSpotLight){let L=s.spot[x];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(d),L.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(d),x++}else if(E.isRectAreaLight){let L=s.rectArea[g];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(d),a.identity(),o.copy(E.matrixWorld),o.premultiply(d),a.extractRotation(o),L.halfWidth.set(E.width*.5,0,0),L.halfHeight.set(0,E.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let L=s.point[m];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(d),m++}else if(E.isHemisphereLight){let L=s.hemi[u];L.direction.setFromMatrixPosition(E.matrixWorld),L.direction.transformDirection(d),u++}}}return{setup:c,setupView:h,state:s}}function kl(i,t){let e=new Hm(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(f){n.push(f)}function a(f){s.push(f)}function c(f){e.setup(n,f)}function h(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a}}function Vm(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new kl(i,t),e.set(r,[c])):o>=a.length?(c=new kl(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Do=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Gm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wm=`uniform sampler2D shadow_pass;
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
}`;function Xm(i,t,e){let n=new hs,s=new Wt,r=new Wt,o=new pe,a=new Do({depthPacking:Oh}),c=new Uo,h={},l=e.maxTextureSize,f={[Vn]:Ge,[Ge]:Vn,[on]:on},p=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Gm,fragmentShader:Wm}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let x=new fn;x.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ue(x,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jl;let d=this.type;this.render=function(I,C,G){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||I.length===0)return;let S=i.getRenderTarget(),T=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Bn),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let it=d!==En&&this.type===En,U=d===En&&this.type!==En;for(let k=0,W=I.length;k<W;k++){let Q=I[k],Z=Q.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let J=Z.getFrameExtents();if(s.multiply(J),r.copy(Z.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/J.x),s.x=r.x*J.x,Z.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/J.y),s.y=r.y*J.y,Z.mapSize.y=r.y)),Z.map===null||it===!0||U===!0){let ht=this.type!==En?{minFilter:He,magFilter:He}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Rn(s.x,s.y,ht),Z.map.texture.name=Q.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let rt=Z.getViewportCount();for(let ht=0;ht<rt;ht++){let St=Z.getViewport(ht);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),Y.viewport(o),Z.updateMatrices(Q,ht),n=Z.getFrustum(),E(C,G,Z.camera,Q,this.type)}Z.isPointLightShadow!==!0&&this.type===En&&A(Z,G),Z.needsUpdate=!1}d=this.type,u.needsUpdate=!1,i.setRenderTarget(S,T,H)};function A(I,C){let G=t.update(g);p.defines.VSM_SAMPLES!==I.blurSamples&&(p.defines.VSM_SAMPLES=I.blurSamples,m.defines.VSM_SAMPLES=I.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Rn(s.x,s.y)),p.uniforms.shadow_pass.value=I.map.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(C,null,G,p,g,null),m.uniforms.shadow_pass.value=I.mapPass.texture,m.uniforms.resolution.value=I.mapSize,m.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(C,null,G,m,g,null)}function b(I,C,G,S){let T=null,H=G.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(H!==void 0)T=H;else if(T=G.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let Y=T.uuid,it=C.uuid,U=h[Y];U===void 0&&(U={},h[Y]=U);let k=U[it];k===void 0&&(k=T.clone(),U[it]=k,C.addEventListener("dispose",L)),T=k}if(T.visible=C.visible,T.wireframe=C.wireframe,S===En?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:f[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,G.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let Y=i.properties.get(T);Y.light=G}return T}function E(I,C,G,S,T){if(I.visible===!1)return;if(I.layers.test(C.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&T===En)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,I.matrixWorld);let it=t.update(I),U=I.material;if(Array.isArray(U)){let k=it.groups;for(let W=0,Q=k.length;W<Q;W++){let Z=k[W],J=U[Z.materialIndex];if(J&&J.visible){let rt=b(I,J,S,T);I.onBeforeShadow(i,I,C,G,it,rt,Z),i.renderBufferDirect(G,null,it,rt,I,Z),I.onAfterShadow(i,I,C,G,it,rt,Z)}}}else if(U.visible){let k=b(I,U,S,T);I.onBeforeShadow(i,I,C,G,it,k,null),i.renderBufferDirect(G,null,it,k,I,null),I.onAfterShadow(i,I,C,G,it,k,null)}}let Y=I.children;for(let it=0,U=Y.length;it<U;it++)E(Y[it],C,G,S,T)}function L(I){I.target.removeEventListener("dispose",L);for(let G in h){let S=h[G],T=I.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}function qm(i,t,e){let n=e.isWebGL2;function s(){let O=!1,_t=new pe,xt=null,Ct=new pe(0,0,0,0);return{setMask:function(Ut){xt!==Ut&&!O&&(i.colorMask(Ut,Ut,Ut,Ut),xt=Ut)},setLocked:function(Ut){O=Ut},setClear:function(Ut,ee,oe,ge,M){M===!0&&(Ut*=ge,ee*=ge,oe*=ge),_t.set(Ut,ee,oe,ge),Ct.equals(_t)===!1&&(i.clearColor(Ut,ee,oe,ge),Ct.copy(_t))},reset:function(){O=!1,xt=null,Ct.set(-1,0,0,0)}}}function r(){let O=!1,_t=null,xt=null,Ct=null;return{setTest:function(Ut){Ut?qt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(Ut){_t!==Ut&&!O&&(i.depthMask(Ut),_t=Ut)},setFunc:function(Ut){if(xt!==Ut){switch(Ut){case dh:i.depthFunc(i.NEVER);break;case fh:i.depthFunc(i.ALWAYS);break;case ph:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case mh:i.depthFunc(i.EQUAL);break;case gh:i.depthFunc(i.GEQUAL);break;case xh:i.depthFunc(i.GREATER);break;case _h:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Ut}},setLocked:function(Ut){O=Ut},setClear:function(Ut){Ct!==Ut&&(i.clearDepth(Ut),Ct=Ut)},reset:function(){O=!1,_t=null,xt=null,Ct=null}}}function o(){let O=!1,_t=null,xt=null,Ct=null,Ut=null,ee=null,oe=null,ge=null,M=null;return{setTest:function(F){O||(F?qt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(F){_t!==F&&!O&&(i.stencilMask(F),_t=F)},setFunc:function(F,$,P){(xt!==F||Ct!==$||Ut!==P)&&(i.stencilFunc(F,$,P),xt=F,Ct=$,Ut=P)},setOp:function(F,$,P){(ee!==F||oe!==$||ge!==P)&&(i.stencilOp(F,$,P),ee=F,oe=$,ge=P)},setLocked:function(F){O=F},setClear:function(F){M!==F&&(i.clearStencil(F),M=F)},reset:function(){O=!1,_t=null,xt=null,Ct=null,Ut=null,ee=null,oe=null,ge=null,M=null}}}let a=new s,c=new r,h=new o,l=new WeakMap,f=new WeakMap,p={},m={},x=new WeakMap,g=[],u=null,d=!1,A=null,b=null,E=null,L=null,I=null,C=null,G=null,S=new re(0,0,0),T=0,H=!1,Y=null,it=null,U=null,k=null,W=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,J=0,rt=i.getParameter(i.VERSION);rt.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(rt)[1]),Z=J>=1):rt.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),Z=J>=2);let ht=null,St={},q=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),ft=new pe().fromArray(q),It=new pe().fromArray(j);function Dt(O,_t,xt,Ct){let Ut=new Uint8Array(4),ee=i.createTexture();i.bindTexture(O,ee),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<xt;oe++)n&&(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)?i.texImage3D(_t,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(_t+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return ee}let Xt={};Xt[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Xt[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Xt[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xt[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),h.setClear(0),qt(i.DEPTH_TEST),c.setFunc(Vs),Ht(!1),w(ya),qt(i.CULL_FACE),Rt(Bn);function qt(O){p[O]!==!0&&(i.enable(O),p[O]=!0)}function Ot(O){p[O]!==!1&&(i.disable(O),p[O]=!1)}function Zt(O,_t){return m[O]!==_t?(i.bindFramebuffer(O,_t),m[O]=_t,n&&(O===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=_t),O===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=_t)),!0):!1}function V(O,_t){let xt=g,Ct=!1;if(O)if(xt=x.get(_t),xt===void 0&&(xt=[],x.set(_t,xt)),O.isWebGLMultipleRenderTargets){let Ut=O.texture;if(xt.length!==Ut.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,oe=Ut.length;ee<oe;ee++)xt[ee]=i.COLOR_ATTACHMENT0+ee;xt.length=Ut.length,Ct=!0}}else xt[0]!==i.COLOR_ATTACHMENT0&&(xt[0]=i.COLOR_ATTACHMENT0,Ct=!0);else xt[0]!==i.BACK&&(xt[0]=i.BACK,Ct=!0);Ct&&(e.isWebGL2?i.drawBuffers(xt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(xt))}function ue(O){return u!==O?(i.useProgram(O),u=O,!0):!1}let wt={[ti]:i.FUNC_ADD,[Kc]:i.FUNC_SUBTRACT,[jc]:i.FUNC_REVERSE_SUBTRACT};if(n)wt[Sa]=i.MIN,wt[Ea]=i.MAX;else{let O=t.get("EXT_blend_minmax");O!==null&&(wt[Sa]=O.MIN_EXT,wt[Ea]=O.MAX_EXT)}let kt={[Qc]:i.ZERO,[th]:i.ONE,[eh]:i.SRC_COLOR,[go]:i.SRC_ALPHA,[ah]:i.SRC_ALPHA_SATURATE,[rh]:i.DST_COLOR,[ih]:i.DST_ALPHA,[nh]:i.ONE_MINUS_SRC_COLOR,[xo]:i.ONE_MINUS_SRC_ALPHA,[oh]:i.ONE_MINUS_DST_COLOR,[sh]:i.ONE_MINUS_DST_ALPHA,[lh]:i.CONSTANT_COLOR,[ch]:i.ONE_MINUS_CONSTANT_COLOR,[hh]:i.CONSTANT_ALPHA,[uh]:i.ONE_MINUS_CONSTANT_ALPHA};function Rt(O,_t,xt,Ct,Ut,ee,oe,ge,M,F){if(O===Bn){d===!0&&(Ot(i.BLEND),d=!1);return}if(d===!1&&(qt(i.BLEND),d=!0),O!==Jc){if(O!==A||F!==H){if((b!==ti||I!==ti)&&(i.blendEquation(i.FUNC_ADD),b=ti,I=ti),F)switch(O){case Ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFunc(i.ONE,i.ONE);break;case Ma:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ba:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ma:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ba:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}E=null,L=null,C=null,G=null,S.set(0,0,0),T=0,A=O,H=F}return}Ut=Ut||_t,ee=ee||xt,oe=oe||Ct,(_t!==b||Ut!==I)&&(i.blendEquationSeparate(wt[_t],wt[Ut]),b=_t,I=Ut),(xt!==E||Ct!==L||ee!==C||oe!==G)&&(i.blendFuncSeparate(kt[xt],kt[Ct],kt[ee],kt[oe]),E=xt,L=Ct,C=ee,G=oe),(ge.equals(S)===!1||M!==T)&&(i.blendColor(ge.r,ge.g,ge.b,M),S.copy(ge),T=M),A=O,H=!1}function ce(O,_t){O.side===on?Ot(i.CULL_FACE):qt(i.CULL_FACE);let xt=O.side===Ge;_t&&(xt=!xt),Ht(xt),O.blending===Ii&&O.transparent===!1?Rt(Bn):Rt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),c.setFunc(O.depthFunc),c.setTest(O.depthTest),c.setMask(O.depthWrite),a.setMask(O.colorWrite);let Ct=O.stencilWrite;h.setTest(Ct),Ct&&(h.setMask(O.stencilWriteMask),h.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),h.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),X(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?qt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(O){Y!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),Y=O)}function w(O){O!==Yc?(qt(i.CULL_FACE),O!==it&&(O===ya?i.cullFace(i.BACK):O===$c?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),it=O}function v(O){O!==U&&(Z&&i.lineWidth(O),U=O)}function X(O,_t,xt){O?(qt(i.POLYGON_OFFSET_FILL),(k!==_t||W!==xt)&&(i.polygonOffset(_t,xt),k=_t,W=xt)):Ot(i.POLYGON_OFFSET_FILL)}function lt(O){O?qt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function st(O){O===void 0&&(O=i.TEXTURE0+Q-1),ht!==O&&(i.activeTexture(O),ht=O)}function ct(O,_t,xt){xt===void 0&&(ht===null?xt=i.TEXTURE0+Q-1:xt=ht);let Ct=St[xt];Ct===void 0&&(Ct={type:void 0,texture:void 0},St[xt]=Ct),(Ct.type!==O||Ct.texture!==_t)&&(ht!==xt&&(i.activeTexture(xt),ht=xt),i.bindTexture(O,_t||Xt[O]),Ct.type=O,Ct.texture=_t)}function Pt(){let O=St[ht];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Mt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function D(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(O){ft.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ft.copy(O))}function Yt(O){It.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),It.copy(O))}function se(O,_t){let xt=f.get(_t);xt===void 0&&(xt=new WeakMap,f.set(_t,xt));let Ct=xt.get(O);Ct===void 0&&(Ct=i.getUniformBlockIndex(_t,O.name),xt.set(O,Ct))}function Jt(O,_t){let Ct=f.get(_t).get(O);l.get(_t)!==Ct&&(i.uniformBlockBinding(_t,Ct,O.__bindingPointIndex),l.set(_t,Ct))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},ht=null,St={},m={},x=new WeakMap,g=[],u=null,d=!1,A=null,b=null,E=null,L=null,I=null,C=null,G=null,S=new re(0,0,0),T=0,H=!1,Y=null,it=null,U=null,k=null,W=null,ft.set(0,0,i.canvas.width,i.canvas.height),It.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),h.reset()}return{buffers:{color:a,depth:c,stencil:h},enable:qt,disable:Ot,bindFramebuffer:Zt,drawBuffers:V,useProgram:ue,setBlending:Rt,setMaterial:ce,setFlipSided:Ht,setCullFace:w,setLineWidth:v,setPolygonOffset:X,setScissorTest:lt,activeTexture:st,bindTexture:ct,unbindTexture:Pt,compressedTexImage2D:Mt,compressedTexImage3D:Tt,texImage2D:gt,texImage3D:ot,updateUBOMapping:se,uniformBlockBinding:Jt,texStorage2D:D,texStorage3D:nt,texSubImage2D:Ft,texSubImage3D:Nt,compressedTexSubImage2D:et,compressedTexSubImage3D:zt,scissor:mt,viewport:Yt,reset:ut}}function Ym(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new WeakMap,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(w,v){return m?new OffscreenCanvas(w,v):Js("canvas")}function g(w,v,X,lt){let st=1;if((w.width>lt||w.height>lt)&&(st=lt/Math.max(w.width,w.height)),st<1||v===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let ct=v?Zs:Math.floor,Pt=ct(st*w.width),Mt=ct(st*w.height);f===void 0&&(f=x(Pt,Mt));let Tt=X?x(Pt,Mt):f;return Tt.width=Pt,Tt.height=Mt,Tt.getContext("2d").drawImage(w,0,0,Pt,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+Pt+"x"+Mt+")."),Tt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function u(w){return bo(w.width)&&bo(w.height)}function d(w){return a?!1:w.wrapS!==an||w.wrapT!==an||w.minFilter!==He&&w.minFilter!==je}function A(w,v){return w.generateMipmaps&&v&&w.minFilter!==He&&w.minFilter!==je}function b(w){i.generateMipmap(w)}function E(w,v,X,lt,st=!1){if(a===!1)return v;if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ct=v;if(v===i.RED&&(X===i.FLOAT&&(ct=i.R32F),X===i.HALF_FLOAT&&(ct=i.R16F),X===i.UNSIGNED_BYTE&&(ct=i.R8)),v===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ct=i.R8UI),X===i.UNSIGNED_SHORT&&(ct=i.R16UI),X===i.UNSIGNED_INT&&(ct=i.R32UI),X===i.BYTE&&(ct=i.R8I),X===i.SHORT&&(ct=i.R16I),X===i.INT&&(ct=i.R32I)),v===i.RG&&(X===i.FLOAT&&(ct=i.RG32F),X===i.HALF_FLOAT&&(ct=i.RG16F),X===i.UNSIGNED_BYTE&&(ct=i.RG8)),v===i.RGBA){let Pt=st?Xs:he.getTransfer(lt);X===i.FLOAT&&(ct=i.RGBA32F),X===i.HALF_FLOAT&&(ct=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ct=Pt===de?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function L(w,v,X){return A(w,X)===!0||w.isFramebufferTexture&&w.minFilter!==He&&w.minFilter!==je?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function I(w){return w===He||w===wa||w===Fr?i.NEAREST:i.LINEAR}function C(w){let v=w.target;v.removeEventListener("dispose",C),S(v),v.isVideoTexture&&l.delete(v)}function G(w){let v=w.target;v.removeEventListener("dispose",G),H(v)}function S(w){let v=n.get(w);if(v.__webglInit===void 0)return;let X=w.source,lt=p.get(X);if(lt){let st=lt[v.__cacheKey];st.usedTimes--,st.usedTimes===0&&T(w),Object.keys(lt).length===0&&p.delete(X)}n.remove(w)}function T(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let X=w.source,lt=p.get(X);delete lt[v.__cacheKey],o.memory.textures--}function H(w){let v=w.texture,X=n.get(w),lt=n.get(v);if(lt.__webglTexture!==void 0&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(X.__webglFramebuffer[st]))for(let ct=0;ct<X.__webglFramebuffer[st].length;ct++)i.deleteFramebuffer(X.__webglFramebuffer[st][ct]);else i.deleteFramebuffer(X.__webglFramebuffer[st]);X.__webglDepthbuffer&&i.deleteRenderbuffer(X.__webglDepthbuffer[st])}else{if(Array.isArray(X.__webglFramebuffer))for(let st=0;st<X.__webglFramebuffer.length;st++)i.deleteFramebuffer(X.__webglFramebuffer[st]);else i.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&i.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&i.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let st=0;st<X.__webglColorRenderbuffer.length;st++)X.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(X.__webglColorRenderbuffer[st]);X.__webglDepthRenderbuffer&&i.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let st=0,ct=v.length;st<ct;st++){let Pt=n.get(v[st]);Pt.__webglTexture&&(i.deleteTexture(Pt.__webglTexture),o.memory.textures--),n.remove(v[st])}n.remove(v),n.remove(w)}let Y=0;function it(){Y=0}function U(){let w=Y;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),Y+=1,w}function k(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function W(w,v){let X=n.get(w);if(w.isVideoTexture&&ce(w),w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){let lt=w.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ft(X,w,v);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+v)}function Q(w,v){let X=n.get(w);if(w.version>0&&X.__version!==w.version){ft(X,w,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+v)}function Z(w,v){let X=n.get(w);if(w.version>0&&X.__version!==w.version){ft(X,w,v);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+v)}function J(w,v){let X=n.get(w);if(w.version>0&&X.__version!==w.version){It(X,w,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+v)}let rt={[rs]:i.REPEAT,[an]:i.CLAMP_TO_EDGE,[vo]:i.MIRRORED_REPEAT},ht={[He]:i.NEAREST,[wa]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[Th]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},St={[zh]:i.NEVER,[Wh]:i.ALWAYS,[Bh]:i.LESS,[lc]:i.LEQUAL,[kh]:i.EQUAL,[Gh]:i.GEQUAL,[Hh]:i.GREATER,[Vh]:i.NOTEQUAL};function q(w,v,X){if(X?(i.texParameteri(w,i.TEXTURE_WRAP_S,rt[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,rt[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,rt[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ht[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ht[v.minFilter])):(i.texParameteri(w,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(w,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(v.wrapS!==an||v.wrapT!==an)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(w,i.TEXTURE_MAG_FILTER,I(v.magFilter)),i.texParameteri(w,i.TEXTURE_MIN_FILTER,I(v.minFilter)),v.minFilter!==He&&v.minFilter!==je&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,St[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let lt=t.get("EXT_texture_filter_anisotropic");if(v.magFilter===He||v.minFilter!==Fr&&v.minFilter!==os||v.type===zn&&t.has("OES_texture_float_linear")===!1||a===!1&&v.type===as&&t.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||n.get(v).__currentAnisotropy)&&(i.texParameterf(w,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy)}}function j(w,v){let X=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",C));let lt=v.source,st=p.get(lt);st===void 0&&(st={},p.set(lt,st));let ct=k(v);if(ct!==w.__cacheKey){st[ct]===void 0&&(st[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),st[ct].usedTimes++;let Pt=st[w.__cacheKey];Pt!==void 0&&(st[w.__cacheKey].usedTimes--,Pt.usedTimes===0&&T(v)),w.__cacheKey=ct,w.__webglTexture=st[ct].texture}return X}function ft(w,v,X){let lt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(lt=i.TEXTURE_3D);let st=j(w,v),ct=v.source;e.bindTexture(lt,w.__webglTexture,i.TEXTURE0+X);let Pt=n.get(ct);if(ct.version!==Pt.__version||st===!0){e.activeTexture(i.TEXTURE0+X);let Mt=he.getPrimaries(he.workingColorSpace),Tt=v.colorSpace===Qe?null:he.getPrimaries(v.colorSpace),Ft=v.colorSpace===Qe||Mt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let Nt=d(v)&&u(v.image)===!1,et=g(v.image,Nt,!1,s.maxTextureSize);et=Ht(v,et);let zt=u(et)||a,D=r.convert(v.format,v.colorSpace),nt=r.convert(v.type),gt=E(v.internalFormat,D,nt,v.colorSpace,v.isVideoTexture);q(lt,v,zt);let ot,mt=v.mipmaps,Yt=a&&v.isVideoTexture!==!0&&gt!==rc,se=Pt.__version===void 0||st===!0,Jt=L(v,et,zt);if(v.isDepthTexture)gt=i.DEPTH_COMPONENT,a?v.type===zn?gt=i.DEPTH_COMPONENT32F:v.type===Fn?gt=i.DEPTH_COMPONENT24:v.type===ni?gt=i.DEPTH24_STENCIL8:gt=i.DEPTH_COMPONENT16:v.type===zn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===ii&&gt===i.DEPTH_COMPONENT&&v.type!==ea&&v.type!==Fn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=Fn,nt=r.convert(v.type)),v.format===Fi&&gt===i.DEPTH_COMPONENT&&(gt=i.DEPTH_STENCIL,v.type!==ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=ni,nt=r.convert(v.type))),se&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,gt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,gt,et.width,et.height,0,D,nt,null));else if(v.isDataTexture)if(mt.length>0&&zt){Yt&&se&&e.texStorage2D(i.TEXTURE_2D,Jt,gt,mt[0].width,mt[0].height);for(let ut=0,O=mt.length;ut<O;ut++)ot=mt[ut],Yt?e.texSubImage2D(i.TEXTURE_2D,ut,0,0,ot.width,ot.height,D,nt,ot.data):e.texImage2D(i.TEXTURE_2D,ut,gt,ot.width,ot.height,0,D,nt,ot.data);v.generateMipmaps=!1}else Yt?(se&&e.texStorage2D(i.TEXTURE_2D,Jt,gt,et.width,et.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,et.width,et.height,D,nt,et.data)):e.texImage2D(i.TEXTURE_2D,0,gt,et.width,et.height,0,D,nt,et.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Yt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,gt,mt[0].width,mt[0].height,et.depth);for(let ut=0,O=mt.length;ut<O;ut++)ot=mt[ut],v.format!==ln?D!==null?Yt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,ot.width,ot.height,et.depth,D,ot.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,gt,ot.width,ot.height,et.depth,0,ot.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,ot.width,ot.height,et.depth,D,nt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,gt,ot.width,ot.height,et.depth,0,D,nt,ot.data)}else{Yt&&se&&e.texStorage2D(i.TEXTURE_2D,Jt,gt,mt[0].width,mt[0].height);for(let ut=0,O=mt.length;ut<O;ut++)ot=mt[ut],v.format!==ln?D!==null?Yt?e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,ot.width,ot.height,D,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,gt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?e.texSubImage2D(i.TEXTURE_2D,ut,0,0,ot.width,ot.height,D,nt,ot.data):e.texImage2D(i.TEXTURE_2D,ut,gt,ot.width,ot.height,0,D,nt,ot.data)}else if(v.isDataArrayTexture)Yt?(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,gt,et.width,et.height,et.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,D,nt,et.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,et.width,et.height,et.depth,0,D,nt,et.data);else if(v.isData3DTexture)Yt?(se&&e.texStorage3D(i.TEXTURE_3D,Jt,gt,et.width,et.height,et.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,D,nt,et.data)):e.texImage3D(i.TEXTURE_3D,0,gt,et.width,et.height,et.depth,0,D,nt,et.data);else if(v.isFramebufferTexture){if(se)if(Yt)e.texStorage2D(i.TEXTURE_2D,Jt,gt,et.width,et.height);else{let ut=et.width,O=et.height;for(let _t=0;_t<Jt;_t++)e.texImage2D(i.TEXTURE_2D,_t,gt,ut,O,0,D,nt,null),ut>>=1,O>>=1}}else if(mt.length>0&&zt){Yt&&se&&e.texStorage2D(i.TEXTURE_2D,Jt,gt,mt[0].width,mt[0].height);for(let ut=0,O=mt.length;ut<O;ut++)ot=mt[ut],Yt?e.texSubImage2D(i.TEXTURE_2D,ut,0,0,D,nt,ot):e.texImage2D(i.TEXTURE_2D,ut,gt,D,nt,ot);v.generateMipmaps=!1}else Yt?(se&&e.texStorage2D(i.TEXTURE_2D,Jt,gt,et.width,et.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,D,nt,et)):e.texImage2D(i.TEXTURE_2D,0,gt,D,nt,et);A(v,zt)&&b(lt),Pt.__version=ct.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function It(w,v,X){if(v.image.length!==6)return;let lt=j(w,v),st=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+X);let ct=n.get(st);if(st.version!==ct.__version||lt===!0){e.activeTexture(i.TEXTURE0+X);let Pt=he.getPrimaries(he.workingColorSpace),Mt=v.colorSpace===Qe?null:he.getPrimaries(v.colorSpace),Tt=v.colorSpace===Qe||Pt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Ft=v.isCompressedTexture||v.image[0].isCompressedTexture,Nt=v.image[0]&&v.image[0].isDataTexture,et=[];for(let ut=0;ut<6;ut++)!Ft&&!Nt?et[ut]=g(v.image[ut],!1,!0,s.maxCubemapSize):et[ut]=Nt?v.image[ut].image:v.image[ut],et[ut]=Ht(v,et[ut]);let zt=et[0],D=u(zt)||a,nt=r.convert(v.format,v.colorSpace),gt=r.convert(v.type),ot=E(v.internalFormat,nt,gt,v.colorSpace),mt=a&&v.isVideoTexture!==!0,Yt=ct.__version===void 0||lt===!0,se=L(v,zt,D);q(i.TEXTURE_CUBE_MAP,v,D);let Jt;if(Ft){mt&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,ot,zt.width,zt.height);for(let ut=0;ut<6;ut++){Jt=et[ut].mipmaps;for(let O=0;O<Jt.length;O++){let _t=Jt[O];v.format!==ln?nt!==null?mt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,O,0,0,_t.width,_t.height,nt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,O,ot,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,O,0,0,_t.width,_t.height,nt,gt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,O,ot,_t.width,_t.height,0,nt,gt,_t.data)}}}else{Jt=v.mipmaps,mt&&Yt&&(Jt.length>0&&se++,e.texStorage2D(i.TEXTURE_CUBE_MAP,se,ot,et[0].width,et[0].height));for(let ut=0;ut<6;ut++)if(Nt){mt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,et[ut].width,et[ut].height,nt,gt,et[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ot,et[ut].width,et[ut].height,0,nt,gt,et[ut].data);for(let O=0;O<Jt.length;O++){let xt=Jt[O].image[ut].image;mt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,O+1,0,0,xt.width,xt.height,nt,gt,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,O+1,ot,xt.width,xt.height,0,nt,gt,xt.data)}}else{mt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,nt,gt,et[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ot,nt,gt,et[ut]);for(let O=0;O<Jt.length;O++){let _t=Jt[O];mt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,O+1,0,0,nt,gt,_t.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,O+1,ot,nt,gt,_t.image[ut])}}}A(v,D)&&b(i.TEXTURE_CUBE_MAP),ct.__version=st.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Dt(w,v,X,lt,st,ct){let Pt=r.convert(X.format,X.colorSpace),Mt=r.convert(X.type),Tt=E(X.internalFormat,Pt,Mt,X.colorSpace);if(!n.get(v).__hasExternalTextures){let Nt=Math.max(1,v.width>>ct),et=Math.max(1,v.height>>ct);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,ct,Tt,Nt,et,v.depth,0,Pt,Mt,null):e.texImage2D(st,ct,Tt,Nt,et,0,Pt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),Rt(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,st,n.get(X).__webglTexture,0,kt(v)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,st,n.get(X).__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(w,v,X){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer&&!v.stencilBuffer){let lt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(X||Rt(v)){let st=v.depthTexture;st&&st.isDepthTexture&&(st.type===zn?lt=i.DEPTH_COMPONENT32F:st.type===Fn&&(lt=i.DEPTH_COMPONENT24));let ct=kt(v);Rt(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,lt,v.width,v.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,lt,v.width,v.height)}else i.renderbufferStorage(i.RENDERBUFFER,lt,v.width,v.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,w)}else if(v.depthBuffer&&v.stencilBuffer){let lt=kt(v);X&&Rt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,i.DEPTH24_STENCIL8,v.width,v.height):Rt(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,i.DEPTH24_STENCIL8,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,w)}else{let lt=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let st=0;st<lt.length;st++){let ct=lt[st],Pt=r.convert(ct.format,ct.colorSpace),Mt=r.convert(ct.type),Tt=E(ct.internalFormat,Pt,Mt,ct.colorSpace),Ft=kt(v);X&&Rt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Tt,v.width,v.height):Rt(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,Tt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),W(v.depthTexture,0);let lt=n.get(v.depthTexture).__webglTexture,st=kt(v);if(v.depthTexture.format===ii)Rt(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(v.depthTexture.format===Fi)Rt(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Ot(w){let v=n.get(w),X=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");qt(v.__webglFramebuffer,w)}else if(X){v.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[lt]),v.__webglDepthbuffer[lt]=i.createRenderbuffer(),Xt(v.__webglDepthbuffer[lt],w,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=i.createRenderbuffer(),Xt(v.__webglDepthbuffer,w,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(w,v,X){let lt=n.get(w);v!==void 0&&Dt(lt.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Ot(w)}function V(w){let v=w.texture,X=n.get(w),lt=n.get(v);w.addEventListener("dispose",G),w.isWebGLMultipleRenderTargets!==!0&&(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=v.version,o.memory.textures++);let st=w.isWebGLCubeRenderTarget===!0,ct=w.isWebGLMultipleRenderTargets===!0,Pt=u(w)||a;if(st){X.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(a&&v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer[Mt]=[];for(let Tt=0;Tt<v.mipmaps.length;Tt++)X.__webglFramebuffer[Mt][Tt]=i.createFramebuffer()}else X.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(a&&v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer=[];for(let Mt=0;Mt<v.mipmaps.length;Mt++)X.__webglFramebuffer[Mt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ct)if(s.drawBuffers){let Mt=w.texture;for(let Tt=0,Ft=Mt.length;Tt<Ft;Tt++){let Nt=n.get(Mt[Tt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&w.samples>0&&Rt(w)===!1){let Mt=ct?v:[v];X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Tt=0;Tt<Mt.length;Tt++){let Ft=Mt[Tt];X.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Tt]);let Nt=r.convert(Ft.format,Ft.colorSpace),et=r.convert(Ft.type),zt=E(Ft.internalFormat,Nt,et,Ft.colorSpace,w.isXRRenderTarget===!0),D=kt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,D,zt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,X.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(X.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),q(i.TEXTURE_CUBE_MAP,v,Pt);for(let Mt=0;Mt<6;Mt++)if(a&&v.mipmaps&&v.mipmaps.length>0)for(let Tt=0;Tt<v.mipmaps.length;Tt++)Dt(X.__webglFramebuffer[Mt][Tt],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Tt);else Dt(X.__webglFramebuffer[Mt],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);A(v,Pt)&&b(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ct){let Mt=w.texture;for(let Tt=0,Ft=Mt.length;Tt<Ft;Tt++){let Nt=Mt[Tt],et=n.get(Nt);e.bindTexture(i.TEXTURE_2D,et.__webglTexture),q(i.TEXTURE_2D,Nt,Pt),Dt(X.__webglFramebuffer,w,Nt,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,0),A(Nt,Pt)&&b(i.TEXTURE_2D)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(a?Mt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Mt,lt.__webglTexture),q(Mt,v,Pt),a&&v.mipmaps&&v.mipmaps.length>0)for(let Tt=0;Tt<v.mipmaps.length;Tt++)Dt(X.__webglFramebuffer[Tt],w,v,i.COLOR_ATTACHMENT0,Mt,Tt);else Dt(X.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,Mt,0);A(v,Pt)&&b(Mt),e.unbindTexture()}w.depthBuffer&&Ot(w)}function ue(w){let v=u(w)||a,X=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let lt=0,st=X.length;lt<st;lt++){let ct=X[lt];if(A(ct,v)){let Pt=w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Mt=n.get(ct).__webglTexture;e.bindTexture(Pt,Mt),b(Pt),e.unbindTexture()}}}function wt(w){if(a&&w.samples>0&&Rt(w)===!1){let v=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],X=w.width,lt=w.height,st=i.COLOR_BUFFER_BIT,ct=[],Pt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(w),Tt=w.isWebGLMultipleRenderTargets===!0;if(Tt)for(let Ft=0;Ft<v.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Ft=0;Ft<v.length;Ft++){ct.push(i.COLOR_ATTACHMENT0+Ft),w.depthBuffer&&ct.push(Pt);let Nt=Mt.__ignoreDepthValues!==void 0?Mt.__ignoreDepthValues:!1;if(Nt===!1&&(w.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),Tt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Ft]),Nt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Pt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Pt])),Tt){let et=n.get(v[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,X,lt,0,0,X,lt,st,i.NEAREST),h&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Ft=0;Ft<v.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Ft]);let Nt=n.get(v[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}}function kt(w){return Math.min(s.maxSamples,w.samples)}function Rt(w){let v=n.get(w);return a&&w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ce(w){let v=o.render.frame;l.get(w)!==v&&(l.set(w,v),w.update())}function Ht(w,v){let X=w.colorSpace,lt=w.format,st=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Mo||X!==An&&X!==Qe&&(he.getTransfer(X)===de?a===!1?t.has("EXT_sRGB")===!0&&lt===ln?(w.format=Mo,w.minFilter=je,w.generateMipmaps=!1):v=Ks.sRGBToLinear(v):(lt!==ln||st!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),v}this.allocateTextureUnit=U,this.resetTextureUnits=it,this.setTexture2D=W,this.setTexture2DArray=Q,this.setTexture3D=Z,this.setTextureCube=J,this.rebindTextures=Zt,this.setupRenderTarget=V,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Rt}function $m(i,t,e){let n=e.isWebGL2;function s(r,o=Qe){let a,c=he.getTransfer(o);if(r===Hn)return i.UNSIGNED_BYTE;if(r===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(r===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Ah)return i.BYTE;if(r===Rh)return i.SHORT;if(r===ea)return i.UNSIGNED_SHORT;if(r===Ql)return i.INT;if(r===Fn)return i.UNSIGNED_INT;if(r===zn)return i.FLOAT;if(r===as)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Ch)return i.ALPHA;if(r===ln)return i.RGBA;if(r===Ph)return i.LUMINANCE;if(r===Lh)return i.LUMINANCE_ALPHA;if(r===ii)return i.DEPTH_COMPONENT;if(r===Fi)return i.DEPTH_STENCIL;if(r===Mo)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Ih)return i.RED;if(r===nc)return i.RED_INTEGER;if(r===Dh)return i.RG;if(r===ic)return i.RG_INTEGER;if(r===sc)return i.RGBA_INTEGER;if(r===zr||r===Br||r===kr||r===Hr)if(c===de)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===zr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Br)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===kr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Hr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===zr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Br)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===kr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Hr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ta||r===Aa||r===Ra||r===Ca)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ta)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Aa)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ra)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ca)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===rc)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Pa||r===La)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Pa)return c===de?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===La)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ia||r===Da||r===Ua||r===Na||r===Oa||r===Fa||r===za||r===Ba||r===ka||r===Ha||r===Va||r===Ga||r===Wa||r===Xa)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Ia)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Da)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ua)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Na)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Oa)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Fa)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===za)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ba)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ka)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ha)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Va)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ga)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Wa)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Xa)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Vr||r===qa||r===Ya)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Vr)return c===de?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===qa)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ya)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Uh||r===$a||r===Za||r===Ja)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Vr)return a.COMPRESSED_RED_RGTC1_EXT;if(r===$a)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Za)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ja)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ni?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var No=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Tn=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zm={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let g of t.hand.values()){let u=e.getJointPose(g,n),d=this._getHandJoint(h,g);u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=u.radius),d.visible=u!==null}let l=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],p=l.position.distanceTo(f.position),m=.02,x=.005;h.inputState.pinching&&p>m+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=m-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Oo=class extends dn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,l=null,f=null,p=null,m=null,x=null,g=e.getContextAttributes(),u=null,d=null,A=[],b=[],E=new Wt,L=null,I=new De;I.layers.enable(1),I.viewport=new pe;let C=new De;C.layers.enable(2),C.viewport=new pe;let G=[I,C],S=new No;S.layers.enable(1),S.layers.enable(2);let T=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let j=A[q];return j===void 0&&(j=new ss,A[q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(q){let j=A[q];return j===void 0&&(j=new ss,A[q]=j),j.getGripSpace()},this.getHand=function(q){let j=A[q];return j===void 0&&(j=new ss,A[q]=j),j.getHandSpace()};function Y(q){let j=b.indexOf(q.inputSource);if(j===-1)return;let ft=A[j];ft!==void 0&&(ft.update(q.inputSource,q.frame,h||o),ft.dispatchEvent({type:q.type,data:q.inputSource}))}function it(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",U);for(let q=0;q<A.length;q++){let j=b[q];j!==null&&(b[q]=null,A[q].disconnect(j))}T=null,H=null,t.setRenderTarget(u),m=null,p=null,f=null,s=null,d=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",it),s.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let j={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),d=new Rn(m.framebufferWidth,m.framebufferHeight,{format:ln,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let j=null,ft=null,It=null;g.depth&&(It=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=g.stencil?Fi:ii,ft=g.stencil?ni:Fn);let Dt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};f=new XRWebGLBinding(s,e),p=f.createProjectionLayer(Dt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),d=new Rn(p.textureWidth,p.textureHeight,{format:ln,type:Hn,depthTexture:new lr(p.textureWidth,p.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let Xt=t.properties.get(d);Xt.__ignoreDepthValues=p.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(q){for(let j=0;j<q.removed.length;j++){let ft=q.removed[j],It=b.indexOf(ft);It>=0&&(b[It]=null,A[It].disconnect(ft))}for(let j=0;j<q.added.length;j++){let ft=q.added[j],It=b.indexOf(ft);if(It===-1){for(let Xt=0;Xt<A.length;Xt++)if(Xt>=b.length){b.push(ft),It=Xt;break}else if(b[Xt]===null){b[Xt]=ft,It=Xt;break}if(It===-1)break}let Dt=A[It];Dt&&Dt.connect(ft)}}let k=new B,W=new B;function Q(q,j,ft){k.setFromMatrixPosition(j.matrixWorld),W.setFromMatrixPosition(ft.matrixWorld);let It=k.distanceTo(W),Dt=j.projectionMatrix.elements,Xt=ft.projectionMatrix.elements,qt=Dt[14]/(Dt[10]-1),Ot=Dt[14]/(Dt[10]+1),Zt=(Dt[9]+1)/Dt[5],V=(Dt[9]-1)/Dt[5],ue=(Dt[8]-1)/Dt[0],wt=(Xt[8]+1)/Xt[0],kt=qt*ue,Rt=qt*wt,ce=It/(-ue+wt),Ht=ce*-ue;j.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ht),q.translateZ(ce),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let w=qt+ce,v=Ot+ce,X=kt-Ht,lt=Rt+(It-Ht),st=Zt*Ot/v*w,ct=V*Ot/v*w;q.projectionMatrix.makePerspective(X,lt,st,ct,w,v),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function Z(q,j){j===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(j.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;S.near=C.near=I.near=q.near,S.far=C.far=I.far=q.far,(T!==S.near||H!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),T=S.near,H=S.far);let j=q.parent,ft=S.cameras;Z(S,j);for(let It=0;It<ft.length;It++)Z(ft[It],j);ft.length===2?Q(S,I,C):S.projectionMatrix.copy(I.projectionMatrix),J(q,S,j)};function J(q,j,ft){ft===null?q.matrix.copy(j.matrixWorld):(q.matrix.copy(ft.matrixWorld),q.matrix.invert(),q.matrix.multiply(j.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ls*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(q){c=q,p!==null&&(p.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)};let rt=null;function ht(q,j){if(l=j.getViewerPose(h||o),x=j,l!==null){let ft=l.views;m!==null&&(t.setRenderTargetFramebuffer(d,m.framebuffer),t.setRenderTarget(d));let It=!1;ft.length!==S.cameras.length&&(S.cameras.length=0,It=!0);for(let Dt=0;Dt<ft.length;Dt++){let Xt=ft[Dt],qt=null;if(m!==null)qt=m.getViewport(Xt);else{let Zt=f.getViewSubImage(p,Xt);qt=Zt.viewport,Dt===0&&(t.setRenderTargetTextures(d,Zt.colorTexture,p.ignoreDepthValues?void 0:Zt.depthStencilTexture),t.setRenderTarget(d))}let Ot=G[Dt];Ot===void 0&&(Ot=new De,Ot.layers.enable(Dt),Ot.viewport=new pe,G[Dt]=Ot),Ot.matrix.fromArray(Xt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Xt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(qt.x,qt.y,qt.width,qt.height),Dt===0&&(S.matrix.copy(Ot.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),It===!0&&S.cameras.push(Ot)}}for(let ft=0;ft<A.length;ft++){let It=b[ft],Dt=A[ft];It!==null&&Dt!==void 0&&Dt.update(It,j,h||o)}rt&&rt(q,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),x=null}let St=new fc;St.setAnimationLoop(ht),this.setAnimationLoop=function(q){rt=q},this.dispose=function(){}}};function Jm(i,t){function e(u,d){u.matrixAutoUpdate===!0&&u.updateMatrix(),d.value.copy(u.matrix)}function n(u,d){d.color.getRGB(u.fogColor.value,dc(i)),d.isFog?(u.fogNear.value=d.near,u.fogFar.value=d.far):d.isFogExp2&&(u.fogDensity.value=d.density)}function s(u,d,A,b,E){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(u,d):d.isMeshToonMaterial?(r(u,d),f(u,d)):d.isMeshPhongMaterial?(r(u,d),l(u,d)):d.isMeshStandardMaterial?(r(u,d),p(u,d),d.isMeshPhysicalMaterial&&m(u,d,E)):d.isMeshMatcapMaterial?(r(u,d),x(u,d)):d.isMeshDepthMaterial?r(u,d):d.isMeshDistanceMaterial?(r(u,d),g(u,d)):d.isMeshNormalMaterial?r(u,d):d.isLineBasicMaterial?(o(u,d),d.isLineDashedMaterial&&a(u,d)):d.isPointsMaterial?c(u,d,A,b):d.isSpriteMaterial?h(u,d):d.isShadowMaterial?(u.color.value.copy(d.color),u.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(u,d){u.opacity.value=d.opacity,d.color&&u.diffuse.value.copy(d.color),d.emissive&&u.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(u.map.value=d.map,e(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.bumpMap&&(u.bumpMap.value=d.bumpMap,e(d.bumpMap,u.bumpMapTransform),u.bumpScale.value=d.bumpScale,d.side===Ge&&(u.bumpScale.value*=-1)),d.normalMap&&(u.normalMap.value=d.normalMap,e(d.normalMap,u.normalMapTransform),u.normalScale.value.copy(d.normalScale),d.side===Ge&&u.normalScale.value.negate()),d.displacementMap&&(u.displacementMap.value=d.displacementMap,e(d.displacementMap,u.displacementMapTransform),u.displacementScale.value=d.displacementScale,u.displacementBias.value=d.displacementBias),d.emissiveMap&&(u.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,u.emissiveMapTransform)),d.specularMap&&(u.specularMap.value=d.specularMap,e(d.specularMap,u.specularMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest);let A=t.get(d).envMap;if(A&&(u.envMap.value=A,u.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=d.reflectivity,u.ior.value=d.ior,u.refractionRatio.value=d.refractionRatio),d.lightMap){u.lightMap.value=d.lightMap;let b=i._useLegacyLights===!0?Math.PI:1;u.lightMapIntensity.value=d.lightMapIntensity*b,e(d.lightMap,u.lightMapTransform)}d.aoMap&&(u.aoMap.value=d.aoMap,u.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,u.aoMapTransform))}function o(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,d.map&&(u.map.value=d.map,e(d.map,u.mapTransform))}function a(u,d){u.dashSize.value=d.dashSize,u.totalSize.value=d.dashSize+d.gapSize,u.scale.value=d.scale}function c(u,d,A,b){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.size.value=d.size*A,u.scale.value=b*.5,d.map&&(u.map.value=d.map,e(d.map,u.uvTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function h(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.rotation.value=d.rotation,d.map&&(u.map.value=d.map,e(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function l(u,d){u.specular.value.copy(d.specular),u.shininess.value=Math.max(d.shininess,1e-4)}function f(u,d){d.gradientMap&&(u.gradientMap.value=d.gradientMap)}function p(u,d){u.metalness.value=d.metalness,d.metalnessMap&&(u.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,u.metalnessMapTransform)),u.roughness.value=d.roughness,d.roughnessMap&&(u.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,u.roughnessMapTransform)),t.get(d).envMap&&(u.envMapIntensity.value=d.envMapIntensity)}function m(u,d,A){u.ior.value=d.ior,d.sheen>0&&(u.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),u.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(u.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,u.sheenColorMapTransform)),d.sheenRoughnessMap&&(u.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,u.sheenRoughnessMapTransform))),d.clearcoat>0&&(u.clearcoat.value=d.clearcoat,u.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(u.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,u.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(u.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ge&&u.clearcoatNormalScale.value.negate())),d.iridescence>0&&(u.iridescence.value=d.iridescence,u.iridescenceIOR.value=d.iridescenceIOR,u.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(u.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,u.iridescenceMapTransform)),d.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),d.transmission>0&&(u.transmission.value=d.transmission,u.transmissionSamplerMap.value=A.texture,u.transmissionSamplerSize.value.set(A.width,A.height),d.transmissionMap&&(u.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,u.transmissionMapTransform)),u.thickness.value=d.thickness,d.thicknessMap&&(u.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=d.attenuationDistance,u.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(u.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(u.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=d.specularIntensity,u.specularColor.value.copy(d.specularColor),d.specularColorMap&&(u.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,u.specularColorMapTransform)),d.specularIntensityMap&&(u.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,u.specularIntensityMapTransform))}function x(u,d){d.matcap&&(u.matcap.value=d.matcap)}function g(u,d){let A=t.get(d).light;u.referencePosition.value.setFromMatrixPosition(A.matrixWorld),u.nearDistance.value=A.shadow.camera.near,u.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Km(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(A,b){let E=b.program;n.uniformBlockBinding(A,E)}function h(A,b){let E=s[A.id];E===void 0&&(x(A),E=l(A),s[A.id]=E,A.addEventListener("dispose",u));let L=b.program;n.updateUBOMapping(A,L);let I=t.render.frame;r[A.id]!==I&&(p(A),r[A.id]=I)}function l(A){let b=f();A.__bindingPointIndex=b;let E=i.createBuffer(),L=A.__size,I=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,L,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,E),E}function f(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(A){let b=s[A.id],E=A.uniforms,L=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let I=0,C=E.length;I<C;I++){let G=Array.isArray(E[I])?E[I]:[E[I]];for(let S=0,T=G.length;S<T;S++){let H=G[S];if(m(H,I,S,L)===!0){let Y=H.__offset,it=Array.isArray(H.value)?H.value:[H.value],U=0;for(let k=0;k<it.length;k++){let W=it[k],Q=g(W);typeof W=="number"||typeof W=="boolean"?(H.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,Y+U,H.__data)):W.isMatrix3?(H.__data[0]=W.elements[0],H.__data[1]=W.elements[1],H.__data[2]=W.elements[2],H.__data[3]=0,H.__data[4]=W.elements[3],H.__data[5]=W.elements[4],H.__data[6]=W.elements[5],H.__data[7]=0,H.__data[8]=W.elements[6],H.__data[9]=W.elements[7],H.__data[10]=W.elements[8],H.__data[11]=0):(W.toArray(H.__data,U),U+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,H.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(A,b,E,L){let I=A.value,C=b+"_"+E;if(L[C]===void 0)return typeof I=="number"||typeof I=="boolean"?L[C]=I:L[C]=I.clone(),!0;{let G=L[C];if(typeof I=="number"||typeof I=="boolean"){if(G!==I)return L[C]=I,!0}else if(G.equals(I)===!1)return G.copy(I),!0}return!1}function x(A){let b=A.uniforms,E=0,L=16;for(let C=0,G=b.length;C<G;C++){let S=Array.isArray(b[C])?b[C]:[b[C]];for(let T=0,H=S.length;T<H;T++){let Y=S[T],it=Array.isArray(Y.value)?Y.value:[Y.value];for(let U=0,k=it.length;U<k;U++){let W=it[U],Q=g(W),Z=E%L;Z!==0&&L-Z<Q.boundary&&(E+=L-Z),Y.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=E,E+=Q.storage}}}let I=E%L;return I>0&&(E+=L-I),A.__size=E,A.__cache={},this}function g(A){let b={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(b.boundary=4,b.storage=4):A.isVector2?(b.boundary=8,b.storage=8):A.isVector3||A.isColor?(b.boundary=16,b.storage=12):A.isVector4?(b.boundary=16,b.storage=16):A.isMatrix3?(b.boundary=48,b.storage=48):A.isMatrix4?(b.boundary=64,b.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),b}function u(A){let b=A.target;b.removeEventListener("dispose",u);let E=o.indexOf(b.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:h,dispose:d}}var us=class{constructor(t={}){let{canvas:e=ru(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,u=null,d=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ye,this._useLegacyLights=!1,this.toneMapping=kn,this.toneMappingExposure=1;let b=this,E=!1,L=0,I=0,C=null,G=-1,S=null,T=new pe,H=new pe,Y=null,it=new re(0),U=0,k=e.width,W=e.height,Q=1,Z=null,J=null,rt=new pe(0,0,k,W),ht=new pe(0,0,k,W),St=!1,q=new hs,j=!1,ft=!1,It=null,Dt=new Me,Xt=new Wt,qt=new B,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Zt(){return C===null?Q:1}let V=n;function ue(y,_){for(let R=0;R<y.length;R++){let N=y[R],z=e.getContext(N,_);if(z!==null)return z}return null}try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qo}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",_t,!1),V===null){let _=["webgl2","webgl","experimental-webgl"];if(b.isWebGL1Renderer===!0&&_.shift(),V=ue(_,y),V===null)throw ue(_)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&V instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let wt,kt,Rt,ce,Ht,w,v,X,lt,st,ct,Pt,Mt,Tt,Ft,Nt,et,zt,D,nt,gt,ot,mt,Yt;function se(){wt=new gp(V),kt=new hp(V,wt,t),wt.init(kt),ot=new $m(V,wt,kt),Rt=new qm(V,wt,kt),ce=new yp(V),Ht=new Um,w=new Ym(V,wt,Rt,Ht,kt,ot,ce),v=new dp(b),X=new mp(b),lt=new Tu(V,kt),mt=new lp(V,wt,lt,kt),st=new xp(V,lt,ce,mt),ct=new Sp(V,st,lt,ce),D=new bp(V,kt,w),Nt=new up(Ht),Pt=new Dm(b,v,X,wt,kt,mt,Nt),Mt=new Jm(b,Ht),Tt=new Om,Ft=new Vm(wt,kt),zt=new ap(b,v,X,Rt,ct,p,c),et=new Xm(b,ct,kt),Yt=new Km(V,ce,kt,Rt),nt=new cp(V,wt,ce,kt),gt=new _p(V,wt,ce,kt),ce.programs=Pt.programs,b.capabilities=kt,b.extensions=wt,b.properties=Ht,b.renderLists=Tt,b.shadowMap=et,b.state=Rt,b.info=ce}se();let Jt=new Oo(b,V);this.xr=Jt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let y=wt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=wt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(y){y!==void 0&&(Q=y,this.setSize(k,W,!1))},this.getSize=function(y){return y.set(k,W)},this.setSize=function(y,_,R=!0){if(Jt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=y,W=_,e.width=Math.floor(y*Q),e.height=Math.floor(_*Q),R===!0&&(e.style.width=y+"px",e.style.height=_+"px"),this.setViewport(0,0,y,_)},this.getDrawingBufferSize=function(y){return y.set(k*Q,W*Q).floor()},this.setDrawingBufferSize=function(y,_,R){k=y,W=_,Q=R,e.width=Math.floor(y*R),e.height=Math.floor(_*R),this.setViewport(0,0,y,_)},this.getCurrentViewport=function(y){return y.copy(T)},this.getViewport=function(y){return y.copy(rt)},this.setViewport=function(y,_,R,N){y.isVector4?rt.set(y.x,y.y,y.z,y.w):rt.set(y,_,R,N),Rt.viewport(T.copy(rt).multiplyScalar(Q).floor())},this.getScissor=function(y){return y.copy(ht)},this.setScissor=function(y,_,R,N){y.isVector4?ht.set(y.x,y.y,y.z,y.w):ht.set(y,_,R,N),Rt.scissor(H.copy(ht).multiplyScalar(Q).floor())},this.getScissorTest=function(){return St},this.setScissorTest=function(y){Rt.setScissorTest(St=y)},this.setOpaqueSort=function(y){Z=y},this.setTransparentSort=function(y){J=y},this.getClearColor=function(y){return y.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(y=!0,_=!0,R=!0){let N=0;if(y){let z=!1;if(C!==null){let at=C.texture.format;z=at===sc||at===ic||at===nc}if(z){let at=C.texture.type,yt=at===Hn||at===Fn||at===ea||at===ni||at===tc||at===ec,Et=zt.getClearColor(),Lt=zt.getClearAlpha(),jt=Et.r,Vt=Et.g,Qt=Et.b;yt?(m[0]=jt,m[1]=Vt,m[2]=Qt,m[3]=Lt,V.clearBufferuiv(V.COLOR,0,m)):(x[0]=jt,x[1]=Vt,x[2]=Qt,x[3]=Lt,V.clearBufferiv(V.COLOR,0,x))}else N|=V.COLOR_BUFFER_BIT}_&&(N|=V.DEPTH_BUFFER_BIT),R&&(N|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Tt.dispose(),Ft.dispose(),Ht.dispose(),v.dispose(),X.dispose(),ct.dispose(),mt.dispose(),Yt.dispose(),Pt.dispose(),Jt.dispose(),Jt.removeEventListener("sessionstart",M),Jt.removeEventListener("sessionend",F),It&&(It.dispose(),It=null),$.stop()};function ut(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let y=ce.autoReset,_=et.enabled,R=et.autoUpdate,N=et.needsUpdate,z=et.type;se(),ce.autoReset=y,et.enabled=_,et.autoUpdate=R,et.needsUpdate=N,et.type=z}function _t(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function xt(y){let _=y.target;_.removeEventListener("dispose",xt),Ct(_)}function Ct(y){Ut(y),Ht.remove(y)}function Ut(y){let _=Ht.get(y).programs;_!==void 0&&(_.forEach(function(R){Pt.releaseProgram(R)}),y.isShaderMaterial&&Pt.releaseShaderCache(y))}this.renderBufferDirect=function(y,_,R,N,z,at){_===null&&(_=Ot);let yt=z.isMesh&&z.matrixWorld.determinant()<0,Et=le(y,_,R,N,z);Rt.setMaterial(N,yt);let Lt=R.index,jt=1;if(N.wireframe===!0){if(Lt=st.getWireframeAttribute(R),Lt===void 0)return;jt=2}let Vt=R.drawRange,Qt=R.attributes.position,_e=Vt.start*jt,Xe=(Vt.start+Vt.count)*jt;at!==null&&(_e=Math.max(_e,at.start*jt),Xe=Math.min(Xe,(at.start+at.count)*jt)),Lt!==null?(_e=Math.max(_e,0),Xe=Math.min(Xe,Lt.count)):Qt!=null&&(_e=Math.max(_e,0),Xe=Math.min(Xe,Qt.count));let Te=Xe-_e;if(Te<0||Te===1/0)return;mt.setup(z,N,Et,R,Lt);let _n,me=nt;if(Lt!==null&&(_n=lt.get(Lt),me=gt,me.setIndex(_n)),z.isMesh)N.wireframe===!0?(Rt.setLineWidth(N.wireframeLinewidth*Zt()),me.setMode(V.LINES)):me.setMode(V.TRIANGLES);else if(z.isLine){let ne=N.linewidth;ne===void 0&&(ne=1),Rt.setLineWidth(ne*Zt()),z.isLineSegments?me.setMode(V.LINES):z.isLineLoop?me.setMode(V.LINE_LOOP):me.setMode(V.LINE_STRIP)}else z.isPoints?me.setMode(V.POINTS):z.isSprite&&me.setMode(V.TRIANGLES);if(z.isBatchedMesh)me.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else if(z.isInstancedMesh)me.renderInstances(_e,Te,z.count);else if(R.isInstancedBufferGeometry){let ne=R._maxInstanceCount!==void 0?R._maxInstanceCount:1/0,Dr=Math.min(R.instanceCount,ne);me.renderInstances(_e,Te,Dr)}else me.render(_e,Te)};function ee(y,_,R){y.transparent===!0&&y.side===on&&y.forceSinglePass===!1?(y.side=Ge,y.needsUpdate=!0,ae(y,_,R),y.side=Vn,y.needsUpdate=!0,ae(y,_,R),y.side=on):ae(y,_,R)}this.compile=function(y,_,R=null){R===null&&(R=y),u=Ft.get(R),u.init(),A.push(u),R.traverseVisible(function(z){z.isLight&&z.layers.test(_.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),y!==R&&y.traverseVisible(function(z){z.isLight&&z.layers.test(_.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),u.setupLights(b._useLegacyLights);let N=new Set;return y.traverse(function(z){let at=z.material;if(at)if(Array.isArray(at))for(let yt=0;yt<at.length;yt++){let Et=at[yt];ee(Et,R,z),N.add(Et)}else ee(at,R,z),N.add(at)}),A.pop(),u=null,N},this.compileAsync=function(y,_,R=null){let N=this.compile(y,_,R);return new Promise(z=>{function at(){if(N.forEach(function(yt){Ht.get(yt).currentProgram.isReady()&&N.delete(yt)}),N.size===0){z(y);return}setTimeout(at,10)}wt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let oe=null;function ge(y){oe&&oe(y)}function M(){$.stop()}function F(){$.start()}let $=new fc;$.setAnimationLoop(ge),typeof self<"u"&&$.setContext(self),this.setAnimationLoop=function(y){oe=y,Jt.setAnimationLoop(y),y===null?$.stop():$.start()},Jt.addEventListener("sessionstart",M),Jt.addEventListener("sessionend",F),this.render=function(y,_){if(_!==void 0&&_.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),Jt.enabled===!0&&Jt.isPresenting===!0&&(Jt.cameraAutoUpdate===!0&&Jt.updateCamera(_),_=Jt.getCamera()),y.isScene===!0&&y.onBeforeRender(b,y,_,C),u=Ft.get(y,A.length),u.init(),A.push(u),Dt.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),q.setFromProjectionMatrix(Dt),ft=this.localClippingEnabled,j=Nt.init(this.clippingPlanes,ft),g=Tt.get(y,d.length),g.init(),d.push(g),P(y,_,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(Z,J),this.info.render.frame++,j===!0&&Nt.beginShadows();let R=u.state.shadowsArray;if(et.render(R,y,_),j===!0&&Nt.endShadows(),this.info.autoReset===!0&&this.info.reset(),zt.render(g,y),u.setupLights(b._useLegacyLights),_.isArrayCamera){let N=_.cameras;for(let z=0,at=N.length;z<at;z++){let yt=N[z];tt(g,y,yt,yt.viewport)}}else tt(g,y,_);C!==null&&(w.updateMultisampleRenderTarget(C),w.updateRenderTargetMipmap(C)),y.isScene===!0&&y.onAfterRender(b,y,_),mt.resetDefaultState(),G=-1,S=null,A.pop(),A.length>0?u=A[A.length-1]:u=null,d.pop(),d.length>0?g=d[d.length-1]:g=null};function P(y,_,R,N){if(y.visible===!1)return;if(y.layers.test(_.layers)){if(y.isGroup)R=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(_);else if(y.isLight)u.pushLight(y),y.castShadow&&u.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||q.intersectsSprite(y)){N&&qt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Dt);let yt=ct.update(y),Et=y.material;Et.visible&&g.push(y,yt,Et,R,qt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||q.intersectsObject(y))){let yt=ct.update(y),Et=y.material;if(N&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),qt.copy(y.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),qt.copy(yt.boundingSphere.center)),qt.applyMatrix4(y.matrixWorld).applyMatrix4(Dt)),Array.isArray(Et)){let Lt=yt.groups;for(let jt=0,Vt=Lt.length;jt<Vt;jt++){let Qt=Lt[jt],_e=Et[Qt.materialIndex];_e&&_e.visible&&g.push(y,yt,_e,R,qt.z,Qt)}}else Et.visible&&g.push(y,yt,Et,R,qt.z,null)}}let at=y.children;for(let yt=0,Et=at.length;yt<Et;yt++)P(at[yt],_,R,N)}function tt(y,_,R,N){let z=y.opaque,at=y.transmissive,yt=y.transparent;u.setupLightsView(R),j===!0&&Nt.setGlobalState(b.clippingPlanes,R),at.length>0&&pt(z,at,_,R),N&&Rt.viewport(T.copy(N)),z.length>0&&At(z,_,R),at.length>0&&At(at,_,R),yt.length>0&&At(yt,_,R),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function pt(y,_,R,N){if((R.isScene===!0?R.overrideMaterial:null)!==null)return;let at=kt.isWebGL2;It===null&&(It=new Rn(1,1,{generateMipmaps:!0,type:wt.has("EXT_color_buffer_half_float")?as:Hn,minFilter:os,samples:at?4:0})),b.getDrawingBufferSize(Xt),at?It.setSize(Xt.x,Xt.y):It.setSize(Zs(Xt.x),Zs(Xt.y));let yt=b.getRenderTarget();b.setRenderTarget(It),b.getClearColor(it),U=b.getClearAlpha(),U<1&&b.setClearColor(16777215,.5),b.clear();let Et=b.toneMapping;b.toneMapping=kn,At(y,R,N),w.updateMultisampleRenderTarget(It),w.updateRenderTargetMipmap(It);let Lt=!1;for(let jt=0,Vt=_.length;jt<Vt;jt++){let Qt=_[jt],_e=Qt.object,Xe=Qt.geometry,Te=Qt.material,_n=Qt.group;if(Te.side===on&&_e.layers.test(N.layers)){let me=Te.side;Te.side=Ge,Te.needsUpdate=!0,Bt(_e,R,N,Xe,Te,_n),Te.side=me,Te.needsUpdate=!0,Lt=!0}}Lt===!0&&(w.updateMultisampleRenderTarget(It),w.updateRenderTargetMipmap(It)),b.setRenderTarget(yt),b.setClearColor(it,U),b.toneMapping=Et}function At(y,_,R){let N=_.isScene===!0?_.overrideMaterial:null;for(let z=0,at=y.length;z<at;z++){let yt=y[z],Et=yt.object,Lt=yt.geometry,jt=N===null?yt.material:N,Vt=yt.group;Et.layers.test(R.layers)&&Bt(Et,_,R,Lt,jt,Vt)}}function Bt(y,_,R,N,z,at){y.onBeforeRender(b,_,R,N,z,at),y.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(b,_,R,N,y,at),z.transparent===!0&&z.side===on&&z.forceSinglePass===!1?(z.side=Ge,z.needsUpdate=!0,b.renderBufferDirect(R,_,N,z,y,at),z.side=Vn,z.needsUpdate=!0,b.renderBufferDirect(R,_,N,z,y,at),z.side=on):b.renderBufferDirect(R,_,N,z,y,at),y.onAfterRender(b,_,R,N,z,at)}function ae(y,_,R){_.isScene!==!0&&(_=Ot);let N=Ht.get(y),z=u.state.lights,at=u.state.shadowsArray,yt=z.state.version,Et=Pt.getParameters(y,z.state,at,_,R),Lt=Pt.getProgramCacheKey(Et),jt=N.programs;N.environment=y.isMeshStandardMaterial?_.environment:null,N.fog=_.fog,N.envMap=(y.isMeshStandardMaterial?X:v).get(y.envMap||N.environment),jt===void 0&&(y.addEventListener("dispose",xt),jt=new Map,N.programs=jt);let Vt=jt.get(Lt);if(Vt!==void 0){if(N.currentProgram===Vt&&N.lightsStateVersion===yt)return Kt(y,Et),Vt}else Et.uniforms=Pt.getUniforms(y),y.onBuild(R,Et,b),y.onBeforeCompile(Et,b),Vt=Pt.acquireProgram(Et,Lt),jt.set(Lt,Vt),N.uniforms=Et.uniforms;let Qt=N.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Qt.clippingPlanes=Nt.uniform),Kt(y,Et),N.needsLights=K(y),N.lightsStateVersion=yt,N.needsLights&&(Qt.ambientLightColor.value=z.state.ambient,Qt.lightProbe.value=z.state.probe,Qt.directionalLights.value=z.state.directional,Qt.directionalLightShadows.value=z.state.directionalShadow,Qt.spotLights.value=z.state.spot,Qt.spotLightShadows.value=z.state.spotShadow,Qt.rectAreaLights.value=z.state.rectArea,Qt.ltc_1.value=z.state.rectAreaLTC1,Qt.ltc_2.value=z.state.rectAreaLTC2,Qt.pointLights.value=z.state.point,Qt.pointLightShadows.value=z.state.pointShadow,Qt.hemisphereLights.value=z.state.hemi,Qt.directionalShadowMap.value=z.state.directionalShadowMap,Qt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Qt.spotShadowMap.value=z.state.spotShadowMap,Qt.spotLightMatrix.value=z.state.spotLightMatrix,Qt.spotLightMap.value=z.state.spotLightMap,Qt.pointShadowMap.value=z.state.pointShadowMap,Qt.pointShadowMatrix.value=z.state.pointShadowMatrix),N.currentProgram=Vt,N.uniformsList=null,Vt}function $t(y){if(y.uniformsList===null){let _=y.currentProgram.getUniforms();y.uniformsList=Ui.seqWithValue(_.seq,y.uniforms)}return y.uniformsList}function Kt(y,_){let R=Ht.get(y);R.outputColorSpace=_.outputColorSpace,R.batching=_.batching,R.instancing=_.instancing,R.instancingColor=_.instancingColor,R.skinning=_.skinning,R.morphTargets=_.morphTargets,R.morphNormals=_.morphNormals,R.morphColors=_.morphColors,R.morphTargetsCount=_.morphTargetsCount,R.numClippingPlanes=_.numClippingPlanes,R.numIntersection=_.numClipIntersection,R.vertexAlphas=_.vertexAlphas,R.vertexTangents=_.vertexTangents,R.toneMapping=_.toneMapping}function le(y,_,R,N,z){_.isScene!==!0&&(_=Ot),w.resetTextureUnits();let at=_.fog,yt=N.isMeshStandardMaterial?_.environment:null,Et=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:An,Lt=(N.isMeshStandardMaterial?X:v).get(N.envMap||yt),jt=N.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,Vt=!!R.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Qt=!!R.morphAttributes.position,_e=!!R.morphAttributes.normal,Xe=!!R.morphAttributes.color,Te=kn;N.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Te=b.toneMapping);let _n=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,me=_n!==void 0?_n.length:0,ne=Ht.get(N),Dr=u.state.lights;if(j===!0&&(ft===!0||y!==S)){let Je=y===S&&N.id===G;Nt.setState(N,y,Je)}let xe=!1;N.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Dr.state.version||ne.outputColorSpace!==Et||z.isBatchedMesh&&ne.batching===!1||!z.isBatchedMesh&&ne.batching===!0||z.isInstancedMesh&&ne.instancing===!1||!z.isInstancedMesh&&ne.instancing===!0||z.isSkinnedMesh&&ne.skinning===!1||!z.isSkinnedMesh&&ne.skinning===!0||z.isInstancedMesh&&ne.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&ne.instancingColor===!1&&z.instanceColor!==null||ne.envMap!==Lt||N.fog===!0&&ne.fog!==at||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Nt.numPlanes||ne.numIntersection!==Nt.numIntersection)||ne.vertexAlphas!==jt||ne.vertexTangents!==Vt||ne.morphTargets!==Qt||ne.morphNormals!==_e||ne.morphColors!==Xe||ne.toneMapping!==Te||kt.isWebGL2===!0&&ne.morphTargetsCount!==me)&&(xe=!0):(xe=!0,ne.__version=N.version);let Yn=ne.currentProgram;xe===!0&&(Yn=ae(N,_,z));let ga=!1,Zi=!1,Ur=!1,Ce=Yn.getUniforms(),$n=ne.uniforms;if(Rt.useProgram(Yn.program)&&(ga=!0,Zi=!0,Ur=!0),N.id!==G&&(G=N.id,Zi=!0),ga||S!==y){Ce.setValue(V,"projectionMatrix",y.projectionMatrix),Ce.setValue(V,"viewMatrix",y.matrixWorldInverse);let Je=Ce.map.cameraPosition;Je!==void 0&&Je.setValue(V,qt.setFromMatrixPosition(y.matrixWorld)),kt.logarithmicDepthBuffer&&Ce.setValue(V,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&Ce.setValue(V,"isOrthographic",y.isOrthographicCamera===!0),S!==y&&(S=y,Zi=!0,Ur=!0)}if(z.isSkinnedMesh){Ce.setOptional(V,z,"bindMatrix"),Ce.setOptional(V,z,"bindMatrixInverse");let Je=z.skeleton;Je&&(kt.floatVertexTextures?(Je.boneTexture===null&&Je.computeBoneTexture(),Ce.setValue(V,"boneTexture",Je.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}z.isBatchedMesh&&(Ce.setOptional(V,z,"batchingTexture"),Ce.setValue(V,"batchingTexture",z._matricesTexture,w));let Nr=R.morphAttributes;if((Nr.position!==void 0||Nr.normal!==void 0||Nr.color!==void 0&&kt.isWebGL2===!0)&&D.update(z,R,Yn),(Zi||ne.receiveShadow!==z.receiveShadow)&&(ne.receiveShadow=z.receiveShadow,Ce.setValue(V,"receiveShadow",z.receiveShadow)),N.isMeshGouraudMaterial&&N.envMap!==null&&($n.envMap.value=Lt,$n.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Zi&&(Ce.setValue(V,"toneMappingExposure",b.toneMappingExposure),ne.needsLights&&dt($n,Ur),at&&N.fog===!0&&Mt.refreshFogUniforms($n,at),Mt.refreshMaterialUniforms($n,N,Q,W,It),Ui.upload(V,$t(ne),$n,w)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(Ui.upload(V,$t(ne),$n,w),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&Ce.setValue(V,"center",z.center),Ce.setValue(V,"modelViewMatrix",z.modelViewMatrix),Ce.setValue(V,"normalMatrix",z.normalMatrix),Ce.setValue(V,"modelMatrix",z.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){let Je=N.uniformsGroups;for(let Or=0,Xc=Je.length;Or<Xc;Or++)if(kt.isWebGL2){let xa=Je[Or];Yt.update(xa,Yn),Yt.bind(xa,Yn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Yn}function dt(y,_){y.ambientLightColor.needsUpdate=_,y.lightProbe.needsUpdate=_,y.directionalLights.needsUpdate=_,y.directionalLightShadows.needsUpdate=_,y.pointLights.needsUpdate=_,y.pointLightShadows.needsUpdate=_,y.spotLights.needsUpdate=_,y.spotLightShadows.needsUpdate=_,y.rectAreaLights.needsUpdate=_,y.hemisphereLights.needsUpdate=_}function K(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(y,_,R){Ht.get(y.texture).__webglTexture=_,Ht.get(y.depthTexture).__webglTexture=R;let N=Ht.get(y);N.__hasExternalTextures=!0,N.__hasExternalTextures&&(N.__autoAllocateDepthBuffer=R===void 0,N.__autoAllocateDepthBuffer||wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),N.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(y,_){let R=Ht.get(y);R.__webglFramebuffer=_,R.__useDefaultFramebuffer=_===void 0},this.setRenderTarget=function(y,_=0,R=0){C=y,L=_,I=R;let N=!0,z=null,at=!1,yt=!1;if(y){let Lt=Ht.get(y);Lt.__useDefaultFramebuffer!==void 0?(Rt.bindFramebuffer(V.FRAMEBUFFER,null),N=!1):Lt.__webglFramebuffer===void 0?w.setupRenderTarget(y):Lt.__hasExternalTextures&&w.rebindTextures(y,Ht.get(y.texture).__webglTexture,Ht.get(y.depthTexture).__webglTexture);let jt=y.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(yt=!0);let Vt=Ht.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Vt[_])?z=Vt[_][R]:z=Vt[_],at=!0):kt.isWebGL2&&y.samples>0&&w.useMultisampledRTT(y)===!1?z=Ht.get(y).__webglMultisampledFramebuffer:Array.isArray(Vt)?z=Vt[R]:z=Vt,T.copy(y.viewport),H.copy(y.scissor),Y=y.scissorTest}else T.copy(rt).multiplyScalar(Q).floor(),H.copy(ht).multiplyScalar(Q).floor(),Y=St;if(Rt.bindFramebuffer(V.FRAMEBUFFER,z)&&kt.drawBuffers&&N&&Rt.drawBuffers(y,z),Rt.viewport(T),Rt.scissor(H),Rt.setScissorTest(Y),at){let Lt=Ht.get(y.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+_,Lt.__webglTexture,R)}else if(yt){let Lt=Ht.get(y.texture),jt=_||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Lt.__webglTexture,R||0,jt)}G=-1},this.readRenderTargetPixels=function(y,_,R,N,z,at,yt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Ht.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&yt!==void 0&&(Et=Et[yt]),Et){Rt.bindFramebuffer(V.FRAMEBUFFER,Et);try{let Lt=y.texture,jt=Lt.format,Vt=Lt.type;if(jt!==ln&&ot.convert(jt)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Qt=Vt===as&&(wt.has("EXT_color_buffer_half_float")||kt.isWebGL2&&wt.has("EXT_color_buffer_float"));if(Vt!==Hn&&ot.convert(Vt)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Vt===zn&&(kt.isWebGL2||wt.has("OES_texture_float")||wt.has("WEBGL_color_buffer_float")))&&!Qt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}_>=0&&_<=y.width-N&&R>=0&&R<=y.height-z&&V.readPixels(_,R,N,z,ot.convert(jt),ot.convert(Vt),at)}finally{let Lt=C!==null?Ht.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(V.FRAMEBUFFER,Lt)}}},this.copyFramebufferToTexture=function(y,_,R=0){let N=Math.pow(2,-R),z=Math.floor(_.image.width*N),at=Math.floor(_.image.height*N);w.setTexture2D(_,0),V.copyTexSubImage2D(V.TEXTURE_2D,R,0,0,y.x,y.y,z,at),Rt.unbindTexture()},this.copyTextureToTexture=function(y,_,R,N=0){let z=_.image.width,at=_.image.height,yt=ot.convert(R.format),Et=ot.convert(R.type);w.setTexture2D(R,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,R.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,R.unpackAlignment),_.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,N,y.x,y.y,z,at,yt,Et,_.image.data):_.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,N,y.x,y.y,_.mipmaps[0].width,_.mipmaps[0].height,yt,_.mipmaps[0].data):V.texSubImage2D(V.TEXTURE_2D,N,y.x,y.y,yt,Et,_.image),N===0&&R.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),Rt.unbindTexture()},this.copyTextureToTexture3D=function(y,_,R,N,z=0){if(b.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let at=y.max.x-y.min.x+1,yt=y.max.y-y.min.y+1,Et=y.max.z-y.min.z+1,Lt=ot.convert(N.format),jt=ot.convert(N.type),Vt;if(N.isData3DTexture)w.setTexture3D(N,0),Vt=V.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)w.setTexture2DArray(N,0),Vt=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,N.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,N.unpackAlignment);let Qt=V.getParameter(V.UNPACK_ROW_LENGTH),_e=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Xe=V.getParameter(V.UNPACK_SKIP_PIXELS),Te=V.getParameter(V.UNPACK_SKIP_ROWS),_n=V.getParameter(V.UNPACK_SKIP_IMAGES),me=R.isCompressedTexture?R.mipmaps[z]:R.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,me.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,me.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,y.min.x),V.pixelStorei(V.UNPACK_SKIP_ROWS,y.min.y),V.pixelStorei(V.UNPACK_SKIP_IMAGES,y.min.z),R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Vt,z,_.x,_.y,_.z,at,yt,Et,Lt,jt,me.data):R.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),V.compressedTexSubImage3D(Vt,z,_.x,_.y,_.z,at,yt,Et,Lt,me.data)):V.texSubImage3D(Vt,z,_.x,_.y,_.z,at,yt,Et,Lt,jt,me),V.pixelStorei(V.UNPACK_ROW_LENGTH,Qt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,_e),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Xe),V.pixelStorei(V.UNPACK_SKIP_ROWS,Te),V.pixelStorei(V.UNPACK_SKIP_IMAGES,_n),z===0&&N.generateMipmaps&&V.generateMipmap(Vt),Rt.unbindTexture()},this.initTexture=function(y){y.isCubeTexture?w.setTextureCube(y,0):y.isData3DTexture?w.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?w.setTexture2DArray(y,0):w.setTexture2D(y,0),Rt.unbindTexture()},this.resetState=function(){L=0,I=0,C=null,Rt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===na?"display-p3":"srgb",e.unpackColorSpace=he.workingColorSpace===vr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ye?si:oc}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===si?ye:An}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Fo=class extends us{};Fo.prototype.isWebGL1Renderer=!0;var cr=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var hr=class extends Gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Hl=new B,Vl=new B,Gl=new Me,fo=new ri,ks=new zi,zo=class extends Ne{constructor(t=new fn,e=new hr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Hl.fromBufferAttribute(e,s-1),Vl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Hl.distanceTo(Vl);t.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(s),ks.radius+=r,t.ray.intersectsSphere(ks)===!1)return;Gl.copy(s).invert(),fo.copy(t.ray).applyMatrix4(Gl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=new B,l=new B,f=new B,p=new B,m=this.isLineSegments?2:1,x=n.index,u=n.attributes.position;if(x!==null){let d=Math.max(0,o.start),A=Math.min(x.count,o.start+o.count);for(let b=d,E=A-1;b<E;b+=m){let L=x.getX(b),I=x.getX(b+1);if(h.fromBufferAttribute(u,L),l.fromBufferAttribute(u,I),fo.distanceSqToSegment(h,l,p,f)>c)continue;p.applyMatrix4(this.matrixWorld);let G=t.ray.origin.distanceTo(p);G<t.near||G>t.far||e.push({distance:G,point:f.clone().applyMatrix4(this.matrixWorld),index:b,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,o.start),A=Math.min(u.count,o.start+o.count);for(let b=d,E=A-1;b<E;b+=m){if(h.fromBufferAttribute(u,b),l.fromBufferAttribute(u,b+1),fo.distanceSqToSegment(h,l,p,f)>c)continue;p.applyMatrix4(this.matrixWorld);let I=t.ray.origin.distanceTo(p);I<t.near||I>t.far||e.push({distance:I,point:f.clone().applyMatrix4(this.matrixWorld),index:b,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Wl=new B,Xl=new B,Bo=class extends zo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Wl.fromBufferAttribute(e,s),Xl.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wl.distanceTo(Xl);t.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ur=class extends tn{constructor(t,e,n,s,r,o,a,c,h){super(t,e,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var dr=class i extends fn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let l=[],f=[],p=[],m=[],x=0,g=[],u=n/2,d=0;A(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(l),this.setAttribute("position",new Ve(f,3)),this.setAttribute("normal",new Ve(p,3)),this.setAttribute("uv",new Ve(m,2));function A(){let E=new B,L=new B,I=0,C=(e-t)/n;for(let G=0;G<=r;G++){let S=[],T=G/r,H=T*(e-t)+t;for(let Y=0;Y<=s;Y++){let it=Y/s,U=it*c+a,k=Math.sin(U),W=Math.cos(U);L.x=H*k,L.y=-T*n+u,L.z=H*W,f.push(L.x,L.y,L.z),E.set(k,C,W).normalize(),p.push(E.x,E.y,E.z),m.push(it,1-T),S.push(x++)}g.push(S)}for(let G=0;G<s;G++)for(let S=0;S<r;S++){let T=g[S][G],H=g[S+1][G],Y=g[S+1][G+1],it=g[S][G+1];l.push(T,H,it),l.push(H,Y,it),I+=6}h.addGroup(d,I,0),d+=I}function b(E){let L=x,I=new Wt,C=new B,G=0,S=E===!0?t:e,T=E===!0?1:-1;for(let Y=1;Y<=s;Y++)f.push(0,u*T,0),p.push(0,T,0),m.push(.5,.5),x++;let H=x;for(let Y=0;Y<=s;Y++){let U=Y/s*c+a,k=Math.cos(U),W=Math.sin(U);C.x=S*W,C.y=u*T,C.z=S*k,f.push(C.x,C.y,C.z),p.push(0,T,0),I.x=k*.5+.5,I.y=W*.5*T+.5,m.push(I.x,I.y),x++}for(let Y=0;Y<s;Y++){let it=L+Y,U=H+Y;E===!0?l.push(U,U+1,it):l.push(U+1,U,it),G+=3}h.addGroup(d,G,E===!0?1:2),d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var pn=class extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Hs(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function jm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ko=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ka,endingEnd:Ka}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ja:r=t,a=2*e-n;break;case Qa:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ja:o=t,c=2*n-e;break;case Qa:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,l=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),g=x*x,u=g*x,d=-p*u+2*p*g-p*x,A=(1+p)*u+(-1.5-2*p)*g+(-.5+p)*x+1,b=(-1-m)*u+(1.5+m)*g+.5*x,E=m*u-m*g;for(let L=0;L!==a;++L)r[L]=d*o[l+L]+A*o[h+L]+b*o[c+L]+E*o[f+L];return r}},Ho=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=(n-e)/(s-e),f=1-l;for(let p=0;p!==a;++p)r[p]=o[h+p]*f+o[c+p]*l;return r}},Vo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hs(e,this.TimeBufferType),this.values=Hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hs(t.times,Array),values:Hs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ko(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Gs:e=this.InterpolantFactoryMethodDiscrete;break;case Ws:e=this.InterpolantFactoryMethodLinear;break;case Gr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return Gr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&jm(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],l=t[a+1];if(h!==l&&(a!==1||h!==t[0]))if(s)c=!0;else{let f=a*n,p=f-n,m=f+n;for(let x=0;x!==n;++x){let g=e[f+x];if(g!==e[p+x]||g!==e[m+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let m=0;m!==n;++m)e[p+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Ws;var ai=class extends hn{};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Gs;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends hn{};Go.prototype.ValueTypeName="color";var Wo=class extends hn{};Wo.prototype.ValueTypeName="number";var Xo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),h=t*a;for(let l=h+a;h!==l;h+=4)cn.slerpFlat(r,0,o,h-a,o,h,c);return r}},ds=class extends hn{InterpolantFactoryMethodLinear(t){return new Xo(this.times,this.values,this.getValueSize(),t)}};ds.prototype.ValueTypeName="quaternion";ds.prototype.DefaultInterpolation=Ws;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends hn{};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Gs;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends hn{};qo.prototype.ValueTypeName="vector";var Yo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,f){return h.push(l,f),this},this.removeHandler=function(l){let f=h.indexOf(l);return f!==-1&&h.splice(f,2),this},this.getHandler=function(l){for(let f=0,p=h.length;f<p;f+=2){let m=h[f],x=h[f+1];if(m.global&&(m.lastIndex=0),m.test(l))return x}return null}}},Qm=new Yo,$o=class{constructor(t){this.manager=t!==void 0?t:Qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},fr=class extends fs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},po=new Me,ql=new B,Yl=new B,pr=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ql.setFromMatrixPosition(t.matrixWorld),e.position.copy(ql),Yl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yl),e.updateMatrixWorld(),po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(po),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $l=new Me,ts=new B,mo=new B,Zo=class extends pr{constructor(){super(new De(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Wt(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ts.setFromMatrixPosition(t.matrixWorld),n.position.copy(ts),mo.copy(n.position),mo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(mo),n.updateMatrixWorld(),s.makeTranslation(-ts.x,-ts.y,-ts.z),$l.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($l)}},mr=class extends fs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Jo=class extends pr{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gr=class extends fs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new Jo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ra="\\[\\]\\.:\\/",tg=new RegExp("["+ra+"]","g"),oa="[^"+ra+"]",eg="[^"+ra.replace("\\.","")+"]",ng=/((?:WC+[\/:])*)/.source.replace("WC",oa),ig=/(WCOD+)?/.source.replace("WCOD",eg),sg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oa),rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oa),og=new RegExp("^"+ng+ig+sg+rg+"$"),ag=["material","materials","bones","map"],Ko=class{constructor(t,e,n){let s=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tg,"")}static parseTrackName(t){let e=og.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ag.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===h){h=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Ko;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mg=new Float32Array(1);var xr=class{constructor(t,e,n=0,s=1/0){this.ray=new ri(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return jo(t,this,n,e),n.sort(Zl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)jo(t[s],this,n,e);return n.sort(Zl),n}};function Zl(i,t){return i.distance-t.distance}function jo(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)jo(s[r],t,e,!0)}}var ps=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var _r=class extends Bo{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new fn;r.setIndex(new $e(n,1)),r.setAttribute("position",new Ve(s,3)),super(r,new hr({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qo);var vc={type:"change"},aa={type:"start"},Mc={type:"end"},br=new ri,bc=new rn,lg=Math.cos(70*cc.DEG2RAD),Sr=class extends dn{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ci.ROTATE,MIDDLE:ci.DOLLY,RIGHT:ci.PAN},this.touches={ONE:hi.ROTATE,TWO:hi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(D){D.addEventListener("keydown",ct),this._domElementKeyEvents=D},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ct),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(vc),n.update(),r=s.NONE},this.update=function(){let D=new B,nt=new cn().setFromUnitVectors(t.up,new B(0,1,0)),gt=nt.clone().invert(),ot=new B,mt=new cn,Yt=new B,se=2*Math.PI;return function(ut=null){let O=n.object.position;D.copy(O).sub(n.target),D.applyQuaternion(nt),a.setFromVector3(D),n.autoRotate&&r===s.NONE&&H(S(ut)),n.enableDamping?(a.theta+=c.theta*n.dampingFactor,a.phi+=c.phi*n.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let _t=n.minAzimuthAngle,xt=n.maxAzimuthAngle;isFinite(_t)&&isFinite(xt)&&(_t<-Math.PI?_t+=se:_t>Math.PI&&(_t-=se),xt<-Math.PI?xt+=se:xt>Math.PI&&(xt-=se),_t<=xt?a.theta=Math.max(_t,Math.min(xt,a.theta)):a.theta=a.theta>(_t+xt)/2?Math.max(_t,a.theta):Math.min(xt,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(l,n.dampingFactor):n.target.add(l),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&I||n.object.isOrthographicCamera?a.radius=J(a.radius):a.radius=J(a.radius*h),D.setFromSpherical(a),D.applyQuaternion(gt),O.copy(n.target).add(D),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,l.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),l.set(0,0,0));let Ct=!1;if(n.zoomToCursor&&I){let Ut=null;if(n.object.isPerspectiveCamera){let ee=D.length();Ut=J(ee*h);let oe=ee-Ut;n.object.position.addScaledVector(E,oe),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let ee=new B(L.x,L.y,0);ee.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix(),Ct=!0;let oe=new B(L.x,L.y,0);oe.unproject(n.object),n.object.position.sub(oe).add(ee),n.object.updateMatrixWorld(),Ut=D.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Ut!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Ut).add(n.object.position):(br.origin.copy(n.object.position),br.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(br.direction))<lg?t.lookAt(n.target):(bc.setFromNormalAndCoplanarPoint(n.object.up,n.target),br.intersectPlane(bc,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix(),Ct=!0);return h=1,I=!1,Ct||ot.distanceToSquared(n.object.position)>o||8*(1-mt.dot(n.object.quaternion))>o||Yt.distanceToSquared(n.target)>0?(n.dispatchEvent(vc),ot.copy(n.object.position),mt.copy(n.object.quaternion),Yt.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Tt),n.domElement.removeEventListener("pointerdown",Ht),n.domElement.removeEventListener("pointercancel",v),n.domElement.removeEventListener("wheel",st),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",v),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",ct),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new ps,c=new ps,h=1,l=new B,f=new Wt,p=new Wt,m=new Wt,x=new Wt,g=new Wt,u=new Wt,d=new Wt,A=new Wt,b=new Wt,E=new B,L=new Wt,I=!1,C=[],G={};function S(D){return D!==null?2*Math.PI/60*n.autoRotateSpeed*D:2*Math.PI/60/60*n.autoRotateSpeed}function T(D){let nt=Math.abs(D)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*nt)}function H(D){c.theta-=D}function Y(D){c.phi-=D}let it=function(){let D=new B;return function(gt,ot){D.setFromMatrixColumn(ot,0),D.multiplyScalar(-gt),l.add(D)}}(),U=function(){let D=new B;return function(gt,ot){n.screenSpacePanning===!0?D.setFromMatrixColumn(ot,1):(D.setFromMatrixColumn(ot,0),D.crossVectors(n.object.up,D)),D.multiplyScalar(gt),l.add(D)}}(),k=function(){let D=new B;return function(gt,ot){let mt=n.domElement;if(n.object.isPerspectiveCamera){let Yt=n.object.position;D.copy(Yt).sub(n.target);let se=D.length();se*=Math.tan(n.object.fov/2*Math.PI/180),it(2*gt*se/mt.clientHeight,n.object.matrix),U(2*ot*se/mt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(it(gt*(n.object.right-n.object.left)/n.object.zoom/mt.clientWidth,n.object.matrix),U(ot*(n.object.top-n.object.bottom)/n.object.zoom/mt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function W(D){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h/=D:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Q(D){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h*=D:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Z(D,nt){if(!n.zoomToCursor)return;I=!0;let gt=n.domElement.getBoundingClientRect(),ot=D-gt.left,mt=nt-gt.top,Yt=gt.width,se=gt.height;L.x=ot/Yt*2-1,L.y=-(mt/se)*2+1,E.set(L.x,L.y,1).unproject(n.object).sub(n.object.position).normalize()}function J(D){return Math.max(n.minDistance,Math.min(n.maxDistance,D))}function rt(D){f.set(D.clientX,D.clientY)}function ht(D){Z(D.clientX,D.clientX),d.set(D.clientX,D.clientY)}function St(D){x.set(D.clientX,D.clientY)}function q(D){p.set(D.clientX,D.clientY),m.subVectors(p,f).multiplyScalar(n.rotateSpeed);let nt=n.domElement;H(2*Math.PI*m.x/nt.clientHeight),Y(2*Math.PI*m.y/nt.clientHeight),f.copy(p),n.update()}function j(D){A.set(D.clientX,D.clientY),b.subVectors(A,d),b.y>0?W(T(b.y)):b.y<0&&Q(T(b.y)),d.copy(A),n.update()}function ft(D){g.set(D.clientX,D.clientY),u.subVectors(g,x).multiplyScalar(n.panSpeed),k(u.x,u.y),x.copy(g),n.update()}function It(D){Z(D.clientX,D.clientY),D.deltaY<0?Q(T(D.deltaY)):D.deltaY>0&&W(T(D.deltaY)),n.update()}function Dt(D){let nt=!1;switch(D.code){case n.keys.UP:D.ctrlKey||D.metaKey||D.shiftKey?Y(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(0,n.keyPanSpeed),nt=!0;break;case n.keys.BOTTOM:D.ctrlKey||D.metaKey||D.shiftKey?Y(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(0,-n.keyPanSpeed),nt=!0;break;case n.keys.LEFT:D.ctrlKey||D.metaKey||D.shiftKey?H(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(n.keyPanSpeed,0),nt=!0;break;case n.keys.RIGHT:D.ctrlKey||D.metaKey||D.shiftKey?H(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(-n.keyPanSpeed,0),nt=!0;break}nt&&(D.preventDefault(),n.update())}function Xt(D){if(C.length===1)f.set(D.pageX,D.pageY);else{let nt=zt(D),gt=.5*(D.pageX+nt.x),ot=.5*(D.pageY+nt.y);f.set(gt,ot)}}function qt(D){if(C.length===1)x.set(D.pageX,D.pageY);else{let nt=zt(D),gt=.5*(D.pageX+nt.x),ot=.5*(D.pageY+nt.y);x.set(gt,ot)}}function Ot(D){let nt=zt(D),gt=D.pageX-nt.x,ot=D.pageY-nt.y,mt=Math.sqrt(gt*gt+ot*ot);d.set(0,mt)}function Zt(D){n.enableZoom&&Ot(D),n.enablePan&&qt(D)}function V(D){n.enableZoom&&Ot(D),n.enableRotate&&Xt(D)}function ue(D){if(C.length==1)p.set(D.pageX,D.pageY);else{let gt=zt(D),ot=.5*(D.pageX+gt.x),mt=.5*(D.pageY+gt.y);p.set(ot,mt)}m.subVectors(p,f).multiplyScalar(n.rotateSpeed);let nt=n.domElement;H(2*Math.PI*m.x/nt.clientHeight),Y(2*Math.PI*m.y/nt.clientHeight),f.copy(p)}function wt(D){if(C.length===1)g.set(D.pageX,D.pageY);else{let nt=zt(D),gt=.5*(D.pageX+nt.x),ot=.5*(D.pageY+nt.y);g.set(gt,ot)}u.subVectors(g,x).multiplyScalar(n.panSpeed),k(u.x,u.y),x.copy(g)}function kt(D){let nt=zt(D),gt=D.pageX-nt.x,ot=D.pageY-nt.y,mt=Math.sqrt(gt*gt+ot*ot);A.set(0,mt),b.set(0,Math.pow(A.y/d.y,n.zoomSpeed)),W(b.y),d.copy(A);let Yt=(D.pageX+nt.x)*.5,se=(D.pageY+nt.y)*.5;Z(Yt,se)}function Rt(D){n.enableZoom&&kt(D),n.enablePan&&wt(D)}function ce(D){n.enableZoom&&kt(D),n.enableRotate&&ue(D)}function Ht(D){n.enabled!==!1&&(C.length===0&&(n.domElement.setPointerCapture(D.pointerId),n.domElement.addEventListener("pointermove",w),n.domElement.addEventListener("pointerup",v)),Ft(D),D.pointerType==="touch"?Pt(D):X(D))}function w(D){n.enabled!==!1&&(D.pointerType==="touch"?Mt(D):lt(D))}function v(D){Nt(D),C.length===0&&(n.domElement.releasePointerCapture(D.pointerId),n.domElement.removeEventListener("pointermove",w),n.domElement.removeEventListener("pointerup",v)),n.dispatchEvent(Mc),r=s.NONE}function X(D){let nt;switch(D.button){case 0:nt=n.mouseButtons.LEFT;break;case 1:nt=n.mouseButtons.MIDDLE;break;case 2:nt=n.mouseButtons.RIGHT;break;default:nt=-1}switch(nt){case ci.DOLLY:if(n.enableZoom===!1)return;ht(D),r=s.DOLLY;break;case ci.ROTATE:if(D.ctrlKey||D.metaKey||D.shiftKey){if(n.enablePan===!1)return;St(D),r=s.PAN}else{if(n.enableRotate===!1)return;rt(D),r=s.ROTATE}break;case ci.PAN:if(D.ctrlKey||D.metaKey||D.shiftKey){if(n.enableRotate===!1)return;rt(D),r=s.ROTATE}else{if(n.enablePan===!1)return;St(D),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(aa)}function lt(D){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;q(D);break;case s.DOLLY:if(n.enableZoom===!1)return;j(D);break;case s.PAN:if(n.enablePan===!1)return;ft(D);break}}function st(D){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(D.preventDefault(),n.dispatchEvent(aa),It(D),n.dispatchEvent(Mc))}function ct(D){n.enabled===!1||n.enablePan===!1||Dt(D)}function Pt(D){switch(et(D),C.length){case 1:switch(n.touches.ONE){case hi.ROTATE:if(n.enableRotate===!1)return;Xt(D),r=s.TOUCH_ROTATE;break;case hi.PAN:if(n.enablePan===!1)return;qt(D),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case hi.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Zt(D),r=s.TOUCH_DOLLY_PAN;break;case hi.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;V(D),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(aa)}function Mt(D){switch(et(D),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;ue(D),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;wt(D),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Rt(D),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ce(D),n.update();break;default:r=s.NONE}}function Tt(D){n.enabled!==!1&&D.preventDefault()}function Ft(D){C.push(D.pointerId)}function Nt(D){delete G[D.pointerId];for(let nt=0;nt<C.length;nt++)if(C[nt]==D.pointerId){C.splice(nt,1);return}}function et(D){let nt=G[D.pointerId];nt===void 0&&(nt=new Wt,G[D.pointerId]=nt),nt.set(D.pageX,D.pageY)}function zt(D){let nt=D.pointerId===C[0]?C[1]:C[0];return G[nt]}n.domElement.addEventListener("contextmenu",Tt),n.domElement.addEventListener("pointerdown",Ht),n.domElement.addEventListener("pointercancel",v),n.domElement.addEventListener("wheel",st,{passive:!1}),this.update()}};var ms={};var Lc="mp_college",wr="College Days";var Oe="fabric",Fe="wood",bt=(i,t,e,n,s,r,o,a=Fe,c={})=>({x:i,y:t,z:e,w:n,h:s,d:r,c:o,s:a,...c}),Xn={recliner:{name:"Recliner",size:[.9,.95,1.05],seat:.48,parts:(i,t,e)=>[bt(0,0,.05,i-.36,.48,t-.3,7032634,Oe),bt(0,0,-t/2+.14,i,e,.28,6177843,Oe),bt(-i/2+.09,0,.05,.18,.64,t-.3,6177843,Oe),bt(i/2-.09,0,.05,.18,.64,t-.3,6177843,Oe),bt(0,.1,t/2-.08,i-.36,.32,.12,6177843,Oe)]},couch:{name:"Couch",size:[2.1,.92,.85],seat:.47,parts:(i,t,e)=>[bt(0,0,.05,i-.4,.47,t-.28,5069419,Oe),bt(0,0,-t/2+.13,i,e,.26,4477023,Oe),bt(-i/2+.1,0,.05,.2,.62,t-.28,4477023,Oe),bt(i/2-.1,0,.05,.2,.62,t-.28,4477023,Oe)]},table:{name:"Table",size:[1.2,.6,.45],top:!0,parts:(i,t,e)=>[bt(0,e-.05,0,i,.05,t,8016434),...[-1,1].flatMap(n=>[-1,1].map(s=>bt(n*(i/2-.05),0,s*(t/2-.05),.05,e-.05,.05,5913122))),bt(0,.08,0,i-.12,.02,t-.12,6964264)]},tvstand:{name:"TV stand",size:[1.5,.45,.55],top:!0,parts:(i,t,e)=>[bt(0,0,0,i,e,t,3025448),bt(0,e,-.05,.3,.04,.2,1118481),bt(0,e+.04,-.05,.06,.08,.05,1118481),bt(0,e+.1,-.05,Math.min(i*.82,1.25),.72,.05,789518,Fe,{look:"tv"})]},bar:{name:"Bar counter",size:[2.6,.9,1.05],top:!0,parts:(i,t,e)=>[bt(0,0,-.15,i-.06,.88,t-.3,14340800),bt(0,.88,-.1,i,.04,t-.2,3882821),bt(0,.92,t/2-.15,i,e-.92,.3,3882821),bt(0,.88,t/2-.32,i,e-.88,.04,14340800),bt(-.25,.921,-t/2+.3,.75,.002,.42,10134443,Fe,{look:"sink"}),bt(-.25,.92,-t/2+.05,.05,.3,.05,12107976,Fe)]},stool:{name:"Bar stool",size:[.4,.4,.76],parts:(i,t,e)=>[bt(0,e-.06,0,i,.06,t,9117214,Oe,{round:!0}),bt(0,0,0,.05,e-.06,.05,3355443,Fe,{round:!0}),bt(0,0,0,i*.85,.03,t*.85,3355443,Fe,{round:!0}),bt(0,.3,0,i*.75,.02,t*.75,3355443,Fe,{round:!0})]},fridge:{name:"Fridge",size:[.8,.72,1.8],parts:(i,t,e)=>[bt(0,0,0,i,e,t,15263972),bt(i/2-.08,1.05,t/2+.02,.03,.5,.04,10066329),bt(i/2-.08,.45,t/2+.02,.03,.4,.04,10066329),bt(0,1,t/2+.003,i-.02,.01,.004,10066329)]},counter:{name:"Counter",size:[1,.62,.9],top:!0,parts:(i,t,e)=>[bt(0,0,-.02,i,e-.04,t-.04,14340800),bt(0,e-.04,0,i,.04,t,3882821)]},stove:{name:"Stove",size:[.76,.65,.92],top:!0,parts:(i,t,e)=>[bt(0,0,0,i,e-.02,t,15658730),bt(0,e-.02,.02,i,.02,t-.04,1907997),bt(0,e,-t/2+.04,i,.2,.08,15658730),bt(0,.55,t/2+.005,i-.1,.32,.01,2236962)]},vanity:{name:"Vanity",size:[1.4,.55,.86],top:!0,mirror:!0,parts:(i,t,e)=>[bt(0,0,-.02,i,e-.04,t-.04,9071178),bt(0,e-.04,0,i,.04,t,14998992),bt(-i/4,e+.001,0,.38,.002,.3,12174025,Fe,{look:"sink"}),bt(i/4,e+.001,0,.38,.002,.3,12174025,Fe,{look:"sink"}),bt(-i/4,e,-t/2+.06,.04,.2,.04,13160148),bt(i/4,e,-t/2+.06,.04,.2,.04,13160148),bt(0,e+.14,-t/2-.004,i,1.1,.008,12571616,Fe,{look:"mirror"})]},tub:{name:"Tub",size:[1.52,.76,.55],tub:!0,parts:(i,t,e)=>[bt(0,0,0,i-.16,.06,t-.16,15921904),bt(0,0,-t/2+.04,i,e,.08,15921904),bt(0,0,t/2-.04,i,e,.08,15921904),bt(-i/2+.04,0,0,.08,e,t-.16,15921904),bt(i/2-.04,0,0,.08,e,t-.16,15921904),bt(-i/2+.2,e,-t/2+.03,.05,.12,.05,13160148)]},toilet:{name:"Toilet",size:[.4,.7,.78],parts:(i,t,e)=>[bt(0,0,.1,i*.9,.42,t-.25,16053490),bt(0,0,-t/2+.11,i,e,.22,16053490)]},bed:{name:"Bed",size:[1.4,2,.6],top:!0,parts:(i,t,e)=>[bt(0,0,0,i,.3,t,5916214),bt(0,.3,.02,i-.04,e-.3,t-.06,15328474,Oe),bt(0,0,-t/2+.03,i+.04,1,.06,5916214),bt(0,e,-t/2+.25,i-.3,.1,.32,16777215,Oe),bt(0,e,.35,i-.02,.03,t*.6,4022154,Oe)]},desk:{name:"Desk",size:[1.2,.6,.75],top:!0,parts:(i,t,e)=>[bt(0,e-.04,0,i,.04,t,10189653),bt(-i/2+.2,0,0,.36,e-.04,t-.04,8808778),bt(i/2-.03,0,0,.04,e-.04,t-.04,8808778),bt(.1,e,-t/2+.15,.5,.32,.03,1118481,Fe,{look:"tv"})]},chair:{name:"Desk chair",size:[.5,.5,.92],parts:(i,t,e)=>[bt(0,.42,0,i,.06,t,2236962,Oe),bt(0,.48,-t/2+.03,i,e-.48,.06,2236962,Oe),bt(0,0,0,.05,.42,.05,5592405,Fe,{round:!0}),bt(0,0,0,i,.04,t,4473924,Fe,{round:!0})]},dresser:{name:"Dresser",size:[.9,.5,1],top:!0,parts:(i,t,e)=>[bt(0,0,0,i,e,t,8018492),...[.2,.5,.8].map(n=>bt(0,e*n-.01,t/2+.003,i-.08,.02,.006,4863010))]},closet:{name:"Closet",size:[1.2,.6,2.1],parts:(i,t,e)=>[bt(0,0,0,i,e,t,15131094),bt(0,.05,t/2+.003,.01,e-.15,.006,10130570),bt(-.06,1,t/2+.01,.02,.12,.02,11576714),bt(.06,1,t/2+.01,.02,.12,.02,11576714)]},lamp:{name:"Floor lamp",size:[.35,.35,1.6],parts:(i,t,e)=>[bt(0,0,0,i*.8,.03,t*.8,3355443,Fe,{round:!0}),bt(0,.03,0,.03,e-.33,.03,3355443,Fe,{round:!0}),bt(0,e-.3,0,i,.3,t,15984326,Oe,{round:!0,look:"shade"})]},rug:{name:"Rug",size:[2,1.4,.01],flat:!0,parts:(i,t)=>[bt(0,0,0,i,.008,t,8207163,"rug")]},sign:{name:"Sign",size:[.7,.03,.45],flat:!0,text:!0,parts:(i,t,e,n)=>[bt(0,(n?.y??1.35)-e/2,0,i,e,t,n?.color??16117985,Fe,{look:"sign"})]}},qi=i=>Xn[i]||Xn.table,Gi=(i,t,e,n,s,r,o,a)=>({id:i,name:t,x:e,z:n,w:s,d:r,floor:o,pair:a}),Sc=[Gi("jacob","Jacob's room",-6.4,0,3.6,3.3,"carpet","eric"),Gi("bath-l","Bathroom",-6.4,3.3,2,2.1,"tile","bath-r"),Gi("hall-l","Hall",-4.4,3.3,1.6,5.1,"wood","hall-r"),Gi("sean","Sean's room",-7.6,5.4,3.2,3.6,"carpet","chris")],Ec={jacob:["eric","Eric's room"],"bath-l":["bath-r","Tub bathroom"],"hall-l":["hall-r","Hall"],sean:["chris","Chris's room"]},la=(i,t=0)=>2*0-i-t,Ic=[...Sc,Gi("living","Living room",-2.8,-.3,5.6,5.7,"carpet","living"),Gi("kitchen","Kitchen",-2.8,5.4,5.6,3,"tile","kitchen"),...Sc.map(i=>({...i,id:Ec[i.id][0],name:Ec[i.id][1],x:la(i.x,i.w),pair:i.id}))],Ln=(i,t,e,n,s,r,o={})=>({id:i,room:t,side:e,at:n,w:s,kind:r,...o}),wc=[Ln("jacob-door","jacob","s",2.4,.8,"door",{pair:"eric-door"}),Ln("jacob-window","jacob","n",1.2,1.2,"window",{sill:.9,head:2.05,pair:"eric-window"}),Ln("bath-l-door","bath-l","e",.7,.75,"door",{pair:"bath-r-door"}),Ln("sean-door","sean","e",.6,.8,"door",{pair:"chris-door"}),Ln("sean-window","sean","n",.2,.9,"window",{sill:.9,head:2.05,pair:"chris-window"}),Ln("hall-l-kitchen","kitchen","w",1,2,"opening",{name:"Way through",pair:"hall-r-kitchen"})],cg={"jacob-door":"eric-door","jacob-window":"eric-window","bath-l-door":"bath-r-door","sean-door":"chris-door","sean-window":"chris-window","hall-l-kitchen":"hall-r-kitchen"},Dc={e:"w",w:"e",n:"n",s:"s"},hg=[...wc,...wc.map(i=>{let t=Ic.find(e=>e.id===i.room);return{...i,id:cg[i.id],room:t.pair,side:Dc[i.side],at:i.side==="n"||i.side==="s"?+(t.w-i.at-i.w).toFixed(3):i.at,pair:i.id}}),Ln("big-window","living","n",1.4,2.8,"window",{name:"Big window",sill:.55,head:2.1,pair:"big-window"}),Ln("living-kitchen","living","s",.6,4.4,"opening",{name:"Open to the kitchen",pair:"living-kitchen"}),Ln("front-door","kitchen","s",4.55,.9,"door",{name:"Main door",shut:!0})],we=Math.PI,Ee=(i,t,e,n,s,r=0,o=null,a={})=>{let[c,h,l]=o||Xn[t].size;return{id:i,kind:t,name:e,x:n,z:s,w:c,d:h,h:l,ry:r,...a}},Tc=[["bed","bed","Bed",-5.34,1,we/2],["desk","desk","Desk",-3.6,.36,0],["chair","chair","Desk chair",-3.6,.95,we],["dresser","dresser","Dresser",-5.6,2.98,we],["tub","tub","Tub",-5.58,3.74,0],["toilet","toilet","Toilet",-5.99,4.95,we/2],["vanity","vanity","Dual sink + mirror",-3.6,8.06,we],["bed2","bed","Bed",-6.54,8,we/2],["desk2","desk","Desk",-5.2,5.76,0],["chair2","chair","Desk chair",-5.2,6.35,we],["dresser2","dresser","Dresser",-7.29,6,we/2]],Er={bed:["jacob","eric"],desk:["jacob","eric"],chair:["jacob","eric"],dresser:["jacob","eric"],tub:["bath-l","bath-r"],toilet:["bath-l","bath-r"],vanity:["hall-l","hall-r"],bed2:["sean","chris"],desk2:["sean","chris"],chair2:["sean","chris"],dresser2:["sean","chris"]},Ac={jacob:"Jacob",eric:"Eric",sean:"Sean",chris:"Chris"},Rc=(i,t)=>Ac[i]?`${Ac[i]}'s ${t[0].toLowerCase()}${t.slice(1)}`:t,ug=[Ee("lazyboy","recliner","Lazy Boy",-2.05,.43,we/4),Ee("couch2","couch","Couch 2",0,.24,0),Ee("couch","couch","Couch",-2.26,2.3,we/2),Ee("coffee-table","table","Coffee table",0,2.4,we/2),Ee("tv-stand","tvstand","TV stand",2.5,2.3,-we/2),Ee("lamp","lamp","Floor lamp",2.45,.1,0),Ee("closet-l","closet","Closet",-2.44,4.7,we/2),Ee("closet-r","closet","Closet",2.44,4.7,-we/2),Ee("bar","bar","Bar counter + sink",0,5.9,we),Ee("stool-1","stool","Seat 1",-.8,5.12),Ee("stool-2","stool","Seat 2",0,5.12),Ee("stool-3","stool","Seat 3",.8,5.12),Ee("fridge","fridge","Fridge",-2.35,7.98,we),Ee("counter-1","counter","Counter",-1.45,8.03,we,[1,.62,.9]),Ee("stove","stove","Stove",-.57,8.015,we),Ee("counter-2","counter","Counter",.69,8.03,we,[1.72,.62,.9]),...Tc.map(([i,t,e,n,s,r])=>Ee(`${Er[i][0]}-${i.replace(/2$/,"")}`,t,Rc(Er[i][0],e),n,s,r)),...Tc.map(([i,t,e,n,s,r])=>Ee(`${Er[i][1]}-${i.replace(/2$/,"")}`,t,Rc(Er[i][1],e),la(n),s,-r))],Wi=Object.freeze({rooms:Ic,gaps:hg,things:ug}),Uc={rooms:["name","x","z","w","d","floor"],gaps:["room","side","at","w","kind","name","sill","head","gone"],things:["name","x","z","w","d","h","ry","gone","color","y"]},Cc=i=>typeof i=="number"?Math.round(i*1e3)/1e3:i;function gs(...i){let t={rooms:Wi.rooms.map(e=>({...e})),gaps:Wi.gaps.map(e=>({...e})),things:Wi.things.map(e=>({...e}))};for(let e of i)if(!(!e||typeof e!="object")){for(let n of["rooms","gaps","things"])for(let[s,r]of Object.entries(e[n]||{})){let o=t[n].find(a=>a.id===s);if(!(!o||!r||typeof r!="object"))for(let a of Uc[n])a in r&&(a==="gone"&&!r.gone?delete o.gone:o[a]=r[a])}for(let[n,s]of Object.entries(e.added||{})){if(!s||!Xn[s.kind])continue;let r=t.things.find(a=>a.id===n),o={...Ee(n,s.kind,s.name||Xn[s.kind].name,+s.x||0,+s.z||0,+s.ry||0),...s,id:n,added:!0};r?Object.assign(r,o):t.things.push(o)}}return t}function ca(i){let t={rooms:{},gaps:{},things:{},added:{}};for(let e of["rooms","gaps","things"])for(let n of i[e]){if(e==="things"&&n.added){let{added:o,...a}=n;t.added[n.id]=Object.fromEntries(Object.entries(a).map(([c,h])=>[c,Cc(h)]));continue}let s=Wi[e].find(o=>o.id===n.id);if(!s)continue;let r={};for(let o of Uc[e])if(n[o]!==s[o]&&!(n[o]===void 0&&s[o]===void 0)){if(typeof n[o]=="number"&&typeof s[o]=="number"&&Math.abs(n[o]-s[o])<5e-4)continue;r[o]=o==="gone"?!!n[o]:Cc(n[o])}Object.keys(r).length&&(t[e][n.id]=r)}for(let e of Object.keys(t))Object.keys(t[e]).length||delete t[e];return t}var Ze=i=>({x0:i.x,z0:i.z,x1:i.x+i.w,z1:i.z+i.d}),Xi=(i,t)=>i.rooms.find(e=>e.id===t);function We(i,t){let e=Xi(i,t.room);if(!e)return null;let n=Ze(e),s=t.side==="n"||t.side==="s",r=t.side==="n"?n.z0:t.side==="s"?n.z1:t.side==="w"?n.x0:n.x1,o=(s?n.x0:n.z0)+t.at,a=o+t.w,c={n:[0,-1],s:[0,1],w:[-1,0],e:[1,0]}[t.side];return{axis:s?"h":"v",c:r,a:o,b:a,out:c,mid:s?[(o+a)/2,r]:[r,(o+a)/2]}}var Pc=i=>Math.round(i*100);function Tr(i){let t=new Map,e=(r,o,a,c)=>{let h=`${r}${Pc(o)}`;t.has(h)||t.set(h,{axis:r,c:o,iv:[]}),t.get(h).iv.push([a,c])};for(let r of i.rooms){let o=Ze(r);e("h",o.z0,o.x0,o.x1),e("h",o.z1,o.x0,o.x1),e("v",o.x0,o.z0,o.z1),e("v",o.x1,o.z0,o.z1)}let n=new Map;for(let r of i.gaps){if(r.gone)continue;let o=We(i,r);if(!o)continue;let a=`${o.axis}${Pc(o.c)}`;n.has(a)||n.set(a,[]),n.get(a).push({...o,g:r})}let s=[];for(let[r,o]of t){let a=o.iv.sort((l,f)=>l[0]-f[0]),c=[];for(let[l,f]of a){let p=c[c.length-1];p&&l<=p[1]+.005?p[1]=Math.max(p[1],f):c.push([l,f])}let h=(n.get(r)||[]).sort((l,f)=>l.a-f.a);for(let[l,f]of c){let p=l-.06,m=f+.12/2;for(let x of h){if(x.b<=l||x.a>=f)continue;let g=Math.max(x.a,p),u=Math.min(x.b,m);if(u<=g)continue;g>p&&s.push({axis:o.axis,c:o.c,a:p,b:g,y0:0,y1:2.45,kind:"wall"});let d=x.g;d.kind==="door"&&d.shut?s.push({axis:o.axis,c:o.c,a:g,b:u,y0:0,y1:2.45,kind:"wall",door:d.id}):d.kind==="door"?s.push({axis:o.axis,c:o.c,a:g,b:u,y0:2.03,y1:2.45,kind:"over"}):d.kind==="window"&&(s.push({axis:o.axis,c:o.c,a:g,b:u,y0:0,y1:d.sill??.9,kind:"sill"}),s.push({axis:o.axis,c:o.c,a:g,b:u,y0:d.head??2.05,y1:2.45,kind:"head",glass:[d.sill??.9,d.head??2.05]})),p=u}m>p&&s.push({axis:o.axis,c:o.c,a:p,b:m,y0:0,y1:2.45,kind:"wall"})}}return s}var mn=(i,t,e)=>{let n=Math.cos(i.ry||0),s=Math.sin(i.ry||0);return[i.x+t*n+e*s,i.z-t*s+e*n]},Ar=(i,t,e)=>{let n=Math.cos(i.ry||0),s=Math.sin(i.ry||0),r=t-i.x,o=e-i.z;return[r*n-o*s,r*s+o*n]};function Rr(i){return qi(i.kind).parts(i.w,i.d,i.h,i).map(e=>{let[n,s]=mn(i,e.x,e.z);return{cx:n,cz:s,hx:e.w/2,hz:e.d/2,ry:i.ry||0,y0:e.y,y1:e.y+e.h,surf:e.s,name:i.name,c:e.c,round:!!e.round,look:e.look||null,own:e}})}function Yi(i){let t=i.rooms.map(Ze),e=.12/2;return{x0:Math.min(...t.map(n=>n.x0))-e,x1:Math.max(...t.map(n=>n.x1))+e,z0:Math.min(...t.map(n=>n.z0))-e,z1:Math.max(...t.map(n=>n.z1))+e}}var qn=(i,t,e,n=0)=>i.rooms.find(s=>t>s.x+n&&t<s.x+s.w-n&&e>s.z+n&&e<s.z+s.d-n)||null;function ha(i){return{x:+la(i.x,i.w).toFixed(3),z:i.z,w:i.w,d:i.d}}function ua(i,t){let e=Xi(i,t.room),n=Xi(i,e?.pair);if(!e||!n)return null;let s=t.side==="n"||t.side==="s";return{room:n.id,side:Dc[t.side],at:+(s?e.w-t.at-t.w:t.at).toFixed(3),w:t.w,...t.sill!=null?{sill:t.sill}:{},...t.head!=null?{head:t.head}:{}}}function Nc(i){let t=[];for(let e of i.rooms){let n=Xi(i,e.pair);if(!n)continue;let s=ha(e);["x","z","w","d"].some(r=>Math.abs(s[r]-n[r])>.001)&&t.push(e.id)}for(let e of i.gaps){let n=i.gaps.find(r=>r.id===e.pair);if(!n||n===e)continue;let s=ua(i,e);(!s||s.room!==n.room||s.side!==n.side||Math.abs(s.at-n.at)>.001||Math.abs(s.w-n.w)>.001)&&t.push(e.id)}return t}var Pr=null;function $i(i,t,e,n=[1,1]){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new ur(s);return r.wrapS=r.wrapT=rs,r.repeat.set(...n),r.colorSpace=ye,r.anisotropy=4,r}function dg(){if(Pr)return Pr;let i=7,t=()=>(i=i*16807%2147483647)/2147483647;return Pr={carpet:$i(256,256,(e,n,s)=>{e.fillStyle="#b9ad98",e.fillRect(0,0,n,s);for(let r=0;r<9e3;r++){let o=150+t()*60|0;e.fillStyle=`rgba(${o},${o-8},${o-22},0.35)`,e.fillRect(t()*n,t()*s,1.5,1.5)}}),tile:$i(256,256,(e,n,s)=>{e.fillStyle="#d8d3c8",e.fillRect(0,0,n,s);for(let r=0;r<4;r++)for(let o=0;o<4;o++){let a=205+t()*18|0;e.fillStyle=`rgb(${a},${a-4},${a-12})`,e.fillRect(r*64+2,o*64+2,60,60)}}),wood:$i(256,256,(e,n,s)=>{for(let r=0;r<8;r++){let o=t()*30|0;e.fillStyle=`rgb(${150+o},${108+o},${70+o/2})`,e.fillRect(0,r*32,n,32),e.fillStyle="rgba(60,35,15,0.35)",e.fillRect(0,r*32,n,1.5),e.fillRect(r*97%256,r*32,1.5,32);for(let a=0;a<40;a++)e.fillStyle="rgba(90,55,25,0.12)",e.fillRect(t()*n,r*32+t()*32,20+t()*50,1)}}),mirror:$i(256,128,(e,n,s)=>{let r=e.createLinearGradient(0,0,n,s);r.addColorStop(0,"#c9dbe6"),r.addColorStop(.45,"#eef6fa"),r.addColorStop(.55,"#a9bfcc"),r.addColorStop(1,"#d9e6ee"),e.fillStyle=r,e.fillRect(0,0,n,s),e.fillStyle="rgba(255,255,255,0.35)";for(let o of[40,70,170,190])e.save(),e.translate(o,0),e.rotate(.35),e.fillRect(0,-20,o%3?10:22,s+60),e.restore()}),tv:$i(128,72,(e,n,s)=>{let r=e.createLinearGradient(0,0,n,s);r.addColorStop(0,"#1b2433"),r.addColorStop(1,"#0a0d12"),e.fillStyle=r,e.fillRect(0,0,n,s),e.fillStyle="rgba(255,255,255,0.08)",e.beginPath(),e.moveTo(0,0),e.lineTo(n*.45,0),e.lineTo(n*.2,s),e.lineTo(0,s),e.fill()})},Pr}function Fc(i,t="#f5f0e1",e="#1d2b44",n=1.5){let r=Math.round(512/n);return $i(512,r,o=>{o.fillStyle=t,o.fillRect(0,0,512,r),o.strokeStyle=e,o.lineWidth=10,o.strokeRect(10,10,492,r-20),o.fillStyle=e,o.textAlign="center",o.textBaseline="middle";let a=String(i||"").split(/\s+/),c=[],h=90;for(;h>18;h-=6){o.font=`800 ${h}px system-ui, sans-serif`,c.length=0;let l="";for(let f of a){let p=l?`${l} ${f}`:f;o.measureText(p).width>452&&l?(c.push(l),l=f):l=p}if(c.push(l),c.length*h*1.15<r-50&&c.every(f=>o.measureText(f).width<=452))break}c.forEach((l,f)=>o.fillText(l,512/2,r/2+(f-(c.length-1)/2)*h*1.15))})}function zc(i,t=gs(ms),{ceiling:e=!0}={}){let n=dg(),s=new fr(16774888,5918792,1.25),r=new gr(16773596,.9),o=[];r.position.set(-4,9,-6),i.add(s,r);let a={id:Lc,name:wr,group:null,plan:t,hemi:s,extras:o,whole:null,things:[],update(){},rebuild:f,dispose:p},c=new Map,h=(m,x={})=>{let g=`${m}|${JSON.stringify(x)}`;return c.has(g)||c.set(g,new pn({color:m,roughness:.85,...x})),c.get(g)},l={box:new oi(1,1,1),cyl:new dr(.5,.5,1,18)};function f(m=a.plan){p(!1),a.plan=m;let x=new Tn;x.name="college",i.add(x),a.group=x,a.things=[];let g=(E,L,I,C,G,S,T,H,Y=0,it=x)=>{let U=new Ue(E,L);return U.position.set(I,C,G),U.scale.set(S,T,H),U.rotation.y=Y,it.add(U),U},u=Yi(m);a.whole=u;for(let E of m.rooms){let L=(n[E.floor]||n.carpet).clone();L.needsUpdate=!0,L.repeat.set(E.w/(E.floor==="tile"?1.2:E.floor==="wood"?1.6:1),E.d/(E.floor==="tile"?1.2:E.floor==="wood"?1.6:1));let I=new Ue(new Wn(E.w,E.d).rotateX(-Math.PI/2),new pn({map:L,roughness:E.floor==="tile"?.5:E.floor==="wood"?.6:1}));if(I.position.set(E.x+E.w/2,0,E.z+E.d/2),I.name=`floor:${E.id}`,I.userData.room=E.id,x.add(I),e){let C=new Ue(new Wn(E.w,E.d).rotateX(Math.PI/2),h(16052714,{side:on,emissive:16052714,emissiveIntensity:.25}));C.position.set(E.x+E.w/2,2.45,E.z+E.d/2),C.name="ceiling",x.add(C)}}{let E=new Ue(new Wn(u.x1-u.x0+30,u.z1-u.z0+30).rotateX(-Math.PI/2),h(5599306,{roughness:1}));E.position.set((u.x0+u.x1)/2,-.01,(u.z0+u.z1)/2),E.name="outside",x.add(E)}let d=h(15525334,{roughness:.95}),A=h(16250351,{roughness:.6}),b=new pn({color:11128806,transparent:!0,opacity:.28,roughness:.05,metalness:.1,depthWrite:!1});for(let E of Tr(m)){let L=E.b-E.a,I=(E.a+E.b)/2,C=E.y1-E.y0,[G,S,T,H]=E.axis==="h"?[I,E.c,L,.12]:[E.c,I,.12,L],Y=g(l.box,E.door?h(7028514,{roughness:.5}):d,G,E.y0+C/2,S,T,C,H);if(Y.name=E.door?"front door":"wall",E.glass){let[it,U]=E.glass,k=g(l.box,b,G,(it+U)/2,S,E.axis==="h"?L:.01,U-it,E.axis==="h"?.01:L);k.name="glass",k.renderOrder=2,g(l.box,A,G,it-.02,S,E.axis==="h"?L+.06:.12+.06,.04,E.axis==="h"?.12+.06:L+.06)}if(E.door)for(let it of[-1,1])g(l.box,h(13214247,{metalness:.7,roughness:.3}),E.axis==="h"?E.a+L*.85:E.c+it*(.12/2+.03),1,E.axis==="h"?E.c+it*(.12/2+.03):E.a+L*.85,.03,.03,.06)}for(let E of m.gaps){if(E.gone||E.kind!=="door"||E.shut)continue;let L=We(m,E);if(!L)continue;let I=L.axis==="h",C=(H,Y,it,U,k,W)=>g(l.box,A,I?H:Y,it,I?Y:H,I?U:W,k,I?W:U);for(let H of[L.a,L.b])C(H,L.c,2.03/2,.06,2.03,.12+.04);C((L.a+L.b)/2,L.c,2.03+.03,L.b-L.a+.12,.06,.12+.04);let G=m.rooms.find(H=>H.id===E.room);if(!G)continue;let S=Fc(G.name,"#2b3a55","#f3e9cf",4),T=new Ue(new Wn(.6,.15),new pn({map:S,roughness:.6}));T.position.set(L.mid[0]+L.out[0]*(.12/2+.006),2.03+.18,L.mid[1]+L.out[1]*(.12/2+.006)),T.rotation.y=Math.atan2(L.out[0],L.out[1]),T.name="plaque",x.add(T)}for(let E of m.things){if(E.gone)continue;let L=qi(E.kind),I=new Tn;I.name=`thing:${E.id}`,I.userData.id=E.id,x.add(I),a.things.push({id:E.id,at:I});for(let C of Rr(E)){let G=C.own,S=C.look,T;S==="mirror"?T=new pn({map:n.mirror,roughness:.08,metalness:.35,emissive:10466498,emissiveIntensity:.35}):S==="tv"?T=new pn({map:n.tv,roughness:.15,color:16777215}):S==="sink"?T=h(8226704,{roughness:.2,metalness:.4}):S==="shade"?T=h(15984326,{emissive:16769704,emissiveIntensity:.7}):S==="sign"?T=[h(15328211),h(15328211),h(15328211),h(15328211),new pn({map:Fc(E.name,E.color?`#${(+E.color).toString(16).padStart(6,"0")}`:"#f5f0e1","#1d2b44",G.w/Math.max(.05,G.h)),roughness:.7}),h(15328211)]:T=h(C.c,C.surf==="fabric"?{roughness:1}:{});let H=g(G.round?l.cyl:l.box,T,G.x,G.y+G.h/2,G.z,G.w,G.h,G.d,0,I);(S==="tv"||S==="mirror")&&(H.castShadow=!1)}I.position.set(E.x,0,E.z),I.rotation.y=E.ry||0,L.flat&&E.kind==="sign"&&(I.position.y=0)}for(let E of m.rooms){if(E.w*E.d<3)continue;let L=new mr(16771012,.6+Math.min(1.2,E.w*E.d/20),Math.max(E.w,E.d)*1.4,1.6);L.position.set(E.x+E.w/2,2.45-.3,E.z+E.d/2),x.add(L),o.push(L)}return a}function p(m=!0){if(a.group&&(a.group.traverse(x=>{x.isMesh&&x.geometry!==l.box&&x.geometry!==l.cyl&&x.geometry.dispose();let g=Array.isArray(x.material)?x.material:[x.material];for(let u of g)u&&![...c.values()].includes(u)&&(u.map&&!Object.values(n).includes(u.map)&&u.map.dispose(),u.dispose?.())}),i.remove(a.group),a.group=null),o.length=0,m){i.remove(s,r);for(let x of c.values())x.dispose();c.clear()}}return f(t),a}var Vc="college-layout",Bc="college-editor",gn=.3048,xn=.0254;function fg(){try{return JSON.parse(localStorage.getItem(Vc)||"{}")||{}}catch{return{}}}var ma=()=>gs(ms,fg());function pg(i,t="ft"){if(t==="m")return`${(Math.round(i*100)/100).toFixed(2)} m`;let e=Math.round(Math.abs(i)/xn),n=Math.floor(e/12),s=e%12;return`${i<0&&e?"\u2212":""}${n}\u2032 ${s}\u2033`}function mg(i,t="ft"){let e=String(i??"").trim().toLowerCase().replace(/[’′‘`]/g,"'").replace(/[”″“]/g,'"').replace(/''/g,'"').replace(/−|–/g,"-").replace(/,/g,".").replace(/\s+/g," ");if(!e)return null;let n="(-?\\d*\\.?\\d+)",s=o=>+o,r;if(r=e.match(new RegExp(`^${n} ?(m|metres?|meters?)$`)))return s(r[1]);if(r=e.match(new RegExp(`^${n} ?cm$`)))return s(r[1])/100;if(r=e.match(new RegExp(`^${n} ?mm$`)))return s(r[1])/1e3;if(r=e.match(new RegExp(`^${n} ?(?:'|ft|feet|foot) ?(?:-? ?(\\d*\\.?\\d+) ?(?:"|in|inch|inches)?)?$`))){let o=s(r[1]),a=r[2]?s(r[2]):0;return(o*12+(o<0||r[1].startsWith("-")?-a:a))*xn}return(r=e.match(new RegExp(`^${n} ?(?:"|in|inch|inches)$`)))?s(r[1])*xn:t!=="m"&&(r=e.match(/^(\d+)[ -](\d*\.?\d+)$/))?(s(r[1])*12+s(r[2]))*xn:(r=e.match(new RegExp(`^${n}$`)))?t==="m"?s(r[1]):s(r[1])*gn:null}var da=i=>Math.round((i*180/Math.PI%360+360)%360),Gt=i=>Math.round(i*1e3)/1e3,Re=i=>String(i??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),gg=i=>`#${(+i||0).toString(16).padStart(6,"0")}`,kc=Yi(Wi),Lr=[Math.floor(kc.x0*10)/10,Math.floor(kc.z0*10)/10],fa=new Map;function xs(i){let t=`${i.kind}|${i.w}|${i.d}|${i.h}`;if(fa.has(t))return fa.get(t);let e=1/0,n=-1/0,s=1/0,r=-1/0;for(let a of qi(i.kind).parts(i.w,i.d,i.h,i))a.look!=="mirror"&&(e=Math.min(e,a.x-a.w/2),n=Math.max(n,a.x+a.w/2),s=Math.min(s,a.z-a.d/2),r=Math.max(r,a.z+a.d/2));let o={x0:e,x1:n,z0:s,z1:r};return fa.set(t,o),o}var xg=`
#ce { position: fixed; inset: 0; z-index: 60; display: flex; flex-direction: column; background: #1a2130; color: #fff; font: 600 14px/1.25 system-ui, -apple-system, sans-serif; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; overscroll-behavior: none; }
#ce button { font: inherit; color: #fff; background: rgba(38,58,92,0.96); border: 1px solid rgba(255,255,255,0.28); border-radius: 10px; padding: 7px 10px; min-width: 40px; min-height: 38px; cursor: pointer; touch-action: manipulation; white-space: nowrap; flex: none; }
#ce button:active, #ce button.on { background: #ffd23f; color: #1d3557; }
#ce button:disabled { opacity: 0.35; }
#ce button.go { background: #2b8a3e; } #ce button.red { background: #b02a37; }
#ce .top { flex: none; display: flex; flex-wrap: wrap; gap: 6px; align-items: center; padding: calc(env(safe-area-inset-top) + 6px) calc(env(safe-area-inset-right) + 8px) 6px calc(env(safe-area-inset-left) + 8px); background: rgba(12,18,30,0.96); }
#ce .top .what { flex: 1 1 100%; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
#ce .top .what small { opacity: 0.75; font-weight: 500; }
#ce .tools { display: flex; gap: 6px; flex-wrap: wrap; }
#ce .views { flex: 1 1 auto; position: relative; min-height: 120px; display: flex; }
#ce .views > * { position: relative; flex: 1 1 0; min-width: 0; }
#ce canvas { display: block; width: 100%; height: 100%; touch-action: none; }
#ce .pl.hide, #ce .three.hide { display: none; }
#ce .three { border-left: 2px solid #0c111b; background: #222; }
#ce .vb { position: absolute; left: 8px; top: 8px; display: flex; gap: 6px; flex-wrap: wrap; }
#ce .vb button { min-height: 32px; padding: 5px 9px; background: rgba(12,18,30,0.8); }
#ce .hint3 { position: absolute; left: 8px; bottom: 8px; font-weight: 500; font-size: 12px; opacity: 0.75; pointer-events: none; text-shadow: 0 1px 2px #000; }
#ce .props { flex: none; max-height: 40vh; overflow-y: auto; touch-action: pan-y; background: #202a3e; border-top: 1px solid rgba(255,255,255,0.15); padding: 6px calc(env(safe-area-inset-right) + 8px) 6px calc(env(safe-area-inset-left) + 8px); display: none; }
#ce .props.on { display: block; }
#ce .props .row { display: flex; flex-wrap: wrap; gap: 6px 10px; align-items: center; margin: 3px 0; }
#ce .props label { display: inline-flex; align-items: center; gap: 4px; font-weight: 600; }
#ce .props label > span.l { opacity: 0.8; font-size: 12px; }
#ce .props label.n { flex-direction: column; align-items: flex-start; gap: 1px; }
#ce .props .num { display: inline-flex; align-items: center; }
#ce .props .num button { min-width: 32px; min-height: 34px; padding: 2px; border-radius: 8px; }
#ce .props input { width: 74px; box-sizing: border-box; background: #111827; color: #fff; border: 1px solid rgba(255,255,255,0.3); border-radius: 8px; padding: 6px; font: 600 16px system-ui; text-align: center; margin: 0 3px; -webkit-user-select: text; user-select: text; }
#ce .props input.name { width: min(260px, 60vw); text-align: left; }
#ce .props .seg { display: inline-flex; gap: 4px; }
#ce .props .seg button { min-height: 34px; padding: 4px 9px; }
#ce .props .note { font-weight: 500; font-size: 12px; opacity: 0.8; }
#ce .bar { flex: none; display: flex; gap: 6px; padding: 6px calc(env(safe-area-inset-right) + 8px) calc(env(safe-area-inset-bottom) + 6px) calc(env(safe-area-inset-left) + 8px); background: rgba(12,18,30,0.96); overflow-x: auto; touch-action: pan-x; scrollbar-width: none; }
#ce .bar::-webkit-scrollbar { display: none; }
@media (orientation: portrait) { #ce .bar { flex-wrap: wrap; overflow: visible; } }
#ce .sheet { position: absolute; inset: 0; display: none; align-items: center; justify-content: center; background: rgba(8,12,20,0.7); z-index: 2; }
#ce .sheet.on { display: flex; }
#ce .card { background: #202a3e; border: 1px solid rgba(255,255,255,0.25); border-radius: 14px; padding: 12px; width: min(560px, 92vw); max-height: 86vh; display: flex; flex-direction: column; gap: 8px; }
#ce .card h3 { margin: 0; font: 800 17px system-ui; display: flex; justify-content: space-between; align-items: center; gap: 8px; }
#ce .card p { margin: 0; font-weight: 500; opacity: 0.9; }
#ce .rows { overflow-y: auto; touch-action: pan-y; -webkit-overflow-scrolling: touch; display: flex; flex-direction: column; gap: 4px; }
#ce .rows h4 { margin: 8px 0 2px; font: 800 13px system-ui; opacity: 0.7; text-transform: uppercase; letter-spacing: 0.05em; }
#ce .rows button { text-align: left; min-height: 36px; }
#ce .rows button.gone { opacity: 0.55; }
#ce .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 6px; overflow-y: auto; touch-action: pan-y; }
#ce textarea { width: 100%; box-sizing: border-box; height: 30vh; background: #111827; color: #d7e3ff; border: 1px solid rgba(255,255,255,0.25); border-radius: 8px; font: 12px/1.3 ui-monospace, Menlo, monospace; padding: 6px; -webkit-user-select: text; user-select: text; touch-action: pan-y; }
#ce .btns { display: flex; gap: 6px; flex-wrap: wrap; }
#ce .toast { position: absolute; left: 50%; bottom: 110px; transform: translateX(-50%); background: #ffd23f; color: #1d3557; padding: 7px 14px; border-radius: 999px; font-weight: 800; opacity: 0; transition: opacity 0.25s; pointer-events: none; z-index: 3; max-width: 90vw; text-align: center; }
#ce .toast.on { opacity: 1; }`,pa={recliner:"\u{1F6CB}\uFE0F",couch:"\u{1F6CB}\uFE0F",table:"\u{1F7EB}",tvstand:"\u{1F4FA}",bar:"\u{1F37B}",stool:"\u{1FA91}",fridge:"\u{1F9CA}",counter:"\u{1F7EB}",stove:"\u{1F373}",vanity:"\u{1F6B0}",tub:"\u{1F6C1}",toilet:"\u{1F6BD}",bed:"\u{1F6CF}\uFE0F",desk:"\u{1F5A5}\uFE0F",chair:"\u{1FA91}",dresser:"\u{1F5C4}\uFE0F",closet:"\u{1F6AA}",lamp:"\u{1F4A1}",rug:"\u{1F7E5}",sign:"\u{1FAA7}"},Ir={door:"\u{1F6AA}",window:"\u{1FA9F}",opening:"\u2B1C"},Hc={n:"top",s:"bottom",w:"left",e:"right"};function Gc({onClose:i=()=>{},onChange:t=()=>{},doneText:e="\u2714 Done",plan:n=null}={}){if(document.getElementById("ce")?.remove(),!document.getElementById("ce-css")){let M=document.createElement("style");M.id="ce-css",M.textContent=xg,document.head.appendChild(M)}let s={units:"ft",mirror:!0,snap:0,three:null};try{s={...s,...JSON.parse(localStorage.getItem(Bc)||"{}")}}catch{}s.three==null&&(s.three=(globalThis.innerWidth||0)>=820);let r=()=>{try{localStorage.setItem(Bc,JSON.stringify(s))}catch{}},o=n||ma(),a=document.createElement("div");a.id="ce",a.innerHTML=`
    <div class="top"><div class="what"></div><div class="tools">
      <button data-a="units" title="Feet and inches, or metres"></button><button data-a="mirror" title="Keep the two wings mirrored"></button>
      <button data-a="three" title="The 3D view">\u{1F9CA} 3D</button><button data-a="fit" title="Fit the whole plan">\u2922</button><button class="go" data-a="done">${Re(e)}</button></div></div>
    <div class="views"><div class="pl"><canvas class="plan"></canvas></div><div class="three hide"><canvas class="c3"></canvas>
      <div class="vb"><button data-a="v-over">\u{1F3E0} Overview</button><button data-a="v-eye">\u{1F440} Eye level</button><button data-a="v-plan">\u{1F5FA}\uFE0F Plan</button></div>
      <div class="hint3">Drag to look round \xB7 pinch or scroll to zoom \xB7 two fingers to slide \xB7 tap a thing to pick it</div></div></div>
    <div class="props"></div>
    <div class="bar">
      <button data-a="undo" title="Undo (Ctrl+Z)">\u21A9\uFE0E Undo</button><button data-a="redo" title="Redo (Ctrl+Shift+Z)">\u21AA\uFE0E Redo</button>
      <button data-a="add">\uFF0B Add</button><button data-a="list">\u2630 Everything</button><button data-a="snap" title="Snap to the grid"></button>
      <button data-a="reset">\u267B\uFE0E Reset</button><button class="go" data-a="share">\u{1F4E4} Save / Share</button>
    </div>
    <div class="sheet" data-s="list"><div class="card"><h3>\u2630 Everything <button data-a="close">\u2715</button></h3><div class="rows"></div></div></div>
    <div class="sheet" data-s="add"><div class="card"><h3>\uFF0B Add a thing <button data-a="close">\u2715</button></h3><p>It goes in the middle of the plan: drag it where it belongs. A sign or poster shows its name: change it to your own words.</p><div class="grid"></div></div></div>
    <div class="sheet" data-s="reset"><div class="card"><h3>\u267B\uFE0E Back as built <button data-a="close">\u2715</button></h3><p>Puts things back the way the apartment's own files have them. Undo brings it back.</p><div class="btns"><button data-a="reset-one">Just the picked one</button><button class="red" data-a="reset-all">Everything</button></div></div></div>
    <div class="sheet" data-s="share"><div class="card"><h3>\u{1F4E4} Save / Share <button data-a="close">\u2715</button></h3><p>It's already saved on this device. To keep it for good, everywhere: send this to Claude (it goes in <b>college/src/layout.js</b>).</p><textarea readonly></textarea><div class="btns"><button class="go" data-a="copy">\u{1F4CB} Copy</button><button data-a="send">\u{1F4E4} Share\u2026</button><button data-a="download">\u2B07\uFE0E Download</button></div></div></div>
    <div class="toast"></div>`,document.body.appendChild(a);let c=M=>a.querySelector(`[data-a="${M}"]`),h=a.querySelector("canvas.plan"),l=h.getContext("2d"),f=a.querySelector(".what"),p=a.querySelector(".props"),m=a.querySelector(".pl"),x=a.querySelector(".three"),g={x:0,z:4.4,ppm:40},u=null,d=0,A=0,b=0,E=!0,L="",I=[],C=[],G=()=>s.units,S=()=>G()==="m"?[.25,.05,0]:[6*xn,xn,0],T=()=>S()[s.snap%3],H=(M,F=0)=>{let $=T();return $?Math.round((M-F)/$)*$+F:M},Y=(M,F)=>H(M,Lr[F]),it=M=>H(M),U=M=>pg(M,G()),k=M=>d/2+(M-g.x)*g.ppm,W=M=>A/2+(M-g.z)*g.ppm,Q=M=>g.x+(M-d/2)/g.ppm,Z=M=>g.z+(M-A/2)/g.ppm;function J(){let M=Yi(o),F=.6;g.ppm=Math.min(d/(M.x1-M.x0+2*F),A/(M.z1-M.z0+2*F)),g.x=(M.x0+M.x1)/2,g.z=(M.z0+M.z1)/2}let rt=!1;function ht(){let M=h.getBoundingClientRect(),F=Math.min(globalThis.devicePixelRatio||1,2);M.width<2||M.height<2||(d=M.width,A=M.height,h.width=Math.round(d*F),h.height=Math.round(A*F),l.setTransform(F,0,0,F,0,0),rt||J(),Ot(),Ct?.size())}let St=M=>o.things.find(F=>F.id===M),q=M=>o.gaps.find(F=>F.id===M),j=M=>Xi(o,M),ft=()=>u?u.type==="room"?j(u.id):u.type==="gap"?q(u.id):St(u.id):null;function It(){let M=ft();if(!M)return[];if(u.type==="room"){let P=Ze(M);return[{k:"n",x:(P.x0+P.x1)/2,z:P.z0},{k:"s",x:(P.x0+P.x1)/2,z:P.z1},{k:"w",x:P.x0,z:(P.z0+P.z1)/2},{k:"e",x:P.x1,z:(P.z0+P.z1)/2}]}if(u.type==="gap"){let P=We(o,M);return P?P.axis==="h"?[{k:"a",x:P.a,z:P.c},{k:"b",x:P.b,z:P.c}]:[{k:"a",x:P.c,z:P.a},{k:"b",x:P.c,z:P.b}]:[]}let F=xs(M),$=(P,tt)=>{let[pt,At]=mn(M,P,tt);return{x:pt,z:At}};return[{k:"tw",...$(F.x1,(F.z0+F.z1)/2)},{k:"td",...$((F.x0+F.x1)/2,F.z1)},{k:"tr",...$((F.x0+F.x1)/2,F.z0-26/g.ppm)}]}function Dt(M,F){let $=ft();if(!$)return!1;if(u.type==="gap"){let P=We(o,$);if(!P)return!1;let[tt,pt]=P.axis==="h"?[M,F]:[F,M];return tt>P.a&&tt<P.b&&Math.abs(pt-P.c)<.12}if(u.type==="thing"){let P=xs($),[tt,pt]=Ar($,M,F);return tt>P.x0&&tt<P.x1&&pt>P.z0&&pt<P.z1}return!1}function Xt(M,F){let $=Q(M),P=Z(F),tt=14/g.ppm;{let $t=null,Kt=22;for(let le of It()){let dt=Math.hypot(k(le.x)-M,W(le.z)-F);dt<Kt&&(Kt=dt,$t=le)}if($t&&!(Kt>10&&Dt($,P)))return{type:"handle",k:$t.k}}let pt=null,At=1/0;for(let $t of o.gaps){let Kt=We(o,$t);if(!Kt)continue;let[le,dt]=Kt.axis==="h"?[$,P]:[P,$],K=Math.abs(dt-Kt.c);le>Kt.a-tt*.3&&le<Kt.b+tt*.3&&K<.12/2+tt*.8&&K<At&&(At=K,pt={type:"gap",id:$t.id})}if(pt)return pt;let Bt=1/0;for(let $t of o.things){if($t.gone)continue;let Kt=xs($t),[le,dt]=Ar($t,$,P),K=Math.min(tt,.08);if(le<Kt.x0-K||le>Kt.x1+K||dt<Kt.z0-K||dt>Kt.z1+K)continue;let y=(Kt.x1-Kt.x0)*(Kt.z1-Kt.z0);y<Bt&&(Bt=y,pt={type:"thing",id:$t.id})}if(pt)return pt;let ae=qn(o,$,P);return ae?{type:"room",id:ae.id}:null}let qt={carpet:"#cfc4ae",tile:"#d8d8d2",wood:"#c49a6c"};function Ot(){if(!E||!d)return;l.clearRect(0,0,d,A),l.fillStyle="#1a2130",l.fillRect(0,0,d,A);let M=_=>{l.beginPath(),_.forEach(([R,N],z)=>z?l.lineTo(k(R),W(N)):l.moveTo(k(R),W(N))),l.closePath()},F=_=>[[_.x0,_.z0],[_.x1,_.z0],[_.x1,_.z1],[_.x0,_.z1]];for(let _ of o.rooms)M(F(Ze(_))),l.fillStyle=qt[_.floor]||qt.carpet,l.fill();let $=G()!=="m",P=$?g.ppm*gn>=14?gn:5*gn:g.ppm*.25>=12?.25:1,tt=$?5*gn:1,[pt,At]=Lr,Bt=Q(0),ae=Q(d),$t=Z(0),Kt=Z(A),le=(_,R,N)=>{let z=Math.abs(_*P/tt-Math.round(_*P/tt))<1e-6;l.strokeStyle=z?"rgba(20,30,50,0.4)":"rgba(20,30,50,0.13)",l.lineWidth=z?1.2:1,l.beginPath(),N?(l.moveTo(0,R),l.lineTo(d,R)):(l.moveTo(R,0),l.lineTo(R,A)),l.stroke()};for(let _=Math.ceil((Bt-pt)/P);pt+_*P<=ae;_++)le(_,k(pt+_*P),!1);for(let _=Math.ceil(($t-At)/P);At+_*P<=Kt;_++)le(_,W(At+_*P),!0);l.save(),l.beginPath(),l.rect(0,0,d,A);for(let _ of o.rooms){let R=Ze(_);l.moveTo(k(R.x0),W(R.z0)),l.lineTo(k(R.x0),W(R.z1)),l.lineTo(k(R.x1),W(R.z1)),l.lineTo(k(R.x1),W(R.z0)),l.closePath()}l.fillStyle="rgba(26,33,48,0.88)",l.fill("evenodd"),l.restore(),s.mirror&&(l.setLineDash([6,6]),l.strokeStyle="rgba(255,210,63,0.35)",l.lineWidth=1,l.beginPath(),l.moveTo(k(0),0),l.lineTo(k(0),A),l.stroke(),l.setLineDash([]));let dt=o.things.map(_=>({t:_,parts:Rr(_)})).sort((_,R)=>Math.max(..._.parts.map(N=>N.y1))-Math.max(...R.parts.map(N=>N.y1)));for(let{t:_,parts:R}of dt){l.globalAlpha=_.gone?.15:1;for(let N of[...R].sort((z,at)=>z.y1-at.y1)){let z=(at,yt)=>mn(_,N.own.x+at*N.hx,N.own.z+yt*N.hz);if(N.round){let[at,yt]=mn(_,N.own.x,N.own.z);l.beginPath(),l.ellipse(k(at),W(yt),N.hx*g.ppm,N.hz*g.ppm,-(_.ry||0),0,7)}else if(N.look==="sink"){let[at,yt]=mn(_,N.own.x,N.own.z);l.beginPath(),l.ellipse(k(at),W(yt),N.hx*g.ppm,N.hz*g.ppm,-(_.ry||0),0,7)}else M([z(-1,-1),z(1,-1),z(1,1),z(-1,1)]);l.fillStyle=N.look==="mirror"?"#9fd3f0":N.look==="sink"?"#6f7b86":gg(N.c),l.fill(),l.strokeStyle="rgba(12,17,27,0.35)",l.lineWidth=.7,l.stroke()}l.globalAlpha=1}l.fillStyle="#0c111b";for(let _ of Tr(o)){if(_.kind!=="wall"&&_.kind!=="sill")continue;let[R,N]=[_.a,_.b],z=.12/2;M(_.axis==="h"?[[R,_.c-z],[N,_.c-z],[N,_.c+z],[R,_.c+z]]:[[_.c-z,R],[_.c+z,R],[_.c+z,N],[_.c-z,N]]),l.fillStyle=_.door?"#7a4a2a":_.kind==="sill"?"#cfe8f7":"#0c111b",l.fill(),_.kind==="sill"&&(l.strokeStyle="#2d6f99",l.lineWidth=1.5,l.stroke())}for(let _ of o.gaps){let R=We(o,_);if(!R||_.gone)continue;let N=R.axis==="h"?[R.a,R.c]:[R.c,R.a],z=R.axis==="h"?[R.b,R.c]:[R.c,R.b];if(_.kind==="door"&&!_.shut){let at=[-R.out[0],-R.out[1]],yt=R.b-R.a,Et=[N[0]+at[0]*yt,N[1]+at[1]*yt];l.strokeStyle="rgba(12,17,27,0.75)",l.lineWidth=2,l.beginPath(),l.moveTo(k(N[0]),W(N[1])),l.lineTo(k(Et[0]),W(Et[1])),l.stroke(),l.lineWidth=1,l.setLineDash([3,3]),l.beginPath();let Lt=Math.atan2(Et[1]-N[1],Et[0]-N[0]),jt=Math.atan2(z[1]-N[1],z[0]-N[0]),Vt=jt-Lt;for(;Vt>Math.PI;)Vt-=2*Math.PI;for(;Vt<-Math.PI;)Vt+=2*Math.PI;l.arc(k(N[0]),W(N[1]),yt*g.ppm,Lt,jt,Vt<0),l.stroke(),l.setLineDash([])}else _.kind==="opening"&&(l.strokeStyle="rgba(12,17,27,0.5)",l.lineWidth=1.2,l.setLineDash([5,4]),l.beginPath(),l.moveTo(k(N[0]),W(N[1])),l.lineTo(k(z[0]),W(z[1])),l.stroke(),l.setLineDash([]))}for(let _ of o.rooms){let R=Ze(_),N=k((R.x0+R.x1)/2),z=W((R.z0+R.z1)/2);if(Math.min(_.w,_.d)*g.ppm<34)continue;l.textAlign="center",l.textBaseline="middle",l.lineJoin="round";let yt=_.name,Et=`${U(_.w)} \xD7 ${U(_.d)}`,Lt=Math.max(10,Math.min(15,g.ppm*.28));l.font=`800 ${Lt}px system-ui`,l.lineWidth=3,l.strokeStyle="rgba(255,255,255,0.75)",l.strokeText(yt,N,z-Lt*.6),l.fillStyle="#1d2b44",l.fillText(yt,N,z-Lt*.6),l.font=`600 ${Lt-2}px system-ui`,l.strokeText(Et,N,z+Lt*.6),l.fillStyle="#3c4b66",l.fillText(Et,N,z+Lt*.6)}let K=ft();if(K){if(l.strokeStyle="#ffd23f",l.lineWidth=3,u.type==="room"){let _=Ze(K);M(F(_)),l.stroke(),Zt(_.x0,_.z0-.28,_.x1,_.z0-.28,U(K.w)),Zt(_.x0-.28,_.z0,_.x0-.28,_.z1,U(K.d))}else if(u.type==="gap"){let _=We(o,K);if(_){let R=.12/2+.05;M(_.axis==="h"?[[_.a,_.c-R],[_.b,_.c-R],[_.b,_.c+R],[_.a,_.c+R]]:[[_.c-R,_.a],[_.c+R,_.a],[_.c+R,_.b],[_.c-R,_.b]]),l.stroke();let N=.3;_.axis==="h"?Zt(_.a,_.c+_.out[1]*N,_.b,_.c+_.out[1]*N,U(K.w)):Zt(_.c+_.out[0]*N,_.a,_.c+_.out[0]*N,_.b,U(K.w))}}else{let _=xs(K),R=[[_.x0,_.z0],[_.x1,_.z0],[_.x1,_.z1],[_.x0,_.z1]].map(([at,yt])=>mn(K,at,yt));M(R),l.setLineDash(K.gone?[4,4]:[]),l.stroke(),l.setLineDash([]);let[N,z]=mn(K,(_.x0+_.x1)/2,_.z1);l.beginPath(),l.arc(k(N),W(z),3,0,7),l.fillStyle="#ffd23f",l.fill(),Zt(...R[0],...R[1],U(K.w),!0),Zt(...R[1],...R[2],U(K.d),!0)}for(let _ of It())l.beginPath(),l.arc(k(_.x),W(_.z),9,0,7),l.fillStyle=_.k==="tr"?"#7fd1ff":"#ffd23f",l.fill(),l.lineWidth=2,l.strokeStyle="#1d3557",l.stroke(),_.k==="tr"&&(l.fillStyle="#1d3557",l.font="800 11px system-ui",l.textAlign="center",l.textBaseline="middle",l.fillText("\u21BB",k(_.x),W(_.z)+1))}l.fillStyle="rgba(12,18,30,0.85)",l.fillRect(0,0,d,15),l.fillRect(0,0,26,A),l.font="700 10px system-ui",l.fillStyle="#b9c7e6",l.textAlign="center",l.textBaseline="middle";let y=$?(g.ppm*gn>=26?1:g.ppm*gn>=9?5:10)*gn:g.ppm>=34?1:2;for(let _=Math.ceil((Bt-pt)/y);pt+_*y<=ae;_++){let R=k(pt+_*y);R>30&&l.fillText($?`${Math.round(_*y/gn)}\u2032`:`${_*y}`,R,8)}for(let _=Math.ceil(($t-At)/y);At+_*y<=Kt;_++){let R=W(At+_*y);R>22&&l.fillText($?`${Math.round(_*y/gn)}\u2032`:`${_*y}`,13,R)}l.fillText($?"ft":"m",13,8),V()}function Zt(M,F,$,P,tt,pt=!1){let At=[k(M),W(F)],Bt=[k($),W(P)];l.strokeStyle="#ffd23f",l.lineWidth=1.5,pt||(l.beginPath(),l.moveTo(...At),l.lineTo(...Bt),l.stroke());let ae=(At[0]+Bt[0])/2,$t=(At[1]+Bt[1])/2;l.font="800 12px system-ui";let Kt=l.measureText(tt).width+10;l.fillStyle="rgba(29,53,87,0.92)",l.beginPath(),l.roundRect?l.roundRect(ae-Kt/2,$t-9,Kt,18,9):l.rect(ae-Kt/2,$t-9,Kt,18),l.fill(),l.fillStyle="#ffd23f",l.textAlign="center",l.textBaseline="middle",l.fillText(tt,ae,$t+.5)}function V(){let M=ft();if(!M)f.innerHTML=`<b>\u{1F393} ${wr}</b> <small>\xB7 tap a room, a door or window, or a thing</small>`;else if(u.type==="room")f.innerHTML=`<b>${Re(M.name)}</b> <small>\xB7 ${U(M.w)} \xD7 ${U(M.d)} \xB7 ${M.floor}${M.pair&&M.pair!==M.id&&s.mirror?` \xB7 \u{1FA9E} ${Re(j(M.pair)?.name)}`:""}</small>`;else if(u.type==="gap"){let P=j(M.room);f.innerHTML=`<b>${Ir[M.kind]||""} ${Re(ue(M))}</b> <small>\xB7 ${U(M.w)} wide \xB7 ${Re(P?.name)}'s ${Hc[M.side]} wall${M.gone?" \xB7 \u{1F648} filled in":""}</small>`}else f.innerHTML=`<b>${pa[M.kind]||""} ${Re(M.name)}</b> <small>\xB7 ${U(M.w)} \xD7 ${U(M.d)}, ${U(M.h)} tall \xB7 ${da(M.ry||0)}\xB0${M.gone?" \xB7 \u{1F648} hidden":""}</small>`;c("units").textContent=G()==="m"?"\u{1F4CF} m":"\u{1F4CF} ft\xB7in",c("mirror").textContent=s.mirror?"\u{1FA9E} Mirror on":"\u{1FA9E} Mirror off",c("mirror").classList.toggle("on",s.mirror),c("three").classList.toggle("on",!!s.three);let F=T();c("snap").textContent=F?`\u{1F9F2} ${G()==="m"?`${Math.round(F*100)} cm`:`${Math.round(F/xn)}\u2033`}`:"\u{1F9F2} Off",c("snap").classList.toggle("on",!!F),c("undo").disabled=!I.length,c("redo").disabled=!C.length,(u?`${u.type}:${u.id}`:"")!==L&&D()}let ue=M=>M.name||`${j(M.room)?.name||""} ${M.kind}`,wt=()=>{b||(b=requestAnimationFrame(()=>{b=0,Ot()}))},kt=()=>JSON.stringify({rooms:o.rooms,gaps:o.gaps,things:o.things}),Rt=()=>{I.push(kt()),I.length>300&&I.shift(),C.length=0};function ce(){try{localStorage.setItem(Vc,JSON.stringify(ca(o)))}catch{}t(o),Ct?.dirty(),wt()}function Ht(M){let F=j(M.room);if(!F)return;let $=M.side==="n"||M.side==="s"?F.w:F.d;M.w=Math.max(.2,Math.min(M.w,$)),M.at=Gt(Math.max(0,Math.min(M.at,$-M.w))),M.w=Gt(M.w)}function w(M,F,$=null){if(s.mirror){if(M==="room"){let P=j(F);if(!P||!P.pair)return;if(P.pair===P.id){$==="w"?P.w=Gt(2*(0-P.x)):$==="e"?(P.w=Gt(2*(P.x+P.w-0)),P.x=Gt(2*0-(P.x+P.w))):P.x=Gt(0-P.w/2);for(let tt of o.gaps)if(tt.room===P.id&&tt.pair===tt.id){let pt=tt.side==="n"||tt.side==="s"?P.w:P.d;tt.at=Gt((pt-tt.w)/2)}}else{let tt=j(P.pair);tt&&Object.assign(tt,ha(P))}for(let tt of o.gaps)tt.room===P.id&&w("gap",tt.id);for(let tt of o.gaps)Ht(tt)}else if(M==="gap"){let P=q(F);if(!P||!P.pair)return;if(P.pair===P.id){let At=j(P.room),Bt=P.side==="n"||P.side==="s"?At.w:At.d;P.at=Gt((Bt-P.w)/2);return}let tt=q(P.pair),pt=ua(o,P);if(!tt||!pt)return;Object.assign(tt,pt,{kind:P.kind}),P.gone?tt.gone=!0:delete tt.gone}}}function v(M,{keep:F=!0,type:$=u?.type,id:P=u?.id,edge:tt=null}={}){F&&Rt(),M(),$&&w($,P,tt),ce()}function X(){let M=I.pop();M&&(C.push(kt()),Object.assign(o,JSON.parse(M)),u&&!ft()&&(u=null),ce(),L="")}function lt(){let M=C.pop();M&&(I.push(kt()),Object.assign(o,JSON.parse(M)),u&&!ft()&&(u=null),ce(),L="")}let st=M=>{let F=u?.type==="thing"&&St(u.id);F&&v(()=>{F.ry=Gt(Math.round(((F.ry||0)+M)/(Math.PI/180))*(Math.PI/180))})};function ct(){let M=ft();if(!(!M||u.type==="room")){if(u.type==="thing"&&M.added){v(()=>{o.things=o.things.filter(F=>F!==M)}),Nt(`\u{1F5D1} ${M.name} deleted (Undo brings it back)`),u=null,L="",wt();return}v(()=>{M.gone?delete M.gone:M.gone=!0}),Nt(u.type==="gap"?M.gone?`\u{1F9F1} ${ue(M)} filled in with wall`:`${Ir[M.kind]} ${ue(M)} is back`:M.gone?`\u{1F648} ${M.name} hidden (\u2630 Everything brings it back)`:`\u{1F441} ${M.name} is back`)}}let Pt=0;function Mt(M,F=null){let $=Xn[M];if(!$)return;let P;do P=`add-${M}-${++Pt}`;while(o.things.some(ae=>ae.id===P));let[tt,pt,At]=F?[F.w,F.d,F.h]:$.size,Bt={id:P,kind:M,name:F?`${F.name} (copy)`:M==="sign"?"Your words here":$.name,x:Gt(H(F?F.x+.3:g.x)),z:Gt(H(F?F.z+.3:g.z)),w:tt,d:pt,h:At,ry:F?.ry||0,added:!0};v(()=>o.things.push(Bt),{type:null}),u={type:"thing",id:P},L="",wt(),Nt(`\uFF0B ${Bt.name}: drag it where it belongs`)}function Tt(M){let F=gs(ms);if(M){v(()=>{o.rooms=F.rooms,o.gaps=F.gaps,o.things=F.things},{type:null}),u=null,L="",Nt("\u267B\uFE0E Everything is back as built");return}let $=ft();if(!$){Nt("Pick something first");return}let P=u.type==="room"?"rooms":u.type==="gap"?"gaps":"things",tt=F[P].find(pt=>pt.id===$.id);v(()=>{if(!tt)o[P]=o[P].filter(pt=>pt!==$);else{for(let pt of Object.keys($))delete $[pt];Object.assign($,tt)}}),tt||(u=null),L="",Nt(`\u267B\uFE0E ${$.name||ue($)} is back as built`)}let Ft=0;function Nt(M){let F=a.querySelector(".toast");F.textContent=M,F.classList.add("on"),clearTimeout(Ft),Ft=setTimeout(()=>F.classList.remove("on"),2200)}function et(M,F){u=M?{type:M,id:F}:null,L="",Ct?.pickChanged(),wt()}function zt(M,F,$,{kind:P="len",note:tt=""}={}){return`<label class="n"><span class="l">${M}</span><span class="num"><button data-step="-1" data-f="${F}" aria-label="less">\u2212</button><input data-f="${F}" data-k="${P}" inputmode="${P==="len"?"text":"decimal"}" value="${Re(P==="deg"?`${$}\xB0`:U($))}"><button data-step="1" data-f="${F}" aria-label="more">+</button></span>${tt?`<span class="note">${tt}</span>`:""}</label>`}function D(){let M=ft();if(L=u?`${u.type}:${u.id}`:"",p.classList.toggle("on",!!M),!M){p.innerHTML="";return}let[F,$]=Lr;if(u.type==="room")p.innerHTML=`<div class="row"><label><span class="l">Name</span><input class="name" data-f="name" value="${Re(M.name)}" maxlength="40"></label></div>
        <div class="row">${zt("Width","w",M.w)}${zt("Depth","d",M.d)}</div>
        <div class="row">${zt("From left","x",M.x-F)}${zt("From top","z",M.z-$)}</div>
        <div class="row"><span class="seg" data-f="floor">${["carpet","tile","wood"].map(P=>`<button data-v="${P}" class="${M.floor===P?"on":""}">${{carpet:"\u{1F7EB} Carpet",tile:"\u2B1C Tile",wood:"\u{1FAB5} Wood"}[P]}</button>`).join("")}</span>
        <span class="note">${M.pair&&s.mirror?M.pair===M.id?"\u{1FA9E} Kept centred on the mirror line":`\u{1FA9E} ${Re(j(M.pair)?.name)} follows, mirrored`:""}</span></div>`;else if(u.type==="gap"){let P=j(M.room),tt=M.side==="n"||M.side==="s";p.innerHTML=`<div class="row"><label><span class="l">Name</span><input class="name" data-f="name" value="${Re(M.name||"")}" placeholder="${Re(ue(M))}" maxlength="40"></label>
        <span class="seg" data-f="kind">${["door","window","opening"].map(pt=>`<button data-v="${pt}" class="${M.kind===pt?"on":""}">${Ir[pt]} ${pt[0].toUpperCase()+pt.slice(1)}</button>`).join("")}</span></div>
        <div class="row">${zt("Width","w",M.w)}${zt(tt?"From left":"From top","at",M.at,{note:`of ${Re(P?.name)}'s ${Hc[M.side]} wall (${U(tt?P.w:P.d)})`})}</div>
        ${M.kind==="window"?`<div class="row">${zt("Sill","sill",M.sill??.9)}${zt("Top","head",M.head??2.05)}</div>`:""}
        <div class="row"><button data-a="hide">${M.gone?"\u{1F6AA} Open it again":"\u{1F9F1} Fill it in"}</button><span class="note">Drag it along its wall, or onto another wall. ${M.pair&&s.mirror?"\u{1FA9E} Its twin in the other wing follows.":""}</span></div>`}else{let P=qi(M.kind);p.innerHTML=`<div class="row"><label><span class="l">${P.text?"Words":"Name"}</span><input class="name" data-f="name" value="${Re(M.name)}" maxlength="${P.text?80:40}"></label></div>
        <div class="row">${zt("Width","w",M.w)}${zt("Depth","d",M.d)}${zt(P.text?"Tall":"Height","h",M.h)}${P.text?zt("Up the wall","y",M.y??1.35,{note:"to its middle"}):""}</div>
        <div class="row">${zt("From left","x",M.x-F)}${zt("From top","z",M.z-$)}${zt("Turn","ry",da(M.ry||0),{kind:"deg"})}</div>
        <div class="row"><button data-a="ccw">\u27F2 15\xB0</button><button data-a="cw">\u27F3 15\xB0</button><button data-a="quarter">\u21BB 90\xB0</button><button data-a="dup">\u29C9 Copy</button><button data-a="hide">${M.added?"\u{1F5D1} Delete":M.gone?"\u{1F441} Show":"\u{1F648} Hide"}</button></div>`}}function nt(M,F,$=0){let P=ft();if(!P)return;let[tt,pt]=Lr,At=M==="ry",Bt;if($){let $t=M==="x"?P.x-tt:M==="z"?P.z-pt:At?da(P.ry||0):M==="y"?P.y??1.35:M==="sill"?P.sill??.9:M==="head"?P.head??2.05:P[M];Bt=At?$t+$*15:$t+$*(G()==="m"?.01:xn)}else Bt=At?parseFloat(String(F).replace("\xB0","")):mg(F,G());if(Bt==null||!Number.isFinite(Bt)){Nt(`That isn't a ${At?"turn":"length"}: try 11' 10" or 3.6 m`),D();return}v(()=>{if(At){P.ry=Gt(Bt*Math.PI/180);return}if(M==="x"&&u.type==="room"&&s.mirror&&P.pair===P.id){Nt("\u{1FA9E} This one stays centred while the mirror is on");return}if(M==="x"){let $t=Gt(Bt+tt)-P.x;u.type==="room"&&gt(P,$t,0),P.x=Gt(Bt+tt);return}if(M==="z"){let $t=Gt(Bt+pt)-P.z;u.type==="room"&&gt(P,0,$t),P.z=Gt(Bt+pt);return}if(u.type==="room"&&(M==="w"||M==="d")){let $t=Gt(Math.max(.6,Bt));M==="w"&&P.pair!==P.id&&P.x+P.w/2<0&&(P.x=Gt(P.x+P.w-$t)),P[M]=$t;return}if(u.type==="gap"){M==="w"||M==="at"?P[M]=Gt(Math.max(M==="w"?.2:0,Bt)):P[M]=Gt(Math.max(0,Math.min(2.4,Bt))),Ht(P);return}P[M]=Gt(Math.max(.02,Bt))},{edge:null}),L="",V()}function gt(M,F,$,P=null){let tt=P||o.things.filter(pt=>qn(o,pt.x,pt.z)===M);for(let pt of tt)pt.x=Gt(pt.x+F),pt.z=Gt(pt.z+$);return tt}p.addEventListener("change",M=>{let F=M.target.dataset?.f;if(F){if(F==="name"){let $=ft(),P=M.target.value.trim();if(!$)return;v(()=>{P?$.name=P:u.type==="gap"&&delete $.name}),u.type==="room"&&s.mirror,L="",V();return}nt(F,M.target.value)}}),p.addEventListener("keydown",M=>{M.key==="Enter"&&M.target.blur()}),p.addEventListener("click",M=>{let F=M.target.closest("[data-step]");if(F){nt(F.dataset.f,null,+F.dataset.step);return}let $=M.target.closest(".seg [data-v]");if($){let P=ft(),tt=$.parentElement.dataset.f,pt=$.dataset.v;P&&P[tt]!==pt&&(v(()=>{P[tt]=pt,tt==="kind"&&pt==="window"&&(P.sill??=.9,P.head??=2.05)}),L="",V());return}});let ot=new Map,mt=null,Yt=null;h.addEventListener("pointerdown",M=>{M.preventDefault();try{h.setPointerCapture(M.pointerId)}catch{}if(document.activeElement?.blur?.(),ot.set(M.pointerId,{x:M.clientX,y:M.clientY}),ot.size===2){let[pt,At]=[...ot.values()];Yt={d:Math.hypot(pt.x-At.x,pt.y-At.y),ppm:g.ppm,mx:Q((pt.x+At.x)/2-h.getBoundingClientRect().left),mz:Z((pt.y+At.y)/2-h.getBoundingClientRect().top)},mt=null;return}let F=h.getBoundingClientRect(),$=M.clientX-F.left,P=M.clientY-F.top,tt=Xt($,P);mt={id:M.pointerId,x:M.clientX,y:M.clientY,px:$,py:P,hit:tt,moved:!1,vx:g.x,vz:g.z,kept:!1,start:null}}),h.addEventListener("pointermove",M=>{let F=ot.get(M.pointerId);if(!F)return;F.x=M.clientX,F.y=M.clientY;let $=h.getBoundingClientRect();if(Yt&&ot.size>=2){let[y,_]=[...ot.values()],R=Math.hypot(y.x-_.x,y.y-_.y);rt=!0,g.ppm=Math.max(8,Math.min(400,Yt.ppm*R/Yt.d)),g.x+=Yt.mx-Q((y.x+_.x)/2-$.left),g.z+=Yt.mz-Z((y.y+_.y)/2-$.top),wt();return}if(!mt||mt.id!==M.pointerId)return;let P=M.clientX-mt.x,tt=M.clientY-mt.y,pt=M.clientX-$.left,At=M.clientY-$.top;if(!mt.moved&&Math.hypot(P,tt)<7)return;let Bt=mt.hit,ae=Bt&&u&&Bt.type===u.type&&Bt.id===u.id;mt.moved||(mt.moved=!0,Bt?.type==="handle"?mt.what="handle":Bt?.type==="thing"?(u={type:"thing",id:Bt.id},L="",mt.what="thing"):ae&&(Bt.type==="room"||Bt.type==="gap")?mt.what=Bt.type:mt.what="pan",mt.what!=="pan"&&(Rt(),mt.start=kt()));let $t=P/g.ppm,Kt=tt/g.ppm,le=Q(pt),dt=Z(At);if(mt.what==="pan"){rt=!0,g.x=mt.vx-$t,g.z=mt.vz-Kt,wt();return}Object.assign(o,JSON.parse(mt.start));let K=ft();if(K){if(mt.what==="thing")K.x=Gt(K.x+it($t)),K.z=Gt(K.z+it(Kt));else if(mt.what==="room"){let y=Gt(K.x+it($t)),_=Gt(K.z+it(Kt)),R=s.mirror&&K.pair===K.id?0:y-K.x,N=_-K.z,z=s.mirror&&K.pair&&K.pair!==K.id?j(K.pair):null,at=o.things.filter(Et=>qn(o,Et.x,Et.z)===K),yt=z?o.things.filter(Et=>qn(o,Et.x,Et.z)===z):[];K.x=Gt(K.x+R),K.z=_,gt(K,R,N,at),z&&gt(z,-R,N,yt),w("room",K.id)}else if(mt.what==="gap")se(K,le,dt),w("gap",K.id);else if(mt.what==="handle"){let y=Bt.k;if(u.type==="room"){let _=Ze(K),R=.6;if(y==="e"&&(K.w=Gt(Math.max(R,Y(le,0)-_.x0))),y==="s"&&(K.d=Gt(Math.max(R,Y(dt,1)-_.z0))),y==="w"){let N=Math.min(_.x1-R,Y(le,0));K.x=Gt(N),K.w=Gt(_.x1-N)}if(y==="n"){let N=Math.min(_.z1-R,Y(dt,1));K.z=Gt(N),K.d=Gt(_.z1-N)}w("room",K.id,y)}else if(u.type==="gap"){let _=We(o,K),R=_.axis==="h"?le:dt,N=_.a-K.at;if(y==="b")K.w=Gt(Math.max(.2,H(R-N)-K.at));else{let z=Math.max(0,Math.min(K.at+K.w-.2,H(R-N)));K.w=Gt(K.at+K.w-z),K.at=Gt(z)}Ht(K),w("gap",K.id)}else{let _=xs(K),[R,N]=Ar(K,le,dt);if(y==="tr"){let z=Math.atan2(le-K.x,dt-K.z)+Math.PI,at=T()?Math.PI/12:Math.PI/180;K.ry=Gt(Math.round(z/at)*at)}else if(y==="tw"){let z=Math.max(.05,H(R-_.x0+(_.x0+K.w/2))),at=z-K.w,[yt,Et]=mn(K,at/2,0);K.w=Gt(z),K.x=Gt(yt),K.z=Gt(Et)}else if(y==="td"){let z=Math.max(.02,H(N-_.z0+(_.z0+K.d/2))),at=z-K.d,[yt,Et]=mn(K,0,at/2);K.d=Gt(z),K.x=Gt(yt),K.z=Gt(Et)}}}ce(),L=""}});function se(M,F,$){let P=We(o,M);if((P.axis==="h"?Math.abs($-P.c):Math.abs(F-P.c))>.35){let $t=null,Kt=.3;for(let le of o.rooms){let dt=Ze(le);for(let[K,y,_,R,N,z]of[["n",dt.z0,dt.x0,dt.x1,F,$],["s",dt.z1,dt.x0,dt.x1,F,$],["w",dt.x0,dt.z0,dt.z1,$,F],["e",dt.x1,dt.z0,dt.z1,$,F]]){let at=Math.abs(z-y);N>_&&N<R&&at<Kt&&(Kt=at,$t={r:le,side:K})}}$t&&(M.room=$t.r.id,M.side=$t.side)}let pt=j(M.room),At=M.side==="n"||M.side==="s",Bt=At?pt.x:pt.z,ae=At?F:$;M.at=Gt(H(ae-M.w/2-Bt)),Ht(M)}let Jt=M=>{if(ot.delete(M.pointerId),ot.size<2&&(Yt=null),mt&&mt.id===M.pointerId){if(mt.moved)mt.what&&mt.what!=="pan"&&(L="",V());else{let F=mt.hit;(!F||F.type!=="handle")&&et(F?.type||null,F?.id)}mt=null}};h.addEventListener("pointerup",Jt),h.addEventListener("pointercancel",Jt),h.addEventListener("wheel",M=>{M.preventDefault(),rt=!0;let F=h.getBoundingClientRect(),$=Q(M.clientX-F.left),P=Z(M.clientY-F.top);g.ppm=Math.max(8,Math.min(400,g.ppm*Math.exp(-M.deltaY*.0015))),g.x+=$-Q(M.clientX-F.left),g.z+=P-Z(M.clientY-F.top),wt()},{passive:!1});let ut=M=>{for(let F of a.querySelectorAll(".sheet"))F.classList.toggle("on",F.dataset.s===M)},O=()=>JSON.stringify(ca(o),null,1);function _t(){let M=(F,$,P)=>`<button data-pick="${F}:${$.id}" class="${$.gone?"gone":""}">${P}${$.gone?F==="gap"?" \u{1F9F1} filled in":" \u{1F648} hidden":""}</button>`;a.querySelector('[data-s="list"] .rows').innerHTML=`<h4>Rooms</h4>${o.rooms.map(F=>M("room",F,`${Re(F.name)} <small>\xB7 ${U(F.w)} \xD7 ${U(F.d)}</small>`)).join("")}
      <h4>Doors, windows and openings</h4>${o.gaps.map(F=>M("gap",F,`${Ir[F.kind]} ${Re(ue(F))} <small>\xB7 ${U(F.w)}</small>`)).join("")}
      <h4>Things</h4>${o.things.map(F=>M("thing",F,`${pa[F.kind]||""} ${Re(F.name)} <small>\xB7 ${Re(qn(o,F.x,F.z)?.name||"between rooms")}</small>`)).join("")}`,ut("list")}a.querySelector('[data-s="add"] .grid').innerHTML=Object.entries(Xn).map(([M,F])=>`<button data-kind="${M}">${pa[M]||""} ${F.name}</button>`).join(""),a.addEventListener("click",M=>{let F=M.target.closest("[data-pick]");if(F){let[tt,pt]=F.dataset.pick.split(":");ut(null),et(tt,pt);let At=ft();if(At){let Bt=tt==="room"?[At.x+At.w/2,At.z+At.d/2]:tt==="gap"?We(o,At)?.mid:[At.x,At.z];Bt&&(g.x=Bt[0],g.z=Bt[1])}wt();return}let $=M.target.closest("[data-kind]");if($){ut(null),Mt($.dataset.kind);return}if(M.target.classList.contains("sheet")){ut(null);return}let P=M.target.closest("[data-a]")?.dataset.a;if(P)if(P==="ccw")st(Math.PI/12);else if(P==="cw")st(-Math.PI/12);else if(P==="quarter")st(-Math.PI/2);else if(P==="hide")ct(),L="",V();else if(P==="dup"){let tt=ft();tt&&Mt(tt.kind,tt)}else if(P==="undo")X();else if(P==="redo")lt();else if(P==="snap")s.snap=(s.snap+1)%3,r(),wt();else if(P==="units")s.units=G()==="m"?"ft":"m",r(),L="",wt();else if(P==="mirror"){s.mirror=!s.mirror,r();let tt=Nc(o);Nt(s.mirror?tt.length?`\u{1FA9E} Mirror on: what you change now is copied to the other wing (${tt.length} differ now)`:"\u{1FA9E} Mirror on: the two wings stay the same, mirrored":"\u{1FA9E} Mirror off: each wing on its own"),L="",wt()}else if(P==="three")s.three=!s.three,r(),ee();else if(P==="fit")J(),wt();else if(P==="add")ut("add");else if(P==="list")_t();else if(P==="reset")ut("reset");else if(P==="close")ut(null);else if(P==="reset-one")Tt(!1),ut(null);else if(P==="reset-all")Tt(!0),ut(null);else if(P==="share")a.querySelector("textarea").value=O(),ut("share");else if(P==="copy"){let tt=O();(navigator.clipboard?navigator.clipboard.writeText(tt).then(()=>!0,()=>!1):Promise.resolve(!1)).then(pt=>{if(!pt){let At=a.querySelector("textarea");At.focus(),At.select();try{pt=document.execCommand("copy")}catch{}}Nt(pt?"\u{1F4CB} Copied: paste it to Claude":"Select the text and copy it")})}else if(P==="send")navigator.share?navigator.share({title:"College Days layout",text:O()}).catch(()=>{}):Nt("No share sheet here: use Copy or Download");else if(P==="download"){let tt=document.createElement("a");tt.href=URL.createObjectURL(new Blob([O()],{type:"application/json"})),tt.download="college-layout.json",tt.click(),setTimeout(()=>URL.revokeObjectURL(tt.href),1e3)}else P==="v-over"?Ct?.overview():P==="v-eye"?Ct?.eye():P==="v-plan"?(s.three=!1,r(),ee()):P==="done"&&ge()});let xt=M=>{if(!E||/^(INPUT|TEXTAREA)$/.test(M.target.tagName))return;let F=M.code,$={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[F],P=ft(),tt=!0;if($&&P){let pt=M.shiftKey?G()==="m"?.01:xn:T()||xn;v(()=>{if(u.type==="gap")P.at=Gt(P.at+(P.side==="n"||P.side==="s"?$[0]:$[1])*pt),Ht(P);else{if(u.type==="room"){s.mirror&&P.pair===P.id&&($[0]=0),gt(P,$[0]*pt,$[1]*pt);let At=s.mirror&&P.pair!==P.id&&j(P.pair);At&&gt(At,-$[0]*pt,$[1]*pt)}P.x=Gt(P.x+$[0]*pt),P.z=Gt(P.z+$[1]*pt)}}),L="",V()}else F==="KeyQ"?st(Math.PI/12):F==="KeyE"?st(-Math.PI/12):F==="KeyR"?st(-Math.PI/2):F==="KeyH"||F==="Delete"||F==="Backspace"?(ct(),L="",V()):F==="KeyZ"&&(M.ctrlKey||M.metaKey)?M.shiftKey?lt():X():F==="KeyY"&&(M.ctrlKey||M.metaKey)?lt():F==="Escape"?a.querySelector(".sheet.on")?ut(null):u?et(null):ge():tt=/^(Arrow|Key|Space|Digit)/.test(F)&&!M.metaKey&&!M.ctrlKey;tt&&(M.preventDefault(),M.stopImmediatePropagation())};addEventListener("keydown",xt,!0);let Ct=null;function Ut(){let M=a.querySelector("canvas.c3"),F=new us({canvas:M,antialias:!0});F.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,2)),F.toneMapping=ta,F.outputColorSpace=ye;let $=new cr;$.background=new re(10470365);let P=new De(55,1,.05,200),tt=new Sr(P,M);tt.enableDamping=!0,tt.maxPolarAngle=Math.PI*.495,tt.minDistance=.3,tt.maxDistance=45,tt.screenSpacePanning=!0;let pt=zc($,o,{ceiling:!1}),At=new _r(new Cn,16765503);At.visible=!1,$.add(At);let Bt=0,ae=!0,$t=!0,Kt={size(){let dt=M.getBoundingClientRect();dt.width<2||(F.setSize(dt.width,dt.height,!1),P.aspect=dt.width/dt.height,P.updateProjectionMatrix(),ae=!0)},dirty(){clearTimeout(Bt),Bt=setTimeout(()=>{pt.rebuild(o),Kt.pickChanged(),ae=!0},140)},pickChanged(){let dt=ft();if(At.visible=!!dt,!dt){ae=!0;return}if(u.type==="thing"){let K=pt.things.find(y=>y.id===dt.id);K?At.box.setFromObject(K.at):At.visible=!1}else if(u.type==="room")At.box.set(new B(dt.x,0,dt.z),new B(dt.x+dt.w,.05,dt.z+dt.d));else{let K=We(o,dt);if(K){let y=dt.kind==="window"?dt.head??2.05:2.03,_=dt.kind==="window"?dt.sill??.9:0,R=.12/2+.02;At.box.set(new B(K.axis==="h"?K.a:K.c-R,_,K.axis==="h"?K.c-R:K.a),new B(K.axis==="h"?K.b:K.c+R,y,K.axis==="h"?K.c+R:K.b))}}ae=!0},overview(){let dt=Yi(o),K=(dt.x0+dt.x1)/2,y=(dt.z0+dt.z1)/2;tt.target.set(K,0,y),P.position.set(K,Math.max(dt.x1-dt.x0,dt.z1-dt.z0)*.75,dt.z1+(dt.z1-dt.z0)*.55),tt.update(),ae=!0},eye(){let dt=ft(),K=dt&&(u.type==="room"?dt:u.type==="gap"?j(dt.room):qn(o,dt.x,dt.z))||j("living"),y=Ze(K);if(dt&&u.type==="thing"){let _=[Math.sin(dt.ry||0),Math.cos(dt.ry||0)],R=2.4;for(;R>.7&&!qn(o,dt.x+_[0]*R,dt.z+_[1]*R,.25);)R-=.1;P.position.set(dt.x+_[0]*R,1.6,dt.z+_[1]*R),tt.target.set(dt.x,Math.min(1.2,dt.h*.8),dt.z)}else P.position.set((y.x0+y.x1)/2,1.6,y.z1-.4),tt.target.set((y.x0+y.x1)/2,1,y.z0+.2);tt.update(),ae=!0},dispose(){$t=!1,pt.dispose(),F.dispose(),tt.dispose()}};tt.addEventListener("change",()=>{ae=!0});let le=null;return M.addEventListener("pointerdown",dt=>{le={x:dt.clientX,y:dt.clientY,n:1}}),M.addEventListener("pointerup",dt=>{if(!le||Math.hypot(dt.clientX-le.x,dt.clientY-le.y)>6){le=null;return}le=null;let K=M.getBoundingClientRect(),y=new xr;y.setFromCamera(new Wt((dt.clientX-K.left)/K.width*2-1,-((dt.clientY-K.top)/K.height)*2+1),P);for(let _ of y.intersectObject(pt.group,!0)){let R=_.object;for(;R&&!R.userData.id&&!R.userData.room&&R!==pt.group;)R=R.parent;if(R?.userData.id){et("thing",R.userData.id);return}if(R?.userData.room){et("room",R.userData.room);return}if(_.object.name==="wall"||_.object.name==="glass"){let N=_.point,z=null,at=.5;for(let yt of o.gaps){let Et=We(o,yt);if(!Et)continue;let Lt=Math.hypot(N.x-Et.mid[0],N.z-Et.mid[1]);Lt<at+(Et.b-Et.a)/2&&Lt<at+1&&(at=Lt,z=yt)}if(z){et("gap",z.id);return}}}et(null)}),function dt(){$t&&(requestAnimationFrame(dt),!x.classList.contains("hide")&&(tt.update()||ae)&&(ae=!1,F.render($,P)))}(),Kt.size(),Kt.overview(),setTimeout(()=>Kt.pickChanged(),0),setTimeout(()=>a.querySelector(".hint3")?.remove(),7e3),Kt}function ee(){let M=a.clientWidth>=820;m.classList.toggle("hide",!!s.three&&!M),x.classList.toggle("hide",!s.three),s.three&&!Ct&&(Ct=Ut()),requestAnimationFrame(()=>{ht(),Ct?.size()}),wt()}let oe=typeof ResizeObserver=="function"?new ResizeObserver(()=>{ht()}):null;oe?.observe(a.querySelector(".views")),addEventListener("resize",ee);function ge(){E&&(E=!1,removeEventListener("keydown",xt,!0),removeEventListener("resize",ee),oe?.disconnect(),cancelAnimationFrame(b),Ct?.dispose(),a.remove(),i(o))}return ee(),ht(),{el:a,close:ge,plan:()=>o,select:(M,F)=>et(M,F),set:(M,F)=>nt(M,F),mirror:M=>{s.mirror=!!M,wt()},view3d:M=>(s.three=!!M,ee(),Ct),state:()=>({sel:u?{...u}:null,units:G(),mirror:s.mirror,three:!!s.three,view:{...g},undo:I.length,at:(M,F)=>[k(M),W(F)]})}}document.getElementById("boot")?.remove();var Wc=Gc({doneText:"\u26F3 Mini Golf",onClose:()=>{location.href="./"}});window.college={editor:Wc,plan:()=>Wc.plan(),currentPlan:ma};})();
