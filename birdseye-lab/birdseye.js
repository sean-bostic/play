(()=>{var L0=/\/[^/]+-lab\//.test(location.pathname);if(L0)for(let n of["getItem","setItem","removeItem"]){let t=Storage.prototype[n];Storage.prototype[n]=function(e,...i){return t.call(this,`lab:${e}`,...i)}}var Gh="160";var D0=0,Vu=1,N0=2;var Tc=1,U0=2,Oi=3,hs=0,wn=1,Ln=2;var os=0,Rr=1,Xa=2,Wu=3,Xu=4,z0=5,Ds=100,O0=101,F0=102,Yu=103,qu=104,B0=200,k0=201,H0=202,G0=203,$l=204,Kl=205,V0=206,W0=207,X0=208,Y0=209,q0=210,Z0=211,J0=212,$0=213,K0=214,j0=0,Q0=1,tm=2,Ya=3,em=4,nm=5,im=6,sm=7,Vh=0,rm=1,om=2,as=0,am=1,cm=2,lm=3,hm=4,um=5,fm=6;var bd=300,Ir=301,Lr=302,jl=303,Ql=304,Ac=306,us=1e3,ri=1001,th=1002,yn=1003,Zu=1004;var gl=1005;var Gn=1006,dm=1007;var So=1008;var cs=1009,pm=1010,mm=1011,Wh=1012,Ed=1013,ss=1014,rs=1015,wo=1016,Sd=1017,wd=1018,zs=1020,gm=1021,oi=1023,xm=1024,_m=1025,Os=1026,Dr=1027,ym=1028,Td=1029,vm=1030,Ad=1031,Rd=1033,xl=33776,_l=33777,yl=33778,vl=33779,Ju=35840,$u=35841,Ku=35842,ju=35843,Cd=36196,Qu=37492,tf=37496,ef=37808,nf=37809,sf=37810,rf=37811,of=37812,af=37813,cf=37814,lf=37815,hf=37816,uf=37817,ff=37818,df=37819,pf=37820,mf=37821,Ml=36492,gf=36494,xf=36495,Mm=36283,_f=36284,yf=36285,vf=36286;var qa=2300,Za=2301,bl=2302,Mf=2400,bf=2401,Ef=2402;var Pd=3e3,Fs=3001,bm=3200,Em=3201,Xh=0,Sm=1,Wn="",Ce="srgb",Bi="srgb-linear",Yh="display-p3",Rc="display-p3-linear",Ja="linear",Te="srgb",$a="rec709",Ka="p3";var sr=7680;var Sf=519,wm=512,Tm=513,Am=514,Id=515,Rm=516,Cm=517,Pm=518,Im=519,eh=35044;var wf="300 es",nh=1035,Fi=2e3,ja=2001,fs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tf=1234567,_o=Math.PI/180,To=180/Math.PI;function Mi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function cn(n,t,e){return Math.max(t,Math.min(e,n))}function qh(n,t){return(n%t+t)%t}function Lm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Dm(n,t,e){return n!==t?(e-n)/(t-n):0}function yo(n,t,e){return(1-e)*n+e*t}function Nm(n,t,e,i){return yo(n,t,1-Math.exp(-e*i))}function Um(n,t=1){return t-Math.abs(qh(n,t*2)-t)}function zm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Om(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Fm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Bm(n,t){return n+Math.random()*(t-n)}function km(n){return n*(.5-Math.random())}function Hm(n){n!==void 0&&(Tf=n);let t=Tf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gm(n){return n*_o}function Vm(n){return n*To}function ih(n){return(n&n-1)===0&&n!==0}function Wm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Qa(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qn={DEG2RAD:_o,RAD2DEG:To,generateUUID:Mi,clamp:cn,euclideanModulo:qh,mapLinear:Lm,inverseLerp:Dm,lerp:yo,damp:Nm,pingpong:Um,smoothstep:zm,smootherstep:Om,randInt:Fm,randFloat:Bm,randFloatSpread:km,seededRandom:Hm,degToRad:Gm,radToDeg:Vm,isPowerOfTwo:ih,ceilPowerOfTwo:Wm,floorPowerOfTwo:Qa,setQuaternionFromProperEuler:Xm,normalize:xe,denormalize:vi},xt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(cn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],b=s[1],x=s[4],E=s[7],C=s[2],R=s[5],T=s[8];return r[0]=o*_+a*b+c*C,r[3]=o*m+a*x+c*R,r[6]=o*p+a*E+c*T,r[1]=l*_+h*b+u*C,r[4]=l*m+h*x+u*R,r[7]=l*p+h*E+u*T,r[2]=f*_+d*b+g*C,r[5]=f*m+d*x+g*R,r[8]=f*p+d*E+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(El.makeScale(t,e)),this}rotate(t){return this.premultiply(El.makeRotation(-t)),this}translate(t,e){return this.premultiply(El.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},El=new ce;function Ld(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function tc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ym(){let n=tc("canvas");return n.style.display="block",n}var Af={};function vo(n){n in Af||(Af[n]=!0,console.warn(n))}var Rf=new ce().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Cf=new ce().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ma={[Bi]:{transfer:Ja,primaries:$a,toReference:n=>n,fromReference:n=>n},[Ce]:{transfer:Te,primaries:$a,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Rc]:{transfer:Ja,primaries:Ka,toReference:n=>n.applyMatrix3(Cf),fromReference:n=>n.applyMatrix3(Rf)},[Yh]:{transfer:Te,primaries:Ka,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Cf),fromReference:n=>n.applyMatrix3(Rf).convertLinearToSRGB()}},qm=new Set([Bi,Rc]),_e={enabled:!0,_workingColorSpace:Bi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!qm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=ma[t].toReference,s=ma[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return ma[n].primaries},getTransfer:function(n){return n===Wn?Ja:ma[n].transfer}};function Cr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rr,ec=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rr===void 0&&(rr=tc("canvas")),rr.width=t.width,rr.height=t.height;let i=rr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=rr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tc("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cr(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cr(e[i]/255)*255):e[i]=Cr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zm=0,nc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Mi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wl(s[o].image)):r.push(wl(s[o]))}else r=wl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function wl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ec.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jm=0,Xn=class n extends fs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ri,s=ri,r=Gn,o=So,a=oi,c=cs,l=n.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Mi(),this.name="",this.source=new nc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(vo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Fs?Ce:Wn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case th:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case th:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return vo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ce?Fs:Pd}set encoding(t){vo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Fs?Ce:Wn}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=bd;Xn.DEFAULT_ANISOTROPY=1;var tn=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,E=(d+1)/2,C=(p+1)/2,R=(h+f)/4,T=(u+_)/4,O=(g+m)/4;return x>E&&x>C?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=R/i,r=T/i):E>C?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=R/s,r=O/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=T/r,s=O/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((l+d+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sh=class extends fs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(vo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Fs?Ce:Wn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Xn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new nc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class extends sh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ic=class extends Xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rh=class extends Xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ds=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*_,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let C=Math.sqrt(x),R=Math.atan2(C,p*b);m=Math.sin(m*R)/C,a=Math.sin(a*R)/C}let E=a*b;if(c=c*m+f*E,l=l*m+d*E,h=h*m+g*E,u=u*m+_*E,m===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(cn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Tl.copy(this).projectOnVector(t),this.sub(Tl)}reflect(t){return this.sub(Tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(cn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tl=new z,Pf=new ds,Hi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ga.copy(i.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(co),xa.subVectors(this.max,co),or.subVectors(t.a,co),ar.subVectors(t.b,co),cr.subVectors(t.c,co),Qi.subVectors(ar,or),ts.subVectors(cr,ar),Rs.subVectors(or,cr);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-Rs.z,Rs.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,Rs.z,0,-Rs.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-Rs.y,Rs.x,0];return!Al(e,or,ar,cr,xa)||(e=[1,0,0,0,1,0,0,0,1],!Al(e,or,ar,cr,xa))?!1:(_a.crossVectors(Qi,ts),e=[_a.x,_a.y,_a.z],Al(e,or,ar,cr,xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Li=[new z,new z,new z,new z,new z,new z,new z,new z],ni=new z,ga=new Hi,or=new z,ar=new z,cr=new z,Qi=new z,ts=new z,Rs=new z,co=new z,xa=new z,_a=new z,Cs=new z;function Al(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Cs.fromArray(n,r);let a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),c=t.dot(Cs),l=e.dot(Cs),h=i.dot(Cs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var $m=new Hi,lo=new z,Rl=new z,Bs=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$m.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lo.subVectors(t,this.center);let e=lo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(lo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lo.copy(t.center).add(Rl)),this.expandByPoint(lo.copy(t.center).sub(Rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Di=new z,Cl=new z,ya=new z,es=new z,Pl=new z,va=new z,Il=new z,sc=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Cl.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),es.copy(this.origin).sub(Cl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ya),a=es.dot(this.direction),c=-es.dot(ya),l=es.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Cl).addScaledVector(ya,f),d}intersectSphere(t,e){Di.subVectors(t.center,this.origin);let i=Di.dot(this.direction),s=Di.dot(Di)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,i,s,r){Pl.subVectors(e,t),va.subVectors(i,t),Il.crossVectors(Pl,va);let o=this.direction.dot(Il),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,t);let c=a*this.direction.dot(va.crossVectors(es,va));if(c<0)return null;let l=a*this.direction.dot(Pl.cross(es));if(l<0||c+l>o)return null;let h=-a*es.dot(Il);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,g,_,m)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/lr.setFromMatrixColumn(t,0).length(),r=1/lr.setFromMatrixColumn(t,1).length(),o=1/lr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Km,t,jm)}lookAt(t,e,i){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ns.crossVectors(i,Pn),ns.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ns.crossVectors(i,Pn)),ns.normalize(),Ma.crossVectors(Pn,ns),s[0]=ns.x,s[4]=Ma.x,s[8]=Pn.x,s[1]=ns.y,s[5]=Ma.y,s[9]=Pn.y,s[2]=ns.z,s[6]=Ma.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],b=i[3],x=i[7],E=i[11],C=i[15],R=s[0],T=s[4],O=s[8],M=s[12],w=s[1],k=s[5],q=s[9],j=s[13],I=s[2],B=s[6],K=s[10],ot=s[14],ct=s[3],rt=s[7],nt=s[11],dt=s[15];return r[0]=o*R+a*w+c*I+l*ct,r[4]=o*T+a*k+c*B+l*rt,r[8]=o*O+a*q+c*K+l*nt,r[12]=o*M+a*j+c*ot+l*dt,r[1]=h*R+u*w+f*I+d*ct,r[5]=h*T+u*k+f*B+d*rt,r[9]=h*O+u*q+f*K+d*nt,r[13]=h*M+u*j+f*ot+d*dt,r[2]=g*R+_*w+m*I+p*ct,r[6]=g*T+_*k+m*B+p*rt,r[10]=g*O+_*q+m*K+p*nt,r[14]=g*M+_*j+m*ot+p*dt,r[3]=b*R+x*w+E*I+C*ct,r[7]=b*T+x*k+E*B+C*rt,r[11]=b*O+x*q+E*K+C*nt,r[15]=b*M+x*j+E*ot+C*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+_*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=u*m*l-_*f*l+_*c*d-a*m*d-u*c*p+a*f*p,x=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,E=h*_*l-g*u*l+g*a*d-o*_*d-h*a*p+o*u*p,C=g*u*c-h*_*c-g*a*f+o*_*f+h*a*m-o*u*m,R=e*b+i*x+s*E+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/R;return t[0]=b*T,t[1]=(_*f*r-u*m*r-_*s*d+i*m*d+u*s*p-i*f*p)*T,t[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*p+i*c*p)*T,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*T,t[4]=x*T,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*T,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*T,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*T,t[8]=E*T,t[9]=(g*u*r-h*_*r-g*i*d+e*_*d+h*i*p-e*u*p)*T,t[10]=(o*_*r-g*a*r+g*i*l-e*_*l-o*i*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*T,t[12]=C*T,t[13]=(h*_*s-g*u*s+g*i*f-e*_*f-h*i*m+e*u*m)*T,t[14]=(g*a*s-o*_*s-g*i*c+e*_*c+o*i*m-e*a*m)*T,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,b=c*l,x=c*h,E=c*u,C=i.x,R=i.y,T=i.z;return s[0]=(1-(_+p))*C,s[1]=(d+E)*C,s[2]=(g-x)*C,s[3]=0,s[4]=(d-E)*R,s[5]=(1-(f+p))*R,s[6]=(m+b)*R,s[7]=0,s[8]=(g+x)*T,s[9]=(m-b)*T,s[10]=(1-(f+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),o=lr.set(s[4],s[5],s[6]).length(),a=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ii.copy(this);let l=1/r,h=1/o,u=1/a;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,e.setFromRotationMatrix(ii),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Fi){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,g;if(a===Fi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ja)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Fi){let c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*l,d=(i+s)*h,g,_;if(a===Fi)g=(o+r)*u,_=-2*u;else if(a===ja)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},lr=new z,ii=new De,Km=new z(0,0,0),jm=new z(1,1,1),ns=new z,Ma=new z,Pn=new z,If=new De,Lf=new ds,Nr=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(cn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(cn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return If.makeRotationFromQuaternion(t),this.setFromRotationMatrix(If,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lf.setFromEuler(this),this.setFromQuaternion(Lf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nr.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qm=0,Df=new z,hr=new ds,Ni=new De,ba=new z,ho=new z,tg=new z,eg=new ds,Nf=new z(1,0,0),Uf=new z(0,1,0),zf=new z(0,0,1),ng={type:"added"},ig={type:"removed"},Ae=class n extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Nr,i=new ds,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new ce}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(Nf,t)}rotateY(t){return this.rotateOnAxis(Uf,t)}rotateZ(t){return this.rotateOnAxis(zf,t)}translateOnAxis(t,e){return Df.copy(t).applyQuaternion(this.quaternion),this.position.add(Df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nf,t)}translateY(t){return this.translateOnAxis(Uf,t)}translateZ(t){return this.translateOnAxis(zf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ba.copy(t):ba.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(ho,ba,this.up):Ni.lookAt(ba,ho,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Ni),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(ng)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ig)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,t,tg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,eg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ae.DEFAULT_UP=new z(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new z,Ui=new z,Ll=new z,zi=new z,ur=new z,fr=new z,Of=new z,Dl=new z,Nl=new z,Ul=new z,Ea=!1,Us=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){si.subVectors(s,e),Ui.subVectors(i,e),Ll.subVectors(t,e);let o=si.dot(si),a=si.dot(Ui),c=si.dot(Ll),l=Ui.dot(Ui),h=Ui.dot(Ll),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getUV(t,e,i,s,r,o,a,c){return Ea===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ea=!0),this.getInterpolation(t,e,i,s,r,o,a,c)}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zi.x),c.addScaledVector(o,zi.y),c.addScaledVector(a,zi.z),c)}static isFrontFacing(t,e,i,s){return si.subVectors(i,e),Ui.subVectors(t,e),si.cross(Ui).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),si.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Ea===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ea=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,i),fr.subVectors(r,i),Dl.subVectors(t,i);let c=ur.dot(Dl),l=fr.dot(Dl);if(c<=0&&l<=0)return e.copy(i);Nl.subVectors(t,s);let h=ur.dot(Nl),u=fr.dot(Nl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(ur,o);Ul.subVectors(t,r);let d=ur.dot(Ul),g=fr.dot(Ul);if(g>=0&&d<=g)return e.copy(r);let _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(fr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Of.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Of,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(i).addScaledVector(ur,o).addScaledVector(fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function zl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=_e.workingColorSpace){if(t=qh(t,1),e=cn(e,0,1),i=cn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=zl(o,r,t+1/3),this.g=zl(o,r,t),this.b=zl(o,r,t-1/3)}return _e.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let i=Dd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}copyLinearToSRGB(t){return this.r=Sl(t.r),this.g=Sl(t.g),this.b=Sl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return _e.fromWorkingColorSpace(un.copy(this),t),Math.round(cn(un.r*255,0,255))*65536+Math.round(cn(un.g*255,0,255))*256+Math.round(cn(un.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.fromWorkingColorSpace(un.copy(this),e);let i=un.r,s=un.g,r=un.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.fromWorkingColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Ce){_e.fromWorkingColorSpace(un.copy(this),t);let e=un.r,i=un.g,s=un.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(Sa);let i=yo(is.h,Sa.h,e),s=yo(is.s,Sa.s,e),r=yo(is.l,Sa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Vt;Vt.NAMES=Dd;var sg=0,Gi=class extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=Rr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=Kl,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(i.blending=this.blending),this.side!==hs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$l&&(i.blendSrc=this.blendSrc),this.blendDst!==Kl&&(i.blendDst=this.blendDst),this.blendEquation!==Ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ya&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Tn=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new z,wa=new xt,Pe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=eh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=rs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wa.fromBufferAttribute(this,e),wa.applyMatrix3(t),this.setXY(e,wa.x,wa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=vi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==eh&&(t.usage=this.usage),t}};var rc=class extends Pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var oc=class extends Pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var te=class extends Pe{constructor(t,e,i){super(new Float32Array(t),e,i)}};var rg=0,Hn=new De,Ol=new Ae,dr=new z,In=new Hi,uo=new Hi,Qe=new z,ye=class n extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ld(t)?oc:rc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,i){return Hn.makeTranslation(t,e,i),this.applyMatrix4(Hn),this}scale(t,e,i){return Hn.makeScale(t,e,i),this.applyMatrix4(Hn),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new te(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(In.min,uo.min),In.expandByPoint(Qe),Qe.addVectors(In.max,uo.max),In.expandByPoint(Qe)):(In.expandByPoint(uo.min),In.expandByPoint(uo.max))}In.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Qe.fromBufferAttribute(a,l),c&&(dr.fromBufferAttribute(t,l),Qe.add(dr)),s=Math.max(s,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let w=0;w<a;w++)l[w]=new z,h[w]=new z;let u=new z,f=new z,d=new z,g=new xt,_=new xt,m=new xt,p=new z,b=new z;function x(w,k,q){u.fromArray(s,w*3),f.fromArray(s,k*3),d.fromArray(s,q*3),g.fromArray(o,w*2),_.fromArray(o,k*2),m.fromArray(o,q*2),f.sub(u),d.sub(u),_.sub(g),m.sub(g);let j=1/(_.x*m.y-m.x*_.y);isFinite(j)&&(p.copy(f).multiplyScalar(m.y).addScaledVector(d,-_.y).multiplyScalar(j),b.copy(d).multiplyScalar(_.x).addScaledVector(f,-m.x).multiplyScalar(j),l[w].add(p),l[k].add(p),l[q].add(p),h[w].add(b),h[k].add(b),h[q].add(b))}let E=this.groups;E.length===0&&(E=[{start:0,count:i.length}]);for(let w=0,k=E.length;w<k;++w){let q=E[w],j=q.start,I=q.count;for(let B=j,K=j+I;B<K;B+=3)x(i[B+0],i[B+1],i[B+2])}let C=new z,R=new z,T=new z,O=new z;function M(w){T.fromArray(r,w*3),O.copy(T);let k=l[w];C.copy(k),C.sub(T.multiplyScalar(T.dot(k))).normalize(),R.crossVectors(O,k);let j=R.dot(h[w])<0?-1:1;c[w*4]=C.x,c[w*4+1]=C.y,c[w*4+2]=C.z,c[w*4+3]=j}for(let w=0,k=E.length;w<k;++w){let q=E[w],j=q.start,I=q.count;for(let B=j,K=j+I;B<K;B+=3)M(i[B+0]),M(i[B+1]),M(i[B+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Pe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ff=new De,Ps=new sc,Ta=new Bs,Bf=new z,pr=new z,mr=new z,gr=new z,Fl=new z,Aa=new z,Ra=new xt,Ca=new xt,Pa=new xt,kf=new z,Hf=new z,Gf=new z,Ia=new z,La=new z,It=class extends Ae{constructor(t=new ye,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Aa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Fl.fromBufferAttribute(u,t),o?Aa.addScaledVector(Fl,h):Aa.addScaledVector(Fl.sub(e),h))}e.add(Aa)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(r),Ps.copy(t.ray).recast(t.near),!(Ta.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Ta,Bf)===null||Ps.origin.distanceToSquared(Bf)>(t.far-t.near)**2))&&(Ff.copy(r).invert(),Ps.copy(t.ray).applyMatrix4(Ff),!(i.boundingBox!==null&&Ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let E=b,C=x;E<C;E+=3){let R=a.getX(E),T=a.getX(E+1),O=a.getX(E+2);s=Da(this,p,t,i,l,h,u,R,T,O),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let b=a.getX(m),x=a.getX(m+1),E=a.getX(m+2);s=Da(this,o,t,i,l,h,u,b,x,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let E=b,C=x;E<C;E+=3){let R=E,T=E+1,O=E+2;s=Da(this,p,t,i,l,h,u,R,T,O),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let b=m,x=m+1,E=m+2;s=Da(this,o,t,i,l,h,u,b,x,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function og(n,t,e,i,s,r,o,a){let c;if(t.side===wn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===hs,a),c===null)return null;La.copy(a),La.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(La);return l<e.near||l>e.far?null:{distance:l,point:La.clone(),object:n}}function Da(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,pr),n.getVertexPosition(c,mr),n.getVertexPosition(l,gr);let h=og(n,t,e,i,pr,mr,gr,Ia);if(h){s&&(Ra.fromBufferAttribute(s,a),Ca.fromBufferAttribute(s,c),Pa.fromBufferAttribute(s,l),h.uv=Us.getInterpolation(Ia,pr,mr,gr,Ra,Ca,Pa,new xt)),r&&(Ra.fromBufferAttribute(r,a),Ca.fromBufferAttribute(r,c),Pa.fromBufferAttribute(r,l),h.uv1=Us.getInterpolation(Ia,pr,mr,gr,Ra,Ca,Pa,new xt),h.uv2=h.uv1),o&&(kf.fromBufferAttribute(o,a),Hf.fromBufferAttribute(o,c),Gf.fromBufferAttribute(o,l),h.normal=Us.getInterpolation(Ia,pr,mr,gr,kf,Hf,Gf,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new z,materialIndex:0};Us.getNormal(pr,mr,gr,u.normal),h.face=u}return h}var Mn=class n extends ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(_,m,p,b,x,E,C,R,T,O,M){let w=E/T,k=C/O,q=E/2,j=C/2,I=R/2,B=T+1,K=O+1,ot=0,ct=0,rt=new z;for(let nt=0;nt<K;nt++){let dt=nt*k-j;for(let yt=0;yt<B;yt++){let tt=yt*w-q;rt[_]=tt*b,rt[m]=dt*x,rt[p]=I,l.push(rt.x,rt.y,rt.z),rt[_]=0,rt[m]=0,rt[p]=R>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(yt/T),u.push(1-nt/O),ot+=1}}for(let nt=0;nt<O;nt++)for(let dt=0;dt<T;dt++){let yt=f+dt+B*nt,tt=f+dt+B*(nt+1),ut=f+(dt+1)+B*(nt+1),Tt=f+(dt+1)+B*nt;c.push(yt,tt,Tt),c.push(tt,ut,Tt),ct+=6}a.addGroup(d,ct,M),d+=ct,f+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ur(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function _n(n){let t={};for(let e=0;e<n.length;e++){let i=Ur(n[e]);for(let s in i)t[s]=i[s]}return t}function ag(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Nd(n){return n.getRenderTarget()===null?n.outputColorSpace:_e.workingColorSpace}var cg={clone:Ur,merge:_n},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vi=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ur(t.uniforms),this.uniformsGroups=ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ac=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vn=class extends ac{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_o*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xr=-90,_r=1,oh=class extends Ae{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(xr,_r,t,e);s.layers=this.layers,this.add(s);let r=new vn(xr,_r,t,e);r.layers=this.layers,this.add(r);let o=new vn(xr,_r,t,e);o.layers=this.layers,this.add(o);let a=new vn(xr,_r,t,e);a.layers=this.layers,this.add(a);let c=new vn(xr,_r,t,e);c.layers=this.layers,this.add(c);let l=new vn(xr,_r,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},cc=class extends Xn{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ir,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ah=class extends ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(vo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Fs?Ce:Wn),this.texture=new cc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new Vi({name:"CubemapFromEquirect",uniforms:Ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:os});r.uniforms.tEquirect.value=e;let o=new It(s,r),a=e.minFilter;return e.minFilter===So&&(e.minFilter=Gn),new oh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Bl=new z,ug=new z,fg=new ce,Vn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Bl.subVectors(i,e).cross(ug.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Bl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||fg.getNormalMatrix(t),s=this.coplanarPoint(Bl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Is=new Bs,Na=new z,Ro=class{constructor(t=new Vn,e=new Vn,i=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],b=s[13],x=s[14],E=s[15];if(i[0].setComponents(c-r,f-l,m-d,E-p).normalize(),i[1].setComponents(c+r,f+l,m+d,E+p).normalize(),i[2].setComponents(c+o,f+h,m+g,E+b).normalize(),i[3].setComponents(c-o,f-h,m-g,E-b).normalize(),i[4].setComponents(c-a,f-u,m-_,E-x).normalize(),e===Fi)i[5].setComponents(c+a,f+u,m+_,E+x).normalize();else if(e===ja)i[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){return Is.center.set(0,0,0),Is.radius=.7071067811865476,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Na.x=s.normal.x>0?t.max.x:t.min.x,Na.y=s.normal.y>0?t.max.y:t.min.y,Na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ud(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function dg(n,t){let e=t.isWebGL2,i=new WeakMap;function s(l,h){let u=l.array,f=l.usage,d=u.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=n.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=n.SHORT;else if(u instanceof Uint32Array)_=n.UNSIGNED_INT;else if(u instanceof Int32Array)_=n.INT;else if(u instanceof Int8Array)_=n.BYTE;else if(u instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(n.bindBuffer(u,l),d.count===-1&&g.length===0&&n.bufferSubData(u,0,f),g.length!==0){for(let _=0,m=g.length;_<m;_++){let p=g[_];e?n.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):n.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(e?n.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):n.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=i.get(l);(!f||f.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=i.get(l);if(u===void 0)i.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var Dn=class n extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let b=p*f-o;for(let x=0;x<l;x++){let E=x*u-r;g.push(E,-b,0),_.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let x=b+l*p,E=b+l*(p+1),C=b+1+l*(p+1),R=b+1+l*p;d.push(x,E,R),d.push(E,C,R)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mg=`#ifdef USE_ALPHAHASH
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
#endif`,gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_g=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vg=`#ifdef USE_AOMAP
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
#endif`,Mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bg=`#ifdef USE_BATCHING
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
#endif`,Eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ag=`#ifdef USE_IRIDESCENCE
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
#endif`,Rg=`#ifdef USE_BUMPMAP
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Og=`#define PI 3.141592653589793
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
} // validated`,Fg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bg=`vec3 transformedNormal = objectNormal;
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
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xg=`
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
}`,Yg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ex=`#ifdef USE_GRADIENTMAP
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
}`,nx=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ox=`uniform bool receiveShadow;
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
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fx=`PhysicalMaterial material;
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
#endif`,dx=`struct PhysicalMaterial {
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
}`,px=`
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
#endif`,mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_x=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,vx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Mx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sx=`#if defined( USE_POINTS_UV )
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
#endif`,wx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ax=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rx=`#ifdef USE_MORPHNORMALS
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
#endif`,Cx=`#ifdef USE_MORPHTARGETS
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
#endif`,Px=`#ifdef USE_MORPHTARGETS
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
#endif`,Ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ux=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zx=`#ifdef USE_NORMALMAP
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
#endif`,Ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jx=`float getShadowMask() {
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
}`,Qx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t_=`#ifdef USE_SKINNING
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
#endif`,e_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n_=`#ifdef USE_SKINNING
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
#endif`,i_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a_=`#ifdef USE_TRANSMISSION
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
#endif`,c_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p_=`uniform sampler2D t2D;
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`#include <common>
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
}`,v_=`#if DEPTH_PACKING == 3200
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
}`,M_=`#define DISTANCE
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
}`,b_=`#define DISTANCE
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
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`uniform float scale;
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
}`,T_=`uniform vec3 diffuse;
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
}`,A_=`#include <common>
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#define LAMBERT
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
}`,P_=`#define LAMBERT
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
}`,I_=`#define MATCAP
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
}`,L_=`#define MATCAP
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
}`,D_=`#define NORMAL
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
}`,N_=`#define NORMAL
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
}`,U_=`#define PHONG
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
}`,z_=`#define PHONG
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
}`,O_=`#define STANDARD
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
}`,F_=`#define STANDARD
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
}`,B_=`#define TOON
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
}`,k_=`#define TOON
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
}`,H_=`uniform float size;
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
}`,G_=`uniform vec3 diffuse;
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
}`,V_=`#include <common>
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
}`,W_=`uniform vec3 color;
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
}`,X_=`uniform float rotation;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:pg,alphahash_pars_fragment:mg,alphamap_fragment:gg,alphamap_pars_fragment:xg,alphatest_fragment:_g,alphatest_pars_fragment:yg,aomap_fragment:vg,aomap_pars_fragment:Mg,batching_pars_vertex:bg,batching_vertex:Eg,begin_vertex:Sg,beginnormal_vertex:wg,bsdfs:Tg,iridescence_fragment:Ag,bumpmap_pars_fragment:Rg,clipping_planes_fragment:Cg,clipping_planes_pars_fragment:Pg,clipping_planes_pars_vertex:Ig,clipping_planes_vertex:Lg,color_fragment:Dg,color_pars_fragment:Ng,color_pars_vertex:Ug,color_vertex:zg,common:Og,cube_uv_reflection_fragment:Fg,defaultnormal_vertex:Bg,displacementmap_pars_vertex:kg,displacementmap_vertex:Hg,emissivemap_fragment:Gg,emissivemap_pars_fragment:Vg,colorspace_fragment:Wg,colorspace_pars_fragment:Xg,envmap_fragment:Yg,envmap_common_pars_fragment:qg,envmap_pars_fragment:Zg,envmap_pars_vertex:Jg,envmap_physical_pars_fragment:ax,envmap_vertex:$g,fog_vertex:Kg,fog_pars_vertex:jg,fog_fragment:Qg,fog_pars_fragment:tx,gradientmap_pars_fragment:ex,lightmap_fragment:nx,lightmap_pars_fragment:ix,lights_lambert_fragment:sx,lights_lambert_pars_fragment:rx,lights_pars_begin:ox,lights_toon_fragment:cx,lights_toon_pars_fragment:lx,lights_phong_fragment:hx,lights_phong_pars_fragment:ux,lights_physical_fragment:fx,lights_physical_pars_fragment:dx,lights_fragment_begin:px,lights_fragment_maps:mx,lights_fragment_end:gx,logdepthbuf_fragment:xx,logdepthbuf_pars_fragment:_x,logdepthbuf_pars_vertex:yx,logdepthbuf_vertex:vx,map_fragment:Mx,map_pars_fragment:bx,map_particle_fragment:Ex,map_particle_pars_fragment:Sx,metalnessmap_fragment:wx,metalnessmap_pars_fragment:Tx,morphcolor_vertex:Ax,morphnormal_vertex:Rx,morphtarget_pars_vertex:Cx,morphtarget_vertex:Px,normal_fragment_begin:Ix,normal_fragment_maps:Lx,normal_pars_fragment:Dx,normal_pars_vertex:Nx,normal_vertex:Ux,normalmap_pars_fragment:zx,clearcoat_normal_fragment_begin:Ox,clearcoat_normal_fragment_maps:Fx,clearcoat_pars_fragment:Bx,iridescence_pars_fragment:kx,opaque_fragment:Hx,packing:Gx,premultiplied_alpha_fragment:Vx,project_vertex:Wx,dithering_fragment:Xx,dithering_pars_fragment:Yx,roughnessmap_fragment:qx,roughnessmap_pars_fragment:Zx,shadowmap_pars_fragment:Jx,shadowmap_pars_vertex:$x,shadowmap_vertex:Kx,shadowmask_pars_fragment:jx,skinbase_vertex:Qx,skinning_pars_vertex:t_,skinning_vertex:e_,skinnormal_vertex:n_,specularmap_fragment:i_,specularmap_pars_fragment:s_,tonemapping_fragment:r_,tonemapping_pars_fragment:o_,transmission_fragment:a_,transmission_pars_fragment:c_,uv_pars_fragment:l_,uv_pars_vertex:h_,uv_vertex:u_,worldpos_vertex:f_,background_vert:d_,background_frag:p_,backgroundCube_vert:m_,backgroundCube_frag:g_,cube_vert:x_,cube_frag:__,depth_vert:y_,depth_frag:v_,distanceRGBA_vert:M_,distanceRGBA_frag:b_,equirect_vert:E_,equirect_frag:S_,linedashed_vert:w_,linedashed_frag:T_,meshbasic_vert:A_,meshbasic_frag:R_,meshlambert_vert:C_,meshlambert_frag:P_,meshmatcap_vert:I_,meshmatcap_frag:L_,meshnormal_vert:D_,meshnormal_frag:N_,meshphong_vert:U_,meshphong_frag:z_,meshphysical_vert:O_,meshphysical_frag:F_,meshtoon_vert:B_,meshtoon_frag:k_,points_vert:H_,points_frag:G_,shadow_vert:V_,shadow_frag:W_,sprite_vert:X_,sprite_frag:Y_},wt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},yi={basic:{uniforms:_n([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:_n([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:_n([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:_n([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:_n([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:_n([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:_n([wt.points,wt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:_n([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:_n([wt.common,wt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:_n([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:_n([wt.sprite,wt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:_n([wt.common,wt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:_n([wt.lights,wt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};yi.physical={uniforms:_n([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Ua={r:0,b:0,g:0};function q_(n,t,e,i,s,r,o){let a=new Vt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(m,p){let b=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?e:t).get(x)),x===null?_(a,c):x&&x.isColor&&(_(x,1),b=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ac)?(h===void 0&&(h=new It(new Mn(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:Ur(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=_e.getTransfer(x.colorSpace)!==Te,(u!==x||f!==x.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new It(new Dn(2,2),new Vi({name:"BackgroundMaterial",uniforms:Ur(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=_e.getTransfer(x.colorSpace)!==Te,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,p){m.getRGB(Ua,Nd(n)),i.buffers.color.setClear(Ua.r,Ua.g,Ua.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,_(a,c)},render:g}}function Z_(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function u(I,B,K,ot,ct){let rt=!1;if(o){let nt=_(ot,K,B);l!==nt&&(l=nt,d(l.object)),rt=p(I,ot,K,ct),rt&&b(I,ot,K,ct)}else{let nt=B.wireframe===!0;(l.geometry!==ot.id||l.program!==K.id||l.wireframe!==nt)&&(l.geometry=ot.id,l.program=K.id,l.wireframe=nt,rt=!0)}ct!==null&&e.update(ct,n.ELEMENT_ARRAY_BUFFER),(rt||h)&&(h=!1,O(I,B,K,ot),ct!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ct).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function d(I){return i.isWebGL2?n.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return i.isWebGL2?n.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function _(I,B,K){let ot=K.wireframe===!0,ct=a[I.id];ct===void 0&&(ct={},a[I.id]=ct);let rt=ct[B.id];rt===void 0&&(rt={},ct[B.id]=rt);let nt=rt[ot];return nt===void 0&&(nt=m(f()),rt[ot]=nt),nt}function m(I){let B=[],K=[],ot=[];for(let ct=0;ct<s;ct++)B[ct]=0,K[ct]=0,ot[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:K,attributeDivisors:ot,object:I,attributes:{},index:null}}function p(I,B,K,ot){let ct=l.attributes,rt=B.attributes,nt=0,dt=K.getAttributes();for(let yt in dt)if(dt[yt].location>=0){let ut=ct[yt],Tt=rt[yt];if(Tt===void 0&&(yt==="instanceMatrix"&&I.instanceMatrix&&(Tt=I.instanceMatrix),yt==="instanceColor"&&I.instanceColor&&(Tt=I.instanceColor)),ut===void 0||ut.attribute!==Tt||Tt&&ut.data!==Tt.data)return!0;nt++}return l.attributesNum!==nt||l.index!==ot}function b(I,B,K,ot){let ct={},rt=B.attributes,nt=0,dt=K.getAttributes();for(let yt in dt)if(dt[yt].location>=0){let ut=rt[yt];ut===void 0&&(yt==="instanceMatrix"&&I.instanceMatrix&&(ut=I.instanceMatrix),yt==="instanceColor"&&I.instanceColor&&(ut=I.instanceColor));let Tt={};Tt.attribute=ut,ut&&ut.data&&(Tt.data=ut.data),ct[yt]=Tt,nt++}l.attributes=ct,l.attributesNum=nt,l.index=ot}function x(){let I=l.newAttributes;for(let B=0,K=I.length;B<K;B++)I[B]=0}function E(I){C(I,0)}function C(I,B){let K=l.newAttributes,ot=l.enabledAttributes,ct=l.attributeDivisors;K[I]=1,ot[I]===0&&(n.enableVertexAttribArray(I),ot[I]=1),ct[I]!==B&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,B),ct[I]=B)}function R(){let I=l.newAttributes,B=l.enabledAttributes;for(let K=0,ot=B.length;K<ot;K++)B[K]!==I[K]&&(n.disableVertexAttribArray(K),B[K]=0)}function T(I,B,K,ot,ct,rt,nt){nt===!0?n.vertexAttribIPointer(I,B,K,ct,rt):n.vertexAttribPointer(I,B,K,ot,ct,rt)}function O(I,B,K,ot){if(i.isWebGL2===!1&&(I.isInstancedMesh||ot.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let ct=ot.attributes,rt=K.getAttributes(),nt=B.defaultAttributeValues;for(let dt in rt){let yt=rt[dt];if(yt.location>=0){let tt=ct[dt];if(tt===void 0&&(dt==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),dt==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),tt!==void 0){let ut=tt.normalized,Tt=tt.itemSize,Nt=e.get(tt);if(Nt===void 0)continue;let Rt=Nt.buffer,kt=Nt.type,Jt=Nt.bytesPerElement,U=i.isWebGL2===!0&&(kt===n.INT||kt===n.UNSIGNED_INT||tt.gpuType===Ed);if(tt.isInterleavedBufferAttribute){let ft=tt.data,P=ft.stride,Q=tt.offset;if(ft.isInstancedInterleavedBuffer){for(let J=0;J<yt.locationSize;J++)C(yt.location+J,ft.meshPerAttribute);I.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let J=0;J<yt.locationSize;J++)E(yt.location+J);n.bindBuffer(n.ARRAY_BUFFER,Rt);for(let J=0;J<yt.locationSize;J++)T(yt.location+J,Tt/yt.locationSize,kt,ut,P*Jt,(Q+Tt/yt.locationSize*J)*Jt,U)}else{if(tt.isInstancedBufferAttribute){for(let ft=0;ft<yt.locationSize;ft++)C(yt.location+ft,tt.meshPerAttribute);I.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ft=0;ft<yt.locationSize;ft++)E(yt.location+ft);n.bindBuffer(n.ARRAY_BUFFER,Rt);for(let ft=0;ft<yt.locationSize;ft++)T(yt.location+ft,Tt/yt.locationSize,kt,ut,Tt*Jt,Tt/yt.locationSize*ft*Jt,U)}}else if(nt!==void 0){let ut=nt[dt];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(yt.location,ut);break;case 3:n.vertexAttrib3fv(yt.location,ut);break;case 4:n.vertexAttrib4fv(yt.location,ut);break;default:n.vertexAttrib1fv(yt.location,ut)}}}}R()}function M(){q();for(let I in a){let B=a[I];for(let K in B){let ot=B[K];for(let ct in ot)g(ot[ct].object),delete ot[ct];delete B[K]}delete a[I]}}function w(I){if(a[I.id]===void 0)return;let B=a[I.id];for(let K in B){let ot=B[K];for(let ct in ot)g(ot[ct].object),delete ot[ct];delete B[K]}delete a[I.id]}function k(I){for(let B in a){let K=a[B];if(K[I.id]===void 0)continue;let ot=K[I.id];for(let ct in ot)g(ot[ct].object),delete ot[ct];delete K[I.id]}}function q(){j(),h=!0,l!==c&&(l=c,d(l.object))}function j(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:q,resetDefaultState:j,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:k,initAttributes:x,enableAttribute:E,disableUnusedAttributes:R}}function J_(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,f){if(f===0)return;let d,g;if(s)d=n,g="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,f),e.update(u,r,f)}function l(h,u,f){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function $_(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,E=o||t.has("OES_texture_float"),C=x&&E,R=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:b,vertexTextures:x,floatFragmentTextures:E,floatVertexTextures:C,maxSamples:R}}function K_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Vn,a=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:i,x=b*4,E=p.clippingState||null;c.value=E,E=h(g,f,x,d);for(let C=0;C!==x;++C)E[C]=e[C];p.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=d+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,E=d;x!==_;++x,E+=4)o.copy(u[x]).applyMatrix4(b,a),o.normal.toArray(m,E),m[E+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function j_(n){let t=new WeakMap;function e(o,a){return a===jl?o.mapping=Ir:a===Ql&&(o.mapping=Lr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===jl||a===Ql)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ah(c.height/2);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var lc=class extends ac{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wr=4,Vf=[.125,.215,.35,.446,.526,.582],Ns=20,kl=new lc,Wf=new Vt,Hl=null,Gl=0,Vl=0,Ls=(1+Math.sqrt(5))/2,yr=1/Ls,Xf=[new z(1,1,1),new z(-1,1,1),new z(1,1,-1),new z(-1,1,-1),new z(0,Ls,yr),new z(0,Ls,-yr),new z(yr,0,Ls),new z(-yr,0,Ls),new z(Ls,yr,0),new z(-Ls,yr,0)],hc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Hl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hl,Gl,Vl),t.scissorTest=!1,za(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ir||t.mapping===Lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:wo,format:oi,colorSpace:Bi,depthBuffer:!1},s=Yf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q_(r)),this._blurMaterial=ty(r,t,e)}return s}_compileMaterial(t){let e=new It(this._lodPlanes[0],t);this._renderer.compile(e,kl)}_sceneToCubeUV(t,e,i,s){let a=new vn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Wf),h.toneMapping=as,h.autoClear=!1;let d=new Tn({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),g=new It(new Mn,d),_=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(Wf),_=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):b===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;za(s,b*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ir||t.mapping===Lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;za(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,kl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Xf[(s-1)%Xf.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new It(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ns-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ns;m>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ns}`);let p=[],b=0;for(let T=0;T<Ns;++T){let O=T/_,M=Math.exp(-O*O/2);p.push(M),T===0?b+=M:T<m&&(b+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;let E=this._sizeLods[s],C=3*E*(s>x-wr?s-x+wr:0),R=4*(this._cubeSize-E);za(e,C,R,3*E,2*E),c.setRenderTarget(e),c.render(u,kl)}};function Q_(n){let t=[],e=[],i=[],s=n,r=n-wr+1+Vf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-wr?c=Vf[o-n+wr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*d),x=new Float32Array(m*g*d),E=new Float32Array(p*g*d);for(let R=0;R<d;R++){let T=R%3*2/3-1,O=R>2?0:-1,M=[T,O,0,T+2/3,O,0,T+2/3,O+1,0,T,O,0,T+2/3,O+1,0,T,O+1,0];b.set(M,_*g*R),x.set(f,m*g*R);let w=[R,R,R,R,R,R];E.set(w,p*g*R)}let C=new ye;C.setAttribute("position",new Pe(b,_)),C.setAttribute("uv",new Pe(x,m)),C.setAttribute("faceIndex",new Pe(E,p)),t.push(C),s>wr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Yf(n,t,e){let i=new ki(n,t,e);return i.texture.mapping=Ac,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function za(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function ty(n,t,e){let i=new Float32Array(Ns),s=new z(0,1,0);return new Vi({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zh(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function qf(){return new Vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zh(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Zf(){return new Vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function Zh(){return`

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
	`}function ey(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===jl||c===Ql,h=c===Ir||c===Lr;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new hc(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new hc(n));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function ny(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function iy(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let _=d[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let b=d.array;_=d.version;for(let x=0,E=b.length;x<E;x+=3){let C=b[x+0],R=b[x+1],T=b[x+2];f.push(C,R,R,T,T,C)}}else if(g!==void 0){let b=g.array;_=g.version;for(let x=0,E=b.length/3-1;x<E;x+=3){let C=x+0,R=x+1,T=x+2;f.push(C,R,R,T,T,C)}}else return;let m=new(Ld(f)?oc:rc)(f,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function sy(n,t,e,i){let s=i.isWebGL2,r;function o(d){r=d}let a,c;function l(d){a=d.type,c=d.bytesPerElement}function h(d,g){n.drawElements(r,g,a,d*c),e.update(g,r,1)}function u(d,g,_){if(_===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,d*c,_),e.update(g,r,_)}function f(d,g,_){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(d[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,d,0,_);let p=0;for(let b=0;b<_;b++)p+=g[b];e.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function ry(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function oy(n,t){return n[0]-t[0]}function ay(n,t){return Math.abs(t[1])-Math.abs(n[1])}function cy(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new tn,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,_=r.get(h);if(_===void 0||_.count!==g){let I=function(){q.dispose(),r.delete(h),h.removeEventListener("dispose",I)};_!==void 0&&_.texture.dispose();let b=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],O=0;b===!0&&(O=1),x===!0&&(O=2),E===!0&&(O=3);let M=h.attributes.position.count*O,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let k=new Float32Array(M*w*4*g),q=new ic(k,M,w,g);q.type=rs,q.needsUpdate=!0;let j=O*4;for(let B=0;B<g;B++){let K=C[B],ot=R[B],ct=T[B],rt=M*w*4*B;for(let nt=0;nt<K.count;nt++){let dt=nt*j;b===!0&&(o.fromBufferAttribute(K,nt),k[rt+dt+0]=o.x,k[rt+dt+1]=o.y,k[rt+dt+2]=o.z,k[rt+dt+3]=0),x===!0&&(o.fromBufferAttribute(ot,nt),k[rt+dt+4]=o.x,k[rt+dt+5]=o.y,k[rt+dt+6]=o.z,k[rt+dt+7]=0),E===!0&&(o.fromBufferAttribute(ct,nt),k[rt+dt+8]=o.x,k[rt+dt+9]=o.y,k[rt+dt+10]=o.z,k[rt+dt+11]=ct.itemSize===4?o.w:1)}}_={count:g,texture:q,size:new xt(M,w)},r.set(h,_),h.addEventListener("dispose",I)}let m=0;for(let b=0;b<f.length;b++)m+=f[b];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",p),u.getUniforms().setValue(n,"morphTargetInfluences",f),u.getUniforms().setValue(n,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{let d=f===void 0?0:f.length,g=i[h.id];if(g===void 0||g.length!==d){g=[];for(let x=0;x<d;x++)g[x]=[x,0];i[h.id]=g}for(let x=0;x<d;x++){let E=g[x];E[0]=x,E[1]=f[x]}g.sort(ay);for(let x=0;x<8;x++)x<d&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(oy);let _=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let E=a[x],C=E[0],R=E[1];C!==Number.MAX_SAFE_INTEGER&&R?(_&&h.getAttribute("morphTarget"+x)!==_[C]&&h.setAttribute("morphTarget"+x,_[C]),m&&h.getAttribute("morphNormal"+x)!==m[C]&&h.setAttribute("morphNormal"+x,m[C]),s[x]=R,p+=R):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let b=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",b),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function ly(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var uc=class extends Xn{constructor(t,e,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:Os,h!==Os&&h!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Os&&(i=ss),i===void 0&&h===Dr&&(i=zs),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:yn,this.minFilter=c!==void 0?c:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},zd=new Xn,Od=new uc(1,1);Od.compareFunction=Id;var Fd=new ic,Bd=new rh,kd=new cc,Jf=[],$f=[],Kf=new Float32Array(16),jf=new Float32Array(9),Qf=new Float32Array(4);function Br(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Jf[s];if(r===void 0&&(r=new Float32Array(s),Jf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Cc(n,t){let e=$f[t];e===void 0&&(e=new Int32Array(t),$f[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function hy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function py(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Qf.set(i),n.uniformMatrix2fv(this.addr,!1,Qf),Je(e,i)}}function my(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;jf.set(i),n.uniformMatrix3fv(this.addr,!1,jf),Je(e,i)}}function gy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Kf.set(i),n.uniformMatrix4fv(this.addr,!1,Kf),Je(e,i)}}function xy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function _y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function vy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function My(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function by(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function Ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function Sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function wy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Od:zd;e.setTexture2D(t||r,s)}function Ty(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Bd,s)}function Ay(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||kd,s)}function Ry(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Fd,s)}function Cy(n){switch(n){case 5126:return hy;case 35664:return uy;case 35665:return fy;case 35666:return dy;case 35674:return py;case 35675:return my;case 35676:return gy;case 5124:case 35670:return xy;case 35667:case 35671:return _y;case 35668:case 35672:return yy;case 35669:case 35673:return vy;case 5125:return My;case 36294:return by;case 36295:return Ey;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Ty;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Ry}}function Py(n,t){n.uniform1fv(this.addr,t)}function Iy(n,t){let e=Br(t,this.size,2);n.uniform2fv(this.addr,e)}function Ly(n,t){let e=Br(t,this.size,3);n.uniform3fv(this.addr,e)}function Dy(n,t){let e=Br(t,this.size,4);n.uniform4fv(this.addr,e)}function Ny(n,t){let e=Br(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Uy(n,t){let e=Br(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function zy(n,t){let e=Br(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Oy(n,t){n.uniform1iv(this.addr,t)}function Fy(n,t){n.uniform2iv(this.addr,t)}function By(n,t){n.uniform3iv(this.addr,t)}function ky(n,t){n.uniform4iv(this.addr,t)}function Hy(n,t){n.uniform1uiv(this.addr,t)}function Gy(n,t){n.uniform2uiv(this.addr,t)}function Vy(n,t){n.uniform3uiv(this.addr,t)}function Wy(n,t){n.uniform4uiv(this.addr,t)}function Xy(n,t,e){let i=this.cache,s=t.length,r=Cc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||zd,r[o])}function Yy(n,t,e){let i=this.cache,s=t.length,r=Cc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bd,r[o])}function qy(n,t,e){let i=this.cache,s=t.length,r=Cc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||kd,r[o])}function Zy(n,t,e){let i=this.cache,s=t.length,r=Cc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fd,r[o])}function Jy(n){switch(n){case 5126:return Py;case 35664:return Iy;case 35665:return Ly;case 35666:return Dy;case 35674:return Ny;case 35675:return Uy;case 35676:return zy;case 5124:case 35670:return Oy;case 35667:case 35671:return Fy;case 35668:case 35672:return By;case 35669:case 35673:return ky;case 5125:return Hy;case 36294:return Gy;case 36295:return Vy;case 36296:return Wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Xy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Zy}}var ch=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Cy(e.type)}},lh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jy(e.type)}},hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Wl=/(\w+)(\])?(\[|\.)?/g;function td(n,t){n.seq.push(t),n.map[t.id]=t}function $y(n,t,e){let i=n.name,s=i.length;for(Wl.lastIndex=0;;){let r=Wl.exec(i),o=Wl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){td(e,l===void 0?new ch(a,n,t):new lh(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new hh(a),td(e,u)),e=u}}}var Pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);$y(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function ed(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ky=37297,jy=0;function Qy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function tv(n){let t=_e.getPrimaries(_e.workingColorSpace),e=_e.getPrimaries(n),i;switch(t===e?i="":t===Ka&&e===$a?i="LinearDisplayP3ToLinearSRGB":t===$a&&e===Ka&&(i="LinearSRGBToLinearDisplayP3"),n){case Bi:case Rc:return[i,"LinearTransferOETF"];case Ce:case Yh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function nd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Qy(n.getShaderSource(t),o)}else return s}function ev(n,t){let e=tv(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function nv(n,t){let e;switch(t){case am:e="Linear";break;case cm:e="Reinhard";break;case lm:e="OptimizedCineon";break;case hm:e="ACESFilmic";break;case fm:e="AgX";break;case um:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function iv(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Tr).join(`
`)}function sv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Tr).join(`
`)}function rv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ov(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Tr(n){return n!==""}function id(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var av=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(n){return n.replace(av,lv)}var cv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function lv(n,t){let e=se[t];if(e===void 0){let i=cv.get(t);if(i!==void 0)e=se[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return uh(e)}var hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(n){return n.replace(hv,uv)}function uv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function od(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function fv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Tc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===U0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Oi&&(t="SHADOWMAP_TYPE_VSM"),t}function dv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ir:case Lr:t="ENVMAP_TYPE_CUBE";break;case Ac:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Lr:t="ENVMAP_MODE_REFRACTION";break}return t}function mv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Vh:t="ENVMAP_BLENDING_MULTIPLY";break;case rm:t="ENVMAP_BLENDING_MIX";break;case om:t="ENVMAP_BLENDING_ADD";break}return t}function gv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function xv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=fv(e),l=dv(e),h=pv(e),u=mv(e),f=gv(e),d=e.isWebGL2?"":iv(e),g=sv(e),_=rv(r),m=s.createProgram(),p,b,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Tr).join(`
`),p.length>0&&(p+=`
`),b=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Tr).join(`
`),b.length>0&&(b+=`
`)):(p=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),b=[d,od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?se.tonemapping_pars_fragment:"",e.toneMapping!==as?nv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,ev("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Tr).join(`
`)),o=uh(o),o=id(o,e),o=sd(o,e),a=uh(a),a=id(a,e),a=sd(a,e),o=rd(o),a=rd(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,b=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let E=x+p+o,C=x+b+a,R=ed(s,s.VERTEX_SHADER,E),T=ed(s,s.FRAGMENT_SHADER,C);s.attachShader(m,R),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function O(q){if(n.debug.checkShaderErrors){let j=s.getProgramInfoLog(m).trim(),I=s.getShaderInfoLog(R).trim(),B=s.getShaderInfoLog(T).trim(),K=!0,ot=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,R,T);else{let ct=nd(s,R,"vertex"),rt=nd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+j+`
`+ct+`
`+rt)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(I===""||B==="")&&(ot=!1);ot&&(q.diagnostics={runnable:K,programLog:j,vertexShader:{log:I,prefix:p},fragmentShader:{log:B,prefix:b}})}s.deleteShader(R),s.deleteShader(T),M=new Pr(s,m),w=ov(s,m)}let M;this.getUniforms=function(){return M===void 0&&O(this),M};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(m,Ky)),k},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=R,this.fragmentShader=T,this}var _v=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new dh(t),e.set(t,i)),i}},dh=class{constructor(t){this.id=_v++,this.code=t,this.usedTimes=0}};function yv(n,t,e,i,s,r,o){let a=new Ao,c=new fh,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function m(M,w,k,q,j){let I=q.fog,B=j.geometry,K=M.isMeshStandardMaterial?q.environment:null,ot=(M.isMeshStandardMaterial?e:t).get(M.envMap||K),ct=ot&&ot.mapping===Ac?ot.image.height:null,rt=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let nt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,dt=nt!==void 0?nt.length:0,yt=0;B.morphAttributes.position!==void 0&&(yt=1),B.morphAttributes.normal!==void 0&&(yt=2),B.morphAttributes.color!==void 0&&(yt=3);let tt,ut,Tt,Nt;if(rt){let on=yi[rt];tt=on.vertexShader,ut=on.fragmentShader}else tt=M.vertexShader,ut=M.fragmentShader,c.update(M),Tt=c.getVertexShaderID(M),Nt=c.getFragmentShaderID(M);let Rt=n.getRenderTarget(),kt=j.isInstancedMesh===!0,Jt=j.isBatchedMesh===!0,U=!!M.map,ft=!!M.matcap,P=!!ot,Q=!!M.aoMap,J=!!M.lightMap,$=!!M.bumpMap,Z=!!M.normalMap,_t=!!M.displacementMap,at=!!M.emissiveMap,S=!!M.metalnessMap,v=!!M.roughnessMap,H=M.anisotropy>0,it=M.clearcoat>0,st=M.iridescence>0,W=M.sheen>0,pt=M.transmission>0,ht=H&&!!M.anisotropyMap,mt=it&&!!M.clearcoatMap,Ct=it&&!!M.clearcoatNormalMap,Dt=it&&!!M.clearcoatRoughnessMap,lt=st&&!!M.iridescenceMap,ie=st&&!!M.iridescenceThicknessMap,ee=W&&!!M.sheenColorMap,qt=W&&!!M.sheenRoughnessMap,Ft=!!M.specularMap,Ut=!!M.specularColorMap,Kt=!!M.specularIntensityMap,ue=pt&&!!M.transmissionMap,fe=pt&&!!M.thicknessMap,Qt=!!M.gradientMap,vt=!!M.alphaMap,F=M.alphaTest>0,Et=!!M.alphaHash,Mt=!!M.extensions,Zt=!!B.attributes.uv1,Ht=!!B.attributes.uv2,Wt=!!B.attributes.uv3,ge=as;return M.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(ge=n.toneMapping),{isWebGL2:h,shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:tt,fragmentShader:ut,defines:M.defines,customVertexShaderID:Tt,customFragmentShaderID:Nt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Jt,instancing:kt,instancingColor:kt&&j.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Rt===null?n.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Bi,map:U,matcap:ft,envMap:P,envMapMode:P&&ot.mapping,envMapCubeUVHeight:ct,aoMap:Q,lightMap:J,bumpMap:$,normalMap:Z,displacementMap:f&&_t,emissiveMap:at,normalMapObjectSpace:Z&&M.normalMapType===Sm,normalMapTangentSpace:Z&&M.normalMapType===Xh,metalnessMap:S,roughnessMap:v,anisotropy:H,anisotropyMap:ht,clearcoat:it,clearcoatMap:mt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:Dt,iridescence:st,iridescenceMap:lt,iridescenceThicknessMap:ie,sheen:W,sheenColorMap:ee,sheenRoughnessMap:qt,specularMap:Ft,specularColorMap:Ut,specularIntensityMap:Kt,transmission:pt,transmissionMap:ue,thicknessMap:fe,gradientMap:Qt,opaque:M.transparent===!1&&M.blending===Rr,alphaMap:vt,alphaTest:F,alphaHash:Et,combine:M.combine,mapUv:U&&_(M.map.channel),aoMapUv:Q&&_(M.aoMap.channel),lightMapUv:J&&_(M.lightMap.channel),bumpMapUv:$&&_(M.bumpMap.channel),normalMapUv:Z&&_(M.normalMap.channel),displacementMapUv:_t&&_(M.displacementMap.channel),emissiveMapUv:at&&_(M.emissiveMap.channel),metalnessMapUv:S&&_(M.metalnessMap.channel),roughnessMapUv:v&&_(M.roughnessMap.channel),anisotropyMapUv:ht&&_(M.anisotropyMap.channel),clearcoatMapUv:mt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:qt&&_(M.sheenRoughnessMap.channel),specularMapUv:Ft&&_(M.specularMap.channel),specularColorMapUv:Ut&&_(M.specularColorMap.channel),specularIntensityMapUv:Kt&&_(M.specularIntensityMap.channel),transmissionMapUv:ue&&_(M.transmissionMap.channel),thicknessMapUv:fe&&_(M.thicknessMap.channel),alphaMapUv:vt&&_(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Z||H),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:Zt,vertexUv2s:Ht,vertexUv3s:Wt,pointsUvs:j.isPoints===!0&&!!B.attributes.uv&&(U||vt),fog:!!I,useFog:M.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:j.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:yt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,useLegacyLights:n._useLegacyLights,decodeVideoTexture:U&&M.map.isVideoTexture===!0&&_e.getTransfer(M.map.colorSpace)===Te,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ln,flipSided:M.side===wn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Mt&&M.extensions.derivatives===!0,extensionFragDepth:Mt&&M.extensions.fragDepth===!0,extensionDrawBuffers:Mt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Mt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Mt&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let k in M.defines)w.push(k),w.push(M.defines[k]);return M.isRawShaderMaterial===!1&&(b(w,M),x(w,M),w.push(n.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function b(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function x(M,w){a.disableAll(),w.isWebGL2&&a.enable(0),w.supportsVertexTextures&&a.enable(1),w.instancing&&a.enable(2),w.instancingColor&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.skinning&&a.enable(4),w.morphTargets&&a.enable(5),w.morphNormals&&a.enable(6),w.morphColors&&a.enable(7),w.premultipliedAlpha&&a.enable(8),w.shadowMapEnabled&&a.enable(9),w.useLegacyLights&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function E(M){let w=g[M.type],k;if(w){let q=yi[w];k=cg.clone(q.uniforms)}else k=M.uniforms;return k}function C(M,w){let k;for(let q=0,j=l.length;q<j;q++){let I=l[q];if(I.cacheKey===w){k=I,++k.usedTimes;break}}return k===void 0&&(k=new xv(n,w,M,r),l.push(k)),k}function R(M){if(--M.usedTimes===0){let w=l.indexOf(M);l[w]=l[l.length-1],l.pop(),M.destroy()}}function T(M){c.remove(M)}function O(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:E,acquireProgram:C,releaseProgram:R,releaseShaderCache:T,programs:l,dispose:O}}function vv(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Mv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ad(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function cd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Mv),i.length>1&&i.sort(f||ad),s.length>1&&s.sort(f||ad)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function bv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new cd,n.set(i,[o])):s>=r.length?(o=new cd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ev(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Vt};break;case"SpotLight":e={position:new z,direction:new z,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function Sv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var wv=0;function Tv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Av(n,t){let e=new Ev,i=Sv(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new z);let r=new z,o=new De,a=new De;function c(h,u){let f=0,d=0,g=0;for(let q=0;q<9;q++)s.probe[q].set(0,0,0);let _=0,m=0,p=0,b=0,x=0,E=0,C=0,R=0,T=0,O=0,M=0;h.sort(Tv);let w=u===!0?Math.PI:1;for(let q=0,j=h.length;q<j;q++){let I=h[q],B=I.color,K=I.intensity,ot=I.distance,ct=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=B.r*K*w,d+=B.g*K*w,g+=B.b*K*w;else if(I.isLightProbe){for(let rt=0;rt<9;rt++)s.probe[rt].addScaledVector(I.sh.coefficients[rt],K);M++}else if(I.isDirectionalLight){let rt=e.get(I);if(rt.color.copy(I.color).multiplyScalar(I.intensity*w),I.castShadow){let nt=I.shadow,dt=i.get(I);dt.shadowBias=nt.bias,dt.shadowNormalBias=nt.normalBias,dt.shadowRadius=nt.radius,dt.shadowMapSize=nt.mapSize,s.directionalShadow[_]=dt,s.directionalShadowMap[_]=ct,s.directionalShadowMatrix[_]=I.shadow.matrix,E++}s.directional[_]=rt,_++}else if(I.isSpotLight){let rt=e.get(I);rt.position.setFromMatrixPosition(I.matrixWorld),rt.color.copy(B).multiplyScalar(K*w),rt.distance=ot,rt.coneCos=Math.cos(I.angle),rt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),rt.decay=I.decay,s.spot[p]=rt;let nt=I.shadow;if(I.map&&(s.spotLightMap[T]=I.map,T++,nt.updateMatrices(I),I.castShadow&&O++),s.spotLightMatrix[p]=nt.matrix,I.castShadow){let dt=i.get(I);dt.shadowBias=nt.bias,dt.shadowNormalBias=nt.normalBias,dt.shadowRadius=nt.radius,dt.shadowMapSize=nt.mapSize,s.spotShadow[p]=dt,s.spotShadowMap[p]=ct,R++}p++}else if(I.isRectAreaLight){let rt=e.get(I);rt.color.copy(B).multiplyScalar(K),rt.halfWidth.set(I.width*.5,0,0),rt.halfHeight.set(0,I.height*.5,0),s.rectArea[b]=rt,b++}else if(I.isPointLight){let rt=e.get(I);if(rt.color.copy(I.color).multiplyScalar(I.intensity*w),rt.distance=I.distance,rt.decay=I.decay,I.castShadow){let nt=I.shadow,dt=i.get(I);dt.shadowBias=nt.bias,dt.shadowNormalBias=nt.normalBias,dt.shadowRadius=nt.radius,dt.shadowMapSize=nt.mapSize,dt.shadowCameraNear=nt.camera.near,dt.shadowCameraFar=nt.camera.far,s.pointShadow[m]=dt,s.pointShadowMap[m]=ct,s.pointShadowMatrix[m]=I.shadow.matrix,C++}s.point[m]=rt,m++}else if(I.isHemisphereLight){let rt=e.get(I);rt.skyColor.copy(I.color).multiplyScalar(K*w),rt.groundColor.copy(I.groundColor).multiplyScalar(K*w),s.hemi[x]=rt,x++}}b>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=wt.LTC_FLOAT_1,s.rectAreaLTC2=wt.LTC_FLOAT_2):(s.rectAreaLTC1=wt.LTC_HALF_1,s.rectAreaLTC2=wt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=wt.LTC_FLOAT_1,s.rectAreaLTC2=wt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=wt.LTC_HALF_1,s.rectAreaLTC2=wt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;let k=s.hash;(k.directionalLength!==_||k.pointLength!==m||k.spotLength!==p||k.rectAreaLength!==b||k.hemiLength!==x||k.numDirectionalShadows!==E||k.numPointShadows!==C||k.numSpotShadows!==R||k.numSpotMaps!==T||k.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=b,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=R+T-O,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=M,k.directionalLength=_,k.pointLength=m,k.spotLength=p,k.rectAreaLength=b,k.hemiLength=x,k.numDirectionalShadows=E,k.numPointShadows=C,k.numSpotShadows=R,k.numSpotMaps=T,k.numLightProbes=M,s.version=wv++)}function l(h,u){let f=0,d=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let b=0,x=h.length;b<x;b++){let E=h[b];if(E.isDirectionalLight){let C=s.directional[f];C.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(p),f++}else if(E.isSpotLight){let C=s.spot[g];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(p),g++}else if(E.isRectAreaLight){let C=s.rectArea[_];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(p),a.identity(),o.copy(E.matrixWorld),o.premultiply(p),a.extractRotation(o),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let C=s.point[d];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(p),d++}else if(E.isHemisphereLight){let C=s.hemi[m];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:s}}function ld(n,t){let e=new Av(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function c(u){e.setup(i,u)}function l(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Rv(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),c;return a===void 0?(c=new ld(n,t),e.set(r,[c])):o>=a.length?(c=new ld(n,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var ph=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mh=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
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
}`;function Iv(n,t,e){let i=new Ro,s=new xt,r=new xt,o=new tn,a=new ph({depthPacking:Em}),c=new mh,l={},h=e.maxTextureSize,u={[hs]:wn,[wn]:hs,[Ln]:Ln},f=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:Cv,fragmentShader:Pv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ye;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new It(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tc;let p=this.type;this.render=function(R,T,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let M=n.getRenderTarget(),w=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),q=n.state;q.setBlending(os),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let j=p!==Oi&&this.type===Oi,I=p===Oi&&this.type!==Oi;for(let B=0,K=R.length;B<K;B++){let ot=R[B],ct=ot.shadow;if(ct===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(ct.autoUpdate===!1&&ct.needsUpdate===!1)continue;s.copy(ct.mapSize);let rt=ct.getFrameExtents();if(s.multiply(rt),r.copy(ct.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,ct.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,ct.mapSize.y=r.y)),ct.map===null||j===!0||I===!0){let dt=this.type!==Oi?{minFilter:yn,magFilter:yn}:{};ct.map!==null&&ct.map.dispose(),ct.map=new ki(s.x,s.y,dt),ct.map.texture.name=ot.name+".shadowMap",ct.camera.updateProjectionMatrix()}n.setRenderTarget(ct.map),n.clear();let nt=ct.getViewportCount();for(let dt=0;dt<nt;dt++){let yt=ct.getViewport(dt);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),q.viewport(o),ct.updateMatrices(ot,dt),i=ct.getFrustum(),E(T,O,ct.camera,ot,this.type)}ct.isPointLightShadow!==!0&&this.type===Oi&&b(ct,O),ct.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,w,k)};function b(R,T){let O=t.update(_);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ki(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(T,null,O,f,_,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(T,null,O,d,_,null)}function x(R,T,O,M){let w=null,k=O.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(k!==void 0)w=k;else if(w=O.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let q=w.uuid,j=T.uuid,I=l[q];I===void 0&&(I={},l[q]=I);let B=I[j];B===void 0&&(B=w.clone(),I[j]=B,T.addEventListener("dispose",C)),w=B}if(w.visible=T.visible,w.wireframe=T.wireframe,M===Oi?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,O.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let q=n.properties.get(w);q.light=O}return w}function E(R,T,O,M,w){if(R.visible===!1)return;if(R.layers.test(T.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===Oi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,R.matrixWorld);let j=t.update(R),I=R.material;if(Array.isArray(I)){let B=j.groups;for(let K=0,ot=B.length;K<ot;K++){let ct=B[K],rt=I[ct.materialIndex];if(rt&&rt.visible){let nt=x(R,rt,M,w);R.onBeforeShadow(n,R,T,O,j,nt,ct),n.renderBufferDirect(O,null,j,nt,R,ct),R.onAfterShadow(n,R,T,O,j,nt,ct)}}}else if(I.visible){let B=x(R,I,M,w);R.onBeforeShadow(n,R,T,O,j,B,null),n.renderBufferDirect(O,null,j,B,R,null),R.onAfterShadow(n,R,T,O,j,B,null)}}let q=R.children;for(let j=0,I=q.length;j<I;j++)E(q[j],T,O,M,w)}function C(R){R.target.removeEventListener("dispose",C);for(let O in l){let M=l[O],w=R.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}function Lv(n,t,e){let i=e.isWebGL2;function s(){let F=!1,Et=new tn,Mt=null,Zt=new tn(0,0,0,0);return{setMask:function(Ht){Mt!==Ht&&!F&&(n.colorMask(Ht,Ht,Ht,Ht),Mt=Ht)},setLocked:function(Ht){F=Ht},setClear:function(Ht,Wt,ge,Ve,on){on===!0&&(Ht*=Ve,Wt*=Ve,ge*=Ve),Et.set(Ht,Wt,ge,Ve),Zt.equals(Et)===!1&&(n.clearColor(Ht,Wt,ge,Ve),Zt.copy(Et))},reset:function(){F=!1,Mt=null,Zt.set(-1,0,0,0)}}}function r(){let F=!1,Et=null,Mt=null,Zt=null;return{setTest:function(Ht){Ht?Jt(n.DEPTH_TEST):U(n.DEPTH_TEST)},setMask:function(Ht){Et!==Ht&&!F&&(n.depthMask(Ht),Et=Ht)},setFunc:function(Ht){if(Mt!==Ht){switch(Ht){case j0:n.depthFunc(n.NEVER);break;case Q0:n.depthFunc(n.ALWAYS);break;case tm:n.depthFunc(n.LESS);break;case Ya:n.depthFunc(n.LEQUAL);break;case em:n.depthFunc(n.EQUAL);break;case nm:n.depthFunc(n.GEQUAL);break;case im:n.depthFunc(n.GREATER);break;case sm:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=Ht}},setLocked:function(Ht){F=Ht},setClear:function(Ht){Zt!==Ht&&(n.clearDepth(Ht),Zt=Ht)},reset:function(){F=!1,Et=null,Mt=null,Zt=null}}}function o(){let F=!1,Et=null,Mt=null,Zt=null,Ht=null,Wt=null,ge=null,Ve=null,on=null;return{setTest:function(he){F||(he?Jt(n.STENCIL_TEST):U(n.STENCIL_TEST))},setMask:function(he){Et!==he&&!F&&(n.stencilMask(he),Et=he)},setFunc:function(he,an,Bn){(Mt!==he||Zt!==an||Ht!==Bn)&&(n.stencilFunc(he,an,Bn),Mt=he,Zt=an,Ht=Bn)},setOp:function(he,an,Bn){(Wt!==he||ge!==an||Ve!==Bn)&&(n.stencilOp(he,an,Bn),Wt=he,ge=an,Ve=Bn)},setLocked:function(he){F=he},setClear:function(he){on!==he&&(n.clearStencil(he),on=he)},reset:function(){F=!1,Et=null,Mt=null,Zt=null,Ht=null,Wt=null,ge=null,Ve=null,on=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,_=[],m=null,p=!1,b=null,x=null,E=null,C=null,R=null,T=null,O=null,M=new Vt(0,0,0),w=0,k=!1,q=null,j=null,I=null,B=null,K=null,ot=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ct=!1,rt=0,nt=n.getParameter(n.VERSION);nt.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(nt)[1]),ct=rt>=1):nt.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),ct=rt>=2);let dt=null,yt={},tt=n.getParameter(n.SCISSOR_BOX),ut=n.getParameter(n.VIEWPORT),Tt=new tn().fromArray(tt),Nt=new tn().fromArray(ut);function Rt(F,Et,Mt,Zt){let Ht=new Uint8Array(4),Wt=n.createTexture();n.bindTexture(F,Wt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ge=0;ge<Mt;ge++)i&&(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)?n.texImage3D(Et,0,n.RGBA,1,1,Zt,0,n.RGBA,n.UNSIGNED_BYTE,Ht):n.texImage2D(Et+ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ht);return Wt}let kt={};kt[n.TEXTURE_2D]=Rt(n.TEXTURE_2D,n.TEXTURE_2D,1),kt[n.TEXTURE_CUBE_MAP]=Rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(kt[n.TEXTURE_2D_ARRAY]=Rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kt[n.TEXTURE_3D]=Rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Jt(n.DEPTH_TEST),c.setFunc(Ya),at(!1),S(Vu),Jt(n.CULL_FACE),Z(os);function Jt(F){f[F]!==!0&&(n.enable(F),f[F]=!0)}function U(F){f[F]!==!1&&(n.disable(F),f[F]=!1)}function ft(F,Et){return d[F]!==Et?(n.bindFramebuffer(F,Et),d[F]=Et,i&&(F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Et),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Et)),!0):!1}function P(F,Et){let Mt=_,Zt=!1;if(F)if(Mt=g.get(Et),Mt===void 0&&(Mt=[],g.set(Et,Mt)),F.isWebGLMultipleRenderTargets){let Ht=F.texture;if(Mt.length!==Ht.length||Mt[0]!==n.COLOR_ATTACHMENT0){for(let Wt=0,ge=Ht.length;Wt<ge;Wt++)Mt[Wt]=n.COLOR_ATTACHMENT0+Wt;Mt.length=Ht.length,Zt=!0}}else Mt[0]!==n.COLOR_ATTACHMENT0&&(Mt[0]=n.COLOR_ATTACHMENT0,Zt=!0);else Mt[0]!==n.BACK&&(Mt[0]=n.BACK,Zt=!0);Zt&&(e.isWebGL2?n.drawBuffers(Mt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Mt))}function Q(F){return m!==F?(n.useProgram(F),m=F,!0):!1}let J={[Ds]:n.FUNC_ADD,[O0]:n.FUNC_SUBTRACT,[F0]:n.FUNC_REVERSE_SUBTRACT};if(i)J[Yu]=n.MIN,J[qu]=n.MAX;else{let F=t.get("EXT_blend_minmax");F!==null&&(J[Yu]=F.MIN_EXT,J[qu]=F.MAX_EXT)}let $={[B0]:n.ZERO,[k0]:n.ONE,[H0]:n.SRC_COLOR,[$l]:n.SRC_ALPHA,[q0]:n.SRC_ALPHA_SATURATE,[X0]:n.DST_COLOR,[V0]:n.DST_ALPHA,[G0]:n.ONE_MINUS_SRC_COLOR,[Kl]:n.ONE_MINUS_SRC_ALPHA,[Y0]:n.ONE_MINUS_DST_COLOR,[W0]:n.ONE_MINUS_DST_ALPHA,[Z0]:n.CONSTANT_COLOR,[J0]:n.ONE_MINUS_CONSTANT_COLOR,[$0]:n.CONSTANT_ALPHA,[K0]:n.ONE_MINUS_CONSTANT_ALPHA};function Z(F,Et,Mt,Zt,Ht,Wt,ge,Ve,on,he){if(F===os){p===!0&&(U(n.BLEND),p=!1);return}if(p===!1&&(Jt(n.BLEND),p=!0),F!==z0){if(F!==b||he!==k){if((x!==Ds||R!==Ds)&&(n.blendEquation(n.FUNC_ADD),x=Ds,R=Ds),he)switch(F){case Rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xa:n.blendFunc(n.ONE,n.ONE);break;case Wu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xa:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Wu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}E=null,C=null,T=null,O=null,M.set(0,0,0),w=0,b=F,k=he}return}Ht=Ht||Et,Wt=Wt||Mt,ge=ge||Zt,(Et!==x||Ht!==R)&&(n.blendEquationSeparate(J[Et],J[Ht]),x=Et,R=Ht),(Mt!==E||Zt!==C||Wt!==T||ge!==O)&&(n.blendFuncSeparate($[Mt],$[Zt],$[Wt],$[ge]),E=Mt,C=Zt,T=Wt,O=ge),(Ve.equals(M)===!1||on!==w)&&(n.blendColor(Ve.r,Ve.g,Ve.b,on),M.copy(Ve),w=on),b=F,k=!1}function _t(F,Et){F.side===Ln?U(n.CULL_FACE):Jt(n.CULL_FACE);let Mt=F.side===wn;Et&&(Mt=!Mt),at(Mt),F.blending===Rr&&F.transparent===!1?Z(os):Z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),c.setFunc(F.depthFunc),c.setTest(F.depthTest),c.setMask(F.depthWrite),a.setMask(F.colorWrite);let Zt=F.stencilWrite;l.setTest(Zt),Zt&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),H(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Jt(n.SAMPLE_ALPHA_TO_COVERAGE):U(n.SAMPLE_ALPHA_TO_COVERAGE)}function at(F){q!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),q=F)}function S(F){F!==D0?(Jt(n.CULL_FACE),F!==j&&(F===Vu?n.cullFace(n.BACK):F===N0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):U(n.CULL_FACE),j=F}function v(F){F!==I&&(ct&&n.lineWidth(F),I=F)}function H(F,Et,Mt){F?(Jt(n.POLYGON_OFFSET_FILL),(B!==Et||K!==Mt)&&(n.polygonOffset(Et,Mt),B=Et,K=Mt)):U(n.POLYGON_OFFSET_FILL)}function it(F){F?Jt(n.SCISSOR_TEST):U(n.SCISSOR_TEST)}function st(F){F===void 0&&(F=n.TEXTURE0+ot-1),dt!==F&&(n.activeTexture(F),dt=F)}function W(F,Et,Mt){Mt===void 0&&(dt===null?Mt=n.TEXTURE0+ot-1:Mt=dt);let Zt=yt[Mt];Zt===void 0&&(Zt={type:void 0,texture:void 0},yt[Mt]=Zt),(Zt.type!==F||Zt.texture!==Et)&&(dt!==Mt&&(n.activeTexture(Mt),dt=Mt),n.bindTexture(F,Et||kt[F]),Zt.type=F,Zt.texture=Et)}function pt(){let F=yt[dt];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ht(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function qt(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Kt(F){Tt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Tt.copy(F))}function ue(F){Nt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Nt.copy(F))}function fe(F,Et){let Mt=u.get(Et);Mt===void 0&&(Mt=new WeakMap,u.set(Et,Mt));let Zt=Mt.get(F);Zt===void 0&&(Zt=n.getUniformBlockIndex(Et,F.name),Mt.set(F,Zt))}function Qt(F,Et){let Zt=u.get(Et).get(F);h.get(Et)!==Zt&&(n.uniformBlockBinding(Et,Zt,F.__bindingPointIndex),h.set(Et,Zt))}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},dt=null,yt={},d={},g=new WeakMap,_=[],m=null,p=!1,b=null,x=null,E=null,C=null,R=null,T=null,O=null,M=new Vt(0,0,0),w=0,k=!1,q=null,j=null,I=null,B=null,K=null,Tt.set(0,0,n.canvas.width,n.canvas.height),Nt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Jt,disable:U,bindFramebuffer:ft,drawBuffers:P,useProgram:Q,setBlending:Z,setMaterial:_t,setFlipSided:at,setCullFace:S,setLineWidth:v,setPolygonOffset:H,setScissorTest:it,activeTexture:st,bindTexture:W,unbindTexture:pt,compressedTexImage2D:ht,compressedTexImage3D:mt,texImage2D:Ft,texImage3D:Ut,updateUBOMapping:fe,uniformBlockBinding:Qt,texStorage2D:ee,texStorage3D:qt,texSubImage2D:Ct,texSubImage3D:Dt,compressedTexSubImage2D:lt,compressedTexSubImage3D:ie,scissor:Kt,viewport:ue,reset:vt}}function Dv(n,t,e,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,v){return d?new OffscreenCanvas(S,v):tc("canvas")}function _(S,v,H,it){let st=1;if((S.width>it||S.height>it)&&(st=it/Math.max(S.width,S.height)),st<1||v===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){let W=v?Qa:Math.floor,pt=W(st*S.width),ht=W(st*S.height);u===void 0&&(u=g(pt,ht));let mt=H?g(pt,ht):u;return mt.width=pt,mt.height=ht,mt.getContext("2d").drawImage(S,0,0,pt,ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+pt+"x"+ht+")."),mt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function m(S){return ih(S.width)&&ih(S.height)}function p(S){return a?!1:S.wrapS!==ri||S.wrapT!==ri||S.minFilter!==yn&&S.minFilter!==Gn}function b(S,v){return S.generateMipmaps&&v&&S.minFilter!==yn&&S.minFilter!==Gn}function x(S){n.generateMipmap(S)}function E(S,v,H,it,st=!1){if(a===!1)return v;if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let W=v;if(v===n.RED&&(H===n.FLOAT&&(W=n.R32F),H===n.HALF_FLOAT&&(W=n.R16F),H===n.UNSIGNED_BYTE&&(W=n.R8)),v===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(W=n.R8UI),H===n.UNSIGNED_SHORT&&(W=n.R16UI),H===n.UNSIGNED_INT&&(W=n.R32UI),H===n.BYTE&&(W=n.R8I),H===n.SHORT&&(W=n.R16I),H===n.INT&&(W=n.R32I)),v===n.RG&&(H===n.FLOAT&&(W=n.RG32F),H===n.HALF_FLOAT&&(W=n.RG16F),H===n.UNSIGNED_BYTE&&(W=n.RG8)),v===n.RGBA){let pt=st?Ja:_e.getTransfer(it);H===n.FLOAT&&(W=n.RGBA32F),H===n.HALF_FLOAT&&(W=n.RGBA16F),H===n.UNSIGNED_BYTE&&(W=pt===Te?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function C(S,v,H){return b(S,H)===!0||S.isFramebufferTexture&&S.minFilter!==yn&&S.minFilter!==Gn?Math.log2(Math.max(v.width,v.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?v.mipmaps.length:1}function R(S){return S===yn||S===Zu||S===gl?n.NEAREST:n.LINEAR}function T(S){let v=S.target;v.removeEventListener("dispose",T),M(v),v.isVideoTexture&&h.delete(v)}function O(S){let v=S.target;v.removeEventListener("dispose",O),k(v)}function M(S){let v=i.get(S);if(v.__webglInit===void 0)return;let H=S.source,it=f.get(H);if(it){let st=it[v.__cacheKey];st.usedTimes--,st.usedTimes===0&&w(S),Object.keys(it).length===0&&f.delete(H)}i.remove(S)}function w(S){let v=i.get(S);n.deleteTexture(v.__webglTexture);let H=S.source,it=f.get(H);delete it[v.__cacheKey],o.memory.textures--}function k(S){let v=S.texture,H=i.get(S),it=i.get(v);if(it.__webglTexture!==void 0&&(n.deleteTexture(it.__webglTexture),o.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(H.__webglFramebuffer[st]))for(let W=0;W<H.__webglFramebuffer[st].length;W++)n.deleteFramebuffer(H.__webglFramebuffer[st][W]);else n.deleteFramebuffer(H.__webglFramebuffer[st]);H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer[st])}else{if(Array.isArray(H.__webglFramebuffer))for(let st=0;st<H.__webglFramebuffer.length;st++)n.deleteFramebuffer(H.__webglFramebuffer[st]);else n.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&n.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let st=0;st<H.__webglColorRenderbuffer.length;st++)H.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(H.__webglColorRenderbuffer[st]);H.__webglDepthRenderbuffer&&n.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let st=0,W=v.length;st<W;st++){let pt=i.get(v[st]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),o.memory.textures--),i.remove(v[st])}i.remove(v),i.remove(S)}let q=0;function j(){q=0}function I(){let S=q;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),q+=1,S}function B(S){let v=[];return v.push(S.wrapS),v.push(S.wrapT),v.push(S.wrapR||0),v.push(S.magFilter),v.push(S.minFilter),v.push(S.anisotropy),v.push(S.internalFormat),v.push(S.format),v.push(S.type),v.push(S.generateMipmaps),v.push(S.premultiplyAlpha),v.push(S.flipY),v.push(S.unpackAlignment),v.push(S.colorSpace),v.join()}function K(S,v){let H=i.get(S);if(S.isVideoTexture&&_t(S),S.isRenderTargetTexture===!1&&S.version>0&&H.__version!==S.version){let it=S.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(H,S,v);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+v)}function ot(S,v){let H=i.get(S);if(S.version>0&&H.__version!==S.version){Tt(H,S,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+v)}function ct(S,v){let H=i.get(S);if(S.version>0&&H.__version!==S.version){Tt(H,S,v);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+v)}function rt(S,v){let H=i.get(S);if(S.version>0&&H.__version!==S.version){Nt(H,S,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+v)}let nt={[us]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[th]:n.MIRRORED_REPEAT},dt={[yn]:n.NEAREST,[Zu]:n.NEAREST_MIPMAP_NEAREST,[gl]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[dm]:n.LINEAR_MIPMAP_NEAREST,[So]:n.LINEAR_MIPMAP_LINEAR},yt={[wm]:n.NEVER,[Im]:n.ALWAYS,[Tm]:n.LESS,[Id]:n.LEQUAL,[Am]:n.EQUAL,[Pm]:n.GEQUAL,[Rm]:n.GREATER,[Cm]:n.NOTEQUAL};function tt(S,v,H){if(H?(n.texParameteri(S,n.TEXTURE_WRAP_S,nt[v.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,nt[v.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,nt[v.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,dt[v.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,dt[v.minFilter])):(n.texParameteri(S,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(S,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(v.wrapS!==ri||v.wrapT!==ri)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(S,n.TEXTURE_MAG_FILTER,R(v.magFilter)),n.texParameteri(S,n.TEXTURE_MIN_FILTER,R(v.minFilter)),v.minFilter!==yn&&v.minFilter!==Gn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,yt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let it=t.get("EXT_texture_filter_anisotropic");if(v.magFilter===yn||v.minFilter!==gl&&v.minFilter!==So||v.type===rs&&t.has("OES_texture_float_linear")===!1||a===!1&&v.type===wo&&t.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||i.get(v).__currentAnisotropy)&&(n.texParameterf(S,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy)}}function ut(S,v){let H=!1;S.__webglInit===void 0&&(S.__webglInit=!0,v.addEventListener("dispose",T));let it=v.source,st=f.get(it);st===void 0&&(st={},f.set(it,st));let W=B(v);if(W!==S.__cacheKey){st[W]===void 0&&(st[W]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),st[W].usedTimes++;let pt=st[S.__cacheKey];pt!==void 0&&(st[S.__cacheKey].usedTimes--,pt.usedTimes===0&&w(v)),S.__cacheKey=W,S.__webglTexture=st[W].texture}return H}function Tt(S,v,H){let it=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(it=n.TEXTURE_3D);let st=ut(S,v),W=v.source;e.bindTexture(it,S.__webglTexture,n.TEXTURE0+H);let pt=i.get(W);if(W.version!==pt.__version||st===!0){e.activeTexture(n.TEXTURE0+H);let ht=_e.getPrimaries(_e.workingColorSpace),mt=v.colorSpace===Wn?null:_e.getPrimaries(v.colorSpace),Ct=v.colorSpace===Wn||ht===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Dt=p(v)&&m(v.image)===!1,lt=_(v.image,Dt,!1,s.maxTextureSize);lt=at(v,lt);let ie=m(lt)||a,ee=r.convert(v.format,v.colorSpace),qt=r.convert(v.type),Ft=E(v.internalFormat,ee,qt,v.colorSpace,v.isVideoTexture);tt(it,v,ie);let Ut,Kt=v.mipmaps,ue=a&&v.isVideoTexture!==!0&&Ft!==Cd,fe=pt.__version===void 0||st===!0,Qt=C(v,lt,ie);if(v.isDepthTexture)Ft=n.DEPTH_COMPONENT,a?v.type===rs?Ft=n.DEPTH_COMPONENT32F:v.type===ss?Ft=n.DEPTH_COMPONENT24:v.type===zs?Ft=n.DEPTH24_STENCIL8:Ft=n.DEPTH_COMPONENT16:v.type===rs&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===Os&&Ft===n.DEPTH_COMPONENT&&v.type!==Wh&&v.type!==ss&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=ss,qt=r.convert(v.type)),v.format===Dr&&Ft===n.DEPTH_COMPONENT&&(Ft=n.DEPTH_STENCIL,v.type!==zs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=zs,qt=r.convert(v.type))),fe&&(ue?e.texStorage2D(n.TEXTURE_2D,1,Ft,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Ft,lt.width,lt.height,0,ee,qt,null));else if(v.isDataTexture)if(Kt.length>0&&ie){ue&&fe&&e.texStorage2D(n.TEXTURE_2D,Qt,Ft,Kt[0].width,Kt[0].height);for(let vt=0,F=Kt.length;vt<F;vt++)Ut=Kt[vt],ue?e.texSubImage2D(n.TEXTURE_2D,vt,0,0,Ut.width,Ut.height,ee,qt,Ut.data):e.texImage2D(n.TEXTURE_2D,vt,Ft,Ut.width,Ut.height,0,ee,qt,Ut.data);v.generateMipmaps=!1}else ue?(fe&&e.texStorage2D(n.TEXTURE_2D,Qt,Ft,lt.width,lt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt.width,lt.height,ee,qt,lt.data)):e.texImage2D(n.TEXTURE_2D,0,Ft,lt.width,lt.height,0,ee,qt,lt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ue&&fe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,Ft,Kt[0].width,Kt[0].height,lt.depth);for(let vt=0,F=Kt.length;vt<F;vt++)Ut=Kt[vt],v.format!==oi?ee!==null?ue?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,Ut.width,Ut.height,lt.depth,ee,Ut.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,Ft,Ut.width,Ut.height,lt.depth,0,Ut.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,Ut.width,Ut.height,lt.depth,ee,qt,Ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,Ft,Ut.width,Ut.height,lt.depth,0,ee,qt,Ut.data)}else{ue&&fe&&e.texStorage2D(n.TEXTURE_2D,Qt,Ft,Kt[0].width,Kt[0].height);for(let vt=0,F=Kt.length;vt<F;vt++)Ut=Kt[vt],v.format!==oi?ee!==null?ue?e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,Ut.width,Ut.height,ee,Ut.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,Ft,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?e.texSubImage2D(n.TEXTURE_2D,vt,0,0,Ut.width,Ut.height,ee,qt,Ut.data):e.texImage2D(n.TEXTURE_2D,vt,Ft,Ut.width,Ut.height,0,ee,qt,Ut.data)}else if(v.isDataArrayTexture)ue?(fe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,Ft,lt.width,lt.height,lt.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,ee,qt,lt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,lt.width,lt.height,lt.depth,0,ee,qt,lt.data);else if(v.isData3DTexture)ue?(fe&&e.texStorage3D(n.TEXTURE_3D,Qt,Ft,lt.width,lt.height,lt.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,ee,qt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,lt.width,lt.height,lt.depth,0,ee,qt,lt.data);else if(v.isFramebufferTexture){if(fe)if(ue)e.texStorage2D(n.TEXTURE_2D,Qt,Ft,lt.width,lt.height);else{let vt=lt.width,F=lt.height;for(let Et=0;Et<Qt;Et++)e.texImage2D(n.TEXTURE_2D,Et,Ft,vt,F,0,ee,qt,null),vt>>=1,F>>=1}}else if(Kt.length>0&&ie){ue&&fe&&e.texStorage2D(n.TEXTURE_2D,Qt,Ft,Kt[0].width,Kt[0].height);for(let vt=0,F=Kt.length;vt<F;vt++)Ut=Kt[vt],ue?e.texSubImage2D(n.TEXTURE_2D,vt,0,0,ee,qt,Ut):e.texImage2D(n.TEXTURE_2D,vt,Ft,ee,qt,Ut);v.generateMipmaps=!1}else ue?(fe&&e.texStorage2D(n.TEXTURE_2D,Qt,Ft,lt.width,lt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ee,qt,lt)):e.texImage2D(n.TEXTURE_2D,0,Ft,ee,qt,lt);b(v,ie)&&x(it),pt.__version=W.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function Nt(S,v,H){if(v.image.length!==6)return;let it=ut(S,v),st=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+H);let W=i.get(st);if(st.version!==W.__version||it===!0){e.activeTexture(n.TEXTURE0+H);let pt=_e.getPrimaries(_e.workingColorSpace),ht=v.colorSpace===Wn?null:_e.getPrimaries(v.colorSpace),mt=v.colorSpace===Wn||pt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Ct=v.isCompressedTexture||v.image[0].isCompressedTexture,Dt=v.image[0]&&v.image[0].isDataTexture,lt=[];for(let vt=0;vt<6;vt++)!Ct&&!Dt?lt[vt]=_(v.image[vt],!1,!0,s.maxCubemapSize):lt[vt]=Dt?v.image[vt].image:v.image[vt],lt[vt]=at(v,lt[vt]);let ie=lt[0],ee=m(ie)||a,qt=r.convert(v.format,v.colorSpace),Ft=r.convert(v.type),Ut=E(v.internalFormat,qt,Ft,v.colorSpace),Kt=a&&v.isVideoTexture!==!0,ue=W.__version===void 0||it===!0,fe=C(v,ie,ee);tt(n.TEXTURE_CUBE_MAP,v,ee);let Qt;if(Ct){Kt&&ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Ut,ie.width,ie.height);for(let vt=0;vt<6;vt++){Qt=lt[vt].mipmaps;for(let F=0;F<Qt.length;F++){let Et=Qt[F];v.format!==oi?qt!==null?Kt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,F,0,0,Et.width,Et.height,qt,Et.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,F,Ut,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,F,0,0,Et.width,Et.height,qt,Ft,Et.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,F,Ut,Et.width,Et.height,0,qt,Ft,Et.data)}}}else{Qt=v.mipmaps,Kt&&ue&&(Qt.length>0&&fe++,e.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Ut,lt[0].width,lt[0].height));for(let vt=0;vt<6;vt++)if(Dt){Kt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,lt[vt].width,lt[vt].height,qt,Ft,lt[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Ut,lt[vt].width,lt[vt].height,0,qt,Ft,lt[vt].data);for(let F=0;F<Qt.length;F++){let Mt=Qt[F].image[vt].image;Kt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,F+1,0,0,Mt.width,Mt.height,qt,Ft,Mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,F+1,Ut,Mt.width,Mt.height,0,qt,Ft,Mt.data)}}else{Kt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,qt,Ft,lt[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Ut,qt,Ft,lt[vt]);for(let F=0;F<Qt.length;F++){let Et=Qt[F];Kt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,F+1,0,0,qt,Ft,Et.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,F+1,Ut,qt,Ft,Et.image[vt])}}}b(v,ee)&&x(n.TEXTURE_CUBE_MAP),W.__version=st.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function Rt(S,v,H,it,st,W){let pt=r.convert(H.format,H.colorSpace),ht=r.convert(H.type),mt=E(H.internalFormat,pt,ht,H.colorSpace);if(!i.get(v).__hasExternalTextures){let Dt=Math.max(1,v.width>>W),lt=Math.max(1,v.height>>W);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,W,mt,Dt,lt,v.depth,0,pt,ht,null):e.texImage2D(st,W,mt,Dt,lt,0,pt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,S),Z(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,st,i.get(H).__webglTexture,0,$(v)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,st,i.get(H).__webglTexture,W),e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(S,v,H){if(n.bindRenderbuffer(n.RENDERBUFFER,S),v.depthBuffer&&!v.stencilBuffer){let it=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(H||Z(v)){let st=v.depthTexture;st&&st.isDepthTexture&&(st.type===rs?it=n.DEPTH_COMPONENT32F:st.type===ss&&(it=n.DEPTH_COMPONENT24));let W=$(v);Z(v)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,W,it,v.width,v.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,W,it,v.width,v.height)}else n.renderbufferStorage(n.RENDERBUFFER,it,v.width,v.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,S)}else if(v.depthBuffer&&v.stencilBuffer){let it=$(v);H&&Z(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,it,n.DEPTH24_STENCIL8,v.width,v.height):Z(v)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,n.DEPTH24_STENCIL8,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,S)}else{let it=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let st=0;st<it.length;st++){let W=it[st],pt=r.convert(W.format,W.colorSpace),ht=r.convert(W.type),mt=E(W.internalFormat,pt,ht,W.colorSpace),Ct=$(v);H&&Z(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,mt,v.width,v.height):Z(v)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct,mt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,mt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Jt(S,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,S),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),K(v.depthTexture,0);let it=i.get(v.depthTexture).__webglTexture,st=$(v);if(v.depthTexture.format===Os)Z(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(v.depthTexture.format===Dr)Z(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function U(S){let v=i.get(S),H=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!v.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Jt(v.__webglFramebuffer,S)}else if(H){v.__webglDepthbuffer=[];for(let it=0;it<6;it++)e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[it]),v.__webglDepthbuffer[it]=n.createRenderbuffer(),kt(v.__webglDepthbuffer[it],S,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=n.createRenderbuffer(),kt(v.__webglDepthbuffer,S,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(S,v,H){let it=i.get(S);v!==void 0&&Rt(it.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&U(S)}function P(S){let v=S.texture,H=i.get(S),it=i.get(v);S.addEventListener("dispose",O),S.isWebGLMultipleRenderTargets!==!0&&(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=v.version,o.memory.textures++);let st=S.isWebGLCubeRenderTarget===!0,W=S.isWebGLMultipleRenderTargets===!0,pt=m(S)||a;if(st){H.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(a&&v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer[ht]=[];for(let mt=0;mt<v.mipmaps.length;mt++)H.__webglFramebuffer[ht][mt]=n.createFramebuffer()}else H.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(a&&v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer=[];for(let ht=0;ht<v.mipmaps.length;ht++)H.__webglFramebuffer[ht]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(W)if(s.drawBuffers){let ht=S.texture;for(let mt=0,Ct=ht.length;mt<Ct;mt++){let Dt=i.get(ht[mt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&S.samples>0&&Z(S)===!1){let ht=W?v:[v];H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let mt=0;mt<ht.length;mt++){let Ct=ht[mt];H.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[mt]);let Dt=r.convert(Ct.format,Ct.colorSpace),lt=r.convert(Ct.type),ie=E(Ct.internalFormat,Dt,lt,Ct.colorSpace,S.isXRRenderTarget===!0),ee=$(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,ie,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,H.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),kt(H.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),tt(n.TEXTURE_CUBE_MAP,v,pt);for(let ht=0;ht<6;ht++)if(a&&v.mipmaps&&v.mipmaps.length>0)for(let mt=0;mt<v.mipmaps.length;mt++)Rt(H.__webglFramebuffer[ht][mt],S,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else Rt(H.__webglFramebuffer[ht],S,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);b(v,pt)&&x(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(W){let ht=S.texture;for(let mt=0,Ct=ht.length;mt<Ct;mt++){let Dt=ht[mt],lt=i.get(Dt);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture),tt(n.TEXTURE_2D,Dt,pt),Rt(H.__webglFramebuffer,S,Dt,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,0),b(Dt,pt)&&x(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(a?ht=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ht,it.__webglTexture),tt(ht,v,pt),a&&v.mipmaps&&v.mipmaps.length>0)for(let mt=0;mt<v.mipmaps.length;mt++)Rt(H.__webglFramebuffer[mt],S,v,n.COLOR_ATTACHMENT0,ht,mt);else Rt(H.__webglFramebuffer,S,v,n.COLOR_ATTACHMENT0,ht,0);b(v,pt)&&x(ht),e.unbindTexture()}S.depthBuffer&&U(S)}function Q(S){let v=m(S)||a,H=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let it=0,st=H.length;it<st;it++){let W=H[it];if(b(W,v)){let pt=S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ht=i.get(W).__webglTexture;e.bindTexture(pt,ht),x(pt),e.unbindTexture()}}}function J(S){if(a&&S.samples>0&&Z(S)===!1){let v=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],H=S.width,it=S.height,st=n.COLOR_BUFFER_BIT,W=[],pt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=i.get(S),mt=S.isWebGLMultipleRenderTargets===!0;if(mt)for(let Ct=0;Ct<v.length;Ct++)e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let Ct=0;Ct<v.length;Ct++){W.push(n.COLOR_ATTACHMENT0+Ct),S.depthBuffer&&W.push(pt);let Dt=ht.__ignoreDepthValues!==void 0?ht.__ignoreDepthValues:!1;if(Dt===!1&&(S.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),mt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ht.__webglColorRenderbuffer[Ct]),Dt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[pt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[pt])),mt){let lt=i.get(v[Ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,H,it,0,0,H,it,st,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,W)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Ct=0;Ct<v.length;Ct++){e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,ht.__webglColorRenderbuffer[Ct]);let Dt=i.get(v[Ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,Dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}}function $(S){return Math.min(s.maxSamples,S.samples)}function Z(S){let v=i.get(S);return a&&S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function _t(S){let v=o.render.frame;h.get(S)!==v&&(h.set(S,v),S.update())}function at(S,v){let H=S.colorSpace,it=S.format,st=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===nh||H!==Bi&&H!==Wn&&(_e.getTransfer(H)===Te?a===!1?t.has("EXT_sRGB")===!0&&it===oi?(S.format=nh,S.minFilter=Gn,S.generateMipmaps=!1):v=ec.sRGBToLinear(v):(it!==oi||st!==cs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),v}this.allocateTextureUnit=I,this.resetTextureUnits=j,this.setTexture2D=K,this.setTexture2DArray=ot,this.setTexture3D=ct,this.setTextureCube=rt,this.rebindTextures=ft,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=U,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Z}function Nv(n,t,e){let i=e.isWebGL2;function s(r,o=Wn){let a,c=_e.getTransfer(o);if(r===cs)return n.UNSIGNED_BYTE;if(r===Sd)return n.UNSIGNED_SHORT_4_4_4_4;if(r===wd)return n.UNSIGNED_SHORT_5_5_5_1;if(r===pm)return n.BYTE;if(r===mm)return n.SHORT;if(r===Wh)return n.UNSIGNED_SHORT;if(r===Ed)return n.INT;if(r===ss)return n.UNSIGNED_INT;if(r===rs)return n.FLOAT;if(r===wo)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===gm)return n.ALPHA;if(r===oi)return n.RGBA;if(r===xm)return n.LUMINANCE;if(r===_m)return n.LUMINANCE_ALPHA;if(r===Os)return n.DEPTH_COMPONENT;if(r===Dr)return n.DEPTH_STENCIL;if(r===nh)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===ym)return n.RED;if(r===Td)return n.RED_INTEGER;if(r===vm)return n.RG;if(r===Ad)return n.RG_INTEGER;if(r===Rd)return n.RGBA_INTEGER;if(r===xl||r===_l||r===yl||r===vl)if(c===Te)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===xl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===_l)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===yl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===vl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===xl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===_l)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===yl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===vl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ju||r===$u||r===Ku||r===ju)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ju)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===$u)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ku)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ju)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Cd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Qu||r===tf)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Qu)return c===Te?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===tf)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ef||r===nf||r===sf||r===rf||r===of||r===af||r===cf||r===lf||r===hf||r===uf||r===ff||r===df||r===pf||r===mf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===ef)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===nf)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===sf)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===rf)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===of)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===af)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===cf)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===lf)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===hf)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===uf)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ff)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===df)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===pf)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===mf)return c===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ml||r===gf||r===xf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Ml)return c===Te?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===gf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===xf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Mm||r===_f||r===yf||r===vf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ml)return a.COMPRESSED_RED_RGTC1_EXT;if(r===_f)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===yf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===vf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===zs?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var gh=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Oe=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uv={type:"move"},Mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Uv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Oe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},xh=class extends fs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,_=e.getContextAttributes(),m=null,p=null,b=[],x=[],E=new xt,C=null,R=new vn;R.layers.enable(1),R.viewport=new tn;let T=new vn;T.layers.enable(2),T.viewport=new tn;let O=[R,T],M=new gh;M.layers.enable(1),M.layers.enable(2);let w=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ut=b[tt];return ut===void 0&&(ut=new Mo,b[tt]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(tt){let ut=b[tt];return ut===void 0&&(ut=new Mo,b[tt]=ut),ut.getGripSpace()},this.getHand=function(tt){let ut=b[tt];return ut===void 0&&(ut=new Mo,b[tt]=ut),ut.getHandSpace()};function q(tt){let ut=x.indexOf(tt.inputSource);if(ut===-1)return;let Tt=b[ut];Tt!==void 0&&(Tt.update(tt.inputSource,tt.frame,l||o),Tt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function j(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",I);for(let tt=0;tt<b.length;tt++){let ut=x[tt];ut!==null&&(x[tt]=null,b[tt].disconnect(ut))}w=null,k=null,t.setRenderTarget(m),d=null,f=null,u=null,s=null,p=null,yt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",j),s.addEventListener("inputsourceschange",I),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ut={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new ki(d.framebufferWidth,d.framebufferHeight,{format:oi,type:cs,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let ut=null,Tt=null,Nt=null;_.depth&&(Nt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=_.stencil?Dr:Os,Tt=_.stencil?zs:ss);let Rt={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Rt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),p=new ki(f.textureWidth,f.textureHeight,{format:oi,type:cs,depthTexture:new uc(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let kt=t.properties.get(p);kt.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),yt.setContext(s),yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(tt){for(let ut=0;ut<tt.removed.length;ut++){let Tt=tt.removed[ut],Nt=x.indexOf(Tt);Nt>=0&&(x[Nt]=null,b[Nt].disconnect(Tt))}for(let ut=0;ut<tt.added.length;ut++){let Tt=tt.added[ut],Nt=x.indexOf(Tt);if(Nt===-1){for(let kt=0;kt<b.length;kt++)if(kt>=x.length){x.push(Tt),Nt=kt;break}else if(x[kt]===null){x[kt]=Tt,Nt=kt;break}if(Nt===-1)break}let Rt=b[Nt];Rt&&Rt.connect(Tt)}}let B=new z,K=new z;function ot(tt,ut,Tt){B.setFromMatrixPosition(ut.matrixWorld),K.setFromMatrixPosition(Tt.matrixWorld);let Nt=B.distanceTo(K),Rt=ut.projectionMatrix.elements,kt=Tt.projectionMatrix.elements,Jt=Rt[14]/(Rt[10]-1),U=Rt[14]/(Rt[10]+1),ft=(Rt[9]+1)/Rt[5],P=(Rt[9]-1)/Rt[5],Q=(Rt[8]-1)/Rt[0],J=(kt[8]+1)/kt[0],$=Jt*Q,Z=Jt*J,_t=Nt/(-Q+J),at=_t*-Q;ut.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(at),tt.translateZ(_t),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert();let S=Jt+_t,v=U+_t,H=$-at,it=Z+(Nt-at),st=ft*U/v*S,W=P*U/v*S;tt.projectionMatrix.makePerspective(H,it,st,W,S,v),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}function ct(tt,ut){ut===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ut.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;M.near=T.near=R.near=tt.near,M.far=T.far=R.far=tt.far,(w!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,k=M.far);let ut=tt.parent,Tt=M.cameras;ct(M,ut);for(let Nt=0;Nt<Tt.length;Nt++)ct(Tt[Nt],ut);Tt.length===2?ot(M,R,T):M.projectionMatrix.copy(R.projectionMatrix),rt(tt,M,ut)};function rt(tt,ut,Tt){Tt===null?tt.matrix.copy(ut.matrixWorld):(tt.matrix.copy(Tt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ut.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ut.projectionMatrix),tt.projectionMatrixInverse.copy(ut.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=To*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(tt){c=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)};let nt=null;function dt(tt,ut){if(h=ut.getViewerPose(l||o),g=ut,h!==null){let Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(p,d.framebuffer),t.setRenderTarget(p));let Nt=!1;Tt.length!==M.cameras.length&&(M.cameras.length=0,Nt=!0);for(let Rt=0;Rt<Tt.length;Rt++){let kt=Tt[Rt],Jt=null;if(d!==null)Jt=d.getViewport(kt);else{let ft=u.getViewSubImage(f,kt);Jt=ft.viewport,Rt===0&&(t.setRenderTargetTextures(p,ft.colorTexture,f.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(p))}let U=O[Rt];U===void 0&&(U=new vn,U.layers.enable(Rt),U.viewport=new tn,O[Rt]=U),U.matrix.fromArray(kt.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(kt.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Rt===0&&(M.matrix.copy(U.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Nt===!0&&M.cameras.push(U)}}for(let Tt=0;Tt<b.length;Tt++){let Nt=x[Tt],Rt=b[Tt];Nt!==null&&Rt!==void 0&&Rt.update(Nt,ut,l||o)}nt&&nt(tt,ut),ut.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ut}),g=null}let yt=new Ud;yt.setAnimationLoop(dt),this.setAnimationLoop=function(tt){nt=tt},this.dispose=function(){}}};function zv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Nd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,x,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p).envMap;if(b&&(m.envMap.value=b,m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ov(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(b,x){let E=x.program;i.uniformBlockBinding(b,E)}function l(b,x){let E=s[b.id];E===void 0&&(g(b),E=h(b),s[b.id]=E,b.addEventListener("dispose",m));let C=x.program;i.updateUBOMapping(b,C);let R=t.render.frame;r[b.id]!==R&&(f(b),r[b.id]=R)}function h(b){let x=u();b.__bindingPointIndex=x;let E=n.createBuffer(),C=b.__size,R=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,C,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,E),E}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let x=s[b.id],E=b.uniforms,C=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let R=0,T=E.length;R<T;R++){let O=Array.isArray(E[R])?E[R]:[E[R]];for(let M=0,w=O.length;M<w;M++){let k=O[M];if(d(k,R,M,C)===!0){let q=k.__offset,j=Array.isArray(k.value)?k.value:[k.value],I=0;for(let B=0;B<j.length;B++){let K=j[B],ot=_(K);typeof K=="number"||typeof K=="boolean"?(k.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,q+I,k.__data)):K.isMatrix3?(k.__data[0]=K.elements[0],k.__data[1]=K.elements[1],k.__data[2]=K.elements[2],k.__data[3]=0,k.__data[4]=K.elements[3],k.__data[5]=K.elements[4],k.__data[6]=K.elements[5],k.__data[7]=0,k.__data[8]=K.elements[6],k.__data[9]=K.elements[7],k.__data[10]=K.elements[8],k.__data[11]=0):(K.toArray(k.__data,I),I+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,x,E,C){let R=b.value,T=x+"_"+E;if(C[T]===void 0)return typeof R=="number"||typeof R=="boolean"?C[T]=R:C[T]=R.clone(),!0;{let O=C[T];if(typeof R=="number"||typeof R=="boolean"){if(O!==R)return C[T]=R,!0}else if(O.equals(R)===!1)return O.copy(R),!0}return!1}function g(b){let x=b.uniforms,E=0,C=16;for(let T=0,O=x.length;T<O;T++){let M=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,k=M.length;w<k;w++){let q=M[w],j=Array.isArray(q.value)?q.value:[q.value];for(let I=0,B=j.length;I<B;I++){let K=j[I],ot=_(K),ct=E%C;ct!==0&&C-ct<ot.boundary&&(E+=C-ct),q.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=E,E+=ot.storage}}}let R=E%C;return R>0&&(E+=C-R),b.__size=E,b.__cache={},this}function _(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){let x=b.target;x.removeEventListener("dispose",m);let E=o.indexOf(x.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Co=class{constructor(t={}){let{canvas:e=Ym(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,p=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this._useLegacyLights=!1,this.toneMapping=as,this.toneMappingExposure=1;let x=this,E=!1,C=0,R=0,T=null,O=-1,M=null,w=new tn,k=new tn,q=null,j=new Vt(0),I=0,B=e.width,K=e.height,ot=1,ct=null,rt=null,nt=new tn(0,0,B,K),dt=new tn(0,0,B,K),yt=!1,tt=new Ro,ut=!1,Tt=!1,Nt=null,Rt=new De,kt=new xt,Jt=new z,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ft(){return T===null?ot:1}let P=i;function Q(y,D){for(let G=0;G<y.length;G++){let V=y[G],X=e.getContext(V,D);if(X!==null)return X}return null}try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gh}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",F,!1),e.addEventListener("webglcontextcreationerror",Et,!1),P===null){let D=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&D.shift(),P=Q(D,y),P===null)throw Q(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&P instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),P.getShaderPrecisionFormat===void 0&&(P.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let J,$,Z,_t,at,S,v,H,it,st,W,pt,ht,mt,Ct,Dt,lt,ie,ee,qt,Ft,Ut,Kt,ue;function fe(){J=new ny(P),$=new $_(P,J,t),J.init($),Ut=new Nv(P,J,$),Z=new Lv(P,J,$),_t=new ry(P),at=new vv,S=new Dv(P,J,Z,at,$,Ut,_t),v=new j_(x),H=new ey(x),it=new dg(P,$),Kt=new Z_(P,J,it,$),st=new iy(P,it,_t,Kt),W=new ly(P,st,it,_t),ee=new cy(P,$,S),Dt=new K_(at),pt=new yv(x,v,H,J,$,Kt,Dt),ht=new zv(x,at),mt=new bv,Ct=new Rv(J,$),ie=new q_(x,v,H,Z,W,f,c),lt=new Iv(x,W,$),ue=new Ov(P,_t,$,Z),qt=new J_(P,J,_t,$),Ft=new sy(P,J,_t,$),_t.programs=pt.programs,x.capabilities=$,x.extensions=J,x.properties=at,x.renderLists=mt,x.shadowMap=lt,x.state=Z,x.info=_t}fe();let Qt=new xh(x,P);this.xr=Qt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let y=J.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=J.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(y){y!==void 0&&(ot=y,this.setSize(B,K,!1))},this.getSize=function(y){return y.set(B,K)},this.setSize=function(y,D,G=!0){if(Qt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=y,K=D,e.width=Math.floor(y*ot),e.height=Math.floor(D*ot),G===!0&&(e.style.width=y+"px",e.style.height=D+"px"),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(B*ot,K*ot).floor()},this.setDrawingBufferSize=function(y,D,G){B=y,K=D,ot=G,e.width=Math.floor(y*G),e.height=Math.floor(D*G),this.setViewport(0,0,y,D)},this.getCurrentViewport=function(y){return y.copy(w)},this.getViewport=function(y){return y.copy(nt)},this.setViewport=function(y,D,G,V){y.isVector4?nt.set(y.x,y.y,y.z,y.w):nt.set(y,D,G,V),Z.viewport(w.copy(nt).multiplyScalar(ot).floor())},this.getScissor=function(y){return y.copy(dt)},this.setScissor=function(y,D,G,V){y.isVector4?dt.set(y.x,y.y,y.z,y.w):dt.set(y,D,G,V),Z.scissor(k.copy(dt).multiplyScalar(ot).floor())},this.getScissorTest=function(){return yt},this.setScissorTest=function(y){Z.setScissorTest(yt=y)},this.setOpaqueSort=function(y){ct=y},this.setTransparentSort=function(y){rt=y},this.getClearColor=function(y){return y.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(y=!0,D=!0,G=!0){let V=0;if(y){let X=!1;if(T!==null){let St=T.texture.format;X=St===Rd||St===Ad||St===Td}if(X){let St=T.texture.type,Pt=St===cs||St===ss||St===Wh||St===zs||St===Sd||St===wd,zt=ie.getClearColor(),Ot=ie.getClearAlpha(),$t=zt.r,Yt=zt.g,jt=zt.b;Pt?(d[0]=$t,d[1]=Yt,d[2]=jt,d[3]=Ot,P.clearBufferuiv(P.COLOR,0,d)):(g[0]=$t,g[1]=Yt,g[2]=jt,g[3]=Ot,P.clearBufferiv(P.COLOR,0,g))}else V|=P.COLOR_BUFFER_BIT}D&&(V|=P.DEPTH_BUFFER_BIT),G&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",F,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),mt.dispose(),Ct.dispose(),at.dispose(),v.dispose(),H.dispose(),W.dispose(),Kt.dispose(),ue.dispose(),pt.dispose(),Qt.dispose(),Qt.removeEventListener("sessionstart",on),Qt.removeEventListener("sessionend",he),Nt&&(Nt.dispose(),Nt=null),an.stop()};function vt(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let y=_t.autoReset,D=lt.enabled,G=lt.autoUpdate,V=lt.needsUpdate,X=lt.type;fe(),_t.autoReset=y,lt.enabled=D,lt.autoUpdate=G,lt.needsUpdate=V,lt.type=X}function Et(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Mt(y){let D=y.target;D.removeEventListener("dispose",Mt),Zt(D)}function Zt(y){Ht(y),at.remove(y)}function Ht(y){let D=at.get(y).programs;D!==void 0&&(D.forEach(function(G){pt.releaseProgram(G)}),y.isShaderMaterial&&pt.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,G,V,X,St){D===null&&(D=U);let Pt=X.isMesh&&X.matrixWorld.determinant()<0,zt=gt(y,D,G,V,X);Z.setMaterial(V,Pt);let Ot=G.index,$t=1;if(V.wireframe===!0){if(Ot=st.getWireframeAttribute(G),Ot===void 0)return;$t=2}let Yt=G.drawRange,jt=G.attributes.position,Ge=Yt.start*$t,Cn=(Yt.start+Yt.count)*$t;St!==null&&(Ge=Math.max(Ge,St.start*$t),Cn=Math.min(Cn,(St.start+St.count)*$t)),Ot!==null?(Ge=Math.max(Ge,0),Cn=Math.min(Cn,Ot.count)):jt!=null&&(Ge=Math.max(Ge,0),Cn=Math.min(Cn,jt.count));let je=Cn-Ge;if(je<0||je===1/0)return;Kt.setup(X,V,zt,G,Ot);let Ii,Ie=qt;if(Ot!==null&&(Ii=it.get(Ot),Ie=Ft,Ie.setIndex(Ii)),X.isMesh)V.wireframe===!0?(Z.setLineWidth(V.wireframeLinewidth*ft()),Ie.setMode(P.LINES)):Ie.setMode(P.TRIANGLES);else if(X.isLine){let ae=V.linewidth;ae===void 0&&(ae=1),Z.setLineWidth(ae*ft()),X.isLineSegments?Ie.setMode(P.LINES):X.isLineLoop?Ie.setMode(P.LINE_LOOP):Ie.setMode(P.LINE_STRIP)}else X.isPoints?Ie.setMode(P.POINTS):X.isSprite&&Ie.setMode(P.TRIANGLES);if(X.isBatchedMesh)Ie.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)Ie.renderInstances(Ge,je,X.count);else if(G.isInstancedBufferGeometry){let ae=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,fl=Math.min(G.instanceCount,ae);Ie.renderInstances(Ge,je,fl)}else Ie.render(Ge,je)};function Wt(y,D,G){y.transparent===!0&&y.side===Ln&&y.forceSinglePass===!1?(y.side=wn,y.needsUpdate=!0,N(y,D,G),y.side=hs,y.needsUpdate=!0,N(y,D,G),y.side=Ln):N(y,D,G)}this.compile=function(y,D,G=null){G===null&&(G=y),m=Ct.get(G),m.init(),b.push(m),G.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),y!==G&&y.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights(x._useLegacyLights);let V=new Set;return y.traverse(function(X){let St=X.material;if(St)if(Array.isArray(St))for(let Pt=0;Pt<St.length;Pt++){let zt=St[Pt];Wt(zt,G,X),V.add(zt)}else Wt(St,G,X),V.add(St)}),b.pop(),m=null,V},this.compileAsync=function(y,D,G=null){let V=this.compile(y,D,G);return new Promise(X=>{function St(){if(V.forEach(function(Pt){at.get(Pt).currentProgram.isReady()&&V.delete(Pt)}),V.size===0){X(y);return}setTimeout(St,10)}J.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let ge=null;function Ve(y){ge&&ge(y)}function on(){an.stop()}function he(){an.start()}let an=new Ud;an.setAnimationLoop(Ve),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(y){ge=y,Qt.setAnimationLoop(y),y===null?an.stop():an.start()},Qt.addEventListener("sessionstart",on),Qt.addEventListener("sessionend",he),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Qt.enabled===!0&&Qt.isPresenting===!0&&(Qt.cameraAutoUpdate===!0&&Qt.updateCamera(D),D=Qt.getCamera()),y.isScene===!0&&y.onBeforeRender(x,y,D,T),m=Ct.get(y,b.length),m.init(),b.push(m),Rt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),tt.setFromProjectionMatrix(Rt),Tt=this.localClippingEnabled,ut=Dt.init(this.clippingPlanes,Tt),_=mt.get(y,p.length),_.init(),p.push(_),Bn(y,D,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(ct,rt),this.info.render.frame++,ut===!0&&Dt.beginShadows();let G=m.state.shadowsArray;if(lt.render(G,y,D),ut===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ie.render(_,y),m.setupLights(x._useLegacyLights),D.isArrayCamera){let V=D.cameras;for(let X=0,St=V.length;X<St;X++){let Pt=V[X];pa(_,y,Pt,Pt.viewport)}}else pa(_,y,D);T!==null&&(S.updateMultisampleRenderTarget(T),S.updateRenderTargetMipmap(T)),y.isScene===!0&&y.onAfterRender(x,y,D),Kt.resetDefaultState(),O=-1,M=null,b.pop(),b.length>0?m=b[b.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function Bn(y,D,G,V){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)m.pushLight(y),y.castShadow&&m.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||tt.intersectsSprite(y)){V&&Jt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Rt);let Pt=W.update(y),zt=y.material;zt.visible&&_.push(y,Pt,zt,G,Jt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||tt.intersectsObject(y))){let Pt=W.update(y),zt=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Jt.copy(y.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Jt.copy(Pt.boundingSphere.center)),Jt.applyMatrix4(y.matrixWorld).applyMatrix4(Rt)),Array.isArray(zt)){let Ot=Pt.groups;for(let $t=0,Yt=Ot.length;$t<Yt;$t++){let jt=Ot[$t],Ge=zt[jt.materialIndex];Ge&&Ge.visible&&_.push(y,Pt,Ge,G,Jt.z,jt)}}else zt.visible&&_.push(y,Pt,zt,G,Jt.z,null)}}let St=y.children;for(let Pt=0,zt=St.length;Pt<zt;Pt++)Bn(St[Pt],D,G,V)}function pa(y,D,G,V){let X=y.opaque,St=y.transmissive,Pt=y.transparent;m.setupLightsView(G),ut===!0&&Dt.setGlobalState(x.clippingPlanes,G),St.length>0&&ul(X,St,D,G),V&&Z.viewport(w.copy(V)),X.length>0&&A(X,D,G),St.length>0&&A(St,D,G),Pt.length>0&&A(Pt,D,G),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function ul(y,D,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let St=$.isWebGL2;Nt===null&&(Nt=new ki(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")?wo:cs,minFilter:So,samples:St?4:0})),x.getDrawingBufferSize(kt),St?Nt.setSize(kt.x,kt.y):Nt.setSize(Qa(kt.x),Qa(kt.y));let Pt=x.getRenderTarget();x.setRenderTarget(Nt),x.getClearColor(j),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear();let zt=x.toneMapping;x.toneMapping=as,A(y,G,V),S.updateMultisampleRenderTarget(Nt),S.updateRenderTargetMipmap(Nt);let Ot=!1;for(let $t=0,Yt=D.length;$t<Yt;$t++){let jt=D[$t],Ge=jt.object,Cn=jt.geometry,je=jt.material,Ii=jt.group;if(je.side===Ln&&Ge.layers.test(V.layers)){let Ie=je.side;je.side=wn,je.needsUpdate=!0,Y(Ge,G,V,Cn,je,Ii),je.side=Ie,je.needsUpdate=!0,Ot=!0}}Ot===!0&&(S.updateMultisampleRenderTarget(Nt),S.updateRenderTargetMipmap(Nt)),x.setRenderTarget(Pt),x.setClearColor(j,I),x.toneMapping=zt}function A(y,D,G){let V=D.isScene===!0?D.overrideMaterial:null;for(let X=0,St=y.length;X<St;X++){let Pt=y[X],zt=Pt.object,Ot=Pt.geometry,$t=V===null?Pt.material:V,Yt=Pt.group;zt.layers.test(G.layers)&&Y(zt,D,G,Ot,$t,Yt)}}function Y(y,D,G,V,X,St){y.onBeforeRender(x,D,G,V,X,St),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),X.onBeforeRender(x,D,G,V,y,St),X.transparent===!0&&X.side===Ln&&X.forceSinglePass===!1?(X.side=wn,X.needsUpdate=!0,x.renderBufferDirect(G,D,V,X,y,St),X.side=hs,X.needsUpdate=!0,x.renderBufferDirect(G,D,V,X,y,St),X.side=Ln):x.renderBufferDirect(G,D,V,X,y,St),y.onAfterRender(x,D,G,V,X,St)}function N(y,D,G){D.isScene!==!0&&(D=U);let V=at.get(y),X=m.state.lights,St=m.state.shadowsArray,Pt=X.state.version,zt=pt.getParameters(y,X.state,St,D,G),Ot=pt.getProgramCacheKey(zt),$t=V.programs;V.environment=y.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(y.isMeshStandardMaterial?H:v).get(y.envMap||V.environment),$t===void 0&&(y.addEventListener("dispose",Mt),$t=new Map,V.programs=$t);let Yt=$t.get(Ot);if(Yt!==void 0){if(V.currentProgram===Yt&&V.lightsStateVersion===Pt)return bt(y,zt),Yt}else zt.uniforms=pt.getUniforms(y),y.onBuild(G,zt,x),y.onBeforeCompile(zt,x),Yt=pt.acquireProgram(zt,Ot),$t.set(Ot,Yt),V.uniforms=zt.uniforms;let jt=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(jt.clippingPlanes=Dt.uniform),bt(y,zt),V.needsLights=Xt(y),V.lightsStateVersion=Pt,V.needsLights&&(jt.ambientLightColor.value=X.state.ambient,jt.lightProbe.value=X.state.probe,jt.directionalLights.value=X.state.directional,jt.directionalLightShadows.value=X.state.directionalShadow,jt.spotLights.value=X.state.spot,jt.spotLightShadows.value=X.state.spotShadow,jt.rectAreaLights.value=X.state.rectArea,jt.ltc_1.value=X.state.rectAreaLTC1,jt.ltc_2.value=X.state.rectAreaLTC2,jt.pointLights.value=X.state.point,jt.pointLightShadows.value=X.state.pointShadow,jt.hemisphereLights.value=X.state.hemi,jt.directionalShadowMap.value=X.state.directionalShadowMap,jt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,jt.spotShadowMap.value=X.state.spotShadowMap,jt.spotLightMatrix.value=X.state.spotLightMatrix,jt.spotLightMap.value=X.state.spotLightMap,jt.pointShadowMap.value=X.state.pointShadowMap,jt.pointShadowMatrix.value=X.state.pointShadowMatrix),V.currentProgram=Yt,V.uniformsList=null,Yt}function et(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=Pr.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function bt(y,D){let G=at.get(y);G.outputColorSpace=D.outputColorSpace,G.batching=D.batching,G.instancing=D.instancing,G.instancingColor=D.instancingColor,G.skinning=D.skinning,G.morphTargets=D.morphTargets,G.morphNormals=D.morphNormals,G.morphColors=D.morphColors,G.morphTargetsCount=D.morphTargetsCount,G.numClippingPlanes=D.numClippingPlanes,G.numIntersection=D.numClipIntersection,G.vertexAlphas=D.vertexAlphas,G.vertexTangents=D.vertexTangents,G.toneMapping=D.toneMapping}function gt(y,D,G,V,X){D.isScene!==!0&&(D=U),S.resetTextureUnits();let St=D.fog,Pt=V.isMeshStandardMaterial?D.environment:null,zt=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Bi,Ot=(V.isMeshStandardMaterial?H:v).get(V.envMap||Pt),$t=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Yt=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),jt=!!G.morphAttributes.position,Ge=!!G.morphAttributes.normal,Cn=!!G.morphAttributes.color,je=as;V.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(je=x.toneMapping);let Ii=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ie=Ii!==void 0?Ii.length:0,ae=at.get(V),fl=m.state.lights;if(ut===!0&&(Tt===!0||y!==M)){let kn=y===M&&V.id===O;Dt.setState(V,y,kn)}let ze=!1;V.version===ae.__version?(ae.needsLights&&ae.lightsStateVersion!==fl.state.version||ae.outputColorSpace!==zt||X.isBatchedMesh&&ae.batching===!1||!X.isBatchedMesh&&ae.batching===!0||X.isInstancedMesh&&ae.instancing===!1||!X.isInstancedMesh&&ae.instancing===!0||X.isSkinnedMesh&&ae.skinning===!1||!X.isSkinnedMesh&&ae.skinning===!0||X.isInstancedMesh&&ae.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ae.instancingColor===!1&&X.instanceColor!==null||ae.envMap!==Ot||V.fog===!0&&ae.fog!==St||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==Dt.numPlanes||ae.numIntersection!==Dt.numIntersection)||ae.vertexAlphas!==$t||ae.vertexTangents!==Yt||ae.morphTargets!==jt||ae.morphNormals!==Ge||ae.morphColors!==Cn||ae.toneMapping!==je||$.isWebGL2===!0&&ae.morphTargetsCount!==Ie)&&(ze=!0):(ze=!0,ae.__version=V.version);let Ts=ae.currentProgram;ze===!0&&(Ts=N(V,D,X));let Hu=!1,ao=!1,dl=!1,ln=Ts.getUniforms(),As=ae.uniforms;if(Z.useProgram(Ts.program)&&(Hu=!0,ao=!0,dl=!0),V.id!==O&&(O=V.id,ao=!0),Hu||M!==y){ln.setValue(P,"projectionMatrix",y.projectionMatrix),ln.setValue(P,"viewMatrix",y.matrixWorldInverse);let kn=ln.map.cameraPosition;kn!==void 0&&kn.setValue(P,Jt.setFromMatrixPosition(y.matrixWorld)),$.logarithmicDepthBuffer&&ln.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ln.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,ao=!0,dl=!0)}if(X.isSkinnedMesh){ln.setOptional(P,X,"bindMatrix"),ln.setOptional(P,X,"bindMatrixInverse");let kn=X.skeleton;kn&&($.floatVertexTextures?(kn.boneTexture===null&&kn.computeBoneTexture(),ln.setValue(P,"boneTexture",kn.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}X.isBatchedMesh&&(ln.setOptional(P,X,"batchingTexture"),ln.setValue(P,"batchingTexture",X._matricesTexture,S));let pl=G.morphAttributes;if((pl.position!==void 0||pl.normal!==void 0||pl.color!==void 0&&$.isWebGL2===!0)&&ee.update(X,G,Ts),(ao||ae.receiveShadow!==X.receiveShadow)&&(ae.receiveShadow=X.receiveShadow,ln.setValue(P,"receiveShadow",X.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(As.envMap.value=Ot,As.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),ao&&(ln.setValue(P,"toneMappingExposure",x.toneMappingExposure),ae.needsLights&&Lt(As,dl),St&&V.fog===!0&&ht.refreshFogUniforms(As,St),ht.refreshMaterialUniforms(As,V,ot,K,Nt),Pr.upload(P,et(ae),As,S)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Pr.upload(P,et(ae),As,S),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ln.setValue(P,"center",X.center),ln.setValue(P,"modelViewMatrix",X.modelViewMatrix),ln.setValue(P,"normalMatrix",X.normalMatrix),ln.setValue(P,"modelMatrix",X.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let kn=V.uniformsGroups;for(let ml=0,I0=kn.length;ml<I0;ml++)if($.isWebGL2){let Gu=kn[ml];ue.update(Gu,Ts),ue.bind(Gu,Ts)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ts}function Lt(y,D){y.ambientLightColor.needsUpdate=D,y.lightProbe.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function Xt(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(y,D,G){at.get(y.texture).__webglTexture=D,at.get(y.depthTexture).__webglTexture=G;let V=at.get(y);V.__hasExternalTextures=!0,V.__hasExternalTextures&&(V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(y,D){let G=at.get(y);G.__webglFramebuffer=D,G.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,G=0){T=y,C=D,R=G;let V=!0,X=null,St=!1,Pt=!1;if(y){let Ot=at.get(y);Ot.__useDefaultFramebuffer!==void 0?(Z.bindFramebuffer(P.FRAMEBUFFER,null),V=!1):Ot.__webglFramebuffer===void 0?S.setupRenderTarget(y):Ot.__hasExternalTextures&&S.rebindTextures(y,at.get(y.texture).__webglTexture,at.get(y.depthTexture).__webglTexture);let $t=y.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Pt=!0);let Yt=at.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Yt[D])?X=Yt[D][G]:X=Yt[D],St=!0):$.isWebGL2&&y.samples>0&&S.useMultisampledRTT(y)===!1?X=at.get(y).__webglMultisampledFramebuffer:Array.isArray(Yt)?X=Yt[G]:X=Yt,w.copy(y.viewport),k.copy(y.scissor),q=y.scissorTest}else w.copy(nt).multiplyScalar(ot).floor(),k.copy(dt).multiplyScalar(ot).floor(),q=yt;if(Z.bindFramebuffer(P.FRAMEBUFFER,X)&&$.drawBuffers&&V&&Z.drawBuffers(y,X),Z.viewport(w),Z.scissor(k),Z.setScissorTest(q),St){let Ot=at.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ot.__webglTexture,G)}else if(Pt){let Ot=at.get(y.texture),$t=D||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ot.__webglTexture,G||0,$t)}O=-1},this.readRenderTargetPixels=function(y,D,G,V,X,St,Pt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=at.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Pt!==void 0&&(zt=zt[Pt]),zt){Z.bindFramebuffer(P.FRAMEBUFFER,zt);try{let Ot=y.texture,$t=Ot.format,Yt=Ot.type;if($t!==oi&&Ut.convert($t)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let jt=Yt===wo&&(J.has("EXT_color_buffer_half_float")||$.isWebGL2&&J.has("EXT_color_buffer_float"));if(Yt!==cs&&Ut.convert(Yt)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Yt===rs&&($.isWebGL2||J.has("OES_texture_float")||J.has("WEBGL_color_buffer_float")))&&!jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-V&&G>=0&&G<=y.height-X&&P.readPixels(D,G,V,X,Ut.convert($t),Ut.convert(Yt),St)}finally{let Ot=T!==null?at.get(T).__webglFramebuffer:null;Z.bindFramebuffer(P.FRAMEBUFFER,Ot)}}},this.copyFramebufferToTexture=function(y,D,G=0){let V=Math.pow(2,-G),X=Math.floor(D.image.width*V),St=Math.floor(D.image.height*V);S.setTexture2D(D,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,y.x,y.y,X,St),Z.unbindTexture()},this.copyTextureToTexture=function(y,D,G,V=0){let X=D.image.width,St=D.image.height,Pt=Ut.convert(G.format),zt=Ut.convert(G.type);S.setTexture2D(G,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment),D.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,V,y.x,y.y,X,St,Pt,zt,D.image.data):D.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,V,y.x,y.y,D.mipmaps[0].width,D.mipmaps[0].height,Pt,D.mipmaps[0].data):P.texSubImage2D(P.TEXTURE_2D,V,y.x,y.y,Pt,zt,D.image),V===0&&G.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),Z.unbindTexture()},this.copyTextureToTexture3D=function(y,D,G,V,X=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let St=y.max.x-y.min.x+1,Pt=y.max.y-y.min.y+1,zt=y.max.z-y.min.z+1,Ot=Ut.convert(V.format),$t=Ut.convert(V.type),Yt;if(V.isData3DTexture)S.setTexture3D(V,0),Yt=P.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)S.setTexture2DArray(V,0),Yt=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let jt=P.getParameter(P.UNPACK_ROW_LENGTH),Ge=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Cn=P.getParameter(P.UNPACK_SKIP_PIXELS),je=P.getParameter(P.UNPACK_SKIP_ROWS),Ii=P.getParameter(P.UNPACK_SKIP_IMAGES),Ie=G.isCompressedTexture?G.mipmaps[X]:G.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,Ie.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ie.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,y.min.x),P.pixelStorei(P.UNPACK_SKIP_ROWS,y.min.y),P.pixelStorei(P.UNPACK_SKIP_IMAGES,y.min.z),G.isDataTexture||G.isData3DTexture?P.texSubImage3D(Yt,X,D.x,D.y,D.z,St,Pt,zt,Ot,$t,Ie.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),P.compressedTexSubImage3D(Yt,X,D.x,D.y,D.z,St,Pt,zt,Ot,Ie.data)):P.texSubImage3D(Yt,X,D.x,D.y,D.z,St,Pt,zt,Ot,$t,Ie),P.pixelStorei(P.UNPACK_ROW_LENGTH,jt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ge),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Cn),P.pixelStorei(P.UNPACK_SKIP_ROWS,je),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ii),X===0&&V.generateMipmaps&&P.generateMipmap(Yt),Z.unbindTexture()},this.initTexture=function(y){y.isCubeTexture?S.setTextureCube(y,0):y.isData3DTexture?S.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?S.setTexture2DArray(y,0):S.setTexture2D(y,0),Z.unbindTexture()},this.resetState=function(){C=0,R=0,T=null,Z.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Yh?"display-p3":"srgb",e.unpackColorSpace=_e.workingColorSpace===Rc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ce?Fs:Pd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Fs?Ce:Bi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},_h=class extends Co{};_h.prototype.isWebGL1Renderer=!0;var fc=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dc=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},pc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=eh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new z,Po=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Io=class extends Gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vr,fo=new z,Mr=new z,br=new z,Er=new xt,po=new xt,Hd=new De,Oa=new z,mo=new z,Fa=new z,hd=new xt,Xl=new xt,ud=new xt,mc=class extends Ae{constructor(t=new Io){if(super(),this.isSprite=!0,this.type="Sprite",vr===void 0){vr=new ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new pc(e,5);vr.setIndex([0,1,2,0,2,3]),vr.setAttribute("position",new Po(i,3,0,!1)),vr.setAttribute("uv",new Po(i,2,3,!1))}this.geometry=vr,this.material=t,this.center=new xt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mr.setFromMatrixScale(this.matrixWorld),Hd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),br.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mr.multiplyScalar(-br.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ba(Oa.set(-.5,-.5,0),br,o,Mr,s,r),Ba(mo.set(.5,-.5,0),br,o,Mr,s,r),Ba(Fa.set(.5,.5,0),br,o,Mr,s,r),hd.set(0,0),Xl.set(1,0),ud.set(1,1);let a=t.ray.intersectTriangle(Oa,mo,Fa,!1,fo);if(a===null&&(Ba(mo.set(-.5,.5,0),br,o,Mr,s,r),Xl.set(0,1),a=t.ray.intersectTriangle(Oa,Fa,mo,!1,fo),a===null))return;let c=t.ray.origin.distanceTo(fo);c<t.near||c>t.far||e.push({distance:c,point:fo.clone(),uv:Us.getInterpolation(fo,Oa,mo,Fa,hd,Xl,ud,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ba(n,t,e,i,s,r){Er.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(po.x=r*Er.x-s*Er.y,po.y=s*Er.x+r*Er.y):po.copy(Er),n.copy(t),n.x+=po.x,n.y+=po.y,n.applyMatrix4(Hd)}var Lo=class extends Pe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new De,fd=new De,ka=[],dd=new Hi,Fv=new De,go=new It,xo=new Bs,en=class extends It{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lo(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Fv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sr),dd.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(dd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sr),xo.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(xo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(i),t.ray.intersectsSphere(xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),fd.multiplyMatrices(i,Sr),go.matrixWorld=fd,go.raycast(t,ka);for(let o=0,a=ka.length;o<a;o++){let c=ka[o];c.instanceId=r,c.object=this,e.push(c)}ka.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Lo(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ps=class extends Xn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new xt:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new z,s=[],r=[],o=[],a=new z,c=new De;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(cn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(cn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Do=class extends Yn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let i=e||new xt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},yh=class extends Do{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Jh(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Ha=new z,Yl=new Jh,ql=new Jh,Zl=new Jh,vh=class extends Yn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ha.subVectors(s[0],s[1]).add(s[0]),l=Ha);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ha.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ha),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Yl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),ql.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),Zl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Yl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ql.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Zl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Yl.calc(c),ql.calc(c),Zl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Bv(n,t){let e=1-n;return e*e*t}function kv(n,t){return 2*(1-n)*n*t}function Hv(n,t){return n*n*t}function bo(n,t,e,i){return Bv(n,t)+kv(n,e)+Hv(n,i)}function Gv(n,t){let e=1-n;return e*e*e*t}function Vv(n,t){let e=1-n;return 3*e*e*n*t}function Wv(n,t){return 3*(1-n)*n*n*t}function Xv(n,t){return n*n*n*t}function Eo(n,t,e,i,s){return Gv(n,t)+Vv(n,e)+Wv(n,i)+Xv(n,s)}var gc=class extends Yn{constructor(t=new xt,e=new xt,i=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Eo(t,s.x,r.x,o.x,a.x),Eo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mh=class extends Yn{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Eo(t,s.x,r.x,o.x,a.x),Eo(t,s.y,r.y,o.y,a.y),Eo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xc=class extends Yn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bh=class extends Yn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_c=class extends Yn{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(bo(t,s.x,r.x,o.x),bo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eh=class extends Yn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(bo(t,s.x,r.x,o.x),bo(t,s.y,r.y,o.y),bo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yc=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(pd(a,c.x,l.x,h.x,u.x),pd(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},Sh=Object.freeze({__proto__:null,ArcCurve:yh,CatmullRomCurve3:vh,CubicBezierCurve:gc,CubicBezierCurve3:Mh,EllipseCurve:Do,LineCurve:xc,LineCurve3:bh,QuadraticBezierCurve:_c,QuadraticBezierCurve3:Eh,SplineCurve:yc}),wh=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Sh[s.type]().fromJSON(s))}return this}},vc=class extends wh{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new xc(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new _c(this.currentPoint.clone(),new xt(t,e),new xt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new gc(this.currentPoint.clone(),new xt(t,e),new xt(i,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new yc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Do(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Mc=class n extends ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new z,h=new xt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class n extends ye{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=i/2,p=0;b(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function b(){let E=new z,C=new z,R=0,T=(e-t)/i;for(let O=0;O<=r;O++){let M=[],w=O/r,k=w*(e-t)+t;for(let q=0;q<=s;q++){let j=q/s,I=j*c+a,B=Math.sin(I),K=Math.cos(I);C.x=k*B,C.y=-w*i+m,C.z=k*K,u.push(C.x,C.y,C.z),E.set(B,T,K).normalize(),f.push(E.x,E.y,E.z),d.push(j,1-w),M.push(g++)}_.push(M)}for(let O=0;O<s;O++)for(let M=0;M<r;M++){let w=_[M][O],k=_[M+1][O],q=_[M+1][O+1],j=_[M][O+1];h.push(w,k,j),h.push(k,q,j),R+=6}l.addGroup(p,R,0),p+=R}function x(E){let C=g,R=new xt,T=new z,O=0,M=E===!0?t:e,w=E===!0?1:-1;for(let q=1;q<=s;q++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;let k=g;for(let q=0;q<=s;q++){let I=q/s*c+a,B=Math.cos(I),K=Math.sin(I);T.x=M*K,T.y=m*w,T.z=M*B,u.push(T.x,T.y,T.z),f.push(0,w,0),R.x=B*.5+.5,R.y=K*.5*w+.5,d.push(R.x,R.y),g++}for(let q=0;q<s;q++){let j=C+q,I=k+q;E===!0?h.push(I,I+1,j):h.push(I+1,I,j),O+=3}l.addGroup(p,O,E===!0?1:2),p+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ms=class n extends bn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Th=class n extends ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let x=new z,E=new z,C=new z;for(let R=0;R<e.length;R+=3)d(e[R+0],x),d(e[R+1],E),d(e[R+2],C),c(x,E,C,b)}function c(b,x,E,C){let R=C+1,T=[];for(let O=0;O<=R;O++){T[O]=[];let M=b.clone().lerp(E,O/R),w=x.clone().lerp(E,O/R),k=R-O;for(let q=0;q<=k;q++)q===0&&O===R?T[O][q]=M:T[O][q]=M.clone().lerp(w,q/k)}for(let O=0;O<R;O++)for(let M=0;M<2*(R-O)-1;M++){let w=Math.floor(M/2);M%2===0?(f(T[O][w+1]),f(T[O+1][w]),f(T[O][w])):(f(T[O][w+1]),f(T[O+1][w+1]),f(T[O+1][w]))}}function l(b){let x=new z;for(let E=0;E<r.length;E+=3)x.x=r[E+0],x.y=r[E+1],x.z=r[E+2],x.normalize().multiplyScalar(b),r[E+0]=x.x,r[E+1]=x.y,r[E+2]=x.z}function h(){let b=new z;for(let x=0;x<r.length;x+=3){b.x=r[x+0],b.y=r[x+1],b.z=r[x+2];let E=m(b)/2/Math.PI+.5,C=p(b)/Math.PI+.5;o.push(E,1-C)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let x=o[b+0],E=o[b+2],C=o[b+4],R=Math.max(x,E,C),T=Math.min(x,E,C);R>.9&&T<.1&&(x<.2&&(o[b+0]+=1),E<.2&&(o[b+2]+=1),C<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,x){let E=b*3;x.x=t[E+0],x.y=t[E+1],x.z=t[E+2]}function g(){let b=new z,x=new z,E=new z,C=new z,R=new xt,T=new xt,O=new xt;for(let M=0,w=0;M<r.length;M+=9,w+=6){b.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),E.set(r[M+6],r[M+7],r[M+8]),R.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),O.set(o[w+4],o[w+5]),C.copy(b).add(x).add(E).divideScalar(3);let k=m(C);_(R,w+0,b,k),_(T,w+2,x,k),_(O,w+4,E,k)}}function _(b,x,E,C){C<0&&b.x===1&&(o[x]=b.x-1),E.x===0&&E.z===0&&(o[x]=C/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var bi=class extends vc{constructor(t){super(t),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new vc().fromJSON(s))}return this}},Yv={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Gd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(i&&(r=Kv(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)u=n[g],f=n[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return No(r,o,e,a,c,d,0),o}};function Gd(n,t,e,i,s){let r,o;if(s===c1(n,t,e,i)>0)for(r=t;r<e;r+=i)o=md(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=md(r,n[r],n[r+1],o);return o&&Pc(o,o.next)&&(zo(o),o=o.next),o}function ks(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Pc(e,e.next)||Le(e.prev,e,e.next)===0)){if(zo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function No(n,t,e,i,s,r,o){if(!n)return;!o&&r&&n1(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Zv(n,i,s,r):qv(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),zo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Jv(ks(n),t,e),No(n,t,e,i,s,r,2)):o===2&&$v(n,t,e,i,s,r):No(ks(n),t,e,i,s,r,1);break}}}function qv(n){let t=n.prev,e=n,i=n.next;if(Le(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Ar(s,a,r,c,o,l,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Zv(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Le(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,_=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=Ah(d,g,t,e,i),b=Ah(_,m,t,e,i),x=n.prevZ,E=n.nextZ;for(;x&&x.z>=p&&E&&E.z<=b;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ar(a,h,c,u,l,f,x.x,x.y)&&Le(x.prev,x,x.next)>=0||(x=x.prevZ,E.x>=d&&E.x<=_&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Ar(a,h,c,u,l,f,E.x,E.y)&&Le(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ar(a,h,c,u,l,f,x.x,x.y)&&Le(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;E&&E.z<=b;){if(E.x>=d&&E.x<=_&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Ar(a,h,c,u,l,f,E.x,E.y)&&Le(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Jv(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Pc(s,r)&&Vd(s,i,i.next,r)&&Uo(s,r)&&Uo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),zo(i),zo(i.next),i=n=r),i=i.next}while(i!==n);return ks(i)}function $v(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&r1(o,a)){let c=Wd(o,a);o=ks(o,o.next),c=ks(c,c.next),No(o,t,e,i,s,r,0),No(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Kv(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Gd(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(s1(l));for(s.sort(jv),r=0;r<s.length;r++)e=Qv(s[r],e);return e}function jv(n,t){return n.x-t.x}function Qv(n,t){let e=t1(n,t);if(!e)return t;let i=Wd(e,n);return ks(i,i.next),ks(e,e.next)}function t1(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ar(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Uo(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&e1(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function e1(n,t){return Le(n.prev,n,t.prev)<0&&Le(t.next,n,n.next)<0}function n1(n,t,e,i){let s=n;do s.z===0&&(s.z=Ah(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,i1(s)}function i1(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Ah(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function s1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ar(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function r1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!o1(n,t)&&(Uo(n,t)&&Uo(t,n)&&a1(n,t)&&(Le(n.prev,n,t.prev)||Le(n,t.prev,t))||Pc(n,t)&&Le(n.prev,n,n.next)>0&&Le(t.prev,t,t.next)>0)}function Le(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Pc(n,t){return n.x===t.x&&n.y===t.y}function Vd(n,t,e,i){let s=Va(Le(n,t,e)),r=Va(Le(n,t,i)),o=Va(Le(e,i,n)),a=Va(Le(e,i,t));return!!(s!==r&&o!==a||s===0&&Ga(n,e,t)||r===0&&Ga(n,i,t)||o===0&&Ga(e,n,i)||a===0&&Ga(e,t,i))}function Ga(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Va(n){return n>0?1:n<0?-1:0}function o1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Vd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Uo(n,t){return Le(n.prev,n,n.next)<0?Le(n,t,n.next)>=0&&Le(n,n.prev,t)>=0:Le(n,t,n.prev)<0||Le(n,n.next,t)<0}function a1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Wd(n,t){let e=new Rh(n.i,n.x,n.y),i=new Rh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function md(n,t,e,i){let s=new Rh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function zo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Rh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function c1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ls=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];gd(t),xd(i,t);let o=t.length;e.forEach(gd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,xd(i,e[c]);let a=Yv.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function gd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function xd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var gs=class n extends ye{constructor(t=new bi([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:l1,x,E=!1,C,R,T,O;p&&(x=p.getSpacedPoints(h),E=!0,f=!1,C=p.computeFrenetFrames(h,!1),R=new z,T=new z,O=new z),f||(m=0,d=0,g=0,_=0);let M=a.extractPoints(l),w=M.shape,k=M.holes;if(!ls.isClockWise(w)){w=w.reverse();for(let P=0,Q=k.length;P<Q;P++){let J=k[P];ls.isClockWise(J)&&(k[P]=J.reverse())}}let j=ls.triangulateShape(w,k),I=w;for(let P=0,Q=k.length;P<Q;P++){let J=k[P];w=w.concat(J)}function B(P,Q,J){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(Q,J)}let K=w.length,ot=j.length;function ct(P,Q,J){let $,Z,_t,at=P.x-Q.x,S=P.y-Q.y,v=J.x-P.x,H=J.y-P.y,it=at*at+S*S,st=at*H-S*v;if(Math.abs(st)>Number.EPSILON){let W=Math.sqrt(it),pt=Math.sqrt(v*v+H*H),ht=Q.x-S/W,mt=Q.y+at/W,Ct=J.x-H/pt,Dt=J.y+v/pt,lt=((Ct-ht)*H-(Dt-mt)*v)/(at*H-S*v);$=ht+at*lt-P.x,Z=mt+S*lt-P.y;let ie=$*$+Z*Z;if(ie<=2)return new xt($,Z);_t=Math.sqrt(ie/2)}else{let W=!1;at>Number.EPSILON?v>Number.EPSILON&&(W=!0):at<-Number.EPSILON?v<-Number.EPSILON&&(W=!0):Math.sign(S)===Math.sign(H)&&(W=!0),W?($=-S,Z=at,_t=Math.sqrt(it)):($=at,Z=S,_t=Math.sqrt(it/2))}return new xt($/_t,Z/_t)}let rt=[];for(let P=0,Q=I.length,J=Q-1,$=P+1;P<Q;P++,J++,$++)J===Q&&(J=0),$===Q&&($=0),rt[P]=ct(I[P],I[J],I[$]);let nt=[],dt,yt=rt.concat();for(let P=0,Q=k.length;P<Q;P++){let J=k[P];dt=[];for(let $=0,Z=J.length,_t=Z-1,at=$+1;$<Z;$++,_t++,at++)_t===Z&&(_t=0),at===Z&&(at=0),dt[$]=ct(J[$],J[_t],J[at]);nt.push(dt),yt=yt.concat(dt)}for(let P=0;P<m;P++){let Q=P/m,J=d*Math.cos(Q*Math.PI/2),$=g*Math.sin(Q*Math.PI/2)+_;for(let Z=0,_t=I.length;Z<_t;Z++){let at=B(I[Z],rt[Z],$);Rt(at.x,at.y,-J)}for(let Z=0,_t=k.length;Z<_t;Z++){let at=k[Z];dt=nt[Z];for(let S=0,v=at.length;S<v;S++){let H=B(at[S],dt[S],$);Rt(H.x,H.y,-J)}}}let tt=g+_;for(let P=0;P<K;P++){let Q=f?B(w[P],yt[P],tt):w[P];E?(T.copy(C.normals[0]).multiplyScalar(Q.x),R.copy(C.binormals[0]).multiplyScalar(Q.y),O.copy(x[0]).add(T).add(R),Rt(O.x,O.y,O.z)):Rt(Q.x,Q.y,0)}for(let P=1;P<=h;P++)for(let Q=0;Q<K;Q++){let J=f?B(w[Q],yt[Q],tt):w[Q];E?(T.copy(C.normals[P]).multiplyScalar(J.x),R.copy(C.binormals[P]).multiplyScalar(J.y),O.copy(x[P]).add(T).add(R),Rt(O.x,O.y,O.z)):Rt(J.x,J.y,u/h*P)}for(let P=m-1;P>=0;P--){let Q=P/m,J=d*Math.cos(Q*Math.PI/2),$=g*Math.sin(Q*Math.PI/2)+_;for(let Z=0,_t=I.length;Z<_t;Z++){let at=B(I[Z],rt[Z],$);Rt(at.x,at.y,u+J)}for(let Z=0,_t=k.length;Z<_t;Z++){let at=k[Z];dt=nt[Z];for(let S=0,v=at.length;S<v;S++){let H=B(at[S],dt[S],$);E?Rt(H.x,H.y+x[h-1].y,x[h-1].x+J):Rt(H.x,H.y,u+J)}}}ut(),Tt();function ut(){let P=s.length/3;if(f){let Q=0,J=K*Q;for(let $=0;$<ot;$++){let Z=j[$];kt(Z[2]+J,Z[1]+J,Z[0]+J)}Q=h+m*2,J=K*Q;for(let $=0;$<ot;$++){let Z=j[$];kt(Z[0]+J,Z[1]+J,Z[2]+J)}}else{for(let Q=0;Q<ot;Q++){let J=j[Q];kt(J[2],J[1],J[0])}for(let Q=0;Q<ot;Q++){let J=j[Q];kt(J[0]+K*h,J[1]+K*h,J[2]+K*h)}}i.addGroup(P,s.length/3-P,0)}function Tt(){let P=s.length/3,Q=0;Nt(I,Q),Q+=I.length;for(let J=0,$=k.length;J<$;J++){let Z=k[J];Nt(Z,Q),Q+=Z.length}i.addGroup(P,s.length/3-P,1)}function Nt(P,Q){let J=P.length;for(;--J>=0;){let $=J,Z=J-1;Z<0&&(Z=P.length-1);for(let _t=0,at=h+m*2;_t<at;_t++){let S=K*_t,v=K*(_t+1),H=Q+$+S,it=Q+Z+S,st=Q+Z+v,W=Q+$+v;Jt(H,it,st,W)}}}function Rt(P,Q,J){c.push(P),c.push(Q),c.push(J)}function kt(P,Q,J){U(P),U(Q),U(J);let $=s.length/3,Z=b.generateTopUV(i,s,$-3,$-2,$-1);ft(Z[0]),ft(Z[1]),ft(Z[2])}function Jt(P,Q,J,$){U(P),U(Q),U($),U(Q),U(J),U($);let Z=s.length/3,_t=b.generateSideWallUV(i,s,Z-6,Z-3,Z-2,Z-1);ft(_t[0]),ft(_t[1]),ft(_t[3]),ft(_t[1]),ft(_t[2]),ft(_t[3])}function U(P){s.push(c[P*3+0]),s.push(c[P*3+1]),s.push(c[P*3+2])}function ft(P){r.push(P.x),r.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return h1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sh[s.type]().fromJSON(s)),new n(i,t.options)}},l1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new xt(r,o),new xt(a,c),new xt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new xt(o,1-c),new xt(l,1-u),new xt(f,1-g),new xt(_,1-p)]:[new xt(a,1-c),new xt(h,1-u),new xt(d,1-g),new xt(m,1-p)]}};function h1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Wi=class n extends Th{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Hs=class n extends ye{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new z,g=new xt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){let m=_*(i+1);for(let p=0;p<i;p++){let b=p+m,x=b,E=b+i+1,C=b+i+2,R=b+1;a.push(x,E,R),a.push(E,C,R)}}this.setIndex(a),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},zr=class n extends ye{constructor(t=new bi([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;ls.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];ls.isClockWise(b)===!0&&(g[m]=b.reverse())}let _=ls.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];d=d.concat(b)}for(let m=0,p=d.length;m<p;m++){let b=d[m];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,p=_.length;m<p;m++){let b=_[m],x=b[0]+u,E=b[1]+u,C=b[2]+u;i.push(x,E,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return u1(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function u1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Nn=class n extends ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new z,f=new z,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let b=[],x=p/i,E=0;p===0&&o===0?E=.5/e:p===i&&c===Math.PI&&(E=-.5/e);for(let C=0;C<=e;C++){let R=C/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(R+E,1-x),b.push(l++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){let x=h[p][b+1],E=h[p][b],C=h[p+1][b],R=h[p+1][b+1];(p!==0||o>0)&&d.push(x,E,R),(p!==i-1||c<Math.PI)&&d.push(E,C,R)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var An=class extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ve=class extends Gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Wa(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function f1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Or=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ch=class extends Or{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mf,endingEnd:Mf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bf:r=t,a=2*e-i;break;case Ef:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case bf:o=t,c=2*i-e;break;case Ef:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,b=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*_+.5*g,E=d*m-d*_;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+b*o[l+C]+x*o[c+C]+E*o[u+C];return r}},Ph=class extends Or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Ih=class extends Or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ai=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wa(e,this.TimeBufferType),this.values=Wa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Wa(t.times,Array),values:Wa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ch(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qa:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case bl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qa;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return bl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&f1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===bl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Za;var Gs=class extends ai{};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=qa;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Lh=class extends ai{};Lh.prototype.ValueTypeName="color";var Dh=class extends ai{};Dh.prototype.ValueTypeName="number";var Nh=class extends Or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ds.slerpFlat(r,0,o,l-a,o,l,c);return r}},Oo=class extends ai{InterpolantFactoryMethodLinear(t){return new Nh(this.times,this.values,this.getValueSize(),t)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.DefaultInterpolation=Za;Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends ai{};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=qa;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uh=class extends ai{};Uh.prototype.ValueTypeName="vector";var zh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},d1=new zh,Oh=class{constructor(t){this.manager=t!==void 0?t:d1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Oh.DEFAULT_MATERIAL_NAME="__DEFAULT";var bc=class extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Ec=class extends bc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Jl=new De,_d=new z,yd=new z,Fh=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ro,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;_d.setFromMatrixPosition(t.matrixWorld),e.position.copy(_d),yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yd),e.updateMatrixWorld(),Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Bh=class extends Fh{constructor(){super(new lc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sc=class extends bc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wc=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=vd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function vd(){return(typeof performance>"u"?Date:performance).now()}var $h="\\[\\]\\.:\\/",p1=new RegExp("["+$h+"]","g"),Kh="[^"+$h+"]",m1="[^"+$h.replace("\\.","")+"]",g1=/((?:WC+[\/:])*)/.source.replace("WC",Kh),x1=/(WCOD+)?/.source.replace("WCOD",m1),_1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),y1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),v1=new RegExp("^"+g1+x1+_1+y1+"$"),M1=["material","materials","bones","map"],kh=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(p1,"")}static parseTrackName(t){let e=v1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);M1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=kh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mM=new Float32Array(1);var Fr=class{constructor(t,e,i=0,s=1/0){this.ray=new sc(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return Hh(t,this,i,e),i.sort(Md),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Hh(t[s],this,i,e);return i.sort(Md),i}};function Md(n,t){return n.distance-t.distance}function Hh(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Hh(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gh);var At={x0:-13,x1:13,z0:-3,z1:3};function Ee(n,t=.05){let e=n.map(f=>({x:f[0],z:f[1],y:f[2]??0})),i=[],s=(f,d,g,_,m,p)=>{let b=m*m,x=b*m;return .5*(2*d[p]+(-f[p]+g[p])*m+(2*f[p]-5*d[p]+4*g[p]-_[p])*b+(-f[p]+3*d[p]-3*g[p]+_[p])*x)};for(let f=0;f<e.length-1;f++){let d=e[Math.max(0,f-1)],g=e[f],_=e[f+1],m=e[Math.min(e.length-1,f+2)],p=Math.max(2,Math.ceil(Math.hypot(_.x-g.x,_.z-g.z)/t));for(let b=0;b<p;b++){let x=b/p;i.push({x:s(d,g,_,m,x,"x"),z:s(d,g,_,m,x,"z"),y:s(d,g,_,m,x,"y")})}}i.push({...e[e.length-1]});let r=[0];for(let f=1;f<i.length;f++)r.push(r[f-1]+Math.hypot(i[f].x-i[f-1].x,i[f].z-i[f-1].z));let o=r[r.length-1],a=f=>{f=Math.max(0,Math.min(o,f));let d=0,g=r.length-1;for(;g-d>1;){let C=d+g>>1;r[C]<=f?d=C:g=C}let _=i[d],m=i[g],p=(f-r[d])/(r[g]-r[d]||1),b=m.x-_.x,x=m.z-_.z,E=Math.hypot(b,x)||1;return{x:_.x+b*p,y:_.y+(m.y-_.y)*p,z:_.z+x*p,hx:b/E,hz:x/E}},c=[];for(let f=0;f<i.length-1;f+=16){let d=Math.min(i.length-1,f+16),g=1/0,_=-1/0,m=1/0,p=-1/0;for(let b=f;b<=d;b++)g=Math.min(g,i[b].x),_=Math.max(_,i[b].x),m=Math.min(m,i[b].z),p=Math.max(p,i[b].z);c.push({i:f,e:d,x0:g,x1:_,z0:m,z1:p})}return{len:o,at:a,near:(f,d)=>{let g=1/0,_=0;for(let m of c){let p=Math.max(m.x0-f,0,f-m.x1),b=Math.max(m.z0-d,0,d-m.z1);if(!(p*p+b*b>=g*g))for(let x=m.i;x<m.e;x++){let E=i[x],C=i[x+1],R=C.x-E.x,T=C.z-E.z,O=R*R+T*T||1,M=Math.max(0,Math.min(1,((f-E.x)*R+(d-E.z)*T)/O)),w=f-E.x-R*M,k=d-E.z-T*M,q=Math.sqrt(w*w+k*k);q<g&&(g=q,_=r[x]+(r[x+1]-r[x])*M)}}return{d:g,s:_}},shifted:f=>{let d=[],g=Math.max(2,Math.ceil(o/.25));for(let _=0;_<=g;_++){let m=a(o*_/g);d.push([m.x-m.hz*f,m.z+m.hx*f,m.y])}return Ee(d,t)},reversed:()=>Ee(n.slice().reverse(),t),samples:i}}var Xi={x:2,z:-3.6},Fo={x:5.6,z:3.6},jh=Math.hypot(Fo.x-Xi.x,Fo.z-Xi.z),Bt={back:Xi,front:Fo,len:jh,ux:(Fo.x-Xi.x)/jh,uz:(Fo.z-Xi.z)/jh,lane:.3,median:.3,shoulder:.15,lanes:3};Bt.nx=-Bt.uz;Bt.nz=Bt.ux;Bt.half=Bt.median/2+Bt.lanes*Bt.lane+Bt.shoulder;var Ws=(n,t)=>n*(Bt.median/2+Bt.lane*(t+.5)),hi=(n,t)=>({x:Xi.x+Bt.ux*n+Bt.nx*t,z:Xi.z+Bt.uz*n+Bt.nz*t}),Jn=(n,t)=>{let e=n-Xi.x,i=t-Xi.z;return{t:e*Bt.ux+i*Bt.uz,off:e*Bt.nx+i*Bt.nz}},Me=-5.3,Fe=13.4,Bo=3,b1=.42,Xd=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},ui=n=>-b1*(Xd(Me+Bo,Me,n)+Xd(Fe-Bo,Fe,n)),Yd=(n,t)=>{let e=t[0]-n[0],i=t[1]-n[1],s=Math.hypot(e,i);return[e/s,i/s]},ko=(n,t,e)=>[n[0]+t[0]*e,n[1]+t[1]*e],nn={W:{at:[-16.6,-2.1],node:[-20,-3.4],twoWay:!0},N:{at:[-2,-5.9],node:[-4,-10],twoWay:!0},NE:{at:[3.45,-7.95],node:[4,-10],out:!0},SW:{at:[2,8.6],node:[2,10],out:!0},SE:{at:[12.6,8.4],node:[14,10],in:!0}};for(let n of Object.values(nn))n.u=n.out?Yd(n.at,n.node):Yd(n.node,n.at);var nu=2.75,En=(n,t)=>{let e=hi(n,t);return[e.x,e.z]},tu=nn.N.u,E1=[-tu[1],tu[0]],xs=Ee([ko(nn.N.at,E1,.14),[-1.35,-4.75],[-.6,-3.7],[-.15,-3],[.55,-2.35],En(1.35,1.45),En(1.95,1.25),En(2.4,1.05),En(nu,Ws(1,2))]),Ho=.32,fi=Ee([nn.W.at,ko(nn.W.at,nn.W.u,.8),[-14.6,-1.85],[-13.7,-1.95],[-11,-2.2],[-8,-2.45],[-5,-2.5],[-2.8,-2.55],[-1.75,-2.85],[-1.4,-3.7],ko(nn.N.at,tu,.9),nn.N.at]),Go=.56,iu=-.6,su=8,ru=8.1,Gr=Ee([En(iu,Ws(-1,2)),[2.42,-5.05],[2.45,-5.6],[2.65,-6.2],[2.95,-6.85],ko(nn.NE.at,nn.NE.u,-.6),nn.NE.at]),Vr=Ee([En(su,Ws(1,2)),En(8.5,1),En(9,1.25),En(9.6,1.7),[4.05,6.45],[3.2,7],[2.5,7.55],[2.15,8.05],nn.SW.at]),Wr=Ee([nn.SE.at,ko(nn.SE.at,nn.SE.u,.9),[10.2,6.25],En(10.05,-1.7),En(9.6,-1.5),En(9.15,-1.28),En(8.75,-1.08),En(8.4,-.95),En(ru,Ws(-1,2))]),Ne=.62,eu=[-22.2,3.6],le=Ee([[...eu,.05],[-20.8,3.6,.05],[-19.4,3.35,.05],[-17.8,2.5,.05],[-16.2,1.75,.05],[-14.6,1.45,.05],[-13,1.45,.05],[-10,1.3,.06],[-7,1.05,.1],[-4.5,.7,.24],[-2,.38,.48],[.2,.24,Ne],[3,.2,Ne],[6,.2,Ne],[9,.12,Ne],[11.5,.02,Ne],[13,-.04,Ne],[15.5,-.14,Ne],[17.8,-.6,Ne],[20.2,-1.7,Ne],[22.6,-3.4,Ne],[24.4,-5.6,Ne],[25.6,-8.2,Ne],[26.3,-11,Ne],[26.7,-13.6,Ne],[27,-16,Ne],[27.3,-18.5,Ne],[27.6,-21.5,Ne]],.05),de=(()=>{let n=le.len;for(;le.at(n).z<-13.6;)n-=.02;let t=le.at(n);return{s:n,x:t.x,z:t.z,hx:t.hx,hz:t.hz}})(),li=Ee([[...eu],[-23.6,3.4],[-25,3],[-26.6,2.72],[-28.3,3.3],[-29.4,4.6],[-29.4,6.6],[-28.3,8],[-26.6,8.5],[-24.9,8],[-23.85,6.7],[-23.6,5.3],[-23.4,4.45],[-22.95,3.92],[...eu]].map(([n,t])=>[n,t,.05]),.05),$n=(()=>{let n=[],t=(r,o,a)=>{let c=Math.ceil(Math.abs(a-o)/.2);for(let l=0;l<=c;l++){let h=r.at(o+(a-o)*l/c),u=n[n.length-1];(!u||Math.hypot(u[0]-h.x,u[1]-h.z)>.05)&&n.push([h.x,h.z,h.y])}};t(le,le.len,0),t(li,0,li.len-.8);{let r=li.at(li.len-.8),o=le.at(.8),a=Math.hypot(o.x-r.x,o.z-r.z)/3;for(let c=1;c<8;c++){let l=c/8,h=1-l,u=(f,d,g,_)=>h*h*h*f+3*h*h*l*d+3*h*l*l*g+l*l*l*_;n.push([u(r.x,r.x+r.hx*a,o.x-o.hx*a,o.x),u(r.z,r.z+r.hz*a,o.z-o.hz*a,o.z),.05])}}t(le,.8,le.len);let e=Ee(n,.05),i=0;for(;e.at(i).z<de.z;)i+=.02;let s=e.len;for(;e.at(s).z<de.z;)s-=.02;return Object.assign(e,{out:i,in:s})})(),Vo=(()=>{let n=null,t=null;for(let e=0;e<=le.len;e+=.02){let i=le.at(e),s=Math.abs(Jn(i.x,i.z).off);i.x<-13||i.x>13||s<Bt.half+.35&&(n===null&&(n=e),t=e)}return{s0:n,s1:t}})(),S1=[[-18.7,.1],[-16.8,.05],[-15,-.05],[-13,-.3],[-11.2,-.75],[-9.3,-.95],[-7.4,-.75],[-5.9,-.25],[-4.9,.25]],_s=-.03,fn=-3.2,Kn=-14.1,Yi=3.7;function jn(n){if(n>fn)return 99;if(n<At.x0)return 1.95+.06*(n-At.x0);let t=(n-At.x0)/(fn-At.x0);return 1.95+.25*t+Math.pow(t,4)*1.2}var Xs=Ee([[8.2,3.3],[8.9,2.4],[9.6,1.65],[10.3,1.05],[10.75,.72]]),ci={x:-8.3,z:-.85,rx:4.9,rz:2.15,h:.78},Zn=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)};function Hr(n,t){let e=Math.hypot((n-ci.x)/ci.rx,(t-ci.z)/ci.rz);return ci.h*(1-Zn(.15,1,e))+.06*Math.sin(n*2.1+t*3.3)*(1-Zn(.5,1,e))}function ou(n,t){let e=Jn(n,t),i=1-Zn(Bt.half,Bt.half+.25,Math.abs(e.off));return n>-1.5&&n<3.5&&t<-.4&&(i=Math.max(i,1-Zn(Ho/2+.02,Ho/2+.25,xs.near(n,t).d))),t<-1.5&&(i=Math.max(i,1-Zn(Go/2+.02,Go/2+.25,fi.near(n,t).d))),i}function Un(n,t){let e=Jn(n,t),i=Hr(n,t);if(i=Math.max(i,.48*Zn(Bt.half+.15,Bt.half+1.4,-e.off)*Zn(-3.2,-1.5,t)*1),t>-1.6&&t<2.2){let r=le.near(n,t),a=le.at(r.s).y-.05;a>.02&&(i=Math.max(i,a*(1-Zn(.16,.16+.45+a*.6,r.d))))}if(n<-3.5&&t>-2.2&&t<1){let r=sn.near(n,t);if(r.d<.5){let o=1-Zn(.12,.45,r.d);i=i*(1-o)+(sn.at(r.s).y-.04)*o}}i*=1-ou(n,t);let s=jn(n);if(t>s-.35&&(i=Math.min(i,-.11*Zn(s-.35,s+.05,t))),n>7.5&&t>.4){let r=Xs.near(n,t);i=i-(i+.02)*(1-Zn(.12,.55,r.d))+.025*Math.sin(n*23)*Math.sin(t*19)*(1-Zn(.1,.5,r.d))}return i}var sn=(()=>{let n=Ee(S1),t=Math.ceil(n.len/.3),e=[];for(let i=0;i<=t;i++){let s=n.at(n.len*i/t);e.push([s.x,s.z,Math.max(0,Hr(s.x,s.z))+.04])}return Ee(e)})(),au={x0:-12,x1:-5.3},qd=n=>(jn(n)+At.z1)/2+.05;function Xe(n=7){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Qh(n,t,e=.2){return!(n<At.x0+e+.05||n>At.x1-e-.05||t<At.z0+e+.05||t>At.z1-e-.05||Math.abs(Jn(n,t).off)<Bt.half+e+.2||xs.near(n,t).d<Ho/2+e+.2||fi.near(n,t).d<Go/2+e+.2||le.near(n,t).d<.3+e||sn.near(n,t).d<.22+e||t>jn(n)-.25-e||n>7.5&&Xs.near(n,t).d<.4+e)}function Zd(){let n=Xe(1833),t=[],e=[],i=[],s=(o,a,c,l)=>o.every(h=>Math.hypot(h.x-a,h.z-c)>l+h.r),r=[[-11.5,-2.3,1.3,5],[-5,-1.8,1.2,4],[-2.4,-1.4,1,4],[-.9,1.6,1.4,6],[1.2,2.3,.9,4],[-4.2,2,1,3],[8.8,-1.8,1.4,6],[11.6,-1.8,1,5],[11.8,1.9,1,5],[8.3,1.1,.7,3],[-12.4,.9,.6,2],[-7,.55,.9,3],[.3,-2.4,.8,3]];for(let[o,a,c,l]of r)for(let h=0,u=0;h<l&&u<80;u++){let f=o+(n()*2-1)*c,d=a+(n()*2-1)*c*.7,g=.13+n()*.12;!Qh(f,d,g)||!s(t,f,d,g*.9)||(t.push({x:f,z:d,r:g,kind:f>10&&d<0&&n()<.6?"pine":"round",shade:n()}),h++)}for(let o=0;e.length<220&&o<6e3;o++){let a=At.x0+n()*26,c=At.z0+n()*6,l=.05+n()*.06,h=Math.abs(Jn(a,c).off)-Bt.half,u=le.near(a,c).d,f=h<.9?.75:u<.8?.45:Hr(a,c)>.05?.06:.12;n()>f||!Qh(a,c,l)||!s(t,a,c,l)||!s(e,a,c,l*.6)||e.push({x:a,z:c,r:l,white:n()<.12})}for(let o=0;i.length<150&&o<5e3;o++){let a=ci.x+(n()*2-1)*ci.rx,c=ci.z+(n()*2-1)*ci.rz,l=.035+n()*.05;if(Hr(a,c)<.06||!Qh(a,c,l))continue;let h=Math.abs(c-ci.z-.42*(a-ci.x)-.85)<.18;!h&&n()>.35||i.push({x:a,z:c,r:h?l*1.3:l})}return{trees:t,bushes:e,shrubs:i}}var ys=Xe(77),Qd=Bt.len,w1=fi.shifted(.14),T1=fi.reversed().shifted(.14),A1=[{kind:"taxi",len:.3},{kind:"car",color:14168106,len:.3},{kind:"car",color:3105488,len:.3},{kind:"car",color:3050314,len:.3},{kind:"taxi",len:.3},{kind:"semi",len:.78},{kind:"car",color:15658730,len:.3},{kind:"dump",len:.46},{kind:"car",color:10134445,len:.3},{kind:"van",color:15921902,len:.38},{kind:"car",color:3105488,len:.3},{kind:"car",color:14168106,len:.3},{kind:"taxi",len:.3},{kind:"car",color:1844531,len:.3},{kind:"car",color:3050314,len:.3},{kind:"semi",len:.78,color:3105488},{kind:"car",color:14715422,len:.3},{kind:"car",color:8007584,len:.3},{kind:"van",color:14168106,len:.38},{kind:"car",color:15658730,len:.3},{kind:"car",color:4175817,len:.3},{kind:"car",color:13193098,len:.3},{kind:"car",color:10208573,len:.3},{kind:"car",color:7031343,len:.3},{kind:"taxi",len:.3},{kind:"car",color:14168106,len:.3},{kind:"van",color:3105488,len:.38},{kind:"van",color:15658730,len:.38},{kind:"car",color:1844531,len:.3},{kind:"car",color:10134445,len:.3},{kind:"semi",len:.78,color:3050314},{kind:"car",color:14715422,len:.3},{kind:"taxi",len:.3},{kind:"car",color:3050314,len:.3}],R1=28,Ic=.16,Lc={ramp:xs,back1:w1,back2:T1,offN:Gr,offS:Vr,onS:Wr},Jd={back1:"N",back2:"W",offN:"NE",offS:"SW"},$d={ramp:{side:1,t:nu},onS:{side:-1,t:ru}},Kd={offN:{side:-1,t:iu},offS:{side:1,t:su}},Xr=n=>n.road==="fw"?n.side>0?n.t:Qd-n.t:n.s,Dc=n=>n.road==="fw"?`fw${n.side}${n.lane}`:n.road,jd=n=>n==="taxi"?"car":n,Nc=class{constructor(){this.cars=A1.map((t,e)=>({id:e,...t,cls:jd(t.kind),look:0,city:null,road:null,active:!1,stopped:!1,speed:0,want:0,boost:0,off:0,offTo:0,t:0,s:0,side:1,lane:0})),this.link=null;for(let t of this.cars)this.enter(t,!0);for(let t=0;t<60*40;t++)this.step(1/60)}get activeCount(){let t=0;for(let e of this.cars)e.active&&t++;return t}enter(t,e=!1){if(t.active=!1,this.activeCount>=R1)return;t.road="fw",t.boost=0,t.stopped=!1,t.city=null,t.want=(t.kind==="semi"||t.kind==="dump"?.95:1.15)+ys()*.35,t.side=ys()<.5?1:-1,t.lane=t.kind==="semi"||t.kind==="dump"?2-Math.floor(ys()*2):Math.floor(ys()*3),t.off=t.offTo=Ws(t.side,t.lane);let i=e?Me+ys()*(Fe-Me):Me-.6;t.t=t.side>0?i:Me+Fe-i,t.active=this.cars.every(s=>s===t||!s.active||Dc(s)!==Dc(t)||Math.abs(Xr(s)-Xr(t))>(s.len+t.len)/2+Ic*2),t.speed=t.active?t.want*.8:0}leave(t){t.city&&this.link&&this.link.release(t.city),t.city=null,t.active=!1,t.stopped=!1}roomAt(t,e){for(let i of this.cars)if(i.active&&t.includes(i.road)&&i.s-(i.len+e)/2<Ic*1.5)return!1;return!0}spare(t){return this.cars.find(e=>!e.active&&e.cls===t)}canArrive(t,e,i){return!!this.spare(e)&&this.roomAt(t,i)}arrive(t,e){let i=this.spare(jd(e.kind));return!i||!this.roomAt(t==="ramp"||t==="back2"?["ramp","back2"]:[t],i.len)?null:(Object.assign(i,{road:t,s:0,active:!0,stopped:!1,boost:0,kind:e.kind,color:e.kind==="taxi"?15908888:e.color,city:e.city}),i.look++,i.want=(1.15+ys()*.35)*.75,i.speed=Math.min(i.want,e.speed??i.want),i)}gapAhead(t){let e=1/0,i=Dc(t),s=Xr(t);for(let o of this.cars){if(o===t||!o.active)continue;if(Dc(o)===i||t.road==="fw"&&o.road==="fw"&&o.side===t.side&&o.lane!==t.lane&&Math.abs(o.off-t.off)<Bt.lane*.6){let l=Xr(o)-s-(o.len+t.len)/2;Xr(o)>s&&l<e&&(e=l)}let a=$d[t.road];if(a&&o.road==="fw"&&o.side===a.side&&o.lane===2){let l=Lc[t.road].len-t.s,h=(a.side>0?a.t-o.t:o.t-a.t)-l;Math.abs(h)<(o.len+t.len)/2+.3&&l<1.2&&(e=Math.min(e,l-.05))}let c=Kd[o.road];if(c&&t.road==="fw"&&t.side===c.side&&t.lane===2&&o.s<1.2){let l=(c.side>0?c.t:Qd-c.t)+o.s-Xr(t)-(o.len+t.len)/2;l>-.05&&l<e&&(e=l)}}let r=Jd[t.road];return r&&!(this.link&&this.link.canGive(r,t))&&(e=Math.min(e,Lc[t.road].len-t.s-t.len/2-.02)),e}step(t){for(let e of this.cars){if(!e.active){ys()<t*(e.cls==="van"?.3:2)&&this.enter(e);continue}e.boost=Math.max(0,e.boost-t);let i=e.want*(e.boost>0?1.5:1),s=this.gapAhead(e),r=Math.max(0,(s-Ic)*2.2),o=e.stopped?0:Math.min(i,r);e.speed+=Math.max(-4*t,Math.min(1.2*t,o-e.speed)),s<Ic*.5&&(e.speed=Math.min(e.speed,o));let a=e.speed*t;if(e.road==="fw"){let c=e.t;if(e.t+=e.side*a,e.off+=Math.max(-.5*t,Math.min(.5*t,e.offTo-e.off)),e.t>Fe+.6||e.t<Me-.6){this.leave(e);continue}for(let[l,h]of Object.entries(Kd))e.side!==h.side||e.lane!==2||e.cls==="semi"||e.cls==="dump"||(c-h.t)*(e.t-h.t)>0||e.t===h.t||ys()>(e.city?.75:.35)||!this.link||(e.city||(e.city=this.link.claim(e)),e.city&&(e.road=l,e.s=Math.abs(e.t-h.t),e.want*=.8))}else{e.s+=a;let c=Lc[e.road];if(e.s>=c.len){let l=$d[e.road],h=Jd[e.road];l?(e.road="fw",e.side=l.side,e.lane=2,e.t=l.t+l.side*(e.s-c.len),e.off=e.offTo=Ws(l.side,2),e.want/=.75):h&&this.link&&this.link.give(h,e)?(e.city=null,e.active=!1,e.stopped=!1):(e.s=c.len,e.speed=0)}}}}where(t){if(t.road==="fw"){let i=hi(t.t,t.off),s=Math.max(-.35,Math.min(.35,(t.offTo-t.off)*2)),r=Bt.ux*t.side+Bt.nx*s,o=Bt.uz*t.side+Bt.nz*s,a=Math.hypot(r,o),c=ui(t.t),l=Math.atan2((ui(t.t+.1*t.side)-c)/.1,1);return{x:i.x,y:c,z:i.z,hx:r/a,hz:o/a,pitch:l}}let e=Lc[t.road].at(t.s);return{x:e.x,y:0,z:e.z,hx:e.hx,hz:e.hz,pitch:0}}hidden(t){return t.road==="fw"&&(t.t<Me||t.t>Fe)}toggle(t){return t.stopped=!t.stopped,t.stopped}},cu=.035;function tp(n){let t=0;return n.map(e=>{let i=t+e.len/2;return t+=e.len+cu,{...e,at:i}})}var C1=[{kind:"loco",color:2908080,len:.62},{kind:"loco",color:9213084,len:.62},{kind:"loco",color:2908080,len:.62},{kind:"box",color:15328988,len:.55},{kind:"box",color:12172479,len:.55},{kind:"well",color:2908080,len:.6},{kind:"well",color:2908080,len:.6},{kind:"box",color:9062959,len:.55},{kind:"flat",color:5922662,len:.55},{kind:"box",color:15328988,len:.55},{kind:"well",color:8358032,len:.6}],Xo={x:-20,z:3.6},lu=(()=>{let n=[],t=!1;for(let e=0;e<$n.len;e+=.02){let i=$n.at(e),s=Math.abs(i.x-Xo.x)<.02&&Math.abs(i.z-Xo.z)<.6;s&&!t&&n.push(e),t=s}return n})(),Uc=class{constructor(){this.base=.8,this.speed=this.base,this.boost=0,this.wait=0,this.dir=1,this.stopped=!1,this.laps=0,this.cars=tp(C1.map(t=>({...t,facing:1}))),this.length=this.cars[this.cars.length-1].at+this.cars[this.cars.length-1].len/2,this.placeAt(-4)}placeAt(t){let e=$n.out;for(;$n.at(e).x>t&&e<$n.len/2;)e+=.05;this.head=e,this.wait=0}get tail(){return this.head-this.length}pace(){let t=$n.at(this.head-this.length/2).x;return t>At.x1+1||t<At.x0-1?1.6:1}step(t){if(this.boost=Math.max(0,this.boost-t),this.wait>0&&!this.stopped){this.wait-=t,this.wait<=0&&this.turn();return}let e=this.stopped?0:this.base*this.pace()*(this.boost>0?2.4:1);this.speed+=Math.max(-.8*t,Math.min(.9*t,e-this.speed)),this.head+=this.speed*t,this.tail>$n.in+.3&&(this.wait=3)}turn(){this.head=$n.out-.2,this.speed=this.base,this.laps++}toggle(){return this.stopped=!this.stopped,!this.stopped&&this.wait>0&&(this.wait=Math.min(this.wait,.4)),this.stopped}get crossing(){return lu.some(t=>this.head>t-2.6&&this.tail<t+.45)}hidden(t){return t.s<$n.out||t.s>$n.in}places(){return np($n,this.cars,this.head)}},ep=[{kind:"steam",color:2764080,len:.5},{kind:"coach",color:9344923,len:.56},{kind:"coach",color:9344923,len:.56},{kind:"coach",color:9344923,len:.56},{kind:"coach",color:9344923,len:.56}],P1=ep.reduce((n,t)=>n+t.len+cu,-cu),Wo=.3+P1,zc=class{constructor(){this.cars=tp(ep.map(t=>({...t,facing:1}))),this.length=this.cars[this.cars.length-1].at+this.cars[this.cars.length-1].len/2,this.end=sn.len-.08,this.head=this.end-1.6,this.dir=1,this.speed=.3,this.base=.32,this.boost=0,this.wait=0,this.stopped=!1}step(t){if(this.boost=Math.max(0,this.boost-t),this.wait>0&&!this.stopped)if(this.wait-=t,this.wait<=0)this.dir=-this.dir;else return;let e=this.dir>0?this.end-this.head:this.head-Wo,i=this.stopped?0:Math.min(this.base*(this.boost>0?2.2:1),Math.sqrt(2*.25*Math.max(0,e))+.03);this.speed+=Math.max(-.6*t,Math.min(.5*t,i-this.speed)),this.head+=this.dir*this.speed*t,this.dir>0&&this.head>=this.end&&(this.head=this.end,this.speed=0,this.wait=6),this.dir<0&&this.head<=Wo&&(this.head=Wo,this.speed=0,this.wait=5)}toggle(){return this.stopped=!this.stopped,!this.stopped&&this.wait>0&&(this.wait=Math.min(this.wait,.4)),this.stopped}places(){return np(sn,this.cars,this.head)}};function np(n,t,e){return t.map(i=>{let s=e-i.at,r=n.at(s+i.len*.38),o=n.at(s-i.len*.38),a=n.at(s),c=r.x-o.x,l=r.z-o.z,h=Math.hypot(c,l)||1;return{car:i,x:a.x,y:(r.y+o.y)/2,z:a.z,hx:c/h,hz:l/h,pitch:Math.atan2(r.y-o.y,h),s}})}var Oc=class{constructor(){this.x=-9.5,this.dir=1,this.yaw=0,this.speed=.16,this.boost=0,this.turning=0,this.stopped=!1}step(t){if(this.boost=Math.max(0,this.boost-t),this.stopped){this.speed=Math.max(0,this.speed-.2*t),this.turning<=0&&(this.x+=this.dir*this.speed*t);return}if(this.turning>0){this.turning-=t;let i=1-Math.max(0,this.turning)/3,s=i*i*(3-2*i);this.yaw=(this.dir<0?0:Math.PI)+Math.PI*s,this.x+=this.dir*.03*t;return}let e=.16*(this.boost>0?2.6:1);this.speed+=Math.max(-.2*t,Math.min(.25*t,e-this.speed)),this.x+=this.dir*this.speed*t,(this.dir>0&&this.x>au.x1||this.dir<0&&this.x<au.x0)&&(this.dir=-this.dir,this.turning=3,this.speed=.05)}toggle(){return this.stopped=!this.stopped,this.stopped}get place(){return{x:this.x,y:_s,z:qd(this.x),yaw:this.yaw}}};var Be={x0:-50,x1:50,z0:-36,z1:37},qr={x0:-83.2,x1:83.2,z0:-60,z1:60},pi={x0:qr.x0+2,x1:qr.x1-2,z0:qr.z0+2,z1:qr.z1-2},zn=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},wi=2,Jr=n=>17+1.8*Math.sin(n/11)+.8*Math.sin(n/5.3+1),$r=-.06,Zr=Ee(Array.from({length:61},(n,t)=>{let e=-60+t*2;return[e,Jr(e)]}),.1),rp=(n,t)=>n>0?Zr.shifted(t):Zr.reversed().shifted(t),Ti=.62,Fn=.56,I1=.14,ip=.5,Fc=[-44,-32,-20,-8,8,20],hu=[-30,-20],Ei=[],sp=(n,t)=>{let e=Ei.find(i=>i.x===n&&i.z===t);return e||(e={id:Ei.length,x:n,z:t,edges:[]},Ei.push(e)),e},Zs=[];function Yo(n,t,e,i,s=null,r={}){let o=sp(n,t),a=sp(e,i),c={id:Zs.length,a:o.id,b:a.id,pts:s||[[n,t,0],[e,i,0]],...r};return Zs.push(c),o.edges.push(c.id),a.edges.push(c.id),c}var Ji=n=>{for(let t=0;t<n.length-1;t++)Yo(...n[t],...n[t+1])};for(let n of hu)Ji(Fc.map(t=>[t,n]));Ji([-44,-32,-20,-8,-4,4,8,20,32,44].map(n=>[n,-10]));for(let n of Fc)Ji([[n,-30],[n,-20],[n,-10]]);for(let n of[-44,-32,20,32,44])Ji([[n,-10],[n,0],[n,10]]);Ji([[-20,-10],[-20,-3.4],[-20,0],[-20,10]]);Ji([-44,-32,-20].map(n=>[n,0]));Ji([20,32,44].map(n=>[n,0]));Ji([-44,-32,-20,2,8,14,20,32,44].map(n=>[n,10]));for(let[n,t]of Object.entries(nn)){let e=t.out?Yo(t.at[0],t.at[1],t.node[0],t.node[1],null,{oneway:!0}):Yo(t.node[0],t.node[1],t.at[0],t.at[1],null,{oneway:!t.twoWay});Ei[t.out?e.a:e.b].gate=n,e.link=n}var Si=26,kc=[-32,8],L1=n=>[[n,10,0],[n,11.5,0],[n,13.6,Ti],[n,17,Ti],[n,21.6,Ti],[n,23.6,0],[n,Si,0]];for(let n of kc)Yo(n,10,n,Si,L1(n));Ji([[-44,Si],[-32,Si],[-12,Si],[8,Si]]);Yo(-44,Si,-44,33);var op=Ei,Hc=Zs,vM=Zs.map(n=>Ee(n.pts));function D1(n,t){let e=1/0;for(let i of Zs){let s=i.pts,r=s[0],o=s[s.length-1],a=o[0]-r[0],c=o[1]-r[1],l=a*a+c*c||1,h=Math.max(0,Math.min(1,((n-r[0])*a+(t-r[1])*c)/l));e=Math.min(e,Math.hypot(n-r[0]-a*h,t-r[1]-c*h))}return e}function N1(n,t,e){let i=Math.max(2,Math.ceil((e-t)/.25)),s=[];for(let r=0;r<=i;r++){let o=n.at(t+(e-t)*r/i);s.push([o.x,o.z,o.y])}return Ee(s)}var Ye=[];for(let n of Zs){let t=Ee(n.pts);for(let e of n.oneway?[1]:[1,-1]){let i=e>0?n.a:n.b,s=e>0?n.b:n.a,r=(e>0?t:t.reversed()).shifted(n.oneway?0:I1),o=N1(r,Ei[i].gate?0:ip,r.len-(Ei[s].gate?0:ip)),a=o.at(o.len);Ye.push({id:Ye.length,edge:n.id,from:i,to:s,path:o,group:Math.abs(a.hx)>Math.abs(a.hz)?"h":"v",turns:[],gate:Ei[s].gate||null,fromGate:Ei[i].gate||null})}}var uu=Object.fromEntries(Object.keys(nn).map(n=>[n,{out:Ye.find(t=>t.fromGate===n)||null,in:Ye.find(t=>t.gate===n)||null}])),Zi=[];for(let n of Ye){if(n.gate)continue;let t=Ye.filter(i=>i.from===n.to&&i.edge!==n.edge),e=t.length?t:Ye.filter(i=>i.from===n.to);for(let i of e){let s=n.path.at(n.path.len),r=i.path.at(0),o=Math.max(.25,Math.hypot(r.x-s.x,r.z-s.z)*.55),a=[];for(let h=0;h<=8;h++){let u=h/8,f=1-u,d=[s.x,s.z],g=[s.x+s.hx*o,s.z+s.hz*o],_=[r.x-r.hx*o,r.z-r.hz*o],m=[r.x,r.z],p=b=>f*f*f*d[b]+3*f*f*u*g[b]+3*f*u*u*_[b]+u*u*u*m[b];a.push([p(0),p(1),s.y+(r.y-s.y)*u])}let c=Math.atan2(s.hx*r.hz-s.hz*r.hx,s.hx*r.hx+s.hz*r.hz),l={id:Zi.length,from:n.id,to:i.id,path:Ee(a),angle:c,node:n.to};Zi.push(l),n.turns.push(l.id)}}var fu=new Map;for(let n of Ye){let t=[],e=!1;for(let i=0;i<=n.path.len;i+=.02){let s=n.path.at(i),r=le.near(s.x,s.z),o=r.d<.02&&le.at(r.s).y<.3;o&&!e&&t.push(i),e=o}t.length&&fu.set(n.id,t)}var qo=Ei.filter(n=>n.edges.length>=3).map((n,t)=>({id:t,node:n.id,x:n.x,z:n.z})),du=new Map(qo.map(n=>[n.node,n])),ap={x0:At.x0-.3,x1:At.x1+.3,z0:At.z0-.3,z1:At.z1+.3},Ai={x0:-31.4,x1:-20.6,z0:.6,z1:9.4},pu={x0:-20,x1:20,z0:-30,z1:-10},qe={x0:8.9,x1:19.1,z0:-19.1,z1:-10.9},Gc={x0:-44,x1:-20,z0:-30,z1:10},Vc={x0:20,x1:44,z0:-10,z1:10},On={x0:21,x1:56,z0:-44,z1:-11},Wc={x0:11,x1:50,z0:22.4,z1:35},me={x0:14,x1:47,z:31.5,half:.75},qi=28.6,Qn={x0:11.5,x1:24,z0:23.2,z1:27.6};var ke=(n,t,e,i=0)=>t>n.x0-i&&t<n.x1+i&&e>n.z0-i&&e<n.z1+i;function U1(n,t){let e=0,i=zn(0,3,Math.min(n-On.x0,t<On.z1?On.z1-t:0));i>0&&(e+=i*(.7+.55*Math.sin(n*.31+1)*Math.sin(t*.27)+.3*Math.sin(n*.7+t*.5)));{let o=de.x+de.hx*1.6,a=de.z+de.hz*1.6,c=Math.hypot(n-o,t-a);c<3.6&&(e+=1.4*(1-zn(.6,3.6,c)))}let s=Math.max(Be.x0-n,n-Be.x1,Be.z0-t,t-Be.z1,0);e=Math.max(e,zn(0,10,s)*(2.4+.9*Math.sin(n*.21)*Math.cos(t*.19)));let r=Math.abs(t-Jr(n));if(r<wi+1.6){let o=1-zn(wi-.6,wi+1.6,r);e=e*(1-o)-.2*o}return e}var $e={x0:-20.8,x1:20.8,z0:-12,z1:12},z1=[[fi,.4],[xs,.3],[Gr,.3],[Vr,.3],[Wr,.3],[sn,.5],[li,.45],[le,.45]].map(([n,t])=>{let e=1/0,i=-1/0,s=1/0,r=-1/0;for(let o of n.samples)e=Math.min(e,o.x),i=Math.max(i,o.x),s=Math.min(s,o.z),r=Math.max(r,o.z);return{path:n,w:t,box:{x0:e,x1:i,z0:s,z1:r}}});function cp(n,t){let e=1/0;for(let i of z1){if(!ke(i.box,n,t,i.w+1.5))continue;let s=i.path.near(n,t);s.d-i.w>=e||i.path===le&&i.path.at(s.s).y>.3||(e=s.d-i.w)}return e}var lp=(n,t)=>{let e=Jn(n,t);return e.t<Me-.9||e.t>Fe+.9?1/0:Math.abs(e.off)-Bt.half-.3};function O1(n,t){if(n<At.x1||n>de.x+1||t>1||t<de.z-.5)return 1/0;let e=le.near(n,t);return e.s>de.s?1/0:e.d-.3}function Zo(n,t){if(n>=At.x0&&n<=At.x1&&t>=At.z0&&t<=At.z1)return Un(n,t);let e=Math.max(At.x0,Math.min(At.x1,n)),i=Math.max(At.z0,Math.min(At.z1,t)),s=Math.hypot(n-e,t-i),r=Math.max(0,Un(e,i)),o=zn(0,3.5,s),a=r*(1-o)+o*U1(n,t);if(n>de.x-3&&n<de.x+3&&t>de.z-2&&t<de.z+6){let h=le.near(n,t);h.s>de.s-6&&h.s<de.s+.3&&(a=Math.min(a,Ne-.2+zn(.9,2.2,h.d)*Math.max(0,a-Ne+.2)))}if(!ke($e,n,t,3))return a;let c=Math.max(1-zn(0,.6,cp(n,t)),1-zn(0,.6,lp(n,t)));a*=1-c;let l=Jn(n,t);if(l.t>Me-.34&&l.t<Fe+.34&&Math.abs(l.off)<Bt.half+.32){let h=ui(Math.max(Me,Math.min(Fe,l.t)));h<-.001&&(a=Math.min(a,h-.05))}if(n>Kn-.4&&n<fn&&t>1&&t<Yi+.5){let h=jn(n),u=zn(Kn-.35,Kn+.05,n)*zn(fn+.4,fn-.6,n),f=Yi-.7*zn(fn-1.6,fn,n);a=Math.min(a,a-(a+.11)*u*zn(h-.35,h+.05,t)*zn(f+.35,f-.05,t))}return a}function hp(n,t,e=.3){return!(ke(ap,n,t,e)||ke(Ai,n,t,e)||n>-33&&n<29&&t>-16&&t<11&&(cp(n,t)<e+.15||lp(n,t)<e+.1||O1(n,t)<e+.1||n>Kn-.8&&n<fn+.5&&t>1.4&&t<Yi+.5+e||Math.hypot(n-de.x,t-de.z)<1.2+e)||D1(n,t)<Fn/2+e+.15||Math.abs(t-Jr(n))<wi+.4+e||ke(qe,n,t,e+.3)||ke(Wc,n,t,e))}function mu(){let n=Xe(4242),t=[],e=[15919317,15258544,13623528,16052714,14280648,15783112,13224406,16774084,12178369,15124385],i=[4869975,8010542,5989488,4013892,9067068,3099230],s=(r,o)=>ke(Gc,r,o,.1)||ke(Vc,r,o,.1)||o>22&&o<Si+.1&&r>-44&&r<6||o>Si-.1&&o<33&&r<-32&&r>-48;for(let r of Zs){let[o,a]=[r.pts[0],r.pts[r.pts.length-1]],c=Math.hypot(a[0]-o[0],a[1]-o[1]),l=(a[0]-o[0])/c,h=(a[1]-o[1])/c;if(!(kc.includes(o[0])&&o[0]===a[0]&&Math.max(o[1],a[1])>12))for(let u of[1,-1]){let f=-h*u,d=l*u;for(let g=1.3;g<c-1.3;g+=1.25+n()*.25){let _=1.05+n()*.12,m=o[0]+l*g+f*_,p=o[1]+h*g+d*_;if(!s(m,p))continue;let b=.72+n()*.25,x=.62+n()*.16;!hp(m,p,.45)||t.some(E=>Math.hypot(E.x-m,E.z-p)<1.05)||t.push({x:m,z:p,yaw:Math.atan2(- -d,-f),w:b,d:x,floors:n()<.3?2:1,body:e[Math.floor(n()*e.length)],roof:i[Math.floor(n()*i.length)],garage:n()<.45,fx:-f,fz:-d})}}}return t}function up(){let n=Xe(919),t=[],e=[10466248,13157044,8359065,14209732,9085620,11838604,7174792,14867922];for(let i=0;i<3;i++)for(let s=0;s<2;s++){let r=Fc[2+i]+.9,o=Fc[3+i]-.9,a=hu[s]+.9,c=(s?-10:hu[1])-.9;if(ke(qe,(r+o)/2,(a+c)/2))continue;let l=i===1&&s===1,h=4,u=3,f=(o-r)/h,d=(c-a)/u;for(let g=0;g<h;g++)for(let _=0;_<u;_++){if(l&&_>0||n()<.12)continue;let m=r+f*(g+.5),p=a+d*(_+.5),b=1-Math.min(1,Math.hypot(m,p+20)/22),x=f*(.62+n()*.25),E=d*(.62+n()*.25);t.push({x:m,z:p,w:x,d:E,h:1.2+n()*2.2+b*b*7*(.5+n()*.6),color:e[Math.floor(n()*e.length)],top:n()<.4})}}return t}function fp(){let n=Xe(5150),t=[],e=(i,s,r,o)=>{hp(i,s,r*.6)&&t.push({x:i,z:s,r,pine:o})};for(let i=0;i<2600;i++)e(On.x0+n()*(On.x1-On.x0),On.z0+n()*(On.z1-On.z0),.4+n()*.35,n()<.55);for(let i=0;i<520;i++)e(-56+n()*23.5,21+n()*18,.38+n()*.3,n()<.35);for(let i=0;i<260;i++){let s=-12+n()*18,r=21.5+n()*5;r<Si-.6&&e(s,r,.32+n()*.2,!1)}for(let i=0;i<1500;i++){let s=Math.floor(n()*4),r=n(),o=s<2?-62+r*124:s===2?Be.x0-1-n()*12:Be.x1+1+n()*12,a=s===0?Be.z0-1-n()*10:s===1?Be.z1+.5+n()*10:-46+r*92;e(o,a,.45+n()*.4,n()<.5)}for(let i=0;i<760;i++){let s=-19.2+n()*38.4,r=-9.3+n()*18.6;ke(ap,s,r,.2)||e(s,r,.26+n()*.22,n()<.2)}for(let i=0;i<18;i++)e(-6.5+n()*13,-17.2+n()*6,.28+n()*.1,!1);for(let i of mu())if(n()<.55){let s=.75+n()*.35,r=(n()-.5)*.9;e(i.x-i.fx*s+i.fz*r,i.z-i.fz*s-i.fx*r,.25+n()*.15,n()<.2)}for(let i=-48;i<48;i+=1.6+n())for(let s of[-1,1]){let r=Jr(i)+s*(wi+1.1+n()*.5);!ke(Wc,i,r,.5)&&n()<.7&&e(i,r,.3+n()*.2,!1)}return t}var Ys=9,di=Ee([[16,Qn.z0+1.4,0],[19,Qn.z0+1.4,0],[22,Qn.z0+2.2,0],[23.5,qi,0],[21,qi,0],[16,qi,0],[14.6,qi+1.2,0],[15.2,me.z,0],[17,me.z,0],[24,me.z,0],[31,me.z,.05],[37,me.z,1.2],[45,me.z-.5,3.4],[55,me.z-4,6],[63,18,7.5],[64,0,Ys],[58,-22,Ys],[40,-38,Ys],[10,-42,Ys],[-20,-40,Ys],[-45,-36,Ys],[-62,-22,Ys],[-66,0,8],[-62,18,7],[-50,me.z-.6,5.2],[-30,me.z,3.1],[-10,me.z,1.4],[5,me.z,.45],[15.5,me.z,.02],[18,me.z,0],[27,me.z,0],[36,me.z,0],[41,me.z,0],[43,qi+1.1,0],[41,qi,0],[33,qi,0],[26,qi,0],[24.3,qi-.4,0],[22.6,Qn.z0+2.2,0],[20,Qn.z0+1.4,0],[16.2,Qn.z0+1.4,0]],.1),qs=(n,t,e=0)=>{let i=1/0,s=-1;for(let r=e;r<di.len;r+=.1){let o=di.at(r),a=Math.hypot(o.x-n,o.z-t);if(a<1&&a<i)i=a,s=r;else if(s>=0&&a>1.5)break}if(s<0)throw new Error(`the plane loop never passes ${n},${t}`);return s},vs=(()=>{let n=qs(15.6,me.z),t=qs(32,me.z,n),e=qs(55,me.z-4,t),i=qs(-30,me.z,e),s=qs(16,me.z,i),r=qs(41,me.z,s),o=qs(17.5,Qn.z0+1.4,r);return{rollStart:n,lift:t,cruise:e,approach:i,touch:s,exit:r,gate:o}})();function gu(n){let t=vs;return n<t.rollStart-.4?.55:n<t.lift?.6+4.2*Math.min(1,(n-t.rollStart)/(t.lift-t.rollStart)):n<t.approach?5.2:n<t.touch?5.2-1.7*(n-t.approach)/(t.touch-t.approach):n<t.exit?Math.max(.55,3.5-3.6*(n-t.touch)/(t.exit-t.touch)):.55}var Jo=n=>n>vs.lift-.5&&n<vs.touch,ne={x:12.6,z:-14.6,h:4.6,jib:6.2,stack:{x:10.2,z:-17.6},drop:{x:16.2,z:-16.2}},dp=(n,t)=>Math.atan2(-(t.z-n.z),t.x-n.x);ne.yawA=dp(ne,ne.stack);ne.rA=Math.hypot(ne.stack.x-ne.x,ne.stack.z-ne.z);ne.yawB=dp(ne,ne.drop);ne.rB=Math.hypot(ne.drop.x-ne.x,ne.drop.z-ne.z);var $s={x:16.2,z:-16.2,w:3,d:3,floors:4,floorH:.42},Kr={x:12,z:-12},$o={x:10.95,z:-12.95},Yr={x:13.35,z:-12.2},Bc={x:15,z:-18.55},Js=Ee([[Yr.x,Yr.z],[16.4,-11.9],[18.25,-12.9],[18.4,-15.5],[18.3,-18.1],[17.2,-18.6],[Bc.x,Bc.z],[12.6,-18.6],[11.4,-17.6],[11.25,-15.6],[11.6,-13.4],[12.4,-12.3],[Yr.x-.4,Yr.z],[Yr.x,Yr.z]],.05),Ko=(()=>{let n=1/0,t=0;for(let e=0;e<Js.len;e+=.05){let i=Js.at(e),s=Math.hypot(i.x-Bc.x,i.z-Bc.z);s<n&&(n=s,t=e)}return t})(),mi={x:9.6,z0:-16.4,z1:-12.6},be={x0:-29.5,x1:-15,z0:28,z1:33.2},jo=(()=>{let n=[],e=(be.z1-be.z0)/6;for(let i=0;i<=6;i++){let s=be.z0+e*i,r=i%2?be.x1-.6:be.x0+.6,o=i%2?be.x0+.6:be.x1-.6;n.push([r,s],[o,s])}return Ee(n,.1)})();function Ks(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ye,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=pp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let g=pp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function pp(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new t(r),a=0;for(let l=0;l<n.length;++l)o.set(n[l].array,a),a+=n[l].array.length;let c=new Pe(o,e,i);return s!==void 0&&(c.gpuType=s),c}var ta=new Vt;function L(n,t,e,i,s,r,o,a={}){let c=new Mn(n,t,e);return a.rz&&c.rotateZ(a.rz),a.ry&&c.rotateY(a.ry),c.translate(i,s+t/2,r),re(c,o)}function Gt(n,t,e,i,s,r,o="x",a=10,c=n){let l=new bn(n,c,t,a);return o==="x"&&l.rotateZ(Math.PI/2),o==="z"&&l.rotateX(Math.PI/2),l.translate(e,i,s),re(l,r)}function re(n,t){ta.set(t);let e=n.attributes.position.count,i=new Float32Array(e*3);for(let s=0;s<e;s++)i[s*3]=ta.r,i[s*3+1]=ta.g,i[s*3+2]=ta.b;return n.setAttribute("color",new Pe(i,3)),n.index?n.toNonIndexed():n}var He=n=>Ks(n.map(t=>t.index?t.toNonIndexed():t)),ea=(n,t)=>ta.set(n).multiplyScalar(t).getHex(),Qr=2240572,jr=1447963,F1=13159632;function mp(n,t,e=.032,i=.07){let s=[];for(let r of[n/2-i,-n/2+i])for(let o of[t/2-.012,-t/2+.012])s.push(Gt(e,.026,r,e,o,jr,"z",8));return s}function gp(n,t="car"){let e=t==="van"?.38:.3,i=.145,s=[L(e,.06,i,0,.022,0,n),...mp(e,i)];return t==="van"?s.push(L(.27,.075,i-.01,-.04,.08,0,n),L(.05,.05,i-.02,.1,.085,0,Qr,{rz:-.4})):(s.push(L(.15,.052,i-.02,-.015,.08,0,Qr),L(.125,.008,i-.03,-.02,.13,0,n)),t==="taxi"&&s.push(L(.04,.02,.07,-.02,.138,0,16777215))),s.push(L(.008,.016,.03,e/2,.05,.045,16774848),L(.008,.016,.03,e/2,.05,-.045,16774848)),s.push(L(.008,.014,.03,-e/2,.05,.048,11542554),L(.008,.014,.03,-e/2,.05,-.048,11542554)),He(s)}function xp(n=14168106){let t=[L(.17,.05,.15,.3,.02,0,2764080),L(.13,.12,.15,.31,.06,0,n),L(.012,.05,.13,.376,.12,0,Qr),L(.04,.09,.15,.225,.07,0,ea(n,.8)),L(.56,.17,.155,-.1,.04,0,15263972),L(.56,.01,.15,-.1,.21,0,13948112),Gt(.032,.17,.33,.032,0,jr,"z",8),Gt(.032,.17,.22,.032,0,jr,"z",8),Gt(.032,.17,-.3,.032,0,jr,"z",8),Gt(.032,.17,-.22,.032,0,jr,"z",8),L(.004,.16,.12,-.38,.045,0,12632252),Gt(.008,.08,.25,.16,.06,F1,"y",6)];return He(t)}function Xc(){return{body:He([L(.46,.04,.15,0,.025,0,2764080),L(.12,.11,.15,.16,.05,0,15906075),L(.012,.05,.13,.222,.1,0,Qr),...mp(.46,.15,.035,.06),Gt(.035,.17,-.06,.035,0,jr,"z",8)]),bed:He([L(.3,.012,.15,.15,0,0,14256658),L(.3,.07,.01,.15,0,.07,15243802),L(.3,.07,.01,.15,0,-.07,15243802),L(.01,.08,.15,.3,0,0,15243802),L(.01,.06,.15,0,0,0,15243802),L(.26,.03,.12,.15,.012,0,9071176)]),bedAt:{x:-.2,y:.07}}}function Qo(n,t=0){let e=[];for(let i of[n/2-.1,-n/2+.1]){e.push(L(.13,.035,.1,i,t,0,1908514));for(let s of[.055,-.055])e.push(Gt(.022,.012,i+.035,t+.022,s,2829099,"z",8),Gt(.022,.012,i-.035,t+.022,s,2829099,"z",8))}return e}function xu(n){let t=n.len,e=n.color;if(n.kind==="loco")return He([...Qo(t),L(t,.02,.13,0,.035,0,1908514),L(t-.18,.1,.105,-.07,.055,0,e),L(.13,.125,.13,t/2-.09,.055,0,e),L(.02,.04,.12,t/2-.02,.13,0,Qr),L(.11,.008,.125,t/2-.09,.18,0,ea(e,.85)),L(t-.05,.014,.134,0,.075,0,15263968),L(.04,.02,.06,-.05,.155,0,2764080),L(.07,.015,.07,-.18,.155,0,5593438),L(.012,.02,.03,t/2,.07,0,16774848)]);if(n.kind==="box")return He([...Qo(t),L(t-.02,.15,.135,0,.04,0,e),L(t-.02,.01,.12,0,.19,0,ea(e,1.08)),L(.1,.12,.137,0,.05,0,ea(e,.82))]);if(n.kind==="well")return He([...Qo(t),L(t-.02,.025,.13,0,.035,0,2764080),L(t-.06,.08,.125,0,.06,0,e),L(t-.08,.075,.12,0,.14,0,n.color===2908080?10134445:12076586),L(t-.06,.004,.13,0,.14,0,1908514)]);if(n.kind==="flat")return He([...Qo(t),L(t-.02,.025,.13,0,.035,0,e),...[-.15,0,.15].map(s=>Gt(.03,.12,s,.09,0,9071176,"z",8)),...[-.15,0,.15].map(s=>Gt(.03,.12,s+.07,.09,0,8018488,"z",8))]);if(n.kind==="steam")return He([L(t,.03,.12,0,.02,0,1908514),Gt(.055,t*.62,.07,.11,0,e,"x",12),Gt(.018,.07,t/2-.07,.19,0,e,"y",8,.026),Gt(.022,.03,.03,.17,0,9075258,"y",8),L(.14,.15,.12,-t/2+.08,.04,0,e),L(.15,.01,.13,-t/2+.08,.19,0,3816768),L(.03,.045,.125,-t/2+.08,.12,0,Qr),L(.012,.04,.11,t/2,.03,0,11022886),...[-.12,0,.12].flatMap(s=>[Gt(.04,.012,s+.04,.04,.062,9054754,"z",10),Gt(.04,.012,s+.04,.04,-.062,9054754,"z",10)])]);let i=new bn(.07,.07,t-.03,10,1,!1,0,Math.PI);return i.rotateZ(Math.PI/2),i.rotateX(Math.PI/2),i.scale(1,.4,1),i.translate(0,.17,0),He([...Qo(t),L(t-.03,.13,.13,0,.04,0,e),L(t-.08,.035,.132,0,.11,0,2764854),re(i,ea(e,.75)),L(.03,.12,.09,t/2-.01,.04,0,3816768),L(.03,.12,.09,-t/2+.01,.04,0,3816768)])}function _p(){let n=new bi;n.moveTo(-.32,-.08),n.lineTo(.2,-.08),n.quadraticCurveTo(.33,-.06,.36,0),n.quadraticCurveTo(.33,.06,.2,.08),n.lineTo(-.32,.08),n.lineTo(-.34,0),n.closePath();let t=new gs(n,{depth:.06,bevelEnabled:!1});t.rotateX(-Math.PI/2),t.translate(0,-.02,0);let e=new zr(n);e.rotateX(-Math.PI/2),e.translate(0,.041,0);let i=[re(t,15987178),re(e,11901560),L(.66,.012,.165,-0,.012,0,2837114,{}),L(.4,.075,.12,-.05,.04,0,16184558),L(.38,.025,.122,-.05,.075,0,2766144),L(.42,.01,.135,-.05,.115,0,15131350),L(.08,.06,.1,.18,.04,0,16184558),L(.02,.025,.09,.22,.07,0,2766144),Gt(.012,.06,-.15,.15,0,2764080,"y",6)];return He(i)}function yp(){let n=new Wi(1,1);return n.translate(0,1,0),n}function vp(){let n=new ms(.75,2.4,7);return n.translate(0,1.2,0),n}var na=Xe(2026),Yc=.16,Ms={green:7,red:1.4},ia=class{constructor(){this.list=qo.map((t,e)=>({...t,t:e*3.7%(2*(Ms.green+Ms.red)),changed:!0}))}step(t){let e=2*(Ms.green+Ms.red);for(let i of this.list){let s=this.phase(i);i.t=(i.t+t)%e,this.phase(i)!==s&&(i.changed=!0)}}phase(t){let e=Ms.green,i=Ms.red;return t.t<e?"h":t.t<e+i?"red":t.t<2*e+i?"v":"red"}green(t,e){let i=du.get(t);return i?this.phase(this.list[i.id])===e:!0}amber(t,e){let i=du.get(t);if(!i)return!1;let s=this.list[i.id],r=Ms.green,o=Ms.red;return this.phase(s)===e&&(e==="h"?s.t>r-1.5:s.t>2*r+o-1.5)}},B1=(()=>{let n=[14168106,3105488,3050314,15658730,10134445,1844531,14715422,8007584,4175817,13193098,7031343,10208573],t=[];for(let e=0;e<34;e++)t.push({kind:e%7===3?"taxi":"car",color:e%7===3?15908888:n[e%n.length],len:.3});for(let e=0;e<5;e++)t.push({kind:"van",color:[15921902,14168106,3105488,3050314,15658730][e],len:.38});return t.push({kind:"bus",color:15906075,len:.72},{kind:"bus",color:3105488,len:.72}),t.push({kind:"garbage",color:3050314,len:.56},{kind:"police",color:1844531,len:.32},{kind:"fire",color:13116958,len:.62}),t.map((e,i)=>({id:i,...e}))})(),_u=n=>n.turn?Zi[n.id].path:Ye[n.id].path,qc=n=>n==="car"||n==="taxi"?"car":n,Zc=class{constructor(t=new ia){this.lights=t,this.cars=B1.map(i=>({...i,seg:null,s:0,speed:0,want:0,stopped:!1,next:-1,waited:0,away:!1,claimed:!1})),this.link=null,this.rail={blocked:!1};let e=Ye.map(i=>i.id).sort(()=>na()-.5);this.cars.forEach((i,s)=>{let r=Ye[e[s%e.length]];i.seg={turn:!1,id:r.id},i.s=r.path.len*(.2+.5*na())-Math.floor(s/e.length)*1.2,i.s=Math.max(.4,i.s),i.want=(i.kind==="bus"||i.kind==="garbage"||i.kind==="fire"?.8:1)+na()*.3,this.pick(i)});for(let i=0;i<60*10;i++)this.step(1/60)}pick(t){let e=Ye[t.seg.id];if(e.gate){t.next=-1,t.waited=0;return}let i=e.turns.map(c=>Zi[c]),s=qc(t.kind)!=="car"&&t.kind!=="van",r=i.map(c=>Ye[c.to].gate?s?0:2.4:Math.abs(c.angle)<.4?3:Math.abs(c.angle)<2?1.3:.15);r.some(c=>c>0)||r.fill(1);let o=na()*r.reduce((c,l)=>c+l,0),a=0;for(;a<i.length-1&&(o-=r[a])>0;)a++;t.next=i[a].id,t.waited=0}gapAhead(t){let e=1/0,i=_u(t.seg),s=i.len-t.s,r=(o,a)=>{for(let c of this.cars){if(c===t||c.away||c.seg.turn!==o.turn||c.seg.id!==o.id)continue;let l=a+c.s-(o===t.seg?t.s:0)-(c.len+t.len)/2;(o!==t.seg||c.s>t.s)&&l<e&&(e=l)}};if(r(t.seg,0),!t.seg.turn&&this.rail.blocked)for(let o of fu.get(t.seg.id)||[]){let a=o-.42-(t.s+t.len/2);a>-.05&&(e=Math.min(e,a))}if(!t.seg.turn&&Ye[t.seg.id].gate){let o=Ye[t.seg.id];this.link&&this.link.canTake(o.gate,t)||(e=Math.min(e,s-t.len/2-.02))}else if(t.seg.turn){let o=Zi[t.seg.id];r({turn:!1,id:o.to},s)}else{let o=Ye[t.seg.id],a=Zi[t.next],c=this.lights.green(o.to,o.group),l=this.roomOn(a.to,t),h=this.lights.amber(o.to,o.group)&&s<.15;!c&&!h||l<t.len+Yc?(c&&l<t.len+Yc&&t.speed<.05&&(t.waited+=1/60),e=Math.min(e,s-t.len/2-.02)):(r({turn:!0,id:a.id},s),r({turn:!1,id:a.to},s+a.path.len))}return e}roomOn(t,e){let i=1/0;for(let s of this.cars)s===e||s.away||(!s.seg.turn&&s.seg.id===t?i=Math.min(i,s.s-s.len/2):s.seg.turn&&Zi[s.seg.id].to===t&&(i=Math.min(i,-s.len)));return i}step(t){this.lights.step(t);for(let e of this.cars){if(e.away)continue;let i=this.gapAhead(e),s=Math.max(0,(i-.02)*2.4),r=e.stopped?0:Math.min(e.want,s);e.speed+=Math.max(-4*t,Math.min(1.1*t,r-e.speed)),i<.03&&(e.speed=Math.min(e.speed,r)),e.waited>4&&this.pick(e),e.s+=e.speed*t;let o=_u(e.seg);if(e.s>=o.len){let a=e.s-o.len;if(!e.seg.turn&&e.next===-1){this.link&&this.link.take(Ye[e.seg.id].gate,e)?(e.away=!0,e.seg=null,e.speed=0):(e.s=o.len,e.speed=0);continue}e.seg.turn?(e.seg={turn:!1,id:Zi[e.seg.id].to},this.pick(e)):e.seg={turn:!0,id:e.next},e.s=a}}}sendAway(t){for(let e of t){let i=this.cars.find(s=>!s.away&&s.kind===e&&!s.stopped);i&&(i.away=!0,i.seg=null,i.speed=0)}}spare(t){return this.cars.find(e=>e.away&&!e.claimed&&qc(e.kind)===t)||null}canArrive(t,e){let i=uu[t].out;return!!i&&this.roomOn(i.id,null)>=e+Yc}arrive(t,e,i){let s=uu[t].out;return!s||!e.away||this.roomOn(s.id,null)<e.len+Yc?!1:(Object.assign(e,{away:!1,claimed:!1,stopped:!1,kind:i.kind,color:i.color,seg:{turn:!1,id:s.id},s:0,speed:Math.min(i.speed??.6,e.want)}),this.pick(e),!0)}where(t){let e=_u(t.seg),i=e.at(t.s),s=e.at(t.s+.1),r=e.at(t.s-.1);return{x:i.x,y:i.y,z:i.z,hx:i.hx,hz:i.hz,pitch:Math.atan2(s.y-r.y,Math.hypot(s.x-r.x,s.z-r.z)||.2)}}toggle(t){return t.stopped=!t.stopped,t.stopped}},k1=[{kind:"tug",len:.7,speed:.45,off:.75},{kind:"speed",len:.55,speed:1.4,off:.55},{kind:"sail",len:.6,speed:.35,off:.9},{kind:"ferry",len:1.1,speed:.4,off:.6},{kind:"speed",len:.55,speed:1.2,off:.5},{kind:"sail",len:.6,speed:.3,off:.85},{kind:"tug",len:.7,speed:.5,off:.7},...Array.from({length:9},(n,t)=>({kind:"kayak",len:.28,speed:.22+t%3*.03,off:1.2+t%3*.1,color:[15884827,15908888,3122136,14168106,4177754,15884827,13193098,15908888,3122136][t]}))].map((n,t)=>({id:t,...n})),Jc=class{constructor(){this.lanes=new Map;let t=(e,i)=>{let s=`${e}:${i}`;return this.lanes.has(s)||this.lanes.set(s,rp(e,i)),this.lanes.get(s)};this.boats=k1.map((e,i)=>{let s=i%2?-1:1,r=t(s,e.off),o=t(-s,e.off),a=e.kind==="kayak"?Math.floor((i-7)/3):-1,c=e.kind==="kayak"?(i-7)%3:0,l=e.kind==="kayak"?r.len*(.25+a*.22)-c*.55:r.len*(i*.37%1);return{...e,dir:s,path:r,back:o,s:l,v:0,stopped:!1,paddle:na()*6}});for(let e=0;e<60*5;e++)this.step(1/60)}step(t){for(let e of this.boats){let i=1/0;for(let r of this.boats)r!==e&&r.path===e.path&&r.s>e.s&&(i=Math.min(i,r.s-e.s-(r.len+e.len)/2));let s=e.stopped?0:Math.min(e.speed,Math.max(0,(i-.15)*1.5));e.v+=Math.max(-.5*t,Math.min(.35*t,s-e.v)),e.s+=e.v*t,!e.stopped&&e.v>.02&&(e.paddle+=t*5.5*(e.v/e.speed)),e.s>e.path.len&&(e.s-=e.path.len,[e.path,e.back]=[e.back,e.path],e.dir=-e.dir)}}where(t){let e=t.path.at(t.s);return{x:e.x,y:$r,z:e.z,hx:e.hx,hz:e.hz}}toggle(t){return t.stopped=!t.stopped,t.stopped}};var $c=class{constructor(){let t=di.len,e=vs;this.planes=[{id:0,s:e.gate-.2,wait:3,color:3105488},{id:1,s:e.cruise+60,wait:0,color:14168106},{id:2,s:e.approach+40,wait:0,color:3050314}].map(i=>({...i,v:gu(i.s),stopped:!1,waggle:0,len:2})),this.len=t;for(let i=0;i<60*3;i++)this.step(1/60)}ahead(t){let e=1/0;for(let i of this.planes){if(i===t||Jo(i.s))continue;let s=i.s-t.s;s<0&&(s+=this.len),e=Math.min(e,s-i.len)}return e}step(t){let e=vs;for(let i of this.planes){i.waggle=Math.max(0,i.waggle-t);let s=Jo(i.s);if(i.wait>0){i.stopped||(i.wait-=t),i.v=0;continue}let r=gu(i.s);if(!s){i.stopped&&(r=0);let c=this.ahead(i);r=Math.min(r,Math.max(0,(c-.6)*.8)),i.s<e.rollStart&&i.s>e.rollStart-3&&this.planes.some(h=>h!==i&&(h.s>e.approach+30&&h.s<e.exit||h.s>e.rollStart&&h.s<e.lift))&&(r=Math.min(r,Math.max(0,(e.rollStart-.8-i.s)*1.2)))}let o=s?1.2:i.s>e.touch&&i.s<e.exit?1.6:.7;i.v+=Math.max(-o*t,Math.min((i.s>e.rollStart&&i.s<e.lift?.9:.5)*t,r-i.v)),r===0&&i.v<.02&&(i.v=0);let a=i.s;i.s+=Math.max(0,i.v)*t,a<e.gate&&i.s>=e.gate&&(i.wait=9,i.v=0),i.s>=this.len&&(i.s-=this.len)}}where(t){let e=di.at(t.s),i=di.at(t.s+1.2),s=di.at(Math.max(0,t.s-1.2)),r=Math.atan2(-e.hz,e.hx),a=Math.atan2(-i.hz,i.hx)-r;a>Math.PI&&(a-=2*Math.PI),a<-Math.PI&&(a+=2*Math.PI);let c=Jo(t.s);return{x:e.x,y:e.y,z:e.z,yaw:r,pitch:Math.atan2(i.y-s.y,2.4),roll:(c?Math.max(-.6,Math.min(.6,-a*2.2)):0)+Math.sin(t.waggle*12)*t.waggle*.5,flying:c}}toggle(t){return Jo(t.s)?(t.waggle=1.4,t.stopped=!1,"waggle"):(t.stopped=!t.stopped,t.stopped?"hold":"go")}},Kc=class{constructor(){this.crane={t:0,stopped:!1,yaw:ne.yawA,trolley:ne.rA,hook:1,carrying:!1,swing:0,floors:$s.floors-1},this.digger={t:0,stopped:!1,yaw:0,boom:.5,stick:-1.2,bucket:0,full:!1,loads:0},this.truck={s:0,v:0,stopped:!1,wait:0,tip:-1,load:0},this.dozer={z:mi.z0,dir:1,v:0,stopped:!1,blade:0}}step(t){let e=this.crane;if(!e.stopped){e.t+=t;let a=26,c=e.t%a/a,l=ne.yawA,h=ne.yawB,u=.6,f=ne.h-.42,d=(m,p,b)=>m+(p-m)*(b*b*(3-2*b)),g=(m,p)=>Math.max(0,Math.min(1,(c-m)/(p-m)));e.yaw=c<.12?l:c<.4?d(l,h,g(.12,.4)):c<.62?h:c<.9?d(h,l,g(.62,.9)):l,e.trolley=c<.12?ne.rA:c<.4?d(ne.rA,ne.rB,g(.12,.4)):c<.62?ne.rB:c<.9?d(ne.rB,ne.rA,g(.62,.9)):ne.rA;let _=c<.04?d(u,f,g(0,.04)):c<.08?f:c<.13?d(f,u,g(.08,.13)):c<.44?u:c<.5?d(u,ne.h-$s.floorH*(e.floors+1)-.25,g(.44,.5)):c<.56?ne.h-$s.floorH*(e.floors+1)-.25:c<.62?d(ne.h-$s.floorH*(e.floors+1)-.25,u,g(.56,.62)):u;e.hook=_,e.carrying=c>.08&&c<.53,e.swing+=t}let i=this.digger,s=this.truck,r=s.wait>0&&s.tip<0;if(!i.stopped){let c=i.t%9/9;c>.45&&c<.5&&!r?c=.45:i.t+=t,c=i.t%9/9;let l=(d,g,_)=>d+(g-d)*(Math.max(0,Math.min(1,_))**2*(3-2*Math.max(0,Math.min(1,_)))),h=2.35,u=.25;i.yaw=c<.25?h:c<.5?l(h,u,(c-.25)/.25):c<.7?u:l(u,h,(c-.7)/.3),i.boom=c<.12?l(.55,-.15,c/.12):c<.25?l(-.15,.6,(c-.12)/.13):c<.55?.6:c<.7?.45:l(.45,.55,(c-.7)/.3),i.stick=c<.12?l(-1,-1.9,c/.12):c<.25?l(-1.9,-1.4,(c-.12)/.13):c<.55?-1.4:c<.65?l(-1.4,-.7,(c-.55)/.1):l(-.7,-1,(c-.65)/.35),i.bucket=c<.12?l(.3,-1.2,c/.12):c<.55?-1.2:c<.62?l(-1.2,1.3,(c-.55)/.07):l(1.3,.3,(c-.62)/.38);let f=i.full;i.full=c>.1&&c<.6,f&&!i.full&&r&&(s.load++,i.loads++)}if(s.stopped)s.v=0;else if(s.tip>=0)s.tip+=t,s.tip>4&&(s.tip=-1,s.load=0);else if(s.wait>0)s.load>=3&&(s.wait=0);else{s.v+=Math.max(-1*t,Math.min(.5*t,.5-s.v));let c=s.s;s.s+=s.v*t,c<Ko&&s.s>=Ko&&s.load>0&&(s.tip=0,s.v=0),s.s>=Js.len&&(s.s=0,s.wait=1,s.v=0,s.load=0)}let o=this.dozer;if(o.stopped)o.v=0;else{let a=o.dir>0?.35:.45;o.v+=Math.max(-.8*t,Math.min(.6*t,a-o.v)),o.z+=o.dir*o.v*t,o.z>mi.z1&&(o.dir=-1,o.v=0),o.z<mi.z0&&(o.dir=1,o.v=0),o.blade=o.dir>0?0:.08}}truckPlace(){let t=Js.at(this.truck.s);return{x:t.x,z:t.z,hx:t.hx,hz:t.hz}}toggle(t){let e=this[t];return e.stopped=!e.stopped,e.stopped}};var jc=class{constructor(){this.s=jo.len*.3,this.dir=1,this.v=0,this.stopped=!1}step(t){let e=this.stopped?0:.3;this.v+=Math.max(-.6*t,Math.min(.3*t,e-this.v)),this.s+=this.dir*this.v*t,this.s>jo.len&&(this.s=jo.len,this.dir=-1),this.s<0&&(this.s=0,this.dir=1)}where(){let t=jo.at(this.s);return{x:t.x,z:t.z,hx:t.hx*this.dir,hz:t.hz*this.dir}}toggle(){return this.stopped=!this.stopped,this.stopped}};var oe=n=>He(n.map(t=>(t=t.index?t.toNonIndexed():t,t.attributes.uv&&t.deleteAttribute("uv"),t.attributes.normal||t.computeVertexNormals(),t))),pn=2240572,Es=1447963,dn=16053488,eo=(n,t,e=.034,i=.08,s=null)=>(s||[n/2-i,-n/2+i]).flatMap(r=>[t/2-.012,-t/2+.012].map(o=>Gt(e,.026,r,e,o,Es,"z",8)));function Mp(){return oe([L(.3,.06,.145,0,.022,0,16777215),...eo(.3,.145),L(.15,.052,.145-.02,-.015,.08,0,pn),L(.125,.008,.145-.03,-.02,.13,0,16777215),L(.008,.016,.03,.3/2,.05,.045,16774848),L(.008,.016,.03,.3/2,.05,-.045,16774848)])}function bp(){return oe([L(.38,.06,.15,0,.022,0,16777215),...eo(.38,.15),L(.28,.085,.15-.01,-.045,.08,0,16777215),L(.06,.05,.15-.02,.115,.085,0,pn,{rz:-.4})])}function Ep(n){return oe([L(.72,.13,.17,0,.025,0,n),L(.72-.06,.045,.17+.004,-.01,.09,0,pn),L(.012,.07,.17-.03,.72/2,.07,0,pn),L(.72-.02,.012,.17-.01,0,.155,0,dn),L(.14,.02,.09,-.15,.167,0,12106944),...eo(.72,.17,.036,.12)])}function Sp(){return oe([L(.56,.035,.16,0,.03,0,2764080),L(.14,.12,.16,.21,.05,0,dn),L(.012,.05,.14,.282,.1,0,pn),L(.34,.16,.165,-.05,.06,0,3050314),L(.08,.13,.165,-.25,.05,0,2519100),L(.3,.01,.168,-.05,.13,0,15908888),...eo(.56,.16,.038,.08,[.2,-.12,-.2])])}function wp(){return oe([L(.32,.06,.15,0,.022,0,dn),L(.16,.061,.15+.002,-.02,.022,0,1844531),...eo(.32,.15),L(.15,.052,.15-.02,-.015,.08,0,pn),L(.125,.008,.15-.03,-.02,.13,0,dn)])}var Tp=()=>oe([L(.03,.02,.05,0,0,.03,16719904),L(.03,.02,.05,0,0,-.03,2117887)]);function Ap(){return oe([L(.62,.04,.17,0,.03,0,2764080),L(.16,.13,.17,.22,.05,0,13116958),L(.012,.06,.15,.302,.11,0,pn),L(.44,.12,.17,-.08,.05,0,13116958),L(.44,.01,.172,-.08,.12,0,dn),L(.5,.02,.06,-.04,.18,0,12633288),...[-.25,-.15,-.05,.05,.15].map(n=>L(.008,.02,.06,n,.2,0,12633288)),L(.03,.02,.08,.22,.185,0,16724016),...eo(.62,.17,.038,.09)])}function to(n,t,e,i,s=11901560){let r=new bi,o=-n/2,a=n/2;r.moveTo(o,-t/2),r.lineTo(a-n*.25,-t/2),r.quadraticCurveTo(a-n*.05,-t*.4,a,0),r.quadraticCurveTo(a-n*.05,t*.4,a-n*.25,t/2),r.lineTo(o,t/2),r.closePath();let c=new gs(r,{depth:e,bevelEnabled:!1});c.rotateX(-Math.PI/2),c.translate(0,-.03,0);let l=new zr(r);return l.rotateX(-Math.PI/2),l.translate(0,e-.03+.001,0),[re(c,i),re(l,s)]}function Rp(n){if(n==="tug")return oe([...to(.7,.24,.08,13116958,3816768),L(.68,.02,.25,-.01,.035,0,1842204),L(.26,.12,.17,-.02,.05,0,dn),L(.14,.08,.15,.02,.17,0,dn),L(.145,.03,.155,.02,.2,0,pn),Gt(.03,.12,-.12,.23,0,15906075,"y",8),L(.03,.02,.031,-.12,.29,0,1842204)]);if(n==="speed")return oe([...to(.55,.18,.06,dn,14207144),L(.5,.012,.185,-.02,.025,0,3105488),L(.04,.05,.16,.06,.03,0,pn,{rz:.5}),L(.14,.03,.12,-.08,.03,0,14168106),L(.05,.06,.05,-.27,0,0,2764080)]);if(n==="ferry")return oe([...to(1.1,.34,.09,dn,8028038),L(1.05,.02,.35,-.02,.04,0,3105488),L(.7,.12,.28,-.05,.06,0,dn),L(.68,.04,.285,-.05,.12,0,pn),L(.3,.1,.22,0,.18,0,dn),L(.31,.03,.225,0,.22,0,pn),Gt(.035,.12,-.2,.25,0,15906075,"y",8)]);if(n==="sail"){let t=new ye;t.setAttribute("position",new te([.06,.08,0,.06,.62,0,-.24,.08,0,.06,.08,0,-.24,.08,0,.06,.62,0],3)),t.computeVertexNormals();let e=new ye;return e.setAttribute("position",new te([.07,.56,0,.07,.08,0,.27,.06,0,.07,.56,0,.27,.06,0,.07,.08,0],3)),e.computeVertexNormals(),oe([...to(.6,.18,.06,1849962,14207144),Gt(.008,.6,.06,.34,0,14737632,"y",5),re(t,16448244),re(e,16050384),L(.12,.03,.1,-.12,.03,0,dn)])}return oe([...to(.66,.16,.06,dn)])}var Cp=()=>oe([...to(.28,.06,.03,16777215,16777215),L(.05,.012,.045,0,0,0,2764080)]),Pp=()=>oe([L(.035,.05,.04,-.002,.005,0,15908888),re(new Nn(.018,8,6).translate(0,.075,0),15250570),re(new Nn(.02,8,4,0,Math.PI*2,0,Math.PI/2).translate(0,.08,0),14168106)]),Ip=()=>oe([L(.006,.006,.17,0,-.003,0,3816768),L(.02,.004,.03,0,-.002,.085,15908888),L(.02,.004,.03,0,-.002,-.085,15908888)]);function Lp(n){let i=new bn(.12,.12,1.44,12);i.rotateZ(Math.PI/2);let s=new Nn(.12,12,8,0,Math.PI*2,0,Math.PI/2);s.rotateZ(-Math.PI/2),s.scale(2.2,1,1),s.translate(2*.36,0,0);let r=new bn(.12,.12*.25,2*.26,12);r.rotateZ(Math.PI/2),r.translate(-2*.36-2*.13,.04,0);let o=(h,u,f,d,g=.25,_=.02,m=14212320)=>{let p=new bi;p.moveTo(0,0),p.lineTo(-g,h),p.lineTo(-g-u*.45,h),p.lineTo(-u,0),p.closePath();let b=[];for(let x of[1,-1]){let E=new gs(p,{depth:_,bevelEnabled:!1});E.rotateX(x*Math.PI/2),E.translate(f,d,0),b.push(re(E,m))}return b},a=new bi;a.moveTo(0,0),a.lineTo(-.22,.42),a.lineTo(-.36,.42),a.lineTo(-.38,0),a.closePath();let c=new gs(a,{depth:.02,bevelEnabled:!1});c.translate(-2*.36,.05,-.01);let l=oe([re(i.toNonIndexed(),dn),re(s.toNonIndexed(),dn),re(r.toNonIndexed(),dn),...o(.95,.42,.18,-.04,.32),...o(.34,.2,-2*.42,.06,.12,.014),re(c,n),L(2*.7,.03,2*.12+.004,-.02,-.02,0,n),L(2*.62,.025,2*.12+.006,0,.03,0,2766144),L(.06,.04,2*.12-.02,2*.38,.03,0,pn),Gt(.055,.24,.08,-.1,.36,n,"x",10),Gt(.055,.24,.08,-.1,-.36,n,"x",10),Gt(.02,.1,.5,-.14,0,Es,"y",6),Gt(.025,.1,-.05,-.14,.1,Es,"y",6),Gt(.025,.1,-.05,-.14,-.1,Es,"y",6)]);return l.translate(0,.19,0),l}var gi=15906075,bs=14260754,sa=2764080;function Dp(){let n=[];for(let[s,r]of[[.32/2,.32/2],[-.32/2,.32/2],[.32/2,-.32/2],[-.32/2,-.32/2]])n.push(L(.04,4.6,.04,s,0,r,gi));for(let s=.3;s<4.6;s+=.4)n.push(L(.32,.03,.03,0,s,.32/2,bs),L(.32,.03,.03,0,s,-.32/2,bs),L(.03,.03,.32,.32/2,s,0,bs),L(.03,.03,.32,-.32/2,s,0,bs));n.push(L(.9,.12,.9,0,0,0,9079428));let i=[L(6.4,.16,.22,3,0,0,gi),L(6.4,.03,.06,3,.16,0,bs),L(2,.14,.24,-1,0,0,gi),L(.5,.35,.38,-1.7,-.2,0,9079428),L(.36,.3,.3,.32,-.32,.18,gi),L(.2,.16,.304,.4,-.22,.18,pn),L(.12,.9,.12,0,.12,0,gi),L(4,.012,.012,1.95,.6,0,5593438,{rz:-.12}),L(2.2,.012,.012,-.95,.55,0,5593438,{rz:.35})];return{mast:oe(n),jib:oe(i),trolley:oe([L(.24,.08,.26,0,-.08,0,sa)]),cable:oe([L(.012,1,.012,0,-1,0,1842204)]),hook:oe([L(.08,.1,.08,0,-.1,0,gi),L(.02,.06,.02,0,-.16,0,sa)]),load:oe([L(.7,.05,.08,0,-.32,.06,12076586),L(.7,.05,.08,0,-.32,-.06,12076586),L(.7,.05,.08,0,-.27,0,12076586),L(.012,.13,.012,.2,-.2,0,1842204,{rz:.5}),L(.012,.13,.012,-.2,-.2,0,1842204,{rz:-.5})])}}function Np(){let n=oe([L(.7,.12,.16,0,0,.2,2764080),L(.7,.12,.16,0,0,-.2,2764080),L(.42,.08,.3,0,.06,0,3816768)]),t=oe([L(.6,.18,.46,-.06,.14,0,gi),L(.22,.2,.2,.14,.32,.12,gi),L(.2,.12,.205,.15,.36,.12,pn),L(.2,.14,.42,-.3,.16,0,bs),Gt(.02,.12,-.18,.38,-.12,sa,"y",6)]),e=oe([L(.72,.09,.08,.36,-.045,0,gi)]),i=oe([L(.56,.07,.06,.28,-.035,0,bs)]),s=oe([L(.12,.14,.16,.04,-.14,0,sa),L(.16,.02,.16,.08,-.16,0,5593438)]),r=oe([re(new Nn(.08,6,4).scale(1,.6,1).translate(.05,-.04,0).toNonIndexed(),8018492)]);return{tracks:n,house:t,boom:e,stick:i,bucket:s,dirt:r}}function Up(){return oe([L(.6,.12,.14,0,0,.17,2764080),L(.6,.12,.14,0,0,-.17,2764080),L(.5,.18,.3,-.02,.1,0,gi),L(.22,.2,.26,-.12,.28,0,gi),L(.2,.12,.265,-.12,.33,0,pn),L(.06,.24,.62,.38,0,0,bs),Gt(.02,.15,.12,.33,.08,sa,"y",6)])}function zp(){return oe([L(.3,.1,.11,.06,.07,0,3115566),L(.04,.07,.112,.21,.08,0,2764080),L(.16,.2,.15,-.1,.1,0,3115566),L(.162,.12,.152,-.1,.18,0,pn),L(.19,.014,.18,-.1,.3,0,3115566),Gt(.015,.08,.1,.2,.03,2764080,"y",6),Gt(.085,.05,-.12,.085,.1,Es,"z",12),Gt(.085,.05,-.12,.085,-.1,Es,"z",12),Gt(.05,.052,-.12,.085,.1,15908888,"z",10),Gt(.05,.052,-.12,.085,-.1,15908888,"z",10),Gt(.05,.04,.15,.05,.075,Es,"z",10),Gt(.05,.04,.15,.05,-.075,Es,"z",10),Gt(.028,.042,.15,.05,.075,15908888,"z",8),Gt(.028,.042,.15,.05,-.075,15908888,"z",8),L(.1,.03,.34,-.3,.02,0,9080724)])}function Op(n){let{w:t,d:e,floors:i}=n,s=.3*i+.08,r=[L(e,s,t,0,0,0,n.body)],o=new ye,a=.24,c=e/2+.04,l=t/2+.05,h=[[-c,s,-l],[c,s,-l],[0,s+a,-l],[-c,s,l],[c,s,l],[0,s+a,l]],u=(f,d,g)=>[...h[f],...h[d],...h[g]];o.setAttribute("position",new te([...u(0,2,1),...u(3,4,5),...u(1,2,5),...u(1,5,4),...u(0,3,5),...u(0,5,2)],3)),o.computeVertexNormals(),r.push(re(o,n.roof)),r.push(L(.01,.15,.08,e/2,0,0,7031344));for(let f=0;f<i;f++)for(let d of[-t*.3,t*.3])r.push(L(.01,.09,.1,e/2,.1+f*.3,d,9418960));return n.garage&&r.push(L(e*.8,.2,.3,-.04,0,t/2+.15,n.body),L(e*.8+.04,.03,.34,-.04,.2,t/2+.15,n.roof),L(.01,.15,.24,e*.36,0,t/2+.15,15263970)),oe(r)}function Fp(n){let t=new Mn(n.w,n.h,n.d);t.translate(n.x,n.h/2,n.z);let e=t.attributes.uv,i=t.attributes.normal;for(let r=0;r<e.count;r++){let o=Math.abs(i.getY(r)),a=Math.abs(i.getX(r));if(o>.5){e.setXY(r,.02,.02);continue}e.setXY(r,e.getX(r)*(a>.5?n.d:n.w)/.25,e.getY(r)*n.h/.3)}let s=[re(t,n.color)];if(n.top){let r=re(new Mn(n.w*.4,.25,n.d*.4).translate(n.x,n.h+.125,n.z),9080724);r.attributes.uv.array.fill(.02),s.push(r)}return s}var pe=null,Ri=null,yu=!1,Qc=null;function js(){if(pe){pe.state==="suspended"&&pe.resume();return}let n=globalThis.AudioContext||globalThis.webkitAudioContext;if(!n)return;pe=new n,Ri=pe.createGain(),Ri.gain.value=yu?0:.85,Ri.connect(pe.destination),Qc=pe.createBuffer(1,pe.sampleRate*2,pe.sampleRate);let t=Qc.getChannelData(0);for(let r=0;r<t.length;r++)t[r]=Math.random()*2-1;let e=pe.createBufferSource(),i=pe.createBiquadFilter(),s=pe.createGain();e.buffer=Qc,e.loop=!0,i.type="lowpass",i.frequency.value=220,s.gain.value=.035,e.connect(i).connect(s).connect(Ri),e.start()}function vu(n){yu=n,Ri&&(Ri.gain.value=n?0:.85)}var tl=()=>yu;function Se(n,t,e,i=.2,s="triangle",r=n,o=.015){if(!pe)return;let a=pe.createOscillator(),c=pe.createGain(),l=pe.currentTime+t;a.type=s,a.frequency.setValueAtTime(n,l),a.frequency.exponentialRampToValueAtTime(r,l+e),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(i,l+o),c.gain.exponentialRampToValueAtTime(.001,l+e),a.connect(c).connect(Ri),a.start(l),a.stop(l+e+.05)}function Ss(n,t,e,i,s="sawtooth",r=1400){if(!pe)return;let o=pe.currentTime+t,a=pe.createGain(),c=pe.createBiquadFilter();c.type="lowpass",c.frequency.value=r,c.Q.value=.7,a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(i,o+.06),a.gain.setValueAtTime(i,o+e-.12),a.gain.linearRampToValueAtTime(0,o+e),c.connect(a).connect(Ri);for(let l of n){let h=pe.createOscillator();h.type=s,h.frequency.setValueAtTime(l*.97,o),h.frequency.linearRampToValueAtTime(l,o+.08),h.connect(c),h.start(o),h.stop(o+e+.05)}}function Ue(n,t,e,i,s=1,r=i,o="bandpass"){if(!pe)return;let a=pe.createBufferSource(),c=pe.createBiquadFilter(),l=pe.createGain(),h=pe.currentTime+n;a.buffer=Qc,a.loop=!0,c.type=o,c.Q.value=s,c.frequency.setValueAtTime(i,h),c.frequency.exponentialRampToValueAtTime(r,h+t),l.gain.setValueAtTime(0,h),l.gain.linearRampToValueAtTime(e,h+.01),l.gain.exponentialRampToValueAtTime(.001,h+t),a.connect(c).connect(l).connect(Ri),a.start(h,Math.random()),a.stop(h+t+.05)}var Bp=()=>{Se(520,0,.09,.12,"sine",900)};function kp(){let n=[311,370,415,494,622];Ss(n,0,.9,.06),Ss(n,1,.35,.06),Ss(n,1.45,1.1,.06),Ue(0,2.6,.02,300,.5,300,"lowpass")}function Hp(){for(let n=0;n<6;n++)Se(1180,n*.42,.6,.11,"sine"),Se(1180*2.76,n*.42,.25,.04,"sine");for(let n=0;n<8;n++)Ue(.4+n*.32,.18,.12,700,1.2,300)}var ra=(n=1)=>{for(let t of[0,.2])Se(440*n,t,.15,.09,"square"),Se(554*n,t,.15,.07,"square")},el=()=>{Ss([155,185,233],0,.75,.08,"sawtooth",900)};function oa(){for(let n=0;n<4;n++)Se(1050,n*.45,.25,.08,"square");Ue(.6,1.4,.18,500,.7,150,"lowpass");for(let n=0;n<10;n++)Ue(.7+n*.1+Math.random()*.05,.08,.1,600+Math.random()*900,3)}function Gp(){Ss([294,349,440],0,.5,.07,"triangle",2200),Ss([294,349,440],.65,.8,.07,"triangle",2200),Ue(.2,1.6,.1,900,.6,300,"lowpass")}function Vp(){for(let n=0;n<7;n++)Ue(n*.07,.18,.12,3500+Math.random()*2500,1.5);for(let n=0;n<3;n++)Se(2600+n*300,.25+n*.13,.09,.06,"sine",4200)}var Wp=()=>{Se(300,0,.18,.15,"sine",900),Ue(.02,.25,.06,1200,1,500)},Xp=()=>{Ue(0,.05,.08,1800,2)};function Qs(n=!1){Se(n?1500:2100,0,n?.9:.35,.035,"sine",n?1250:1800,.05),Ue(n?.5:.15,n?.9:.4,n?.09:.06,2500,.5,1200,"highpass")}var Yp=(n=1)=>{Se(392*n,0,.28,.09,"square"),Se(494*n,0,.28,.07,"square")},qp=()=>{Ue(0,.7,.14,3e3,.4,1500,"highpass")};function Zp(n=2){for(let t=0;t<n;t++)Se(960,t*.7,.35,.07,"sawtooth",960),Se(720,t*.7+.35,.35,.07,"sawtooth",720)}function Jp(){Se(500,0,1,.07,"sawtooth",1100),Se(1100,1,.9,.07,"sawtooth",500),Ss([110,139,165],.1,.6,.08,"sawtooth",700)}function Mu(){Ss([98,123,147],0,1.3,.1,"sawtooth",600),Ue(0,1.3,.03,200,.5,200,"lowpass")}function $p(){if(!pe)return;let n=pe.createOscillator(),t=pe.createBiquadFilter(),e=pe.createGain(),i=pe.currentTime;n.type="sawtooth",n.frequency.setValueAtTime(70,i),n.frequency.exponentialRampToValueAtTime(190,i+.5),n.frequency.exponentialRampToValueAtTime(120,i+1.2),t.type="lowpass",t.frequency.value=900,e.gain.setValueAtTime(0,i),e.gain.linearRampToValueAtTime(.09,i+.05),e.gain.exponentialRampToValueAtTime(.001,i+1.3),n.connect(t).connect(e).connect(Ri),n.start(i),n.stop(i+1.4),Ue(.1,1.2,.08,800,.6,400,"lowpass")}var Kp=()=>{for(let n=0;n<2;n++)Se(1568,n*.35,.8,.09,"sine"),Se(1568*2.4,n*.35,.3,.03,"sine")},jp=()=>{Ue(0,.35,.16,1800,.6,600),Ue(.4,.3,.12,2200,.6,700),Se(260,.02,.12,.06,"sine",700)};function Qp(){Ue(0,.12,.05,2500,1),Se(1200,.14,.08,.06,"square"),Se(900,.24,.08,.06,"square"),Ue(.3,1.4,.07,1800,.5,300,"bandpass")}function t0(){Se(300,0,1.6,.04,"sawtooth",1400,.4),Ue(.2,2.2,.12,400,.4,2200,"bandpass")}function e0(){Ue(0,2.4,.16,300,.4,900,"lowpass"),Ue(.3,1.8,.05,3e3,.5,1500,"bandpass")}function n0(){Se(220,0,.3,.12,"square",180),Se(660,0,.15,.06,"triangle",500),Ue(0,.2,.1,1500,2)}function i0(){for(let n=0;n<8;n++)Ue(n*.07,.04,.12,2500,3)}function s0(){Ue(0,.9,.12,1200,.8,3200,"bandpass"),Se(90,0,.9,.06,"sawtooth",70)}function r0(){for(let n=0;n<10;n++)Se(55+n%2*6,n*.09,.08,.1,"sawtooth",50)}function o0(){for(let n=0;n<8;n++)Se(85,n*.16,.08,.13,"square",60),Ue(n*.16,.05,.06,500,1)}var nl=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},c0=(n,t)=>Math.sin(n*1.7+Math.sin(t*2.3))*.5+Math.sin(t*3.1+n*.7)*.3+Math.sin(n*7.3-t*5.9)*.2,we=n=>new Vt(n),il=(n,t)=>Math.atan2(-t,n);function tr(n,t,e,i=!0){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new ps(s);return r.colorSpace=Ce,r.anisotropy=4,i&&(r.wrapS=r.wrapT=us),r}function aa(n,t,e=0,i=0,s=n.len,r=.25){let o=[],a=[],c=[],l=Math.max(2,Math.ceil((s-i)/r));for(let u=0;u<=l;u++){let f=i+(s-i)*u/l,d=n.at(f),g=-d.hz,_=d.hx;if(o.push(d.x+g*t/2,d.y+e,d.z+_*t/2,d.x-g*t/2,d.y+e,d.z-_*t/2),a.push(0,f,1,f),u<l){let m=u*2;c.push(m,m+2,m+1,m+1,m+2,m+3)}}let h=new ye;if(h.setAttribute("position",new te(o,3)),h.setAttribute("uv",new te(a,2)),h.setIndex(c),h.computeVertexNormals(),h.attributes.normal.getY(0)<0){for(let u=0;u<c.length;u+=3){let f=c[u+1];c[u+1]=c[u+2],c[u+2]=f}h.setIndex(c),h.computeVertexNormals()}return h.toNonIndexed()}var bu=(n,t,e,i,s,r=null)=>{let o=new Dn(e-n,i-t);return o.rotateX(-Math.PI/2),o.translate((n+e)/2,s,(t+i)/2),r&&o.attributes.uv.array.fill(r),o.toNonIndexed()},Eu=(n,t)=>Zo(n,t),mn={GRASS:we(6265402),GRASS2:we(8829006),DRY:we(10134106),LAWN:we(7646533),PAVE:we(11775910),PAVE2:we(10657429),DIRT:we(10517590),DIRT2:we(8018492),FORESTF:we(4155948),SAND:we(14207392),BED:we(4151898),HILL:we(5668922),PLOW:we(7229492),AIRG:we(9417562),FAR:we(4023856)};function Su(n,t,e,i){let s=c0(n*.6,t*.6);i.copy(mn.GRASS).lerp(mn.GRASS2,.5+.5*s),s>.55&&i.lerp(mn.DRY,(s-.55)*1.2),(ke(Gc,n,t,.5)||ke(Vc,n,t,.5)||t>21&&t<34&&n<8&&n>-48)&&i.lerp(mn.LAWN,.6),ke(pu,n,t,.6)&&i.copy(mn.PAVE).lerp(mn.PAVE2,.5+.5*Math.sin(n*3)*Math.sin(t*3)),ke(qe,n,t,.2)&&i.copy(mn.DIRT).lerp(mn.DIRT2,.5+.5*s),ke(On,n,t,-1)&&i.lerp(mn.FORESTF,nl(0,3,Math.min(n-On.x0,On.z1-t))),ke(Wc,n,t)&&i.copy(mn.AIRG).lerp(mn.GRASS2,.3+.3*s),ke(be,n,t,.3)&&i.copy(mn.PLOW),e>.4&&i.lerp(mn.HILL,nl(.4,2.5,e)*.7);let r=Math.max(Be.x0-n,n-Be.x1,Be.z0-t,t-Be.z1,0);r>9&&i.lerp(mn.FAR,nl(9,16,r)*(.75+.25*c0(n*1.7,t*1.7)));let o=Math.abs(t-Jr(n));return o<wi+.9&&i.lerp(mn.SAND,1-nl(wi+.3,wi+.9,o)),e<$r&&i.copy(mn.BED),i}function wu(n,t,e){let i=n.attributes.position,s=new Float32Array(i.count*3),r=t+1,o=i.count/r;for(let a=0;a<i.count;a++){let c=a%r,l=Math.floor(a/r),h=c>0?a-1:a,u=c<t?a+1:a,f=l>0?a-r:a,d=l<o-1?a+r:a,g=(e[u]-e[h])/(i.getX(u)-i.getX(h)||1),_=(e[d]-e[f])/(i.getZ(d)-i.getZ(f)||1),m=1/Math.hypot(g,1,_);s[a*3]=-g*m,s[a*3+1]=m,s[a*3+2]=-_*m}n.setAttribute("normal",new Pe(s,3))}function l0(n,{quality:t}){let e={ground:[],water:[],trees:[]},i=[],s=(A,Y=!0,N=!0)=>(A.castShadow=Y,A.receiveShadow=N,A.matrixAutoUpdate=!1,A.updateMatrix(),n.add(A),i.push(A),A),r=(A={})=>new ve({vertexColors:!0,...A});{let{x0:A,x1:Y,z0:N,z1:et}=qr,bt=t>0?.8:1.6,gt=Math.round((Y-A)/bt),Lt=Math.round((et-N)/bt),Xt=new Dn(Y-A,et-N,gt,Lt);Xt.rotateX(-Math.PI/2),Xt.translate((A+Y)/2,0,(N+et)/2);let y=Xt.attributes.position,D=new Float32Array(y.count*3),G=new Vt,V=1e-4,X=new Float32Array(y.count);for(let Pt=0;Pt<y.count;Pt++){let zt=y.getX(Pt),Ot=y.getZ(Pt),$t=zt>$e.x0+V&&zt<$e.x1-V&&Ot>$e.z0+V&&Ot<$e.z1-V;X[Pt]=$t&&zt>$e.x0+bt*1.5&&zt<$e.x1-bt*1.5&&Ot>$e.z0+bt*1.5&&Ot<$e.z1-bt*1.5?0:Eu(zt,Ot);let Yt=$t?-.5:X[Pt];y.setY(Pt,Yt),Su(zt,Ot,Yt,G),D[Pt*3]=G.r,D[Pt*3+1]=G.g,D[Pt*3+2]=G.b}Xt.setAttribute("color",new Pe(D,3)),wu(Xt,gt,X);let St=s(new It(Xt,r()),!1,!0);St.name="city-ground",e.ground.push(St)}let o=tr(256,256,(A,Y,N)=>{A.fillStyle="#ffffff",A.fillRect(0,0,Y,N);let et=Xe(4);A.strokeStyle="rgba(30,60,80,0.16)",A.lineWidth=2;for(let bt=0;bt<60;bt++){let gt=et()*Y,Lt=et()*N,Xt=15+et()*40;A.beginPath(),A.moveTo(gt,Lt),A.quadraticCurveTo(gt+Xt/2,Lt+3,gt+Xt,Lt),A.stroke()}A.strokeStyle="rgba(255,255,255,0.4)";for(let bt=0;bt<40;bt++){let gt=et()*Y,Lt=et()*N,Xt=8+et()*30;A.beginPath(),A.moveTo(gt,Lt),A.lineTo(gt+Xt,Lt+1),A.stroke()}});{let A=aa(Zr,wi*2+1.4,$r,0,Zr.len,.5),Y=A.attributes.uv;for(let et=0;et<Y.count;et++)Y.setXY(et,Y.getX(et)*1.2,Y.getY(et)/4);let N=s(new It(A,new An({map:o,color:4884136,roughness:.2,metalness:.05,transparent:!0,opacity:.92})),!1,!0);N.name="river",e.water.push(N)}let a=tr(64,128,(A,Y,N)=>{A.fillStyle="#55585c",A.fillRect(0,0,Y,N);let et=Xe(3);for(let bt=0;bt<900;bt++)A.fillStyle=["#4b4e52","#606366","#5a5d61"][Math.floor(et()*3)],A.fillRect(et()*Y,et()*N,1.5,1.5);A.fillStyle="#ecece6",A.fillRect(3,0,2,N),A.fillRect(Y-5,0,2,N),A.fillStyle="#e8c840",A.fillRect(Y/2-1,0,2,N/2)});a.anisotropy=8;let c=new ve({map:a,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});{let A=[],Y=[];for(let gt of Hc)(gt.oneway?Y:A).push(aa(Ee(gt.pts),gt.oneway?.32:Fn,.012,0,void 0,.5));for(let gt of op)gt.gate||A.push(bu(gt.x-Fn/2-.02,gt.z-Fn/2-.02,gt.x+Fn/2+.02,gt.z+Fn/2+.02,.016,.3));let N=s(new It(Ks(A),c),!1,!0);N.name="streets",e.ground.push(N);let et=tr(32,64,(gt,Lt,Xt)=>{gt.fillStyle="#55585c",gt.fillRect(0,0,Lt,Xt),gt.fillStyle="#ecece6",gt.fillRect(2,0,2,Xt),gt.fillRect(Lt-4,0,2,Xt)}),bt=s(new It(Ks(Y),new ve({map:et,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),!1,!0);bt.name="ramps",e.ground.push(bt)}{let A=[];for(let Y of Hc){let N=Y.pts,et=(N[0][0]+N[N.length-1][0])/2,bt=(N[0][1]+N[N.length-1][1])/2;if(!(ke(pu,et,bt,.5)||ke(Gc,et,bt,.5)||ke(Vc,et,bt,.5))||N.some(Lt=>Lt[2]>0))continue;let gt=Ee(N);for(let Lt of[-1,1])A.push(re(aa(gt.shifted(Lt*(Fn/2+.07)),.12,.02,.3,gt.len-.3,1),13618114))}s(new It(oe(A),r({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),!1,!0)}{let A=[];for(let et of kc){let bt=Hc.find(Lt=>Lt.pts.length>2&&Lt.pts[0][0]===et),gt=Ee(bt.pts);for(let Lt=0;Lt<gt.len;Lt+=.25){let Xt=gt.at(Lt),y=gt.at(Lt+.25);if(Xt.y<.02&&y.y<.02)continue;let D=Math.atan2(y.y-Xt.y,y.z-Xt.z),G=(Xt.y+y.y)/2,V=(Xt.z+y.z)/2,X=(St,Pt,zt,Ot,$t,Yt)=>{let jt=new Mn(St,Pt,zt);return jt.rotateX(-D),jt.translate(et+Ot,G+$t,V),re(jt,Yt)};A.push(X(Fn+.22,.1,.27,0,-.045,11841446),X(.04,.09,.27,Fn/2+.09,.05,14210252),X(.04,.09,.27,-Fn/2-.09,.05,14210252))}for(let Lt=13.4;Lt<22;Lt+=2.1){let Xt=gt.at(Lt-10),y=Eu(et,Lt);A.push(L(.2,Xt.y-.1-y+.3,.7,et,y-.3,Lt,11841446,{ry:Math.PI/2}))}if(et===8){for(let D of[-1,1]){let G=et+D*(Fn/2+.14);for(let V=0;V<24;V++){let X=V/24,St=(V+1)/24,Pt=13.9+(21.3-13.9)*X,zt=13.9+(21.3-13.9)*St,Ot=Ti+1.25*Math.sin(Math.PI*X),$t=Ti+1.25*Math.sin(Math.PI*St),Yt=new Mn(.07,.07,Math.hypot(zt-Pt,$t-Ot)+.02);Yt.rotateX(-Math.atan2($t-Ot,zt-Pt)),Yt.translate(G,(Ot+$t)/2,(Pt+zt)/2),A.push(re(Yt,12073259)),V%3===0&&V>0&&A.push(L(.015,Ot-Ti,.015,G,Ti,Pt,9054752))}}for(let D=2;D<23;D+=4){let G=D/24,V=13.9+(21.3-13.9)*G,X=Ti+1.25*Math.sin(Math.PI*G);X>Ti+.75&&A.push(L(.05,.05,Fn+.3,et,X-.03,V,12073259,{ry:Math.PI/2}))}}}s(new It(oe(A),r()),!0,!0).name="bridges"}let l=new ia,h=[];{let A=[];for(let Y of qo)for(let N of Ye.filter(et=>et.to===Y.node)){let et=N.path.at(N.path.len),bt=et.x-et.hz*.3,gt=et.z+et.hx*.3;A.push(Gt(.014,.42,bt,.21,gt,3816768,"y",5),L(.05,.1,.05,bt,.38,gt,2764080)),h.push({x:bt,z:gt,node:Y.node,group:N.group,id:Y.id})}s(new It(oe(A),r()),!0,!1)}let u=new en(new Nn(.03,6,4),new Tn({color:16777215}),h.length);{let A=new Ae;h.forEach((Y,N)=>{A.position.set(Y.x,.45,Y.z),A.updateMatrix(),u.setMatrixAt(N,A.matrix),u.setColorAt(N,we(16711680))}),n.add(u)}let f={red:we(16722458),amber:we(16756736),green:we(2817882)},d=mu();{let A=[];for(let Y of d){let N=Op(Y);N.rotateY(Math.atan2(-Y.fz,Y.fx)),N.translate(Y.x,0,Y.z),A.push(N);let et=Y.garage?Y.w/2+.15:Y.w*.3,bt=-Y.fz,gt=Y.fx,Lt=Y.x+Y.fx*(Y.d/2+.3)+bt*et,Xt=Y.z+Y.fz*(Y.d/2+.3)+gt*et,y=new Dn(.62,.2);y.rotateX(-Math.PI/2),y.rotateY(Math.atan2(-Y.fz,Y.fx)),y.translate(Lt,.008,Xt),A.push(re(y.toNonIndexed(),10131343))}s(new It(oe(A),r()),!0,!0).name="houses"}let g=tr(32,32,A=>{A.fillStyle="#ffffff",A.fillRect(0,0,32,32),A.fillStyle="#56687a",A.fillRect(6,8,20,16),A.fillStyle="#7d93a8",A.fillRect(6,8,9,7)});{let A=up().flatMap(et=>Fp(et)),Y=s(new It(Ks(A),new ve({map:g,vertexColors:!0})),!0,!0);Y.name="towers";let N=[Gt(.9,.12,0,.06,-14.4,13157044,"y",20),Gt(.8,.02,0,.12,-14.4,7321304,"y",20),Gt(.1,.5,0,.25,-14.4,13157044,"y",8),Gt(.3,.05,0,.45,-14.4,13157044,"y",12)];s(new It(oe(N),r()),!0,!0)}let _=fp(),m=[];{let A=new Ae,Y=Xe(61),N=[4156206,4946484,3497768,5933628,3101734,4617007],et=new ve({color:16777215,flatShading:!0}),bt=new Wi(1,0);bt.translate(0,1,0);let gt=new ms(.75,2.4,6,1,!0);gt.translate(0,1.2,0);let Lt=new Map,Xt=30;for(let y of _){let D=`${Math.floor(y.x/Xt)},${Math.floor(y.z/Xt)},${y.pine}`;Lt.has(D)||Lt.set(D,[]),Lt.get(D).push(y)}for(let y of Lt.values()){let D=y[0].pine,G=new en(D?gt:bt,et,y.length);y.forEach((V,X)=>{V.y=Eu(V.x,V.z)-.02,V.yaw=Y()*6.3,V.shake=0,V.i=X,V.mesh=G,A.position.set(V.x,V.y,V.z),A.rotation.set(0,V.yaw,0),D?A.scale.set(V.r*1,V.r*1.15,V.r*1):A.scale.set(V.r,V.r*.95,V.r),A.updateMatrix(),G.setMatrixAt(X,A.matrix),G.setColorAt(X,we(D?[2902570,3496496,2639146][Math.floor(Y()*3)]:N[Math.floor(Y()*N.length)]))}),G.computeBoundingSphere(),G.castShadow=!0,G.receiveShadow=!0,G.name=D?"city-pines":"city-trees",n.add(G),m.push({mesh:G,list:y,pine:D}),e.trees.push(G)}}let p=new Set,b=(A,Y)=>{let N=b.o||(b.o=new Ae),et=A.shake*Math.sin(Y*28)*.22;N.position.set(A.x,A.y,A.z),N.rotation.set(0,A.yaw,et),A.pine?N.scale.set(A.r,A.r*1.15,A.r):N.scale.set(A.r,A.r*.95,A.r),N.scale.multiplyScalar(1+A.shake*.25),N.updateMatrix(),A.mesh.setMatrixAt(A.i,N.matrix),A.mesh.instanceMatrix.needsUpdate=!0};{let A=me.x1-me.x0,Y=tr(1024,64,(y,D,G)=>{y.fillStyle="#3e4146",y.fillRect(0,0,D,G);let V=Xe(8);for(let X=0;X<3e3;X++)y.fillStyle=["#36393d","#46494d"][Math.floor(V()*2)],y.fillRect(V()*D,V()*G,2,2);y.fillStyle="#f0f0ea";for(let X=70;X<D-70;X+=28)y.fillRect(X,G/2-1,14,2);for(let X of[6,D-26])for(let St=6;St<G-6;St+=6)y.fillRect(X,St,20,3);y.fillRect(0,2,D,1.5),y.fillRect(0,G-3.5,D,1.5),y.save(),y.font="bold 22px sans-serif",y.textAlign="center",y.textBaseline="middle",y.translate(44,G/2),y.rotate(Math.PI/2),y.fillText("09",0,0),y.restore(),y.save(),y.translate(D-44,G/2),y.rotate(-Math.PI/2),y.font="bold 22px sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("27",0,0),y.restore()},!1),N=new Dn(A,me.half*2);N.rotateX(-Math.PI/2),N.translate((me.x0+me.x1)/2,.012,me.z),s(new It(N,new ve({map:Y,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),!1,!0).name="runway";let et=tr(32,64,(y,D,G)=>{y.fillStyle="#5a5d61",y.fillRect(0,0,D,G),y.fillStyle="#e8c840",y.fillRect(D/2-1.5,0,3,G)}),bt=vs,gt=[aa(di,.75,.008-0,0,bt.rollStart-.6,.2),aa(di,.75,.008,bt.exit+.6,di.len,.2)];gt.forEach(y=>{let D=y.attributes.position;for(let G=0;G<D.count;G++)D.setY(G,.009)}),s(new It(Ks(gt),new ve({map:et,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),!1,!0);let Lt=[re(bu(Qn.x0,Qn.z0,Qn.x1,Qn.z1,.006),9277330),L(10.5,.55,.9,16.8,0,22.75,15131350),L(10.52,.22,.92,16.8,.2,22.75,3824248),L(10.8,.05,1.1,16.8,.55,22.75,11578530),L(.25,.12,.9,17.5,.28,23.6,14210252),Gt(.28,2.2,25.2,1.1,23.2,15131350,"y",10),Gt(.52,.32,25.2,2.35,23.2,2771560,"y",10),Gt(.58,.06,25.2,2.54,23.2,5922145,"y",10),Gt(.012,.6,45.5,.3,29.6,14540253,"y",5),Gt(.04,.22,45.62,.56,29.6,16738842,"x",6,.02)],Xt=new bn(1.3,1.3,3.2,14,1,!1,0,Math.PI);Xt.rotateZ(Math.PI/2),Xt.rotateY(Math.PI/2),Xt.translate(32,0,24.6),Lt.push(re(Xt.toNonIndexed(),10134445),L(2,.95,.04,32,0,26.21,5923952)),s(new It(oe(Lt),r()),!0,!0).name="airport"}{let A=tr(64,256,(gt,Lt,Xt)=>{gt.fillStyle="#6e5034",gt.fillRect(0,0,Lt,Xt);for(let y=0;y<Xt;y+=16)gt.fillStyle="#5a4028",gt.fillRect(0,y,Lt,6),gt.fillStyle=y<Xt/2?"#8fbf4a":"#7a5a3c",gt.fillRect(0,y+8,Lt,4)}),Y=bu(be.x0,be.z0,be.x1,be.z1,.01),N=Y.attributes.uv;for(let gt=0;gt<N.count;gt++)N.setXY(gt,N.getX(gt)*(be.x1-be.x0)/2,N.getY(gt)*(be.z1-be.z0)/6);s(new It(Y,new ve({map:A,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),!1,!0).name="field";let et=new bn(.7,.7,2,10,1,!1,0,Math.PI);et.rotateZ(Math.PI/2),et.rotateX(-Math.PI/2),et.scale(1,.7,1),et.translate(-36,.8,30.5);let bt=[L(2,.8,1.4,-36,0,30.5,11022890),L(.02,.5,.5,-35,0,30.5,16053488),re(et.toNonIndexed(),5913130),Gt(.35,1.8,-37.6,.9,31.4,13159632,"y",12),re(new Nn(.35,12,6,0,Math.PI*2,0,Math.PI/2).translate(-37.6,1.8,31.4).toNonIndexed(),10134445)];for(let gt=be.x0;gt<=be.x1;gt+=.8)for(let Lt of[be.z0-.3,be.z1+.3])bt.push(L(.03,.12,.03,gt,0,Lt,9071176));for(let gt of[be.z0-.3,be.z1+.3])bt.push(L(be.x1-be.x0,.02,.015,(be.x0+be.x1)/2,.08,gt,9071176));s(new It(oe(bt),r()),!0,!0).name="farm"}let x=Js.at(Ko),E={x:x.x-x.hx*.75,z:x.z-x.hz*.75+.15};{let A=[],Y=(et,bt,gt,Lt)=>{let Xt=Math.hypot(gt-et,Lt-bt);for(let y=0;y<Xt;y+=.6){let D=y/Xt;A.push(L(.6,.18,.02,et+(gt-et)*(D+.3/Xt),0,bt+(Lt-bt)*(D+.3/Xt),Math.floor(y/.6)%2?15884827:16053488,{ry:Math.atan2(-(Lt-bt),gt-et)}))}};Y(qe.x0,qe.z0,qe.x1,qe.z0),Y(qe.x0,qe.z1,qe.x1,qe.z1),Y(qe.x0,qe.z0,qe.x0,qe.z1),Y(qe.x1,qe.z0,qe.x1,qe.z1);let N=$s;for(let et=0;et<N.floors;et++){let bt=et*N.floorH;et>0&&A.push(L(N.w,.06,N.d,N.x,bt-.06,N.z,11841446));for(let gt=0;gt<4;gt++)for(let Lt=0;Lt<4;Lt++)et===N.floors-1&&(gt+Lt)%2||A.push(L(.08,N.floorH-.06,.08,N.x-N.w/2+.1+gt*(N.w-.2)/3,bt,N.z-N.d/2+.1+Lt*(N.d-.2)/3,10130828))}A.push(L(N.w+.3,.04,N.d+.3,N.x,0,N.z,10130828));for(let[et,bt]of[[-1,-1],[1,-1],[-1,1],[1,1]])A.push(L(.02,N.floorH*3,.02,N.x+et*(N.w/2+.1),0,N.z+bt*(N.d/2+.1),15906075));for(let et=0;et<4;et++)A.push(L(.75,.05,.08,ne.stack.x,.06+Math.floor(et/2)*.05,ne.stack.z-.15+et%2*.3,12076586));A.push(L(.1,.06,.6,ne.stack.x-.3,0,ne.stack.z,9071176),L(.1,.06,.6,ne.stack.x+.3,0,ne.stack.z,9071176)),A.push(re(new Mc(.75,16).rotateX(-Math.PI/2).translate($o.x,.01,$o.z).toNonIndexed(),4863268));for(let[et,bt,gt,Lt]of[[E.x,E.z,.6,.38],[$o.x-.9,$o.z-.6,.45,.25],[mi.x+.15,mi.z0-.6,.4,.22],[mi.x+.1,mi.z1+.65,.42,.24]])A.push(re(new ms(gt,Lt,10).translate(et,Lt/2,bt).toNonIndexed(),9071176));A.push(L(1.2,.35,.5,17.9,0,-11.6,16053488),L(1.22,.03,.52,17.9,.35,-11.6,3105488),L(1.21,.1,.3,17.9,.18,-11.6,3824248),L(.18,.32,.18,9.4,0,-11.4,3105488),...[[14.2,-11.4],[14.6,-11.4],[15,-11.4],[9.5,-18.6]].map(([et,bt])=>re(new ms(.04,.12,6).translate(et,.06,bt).toNonIndexed(),15884827)),L(.62,.04,.17,10.2,.03,-10.7-.2+0,2764080),L(.16,.13,.17,10.45,.05,-10.9,16053488),re(new bn(.1,.12,.36,10).rotateZ(Math.PI/2-.25).translate(10.1,.2,-10.9).toNonIndexed(),15884827)),s(new It(oe(A),r()),!0,!0).name="site"}let C=[],R=()=>new z,T=A=>A.popT!==void 0&&A.popT<.45?1+Math.sin(A.popT/.45*Math.PI)*.35:1,O=A=>A.popT!==void 0?Math.max(0,1-A.popT/.9):0,M=()=>new An({vertexColors:!0,roughness:.55,metalness:.1,emissive:0}),w=(A,Y=M())=>{let N=new It(A,Y);return N.castShadow=!0,N.receiveShadow=!0,N.rotation.order="YXZ",n.add(N),N},k=(A,Y)=>{let N=O(Y);A.emissive.setRGB(.55*N,.45*N,.05*N)},q=new Zc(l),j=q.cars.filter(A=>A.kind==="car"||A.kind==="taxi"),I=q.cars.filter(A=>A.kind==="van"),B=new An({vertexColors:!0,roughness:.55,metalness:.1}),K=new en(Mp(),B,j.length),ot=new en(bp(),B,I.length);for(let[A,Y]of[[K,j],[ot,I]])Y.forEach((N,et)=>{N.inst=A,N.i=et,A.setColorAt(et,we(N.color))}),A.castShadow=!0,A.receiveShadow=!0,A.frustumCulled=!1,n.add(A);let ct={bus:A=>Ep(A.color),garbage:()=>Sp(),police:()=>wp(),fire:()=>Ap()};for(let A of q.cars)ct[A.kind]&&(A.mesh=w(ct[A.kind](A)),A.kind==="police"&&(A.bar=new It(Tp(),new Tn({vertexColors:!0})),A.bar.position.set(-.02,.145,0),A.mesh.add(A.bar)));let rt=new Vt,nt=new Ae;for(let A of q.cars){let Y={name:A.kind,mover:A,pos:(()=>{let N=R();return()=>{let et=q.where(A);return N.set(et.x,et.y+.05,et.z)}})(),size:A.len,signY:.42};Y.tap=N=>{let et=q.toggle(A);if(A.kind==="police"&&(A.siren=et?0:3,Zp(et?1:2)),et)return A.kind==="bus"?(qp(),N.stop("PSSSH!")):A.kind==="garbage"?(Qs(),oa(),N.stop("BEEP BEEP BEEP")):A.kind==="fire"?(Qs(!0),Jp(),N.stop("WOOO-WOOO!")):A.kind==="police"?(Qs(),N.stop("WEE-OO!")):(Qs(),Yp(1+A.id%4*.07),N.stop("HONK!"));A.kind==="bus"||A.kind==="garbage"||A.kind==="fire"?el():A.kind!=="police"&&ra(1+A.id%3*.08),N.go(A.kind==="police"?"WEE-OO!":"BEEP BEEP!")},C.push(Y),A.entry=Y}function dt(A){for(let Y of q.cars){if(Y.away){Y.inst&&(nt.position.set(0,-5,0),nt.scale.setScalar(0),nt.updateMatrix(),Y.inst.setMatrixAt(Y.i,nt.matrix));continue}let N=q.where(Y),et=Y.entry,bt=T(et);if(nt.position.set(N.x,N.y+.012,N.z),nt.rotation.set(0,il(N.hx,N.hz),N.pitch,"YXZ"),nt.rotation.order="YXZ",nt.scale.setScalar(bt),Y.mesh){if(Y.mesh.position.copy(nt.position),Y.mesh.rotation.set(0,nt.rotation.y,N.pitch),Y.mesh.scale.setScalar(bt),k(Y.mesh.material,et),Y.bar){let gt=!Y.stopped||Y.siren>0;Y.bar.visible=gt?Math.sin(A*14)>-.2:!0,Y.bar.rotation.y=gt?Math.sin(A*14)>0?0:Math.PI:0}}else{nt.updateMatrix(),Y.inst.setMatrixAt(Y.i,nt.matrix);let gt=O(et);rt.set(Y.color),gt>0&&rt.lerp(we(16773792),gt*.6),Y.inst.setColorAt(Y.i,rt)}}for(let Y of[K,ot])Y.instanceMatrix.needsUpdate=!0,Y.instanceColor.needsUpdate=!0}let yt=new Jc,tt=yt.boats.filter(A=>A.kind==="kayak"),ut=new en(Cp(),B,tt.length),Tt=new en(Pp(),B,tt.length),Nt=new en(Ip(),B,tt.length);tt.forEach((A,Y)=>{A.i=Y,ut.setColorAt(Y,we(A.color)),Tt.setColorAt(Y,we(16777215)),Nt.setColorAt(Y,we(16777215))});for(let A of[ut,Tt,Nt])A.frustumCulled=!1,A.castShadow=!0,n.add(A);for(let A of yt.boats){A.kind!=="kayak"&&(A.mesh=w(Rp(A.kind)));let Y={name:A.kind,mover:A,pos:(()=>{let N=R();return()=>{let et=yt.where(A);return N.set(et.x,et.y+.06,et.z)}})(),size:A.len,signY:A.kind==="sail"?.8:.45};Y.tap=N=>{let et=yt.toggle(A),bt={tug:"BWAAAMP!",ferry:"BWAAAMP!",speed:"VROOOM!",sail:"DING DING!",kayak:"SPLASH!"}[A.kind];({tug:Mu,ferry:Mu,speed:$p,sail:Kp,kayak:jp})[A.kind](),et?N.stop(A.kind==="kayak"?"SPLASH! STOP!":bt):(N.go(bt),A.burst=1)},C.push(Y),A.entry=Y}let Rt=60,kt=new en(new Hs(.6,1,16).rotateX(-Math.PI/2),new Tn({color:16777215,transparent:!0,blending:Xa,depthWrite:!1}),Rt),Jt=Array.from({length:Rt},()=>({t:9,life:1,x:0,z:0,size:.3}));kt.frustumCulled=!1,n.add(kt);let U=0,ft=(A,Y,N,et=1.8)=>{let bt=Jt[U];U=(U+1)%Rt,Object.assign(bt,{t:0,life:et,x:A,z:Y,size:N})};function P(A,Y){for(let N of yt.boats){let et=yt.where(N),bt=N.entry,gt=T(bt),Lt=il(et.hx,et.hz),Xt=Math.sin(A*1.7+N.id)*.006;if(N.mesh)N.mesh.position.set(et.x,et.y+Xt,et.z),N.mesh.rotation.set(Math.sin(A*1.3+N.id)*.03,Lt,0),N.mesh.scale.setScalar(gt),k(N.mesh.material,bt);else{nt.position.set(et.x,et.y+Xt+.02,et.z),nt.rotation.set(0,Lt,0),nt.scale.setScalar(gt),nt.updateMatrix(),ut.setMatrixAt(N.i,nt.matrix),Tt.setMatrixAt(N.i,nt.matrix),nt.rotation.set(Math.sin(N.paddle)*.6,Lt,0,"YXZ"),nt.rotation.order="YXZ",nt.position.y+=.05,nt.updateMatrix(),Nt.setMatrixAt(N.i,nt.matrix),rt.set(N.color);let y=O(bt);y>0&&rt.lerp(we(16773792),y*.6),ut.setColorAt(N.i,rt)}N.wakeT=(N.wakeT||0)-Y,N.v>.05&&N.wakeT<=0&&(N.wakeT=N.kind==="speed"?.12:N.kind==="kayak"?.9:.45,ft(et.x-et.hx*N.len*.5,et.z-et.hz*N.len*.5,N.kind==="kayak"?.12:N.kind==="speed"?.22:.3)),N.burst>0&&(N.burst-=Y,Math.random()<.3&&ft(et.x,et.z,N.len*.6,2.4))}for(let N of[ut,Tt,Nt])N.instanceMatrix.needsUpdate=!0;ut.instanceColor.needsUpdate=!0,Jt.forEach((N,et)=>{N.t+=Y;let bt=Math.min(1,N.t/N.life),gt=N.size*(.3+bt*1.4);nt.position.set(N.x,$r+.006,N.z),nt.rotation.set(0,0,0),nt.scale.set(gt,1,gt),nt.updateMatrix(),kt.setMatrixAt(et,nt.matrix),rt.setScalar(.5*(1-bt)),kt.setColorAt(et,rt)}),kt.instanceMatrix.needsUpdate=!0,kt.instanceColor.needsUpdate=!0}let Q=new $c;for(let A of Q.planes){A.mesh=w(Lp(A.color));let Y={name:"plane",mover:A,big:!0,pos:(()=>{let N=R();return()=>{let et=Q.where(A);return N.set(et.x,et.y+.3,et.z)}})(),size:1.2,signY:.9};Y.tap=N=>{let et=Q.toggle(A);et==="hold"?(Qp(),N.stop("HOLD!")):et==="go"?(t0(),N.go("CLEARED! ZOOOM!")):(e0(),N.other("WHOOOSH!"))},C.push(Y),A.entry=Y}function J(){for(let A of Q.planes){let Y=Q.where(A),N=A.entry;A.mesh.position.set(Y.x,Y.y,Y.z),A.mesh.rotation.set(Y.roll,Y.yaw,Y.pitch),A.mesh.scale.setScalar(T(N)),k(A.mesh.material,N)}}let $=new Kc,Z=M(),_t=1.8,at=2.3,S=Dp(),v=new Oe;v.position.set(ne.x,0,ne.z),n.add(v);let H=new It(S.mast,Z);v.add(H);let it=new Oe;it.position.y=ne.h,v.add(it);let st=new It(S.jib,Z);it.add(st);let W=new Oe;it.add(W),W.add(new It(S.trolley,Z));let pt=new It(S.cable,Z);W.add(pt);let ht=new Oe;W.add(ht),ht.add(new It(S.hook,Z));let mt=new It(S.load,Z);ht.add(mt),v.traverse(A=>{A.isMesh&&(A.castShadow=!0,A.receiveShadow=!0)});let Ct=Np(),Dt=M(),lt=new Oe;lt.position.set(Kr.x,0,Kr.z),lt.scale.setScalar(_t),n.add(lt),lt.add(new It(Ct.tracks,Dt));let ie=new Oe;ie.position.y=.12,lt.add(ie),ie.add(new It(Ct.house,Dt));let ee=new Oe;ee.position.set(.18,.2,-.08),ie.add(ee),ee.add(new It(Ct.boom,Dt));let qt=new Oe;qt.position.set(.72,0,0),ee.add(qt),qt.add(new It(Ct.stick,Dt));let Ft=new Oe;Ft.position.set(.56,0,0),qt.add(Ft),Ft.add(new It(Ct.bucket,Dt));let Ut=new It(Ct.dirt,Dt);Ft.add(Ut),lt.traverse(A=>{A.isMesh&&(A.castShadow=!0)});let Kt=Xc(),ue=M(),fe=new Oe;fe.scale.setScalar(at),n.add(fe),fe.add(new It(Kt.body,ue));let Qt=new Oe;Qt.position.set(Kt.bedAt.x,Kt.bedAt.y,0),fe.add(Qt),Qt.add(new It(Kt.bed,ue));let vt=new It(re(new Nn(.12,8,5).scale(1.1,.45,.55).translate(.15,.03,0).toNonIndexed(),8018492),ue);Qt.add(vt),fe.traverse(A=>{A.isMesh&&(A.castShadow=!0)});let F=M(),Et=w(Up(),F);Et.scale.setScalar(_t*.9);let Mt=new jc,Zt=M(),Ht=w(zp(),Zt);Ht.scale.setScalar(1.6);let Wt={crane:{name:"crane",big:!0,size:1.2,signY:.6,pos:()=>ht.getWorldPosition(Wt.crane.p).setY(ht.getWorldPosition(Wt.crane.p).y+.1),p:R(),mats:[Z],tap:A=>{$.toggle("crane")?(n0(),A.stop("CLANK!")):(i0(),A.go("CLICK CLACK!"))}},digger:{name:"excavator",size:.9,signY:1.4,pos:()=>Wt.digger.p.set(Kr.x,.3,Kr.z),p:R(),mats:[Dt],tap:A=>{let Y=$.toggle("digger");s0(),Y?A.stop("PSSSHHH!"):A.go("DIG DIG!")}},truck:{name:"dump truck",size:.8,signY:.7,pos:()=>{let A=$.truckPlace();return Wt.truck.p.set(A.x,.2,A.z)},p:R(),mats:[ue],tap:A=>{let Y=$.toggle("truck");oa(),Y?A.stop("BEEP BEEP!"):A.go("BEEP BEEP!")}},dozer:{name:"bulldozer",size:.8,signY:.8,pos:()=>Wt.dozer.p.set(mi.x,.2,$.dozer.z),p:R(),mats:[F],tap:A=>{let Y=$.toggle("dozer");r0(),Y?A.stop("RUMBLE!"):A.go("PUSH!")}},tractor:{name:"tractor",size:.6,signY:.7,pos:()=>{let A=Mt.where();return Wt.tractor.p.set(A.x,.15,A.z)},p:R(),mats:[Zt],tap:A=>{let Y=Mt.toggle();o0(),Y?A.stop("PUTT\u2026 PUTT\u2026"):A.go("PUTT PUTT PUTT!")}}};Wt.crane.mover=$.crane,Wt.digger.mover=$.digger,Wt.truck.mover=$.truck,Wt.dozer.mover=$.dozer,Wt.tractor.mover=Mt,C.push(...Object.values(Wt));function ge(A){let Y=$.crane;it.rotation.y=Y.yaw,W.position.x=Y.trolley;let N=Math.max(.3,Y.hook),et=Y.stopped?0:Math.sin(Y.swing*1.7)*.04;pt.scale.y=N,ht.position.y=-N,ht.rotation.z=et,mt.visible=Y.carrying;let bt=$.digger;ie.rotation.y=bt.yaw,ee.rotation.z=bt.boom,qt.rotation.z=bt.stick,Ft.rotation.z=bt.bucket,Ut.visible=bt.full;let gt=$.truckPlace(),Lt=$.truck;fe.position.set(gt.x,.005,gt.z),fe.rotation.y=il(gt.hx,gt.hz),Qt.rotation.z=Lt.tip>=0?-Math.sin(Math.min(1,Lt.tip/4)*Math.PI)*.8:0,vt.visible=Lt.load>0&&!(Lt.tip>2),vt.scale.setScalar(.5+.2*Math.min(3,Lt.load));let Xt=$.dozer;Et.position.set(mi.x,.005+Math.sin(A*20)*.003*(Xt.v>.05?1:0),Xt.z),Et.rotation.y=-Math.PI/2;let y=Mt.where();Ht.position.set(y.x,.005,y.z),Ht.rotation.set(0,il(y.hx,y.hz),Math.sin(A*9)*.01);for(let[D,G,V]of[[Wt.crane,v,1],[Wt.digger,lt,_t],[Wt.truck,fe,at],[Wt.dozer,Et,_t*.9],[Wt.tractor,Ht,1.6]]){G.scale.setScalar(V*(D===Wt.crane?1+(T(D)-1)*.15:T(D)));for(let X of D.mats)k(X,D)}}function Ve(A,Y){q.step(Y),yt.step(Y),Q.step(Y),$.step(Y),Mt.step(Y);for(let N of C)N.popT!==void 0&&(N.popT+=Y,N.popT>.9&&delete N.popT);dt(A),P(A,Y),J(),ge(A);for(let N of q.cars)N.siren>0&&(N.siren-=Y);h.forEach((N,et)=>{let bt=l.phase(l.list[N.id]);u.setColorAt(et,bt===N.group?l.amber(N.node,N.group)?f.amber:f.green:f.red)}),u.instanceColor.needsUpdate=!0;for(let N of p)N.shake=Math.max(0,N.shake-Y*.9),b(N,A),N.shake<=0&&p.delete(N);o.offset.x=A*.01,o.offset.y=A*.004}let on=()=>C.filter(A=>!A.mover.away),he=new Map;for(let A of C){let Y=A.mover.mesh;Y&&he.set(Y,A)}he.set(st,Wt.crane),he.set(H,Wt.crane),lt.traverse(A=>A.isMesh&&he.set(A,Wt.digger)),fe.traverse(A=>A.isMesh&&he.set(A,Wt.truck)),he.set(Et,Wt.dozer),he.set(Ht,Wt.tractor);let an=[...he.keys(),K,ot,ut];function Bn(A){var Y,N,et;return A.object===K?((Y=j[A.instanceId])==null?void 0:Y.entry)||null:A.object===ot?((N=I[A.instanceId])==null?void 0:N.entry)||null:A.object===ut?((et=tt[A.instanceId])==null?void 0:et.entry)||null:he.get(A.object)||null}function pa(A){let Y=m.find(N=>N.mesh===A.object);return Y?Y.list[A.instanceId]:null}function ul(A){A.shake=1,p.add(A)}return{pickables:e,update:Ve,candidates:on,rayTargets:an,fromHit:Bn,treeFromHit:pa,shakeTree:ul,traffic:q,river:yt,airport:Q,site:$,tractor:Mt,lights:l,entries:C,siteEntries:Wt,houses:d.length}}var H1=He,Tu=(n,t)=>{let e=0,i=n.len;for(let s=0;s<40;s++){let r=(e+i)/2;n.at(r).x<t?e=r:i=r}return(e+i)/2},G1=Tu(le,At.x0),V1=Tu(le,At.x1),no=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},W1=(n,t)=>Math.sin(n*1.7+Math.sin(t*2.3))*.5+Math.sin(t*3.1+n*.7)*.3+Math.sin(n*7.3-t*5.9)*.2,Ke=n=>new Vt(n);function h0(n,t,e,i=!1){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new ps(s);return r.colorSpace=Ce,r.anisotropy=4,i&&(r.wrapS=r.wrapT=us),r}var sl=(n,t,e,i,s,r=2)=>{let o=Xe(9);for(let a=0;a<i;a++)n.fillStyle=s[Math.floor(o()*s.length)],n.fillRect(o()*t,o()*e,r,r)};function u0(n,{quality:t}){let e={trees:null,ground:[],water:[]},i=t>0?260:182,s=t>0?60:42,r=new Dn(At.x1-At.x0,At.z1-At.z0,i,s);r.rotateX(-Math.PI/2);let o=r.attributes.position,a=new Float32Array(o.count*3),c=new Vt,l=new Vt,h=Ke(6265402),u=Ke(8829006),f=Ke(10134106),d=Ke(10517590),g=Ke(8018492),_=Ke(6179892),m=Ke(3951148),p=Ke(12562064),b=Ke(9211791),x=Ke(6251108),E=Ke(4610142),C=Ke(9404264);for(let U=0;U<o.count;U++){let ft=o.getX(U),P=o.getZ(U),Q=Un(ft,P);o.setY(U,Q),R(ft,P,Q,c),a[U*3]=c.r,a[U*3+1]=c.g,a[U*3+2]=c.b}function R(U,ft,P,Q){let J=W1(U,ft);Q.copy(h).lerp(u,.5+.5*J),J>.55&&Q.lerp(f,(J-.55)*1.5);let $=Hr(U,ft),Z=no(-3.8,-6.5,U)*no(-2.1,-1.5,ft)*(.75+.25*J);($>.02||Z>0)&&Q.lerp(l.copy(d).lerp(g,.5+.5*Math.sin(U*5+ft*7)*Math.sin(U*3.3)),Math.max(no(.02,.16,$),Z));let _t=Math.abs(Jn(U,ft).off)-Bt.half;if(_t<.5&&_t>-.05&&Q.lerp(f,.35*(1-_t/.5)),ou(U,ft)>.3&&Q.lerp(f,.5),ft>-1.6&&ft<2.2){let S=le.near(U,ft),v=le.at(S.s).y;S.d<.19&&P>v-.09?Q.copy(p).multiplyScalar(.92+.08*Math.sin(U*40+ft*30)):S.d<.6+v&&v>.15&&P>.05&&Q.lerp(d,.35)}U<-3.5&&ft>-2.2&&ft<1&&sn.near(U,ft).d<.15&&Q.copy(C);let at=jn(U);if(U<fn+.3&&ft>at-.45&&Q.lerp(_,no(at-.45,at-.2,ft)),P<_s&&Q.copy(m),U>7.5&&ft>.4){let S=Xs.near(U,ft).d;S<.6&&Q.lerp(l.copy(b).lerp(x,.5+.5*Math.sin(U*31)*Math.sin(ft*27)),1-no(.35,.6,S)),S<.1&&Q.copy(E)}return Q}r.setAttribute("color",new Pe(a,3)),r.computeVertexNormals();let T=new It(r,new ve({vertexColors:!0}));T.receiveShadow=!0,T.name="ground",n.add(T),e.ground.push(T);{let U=[],Q=($,Z,_t,at,S)=>{for(let v=0;v<S;v++){let H=v/S,it=(v+1)/S,st=$+(_t-$)*H,W=Z+(at-Z)*H,pt=$+(_t-$)*it,ht=Z+(at-Z)*it,mt=Math.max(0,Un(st,W)),Ct=Math.max(0,Un(pt,ht));U.push(st,mt,W,pt,Ct,ht,pt,-.28,ht,st,mt,W,pt,-.28,ht,st,-.28,W)}};Q(At.x0,At.z1,At.x1,At.z1,260),Q(At.x1,At.z0,At.x0,At.z0,260),Q(At.x1,At.z1,At.x1,At.z0,60),Q(At.x0,At.z0,At.x0,At.z1,60);let J=new ye;J.setAttribute("position",new te(U,3)),J.computeVertexNormals(),n.add(new It(J,new ve({color:4151850,side:Ln})))}let O=h0(512,128,(U,ft,P)=>{U.fillStyle="#ffffff",U.fillRect(0,0,ft,P);let Q=Xe(4);U.strokeStyle="rgba(40,60,40,0.18)",U.lineWidth=2;for(let J=0;J<70;J++){let $=Q()*ft,Z=Q()*P,_t=20+Q()*60;U.beginPath(),U.moveTo($,Z),U.quadraticCurveTo($+_t/2,Z+3,$+_t,Z),U.stroke()}U.strokeStyle="rgba(255,255,255,0.35)";for(let J=0;J<40;J++){let $=Q()*ft,Z=Q()*P,_t=10+Q()*40;U.beginPath(),U.moveTo($,Z),U.lineTo($+_t,Z+1),U.stroke()}},!0);O.repeat.set(5,1);let M=new An({map:O,color:5208670,roughness:.15,metalness:.05,transparent:!0,opacity:.9});{let U=Kn-.3,ft=fn+.6-U,P=1.4,Q=Yi+.15-P,J=new Dn(ft,Q);J.rotateX(-Math.PI/2),O.repeat.set(5*ft/(fn+.6-At.x0),1);let $=new It(J,M);$.position.set(U+ft/2,_s,P+Q/2),$.receiveShadow=!0,$.name="canal",n.add($),e.water.push($);let Z=ws(Xs,.12,it=>Un(it.x,it.z)+.012),_t=new It(Z,new An({color:6059648,roughness:.1,metalness:.3,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));_t.name="creek",n.add(_t),e.water.push(_t);let at=Xe(51),S=[];for(let it=0;it<Xs.len;it+=.07){let st=Xs.at(it);for(let W=0;W<4;W++){let pt=(at()*2-1)*.5,ht=st.x-st.hz*pt,mt=st.z+st.hx*pt,Ct=.03+at()*.06*(Math.abs(pt)>.15?1:.6);mt<At.z1-.05&&ht<At.x1-.05&&S.push({x:ht,z:mt,r:Ct})}}let v=new en(new Wi(1,0),new ve({color:16777215,flatShading:!0}),S.length),H=new Ae;S.forEach((it,st)=>{H.position.set(it.x,Un(it.x,it.z)+it.r*.2,it.z),H.rotation.set(at()*3,at()*3,at()*3),H.scale.set(it.r,it.r*.6,it.r*1.2),H.updateMatrix(),v.setMatrixAt(st,H.matrix);let W=.28+at()*.25;v.setColorAt(st,new Vt(W,W*1.01,W*1.03))}),v.castShadow=!0,v.receiveShadow=!0,n.add(v)}let w=(U,ft=16777215,P=-1)=>new An({map:U,color:ft,roughness:.9,polygonOffset:!0,polygonOffsetFactor:P,polygonOffsetUnits:P});{let U=Bt.half,ft=Bt.len,P=h0(256,2048,(W,pt,ht)=>{W.fillStyle="#505357",W.fillRect(0,0,pt,ht),sl(W,pt,ht,9e3,["#46494d","#5a5d61","#4b4e52","#606366"],2);let mt=Ct=>(Ct+U)/(2*U)*pt;W.fillStyle="#6e8a45",W.fillRect(mt(-.14),0,mt(.14)-mt(-.14),ht),sl(W,pt,ht,800,["#5d7a3a","#7f9a50","#4f6a30"],3),W.fillStyle="#505357",W.fillRect(0,0,mt(-.16),ht),W.fillRect(mt(.16),0,pt-mt(.16),ht),sl(W,mt(-.16),ht,3e3,["#46494d","#5a5d61"],2),W.save(),W.translate(mt(.16),0),sl(W,pt-mt(.16),ht,3e3,["#46494d","#5a5d61"],2),W.restore(),W.fillStyle="#e8c840";for(let Ct of[-1,1])W.fillRect(mt(Ct*.17)-1.5,0,3,ht);W.fillStyle="#f0f0ea";for(let Ct of[-1,1])W.fillRect(mt(Ct*1.06)-1.5,0,3,ht);for(let Ct of[.45,.75])for(let Dt of[-1,1])for(let lt=0;lt<44;lt++)W.fillRect(mt(Dt*Ct)-1.5,lt*ht/44,3,22)});P.wrapT=us;let Q=[],J=[],$=[],Z=Math.ceil((Fe-Me)/.25);for(let W=0;W<=Z;W++){let pt=Me+(Fe-Me)*W/Z,ht=ui(pt)+.003,mt=hi(pt,-U),Ct=hi(pt,U);if(Q.push(mt.x,ht,mt.z,Ct.x,ht,Ct.z),J.push(0,(pt-Me)/8,1,(pt-Me)/8),W<Z){let Dt=W*2;$.push(Dt,Dt+2,Dt+1,Dt+1,Dt+2,Dt+3)}}let _t=new ye;if(_t.setAttribute("position",new te(Q,3)),_t.setAttribute("uv",new te(J,2)),_t.setIndex($),_t.computeVertexNormals(),_t.attributes.normal.getY(0)<0){for(let W=0;W<$.length;W+=3){let pt=$[W+1];$[W+1]=$[W+2],$[W+2]=pt}_t.setIndex($),_t.computeVertexNormals()}let at=new It(_t,w(P));at.receiveShadow=!0,at.name="freeway",n.add(at),e.ground.push(at);let S=()=>.004,v=w(null,5593180,-1),H=w(null,15658730,-3),it=w(null,15255616,-3),st=[xs,Gr,Vr,Wr];{let W=new It(He([...st.map(pt=>ws(pt,Ho,S)),ws(fi,Go,S)]),v);W.receiveShadow=!0,n.add(W),e.ground.push(W)}n.add(new It(He(st.flatMap(W=>[-.14,.14].map(pt=>ws(W.shifted(pt),.012,S)))),H));for(let W of[-.26,.26])n.add(new It(ws(fi.shifted(W),.012,S),H));n.add(new It(ws(fi,.014,S),it))}{let U=[],ft=[],P=(at,S,v,H,it)=>{for(let st=S;st<v;st+=.075)U.push({p:at.at(st),col:H});for(let st of[-.062,.062]){let W=at.shifted(st);ft.push(ws(W,.016,pt=>pt.y+it,W.len*(S/at.len),W.len*(v/at.len)))}};P(le,0,de.s+.1,4864556,0),P(li,.3,li.len-.3,4864556,0),P(sn,.15,sn.len-.01,4076070,0);let Q=new Mn(.05,.014,.2),J=new en(Q,new ve({color:16777215}),U.length),$=new Ae;U.forEach((at,S)=>{$.position.set(at.p.x,at.p.y-.022,at.p.z),$.rotation.set(0,Math.atan2(-at.p.hz,at.p.hx),0),$.updateMatrix(),J.setMatrixAt(S,$.matrix),J.setColorAt(S,Ke(at.col))}),J.receiveShadow=!0,n.add(J);let Z=new It(He(ft.map(at=>re(at,10132896))),new An({vertexColors:!0,roughness:.35,metalness:.7,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));n.add(Z);let _t=[];for(let[at,S]of[[sn.len-.02,1],[.13,-1]]){let v=sn.at(at),H=He([L(.05,.06,.18,0,0,0,7031344),L(.02,.03,.16,-.02*S,.035,0,12597547)]);H.rotateY(Math.atan2(-v.hz,v.hx)),H.translate(v.x,v.y-.02,v.z),_t.push(H)}n.add(new It(He(_t),new ve({vertexColors:!0})))}{let U=[],J=Vo.s0-.25,$=Vo.s1+.25,Z=le.at((J+$)/2),_t=Math.atan2(-Z.hz,Z.hx),at=$-J,S=Z.y;U.push(L(at,.16,.022,0,S-.19,.125,3422269),L(at,.16,.022,0,S-.19,-.125,3422269),L(at,.018,.27,0,S-.045,0,4541008),L(at,.012,.035,0,S-.03,.125,4541008),L(at,.012,.035,0,S-.03,-.125,4541008));for(let st=-at/2+.1;st<at/2;st+=.2)for(let W of[.137,-.137])U.push(L(.012,.15,.006,st,S-.185,W,4541008));let v=st=>{let W=le.at(st),pt=W.x-Z.x,ht=W.z-Z.z;return pt*Math.cos(_t)-ht*Math.sin(_t)};for(let st of[0,-(Bt.half+.08),Bt.half+.08]){let W=J,pt=9;for(let Dt=J;Dt<$;Dt+=.01){let lt=le.at(Dt),ie=Math.abs(Jn(lt.x,lt.z).off-st);ie<pt&&(pt=ie,W=Dt)}let ht=v(W),mt=S-.19;for(let Dt of[.1,-.1])U.push(L(.05,mt,.05,ht,0,Dt,3422269));U.push(L(.07,.03,.3,ht,mt-.03,0,4541008));for(let Dt of[.25,.6])U.push(L(.018,.018,.2,ht,mt*Dt,0,4541008));let Ct=Math.atan2(mt*.35,.2);U.push(L(.016,.016,Math.hypot(.2,mt*.35),ht,mt*.255,0,4541008,{ry:0}))}for(let st of[J,$]){let W=v(st);U.push(L(.22,S-.03,.34,W,-.02,0,11117722))}let H=He(U),it=new It(H,new An({vertexColors:!0,roughness:.6,metalness:.4}));it.position.set(Z.x,0,Z.z),it.rotation.y=_t,it.castShadow=!0,it.receiveShadow=!0,it.name="trestle",n.add(it)}{let U=[];for(let P=G1+1.2;P<V1-.5;P+=1.55){if(P>Vo.s0-.6&&P<Vo.s1+.6)continue;let Q=le.at(P),J=Q.x+Q.hz*.34,$=Q.z-Q.hx*.34,Z=Un(J,$);U.push(Gt(.012,.42,J,Z+.21,$,7033920,"y",5),L(.012,.012,.12,J,Z+.38,$,7033920,{ry:Math.atan2(-Q.hz,Q.hx)+Math.PI/2}))}let ft=new It(He(U),new ve({vertexColors:!0}));ft.castShadow=!0,n.add(ft)}let{trees:k,bushes:q,shrubs:j}=Zd(),I=new Ae,B=Xe(31),K=k.filter(U=>U.kind==="round"),ot=k.filter(U=>U.kind==="pine"),ct=new ve({color:16777215,flatShading:!0}),rt=new en(yp(),ct,K.length),nt=new en(vp(),ct,Math.max(1,ot.length)),dt=new en(new bn(.5,.7,1,5).translate(0,.5,0),new ve({color:5915440}),k.length),yt=[4156206,4946484,3497768,5933628,3101734,6983486];k.forEach((U,ft)=>{U.y=Un(U.x,U.z),I.position.set(U.x,U.y,U.z),I.rotation.set(0,0,0),I.scale.set(U.r*.18,U.r*1.2,U.r*.18),I.updateMatrix(),dt.setMatrixAt(ft,I.matrix)});let tt=[];K.forEach((U,ft)=>{U.inst=ft,U.mesh=rt,U.phase=B()*6.3,U.shake=0,rt.setColorAt(ft,Ke(yt[Math.floor(U.shade*yt.length)])),tt.push(U)}),ot.forEach((U,ft)=>{U.inst=ft,U.mesh=nt,U.phase=B()*6.3,U.shake=0,nt.setColorAt(ft,Ke(2902570)),tt.push(U)});let ut=(U,ft)=>{let P=Math.sin(ft*1.3+U.phase)*.025+U.shake*Math.sin(ft*28)*.22,Q=Math.cos(ft*1.1+U.phase)*.02,J=U.kind==="pine"?U.r*.3:U.r*.9;I.position.set(U.x,U.y+J,U.z),I.rotation.set(Q,U.phase,P),U.kind==="pine"?I.scale.set(U.r*1.1,U.r*1,U.r*1.1):I.scale.set(U.r,U.r*.92,U.r);let $=1+U.shake*.25;I.scale.multiplyScalar($),I.updateMatrix(),U.mesh.setMatrixAt(U.inst,I.matrix)};for(let U of tt)ut(U,0);for(let U of[rt,nt,dt])U.castShadow=!0,U.receiveShadow=!0,n.add(U);rt.name="trees",nt.name="pines",e.trees=[rt,nt];let Tt=new Wi(1,1),Nt=[...q.map(U=>({...U,col:U.white?16052706:[4156206,5603127,7049018,3101734][Math.floor(B()*4)]})),...j.map(U=>({...U,col:[3811870,4863268,3095074][Math.floor(B()*3)]}))],Rt=new en(Tt,new ve({color:16777215,flatShading:!0}),Nt.length);Nt.forEach((U,ft)=>{let P=U.white?U.r*.7:U.r;I.position.set(U.x,Un(U.x,U.z)+P*.5,U.z),I.rotation.set(B(),B()*6,B()),I.scale.set(P,P*.8,P),I.updateMatrix(),Rt.setMatrixAt(ft,I.matrix),Rt.setColorAt(ft,Ke(U.col))}),Rt.castShadow=t>0,Rt.receiveShadow=!0,n.add(Rt);let kt=X1(n,t,R);e.ground.push(kt.ground);let Jt=Y1(n,ws);return e.ground.push(...Jt.ground),{pickables:e,swayers:tt,update(U,ft,{crossing:P=!1}={}){for(let Q of tt)Q.shake>0&&(Q.shake=Math.max(0,Q.shake-ft*.9)),ut(Q,U);rt.instanceMatrix.needsUpdate=!0,nt.instanceMatrix.needsUpdate=!0,O.offset.x=U*.004,Jt.update(U,ft,P)},shakeTree(U){U.shake=1}}}function ws(n,t,e,i=0,s=n.len){let r=[],o=[],a=[],c=Math.max(2,Math.ceil((s-i)/.08));for(let h=0;h<=c;h++){let u=n.at(i+(s-i)*h/c),f=-u.hz,d=u.hx,g=e(u);if(r.push(u.x+f*t/2,g,u.z+d*t/2,u.x-f*t/2,g,u.z-d*t/2),o.push(0,h/c,1,h/c),h<c){let _=h*2;a.push(_,_+2,_+1,_+1,_+2,_+3)}}let l=new ye;if(l.setAttribute("position",new te(r,3)),l.setAttribute("uv",new te(o,2)),l.setIndex(a),l.computeVertexNormals(),l.attributes.normal.getY(0)<0){for(let h=0;h<a.length;h+=3){let u=a[h+1];a[h+1]=a[h+2],a[h+2]=u}l.setIndex(a),l.computeVertexNormals()}return l}function X1(n,t,e){let i=t>0?160:80,s=t>0?96:48,r=new Dn($e.x1-$e.x0,$e.z1-$e.z0,i,s);r.rotateX(-Math.PI/2),r.translate(($e.x0+$e.x1)/2,0,($e.z0+$e.z1)/2);let o=r.attributes.position,a=new Float32Array(o.count*3),c=new Vt,l=new Vt,h=Ke(3951148),u=Ke(6179892),f=Ke(8227418),d=1e-4,g=new Float32Array(o.count);for(let m=0;m<o.count;m++){let p=o.getX(m),b=o.getZ(m);if(g[m]=Zo(p,b),p>At.x0+d&&p<At.x1-d&&b>At.z0+d&&b<At.z1-d){o.setY(m,-.3);continue}let x=g[m];o.setY(m,x),Su(p,b,x,c);let E=Math.max(At.x0,Math.min(At.x1,p)),C=Math.max(At.z0,Math.min(At.z1,b)),R=Math.hypot(p-E,b-C);R<2.5&&c.lerp(e(E,C,Un(E,C),l),1-no(0,2.5,R));let T=Jn(p,b);T.t>Me&&T.t<Fe&&Math.abs(T.off)<Bt.half+.35&&ui(T.t)<-.02&&c.copy(f),p<fn&&p>Kn-.5&&b>jn(p)-.45&&b<Yi+.45&&c.lerp(u,.7),x<_s&&c.copy(h),a[m*3]=c.r,a[m*3+1]=c.g,a[m*3+2]=c.b}r.setAttribute("color",new Pe(a,3)),wu(r,i,g);let _=new It(r,new ve({vertexColors:!0}));return _.receiveShadow=!0,_.name="park-ground",_.matrixAutoUpdate=!1,n.add(_),{ground:_}}function Y1(n,t){let e=[],i=[],s=[],r=[],o=x=>H1(x.map(E=>(E=E.index?E.toNonIndexed():E,E.attributes.uv&&E.deleteAttribute("uv"),E))),l=(x,E)=>Math.atan2(-E,x),h=(x,E,C,R,T,O,M,w,k)=>{let q=L(x,E,C,0,0,0,k);return q.rotateY(l(M,w)),q.translate(R,T,O),q},u=(x,E,C,R,T)=>{let O=new ye;return O.setAttribute("position",new te([...x,...E,...C,...x,...C,...R],3)),O.computeVertexNormals(),re(O,T)},f=Bt.half,d=f+.3;for(let[x,E,C,R]of[[Me,Me+Bo,Me,-1],[Fe-Bo,Fe,Fe,1]]){for(let k of[-1,1])for(let q=x;q<E-1e-6;q+=.25){let j=q,I=Math.min(E,q+.25),B=hi(j,k*d),K=hi(I,k*d);e.push(u([B.x,ui(j)-.06,B.z],[K.x,ui(I)-.06,K.z],[K.x,.05,K.z],[B.x,.05,B.z],11841446)),e.push(h(.26,.03,.08,(B.x+K.x)/2,.035,(B.z+K.z)/2,Bt.ux,Bt.uz,13157304))}let T=ui(C),O=hi(C+R*.33,0);e.push(h(.66,.16-T,2*d+.3,O.x,T-.02,O.z,Bt.ux,Bt.uz,13157304));let M=hi(C-R*.004,-f),w=hi(C-R*.004,f);i.push(u([M.x,T,M.z],[w.x,T,w.z],[w.x,T+.36,w.z],[M.x,T+.36,M.z],723982))}{let x=[],E=M=>M.x>At.x0&&M.x<At.x1&&M.z>At.z0&&M.z<At.z1,C=(M,w,k,q)=>{let j=null;for(let I=w;I<=k+1e-6;I+=.25){let B=M.at(I),K=!E(B)&&B.y<.3&&Math.abs(B.x-Xo.x)>.4;K&&j===null&&(j=I),(!K||I+.25>k)&&j!==null&&(I-j>.3&&x.push(t(M,.36,()=>q,j,I)),j=null)}};C(le,0,le.len,.012),C(li,0,li.len,.012),C(sn,0,sn.len,.01);let R=new It(o(x.map(M=>re(M,10326652))),new ve({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));R.receiveShadow=!0,n.add(R);let T=new Dn(Ai.x1-Ai.x0,Ai.z1-Ai.z0);T.rotateX(-Math.PI/2),T.translate((Ai.x0+Ai.x1)/2,.006,(Ai.z0+Ai.z1)/2);let O=new It(re(T,9209723),new ve({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));O.receiveShadow=!0,n.add(O),r.push(O)}{let x=Tu(le,At.x1+.05),E=Ne-.03;for(let q=x;q<de.s;q+=.25){let j=le.at(q),I=le.at(Math.min(de.s,q+.25)),B=(j.x+I.x)/2,K=(j.z+I.z)/2,ot=Math.hypot(I.x-j.x,I.z-j.z)+.02;s.push(h(ot,.08,.4,B,E-.08,K,j.hx,j.hz,11841446),h(ot,.05,.03,B-j.hz*.19,E,K+j.hx*.19,j.hx,j.hz,13157304),h(ot,.05,.03,B+j.hz*.19,E,K-j.hx*.19,j.hx,j.hz,13157304))}for(let q=x+.6;q<de.s-.8;q+=1.3){let j=le.at(q),I=Zo(j.x,j.z)-.1,B=E-.08-I;B>.08&&s.push(h(.14,B,.3,j.x,I,j.z,j.hx,j.hz,11841446),h(.2,.05,.44,j.x,E-.13,j.z,j.hx,j.hz,13157304))}let C=de,R=Ne+.55;s.push(h(.16,R-.3,1.3,C.x+C.hx*.08,.3,C.z+C.hz*.08,C.hx,C.hz,10130828));let T=-C.hz,O=C.hx,M=C.x-C.hx*.005,w=C.z-C.hz*.005,k=E-.06;i.push(u([M-T*.25,k,w-O*.25],[M+T*.25,k,w+O*.25],[M+T*.25,k+.42,w+O*.25],[M-T*.25,k+.42,w-O*.25],723982))}{s.push(L(2.3,.42,1.1,-26.6,0,5.65,12167562),L(2.36,.05,1.16,-26.6,.42,5.65,7166536),L(.5,.3,.02,-26.6-.5,0,5.65+.56,5917242),L(.5,.3,.02,-26.6+.5,0,5.65+.56,5917242));let C=Xe(808),R=[12076586,2908080,3050314,14715422,9082012,8007584];for(let T=0;T<4;T++)for(let O=0;O<2;O++)for(let M=0;M<1+Math.floor(C()*3);M++)s.push(L(.58,.13,.15,-26.6-.9+T*.6,M*.13,5.65-1-O*.17+(O?-.04:0),R[Math.floor(C()*R.length)]));s.push(L(.6,.26,.4,-21.4,0,1.4,15131350),L(.66,.04,.46,-21.4,.26,1.4,3824248));for(let[T,O]of[[-23,8.9],[-30.6,2],[-30.8,9]])s.push(Gt(.02,.9,T,.45,O,5922145,"y",5),L(.12,.04,.08,T,.88,O,16773808))}{let x=sn.at(.25),E=sn.at(Wo+.1),C=(x.x+E.x)/2,R=(x.z+E.z)/2,T=Math.hypot(E.x-x.x,E.z-x.z),O=(E.x-x.x)/T,M=(E.z-x.z)/T,w=B=>[C+M*B,R-O*B],[k,q]=w(.27),[j,I]=w(.78);s.push(h(T,.07,.24,k,0,q,O,M,13157044),h(T,.01,.03,...w(.17).slice(0,1),.07,w(.17)[1],O,M,15908888)),s.push(h(1,.3,.42,j,0,I,O,M,14272416),h(1.12,.04,.54,j,.3,I,O,M,8010542),h(.74,.06,.34,j,.34,I,O,M,8010542),h(.16,.2,.02,...w(.565).slice(0,1),0,w(.565)[1],O,M,5915440));for(let B of[-.4,.4])s.push(h(.03,.4,.03,k+O*B*T,.07,q+M*B*T,O,M,3816768),h(.07,.04,.05,k+O*B*T,.45,q+M*B*T,O,M,16773808))}{for(let x of[Kn+.12,Kn+1]){let E=jn(x)-.05,C=Yi+.05;s.push(L(.06,.16,C-E,x,-.1,(E+C)/2,5915440),L(.1,.03,C-E+.2,x,.06,(E+C)/2,3811872));for(let R of[E-.15,C+.15])s.push(L(.5,.025,.025,x+.25,.08,R,3811872))}for(let x of[jn(Kn+.5)-.08,Yi+.06])s.push(L(1.1,.12,.12,Kn+.56,-.08,x,10130828))}let g=[],_=[];{let{x,z:E}=Xo,C=()=>new Tn({color:4198416});for(let[R,T,O]of[[x-.42,E-.36,1],[x+.42,E+.36,-1]]){s.push(Gt(.015,.5,R,.25,T,15263968,"y",6),L(.26,.04,.01,R,.4,T,16053488,{rz:.6}),L(.26,.04,.01,R,.4,T,16053488,{rz:-.6}),L(.12,.03,.02,R,.34,T,2764080));for(let q of[-1,1]){let j=new It(new Nn(.022,8,6),C());j.position.set(R+q*.045,.35,T+O*.012),n.add(j),_.push(j)}let M=new Oe;M.position.set(R,.17,T),n.add(M);let w=[];for(let q=0;q<5;q++)w.push(L(.07,.016,.016,O*(.035+q*.07),-.008,0,q%2?16053488:14099998));let k=new It(o(w),new ve({vertexColors:!0}));M.add(k),M.userData.dir=O,g.push(M)}}let m=new It(o(e),new ve({vertexColors:!0,side:Ln}));m.castShadow=!0,m.receiveShadow=!0,m.name="cuttings",n.add(m),n.add(new It(o(i),new Tn({vertexColors:!0,side:Ln})));let p=new It(o(s),new ve({vertexColors:!0}));p.castShadow=!0,p.receiveShadow=!0,p.name="links",n.add(p);let b=0;return{ground:r,update(x,E,C){b=Math.max(0,Math.min(1,b+(C?1:-1)*E/1.6));for(let O of g)O.rotation.z=O.userData.dir*(1-b)*1.45;let R=C||b>.02,T=Math.sin(x*9)>0;_.forEach((O,M)=>O.material.color.setHex(R&&T===(M%2===0)?16722458:4198416))}}}var q1=(()=>{let n=4711;return()=>(n=n*1664525+1013904223>>>0,n/4294967296)})(),f0={W:["back1"],N:["ramp","back2"],SE:["onS"]},Z1={ramp:["ramp","back2"],back2:["ramp","back2"]};function d0(n,t,{away:e=["car","car","car","taxi","van"]}={}){let i={toModel:0,toCity:0,byGate:{}},s=r=>{i.byGate[r]=(i.byGate[r]||0)+1};return t.link={canTake(r,o){let a=f0[r],c=qc(o.kind);return!!a&&(c==="car"||c==="van")&&a.some(l=>n.canArrive(Z1[l]||[l],c,o.len))},take(r,o){let a=(f0[r]||[]).slice();r==="N"&&q1()<.4&&a.reverse();for(let c of a)if(n.arrive(c,{kind:o.kind,color:o.color,speed:o.speed,city:o}))return o.claimed=!0,i.toModel++,s(r),!0;return!1}},n.link={canGive(r,o){return!!o.city&&t.canArrive(r,o.len)},give(r,o){let a=!!o.city&&t.arrive(r,o.city,{kind:o.kind,color:o.color,speed:o.speed});return a&&(i.toCity++,s(r)),a},claim(r){let o=t.spare(r.cls);return o&&(o.claimed=!0),o},release(r){r.claimed=!1}},t.sendAway(e),i}var J1=1.18,ol={min:2.2,max:400},Au=new Nr,rl=new z,$1=new z;function p0(n,t,e,i){Au.set(-Math.PI/2+t,n,0,"YXZ");let s=$1.set(0,0,1).applyEuler(Au).clone(),r=Math.tan(qn.degToRad(e/2)),o=1/0,a=-1/0,c=1/0,l=-1/0;for(let[h,u]of[[-1,-1],[1,-1],[1,1],[-1,1]]){rl.set(h*r*i,u*r,-1).applyEuler(Au);let f=-s.y/rl.y,d=s.x+rl.x*f,g=s.z+rl.z*f;o=Math.min(o,d),a=Math.max(a,d),c=Math.min(c,g),l=Math.max(l,g)}return{x0:o,x1:a,z0:c,z1:l}}function m0(n,t,e,i){let s=p0(n,t,e,i),r=Math.min((pi.x1-pi.x0)/(s.x1-s.x0),(pi.z1-pi.z0)/(s.z1-s.z0)),o=Math.tan(qn.degToRad(e/2)),a=Math.cos(n),c=Math.sin(n),l=0,h=0;for(let f of[Be.x0,Be.x1])for(let d of[Be.z0,Be.z1])l=Math.max(l,Math.abs(f*a-d*c)),h=Math.max(h,Math.abs(f*c+d*a));let u=Math.max(l/(o*i),h/o);return Math.max(ol.min,Math.min(r*.999,u,ol.max))}function K1(n,t,e){n.tilt=qn.clamp(n.tilt,0,J1),n.dist=qn.clamp(n.dist,ol.min,m0(n.yaw,n.tilt,t,e));let i=p0(n.yaw,n.tilt,t,e),s=n.dist,r=(h,u,f,d,g)=>{let _=h-f*s,m=u-d*s,p=b=>Math.min(Math.max(b,_),m);return _<=m?[p(g[0]),p(g[1])]:[(_+m)/2,(_+m)/2]},[o,a]=r(pi.x0,pi.x1,i.x0,i.x1,[Be.x0,Be.x1]),[c,l]=r(pi.z0,pi.z1,i.z0,i.z1,[Be.z0,Be.z1]);n.target.x=qn.clamp(n.target.x,o,a),n.target.z=qn.clamp(n.target.z,c,l)}var Ru=[{name:"Hidden Valley",x:0,z:.3,dist:22,tilt:.35},{name:"Downtown",x:-4,z:-19,dist:34,tilt:.7},{name:"Construction site",x:14,z:-15,dist:13,tilt:.7},{name:"The river",x:-10,z:17.5,dist:18,tilt:.6},{name:"The airport",x:28,z:28,dist:26,tilt:.6},{name:"The farm",x:-24,z:30,dist:14,tilt:.6},{name:"The neighborhood",x:-32,z:-6,dist:18,tilt:.65},{name:"The forest",x:36,z:-24,dist:22,tilt:.7},{name:"The whole city",x:0,z:0,dist:0,tilt:.25}],al=class{constructor(t,e,i){this.camera=t,this.el=e,this.onTap=i,this.target=new z(0,0,0),this.yaw=0,this.tilt=0,this.dist=20,this.goal=null,this.pointers=new Map,this.gesture=null,this.home(),this.apply(!0),e.addEventListener("pointerdown",s=>this.down(s)),addEventListener("pointermove",s=>this.move(s)),addEventListener("pointerup",s=>this.up(s)),addEventListener("pointercancel",s=>this.up(s,!0)),e.addEventListener("wheel",s=>{s.preventDefault(),this.goal=null,this.zoomBy(Math.exp(s.deltaY*(s.ctrlKey?.01:.0015)))},{passive:!1}),e.addEventListener("contextmenu",s=>s.preventDefault())}maxDist(t=this.yaw,e=this.tilt){return m0(t,e,this.camera.fov,innerWidth/innerHeight)}cityDist(){return this.maxDist(innerWidth<innerHeight?-Math.PI/2:0,0)}setGoal(t){t.dist=Math.min(t.dist,this.maxDist(t.yaw,t.tilt)),this.goal=t}goTo(t){let e=innerWidth<innerHeight;this.setGoal({target:new z(t.x,0,t.z),yaw:e?-Math.PI/2:0,tilt:t.tilt,dist:t.dist||this.cityDist()})}homeView(){let t=innerWidth/innerHeight,e=Math.tan(qn.degToRad(this.camera.fov/2)),i=t<1,s=At.x1-At.x0+1,r=At.z1-At.z0+1.6,o=i?r:s,a=i?s:r,c=Math.max(o/(2*e*t),a/(2*e));i&&(c=Math.min(c,Math.max(o/(2*e*t),20/(2*e))));let l=i?24:46,h=i?46:24;return c=Math.max(c,l/(2*e*t),h/(2*e)),{target:new z(i?1:0,0,.3),yaw:i?-Math.PI/2:0,tilt:0,dist:c}}home(t=!1){let e=this.homeView();t?this.setGoal(e):(Object.assign(this,e),this.clamp())}peek(){let t=this.tilt>.4;this.setGoal({target:this.target.clone(),yaw:this.yaw,tilt:t?0:1,dist:t?this.dist:Math.min(this.dist,13)})}zoomBy(t){this.dist=qn.clamp(this.dist*t,ol.min,this.maxDist())}clamp(){K1(this,this.camera.fov,innerWidth/innerHeight)}apply(t=!1){if(this.goal){let s=this.goal,r=.12;this.target.lerp(s.target,r),this.yaw+=(s.yaw-this.yaw)*r,this.tilt+=(s.tilt-this.tilt)*r,this.dist+=(s.dist-this.dist)*r,Math.abs(s.tilt-this.tilt)<.002&&Math.abs(s.dist-this.dist)<.01&&Math.abs(s.yaw-this.yaw)<.002&&(this.goal=null)}this.clamp();let e=this.camera;e.rotation.order="YXZ",e.rotation.set(-Math.PI/2+this.tilt,this.yaw,0);let i=new z(0,0,1).applyEuler(e.rotation).multiplyScalar(this.dist);e.position.copy(this.target).add(i),e.near=Math.max(.05,this.dist*.02),e.far=this.dist*3.4+40,e.updateProjectionMatrix()}groundAt(t,e){let i=new xt(t/innerWidth*2-1,-(e/innerHeight)*2+1),s=new Fr;s.setFromCamera(i,this.camera);let r=-s.ray.origin.y/s.ray.direction.y;return r>0&&Number.isFinite(r)?s.ray.origin.clone().addScaledVector(s.ray.direction,r):null}down(t){var e,i;(i=(e=this.el).setPointerCapture)==null||i.call(e,t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY,x0:t.clientX,y0:t.clientY,t0:performance.now(),button:t.button,shift:t.shiftKey}),this.goal=null,this.startGesture()}startGesture(){let t=[...this.pointers.values()];if(t.length===1)this.gesture={kind:t[0].button===2||t[0].shift?"turn":"pan",moved:0,tap:!0};else if(t.length>=2){let[e,i]=t;this.gesture={kind:"two",d:Math.hypot(e.x-i.x,e.y-i.y),ang:Math.atan2(i.y-e.y,i.x-e.x),my:(e.y+i.y)/2,moved:0,tap:!1}}}move(t){let e=this.pointers.get(t.pointerId);if(!e||!this.gesture)return;let i=t.clientX-e.x,s=t.clientY-e.y;e.x=t.clientX,e.y=t.clientY;let r=this.gesture;if(Math.hypot(e.x-e.x0,e.y-e.y0)>9&&(r.tap=!1),r.kind==="pan"){let o=this.groundAt(e.x-i,e.y-s),a=this.groundAt(e.x,e.y);o&&a&&(this.target.x-=a.x-o.x,this.target.z-=a.z-o.z)}else if(r.kind==="turn")this.yaw-=i*.008,this.tilt+=s*.006;else if(r.kind==="two"){let[o,a]=[...this.pointers.values()],c=Math.hypot(o.x-a.x,o.y-a.y),l=Math.atan2(a.y-o.y,a.x-o.x),h=(o.y+a.y)/2;c>10&&r.d>10&&this.zoomBy(r.d/c);let u=l-r.ang;u>Math.PI&&(u-=2*Math.PI),u<-Math.PI&&(u+=2*Math.PI),this.yaw+=u,this.tilt+=(h-r.my)*.005,Object.assign(r,{d:c,ang:l,my:h})}}up(t,e=!1){let i=this.pointers.get(t.pointerId);if(!i)return;this.pointers.delete(t.pointerId);let s=this.gesture;s&&s.tap&&!e&&this.pointers.size===0&&performance.now()-i.t0<600&&this.onTap(i.x,i.y),this.pointers.size?(this.startGesture(),this.gesture&&(this.gesture.tap=!1)):this.gesture=null}};function g0(){addEventListener("keydown",n=>{var t;n.code==="Escape"&&((t=document.getElementById("parent"))!=null&&t.classList.contains("open")||(n.preventDefault(),n.stopImmediatePropagation(),window.close(),setTimeout(()=>{let e=document.getElementById("quit-hint");e||(e=document.createElement("div"),e.id="quit-hint",e.textContent="Press \u2318Q to quit",e.style.cssText="position:fixed;left:50%;top:40%;transform:translateX(-50%);z-index:99;padding:16px 28px;background:#000c;color:#fff;font:bold 32px system-ui,sans-serif;border-radius:14px;pointer-events:none;transition:opacity .4s",document.body.appendChild(e)),e.style.opacity="1",clearTimeout(e.hideTimer),e.hideTimer=setTimeout(()=>{e.style.opacity="0"},2500)},400)))},!0)}g0();var b0=new URLSearchParams(location.search),hl=matchMedia("(pointer: coarse)").matches,E0=b0.has("low")?0:1,rn=new Co({antialias:!0,powerPreference:"high-performance"});rn.setPixelRatio(Math.min(devicePixelRatio,hl?2:1.75));rn.setSize(innerWidth,innerHeight);rn.shadowMap.enabled=!0;rn.shadowMap.type=Tc;rn.localClippingEnabled=!0;rn.outputColorSpace=Ce;document.body.appendChild(rn.domElement);var gn=new dc,S0=12375782;gn.background=new Vt(S0);gn.fog=new fc(S0,30,80);var ji=new vn(32,innerWidth/innerHeight,.1,200);gn.add(new Ec(16054527,5918784,1.25));var Rn=new Sc(16774370,1.9);Rn.position.set(-3,14,5);Rn.target.position.set(0,0,0);Rn.castShadow=!0;Rn.shadow.mapSize.set(hl?1024:2048,hl?1024:2048);var j1=new z(-3,14,5).normalize().multiplyScalar(40);Object.assign(Rn.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:90});var x0=15;Rn.shadow.bias=-8e-4;Rn.shadow.normalBias=.01;gn.add(Rn,Rn.target);var io=u0(gn,{quality:E0}),ti=l0(gn,{quality:E0}),Q1=()=>new Vn(new z(0,1,0),1e3),tM=(n=Q1())=>new An({vertexColors:!0,roughness:.55,metalness:.1,clippingPlanes:[n],emissive:0});function so(n,t){let e=new It(n,tM(t));return e.castShadow=!0,e.receiveShadow=!0,e.rotation.order="YXZ",gn.add(e),e}var Cu=(n,t)=>Math.atan2(-t,n),Pi=new Nc,Ci=new Uc,ro=new zc,Ki=new Oc,eM=d0(Pi,ti.traffic),Pu=new Map,w0=n=>{let t=`${n.kind}:${n.color}`;return Pu.has(t)||Pu.set(t,gp(n.kind==="taxi"?15908888:n.color,n.kind)),Pu.get(t)},da=Pi.cars.map(n=>{if(n.kind==="semi")return so(xp(n.color));if(n.kind==="dump"){let e=Xc(),i=so(e.body),s=new Oe,r=new It(e.bed,i.material);return r.castShadow=!0,s.position.set(e.bedAt.x,e.bedAt.y,0),s.add(r),i.add(s),i.userData.bed=s,i}let t=so(w0(n));return t.userData.look=n.look,t}),_0=Bt.back.x*Bt.ux+Bt.back.z*Bt.uz;function nM(n,t){let e=n.material.clippingPlanes[0];t.road==="fw"&&t.t<Me+1?(e.normal.set(Bt.ux,0,Bt.uz),e.constant=-(_0+Me)):t.road==="fw"&&t.t>Fe-1?(e.normal.set(-Bt.ux,0,-Bt.uz),e.constant=_0+Fe):(e.normal.set(0,1,0),e.constant=1e3)}var iM=new Vn(new z(-de.hx,0,-de.hz),de.hx*de.x+de.hz*de.z),nr=Ci.cars.map(n=>so(xu(n),iM)),oo=ro.cars.map(n=>so(xu(n))),ir=so(_p()),T0=new Hs(.5,1,18);T0.rotateX(-Math.PI/2);var Nu=Array.from({length:18},()=>{let n=new It(T0,new Tn({color:16777215,transparent:!0,opacity:.5,depthWrite:!1}));return n.visible=!1,gn.add(n),{m:n,t:0,life:1}}),y0=0;function Bu(n,t,e=!1){let i=Nu.find(s=>!s.m.visible)||Nu[0];Object.assign(i,{t:0,life:e?2.2:1.6,big:e}),i.m.visible=!0,i.m.position.set(n,_s+.004,t)}var sM=document.getElementById("words");function ei(n,t,e,i){let s=document.createElement("div");s.className="word",s.textContent=n,s.style.left=`${t}px`,s.style.top=`${e}px`,s.style.color=i,sM.appendChild(s),setTimeout(()=>s.remove(),1600)}var A0=new Hs(.8,1,40);A0.rotateX(-Math.PI/2);var Uu=Array.from({length:5},()=>{let n=new It(A0,new Tn({color:16769357,transparent:!0,depthTest:!1}));return n.renderOrder=10,n.visible=!1,gn.add(n),{m:n,t:0}});function ca(n,t,e,i=.35,s=16769357){let r=Uu.find(o=>!o.m.visible)||Uu[0];r.t=0,r.size=i,r.m.material.color.set(s),r.m.position.set(n,t+.02,e),r.m.visible=!0}var ll=new Map,rM=n=>ll.set(n,0),$i={reaction:null,stopped:null,at:0,count:0},oM={freight:{toggle:()=>Ci.toggle(),meshes:()=>nr,sign:()=>nr[Math.floor(nr.length/2)],big:!0,go:(n,t)=>{kp(),ei("HOOONK!",n,t+34,"#ffd23f")}},old:{toggle:()=>ro.toggle(),meshes:()=>oo,sign:()=>oo[2],big:!0,go:(n,t)=>{Hp(),ei("DING DING!",n,t+34,"#ffe14d")}},boat:{toggle:()=>Ki.toggle(),meshes:()=>[ir],sign:()=>ir,go:(n,t)=>{Gp(),ei("TOOT TOOT!",n,t+34,"#ffffff");for(let e=0;e<4;e++)setTimeout(()=>Bu(Ki.place.x,Ki.place.z,!0),e*180)}}},ua=new Map,aM=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");t.translate(64,64),t.beginPath();for(let i=0;i<8;i++){let s=Math.PI/8+i*Math.PI/4;t.lineTo(Math.cos(s)*60,Math.sin(s)*60)}t.closePath(),t.fillStyle="#ffffff",t.fill(),t.scale(.88,.88),t.beginPath();for(let i=0;i<8;i++){let s=Math.PI/8+i*Math.PI/4;t.lineTo(Math.cos(s)*60,Math.sin(s)*60)}t.closePath(),t.fillStyle="#d7261e",t.fill(),t.setTransform(1,0,0,1,0,0),t.fillStyle="#ffffff",t.font="900 34px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("STOP",64,66);let e=new ps(n);return e.colorSpace=Ce,e})();function fa(n,t,e,i=.42){{let r=ua.get(n);r&&(gn.remove(r.sprite),ua.delete(n))}if(!e)return;let s=new mc(new Io({map:aM,depthTest:!1,transparent:!0}));s.renderOrder=11,s.scale.setScalar(.42),gn.add(s),ua.set(n,{at:t,sprite:s,lift:i})}var cM=(n,t,e)=>({stop:i=>{$i.stopped=!0,ei(i,t,e,"#ff5a4a"),i!=="STOP!"&&setTimeout(()=>ei("STOP!",t,e+36,"#ff5a4a"),120),fa(n,()=>({position:n.pos()}),!0,n.signY)},go:i=>{$i.stopped=!1,ei("GO!",t,e,"#7dff6a"),i&&setTimeout(()=>ei(i,t,e+36,"#ffd23f"),150),fa(n,null,!1)},other:i=>{$i.stopped=!1,ei(i,t,e,"#bfe6ff")}});function la(n,t,e,i){if($i.reaction=n,$i.at=performance.now(),$i.count++,Bp(),n==="city"){$i.name=i.name,i.popT=0,i.tap(cM(i,t,e));return}let s=oM[n];if(s||n==="car"){let r=i,o=n==="car"?da[r.id]:null,a=n==="car"?Pi.toggle(r):s.toggle();if($i.stopped=a,(n==="car"?[o]:s.meshes()).forEach(rM),fa(n==="car"?r:n,n==="car"?()=>o:s.sign,a),a){Qs(s==null?void 0:s.big),ei("STOP!",t,e,"#ff5a4a"),n==="car"&&r.kind==="dump"&&(oa(),o.userData.tip=0);return}ei("GO!",t,e,"#7dff6a"),s?s.go(t,e):r.kind==="semi"?el():r.kind==="dump"?ra(.7):ra(r.kind==="van"?.8:1+r.id%3*.08);return}n==="tree"&&(Vp(),i.city?ti.shakeTree(i.city):io.shakeTree(i),ei("rustle rustle",t,e,"#c8f59a")),n==="water"&&(Wp(),ei("PLOP!",t,e,"#bfe6ff")),n==="ground"&&Xp()}var ha=new Fr,_i=new z,zu=n=>(n.getWorldPosition(_i),_i.y+=.06,_i.project(ji),{x:(_i.x+1)/2*innerWidth,y:(1-_i.y)/2*innerHeight,front:_i.z<1}),lM=n=>n.position.x>At.x0&&n.position.x<At.x1&&n.position.z>At.z0&&n.position.z<At.z1,Ou=n=>n.visible&&!n.userData.hidden;function hM(){let n=[];Pi.cars.forEach(t=>{let e=da[t.id];t.active&&Ou(e)&&n.push({kind:"car",obj:e,extra:t})}),nr.forEach(t=>Ou(t)&&n.push({kind:"freight",obj:t})),oo.forEach(t=>n.push({kind:"old",obj:t})),n.push({kind:"boat",obj:ir});for(let t of ti.candidates())n.push({kind:"city",obj:null,pos:t.pos(),extra:t});return n}var Fu=n=>(_i.copy(n).project(ji),{x:(_i.x+1)/2*innerWidth,y:(1-_i.y)/2*innerHeight,front:_i.z<1&&_i.z>-1}),v0=n=>{for(;n.parent&&n.parent!==gn;)n=n.parent;return n};function R0(n,t){var h;js();let e=hl?38:28,i=hM(),s=null,r=1/0;for(let u of i){let f=u.obj?zu(u.obj):Fu(u.pos),d=Math.hypot(f.x-n,f.y-t)-((h=u.extra)!=null&&h.size?Math.min(60,u.extra.size*.5*innerHeight/(2*Math.tan(qn.degToRad(ji.fov/2))*Math.max(1,ji.position.distanceTo(u.pos)))):0);f.front&&d<r&&(r=d,s=u)}ha.setFromCamera(new xt(n/innerWidth*2-1,-(t/innerHeight)*2+1),ji);let o=ha.intersectObjects([...da,...nr,...oo,ir],!0).find(u=>Ou(v0(u.object)));if(o){let u=v0(o.object),f=i.find(d=>d.obj===u);f&&(s=f,r=0)}let a=ha.intersectObjects(ti.rayTargets,!1)[0];if(a&&(!o||a.distance<o.distance)){let u=ti.fromHit(a),f=u&&i.find(d=>d.extra===u);f&&(s=f,r=0)}if(s&&r<e){let u=s.obj?s.obj.position:s.extra.pos(),f=s.obj?zu(s.obj):Fu(u);ca(u.x,u.y,u.z,s.kind==="freight"||s.kind==="old"?.5:s.kind==="city"?Math.max(.3,s.extra.size*.7):.3),la(s.kind,f.x,f.y-30,s.extra);return}let c=ha.intersectObjects([...io.pickables.trees,...ti.pickables.trees],!1)[0];if(c){let u=io.swayers.find(d=>d.mesh===c.object&&d.inst===c.instanceId);if(u){ca(u.x,u.y,u.z,u.r*1.6,10289003),la("tree",n,t-30,u);return}let f=ti.treeFromHit(c);if(f){ca(f.x,f.y,f.z,f.r*1.6,10289003),la("tree",n,t-30,{city:f});return}}let l=ha.intersectObjects([...io.pickables.water,...io.pickables.ground,...ti.pickables.water,...ti.pickables.ground],!1)[0];if(l){let u=l.point;l.object.name==="canal"||l.object.name==="creek"||l.object.name==="river"||lM({position:u})&&u.x<fn+.3&&u.z>jn(u.x)?(ca(u.x,u.y,u.z,.25,16777215),l.object.name!=="river"&&Bu(u.x,u.z),la("water",n,t-30)):(ca(u.x,u.y,u.z,.15,16777215),la("ground",n,t))}}var Sn=new al(ji,rn.domElement,R0);for(let n of["pointerdown","touchend","keydown"])addEventListener(n,()=>js(),{capture:!0});document.getElementById("home").onclick=()=>{js(),Sn.home(!0)};document.getElementById("peek").onclick=()=>{js(),Sn.peek()};var Iu=-1,er=document.getElementById("place");document.getElementById("places").onclick=()=>{js(),Iu=(Iu+1)%Ru.length;let n=Ru[Iu];Sn.goTo(n),er.textContent=n.name,er.classList.remove("away"),er.offsetWidth,er.classList.add("show"),clearTimeout(er.t),er.t=setTimeout(()=>er.classList.remove("show"),2200)};var ku=document.getElementById("mute");try{localStorage.getItem("birdseye-muted")==="1"&&vu(!0)}catch{}var C0=()=>{ku.textContent=tl()?"\u{1F507}":"\u{1F50A}"};ku.onclick=()=>{js(),vu(!tl()),C0();try{localStorage.setItem("birdseye-muted",tl()?"1":"0")}catch{}};C0();addEventListener("keydown",n=>{n.code==="KeyM"&&ku.onclick(),(n.code==="KeyH"||n.code==="Home")&&Sn.home(!0),n.code==="KeyP"&&Sn.peek(),n.code==="KeyG"&&document.getElementById("places").onclick()});for(let n of document.querySelectorAll("#buttons button"))n.addEventListener("pointerdown",t=>t.stopPropagation());var Lu=innerWidth<innerHeight;addEventListener("resize",()=>{rn.setSize(innerWidth,innerHeight),ji.aspect=innerWidth/innerHeight,innerWidth<innerHeight!==Lu&&(Lu=!Lu,Sn.home())});function cl(n,t,e,i=0){n.position.set(t.x,t.y,t.z),n.rotation.set(0,e,i)}var uM=new wc;function fM(){let n=Sn.target,t=qn.clamp(Sn.dist*.75,8,70);Rn.target.position.set(n.x,0,n.z),Rn.position.copy(Rn.target.position).add(j1),Math.abs(t-x0)>t*.15&&(x0=t,Object.assign(Rn.shadow.camera,{left:-t,right:t,top:t,bottom:-t}),Rn.shadow.camera.updateProjectionMatrix())}var M0=b0.has("fps")?document.getElementById("fps"):null,xi=0,Du=0,dM=0;rn.shadowMap.autoUpdate=!1;function P0(){let n=Math.min(.05,uM.getDelta());xi+=n,Pi.step(n),Ci.step(n),ro.step(n),Ki.step(n),Pi.cars.forEach(i=>{let s=da[i.id];if(s.visible=i.active,!i.active)return;s.userData.look!==void 0&&s.userData.look!==i.look&&(s.geometry=w0(i),s.userData.look=i.look);let r=Pi.where(i);cl(s,{x:r.x,y:r.y+.004,z:r.z},Cu(r.hx,r.hz),r.pitch),s.userData.hidden=Pi.hidden(i),nM(s,i),i.road==="fw"&&(i.t<Me-.5||i.t>Fe+.5)&&(s.visible=!1);let o=s.userData.bed;if(o&&s.userData.tip!==void 0){let a=s.userData.tip+=n;o.rotation.z=-Math.sin(Math.min(1,a/2.6)*Math.PI)*.75,a>2.6&&(delete s.userData.tip,o.rotation.z=0)}}),Ci.places().forEach((i,s)=>{let r=nr[s];cl(r,i,Cu(i.hx,i.hz),i.pitch),r.userData.hidden=Ci.hidden(i),r.visible=!Ci.hidden({s:i.s+i.car.len/2})||!Ci.hidden({s:i.s-i.car.len/2})}),ro.places().forEach((i,s)=>cl(oo[s],i,Cu(i.hx,i.hz),i.pitch));let t=Ki.place;cl(ir,{x:t.x,y:t.y+Math.sin(xi*1.6)*.004,z:t.z},t.yaw),ir.rotation.x=Math.sin(xi*1.2)*.02,xi>y0&&Ki.turning<=0&&(y0=xi+(Ki.boost>0?.25:.7),Bu(t.x-Math.cos(t.yaw)*.3,t.z+Math.sin(t.yaw)*.3));for(let i of Nu)if(i.m.visible){i.t+=n;let s=i.t/i.life;if(s>=1){i.m.visible=!1;continue}let r=(i.big?.12:.06)+s*(i.big?.45:.25);i.m.scale.set(r,1,r),i.m.material.opacity=.45*(1-s)}for(let[i,s]of ll){let r=s+n;ll.set(i,r),i.scale.setScalar(r<.45?1+Math.sin(r/.45*Math.PI)*.35:1),i.material.emissive.setRGB(.55,.45,.05).multiplyScalar(Math.max(0,1-r/.9)),r>.9&&(ll.delete(i),i.scale.setScalar(1),i.material.emissive.setRGB(0,0,0))}for(let i of Uu)if(i.m.visible){i.t+=n;let s=i.t/.6;if(s>=1){i.m.visible=!1;continue}let r=i.size*(.4+s*1.4);i.m.scale.set(r,1,r),i.m.material.opacity=.9*(1-s)}let e=Ci.crossing;ti.traffic.rail.blocked=e,io.update(xi,n,{crossing:e}),ti.update(xi,n),Sn.apply(),fM();for(let[i,s]of ua){if(i.id!==void 0&&(!i.active||!i.stopped)){fa(i,null,!1);continue}if(i.mover&&!i.mover.stopped){fa(i,null,!1);continue}let r=s.at(),o=Math.max(1,Sn.dist/14);s.sprite.position.set(r.position.x,r.position.y+s.lift*Math.max(1,o*.6)+Math.sin(xi*4)*.03*o,r.position.z),s.sprite.scale.setScalar(.42*o)}gn.fog.near=Sn.dist*1.25,gn.fog.far=Sn.dist*3.2,rn.shadowMap.needsUpdate=Sn.dist<60||(dM++&3)===0,rn.render(gn,ji),xi>2&&xi<6&&(Du+=n>1/40?1:0),xi>=6&&Du>60&&rn.getPixelRatio()>1&&(rn.setPixelRatio(1),rn.setSize(innerWidth,innerHeight),Du=-1e9),M0&&(M0.textContent=`${Math.round(1/Math.max(n,.001))} fps \xB7 ${rn.info.render.calls} draws \xB7 ${rn.getPixelRatio()}x`),requestAnimationFrame(P0)}document.getElementById("loading").remove();setTimeout(()=>document.getElementById("title").classList.add("away"),5e3);requestAnimationFrame(P0);globalThis.__birdseye={traffic:Pi,freight:Ci,old:ro,boat:Ki,view:Sn,last:$i,camera:ji,tap:R0,signs:()=>ua.size,city:ti,renderer:rn,scene:gn,joined:eM,crossingS:lu,MAP:pi,corners:()=>[[0,0],[innerWidth,0],[0,innerHeight],[innerWidth,innerHeight]].map(([n,t])=>{let e=Sn.groundAt(n,t);return e&&{x:e.x,z:e.z}}),screenOfEntry:n=>Fu(n.pos()),screenOf:(n,t=0)=>zu(n==="freight"?nr[t]:n==="old"?oo[t]:n==="boat"?ir:da[t]),snapshot:()=>({freight:Ci.head,old:ro.head,boat:Ki.x,cars:Pi.cars.map(n=>n.road==="fw"?n.t:n.s)})};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
